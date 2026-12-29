// sRGB, OKLab and contrast maths. A colour is [r, g, b] from 0 to 255, [L, a, b] in OKLab or [L, C, h] in OKLCH.
const linear = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const encoded = (v) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const RAD = Math.PI / 180;

export function rgbToLab([r, g, b]) {
  [r, g, b] = [linear(r), linear(g), linear(b)];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function labToLinear([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

export const labToLch = ([l, a, b]) => [l, Math.hypot(a, b), (Math.atan2(b, a) / RAD + 360) % 360];

/** OKLCH to sRGB. A colour outside sRGB loses chroma until it fits, so its lightness and hue stay true. */
export function lchToRgb([l, c, h]) {
  for (let chroma = c; ; chroma = Math.max(0, chroma - 0.002)) {
    const rgb = labToLinear([l, chroma * Math.cos(h * RAD), chroma * Math.sin(h * RAD)]);
    if (chroma === 0 || rgb.every((v) => v > -0.0005 && v < 1.0005)) return rgb.map((v) => encoded(Math.min(1, Math.max(0, v))));
  }
}

export const hex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
export const luminance = ([r, g, b]) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
export const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
export const contrast = (rgbA, rgbB) => ratio(luminance(rgbA), luminance(rgbB));
export const mixRgb = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
export const hueGap = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
