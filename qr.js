'use strict';
/* THE MINT — vendored QR encoder (build 2026.12.02.25).
   A small, dependency-free QR Code generator (byte mode, error
   correction level M, versions 1-10 — enough for any house URL with
   a referral tag) written for this house so no package had to be
   added. Implements the standard construction: GF(256) Reed-Solomon
   over polynomial 0x11d, block interleaving per the level-M table,
   BCH format/version information, and mask selection by the four
   penalty rules. Exports qrMatrix(text) -> { size, modules } where
   modules is a flat Uint8Array (1 = dark), quiet zone NOT included. */

/* ---- GF(256) ---- */
const GF_EXP = new Array(512), GF_LOG = new Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x; GF_LOG[x] = i;
    x <<= 1; if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();
function gfMul(a, b) { return (a && b) ? GF_EXP[GF_LOG[a] + GF_LOG[b]] : 0; }
/* Reed-Solomon divisor + remainder in the canonical qrcodegen form:
   the divisor holds the generator's coefficients below the leading
   term, highest degree first. */
function rsDivisor(deg) {
  const result = new Array(deg).fill(0);
  result[deg - 1] = 1;
  let root = 1;
  for (let i = 0; i < deg; i++) {
    for (let j = 0; j < result.length; j++) {
      result[j] = gfMul(result[j], root);
      if (j + 1 < result.length) result[j] ^= result[j + 1];
    }
    root = gfMul(root, 0x02);
  }
  return result;
}
function rsRemainder(data, div) {
  const res = new Array(div.length).fill(0);
  for (const b of data) {
    const factor = b ^ res.shift();
    res.push(0);
    for (let i = 0; i < res.length; i++) res[i] ^= gfMul(div[i], factor);
  }
  return res;
}

/* Level M block table: [totalCodewords, eccPerBlock, [[blockCount, dataCwPerBlock], ...]] */
const M_TABLE = {
  1: [26, 10, [[1, 16]]],
  2: [44, 16, [[1, 28]]],
  3: [70, 26, [[1, 44]]],
  4: [100, 18, [[2, 32]]],
  5: [134, 24, [[2, 43]]],
  6: [172, 16, [[4, 27]]],
  7: [196, 18, [[4, 31]]],
  8: [242, 22, [[2, 38], [2, 39]]],
  9: [292, 22, [[3, 36], [2, 37]]],
  10: [346, 26, [[4, 43], [1, 44]]]
};
const REMAINDER_BITS = { 1: 0, 2: 7, 3: 7, 4: 7, 5: 7, 6: 7, 7: 0, 8: 0, 9: 0, 10: 0 };
const ALIGN_CENTERS = {
  1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34],
  7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50]
};

function dataCapacityBits(version) {
  const t = M_TABLE[version];
  const dataCw = t[2].reduce((a, g) => a + g[0] * g[1], 0);
  return dataCw * 8;
}
function encodeDataBits(bytes, version) {
  const bits = [];
  const push = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
  push(0x4, 4);                                   /* byte mode */
  push(bytes.length, version >= 10 ? 16 : 8);     /* char count */
  for (const b of bytes) push(b, 8);
  const cap = dataCapacityBits(version);
  const term = Math.min(4, cap - bits.length);
  for (let i = 0; i < term; i++) bits.push(0);
  while (bits.length % 8) bits.push(0);
  for (let pad = 0xec; bits.length < cap; pad ^= 0xec ^ 0x11) {
    push(pad, 8);
  }
  const out = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0; for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    out.push(b);
  }
  return out;
}
function interleaveWithEcc(dataCw, version) {
  const [, eccPerBlock, groups] = M_TABLE[version];
  const gen = rsDivisor(eccPerBlock);
  const blocks = [], eccBlocks = [];
  let off = 0;
  for (const [count, dcw] of groups) {
    for (let i = 0; i < count; i++) {
      const block = dataCw.slice(off, off + dcw); off += dcw;
      blocks.push(block);
      eccBlocks.push(rsRemainder(block, gen));
    }
  }
  const out = [];
  const maxData = Math.max(...blocks.map(b => b.length));
  for (let i = 0; i < maxData; i++) for (const b of blocks) if (i < b.length) out.push(b[i]);
  for (let i = 0; i < eccPerBlock; i++) for (const b of eccBlocks) out.push(b[i]);
  return out;
}

/* ---- matrix construction ---- */
function baseMatrix(version) {
  const size = version * 4 + 17;
  const mod = new Int8Array(size * size).fill(-1); /* -1 unset, 0 light, 1 dark */
  const set = (x, y, v) => { if (x >= 0 && x < size && y >= 0 && y < size) mod[y * size + x] = v; };
  const finder = (cx, cy) => {
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const xx = cx + dx, yy = cy + dy;
      if (xx < 0 || xx >= size || yy < 0 || yy >= size) continue;
      const d = Math.max(Math.abs(dx), Math.abs(dy));
      set(xx, yy, (d !== 2 && d !== 4) ? 1 : 0);
    }
  };
  finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
  const centers = ALIGN_CENTERS[version];
  for (const cy of centers) for (const cx of centers) {
    if ((cx === 6 && cy === 6) || (cx === 6 && cy === size - 7) || (cx === size - 7 && cy === 6)) continue;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const d = Math.max(Math.abs(dx), Math.abs(dy));
      set(cx + dx, cy + dy, d !== 1 ? 1 : 0);
    }
  }
  for (let i = 0; i < size; i++) {
    if (mod[6 * size + i] === -1) set(i, 6, i % 2 === 0 ? 1 : 0);
    if (mod[i * size + 6] === -1) set(6, i, i % 2 === 0 ? 1 : 0);
  }
  set(8, size - 8, 1); /* dark module */
  /* reserve format areas (every format cell must be non-(-1) before data placement) */
  for (let i = 0; i < 9; i++) { if (i !== 6) { set(i, 8, 0); set(8, i, 0); } }
  for (let i = 0; i < 8; i++) { set(size - 1 - i, 8, 0); set(8, size - 1 - i, 0); }
  if (version >= 7) {
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { set(size - 11 + j, i, 0); set(i, size - 11 + j, 0); }
  }
  return { size, mod };
}
function placeData(mod, size, bits) {
  let bitIdx = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      const y = upward ? size - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        if (mod[y * size + x] === -1) {
          mod[y * size + x] = bitIdx < bits.length ? bits[bitIdx++] : 0;
        }
      }
    }
    upward = !upward;
  }
}
const MASKS = [
  (x, y) => (x + y) % 2 === 0,
  (x, y) => y % 2 === 0,
  (x, y) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0
];
function formatBits(mask) {
  const data = mask; /* ECC level M indicator bits are 00 */
  let rem = data;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ (((rem >>> 9) & 1) ? 0x537 : 0);
  return (((data << 10) | (rem & 0x3ff)) ^ 0x5412) & 0x7fff;
}
function drawFormat(mod, size, mask) {
  const bits = formatBits(mask);
  const get = i => (bits >>> i) & 1;
  for (let i = 0; i <= 5; i++) mod[i * size + 8] = get(i);
  mod[7 * size + 8] = get(6); mod[8 * size + 8] = get(7); mod[8 * size + 7] = get(8);
  for (let i = 9; i < 15; i++) mod[8 * size + (14 - i)] = get(i);
  for (let i = 0; i < 8; i++) mod[8 * size + (size - 1 - i)] = get(i);
  for (let i = 8; i < 15; i++) mod[(size - 15 + i) * size + 8] = get(i);
  mod[(size - 8) * size + 8] = 1;
}
function drawVersion(mod, size, version) {
  if (version < 7) return;
  let rem = version;
  for (let i = 0; i < 12; i++) rem = (rem << 1) ^ (((rem >>> 11) & 1) ? 0x1f25 : 0);
  const bits = (version << 12) | (rem & 0xfff);
  for (let i = 0; i < 18; i++) {
    const bit = (bits >>> i) & 1;
    mod[(size - 11 + (i % 3)) + size * Math.floor(i / 3)] = bit;
    mod[Math.floor(i / 3) + size * (size - 11 + (i % 3))] = bit;
  }
}
function penalty(mod, size) {
  let p = 0;
  const at = (x, y) => mod[y * size + x];
  /* rule 1: runs */
  for (let y = 0; y < size; y++) {
    for (const horiz of [true, false]) {
      let run = 1;
      for (let i = 1; i < size; i++) {
        const a = horiz ? at(i, y) : at(y, i), b = horiz ? at(i - 1, y) : at(y, i - 1);
        if (a === b) { run++; if (run === 5) p += 3; else if (run > 5) p += 1; }
        else run = 1;
      }
    }
  }
  /* rule 2: 2x2 blocks */
  for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) {
    const v = at(x, y);
    if (at(x + 1, y) === v && at(x, y + 1) === v && at(x + 1, y + 1) === v) p += 3;
  }
  /* rule 3: finder-like patterns */
  const pat1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
  for (let y = 0; y < size; y++) for (let x = 0; x + 11 <= size; x++) {
    for (const horiz of [true, false]) {
      let m1 = true, m2 = true;
      for (let i = 0; i < 11; i++) { const v = horiz ? at(x + i, y) : at(y, x + i); if (v !== pat1[i]) m1 = false; if (v !== pat2[i]) m2 = false; }
      if (m1 || m2) p += 40;
    }
  }
  /* rule 4: dark ratio */
  let dark = 0; for (const v of mod) if (v === 1) dark++;
  const ratio = dark * 100 / (size * size);
  p += Math.floor(Math.abs(ratio - 50) / 5) * 10;
  return p;
}

function qrMatrix(text) {
  const bytes = Array.from(Buffer.from(String(text), 'utf8'));
  let version = 0;
  for (let v = 1; v <= 10; v++) {
    const headerBits = 4 + (v >= 10 ? 16 : 8);
    if (headerBits + bytes.length * 8 <= dataCapacityBits(v)) { version = v; break; }
  }
  if (!version) throw new Error('QR payload too long for version 10-M');
  const dataCw = encodeDataBits(bytes, version);
  const allCw = interleaveWithEcc(dataCw, version);
  const bits = [];
  for (const b of allCw) for (let i = 7; i >= 0; i--) bits.push((b >>> i) & 1);
  for (let i = 0; i < REMAINDER_BITS[version]; i++) bits.push(0);
  let best = null;
  for (let mask = 0; mask < 8; mask++) {
    const { size, mod } = baseMatrix(version);
    placeData(mod, size, bits.slice());
    const fn = MASKS[mask];
    /* apply mask to data (unset-origin) cells: re-place — track data cells by re-running placement on a marker copy */
    /* Simpler: mask applies to every cell that placeData filled. We rebuild with a data-cell map: */
    const marked = baseMatrix(version);
    /* find data cells: cells still -1 in a fresh base */
    for (let i = 0; i < mod.length; i++) {
      const x = i % size, y = Math.floor(i / size);
      if (marked.mod[i] === -1 && fn(x, y)) mod[i] ^= 1;
    }
    drawFormat(mod, size, mask);
    drawVersion(mod, size, version);
    const score = penalty(mod, size);
    if (!best || score < best.score) best = { score, mod, size };
  }
  const modules = new Uint8Array(best.mod.length);
  for (let i = 0; i < best.mod.length; i++) modules[i] = best.mod[i] === 1 ? 1 : 0;
  return { size: best.size, modules, version };
}

module.exports = { qrMatrix };
