// scene-glasshouse.js: The Glasshouse after rain.
// Twelve differences among leaves: spots, petals, stripes and one small bee.

import {
  AMBER, AMBER_SOFT, CREAM, INK, LEAF, PAPER, RUST, SAGE, TEAL, TEAL_DARK,
  WOOD, WOOD_DARK, circle, ellipse, fillRect, fillRoundRect, lantern, line,
  paintedSign, person, polygon, pottedPlant, ring, seededRandom, smallLabel,
  softShadow, strokeRoundRect, warmFinish,
} from "./draw-kit.js";

export const glasshouseScene = {
  id: "glasshouse",
  title: "The Glasshouse",
  timeLimit: 130,
  diffs: [
    { x: 148, y: 118, r: 34, label: "the spots on the butterfly wings" },
    { x: 300, y: 62, r: 38, label: "the word on the hanging sign" },
    { x: 466, y: 142, r: 36, label: "the flowers in the hanging basket" },
    { x: 98, y: 302, r: 38, label: "the petals of the tall flower" },
    { x: 238, y: 178, r: 30, label: "the stripes on the bee" },
    { x: 522, y: 252, r: 34, label: "the tail feathers of the robin" },
    { x: 212, y: 442, r: 36, label: "the watering can by the bench" },
    { x: 394, y: 440, r: 32, label: "the stripe on the terracotta pot" },
    { x: 118, y: 442, r: 32, label: "the spots on the toadstool cap" },
    { x: 500, y: 362, r: 36, label: "the holes in the monstera leaf" },
    { x: 330, y: 474, r: 34, label: "the pattern on the stepping stone" },
    { x: 444, y: 478, r: 30, label: "the band on the snail shell" },
  ],
  draw: drawGlasshouse,
};

function drawLeafCluster(ctx, x, y, s, seed, tone = LEAF) {
  const rand = seededRandom(seed);
  for (let i = 0; i < 16; i++) {
    const a = rand() * Math.PI * 2;
    const d = rand() * 34 * s;
    ellipse(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.72,
      (15 + rand() * 13) * s, (7 + rand() * 5) * s,
      i % 3 === 0 ? SAGE : tone, a);
  }
}

function drawFlower(ctx, x, y, s, petal, center, petals) {
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 17 * s, y + Math.sin(a) * 17 * s,
      14 * s, 8 * s, petal, a);
  }
  circle(ctx, x, y, 10 * s, center);
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4;
    circle(ctx, x + Math.cos(a) * 5 * s, y + Math.sin(a) * 5 * s, 1.8 * s, "rgba(43,33,24,0.5)");
  }
}

function drawButterfly(ctx, x, y, variant) {
  ellipse(ctx, x - 17, y - 10, 19, 12, "#7d6fb8", -0.6);
  ellipse(ctx, x + 17, y - 10, 19, 12, "#7d6fb8", 0.6);
  ellipse(ctx, x - 14, y + 10, 15, 10, "#9a8fd0", 0.5);
  ellipse(ctx, x + 14, y + 10, 15, 10, "#9a8fd0", -0.5);
  const spots = variant === 0 ? 3 : 2;
  for (const side of [-1, 1]) {
    for (let i = 0; i < spots; i++) {
      circle(ctx, x + side * (12 + i * 8), y - 14 + i * 7, 3.4, AMBER_SOFT);
    }
    circle(ctx, x + side * 14, y + 10, 3, PAPER);
  }
  ellipse(ctx, x, y, 5, 17, INK);
  circle(ctx, x, y - 18, 6, INK);
  line(ctx, x - 3, y - 22, x - 13, y - 34, INK, 2.4);
  line(ctx, x + 3, y - 22, x + 13, y - 34, INK, 2.4);
  circle(ctx, x - 14, y - 35, 3, AMBER);
  circle(ctx, x + 14, y - 35, 3, AMBER);
}

function drawRobin(ctx, x, y, variant) {
  // Tail feathers fan out; the twin has one fewer.
  const feathers = variant === 0 ? 4 : 3;
  for (let i = 0; i < feathers; i++) {
    const a = 0.55 + i * 0.24;
    line(ctx, x - 14, y + 8, x - 14 - Math.cos(a) * 30, y + 8 + Math.sin(a) * 30, "#5d4a38", 7);
  }
  ellipse(ctx, x, y, 24, 18, "#8a6a4e", -0.25);
  ellipse(ctx, x + 8, y + 4, 15, 12, RUST, -0.25);
  circle(ctx, x + 18, y - 14, 13, "#8a6a4e");
  ellipse(ctx, x + 22, y - 9, 9, 8, "#d96a4a");
  circle(ctx, x + 22, y - 17, 2.6, INK);
  polygon(ctx, [[x + 30, y - 14], [x + 42, y - 11], [x + 30, y - 8]], AMBER);
  ellipse(ctx, x - 4, y - 4, 15, 8, "#6d5138", -0.5);
  line(ctx, x + 2, y + 16, x + 2, y + 28, INK, 3);
  line(ctx, x + 12, y + 15, x + 12, y + 28, INK, 3);
}

function drawGlasshouse(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, "#bfe0da");
  sky.addColorStop(0.55, "#dcebc8");
  sky.addColorStop(1, "#8fae7a");
  fillRect(ctx, 0, 0, 600, 520, sky);
  circle(ctx, 84, 66, 34, "rgba(246,198,107,0.85)");
  // Sun shafts slant through the glass and land on the path.
  for (const [sx, width] of [[120, 54], [250, 38], [420, 64]]) {
    polygon(ctx, [[sx, 0], [sx + width, 0], [sx + width + 150, 520], [sx + 110, 520]],
      "rgba(255,240,190,0.13)");
  }
  softShadow(ctx, 262, 492, 96, 12);
  // Glass arch ribs and panes, with rain beads still on them.
  for (let i = 0; i <= 6; i++) {
    const x = i * 100;
    ctx.beginPath();
    ctx.moveTo(x, 520);
    ctx.quadraticCurveTo(x + (300 - x) * 0.22, 120, 300 + (x - 300) * 0.34, 8);
    ctx.strokeStyle = "rgba(23,63,60,0.65)";
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  for (const [ry, inset] of [[86, 66], [176, 30], [282, 10], [398, 0]]) {
    ctx.beginPath();
    ctx.moveTo(inset, ry + 44);
    ctx.quadraticCurveTo(300, ry - 52, 600 - inset, ry + 44);
    ctx.strokeStyle = "rgba(23,63,60,0.5)";
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  const drops = seededRandom(64);
  for (let i = 0; i < 90; i++) {
    circle(ctx, drops() * 600, drops() * 330, 1.4 + drops() * 2, "rgba(255,255,255,0.55)");
  }
  // Trees and hedges seen through the glass.
  drawLeafCluster(ctx, 66, 236, 1.5, 3, "#5d8a5e");
  drawLeafCluster(ctx, 548, 210, 1.6, 4, "#5d8a5e");
  drawLeafCluster(ctx, 300, 150, 1.25, 6, "#6d9a68");
  // Central arched door with a round window.
  ctx.beginPath();
  ctx.moveTo(248, 430);
  ctx.lineTo(248, 210);
  ctx.arc(300, 210, 52, Math.PI, 0);
  ctx.lineTo(352, 430);
  ctx.closePath();
  ctx.fillStyle = "rgba(127,174,122,0.5)";
  ctx.fill();
  ctx.strokeStyle = TEAL_DARK;
  ctx.lineWidth = 8;
  ctx.stroke();
  line(ctx, 300, 160, 300, 430, TEAL_DARK, 6);
  circle(ctx, 300, 232, 27, "rgba(220,240,242,0.75)");
  ring(ctx, 300, 232, 27, TEAL_DARK, 6);
  line(ctx, 300, 205, 300, 259, TEAL_DARK, 4);
  line(ctx, 273, 232, 327, 232, TEAL_DARK, 4);
  circle(ctx, 288, 330, 6, AMBER);
  circle(ctx, 312, 330, 6, AMBER);
  paintedSign(ctx, 228, 42, 144, 40, variant === 0 ? "ORCHIDS" : "ORCHID", 22);
  line(ctx, 246, 0, 246, 42, WOOD_DARK, 3);
  line(ctx, 354, 0, 354, 42, WOOD_DARK, 3);
  // Vines climb both sides with small leaves and berries.
  for (const side of [0, 1]) {
    const baseX = side === 0 ? 26 : 574;
    const rand = seededRandom(20 + side);
    ctx.beginPath();
    ctx.moveTo(baseX, 520);
    ctx.bezierCurveTo(baseX + (side ? -46 : 46), 380, baseX + (side ? 30 : -30), 220, baseX + (side ? -70 : 70), 60);
    ctx.strokeStyle = "#3e6b3a";
    ctx.lineWidth = 6;
    ctx.stroke();
    for (let i = 0; i < 22; i++) {
      const t = i / 22;
      const vx = baseX + Math.sin(t * 9 + side) * 30 + (side ? -1 : 1) * t * 34;
      const vy = 510 - t * 440;
      ellipse(ctx, vx, vy, 13, 7, i % 2 ? LEAF : SAGE, rand() * 3);
      if (i % 5 === 2) circle(ctx, vx + 8, vy + 6, 4.4, RUST);
    }
  }
  drawButterfly(ctx, 148, 118, variant);
  // Bee with a dotted flight path; its stripes change.
  ctx.beginPath();
  ctx.setLineDash([2, 9]);
  ctx.moveTo(168, 210);
  ctx.quadraticCurveTo(210, 150, 232, 182);
  ctx.quadraticCurveTo(258, 216, 292, 196);
  ctx.strokeStyle = "rgba(43,33,24,0.55)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.setLineDash([]);
  ellipse(ctx, 238, 178, 17, 12, AMBER, -0.25);
  const beeStripes = variant === 0 ? 3 : 2;
  for (let i = 0; i < beeStripes; i++) {
    line(ctx, 232 + i * 8, 168, 230 + i * 8, 189, INK, 5);
  }
  ellipse(ctx, 232, 162, 12, 6, "rgba(255,255,255,0.8)", -0.5);
  ellipse(ctx, 248, 160, 11, 6, "rgba(255,255,255,0.65)", 0.4);
  circle(ctx, 254, 176, 2.6, INK);
  // Hanging baskets: one basket blooms a different colour in the twin.
  for (const [bx, by, main] of [[120, 196, "#c2543a"], [466, 142, variant === 0 ? "#c2547d" : "#e9a13b"]]) {
    line(ctx, bx, by - 74, bx - 30, by, WOOD_DARK, 2.6);
    line(ctx, bx, by - 74, bx + 30, by, WOOD_DARK, 2.6);
    line(ctx, bx, by - 74, bx, by - 6, WOOD_DARK, 2.6);
    drawLeafCluster(ctx, bx, by - 8, 0.95, bx, LEAF);
    for (let i = 0; i < 7; i++) {
      const a = i * 0.95;
      drawFlower(ctx, bx + Math.cos(a) * 30, by - 12 + Math.sin(a) * 15, 0.42, main, AMBER_SOFT, 5);
    }
    polygon(ctx, [[bx - 34, by], [bx + 34, by], [bx + 22, by + 28], [bx - 22, by + 28]], "#8a5a32");
    for (let i = 0; i < 5; i++) line(ctx, bx - 26 + i * 13, by + 3, bx - 18 + i * 10, by + 25, "rgba(74,44,23,0.6)", 2.6);
  }
  // Shelves of pots on both walls.
  for (const [sx, sy] of [[18, 330], [18, 404], [428, 330], [428, 404]]) {
    fillRect(ctx, sx, sy, 154, 9, WOOD);
    fillRect(ctx, sx, sy + 9, 154, 4, WOOD_DARK);
  }
  pottedPlant(ctx, 52, 330, 0.9, TEAL, LEAF, 7);
  pottedPlant(ctx, 112, 330, 0.8, RUST, SAGE, 6);
  drawFlower(ctx, 150, 292, 0.62, "#c2547d", AMBER, 6);
  pottedPlant(ctx, 58, 404, 0.95, "#a65a2e", LEAF, 8);
  pottedPlant(ctx, 124, 404, 0.85, TEAL_DARK, SAGE, 7);
  pottedPlant(ctx, 466, 330, 0.9, RUST, LEAF, 7);
  pottedPlant(ctx, 532, 330, 0.82, TEAL, SAGE, 6);
  pottedPlant(ctx, 470, 404, 0.92, "#7d4a68", LEAF, 8);
  // Tall flower: petal count is the tell.
  line(ctx, 98, 404, 98, 330, LEAF, 6);
  ellipse(ctx, 80, 368, 17, 8, LEAF, -0.6);
  ellipse(ctx, 117, 350, 17, 8, SAGE, 0.6);
  drawFlower(ctx, 98, 302, 1.15, "#d96a8a", AMBER, variant === 0 ? 8 : 6);
  // Robin on a branch, tail feathers clear of the leaves.
  line(ctx, 452, 284, 580, 278, WOOD_DARK, 7);
  drawRobin(ctx, 522, 252, variant);
  drawLeafCluster(ctx, 462, 288, 0.55, 44, LEAF);
  // Monstera in the right foreground; its leaf holes change count.
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.42;
    const lx = 500 + Math.cos(a) * 58;
    const ly = 404 + Math.sin(a) * 58;
    line(ctx, 500, 430, lx, ly, "#2f613c", 5);
    ellipse(ctx, lx, ly, 34, 22, i % 2 ? LEAF : "#2f613c", a + Math.PI / 2);
  }
  const holes = variant === 0 ? 4 : 2;
  for (let i = 0; i < holes; i++) {
    ellipse(ctx, 486 + i * 10, 352 + (i % 2) * 14, 5.5, 3.4, "#cfe3c2", 0.7);
  }
  polygon(ctx, [[466, 430], [534, 430], [522, 486], [478, 486]], TEAL_DARK);
  fillRect(ctx, 462, 420, 76, 14, TEAL);
  // Bench, gardener, watering can.
  for (let i = 0; i < 3; i++) fillRect(ctx, 176, 398 + i * 15, 150, 9, WOOD);
  fillRect(ctx, 186, 446, 10, 40, WOOD_DARK);
  fillRect(ctx, 306, 446, 10, 40, WOOD_DARK);
  // The gardener stands on a step ladder to reach the high leaves.
  line(ctx, 238, 486, 252, 404, WOOD_DARK, 7);
  line(ctx, 288, 486, 276, 404, WOOD_DARK, 7);
  for (let i = 0; i < 4; i++) line(ctx, 244 + i * 2, 466 - i * 20, 284 - i * 2, 466 - i * 20, WOOD, 6);
  person(ctx, 262, 404, 0.98, "#7fae7a", "#8a5a3a", AMBER, { hair: "#2b2118", scarf: CREAM });
  // Watering can: the rose head faces the other way in the twin.
  fillRoundRect(ctx, 188, 428, 48, 36, 8, "#5b8fa6");
  ctx.beginPath();
  ctx.arc(212, 428, 17, Math.PI, 0);
  ctx.strokeStyle = "#476f82";
  ctx.lineWidth = 6;
  ctx.stroke();
  if (variant === 0) {
    line(ctx, 236, 452, 268, 428, "#5b8fa6", 10);
    ellipse(ctx, 272, 426, 11, 7, "#476f82", -0.7);
  } else {
    line(ctx, 188, 452, 158, 430, "#5b8fa6", 10);
    ellipse(ctx, 154, 428, 11, 7, "#476f82", 0.7);
  }
  circle(ctx, 212, 446, 9, "rgba(255,247,224,0.5)");
  // Terracotta pot with a painted stripe that vanishes in the twin.
  pottedPlant(ctx, 394, 452, 1.15, "#b56545", LEAF, 8);
  if (variant === 0) fillRect(ctx, 376, 438, 36, 7, CREAM);
  // Toadstools in the left foreground.
  for (const [mx, my, ms, main] of [[118, 472, 1, true], [76, 486, 0.7, false], [152, 490, 0.62, false]]) {
    fillRoundRect(ctx, mx - 8 * ms, my - 26 * ms, 16 * ms, 28 * ms, 6 * ms, CREAM);
    ctx.beginPath();
    ctx.arc(mx, my - 24 * ms, 30 * ms, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = RUST;
    ctx.fill();
    const spots = main ? (variant === 0 ? 5 : 3) : 3;
    const rand = seededRandom(mx);
    for (let i = 0; i < spots; i++) {
      circle(ctx, mx - 18 * ms + rand() * 36 * ms, my - 34 * ms - rand() * 14 * ms, 3.6 * ms, PAPER);
    }
  }
  // Path of stepping stones to the door.
  fillRect(ctx, 0, 486, 600, 34, "#6d8a5a");
  for (let i = 0; i < 26; i++) {
    const gx = seededRandom(90 + i)() * 600;
    line(ctx, gx, 520, gx + 3, 502, LEAF, 3);
  }
  for (const [sx, sy, main] of [[252, 500, false], [330, 474, true], [404, 502, false]]) {
    ellipse(ctx, sx, sy, 42, 17, "#b8ab90");
    ellipse(ctx, sx, sy - 3, 38, 14, "#c9bda2");
    if (main) {
      if (variant === 0) polygon(ctx, [[sx, sy - 13], [sx + 14, sy - 2], [sx, sy + 9], [sx - 14, sy - 2]], TEAL);
      else ring(ctx, sx, sy - 2, 10, TEAL, 5);
    }
  }
  // Snail on the path edge; its shell band changes colour.
  ellipse(ctx, 452, 492, 30, 11, "#c9b18a");
  circle(ctx, 478, 484, 8, "#c9b18a");
  line(ctx, 480, 478, 486, 464, "#c9b18a", 3.4);
  line(ctx, 474, 478, 472, 463, "#c9b18a", 3.4);
  circle(ctx, 487, 463, 3.4, INK);
  circle(ctx, 472, 462, 3.4, INK);
  circle(ctx, 444, 478, 19, "#a65a2e");
  ring(ctx, 444, 478, 13, variant === 0 ? AMBER : TEAL, 5);
  ring(ctx, 444, 478, 7, "#7a3f1e", 4);
  circle(ctx, 444, 478, 3, WOOD_DARK);
  lantern(ctx, 566, 452, 0.85, true);
  // A seedling tray on the path edge, label facing the player.
  fillRoundRect(ctx, 180, 492, 74, 20, 4, WOOD);
  for (let i = 0; i < 5; i++) {
    ellipse(ctx, 192 + i * 14, 488, 7, 4, SAGE, -0.5);
    ellipse(ctx, 196 + i * 14, 488, 7, 4, LEAF, 0.5);
  }
  warmFinish(ctx, 600, 520);
}
