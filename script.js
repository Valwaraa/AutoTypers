const demo = document.querySelector('.demo');
const keys = new Map();
const screenText = document.querySelector('#text');
const button = demo.querySelector('button');
const speed = document.querySelector('#speed');
const statusText = demo.querySelector('[role=status]');
const sample = 'Hello, world! This is AutoTyper.';
let cursor = sample.length;
let timer;
let activeKey;

for (const letters of ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM', ' ']) {
  const row = document.createElement('div');
  row.className = 'row';
  for (const letter of letters) {
    const key = document.createElement('span');
    key.className = letter === ' ' ? 'key space' : 'key';
    key.textContent = letter;
    row.append(key);
    keys.set(letter, key);
  }
  document.querySelector('#keys').append(row);
}

function stopDemo() {
  clearTimeout(timer);
  timer = undefined;
  activeKey?.classList.remove('lit');
  const done = cursor === sample.length;
  button.textContent = done ? '▶ Replay' : '▶ Resume';
  statusText.textContent = done ? 'Demo complete. ' + sample : 'Demo paused.';
}

function typeNext() {
  if (cursor === sample.length) return stopDemo();
  activeKey?.classList.remove('lit');
  activeKey = keys.get(sample[cursor].toUpperCase());
  activeKey?.classList.add('lit');
  screenText.textContent = sample.slice(0, ++cursor);
  timer = setTimeout(typeNext, 1000 / speed.valueAsNumber);
}

button.addEventListener('click', () => {
  if (timer !== undefined) return stopDemo();
  if (cursor === sample.length) cursor = 0;
  button.textContent = 'Ⅱ Pause';
  statusText.textContent = 'Typing demo playing.';
  typeNext();
});

function showSpeed() {
  const value = speed.value + ' chars/s';
  demo.querySelector('output').value = value;
  speed.setAttribute('aria-valuetext', speed.value + ' characters per second');
}

speed.addEventListener('input', showSpeed);
showSpeed();
screenText.textContent = sample;
keys.get('A').classList.add('lit');
activeKey = keys.get('A');
demo.hidden = false;
