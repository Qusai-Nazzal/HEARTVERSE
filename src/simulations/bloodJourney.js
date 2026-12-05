import { BLOOD_JOURNEY_STATIONS } from '../data/bloodJourney.js';

export const STATION_COUNT = BLOOD_JOURNEY_STATIONS.length;

export function stationIndexAtProgress(progress) {
  const p = ((progress % 1) + 1) % 1;
  const index = Math.floor(p * STATION_COUNT);
  return Math.min(STATION_COUNT - 1, Math.max(0, index));
}

export function stationSegmentProgress(progress) {
  const p = ((progress % 1) + 1) % 1;
  const segment = p * STATION_COUNT;
  return segment - Math.floor(segment);
}

export function stationAtProgress(progress) {
  const index = stationIndexAtProgress(progress);
  return {
    station: BLOOD_JOURNEY_STATIONS[index],
    index,
    local: stationSegmentProgress(progress),
  };
}

export function progressForStationIndex(index) {
  const clamped = Math.min(STATION_COUNT - 1, Math.max(0, index));
  return clamped / STATION_COUNT;
}

export function nextStationIndex(index) {
  return Math.min(STATION_COUNT - 1, index + 1);
}

export function previousStationIndex(index) {
  return Math.max(0, index - 1);
}

export function oxygenConvention(oxygen) {
  return oxygen === 'rich'
    ? { label: 'دم مؤكسج (أحمر)', color: '#E45D68' }
    : { label: 'دم أقل تشبعًا بالأكسجين (أزرق تعليمي)', color: '#397DB8' };
}
