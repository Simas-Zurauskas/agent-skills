// Seeded random numbers, so a deal, a pair list or a resample can be repeated from its seed.
// import { seeded } from './lib/seeded.mjs'; const { rnd, int, shuffle, pick } = seeded('word');
// rnd() is in [0, 1); int(n) in [0, n); shuffle(array) returns a shuffled copy. mulberry32 over a string hash.
export function seeded(seed) {
  let h = 1779033703 ^ String(seed).length;
  for (const c of String(seed)) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
  const rnd = () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const int = (n) => Math.floor(rnd() * n);
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[int(a.length)];
  return { rnd, int, shuffle, pick };
}
