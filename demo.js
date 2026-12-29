'use strict';
const check = require('./checks.js');
const samples = require('./examples.json');
const [id,...args] = process.argv.slice(2);
const show = rows => console.log(rows.join('  /  '));
if (!Object.hasOwn(samples,id)) {
  for (const [key, item] of Object.entries(samples)) show([key,...item.fields]);
  if (id) process.exitCode = 2;
} else {
  const item = samples[id];
  if (args.length && item.fields.length !== args.length) {
    console.error('Expected '+item.fields.join(', '));
    process.exitCode = 2;
  } else {
    try {
      if (!args.length) console.log('Using synthetic sample · '+id);
      show(check(id,args.length ? args : item.example));
    } catch (err) {
      console.error(err.message);
      process.exitCode = 2;
    }
  }
}
