// Symbole IKAM en 3D : les 4 pétales du logo extrudés, finition or métallique.
// Chargé à la demande depuis Hero.astro (WebGL disponible, mouvement autorisé, écran large).
import {
  ACESFilmicToneMapping,
  Box3,
  Clock,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { symbol } from '../data/logo';

// Ordre d'apparition des pétales : les deux grands au centre, puis les petits.
const ORDER = [2, 0, 3, 1];

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const easeOutBack = (t: number) => {
  const c = 1.4;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};

export function mountSymbol3D(host: HTMLElement, onReady: () => void) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.className = 'block h-full w-full';
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new PerspectiveCamera(30, 1, 1, 2000);
  camera.position.set(0, 0, 420);

  const key = new DirectionalLight(new Color('#fff1d6'), 2.2);
  key.position.set(-160, 220, 260);
  scene.add(key);
  const rim = new DirectionalLight(new Color('#7fb7d6'), 1.1);
  rim.position.set(220, -60, -200);
  scene.add(rim);

  // Faces avant : or poli ; tranches : or plus profond, pour lire le volume.
  const face = new MeshPhysicalMaterial({ color: '#D9A75A', metalness: 1, roughness: 0.28, clearcoat: 0.4, clearcoatRoughness: 0.3 });
  const side = new MeshPhysicalMaterial({ color: '#a8763a', metalness: 1, roughness: 0.42 });

  const loader = new SVGLoader();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg">${symbol.map((d) => `<path d="${d}"/>`).join('')}</svg>`;
  const parsed = loader.parse(svg).paths;

  const logo = new Group();
  const petals: { pivot: Group; delay: number }[] = [];
  parsed.forEach((p, i) => {
    const geo = new ExtrudeGeometry(SVGLoader.createShapes(p), {
      depth: 14,
      bevelEnabled: true,
      bevelThickness: 1.6,
      bevelSize: 1.1,
      bevelSegments: 4,
      curveSegments: 48,
    });
    // Pivot en bas de chaque pétale pour qu'il « pousse » depuis la base.
    geo.computeBoundingBox();
    const bb = geo.boundingBox!;
    const baseX = (bb.min.x + bb.max.x) / 2;
    const baseY = bb.max.y; // en coordonnées SVG, le bas a la plus grande valeur y
    geo.translate(-baseX, -baseY, -7);
    const mesh = new Mesh(geo, [face, side]);
    const pivot = new Group();
    pivot.position.set(baseX, baseY, 0);
    pivot.add(mesh);
    logo.add(pivot);
    petals.push({ pivot, delay: ORDER.indexOf(i) * 0.14 });
  });

  // SVG : y vers le bas → on retourne, puis on centre.
  logo.scale.set(2, -2, 2);
  const box = new Box3().setFromObject(logo);
  const center = box.getCenter(new Vector3());
  logo.position.sub(center);
  const stage = new Group();
  stage.add(logo);
  scene.add(stage);
  const size = box.getSize(new Vector3());

  const resize = () => {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Cadrage : le symbole occupe ~78 % de la zone (marge gardée pour le balancement).
    const fitW = size.x / 0.78 / camera.aspect;
    const fitH = size.y / 0.78;
    const fit = Math.max(fitW, fitH);
    camera.position.z = fit / 2 / Math.tan((camera.fov * Math.PI) / 360);
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  // Parallaxe douce au pointeur.
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    target.x = (e.clientX / window.innerWidth - 0.5) * 2;
    target.y = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  // Rendu seulement quand la hero est visible et l'onglet actif.
  let visible = true;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) loop();
  });
  io.observe(host);

  const clock = new Clock();
  let started = -1;
  let raf = 0;
  let readyFired = false;

  const frame = () => {
    const t = clock.getElapsedTime();
    if (started < 0) started = t;
    const s = t - started;

    // Intro : chaque pétale grandit depuis sa base, avec un léger rebond.
    for (const { pivot, delay } of petals) {
      const k = Math.min(Math.max((s - delay) / 1.1, 0), 1);
      pivot.scale.set(1, Math.max(easeOutBack(k), 0.001), 1);
      pivot.position.z = (1 - easeOutExpo(k)) * 60;
    }
    // Entrée en rotation, puis balancement lent et flottement.
    const intro = easeOutExpo(Math.min(s / 2.2, 1));
    current.x += (target.x - current.x) * 0.05;
    current.y += (target.y - current.y) * 0.05;
    stage.rotation.y = (1 - intro) * -1.2 + Math.sin(s * 0.45) * 0.38 + current.x * 0.25;
    stage.rotation.x = Math.sin(s * 0.33) * 0.06 + current.y * 0.15;
    stage.position.y = Math.sin(s * 0.8) * 4;

    renderer.render(scene, camera);
    if (!readyFired) {
      readyFired = true;
      onReady();
    }
  };

  function loop() {
    cancelAnimationFrame(raf);
    const tick = () => {
      if (!visible || document.hidden) return;
      frame();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', () => !document.hidden && loop());
  loop();
}
