#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { cli, kb, run, settings, UsageError } from './lib/cli.mjs';
import { encode, openBrowser, outputType, rendererName, save } from './lib/browser.mjs';

const USAGE = `
air.mjs: render a fragment shader once, in high quality, to a still without banding: sky, cloud, sea, fog, relief.

  node air.mjs SHADER.frag OUT.png|OUT.webp|OUT.jpg [options]

  --w 2400 --h 1500    size in pixels
  --aa 3               samples per pixel side: 1 for a look, 3 or 4 for the final
  --set name=value     a value the shader declares, for example --set light=.4 (may be repeated)
  --seed 1             another arrangement of the noise
  --values             list the values this shader has, and stop

The shader defines  vec3 scene(vec2 uv, vec2 p)  and returns linear light. uv runs 0 to 1 from the bottom left; p is centred, height 1.
It can use hash(vec2), noise(vec2), fbm(vec2, octaves) and srgb(vec3) (a screen colour to linear light).
A value is declared with its default:  uniform float light; // = .5  what it does
Keep PNG or quality 90 and up for smooth skies, or lay noise-128.png over the picture on the page: strong compression brings bands back.
`;

const HEAD = `#version 300 es
precision highp float;
uniform vec2 R, O;
uniform float S;
out vec4 result;
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031 + S * .013);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
float fbm(vec2 p, int n) {
  float a = .5, s = 0., w = 0.;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < n; i++) { s += a * noise(p); w += a; a *= .5; p = m * p + 17.; }
  return s / w;
}
vec3 srgb(vec3 c) { return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
#line 1
`;

// Averages the samples in float, converts to sRGB, then adds triangular noise of one 8-bit step. The noise is what removes banding.
const TAIL = (aa) => `
void main() {
  vec3 c = vec3(0.);
  for (int y = 0; y < ${aa}; y++) for (int x = 0; x < ${aa}; x++) {
    vec2 f = gl_FragCoord.xy + O - .5 + (vec2(x, y) + .5) / float(${aa});
    c += scene(f / R, (f - .5 * R) / R.y);
  }
  c = max(c / float(${aa * aa}), 0.);
  vec3 s = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
  vec2 g = gl_FragCoord.xy + O;
  vec3 d = vec3(hash(g + .7) + hash(g + 91.3), hash(g + 13.1) + hash(g + 47.9), hash(g + 71.7) + hash(g + 29.3)) - 1.;
  result = vec4(clamp(s + d / 255., 0., 1.), 1.);
}`;

/** Finds the values a shader declares: { light: { size: 1, value: [.5], note: '...' } } */
function declared(source) {
  const values = {};
  for (const [, size, name, value, note] of source.matchAll(/^uniform (float|vec2|vec3) (\w+);\s*\/\/ = ([-\d., ]+?)(?:\s{2,}(.*))?$/gm)) {
    values[name] = { size: size === 'float' ? 1 : +size[3], value: value.split(',').map(Number), note: note ?? '' };
  }
  return values;
}

// Draws in tiles, so that a slow shader does not freeze the graphics card. Runs in the page.
async function draw({ fragment, width, height, seed, values, tile }) {
  const picture = new OffscreenCanvas(width, height), paint = picture.getContext('2d');
  const canvas = new OffscreenCanvas(tile, tile), gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
  const program = gl.createProgram();
  const add = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(`the shader has an error:\n${gl.getShaderInfoLog(shader)}`);
    gl.attachShader(program, shader);
  };
  add(gl.VERTEX_SHADER, '#version 300 es\nvoid main() { vec2 v = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(v * 2. - 1., 0, 1); }');
  add(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const at = (name) => gl.getUniformLocation(program, name);
  gl.uniform2f(at('R'), width, height);
  gl.uniform1f(at('S'), seed);
  for (const [name, { size, value }] of Object.entries(values)) gl[`uniform${size}fv`](at(name), value);
  gl.viewport(0, 0, tile, tile);
  for (let y = 0; y < height; y += tile) {
    for (let x = 0; x < width; x += tile) {
      gl.uniform2f(at('O'), x, y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.finish();
      paint.drawImage(canvas, x, height - y - tile);
    }
  }
  const reader = new FileReader();
  reader.readAsDataURL(await picture.convertToBlob({ type: 'image/png' }));
  await new Promise((ok) => { reader.onload = ok; });
  return reader.result.split(',')[1];
}

await run(async () => {
  const { opt, args } = cli(USAGE, { w: 2400, h: 1500, aa: 3, seed: 1, set: [], values: false, tile: 256 }, { min: 1 });
  const [shader, out] = args, source = readFileSync(shader, 'utf8'), values = declared(source);
  if (opt.values) {
    for (const [name, v] of Object.entries(values)) console.log(`${name}=${v.value.join(',')}  ${v.note}`);
    return;
  }
  if (!out) throw new UsageError('an output file is needed');
  for (const [name, text] of Object.entries(settings(opt.set))) {
    const value = text.split(',').map(Number), known = values[name];
    if (!known) throw new UsageError(`this shader has no value "${name}"; it has: ${Object.keys(values).join(', ') || 'none'}`);
    if (value.length !== known.size || value.some(Number.isNaN)) throw new UsageError(`${name} needs ${known.size} number(s), got "${text}"`);
    known.value = value;
  }
  const type = outputType(out), started = Date.now(), browser = await openBrowser({ width: 400, height: 300, gpu: true });
  try {
    console.log(rendererName(browser.renderer));
    const task = { fragment: HEAD + source + TAIL(Math.round(opt.aa)), width: opt.w, height: opt.h, seed: opt.seed, values, tile: opt.tile };
    const png = Buffer.from(await browser.eval(`(${draw})(${JSON.stringify(task)})`), 'base64');
    const size = save(out, type === 'image/png' ? png : await encode(browser, png, { type, quality: 0.92 }));
    console.log(`saved ${out}, ${opt.w} x ${opt.h}, ${kb(size)}, ${((Date.now() - started) / 1000).toFixed(1)} s`);
  } finally {
    await browser.close();
  }
});
