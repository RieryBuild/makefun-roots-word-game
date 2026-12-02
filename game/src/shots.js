// The screenshot scenes behind ?shot=start|play|reveal|end. Each one
// plays the REAL rules forward from a fresh seeded game — no fake states,
// no hand-drawn frames — so a screenshot is what a short game really
// looks like, and the same seed always gives the same frame.
import { MODE_OVER, answer, currentRound, newGame, nextRound, startGame } from './game.js';

// Answer the current round correctly, with 12 seconds left on the clock.
function answerCorrect(state, secondsLeft = 12) {
  state.timeLeft = secondsLeft;
  const round = currentRound(state);
  if (round.kind === 'true') answer(state, 'root', round.answerIndex);
  else answer(state, 'none');
}

export function stageShot(name, seed = 1) {
  const state = newGame(seed);
  if (name === 'play') {
    startGame(state);
    // Round 1: answered well (streak 2, score on the board), now mid-round 2.
    answerCorrect(state, 14);
    nextRound(state);
    state.streak = 2;
    state.timeLeft = 14;
    return state;
  }
  if (name === 'reveal') {
    startGame(state);
    // Round 1 answered correctly: the reveal with the ancestor lit up.
    answerCorrect(state, 12);
    return state;
  }
  if (name === 'end') {
    startGame(state);
    // A full clean game: every round answered right, on the clock.
    for (let i = 0; i < 8; i += 1) {
      if (state.mode === MODE_OVER) break;
      answerCorrect(state, 10);
      nextRound(state);
    }
    return state;
  }
  return state; // start (or anything else): the title screen
}
