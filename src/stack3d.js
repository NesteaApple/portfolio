import {
  AmbientLight, BoxGeometry, Color, CylinderGeometry, DirectionalLight, Group, Mesh,
  MeshStandardMaterial, OrthographicCamera, PCFShadowMap, Scene, Vector3, WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const C = { yellow: '#ffc531', cobalt: '#3446d8', sky: '#8f9cff', mint: '#86dfc6', green: '#2f9c80', ink: '#14162b', slate: '#3a3f66', white: '#ffffff' };
const BOARD = '#14162c'; // the hardware slab, which lightens on a dark page
const THEMES = {
  light: { dim: new Color('#dde2f1'), board: new Color(BOARD) },
  dark: { dim: new Color('#2b3052'), board: new Color('#474e85') },
};
const SLAB = 0.34;
const CLOSED_GAP = SLAB + 0.02;
const OPEN_GAP = 1.85;
const LABEL_X = 2.75; // where labels start, in world units right of the stack
const SHIFT = 0.85; // moves the stack left to leave room for labels

/** One layer: a slab plus details that rise out of it as the stack opens. */
function createLayer(slabColor) {
  const group = new Group();
  const details = new Group();
  details.position.y = SLAB / 2;
  const materials = new Map();
  const material = (color) => {
    if (!materials.has(color)) {
      const m = new MeshStandardMaterial({ color, roughness: 0.62 });
      m.userData.base = new Color(color);
      materials.set(color, m);
    }
    return materials.get(color);
  };
  const add = (parent, geometry, color, x, y, z) => {
    const mesh = new Mesh(geometry, material(color));
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  add(group, new RoundedBoxGeometry(4, SLAB, 3, 4, 0.14), slabColor, 0, 0, 0);
  group.add(details);
  return {
    group, details, materials, light: 1,
    /** Box resting on the slab: x, z, width, height, depth, color, base height. */
    box: (x, z, w, h, d, color, y = 0) => add(details, new BoxGeometry(w, h, d), color, x, y + h / 2, z),
    round: (x, z, w, h, d, color, y = 0) => add(details, new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.35), color, x, y + h / 2, z),
    tube: (x, z, r, h, color, y = 0) => add(details, new CylinderGeometry(r, r, h, 40), color, x, y + h / 2, z),
  };
}

function buildInterface() {
  const l = createLayer(C.yellow);
  // A browser window
  l.round(-0.5, 0, 2.5, 0.14, 2.3, C.white);
  l.box(-0.5, -0.93, 2.3, 0.05, 0.22, C.ink, 0.14);
  l.box(-1.0, -0.25, 1.15, 0.12, 0.85, C.cobalt, 0.14);
  l.box(0.2, -0.48, 0.75, 0.05, 0.14, C.ink, 0.14);
  l.box(0.12, -0.2, 0.6, 0.05, 0.1, C.sky, 0.14);
  l.round(0.02, 0.1, 0.4, 0.14, 0.2, C.yellow, 0.14);
  for (const x of [-1.24, -0.5, 0.24]) l.box(x, 0.73, 0.62, 0.09, 0.5, C.mint, 0.14);
  // A phone
  l.round(1.35, 0.25, 0.75, 0.2, 1.5, C.ink);
  l.box(1.35, 0.25, 0.61, 0.03, 1.28, C.white, 0.19);
  l.box(1.35, -0.12, 0.45, 0.05, 0.42, C.cobalt, 0.21);
  l.box(1.35, 0.35, 0.45, 0.05, 0.1, C.ink, 0.21);
  l.round(1.35, 0.65, 0.45, 0.1, 0.18, C.yellow, 0.2);
  return l;
}

function buildApplication() {
  const l = createLayer(C.cobalt);
  // Modules joined by routes
  l.box(0, 0, 2.6, 0.08, 0.1, C.white);
  l.box(-1.25, 0, 0.1, 0.08, 1.6, C.white);
  l.box(1.25, 0, 0.1, 0.08, 1.6, C.white);
  l.round(0, 0, 1.0, 0.62, 1.0, C.white);
  l.round(0, 0, 0.55, 0.12, 0.55, C.yellow, 0.6);
  l.round(-1.25, -0.8, 0.75, 0.38, 0.7, C.sky);
  l.round(-1.25, 0.8, 0.75, 0.55, 0.7, C.sky);
  l.round(1.25, -0.8, 0.75, 0.55, 0.7, C.sky);
  l.round(1.25, 0.8, 0.75, 0.38, 0.7, C.sky);
  return l;
}

function buildData() {
  const l = createLayer(C.mint);
  // Database drums
  for (const [x, z, count, r] of [[-1.15, 0.1, 3, 0.62], [0.3, -0.45, 4, 0.55], [1.25, 0.55, 2, 0.5]]) {
    for (let i = 0; i < count; i += 1) {
      l.tube(x, z, r, 0.2, i === count - 1 ? C.white : C.green, i * 0.25);
      if (i < count - 1) l.tube(x, z, r * 0.9, 0.05, C.ink, i * 0.25 + 0.2);
    }
  }
  return l;
}

function buildHardware() {
  const l = createLayer(BOARD);
  // A circuit board: chip, traces, pins, network port and radio antenna
  for (const z of [-0.45, 0, 0.45]) l.box(0.55, z, 1.7, 0.03, 0.06, C.yellow);
  for (const x of [-0.75, -0.35]) l.box(x, 0.95, 0.06, 0.03, 0.7, C.yellow);
  l.box(-0.55, 0, 1.2, 0.05, 1.2, C.yellow);
  l.round(-0.55, 0, 1.0, 0.26, 1.0, C.slate);
  l.box(-0.55, 0, 0.5, 0.03, 0.5, C.white, 0.26);
  for (let i = 0; i < 7; i += 1) l.box(-1.6 + i * 0.3, 1.28, 0.1, 0.2, 0.1, C.yellow);
  l.box(1.45, 0.25, 0.65, 0.48, 0.75, C.white);
  l.box(1.79, 0.25, 0.03, 0.26, 0.45, C.ink, 0.1);
  l.tube(1.45, -0.95, 0.17, 0.16, C.yellow);
  l.tube(1.45, -0.95, 0.06, 1.05, C.white, 0.16);
  l.tube(0.5, 0.95, 0.12, 0.14, C.mint);
  return l;
}

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;

/**
 * Draws the stack and only renders while something is changing.
 * Throws if WebGL is unavailable, so the caller can keep the plain version.
 */
export function createStack({ canvas, labels, order, still }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 60);
  camera.position.set(0, 10.5, 20);
  camera.lookAt(0, 0, 0);

  scene.add(new AmbientLight('#ffffff', 1.75));
  const sun = new DirectionalLight('#ffffff', 2.1);
  sun.position.set(-5, 11, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.03;
  sun.shadow.intensity = 0.45;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 28 });
  scene.add(sun);

  const builders = { interface: buildInterface, application: buildApplication, data: buildData, hardware: buildHardware };
  const parts = order.map((id) => ({ id, ...builders[id]() }));
  const stack = new Group();
  stack.add(...parts.map((p) => p.group));
  scene.add(stack);

  let open = 0;
  let targetOpen = 0;
  let theme = THEMES.light;
  let active = null; // null means every layer is lit
  let visible = true;
  let frame = 0;
  let last = 0;
  let running = false;
  let width = 0;
  let height = 0;
  const point = new Vector3();

  function draw() {
    if (!width || !height) return;
    const t = ease(open);
    const gap = mix(CLOSED_GAP, OPEN_GAP, t);
    parts.forEach((p, i) => {
      p.group.position.y = ((parts.length - 1) / 2 - i) * gap - 0.35 * t;
      p.details.scale.y = Math.max(0.001, t);
      p.details.visible = i === 0 || t > 0.02;
      for (const m of p.materials.values()) m.color.copy(theme.dim).lerp(m.userData.base, p.light);
    });
    // The top layer always shows its interface, so the closed block is recognizable.
    parts[0].details.scale.y = 1;
    stack.rotation.y = mix(-0.95, -0.5, t);

    const aspect = width / height;
    const viewH = Math.max(9.3, 7.5 / aspect) / mix(1.4, 1, t);
    camera.top = viewH / 2;
    camera.bottom = -viewH / 2;
    const shift = SHIFT * t;
    camera.left = (-viewH * aspect) / 2 + shift;
    camera.right = (viewH * aspect) / 2 + shift;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);

    parts.forEach((p, i) => {
      point.set(LABEL_X, p.group.position.y, 0).project(camera);
      const label = labels[i];
      label.style.transform = `translate(${((point.x + 1) / 2) * width}px, ${((1 - point.y) / 2) * height}px) translateY(-50%)`;
      label.style.opacity = String(clamp((t - 0.8) / 0.2));
      label.classList.toggle('is-dim', p.light < 0.5);
    });
  }

  function tick(now) {
    frame = 0;
    if (!running) last = now - 16; // first frame after a rest
    const dt = Math.min(0.1, Math.max(0.008, (now - last) / 1000));
    last = now;
    const k = still ? 1 : 1 - Math.exp(-9 * dt);
    let moving = false;
    const step = (from, to) => {
      if (Math.abs(to - from) < 0.001) return to;
      moving = true;
      return mix(from, to, k);
    };
    open = step(open, active ? 1 : targetOpen);
    for (const p of parts) p.light = step(p.light, !active || active.includes(p.id) ? 1 : 0);
    draw();
    running = moving;
    if (moving) request();
  }

  function request() {
    if (frame || !visible) return;
    frame = requestAnimationFrame(tick);
  }

  const resize = new ResizeObserver(() => {
    width = canvas.parentElement.clientWidth;
    height = canvas.parentElement.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    draw(); // same frame, so resizing never flashes an empty canvas
  });
  resize.observe(canvas.parentElement);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) request();
  }).observe(canvas);

  canvas.addEventListener('webglcontextrestored', request);

  return {
    setDark(dark) {
      theme = dark ? THEMES.dark : THEMES.light;
      for (const p of parts) p.materials.get(BOARD)?.userData.base.copy(theme.board);
      request();
    },
    setOpen(value) { targetOpen = clamp(value); request(); },
    setActive(ids) { active = ids; request(); },
  };
}
