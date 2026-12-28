// Vite supplies these attributes from the same server-rendered shadcn
// components used by the page templates. No client React root is needed.

export function applyControl(node, name = node.localName) {
  const attrs = import.meta.env.TRACKO2_UI[name];
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'class') node.classList.add(...value.split(/\s+/));
    else node.setAttribute(key, value);
  }
  return node;
}

export function createControl(tag, name = tag) {
  return applyControl(document.createElement(tag), name);
}

export function renderControls(root) {
  for (const node of root.querySelectorAll('button,input:not([type=hidden]),select,label,fieldset,legend,summary,progress,table,tr,th,td')) {
    if (node.hasAttribute('data-slot')) continue;
    const name = node.matches('input[type=radio],input[type=checkbox]') ? 'selection'
      : node.matches('input[type=range]') ? 'range'
      : node.matches('[data-close]') ? 'ghost' : node.matches('[data-path]') ? 'choice' : node.localName;
    applyControl(node, name);
  }
}
