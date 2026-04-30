const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'wordData.js'), 'utf8');
const modified = src.replace(/if \(typeof window[\s\S]*$/, '') + '\nmodule.exports = WordRoots;';
const tmpPath = '/tmp/wordData_check.js';
fs.writeFileSync(tmpPath, modified);
const w = require(tmpPath);
console.log('total:', w.length);
const cnt = {};
w.forEach(x => cnt[x.origin] = (cnt[x.origin] || 0) + 1);
console.log('origin counts:');
Object.entries(cnt).forEach(([k, v]) => console.log('  ', k, ':', v));
const ids = w.map(x => x.id);
console.log('ids unique:', new Set(ids).size === ids.length);
const bad = w.filter(x =>
  !x.root || !x.description || !x.examples || x.examples.length !== 3 ||
  !x.quiz || !x.quiz.options || x.quiz.options.length !== 4 ||
  typeof x.quiz.correctAnswer !== 'number'
);
console.log('invalid entries:', bad.length);
if (bad.length) console.log('bad sample:', bad[0]);
