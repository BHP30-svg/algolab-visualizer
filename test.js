const assert = require('node:assert/strict');
const trace = require('./algorithms');
for (const input of [[], [1], [2, 2], [5, 4, 3, 2, 1], [1, 3, 3, 9], [10, 2, 5]]) {
  const sorted = input.slice().sort((a, b) => a - b);
  for (const mode of ['selection', 'insertion']) {
    const frames = trace(mode, input.slice());
    assert.deepEqual(frames[0].values, input);
    assert.deepEqual(frames.at(-1).values, sorted);
    if (mode === 'selection') {
      assert.equal(frames.at(-1).comparisons, input.length * (input.length - 1) / 2 || 0);
    }
  }
  for (const mode of ['linear', 'binary']) {
    const data = mode === 'linear' ? input : sorted;
    for (const target of [...input, 0, 99]) {
      const last = trace(mode, data, target).at(-1);
      if (data.includes(target)) assert.equal(data[last.active[0]], target);
      else assert.match(last.message, /not found/);
    }
  }
}
assert.throws(() => trace('binary', [3, 1], 1), /ascending/);
assert.equal(trace('insertion', [1, 2, 3]).at(-1).comparisons, 2);
assert.equal(trace('binary', [1, 2, 3], 2).at(-1).comparisons, 1);
console.log('Algorithm checks passed');
