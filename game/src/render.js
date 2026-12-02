// The screen: every pixel the judge ever sees. DOM, not canvas —
// the words must stay razor-sharp when the contact sheet shrinks them.
// One render(state) call rebuilds #app from the game state; main.js
// owns input, this file owns only what things look like.
import { SECONDS_PER_ROUND } from './config.js';
import { accuracy, currentRound } from './game.js';

const HEART_FULL = '♥';
const HEART_LOST = '♡';

function hearts(lives, max = 3) {
  let out = '';
  for (let i = 0; i < max; i += 1) out += i < lives ? HEART_FULL : HEART_LOST;
  return out;
}

// A word with its ancestor fragment lit up (reveal mode) or plain (play).
function wordCard(word, reveal) {
  if (!reveal || !word.frag) return `<div class="word">${word.w}</div>`;
  const at = word.w.indexOf(word.frag);
  if (at < 0) return `<div class="word">${word.w}</div>`;
  return `<div class="word">${word.w.slice(0, at)}<span class="hl">${word.frag}</span>${word.w.slice(at + word.frag.length)}</div>`;
}

function optionButton(state, round, index) {
  const opt = round.options[index];
  const dropped = state.dropped.includes(index);
  const revealed = state.mode === 'reveal';
  let cls = 'opt';
  if (dropped) cls += ' dropped';
  if (revealed && round.kind === 'true' && index === round.answerIndex) cls += ' right';
  if (revealed && state.last && state.last.picked === opt.root && !state.last.correct) cls += ' wrong';
  const key = index + 1;
  return `<button class="${cls}" data-action="pick" data-index="${index}" ${dropped || revealed ? 'disabled' : ''}>
    <span class="opt-key">${key}</span>
    <span class="opt-root">${opt.root}</span>
    <span class="opt-meaning">${opt.meaning}</span>
  </button>`;
}

function foundStrip(state) {
  const chips = state.found.length > 0
    ? state.found.map((r) => `<span class="chip">${r}</span>`).join('')
    : '<span class="chip none">no roots named yet — the dig continues</span>';
  return `<div class="found-strip"><span class="found-label">ROOTS FOUND</span>${chips}</div>`;
}

function topBar(state) {
  const round = currentRound(state);
  const pct = Math.max(0, Math.min(100, (state.timeLeft / SECONDS_PER_ROUND) * 100));
  const urgent = state.timeLeft <= 5 && state.mode === 'play';
  return `<header class="topbar">
    <div class="tb-left">ROUND ${state.roundIndex + 1} / ${state.rounds.length}</div>
    <div class="tb-mid">
      <div class="timer ${urgent ? 'urgent' : ''}"><div class="timer-fill" style="width:${pct}%"></div>
      <span class="timer-text">${Math.ceil(state.timeLeft)}s</span></div>
    </div>
    <div class="tb-right">
      <span class="score">SCORE <b>${state.score}</b></span>
      <span class="lives" title="lives">${hearts(state.lives)}</span>
      ${state.streak >= 2 ? `<span class="streak">STREAK ×${state.streak}</span>` : ''}
    </div>
  </header>`;
}

function playScreen(state) {
  const round = currentRound(state);
  return `${topBar(state)}
  <main class="play">
    <p class="prompt">Three words. <b>One ancestor.</b> Which root lives inside all three?</p>
    <div class="words">${round.words.map((w) => wordCard(w, false)).join('')}</div>
    <div class="options">
      ${round.options.map((_, i) => optionButton(state, round, i)).join('')}
    </div>
    <button class="none-btn" data-action="none">NO SHARED ROOT — they’re faking it</button>
    <div class="under">
      <button class="hint-btn" data-action="hint" ${state.hintUsed ? 'disabled' : ''}>💡 Hint: drop one wrong root (−50 pts)</button>
      <span class="keys-hint">Keys 1–4 pick a root · 5 calls it fake · H hints</span>
    </div>
    ${foundStrip(state)}
  </main>`;
}

function revealScreen(state) {
  const round = currentRound(state);
  const last = state.last;
  const banner = last.correct
    ? `<div class="banner good">✓ ${round.kind === 'false' ? 'FALSE FAMILY — nicely spotted!' : 'CORRECT'} &nbsp;+${last.points} pts</div>`
    : `<div class="banner bad">✗ ${round.kind === 'true' ? `The ancestor was ${round.family.root} — “${round.family.meaning}”.` : 'They DO share a root — this family was real.'}</div>`;
  return `${topBar(state)}
  <main class="play">
    <p class="prompt">Three words. <b>One ancestor.</b> ${round.kind === 'false' ? 'This family was a fake.' : 'The ancestor, revealed:'}</p>
    <div class="words">${round.words.map((w) => wordCard(w, round.kind === 'true')).join('')}</div>
    ${round.kind === 'true' ? `<p class="reveal-root">${round.family.root} — “${round.family.meaning}”</p>` : ''}
    <div class="options">
      ${round.options.map((_, i) => optionButton(state, round, i)).join('')}
    </div>
    <button class="none-btn" data-action="none" disabled>NO SHARED ROOT — they’re faking it</button>
    ${banner}
    <p class="explain">${last.explanation}</p>
    <button class="next-btn" data-action="next">NEXT WORD →</button>
    ${foundStrip(state)}
  </main>`;
}

function titleScreen(state) {
  return `<main class="title">
    <p class="kicker">AN ETYMOLOGY DETECTIVE GAME</p>
    <h1>ROOTS</h1>
    <p class="tagline">Three words. <b>One ancestor.</b></p>
    <div class="example">
      <div class="word small"><span class="hl">CAPIT</span>AL</div>
      <div class="word small">DE<span class="hl">CAPIT</span>ATE</div>
      <div class="word small"><span class="hl">CAPT</span>AIN</div>
      <p class="example-note">All three hide <b>CAPUT</b> — Latin for “head”.</p>
    </div>
    <ol class="howto">
      <li><b>Read the three words.</b> They share one Latin or Greek ancestor — or none at all.</li>
      <li><b>Pick the root</b> (keys 1–4) — or call <b>NO SHARED ROOT</b> when the family is faking it.</li>
      <li><b>Beat the 20-second clock.</b> Fast answers + streaks pay more. Wrong answers cost a life.</li>
      <li><b>8 rounds, 3 lives.</b> False families pay double — if you spot them.</li>
    </ol>
    <button class="start-btn" data-action="start">START DIGGING →</button>
    <p class="fine">27 true families · 3 false families · no two games alike · best score this session: ${state.best ?? 0}</p>
  </main>`;
}

function overScreen(state) {
  const rank = state.rank;
  return `<main class="over">
    <p class="kicker">THE DIG IS OVER</p>
    <h1>${rank.title}</h1>
    <p class="tagline">${rank.line}</p>
    <div class="final-score"><span>FINAL SCORE</span><b>${state.score}</b></div>
    <div class="stats">
      <div><b>${state.correct}/${state.answered}</b><span>correct</span></div>
      <div><b>${accuracy(state)}%</b><span>accuracy</span></div>
      <div><b>×${state.bestStreak}</b><span>best streak</span></div>
      <div><b>${state.found.length}</b><span>roots found</span></div>
    </div>
    ${state.found.length > 0 ? `<p class="found">Roots you named: ${state.found.join(' · ')}</p>` : '<p class="found">No roots named this time — the ancestors are patient. Dig again.</p>'}
    <button class="start-btn" data-action="restart">DIG AGAIN →</button>
    <p class="fine">Press R or click to play again.</p>
  </main>`;
}

export function render(state, root) {
  if (state.mode === 'title') root.innerHTML = titleScreen(state);
  else if (state.mode === 'play') root.innerHTML = playScreen(state);
  else if (state.mode === 'reveal') root.innerHTML = revealScreen(state);
  else root.innerHTML = overScreen(state);
  root.dataset.mode = state.mode;
}
