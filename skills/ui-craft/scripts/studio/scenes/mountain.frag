// A mountain valley at any hour and in any weather: one place that changes with the state of an app or a page.
uniform float light; // = .5  time of day: 0 night, .4 sunrise, .7 day, 1 midday
uniform float fog;   // = 0  fog in the valley: 0 clear, 1 closed

float lattice(vec2 p) {
  p = fract(p * vec2(.1031, .1030));
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x * 7.13);
}
// Value noise with its slope: x is the value, yz the slope.
vec3 slopeNoise(vec2 x) {
  vec2 i = floor(x), f = fract(x), u = f * f * f * (f * (f * 6. - 15.) + 10.), du = 30. * f * f * (f * (f - 2.) + 1.);
  float a = lattice(i), b = lattice(i + vec2(1, 0)), c = lattice(i + vec2(0, 1)), d = lattice(i + vec2(1, 1));
  return vec3(a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y, du * (vec2(b - a, c - a) + (a - b - c + d) * u.yx));
}
float bump(vec2 x) { return slopeNoise(x).x; }

float ground(vec2 p, int n) {
  float sum = 0., size = 1.;
  vec2 slope = vec2(0), q = p * .42;
  mat2 turn = mat2(1.6, -1.2, 1.2, 1.6);
  for (int i = 0; i < n; i++) {
    vec3 v = slopeNoise(q);
    slope += v.yz;
    sum += size * v.x / (1. + dot(slope, slope)); // steep places get less detail, as erosion leaves them
    size *= .5;
    q = turn * q;
  }
  float peak = 2.05 * exp(-pow(length((p - vec2(1.7, 7.4)) * vec2(.62, .5)), 2.)) + .7 * exp(-pow(length((p - vec2(-3.4, 9.5)) * vec2(.4, .5)), 2.));
  float valley = smoothstep(.2, 3.2, abs(p.x + .4 - .075 * p.y));
  return sum * 1.25 * mix(.35, 1., valley) + peak;
}
vec3 normalAt(vec2 p, float t) {
  float e = .0012 * t + .001;
  return normalize(vec3(ground(p - vec2(e, 0), 11) - ground(p + vec2(e, 0), 11), 2. * e, ground(p - vec2(0, e), 11) - ground(p + vec2(0, e), 11)));
}

vec3 sky(vec3 d, vec3 sun, vec3 beam) {
  float y = max(d.y, 0.), near = max(dot(d, sun), 0.);
  vec3 night = mix(vec3(.050, .085, .110), vec3(.010, .020, .034), pow(y, .45));
  vec3 dawn = mix(vec3(1.02, .58, .32), vec3(.060, .165, .265), 1. - exp(-pow(y * 6.2, 1.35)));
  vec3 day = mix(vec3(.80, .88, .90), vec3(.20, .42, .58), pow(y, .55));
  vec3 c = mix(mix(night, dawn, smoothstep(.05, .42, light)), day, smoothstep(.5, 1., light));
  return c + beam * (.10 * pow(near, 6.) + .22 * pow(near, 60.));
}

vec3 scene(vec2 uv, vec2 p) {
  vec3 sun = normalize(vec3(-.86, mix(-.02, .62, smoothstep(.1, 1., light)) + .10, .34));
  vec3 beam = mix(vec3(.10, .16, .22), mix(vec3(1.9, .86, .40), vec3(1.55, 1.40, 1.22), smoothstep(.35, .95, light)), smoothstep(.02, .4, light));
  vec3 eye = vec3(-.4, 1.55, -1.6), ahead = normalize(vec3(.12, -.015, 1)), right = normalize(cross(vec3(0, 1, 0), ahead)), up = cross(ahead, right);
  vec3 d = normalize(p.x * 2. * right * .62 + p.y * 2. * up * .62 + ahead);
  const float FAR = 26.;
  float t = .6;
  for (int i = 0; i < 260; i++) {
    vec3 q = eye + t * d;
    float h = q.y - ground(q.xz, 8);
    if (h < .0008 * t || t > FAR) break;
    t += .32 * h + .0006;
  }
  vec3 colour = sky(d, sun, beam), horizon = sky(normalize(vec3(d.x, .03, d.z)), sun, beam);

  if (t < FAR) {
    vec3 q = eye + t * d, n = normalAt(q.xz, t);
    float shade = 1., k = .03;
    for (int i = 0; i < 48; i++) {
      vec3 s = q + sun * k + vec3(0, .004, 0);
      float h = s.y - ground(s.xz, 7);
      shade = min(shade, 10. * h / k);
      if (shade < .001 || k > 7.) break;
      k += clamp(h * .6, .02, .35);
    }
    shade = smoothstep(0., 1., clamp(shade, 0., 1.));
    // What lies there: forest low down, rock above it, snow where it is high and not too steep.
    vec3 rock = mix(vec3(.10, .105, .11), vec3(.17, .155, .14), bump(q.xz * 9.));
    float snow = smoothstep(.55, .80, n.y + .10 * bump(q.xz * 14.) + .16 * (q.y - 1.2)) * smoothstep(.45, 1.05, q.y + .25 * bump(q.xz * 3.));
    vec3 surface = mix(mix(vec3(.028, .045, .042), rock, smoothstep(.35, .85, q.y)), vec3(.82, .86, .90), snow);
    // Light: the sun, the sky, light sent back by the other slope, and the moon at night.
    vec3 around = mix(vec3(.030, .050, .072), vec3(.24, .34, .42), smoothstep(.05, .9, light));
    vec3 lit = surface * (beam * clamp(dot(n, sun), 0., 1.) * shade * 1.25 + around * (.5 + .5 * n.y));
    lit += surface * around * clamp(dot(n, normalize(vec3(-sun.x, .2, -sun.z))), 0., 1.) * .35;
    lit += surface * vec3(.10, .15, .19) * clamp(dot(n, normalize(vec3(.5, .6, -.4))), 0., 1.) * max(0., 1. - light / .3);
    // Air: distance turns to haze, mist lies in the valley, and `fog` fills it.
    vec3 cool = mix(vec3(.030, .055, .075), mix(vec3(.20, .33, .42), vec3(.62, .74, .80), smoothstep(.45, 1., light)), smoothstep(.05, .45, light));
    vec3 haze = mix(cool, horizon, smoothstep(2.5, 15., t) * .85 + .03 * shade);
    float amount = max(1. - exp(-pow(t * .055, 1.6)), .62 * exp(-max(q.y - .30, 0.) * 4.6) * (1. - exp(-t * .20)));
    amount = mix(amount, 1., fog * smoothstep(3.4, .4, q.y + .5 * bump(q.xz * .8)) * .96);
    colour = mix(lit, haze, clamp(amount, 0., 1.));
  } else {
    // Stars: few, of different brightness, only in the dark part of the sky.
    vec2 cell = floor((gl_FragCoord.xy + O) / (R.y / 700.));
    colour += smoothstep(.9985, 1., lattice(cell * 1.7)) * vec3(.7, .8, .9) * smoothstep(0., .25, d.y) * max(0., 1. - light / .3);
    colour = mix(colour, horizon, fog * .55);
  }
  // A soft film curve. air.mjs expects linear light, so the result is converted back.
  colour = pow(1. - exp(-colour * 1.35), vec3(.4545));
  return srgb(mix(colour, colour * colour * (3. - 2. * colour), .35));
}
