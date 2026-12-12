import {test} from 'node:test';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import {pgText,auditPgText,checkConfig,runImageBatch} from './jlpt-private-batch-image.mjs';
test('PG serialization ordering and unicode',()=>assert.equal(pgText({zz:[true,null,'日本語'],a:2,b:1}),'{"a": 2, "b": 1, "zz": [true, null, "日本語"]}'));
test('config hash and scope validation',()=>{const c={version:1,status:'v07_image_batch_config',publish:false,pins:Array.from({length:6},(_,i)=>({sourceId:'id:abc'+i,sourceBytes:1}))};const h=createHash('sha256').update(pgText(c)).digest('hex');assert.equal(checkConfig(c,h).length,6);assert.throws(()=>checkConfig({...c,publish:true},h));});
test('reject ungated real writes before any I/O',async()=>await assert.rejects(runImageBatch({dryRun:false,gate:'no'}),/IMPORT_NOT_ENABLED/));

test('preserve pinned crop scale',()=>assert.equal(auditPgText({slug:"n4-2024-07",assets:[{clip:[0,0,2.5,3.5]}]}),'{"slug": "n4-2024-07", "assets": [{"clip": [0.0, 0.0, 2.5, 3.5]}]}'));
