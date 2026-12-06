// Rendering: draws the letter tiles, chain, HUD, feedback and
// the end-of-round summary from the current game state.

export function collectElements() {
  return {
    score: document.getElementById("score"),
    time: document.getElementById("time"),
    chainCount: document.getElementById("chainCount"),
    bonus: document.getElementById("bonus"),
    tiles: document.getElementById("tiles"),
    feedback: document.getElementById("feedback"),
    chain: document.getElementById("chain"),
    input: document.getElementById("wordInput"),
    overlay: document.getElementById("endOverlay"),
    finalScore: document.getElementById("finalScore"),
    finalStats: document.getElementById("finalStats"),
    finalChain: document.getElementById("finalChain")
  };
}

export function renderAll(state, els) {
  renderTiles(state, els);
  renderChain(state, els);
  renderHud(state, els);
  renderFeedback(state, els);
  if (state.over) showEndScreen(state, els);
  else els.overlay.classList.add("hidden");
}

function renderTiles(state, els) {
  els.tiles.innerHTML = "";
  for (let i = 0; i < state.current.length; i++) {
    const tile = document.createElement("div");
    tile.className = "tile" + (i === state.lastChanged ? " changed" : "");
    tile.textContent = state.current[i];
    els.tiles.appendChild(tile);
  }
}

function renderChain(state, els) {
  els.chain.innerHTML = "";
  state.chain.forEach((word, i) => {
    if (i > 0) {
      const arrow = document.createElement("span");
      arrow.className = "arrow";
      arrow.textContent = "→";
      els.chain.appendChild(arrow);
    }
    const chip = document.createElement("span");
    chip.className = "word" + (i === state.chain.length - 1 ? " current" : "");
    chip.textContent = word;
    els.chain.appendChild(chip);
  });
}

function renderHud(state, els) {
  els.score.textContent = String(state.score);
  els.time.textContent = String(state.timeLeft);
  els.chainCount.textContent = String(state.chain.length);
  els.bonus.textContent = state.bonusLetter;
}

function renderFeedback(state, els) {
  els.feedback.textContent = state.feedback.text;
  els.feedback.className = "feedback " + state.feedback.kind;
}

function showEndScreen(state, els) {
  els.finalScore.textContent = String(state.score);
  els.finalStats.textContent =
    state.morphs + " morphs · chain of " + state.chain.length + " words";
  els.finalChain.textContent = state.chain.join(" → ");
  els.overlay.classList.remove("hidden");
}
