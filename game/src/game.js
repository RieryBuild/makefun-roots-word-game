// The game itself, as pure logic: no DOM, no timers, no sound in here,
// so the Node tests can drive a whole game and the browser only renders
// what this returns. A round is one family (true) or one look-alike trio
// (false); the player names the shared ancestor, or calls NO SHARED ROOT.
import {
  BASE_POINTS, FALSE_ROUNDS, FALSE_ROUND_BONUS, HINT_COST, LIVES_PER_GAME,
  OPTIONS_PER_ROUND, ROUNDS_PER_GAME, SECONDS_PER_ROUND, STREAK_BONUS,
  TIME_BONUS_PER_SECOND, TRUE_ROUNDS, rankFor,
} from './config.js';
import { FALSE_FAMILIES, FAMILIES, fairDecoys, fairFalseDecoys } from './roots.js';
import { mulberry32, sample, shuffle } from './random.js';

export const MODE_TITLE = 'title';
export const MODE_PLAY = 'play';
export const MODE_REVEAL = 'reveal';
export const MODE_OVER = 'over';

export const ANSWER_ROOT = 'root';
export const ANSWER_NONE = 'none';

export function newGame(seed) {
  const rand = mulberry32(seed ?? ((Math.random() * 0xffffffff) >>> 0));
  const trueSet = sample(FAMILIES, TRUE_ROUNDS, rand);
  const falseSet = sample(FALSE_FAMILIES, FALSE_ROUNDS, rand);
  const rounds = shuffle([
    ...trueSet.map((f) => makeTrueRound(f, rand)),
    ...falseSet.map((f) => makeFalseRound(f, rand)),
  ], rand);
  return {
    mode: MODE_TITLE,
    seed,
    rounds,
    roundIndex: 0,
    score: 0,
    lives: LIVES_PER_GAME,
    streak: 0,
    bestStreak: 0,
    correct: 0,
    answered: 0,
    timeLeft: SECONDS_PER_ROUND,
    hintUsed: false,
    dropped: [], // option indexes the hint removed this round
    last: null, // the reveal payload for the round just answered
    found: [], // roots named correctly, in order
  };
}

function makeTrueRound(family, rand) {
  const decoys = fairDecoys(family, OPTIONS_PER_ROUND - 1, rand);
  const options = shuffle([family, ...decoys], rand).map((f) => ({ root: f.root, meaning: f.meaning }));
  return {
    kind: 'true',
    family,
    words: family.words.map((x) => ({ ...x })),
    options,
    answerIndex: options.findIndex((o) => o.root === family.root),
  };
}

function makeFalseRound(falseFamily, rand) {
  const decoys = fairFalseDecoys(falseFamily.words, OPTIONS_PER_ROUND, rand);
  const options = shuffle(decoys, rand).map((f) => ({ root: f.root, meaning: f.meaning }));
  return {
    kind: 'false',
    family: null,
    words: falseFamily.words.map((w) => ({ w, frag: null })),
    note: falseFamily.note,
    options,
    answerIndex: -1, // no root is right; NO SHARED ROOT is the answer
  };
}

export function currentRound(state) {
  return state.rounds[state.roundIndex];
}

export function startGame(state) {
  state.mode = MODE_PLAY;
  state.timeLeft = SECONDS_PER_ROUND;
  return state;
}

export function roundPoints(state, secondsLeft) {
  const round = currentRound(state);
  let points = BASE_POINTS + Math.max(0, Math.round(secondsLeft)) * TIME_BONUS_PER_SECOND
    + state.streak * STREAK_BONUS;
  if (round.kind === 'false') points += FALSE_ROUND_BONUS;
  if (state.hintUsed) points = Math.max(25, points - HINT_COST);
  return points;
}

// Answer a round: `choice` is ANSWER_ROOT with an option index, or
// ANSWER_NONE for the NO SHARED ROOT button. Returns the reveal payload.
export function answer(state, choice, optionIndex) {
  if (state.mode !== MODE_PLAY) return null;
  const round = currentRound(state);
  const correct = round.kind === 'true'
    ? (choice === ANSWER_ROOT && optionIndex === round.answerIndex)
    : (choice === ANSWER_NONE);
  const picked = choice === ANSWER_ROOT ? round.options[optionIndex] : null;
  const points = correct ? roundPoints(state, state.timeLeft) : 0;
  state.answered += 1;
  state.last = {
    correct,
    picked: picked ? picked.root : null,
    pickedMeaning: picked ? picked.meaning : null,
    points,
    timeLeft: state.timeLeft,
    explanation: round.kind === 'true'
      ? `${round.family.root} means “${round.family.meaning}” — it lives inside all three words.`
      : round.note,
  };
  if (correct) {
    state.score += points;
    state.correct += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    if (round.kind === 'true') state.found.push(round.family.root);
  } else {
    state.lives -= 1;
    state.streak = 0;
  }
  state.mode = MODE_REVEAL;
  return state.last;
}

// The clock ran out: a wrong answer with no pick.
export function timeOut(state) {
  if (state.mode !== MODE_PLAY) return null;
  state.timeLeft = 0;
  return answer(state, ANSWER_ROOT, -1);
}

export function useHint(state) {
  if (state.mode !== MODE_PLAY || state.hintUsed) return false;
  const round = currentRound(state);
  const wrong = round.options.map((_, i) => i).filter((i) => i !== round.answerIndex);
  if (wrong.length === 0) return false;
  const drop = wrong[Math.floor(Math.random() * wrong.length)];
  state.dropped.push(drop);
  state.hintUsed = true;
  return true;
}

export function tick(state, dtSeconds) {
  if (state.mode !== MODE_PLAY) return false;
  state.timeLeft = Math.max(0, state.timeLeft - dtSeconds);
  if (state.timeLeft <= 0) {
    timeOut(state);
    return true;
  }
  return false;
}

// Move on after a reveal: next round, or the end screen when the game is done.
export function nextRound(state) {
  if (state.mode !== MODE_REVEAL) return state;
  if (state.lives <= 0 || state.roundIndex >= ROUNDS_PER_GAME - 1) {
    state.mode = MODE_OVER;
    state.rank = rankFor(state.score);
    return state;
  }
  state.roundIndex += 1;
  state.mode = MODE_PLAY;
  state.timeLeft = SECONDS_PER_ROUND;
  state.hintUsed = false;
  state.dropped = [];
  state.last = null;
  return state;
}

export function accuracy(state) {
  if (state.answered === 0) return 0;
  return Math.round((state.correct / state.answered) * 100);
}
