import * as THREE from 'three';
import { PALETTE } from './createRenderer.js';
import { makeMaterial } from './sceneUtils.js';

function makeValveAssembly(radius, { narrow = false, leaky = false } = {}) {
  const group = new THREE.Group();
  const ringMaterial = makeMaterial(PALETTE.valve, {
    roughness: 0.35,
    emissive: PALETTE.valve,
    emissiveIntensity: 0.15,
  });
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(radius, narrow ? 0.06 : 0.032, 14, 48),
    ringMaterial,
  );
  ring.rotation.x = Math.PI / 2;
  group.add(ring);

  if (narrow) {
    const inner = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.45, 0.045, 12, 32),
      makeMaterial(PALETTE.muscleDeep, { roughness: 0.5 }),
    );
    inner.rotation.x = Math.PI / 2;
    group.add(inner);
  }

  const discMaterial = makeMaterial(0xf8e9c4, {
    roughness: 0.4,
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
  });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.92, 32), discMaterial);
  disc.rotation.x = -Math.PI / 2;
  group.add(disc);

  return { group, disc, ring, radius, leaky };
}

function makeVesselSection(radius, withPlaque) {
  const group = new THREE.Group();
  const wall = new THREE.Mesh(
    new THREE.CylinderGeometry(radius + 0.14, radius + 0.14, 1.1, 40, 1, true),
    new THREE.MeshPhysicalMaterial({
      color: 0xe0959b,
      transparent: true,
      opacity: 0.35,
      roughness: 0.3,
      side: THREE.DoubleSide,
    }),
  );
  wall.rotation.x = Math.PI / 2;
  group.add(wall);

  const rimMaterial = makeMaterial(0xc9787f, { roughness: 0.45 });
  for (const z of [-0.55, 0.55]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.14, 0.04, 10, 40), rimMaterial);
    rim.position.z = z;
    group.add(rim);
  }

  const lumen = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, 1.1, 40, 1, true),
    new THREE.MeshStandardMaterial({
      color: PALETTE.oxygenRich,
      emissive: PALETTE.oxygenRich,
      emissiveIntensity: 0.16,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
    }),
  );
  lumen.rotation.x = Math.PI / 2;
  group.add(lumen);

  if (withPlaque) {
    const plaqueMaterial = makeMaterial(0xe8c98a, { roughness: 0.7 });
    for (let i = 0; i < 7; i += 1) {
      const angle = (i / 7) * Math.PI * 2;
      const plaque = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), plaqueMaterial);
      plaque.position.set(
        Math.cos(angle) * (radius - 0.06),
        Math.sin(angle) * (radius - 0.06),
        (Math.random() - 0.5) * 0.6,
      );
      plaque.scale.set(1, 0.7, 1.4);
      group.add(plaque);
    }
  }

  return { group, radius };
}

function makeHeartBlob(color) {
  const group = new THREE.Group();
  const material = makeMaterial(color, {
    roughness: 0.45,
    emissive: color,
    emissiveIntensity: 0.06,
  });
  const left = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 24), material);
  left.position.set(-0.16, 0, 0);
  left.scale.set(0.8, 1.15, 0.75);
  group.add(left);
  const right = new THREE.Mesh(new THREE.SphereGeometry(0.36, 32, 24), material);
  right.position.set(0.2, 0.05, 0.02);
  right.scale.set(0.75, 0.95, 0.72);
  group.add(right);
  return group;
}

export function createConditionScene(conditionId) {
  const group = new THREE.Group();
  group.name = `ConditionScene-${conditionId}`;
  const animated = [];
  let particleSystems = [];

  const normalColor = PALETTE.oxygenRich;
  const conditionColor = 0xc9454f;

  if (conditionId === 'atherosclerosis') {
    const normal = makeVesselSection(0.42, false);
    normal.group.position.x = -0.85;
    normal.group.rotation.y = -0.5;
    const diseased = makeVesselSection(0.2, true);
    diseased.group.position.x = 0.85;
    diseased.group.rotation.y = 0.5;
    group.add(normal.group, diseased.group);

    const labelColors = [0x2f9e74, 0xc9454f];
    [normal, diseased].forEach((vessel, index) => {
      const particleGroup = new THREE.Group();
      for (let i = 0; i < 16; i += 1) {
        const particle = new THREE.Mesh(
          new THREE.SphereGeometry(0.028, 8, 6),
          new THREE.MeshBasicMaterial({ color: labelColors[index], transparent: true, opacity: 0.85 }),
        );
        particle.userData.offset = Math.random();
        particle.userData.angle = Math.random() * Math.PI * 2;
        particle.userData.radial = Math.random() * vessel.radius * 0.8;
        particleGroup.add(particle);
      }
      vessel.group.add(particleGroup);
      particleSystems.push({ group: particleGroup, radius: vessel.radius, speed: vessel.radius > 0.3 ? 0.5 : 0.18 });
    });
  } else if (conditionId === 'arrhythmia') {
    const normal = makeHeartBlob(normalColor);
    normal.position.x = -0.8;
    const irregular = makeHeartBlob(0xd9858b);
    irregular.position.x = 0.8;
    group.add(normal, irregular);
    animated.push({ object: normal, type: 'regular', phase: 0 });
    animated.push({ object: irregular, type: 'irregular', phase: 0.4 });
  } else {
    const normalAssembly = makeValveAssembly(0.26);
    normalAssembly.group.position.x = -0.72;
    const conditionAssembly = makeValveAssembly(0.26, {
      narrow: conditionId === 'stenosis',
      leaky: conditionId === 'regurgitation',
    });
    conditionAssembly.group.position.x = 0.72;
    group.add(normalAssembly.group, conditionAssembly.group);

    animated.push({ assembly: normalAssembly, type: 'normal', phase: 0 });
    animated.push({
      assembly: conditionAssembly,
      type:
        conditionId === 'stenosis'
          ? 'stenosis'
          : conditionId === 'regurgitation'
            ? 'regurgitation'
            : 'murmur',
      phase: 1.4,
    });

    if (conditionId === 'regurgitation' || conditionId === 'murmur') {
      const particleGroup = new THREE.Group();
      for (let i = 0; i < 22; i += 1) {
        const particle = new THREE.Mesh(
          new THREE.SphereGeometry(0.022, 8, 6),
          new THREE.MeshBasicMaterial({
            color: conditionColor,
            transparent: true,
            opacity: 0.8,
          }),
        );
        particle.userData.angle = Math.random() * Math.PI * 2;
        particle.userData.radial = 0.06 + Math.random() * 0.14;
        particle.userData.offset = Math.random();
        particleGroup.add(particle);
      }
      particleGroup.position.x = 0.72;
      group.add(particleGroup);
      particleSystems.push({
        group: particleGroup,
        radius: 0.2,
        speed: conditionId === 'regurgitation' ? -0.6 : 0.4,
        turbulent: conditionId === 'murmur',
        leaky: conditionId === 'regurgitation',
      });
    }
  }

  group.rotation.x = -0.12;
  let elapsed = 0;

  function update(delta) {
    elapsed += delta;
    for (const item of animated) {
      if (item.object) {
        if (item.type === 'regular') {
          const cycle = (elapsed * 1.1) % 1;
          const pulse = 1 + 0.12 * Math.sin(cycle * Math.PI * 2);
          item.object.scale.setScalar(pulse);
        } else {
          const cycle = (elapsed * 1.1) % 1;
          const irregularity = Math.sin(elapsed * 0.9) * 0.25 + Math.sin(elapsed * 2.7) * 0.15;
          const pulse = 1 + 0.14 * Math.sin((cycle + irregularity) * Math.PI * 2);
          item.object.scale.setScalar(Math.max(0.88, pulse));
        }
      } else if (item.assembly) {
        const cycle = (elapsed * 0.9 + item.phase) % 1;
        const opening = (Math.sin(cycle * Math.PI * 2) + 1) / 2;
        if (item.type === 'normal') {
          item.assembly.disc.scale.setScalar(0.05 + opening * 0.95);
        } else if (item.type === 'stenosis') {
          item.assembly.disc.scale.setScalar(0.4 + opening * 0.35);
        } else if (item.type === 'regurgitation') {
          item.assembly.disc.scale.setScalar(0.5 + opening * 0.2);
          item.assembly.disc.position.y = Math.abs(Math.sin(cycle * Math.PI * 2)) * 0.03;
        } else {
          item.assembly.disc.scale.setScalar(0.05 + opening * 0.95);
        }
      }
    }

    for (const system of particleSystems) {
      system.group.children.forEach((particle, index) => {
        const t = (particle.userData.offset + elapsed * system.speed * 0.6) % 1;
        if (system.turbulent) {
          const angle = particle.userData.angle + elapsed * 2.2;
          particle.position.set(
            Math.cos(angle) * particle.userData.radial,
            Math.sin(angle) * particle.userData.radial,
            (t - 0.5) * 0.4,
          );
        } else if (system.leaky) {
          particle.position.set(
            Math.cos(particle.userData.angle) * particle.userData.radial,
            (0.5 - t) * 0.6,
            Math.sin(particle.userData.angle) * particle.userData.radial,
          );
        } else {
          particle.position.set(
            Math.cos(particle.userData.angle) * particle.userData.radial,
            Math.sin(particle.userData.angle) * particle.userData.radial,
            (t - 0.5) * 1.2,
          );
        }
      });
    }
  }

  return {
    group,
    update,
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
