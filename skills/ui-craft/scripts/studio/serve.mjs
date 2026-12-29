#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { cli, run } from './lib/cli.mjs';
import { serve } from './lib/server.mjs';

const USAGE = `
serve.mjs: open a folder of pages from a local server. Stop it with Ctrl-C.

  node serve.mjs FOLDER [--port 0]

Port 0 picks a free one.
`;

await run(async () => {
  const { opt, args } = cli(USAGE, { port: 0 }, { min: 1 });
  const folder = resolve(args[0]);
  if (!existsSync(folder)) throw new Error(`no such folder: ${folder}`);
  const server = await serve({ '/': folder }, opt.port);
  console.log(`${server.url}/`);
});
