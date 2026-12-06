// Entry point: wires keyboard and buttons to the game rules,
// runs the round timer, and sets up screenshot scenes on request.

import { createGame, endRound, startNewChain, submitMorph, tickTimer, useHint } from "./game.js";
import { collectElements, renderAll } from "./render.js";

const els = collectElements();
let state = createGame("COLD");
let timerId = null;

function refresh() {
  renderAll(state, els);
}

function startTimer() {
  stopTimer();
  timerId = setInterval(() => {
    tickTimer(state);
    refresh();
    if (state.over) stopTimer();
  }, 1000);
}

function stopTimer() {
  if (timerId !== null) clearInterval(timerId);
  timerId = null;
}

function restartRound() {
  state = createGame();
  els.input.value = "";
  refresh();
  startTimer();
  els.input.focus();
}

document.getElementById("morphForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const result = submitMorph(state, els.input.value);
  if (result.ok) els.input.value = "";
  refresh();
  els.input.focus();
});

els.input.addEventListener("input", () => {
  els.input.value = els.input.value.toUpperCase().replace(/[^A-Z]/g, "");
});

document.getElementById("hintBtn").addEventListener("click", () => {
  useHint(state);
  refresh();
  els.input.focus();
});

document.getElementById("newChainBtn").addEventListener("click", () => {
  startNewChain(state);
  els.input.value = "";
  refresh();
  els.input.focus();
});

document.getElementById("restartBtn").addEventListener("click", restartRound);
document.getElementById("playAgainBtn").addEventListener("click", restartRound);

function setupShotScene(name) {
  stopTimer();
  state = createGame("COLD");
  if (name === "play") {
    submitMorph(state, "CORD");
    submitMorph(state, "WORD");
    submitMorph(state, "WARD");
    state.timeLeft = 49;
    els.input.value = "WAR";
  } else if (name === "end") {
    submitMorph(state, "CORD");
    submitMorph(state, "WORD");
    submitMorph(state, "WARD");
    submitMorph(state, "WARM");
    submitMorph(state, "FARM");
    submitMorph(state, "FORM");
    state.timeLeft = 0;
    endRound(state);
  }
  refresh();
}

const shot = new URLSearchParams(location.search).get("shot");
if (shot === "start" || shot === "play" || shot === "end") {
  setupShotScene(shot);
} else {
  refresh();
  startTimer();
  els.input.focus();
}
