// Bootstraps ROOTS: wires the buttons and keys to the pure game in
// game.js, runs the 20-second clock, and paints through render.js.
// Also the screenshot hook: ?shot=start|play|reveal|end stages a fixed
// scene from shots.js so the cover shots are real renders of real play.
import { MODE_OVER, MODE_PLAY, MODE_REVEAL, MODE_TITLE, answer, currentRound, newGame, nextRound, startGame, tick, useHint } from './game.js';
import { SECONDS_PER_ROUND } from './config.js';
import { render } from './render.js';
import { sfx, toggleMute } from './sound.js';
import { stageShot } from './shots.js';

const root = document.getElementById('app');
const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const seedParam = Number(params.get('seed'));

let state = newGame(Number.isFinite(seedParam) ? seedParam : undefined);
let best = 0;

function draw() {
  state.best = best;
  render(state, root);
  document.getElementById('status').textContent = describe(state);
}

function describe(state) {
  if (state.mode === MODE_TITLE) return 'ROOTS. Three words, one ancestor. Press Start.';
  if (state.mode === MODE_OVER) return `Game over. Final score ${state.score}. Rank ${state.rank.title}.`;
  const round = currentRound(state);
  const words = round.words.map((w) => w.w).join(', ');
  if (state.mode === MODE_REVEAL) {
    return state.last.correct
      ? `Correct. ${state.last.points} points. ${state.last.explanation}`
      : `Wrong. ${state.last.explanation}`;
  }
  return `Round ${state.roundIndex + 1}. Words: ${words}. ${Math.ceil(state.timeLeft)} seconds left. Score ${state.score}.`;
}

function onPick(index) {
  if (state.mode !== MODE_PLAY) return;
  const last = answer(state, 'root', index);
  if (last) {
    if (last.correct) sfx.correct(); else sfx.wrong();
    draw();
    if (state.mode === MODE_REVEAL && state.lives <= 0) { /* next advances to over */ }
  }
}

function onNone() {
  if (state.mode !== MODE_PLAY) return;
  const last = answer(state, 'none');
  if (last) {
    if (last.correct) sfx.correct(); else sfx.wrong();
    draw();
  }
}

function onNext() {
  if (state.mode !== MODE_REVEAL) return;
  nextRound(state);
  if (state.mode === MODE_OVER) {
    best = Math.max(best, state.score);
    sfx.win();
  } else {
    sfx.click();
  }
  draw();
}

function onStart() {
  if (state.mode === MODE_TITLE) {
    startGame(state);
    sfx.click();
    draw();
  }
}

function onRestart() {
  const seed = (Math.random() * 0xffffffff) >>> 0;
  state = newGame(seed);
  startGame(state);
  sfx.click();
  draw();
}

root.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'start') onStart();
  else if (action === 'restart') onRestart();
  else if (action === 'next') onNext();
  else if (action === 'pick') onPick(Number(el.dataset.index));
  else if (action === 'none') onNone();
  else if (action === 'hint') {
    if (useHint(state)) { sfx.click(); draw(); }
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'm' || event.key === 'M') { toggleMute(); return; }
  if (state.mode === MODE_TITLE && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); onStart(); return; }
  if (state.mode === MODE_REVEAL && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); onNext(); return; }
  if (state.mode === MODE_OVER && (event.key === 'r' || event.key === 'R' || event.key === 'Enter')) { onRestart(); return; }
  if (state.mode !== MODE_PLAY) return;
  if (event.key >= '1' && event.key <= '4') onPick(Number(event.key) - 1);
  else if (event.key === '5' || event.key === 'n' || event.key === 'N') onNone();
  else if (event.key === 'h' || event.key === 'H') {
    if (useHint(state)) { sfx.click(); draw(); }
  }
});

// The clock: 4 ticks a second; the last 5 seconds tick out loud.
let lastWhole = -1;
setInterval(() => {
  if (state.mode !== MODE_PLAY || shotName) return; // staged shots hold still
  const timedOut = tick(state, 0.25);
  const whole = Math.ceil(state.timeLeft);
  if (whole !== lastWhole && whole <= 5 && whole > 0) { sfx.tick(); lastWhole = whole; }
  if (timedOut) { sfx.wrong(); draw(); return; }
  const fill = document.querySelector('.timer-fill');
  const text = document.querySelector('.timer-text');
  if (fill) fill.style.width = `${Math.max(0, (state.timeLeft / SECONDS_PER_ROUND) * 100)}%`;
  if (text) text.textContent = `${whole}s`;
  const timer = document.querySelector('.timer');
  if (timer) timer.classList.toggle('urgent', state.timeLeft <= 5);
}, 250);

// The playtest + screenshot hook: the live state, and a readiness flag
// the screenshot script waits for before it shoots.
window.__roots = { get state() { return state; }, version: '1.0.0' };
window.__shotReady = false;

if (shotName) {
  state = stageShot(shotName, Number.isFinite(seedParam) ? seedParam : 1);
  best = Math.max(best, state.score);
  draw();
  window.__shotReady = true;
} else {
  draw();
  window.__shotReady = true;
}
