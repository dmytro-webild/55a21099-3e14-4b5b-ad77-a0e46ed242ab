import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

type Point = readonly [number, number];

type BandOutline = {
  readonly part: string;
  readonly material: "inner" | "middle" | "outer";
  readonly outer: readonly Point[];
  readonly holes: readonly (readonly Point[])[];
};

// Exact J band outlines (shapes 0, 1, and 2) from the attached brand mark reference.
const J_BANDS: readonly BandOutline[] = [
  {
    part: "part-inner",
    material: "inner",
    outer: [
      [-0.786, 0.21],
      [-0.744, 0.207],
      [-0.744, -0.034],
      [-0.748, -0.054],
      [-0.771, -0.088],
      [-0.801, -0.103],
      [-0.836, -0.103],
      [-0.862, -0.092],
      [-0.881, -0.073],
      [-0.893, -0.046],
      [-0.893, -0.015],
      [-0.851, -0.015],
      [-0.847, -0.046],
      [-0.832, -0.057],
      [-0.805, -0.057],
      [-0.79, -0.038],
    ],
    holes: [],
  },
  {
    part: "part-middle",
    material: "middle",
    outer: [
      [-0.721, 0.21],
      [-0.69, 0.207],
      [-0.694, -0.073],
      [-0.725, -0.122],
      [-0.763, -0.149],
      [-0.801, -0.161],
      [-0.866, -0.153],
      [-0.901, -0.134],
      [-0.931, -0.099],
      [-0.946, -0.065],
      [-0.95, -0.015],
      [-0.912, -0.019],
      [-0.912, -0.054],
      [-0.901, -0.08],
      [-0.881, -0.103],
      [-0.855, -0.119],
      [-0.793, -0.122],
      [-0.763, -0.107],
      [-0.74, -0.084],
      [-0.725, -0.046],
    ],
    holes: [],
  },
  {
    part: "part-outer",
    material: "outer",
    outer: [
      [-0.663, 0.21],
      [-0.641, 0.207],
      [-0.641, -0.057],
      [-0.663, -0.122],
      [-0.717, -0.18],
      [-0.767, -0.203],
      [-0.824, -0.21],
      [-0.859, -0.207],
      [-0.908, -0.187],
      [-0.931, -0.172],
      [-0.977, -0.119],
      [-0.996, -0.069],
      [-1, -0.019],
      [-0.969, -0.015],
      [-0.969, -0.057],
      [-0.958, -0.096],
      [-0.935, -0.13],
      [-0.893, -0.164],
      [-0.847, -0.18],
      [-0.793, -0.18],
      [-0.728, -0.153],
      [-0.694, -0.119],
      [-0.671, -0.069],
    ],
    holes: [],
  },
];

// Shared bounds for all three J bands: x [-1.000, -0.641], y [-0.210, 0.210].
const CENTER_X = -0.8205;
const CENTER_Y = 0;
const DEPTH = 0.048;
// Small bevel preserves crisp air gaps between the nested J ribbons (min gap ~0.016).
const BEVEL_SIZE = 0.0028;
const BEVEL_THICKNESS = 0.006;

function buildBandGeometry(outline: BandOutline): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  outline.outer.forEach(([x, y], index) => {
    if (index === 0) shape.moveTo(x - CENTER_X, y - CENTER_Y);
    else shape.lineTo(x - CENTER_X, y - CENTER_Y);
  });
  shape.closePath();

  for (const holePoints of outline.holes) {
    if (holePoints.length < 3) continue;
    const hole = new THREE.Path();
    holePoints.forEach(([x, y], index) => {
      if (index === 0) hole.moveTo(x - CENTER_X, y - CENTER_Y);
      else hole.lineTo(x - CENTER_X, y - CENTER_Y);
    });
    hole.closePath();
    shape.holes.push(hole);
  }

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: DEPTH,
    bevelEnabled: true,
    bevelThickness: BEVEL_THICKNESS,
    bevelSize: BEVEL_SIZE,
    bevelSegments: 4,
    curveSegments: 24,
  });
  geometry.translate(0, 0, -DEPTH / 2);
  geometry.computeVertexNormals();
  return geometry;
}

export default function JoauraMarkJ() {
  const parts = useParts(() => {
    const innerGeo = buildBandGeometry(J_BANDS[0]);
    const middleGeo = buildBandGeometry(J_BANDS[1]);
    const outerGeo = buildBandGeometry(J_BANDS[2]);

    const innerMat = new THREE.MeshPhysicalMaterial({
      name: "band-inner",
      color: "#f4f6fb",
      metalness: 0.08,
      roughness: 0.24,
      clearcoat: 0.55,
      clearcoatRoughness: 0.14,
      emissive: "#e8eefc",
      emissiveIntensity: 0.16,
    });

    const middleMat = new THREE.MeshPhysicalMaterial({
      name: "band-middle",
      color: "#627eff",
      metalness: 0.22,
      roughness: 0.26,
      clearcoat: 0.72,
      clearcoatRoughness: 0.12,
      emissive: "#4f6eff",
      emissiveIntensity: 0.24,
    });

    const outerMat = new THREE.MeshPhysicalMaterial({
      name: "band-outer",
      color: "#8f63ff",
      metalness: 0.22,
      roughness: 0.28,
      clearcoat: 0.72,
      clearcoatRoughness: 0.14,
      emissive: "#7c4dff",
      emissiveIntensity: 0.22,
    });

    return { innerGeo, middleGeo, outerGeo, innerMat, middleMat, outerMat };
  }, []);

  return (
    <group name="joaura-mark-j">
      <group name="part-inner">
        <mesh geometry={parts.innerGeo} material={parts.innerMat} />
      </group>
      <group name="part-middle">
        <mesh geometry={parts.middleGeo} material={parts.middleMat} />
      </group>
      <group name="part-outer">
        <mesh geometry={parts.outerGeo} material={parts.outerMat} />
      </group>
    </group>
  );
}
