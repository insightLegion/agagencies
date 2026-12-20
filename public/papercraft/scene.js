// AG Agencies supply floor: a pop-up spread on the papercraft 2D kit (harness-2d.js + lib/, copied unchanged).
//
// PAPER SPEC
// BRIEF    a B2B supply floor in Kolkata, four categories left to right, a warehouse front with the wordmark behind,
//          a delivery truck in front. Embedded in a flat "Swatch" page: must read at 360 px, calm, no sound.
// SUBJECT  four category groups, each on its own printed fabric swatch (pinked edge, stitch line); the sign reads first.
// STOCK    cream cardstock, quiet fibre (the kit sheet).
// PALETTE  the page tokens: ground Calico #F5F1E8, ink Thread #1E1A14, leads Khaki #C9B99A / Hi-vis #F26A1B /
//          Navy #1F2A44 / Kraft #B8744A, wordmark #DCDCDC on #03023A, accents cream #F6EDD6, tape #E9E5D8,
//          hard-hat yellow #F2C230, shadow umber #7A4A26.
// LIGHT    one key from the upper left, a little from the front ([-0.7, 1.1, 0.4]); warm umber shadows.
// LENS     pitch 40 deg, mild perspective; sharp band over the whole model, blur only on the far and near page.
// FORMAT   an iframe, 16:9 on desktop (four groups in a row) and about 4:5 on phones (two rows of two); 360-1400 px.
// GROUND   calico paper; printed swatch mats under the groups; one road with two bends for the truck.
// MOTION   cards fold up far to near (kit springs), then the truck drives a short way along the road; no idle motion.
// LIFE     none: the scene stops drawing once it has settled (an embed on a business page).
// SOUND    none.
// QA       1280x720 and 390x488, mid-rise and settled; sign clear of every piece; no console errors.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { createHarness2D } from './harness-2d.js';

const C = { calico: '#F5F1E8', thread: '#1E1A14', khaki: '#C9B99A', orange: '#F26A1B', navy: '#1F2A44', kraft: '#B8744A',
  sign: '#03023A', signInk: '#DCDCDC', cream: '#F6EDD6', tape: '#E9E5D8', hat: '#F2C230', wood: '#8A5F3C', shadow: '#7A4A26' };

// ---- frame and layout: one row on a wide frame, two rows of two on a tall one --------------------------------------
const ASPECT = innerWidth / innerHeight, TALL = ASPECT < 1.2;
const WIDTH = TALL ? 27 : 50, HEIGHT = TALL ? 29 : 21;         // world units the frame must show across and down
const LAY = TALL
  ? { groups: [[-5.8, -0.7], [5.8, -0.7], [-5.8, 9.1], [5.8, 9.1]], mat: [10.6, 5.6], shed: [0, -10.5], cartons: [[10.4, -8.9, 1]], road: 15.7, van: [-6.5, 3.5] }
  : { groups: [[-15.9, 5.5], [-5.3, 5.5], [5.3, 5.5], [15.9, 5.5]], mat: [9.5, 6.6], shed: [0, -5], cartons: [[-12, -3.7, 0], [12.2, -4.1, 1]], road: 12.9, van: [-15, 6] };
// a print costs pixels: keep the canvas at most ~1800 px wide (the harness reads devicePixelRatio; this is our own frame)
try { Object.defineProperty(window, 'devicePixelRatio', { value: Math.min(devicePixelRatio || 1, 2, Math.max(1, 1800 / innerWidth)) }); } catch { /* a browser that refuses: full density, a slower build */ }
const H = createHarness2D({ ground: '#F6F8FC', shadow: C.shadow, kraft: '#C8A47A', grade: 'saturate(1.1) contrast(1.04)', play: false,
  view: { pitch: 40, dist: 70, across: Math.max(WIDTH, HEIGHT * ASPECT) / Math.max(1, ASPECT) * 16 / 9, closer: 1, subjectY: 0, focus: 0.5, band: TALL ? 0.85 : 0.66, ramp: 0.3, maxBlur: 5 } });
const D = P2.draw2;
const roadZ = (x) => LAY.road + 0.55 * Math.sin(x * 0.17 + 0.5);

// ---- the printed ground: calico, a swatch mat per group, the road -----------------------------------------------------
// The page round the frame is flat Calico, so the ground must meet it without a visible box: no vignette (the harness's
// only radial gradient on this context gets no colour stops), and the ground prints on a quieter copy of the kit's
// paper sheet (the sheet is put back for the cards).
const radial = H.g.createRadialGradient.bind(H.g);
H.g.createRadialGradient = (...a) => { const v = radial(...a); v.addColorStop = () => {}; return v; };
const sheetCtx = H.sheet.getContext('2d'), sheetCopy = H.mk(H.sheet.width, H.sheet.height);
sheetCopy.getContext('2d').drawImage(H.sheet, 0, 0);
sheetCtx.globalAlpha = 0.7; sheetCtx.fillStyle = '#fbf4e8'; sheetCtx.fillRect(0, 0, H.sheet.width, H.sheet.height); sheetCtx.globalAlpha = 1;
H.printGround(({ x, GQ, X, Z, GX0, GX1, line }) => {
  const pinked = (w, d, grow) => {                              // a rectangle cut with pinking shears (a fabric swatch)
    const hw = w / 2 + grow, hd = d / 2 + grow, pts = [];
    const side = (ax, ay, bx, by) => { const n = Math.round(Math.hypot(bx - ax, by - ay) / 0.55), nx = (by - ay) / Math.hypot(bx - ax, by - ay), ny = -(bx - ax) / Math.hypot(bx - ax, by - ay);
      for (let i = 0; i < n; i++) { const t = i / n, u = (i + 0.5) / n; pts.push([ax + (bx - ax) * t, ay + (by - ay) * t], [ax + (bx - ax) * u - nx * 0.26, ay + (by - ay) * u - ny * 0.26]); } };
    side(-hw, -hd, hw, -hd); side(hw, -hd, hw, hd); side(hw, hd, -hw, hd); side(-hw, hd, -hw, -hd);
    x.beginPath(); pts.forEach(([px, py], i) => (i ? x.lineTo(px, py) : x.moveTo(px, py))); x.closePath(); x.fill();
  };
  LAY.groups.forEach(([gx, gz], i) => {
    const col = P2.mix([C.khaki, C.orange, C.navy, C.kraft][i], C.calico, [0.3, 0.6, 0.62, 0.5][i]), [w, d] = LAY.mat;
    x.save(); x.translate(X(gx), Z(gz + 0.5)); x.rotate([-0.02, 0.025, -0.015, 0.02][i]); x.scale(GQ, GQ);
    x.fillStyle = P2.rgba(C.shadow, 0.22); x.translate(0.1, 0.12); pinked(w, d, 0.05); x.translate(-0.1, -0.12);
    x.fillStyle = '#FFFDF6'; pinked(w, d, 0.1);                  // the pale fibre fringe of the cut
    x.fillStyle = col; pinked(w, d, 0);
    x.strokeStyle = P2.shade(col, -0.28); x.lineWidth = 0.1; x.setLineDash([0.42, 0.3]); x.strokeRect(-w / 2 + 0.65, -d / 2 + 0.65, w - 1.3, d - 1.3);
    x.restore();
  });
  const road = []; for (let wx = GX0; wx <= GX1; wx += 0.5) road.push([wx, roadZ(wx)]);
  line(road, 4.1, '#FFFDF6'); line(road, 3.7, '#D8CCB4'); line(road, 3.2, '#CFC2A8');
  x.setLineDash([1.3 * GQ, 1.0 * GQ]); x.lineCap = 'butt'; x.lineWidth = 0.2 * GQ; x.strokeStyle = C.cream;
  x.beginPath(); road.forEach(([wx, wz], i) => (i ? x.lineTo(X(wx), Z(wz)) : x.moveTo(X(wx), Z(wz)))); x.stroke(); x.setLineDash([]);
});
sheetCtx.drawImage(sheetCopy, 0, 0);

// ---- the wordmark, drawn as cut letters (no web font): AG AGENCIES, wide bold caps ------------------------------------
const GLYPH = {   // [advance, strokes] in a unit cap box, stroke 0.24; diagonals overshoot the box and are clipped flat
  A: [1.0, (g) => { g.moveTo(0.1, -0.1); g.lineTo(0.5, 1.05); g.lineTo(0.9, -0.1); g.moveTo(0.27, 0.3); g.lineTo(0.73, 0.3); }],
  G: [1.0, (g) => { g.arc(0.5, 0.5, 0.38, 0.66, 6.283); g.lineTo(0.5, 0.5); }],
  E: [0.8, (g) => { g.moveTo(0.8, 0.88); g.lineTo(0.12, 0.88); g.lineTo(0.12, 0.12); g.lineTo(0.8, 0.12); g.moveTo(0.12, 0.5); g.lineTo(0.7, 0.5); }],
  N: [0.98, (g) => { g.moveTo(0.12, 0); g.lineTo(0.12, 1); g.moveTo(0.86, 0); g.lineTo(0.86, 1); g.moveTo(0.14, 1.08); g.lineTo(0.84, -0.08); }],
  C: [0.96, (g) => { g.arc(0.5, 0.5, 0.38, 0.75, 5.53); }],
  I: [0.24, (g) => { g.moveTo(0.12, 0); g.lineTo(0.12, 1); }],
  S: [0.84, (g) => { g.moveTo(0.75, 0.78); g.bezierCurveTo(0.62, 0.94, 0.11, 0.96, 0.12, 0.7); g.bezierCurveTo(0.13, 0.46, 0.71, 0.54, 0.72, 0.3); g.bezierCurveTo(0.73, 0.04, 0.2, 0.04, 0.07, 0.24); }],
};
function wordmark(g, cx, y0, cap, text = 'AG AGENCIES') {
  const adv = (ch) => (ch === ' ' ? 0.42 : GLYPH[ch][0] + 0.13), total = [...text].reduce((s, ch) => s + adv(ch), 0) - 0.13;
  g.save(); g.translate(cx - total * cap / 2, y0); g.scale(cap, cap);
  g.beginPath(); g.rect(0, 0, total, 1); g.clip();
  g.lineWidth = 0.24; g.lineCap = 'butt'; g.lineJoin = 'miter'; g.miterLimit = 3;
  let x = 0;
  for (const ch of text) { if (ch !== ' ') { g.save(); g.translate(x, 0); g.beginPath(); GLYPH[ch][1](g); g.stroke(); g.restore(); } x += adv(ch); }
  g.restore();
}
const lettered = ([pts, paint], draw) => [pts, (P) => { paint(P); P.layer(draw, C.signInk, { depth: 0.45, shade: 0.5 }); }];

// ---- the pieces: every fill is its own cut-paper layer (drawnPiece), drawn back to front, y up from the fold ----------
const garment = (g, ink, cx, len, col, trim, shirt) => {
  const top = 5.75;
  g.fillStyle = ink(C.thread); D.rect(g, cx - 0.08, top - 0.05, 0.16, 0.6);                                   // hanger hook
  g.fillStyle = ink(col);
  D.poly(g, [[cx - 0.5, top], [cx + 0.5, top], [cx + 1.05, top - 0.5], [cx + 0.82, top - 1.02], [cx + 0.6, top - 0.8], [cx + 0.6, top - len], [cx - 0.6, top - len], [cx - 0.6, top - 0.8], [cx - 0.82, top - 1.02], [cx - 1.05, top - 0.5]]);
  if (shirt) {
    g.fillStyle = ink(trim); D.poly(g, [[cx - 0.46, top + 0.05], [cx, top - 0.12], [cx - 0.2, top - 0.56]]); D.poly(g, [[cx + 0.46, top + 0.05], [cx, top - 0.12], [cx + 0.2, top - 0.56]]);
    g.fillStyle = ink(trim, 'print'); D.rect(g, cx - 0.04, top - len, 0.08, len - 0.3);
    g.fillStyle = ink(C.thread, 'print'); for (let k = 0; k < 3; k++) D.ell(g, cx, top - 0.9 - k * 0.6, 0.06, 0.06);
  } else {
    g.fillStyle = ink(P2.shade(col, -0.3), 'print'); D.ell(g, cx, top - 0.02, 0.3, 0.15);                     // neck
    g.fillStyle = ink(trim, 'print'); D.rect(g, cx - 0.6, top - 1.45, 1.2, 0.2); D.rect(g, cx - 0.6, top - 1.85, 1.2, 0.2);
  }
};
const K = {
  rail: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.thread);
    D.rect(g, -4.15, 0, 1.4, 0.3, 0.1); D.rect(g, 2.75, 0, 1.4, 0.3, 0.1); D.rect(g, -3.6, 0, 0.3, 6.5, 0.1); D.rect(g, 3.3, 0, 0.3, 6.5, 0.1);
    D.rect(g, -3.95, 6.2, 7.9, 0.34, 0.15);
    garment(g, ink, -2.35, 2.6, '#A08C63', C.cream); garment(g, ink, -0.8, 3.3, '#F1E7CF', C.khaki, true);
    garment(g, ink, 0.8, 2.5, '#5E513B', C.khaki); garment(g, ink, 2.35, 3.1, C.khaki, C.cream, true);
  }, { w: 8.7, h: 6.8, name: 'rail' }),
  stack: (cols) => P2.drawnPiece((g, ink) => {                  // folded garments
    cols.forEach((c, i) => { const y = i * 0.52, o = i % 2 ? 0.08 : -0.05;
      g.fillStyle = ink(c); D.rect(g, -1.2 + o, y, 2.4, 0.6, 0.14);
      g.fillStyle = ink(P2.shade(c, c === cols[1] ? -0.25 : 0.3), 'print'); D.poly(g, [[o - 0.34, y + 0.58], [o, y + 0.24], [o + 0.34, y + 0.58]]); });
  }, { w: 2.9, h: cols.length * 0.52 + 0.3, name: 'stack' }),
  vest: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.thread); D.rect(g, -1.05, 0, 2.1, 0.3, 0.12); D.rect(g, -0.15, 0, 0.3, 5.5, 0.1);        // stand
    g.fillStyle = ink('#D9CDB4'); D.ell(g, 0, 5.5, 0.36, 0.34);
    g.fillStyle = ink(C.orange); D.poly(g, [[-1.3, 2.3], [1.3, 2.3], [1.38, 4.2], [1.1, 5.1], [0.6, 5.4], [0, 4.35], [-0.6, 5.4], [-1.1, 5.1], [-1.38, 4.2]]);
    g.fillStyle = ink(C.tape);                                                                               // reflective tape
    D.rect(g, -1.32, 2.72, 2.64, 0.3); D.rect(g, -1.35, 3.32, 2.7, 0.3);
    D.poly(g, [[-1.02, 3.62], [-0.72, 3.62], [-0.66, 5.32], [-0.98, 5.14]]); D.poly(g, [[1.02, 3.62], [0.72, 3.62], [0.66, 5.32], [0.98, 5.14]]);
    g.fillStyle = ink(C.thread, 'print'); D.rect(g, -0.04, 2.3, 0.08, 2.05);                                    // zip
    g.fillStyle = ink(C.hat);                                                                                // hard hat
    D.poly(g, Array.from({ length: 21 }, (_, i) => [Math.cos(i / 20 * Math.PI) * 0.95, 5.85 + Math.sin(i / 20 * Math.PI) * 0.85]));
    D.rect(g, -1.05, 5.7, 2.5, 0.26, 0.1);
    g.fillStyle = ink(P2.shade(C.hat, 0.3), 'print'); D.rect(g, -0.13, 5.96, 0.26, 0.72, 0.1);
  }, { w: 3.4, h: 6.9, name: 'vest' }),
  cone: (s) => P2.drawnPiece((g, ink) => {
    const hw = (y) => 0.72 - 0.52 * (y - 0.28) / 2.32, band = (a, b) => D.poly(g, [[-hw(a) * s, a * s], [hw(a) * s, a * s], [hw(b) * s, b * s], [-hw(b) * s, b * s]]);
    g.fillStyle = ink(C.thread); D.rect(g, -1.0 * s, 0, 2.0 * s, 0.3 * s, 0.08);
    g.fillStyle = ink(C.orange); band(0.28, 2.6);
    g.fillStyle = ink(C.cream); band(0.85, 1.27); band(1.62, 1.94);
  }, { w: 2.3 * s, h: 2.7 * s, name: 'cone' }),
  form: () => P2.drawnPiece((g, ink) => {                        // a suit jacket, shirt and tie on a dress form
    const dark = P2.shade(C.navy, -0.22), light = P2.mix(C.navy, '#8FA0C4', 0.3);
    g.fillStyle = ink(C.wood); D.rect(g, -1.1, 0, 2.2, 0.3, 0.12); D.rect(g, -0.15, 0, 0.3, 2.8, 0.1); D.ell(g, 0, 6.02, 0.36, 0.42);
    g.fillStyle = ink(dark);
    D.poly(g, [[-1.2, 5.5], [-1.75, 5.0], [-1.95, 2.75], [-1.42, 2.65], [-1.25, 4.6]]); D.poly(g, [[1.2, 5.5], [1.75, 5.0], [1.95, 2.75], [1.42, 2.65], [1.25, 4.6]]);
    g.fillStyle = ink(C.navy); D.poly(g, [[-1.38, 2.3], [1.38, 2.3], [1.45, 4.9], [1.2, 5.5], [0.5, 5.78], [-0.5, 5.78], [-1.2, 5.5], [-1.45, 4.9]]);
    g.fillStyle = ink(C.cream); D.poly(g, [[-0.5, 5.78], [0.5, 5.78], [0, 3.9]]);
    g.fillStyle = ink(C.kraft); D.poly(g, [[-0.15, 5.6], [0.15, 5.6], [0.22, 4.5], [0, 4.05], [-0.22, 4.5]]);
    g.fillStyle = ink(P2.shade(C.kraft, -0.25)); D.rect(g, -0.19, 5.42, 0.38, 0.3, 0.06);
    g.fillStyle = ink(light); D.poly(g, [[-0.5, 5.78], [0, 3.9], [-0.62, 4.5], [-0.95, 5.05], [-0.62, 5.12]]); D.poly(g, [[0.5, 5.78], [0, 3.9], [0.62, 4.5], [0.95, 5.05], [0.62, 5.12]]);
    g.fillStyle = ink(C.cream); D.poly(g, [[0.58, 4.25], [1.0, 4.25], [0.96, 4.52], [0.66, 4.46]]);              // pocket square
    g.fillStyle = ink(dark, 'print'); D.rect(g, -0.03, 2.3, 0.06, 1.6);
    g.fillStyle = ink(C.cream, 'print'); D.ell(g, 0.14, 3.5, 0.09, 0.09); D.ell(g, 0.14, 2.95, 0.09, 0.09);
  }, { w: 4.2, h: 6.6, name: 'form' }),
  gifts: (small) => P2.drawnPiece((g, ink) => {
    const box = (x, y, w, h, col, rib) => {
      g.fillStyle = ink(col); D.rect(g, x - w / 2, y, w, h, 0.06);
      g.fillStyle = ink(P2.shade(col, 0.3), 'print'); for (let k = 0; k < 2; k++) for (const s of [-1, 1]) D.ell(g, x + s * w * (0.2 + k * 0.17), y + h * (k ? 0.3 : 0.5), 0.1, 0.1);
      g.fillStyle = ink(P2.shade(col, -0.18)); D.rect(g, x - w / 2 - 0.12, y + h - 0.5, w + 0.24, 0.5, 0.06);   // lid
      g.fillStyle = ink(rib); D.rect(g, x - 0.26, y, 0.52, h);
    };
    const bow = (x, y, col) => { g.fillStyle = ink(col); D.ell(g, x - 0.48, y + 0.26, 0.52, 0.3, 0.45); D.ell(g, x + 0.48, y + 0.26, 0.52, 0.3, -0.45); g.fillStyle = ink(P2.shade(col, 0.25)); D.ell(g, x, y + 0.14, 0.22, 0.22); };
    if (small) { box(0, 0, 2.3, 1.5, '#8E5532', C.cream); bow(0, 1.5, C.cream); }
    else { box(0, 0, 4.6, 2.7, C.kraft, C.cream); box(-0.5, 2.7, 3.0, 1.7, '#E6CDA6', C.navy); bow(-0.5, 4.4, C.navy); }
  }, small ? { w: 2.8, h: 2.4, name: 'gift' } : { w: 5.1, h: 5.2, name: 'gifts' }),
  cartons: (v) => P2.drawnPiece((g, ink) => {
    const box = (x, y, w, h, c) => { g.fillStyle = ink(c); D.rect(g, x, y, w, h, 0.05); g.fillStyle = ink(P2.shade(c, 0.3), 'print'); D.rect(g, x + w / 2 - 0.17, y, 0.34, h); };
    g.fillStyle = ink(C.wood); D.rect(g, -2.2, 0, 4.4, 0.3);
    if (v) { box(-1.9, 0.3, 1.8, 1.4, '#C9A77C'); box(0, 0.3, 2.0, 1.9, '#B98F62'); box(0.2, 2.2, 1.5, 1.1, '#D6B88F'); }
    else { box(-2.0, 0.3, 2.0, 1.6, '#C9A77C'); box(0.05, 0.3, 1.95, 1.3, '#B98F62'); box(-1.2, 1.9, 2.2, 1.4, '#D6B88F'); }
  }, { w: 4.8, h: 3.6, name: 'cartons' }),
  shed: () => lettered(P2.drawnPiece((g, ink) => {                // the warehouse front with the sign board
    const wall = '#B9AC92', dark = '#4A4034', door = '#8D8270';
    g.fillStyle = ink(wall); D.poly(g, [[-8.3, 0], [8.3, 0], [8.3, 5.9], [0, 8.1], [-8.3, 5.9]]);
    g.fillStyle = ink(P2.shade(wall, -0.12), 'print'); for (let x = -7.9; x < 8.2; x += 0.8) D.rect(g, x, 0, 0.14, 7.85 - Math.abs(x + 0.07) * 0.265);
    g.fillStyle = ink(dark); D.poly(g, [[-8.75, 5.55], [0, 7.9], [0, 8.5], [-8.75, 6.15]]); D.poly(g, [[8.75, 5.55], [0, 7.9], [0, 8.5], [8.75, 6.15]]);
    g.fillStyle = ink('#6F6454'); D.rect(g, -8.3, 0, 16.6, 0.5);
    g.fillStyle = ink(dark); D.rect(g, -2.9, 0, 5.8, 3.7);
    g.fillStyle = ink(door); D.rect(g, -2.6, 0, 5.2, 3.4);
    g.fillStyle = ink(P2.shade(door, -0.22), 'print'); for (let y = 0.45; y < 3.3; y += 0.48) D.rect(g, -2.6, y, 5.2, 0.1);
    for (const s of [-1, 1]) { g.fillStyle = ink(dark); D.rect(g, s * 5.6 - 1.25, 1.3, 2.5, 1.9); g.fillStyle = ink('#F4E3B8'); D.rect(g, s * 5.6 - 1.0, 1.55, 0.9, 1.4); D.rect(g, s * 5.6 + 0.1, 1.55, 0.9, 1.4); }
    g.fillStyle = ink(C.sign); D.rect(g, -5.3, 4.05, 10.6, 1.75);
  }, { w: 17.9, h: 8.7, name: 'shed' }), (g) => wordmark(g, 0, 4.5, 0.85)),
  truck: () => lettered(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.thread); D.rect(g, -3.1, 0.4, 6.2, 0.4, 0.1);
    g.fillStyle = ink('#F1E7CF'); D.rect(g, -3.1, 0.7, 4.0, 2.6, 0.1);
    g.fillStyle = ink(C.orange); D.rect(g, -3.1, 0.7, 4.0, 0.34);
    g.fillStyle = ink(C.sign); D.rect(g, -2.7, 1.45, 3.2, 1.35);
    g.fillStyle = ink(C.navy); D.poly(g, [[0.9, 0.7], [3.1, 0.7], [3.1, 1.75], [2.5, 2.6], [0.9, 2.6]]);
    g.fillStyle = ink('#DDE5E2'); D.poly(g, [[1.3, 1.8], [2.8, 1.8], [2.4, 2.35], [1.3, 2.35]]);
    g.fillStyle = ink(C.hat, 'print'); D.rect(g, 2.88, 1.05, 0.22, 0.3);
    for (const wx of [-1.9, 1.95]) { g.fillStyle = ink(C.thread); D.ell(g, wx, 0.6, 0.6, 0.6); g.fillStyle = ink('#D9CDB4'); D.ell(g, wx, 0.6, 0.24, 0.24); }
  }, { w: 6.6, h: 3.5, name: 'truck' }), (g) => wordmark(g, -1.1, 1.78, 0.7, 'AG')),
};
const all = [], place = ([pts, paint], x, z, o = {}) => { const p = H.piece(pts, paint, { x, z, ...o }); all.push(p); return p; };

// built one card per task, so the page that embeds this frame never waits on one long block of printing
const [G1, G2, G3, G4] = LAY.groups, [VAN0, VAN1] = LAY.van;
let van;
for (const build of [
  () => place(K.shed(), ...LAY.shed),
  ...LAY.cartons.map(([x, z, v]) => () => place(K.cartons(v), x, z, { yaw: v ? 0.2 : -0.2 })),
  () => place(K.rail(), G1[0], G1[1] - 0.6), () => place(K.stack([C.khaki, '#F1E7CF', '#A08C63']), G1[0] + 2.7, G1[1] + 2.3, { yaw: -0.25 }),
  () => place(K.vest(), G2[0] - 0.5, G2[1] - 0.5), () => place(K.cone(1), G2[0] + 2.5, G2[1] + 1.7, { yaw: 0.2 }), () => place(K.cone(0.75), G2[0] - 3, G2[1] + 2.4, { yaw: -0.2 }),
  () => place(K.form(), G3[0] - 0.6, G3[1] - 0.5), () => place(K.stack([C.navy, '#F1E7CF', '#5B6885']), G3[0] + 2.6, G3[1] + 2.2, { yaw: 0.25 }),
  () => place(K.gifts(false), G4[0] - 0.3, G4[1] - 0.6), () => place(K.gifts(true), G4[0] + 2.5, G4[1] + 2.2, { yaw: -0.2 }),
  // the truck is the harness's "hero" (the one card that moves); it prints sharp, with no baked blur
  () => { van = place(K.truck(), VAN0, roadZ(VAN0), { sharp: true }); },
]) { await new Promise((done) => setTimeout(done)); build(); }
H.setHero(van);
H.start();

// ---- control: one loop of our own steps the harness, so it draws only while something moves ---------------------------
const PC = window.__papercraft, btn = document.getElementById('fold'), Q = new URLSearchParams(location.search);
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DRIVE_AT = 2.4, DRIVE = 2.6, DONE = { true: DRIVE_AT + DRIVE + 0.2, false: 2.2 };   // seconds until all is still
let open = false, since = 9, from = VAN0, visible = true, played = false, raf = 0, last = 0;
PC.toggle();                                                     // the harness opens at start(): keep it flat until play
const advance = (dt) => {                                        // the truck's short drive once the cards are up
  since += dt;
  if (open) { const u = Math.min(1, Math.max(0, (since - DRIVE_AT) / DRIVE)); van.x = from + (VAN1 - from) * u * u * u * (u * (u * 6 - 15) + 10); van.z = roadZ(van.x); }
};
const step = (dt) => { advance(dt); return PC.step(dt, 1 / dt); };  // one harness update of exactly dt, then one render
const frame = (now) => {
  raf = 0;
  if (!visible || document.hidden) return;                       // off screen or a hidden tab: draw nothing
  step(Math.min(0.05, Math.max(0.001, (now - last) / 1000))); last = now;
  if (since < DONE[open]) raf = requestAnimationFrame(frame);
};
const kick = () => { if (!raf && since < DONE[open]) { last = performance.now(); raf = requestAnimationFrame(frame); } };
const began = (o) => {                                           // a fold or an unfold starts now
  open = o; since = 0; btn.textContent = o ? 'Fold' : 'Unfold';
  if (o) { if (van.spring.p < 0.1) van.x = VAN0; from = van.x; van.z = roadZ(van.x); }
  if (REDUCED) step(8); else kick();                             // reduced motion: jump to the end state, no motion
};
const setOpen = (o) => { if (o !== open) { PC.toggle(); began(o); } };
const play = () => { played = true; PC.restart(); began(true); };  // from flat: rise, then the truck drives
btn.addEventListener('click', () => setOpen(!open));
addEventListener('message', (e) => {                             // the parent page: postMessage({ type: 'play' | 'fold' | 'unfold' | 'toggle' })
  if (e.origin !== location.origin) return;
  const t = e.data && e.data.type;
  if (t === 'play') play(); else if (t === 'fold') setOpen(false); else if (t === 'unfold') setOpen(true); else if (t === 'toggle') setOpen(!open);
});
document.addEventListener('visibilitychange', kick);
let wasTall = TALL;
addEventListener('resize', () => {                               // registered after the harness's own listener
  if ((innerWidth / innerHeight < 1.2) !== wasTall) { wasTall = !wasTall; location.reload(); return; }   // the other layout
  PC.step(0);
});
PC.step(0);                                                      // stop the harness's own loop; draw the flat spread once
if (Q.has('capture')) { /* a test drives __scene */ }
else if (REDUCED || !('IntersectionObserver' in window)) play();
else new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !played && e.intersectionRatio >= 0.3) play(); if (visible) kick(); }, { threshold: [0, 0.3] }).observe(H.g.canvas);
// for checks: __scene.play(); __scene.step(1.2) renders the scene 1.2 s after the start of the rise
window.__scene = { play, setOpen, step: (s) => { cancelAnimationFrame(raf); raf = 0; advance(s); return PC.step(s); }, get open() { return open; }, van, H, all, ends: [VAN0, VAN1] };
