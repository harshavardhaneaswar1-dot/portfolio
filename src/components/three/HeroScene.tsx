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
const STATIC_TIME = 2.6;
const INTRO_DURATION = 1.7;

/** Small deterministic PRNG so the constellation looks the same on every visit. */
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
) {
  const random = makeRandom(seed);
  const positions = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(2 * random() - 1);
    const radius = minRadius + (maxRadius - minRadius) * random();
    const offset = index * 3;

    positions[offset] = radius * Math.sin(phi) * Math.cos(theta);
    positions[offset + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[offset + 2] = radius * Math.cos(phi);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geometry;
}

/** Adds per-vertex colours to a constellation geometry. */
function tintConstellation(
  geometry: THREE.BufferGeometry,
  palette: readonly [number, number, number][],
  seed: number,
) {
  const random = makeRandom(seed);
  const position = geometry.getAttribute("position");
  const colors = new Float32Array(position.count * 3);
  const color = new THREE.Color();

  for (let index = 0; index < position.count; index += 1) {
    const pick = palette[Math.floor(random() * palette.length)] ?? palette[0];
    color.setRGB(pick[0], pick[1], pick[2]);
    colors[index * 3] = color.r;
    colors[index * 3 + 1] = color.g;
    colors[index * 3 + 2] = color.b;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

function createGlowTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, "rgba(255, 222, 156, 0.85)");
  gradient.addColorStop(0.24, "rgba(241, 180, 92, 0.42)");
  gradient.addColorStop(0.54, "rgba(217, 130, 60, 0.12)");
  gradient.addColorStop(1, "rgba(217, 130, 60, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);
const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);

/**
 * Decorative Three.js hero scene — "Aurum Prism" (v2).
 * Browser-only: imported with next/dynamic + ssr:false from HeroSceneWrapper.
 */
export default function HeroScene() {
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
      // The CSS/SVG fallback in HeroSceneWrapper stays visible.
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

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 9.6);

    const root = new THREE.Group();
    scene.add(root);

    // --- Golden faceted core -------------------------------------------
    const coreGeometry = trackGeometry(new THREE.IcosahedronGeometry(1.36, 1));
    const coreMaterial = trackMaterial(
      new THREE.MeshPhysicalMaterial({
        color: COLORS.amber,
        metalness: 0.92,
        roughness: 0.2,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        flatShading: true,
        emissive: COLORS.amberDeep,
        emissiveIntensity: 0.32,
        envMapIntensity: 1.25,
      }),
    );
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    root.add(core);

    const edgeMaterial = trackMaterial(
      new THREE.LineBasicMaterial({
        color: COLORS.paper,
        transparent: true,
        opacity: 0.5,
      }),
    );
    const edges = new THREE.LineSegments(
      trackGeometry(new THREE.EdgesGeometry(coreGeometry)),
      edgeMaterial,
    );
    edges.scale.setScalar(1.003);
    core.add(edges);

    // --- Iridescent wireframe shells ------------------------------------
    const shellIris = new THREE.Mesh(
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
    shellIris.rotation.set(0.35, 0.2, 0.1);
    root.add(shellIris);

    const shellAqua = new THREE.Mesh(
      trackGeometry(new THREE.IcosahedronGeometry(2.42, 0)),
      trackMaterial(
        new THREE.MeshBasicMaterial({
          color: COLORS.aqua,
          wireframe: true,
          transparent: true,
          opacity: 0.14,
        }),
      ),
    );
    shellAqua.rotation.set(-0.2, 0.5, -0.3);
    root.add(shellAqua);

    // --- Three orbital rings with satellites ----------------------------
    const satelliteGeometry = trackGeometry(new THREE.OctahedronGeometry(0.085, 0));

    const makeSatellite = (color: number, emissive: number, scale = 1) => {
      const mesh = new THREE.Mesh(
        satelliteGeometry,
        trackMaterial(
          new THREE.MeshStandardMaterial({
            color,
            emissive,
            emissiveIntensity: 1.6,
            metalness: 0.5,
            roughness: 0.25,
          }),
        ),
      );
      mesh.scale.setScalar(scale);
      return mesh;
    };

    const ringA = new THREE.Group();
    ringA.rotation.set(Math.PI * 0.42, 0.28, 0);
    ringA.add(
      new THREE.Mesh(
        trackGeometry(new THREE.TorusGeometry(2.5, 0.009, 8, 180)),
        trackMaterial(
          new THREE.MeshBasicMaterial({
            color: COLORS.amber,
            transparent: true,
            opacity: 0.68,
          }),
        ),
      ),
    );
    const satelliteA = makeSatellite(COLORS.amberSoft, COLORS.amber, 1.1);
    satelliteA.position.set(2.5, 0, 0);
    ringA.add(satelliteA);
    root.add(ringA);

    const ringB = new THREE.Group();
    ringB.rotation.set(Math.PI * 0.56, -0.42, 0.3);
    ringB.add(
      new THREE.Mesh(
        trackGeometry(new THREE.TorusGeometry(2.86, 0.006, 8, 200)),
        trackMaterial(
          new THREE.MeshBasicMaterial({
            color: COLORS.paper,
            transparent: true,
            opacity: 0.2,
          }),
        ),
      ),
    );
    const satelliteB = makeSatellite(COLORS.aqua, COLORS.aqua, 0.9);
    satelliteB.position.set(2.86, 0, 0);
    ringB.add(satelliteB);
    root.add(ringB);

    const ringC = new THREE.Group();
    ringC.rotation.set(Math.PI * 0.18, 0.9, -0.35);
    ringC.add(
      new THREE.Mesh(
        trackGeometry(new THREE.TorusGeometry(2.26, 0.006, 6, 160)),
        trackMaterial(
          new THREE.MeshBasicMaterial({
            color: COLORS.amberSoft,
            transparent: true,
            opacity: 0.32,
          }),
        ),
      ),
    );
    const satelliteC = makeSatellite(COLORS.amberSoft, COLORS.amberDeep, 0.8);
    satelliteC.position.set(2.26, 0, 0);
    ringC.add(satelliteC);
    root.add(ringC);

    // --- Floating shards -------------------------------------------------
    const shardRandom = makeRandom(8317);
    const shardGeometryOcta = trackGeometry(new THREE.OctahedronGeometry(0.17, 0));
    const shardGeometryTetra = trackGeometry(new THREE.TetrahedronGeometry(0.2, 0));
    const shardMaterialGold = trackMaterial(
      new THREE.MeshStandardMaterial({
        color: COLORS.amber,
        metalness: 0.9,
        roughness: 0.22,
        emissive: COLORS.amberDeep,
        emissiveIntensity: 0.4,
        flatShading: true,
      }),
    );
    const shardMaterialIris = trackMaterial(
      new THREE.MeshStandardMaterial({
        color: COLORS.iris,
        metalness: 0.65,
        roughness: 0.25,
        emissive: COLORS.iris,
        emissiveIntensity: 0.45,
        flatShading: true,
      }),
    );
    const shardMaterialAqua = trackMaterial(
      new THREE.MeshStandardMaterial({
        color: COLORS.aqua,
        metalness: 0.65,
        roughness: 0.25,
        emissive: COLORS.aqua,
        emissiveIntensity: 0.4,
        flatShading: true,
      }),
    );
    const shardMaterials = [shardMaterialGold, shardMaterialGold, shardMaterialIris, shardMaterialAqua, shardMaterialGold, shardMaterialIris];
    const shards = shardMaterials.map((material, index) => {
      const mesh = new THREE.Mesh(
        index % 2 === 0 ? shardGeometryOcta : shardGeometryTetra,
        material,
      );
      const theta = (index / shardMaterials.length) * Math.PI * 2 + shardRandom() * 0.7;
      const radius = 2.45 + shardRandom() * 0.55;
      const y = (shardRandom() - 0.5) * 3.6;
      mesh.position.set(Math.cos(theta) * radius, y, Math.sin(theta) * radius);
      mesh.rotation.set(shardRandom() * 3, shardRandom() * 3, shardRandom() * 3);
      mesh.scale.setScalar(0.55 + shardRandom() * 0.7);
      mesh.userData.baseY = y;
      mesh.userData.phase = shardRandom() * Math.PI * 2;
      mesh.userData.speed = 0.45 + shardRandom() * 0.5;
      mesh.userData.spin = (shardRandom() - 0.5) * 0.9;
      mesh.userData.baseRotX = mesh.rotation.x;
      mesh.userData.baseRotY = mesh.rotation.y;
      root.add(mesh);
      return mesh;
    });

    // --- Particle fields -------------------------------------------------
    const goldRGB: [number, number, number] = [0.95, 0.72, 0.36];
    const ivoryRGB: [number, number, number] = [0.97, 0.95, 0.9];
    const dustGeometry = tintConstellation(
      buildConstellation(520, 2.1, 3.25, 20261227),
      [ivoryRGB, ivoryRGB, ivoryRGB, goldRGB],
      4411,
    );
    const dustMaterial = trackMaterial(
      new THREE.PointsMaterial({
        size: 0.032,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.62,
        vertexColors: true,
        depthWrite: false,
      }),
    );
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    root.add(dust);

    const embersGeometry = trackGeometry(
      buildConstellation(70, 1.7, 2.5, 20070310),
    );
    const embersMaterial = trackMaterial(
      new THREE.PointsMaterial({
        color: COLORS.amberSoft,
        size: 0.06,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      }),
    );
    const embers = new THREE.Points(embersGeometry, embersMaterial);
    root.add(embers);

    // --- Additive warm glow behind the core ------------------------------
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
          opacity: 0.8,
          depthWrite: false,
        }),
      );
      glowSprite = new THREE.Sprite(glowMaterial);
      glowSprite.scale.set(6.4, 6.4, 1);
      glowSprite.position.set(0, 0, -0.4);
      root.add(glowSprite);
    }

    // --- Lighting --------------------------------------------------------
    scene.add(new THREE.AmbientLight(COLORS.paper, 0.5));

    const keyLight = new THREE.DirectionalLight(0xfff3e0, 2.3);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const irisLight = new THREE.PointLight(COLORS.iris, 58, 26);
    irisLight.position.set(-5, -1, 4);
    scene.add(irisLight);

    const aquaLight = new THREE.PointLight(COLORS.aqua, 46, 24);
    aquaLight.position.set(4.5, -3.5, -3);
    scene.add(aquaLight);

    const goldLight = new THREE.PointLight(COLORS.amber, 32, 20);
    goldLight.position.set(2.5, 3, 3);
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
    let lastScroll = 0;

    const pointer = { x: 0, y: 0 };
    const pointerTarget = { x: 0, y: 0 };
    let scrollTarget = 0;
    let scrollSmooth = 0;

    const renderFrame = (time: number, intro: number, scroll: number) => {
      const settled = easeOutCubic(intro);

      root.scale.setScalar(0.8 + 0.2 * settled);
      root.rotation.y = -0.32 + (1 - settled) * 0.9 + pointer.x * 0.26 + scroll * 0.34;
      root.rotation.x = 0.16 + (1 - settled) * 0.28 + pointer.y * 0.16 + scroll * 0.2;
      root.rotation.z = scroll * -0.16;
      root.position.y = Math.sin(time * 0.6) * 0.09 - scroll * 0.32;

      core.rotation.y = time * 0.21;
      core.rotation.x = 0.2 + Math.sin(time * 0.31) * 0.12;

      shellIris.rotation.y = 0.2 - time * 0.075;
      shellIris.rotation.x = 0.35 + Math.sin(time * 0.22) * 0.08;
      shellAqua.rotation.y = -0.4 + time * 0.05;
      shellAqua.rotation.z = -0.3 + Math.sin(time * 0.18) * 0.1;

      ringA.rotation.z = time * 0.13;
      ringB.rotation.z = -time * 0.075;
      ringC.rotation.z = time * 0.18;

      for (const shard of shards) {
        const { baseY, phase, speed, spin, baseRotX, baseRotY } = shard.userData as {
          baseY: number;
          phase: number;
          speed: number;
          spin: number;
          baseRotX: number;
          baseRotY: number;
        };
        shard.position.y = baseY + Math.sin(time * speed + phase) * 0.16;
        shard.rotation.x = baseRotX + time * spin;
        shard.rotation.y = baseRotY + time * spin * 0.8;
      }

      dust.rotation.y = time * 0.022 + scroll * 0.9;
      dust.rotation.x = scroll * 0.22;
      embers.rotation.y = -time * 0.034;
      embers.rotation.z = scroll * 0.5;

      if (glowMaterial) {
        glowMaterial.opacity = 0.74 + Math.sin(time * 0.85) * 0.12;
      }
      if (glowSprite) {
        const scale = 6.4 * (0.9 + 0.1 * settled);
        glowSprite.scale.set(scale, scale, 1);
      }

      renderer.render(scene, camera);
    };

    const renderStatic = () => {
      pointer.x = 0;
      pointer.y = 0;
      scrollSmooth = 0;
      lastScroll = 0;
      lastIntro = 1;
      renderFrame(STATIC_TIME, 1, 0);
    };

    const resize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      const aspect = width / height;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
      renderer.setSize(width, height, false);

      camera.aspect = aspect;
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
      camera.position.z = Math.max(8.7, 3.32 / (Math.tan(halfFov) * aspect));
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

        pointer.x += (pointerTarget.x - pointer.x) * 0.045;
        pointer.y += (pointerTarget.y - pointer.y) * 0.045;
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
      pointerTarget.x = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointerTarget.y = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const viewport = Math.max(window.innerHeight, 1);
      scrollTarget = clamp01(-rect.top / viewport);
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
        scrollTarget = 0;
        scrollSmooth = 0;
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
