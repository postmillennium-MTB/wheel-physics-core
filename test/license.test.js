// Matthew Ford's MIT license asks that his copyright line and permission
// notice travel with every copy of the software. js/engine.js is a port of his
// bike-wheel-calc and is copied into both tools, so the notice lives in the
// file itself, in a /*! comment that build tools keep. Run: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const flat = (s) => s.replace(/\s+/g, ' ').trim();

test('engine.js opens with the full MIT notice from LICENSE', () => {
  const engine = read('js/engine.js');
  assert.ok(engine.startsWith('/*! @license'), 'the notice must be the first comment, marked /*! so bundlers keep it');
  const block = engine.slice(0, engine.indexOf('*/')).replace(/^ \* ?/gm, '');
  assert.ok(flat(block).includes(flat(read('LICENSE'))), 'the notice must contain the whole LICENSE text');
  assert.match(block, /Copyright \(c\) 2015 Matthew Ford/);
});
