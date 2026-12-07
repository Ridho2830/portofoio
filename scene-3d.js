/**
 * Rafly Ridho' Sukardi — Three.js Spatial 3D Module
 * 1. Hero Ambient 3D Canvas (#hero-3d-canvas):
 *    Sculptural brass orbital rings & geometric dust lattice reacting to mouse parallax & scroll.
 * 2. Interactive 3D Showcase Viewport (#spatial-3d-canvas):
 *    Drag-to-orbit 360° procedural 3D sculptures (Cyber Wolf, AR Relic, Dev Torus)
 *    with PBR studio lighting, Solid/Wireframe mode, Auto-Rotate, and GPU pause when off-screen.
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const reducedMotion =
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const COLORS = {
  carbon: 0x26150c,
  graphite: 0x4b2b18,
  silver: 0xfba17e,
  chalk: 0xf7d794,
  brass: 0xff9a00,
  brassBright: 0xf7d794,
  ember: 0xee6200
};

let enabled3D = localStorage.getItem('rafly_3d') !== 'false' && !reducedMotion;

function createRenderer(canvas, alpha = true) {
  try {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    return renderer;
  } catch (err) {
    console.warn('WebGL tidak tersedia:', err);
    return null;
  }
}

/* ==================== 1. HERO AMBIENT 3D BACKDROP ==================== */
function initHeroAmbient3D() {
  const canvas = document.getElementById('hero-3d-canvas');
  const heroSection = document.getElementById('hero');
  if (!canvas || !heroSection) return null;

  const renderer = createRenderer(canvas, true);
  if (!renderer) {
    canvas.hidden = true;
    return null;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 10.5);

  const group = new THREE.Group();
  // Shift gently right-center to balance left hero typography
  group.position.set(1.6, 0.1, -1.2);
  scene.add(group);

  // Sculptural wireframe polyhedron shell
  const polyGeo = new THREE.IcosahedronGeometry(2.65, 1);
  const polyEdges = new THREE.EdgesGeometry(polyGeo);
  const polyLine = new THREE.LineSegments(
    polyEdges,
    new THREE.LineBasicMaterial({
      color: COLORS.brass,
      transparent: true,
      opacity: 0.22
    })
  );
  group.add(polyLine);

  // Dual precision orbital gyroscope rings
  const ringMat1 = new THREE.MeshBasicMaterial({
    color: COLORS.brass,
    transparent: true,
    opacity: 0.28,
    wireframe: false
  });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.45, 0.014, 12, 96), ringMat1);
  ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.18, 0);
  group.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(4.1, 0.01, 10, 96),
    new THREE.MeshBasicMaterial({
      color: COLORS.chalk,
      transparent: true,
      opacity: 0.14
    })
  );
  ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0.2);
  group.add(ring2);

  // Subtle architectural dust nodes
  const count = 90;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
  }
  const ptsGeo = new THREE.BufferGeometry();
  ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pts = new THREE.Points(
    ptsGeo,
    new THREE.PointsMaterial({
      color: COLORS.brassBright,
      size: 0.055,
      transparent: true,
      opacity: 0.42
    })
  );
  scene.add(pts);

  let isVisible = true;
  let mouseX = 0;
  let mouseY = 0;

  const resize = () => {
    const w = heroSection.clientWidth || window.innerWidth;
    const h = heroSection.clientHeight || 560;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    group.position.x = w < 900 ? 0.2 : 1.7;
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener(
    'mousemove',
    (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(heroSection);
  }

  let rafId = 0;
  const clock = new THREE.Clock();

  function renderHero() {
    rafId = requestAnimationFrame(renderHero);
    if (!enabled3D || !isVisible) return;

    const t = clock.getElapsedTime();
    const scrollFactor = Math.min(window.scrollY / 700, 1);

    polyLine.rotation.y = t * 0.14 + scrollFactor * 0.9;
    polyLine.rotation.x = t * 0.07;

    ring1.rotation.z = t * 0.18;
    ring2.rotation.z = -t * 0.11;
    pts.rotation.y = t * 0.025;

    // Smooth mouse parallax
    group.rotation.y += (mouseX * 0.28 - group.rotation.y) * 0.05;
    group.rotation.x += (mouseY * 0.18 - group.rotation.x) * 0.05;

    renderer.render(scene, camera);
  }

  if (enabled3D) {
    renderHero();
  } else {
    canvas.style.opacity = '0';
  }

  return {
    setEnabled(on) {
      canvas.style.opacity = on ? '1' : '0';
      if (on && !rafId) renderHero();
      if (!on && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }
  };
}

/* ==================== 2. INTERACTIVE 3D SHOWCASE VIEWPORT ==================== */
function buildCyberWolfModel(materials) {
  const wolf = new THREE.Group();

  // Main faceted cranium (low-poly sculpted cyber wolf head)
  const head = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 0), materials.armor);
  head.scale.set(1.05, 0.96, 1.08);
  wolf.add(head);

  // Cheek ruffs (sharp angular side tufts)
  const cheekGeo = new THREE.ConeGeometry(0.44, 0.85, 4);
  const cheekL = new THREE.Mesh(cheekGeo, materials.fur);
  cheekL.position.set(-0.92, -0.22, 0.05);
  cheekL.rotation.z = Math.PI * 0.62;
  cheekL.rotation.y = 0.25;
  wolf.add(cheekL);

  const cheekR = new THREE.Mesh(cheekGeo, materials.fur);
  cheekR.position.set(0.92, -0.22, 0.05);
  cheekR.rotation.z = -Math.PI * 0.62;
  cheekR.rotation.y = -0.25;
  wolf.add(cheekR);

  // Pointed cyber wolf ears
  const earGeo = new THREE.ConeGeometry(0.36, 1.05, 4);
  const innerEarGeo = new THREE.ConeGeometry(0.18, 0.65, 4);

  const earL = new THREE.Mesh(earGeo, materials.armor);
  earL.position.set(-0.58, 1.15, -0.08);
  earL.rotation.z = 0.24;
  earL.rotation.x = 0.08;
  wolf.add(earL);

  const earInL = new THREE.Mesh(innerEarGeo, materials.brass);
  earInL.position.set(-0.56, 1.08, 0.06);
  earInL.rotation.z = 0.24;
  wolf.add(earInL);

  const earR = new THREE.Mesh(earGeo, materials.armor);
  earR.position.set(0.58, 1.15, -0.08);
  earR.rotation.z = -0.24;
  earR.rotation.x = 0.08;
  wolf.add(earR);

  const earInR = new THREE.Mesh(innerEarGeo, materials.brass);
  earInR.position.set(0.56, 1.08, 0.06);
  earInR.rotation.z = -0.24;
  wolf.add(earInR);

  // Geometric wolf snout + lower jaw + nose tip
  const snout = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.46, 0.95), materials.fur);
  snout.position.set(0, -0.18, 0.92);
  wolf.add(snout);

  const snoutRidge = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.85), materials.armor);
  snoutRidge.position.set(0, 0.06, 0.94);
  wolf.add(snoutRidge);

  const nose = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), materials.darkMetal);
  nose.scale.set(1.2, 0.8, 0.8);
  nose.position.set(0, -0.08, 1.44);
  wolf.add(nose);

  // Glowing Anodized Brass Cyber Visor Wrap
  const visorBar = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.3, 0.56), materials.visor);
  visorBar.position.set(0, 0.26, 0.72);
  wolf.add(visorBar);

  const visorBand = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.14, 0.74), materials.darkMetal);
  visorBand.position.set(0, 0.26, 0.42);
  wolf.add(visorBand);

  // Cyber Collar + Brass Tag
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.13, 8, 20), materials.darkMetal);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, -1.04, 0.05);
  wolf.add(collar);

  const tag = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), materials.brass);
  tag.position.set(0, -1.04, 0.94);
  wolf.add(tag);

  // Floating brass orbital halo ring
  const halo = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.022, 10, 64), materials.brass);
  halo.rotation.set(Math.PI * 0.42, 0.25, 0);
  halo.name = 'orbitRing';
  wolf.add(halo);

  wolf.position.y = -0.05;
  return wolf;
}

function buildArRelicModel(materials) {
  const relic = new THREE.Group();

  // Outer AR wireframe cage
  const outer = new THREE.Mesh(new THREE.IcosahedronGeometry(1.42, 0), materials.wireBrass);
  relic.add(outer);

  // Inner faceted crystal
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.84, 0), materials.visor);
  core.name = 'innerCore';
  relic.add(core);

  // Dual calibration rings
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.032, 12, 64), materials.armor);
  ringA.rotation.x = Math.PI / 3;
  ringA.name = 'orbitRing';
  relic.add(ringA);

  const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.02, 12, 64), materials.brass);
  ringB.rotation.set(-Math.PI / 4, Math.PI / 4, 0);
  ringB.name = 'orbitRing2';
  relic.add(ringB);

  // 4 floating AR tracking corner markers
  const markerGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
  [
    [1.65, 1.15, 0],
    [-1.65, 1.15, 0],
    [1.65, -1.15, 0],
    [-1.65, -1.15, 0]
  ].forEach(([x, y, z]) => {
    const m = new THREE.Mesh(markerGeo, materials.brass);
    m.position.set(x, y, z);
    relic.add(m);
  });

  return relic;
}

function buildDevTorusModel(materials) {
  const dev = new THREE.Group();

  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.02, 0.3, 120, 20, 2, 3), materials.armor);
  dev.add(knot);

  const knotWire = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.04, 0.31, 64, 10, 2, 3),
    materials.wireBrass
  );
  dev.add(knotWire);

  // Orbiting satellite nodes
  const orbitGroup = new THREE.Group();
  orbitGroup.name = 'orbitRing';
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), materials.brass);
    node.position.set(Math.cos(angle) * 2.05, Math.sin(angle) * 0.45, Math.sin(angle) * 2.05);
    orbitGroup.add(node);
  }
  dev.add(orbitGroup);

  return dev;
}

function initInteractive3DStage() {
  const canvas = document.getElementById('spatial-3d-canvas');
  const container = document.getElementById('spatial-3d-stage');
  if (!canvas || !container) return null;

  const renderer = createRenderer(canvas, true);
  if (!renderer) {
    container.innerHTML =
      '<div class="spatial-fallback">WebGL tidak aktif di browser ini.</div>';
    return null;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0.3, 5.6);

  // Studio 3-point sunset-ember lighting (#F7D794 key + #FF9A00 rim + #EE6200 underglow)
  const ambient = new THREE.AmbientLight(0xf7d794, 0.6);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xf7d794, 2.2);
  keyLight.position.set(4, 5, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xff9a00, 1.8);
  rimLight.position.set(-5, 2, -4);
  scene.add(rimLight);

  const underLight = new THREE.PointLight(0xee6200, 1.2, 12);
  underLight.position.set(0, -3.5, 2);
  scene.add(underLight);

  // Subtle spatial floor grid ring
  const floorRing = new THREE.Mesh(
    new THREE.RingGeometry(1.75, 1.79, 64),
    new THREE.MeshBasicMaterial({
      color: COLORS.brass,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.22
    })
  );
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -1.7;
  scene.add(floorRing);

  const materials = {
    armor: new THREE.MeshStandardMaterial({
      color: COLORS.graphite,
      roughness: 0.38,
      metalness: 0.72,
      flatShading: true
    }),
    fur: new THREE.MeshStandardMaterial({
      color: COLORS.silver,
      roughness: 0.55,
      metalness: 0.25,
      flatShading: true
    }),
    darkMetal: new THREE.MeshStandardMaterial({
      color: COLORS.carbon,
      roughness: 0.3,
      metalness: 0.85,
      flatShading: true
    }),
    brass: new THREE.MeshStandardMaterial({
      color: COLORS.brass,
      roughness: 0.28,
      metalness: 0.85,
      flatShading: true
    }),
    visor: new THREE.MeshStandardMaterial({
      color: COLORS.brassBright,
      emissive: COLORS.ember,
      emissiveIntensity: 0.85,
      roughness: 0.18,
      metalness: 0.35,
      flatShading: true
    }),
    wireBrass: new THREE.MeshBasicMaterial({
      color: COLORS.brass,
      wireframe: true,
      transparent: true,
      opacity: 0.52
    })
  };

  const models = {
    wolf: buildCyberWolfModel(materials),
    relic: buildArRelicModel(materials),
    torus: buildDevTorusModel(materials)
  };

  const MODEL_INFO = {
    wolf: {
      name: 'Cyber Wolf Emblem',
      meta: 'Procedural Low-Poly • Three.js PBR',
      desc: 'Sculpting poligon rendah serigala cyber dengan material matte-graphite dan visor kuningan bercahaya.'
    },
    relic: {
      name: 'AR Spatial Relic',
      meta: 'Augmented Reality Motif • Unity / Vuforia',
      desc: 'Representasi sistem pelacakan ruang 3D dan kristal interaktif seperti pada proyek ASAK dan KimiAR.'
    },
    torus: {
      name: 'Architectural Torus Knot',
      meta: 'Full-Stack Loop • Mesh & Wireframe',
      desc: 'Simpul geometri parametrik dengan orbit node data yang menggambarkan alur sistem web end-to-end.'
    }
  };

  const pivot = new THREE.Group();
  scene.add(pivot);

  let activeKey = 'wolf';
  let wireframeMode = false;
  let autoRotate = true;
  let isVisible = true;

  // Drag orbit state with inertia
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let velX = 0;
  let velY = 0;
  let targetRotX = 0.14;
  let targetRotY = -0.35;

  const modelTitleEl = document.getElementById('spatial-model-title');
  const modelMetaEl = document.getElementById('spatial-model-meta');
  const modelDescEl = document.getElementById('spatial-model-desc');
  const modelBtns = document.querySelectorAll('[data-3d-model]');
  const wireBtn = document.getElementById('spatial-wireframe-btn');
  const spinBtn = document.getElementById('spatial-spin-btn');
  const resetBtn = document.getElementById('spatial-reset-btn');

  function setModel(key) {
    if (!models[key]) return;
    activeKey = key;
    while (pivot.children.length) pivot.remove(pivot.children[0]);
    pivot.add(models[key]);

    const info = MODEL_INFO[key];
    if (modelTitleEl) modelTitleEl.textContent = info.name;
    if (modelMetaEl) modelMetaEl.textContent = info.meta;
    if (modelDescEl) modelDescEl.textContent = info.desc;

    modelBtns.forEach((b) => b.classList.toggle('active', b.dataset['3dModel'] === key));
    applyWireframe(wireframeMode);
  }

  function applyWireframe(on) {
    wireframeMode = on;
    ['armor', 'fur', 'darkMetal', 'brass', 'visor'].forEach((k) => {
      materials[k].wireframe = on;
    });
    if (wireBtn) {
      wireBtn.textContent = on ? 'Mode: Wireframe' : 'Mode: Solid';
      wireBtn.setAttribute('aria-pressed', String(on));
    }
  }

  setModel('wolf');

  modelBtns.forEach((btn) => {
    btn.addEventListener('click', () => setModel(btn.dataset['3dModel']));
  });

  if (wireBtn) {
    wireBtn.addEventListener('click', () => applyWireframe(!wireframeMode));
  }

  if (spinBtn) {
    spinBtn.addEventListener('click', () => {
      autoRotate = !autoRotate;
      spinBtn.textContent = autoRotate ? 'Putar Otomatis: On' : 'Putar Otomatis: Off';
      spinBtn.setAttribute('aria-pressed', String(autoRotate));
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      targetRotX = 0.14;
      targetRotY = -0.35;
      velX = 0;
      velY = 0;
    });
  }

  // Pointer drag orbit controls (mouse & touch)
  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    container.classList.add('grabbing');
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    velY = dx * 0.011;
    velX = dy * 0.011;
    targetRotY += velY;
    targetRotX = Math.max(-1.05, Math.min(1.05, targetRotX + velX));
  });

  function stopDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    container.classList.remove('grabbing');
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch (_) {}
  }
  canvas.addEventListener('pointerup', stopDrag);
  canvas.addEventListener('pointercancel', stopDrag);

  const resize = () => {
    const w = container.clientWidth || 600;
    const h = container.clientHeight || 380;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);
  }

  let rafId = 0;
  const clock = new THREE.Clock();

  function animateStage() {
    rafId = requestAnimationFrame(animateStage);
    if (!isVisible) return;

    const t = clock.getElapsedTime();

    if (!isDragging) {
      if (autoRotate && enabled3D) {
        targetRotY += 0.0065;
      }
      velX *= 0.92;
      velY *= 0.92;
      targetRotY += velY;
      targetRotX = Math.max(-1.05, Math.min(1.05, targetRotX + velX));
    }

    pivot.rotation.y += (targetRotY - pivot.rotation.y) * 0.14;
    pivot.rotation.x += (targetRotX - pivot.rotation.x) * 0.14;
    pivot.position.y = enabled3D ? Math.sin(t * 1.6) * 0.08 : 0;

    // Subtle secondary sub-part rotation
    const activeMesh = models[activeKey];
    if (activeMesh && enabled3D) {
      const orbit = activeMesh.getObjectByName('orbitRing');
      if (orbit) orbit.rotation.z = t * 0.45;
      const orbit2 = activeMesh.getObjectByName('orbitRing2');
      if (orbit2) orbit2.rotation.x = t * 0.35;
      const innerCore = activeMesh.getObjectByName('innerCore');
      if (innerCore) innerCore.rotation.y = -t * 0.8;
    }

    renderer.render(scene, camera);
  }

  animateStage();

  return {
    setEnabled(on) {
      if (!on) renderer.render(scene, camera);
    }
  };
}

/* ==================== BOOTSTRAP & GLOBAL 3D TOGGLE ==================== */
const hero3D = initHeroAmbient3D();
const stage3D = initInteractive3DStage();

const toggle3DBtn = document.getElementById('toggle-3d-btn');
function sync3DBtn() {
  if (!toggle3DBtn) return;
  toggle3DBtn.textContent = enabled3D ? '3D: On' : '3D: Off';
  toggle3DBtn.setAttribute('aria-pressed', String(enabled3D));
}
sync3DBtn();

if (toggle3DBtn) {
  toggle3DBtn.addEventListener('click', () => {
    enabled3D = !enabled3D;
    localStorage.setItem('rafly_3d', String(enabled3D));
    sync3DBtn();
    if (hero3D) hero3D.setEnabled(enabled3D);
    if (stage3D) stage3D.setEnabled(enabled3D);
  });
}
