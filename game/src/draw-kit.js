// draw-kit.js: shared storybook painting tools for every scene.
// One palette and one set of shapes, so the two panels always read as twins.

export const INK = "#2b2118";
export const CREAM = "#f7ecd2";
export const PAPER = "#fff7e0";
export const TEAL = "#1f5a54";
export const TEAL_DARK = "#173f3c";
export const AMBER = "#e9a13b";
export const AMBER_SOFT = "#f6c66b";
export const RUST = "#c2543a";
export const WOOD = "#7a4a28";
export const WOOD_DARK = "#4a2c17";
export const SAGE = "#7fae7a";
export const LEAF = "#3e7d4e";
export const SKY = "#a8d3d8";

// Deterministic texture: the same seed paints the same grain in both panels.
export function seededRandom(seed) {
  let state = seed >>> 0;
  return function nextRandom() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function fillRect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function fillRoundRect(ctx, x, y, w, h, r, color) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function strokeRoundRect(ctx, x, y, w, h, r, color, width) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function polygon(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function outlinePolygon(ctx, points, color, width) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.stroke();
}

// Hand painted sign: cream board, wood edge, serif letters.
export function paintedSign(ctx, x, y, w, h, text, size = 20, board = CREAM, letters = TEAL_DARK) {
  fillRoundRect(ctx, x, y, w, h, 5, board);
  strokeRoundRect(ctx, x, y, w, h, 5, WOOD_DARK, 3);
  circle(ctx, x + 9, y + 9, 2.6, WOOD_DARK);
  circle(ctx, x + w - 9, y + 9, 2.6, WOOD_DARK);
  ctx.fillStyle = letters;
  ctx.font = `700 ${size}px Georgia, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

export function smallLabel(ctx, x, y, text, size = 13, color = INK) {
  ctx.fillStyle = color;
  ctx.font = `700 ${size}px Georgia, serif`;
  ctx.textAlign = "center";
  ctx.fillText(text, x, y);
  ctx.textAlign = "left";
}

// Vertical wall planks with grain, so no wall is ever a flat wash.
export function plankWall(ctx, x, y, w, h, base, seam, seed) {
  fillRect(ctx, x, y, w, h, base);
  const rand = seededRandom(seed);
  for (let px = x; px < x + w; px += 42) {
    fillRect(ctx, px, y, 3, h, seam);
    for (let i = 0; i < 7; i++) {
      const gx = px + 6 + rand() * 32;
      const gy = y + rand() * h;
      line(ctx, gx, gy, gx + 2, gy + 18 + rand() * 30, "rgba(0,0,0,0.10)", 2);
    }
  }
}

export function floorBoards(ctx, x, y, w, h, base, seam, seed) {
  fillRect(ctx, x, y, w, h, base);
  const rand = seededRandom(seed);
  for (let py = y; py < y + h; py += 24) {
    fillRect(ctx, x, py, w, 3, seam);
    for (let i = 0; i < 10; i++) {
      const gx = x + rand() * w;
      line(ctx, gx, py + 7 + rand() * 12, gx + 26 + rand() * 40, py + 7 + rand() * 12, "rgba(0,0,0,0.12)", 2);
    }
  }
}

export function brickWall(ctx, x, y, w, h, base, mortar, seed) {
  fillRect(ctx, x, y, w, h, mortar);
  const rand = seededRandom(seed);
  let row = 0;
  for (let py = y; py < y + h; py += 22, row++) {
    const offset = row % 2 ? -28 : 0;
    for (let px = x + offset; px < x + w; px += 56) {
      const shade = rand() * 0.14;
      fillRect(ctx, px + 2, py + 2, 52, 18, base);
      fillRect(ctx, px + 2, py + 2, 52, 18, `rgba(0,0,0,${shade.toFixed(3)})`);
    }
  }
}

// Warm lantern glow: the motif that ties all four rooms together.
export function lantern(ctx, x, y, scale = 1, lit = true) {
  const r = 15 * scale;
  if (lit) {
    const glow = ctx.createRadialGradient(x, y, 2, x, y, r * 3.4);
    glow.addColorStop(0, "rgba(246,198,107,0.55)");
    glow.addColorStop(1, "rgba(246,198,107,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  line(ctx, x, y - r * 1.7, x, y - r * 1.05, INK, 2.4 * scale);
  polygon(ctx, [[x - r * 0.8, y - r * 0.72], [x + r * 0.8, y - r * 0.72], [x + r * 0.45, y - r * 1.12], [x - r * 0.45, y - r * 1.12]], WOOD_DARK);
  fillRoundRect(ctx, x - r * 0.62, y - r * 0.72, r * 1.24, r * 1.5, 5 * scale, lit ? "#ffd98a" : "#b9c4bd");
  strokeRoundRect(ctx, x - r * 0.62, y - r * 0.72, r * 1.24, r * 1.5, 5 * scale, WOOD_DARK, 2.6 * scale);
  line(ctx, x, y - r * 0.72, x, y + r * 0.78, "rgba(74,44,23,0.55)", 2 * scale);
  ellipse(ctx, x, y + r * 0.05, r * 0.24, r * 0.42, lit ? "#fff3c4" : "#8fa39a");
  fillRect(ctx, x - r * 0.5, y + r * 0.78, r, 4 * scale, WOOD_DARK);
}

// A small storybook person: coat, head, hat or hair, simple arms.
export function person(ctx, x, y, s, coat, skin, hatColor, options = {}) {
  const flip = options.flip ? -1 : 1;
  // legs and shoes
  line(ctx, x - 6 * s, y - 34 * s, x - 8 * s, y - 2 * s, "#3a3f4a", 7 * s);
  line(ctx, x + 6 * s, y - 34 * s, x + 9 * s, y - 2 * s, "#3a3f4a", 7 * s);
  ellipse(ctx, x - 9 * s, y - 1 * s, 7 * s, 3 * s, WOOD_DARK);
  ellipse(ctx, x + 10 * s, y - 1 * s, 7 * s, 3 * s, WOOD_DARK);
  // coat body
  polygon(ctx, [
    [x - 15 * s, y - 34 * s], [x + 15 * s, y - 34 * s],
    [x + 11 * s, y - 78 * s], [x - 11 * s, y - 78 * s],
  ], coat);
  line(ctx, x, y - 76 * s, x, y - 36 * s, "rgba(0,0,0,0.25)", 2.4 * s);
  const buttons = options.buttons ?? 3;
  for (let i = 0; i < buttons; i++) circle(ctx, x + 4 * s, y - (66 - i * 11) * s, 2.2 * s, AMBER_SOFT);
  // arms
  const armY = options.armUp ? y - 96 * s : y - 44 * s;
  line(ctx, x - 11 * s, y - 72 * s, x - 22 * s * flip, armY, coat, 8 * s);
  line(ctx, x + 11 * s, y - 72 * s, x + 21 * s * flip, y - 46 * s, coat, 8 * s);
  circle(ctx, x - 22 * s * flip, armY, 4.4 * s, skin);
  circle(ctx, x + 21 * s * flip, y - 46 * s, 4.4 * s, skin);
  // scarf
  if (options.scarf) {
    fillRoundRect(ctx, x - 11 * s, y - 84 * s, 22 * s, 8 * s, 4 * s, options.scarf);
    if (options.scarfStripe) fillRect(ctx, x - 11 * s, y - 80.5 * s, 22 * s, 3 * s, options.scarfStripe);
    polygon(ctx, [[x + 5 * s, y - 77 * s], [x + 13 * s, y - 77 * s], [x + 11 * s, y - 56 * s], [x + 4 * s, y - 58 * s]], options.scarf);
  }
  // head and face
  circle(ctx, x, y - 94 * s, 13 * s, skin);
  circle(ctx, x - 4.5 * s, y - 95 * s, 1.7 * s, INK);
  circle(ctx, x + 4.5 * s, y - 95 * s, 1.7 * s, INK);
  ctx.beginPath();
  ctx.arc(x, y - 89 * s, 5 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8 * s;
  ctx.stroke();
  ellipse(ctx, x - 8 * s, y - 89 * s, 3.4 * s, 2.2 * s, "rgba(194,84,58,0.45)");
  ellipse(ctx, x + 8 * s, y - 89 * s, 3.4 * s, 2.2 * s, "rgba(194,84,58,0.45)");
  if (options.hair) {
    ctx.beginPath();
    ctx.arc(x, y - 97 * s, 13.5 * s, Math.PI, Math.PI * 2);
    ctx.fillStyle = options.hair;
    ctx.fill();
    fillRect(ctx, x - 14 * s, y - 98 * s, 5 * s, 22 * s, options.hair);
    fillRect(ctx, x + 9 * s, y - 98 * s, 5 * s, 22 * s, options.hair);
  } else if (hatColor) {
    ellipse(ctx, x, y - 104 * s, 17 * s, 4.6 * s, hatColor);
    fillRoundRect(ctx, x - 11 * s, y - 118 * s, 22 * s, 15 * s, 5 * s, hatColor);
    if (options.hatBand) fillRect(ctx, x - 11 * s, y - 108 * s, 22 * s, 4.6 * s, options.hatBand);
  }
  if (options.glasses) {
    ring(ctx, x - 5 * s, y - 95 * s, 5.4 * s, INK, 1.9 * s);
    ring(ctx, x + 5 * s, y - 95 * s, 5.4 * s, INK, 1.9 * s);
    line(ctx, x - 0.5 * s, y - 96 * s, x + 0.5 * s, y - 96 * s, INK, 1.9 * s);
  }
  if (options.beard) {
    ctx.beginPath();
    ctx.arc(x, y - 86 * s, 10 * s, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.fillStyle = options.beard;
    ctx.fill();
  }
}

// Sitting cat with tail stripes: a recurring resident of every room.
export function cat(ctx, x, y, s, fur, options = {}) {
  const flip = options.flip ? -1 : 1;
  ctx.beginPath();
  ctx.moveTo(x + 14 * s * flip, y - 6 * s);
  ctx.quadraticCurveTo(x + 34 * s * flip, y - 10 * s, x + 30 * s * flip, y - 34 * s);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 7 * s;
  ctx.lineCap = "round";
  ctx.stroke();
  const stripes = options.tailStripes ?? 2;
  for (let i = 0; i < stripes; i++) {
    const tx = x + (31 - i * 3) * s * flip;
    const ty = y - (30 - i * 8) * s;
    line(ctx, tx - 4 * s, ty, tx + 4 * s, ty - 3 * s, "rgba(0,0,0,0.35)", 3 * s);
  }
  ellipse(ctx, x, y - 16 * s, 17 * s, 15 * s, fur);
  ellipse(ctx, x - 3 * s, y - 12 * s, 9 * s, 9 * s, "rgba(255,247,224,0.75)");
  circle(ctx, x - 4 * s * flip, y - 36 * s, 11 * s, fur);
  polygon(ctx, [[x - 13 * s * flip, y - 42 * s], [x - 10 * s * flip, y - 54 * s], [x - 3 * s * flip, y - 45 * s]], fur);
  polygon(ctx, [[x + 2 * s * flip, y - 45 * s], [x + 6 * s * flip, y - 55 * s], [x + 8 * s * flip, y - 42 * s]], fur);
  if (options.earNotch) circle(ctx, x + 6 * s * flip, y - 53 * s, 3 * s, options.earNotch);
  circle(ctx, x - 7 * s * flip, y - 37 * s, 1.7 * s, INK);
  circle(ctx, x - 1 * s * flip, y - 37 * s, 1.7 * s, INK);
  polygon(ctx, [[x - 5.4 * s * flip, y - 33 * s], [x - 2.6 * s * flip, y - 33 * s], [x - 4 * s * flip, y - 31 * s]], RUST);
  line(ctx, x - 14 * s * flip, y - 33 * s, x - 7 * s * flip, y - 32 * s, "rgba(43,33,24,0.6)", 1.3 * s);
  line(ctx, x - 1 * s * flip, y - 32 * s, x + 6 * s * flip, y - 33 * s, "rgba(43,33,24,0.6)", 1.3 * s);
  ellipse(ctx, x - 9 * s, y - 2 * s, 7 * s, 3.4 * s, fur);
  ellipse(ctx, x + 7 * s, y - 2 * s, 7 * s, 3.4 * s, fur);
  if (options.collar) {
    ctx.beginPath();
    ctx.arc(x - 4 * s * flip, y - 28 * s, 9 * s, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = options.collar;
    ctx.lineWidth = 3.4 * s;
    ctx.stroke();
    if (options.bell) circle(ctx, x - 4 * s * flip, y - 19 * s, 3.2 * s, AMBER);
  }
}

export function gear(ctx, x, y, r, color, teeth = 9, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    fillRect(ctx, -r * 0.14, -r * 1.22, r * 0.28, r * 0.34, color);
    ctx.restore();
  }
  circle(ctx, 0, 0, r, color);
  circle(ctx, 0, 0, r * 0.62, "rgba(0,0,0,0.18)");
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    circle(ctx, Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42, r * 0.16, "rgba(0,0,0,0.28)");
  }
  circle(ctx, 0, 0, r * 0.2, WOOD_DARK);
  ctx.restore();
}

export function pottedPlant(ctx, x, y, s, potColor, leafColor = LEAF, leaves = 7) {
  for (let i = 0; i < leaves; i++) {
    const a = -Math.PI / 2 + (i - (leaves - 1) / 2) * 0.34;
    const lx = x + Math.cos(a) * 30 * s;
    const ly = y - 18 * s + Math.sin(a) * 30 * s;
    line(ctx, x, y - 16 * s, lx, ly, leafColor, 3 * s);
    ellipse(ctx, lx, ly, 11 * s, 5.5 * s, i % 2 ? leafColor : SAGE, a);
  }
  polygon(ctx, [[x - 17 * s, y - 20 * s], [x + 17 * s, y - 20 * s], [x + 12 * s, y], [x - 12 * s, y]], potColor);
  fillRect(ctx, x - 19 * s, y - 26 * s, 38 * s, 8 * s, potColor);
  fillRect(ctx, x - 19 * s, y - 26 * s, 38 * s, 3 * s, "rgba(0,0,0,0.22)");
}

export function jar(ctx, x, y, w, h, body, lid) {
  fillRoundRect(ctx, x, y, w, h, 6, body);
  fillRect(ctx, x + 3, y + 5, 5, h - 12, "rgba(255,255,255,0.4)");
  fillRoundRect(ctx, x - 2, y - 8, w + 4, 10, 4, lid);
}

export function crate(ctx, x, y, w, h, wood = "#9a6a3c") {
  fillRect(ctx, x, y, w, h, wood);
  fillRect(ctx, x, y, w, 7, "rgba(0,0,0,0.18)");
  fillRect(ctx, x, y + h - 7, w, 7, "rgba(0,0,0,0.18)");
  line(ctx, x + 3, y + 3, x + w - 3, y + h - 3, "rgba(74,44,23,0.55)", 5);
  line(ctx, x + w - 3, y + 3, x + 3, y + h - 3, "rgba(74,44,23,0.55)", 5);
  strokeRoundRect(ctx, x, y, w, h, 2, WOOD_DARK, 3);
}

export function barrel(ctx, x, y, w, h, bands = 3) {
  ctx.beginPath();
  ctx.moveTo(x + 5, y);
  ctx.quadraticCurveTo(x - 4, y + h / 2, x + 5, y + h);
  ctx.lineTo(x + w - 5, y + h);
  ctx.quadraticCurveTo(x + w + 4, y + h / 2, x + w - 5, y);
  ctx.closePath();
  ctx.fillStyle = "#8a5a32";
  ctx.fill();
  for (let i = 1; i < 5; i++) line(ctx, x + (w / 5) * i, y + 3, x + (w / 5) * i, y + h - 3, "rgba(74,44,23,0.5)", 2.4);
  for (let i = 0; i < bands; i++) {
    const by = y + 8 + (h - 18) * (bands === 1 ? 0.5 : i / (bands - 1));
    fillRect(ctx, x - 1, by, w + 2, 6, "#4c4c55");
  }
  ellipse(ctx, x + w / 2, y + 2, w / 2 - 4, 6, "#a97444");
}

export function bookRow(ctx, x, y, count, seed, height = 44) {
  const colors = [RUST, TEAL, AMBER, "#5b6fa6", "#7d4a68", LEAF, "#a65a2e"];
  const rand = seededRandom(seed);
  let bx = x;
  for (let i = 0; i < count; i++) {
    const bw = 13 + rand() * 8;
    const bh = height - rand() * 10;
    fillRect(ctx, bx, y - bh, bw, bh, colors[i % colors.length]);
    fillRect(ctx, bx + 2, y - bh + 6, bw - 4, 3, "rgba(255,247,224,0.75)");
    fillRect(ctx, bx + 2, y - 10, bw - 4, 3, "rgba(255,247,224,0.55)");
    bx += bw + 2;
  }
  return bx;
}

// Ground shadow: grounds a figure or prop so it sits in the room, not on it.
export function softShadow(ctx, x, y, rx, ry = rx * 0.22) {
  ellipse(ctx, x, y, rx, ry, "rgba(20,26,24,0.28)");
  ellipse(ctx, x, y, rx * 0.68, ry * 0.68, "rgba(20,26,24,0.22)");
}

// Soft vignette and warm wash unify a finished panel.
export function warmFinish(ctx, w, h) {
  const wash = ctx.createLinearGradient(0, 0, 0, h);
  wash.addColorStop(0, "rgba(255,214,140,0.10)");
  wash.addColorStop(0.55, "rgba(255,214,140,0)");
  wash.addColorStop(1, "rgba(23,40,38,0.16)");
  fillRect(ctx, 0, 0, w, h, wash);
  const vig = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.95);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(20,26,24,0.20)");
  fillRect(ctx, 0, 0, w, h, vig);
}
