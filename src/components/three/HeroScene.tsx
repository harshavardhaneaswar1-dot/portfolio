"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const COLORS = {
  paper: 0xf7f4ed,
  amber: 0xc27a2c,
  amberSoft: 0xe6ae70,
  ember: 0x8a4a10,
} as const;

const MAX_PIXEL_RATIO = 1.75;
const STATIC_TIME = 2.4;

/** Small deterministic PRNG so the constellation looks the same on every visit. */
function makeRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function buildConstellation(count: number, minRadius: number, maxRadius: number, seed: number) {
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

/**
 * Decorative Three.js hero scene — "Signal Prism".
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
    const trackGeometry = <T extends THREE.BufferGeometry>(geometry: T) => {
      geometries.add(geometry);
      return geometry;
    };
    const trackMaterial = <T extends THREE.Material>(material: T) => {
      materials.add(material);
      return material;
    };

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 9.6);

    const root = new THREE.Group();
    root.rotation.set(0.18, -0.35, 0);
    scene.add(root);

    // Faceted amber core
    const coreGeometry = trackGeometry(new THREE.IcosahedronGeometry(1.38, 1));
    const coreMaterial = trackMaterial(
      new THREE.MeshStandardMaterial({
        color: COLORS.amber,
        roughness: 0.34,
        metalness: 0.38,
        flatShading: true,
        emissive: COLORS.ember,
        emissiveIntensity: 0.22,
      }),
    );
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    root.add(core);

    const edgeGeometry = trackGeometry(new THREE.EdgesGeometry(coreGeometry));
    const edgeMaterial = trackMaterial(
      new THREE.LineBasicMaterial({
        color: COLORS.paper,
        transparent: true,
        opacity: 0.42,
      }),
    );
    const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
    edges.scale.setScalar(1.002);
    core.add(edges);

    // Faint outer shell
    const shellGeometry = trackGeometry(new THREE.IcosahedronGeometry(2.12, 1));
    const shellMaterial = trackMaterial(
      new THREE.MeshBasicMaterial({
        color: COLORS.amberSoft,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      }),
    );
    const shell = new THREE.Mesh(shellGeometry, shellMaterial);
    shell.rotation.set(0.35, 0.2, 0.1);
    root.add(shell);

    // Orbital rings
    const ringAMaterial = trackMaterial(
      new THREE.MeshBasicMaterial({
        color: COLORS.amber,
        transparent: true,
        opacity: 0.58,
      }),
    );
    const ringA = new THREE.Mesh(
      trackGeometry(new THREE.TorusGeometry(2.52, 0.008, 8, 180)),
      ringAMaterial,
    );
    ringA.rotation.set(Math.PI * 0.42, 0.28, 0);
    root.add(ringA);

    const ringBMaterial = trackMaterial(
      new THREE.MeshBasicMaterial({
        color: COLORS.paper,
        transparent: true,
        opacity: 0.18,
      }),
    );
    const ringB = new THREE.Mesh(
      trackGeometry(new THREE.TorusGeometry(2.86, 0.006, 8, 200)),
      ringBMaterial,
    );
    ringB.rotation.set(Math.PI * 0.56, -0.42, 0.3);
    root.add(ringB);

    const ringCMaterial = trackMaterial(
      new THREE.MeshBasicMaterial({
        color: COLORS.amberSoft,
        transparent: true,
        opacity: 0.24,
      }),
    );
    const ringC = new THREE.Mesh(
      trackGeometry(new THREE.TorusGeometry(2.26, 0.005, 6, 160)),
      ringCMaterial,
    );
    ringC.rotation.set(Math.PI * 0.18, 0.9, -0.35);
    root.add(ringC);

    // Sparse particle fields
    const dustGeometry = trackGeometry(buildConstellation(460, 2.15, 3.1, 20261227));
    const dustMaterial = trackMaterial(
      new THREE.PointsMaterial({
        color: COLORS.paper,
        size: 0.026,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
      }),
    );
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    root.add(dust);

    const embersGeometry = trackGeometry(buildConstellation(42, 1.75, 2.45, 20070310));
    const embersMaterial = trackMaterial(
      new THREE.PointsMaterial({
        color: COLORS.amberSoft,
        size: 0.052,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
      }),
    );
    const embers = new THREE.Points(embersGeometry, embersMaterial);
    root.add(embers);

    // Lighting
    const ambientLight = new THREE.AmbientLight(COLORS.paper, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(COLORS.paper, 2.8);
    keyLight.position.set(4.5, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(COLORS.amberSoft, 42, 24);
    rimLight.position.set(-4.5, -2.5, 4.5);
    scene.add(rimLight);

    const emberLight = new THREE.PointLight(COLORS.amber, 26, 18);
    emberLight.position.set(3.5, -3.5, -2);
    scene.add(emberLight);

    // Animation state
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let isIntersecting = true;
    let isDocumentVisible = !document.hidden;
    let running = false;
    let lastTime = 0;

    const pointer = { x: 0, y: 0 };
    const pointerTarget = { x: 0, y: 0 };

    const renderFrame = (time: number) => {
      if (!reducedMotion) {
        pointer.x += (pointerTarget.x - pointer.x) * 0.04;
        pointer.y += (pointerTarget.y - pointer.y) * 0.04;
      }

      core.rotation.y = time * 0.19;
      core.rotation.x = 0.18 + Math.sin(time * 0.32) * 0.12;
      shell.rotation.y = 0.2 - time * 0.075;
      shell.rotation.x = 0.35 + Math.sin(time * 0.22) * 0.08;

      ringA.rotation.z = time * 0.12;
      ringB.rotation.z = -time * 0.07;
      ringC.rotation.z = time * 0.17;

      dust.rotation.y = time * 0.022;
      embers.rotation.y = -time * 0.032;

      root.rotation.y = pointer.x * 0.22;
      root.rotation.x = 0.18 + pointer.y * 0.14;
      root.position.y = Math.sin(time * 0.62) * 0.09;

      renderer.render(scene, camera);
    };

    const renderStatic = () => {
      pointer.x = 0;
      pointer.y = 0;
      renderFrame(STATIC_TIME);
    };

    const resize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      const aspect = width / height;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
      renderer.setSize(width, height, false);

      camera.aspect = aspect;
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
      camera.position.z = Math.max(8.4, 3.18 / (Math.tan(halfFov) * aspect));
      camera.updateProjectionMatrix();

      if (reducedMotion || !running) {
        renderFrame(reducedMotion ? STATIC_TIME : lastTime);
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
        lastTime = timeMs / 1000;
        renderFrame(lastTime);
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

    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      updateLoop();
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        pointerTarget.x = 0;
        pointerTarget.y = 0;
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
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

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
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);

      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="h-full w-full" />;
}
