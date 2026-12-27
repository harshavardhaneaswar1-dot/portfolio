"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { createAurumEnvironment } from "./aurum-env";

const COLORS = {
  ink: 0x070b14,
  paper: 0xf7f2e8,
  amber: 0xd9a441,
  amberSoft: 0xf1cd8a,
  amberDeep: 0x8a5612,
  iris: 0x7b6cff,
  aqua: 0x3fd6c4,
} as const;

const MAX_PIXEL_RATIO = 1.75;
const STATIC_TIME = 2.4;
const INTRO_DURATION = 1.6;

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);
const clamp1 = (value: number) => Math.min(Math.max(value, -1), 1);
const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);

function makeRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function buildConstellation(
  count: number,
  minRadius: number,
  maxRadius: number,
  seed: number,
  palette?: readonly [number, number, number][],
) {
  const random = makeRandom(seed);
  const positions = new Float32Array(count * 3);
  const colors = palette ? new Float32Array(count * 3) : null;
  const color = new THREE.Color();

  for (let index = 0; index < count; index += 1) {
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(2 * random() - 1);
    const radius = minRadius + (maxRadius - minRadius) * random();
    const offset = index * 3;

    positions[offset] = radius * Math.sin(phi) * Math.cos(theta);
    positions[offset + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[offset + 2] = radius * Math.cos(phi);

    if (colors && palette) {
      const pick = palette[Math.floor(random() * palette.length)] ?? palette[0];
      color.setRGB(pick[0], pick[1], pick[2]);
      colors[offset] = color.r;
      colors[offset + 1] = color.g;
      colors[offset + 2] = color.b;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  if (colors) {
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  }
  return geometry;
}

function createGlowTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, "rgba(255, 216, 146, 0.8)");
  gradient.addColorStop(0.28, "rgba(241, 178, 90, 0.36)");
  gradient.addColorStop(0.58, "rgba(123, 108, 255, 0.1)");
  gradient.addColorStop(1, "rgba(7, 11, 20, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Decorative closing-scene Three.js sculpture — "Aurum Knot" (v2).
 * Desktop only: ContactSceneWrapper mounts this lazily at `lg+` so mobile
 * never opens a second WebGL context or downloads the chunk.
 */
export default function ContactScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      // The CSS fallback in ContactSceneWrapper stays visible.
      return;
    }

    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();
    const trackGeometry = <T extends THREE.BufferGeometry>(geometry: T) => {
      geometries.add(geometry);
      return geometry;
    };
    const trackMaterial = <T extends THREE.Material>(material: T) => {
      materials.add(material);
      return material;
    };
    const trackTexture = <T extends THREE.Texture>(texture: T) => {
      textures.add(texture);
      return texture;
    };

    renderer.setClearColor(COLORS.ink, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const environment = createAurumEnvironment(renderer);
    if (environment) {
      scene.environment = environment.envMap;
      scene.environmentIntensity = 1.05;
    }

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 9.6);

    const root = new THREE.Group();
    scene.add(root);

    // --- Golden torus knot (2, 3) ---------------------------------------
    const knot = new THREE.Mesh(
      trackGeometry(new THREE.TorusKnotGeometry(1.02, 0.33, 200, 28, 2, 3)),
      trackMaterial(
        new THREE.MeshPhysicalMaterial({
          color: COLORS.amber,
          metalness: 0.94,
          roughness: 0.17,
          clearcoat: 1,
          clearcoatRoughness: 0.1,
          emissive: COLORS.amberDeep,
          emissiveIntensity: 0.3,
          envMapIntensity: 1.3,
        }),
      ),
    );
    root.add(knot);

    // --- Iris wireframe sphere + outer aqua shell ------------------------
    const sphereIris = new THREE.Mesh(
      trackGeometry(new THREE.IcosahedronGeometry(2.12, 1)),
      trackMaterial(
        new THREE.MeshBasicMaterial({
          color: COLORS.iris,
          wireframe: true,
          transparent: true,
          opacity: 0.22,
        }),
      ),
    );
    sphereIris.rotation.set(0.3, -0.2, 0.12);
    root.add(sphereIris);

    const sphereAqua = new THREE.Mesh(
      trackGeometry(new THREE.IcosahedronGeometry(2.48, 0)),
      trackMaterial(
        new THREE.MeshBasicMaterial({
          color: COLORS.aqua,
          wireframe: true,
          transparent: true,
          opacity: 0.11,
        }),
      ),
    );
    sphereAqua.rotation.set(-0.25, 0.4, -0.2);
    root.add(sphereAqua);

    // --- Orbital rings ---------------------------------------------------
    const ringGold = new THREE.Mesh(
      trackGeometry(new THREE.TorusGeometry(2.36, 0.009, 8, 190)),
      trackMaterial(
        new THREE.MeshBasicMaterial({
          color: COLORS.amber,
          transparent: true,
          opacity: 0.62,
        }),
      ),
    );
    ringGold.rotation.set(Math.PI * 0.44, 0.3, 0);
    root.add(ringGold);

    const ringAqua = new THREE.Mesh(
      trackGeometry(new THREE.TorusGeometry(2.7, 0.006, 8, 200)),
      trackMaterial(
        new THREE.MeshBasicMaterial({
          color: COLORS.aqua,
          transparent: true,
          opacity: 0.24,
        }),
      ),
    );
    ringAqua.rotation.set(Math.PI * 0.58, -0.4, 0.28);
    root.add(ringAqua);

    const ringIris = new THREE.Mesh(
      trackGeometry(new THREE.TorusGeometry(2.16, 0.005, 6, 160)),
      trackMaterial(
        new THREE.MeshBasicMaterial({
          color: COLORS.iris,
          transparent: true,
          opacity: 0.24,
        }),
      ),
    );
    ringIris.rotation.set(Math.PI * 0.2, 0.85, -0.32);
    root.add(ringIris);

    // --- Embers + dust ---------------------------------------------------
    const embers = new THREE.Points(
      trackGeometry(buildConstellation(80, 1.7, 2.6, 8842)),
      trackMaterial(
        new THREE.PointsMaterial({
          color: COLORS.amberSoft,
          size: 0.06,
          sizeAttenuation: true,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
        }),
      ),
    );
    root.add(embers);

    const dust = new THREE.Points(
      trackGeometry(
        buildConstellation(240, 2.0, 3.1, 3391, [
          [0.97, 0.95, 0.9],
          [0.95, 0.72, 0.36],
          [0.55, 0.5, 1.0],
          [0.3, 0.84, 0.78],
        ]),
      ),
      trackMaterial(
        new THREE.PointsMaterial({
          size: 0.03,
          sizeAttenuation: true,
          transparent: true,
          opacity: 0.55,
          vertexColors: true,
          depthWrite: false,
        }),
      ),
    );
    root.add(dust);

    // --- Glow sprite -----------------------------------------------------
    const glowTexture = createGlowTexture();
    let glowMaterial: THREE.SpriteMaterial | null = null;
    let glowSprite: THREE.Sprite | null = null;
    if (glowTexture) {
      trackTexture(glowTexture);
      glowMaterial = trackMaterial(
        new THREE.SpriteMaterial({
          map: glowTexture,
          blending: THREE.AdditiveBlending,
          transparent: true,
          opacity: 0.78,
          depthWrite: false,
        }),
      );
      glowSprite = new THREE.Sprite(glowMaterial);
      glowSprite.scale.set(4.8, 4.8, 1);
      glowSprite.position.set(0, 0, -0.5);
      root.add(glowSprite);
    }

    // --- Lighting --------------------------------------------------------
    scene.add(new THREE.AmbientLight(COLORS.paper, 0.45));

    const keyLight = new THREE.DirectionalLight(0xfff3e0, 2.2);
    keyLight.position.set(4.5, 5.5, 6.5);
    scene.add(keyLight);

    const irisLight = new THREE.PointLight(COLORS.iris, 54, 24);
    irisLight.position.set(-4, 2, 4);
    scene.add(irisLight);

    const aquaLight = new THREE.PointLight(COLORS.aqua, 42, 22);
    aquaLight.position.set(4, -3, 3);
    scene.add(aquaLight);

    const goldLight = new THREE.PointLight(COLORS.amber, 30, 18);
    goldLight.position.set(0, 4, 2.5);
    scene.add(goldLight);

    // --- Animation state -------------------------------------------------
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let isIntersecting = true;
    let isDocumentVisible = !document.hidden;
    let running = false;
    let firstFrameTime: number | null = null;
    let lastTime = STATIC_TIME;
    let lastIntro = 1;
    let lastScroll = 0.5;

    const pointer = { x: 0, y: 0 };
    const pointerTarget = { x: 0, y: 0 };
    let scrollTarget = 0.5;
    let scrollSmooth = 0.5;

    const renderFrame = (time: number, intro: number, scroll: number) => {
      const settled = easeOutCubic(intro);
      const sway = scroll - 0.5;

      root.scale.setScalar(0.82 + 0.18 * settled);
      root.rotation.y = pointer.x * 0.3 + (1 - settled) * -0.8 + sway * 0.4;
      root.rotation.x = 0.08 + pointer.y * 0.18 + (1 - settled) * 0.2;
      root.rotation.z = sway * -0.14;
      root.position.y = Math.sin(time * 0.5) * 0.08;

      knot.rotation.x = 0.35 + time * 0.17;
      knot.rotation.y = time * 0.24;

      sphereIris.rotation.y = -0.2 - time * 0.055;
      sphereIris.rotation.x = 0.3 + Math.sin(time * 0.2) * 0.08;
      sphereAqua.rotation.y = 0.4 + time * 0.04;
      sphereAqua.rotation.z = -0.2 + Math.sin(time * 0.16) * 0.1;

      ringGold.rotation.z = time * 0.14;
      ringAqua.rotation.z = -time * 0.08;
      ringIris.rotation.z = time * 0.19;

      embers.rotation.y = -time * 0.036;
      embers.rotation.x = sway * 0.3;
      dust.rotation.y = time * 0.02;

      if (glowMaterial) {
        glowMaterial.opacity = 0.72 + Math.sin(time * 0.8) * 0.12 * settled;
      }
      if (glowSprite) {
        const scale = 4.8 * (0.9 + 0.1 * settled);
        glowSprite.scale.set(scale, scale, 1);
      }

      renderer.render(scene, camera);
    };

    const renderStatic = () => {
      pointer.x = 0;
      pointer.y = 0;
      scrollSmooth = 0.5;
      lastScroll = 0.5;
      lastIntro = 1;
      renderFrame(STATIC_TIME, 1, 0.5);
    };

    const resize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      const aspect = width / height;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
      renderer.setSize(width, height, false);

      camera.aspect = aspect;
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
      const fitAspect = Math.min(aspect, 1);
      camera.position.z = Math.max(7.2, 2.95 / (Math.tan(halfFov) * fitAspect));
      camera.updateProjectionMatrix();

      if (reducedMotion) {
        renderStatic();
      } else if (!running) {
        renderFrame(lastTime, lastIntro, lastScroll);
      }
    };

    const stopLoop = () => {
      if (!running) return;
      renderer.setAnimationLoop(null);
      running = false;
    };

    const startLoop = () => {
      if (running || reducedMotion || !isIntersecting || !isDocumentVisible) return;
      running = true;
      renderer.setAnimationLoop((timeMs) => {
        const time = timeMs / 1000;
        if (firstFrameTime === null) firstFrameTime = time;
        const intro = clamp01((time - firstFrameTime) / INTRO_DURATION);

        pointer.x += (pointerTarget.x - pointer.x) * 0.05;
        pointer.y += (pointerTarget.y - pointer.y) * 0.05;
        scrollSmooth += (scrollTarget - scrollSmooth) * 0.08;

        lastTime = time;
        lastIntro = intro;
        lastScroll = scrollSmooth;
        renderFrame(time, intro, scrollSmooth);
      });
    };

    const updateLoop = () => {
      if (reducedMotion) {
        stopLoop();
        renderStatic();
        return;
      }
      if (isIntersecting && isDocumentVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      pointerTarget.x = clamp1((event.clientX - centerX) / Math.max(window.innerWidth / 2, 1));
      pointerTarget.y = clamp1((event.clientY - centerY) / Math.max(window.innerHeight / 2, 1));
    };

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const viewport = Math.max(window.innerHeight, 1);
      scrollTarget = clamp01((viewport - rect.top) / (viewport + rect.height));
    };

    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      updateLoop();
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        pointerTarget.x = 0;
        pointerTarget.y = 0;
        scrollTarget = 0.5;
        scrollSmooth = 0.5;
      }
      updateLoop();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isIntersecting = entry.isIntersecting;
        updateLoop();
      },
      { threshold: 0.01, rootMargin: "80px" },
    );
    intersectionObserver.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

    onScroll();
    resize();
    if (reducedMotion) {
      renderStatic();
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);

      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      textures.forEach((texture) => texture.dispose());
      environment?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="h-full w-full" />;
}
