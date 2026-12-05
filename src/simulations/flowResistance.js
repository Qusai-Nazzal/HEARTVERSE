export const RADIUS_RANGE = { min: 0.3, max: 1.2, step: 0.01, default: 1 };
export const PRESSURE_RANGE = { min: 40, max: 160, step: 1, default: 100 };

/**
 * Simplified educational model. Resistance scales with 1 / r^4
 * (Poiseuille-type relationship) for a fixed length and viscosity,
 * normalised so that the default radius (1.0) has resistance 1.
 */
export function relativeResistance(radius) {
  if (!Number.isFinite(radius) || radius <= 0) return null;
  return 1 / Math.pow(radius, 4);
}

/**
 * Q = ΔP / R (simplified). Returns an educational relative flow value,
 * normalised so the default radius and pressure give 1.0.
 */
export function relativeFlow(radius, pressureDifference) {
  if (!Number.isFinite(pressureDifference) || pressureDifference <= 0) return null;
  const resistance = relativeResistance(radius);
  if (!resistance) return null;
  return pressureDifference / resistance;
}

export function flowChangePercent(radius, pressureDifference) {
  const baseline = relativeFlow(1, 100);
  const current = relativeFlow(radius, pressureDifference);
  if (!baseline || current === null) return null;
  return ((current - baseline) / baseline) * 100;
}

export function radiusFromPercent(percent) {
  return Math.min(RADIUS_RANGE.max, Math.max(RADIUS_RANGE.min, percent / 100));
}
