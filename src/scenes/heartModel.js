import * as THREE from 'three';
import { PALETTE } from './createRenderer.js';
import { makeMaterial, tagAnatomy } from './sceneUtils.js';

function sphereGeometry(detail = true) {
  return new THREE.SphereGeometry(1, detail ? 48 : 24, detail ? 32 : 16);
}

function addChamber(group, parts, chambers, id, options) {
  const geometry = sphereGeometry(options.detail !== false);
  const material = makeMaterial(options.color, {
    roughness: options.roughness ?? 0.48,
    metalness: 0.05,
    transparent: Boolean(options.transparent),
    opacity: options.opacity ?? 1,
    side: options.side ?? THREE.FrontSide,
    emissive: options.emissive ?? 0x000000,
    emissiveIntensity: options.emissiveIntensity ?? 0,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...options.position);
  mesh.scale.set(...options.scale);
  if (options.rotation) mesh.rotation.set(...options.rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  tagAnatomy(mesh, id);
  group.add(mesh);
  parts[id] = mesh;
  chambers[id] = {
    mesh,
    baseScale: new THREE.Vector3(...options.scale),
  };
  return mesh;
}

function tubeGeometry(points, radius, segments = 48) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  return new THREE.TubeGeometry(curve, segments, radius, 14, false);
}

function addVessel(group, parts, id, curves, color, options = {}) {
  const vesselGroup = new THREE.Group();
  const material = makeMaterial(color, {
    roughness: 0.42,
    metalness: 0.06,
    transparent: Boolean(options.transparent),
    opacity: options.opacity ?? 1,
  });
  for (const curve of curves) {
    const mesh = new THREE.Mesh(tubeGeometry(curve.points, curve.radius), material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    vesselGroup.add(mesh);
  }
  tagAnatomy(vesselGroup, id);
  group.add(vesselGroup);
  parts[id] = vesselGroup;
  return vesselGroup;
}

function addValve(group, parts, valves, id, options) {
  const valveGroup = new THREE.Group();
  valveGroup.position.set(...options.position);
  if (options.rotation) valveGroup.rotation.set(...options.rotation);

  const ringMaterial = makeMaterial(options.ringColor ?? PALETTE.valve, {
    roughness: 0.35,
    emissive: options.ringColor ?? PALETTE.valve,
    emissiveIntensity: 0.12,
  });
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(options.radius, options.tube ?? 0.022, 12, 36),
    ringMaterial,
  );
  ring.rotation.x = Math.PI / 2;
  ring.castShadow = true;
  valveGroup.add(ring);

  const discMaterial = makeMaterial(options.discColor ?? 0xf8e9c4, {
    roughness: 0.4,
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
  });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(options.radius * 0.9, 32), discMaterial);
  disc.rotation.x = -Math.PI / 2;
  valveGroup.add(disc);

  tagAnatomy(valveGroup, id);
  group.add(valveGroup);
  parts[id] = valveGroup;
  valves[id] = {
    mesh: valveGroup,
    disc,
    ring,
    radius: options.radius,
    openAmount: options.open ? 1 : 0,
  };
  disc.scale.setScalar(options.open ? 0.001 : 1);
  return valveGroup;
}

export function createHeartModel(options = {}) {
  const mode = options.mode ?? 'external';
  const detail = options.detail !== false;
  const showVessels = options.showVessels !== false;
  const showValves = options.showValves !== false;
  const showSepta = options.showSepta ?? mode === 'cutaway';

  const group = new THREE.Group();
  group.name = 'HeartverseHeart';
  const parts = {};
  const chambers = {};
  const valves = {};

  const cutaway = mode === 'cutaway';
  const cycle = mode === 'cycle';
  const external = mode === 'external';

  const rightColor = cycle ? PALETTE.oxygenLow : cutaway ? PALETTE.oxygenLow : PALETTE.muscleDeep;
  const leftColor = cycle ? PALETTE.oxygenRich : cutaway ? PALETTE.oxygenRich : PALETTE.muscle;

  const chamberStyle = (base) => ({
    color: base,
    transparent: cutaway,
    opacity: cutaway ? 0.45 : 1,
    side: cutaway ? THREE.DoubleSide : THREE.FrontSide,
    roughness: cutaway ? 0.3 : 0.5,
    emissive: cycle ? base : 0x000000,
    emissiveIntensity: cycle ? 0.04 : 0,
    detail,
  });

  addChamber(group, parts, chambers, 'right-ventricle', {
    ...chamberStyle(rightColor),
    position: [0.42, -0.26, 0.04],
    scale: [0.5, 0.86, 0.55],
    rotation: [-0.06, 0, -0.16],
  });

  addChamber(group, parts, chambers, 'left-ventricle', {
    ...chamberStyle(leftColor),
    position: [-0.4, -0.34, 0],
    scale: [0.6, 0.98, 0.62],
    rotation: [-0.08, 0, 0.13],
  });

  addChamber(group, parts, chambers, 'right-atrium', {
    ...chamberStyle(rightColor),
    position: [0.46, 0.64, 0.12],
    scale: [0.4, 0.34, 0.4],
  });

  addChamber(group, parts, chambers, 'left-atrium', {
    ...chamberStyle(leftColor),
    position: [-0.4, 0.68, -0.14],
    scale: [0.38, 0.32, 0.38],
  });

  if (showSepta) {
    const septumMaterial = makeMaterial(PALETTE.muscleDeep, {
      roughness: 0.55,
      transparent: cutaway,
      opacity: cutaway ? 0.85 : 1,
    });
    const septumGroup = new THREE.Group();
    const ventricularSeptum = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.3, 0.46), septumMaterial);
    ventricularSeptum.position.set(0.03, -0.34, 0.02);
    ventricularSeptum.rotation.z = 0.02;
    ventricularSeptum.castShadow = true;
    septumGroup.add(ventricularSeptum);
    const atrialSeptum = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.5, 0.3), septumMaterial);
    atrialSeptum.position.set(0.02, 0.64, -0.02);
    septumGroup.add(atrialSeptum);
    tagAnatomy(septumGroup, 'septa');
    group.add(septumGroup);
    parts.septa = septumGroup;
  }

  if (showVessels) {
    addVessel(
      group,
      parts,
      'aorta',
      [
        {
          radius: 0.145,
          points: [
            [-0.14, 0.8, 0],
            [-0.06, 1.32, 0.08],
            [0.16, 1.72, 0.02],
            [0.56, 1.88, -0.14],
            [0.72, 1.5, -0.36],
          ],
        },
      ],
      cycle ? PALETTE.oxygenRich : 0xd9858b,
    );

    addVessel(
      group,
      parts,
      'pulmonary-artery',
      [
        {
          radius: 0.14,
          points: [
            [0.4, 0.56, 0.16],
            [0.32, 1.05, 0.28],
            [0.08, 1.42, 0.22],
            [-0.16, 1.5, 0.06],
          ],
        },
        {
          radius: 0.075,
          points: [
            [0.08, 1.42, 0.22],
            [-0.12, 1.5, 0.42],
          ],
        },
        {
          radius: 0.075,
          points: [
            [0.08, 1.42, 0.22],
            [0.2, 1.5, 0.42],
          ],
        },
      ],
      cycle ? PALETTE.oxygenLow : 0x8fb0c9,
    );

    addVessel(
      group,
      parts,
      'pulmonary-veins',
      [
        { radius: 0.06, points: [[-0.78, 0.92, -0.5], [-0.6, 0.8, -0.3], [-0.46, 0.72, -0.16]] },
        { radius: 0.06, points: [[-0.8, 0.66, -0.5], [-0.62, 0.66, -0.3], [-0.46, 0.66, -0.16]] },
        { radius: 0.055, points: [[-0.66, 1.02, -0.56], [-0.52, 0.88, -0.34], [-0.4, 0.8, -0.18]] },
        { radius: 0.055, points: [[-0.74, 0.5, -0.54], [-0.58, 0.56, -0.32], [-0.42, 0.6, -0.18]] },
      ],
      cycle ? PALETTE.oxygenRich : 0xe0959b,
    );

    addVessel(
      group,
      parts,
      'vena-cava',
      [
        {
          radius: 0.13,
          points: [
            [0.56, 1.86, -0.04],
            [0.62, 1.24, 0.04],
            [0.54, 0.84, 0.12],
          ],
        },
        {
          radius: 0.13,
          points: [
            [0.66, -0.8, -0.02],
            [0.62, -0.24, 0.04],
            [0.54, 0.5, 0.12],
          ],
        },
      ],
      cycle ? PALETTE.oxygenLow : 0x7ba9c9,
    );
  }

  if (showValves) {
    addValve(group, parts, valves, 'tricuspid-valve', {
      position: [0.46, 0.36, 0.08],
      radius: 0.17,
      rotation: [0.05, 0.05, -0.12],
      discColor: 0xf6e3b6,
    });
    addValve(group, parts, valves, 'mitral-valve', {
      position: [-0.38, 0.4, -0.02],
      radius: 0.17,
      rotation: [0.04, -0.06, 0.1],
      discColor: 0xf6e3b6,
    });
    addValve(group, parts, valves, 'pulmonary-valve', {
      position: [0.3, 0.66, 0.2],
      radius: 0.09,
      rotation: [-0.2, 0.2, 0],
      open: true,
    });
    addValve(group, parts, valves, 'aortic-valve', {
      position: [-0.12, 0.7, 0],
      radius: 0.1,
      rotation: [0, -0.1, 0],
      open: true,
    });
  }

  // Layer model: pericardium sac and endocardium lining.
  const pericardiumMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xbfe0f2,
    roughness: 0.2,
    transmission: 0.6,
    thickness: 0.4,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const pericardium = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), pericardiumMaterial);
  pericardium.position.set(0, -0.18, -0.02);
  pericardium.scale.set(0.94, 1.32, 0.82);
  tagAnatomy(pericardium, 'pericardium');
  group.add(pericardium);
  parts.pericardium = pericardium;

  const endocardiumMaterial = makeMaterial(0xf3c9cc, {
    roughness: 0.35,
    transparent: true,
    opacity: 0.4,
    side: THREE.BackSide,
  });
  const endocardiumGroup = new THREE.Group();
  for (const id of ['right-ventricle', 'left-ventricle', 'right-atrium', 'left-atrium']) {
    const base = chambers[id];
    const lining = new THREE.Mesh(sphereGeometry(false), endocardiumMaterial);
    lining.position.copy(base.mesh.position);
    lining.scale.copy(base.baseScale).multiplyScalar(0.86);
    lining.rotation.copy(base.mesh.rotation);
    endocardiumGroup.add(lining);
  }
  tagAnatomy(endocardiumGroup, 'endocardium');
  group.add(endocardiumGroup);
  parts.endocardium = endocardiumGroup;

  if (mode === 'external') {
    pericardium.visible = false;
    parts.endocardium.visible = false;
  }
  if (cutaway) {
    pericardium.visible = false;
    parts.endocardium.visible = false;
    for (const id of ['right-ventricle', 'left-ventricle']) {
      parts[id].material.opacity = 0.36;
    }
  }

  group.rotation.y = -0.2;
  group.position.y = -0.05;

  const breathable = mode !== 'external';

  return {
    group,
    parts,
    chambers,
    valves,
    mode,
    breathable,
    getMeshesForId(id) {
      const part = parts[id];
      if (!part) return [];
      const meshes = [];
      part.traverse((object) => {
        if (object.isMesh) meshes.push(object);
      });
      return meshes;
    },
    setValvesOpenState(openMap) {
      for (const [id, open] of Object.entries(openMap)) {
        const valve = valves[id];
        if (!valve) continue;
        valve.disc.scale.setScalar(open ? 0.001 : 1);
        if (valve.ring.material.emissive) {
          valve.ring.material.emissiveIntensity = open ? 1.1 : 0.12;
        }
      }
    },
    setChamberContraction(map) {
      for (const [id, factor] of Object.entries(map)) {
        const chamber = chambers[id];
        if (!chamber) continue;
        chamber.mesh.scale.set(
          chamber.baseScale.x * factor,
          chamber.baseScale.y * factor,
          chamber.baseScale.z * factor,
        );
      }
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
