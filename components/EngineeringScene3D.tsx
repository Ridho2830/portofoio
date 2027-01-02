'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Generates procedural value-noise canvas textures for PBR bump & roughness maps
 * so metallic/carbon surfaces carry tactile micro-grain without external asset downloads.
 */
function createProceduralNoiseTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const img = ctx.createImageData(size, size);
    const data = img.data;
    // Deterministic hash noise + fine brushed horizontal grain
    for (let y = 0; y < size; y++) {
      const rowStreak = Math.sin(y * 0.65) * 10;
      for (let x = 0; x < size; x++) {
        const seed = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        const frac = seed - Math.floor(seed);
        const val = Math.max(0, Math.min(255, Math.floor(110 + frac * 90 + rowStreak)));
        const idx = (y * size + x) * 4;
        data[idx] = val;
        data[idx + 1] = val;
        data[idx + 2] = val;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

/**
 * Generates a soft radial contact shadow texture for the floor plane.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.5
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.42)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.14)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  return new THREE.CanvasTexture(canvas);
}

export function EngineeringScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Strict mobile-friendly DPR cap per performance guide ([1, 1.5])
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const getThemePalette = () => {
      const isDark = document.documentElement.dataset.theme !== 'light';
      return isDark
        ? {
            fogColor: 0x121715,
            accentHex: 0x34d399,
            coreHex: 0x1c2622,
            ringHex: 0x10b981,
            nodeHex: 0x34d399,
            keyIntensity: 2.3
          }
        : {
            fogColor: 0xf1f5f3,
            accentHex: 0x047857,
            coreHex: 0xdce6e1,
            ringHex: 0x059669,
            nodeHex: 0x047857,
            keyIntensity: 2.0
          };
    };

    const initialPalette = getThemePalette();
    scene.fog = new THREE.FogExp2(initialPalette.fogColor, 0.085);

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 0.55, 6.2);

    // Lightweight HDRI IBL via PMREM RoomEnvironment (zero network fetch)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    // Lighting: Directional sun + subtle emerald rim light + ambient fill
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, initialPalette.keyIntensity);
    dirLight.position.set(4.5, 6.2, 4.2);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(512, 512);
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 16;
    scene.add(dirLight);

    const rimLight = new THREE.PointLight(initialPalette.accentHex, 2.2, 12);
    rimLight.position.set(-3.4, 2.1, -2.5);
    scene.add(rimLight);

    // Procedural bump & roughness map
    const noiseTex = createProceduralNoiseTexture();

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Machined PBR Octahedral-Icosahedral Engineering Core
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: initialPalette.coreHex,
      metalness: 0.78,
      roughness: 0.32,
      roughnessMap: noiseTex,
      bumpMap: noiseTex,
      bumpScale: 0.035,
      flatShading: true
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.castShadow = true;
    coreMesh.receiveShadow = true;
    coreGroup.add(coreMesh);

    // 2. Fresnel Rim Shell Shader around Core (crisp edge highlight)
    const fresnelUniforms = {
      uColor: { value: new THREE.Color(initialPalette.accentHex) },
      uPower: { value: 2.6 },
      uOpacity: { value: 0.72 }
    };
    const fresnelGeo = new THREE.IcosahedronGeometry(1.23, 2);
    const fresnelMat = new THREE.ShaderMaterial({
      uniforms: fresnelUniforms,
      vertexShader: `
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vNormalWorld = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uPower;
        uniform float uOpacity;
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        void main() {
          float fresnel = pow(1.0 - max(dot(vNormalWorld, vViewDir), 0.0), uPower);
          gl_FragColor = vec4(uColor, fresnel * uOpacity);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const fresnelMesh = new THREE.Mesh(fresnelGeo, fresnelMat);
    coreGroup.add(fresnelMesh);

    // 3. Precision Gyroscopic PBR Orbital Ring + Emissive Accent Ring
    const outerRingGeo = new THREE.TorusGeometry(1.75, 0.038, 16, 72);
    const outerRingMat = new THREE.MeshStandardMaterial({
      color: initialPalette.ringHex,
      emissive: initialPalette.ringHex,
      emissiveIntensity: 0.55,
      metalness: 0.85,
      roughness: 0.24
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = Math.PI * 0.12;
    coreGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(1.48, 0.02, 12, 64);
    const innerRingMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.9,
      roughness: 0.22
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.z = Math.PI * 0.18;
    coreGroup.add(innerRing);

    // 4. InstancedMesh: 24 orbiting micro-architecture nodes in 1 draw call
    const INSTANCE_COUNT = 24;
    const nodeGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: initialPalette.nodeHex,
      emissive: initialPalette.nodeHex,
      emissiveIntensity: 0.4,
      metalness: 0.7,
      roughness: 0.3
    });
    const instancedNodes = new THREE.InstancedMesh(
      nodeGeo,
      nodeMat,
      INSTANCE_COUNT
    );
    const orbitSpecs = Array.from({ length: INSTANCE_COUNT }, (_, i) => {
      const angle = (i / INSTANCE_COUNT) * Math.PI * 2;
      const radius = 2.05 + (i % 3) * 0.26;
      const yOffset = ((i % 5) - 2) * 0.28;
      const speed = 0.22 + (i % 4) * 0.06;
      const scale = 0.65 + (i % 3) * 0.25;
      return { angle, radius, yOffset, speed, scale };
    });
    const dummy = new THREE.Object3D();
    scene.add(instancedNodes);

    // 5. Grounded Contact Shadow Plane
    const shadowTex = createContactShadowTexture();
    const shadowPlaneGeo = new THREE.PlaneGeometry(4.4, 4.4);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.75
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.72;
    scene.add(shadowPlane);

    // Sync scene palette dynamically when theme toggles dark <-> light
    const applyThemePalette = () => {
      const p = getThemePalette();
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.setHex(p.fogColor);
      }
      coreMat.color.setHex(p.coreHex);
      outerRingMat.color.setHex(p.ringHex);
      outerRingMat.emissive.setHex(p.ringHex);
      nodeMat.color.setHex(p.nodeHex);
      nodeMat.emissive.setHex(p.nodeHex);
      rimLight.color.setHex(p.accentHex);
      dirLight.intensity = p.keyIntensity;
      fresnelUniforms.uColor.value.setHex(p.accentHex);
    };

    const themeObserver = new MutationObserver(applyThemePalette);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    // Resize observer
    const updateSize = () => {
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 240;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // Smooth pointer tracking (damped via lerp)
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerTarget.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerTarget.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // Pause render loop when offscreen
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const updateInstances = (elapsed: number) => {
      for (let i = 0; i < INSTANCE_COUNT; i++) {
        const s = orbitSpecs[i];
        const a = s.angle + elapsed * s.speed;
        dummy.position.set(
          Math.cos(a) * s.radius,
          s.yOffset + Math.sin(elapsed * 0.9 + i) * 0.12,
          Math.sin(a) * s.radius
        );
        dummy.rotation.set(elapsed * 0.5 + i, elapsed * 0.35 + i, 0);
        dummy.scale.setScalar(s.scale);
        dummy.updateMatrix();
        instancedNodes.setMatrixAt(i, dummy.matrix);
      }
      instancedNodes.instanceMatrix.needsUpdate = true;
    };

    const clock = new THREE.Clock();
    let rafId = 0;

    if (prefersReducedMotion) {
      updateInstances(0.6);
      coreGroup.rotation.set(0.25, 0.55, 0);
      renderer.render(scene, camera);
    } else {
      const animate = () => {
        rafId = window.requestAnimationFrame(animate);
        if (!isVisible) return;

        const elapsed = clock.getElapsedTime();

        // Smooth lerp damping toward pointer
        pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.06;
        pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.06;

        coreGroup.position.y = Math.sin(elapsed * 1.1) * 0.09;
        coreGroup.rotation.y = elapsed * 0.24 + pointerCurrent.x * 0.45;
        coreGroup.rotation.x = 0.18 + pointerCurrent.y * 0.28;

        outerRing.rotation.z = elapsed * 0.32;
        innerRing.rotation.y = -elapsed * 0.4;

        updateInstances(elapsed);
        renderer.render(scene, camera);
      };
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);

      coreGeo.dispose();
      coreMat.dispose();
      fresnelGeo.dispose();
      fresnelMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      noiseTex.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div className="flex h-full min-h-[220px] items-center justify-center rounded-[8px] border border-line bg-bg/70 p-4 font-mono text-xs text-muted">
        3D WebGL Preview · Three.js PBR
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive Three.js 3D PBR engineering core with Fresnel rim highlight and instanced orbital nodes"
      className="relative h-[220px] w-full overflow-hidden rounded-[8px] border border-line bg-bg/65 sm:h-[250px]"
    >
      <div className="pointer-events-none absolute top-2.5 left-3 z-10 flex items-center gap-1.5 rounded-full border border-line bg-surface/85 px-2.5 py-0.5 font-mono text-[10px] text-muted backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-live" />
        <span>THREE.JS · PBR · INSTANCING · ACES</span>
      </div>
      <div className="pointer-events-none absolute right-3 bottom-2.5 z-10 font-mono text-[10px] text-muted/80">
        Move cursor to orbit
      </div>
    </div>
  );
}
