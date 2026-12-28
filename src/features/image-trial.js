import { estimate } from './calculation.js';
import { buildCalculatorUrl } from './calculator-handoff.js';

export function imageScenario(image, locale) {
  const counts = { image };
  const [path, hash] = buildCalculatorUrl(counts, 'course').split('#');
  return {
    href: path + '&lang=' + locale + '#' + hash,
    result: new Intl.NumberFormat(locale, {minimumFractionDigits: 2}).format(estimate(counts).total) + ' g CO₂e',
  };
}

export function setupImageTrials(root) {
  const trials = root.querySelectorAll('[data-image-trial]');
  for (const trial of trials) {
    const slider = trial.querySelector('input');
    slider.oninput = () => {
      for (const panel of trials) {
        const scenario = imageScenario(slider.valueAsNumber, panel.closest('[lang]').lang);
        panel.querySelector('input').value = slider.value;
        panel.querySelector('output').textContent = slider.value + ' × ' + panel.dataset.imageTrial + ' = ' + scenario.result;
        panel.querySelector('a').href = scenario.href;
      }
    };
  }
}
