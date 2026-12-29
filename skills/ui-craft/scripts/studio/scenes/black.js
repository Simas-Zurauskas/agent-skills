// A black studio set: three phones in a row, cold light on one side and warm on the other. The dark gaps between the lights shape the metal.
//   node film.mjs scenes/black.js OUT.png --samples 64 --set screen=my-page.html      (a page of 390 x 844, or a picture of it)
//   node film.mjs scenes/black.js OUT.mp4 --w 1280 --h 720
// Settings: screen, ground (default #030406).
export default async function (S, studio) {
  const { THREE, mix } = S, scene = new THREE.Scene(), duration = 6;
  const map = await S.picture(S.opt.screen ?? 'pages/phone.html', { width: 390, height: 845 });
  const floor = S.ground(scene, S.opt.ground ?? '#030406', { mirror: 0.34, fall: 5, blur: 0.09, shade: 0 });

  // [glow of the screen, strength of its glass, x, z]: the first is the subject, the others fall back into the dark.
  const phones = [[0.98, 0.05, 0.5, 0.35], [0.62, 0.04, 0.14, -0.85], [0.5, 0.03, -0.3, -2.2]].map(([glow, glass, x, z]) => {
    const phone = S.phone(map, { body: '#a7a9ae', rough: 0.17, glow, glass });
    phone.position.set(x, 0.503, z);
    floor.add(phone, { w: 0.478, d: 0.055 });
    return phone;
  });

  const look = [0.3, 0.5, 0];
  S.light(scene, studio.renderer, [
    { pos: [-3.2, 1.2, 0.2], size: [0.75, 4], k: 17, col: '#eaf1ff', look },
    { pos: [3.2, 1.4, -2.4], size: [0.6, 5], k: 16, col: '#ffe2c4', look },
    { pos: [3.6, 1, 1], size: [0.5, 5], k: 8, col: '#fff0e0', look },
    { pos: [0.2, 4, 0.2], size: [4, 1], k: 9, col: '#f4f6ff', look },
  ], '#020203');

  const camera = new THREE.PerspectiveCamera(24, studio.w / studio.h, 0.1, 60);
  return {
    scene, camera, duration, lens: 0.013, focus: new THREE.Vector3(0.5, 0.5, 0.4),
    update(t) {
      const k = S.loop(t, duration);
      for (const phone of phones) phone.rotation.y = mix(-0.8, -0.7, k);
      floor.jitter();
      camera.position.set(mix(-0.8, -0.7, k), 0.345, 3.84);
      camera.lookAt(-0.3, 0.417, 0);
    },
  };
}
