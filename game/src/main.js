// main.js: Twin Lantern Rooms game engine.
// Two painted panels, one set of differences, a lens, a hint bell and a clock.

import { workshopScene } from "./scene-workshop.js";
import { marketScene } from "./scene-market.js";
import { glasshouseScene } from "./scene-glasshouse.js";
import { trainScene } from "./scene-train.js";
import {
  playFindChime, playHintBell, playMistakeThud, playTimeWarning, playWinArpeggio,
  toggleMute,
} from "./audio.js";

const SCENES = [workshopScene, marketScene, glasshouseScene, trainScene];
const DESIGN_W = 600;
const DESIGN_H = 520;
const PANEL_W = 612;
const PANEL_H = 530;
const PANEL_Y = 14;
const PANEL_X = [16, 652];
const SCALE_X = PANEL_W / DESIGN_W;
const SCALE_Y = PANEL_H / DESIGN_H;

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const els = {
  sceneName: document.getElementById("sceneName"),
  foundCount: document.getElementById("foundCount"),
  leftCount: document.getElementById("leftCount"),
  timerText: document.getElementById("timerText"),
  timerBar: document.getElementById("timerBar"),
  scoreText: document.getElementById("scoreText"),
  streakText: document.getElementById("streakText"),
  hintText: document.getElementById("hintText"),
  hintBtn: document.getElementById("hintBtn"),
  lensBtn: document.getElementById("lensBtn"),
  pauseBtn: document.getElementById("pauseBtn"),
  restartBtn: document.getElementById("restartBtn"),
  nextBtn: document.getElementById("nextBtn"),
  status: document.getElementById("status"),
  sceneBtns: [...document.querySelectorAll(".sceneBtn")],
};
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  sceneIndex: 0,
  found: new Set(),
  foundAt: new Map(),
  mistakes: [],
  bursts: [],
  score: 0,
  streak: 0,
  bestStreak: 0,
  hints: 3,
  timeLeft: SCENES[0].timeLimit,
  paused: false,
  finished: null,
  hintIndex: -1,
  hintUntil: 0,
  lensOn: false,
  lensHeld: false,
  pointer: null,
  keyboardCursor: null,
  message: "Find 12 differences. Click either picture when you spot one.",
  shakeUntil: 0,
  warnedAt: -1,
  shotMode: false,
  elapsed: 0,
};

// Each scene is painted once per twin onto its own canvas; the lens then
// magnifies real pixels of that painting instead of repainting the room.
const panelCache = new Map();
function renderPanelCanvas(scene, variant) {
  const key = `${scene.id}-${variant}`;
  if (panelCache.has(key)) return panelCache.get(key);
  const off = document.createElement("canvas");
  off.width = PANEL_W;
  off.height = PANEL_H;
  const octx = off.getContext("2d");
  octx.scale(SCALE_X, SCALE_Y);
  scene.draw(octx, variant);
  panelCache.set(key, off);
  return off;
}

function currentScene() {
  return SCENES[state.sceneIndex];
}

function remainingCount() {
  return currentScene().diffs.length - state.found.size;
}

function setMessage(text) {
  state.message = text;
  els.status.textContent = text;
}

function formatTime(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function refreshHud() {
  const scene = currentScene();
  els.sceneName.textContent = `${state.sceneIndex + 1}. ${scene.title}`;
  els.foundCount.textContent = `${state.found.size} found`;
  const left = remainingCount();
  els.leftCount.textContent = left === 1 ? "1 left" : `${left} left`;
  els.timerText.textContent = formatTime(state.timeLeft);
  const urgent = state.timeLeft <= 30 && !state.finished;
  els.timerText.classList.toggle("urgent", urgent);
  els.timerBar.classList.toggle("urgent", urgent);
  els.timerBar.style.width = `${Math.max(0, (state.timeLeft / scene.timeLimit) * 100)}%`;
  els.scoreText.textContent = `Score ${state.score}`;
  els.streakText.textContent = `Streak x${state.streak}`;
  els.hintText.textContent = `Hints ${state.hints}`;
  els.hintBtn.disabled = state.hints <= 0 || Boolean(state.finished);
  els.lensBtn.setAttribute("aria-pressed", String(state.lensOn));
  els.pauseBtn.textContent = state.paused ? "Resume (P)" : "Pause (P)";
  els.nextBtn.hidden = state.finished !== "won";
  els.sceneBtns.forEach((btn, i) => btn.classList.toggle("active", i === state.sceneIndex));
}

function startScene(index, keepScore = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.foundAt = new Map();
  state.mistakes = [];
  state.bursts = [];
  state.streak = 0;
  state.hints = 3;
  state.timeLeft = currentScene().timeLimit;
  state.paused = false;
  state.finished = null;
  state.hintIndex = -1;
  state.warnedAt = -1;
  if (!keepScore) state.score = 0;
  setMessage(`Find ${currentScene().diffs.length} differences in ${currentScene().title}. Click either picture.`);
  refreshHud();
}

// A guess in design coordinates, from either panel, mouse or keyboard.
function makeGuess(x, y, now) {
  if (state.paused || state.finished) return;
  const scene = currentScene();
  let best = -1;
  let bestDistance = Infinity;
  scene.diffs.forEach((diff, i) => {
    const distance = Math.hypot(diff.x - x, diff.y - y);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = i;
    }
  });
  const diff = scene.diffs[best];
  if (bestDistance <= diff.r + 12) {
    if (state.found.has(best)) {
      setMessage(`Already found: ${diff.label}. ${remainingCount()} to go.`);
      return;
    }
    state.found.add(best);
    state.foundAt.set(best, now);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    if (!reducedMotion) state.bursts.push({ x: diff.x, y: diff.y, at: now });
    playFindChime(state.streak);
    if (remainingCount() === 0) {
      const bonus = Math.ceil(state.timeLeft) * 5;
      state.score += bonus;
      state.finished = "won";
      playWinArpeggio();
      setMessage(`Room complete. Time bonus ${bonus}. Best streak x${state.bestStreak}.`);
    } else {
      setMessage(`Found: ${diff.label}. +${gained}. ${remainingCount()} still hiding.`);
    }
  } else {
    state.streak = 0;
    state.score = Math.max(0, state.score - 30);
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.mistakes.push({ x, y, at: now });
    if (!reducedMotion) state.shakeUntil = now + 0.28;
    playMistakeThud();
    setMessage("Not a difference. Five seconds gone, streak reset.");
    if (state.timeLeft <= 0) finishOutOfTime();
  }
  refreshHud();
}

function finishOutOfTime() {
  state.finished = "lost";
  setMessage(`Time up with ${remainingCount()} still hiding. Press R to try the room again.`);
  refreshHud();
}

function useHint(now) {
  if (state.paused || state.finished || state.hints <= 0) return;
  const unfound = currentScene().diffs
    .map((diff, i) => i)
    .filter((i) => !state.found.has(i));
  if (!unfound.length) return;
  state.hints -= 1;
  state.score = Math.max(0, state.score - 50);
  state.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = now + 2.8;
  playHintBell();
  setMessage(`The hint bell rings over one hiding place. ${state.hints} hints left.`);
  refreshHud();
}

function toggleLens() {
  state.lensOn = !state.lensOn;
  setMessage(state.lensOn
    ? "Lens on. Move it over either picture to study the details."
    : "Lens off. Click a difference in either picture.");
  refreshHud();
}

function togglePause() {
  if (state.finished) return;
  state.paused = !state.paused;
  setMessage(state.paused ? "Paused. The lanterns wait with you." : "Back to the hunt.");
  refreshHud();
}

// ---- drawing -------------------------------------------------------------

function drawWoodFrame(x) {
  ctx.fillStyle = "#4a2c17";
  ctx.fillRect(x - 8, PANEL_Y - 8, PANEL_W + 16, PANEL_H + 16);
  ctx.fillStyle = "#6b4226";
  ctx.fillRect(x - 8, PANEL_Y - 8, PANEL_W + 16, 8);
  ctx.fillRect(x - 8, PANEL_Y + PANEL_H, PANEL_W + 16, 8);
  ctx.strokeStyle = "#e9a13b";
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 4, PANEL_Y - 4, PANEL_W + 8, PANEL_H + 8);
  for (const [cx, cy] of [[x - 8, PANEL_Y - 8], [x + PANEL_W, PANEL_Y - 8],
    [x - 8, PANEL_Y + PANEL_H], [x + PANEL_W, PANEL_Y + PANEL_H]]) {
    ctx.beginPath();
    ctx.arc(cx + 4, cy + 4, 3.4, 0, Math.PI * 2);
    ctx.fillStyle = "#e9a13b";
    ctx.fill();
  }
}

function drawFoundMarker(diff, panelX, now, foundAt) {
  const cx = panelX + diff.x * SCALE_X;
  const cy = PANEL_Y + diff.y * SCALE_Y;
  const age = Math.min(1, Math.max(0, (now - foundAt) / 0.45));
  const pop = reducedMotion ? 1 : 0.6 + 0.4 * age + Math.sin(age * Math.PI) * 0.12;
  const r = (diff.r * 0.84 + 6) * pop;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = "#fff7e0";
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = "#e2543a";
  ctx.lineWidth = 4.4;
  ctx.stroke();
  // Check badge at the ring's shoulder.
  const bx = cx + r * 0.72;
  const by = cy - r * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fillStyle = "#1f5a54";
  ctx.fill();
  ctx.strokeStyle = "#fff7e0";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 6, by);
  ctx.lineTo(bx - 1.5, by + 5);
  ctx.lineTo(bx + 7, by - 5);
  ctx.strokeStyle = "#fff7e0";
  ctx.lineWidth = 3.6;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function drawBurst(burst, panelX, now) {
  const age = (now - burst.at) / 0.7;
  if (age < 0 || age > 1) return;
  const cx = panelX + burst.x * SCALE_X;
  const cy = PANEL_Y + burst.y * SCALE_Y;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.3;
    const d = 18 + age * 46;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 4.4 * (1 - age) + 1.4, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? "#f6c66b" : "#fff7e0";
    ctx.globalAlpha = 1 - age;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function drawHintRing(diff, panelX, now) {
  const cx = panelX + diff.x * SCALE_X;
  const cy = PANEL_Y + diff.y * SCALE_Y;
  const pulse = reducedMotion ? 0.5 : (Math.sin(now * 6) + 1) / 2;
  for (const [radius, alpha] of [[diff.r + 4 + pulse * 8, 0.95], [diff.r + 16 + pulse * 13, 0.45]]) {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(246,198,107,${alpha})`;
    ctx.lineWidth = 5;
    ctx.setLineDash([12, 9]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.beginPath();
  ctx.arc(cx, cy - diff.r - 34 - pulse * 6, 11, 0, Math.PI * 2);
  ctx.fillStyle = "#e9a13b";
  ctx.fill();
  ctx.fillStyle = "#33200c";
  ctx.font = "700 15px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("?", cx, cy - diff.r - 29 - pulse * 6);
  ctx.textAlign = "left";
}

function drawMistakeMark(mark, panelX, now) {
  const age = now - mark.at;
  if (age > 0.9) return;
  const cx = panelX + mark.x * SCALE_X;
  const cy = PANEL_Y + mark.y * SCALE_Y;
  ctx.strokeStyle = `rgba(226,84,58,${1 - age / 0.9})`;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx - 14, cy - 14);
  ctx.lineTo(cx + 14, cy + 14);
  ctx.moveTo(cx + 14, cy - 14);
  ctx.lineTo(cx - 14, cy + 14);
  ctx.stroke();
}

// The lens magnifies the painted panel under the pointer, ring and handle
// included, so a player can study one detail without losing the whole room.
function drawLens(now) {
  if (!(state.lensOn || state.lensHeld) || !state.pointer) return;
  const { panel, x, y } = state.pointer;
  const panelX = PANEL_X[panel];
  const cx = panelX + x * SCALE_X;
  const cy = PANEL_Y + y * SCALE_Y;
  const radius = 96;
  const zoom = 1.9;
  const source = renderPanelCanvas(currentScene(), panel);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "#f7ecd2";
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
  ctx.drawImage(
    source,
    x * SCALE_X - radius / zoom, y * SCALE_Y - radius / zoom,
    (radius * 2) / zoom, (radius * 2) / zoom,
    cx - radius, cy - radius, radius * 2, radius * 2,
  );
  // Found markers inside the lens, magnified with the painting.
  for (const i of state.found) {
    const diff = currentScene().diffs[i];
    const mx = cx + (diff.x - x) * SCALE_X * zoom;
    const my = cy + (diff.y - y) * SCALE_Y * zoom;
    ctx.beginPath();
    ctx.arc(mx, my, (diff.r + 7) * zoom, 0, Math.PI * 2);
    ctx.strokeStyle = "#e2543a";
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  ctx.restore();
  // Brass rim, glass shine and handle.
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "#4a2c17";
  ctx.lineWidth = 11;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "#e9a13b";
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx - radius * 0.38, cy - radius * 0.42, radius * 0.34, Math.PI * 0.9, Math.PI * 1.45);
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.stroke();
  const hx = cx + radius * 0.72;
  const hy = cy + radius * 0.72;
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(hx + 44, hy + 44);
  ctx.strokeStyle = "#6b4226";
  ctx.lineWidth = 17;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(hx + 44, hy + 44);
  ctx.strokeStyle = "#8a5a32";
  ctx.lineWidth = 10;
  ctx.stroke();
  void now;
}

function drawProgressStrip() {
  const scene = currentScene();
  const total = scene.diffs.length;
  const startX = 28;
  for (let i = 0; i < total; i++) {
    const cx = startX + i * 30;
    ctx.beginPath();
    ctx.arc(cx, 572, 11, 0, Math.PI * 2);
    ctx.fillStyle = state.found.has(i) ? "#e9a13b" : "rgba(247,236,210,0.16)";
    ctx.fill();
    ctx.strokeStyle = "rgba(247,236,210,0.8)";
    ctx.lineWidth = 2;
    ctx.stroke();
    if (state.found.has(i)) {
      ctx.beginPath();
      ctx.moveTo(cx - 5, 572);
      ctx.lineTo(cx - 1, 577);
      ctx.lineTo(cx + 6, 566);
      ctx.strokeStyle = "#33200c";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.stroke();
    }
  }
  ctx.fillStyle = "#f7ecd2";
  ctx.font = "700 17px Georgia, serif";
  ctx.textAlign = "right";
  ctx.fillText(state.message, 1256, 579);
  ctx.textAlign = "left";
}

function drawOverlayPlaque(title, lines) {
  ctx.fillStyle = "rgba(18,34,32,0.62)";
  ctx.fillRect(0, 0, 1280, 600);
  const w = 560;
  const h = 210;
  const x = (1280 - w) / 2;
  const y = (600 - h) / 2 - 20;
  ctx.fillStyle = "#fff7e0";
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 16);
  ctx.fill();
  ctx.strokeStyle = "#6b4226";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = "#173f3c";
  ctx.font = "700 40px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(title, 640, y + 64);
  ctx.font = "19px Georgia, serif";
  ctx.fillStyle = "#4a3a28";
  lines.forEach((lineText, i) => ctx.fillText(lineText, 640, y + 108 + i * 30));
  ctx.textAlign = "left";
}

function drawGame(now) {
  ctx.clearRect(0, 0, 1280, 600);
  const shake = now < state.shakeUntil && !reducedMotion
    ? Math.sin(now * 70) * 4 : 0;
  ctx.save();
  ctx.translate(shake, 0);
  const scene = currentScene();
  for (let panel = 0; panel < 2; panel++) {
    drawWoodFrame(PANEL_X[panel]);
    ctx.drawImage(renderPanelCanvas(scene, panel), PANEL_X[panel], PANEL_Y);
    // Panel plaque: A and B, small and out of the picture's way.
    ctx.fillStyle = "#173f3c";
    ctx.beginPath();
    ctx.roundRect(PANEL_X[panel] + 10, PANEL_Y + PANEL_H - 38, 34, 28, 7);
    ctx.fill();
    ctx.fillStyle = "#f6c66b";
    ctx.font = "700 18px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(panel === 0 ? "A" : "B", PANEL_X[panel] + 27, PANEL_Y + PANEL_H - 18);
    ctx.textAlign = "left";
    for (const i of state.found) {
      drawFoundMarker(scene.diffs[i], PANEL_X[panel], now, state.foundAt.get(i) ?? 0);
    }
    if (state.hintIndex >= 0 && now < state.hintUntil) {
      drawHintRing(scene.diffs[state.hintIndex], PANEL_X[panel], now);
    }
    for (const mark of state.mistakes) drawMistakeMark(mark, PANEL_X[panel], now);
    for (const burst of state.bursts) drawBurst(burst, PANEL_X[panel], now);
  }
  drawLens(now);
  if (state.keyboardCursor && !state.finished) {
    const { panel, x, y } = state.keyboardCursor;
    const cx = PANEL_X[panel] + x * SCALE_X;
    const cy = PANEL_Y + y * SCALE_Y;
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.strokeStyle = "#fff7e0";
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.strokeStyle = "#1f5a54";
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = "#e2543a";
    ctx.fill();
  }
  ctx.restore();
  drawProgressStrip();
  if (state.paused) {
    drawOverlayPlaque("Paused", ["The two rooms are waiting.", "Press P or Resume to keep hunting."]);
  } else if (state.finished === "won") {
    drawOverlayPlaque("Room complete", [
      `Every difference found in ${scene.title}.`,
      `Score ${state.score}. Press Next scene for a harder room.`,
    ]);
  } else if (state.finished === "lost") {
    drawOverlayPlaque("Time up", [
      `${remainingCount()} differences stayed hidden this time.`,
      "Press R to restart the room.",
    ]);
  }
}

// ---- input ---------------------------------------------------------------

function pointerToDesign(event) {
  const rect = canvas.getBoundingClientRect();
  const px = ((event.clientX - rect.left) / rect.width) * 1280;
  const py = ((event.clientY - rect.top) / rect.height) * 600;
  for (let panel = 0; panel < 2; panel++) {
    const x = (px - PANEL_X[panel]) / SCALE_X;
    const y = (py - PANEL_Y) / SCALE_Y;
    if (x >= 0 && x <= DESIGN_W && y >= 0 && y <= DESIGN_H) return { panel, x, y };
  }
  return null;
}

canvas.addEventListener("pointermove", (event) => {
  const pos = pointerToDesign(event);
  if (pos) state.pointer = pos;
});
canvas.addEventListener("pointerdown", (event) => {
  canvas.focus();
  const pos = pointerToDesign(event);
  if (!pos) return;
  state.pointer = pos;
  if (event.button === 2) {
    state.lensHeld = true;
    return;
  }
  if (event.button === 0) makeGuess(pos.x, pos.y, state.elapsed);
});
window.addEventListener("pointerup", (event) => {
  if (event.button === 2) state.lensHeld = false;
});
canvas.addEventListener("contextmenu", (event) => event.preventDefault());

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) event.preventDefault();
  if (key === "h") useHint(state.elapsed);
  else if (key === "z") toggleLens();
  else if (key === "p") togglePause();
  else if (key === "m") setMessage(toggleMute() ? "Sound off. Press M to bring the chimes back." : "Sound on.");
  else if (key === "r") startScene(state.sceneIndex);
  else if (["1", "2", "3", "4"].includes(key)) startScene(Number(key) - 1);
  else if (key.startsWith("arrow")) {
    if (!state.keyboardCursor) state.keyboardCursor = { panel: 0, x: 300, y: 260 };
    const step = event.shiftKey ? 42 : 16;
    const cursor = state.keyboardCursor;
    if (key === "arrowleft") cursor.x = Math.max(8, cursor.x - step);
    if (key === "arrowright") cursor.x = Math.min(DESIGN_W - 8, cursor.x + step);
    if (key === "arrowup") cursor.y = Math.max(8, cursor.y - step);
    if (key === "arrowdown") cursor.y = Math.min(DESIGN_H - 8, cursor.y + step);
    state.pointer = { ...cursor };
    setMessage("Arrow keys move the ring. Enter marks a difference.");
  } else if (key === "enter" && state.keyboardCursor) {
    makeGuess(state.keyboardCursor.x, state.keyboardCursor.y, state.elapsed);
  }
});

els.hintBtn.addEventListener("click", () => useHint(state.elapsed));
els.lensBtn.addEventListener("click", toggleLens);
els.pauseBtn.addEventListener("click", togglePause);
els.restartBtn.addEventListener("click", () => startScene(state.sceneIndex));
els.nextBtn.addEventListener("click", () => {
  startScene((state.sceneIndex + 1) % SCENES.length);
});
els.sceneBtns.forEach((btn, i) => btn.addEventListener("click", () => startScene(i)));

// ---- screenshot states -----------------------------------------------------
// ?shot=cover|market|glasshouse|train stages a real mid-game moment so the
// entry screenshots show the game itself: markers, counter, lens, hint.
function applyShotState(name) {
  const presets = {
    cover: {
      scene: 0, found: [0, 1, 2, 8, 10], timeLeft: 107, score: 640,
      streak: 4, hints: 3, lens: { panel: 0, x: 292, y: 224 },
      message: "Found: the word on the painted sign. 7 still hiding.",
    },
    market: {
      scene: 1, found: [0, 3, 5], timeLeft: 84, score: 380,
      streak: 2, hints: 2, hintIndex: 4,
      message: "The hint bell rings over one hiding place. 9 still hiding.",
    },
    glasshouse: {
      scene: 2, found: [0, 3, 4, 5, 7, 8], timeLeft: 72, score: 920,
      streak: 6, hints: 2,
      message: "Found: the spots on the toadstool cap. 6 still hiding.",
    },
    train: {
      scene: 3, found: [0, 1, 2, 3, 4, 6, 7, 9, 10, 11], timeLeft: 38, score: 1530,
      streak: 5, hints: 1,
      message: "Found: the steam over the teacup. 2 still hiding.",
    },
  };
  const preset = presets[name];
  if (!preset) return false;
  state.shotMode = true;
  state.sceneIndex = preset.scene;
  state.found = new Set(preset.found);
  state.foundAt = new Map(preset.found.map((i) => [i, -10]));
  state.timeLeft = preset.timeLeft;
  state.score = preset.score;
  state.streak = preset.streak;
  state.hints = preset.hints;
  if (preset.hintIndex !== undefined) {
    state.hintIndex = preset.hintIndex;
    state.hintUntil = 9999;
  }
  if (preset.lens) {
    state.lensOn = true;
    state.pointer = preset.lens;
  }
  setMessage(preset.message);
  refreshHud();
  return true;
}

// ---- main loop -------------------------------------------------------------
let lastFrame = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.1, (nowMs - lastFrame) / 1000);
  lastFrame = nowMs;
  if (!state.shotMode) {
    state.elapsed += dt;
    if (!state.paused && !state.finished) {
      state.timeLeft -= dt;
      const whole = Math.ceil(state.timeLeft);
      if (whole <= 10 && whole > 0 && state.warnedAt !== whole) {
        state.warnedAt = whole;
        playTimeWarning();
      }
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        finishOutOfTime();
      }
      refreshHud();
    }
  } else {
    state.elapsed = 2.4; // fixed phase so hint rings and markers sit still
  }
  drawGame(state.elapsed);
  requestAnimationFrame(frame);
}

const shotName = new URLSearchParams(window.location.search).get("shot");
if (!applyShotState(shotName)) {
  startScene(0, false);
}
refreshHud();
requestAnimationFrame(frame);
