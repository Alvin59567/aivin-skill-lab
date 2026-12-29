'use strict';
const {strict: assert} = require('node:assert');
const check=require('./checks.js'), cases=require('./examples.json');
const expected={qa:'Cost threshold exceeded',settle:'2 of 2',variant:'Duplicate SKU',caption:'60.0',join:'6 rows',stock:'36 units',intent:'30.0%',locale:'Placeholder mismatch',actions:'1 missing',utm:'One tagged link',contact:'Shared phone'};
for (const [name,value] of Object.entries(expected)) {
  const inputs=cases[name].example;
  assert.ok(check(name,inputs)[0].startsWith(value),name);
  assert.throws(()=>check(name,inputs.map(()=>'')));
}
assert.equal(check('stock',['0','24','12'])[0],'0 units');
assert.equal(check('join',['001','1,1'])[0],'1 rows after left join');
assert.ok(check('utm',cases.utm.example)[1].endsWith('#blue'));
assert.ok(check('locale',['{n}{n}','{n}'])[0].includes('mismatch'));
assert.throws(()=>check('qa',['0','1','20']));
assert.throws(()=>check('utm',['https://example.test/?utm_term=x','a','b','c']));
console.log('28 checks passed for 11 AIVIN Lite examples.');
