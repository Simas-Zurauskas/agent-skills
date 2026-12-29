#!/usr/bin/env node
// Bakes a square of real terrain for a page: light.webp (colour with sun and sky light in it), height.png and route.json.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { cacheDir, cli, run } from './lib/cli.mjs';
import { openBrowser, readPixels, writePixels } from './lib/browser.mjs';

const USAGE = `
terrain.mjs: bake a lit block of real terrain from open elevation tiles.

  node terrain.mjs PLACE.json OUTDIR [--texture 1600] [--grid 240] [--sun 220] [--height 27]

PLACE.json: "centre" [lat, lon], "size" in metres, and one of
  "track"  the real path as [lat, lon] points, for example from a GPX file. Use this on a product page.
  "via"    a few points on the way; the path between them is computed from the slope. Say on the page that it is computed.
--sun is the compass direction the light comes from, --height its angle above the horizon, both in degrees.

Elevation: Terrain Tiles on AWS (terrarium format). Credit "Elevation: Terrain Tiles" and its sources on the page.
`;
const ZOOM = 14;
const STEPS = 420; // points kept on the route
const DEG = Math.PI / 180;

const clamp = (v, low = 0, high = 1) => Math.min(high, Math.max(low, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

/** Web Mercator, in pixels of the whole world at this zoom. */
const project = (lat, lon) => {
  const world = 256 * 2 ** ZOOM;
  return [((lon + 180) / 360) * world, ((1 - Math.asinh(Math.tan(lat * DEG)) / Math.PI) / 2) * world];
};

async function tile(browser, x, y) {
  const folder = join(cacheDir(), 'terrain');
  const file = join(folder, `${ZOOM}-${x}-${y}.png`);
  if (!existsSync(file)) {
    const answer = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${ZOOM}/${x}/${y}.png`);
    if (!answer.ok) throw new Error(`no elevation tile ${x}/${y}: ${answer.status}`);
    mkdirSync(folder, { recursive: true });
    writeFileSync(file, Buffer.from(await answer.arrayBuffer()));
  }
  return (await readPixels(browser, file)).data;
}

/** Heights in metres for the square, n by n, and how many metres one step is. */
async function elevation(browser, { centre, size }) {
  const metres = (156543.034 * Math.cos(centre[0] * DEG)) / 2 ** ZOOM;
  const n = Math.round(size / metres);
  const [cx, cy] = project(...centre);
  const left = Math.round(cx - n / 2), top = Math.round(cy - n / 2);
  const raw = new Float32Array(n * n);
  for (let ty = Math.floor(top / 256); ty * 256 < top + n; ty++) {
    for (let tx = Math.floor(left / 256); tx * 256 < left + n; tx++) {
      const data = await tile(browser, tx, ty);
      for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
        const px = tx * 256 + x - left, py = ty * 256 + y - top, i = (y * 256 + x) * 4;
        if (px >= 0 && py >= 0 && px < n && py < n) raw[py * n + px] = data[i] * 256 + data[i + 1] + data[i + 2] / 256 - 32768;
      }
    }
  }
  // A light 3 by 3 blur takes the steps out of the tiles.
  const heights = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let sum = 0, weight = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      if (x + i < 0 || y + j < 0 || x + i >= n || y + j >= n) continue;
      const w = (2 - Math.abs(i)) * (2 - Math.abs(j));
      sum += raw[(y + j) * n + x + i] * w;
      weight += w;
    }
    heights[y * n + x] = sum / weight;
  }
  const at = (x, y) => {
    x = clamp(x, 0, n - 1.001);
    y = clamp(y, 0, n - 1.001);
    const i = x | 0, j = y | 0, a = x - i, b = y - j, row = j * n + i;
    return (heights[row] * (1 - a) + heights[row + 1] * a) * (1 - b) + (heights[row + n] * (1 - a) + heights[row + n + 1] * a) * b;
  };
  return { n, metres, heights, at, toGrid: ([lat, lon]) => { const [x, y] = project(lat, lon); return [Math.round(x - left), Math.round(y - top)]; } };
}

/** The cheapest walk between two grid points (A*); cost grows with the slope along and across the path. */
function walk({ n, metres, heights, at }, from, to) {
  const cost = new Float64Array(n * n).fill(Infinity), before = new Int32Array(n * n).fill(-1), done = new Uint8Array(n * n);
  const start = from[1] * n + from[0], goal = to[1] * n + to[0];
  const heap = [[0, start]];
  const push = (entry) => {
    let i = heap.push(entry) - 1;
    for (let up; i && heap[(up = (i - 1) >> 1)][0] > heap[i][0]; i = up) [heap[i], heap[up]] = [heap[up], heap[i]];
  };
  const pop = () => {
    const first = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ;) {
        let child = 2 * i + 1;
        if (child >= heap.length) break;
        if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
        if (heap[child][0] >= heap[i][0]) break;
        [heap[i], heap[child]] = [heap[child], heap[i]];
        i = child;
      }
    }
    return first;
  };
  cost[start] = 0;
  while (heap.length) {
    const here = pop()[1];
    if (here === goal) break;
    if (done[here]) continue;
    done[here] = 1;
    const x = here % n, y = (here / n) | 0;
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) {
      const nx = x + i, ny = y + j, next = ny * n + nx;
      if ((!i && !j) || nx < 0 || ny < 0 || nx >= n || ny >= n) continue;
      const length = Math.hypot(i, j) * metres;
      const along = Math.abs(heights[next] - heights[here]) / length;
      const across = Math.max(Math.abs(at(nx + 2, ny) - at(nx - 2, ny)), Math.abs(at(nx, ny + 2) - at(nx, ny - 2))) / (4 * metres);
      const total = cost[here] + length * (1 + 18 * along * along + 7 * across * across);
      if (total >= cost[next]) continue;
      cost[next] = total;
      before[next] = here;
      push([total + Math.hypot(to[0] - nx, to[1] - ny) * metres, next]);
    }
  }
  if (before[goal] < 0) throw new Error('no way between two of the "via" points; are they inside the square?');
  const path = [];
  for (let i = goal; i !== -1; i = before[i]) path.push([i % n, (i / n) | 0]);
  return path.reverse();
}

/** The route as [u, v, height, distance] at even steps, and the metres climbed. */
function route(land, { track, via }) {
  const points = (track ?? via).map(land.toGrid);
  if (points.some(([x, y]) => x < 0 || y < 0 || x >= land.n || y >= land.n)) throw new Error('part of the route is outside the square; raise "size" or move "centre"');
  let path = track ? points : points.slice(1).flatMap((p, i) => walk(land, points[i], p).slice(i ? 1 : 0));
  for (let k = 0; k < (track ? 2 : 14); k++) path = path.map((p, i) => (i && i < path.length - 1 ? [0, 1].map((a) => (path[i - 1][a] + 2 * p[a] + path[i + 1][a]) / 4) : p));
  const distance = [0];
  for (let i = 1; i < path.length; i++) distance.push(distance[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]) * land.metres);
  const steps = [];
  for (let i = 0, k = 0; i < STEPS; i++) {
    const d = (distance.at(-1) * i) / (STEPS - 1);
    while (k < path.length - 2 && distance[k + 1] < d) k++;
    const f = (d - distance[k]) / (distance[k + 1] - distance[k] || 1);
    const [x, y] = mix(path[k], path[k + 1], f);
    steps.push([x / land.n, y / land.n, land.at(x, y), d]);
  }
  let heights = steps.map((s) => s[2]);
  for (let k = 0; k < 6; k++) heights = heights.map((v, i) => (i && i < STEPS - 1 ? (heights[i - 1] + 2 * v + heights[i + 1]) / 4 : v));
  const climb = heights.reduce((sum, v, i) => sum + (i ? Math.max(0, v - heights[i - 1]) : 0), 0);
  return { climb: Math.round(climb), route: steps.map((s, i) => [+s[0].toFixed(4), +s[1].toFixed(4), Math.round(heights[i]), Math.round(s[3])]) };
}

/** Colour by height and slope, lit by a sun with a soft edge and by the sky. This is the slow part and the whole look. */
function light({ n, metres, at }, low, high, { texture, sun, height }) {
  const out = Buffer.alloc(texture * texture * 4, 255);
  const suns = Array.from({ length: 7 }, (_, i) => {
    const turn = (sun - 6.6 + i * 2.2) * DEG, up = (height - 2.7 + ((i * 3) % 7) * 0.9) * DEG;
    return [Math.sin(turn), -Math.cos(turn), Math.tan(up)];
  });
  const sky = Array.from({ length: 24 }, (_, i) => [Math.cos((i / 24) * 2 * Math.PI), Math.sin((i / 24) * 2 * Math.PI)]);
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let y = 0; y < texture; y++) for (let x = 0; x < texture; x++) {
    const u = (x * n) / texture, v = (y * n) / texture, h = at(u, v);
    const dx = (at(u + 1, v) - at(u - 1, v)) / (2 * metres), dy = (at(u, v + 1) - at(u, v - 1)) / (2 * metres);
    const nz = 1 / Math.hypot(dx, dy, 1);

    let sunlight = 0;
    for (const [sx, sy, rise] of suns) {
      let free = 1;
      for (let d = 1.5 + random(); d < 260 && free; d *= 1.11) if (at(u + sx * d, v + sy * d) > h + d * metres * rise + 0.5) free = 0;
      sunlight += (free * Math.max(0, (rise - dx * sx - dy * sy) * nz)) / Math.hypot(1, rise) / suns.length;
    }
    let open = 0;
    for (const [sx, sy] of sky) {
      let horizon = 0;
      for (let d = 1.5 + random(); d < 90; d *= 1.5) horizon = Math.max(horizon, (at(u + sx * d, v + sy * d) - h) / (d * metres));
      open += 1 / (1 + horizon * horizon) / sky.length;
    }

    const t = (h - low) / (high - low), slope = 1 - nz;
    let colour = mix([0.115, 0.15, 0.085], [0.3, 0.29, 0.19], smooth(0.12, 0.42, t)); // forest to meadow
    colour = mix(colour, [0.42, 0.4, 0.36], smooth(0.42, 0.62, t + (random() - 0.5) * 0.05)); // meadow to scree
    colour = mix(colour, [0.5, 0.455, 0.4], smooth(0.14, 0.34, slope)); // rock where it is steep
    colour = mix(colour, [0.3, 0.27, 0.245], smooth(0.45, 0.8, slope) * 0.6);
    const grain = 0.96 + random() * 0.08;
    for (let i = 0; i < 3; i++) {
      const lit = colour[i] * grain * (sunlight * [2.95, 2.45, 1.85][i] + open * [0.36, 0.46, 0.62][i]);
      out[(y * texture + x) * 4 + i] = 255 * clamp(((lit * (1 + lit * 0.12)) / (1 + lit * 0.62)) ** (1 / 2.2));
    }
  }
  return out;
}

await run(async () => {
  const { opt, args } = cli(USAGE, { texture: 1600, grid: 240, sun: 220, height: 27 }, { min: 2 });
  const place = JSON.parse(readFileSync(args[0], 'utf8'));
  if (!place.track && !place.via) throw new Error('PLACE.json needs "track" or "via"');
  mkdirSync(args[1], { recursive: true });
  const browser = await openBrowser();
  try {
    const land = await elevation(browser, place);
    let low = Infinity, high = -Infinity;
    for (const v of land.heights) { low = Math.min(low, v); high = Math.max(high, v); }
    const way = route(land, place);

    // Height as 16 bits: red holds the high byte, green the low byte.
    const { grid } = opt, data = Buffer.alloc(grid * grid * 4, 255);
    for (let y = 0; y < grid; y++) for (let x = 0; x < grid; x++) {
      const step = (land.n - 1) / (grid - 1), v = Math.round(((land.at(x * step, y * step) - low) / (high - low)) * 65535);
      data.set([v >> 8, v & 255, 0], (y * grid + x) * 4);
    }
    await writePixels(browser, join(args[1], 'height.png'), { width: grid, height: grid, data });
    await writePixels(browser, join(args[1], 'light.webp'), { width: opt.texture, height: opt.texture, data: light(land, low, high, opt) }, 0.8);
    writeFileSync(join(args[1], 'route.json'), JSON.stringify({ name: place.name, low, high, size: place.size, grid, computed: !place.track, ...way }));
    console.log(`${place.name}: ${Math.round(low)} to ${Math.round(high)} m, route ${(way.route.at(-1)[3] / 1000).toFixed(1)} km with ${way.climb} m of climbing${place.track ? '' : ' (computed)'}`);
  } finally {
    await browser.close();
  }
});
