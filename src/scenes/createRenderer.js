import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export const PALETTE = {
  page: 0xeaf4fa,
  surface: 0xf8fcff,
  text: 0x17324a,
  oxygenRich: 0xe45d68,
  oxygenRichDeep: 0xc9454f,
  oxygenLow: 0x397db8,
  oxygenLowDeep: 0x245a78,
  electrical: 0x42c8e8,
  muscle: 0xc98a8f,
  muscleDeep: 0xa85f66,
  valve: 0xf3d9a4,
  vessel: 0xd9858b,
  vesselLow: 0x7ba9c9,
};

export class WebGLUnavailableError extends Error {
  constructor(message = 'WebGL غير مدعوم في هذا المتصفح.') {
    super(message);
    this.name = 'WebGLUnavailableError';
  }
}

export function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')),
    );
  } catch {
    return false;
  }
}

export function createSceneRenderer(container, options = {}) {
  const {
    cameraPosition = [0, 0.6, 4.6],
    target = [0, 0.15, 0],
    autoRotate = false,
    reduceMotion = false,
    background = 'transparent',
  } = options;

  if (!isWebGLAvailable()) {
    throw new WebGLUnavailableError();
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (error) {
    throw new WebGLUnavailableError(`تعذّر تشغيل WebGL: ${error.message}`);
  }

  const scene = new THREE.Scene();
  if (background === 'color') {
    scene.background = new THREE.Color(PALETTE.page);
  }

  const getSize = () => {
    const rect = container.getBoundingClientRect();
    return {
      width: Math.max(1, Math.floor(rect.width)),
      height: Math.max(1, Math.floor(rect.height)),
    };
  };

  const { width, height } = getSize();
  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
  camera.position.set(...cameraPosition);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.setAttribute('aria-label', 'مشهد ثلاثي الأبعاد قابل للدوران والتكبير');
  renderer.domElement.setAttribute('role', 'img');
  container.appendChild(renderer.domElement);

  const hemi = new THREE.HemisphereLight(0xffffff, 0xcfe3f0, 1.15);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(3.5, 5.5, 4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 24;
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.radius = 6;
  key.shadow.bias = -0.0004;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xbfe0f2, 0.9);
  fill.position.set(-4.5, 1.5, 3);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0x9ad7ea, 0.8);
  rim.position.set(0, 2, -5);
  scene.add(rim);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(7, 64),
    new THREE.ShadowMaterial({ color: 0x2b5b7d, opacity: 0.14 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.9;
  ground.receiveShadow = true;
  scene.add(ground);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.85;
  controls.zoomSpeed = 0.85;
  controls.panSpeed = 0.6;
  controls.minDistance = 1.8;
  controls.maxDistance = 11;
  controls.enablePan = true;
  controls.autoRotate = autoRotate && !reduceMotion;
  controls.autoRotateSpeed = 0.9;
  controls.update();

  const defaultCamera = camera.position.clone();
  const defaultTarget = controls.target.clone();

  const updateFns = new Set();
  const clock = new THREE.Clock();
  let rafId = null;
  let paused = false;
  let disposed = false;

  function frame() {
    if (disposed) return;
    rafId = requestAnimationFrame(frame);
    if (paused) return;
    const delta = Math.min(clock.getDelta(), 0.05);
    if (!reduceMotion) controls.update();
    for (const fn of updateFns) {
      try {
        fn(delta);
      } catch (error) {
        console.error('Scene update error:', error);
      }
    }
    renderer.render(scene, camera);
  }

  function start() {
    if (disposed) return;
    clock.getDelta();
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  function resize() {
    if (disposed) return;
    const size = getSize();
    camera.aspect = size.width / size.height;
    camera.updateProjectionMatrix();
    renderer.setSize(size.width, size.height);
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  function onVisibility() {
    paused = document.hidden;
    if (document.hidden) clock.getDelta();
  }
  document.addEventListener('visibilitychange', onVisibility);
  paused = document.hidden;

  start();

  return {
    scene,
    camera,
    renderer,
    controls,
    addUpdate(fn) {
      updateFns.add(fn);
      return () => updateFns.delete(fn);
    },
    start,
    stop,
    resize,
    resetCamera() {
      camera.position.copy(defaultCamera);
      controls.target.copy(defaultTarget);
      controls.update();
    },
    setAutoRotate(enabled) {
      controls.autoRotate = Boolean(enabled) && !reduceMotion;
    },
    isAutoRotating() {
      return controls.autoRotate;
    },
    dispose() {
      disposed = true;
      stop();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      controls.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
      updateFns.clear();
    },
  };
}
