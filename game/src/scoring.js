// Scoring: every morph earns a base plus the value of the new
// letter, and landing on the rotating bonus letter pays extra.

export const LETTER_SCORES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8,
  K: 5, L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1,
  U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10
};

const BONUS_CYCLE = ["E", "R", "A", "O", "L", "D", "M", "W", "C", "P"];

export function bonusLetterFor(morphCount) {
  return BONUS_CYCLE[Math.floor(morphCount / 3) % BONUS_CYCLE.length];
}

export function scoreMorph(from, to, bonusLetter) {
  let changed = -1;
  for (let i = 0; i < from.length; i++) {
    if (from[i] !== to[i]) changed = i;
  }
  const letter = to[changed];
  const letterValue = LETTER_SCORES[letter] || 1;
  const bonusHit = letter === bonusLetter;
  const points = 10 + letterValue + (bonusHit ? 20 : 0);
  return { points, changedIndex: changed, changedLetter: letter, letterValue, bonusHit };
}
