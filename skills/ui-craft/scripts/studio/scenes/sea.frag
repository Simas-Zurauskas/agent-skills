// Open water under a wide sky, from a low boat. The water shows what the sky does: bright where it faces the light, deep where you look into it.
uniform float light; // = .55  time of day: 0 night, .3 dusk, .55 low sun, 1 midday
uniform float wind;  // = .45  0 calm, 1 rough
uniform float sun;   // = .30  where the sun stands: -1 left edge, 0 middle, 1 right edge

vec3 sunward() { return normalize(vec3(sun * .75, mix(.02, .62, smoothstep(.2, 1., light)), 1.)); }

vec3 sky(vec3 d, float disc) { // disc: 1 shows the sun itself, 0 only its glow
  vec3 s = sunward();
  float y = max(d.y, 0.), near = max(dot(d, s), 0.);
  vec3 night = mix(vec3(.028, .048, .066), vec3(.006, .012, .024), pow(y, .4));
  vec3 low = mix(vec3(.86, .56, .36), vec3(.10, .22, .32), smoothstep(0., .5, pow(y, .7)));
  vec3 day = mix(vec3(.66, .78, .84), vec3(.13, .33, .54), pow(y, .5));
  vec3 c = mix(mix(night, low, smoothstep(.05, .45, light)), day, smoothstep(.5, 1., light));
  vec3 beam = mix(vec3(1.6, .74, .36), vec3(1.3, 1.2, 1.05), smoothstep(.4, .95, light)) * smoothstep(.05, .35, light);
  c += beam * (.16 * pow(near, 5.) + .34 * pow(near, 60.) + .5 * pow(near, 900.) + disc * 12. * smoothstep(.99984, .99994, near));
  // Long thin cloud, lit from below when the sun is low.
  vec2 at = d.xz / (y + .12);
  float cloud = smoothstep(.50, .82, fbm(at * vec2(.35, 1.1) + 4., 6)) * smoothstep(.015, .14, y);
  return mix(c, c * .62 + beam * (.20 + .34 * pow(near, 3.)) + .02, cloud * .62);
}

// Waves: rounded swell first, then shorter and sharper ones that run in other directions.
float waves(vec2 p, int n) {
  float sum = 0., size = 1., length_ = .16, all = 0.;
  vec2 drift = vec2(0.);
  float angle = .4;
  for (int i = 0; i < n; i++) {
    vec2 way = vec2(sin(angle), cos(angle));
    float x = dot(p + drift, way) * 6.283 * length_ + noise(p * length_ * .9 + float(i) * 7.) * 5.;
    float crest = exp(sin(x) - 1.), slope = crest * cos(x);
    sum += crest * size;
    drift += way * slope * size * -.32;
    all += size;
    size *= .80;
    length_ *= 1.21;
    angle += 1232.4;
  }
  return sum / all;
}

vec3 scene(vec2 uv, vec2 p) {
  const float EYE = 1.6;
  float high = mix(.10, .85, wind);
  vec3 d = normalize(vec3(p.x, p.y + .03, 1.25)), s = sunward();
  if (d.y > -.0015) return sky(d, 1.);

  // Walk down to the surface.
  float t = (EYE - high * .5) / -d.y;
  vec3 q = vec3(0., EYE, 0.) + d * t;
  for (int i = 0; i < 60; i++) {
    float gap = q.y - (waves(q.xz, 12) - .5) * high;
    if (gap < .001 * t || t > 400.) break;
    t += gap * .55;
    q = vec3(0., EYE, 0.) + d * t;
  }
  float e = .004 + t * .0011, h = waves(q.xz, 34);
  vec3 n = normalize(vec3(h - waves(q.xz + vec2(e, 0), 34), e / high, h - waves(q.xz + vec2(0, e), 34)));
  n = normalize(mix(n, vec3(0, 1, 0), .78 * (1. - exp(-t * .018)))); // far waves are smaller than a pixel: flatten them

  float glance = .02 + .98 * pow(1. - max(dot(n, -d), 0.), 5.);
  vec3 mirror = reflect(d, n);
  mirror.y = abs(mirror.y);
  vec3 deep = mix(vec3(.004, .010, .016), mix(vec3(.010, .045, .058), vec3(.008, .070, .100), smoothstep(.5, 1., light)), smoothstep(.05, .5, light));
  vec3 beam = mix(vec3(1.5, .66, .30), vec3(1.1, 1.05, .95), smoothstep(.4, .95, light)) * smoothstep(.05, .35, light);
  vec3 through = mix(vec3(.02, .16, .17), vec3(.03, .24, .26), light) * smoothstep(.45, .95, h) * pow(max(dot(d, s), 0.), 3.) * beam * .55; // light through thin crests
  vec3 water = deep + through + min(sky(mirror, 0.), vec3(3.)) * glance;
  water += beam * 2.6 * pow(max(dot(mirror, s), 0.), 260.);
  float haze = 1. - exp(-pow(t * .0085, 1.3));
  return mix(water, sky(normalize(vec3(d.x, .004, d.z)), 0.) * .86, clamp(haze, 0., .96));
}
