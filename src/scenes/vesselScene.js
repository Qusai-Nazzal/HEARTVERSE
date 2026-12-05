import * as THREE from 'three';
import { PALETTE } from './createRenderer.js';
import { makeMaterial } from './sceneUtils.js';

export function createVesselScene() {
  const group = new THREE.Group();
  group.name = 'VesselScene';

  const outerWall = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 1, 4, 56, 1, true),
    new THREE.MeshPhysicalMaterial({
      color: 0xe0959b,
      transparent: true,
      opacity: 0.24,
      roughness: 0.3,
      metalness: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  group.add(outerWall);

  const wallRimMaterial = makeMaterial(0xc9787f, { roughness: 0.45 });
  for (const y of [-2, 2]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 12, 56), wallRimMaterial);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = y;
    group.add(rim);
  }

  const lumenMaterial = new THREE.MeshStandardMaterial({
    color: PALETTE.oxygenRich,
    emissive: PALETTE.oxygenRich,
    emissiveIntensity: 0.18,
    roughness: 0.5,
    transparent: true,
    opacity: 0.82,
    side: THREE.DoubleSide,
  });
  const lumen = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 3.9, 56, 1, true), lumenMaterial);
  group.add(lumen);

  const flowParticles = [];
  const particleCount = 46;
  const baseAngle = [];
  const baseRadius = [];
  const offsets = [];
  for (let i = 0; i < particleCount; i += 1) {
    const particle = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffd9dc, transparent: true, opacity: 0.85 }),
    );
    group.add(particle);
    flowParticles.push(particle);
    baseAngle.push((i / particleCount) * Math.PI * 2);
    baseRadius.push(0.25 + Math.random() * 0.6);
    offsets.push(Math.random());
  }

  group.rotation.z = Math.PI / 2;
  group.rotation.x = 0.35;

  let currentRadius = 1;
  let elapsed = 0;

  function setRadius(radius) {
    currentRadius = radius;
    const scale = Math.max(0.18, Math.min(1.2, radius));
    lumen.scale.set(scale, 1, scale);
    lumenMaterial.emissiveIntensity = 0.12 + (1.2 - scale) * 0.5;
  }

  function update(delta) {
    elapsed += delta;
    flowParticles.forEach((particle, index) => {
      const t = (offsets[index] + elapsed * 0.35) % 1;
      const y = -2 + t * 4;
      const radial = baseRadius[index] * currentRadius * 0.56;
      const angle = baseAngle[index] + elapsed * 0.15;
      particle.position.set(Math.cos(angle) * radial, y, Math.sin(angle) * radial);
    });
  }

  setRadius(1);

  return {
    group,
    setRadius,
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
