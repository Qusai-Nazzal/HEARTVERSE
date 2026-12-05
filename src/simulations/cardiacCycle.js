import { PHASE_STARTS, phaseAtProgress, CARDIAC_PHASES } from '../data/cardiacCycle.js';
import { easeInOutSine } from '../scenes/sceneUtils.js';

export const CHAMBER_CONTRACTION = {
  relaxed: 1,
  relaxing: 1,
  contracting: 0.84,
};

export function chamberFactorsForPhase(phase, localProgress = 0) {
  const atriaBase = phase.chambers.atria;
  const ventricleBase = phase.chambers.ventricles;
  const atriaTarget = CHAMBER_CONTRACTION[atriaBase] ?? 1;
  const ventricleTarget = CHAMBER_CONTRACTION[ventricleBase] ?? 1;

  let atria = atriaTarget;
  let ventricles = ventricleTarget;

  if (atriaBase === 'contracting') {
    atria = 1 - (1 - atriaTarget) * easeInOutSine(localProgress);
  }
  if (ventricleBase === 'contracting') {
    ventricles = 1 - (1 - ventricleTarget) * easeInOutSine(localProgress);
  }
  if (ventricleBase === 'relaxing') {
    ventricles = 0.9 + 0.1 * easeInOutSine(localProgress);
  }

  return { atria, ventricles };
}

export function valveStatesForPhase(phase) {
  return { ...phase.valves };
}

export function chamberStateLabels(phase) {
  const labels = {
    relaxed: 'مرتخي',
    relaxing: 'يرتخي',
    contracting: 'ينقبض',
  };
  return {
    atria: labels[phase.chambers.atria] ?? phase.chambers.atria,
    ventricles: labels[phase.chambers.ventricles] ?? phase.chambers.ventricles,
  };
}

export function valveStateLabel(state) {
  return state === 'open' ? 'مفتوح' : 'مغلق';
}

export function phaseDurationSeconds(progress, heartRate) {
  if (!Number.isFinite(heartRate) || heartRate <= 0) return 0;
  const { phase } = phaseAtProgress(progress);
  return (60 / heartRate) * phase.weight;
}

export function phaseIndexForProgress(progress) {
  return phaseAtProgress(progress).index;
}

export { PHASE_STARTS, CARDIAC_PHASES };

export function particleRouteForPhase(phaseId) {
  const routes = {
    'complete-diastole': [
      { from: [-0.75, 1.1, -0.1], to: [0.46, 0.64, 0.12], color: 'low' },
      { from: [0.7, 1.2, 0.0], to: [0.46, 0.64, 0.12], color: 'low' },
      { from: [-0.8, 0.95, -0.4], to: [-0.4, 0.68, -0.14], color: 'rich' },
      { from: [0.46, 0.6, 0.1], to: [0.42, -0.1, 0.05], color: 'low' },
      { from: [-0.4, 0.64, -0.12], to: [-0.4, -0.1, 0], color: 'rich' },
    ],
    'atrial-systole': [
      { from: [0.46, 0.64, 0.12], to: [0.42, -0.15, 0.05], color: 'low' },
      { from: [-0.4, 0.68, -0.14], to: [-0.4, -0.12, 0], color: 'rich' },
    ],
    'ventricular-systole': [
      { from: [0.42, -0.2, 0.05], to: [0.3, 0.7, 0.2], color: 'low' },
      { from: [0.3, 0.7, 0.2], to: [0.05, 1.5, 0.2], color: 'low' },
      { from: [-0.4, -0.25, 0], to: [-0.12, 0.72, 0], color: 'rich' },
      { from: [-0.12, 0.72, 0], to: [0.5, 1.85, -0.14], color: 'rich' },
    ],
    'ventricular-diastole': [
      { from: [0.46, 0.64, 0.12], to: [0.42, 0.0, 0.05], color: 'low' },
      { from: [-0.4, 0.68, -0.14], to: [-0.4, 0.0, 0], color: 'rich' },
    ],
  };
  return routes[phaseId] ?? [];
}
