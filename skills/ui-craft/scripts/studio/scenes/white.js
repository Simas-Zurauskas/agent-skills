// A white studio set for a film or a still: two phones on a ground that equals a white page.
//   node film.mjs scenes/white.js OUT.png --samples 64 --set screen=my-page.html      (a page of 430 x 932, or a picture of it)
//   node film.mjs scenes/white.js OUT.mp4 --w 1280 --h 720
// Settings: screen, second (the other phone's screen), ground (default #ffffff).
export default async function (S, studio) {
  const { THREE, mix } = S, scene = new THREE.Scene(), duration = 6;
  const screen = S.opt.screen ?? 'pages/phone.html', size = { width: 390, height: 845 };
  const front = await S.picture(screen, size), back = S.opt.second ? await S.picture(S.opt.second, size) : front;

  const phone = (map, glow, x, z) => {
    const body = S.phone(map, { body: '#d3d6dc', rough: 0.2, glass: 0.12, glow });
    body.position.set(x, 0.503, z);
    return body;
  };
  const a = phone(front, 1, 0.42, 0.2), b = phone(back, 0.97, -0.12, -0.8);
  const floor = S.ground(scene, S.opt.ground ?? '#ffffff', { mirror: 0.3, fall: 6, shade: 0.55 });
  floor.add(a, { w: 0.478, d: 0.055 });
  floor.add(b, { w: 0.478, d: 0.055 });

  S.light(scene, studio.renderer, [
    { pos: [-4, 2, 3], size: [1.6, 7], k: 4.5 },
    { pos: [4, 1.5, 0.5], size: [0.8, 7], k: 7 },
    { pos: [0, 6, 0], size: [8, 3], k: 3 },
    { pos: [3.5, 1, -4], size: [3, 6], k: 2.2, col: '#d5e0ff' },
    { pos: [-3, 1, -4], size: [2, 6], k: 3 },
  ], '#6b7080');

  const camera = new THREE.PerspectiveCamera(24, studio.w / studio.h, 0.1, 60);
  return {
    scene, camera, duration, knee: 1, lens: 0.009, focus: new THREE.Vector3(0.42, 0.5, 0.25), // knee 1 keeps the white ground pure white
    update(t) {
      const k = S.loop(t, duration);
      a.rotation.y = mix(-0.7, -0.56, k);
      b.rotation.y = -0.7;
      floor.jitter();
      camera.position.set(mix(-0.72, -0.6, k), 0.42, 3.3);
      camera.lookAt(-0.12, 0.46, 0);
    },
  };
}
