import {checkPrompt} from './prompt-practice.js';

function selectedOptions(form) {
  return [...form.querySelectorAll('input:checked')];
}

function updateCheck(form, checked = false) {
  const selected = selectedOptions(form);
  const preview = form.querySelector('[data-built-prompt]');
  if (preview) preview.textContent = selected.map(input => input.nextElementSibling.textContent).join(' ');
  const feedback = form.querySelector('[data-lesson-feedback]');
  if (!checked) {
    feedback.textContent = '';
    delete form.dataset.answered;
    return;
  }
  const expected = JSON.parse(form.dataset.lessonCheck);
  const correct = selected.length === expected.length && selected.every(input => expected.includes(Number(input.value)));
  form.dataset.answered = correct ? 'correct' : 'retry';
  feedback.textContent = correct ? feedback.dataset.success : feedback.dataset.retry;
}

function updateGrid(select, announce = true) {
  const grid = select.closest('[data-chart-scale]');
  const format = new Intl.NumberFormat(select.closest('[lang]').lang, { maximumFractionDigits: 3 });
  const values = JSON.parse(select.value);
  const bars = grid.querySelectorAll('[data-chart-bar]');
  const labels = grid.querySelectorAll('[data-chart-value]');
  values.forEach((value, index) => {
    labels[index].textContent = format.format(value) + ' g CO₂e';
    bars[index].style.width = (value / Number(grid.dataset.chartScale) * 100) + '%';
  });
  if (announce) grid.querySelector('[data-chart-status]').textContent =
    [...labels].map(label => label.previousElementSibling.textContent + ' ' + label.textContent).join(' · ');
}

export function initCourseActivities(reader) {
  for(const form of reader.querySelectorAll('[data-playground]')){
    const hints=JSON.parse(form.dataset.hints);
    form.addEventListener('change',event=>{
      for(const peer of reader.querySelectorAll('[data-playground]')){
        if(peer.dataset.playground!==form.dataset.playground)continue;
        peer.querySelector('input[value="'+event.target.value+'"]').checked=event.target.checked;
        peer.querySelector('output').textContent=selectedOptions(peer).map(input=>input.nextElementSibling.textContent).join(' ');
        peer.querySelector('[data-lesson-feedback]').textContent='';
        peer.querySelector('[data-sample]').hidden=true;
        delete peer.dataset.answered;
      }
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const result=checkPrompt(form.dataset.playground,selectedOptions(form).map(input=>input.value));
      form.dataset.answered=result==='passed'?'correct':'retry';
      form.querySelector('[data-lesson-feedback]').textContent=hints[result];
      form.querySelector('[data-sample]').hidden=result!=='passed';
    });
  }
  for(const form of reader.querySelectorAll('[data-decision]')){
    const feedback=form.querySelector('[data-lesson-feedback]');
    form.addEventListener('change',event=>{
      for(const other of reader.querySelectorAll('[data-decision]')){
        if(other.dataset.decision!==form.dataset.decision)continue;
        other.elements.namedItem(event.target.name).value=event.target.value;
        other.querySelector('[data-lesson-feedback]').textContent='';
        delete other.dataset.answered;
      }
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const issue=Array.from(form.querySelectorAll('select')).find(select=>select.selectedOptions[0].dataset.hint);
      form.dataset.answered=issue?'retry':'correct';
      feedback.textContent=issue?issue.selectedOptions[0].dataset.hint:feedback.dataset.success;
      issue?.focus();
    });
  }
  reader.querySelectorAll('[data-lesson-check]').forEach(form => {
    updateCheck(form);
    form.addEventListener('change', () => updateCheck(form));
    form.addEventListener('submit', event => {
      event.preventDefault();
      updateCheck(form, true);
    });
  });
  reader.querySelectorAll('[data-grid-scenario]').forEach(select => select.addEventListener('change', () => updateGrid(select)));

  return (previous, current) => {
    if (previous === current) return;
    const oldForms = new Map([...previous.querySelectorAll('[data-lesson-key]')].map(form => [form.dataset.lessonKey, form]));
    for (const form of current.querySelectorAll('[data-lesson-key]')) {
      const oldForm = oldForms.get(form.dataset.lessonKey);
      if (!oldForm) continue;
      const selected = selectedOptions(oldForm).map(input => input.value);
      form.querySelectorAll('input').forEach(input => { input.checked = selected.includes(input.value); });
      updateCheck(form, Boolean(oldForm.dataset.answered));
    }
    const fromGrid = previous.querySelector('[data-grid-scenario]');
    const toGrid = current.querySelector('[data-grid-scenario]');
    if (fromGrid && toGrid) {
      toGrid.closest('details').open = fromGrid.closest('details').open;
      toGrid.selectedIndex = fromGrid.selectedIndex;
      updateGrid(toGrid, false);
    }
  };
}
