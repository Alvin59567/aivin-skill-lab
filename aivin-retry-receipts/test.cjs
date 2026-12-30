'use strict';
const {test}=require('node:test'), assert=require('node:assert/strict');
const inspect=require('./check.cjs');
const run=rows=>inspect(JSON.stringify(rows));
function row(message, attempt='first',operation='A'){return {operation,attempt,message}}
test('one request with two message records',()=>assert.equal(run(require('./sample.json')).review,1));
test('two attempts with the same receipt',()=>assert.deepEqual(run(require('./reused.json')).findings[0],
  {operation:'welcome-42',attempts:2,messages:1,unknown:0,status:'single'}));
test('a partial record needs review',()=>assert.equal(run([row(null),row('M','retry')]).findings[0].status,'unknown'));
test('no record is still unknown',()=>assert.equal(run([row(null)]).findings[0].status,'unknown'));
test('two messages plus unknown remains flagged',()=>assert.equal(run([row('M'),row('N','retry'),row(null,'three')]).findings[0].status,'multiple'));
test('independent operations stay separate',()=>assert.equal(run([row('M'),row('N','first','B')]).review,0));
test('identifiers are case sensitive',()=>assert.equal(run([row('M'),row('m','retry')]).review,1));
test('adversarial keys cannot collide',()=>assert.equal(run([row('abc','toString','__proto__')]).operations,1));
test('duplicate attempt IDs rejected',()=>assert.throws(()=>run([row('M'),row('M')]),/repeats/));
test('inconsistent scope rejected',()=>assert.throws(()=>run([row('M'),row('M','two','B')]),/grouping/));
test('malformed inputs rejected without echoing text',()=>{
 for(const s of ['password',null,'[]','{}','[3]',JSON.stringify([row('')]),JSON.stringify([row('<br>')]),JSON.stringify([{...row('a'),secret:1}]),JSON.stringify([row(8)])]){
   assert.throws(()=>inspect(s),e=>!e.message.includes('password'));
 }
});
test('limits enforced',()=>{assert.throws(()=>run(Array(1001).fill(row('x'))));assert.throws(()=>inspect(' '.repeat(200001)))});
