import {setupImageTrials} from '../features/image-trial.js';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-700.css';
import '../styles/interface.css';
import './course-reader.css';
import './foundations.css';
import {initCourseActivities} from '../features/course-activities.js';
import {setupExamples} from '../features/foundation-examples.js';
import {setupJournal} from '../features/habit-journal.js';
import {setupInfrastructure} from '../features/infrastructure.js';
import lab from '../content/education/inside-data-center/lesson.json' with {type:'json'};

const root=document.querySelector('[data-course-id]');
const views=[...root.querySelectorAll('[data-course-language]')];
const tabs=root.querySelectorAll('[data-course-switch]');
const url=new URL(location.href);
let view=views.find(v=>v.lang===url.searchParams.get('lang'))??views[0];
const chapters=[...view.querySelectorAll('[data-chapter]')].map(s=>s.dataset.chapter);
const challenge=chapters.at(-1);
const lessons=chapters.slice(0,-1);
const storage='tracko2:'+root.dataset.courseId+':v1';
const hasLab=lessons.includes('pusat-data');
const earned=new Set();
let position,plan,temporary=false;
try{
  const saved=JSON.parse(localStorage.getItem(storage));
  if(chapters.includes(saved?.position))position=saved.position;
  if(Array.isArray(saved?.plan))plan=saved.plan;
  for(const id of saved?.completed??[]) if(chapters.includes(id))earned.add(id);
}catch{temporary=true;}
const labels={
  id:['Lencana lokal','Dasar AI','Progres hanya tersimpan selama sesi ini','Lencana diperoleh','Tantangan selesai'],
  en:['Local badges','AI Foundations','Progress lasts for this session only','Badge earned','Challenge complete'],
  'zh-CN':['本地徽章','AI 基础','进度仅在本次会话有效','已获得徽章','挑战完成'],
};
if(root.dataset.courseId!=='memahami-ai'){
  for(const item of views)labels[item.lang][1]=item.querySelector('h1').textContent;
}
function refreshLab(){
  if(!hasLab)return;
  try{
    if(Number(localStorage.getItem('tracko2:'+lab.id+':v'+lab.version+':'+lab.badge))>0){
      earned.add('pusat-data');
    }
  }catch{temporary=true;}
}
function save(){
  try{localStorage.setItem(storage,JSON.stringify({position,completed:[...earned],plan}));}
  catch{temporary=true;}
}
function progress(){
  const [badges,course,warning,award,passed]=labels[view.lang];
  const complete=earned.size===chapters.length;
  const n=lessons.filter(id=>earned.has(id)).length;
  view.querySelector('[data-earned]').textContent=[badges+' · '+n+'/'+lessons.length,complete?course:earned.has(challenge)?passed:'',temporary?warning:''].filter(Boolean).join(' · ');
  for(const link of view.querySelectorAll('[data-chapter-link]')){
    const id=link.dataset.chapterLink;
    link.toggleAttribute('data-earned-lesson',earned.has(id));
    if(earned.has(id))link.setAttribute('aria-label',link.textContent+' · '+(id===challenge?passed:award));
    if(id===position)link.setAttribute('aria-current','step');
    else link.removeAttribute('aria-current');
  }
}
function show(focus){
  const hash=location.hash.slice(1).replace(/-(en|zh-CN)$/,'');
  const current=chapters.includes(hash)?hash:null;
  if(current){position=current;save();}
  for(const item of views)item.hidden=item!==view;
  for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.courseSwitch===view.lang));
  document.documentElement.lang=view.lang;
  document.title=view.querySelector('h1').textContent+' — TraCkO₂';
  view.querySelector('.course-heading').hidden=Boolean(current);
  view.querySelector('article').hidden=!current;
  view.querySelector('.course-chapters').open=!current || !matchMedia('(max-width:44rem)').matches;
  for(const item of view.querySelectorAll('[data-chapter]'))item.hidden=item.dataset.chapter!==current;
  const back=new URL('./edukasi.html',location.href);
  back.searchParams.set('lang',view.lang);
  if(url.searchParams.has('course-query'))back.searchParams.set('course-query',url.searchParams.get('course-query'));
  back.hash='course';
  view.querySelector('[data-course-back]').href=back.href;
  if(position){
    const start=view.querySelector('[data-course-start]');
    start.href=view.querySelector('[data-chapter-link="'+position+'"]').href;
    start.textContent=start.dataset.courseResume;
  }
  progress();
  if(focus && current)view.querySelector('[data-chapter]:not([hidden])').focus({preventScroll:true});
  window.scrollTo(0,0);
}
const transfer=initCourseActivities(root);
const planSelector='[data-decision="habit-plan"],[data-decision="school-plan"]';
if(plan)for(const form of root.querySelectorAll(planSelector)){
  form.querySelectorAll('select').forEach((field,i)=>field.value=plan[i]??'');
}
setupExamples(root);
setupImageTrials(root);
if(root.querySelector('[data-journal]'))setupJournal(root);
if(root.querySelector('[data-experiment]'))setupInfrastructure(root);
root.addEventListener('submit',event=>{
  const form=event.target;
  if(form.dataset.answered!=='correct')return;
  const id=form.closest('[data-chapter]').dataset.chapter;
  if(form.matches(planSelector))plan=Array.from(form.querySelectorAll('select'),field=>field.value);
  earned.add(id);
  save();
  progress();
  const [,course,,award,passed]=labels[view.lang];
  const title=form.closest('[data-chapter]').querySelector('h2').textContent;
  const message=id===challenge?passed:award+' · '+title;
  form.querySelector('[data-lesson-feedback]').textContent+=' '+message+(earned.size===chapters.length?' · '+course:'');
});
root.querySelector('.course-languages').hidden=false;
for(const tab of tabs)tab.onclick=()=>{
  const previous=view;
  view=views.find(v=>v.lang===tab.dataset.courseSwitch);
  if(previous===view)return;
  transfer(previous,view);
  const target=new URL(location.href);
  target.searchParams.set('lang',view.lang);
  if(target.hash && position)target.hash=view.querySelector('[data-chapter-link="'+position+'"]').hash;
  history.replaceState(null,'',target);
  show(false);
};
window.addEventListener('hashchange',()=>show(true));
window.addEventListener('pageshow',()=>{refreshLab();progress();});
refreshLab();
show(false);
document.dispatchEvent(new Event('tracko2:ready'));
import {setupNarration} from '../features/narration.js';
setupNarration(root);
