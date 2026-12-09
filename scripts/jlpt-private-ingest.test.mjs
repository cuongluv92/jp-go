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
