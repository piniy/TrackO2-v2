import Alpine from 'alpinejs';
import { gridCaseCopy } from '../content/grid-case-copy.js';

Alpine.data('gridOptions', () => ({ gridNames: gridCaseCopy }));

export function renderGridCopy(root) {
  const copy = gridCaseCopy[document.documentElement.lang] ?? gridCaseCopy.id;
  root.querySelectorAll('[data-copy]').forEach(node => { node.textContent = copy[node.dataset.copy]; });
}
