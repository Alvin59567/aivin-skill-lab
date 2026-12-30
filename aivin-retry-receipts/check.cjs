'use strict';
// AIVIN Retry Receipt Check. Only evidence already supplied is inspected.
function inspect(text) {
  if (typeof text !== 'string' || text.length > 200000) throw Error('Use at most 200,000 characters.');
  let rows;
  try { rows = JSON.parse(text); } catch { throw Error('Expected a JSON array. Check the commas and quotes.'); }
  if (!Array.isArray(rows) || !rows.length || rows.length > 1000) throw Error('Use 1 to 1,000 rows.');
  const isId = x => typeof x === 'string' && /^[a-zA-Z0-9_.-]{1,64}$/.test(x);
  const operations = new Map(), owners = new Map();
  let n = 0;
  for (const row of rows) {
    n++;
    if (!row || typeof row !== 'object' || Object.keys(row).length !== 3 ||
        !isId(row.operation) || !isId(row.attempt) || !(row.message === null || isId(row.message))) {
      throw Error('Row '+n+' needs operation, attempt and message. Use short labels or null for an unknown message.');
    }
    const {operation,attempt,message} = row;
    if (!operations.has(operation)) operations.set(operation, new Map());
    const attempts = operations.get(operation);
    if (attempts.has(attempt)) throw Error('Row '+n+' repeats an attempt for the same operation. Supply one final row per attempt.');
    if (message !== null) {
      if (owners.has(message) && owners.get(message) !== operation) throw Error('Row '+n+' reuses a message across operations. Check your grouping.');
      owners.set(message,operation);
    }
    attempts.set(attempt,message);
  }
  const findings = Array.from(operations, ([operation,attempts]) => {
    const values = Array.from(attempts.values()), unknown = values.filter(id=>id===null).length;
    const messages = new Set(values.filter(id=>id!==null)).size;
    const status = messages > 1 ? 'multiple' : unknown ? 'unknown' : 'single';
    return {operation, attempts:attempts.size, messages, unknown, status};
  });
  return {attempts:rows.length, operations:operations.size, messages:owners.size,
    review:findings.filter(f=>f.status!=='single').length, findings};
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = inspect;
  if (require.main === module) {
    try {
      if(process.argv.length!==3) throw Error('Usage: node check.cjs sample.json');
      const fs = require('node:fs'), file = process.argv[2], stat = fs.statSync(file);
      if (!stat.isFile() || stat.size>800000) throw Error('Use a regular JSON file under 800 KB.');
      const result = inspect(fs.readFileSync(file,'utf8').replace(/^\uFEFF/, ''));
      console.log(JSON.stringify(result,null,2));
      process.exitCode = result.review ? 1 : 0;
    } catch (e) {
      console.error(e.code ? 'Could not read the input file.' : e.message);
      process.exitCode = 2;
    }
  }
}
