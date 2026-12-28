import { Eye, EyeOff } from 'lucide-react';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { parse, parseFragment } from 'parse5';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { NativeSelect } from '../components/ui/native-select.jsx';
import { Card } from '../components/ui/card.jsx';
import { Table, TableHead, TableCell, TableRow } from '../components/ui/table.jsx';
import { Label } from '../components/ui/label.jsx';

import { FieldSet, FieldLegend } from '../components/ui/field.jsx';
import { NativeSummary } from '../components/ui/accordion.jsx';
import { NativeDialog } from '../components/ui/dialog.jsx';
import { NativeProgress } from '../components/ui/progress.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Alert } from '../components/ui/alert.jsx';

// Render each shell once. Keep source tags, children and Alpine expressions
// intact, including template contents that React cannot serialize directly.
function shell(Component, props = {}) {
  const markup = renderToStaticMarkup(createElement(Component, props));
  const root = parseFragment(markup).childNodes[0];
  const node = Component === NativeSelect || Component === Table
    ? root.childNodes.find(child => child.tagName === 'select' || child.tagName === 'table')
    : root;
  return Object.fromEntries(node.attrs.map(a => [a.name, a.value]));
}

const buttons = Object.fromEntries(['default','outline','ghost','link'].map(variant =>
  [variant, shell(Button, { variant, className: 'h-auto min-h-11 whitespace-normal py-2' })]));
const input = shell(Input, { className: 'min-h-11' });
const selection = shell(Input, { className: 'size-4 shrink-0 p-0 accent-primary' });
const range = shell(Input, { className: 'h-8 border-0 p-0 accent-primary' });
const badge = shell(Badge, {variant:'secondary'});
const alert = shell(Alert, {variant:'destructive'});
const fields = {
  fieldset: shell(FieldSet), legend: shell(FieldLegend),
  summary: shell(NativeSummary), dialog: shell(NativeDialog), progress: shell(NativeProgress),
};
const select = shell(NativeSelect);
const card = shell(Card);
const label = shell(Label, { className: 'block leading-normal' });
const table = { table: shell(Table), th: shell(TableHead), td: shell(TableCell), tr: shell(TableRow) };

export const dynamicControls = {
  button: buttons.default, ghost: buttons.ghost, choice: buttons.outline,
  input, select, label, selection, range, ...fields, ...table,
};

function component(tag, attrs) {
  const classes = new Set((attrs.class || '').split(/\s+/));
  const has = (...names) => names.some(name => classes.has(name));
  if (tag === 'button' || (tag === 'a' && has('button','ui-action','lesson-next','account-signup','text-link'))) {
    if (has('button-quiet','button-outline','play-option','case-reset','simulation-reset')) return buttons.outline;
    if (has('text-link','text-button')) return buttons.link;
    if (has('ui-action','button','lesson-next','play-start','prompt-primary','account-signup') || attrs.type === 'submit') return buttons.default;
    return buttons.ghost;
  }
  if (tag === 'input' && attrs.type !== 'hidden') {
    if (attrs.type === 'range') return range;
    if (attrs.type === 'checkbox' || attrs.type === 'radio') return selection;
    return input;
  }
  if (Object.hasOwn(fields, tag)) return fields[tag];
  if (attrs.role === 'alert') return alert;
  if (has('pill','badge','hero-app-tag')) return badge;
  if (tag === 'select') return select;
  if (tag === 'label') return label;
  if (has('login-panel','research-card','reference-card','featured-course','play-game','education-resource','learning-article','education-preview-concept','home-service')) return card;
  return Object.hasOwn(table, tag) ? table[tag] : null;
}

function encode(value) {
  return value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}

export function renderUI(html) {
  if (html.includes('<!-- login:eye -->')) {
    const icon = component => renderToStaticMarkup(createElement(component, { size: 20, 'aria-hidden': true }));
    html = html.replace('<!-- login:eye -->', icon(Eye)).replace('<!-- login:eye-off -->', icon(EyeOff));
  }
  const edits = [];
  function visit(node) {
    const start = node.sourceCodeLocation?.startTag;
    if (start) {
      const attrs = Object.fromEntries(node.attrs.map(a => [a.name, a.value]));
      const ui = attrs['data-slot'] ? null : component(node.tagName, attrs);
      if (ui) {
        const { class: styles, ...data } = ui;
        const meta = Object.entries(data).filter(([name]) => !(name in attrs))
          .map(([name,value]) => ' '+name+'="'+encode(value)+'"').join('');
        const existing = start.attrs?.class;
        const offset = existing?.startOffset ?? start.startOffset + node.tagName.length + 1;
        const classes = encode([attrs.class, styles].filter(Boolean).join(' '));
        edits.push([offset, existing?.endOffset ?? offset, meta+' class="'+classes+'"']);
      }
    }
    for (const child of node.childNodes || []) visit(child);
    if (node.content) visit(node.content);
  }
  visit(parse(html, { sourceCodeLocationInfo: true }));
  let cursor = 0;
  const parts = [];
  for (const [from,to,text] of edits.sort((a,b) => a[0]-b[0])) {
    parts.push(html.slice(cursor,from), text);
    cursor = to;
  }
  return parts.join('')+html.slice(cursor);
}
