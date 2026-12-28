import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

test('shadcn renders static and Alpine controls without dropping bindings', async t => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false }, optimizeDeps: { noDiscovery: true } });
  t.after(() => server.close());
  const html = await server.transformIndexHtml('/home.html', `<html><head></head><body>
    <template x-for="item in list"><button class="button" @click="choose(item)" :disabled="busy">OK</button></template>
    <input type="number" min="1" x-model="amount"><select name="unit"><option>Wh</option></select>
    <a class="button button-quiet" href="#next">Next</a><article class="research-card">Source</article>
    </body></html>`);
  for (const slot of ['button','input','native-select','card']) assert.ok(html.includes('data-slot="'+slot+'"'), slot);
  for (const attr of ['@click="choose(item)"', ':disabled="busy"', 'x-model="amount"', 'href="#next"', 'data-variant="outline"', 'min="1"']) assert.ok(html.includes(attr), attr);
});

test('production routes use shared controls, including inside inert templates', async () => {
  const { build } = await import('vite');
  const { parse } = await import('parse5');
  const { output } = await build({ logLevel: 'error', build: { write: false } });
  const pages = output.filter(item => item.fileName.endsWith('.html'));
  assert.ok(pages.length >= 30);
  const slots = {
    button: 'button', input: 'input', select: 'native-select', label: 'label',
    fieldset: 'field-set', legend: 'field-legend', summary: 'accordion-trigger',
    table: 'table', dialog: 'dialog-content',
  };
  for (const page of pages) {
    function visit(node) {
      const slot = slots[node.tagName];
      if (slot) {
        const attrs = Object.fromEntries(node.attrs.map(({ name, value }) => [name, value]));
        if (attrs.type !== 'hidden') {
          assert.equal(attrs['data-slot'], slot, page.fileName + ' ' + node.tagName);
          assert.ok(attrs.class?.length);
        }
      }
      for (const child of node.childNodes || []) visit(child);
      if (node.content) visit(node.content);
    }
    visit(parse(page.source));
  }
});
