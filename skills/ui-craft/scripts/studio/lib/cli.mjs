// Shared command-line handling for the studio tools: options, help, short errors, missing programs.
import { spawnSync } from 'node:child_process';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

export class UsageError extends Error {}

/**
 * Reads the command line. `spec` maps an option to its default, and the default's type decides how it is read:
 * number, string, true/false flag, or [] for an option that may be repeated.
 */
export function cli(usage, spec = {}, { min = 0 } = {}) {
  const options = { help: { type: 'boolean', short: 'h' } };
  for (const [name, value] of Object.entries(spec)) {
    options[name] = { type: typeof value === 'boolean' ? 'boolean' : 'string', multiple: Array.isArray(value) };
  }
  let parsed;
  try {
    parsed = parseArgs({ options, allowPositionals: true });
  } catch (error) {
    throw new UsageError(error.message);
  }
  const { values, positionals } = parsed;
  if (values.help) {
    console.log(usage.trim());
    process.exit(0);
  }
  if (positionals.length < min) throw new UsageError(`${min} arguments needed, ${positionals.length} given`);
  const opt = {};
  for (const [name, fallback] of Object.entries(spec)) {
    opt[name] = values[name] ?? fallback;
    if (typeof fallback === 'number') {
      opt[name] = Number(opt[name]);
      if (!Number.isFinite(opt[name])) throw new UsageError(`--${name} needs a number, got "${values[name]}"`);
    }
  }
  return { opt, args: positionals };
}

/** Turns ["light=.4", "sun=1,.5,.2"] into { light: ".4", sun: "1,.5,.2" }. */
export function settings(pairs) {
  return Object.fromEntries(pairs.map((pair) => {
    const at = pair.indexOf('=');
    if (at < 1) throw new UsageError(`--set needs name=value, got "${pair}"`);
    return [pair.slice(0, at), pair.slice(at + 1)];
  }));
}

/** Runs a tool. Prints a short message instead of a stack trace; STUDIO_DEBUG=1 shows the trace. */
export async function run(main) {
  try {
    await main();
  } catch (error) {
    console.error(`error: ${process.env.STUDIO_DEBUG ? error.stack : error.message}`);
    if (error instanceof UsageError) console.error('Run it with --help to see how it is used.');
    process.exitCode = 1;
  }
}

/** Stops with the install line when a program is missing. */
export function need(program, install) {
  if (spawnSync(program, ['-version'], { stdio: 'ignore' }).error) throw new Error(`${program} is not installed. ${install}`);
}

export const needFfmpeg = () => need('ffmpeg', 'Install it: brew install ffmpeg (macOS), sudo apt install ffmpeg (Debian, Ubuntu)');

/** Downloads (packages, models) live here, never in the skill folder. */
export const cacheDir = () => process.env.UI_CRAFT_CACHE || join(process.env.XDG_CACHE_HOME || join(homedir(), '.cache'), 'ui-craft-studio');

export const kb = (bytes) => `${Math.max(1, Math.round(bytes / 1024))} KB`;
