import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { validateRequest, safeRelative, dropboxHash } from "./jlpt-private-ingest.mjs";
import { examMinutes } from "./jlpt-private-import-preflight.mjs";
test("request defaults to disabled; reject invalid operations and paths",()=>{
 assert.equal(validateRequest({mode:"disabled"}).mode,"disabled");
 assert.equal(validateRequest({mode:"probe",slug:"n5-2012-12",requestId:"pilot-1"}).mode,"probe");
 assert.equal(validateRequest({mode:"import",slug:"n1-2022-12",requestId:"pilot-2"}).mode,"import");
 for(const r of [{mode:"publish"},{mode:"probe",slug:"n4-2012-12",requestId:"x"},{mode:"import",slug:"../../secret",requestId:"x"},{mode:"import",slug:"n5-2012-12",requestId:"x\n"}]) assert.throws(()=>validateRequest(r));
});
test("private bundle paths remain relative",()=>{
 assert.equal(safeRelative("assets/a.m4a"),"assets/a.m4a");
 for(const p of ["../a","/etc/passwd","a/../b","a\\b","a//b",".",""]) assert.throws(()=>safeRelative(p));
});
test("Dropbox block hash",()=>{
 const b=Buffer.alloc(4*1024*1024+1,42);
 const digest=x=>createHash("sha256").update(x).digest();
 const expected=digest(Buffer.concat([digest(b.subarray(0,4*1024*1024)),digest(b.subarray(4*1024*1024))])).toString("hex");
 assert.equal(dropboxHash(b),expected);
 assert.equal(dropboxHash(Buffer.alloc(0)),createHash("sha256").digest("hex"));
});
test("historical cutoff cannot be guessed",()=>{
 assert.equal(examMinutes("N5",2020,null),null);
 assert.equal(examMinutes("N1",2022,null),null);
 assert.deepEqual(examMinutes("N5",2012,12),{mock_vocab:25,mock_grammar_reading:50,mock_listening:30});
 assert.deepEqual(examMinutes("N4",2020,12),{mock_vocab:25,mock_grammar_reading:55,mock_listening:35});
 assert.deepEqual(examMinutes("N1",2022,12),{mock_theory:110,mock_listening:55});
});

import { encryptRefresh, decryptRefresh, sourcePaths } from "./jlpt-private-ingest.mjs";
test("encrypted OAuth token round trip and tampering rejection",()=>{
  const key=Buffer.alloc(32,7);
  const plain="synthetic-test-token-not-a-credential";
  const sealed=encryptRefresh(plain,key);
  assert.equal(decryptRefresh(sealed,key),plain);
  assert.equal(sealed.includes(Buffer.from(plain)),false);
  assert.notDeepEqual(encryptRefresh(plain,key),sealed);
  assert.throws(()=>decryptRefresh(sealed,Buffer.alloc(32,8)));
  const tampered=Buffer.from(sealed);tampered[15]^=1;
  assert.throws(()=>decryptRefresh(tampered,key));
  assert.equal(validateRequest({mode:"bootstrap"}).mode,"bootstrap");
  assert.deepEqual(sourcePaths("/JLPT"),{pilot:"/JLPT/n5-n4",reviewed:"/JLPT/reviewed"});
});

import { selectExtractPdf } from "./jlpt-private-ingest.mjs";
test("select one private PDF without confusing levels or answers",()=>{
  const file=name=>({".tag":"file",name});
  const docs=[file("2013年7月N5真题 [Edited].pdf"),file("N4-2013年7月.pdf"),file("Đáp án N5.pdf"),file("Nghe N5.mp3")];
  assert.equal(selectExtractPdf(docs,"N5"),"2013年7月N5真题 [Edited].pdf");
  assert.equal(selectExtractPdf(docs,"N4"),"N4-2013年7月.pdf");
  assert.throws(()=>selectExtractPdf(docs,"N1"));
  assert.throws(()=>selectExtractPdf([...docs,file("N5-other.pdf")],"N5"));
  assert.throws(()=>selectExtractPdf([file("../N5.pdf")],"N5"));
  for(const slug of ["n5-2013-07","n4-2013-12","n3-2018","n2-2022-07","n1-2023-12"])assert.equal(validateRequest({mode:"extract",slug,requestId:"test"}).slug,slug);
  assert.throws(()=>validateRequest({mode:"extract",slug:"n5-2010-2011",requestId:"test"}));
});

import { selectSourceAudio } from "./jlpt-private-ingest.mjs";
test("generic private audio selection rejects multiple versions or missing levels",()=>{
  const file=name=>({".tag":"file",name});
  const docs=[file("Nghe N5-2013年7月.mp3"),file("Nghe N4-2013年7月.m4a"),file("N5.pdf")];
  assert.equal(selectSourceAudio(docs,"N5"),"Nghe N5-2013年7月.mp3");
  assert.equal(selectSourceAudio(docs,"N4"),"Nghe N4-2013年7月.m4a");
  assert.throws(()=>selectSourceAudio(docs,"N1"));
  assert.throws(()=>selectSourceAudio([...docs,file("N5-alt.ogg")],"N5"));
  assert.equal(validateRequest({mode:"review_media",slug:"n5-2013-07",requestId:"test"}).mode,"review_media");
});

import {compareFour} from "./jlpt-audio-reference.mjs";
test("official audio reference is restricted to 2018 and exact media audit identity",()=>{
 const good={mode:"review_media",slug:"n4-2018",requestId:"reference-test",referenceAuditSha:"a".repeat(64)};
 assert.deepEqual(validateRequest(good),good);
 for(const bad of [{...good,slug:"n4-2017-07"},{...good,mode:"import"},{...good,referenceAuditSha:"bad"},{...good,mode:"disabled"}])assert.throws(()=>validateRequest(bad));
});
test("full four-section fingerprint coverage and order required",()=>{
 let seed=17;const rnd=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed};
 const refs=Array.from({length:4},()=>Array.from({length:1000},rnd));const owner=Uint32Array.from(refs.flat());
 assert.equal(compareFour(owner,refs).verified,true);
 assert.equal(compareFour(owner,[refs[0],refs[2],refs[1],refs[3]]).verified,false);
 assert.equal(compareFour(owner,refs.slice(0,3)).verified,false);
 assert.equal(compareFour(Uint32Array.from(owner,v=>v^0x01010101),refs).verified,true);
});

test("local technical QA is restricted to 2021 draft sources and cannot publish",()=>{
 const good={mode:"review_media",slug:"n4-2021-07",requestId:"local-test",localQaSha:"b".repeat(64)};
 assert.deepEqual(validateRequest(good),good);
 for(const bad of [{...good,slug:"n4-2018"},{...good,mode:"import"},{...good,mode:"disabled"},{...good,localQaSha:"bad"},{...good,referenceAuditSha:"a".repeat(64)}])assert.throws(()=>validateRequest(bad));
});

import { periodFolder } from "./jlpt-private-ingest.mjs";
test("N3 folder aliases are fixed and leave other levels unchanged",()=>{
 assert.equal(periodFolder("/JLPT/N3","n3-2018-07"),"/JLPT/N3/N3 7-2018");
 assert.equal(periodFolder("/JLPT/N3","n3-2023-12"),"/JLPT/N3/N3_12-2023");
 assert.equal(periodFolder("/JLPT/N3","n3-2024-07"),"/JLPT/N3/N3 T7-2024");
 assert.equal(periodFolder("/JLPT/n5-n4","n4-2023-07"),"/JLPT/n5-n4/2023年7月");
 assert.equal(periodFolder("/JLPT/N2","n2-2022-12"),"/JLPT/N2/2022年12月");
 assert.throws(()=>periodFolder("/JLPT/N3","../private"));
});
