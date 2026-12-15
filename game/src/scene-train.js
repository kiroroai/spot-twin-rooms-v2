// scene-train.js: The Night Train to Elm Vale.
// Twelve differences ride along: a signal light, a ticket, a teacup's steam.

import {
  AMBER, AMBER_SOFT, CREAM, INK, LEAF, PAPER, RUST, SAGE, TEAL, TEAL_DARK,
  WOOD, WOOD_DARK, cat, circle, ellipse, fillRect, fillRoundRect, lantern,
  line, paintedSign, person, polygon, ring, seededRandom, smallLabel,
  softShadow, strokeRoundRect, warmFinish,
} from "./draw-kit.js";

export const trainScene = {
  id: "train",
  title: "The Night Train",
  timeLimit: 120,
  diffs: [
    { x: 150, y: 132, r: 32, label: "the moon outside the first window" },
    { x: 206, y: 176, r: 30, label: "the curtain tie beside the window" },
    { x: 300, y: 252, r: 34, label: "the word on the travel poster" },
    { x: 332, y: 84, r: 36, label: "the strap on the suitcase" },
    { x: 472, y: 92, r: 36, label: "the stripes on the carriage lamp" },
    { x: 452, y: 152, r: 34, label: "the signal light outside the window" },
    { x: 152, y: 332, r: 36, label: "the cover of the passenger's book" },
    { x: 302, y: 388, r: 34, label: "the steam over the teacup" },
    { x: 496, y: 366, r: 30, label: "the buttons on the seat back" },
    { x: 522, y: 322, r: 34, label: "the ticket in the conductor's hand" },
    { x: 98, y: 454, r: 34, label: "the bell on the sleeping cat's collar" },
    { x: 300, y: 488, r: 36, label: "the diamond in the carriage carpet" },
  ],
  draw: drawTrain,
};

function drawWindow(ctx, x, y, w, h, variant, kind) {
  fillRoundRect(ctx, x - 8, y - 8, w + 16, h + 16, 26, WOOD_DARK);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 20);
  ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, "#1d3557");
  sky.addColorStop(1, "#3d6b7a");
  fillRect(ctx, x, y, w, h, sky);
  const rand = seededRandom(x);
  for (let i = 0; i < 26; i++) {
    circle(ctx, x + 8 + rand() * (w - 16), y + 8 + rand() * (h * 0.55), 1.5, "rgba(255,247,224,0.9)");
  }
  if (kind === "moon") {
    if (variant === 0) {
      circle(ctx, x + w - 34, y + 36, 17, "#f6e3ae");
      circle(ctx, x + w - 27, y + 30, 15, "#243d5e");
    } else {
      circle(ctx, x + w - 34, y + 36, 16, "#f6e3ae");
      circle(ctx, x + w - 40, y + 31, 3.4, "rgba(180,150,90,0.6)");
    }
  }
  // Hills, pines and a passing farmhouse.
  polygon(ctx, [[x, y + h], [x, y + h * 0.62], [x + w * 0.4, y + h * 0.48], [x + w * 0.75, y + h * 0.66], [x + w, y + h * 0.56], [x + w, y + h]], "#22483f");
  for (let i = 0; i < 6; i++) {
    const px = x + 16 + i * (w / 6) + rand() * 8;
    const py = y + h * 0.78;
    polygon(ctx, [[px, py - 34], [px + 11, py], [px - 11, py]], "#17332c");
    fillRect(ctx, px - 2, py, 4, 9, WOOD_DARK);
  }
  fillRect(ctx, x + w * 0.58, y + h * 0.66, 30, 20, "#2c2118");
  polygon(ctx, [[x + w * 0.58 - 4, y + h * 0.66], [x + w * 0.58 + 15, y + h * 0.66 - 13], [x + w * 0.58 + 34, y + h * 0.66]], RUST);
  fillRect(ctx, x + w * 0.58 + 10, y + h * 0.66 + 6, 9, 9, AMBER_SOFT);
  if (kind === "signal") {
    line(ctx, x + w - 26, y + h * 0.42, x + w - 26, y + h * 0.86, INK, 5);
    fillRoundRect(ctx, x + w - 38, y + h * 0.3, 24, 44, 6, "#22262c");
    circle(ctx, x + w - 26, y + h * 0.3 + 12, 7, variant === 0 ? "#d94f3d" : "#4a4f57");
    circle(ctx, x + w - 26, y + h * 0.3 + 32, 7, variant === 0 ? "#4a4f57" : "#57b06a");
  }
  // Glass reflection streak.
  polygon(ctx, [[x + 18, y + h], [x + 52, y], [x + 76, y], [x + 42, y + h]], "rgba(255,255,255,0.10)");
  ctx.restore();
  strokeRoundRect(ctx, x, y, w, h, 20, WOOD, 5);
  // Curtains: the tie cord colour is a tell on the first window.
  for (const side of [0, 1]) {
    const cx = side === 0 ? x - 4 : x + w + 4;
    const dir = side === 0 ? 1 : -1;
    polygon(ctx, [
      [cx, y - 6], [cx + dir * 30, y + 2], [cx + dir * 13, y + h * 0.55],
      [cx + dir * 22, y + h + 4], [cx, y + h + 6],
    ], "#7d3a4a");
    for (let i = 0; i < 4; i++) {
      line(ctx, cx + dir * (6 + i * 6), y + 6, cx + dir * (5 + i * 4), y + h, "rgba(0,0,0,0.22)", 3);
    }
  }
  if (kind === "moon") {
    line(ctx, x + w - 2, y + h * 0.55, x + w + 20, y + h * 0.62, variant === 0 ? AMBER : TEAL, 6);
    circle(ctx, x + w + 20, y + h * 0.64, 5, variant === 0 ? AMBER : TEAL);
  }
}

function drawSeat(ctx, x, y, w, variant, tufted) {
  fillRoundRect(ctx, x, y, w, 118, 18, "#6d3a4a");
  strokeRoundRect(ctx, x, y, w, 118, 18, "#4e2733", 5);
  fillRoundRect(ctx, x + 12, y + 12, w - 24, 94, 14, "#7d4456");
  const rows = 3;
  const cols = 4;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (tufted && variant === 1 && r === 1 && c === 2) continue;
      const bx = x + 26 + c * ((w - 52) / (cols - 1));
      const by = y + 30 + r * 30;
      circle(ctx, bx, by, 4.4, "#4e2733");
      line(ctx, bx - 12, by - 12, bx + 12, by + 12, "rgba(0,0,0,0.14)", 2.4);
      line(ctx, bx + 12, by - 12, bx - 12, by + 12, "rgba(0,0,0,0.14)", 2.4);
    }
  }
  fillRoundRect(ctx, x - 6, y + 108, w + 12, 30, 12, "#5d3140");
  fillRect(ctx, x + 8, y + 138, 12, 26, WOOD_DARK);
  fillRect(ctx, x + w - 20, y + 138, 12, 26, WOOD_DARK);
}

function drawSuitcase(ctx, x, y, w, h, body, strap, variant, strapped) {
  fillRoundRect(ctx, x, y, w, h, 9, body);
  strokeRoundRect(ctx, x, y, w, h, 9, "rgba(43,33,24,0.65)", 3.4);
  line(ctx, x, y + h / 2, x + w, y + h / 2, "rgba(43,33,24,0.4)", 3);
  if (strapped) {
    fillRect(ctx, x + w * 0.24, y, 9, h, variant === 0 ? strap : TEAL);
    fillRect(ctx, x + w * 0.68, y, 9, h, variant === 0 ? strap : TEAL);
    fillRect(ctx, x + w * 0.24 - 2, y + h / 2 - 6, 13, 12, AMBER);
  }
  ctx.beginPath();
  ctx.arc(x + w / 2, y, 15, Math.PI, 0);
  ctx.strokeStyle = WOOD_DARK;
  ctx.lineWidth = 5;
  ctx.stroke();
  fillRoundRect(ctx, x + w * 0.42, y + h * 0.62, 26, 15, 3, PAPER);
  smallLabel(ctx, x + w * 0.42 + 13, y + h * 0.62 + 12, "ELM", 10, RUST);
}

function drawTrain(ctx, variant) {
  // Panelled carriage wall in deep teal with wood trim.
  fillRect(ctx, 0, 0, 600, 520, "#24524c");
  for (let px = 0; px < 600; px += 75) {
    fillRect(ctx, px, 0, 4, 430, "rgba(0,0,0,0.22)");
    strokeRoundRect(ctx, px + 10, 268, 55, 120, 8, "rgba(246,198,107,0.28)", 3);
  }
  fillRect(ctx, 0, 258, 600, 8, WOOD);
  fillRect(ctx, 0, 428, 600, 92, "#5d3140");
  // Carpet with a border pattern; the centre diamond changes.
  polygon(ctx, [[70, 520], [150, 440], [450, 440], [530, 520]], "#7d3a4a");
  polygon(ctx, [[104, 520], [168, 456], [432, 456], [496, 520]], "#8c4456");
  polygon(ctx, [[300, 458], [336, 488], [300, 518], [264, 488]], variant === 0 ? AMBER : TEAL);
  polygon(ctx, [[300, 472], [318, 488], [300, 504], [282, 488]], CREAM);
  for (const rx of [196, 404]) polygon(ctx, [[rx, 470], [214, 488], [196, 506], [178, 488]], AMBER_SOFT);
  // Luggage rack with suitcases, a hatbox and a plant.
  fillRect(ctx, 238, 118, 210, 9, WOOD_DARK);
  for (let i = 0; i < 9; i++) line(ctx, 248 + i * 24, 118, 248 + i * 24, 134, WOOD_DARK, 4);
  drawSuitcase(ctx, 282, 62, 104, 56, "#a65a2e", RUST, variant, true);
  drawSuitcase(ctx, 392, 74, 62, 44, TEAL, AMBER, variant, false);
  ellipse(ctx, 262, 104, 24, 15, "#c9b18a");
  fillRect(ctx, 238, 88, 48, 10, "#a98f66");
  // Carriage lamp with striped shade.
  line(ctx, 472, 0, 472, 46, INK, 3);
  polygon(ctx, [[436, 104], [508, 104], [490, 50], [454, 50]], "#7d3a4a");
  const lampStripes = variant === 0 ? 3 : 2;
  for (let i = 0; i < lampStripes; i++) {
    const sy = 64 + i * 14;
    const half = 22 + i * 6;
    line(ctx, 472 - half, sy, 472 + half, sy, AMBER, 5);
  }
  circle(ctx, 472, 110, 10, "#ffd98a");
  const glow = ctx.createRadialGradient(472, 112, 4, 472, 112, 104);
  glow.addColorStop(0, "rgba(246,198,107,0.42)");
  glow.addColorStop(1, "rgba(246,198,107,0)");
  fillRect(ctx, 368, 8, 208, 208, glow);
  lantern(ctx, 52, 74, 0.85, true);
  drawWindow(ctx, 36, 96, 148, 142, variant, "moon");
  drawWindow(ctx, 416, 126, 148, 128, variant, "signal");
  // Travel poster between the windows.
  fillRoundRect(ctx, 238, 150, 124, 122, 6, PAPER);
  strokeRoundRect(ctx, 238, 150, 124, 122, 6, WOOD_DARK, 5);
  polygon(ctx, [[246, 226], [282, 184], [312, 212], [336, 190], [354, 226]], TEAL);
  circle(ctx, 330, 176, 13, AMBER);
  fillRect(ctx, 246, 226, 108, 8, "#33555c");
  smallLabel(ctx, 300, 252, variant === 0 ? "NIGHT MAIL" : "NIGHT MALL", 17, TEAL_DARK);
  smallLabel(ctx, 300, 166, "ELM VALE", 13, RUST);
  // Route map strip with station dots.
  fillRoundRect(ctx, 216, 286, 168, 34, 6, CREAM);
  strokeRoundRect(ctx, 216, 286, 168, 34, 6, WOOD_DARK, 3);
  line(ctx, 232, 303, 368, 303, TEAL, 4);
  for (let i = 0; i < 5; i++) {
    circle(ctx, 238 + i * 31, 303, 6, i === 3 ? RUST : PAPER);
    ring(ctx, 238 + i * 31, 303, 6, TEAL_DARK, 2.6);
  }
  // Seats and passengers.
  drawSeat(ctx, 30, 306, 196, variant, false);
  drawSeat(ctx, 374, 306, 196, variant, true);
  person(ctx, 104, 430, 1.06, "#33555c", "#e8b48c", null, { hair: "#6d4a2e", scarf: AMBER_SOFT });
  // Open book: its cover colour is the tell.
  polygon(ctx, [[118, 318], [152, 306], [152, 348], [118, 358]], variant === 0 ? RUST : TEAL);
  polygon(ctx, [[186, 318], [152, 306], [152, 348], [186, 358]], PAPER);
  for (let i = 0; i < 4; i++) {
    line(ctx, 158, 316 + i * 9, 180, 322 + i * 9, "#9aa3ad", 2.4);
    line(ctx, 126, 324 + i * 8, 146, 318 + i * 8, "rgba(255,247,224,0.8)", 2.4);
  }
  person(ctx, 452, 430, 1.02, "#5b4a68", "#8a5a3a", "#2b2118", {
    hatBand: AMBER, buttons: 3, glasses: true,
  });
  softShadow(ctx, 300, 466, 58, 9);
  softShadow(ctx, 548, 504, 40);
  // Table with teapot, cup and biscuits between the seats.
  fillRect(ctx, 240, 392, 120, 12, WOOD);
  fillRect(ctx, 292, 404, 16, 52, WOOD_DARK);
  ellipse(ctx, 300, 458, 34, 8, WOOD_DARK);
  ellipse(ctx, 272, 378, 24, 17, TEAL_DARK);
  polygon(ctx, [[250, 374], [234, 362], [252, 386]], TEAL_DARK);
  ctx.beginPath();
  ctx.arc(296, 376, 11, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = TEAL_DARK;
  ctx.lineWidth = 5;
  ctx.stroke();
  circle(ctx, 272, 360, 6, AMBER);
  // Teacup: two curls of steam, or one, in the twin.
  fillRoundRect(ctx, 318, 378, 30, 17, 5, PAPER);
  strokeRoundRect(ctx, 318, 378, 30, 17, 5, RUST, 3);
  ellipse(ctx, 333, 397, 21, 5, CREAM);
  ctx.beginPath();
  ctx.moveTo(326, 370);
  ctx.bezierCurveTo(318, 356, 334, 348, 326, 334);
  ctx.strokeStyle = "rgba(255,247,224,0.9)";
  ctx.lineWidth = 3.4;
  ctx.stroke();
  if (variant === 0) {
    ctx.beginPath();
    ctx.moveTo(340, 370);
    ctx.bezierCurveTo(332, 356, 348, 348, 340, 334);
    ctx.stroke();
  }
  ellipse(ctx, 262, 396, 20, 6, CREAM);
  circle(ctx, 256, 392, 7, "#c98d64");
  circle(ctx, 268, 392, 7, "#b57a4e");
  // Conductor at the right with a ticket punch; ticket colour changes.
  person(ctx, 548, 500, 1.18, TEAL_DARK, "#c98a5e", TEAL_DARK, { hatBand: AMBER, buttons: 4 });
  fillRoundRect(ctx, 508, 306, 30, 20, 3, variant === 0 ? AMBER_SOFT : "#a8d3d8");
  strokeRoundRect(ctx, 508, 306, 30, 20, 3, WOOD_DARK, 2.4);
  smallLabel(ctx, 523, 320, "ELM", 11, RUST);
  circle(ctx, 548, 410, 13, AMBER);
  ring(ctx, 548, 410, 13, WOOD_DARK, 3);
  line(ctx, 548, 410, 548, 400, INK, 3);
  line(ctx, 548, 410, 556, 414, INK, 3);
  // Sleeping cat on a cushion, collar bell present or missing.
  ellipse(ctx, 98, 470, 52, 15, "#7fae7a");
  ellipse(ctx, 98, 464, 46, 13, "#93bf8c");
  cat(ctx, 98, 464, 0.92, "#3a3f4a", {
    collar: RUST, bell: variant === 0, tailStripes: 2,
  });
  // Umbrella stand and a folded newspaper fill the corners.
  fillRoundRect(ctx, 18, 452, 34, 58, 6, TEAL_DARK);
  line(ctx, 30, 452, 22, 402, RUST, 6);
  polygon(ctx, [[22, 402], [36, 428], [14, 430]], RUST);
  line(ctx, 42, 452, 48, 410, AMBER, 5);
  polygon(ctx, [[520, 520], [556, 478], [592, 520]], PAPER);
  line(ctx, 538, 502, 574, 502, "#9aa3ad", 2.4);
  line(ctx, 546, 492, 568, 492, "#9aa3ad", 2.4);
  paintedSign(ctx, 232, 14, 136, 32, "ELM VALE LINE", 14);
  warmFinish(ctx, 600, 520);
}
