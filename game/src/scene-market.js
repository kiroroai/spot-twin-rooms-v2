// scene-market.js: The Harbour Fish Market at dawn.
// Twelve differences: counts, a lit window, a price, a flag direction.

import {
  AMBER, AMBER_SOFT, CREAM, INK, LEAF, PAPER, RUST, SAGE, TEAL, TEAL_DARK,
  WOOD, WOOD_DARK, barrel, cat, circle, crate, ellipse, fillRect,
  fillRoundRect, lantern, line, paintedSign, person, polygon, ring,
  seededRandom, smallLabel, softShadow, strokeRoundRect, warmFinish,
} from "./draw-kit.js";

export const marketScene = {
  id: "market",
  title: "The Harbour Fish Market",
  timeLimit: 140,
  diffs: [
    { x: 122, y: 148, r: 36, label: "the stripes on the fishing boat sail" },
    { x: 531, y: 78, r: 30, label: "the lighthouse window light" },
    { x: 332, y: 80, r: 34, label: "the gulls over the harbour" },
    { x: 252, y: 262, r: 36, label: "a stripe on the market awning" },
    { x: 388, y: 332, r: 32, label: "the price on the cod tag" },
    { x: 152, y: 428, r: 38, label: "the fish in the front crate" },
    { x: 452, y: 198, r: 32, label: "a lantern on the string" },
    { x: 443, y: 141, r: 30, label: "the flag on the tall mast" },
    { x: 92, y: 368, r: 32, label: "the band on the fisherman's hat" },
    { x: 542, y: 450, r: 34, label: "the iron bands on the barrel" },
    { x: 302, y: 462, r: 34, label: "the crab in the bucket" },
    { x: 468, y: 366, r: 30, label: "the bell on the harbour cat's collar" },
  ],
  draw: drawMarket,
};

function drawGull(ctx, x, y, s, flap = 0) {
  ctx.beginPath();
  ctx.moveTo(x - 16 * s, y + flap * s);
  ctx.quadraticCurveTo(x - 6 * s, y - 8 * s, x, y);
  ctx.quadraticCurveTo(x + 7 * s, y - 9 * s, x + 17 * s, y + flap * s);
  ctx.strokeStyle = "#3d4a52";
  ctx.lineWidth = 3 * s;
  ctx.lineCap = "round";
  ctx.stroke();
  ellipse(ctx, x, y + 2 * s, 7 * s, 3.6 * s, PAPER);
  circle(ctx, x + 7 * s, y, 3.4 * s, PAPER);
  polygon(ctx, [[x + 10 * s, y], [x + 16 * s, y + 2 * s], [x + 10 * s, y + 3 * s]], AMBER);
}

function drawFish(ctx, x, y, s, color, flip = 1) {
  ellipse(ctx, x, y, 22 * s, 8 * s, color);
  polygon(ctx, [
    [x - 20 * s * flip, y], [x - 34 * s * flip, y - 10 * s], [x - 34 * s * flip, y + 10 * s],
  ], color);
  circle(ctx, x + 13 * s * flip, y - 2 * s, 2.6 * s, INK);
  ctx.beginPath();
  ctx.arc(x + 6 * s * flip, y, 7 * s, -1.1, 1.1);
  ctx.strokeStyle = "rgba(43,33,24,0.45)";
  ctx.lineWidth = 2.4 * s;
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    line(ctx, x - (2 + i * 7) * s * flip, y - 6 * s, x - (5 + i * 7) * s * flip, y + 6 * s,
      "rgba(255,255,255,0.4)", 2.2 * s);
  }
}

function drawBoat(ctx, x, y, s, hull, sailColor, variant, striped) {
  line(ctx, x, y - 118 * s, x, y, WOOD_DARK, 5 * s);
  polygon(ctx, [[x + 4 * s, y - 112 * s], [x + 4 * s, y - 22 * s], [x + 58 * s, y - 22 * s]], sailColor);
  polygon(ctx, [[x - 4 * s, y - 104 * s], [x - 4 * s, y - 22 * s], [x - 44 * s, y - 22 * s]], "#e8dcc0");
  if (striped) {
    const stripes = variant === 0 ? 3 : 2;
    for (let i = 0; i < stripes; i++) {
      const sy = y - (92 - i * 24) * s;
      const reach = (18 + i * 14) * s;
      line(ctx, x + 5 * s, sy, x + reach, sy + 4 * s, RUST, 7 * s);
    }
  }
  line(ctx, x, y - 118 * s, x + 62 * s, y - 8 * s, "rgba(43,33,24,0.6)", 2 * s);
  line(ctx, x, y - 118 * s, x - 52 * s, y - 8 * s, "rgba(43,33,24,0.6)", 2 * s);
  polygon(ctx, [
    [x - 62 * s, y], [x + 66 * s, y], [x + 48 * s, y + 26 * s], [x - 42 * s, y + 26 * s],
  ], hull);
  fillRect(ctx, x - 62 * s, y, 128 * s, 7 * s, AMBER);
  for (let i = 0; i < 4; i++) circle(ctx, x - 36 * s + i * 24 * s, y + 15 * s, 4.6 * s, PAPER);
  fillRoundRect(ctx, x - 18 * s, y - 20 * s, 34 * s, 20 * s, 3 * s, WOOD);
  fillRect(ctx, x - 12 * s, y - 15 * s, 9 * s, 9 * s, AMBER_SOFT);
  fillRect(ctx, x + 3 * s, y - 15 * s, 9 * s, 9 * s, AMBER_SOFT);
}

function drawLighthouse(ctx, variant) {
  polygon(ctx, [[506, 238], [518, 84], [544, 84], [556, 238]], PAPER);
  polygon(ctx, [[512, 160], [550, 160], [553, 196], [509, 196]], RUST);
  polygon(ctx, [[516, 104], [546, 104], [548, 128], [514, 128]], RUST);
  fillRect(ctx, 514, 66, 34, 20, TEAL_DARK);
  fillRect(ctx, 520, 70, 22, 13, variant === 0 ? "#ffd98a" : "#5d7a80");
  polygon(ctx, [[510, 66], [552, 66], [531, 46]], RUST);
  if (variant === 0) {
    const beam = ctx.createLinearGradient(520, 76, 400, 110);
    beam.addColorStop(0, "rgba(255,217,138,0.5)");
    beam.addColorStop(1, "rgba(255,217,138,0)");
    polygon(ctx, [[520, 70], [404, 96], [404, 132], [520, 84]], beam);
  }
  fillRoundRect(ctx, 522, 206, 18, 32, 8, WOOD_DARK);
  circle(ctx, 531, 144, 6, variant === 1 ? "#ffd98a" : "#33555c");
}

function drawStall(ctx, x, y, w, awningA, awningB, variant, stripedAwning) {
  // Posts, counter and a scalloped striped awning.
  fillRect(ctx, x + 6, y, 9, 150, WOOD_DARK);
  fillRect(ctx, x + w - 15, y, 9, 150, WOOD_DARK);
  const stripes = 9;
  for (let i = 0; i < stripes; i++) {
    const sx = x - 8 + (i * (w + 16)) / stripes;
    const sw = (w + 16) / stripes;
    let color = i % 2 ? awningA : awningB;
    if (stripedAwning && variant === 1 && i === 4) color = TEAL;
    polygon(ctx, [[sx, y - 38], [sx + sw, y - 38], [sx + sw + 6, y + 4], [sx - 6, y + 4]], color);
    ctx.beginPath();
    ctx.arc(sx + sw / 2, y + 4, sw / 2, 0, Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
  }
  fillRect(ctx, x - 8, y - 42, w + 16, 8, WOOD_DARK);
  fillRect(ctx, x, y + 96, w, 14, "#9a6a3c");
  fillRect(ctx, x + 4, y + 110, w - 8, 44, "#7a4a28");
  for (let i = 0; i < 5; i++) fillRect(ctx, x + 14 + i * (w / 5), y + 116, 4, 32, "rgba(0,0,0,0.18)");
}

function drawMarket(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 250);
  sky.addColorStop(0, "#7fb6c4");
  sky.addColorStop(0.62, "#d9c9a3");
  sky.addColorStop(1, "#f2c184");
  fillRect(ctx, 0, 0, 600, 252, sky);
  circle(ctx, 66, 62, 30, "#f6c66b");
  circle(ctx, 66, 62, 42, "rgba(246,198,107,0.3)");
  for (const [cx, cy, s] of [[170, 52, 1], [420, 40, 0.8], [540, 70, 0.7]]) {
    ellipse(ctx, cx, cy, 44 * s, 13 * s, "rgba(255,247,224,0.85)");
    ellipse(ctx, cx + 30 * s, cy + 5 * s, 34 * s, 10 * s, "rgba(255,247,224,0.75)");
    ellipse(ctx, cx - 32 * s, cy + 6 * s, 30 * s, 9 * s, "rgba(255,247,224,0.7)");
  }
  drawGull(ctx, 292, 58, 1, 2);
  drawGull(ctx, 356, 44, 0.85, -2);
  if (variant === 0) drawGull(ctx, 332, 82, 0.75, 3);
  drawGull(ctx, 472, 66, 0.8, 0);
  // Distant harbour houses behind the water.
  const rand = seededRandom(19);
  for (let i = 0; i < 7; i++) {
    const hx = 196 + i * 42;
    const hh = 34 + rand() * 26;
    fillRect(ctx, hx, 196 - hh, 38, hh, ["#c98d64", "#a8b8a0", "#d9b48a", "#b57a6a"][i % 4]);
    polygon(ctx, [[hx - 3, 196 - hh], [hx + 19, 180 - hh], [hx + 41, 196 - hh]], "#6d4a3a");
    fillRect(ctx, hx + 8, 196 - hh + 12, 8, 10, AMBER_SOFT);
    fillRect(ctx, hx + 23, 196 - hh + 12, 8, 10, "#33555c");
  }
  // Sea with dawn sparkle.
  fillRect(ctx, 0, 196, 600, 62, "#3d7d8c");
  const seaRand = seededRandom(8);
  for (let i = 0; i < 70; i++) {
    const sx = seaRand() * 600;
    const sy = 202 + seaRand() * 50;
    line(ctx, sx, sy, sx + 12 + seaRand() * 22, sy, "rgba(255,240,200,0.5)", 2.4);
  }
  drawBoat(ctx, 118, 218, 0.92, TEAL_DARK, PAPER, variant, true);
  drawBoat(ctx, 428, 224, 0.78, RUST, "#e8dcc0", variant, false);
  // Mast flag: it flies the other way in the twin.
  if (variant === 0) polygon(ctx, [[428, 132], [458, 140], [428, 150]], AMBER);
  else polygon(ctx, [[428, 132], [398, 140], [428, 150]], AMBER);
  drawLighthouse(ctx, variant);
  // Quay and cobbles fill the lower half.
  fillRect(ctx, 0, 254, 600, 266, "#9b8d7a");
  const cobble = seededRandom(27);
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 12; col++) {
      const cx = col * 52 + (row % 2) * 24 + cobble() * 6;
      const cy = 272 + row * 28;
      ellipse(ctx, cx, cy, 24, 11, row % 2 ? "#a89a85" : "#8f8271");
      ellipse(ctx, cx - 5, cy - 3, 12, 5, "rgba(255,247,224,0.18)");
    }
  }
  ellipse(ctx, 330, 500, 92, 13, "rgba(93,140,150,0.55)");
  ellipse(ctx, 316, 497, 44, 5, "rgba(255,240,200,0.5)");
  // String of lanterns over the stalls; one stays dark in the twin.
  ctx.beginPath();
  ctx.moveTo(6, 176);
  ctx.quadraticCurveTo(300, 236, 594, 168);
  ctx.strokeStyle = "rgba(43,33,24,0.75)";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  const lanternXs = [52, 132, 216, 300, 384, 452, 532];
  lanternXs.forEach((lx, i) => {
    const ly = 190 + Math.sin(i / 6 * Math.PI) * 26;
    const lit = !(variant === 1 && lx === 452);
    lantern(ctx, lx, ly, 0.72, lit);
  });
  drawStall(ctx, 128, 282, 248, RUST, CREAM, variant, true);
  drawStall(ctx, 404, 290, 182, TEAL, CREAM, variant, false);
  paintedSign(ctx, 176, 300, 152, 36, "FRESH FISH", 21);
  paintedSign(ctx, 430, 308, 132, 34, "CRAB + COD", 18);
  // Fish laid on ice across both counters.
  fillRoundRect(ctx, 140, 362, 224, 22, 8, "#dceef2");
  drawFish(ctx, 176, 372, 0.95, "#7fa8b8", 1);
  drawFish(ctx, 240, 374, 0.9, "#a8bf9a", -1);
  drawFish(ctx, 304, 372, 0.95, "#c98d64", 1);
  fillRoundRect(ctx, 416, 370, 158, 20, 8, "#dceef2");
  drawFish(ctx, 452, 380, 0.85, "#8fb3a8", 1);
  drawFish(ctx, 522, 380, 0.85, "#b57a6a", -1);
  // Price tags stuck into the ice.
  for (const [tx, ty, text] of [[388, 332, variant === 0 ? "COD 12" : "COD 17"], [210, 338, "HAKE 9"]]) {
    line(ctx, tx, ty + 12, tx, ty + 34, WOOD_DARK, 3);
    fillRoundRect(ctx, tx - 30, ty - 14, 60, 27, 4, PAPER);
    strokeRoundRect(ctx, tx - 30, ty - 14, 60, 27, 4, WOOD_DARK, 2.4);
    smallLabel(ctx, tx, ty + 5, text, 15, RUST);
  }
  // People: fisherman with a crate, shopper with a basket, child pointing.
  softShadow(ctx, 92, 504, 42);
  softShadow(ctx, 330, 510, 40);
  softShadow(ctx, 252, 442, 140, 12);
  person(ctx, 92, 500, 1.22, "#33555c", "#c98a5e", AMBER, {
    hatBand: variant === 0 ? RUST : null, scarf: CREAM,
  });
  crate(ctx, 104, 438, 54, 40);
  drawFish(ctx, 132, 436, 0.8, "#7fa8b8", 1);
  person(ctx, 330, 506, 1.14, "#7d4a68", "#e8b48c", null, { hair: "#4a2c17", scarf: AMBER_SOFT });
  polygon(ctx, [[356, 452], [392, 452], [384, 486], [364, 486]], "#b98a4e");
  for (let i = 0; i < 4; i++) line(ctx, 360 + i * 8, 454, 364 + i * 6, 484, "rgba(74,44,23,0.5)", 2.4);
  circle(ctx, 368, 448, 8, LEAF);
  circle(ctx, 382, 448, 8, RUST);
  person(ctx, 410, 500, 0.82, RUST, "#8a5a3a", TEAL, { armUp: true });
  // Front crate of fish: one fish is missing in the twin.
  crate(ctx, 96, 404, 112, 62);
  fillRoundRect(ctx, 102, 398, 100, 18, 7, "#dceef2");
  drawFish(ctx, 132, 420, 0.9, "#7fa8b8", 1);
  drawFish(ctx, 178, 442, 0.9, "#a8bf9a", -1);
  if (variant === 0) drawFish(ctx, 168, 416, 0.82, "#c98d64", 1);
  // Bucket with a crab that raises both claws, or only one.
  polygon(ctx, [[278, 452], [326, 452], [318, 500], [286, 500]], "#6d7c84");
  fillRect(ctx, 276, 446, 52, 10, "#525e66");
  ellipse(ctx, 302, 448, 17, 10, RUST);
  circle(ctx, 296, 440, 3.4, INK);
  circle(ctx, 308, 440, 3.4, INK);
  circle(ctx, 280, 438, 9, "#d96a4a");
  if (variant === 0) circle(ctx, 324, 438, 9, "#d96a4a");
  else circle(ctx, 322, 452, 7, "#d96a4a");
  for (let i = 0; i < 3; i++) {
    line(ctx, 288, 454 + i * 4, 274, 462 + i * 6, RUST, 3.4);
    line(ctx, 316, 454 + i * 4, 330, 462 + i * 6, RUST, 3.4);
  }
  // Crates, sacks, rope coils and the harbour cat.
  crate(ctx, 428, 428, 76, 56);
  crate(ctx, 440, 384, 62, 46);
  cat(ctx, 472, 386, 0.95, "#5d666f", {
    collar: RUST, bell: variant === 0, flip: true, tailStripes: 3,
  });
  ellipse(ctx, 238, 494, 34, 22, "#c9b18a");
  polygon(ctx, [[226, 476], [250, 476], [244, 462], [232, 462]], "#a98f66");
  ring(ctx, 540, 404, 20, "#b98a4e", 6);
  ring(ctx, 540, 404, 12, "#a67c42", 5);
  barrel(ctx, 520, 428, 46, 80, variant === 0 ? 3 : 2);
  lantern(ctx, 24, 330, 0.9, true);
  warmFinish(ctx, 600, 520);
}
