export const SV_RANGE = { min: 30, max: 130, step: 1, default: 70 };
export const HR_RANGE = { min: 40, max: 180, step: 1, default: 75 };

export function isValidStrokeVolume(sv) {
  return Number.isFinite(sv) && sv > 0;
}

export function cardiacOutput(hr, sv) {
  if (!Number.isFinite(hr) || hr <= 0) return null;
  if (!isValidStrokeVolume(sv)) return null;
  return hr * sv; // mL/min
}

export function mlPerMinToLPerMin(mlPerMin) {
  if (!Number.isFinite(mlPerMin)) return null;
  return mlPerMin / 1000;
}

export function clampValue(value, min, max, fallback) {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

export function cardiacOutputSeries(hr, sv, variable = 'hr') {
  const points = [];
  if (variable === 'hr') {
    for (let value = HR_RANGE.min; value <= HR_RANGE.max; value += 5) {
      const co = cardiacOutput(value, sv);
      if (co !== null) points.push({ x: value, y: Number((co / 1000).toFixed(2)) });
    }
  } else {
    for (let value = SV_RANGE.min; value <= SV_RANGE.max; value += 5) {
      const co = cardiacOutput(hr, value);
      if (co !== null) points.push({ x: value, y: Number((co / 1000).toFixed(2)) });
    }
  }
  return points;
}
