import {readFileSync} from 'node:fs';
import {evaluateSync} from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import {renderToStaticMarkup} from 'react-dom/server';
import manifest from '../content/education/inside-data-center/lesson.json' with {type:'json'};

export function renderLab() {
  return ['id','en','zh-CN'].map(lang => {
    const source = readFileSync(new URL('../content/education/inside-data-center/'+lang+'.mdx', import.meta.url),'utf8');
    const Content = evaluateSync(source,runtime).default;
    const sections = [];
    function Section({id,children}) {
      sections.push(id);
      return runtime.jsx('section',{'data-step':id,hidden:true,children});
    }
    const Video = () => runtime.jsx('div',{'data-video-slot':true});
    const html = renderToStaticMarkup(runtime.jsx(Content,{components:{Section,Video}}));
    if (sections.join() !== manifest.sections.join()) throw Error('Section mismatch: '+lang);
    return '<article hidden lang="'+lang+'">'+html+'</article>';
  }).join('');
}
