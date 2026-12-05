import * as THREE from 'three';
import { PALETTE } from './createRenderer.js';
import { createGlowMaterial, tagAnatomy } from './sceneUtils.js';

export const CONDUCTION_ROUTE = [
  { id: 'sa-node', t: 0, label: 'SA Node' },
  { id: 'av-node', t: 0.42, label: 'AV Node' },
  { id: 'bundle-of-his', t: 0.6, label: 'Bundle of His' },
  { id: 'bundle-branches', t: 0.78, label: 'Bundle Branches' },
  { id: 'purkinje-fibers', t: 0.92, label: 'Purkinje Fibers' },
];

function glowSphere(radius, color) {
  return new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 16), createGlowMaterial(color));
}

function glowTube(points, radius, color) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const geometry = new THREE.TubeGeometry(curve, 64, radius, 12, false);
  return new THREE.Mesh(geometry, createGlowMaterial(color));
}

export function createConductionSystem() {
  const group = new THREE.Group();
  group.name = 'ConductionSystem';
  const parts = {};

  const saGroup = new THREE.Group();
  const saNode = glowSphere(0.055, PALETTE.electrical);
  saNode.position.set(0.5, 0.86, 0.2);
  saGroup.add(saNode);
  const saHalo = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 24, 16),
    new THREE.MeshBasicMaterial({ color: PALETTE.electrical, transparent: true, opacity: 0.22 }),
  );
  saHalo.position.copy(saNode.position);
  saGroup.add(saHalo);
  tagAnatomy(saGroup, 'sa-node');
  group.add(saGroup);
  parts['sa-node'] = saGroup;

  const avGroup = new THREE.Group();
  const avNode = glowSphere(0.045, PALETTE.electrical);
  avNode.position.set(0.14, 0.4, 0.1);
  avGroup.add(avNode);
  tagAnatomy(avGroup, 'av-node');
  group.add(avGroup);
  parts['av-node'] = avGroup;

  const hisPoints = [
    [0.14, 0.4, 0.1],
    [0.1, 0.18, 0.08],
    [0.06, -0.02, 0.05],
  ];
  const hisGroup = new THREE.Group();
  hisGroup.add(glowTube(hisPoints, 0.018, PALETTE.electrical));
  tagAnatomy(hisGroup, 'bundle-of-his');
  group.add(hisGroup);
  parts['bundle-of-his'] = hisGroup;

  const branchGroup = new THREE.Group();
  branchGroup.add(
    glowTube(
      [
        [0.06, -0.02, 0.05],
        [-0.02, -0.35, 0.04],
        [-0.14, -0.72, 0.02],
      ],
      0.014,
      PALETTE.electrical,
    ),
  );
  branchGroup.add(
    glowTube(
      [
        [0.06, -0.02, 0.05],
        [0.16, -0.3, 0.06],
        [0.3, -0.62, 0.04],
      ],
      0.014,
      PALETTE.electrical,
    ),
  );
  tagAnatomy(branchGroup, 'bundle-branches');
  group.add(branchGroup);
  parts['bundle-branches'] = branchGroup;

  const purkinjeGroup = new THREE.Group();
  const purkinjeCurves = [
    [
      [-0.14, -0.72, 0.02],
      [-0.3, -0.82, 0.12],
      [-0.42, -0.95, 0.16],
      [-0.34, -1.1, 0.1],
    ],
    [
      [0.3, -0.62, 0.04],
      [0.4, -0.74, 0.14],
      [0.5, -0.9, 0.12],
      [0.42, -1.05, 0.04],
    ],
    [
      [-0.42, -0.95, 0.16],
      [-0.56, -0.92, 0.2],
    ],
    [
      [0.5, -0.9, 0.12],
      [0.64, -0.82, 0.14],
    ],
  ];
  for (const curve of purkinjeCurves) {
    purkinjeGroup.add(glowTube(curve, 0.009, PALETTE.electrical));
  }
  tagAnatomy(purkinjeGroup, 'purkinje-fibers');
  group.add(purkinjeGroup);
  parts['purkinje-fibers'] = purkinjeGroup;

  const signalPoints = [
    [0.5, 0.86, 0.2],
    [0.36, 0.74, 0.18],
    [0.22, 0.56, 0.14],
    [0.14, 0.4, 0.1],
    [0.1, 0.18, 0.08],
    [0.06, -0.02, 0.05],
    [-0.02, -0.35, 0.04],
    [-0.14, -0.72, 0.02],
    [-0.34, -1.0, 0.12],
    [0.3, -0.62, 0.04],
    [0.5, -0.95, 0.1],
  ];
  const signalCurve = new THREE.CatmullRomCurve3(signalPoints.map((p) => new THREE.Vector3(...p)));

  const pulse = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xe6fbff, transparent: true, opacity: 0.95 }),
  );
  const pulseHalo = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 24, 16),
    new THREE.MeshBasicMaterial({ color: PALETTE.electrical, transparent: true, opacity: 0.3 }),
  );
  group.add(pulse, pulseHalo);

  const originalEmissive = new Map();
  for (const part of Object.values(parts)) {
    part.traverse((object) => {
      if (object.isMesh && object.material && object.material.emissive) {
        originalEmissive.set(object, {
          color: object.material.emissive.getHex(),
          intensity: object.material.emissiveIntensity ?? 1,
        });
      }
    });
  }

  let activeId = null;

  function setActive(id) {
    activeId = id;
    for (const [partId, part] of Object.entries(parts)) {
      const active = partId === id;
      part.traverse((object) => {
        if (!object.isMesh || !object.material || !object.material.emissive) return;
        if (active) {
          object.material.emissive.setHex(0xbdf6ff);
          object.material.emissiveIntensity = 2.4;
        } else {
          const original = originalEmissive.get(object);
          if (original) {
            object.material.emissive.setHex(original.color);
            object.material.emissiveIntensity = original.intensity;
          }
        }
      });
    }
  }

  return {
    group,
    parts,
    signalCurve,
    pulse,
    pulseHalo,
    get activeId() {
      return activeId;
    },
    setActive,
    setProgress(t) {
      const clamped = Math.min(1, Math.max(0, t));
      const point = signalCurve.getPointAt(clamped);
      pulse.position.copy(point);
      pulseHalo.position.copy(point);
      pulseHalo.scale.setScalar(0.85 + Math.sin(clamped * Math.PI * 12) * 0.12);
      let current = CONDUCTION_ROUTE[0].id;
      for (const step of CONDUCTION_ROUTE) {
        if (clamped >= step.t - 0.001) current = step.id;
      }
      if (current !== activeId) setActive(current);
      return current;
    },
    reset() {
      pulse.visible = false;
      pulseHalo.visible = false;
      setActive(null);
    },
    showPulse(visible) {
      pulse.visible = visible;
      pulseHalo.visible = visible;
    },
    dispose() {
      group.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            for (const key of Object.keys(material)) {
              const value = material[key];
              if (value && value.isTexture) value.dispose();
            }
            material.dispose();
          });
        }
      });
    },
  };
}
