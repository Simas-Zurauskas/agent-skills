#!/usr/bin/env node
import { cli, run, UsageError } from './lib/cli.mjs';

const USAGE = `
spring.mjs: a real damped spring as a CSS linear() curve with its duration.

  node spring.mjs [--duration 0.35] [--bounce 0]

--duration is the perceived time in seconds: the moment it looks finished. The printed CSS time is longer, because the end settles.
--bounce 0 has no overshoot (panels, pages). 0.15 is barely visible. 0.3 is playful.
Use CSS springs only for motion that nobody can interrupt. For drags and fast repeat clicks see references/recipes/sheet.md.
`;

const TOLERANCE = 0.0025; // largest distance between the straight pieces and the true curve

await run(async () => {
  const { opt } = cli(USAGE, { duration: 0.35, bounce: 0 });
  const { duration, bounce } = opt;
  if (!(duration > 0 && duration <= 5)) throw new UsageError('--duration must be above 0 and at most 5 seconds');
  if (!(bounce >= 0 && bounce < 1)) throw new UsageError('--bounce must be from 0 to below 1');

  const speed = (2 * Math.PI) / duration, damping = 1 - bounce;
  const wave = speed * Math.sqrt(1 - damping ** 2);
  const position = (t) => (damping >= 1
    ? 1 - Math.exp(-speed * t) * (1 + speed * t)
    : 1 - Math.exp(-damping * speed * t) * (Math.cos(wave * t) + (damping * speed / wave) * Math.sin(wave * t)));

  // The end: from here on the spring stays within 0.2 % of its target.
  let total = duration;
  const settled = (from) => Array.from({ length: 80 }, (_, i) => position(from + (i * duration) / 20)).every((x) => Math.abs(x - 1) <= 0.002);
  while (!settled(total)) total += 0.01;

  // Keep only the points that a straight line between their neighbours would miss.
  const STEPS = 400;
  const curve = Array.from({ length: STEPS + 1 }, (_, i) => position((i / STEPS) * total));
  curve[STEPS] = 1;
  const keep = [0];
  while (keep.at(-1) < STEPS) {
    const from = keep.at(-1);
    let to = from + 1;
    const straight = (end) => {
      for (let i = from + 1; i < end; i++) {
        const line = curve[from] + ((curve[end] - curve[from]) * (i - from)) / (end - from);
        if (Math.abs(line - curve[i]) > TOLERANCE) return false;
      }
      return true;
    };
    while (to < STEPS && straight(to + 1)) to++;
    keep.push(to);
  }
  const points = keep.map((i) => (i === 0 ? '0' : i === STEPS ? '1' : `${+curve[i].toFixed(3)} ${+((i / STEPS) * 100).toFixed(1)}%`));
  console.log(`--spring: linear(${points.join(', ')});\n--spring-time: ${Math.round(total * 1000)}ms;`);
});
