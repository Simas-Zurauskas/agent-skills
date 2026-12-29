// A seamless ground in the colour of the page. The picture then has no edge on the page, and the object still stands on something:
// it has a faint mirror image that fades with height and blurs with distance, and a contact shadow.
//   const stage = S.ground(scene, '#ffffff', { mirror: .3, fall: 6, shade: .55 });
//   stage.add(object, { w: .478, d: .055 });   // its footprint
//   update(t) { ...; stage.jitter(); ... }     // once per update: it is what blurs the mirror image
import { halton, THREE } from './studio.js';

/** A round shadow that fades to nothing at its rim. */
function softDisc() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const x = canvas.getContext('2d'), fade = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (let i = 0; i <= 16; i++) fade.addColorStop(i / 16, `rgba(255,255,255,${(Math.exp(-((i / 16) ** 2) * 5) - Math.exp(-5)).toFixed(4)})`);
  x.fillStyle = fade;
  x.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

/** mirror: strength of the mirror image at the contact line; fall: how fast it fades with height; blur: how much it spreads; shade: strength of the shadow. */
export function ground(scene, colour, { mirror = 0.22, fall = 5, blur = 0.05, shade = 0.5 } = {}) {
  const base = new THREE.Color(colour), shift = { value: new THREE.Vector2() }, objects = [], disc = softDisc();
  let count = 0;
  scene.background = base;

  // The same material, mixed into the ground colour by how far below the floor the point is.
  const reflected = (material) => {
    const copy = material.clone();
    copy.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, { groundColour: { value: base }, groundShift: shift });
      shader.vertexShader = shader.vertexShader
        .replace('void main() {', 'uniform vec2 groundShift; varying float below;\nvoid main() {')
        .replace('#include <project_vertex>', `
          vec4 place = modelMatrix * vec4(transformed, 1.);
          below = place.y;
          place.xz += groundShift * below;
          vec4 mvPosition = viewMatrix * place;
          gl_Position = projectionMatrix * mvPosition;`);
      shader.fragmentShader = shader.fragmentShader
        .replace('void main() {', 'uniform vec3 groundColour; varying float below;\nvoid main() {')
        .replace('#include <dithering_fragment>', `gl_FragColor.rgb = mix(groundColour, gl_FragColor.rgb, ${mirror.toFixed(3)} * exp(below * ${fall.toFixed(2)}));`);
    };
    return copy;
  };
  const shadow = (w, d, opacity, tint, height, order) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: disc, color: tint, transparent: true, opacity, depthWrite: false }));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = height;
    mesh.renderOrder = order;
    return mesh;
  };

  return {
    /** Stands an object on the ground. w and d are the width and depth of its foot; tint is the colour of its shadow. */
    add(object, { w, d, tint = '#1b2030' }) {
      scene.add(object);
      const twin = object.clone(true);
      twin.traverse((o) => {
        if (!o.isMesh) return;
        if (o.material.blending === THREE.AdditiveBlending) o.visible = false;
        else o.material = reflected(o.material);
      });
      const under = new THREE.Group();
      under.scale.y = -1;
      scene.add(under.add(twin));
      // Three layers: the dark contact line, the near shadow, the wide soft one.
      const shadows = new THREE.Group();
      shadows.add(shadow(w * 3.6, d * 26, 0.14 * shade, tint, 0.0004, 1), shadow(w * 2.1, d * 11, 0.42 * shade, tint, 0.0008, 2), shadow(w * 1.16, d * 2.6, 0.95 * shade, tint, 0.0012, 3));
      scene.add(shadows);
      objects.push([object, twin, shadows]);
    },
    jitter() {
      const i = (count++ % 256) + 1, angle = halton(i, 2) * 2 * Math.PI, radius = Math.sqrt(halton(i, 3)) * blur;
      shift.value.set(Math.cos(angle) * radius, Math.sin(angle) * radius);
      for (const [object, twin, shadows] of objects) {
        twin.position.copy(object.position);
        twin.quaternion.copy(object.quaternion);
        shadows.position.set(object.position.x, 0, object.position.z);
        shadows.rotation.y = object.rotation.y;
      }
    },
  };
}
