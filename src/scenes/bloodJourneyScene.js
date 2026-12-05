import * as THREE from 'three';
import { PALETTE } from './createRenderer.js';
import { makeMaterial } from './sceneUtils.js';
import { BLOOD_JOURNEY_STATIONS } from '../data/bloodJourney.js';

const LOOP_POINTS = [
  [0, 1.05, 0],
  [0.85, 0.6, 0.25],
  [1.15, -0.15, 0.05],
  [0.65, -0.85, -0.25],
  [0, -1.1, -0.05],
  [-0.7, -0.85, 0.25],
  [-1.15, -0.1, 0.05],
  [-0.85, 0.6, -0.25],
];

export function createBiconcaveCell() {
  const radius = 0.55;
  const rimThickness = 0.16;
  const centerThickness = 0.055;
  const segments = 36;
  const thicknessAt = (r) => centerThickness + (rimThickness - centerThickness) * Math.pow(r / radius, 2);
  const profile = [];
  for (let i = 0; i <= segments; i += 1) {
    const r = (radius * i) / segments;
    profile.push(new THREE.Vector2(Math.max(0.001, r), thicknessAt(r) / 2));
  }
  for (let i = segments; i >= 0; i -= 1) {
    const r = (radius * i) / segments;
    profile.push(new THREE.Vector2(Math.max(0.001, r), -thicknessAt(r) / 2));
  }

  const geometry = new THREE.LatheGeometry(profile, 64);
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({
    color: PALETTE.oxygenRich,
    emissive: PALETTE.oxygenRich,
    emissiveIntensity: 0.14,
    roughness: 0.34,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.rotation.x = Math.PI / 2;
  mesh.name = 'RedBloodCell';
  return mesh;
}

export function createBloodJourneyScene() {
  const group = new THREE.Group();
  group.name = 'BloodJourneyScene';

  const curve = new THREE.CatmullRomCurve3(
    LOOP_POINTS.map((p) => new THREE.Vector3(...p)),
    true,
    'catmullrom',
    0.5,
  );

  const vesselGeometry = new THREE.TubeGeometry(curve, 220, 0.34, 20, true);
  const vesselMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xbfe0f2,
    transparent: true,
    opacity: 0.14,
    roughness: 0.15,
    transmission: 0.5,
    thickness: 0.3,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const vessel = new THREE.Mesh(vesselGeometry, vesselMaterial);
  group.add(vessel);

  const innerVessel = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 220, 0.3, 16, true),
    new THREE.MeshBasicMaterial({
      color: 0xe45d68,
      transparent: true,
      opacity: 0.045,
      side: THREE.BackSide,
      depthWrite: false,
    }),
  );
  group.add(innerVessel);

  const cell = createBiconcaveCell();
  cell.scale.setScalar(0.72);
  group.add(cell);

  const markers = [];
  for (let i = 0; i < BLOOD_JOURNEY_STATIONS.length; i += 1) {
    const station = BLOOD_JOURNEY_STATIONS[i];
    const point = curve.getPointAt(i / BLOOD_JOURNEY_STATIONS.length);
    const color = station.oxygen === 'rich' ? PALETTE.oxygenRich : PALETTE.oxygenLow;
    const marker = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 18, 14),
      new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.3,
        roughness: 0.3,
      }),
    );
    marker.position.copy(point);
    marker.userData.stationIndex = i;
    group.add(marker);
    markers.push(marker);
  }

  const arrows = [];
  const arrowCount = 10;
  for (let i = 0; i < arrowCount; i += 1) {
    const t = i / arrowCount;
    const point = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const arrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.045, 0.14, 8),
      makeMaterial(0xc78a90, { emissive: 0xc78a90, emissiveIntensity: 0.25, transparent: true, opacity: 0.55 }),
    );
    arrow.position.copy(point);
    arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
    group.add(arrow);
    arrows.push(arrow);
  }

  const plasma = [];
  const plasmaCount = 26;
  for (let i = 0; i < plasmaCount; i += 1) {
    const particle = new THREE.Mesh(
      new THREE.SphereGeometry(0.018, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }),
    );
    group.add(particle);
    plasma.push(particle);
  }

  let elapsed = 0;
  let activeStation = 0;

  const tempVector = new THREE.Vector3();

  function setStation(index) {
    activeStation = index;
    markers.forEach((marker, markerIndex) => {
      const active = markerIndex === index;
      marker.scale.setScalar(active ? 1.7 : 1);
      marker.material.emissiveIntensity = active ? 1.6 : 0.3;
    });
  }

  function update(delta, progress) {
    elapsed += delta;
    curve.getPointAt(progress, tempVector);
    cell.position.copy(tempVector);
    cell.position.y += Math.sin(elapsed * 2.2) * 0.015;
    cell.rotation.z += delta * 0.5;

    plasma.forEach((particle, index) => {
      const t = (progress + index / plasmaCount) % 1;
      curve.getPointAt(t, tempVector);
      const radial = 0.18;
      const angle = elapsed * 0.6 + index * 1.7;
      particle.position.set(
        tempVector.x + Math.cos(angle) * radial,
        tempVector.y + Math.sin(angle) * radial,
        tempVector.z + Math.sin(angle * 0.7) * radial,
      );
    });
    setStation(activeStation);
  }

  return {
    group,
    curve,
    update,
    setStation,
    get activeStation() {
      return activeStation;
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
