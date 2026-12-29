// The renderer behind film.mjs: three.js, offline, the same picture every time.
// Every frame is the average of many samples with a shifted pixel, lens, light and time, which gives clean edges,
// depth of field, soft shadows and motion blur. Units: 1 is the height of a phone. film.mjs passes this module to a scene as S.
import * as THREE from 'three';
export { THREE };

// ---- timing ----
export const ease = {
  inOut: (x) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2),
  out: (x) => 1 - (1 - x) ** 4,
  in: (x) => x ** 3,
  sine: (x) => 0.5 - Math.cos(Math.PI * x) / 2,
};
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, k) => a + (b - a) * k;
/** How far t is through [a, b], from 0 to 1, eased. */
export const seg = (t, a, b, e = ease.inOut) => e(clamp((t - a) / (b - a)));
/** Goes 0 → 1 → 0 once in `period` seconds without a jump: use it for loops. */
export const loop = (t, period) => 0.5 - 0.5 * Math.cos((t / period) * 2 * Math.PI);

/** Evenly spread numbers from 0 to 1, better than random ones for averaging. */
export function halton(index, base) {
  let fraction = 1, result = 0;
  for (let i = index; i > 0; i = Math.floor(i / base)) {
    fraction /= base;
    result += fraction * (i % base);
  }
  return result;
}

// ---- pictures and screens ----
const loader = new THREE.TextureLoader();

async function texture(url) {
  const map = await loader.loadAsync(url);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 16;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  return map;
}

/** A texture from a picture or an HTML page. The path is relative to the scene file, or to where film.mjs was started. */
export async function picture(source, { width = 430, height = 932, scale = 3 } = {}) {
  const answer = await fetch(`/picture?${new URLSearchParams({ source, width, height, scale })}`);
  if (!answer.ok) throw new Error(await answer.text());
  return texture(URL.createObjectURL(await answer.blob()));
}

// ---- shapes ----
export function roundedRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, 1.5 * Math.PI);
  return s;
}

function fitTexture(geometry, w, h) {
  const at = geometry.attributes.position, uv = new Float32Array(at.count * 2);
  for (let i = 0; i < at.count; i++) {
    uv[2 * i] = at.getX(i) / w + 0.5;
    uv[2 * i + 1] = at.getY(i) / h + 0.5;
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geometry;
}

/** A device: a solid body with a lit screen on its front. metal and rough go from 0 to 1; glow is the screen's brightness. */
export function slab(map, { w, h, d = 0.04, r = 0.06, bezel = 0.018, body = '#2a2b2e', metal = 1, rough = 0.3, glow = 1, glass = 0.5 } = {}) {
  const group = new THREE.Group(), bevel = Math.min(d * 0.32, 0.012), z = d / 2;
  const w1 = w - 2 * bevel, h1 = h - 2 * bevel, r1 = r - bevel; // the flat front inside the rounded edge
  const solid = new THREE.ExtrudeGeometry(roundedRect(w1, h1, r1), {
    depth: d - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 8, curveSegments: 40,
  });
  solid.translate(0, 0, -d / 2 + bevel);
  const bodyMesh = new THREE.Mesh(solid, new THREE.MeshPhysicalMaterial({ color: body, metalness: metal, roughness: rough, clearcoat: 0.2, clearcoatRoughness: 0.3 }));
  bodyMesh.castShadow = bodyMesh.receiveShadow = true;
  group.add(bodyMesh);

  const layer = (width, height, radius, material, lift) => {
    const mesh = new THREE.Mesh(fitTexture(new THREE.ShapeGeometry(roundedRect(width, height, radius), 40), width, height), material);
    mesh.position.z = z + lift;
    group.add(mesh);
    return mesh;
  };
  layer(w1, h1, r1, new THREE.MeshBasicMaterial({ color: 0x050506 }), 0.0006);
  const lit = new THREE.MeshBasicMaterial({ map, toneMapped: false });
  lit.color.setScalar(glow);
  layer(w1 - 2 * bezel, h1 - 2 * bezel, Math.max(0.004, r1 - bezel), lit, 0.0013);
  if (glass) {
    // Glass adds only its reflections to the lit screen.
    layer(w1, h1, r1, new THREE.MeshPhysicalMaterial({
      color: 0x000000, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.04, transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: glass,
    }), 0.002);
  }
  return group;
}

/** A phone 1 unit tall. Its screen has the proportions of 430 x 932. */
export const phone = (map, options = {}) => slab(map, { w: 0.478, h: 1, d: 0.052, r: 0.078, bezel: 0.0125, ...options });

/** A thin panel for a desktop window or a card; aspect is width / height. */
export function panel(map, aspect, options = {}) {
  const h = options.h ?? 0.9;
  return slab(map, { w: h * aspect, h, d: 0.022, r: 0.022, bezel: 0.0035, body: '#d9dbde', rough: 0.35, glass: 0.12, ...options });
}

// ---- light ----
/** Studio lights as a reflection map. boxes: [{ pos, size, k: strength, col, look }]; around: the colour of the dark room. */
export function softboxes(renderer, boxes, around = '#0a0a0b') {
  const room = new THREE.Scene();
  room.background = new THREE.Color(around);
  for (const { pos, size, k = 4, col = '#fff', look = [0, 0, 0] } of boxes) {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide });
    const box = new THREE.Mesh(new THREE.PlaneGeometry(...size), material);
    box.position.set(...pos);
    box.lookAt(...look);
    room.add(box);
  }
  const generator = new THREE.PMREMGenerator(renderer), map = generator.fromScene(room, 0.012, 0.1, 100).texture;
  generator.dispose();
  return map;
}

/** Lights the scene with softboxes. Call it after everything is added: glass strength works only when the map is its own. */
export function light(scene, renderer, boxes, around) {
  scene.environment = softboxes(renderer, boxes, around);
  scene.traverse((o) => {
    if (o.material?.blending === THREE.AdditiveBlending) o.material.envMap = scene.environment;
  });
}

/** A key light with a shadow. radius is its size, so how soft the shadow is; size is how much of the scene it covers. */
export function key(pos, { k = 3, col = '#fff', radius = 0.9, size = 4 } = {}) {
  const lamp = new THREE.DirectionalLight(col, k);
  lamp.position.set(...pos);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(2048, 2048);
  lamp.shadow.bias = -0.0004;
  lamp.shadow.normalBias = 0.006;
  Object.assign(lamp.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 0.1, far: 30 });
  return { light: lamp, radius };
}

/** A photographer's paper sweep: a floor that curves up into the wall. */
export function cove({ col = '#e9e7e3', z = -2.2, r = 1.6, w = 40, y = 0, rough = 0.85, front = 14, high = 14 } = {}) {
  const profile = [[front, y]];
  for (let i = 0; i <= 40; i++) {
    const a = ((i / 40) * Math.PI) / 2;
    profile.push([z - Math.sin(a) * r, y + r - Math.cos(a) * r]);
  }
  profile.push([z - r, y + high]);
  const at = [], faces = [];
  profile.forEach(([pz, py], i) => {
    at.push(-w / 2, py, pz, w / 2, py, pz);
    const n = 2 * i;
    if (i) faces.push(n - 2, n - 1, n, n - 1, n + 1, n);
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: col, roughness: rough, side: THREE.DoubleSide }));
  mesh.receiveShadow = true;
  return mesh;
}

// ---- the renderer ----
const FULL = 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }';

const ADD = `
uniform sampler2D t; uniform float k; varying vec2 v;
void main() { gl_FragColor = texture2D(t, v) * k; }`;

// Above the knee, highlights bend softly to white instead of clipping. Then sRGB, and noise of one 8-bit step against banding.
const FINISH = `
uniform sampler2D t; uniform float exposure, knee, seed; varying vec2 v;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + seed) * 43758.5453); }
vec3 shoulder(vec3 x) {
  if (knee > .999) return min(x, 1.);
  return mix(x, knee + (1. - knee) * (1. - exp(-(x - knee) / (1. - knee))), step(knee, x));
}
void main() {
  vec4 c = texture2D(t, v);
  float a = clamp(c.a, 0., 1.);
  vec3 x = c.rgb * exposure;
  if (a > 0.) x /= max(a, 1e-4);
  x = shoulder(x);
  vec3 s = mix(x * 12.92, 1.055 * pow(max(x, 0.), vec3(1. / 2.4)) - .055, step(.0031308, x));
  s += (hash(gl_FragCoord.xy) - hash(gl_FragCoord.xy + 7.)) / 255.;
  gl_FragColor = vec4(s, a);
}`;

export class Studio {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.canvas = document.body.appendChild(document.createElement('canvas'));
    const r = this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: false, alpha: true, preserveDrawingBuffer: true, premultipliedAlpha: false });
    r.setPixelRatio(1);
    r.setSize(w, h, false);
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.toneMapping = THREE.NoToneMapping;

    const target = { format: THREE.RGBAFormat, colorSpace: THREE.LinearSRGBColorSpace };
    this.sample = new THREE.WebGLRenderTarget(w, h, { ...target, type: THREE.HalfFloatType });
    this.sum = new THREE.WebGLRenderTarget(w, h, { ...target, type: THREE.FloatType, depthBuffer: false });
    const flat = { vertexShader: FULL, depthTest: false, depthWrite: false };
    this.add = new THREE.ShaderMaterial({
      ...flat, fragmentShader: ADD, uniforms: { t: { value: null }, k: { value: 1 } }, transparent: true, blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    });
    this.finish = new THREE.ShaderMaterial({
      ...flat, fragmentShader: FINISH, uniforms: { t: { value: null }, exposure: { value: 1 }, knee: { value: 0.82 }, seed: { value: 0 } },
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.flat = new THREE.Scene().add(this.quad);
    this.flatCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }

  /** Shifts the camera inside its lens and the picture inside one pixel, for sample i. */
  aim(film, t, i) {
    const cam = film.camera, u = (base) => halton(i + 1, base);
    const lens = (typeof film.lens === 'function' ? film.lens(t) : film.lens) ?? 0;
    if (!lens || !film.focus) {
      cam.setViewOffset(this.w, this.h, u(7) - 0.5, u(11) - 0.5, this.w, this.h);
    } else {
      const focus = typeof film.focus === 'function' ? film.focus(t) : film.focus;
      const angle = u(2) * 2 * Math.PI, radius = Math.sqrt(u(3)) * lens;
      const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
      const distance = focus.clone().sub(cam.position).dot(cam.getWorldDirection(new THREE.Vector3()));
      const dx = Math.cos(angle) * radius, dy = Math.sin(angle) * radius;
      cam.position.addScaledVector(right, dx).addScaledVector(up, dy);
      // Shear the view so that the plane in focus stays still, as a real lens does.
      const near = cam.near, top = near * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), side = top * cam.aspect;
      const sx = (-dx * near) / distance + ((u(7) - 0.5) * 2 * side) / this.w, sy = (-dy * near) / distance + ((u(11) - 0.5) * 2 * top) / this.h;
      cam.projectionMatrix.makePerspective(-side + sx, side + sx, top + sy, -top + sy, near, cam.far, this.renderer.coordinateSystem);
    }
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.updateMatrixWorld();
  }

  /**
   * Draws the film at time t (seconds). A film is what a scene returns:
   * { scene, camera, update(t), duration?, focus?: Vector3 or (t) => Vector3, lens?: radius of the lens or (t) => radius,
   *   lights?: from key(), exposure? = 1, knee? = .82 (1 keeps a pure white ground pure white) }
   */
  frame(film, t, { samples = 32, shutter = 0.012 } = {}) {
    const r = this.renderer, cam = film.camera, lights = film.lights ?? [];
    const wipe = (target) => {
      r.setRenderTarget(target);
      r.setClearColor(0, 0); // three.js leaves the scene's background here
      r.clear();
    };
    wipe(this.sum);
    for (let i = 0; i < samples; i++) {
      const u = (base) => halton(i + 1, base);
      film.update(t + (u(5) - 0.5) * shutter);
      cam.updateMatrixWorld();
      const position = cam.position.clone(), places = lights.map((l) => l.light.position.clone());
      this.aim(film, t, i);
      for (const l of lights) {
        const angle = u(13) * 2 * Math.PI, radius = Math.sqrt(u(17)) * l.radius;
        l.light.position.x += Math.cos(angle) * radius;
        l.light.position.z += Math.sin(angle) * radius;
        l.light.position.y += (u(19) - 0.5) * l.radius;
      }
      wipe(this.sample);
      r.render(film.scene, cam);

      lights.forEach((l, n) => l.light.position.copy(places[n]));
      cam.position.copy(position);
      cam.clearViewOffset();
      cam.updateProjectionMatrix();

      this.add.uniforms.t.value = this.sample.texture;
      this.add.uniforms.k.value = 1 / samples;
      this.quad.material = this.add;
      r.autoClear = false;
      r.setRenderTarget(this.sum);
      r.render(this.flat, this.flatCamera);
      r.autoClear = true;
    }
    Object.entries({ t: this.sum.texture, exposure: film.exposure ?? 1, knee: film.knee ?? 0.82, seed: t })
      .forEach(([name, value]) => { this.finish.uniforms[name].value = value; });
    this.quad.material = this.finish;
    wipe(null);
    r.render(this.flat, this.flatCamera);
  }
}
