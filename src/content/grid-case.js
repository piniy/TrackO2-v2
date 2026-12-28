import { calculateCarbonFootprint } from '../science/carbsculator.js';

export const gridCaseSource = 'https://github.com/GoogleCloudPlatform/region-carbon-info/blob/main/data/yearly/2024.csv';
const locations = [
  { id: 'jakarta', factor: 560.55 },
  { id: 'singapore', factor: 366.85 },
];

export function gridCaseResults(jakartaEnergy, singaporeEnergy = 1) {
  return locations.map(({ id, factor }) => {
    const energy = id === 'jakarta' ? jakartaEnergy : singaporeEnergy;
    return { id, factor, energy, grams: calculateCarbonFootprint(energy, factor) };
  });
}

export function assessGridAnswer(stage, choice) {
  return typeof choice === 'string' && choice === { practice: 'singapore', transfer: 'jakarta' }[stage];
}

export function readPrediction(choice) {
  return ['jakarta', 'singapore', 'equal'].includes(choice) ? choice : null;
}

export function exploreGrid(energy) {
  return [.5, 1, 1.5, 2].includes(energy) ? gridCaseResults(energy, energy) : null;
}
