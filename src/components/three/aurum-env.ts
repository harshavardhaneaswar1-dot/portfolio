import * as THREE from "three";

export type AurumEnvironment = {
  envMap: THREE.Texture;
  dispose: () => void;
};

const WIDTH = 96;
const HEIGHT = 48;

type Lobe = {
  dir: [number, number, number];
  color: [number, number, number];
  power: number;
  gain: number;
};

/** Warm key, champagne bounce, iris and aqua rim lights baked into a tiny equirect map. */
const LOBES: readonly Lobe[] = [
  { dir: [0, 1, 0.15], color: [1.0, 0.93, 0.82], power: 5, gain: 0.95 },
  { dir: [0.65, 0.25, 0.72], color: [1.0, 0.72, 0.28], power: 9, gain: 1.5 },
  { dir: [-0.7, 0.1, 0.6], color: [0.48, 0.42, 1.0], power: 8, gain: 1.25 },
  { dir: [0.25, -0.5, -0.7], color: [0.25, 0.84, 0.77], power: 7, gain: 0.95 },
  { dir: [-0.3, -0.6, 0.6], color: [0.85, 0.62, 0.28], power: 6, gain: 0.7 },
];

const normalized = LOBES.map((lobe) => {
  const length = Math.hypot(...lobe.dir) || 1;
  return {
    ...lobe,
    dir: [lobe.dir[0] / length, lobe.dir[1] / length, lobe.dir[2] / length] as const,
  };
});

/**
 * Procedural studio reflections so the gold physical materials read as metal
 * without shipping an HDR file. Caller must call `dispose()` on unmount.
 */
export function createAurumEnvironment(
  renderer: THREE.WebGLRenderer,
): AurumEnvironment | null {
  const data = new Uint8Array(WIDTH * HEIGHT * 4);

  for (let y = 0; y < HEIGHT; y += 1) {
    const phi = ((y + 0.5) / HEIGHT) * Math.PI;
    const sinPhi = Math.sin(phi);
    const dy = Math.cos(phi);

    for (let x = 0; x < WIDTH; x += 1) {
      const theta = ((x + 0.5) / WIDTH) * Math.PI * 2;
      const dx = sinPhi * Math.cos(theta);
      const dz = sinPhi * Math.sin(theta);

      let r = 0.035;
      let g = 0.045;
      let b = 0.075;

      for (const lobe of normalized) {
        const dot = Math.max(dx * lobe.dir[0] + dy * lobe.dir[1] + dz * lobe.dir[2], 0);
        const weight = Math.pow(dot, lobe.power) * lobe.gain;
        r += lobe.color[0] * weight;
        g += lobe.color[1] * weight;
        b += lobe.color[2] * weight;
      }

      const offset = (y * WIDTH + x) * 4;
      data[offset] = Math.round(Math.min(r, 1) ** (1 / 2.2) * 255);
      data[offset + 1] = Math.round(Math.min(g, 1) ** (1 / 2.2) * 255);
      data[offset + 2] = Math.round(Math.min(b, 1) ** (1 / 2.2) * 255);
      data[offset + 3] = 255;
    }
  }

  const texture = new THREE.DataTexture(
    data,
    WIDTH,
    HEIGHT,
    THREE.RGBAFormat,
    THREE.UnsignedByteType,
  );
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromEquirectangular(texture);

  return {
    envMap: target.texture,
    dispose: () => {
      target.dispose();
      texture.dispose();
      pmrem.dispose();
    },
  };
}
