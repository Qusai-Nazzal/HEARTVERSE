import * as THREE from 'three';

export function disposeObject(root) {
  if (!root) return;
  root.traverse((object) => {
    if (object.geometry) object.geometry.dispose();
    if (object.material) {
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of materials) {
        for (const key of Object.keys(material)) {
          const value = material[key];
          if (value && value.isTexture) value.dispose();
        }
        material.dispose();
      }
    }
  });
}

export function makeMaterial(color, options = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.52,
    metalness: options.metalness ?? 0.04,
    emissive: options.emissive ?? 0x000000,
    emissiveIntensity: options.emissiveIntensity ?? 0,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1,
    side: options.side ?? THREE.FrontSide,
    depthWrite: options.depthWrite ?? true,
  });
}

export function tagAnatomy(object, anatomyId) {
  object.userData.anatomyId = anatomyId;
  object.traverse((child) => {
    child.userData.anatomyId = anatomyId;
  });
  return object;
}

export function collectMeshes(root) {
  const meshes = [];
  root.traverse((object) => {
    if (object.isMesh) meshes.push(object);
  });
  return meshes;
}

const originalMaterialState = new WeakMap();

export function setHighlight(mesh, active, color = 0x42c8e8) {
  if (!mesh || !mesh.material) return;
  if (!originalMaterialState.has(mesh)) {
    originalMaterialState.set(mesh, {
      emissive: mesh.material.emissive ? mesh.material.emissive.getHex() : 0x000000,
      emissiveIntensity: mesh.material.emissiveIntensity ?? 0,
    });
  }
  if (active) {
    if (mesh.material.emissive) {
      mesh.material.emissive.setHex(color);
      mesh.material.emissiveIntensity = 0.9;
    }
  } else {
    const original = originalMaterialState.get(mesh);
    if (mesh.material.emissive) {
      mesh.material.emissive.setHex(original.emissive);
      mesh.material.emissiveIntensity = original.emissiveIntensity;
    }
  }
}

export function clearHighlights(root) {
  root.traverse((object) => {
    if (object.isMesh && originalMaterialState.has(object)) {
      setHighlight(object, false);
    }
  });
}

export function createGlowMaterial(color) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 1.4,
    roughness: 0.3,
    metalness: 0.1,
    transparent: true,
    opacity: 0.92,
  });
}

export function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}
