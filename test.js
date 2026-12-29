// Arguments reach the command as typed: one word each, never parsed by the shell.
const assert = require('assert');
const { spawnSync } = require('child_process');
const { quoteForCmd } = require('./bin/00ps.js');
const run = (...args) => spawnSync(process.execPath, [`${__dirname}/bin/00ps.js`, ...args], { encoding: 'utf8' });

assert.strictEqual(run('--version').stdout.trim(), require('./package.json').version);
if (process.platform !== 'win32') {
  assert.strictEqual(run('PRINTF', '[%s]', 'my file.txt', 'a; echo HACKED', '$(echo no)', '*', '').stdout,
    '[my file.txt][a; echo HACKED][$(echo no)][*][]');
  assert.notStrictEqual(run('ECHO x; echo HACKED').status, 0);   // the command name is not parsed either
  assert.strictEqual(run('CD', '/').status, 0);                  // built-ins still work
  assert.strictEqual(run('SH', '-c', 'exit 7').status, 7);
  assert.strictEqual(run('SH', '-c', 'kill -9 $$').status, 137);   // ended by a signal is not a success
}
assert.deepStrictEqual(['-la', 'C:\\x', 'a b', 'a&b', 'say "hi"', 'C:\\a b\\', ''].map(quoteForCmd),
  ['-la', 'C:\\x', '"a b"', '"a&b"', '"say ""hi"""', '"C:\\a b\\\\"', '""']);
console.log('00ps: ok');
