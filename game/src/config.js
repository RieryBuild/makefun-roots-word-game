// ROOTS — Three Words, One Ancestor. Tuning knobs, one place.
export const ROUNDS_PER_GAME = 8;
export const TRUE_ROUNDS = 6;
export const FALSE_ROUNDS = 2;
export const SECONDS_PER_ROUND = 20;
export const LIVES_PER_GAME = 3;
export const OPTIONS_PER_ROUND = 4; // root options; NO SHARED ROOT is a 5th button
export const BASE_POINTS = 100;
export const TIME_BONUS_PER_SECOND = 5;
export const STREAK_BONUS = 25;
export const FALSE_ROUND_BONUS = 50; // spotting a false family pays extra
export const HINT_COST = 50; // drops one wrong root; paid from the round's points

// End-of-game ranks, by score.
export const RANKS = [
  { min: 0, title: 'Sprout', line: 'Every etymologist starts as a sprout.' },
  { min: 400, title: 'Seedling', line: 'The roots are starting to show.' },
  { min: 800, title: 'Rooted', line: 'You can smell a Latin root at twenty paces.' },
  { min: 1200, title: 'Lexicographer', line: 'Dictionaries fear you a little.' },
  { min: 1600, title: 'Etymologist Laureate', line: 'Three words walk in. You name their ancestor.' },
];

export function rankFor(score) {
  let rank = RANKS[0];
  for (const r of RANKS) if (score >= r.min) rank = r;
  return rank;
}
