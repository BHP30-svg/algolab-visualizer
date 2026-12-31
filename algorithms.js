// Each frame owns its array so later swaps cannot change the past.
function trace(mode, values, target) {
  const a = values.slice();
  const frames = [];
  let comparisons = 0;
  let swaps = 0;

  function record(message, active = []) {
    frames.push({ values: a.slice(), active, comparisons, swaps, message });
  }

  function compare(i, j) {
    comparisons++;
    record('Compare ' + a[i] + ' and ' + a[j] + '.', [i, j]);
    return a[i] - a[j];
  }

  function swap(i, j) {
    [a[i], a[j]] = [a[j], a[i]];
    swaps++;
    record('Swap positions ' + i + ' and ' + j + '.', [i, j]);
  }

  record('Ready. Play or step through the array.');
  if (mode === 'linear' || mode === 'binary') {
    const binary = mode === 'binary';
    if (binary && a.some((v, i) => i > 0 && v < a[i - 1])) {
      throw new Error('Binary search needs ascending values. Use Sort input first.');
    }
    let left = 0;
    let right = a.length - 1;
    while (left <= right) {
      const i = binary ? Math.floor((left + right) / 2) : left;
      comparisons++; // One three-way comparison per probe
      const delta = a[i] - target;
      if (delta === 0) {
        record('Found ' + target + ' at index ' + i + '.', [i]);
        return frames;
      }
      if (binary && delta > 0) right = i - 1;
      else left = i + 1;
      const next = left <= right ? 'Next range [' + left + ', ' + right + '].' : 'Range exhausted.';
      record(a[i] + (delta > 0 ? ' > ' : ' < ') + target + '. ' + next, [i]);
    }
    record(target + ' was not found.');
    return frames;
  }

  if (mode === 'insertion') {
    for (let i = 1; i < a.length; i++) {
      let j = i;
      while (j > 0 && compare(j - 1, j) > 0) {
        swap(j - 1, j);
        j--;
      }
    }
  } else if (mode === 'selection') {
    for (let i = 0; i < a.length - 1; i++) {
      let min = i;
      for (let j = i + 1; j < a.length; j++) {
        if (compare(j, min) < 0) min = j;
      }
      if (min !== i) swap(i, min);
    }
  } else {
    throw new Error('Unknown algorithm');
  }
  record('Sorted in ascending order.');
  return frames;
}

if (typeof module !== 'undefined') module.exports = trace;
