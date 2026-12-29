// Pipes PNG frames into ffmpeg and gets an MP4 that plays in every browser.
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

export function encoder(out, fps, crf = 18) {
  mkdirSync(dirname(resolve(out)), { recursive: true });
  const ffmpeg = spawn('ffmpeg', [
    '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    // Even sides, which H.264 needs, and the colour matrix browsers expect: without it the film's ground does not match the page's.
    '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-color_range', 'tv',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-movflags', '+faststart', '-an', out,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((ok, fail) => {
    ffmpeg.on('error', fail);
    ffmpeg.on('close', (code) => (code ? fail(new Error(`ffmpeg stopped with code ${code}`)) : ok()));
  });
  done.catch(() => {});
  ffmpeg.stdin.on('error', () => {}); // the reason is reported by `done`
  return {
    async write(frame) {
      if (ffmpeg.exitCode !== null) await done;
      if (!ffmpeg.stdin.write(frame)) await Promise.race([new Promise((ok) => ffmpeg.stdin.once('drain', ok)), done]);
    },
    async end() {
      ffmpeg.stdin.end();
      await done;
    },
    abort: () => ffmpeg.kill('SIGKILL'),
  };
}
