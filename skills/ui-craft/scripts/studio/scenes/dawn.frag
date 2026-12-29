// The minutes before sunrise, above a sea of cloud. Every colour has a cause: the sun is low on the right, just out of the frame,
// so light is strongest near it, crests that face it are peach, hollows hold the blue of the sky, and distance turns to haze.
uniform float height; // = .13  how high the sun is: .05 first light, .13 dawn, .35 morning
uniform float warmth; // = 1  colour of the sun: 0 white, 1 peach

const float FAR = 70.;

float noise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  float z = i.z * 37.17;
  return mix(noise(i.xy + f.xy + z), noise(i.xy + f.xy + z + 37.17), f.z);
}
float fbm3(vec3 p, int n) {
  float a = .5, s = 0., w = 0.;
  for (int i = 0; i < n; i++) { s += a * noise3(p); w += a; a *= .5; p = p.yzx * 2.03 + vec3(11.3, 5.1, 8.7); }
  return s / w;
}

// Cloud tops: broad swells, then lumps, then wisps.
float density(vec3 q, int n) {
  float top = .34 + .62 * fbm(q.xz * .21 + 3., 3) + .20 * (fbm(q.xz * .62 + 9., 3) - .5);
  float d = (top - q.y) * 2.6 + (fbm3(q * vec3(1.7, 2.3, 1.7), n) - .52) * 3.;
  return clamp(d, 0., 1.) * smoothstep(-.1, .15, q.y + .2);
}

vec3 sky(vec3 d, vec3 sun, vec3 glow) {
  float h = max(d.y, 0.), near = max(dot(normalize(d * vec3(1, .5, 1)), normalize(sun * vec3(1, .5, 1))), 0.);
  vec3 c = mix(srgb(vec3(.92, .82, .74)), srgb(vec3(.70, .72, .74)), smoothstep(0., .11, h));
  c = mix(c, srgb(vec3(.36, .50, .60)), smoothstep(.04, .17, h));
  c = mix(c, srgb(vec3(.14, .27, .38)), smoothstep(.12, .34, h));
  c += glow * (.95 * pow(near, 26.) + .26 * pow(near, 5.)) * exp(-h * 5.);
  float veil = fbm(vec2(d.x * 2.1 / (h + .25), d.z * .6 / (h + .10)) * vec2(.55, 1.9) + 7., 6); // high thin cloud
  return mix(c, srgb(vec3(.98, .84, .75)) * (.72 + .6 * pow(near, 4.)), smoothstep(.50, .86, veil) * smoothstep(.03, .16, h) * .26);
}

vec3 scene(vec2 uv, vec2 p) {
  vec3 sun = normalize(vec3(.92, height, .62));
  vec3 glow = srgb(mix(vec3(.95, .93, .90), vec3(1., .66, .40), warmth)), beam = srgb(mix(vec3(1., .96, .92), vec3(1., .77, .60), warmth));
  vec3 eye = vec3(4., 1.72, 2.), d = normalize(vec3(p.x, p.y + .02, 1.55));
  vec3 air = sky(d, sun, glow);
  float corner = 1. - .10 * dot(p, p);
  if (d.y > -.001) return air * corner;
  float from = (1.35 - eye.y) / min(d.y, -.0001), to = min((-.2 - eye.y) / min(d.y, -.0001), FAR);
  if (from > FAR) return air * corner;

  vec3 sum = vec3(0.);
  float open = 1., x = from + hash(gl_FragCoord.xy + O + uv * 91.) * .06, facing = max(dot(d, sun), 0.);
  for (int i = 0; i < 150; i++) {
    if (x > to || open < .01) break;
    vec3 q = eye + d * x;
    float stride = .022 + x * .011, r = density(q, x < 9. ? 6 : 4);
    if (r > .003) {
      float between = 0.; // cloud between this point and the sun
      for (int j = 0; j < 7; j++) { float e = .05 * pow(1.75, float(j)); between += density(q + sun * e, 3) * e * .8; }
      float direct = exp(-between * 4.6) * .8 + exp(-between * .9) * .2; // the second part is light that bounced inside the cloud
      float above = clamp(.30 + q.y * .75, 0., 1.);
      vec3 lit = beam * direct * (.55 + 1.5 * pow(facing, 6.)) * 1.95 + srgb(vec3(.44, .60, .74)) * above * .66 + srgb(vec3(.42, .47, .56)) * .12;
      float solid = 1. - exp(-r * stride * 7.), haze = 1. - exp(-pow(x * .036, 1.7));
      sum += open * solid * mix(lit, sky(vec3(d.x, .012, d.z), sun, glow), haze);
      open *= 1. - solid;
    }
    x += stride;
  }
  return (sum + air * open) * corner;
}
