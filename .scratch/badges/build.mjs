// Inlines the Lucide icons (ISC) used by the prototype: node .scratch/badges/build.mjs
import {readFileSync,writeFileSync} from 'node:fs';
const here=new URL('.',import.meta.url),icons={};
for(const n of ['brain-circuit','server','footprints','compass','puzzle','sprout','sun','cpu','search-check','zap','pencil-line','earth']){
  let node;
  node=(await import(new URL(`../../node_modules/lucide-react/dist/esm/icons/${n}.mjs`,here))).__iconData?.node;
  if(!node)throw Error('Icon not found: '+n);
  icons[n]=node.map(([t,{key,...a}])=>`<${t} ${Object.entries(a).map(([k,v])=>`${k}="${v}"`).join(' ')}/>`).join('');
}
writeFileSync(new URL('index.html',here),readFileSync(new URL('template.html',here),'utf8').replace('/*ICONS*/',()=>JSON.stringify(icons)));
