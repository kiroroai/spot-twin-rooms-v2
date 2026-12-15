// scene-workshop.js: The Clockmaker's Workshop, the first twin room.
// Twelve fair differences hide in pattern, count, direction and detail.

import {
  AMBER, AMBER_SOFT, CREAM, INK, LEAF, PAPER, RUST, SAGE, TEAL, TEAL_DARK,
  WOOD, WOOD_DARK, barrel, bookRow, cat, circle, crate, ellipse, fillRect,
  fillRoundRect, floorBoards, gear, jar, lantern, line, paintedSign, person,
  plankWall, polygon, pottedPlant, ring, seededRandom, smallLabel, softShadow,
  strokeRoundRect, warmFinish,
} from "./draw-kit.js";

export const workshopScene = {
  id: "workshop",
  title: "The Clockmaker's Workshop",
  timeLimit: 150,
  diffs: [
    { x: 142, y: 84, r: 34, label: "the moon in the arched window" },
    { x: 252, y: 92, r: 36, label: "the wall clock hands" },
    { x: 384, y: 58, r: 38, label: "the word on the painted sign" },
    { x: 522, y: 148, r: 32, label: "a jar on the top shelf" },
    { x: 292, y: 224, r: 38, label: "the teeth of the brass gear" },
    { x: 350, y: 240, r: 32, label: "the tool hanging on the pegboard" },
    { x: 508, y: 76, r: 36, label: "the stripes on the hanging lamp" },
    { x: 92, y: 254, r: 34, label: "the leaves of the windowsill plant" },
    { x: 118, y: 420, r: 34, label: "the clockmaker's coat buttons" },
    { x: 394, y: 430, r: 30, label: "a knob on the workbench drawer" },
    { x: 332, y: 492, r: 34, label: "the diamond at the heart of the rug" },
    { x: 492, y: 330, r: 30, label: "the stripes on the cat's tail" },
  ],
  draw: drawWorkshop,
};

function drawArchedWindow(ctx, variant) {
  // Night sky inside a tall arch, curtains tied back on both sides.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(34, 238);
  ctx.lineTo(34, 104);
  ctx.arc(111, 104, 77, Math.PI, 0);
  ctx.lineTo(188, 238);
  ctx.closePath();
  ctx.clip();
  const sky = ctx.createLinearGradient(0, 20, 0, 240);
  sky.addColorStop(0, "#1d3557");
  sky.addColorStop(1, "#3d6b7a");
  fillRect(ctx, 30, 20, 162, 222, sky);
  const rand = seededRandom(41);
  for (let i = 0; i < 46; i++) {
    circle(ctx, 38 + rand() * 146, 34 + rand() * 150, 1 + rand() * 1.8, "rgba(255,247,224,0.9)");
  }
  if (variant === 0) {
    circle(ctx, 142, 84, 21, "#f6e3ae");
    circle(ctx, 150, 77, 18, "#243d5e");
  } else {
    circle(ctx, 142, 84, 20, "#f6e3ae");
    circle(ctx, 135, 78, 4, "rgba(180,150,90,0.55)");
    circle(ctx, 149, 92, 3, "rgba(180,150,90,0.55)");
  }
  polygon(ctx, [[30, 238], [30, 196], [82, 172], [128, 198], [192, 178], [192, 238]], "#22483f");
  polygon(ctx, [[30, 238], [64, 206], [116, 222], [160, 204], [192, 220], [192, 238]], "#17332c");
  for (const [hx, hy] of [[58, 210], [104, 220], [154, 212]]) {
    fillRect(ctx, hx, hy, 20, 16, "#2c2118");
    polygon(ctx, [[hx - 3, hy], [hx + 10, hy - 10], [hx + 23, hy]], RUST);
    fillRect(ctx, hx + 6, hy + 5, 7, 8, AMBER_SOFT);
  }
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(34, 238);
  ctx.lineTo(34, 104);
  ctx.arc(111, 104, 77, Math.PI, 0);
  ctx.lineTo(188, 238);
  ctx.strokeStyle = WOOD_DARK;
  ctx.lineWidth = 9;
  ctx.stroke();
  line(ctx, 111, 30, 111, 238, WOOD_DARK, 6);
  line(ctx, 36, 150, 186, 150, WOOD_DARK, 6);
  fillRect(ctx, 24, 236, 174, 12, WOOD);
  // Curtains with a dotted pattern, tied with amber cord.
  for (const side of [0, 1]) {
    const cx = side === 0 ? 34 : 188;
    const dir = side === 0 ? 1 : -1;
    polygon(ctx, [
      [cx, 52], [cx + dir * 34, 66], [cx + dir * 16, 150],
      [cx + dir * 26, 226], [cx, 238],
    ], "#8c3f34");
    const rand2 = seededRandom(9 + side);
    for (let i = 0; i < 16; i++) {
      circle(ctx, cx + dir * (5 + rand2() * 20), 70 + rand2() * 150, 2.4, "rgba(246,198,107,0.8)");
    }
    line(ctx, cx, 152, cx + dir * 20, 158, AMBER, 5);
  }
}

function drawWallClock(ctx, variant) {
  circle(ctx, 252, 92, 46, WOOD_DARK);
  circle(ctx, 252, 92, 40, PAPER);
  ring(ctx, 252, 92, 40, AMBER, 3);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 252 + Math.cos(a) * 32, 92 + Math.sin(a) * 32,
      252 + Math.cos(a) * 37, 92 + Math.sin(a) * 37, INK, i % 3 === 0 ? 4 : 2);
  }
  smallLabel(ctx, 252, 72, "12", 15, TEAL_DARK);
  // Hour hand near ten in both; the minute hand tells the twin apart.
  line(ctx, 252, 92, 252 - 17, 92 - 13, INK, 6);
  if (variant === 0) line(ctx, 252, 92, 252 + 20, 92 - 24, RUST, 5);
  else line(ctx, 252, 92, 252 + 27, 92 + 10, RUST, 5);
  circle(ctx, 252, 92, 5, AMBER);
  // Pendulum case below the dial.
  fillRoundRect(ctx, 238, 136, 28, 44, 8, WOOD);
  strokeRoundRect(ctx, 238, 136, 28, 44, 8, WOOD_DARK, 3);
  line(ctx, 252, 140, 258, 166, AMBER, 3);
  circle(ctx, 259, 170, 8, AMBER);
}

function drawShelves(ctx, variant) {
  for (const sy of [168, 244]) {
    fillRect(ctx, 402, sy, 182, 10, WOOD);
    fillRect(ctx, 402, sy + 10, 182, 4, WOOD_DARK);
    polygon(ctx, [[416, sy + 14], [430, sy + 14], [416, sy + 30]], WOOD_DARK);
    polygon(ctx, [[570, sy + 14], [556, sy + 14], [570, sy + 30]], WOOD_DARK);
  }
  jar(ctx, 410, 126, 30, 42, "#7fb3a8", RUST);
  jar(ctx, 446, 118, 34, 50, "#d9a05b", TEAL_DARK);
  jar(ctx, 486, 130, 27, 38, "#b7c9a8", WOOD_DARK);
  if (variant === 1) jar(ctx, 518, 134, 24, 34, "#c97b63", TEAL_DARK);
  else {
    // A tiny brass alarm clock stands where the extra jar would be.
    circle(ctx, 530, 150, 16, PAPER);
    ring(ctx, 530, 150, 16, AMBER, 4);
    line(ctx, 530, 150, 530, 140, INK, 3);
    line(ctx, 530, 150, 538, 154, INK, 3);
    circle(ctx, 518, 132, 6, AMBER);
    circle(ctx, 542, 132, 6, AMBER);
  }
  bookRow(ctx, 548, 168, 3, 77, 46);
  bookRow(ctx, 408, 244, 6, 31, 52);
  gear(ctx, 520, 216, 24, "#b98a3e", 10, 0.3);
  gear(ctx, 558, 224, 16, "#8a6a34", 8, 0.9);
  lantern(ctx, 492, 218, 0.8, true);
}

function drawPegboard(ctx, variant) {
  fillRoundRect(ctx, 206, 196, 178, 118, 8, "#8a5a32");
  strokeRoundRect(ctx, 206, 196, 178, 118, 8, WOOD_DARK, 4);
  const rand = seededRandom(5);
  for (let py = 210; py < 306; py += 16) {
    for (let px = 220; px < 376; px += 16) circle(ctx, px, py, 2, "rgba(43,33,24,0.55)");
  }
  void rand;
  // Screwdrivers in a row.
  for (let i = 0; i < 3; i++) {
    const tx = 228 + i * 22;
    fillRoundRect(ctx, tx, 212, 10, 26, 4, [RUST, TEAL, AMBER][i]);
    line(ctx, tx + 5, 238, tx + 5, 268, "#c9ced6", 4);
  }
  gear(ctx, 292, 224, 27, "#c79a45", variant === 0 ? 9 : 7, 0.2);
  gear(ctx, 330, 282, 18, "#9a7434", 8, 0.7);
  // Pliers.
  line(ctx, 238, 282, 252, 306, "#9aa3ad", 6);
  line(ctx, 254, 282, 244, 306, "#9aa3ad", 6);
  circle(ctx, 246, 284, 5, WOOD_DARK);
  // The hanging tool that changes between twins.
  if (variant === 0) {
    line(ctx, 350, 214, 350, 258, "#c9ced6", 9);
    ring(ctx, 350, 208, 11, "#c9ced6", 7);
    fillRect(ctx, 343, 196, 14, 8, "#8a5a32");
  } else {
    line(ctx, 350, 216, 350, 264, WOOD, 9);
    fillRoundRect(ctx, 330, 198, 42, 20, 5, "#7d8791");
    fillRect(ctx, 330, 198, 10, 20, "#5d666f");
  }
  // Coiled wire and spare keys.
  ring(ctx, 292, 282, 15, "#6d7c84", 4);
  ring(ctx, 292, 282, 9, "#6d7c84", 3);
  circle(ctx, 366, 288, 7, AMBER);
  line(ctx, 366, 295, 366, 308, AMBER, 4);
  line(ctx, 366, 302, 373, 302, AMBER, 4);
}

function drawWorkbench(ctx, variant) {
  fillRect(ctx, 196, 356, 388, 16, "#9a6a3c");
  fillRect(ctx, 196, 372, 388, 8, WOOD_DARK);
  fillRect(ctx, 206, 380, 368, 92, "#7a4a28");
  // Drawer fronts with knobs; one knob is missing in the twin.
  for (let i = 0; i < 3; i++) {
    const dx = 218 + i * 122;
    fillRoundRect(ctx, dx, 392, 108, 66, 6, "#8a5a32");
    strokeRoundRect(ctx, dx, 392, 108, 66, 6, WOOD_DARK, 3);
    fillRect(ctx, dx + 10, 404, 88, 4, "rgba(0,0,0,0.15)");
    if (!(variant === 1 && i === 1)) {
      circle(ctx, dx + 54, 430, 8, AMBER);
      circle(ctx, dx + 51, 427, 2.6, PAPER);
    } else {
      circle(ctx, dx + 54, 430, 3.4, WOOD_DARK);
    }
    smallLabel(ctx, dx + 54, 452, ["springs", "hands", "glass"][i], 13, CREAM);
  }
  fillRect(ctx, 206, 472, 16, 34, WOOD_DARK);
  fillRect(ctx, 558, 472, 16, 34, WOOD_DARK);
  // Bench-top clutter: open clock case, parts tray, mug, papers, lamp tools.
  circle(ctx, 252, 330, 27, PAPER);
  ring(ctx, 252, 330, 27, WOOD_DARK, 6);
  line(ctx, 252, 330, 252, 312, INK, 4);
  line(ctx, 252, 330, 266, 338, RUST, 4);
  gear(ctx, 304, 342, 15, "#c79a45", 9, 0.4);
  gear(ctx, 330, 348, 10, "#8a6a34", 8, 1.1);
  fillRoundRect(ctx, 356, 338, 74, 18, 5, TEAL_DARK);
  for (let i = 0; i < 6; i++) circle(ctx, 366 + i * 11, 347, 4, i % 2 ? AMBER : "#c9ced6");
  fillRoundRect(ctx, 446, 326, 26, 30, 5, RUST);
  ctx.beginPath();
  ctx.arc(476, 341, 9, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = RUST;
  ctx.lineWidth = 5;
  ctx.stroke();
  line(ctx, 452, 318, 458, 308, "rgba(255,247,224,0.8)", 3);
  line(ctx, 462, 318, 468, 308, "rgba(255,247,224,0.8)", 3);
  polygon(ctx, [[206, 356], [238, 338], [262, 356]], PAPER);
  line(ctx, 216, 350, 244, 350, "#9aa3ad", 2);
  line(ctx, 220, 344, 240, 344, "#9aa3ad", 2);
}

function drawWorkshop(ctx, variant) {
  plankWall(ctx, 0, 0, 600, 402, "#27665e", "#1c4c46", 12);
  floorBoards(ctx, 0, 402, 600, 118, "#8a5a32", "#6d4423", 23);
  // Bunting across the top wall.
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.quadraticCurveTo(300, 52, 600, 10);
  ctx.strokeStyle = "rgba(43,33,24,0.7)";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  const flagColors = [RUST, AMBER, SAGE, CREAM, "#5b8fa6"];
  for (let i = 0; i < 13; i++) {
    const fx = 18 + i * 46;
    const fy = 18 + Math.sin(i / 12 * Math.PI) * 22;
    polygon(ctx, [[fx, fy], [fx + 26, fy + 2], [fx + 13, fy + 24]], flagColors[i % flagColors.length]);
  }
  drawArchedWindow(ctx, variant);
  drawWallClock(ctx, variant);
  paintedSign(ctx, 318, 36, 132, 44, variant === 0 ? "TICK TOCK" : "TICK TACK", 21);
  // Hanging lamp over the shelves; its shade stripes change.
  line(ctx, 508, 0, 508, 44, INK, 3);
  polygon(ctx, [[472, 96], [544, 96], [524, 48], [492, 48]], TEAL_DARK);
  const stripes = variant === 0 ? 3 : 2;
  for (let i = 0; i < stripes; i++) {
    const sy = 62 + i * 13;
    const half = 20 + i * 6;
    line(ctx, 508 - half, sy, 508 + half, sy, AMBER, 5);
  }
  circle(ctx, 508, 102, 10, "#ffd98a");
  const glow = ctx.createRadialGradient(508, 104, 4, 508, 104, 92);
  glow.addColorStop(0, "rgba(246,198,107,0.4)");
  glow.addColorStop(1, "rgba(246,198,107,0)");
  fillRect(ctx, 416, 12, 184, 184, glow);
  drawShelves(ctx, variant);
  drawPegboard(ctx, variant);
  // Framed gear print and a small poster fill the left wall under the window.
  fillRoundRect(ctx, 204, 322, 58, 44, 4, PAPER);
  strokeRoundRect(ctx, 204, 322, 58, 44, 4, WOOD_DARK, 4);
  gear(ctx, 233, 344, 15, "#b98a3e", 9, 0.2);
  pottedPlant(ctx, 92, 282, 1.05, RUST, LEAF, variant === 0 ? 7 : 5);
  fillRect(ctx, 52, 282, 82, 8, WOOD);
  // The clockmaker, apron pocket full of tools, spectacles on his nose.
  softShadow(ctx, 118, 500, 44);
  softShadow(ctx, 392, 508, 196, 12);
  person(ctx, 118, 496, 1.18, "#5b4a68", "#e8b48c", "#3a3f4a", {
    scarf: RUST, buttons: variant === 0 ? 3 : 2, beard: "#e8e2d4", glasses: true,
  });
  fillRoundRect(ctx, 102, 442, 34, 30, 4, "#c9b18a");
  line(ctx, 110, 442, 106, 428, "#c9ced6", 4);
  line(ctx, 124, 442, 128, 428, AMBER, 4);
  drawWorkbench(ctx, variant);
  cat(ctx, 522, 356, 1.05, "#d98a4a", { tailStripes: variant === 0 ? 2 : 4, flip: true });
  // Floor clutter: crate of clock cases, barrel, toolbox, stool.
  crate(ctx, 16, 452, 62, 52);
  circle(ctx, 36, 448, 14, PAPER);
  ring(ctx, 36, 448, 14, WOOD_DARK, 4);
  circle(ctx, 60, 452, 10, PAPER);
  ring(ctx, 60, 452, 10, AMBER, 4);
  barrel(ctx, 548, 430, 44, 76, 3);
  fillRoundRect(ctx, 452, 486, 66, 26, 6, RUST);
  ctx.beginPath();
  ctx.arc(485, 486, 16, Math.PI, 0);
  ctx.strokeStyle = WOOD_DARK;
  ctx.lineWidth = 5;
  ctx.stroke();
  ellipse(ctx, 196, 492, 30, 9, WOOD);
  line(ctx, 182, 496, 176, 516, WOOD_DARK, 6);
  line(ctx, 210, 496, 216, 516, WOOD_DARK, 6);
  // Patterned rug: the centre diamond changes colour.
  polygon(ctx, [[238, 520], [272, 470], [392, 470], [426, 520]], "#8c3f34");
  polygon(ctx, [[262, 520], [288, 480], [376, 480], [402, 520]], "#a34a3c");
  polygon(ctx, [[332, 476], [356, 496], [332, 516], [308, 496]], variant === 0 ? AMBER : TEAL);
  polygon(ctx, [[332, 486], [344, 496], [332, 506], [320, 496]], CREAM);
  for (const rx of [282, 382]) polygon(ctx, [[rx, 486], [292, 496], [282, 506], [272, 496]], AMBER_SOFT);
  lantern(ctx, 574, 330, 0.9, true);
  warmFinish(ctx, 600, 520);
}
