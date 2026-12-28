import '../site.js';
import './grid-scene.css';
import './grid-case.css';
import { assessGridAnswer, exploreGrid, gridCaseResults, gridCaseSource, readPrediction } from '../content/grid-case.js';
import { gridCaseCopy } from '../content/grid-case-copy.js';
import { renderGridCopy } from './grid-options.js';

const find = selector => document.querySelector(selector);
const params = new URLSearchParams(location.search);
const practice = find('[data-stage="practice"]');
const transfer = find('[data-stage="transfer"]');
const chart = find('.case-chart');
const scale = find('.case-scale');
const slider = scale.querySelector('[type=range]');
const amount = scale.querySelector('[type=number]');
const reset = find('.case-reset');
const next = find('.case-next');
const maxGrams = Math.max(...exploreGrid(2).map(result => result.grams));
let revealed = false;
let checked = false;
let copy;
let format;

find('[data-case-source]').href = gridCaseSource;
practice.hidden = false;
const prediction = readPrediction(params.get('prediction'));
if (prediction) practice.elements.practice.value = prediction;

function showResults(results) {
  find('#chart-title').textContent = copy.emissions;
  for (const { id, energy, factor, grams } of results) {
    const row = find('[data-location="' + id + '"]');
    row.querySelector('[data-value]').textContent = format(grams) + ' g CO₂e';
    row.querySelector('.case-track span').style.inlineSize = (grams / maxGrams * 100) + '%';
    const calculation = row.querySelector('[data-factor]');
    calculation.textContent = format(energy) + ' kWh × ' + format(factor) + ' g CO₂e/kWh';
    calculation.hidden = false;
  }
  find('.case-chart-note').hidden = false;
}

function summary(results) {
  return results.map(({ id, grams }) => copy[id] + ' ' + format(grams) + ' g CO₂e').join(' · ');
}

function updateEnergy(announce = false) {
  const results = exploreGrid(amount.valueAsNumber);
  scale.querySelector('[role=alert]').hidden = Boolean(results);
  chart.querySelectorAll('.case-row, .case-chart-note').forEach(node => { node.hidden = !results; });
  if (!results) return;
  slider.value = amount.value;
  showResults(results);
  if (announce) find('[data-feedback="scale"]').textContent = summary(results);
}

function updateTransfer() {
  const correct = assessGridAnswer('transfer', transfer.elements.transfer.value);
  next.hidden = !checked || !correct;
  find('[data-feedback="transfer"]').textContent = !checked ? '' : correct
    ? summary(gridCaseResults(.5, 1)) + '. ' + copy.correct : copy.incorrect;
}

function render() {
  const locale = document.documentElement.lang;
  copy = gridCaseCopy[locale];
  format = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format;
  renderGridCopy(find('.case-shell'));
  document.title = copy.title + ' — TraCkO₂';
  document.querySelectorAll('[data-label]').forEach(node => node.setAttribute('aria-label', copy[node.dataset.label]));
  document.querySelectorAll('[data-local-route]').forEach(link => {
    const url = new URL(link.href);
    url.searchParams.set('lang', locale);
    if (link.matches('.case-back') && params.has('course-query')) url.searchParams.set('course-query', params.get('course-query'));
    link.href = url.href;
  });
  find('.grid-scene').hidden = revealed;
  chart.hidden = reset.hidden = transfer.hidden = find('.case-transfer').hidden = !revealed;
  find('[data-feedback="scale"]').textContent = '';
  if (revealed) {
    updateEnergy();
    find('[data-feedback="practice"]').textContent = assessGridAnswer('practice', practice.elements.practice.value)
      ? copy.matched : copy.missed;
  }
  updateTransfer();
}

slider.addEventListener('input', () => { amount.value = slider.value; updateEnergy(); });
amount.addEventListener('input', () => updateEnergy());
scale.addEventListener('change', () => updateEnergy(true));
practice.addEventListener('submit', event => {
  event.preventDefault();
  amount.value = '1';
  revealed = true;
  checked = false;
  transfer.reset();
  render();
  slider.focus();
});
practice.addEventListener('change', () => {
  if (revealed) { revealed = checked = false; render(); }
});
transfer.addEventListener('change', () => { checked = false; updateTransfer(); });
transfer.addEventListener('submit', event => {
  event.preventDefault();
  checked = true;
  updateTransfer();
});
reset.addEventListener('click', () => {
  practice.reset();
  transfer.reset();
  revealed = checked = false;
  const url = new URL(location.href);
  url.searchParams.delete('prediction');
  history.replaceState(history.state, '', url);
  render();
  practice.querySelector('input').focus();
});
document.addEventListener('tracko2:locale', render);
render();
