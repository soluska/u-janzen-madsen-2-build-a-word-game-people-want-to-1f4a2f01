// Game state and rules: a timed chain where each step changes
// exactly one letter into a new, unused dictionary word.

import { changedIndex, isWord, neighboursOf, pickRoot } from "./words.js";
import { bonusLetterFor, scoreMorph } from "./scoring.js";

export const ROUND_SECONDS = 75;
export const HINT_COST = 15;

export function createGame(root) {
  const start = root || pickRoot(null);
  return {
    current: start,
    chain: [start],
    used: new Set([start]),
    score: 0,
    morphs: 0,
    timeLeft: ROUND_SECONDS,
    bonusLetter: bonusLetterFor(0),
    lastChanged: -1,
    over: false,
    feedback: { kind: "info", text: "Change one letter in " + start + " to begin your chain." }
  };
}

export function submitMorph(state, raw) {
  const word = String(raw || "").trim().toUpperCase();
  if (state.over) return fail(state, "The round is over. Play again to keep morphing.");
  if (word.length !== 4) return fail(state, "Type a 4-letter word.");
  if (!/^[A-Z]+$/.test(word)) return fail(state, "Letters only — type a 4-letter word.");
  if (word === state.current) return fail(state, "That is the same word. Change one letter.");
  if (changedIndex(state.current, word) === -1) {
    return fail(state, "Change exactly ONE letter from " + state.current + ".");
  }
  if (!isWord(word)) return fail(state, word + " is not in the word list. Try another morph.");
  if (state.used.has(word)) return fail(state, word + " is already in your chain. Find a new word.");

  const scored = scoreMorph(state.current, word, state.bonusLetter);
  state.current = word;
  state.chain.push(word);
  state.used.add(word);
  state.morphs++;
  state.score += scored.points;
  state.lastChanged = scored.changedIndex;
  state.bonusLetter = bonusLetterFor(state.morphs);
  const bonusNote = scored.bonusHit ? " Bonus letter hit!" : "";
  state.feedback = {
    kind: "good",
    text: word + " accepted +" + scored.points + " pts." + bonusNote + " Next bonus letter: " + state.bonusLetter + "."
  };
  return { ok: true, points: scored.points };
}

function fail(state, text) {
  state.feedback = { kind: "bad", text };
  return { ok: false };
}

export function useHint(state) {
  if (state.over) return fail(state, "The round is over. Play again to keep morphing.");
  const options = neighboursOf(state.current, state.used);
  if (options.length === 0) {
    state.feedback = { kind: "hint", text: "No morphs left from " + state.current + ". Start a new chain!" };
    return { ok: false };
  }
  const suggestion = options[Math.floor(Math.random() * options.length)];
  state.score = Math.max(0, state.score - HINT_COST);
  state.feedback = { kind: "hint", text: "Hint (−" + HINT_COST + " pts): try " + suggestion + "." };
  return { ok: true, suggestion };
}

export function startNewChain(state) {
  const root = pickRoot(state.current);
  state.current = root;
  state.chain = [root];
  state.used = new Set([root]);
  state.lastChanged = -1;
  state.feedback = { kind: "info", text: "New chain! Change one letter in " + root + "." };
  return { ok: true };
}

export function tickTimer(state) {
  if (state.over) return;
  state.timeLeft--;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    endRound(state);
  }
}

export function endRound(state) {
  state.over = true;
  state.feedback = {
    kind: "info",
    text: "Time! Chain of " + state.chain.length + " words · final score " + state.score + "."
  };
}
