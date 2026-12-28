import { createControl, renderControls } from '../lib/controls.js';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-700.css';
import '../styles/interface.css';
import './data-center.css';
import {scene, points} from './data-center-scene.js';
import {assess, award, power, compareLoad, readyToDiagnose} from '../features/data-center.js';
import lesson from '../content/education/inside-data-center/lesson.json' with {type:'json'};
import {copy} from '../content/education/inside-data-center/copy.js';

const el = id => document.getElementById(id);
const url = new URL(location.href);
let lang = ['en','zh-CN'].includes(url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'id';
const key = 'tracko2:'+lesson.id+':v'+lesson.version;
let step=0, earned=null, variant=0, answer={}, part=0, layer=0, load=25;
let t, parts, detail, diagnosing=false;
const activity=el('activity'), feedback=el('feedback');
function save(){
  try { localStorage.setItem(key,JSON.stringify({step,variant,answer,load,diagnosing}));
    if(earned) localStorage.setItem(key+':'+lesson.badge,String(earned));
  } catch { el('warning').textContent=t.error; }
}
try {
  const state=JSON.parse(localStorage.getItem(key)) || {};
  if(lesson.sections[state.step] && Number.isInteger(state.step)) step=state.step;
  if(state.variant===1) variant=1;
  if(state.answer && typeof state.answer==='object') answer=state.answer;
  diagnosing=step===5 && state.diagnosing===true && readyToDiagnose(answer);
  if(Number.isFinite(state.load) && state.load>=0 && state.load<=100) load=state.load;
  earned=Number(localStorage.getItem(key+':'+lesson.badge)) || null;
} catch { el('warning').textContent=copy(lang).error; }
function button(text,fn,parent=activity){
  const b=createControl('button', 'choice');
  b.textContent=text;
  b.onclick=fn;
  parent.append(b);
  return b;
}
function draw(){
  el('scene').innerHTML=scene(load,step===3?layer:-1,step===2?part:-1,parts.join(', '));
  if(step===2) points.forEach(([x,y],i)=>{
    const spot=button('',()=>activity.querySelectorAll('button')[i].click(),el('scene'));
    spot.classList.add('hotspot');
    spot.style.left=x/640*100+'%';
    spot.style.top=y/466*100+'%';
    spot.setAttribute('aria-label',parts[i]);
    spot.tabIndex=-1; // The adjacent numbered controls are the keyboard equivalent.
  });
}
function choose(names,selected,action,parent=activity){
  const group=document.createElement('div');
  parent.append(group);
  names.forEach((name,i)=>{
    const b=button(name,()=>{
      for(const item of group.children) item.setAttribute('aria-pressed',String(item===b));
      action(i);
    },group);
    b.setAttribute('aria-pressed',String(i===selected));
  });
}
function observe(){
  const slot=document.querySelector('article:not([hidden]) [data-video-slot]');
  const {id,start,end}=lesson.video;
  const b=button(t.watch+' · 01:51–02:26',()=>{
    const frame=document.createElement('iframe');
    frame.title='Google Cloud Tech';
    frame.src='https://www.youtube-nocookie.com/embed/'+id+'?start='+start+'&end='+end;
    frame.allowFullscreen=true;
    b.replaceWith(frame);
  },slot);
  activity.insertAdjacentHTML('beforeend','<a href="https://www.youtube.com/watch?v='+id+'&t='+start+'s">Google Cloud Tech</a> · <a href="https://datacenters.google/discovering-data-centers/how-does-google-design-its-data-centers/">'+t.source+'</a>');
}
function operate(){
  activity.innerHTML=`<label for="load">${t.load} <output for="load"></output></label>
    <input id="load" type="range" min="0" max="100" step="5">
    <table aria-live="polite"><thead><tr><th scope="col">kW</th><th scope="col">${t.change}</th><th scope="col" id="current-load"></th></tr></thead><tbody></tbody></table>
    <details><summary>${t.calculation}</summary><p>${t.model}</p></details>
    <details id="practice"><summary>${t.practice}</summary><p>${t.try}</p><div role="status"></div></details>`;
  renderControls(activity);
  const input=activity.querySelector('input');
  const format=new Intl.NumberFormat(lang,{maximumFractionDigits:1});
  const delta=new Intl.NumberFormat(lang,{signDisplay:'exceptZero',maximumFractionDigits:1});
  input.value=load;
  input.oninput=()=>{
    load=input.valueAsNumber;
    const values=power(load);
    const changes=compareLoad(load);
    const names=t.watts.split(';');
    activity.querySelector('output').textContent=load+'%';
    el('current-load').textContent=load+'%';
    activity.querySelector('tbody').innerHTML=
      ['compute','cooling','other','total'].map((key,i)=>
        `<tr><th scope="row">${names[i]}</th><td>${delta.format(changes[key]??0)}</td><td>${format.format(values[key])}</td></tr>`).join('');
    renderControls(activity.querySelector('tbody'));
    save();
  };
  input.oninput();
  const practice=el('practice');
  choose([parts[3],parts[4]],-1,i=>practice.querySelector('[role=status]').textContent=(i?'✓ ':t.retry+' · ')+detail[i+3],practice);
  practice.append(practice.querySelector('[role=status]'));
}
const systems=['server','power','network','cooling'];
function mission(){
  function field(id,name,keys,names){
    const label=createControl('label');
    label.textContent=name;
    const select=createControl('select');
    select.id=id;
    select.add(new Option('—',''));
    keys.forEach((v,i)=>select.add(new Option(names[i],v)));
    select.value=answer[id] || '';
    select.onchange=()=>{answer[id]=select.value; feedback.textContent=''; save();};
    label.append(select);
    activity.append(label);
  }
  const names=[parts[1],parts[0],parts[3],parts[4]];
  if(!diagnosing){
    systems.forEach((id,i)=>field(id,names[i],['heat','compute','connect','supply'],t.jobs.split(';')));
    return;
  }
  activity.insertAdjacentHTML('beforeend','<p>'+t.cases.split(';')[variant]+'</p>');
  field('fault',t.fault,systems,names);
  field('evidence',t.evidence,['capacity','link','temperature'],t.clues.split(';'));
  button(t.another,()=>{variant=1-variant; delete answer.fault; delete answer.evidence; render(); save();});
}
function profile(celebrate=false){
  el('collection').innerHTML=earned?
    '<div class="medal" aria-hidden="true">✦</div><h2>'+t.badge+'</h2><p>'+t.done+'</p><p>'+new Date(earned).toLocaleDateString(lang)+'</p>':'<p>'+t.empty+'</p>';
  el('collection').insertAdjacentHTML('beforeend','<small>'+t.local+'</small>');
  if(earned){
    const medal=el('collection').querySelector('.medal');
    medal.innerHTML=scene(100,-1,-1,t.badge);
    medal.classList.toggle('celebrate',celebrate);
  }
  el('collection').append(el('warning').textContent);
  el('collection').parentElement.showModal();
}
function go(i,diagnosis=false){
  diagnosing=diagnosis;
  step=i; render(); save();
  const heading=document.querySelector('article:not([hidden]) section:not([hidden]) h2');
  heading.tabIndex=-1; heading.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function render(){
  t=copy(lang); parts=t.parts.split(';'); detail=t.detail.split(';');
  document.documentElement.lang=lang;
  el('locale').value=lang;
  if(url.searchParams.get('from')==='infrastructure'){
    el('return').href='./course-infrastruktur-ai.html?lang='+lang+'#pusat-data'+(lang==='id'?'':'-'+lang);
    el('return').textContent='← '+({id:'Infrastruktur AI',en:'AI infrastructure','zh-CN':'AI 基础设施'})[lang];
  }else el('return').href='./edukasi.html?lang='+lang+'#course';
  document.querySelectorAll('article').forEach(a=>{
    a.hidden=a.lang!==lang;
    if(!a.hidden) document.title=a.querySelector('h2').textContent+' · TraCkO₂';
    a.querySelectorAll('section').forEach((s,i)=>s.hidden=i!==step);
    a.querySelector('[data-step="mission"] p').hidden=diagnosing;
    const title=a.querySelector('[data-step="mission"] h2');
    title.dataset.original??=title.textContent;
    title.textContent=diagnosing?t.diagnose:title.dataset.original;
  });
  const nav=document.querySelector('nav');
  nav.replaceChildren();
  t.nav.split(';').forEach((name,i)=>{
    const b=button(name,()=>go(i),nav);
    if(i===step)b.setAttribute('aria-current','step');
  });
  const diagram=step===2 || step===3;
  el('scene').hidden=!diagram;
  document.querySelector('.layout').dataset.mode=diagram?'diagram':step===1?'video':'reading';
  el('prev').textContent=t.back;
  el('prev').disabled=!step;
  el('next').textContent=step===5 && diagnosing?t.check:t.next+' →';
  el('profile').textContent=t.profile+(earned?' · 1':'');
  el('close').textContent=t.close;
  feedback.textContent='';
  activity.replaceChildren();
  document.querySelectorAll('[data-video-slot]').forEach(slot=>slot.replaceChildren());
  if(diagram)draw();
  if(step===0)choose([parts[0],parts[3],parts[4]],-1,i=>feedback.textContent=detail[[0,3,4][i]]+' '+(i===1?'':detail[3]));
  if(step===1)observe();
  if(step===2){
    choose(parts.map((p,i)=>(i+1)+' · '+p),part,i=>{part=i; draw(); feedback.textContent=detail[i];});
    feedback.textContent=detail[part];
  }
  if(step===3){
    const show=()=>{feedback.textContent=t.trace.split(';')[layer];draw();};
    choose(t.paths.split(';'),layer,i=>{layer=i;show();});
    show();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      button(el('scene').classList.contains('paused')?t.play:t.pause,e=>e.target.textContent=el('scene').classList.toggle('paused')?t.play:t.pause);
  }
  if(step===4)operate();
  if(step===5)mission();
}
el('locale').onchange=e=>{
  lang=e.target.value;
  url.searchParams.set('lang',lang);
  history.replaceState(null,'',url);
  render();
};
el('profile').onclick=()=>profile();
el('prev').onclick=()=>go(diagnosing?5:step-1);
el('next').onclick=()=>{
  if(step<5)return go(step+1);
  if(!diagnosing && readyToDiagnose(answer))return go(5,true);
  const error=assess(answer,variant);
  if(error){
    el(error).focus();
    feedback.textContent=t.retry+' · '+(systems.includes(error)?detail[[1,0,3,4][systems.indexOf(error)]]:t.hint);
    return;
  }
  const first=!earned;
  earned=award(earned,answer,variant,Date.now());
  save();
  render();
  profile(first);
};
render();
document.dispatchEvent(new Event('tracko2:ready'));
