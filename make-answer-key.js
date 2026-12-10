// Regenerates the ANSWER_KEY_TEXT block in Code.gs.txt from bank.js.
//
//   node make-answer-key.js > answer-key-block.txt
//
// Then paste the whole block over the ANSWER_KEY_TEXT constant in Code.gs.txt
// and deploy a new version. If you skip this after changing bank.js, the script
// keeps grading against the old key and the "Client Score" column in the sheet
// starts disagreeing with "Score".
const fs = require('fs');
const vm = require('vm');

const src = fs.readFileSync(__dirname + '/bank.js', 'utf8');
const sandbox = {};
vm.runInNewContext(src + '\n;this.BANK = PLAYLIST_BANK;', sandbox);
const bank = sandbox.BANK;

const entries = bank.map(q => [q.id, q.correct_index, q.options.length].join(','));
const lines = [];
for (let i = 0; i < entries.length; i += 12) {
  lines.push('  "' + entries.slice(i, i + 12).join('|') + (i + 12 >= entries.length ? '"' : '|"'));
}
process.stdout.write('const ANSWER_KEY_TEXT =\n' + lines.join(' +\n') + ';\n');
