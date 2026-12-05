export const HR_RANGE = { min: 40, max: 180, step: 1, default: 75 };

export function isValidHeartRate(hr) {
  return Number.isFinite(hr) && hr > 0;
}

export function timeBetweenBeats(hr) {
  if (!isValidHeartRate(hr)) return null;
  return 60 / hr;
}

export function beatsPerSecond(hr) {
  if (!isValidHeartRate(hr)) return null;
  return hr / 60;
}

export function clampHeartRate(hr) {
  if (!Number.isFinite(hr)) return HR_RANGE.default;
  return Math.min(HR_RANGE.max, Math.max(HR_RANGE.min, Math.round(hr)));
}
