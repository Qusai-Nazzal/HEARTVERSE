export const ECG_WAVE_RANGES = {
  p: [0.06, 0.2],
  qrs: [0.22, 0.32],
  t: [0.4, 0.58],
};

function gaussian(t, center, width) {
  return Math.exp(-Math.pow(t - center, 2) / (2 * width * width));
}

/**
 * Returns a normalised ECG-like amplitude (-1..1) for a single educational
 * cardiac cycle where progress runs from 0 to 1.
 */
export function ecgSampleAt(progress) {
  const t = ((progress % 1) + 1) % 1;
  let value = 0;
  value += 0.16 * gaussian(t, 0.13, 0.018); // P wave
  value -= 0.12 * gaussian(t, 0.225, 0.007); // Q
  value += 1.0 * gaussian(t, 0.26, 0.011); // R
  value -= 0.32 * gaussian(t, 0.3, 0.009); // S
  value += 0.28 * gaussian(t, 0.5, 0.035); // T wave
  return value;
}

export function ecgWaveAt(progress) {
  const t = ((progress % 1) + 1) % 1;
  if (t >= ECG_WAVE_RANGES.p[0] && t < ECG_WAVE_RANGES.p[1]) return 'p';
  if (t >= ECG_WAVE_RANGES.qrs[0] && t < ECG_WAVE_RANGES.qrs[1]) return 'qrs';
  if (t >= ECG_WAVE_RANGES.t[0] && t < ECG_WAVE_RANGES.t[1]) return 't';
  return null;
}

export function conductionProgressAt(progress) {
  const t = ((progress % 1) + 1) % 1;
  if (t < 0.06) return 0;
  if (t < 0.34) return (t - 0.06) / 0.28;
  if (t < 0.36) return 1;
  return 0;
}

export function ecgPath(width, height, cycles = 1, samples = 600) {
  const points = [];
  const mid = height / 2;
  const amplitude = height * 0.36;
  for (let i = 0; i <= samples; i += 1) {
    const progress = (i / samples) * cycles;
    const x = (i / samples) * width;
    const y = mid - ecgSampleAt(progress) * amplitude;
    points.push({ x, y });
  }
  return points;
}
