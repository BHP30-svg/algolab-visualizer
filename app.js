const el = id => document.getElementById(id);
const notes = {
  insertion: ['O(n²)', 'Move each new value left into the sorted prefix. Already sorted? Only n − 1 comparisons.'],
  selection: ['O(n²)', 'Scan the remaining values for the minimum. The scans always take n(n − 1) / 2 comparisons.'],
  linear: ['O(n)', 'Check one index at a time. A missing target requires a full scan.'],
  binary: ['O(log n)', 'Requires ascending order. Each comparison discards half the range. Input sorting is excluded.']
};
let frames = [];
let index = 0;
let timer;

function pause() {
  clearInterval(timer);
  timer = null;
  el('play').textContent = '▶ Play';
}

function render() {
  const frame = frames[index];
  const done = index === frames.length - 1;
  if (done) pause();
  el('play').disabled = el('step').disabled = !frame || done;
  el('position').textContent = 'Step ' + index + ' / ' + Math.max(0, frames.length - 1);
  el('count').textContent = frame?.comparisons ?? 0;
  el('moves').textContent = frame?.swaps ?? 0;
  el('message').textContent = frame?.message ?? '';
  el('chart').replaceChildren();
  frame?.values.forEach((value, i) => {
    const item = document.createElement('div');
    item.setAttribute('role', 'listitem');
    const active = frame.active.includes(i);
    item.classList.toggle('active', active);
    item.setAttribute('aria-label', 'Index ' + i + ', value ' + value + (active ? ', active' : ''));
    const bar = document.createElement('div');
    bar.style.height = value * 0.8 + '%';
    const label = document.createElement('small');
    label.textContent = i;
    item.append(value, bar, label);
    el('chart').append(item);
  });
}

function prepare(sort = false) {
  pause();
  index = 0;
  const mode = el('mode').value;
  const search = mode === 'binary' || mode === 'linear';
  el('goal').hidden = !search;
  el('cost').textContent = 'Worst case · ' + notes[mode][0];
  el('info').textContent = notes[mode][1];
  try {
    const parts = el('data').value.split(',').map(s => s.trim());
    if (parts.length > 12 || parts.some(s => !/^[1-9][0-9]?$/.test(s))) {
      throw new Error('Use 1–12 comma-separated integers between 1 and 99.');
    }
    const values = parts.map(Number);
    if (sort) el('data').value = values.sort((a, b) => a - b).join(', ');
    const target = Number(el('target').value);
    if (search && (!Number.isInteger(target) || target < 1 || target > 99)) {
      throw new Error('Enter a target integer between 1 and 99.');
    }
    frames = trace(mode, values, target);
    render();
  } catch (error) {
    frames = [];
    render();
    el('message').textContent = error.message;
  }
}

function advance() {
  if (index < frames.length - 1) index++;
  render();
}

function play() {
  pause();
  timer = setInterval(advance, Number(el('speed').value));
  el('play').textContent = 'Ⅱ Pause';
}

for (const id of ['mode', 'data', 'target']) el(id).oninput = () => prepare();
el('random').onclick = () => {
  el('data').value = Array.from({length: 10}, () => 1 + Math.floor(Math.random() * 99)).join(', ');
  prepare(el('mode').value === 'binary');
};
el('sort').onclick = () => prepare(true);
el('reset').onclick = () => prepare();
el('step').onclick = () => { pause(); advance(); };
el('play').onclick = () => timer ? pause() : play();
el('speed').onchange = () => { if (timer) play(); };
prepare();
