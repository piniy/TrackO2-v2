import { createControl, renderControls } from '../lib/controls.js';
import {learningPath} from '../content/courses.js';
import {topics,copy} from '../content/path.js';
import {keys,answers,statusOf,passed} from '../features/path.js';
import './path.css';

const home=document.querySelector('#path-home');
const dialog=document.querySelector('#path-dialog');
const cache=new Map();
let temporary=false;
function read(k){
  if(cache.has(k))return cache.get(k);
  try{return localStorage.getItem(k)}catch{temporary=true}
}
function save(id,values){
  const k='tracko2:'+id+':v1',data=JSON.stringify(values);
  try{localStorage.setItem(k,data)}catch{temporary=true;cache.set(k,data)}
}
const langs=['id','en','zh-CN'];
const tr=(...options)=>options[Math.max(0,langs.indexOf(document.documentElement.lang))];
const lang=()=>tr(...langs);
const cert=()=>tr('Sertifikat penyelesaian','Certificate of completion','结业证书');
const close=()=>tr('Tutup','Close','关闭');
const warning=()=>temporary?tr('Penyimpanan tidak tersedia. Progres baru hanya di halaman ini.','Storage unavailable. New progress lasts on this page only.','存储不可用。新进度仅限本页。'):'';
const names={campaign:'Sustainable AI Final Challenge',essentials:'Essentials Learning Path'};
function render(){
  const s=statusOf(read);
  const n=s.courses.flat().filter(Boolean).length;
  const next=s.courses.findIndex(row=>row.includes(false));
  const c=learningPath[next];
  const step=c?.chapters[s.courses[next].indexOf(false)];
  const card=id=>{
    const count=answers(read,id).filter((a,i)=>a===keys[id][i]).length;
    return `<button data-path="${id}"><strong>${names[id]}</strong><span>${id==='campaign'?tr('Kampanye sekolah','School campaign','校园宣传'):'20–30 min'} · ${count}/${keys[id].length}</span></button>`;
  };
  home.innerHTML=`<div class="path-main"><h1>Sustainable AI</h1>
    <p>${n}/59 ${tr('pelajaran dan tantangan course','lessons and course challenges','课程单元和挑战')}</p>
    <progress max="59" value="${n}" aria-label="Sustainable AI"></progress>
    ${step?`<a href="./${c.route}.html?lang=${lang()}#${step.id}">${tr('Pelajari','Study','学习')} · ${tr(...step.title)}</a>`:''}
    <p>${s.certificate?`<button data-print>${cert()}</button>`:tr('Selesaikan 7 course dan Final Challenge untuk mendapat sertifikat di perangkat ini.','Complete all 7 courses and the Final Challenge for a certificate on this device.','完成7门课程和最终挑战即可在本设备获得证书。')}</p></div>
    <div class="path-options">${card('essentials')}${card('campaign')}${warning()}</div>
    <nav class="path-flow" aria-label="${tr('Materi belajar','Learning resources','学习资源')}">
      <a href="#course-title">${tr('Course','Courses','课程')}</a>
      <a href="#explore">${tr('Cara kerja AI','How AI works','AI 如何运作')}</a>
      <a href="#labs">${tr('Eksperimen','Experiments','实验')}</a>
      <a href="#library">${tr('Pustaka','Library','资源库')}</a>
      <a href="#calculations">CarbsCulator</a>    </nav>`;
  renderControls(home);
  document.querySelectorAll('.featured-course').forEach((a,i)=>{
    if(!s.courses[i])return;
    a.dataset.order=String(i+1).padStart(2,'0');
    let meter=a.querySelector('progress');
    if(!meter){meter=createControl('progress');a.append(meter)}
    meter.max=s.courses[i].length;
    meter.value=s.courses[i].filter(Boolean).length;
    meter.setAttribute('aria-label',a.querySelector('strong').textContent);
  });
}
function openPath(id){
  const draft=id+'-draft';
  const values=answers(read,id);
  try{
    const saved=JSON.parse(read('tracko2:'+draft+':v1'));
    if(Array.isArray(saved))saved.forEach((x,i)=>{if(x===0||x===1)values[i]=x});
  }catch{}
  const items=copy[lang()];
  const short=id==='essentials';
  dialog.innerHTML=`<form><button type="button" data-close>${close()}</button><h2>${names[id]}</h2>
    ${short?'':'<p>'+items[0]+'</p>'}
    ${keys[id].map((key,i)=>{
      const [question,a,b]=items[i+(short?6:1)].split('|');
      const [course,index]=topics[i];
      const c=learningPath[course-1],chapter=c.chapters[index-1];
      return `<fieldset><legend>${i+1}. ${question}</legend>
      ${short?`<a href="./${c.route}.html?lang=${lang()}#${chapter.id}">${course}.${index} · ${tr(...chapter.title)}</a>`:''}
      ${[a,b].map((option,x)=>`<label><input type="radio" name="q${i}" value="${x}" ${values[i]===x?'checked':''} required> ${option}</label>`).join('')}
      <output></output></fieldset>`;
    }).join('')}
    <button>${tr('Periksa jawaban','Check answers','检查答案')}</button><p role="status"></p></form>`;
  renderControls(dialog);
  const form=dialog.querySelector('form');
  form.querySelector('[data-close]').onclick=()=>dialog.close();
  form.onchange=()=>{
    const data=new FormData(form);
    save(draft,keys[id].map((_,i)=>data.has('q'+i)?Number(data.get('q'+i)):null));
  };
  form.onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(form);
    const result=keys[id].map((key,i)=>{
      const x=Number(data.get('q'+i));
      form.querySelectorAll('output')[i].textContent=(x===key?'✓ ':tr('Coba lagi. ','Try again. ','请重试。'))+items[i+(short?6:1)].split('|')[3];
      return x;
    });
    if(!passed(id,answers(read,id)))save(id,result);
    render();
    const wrong=result.findIndex((x,i)=>x!==keys[id][i]);
    form.querySelector('[role=status]').textContent=(wrong<0?tr('Selesai','Complete','完成')+' · '+names[id]:tr('Periksa nomor ','Review question ','请检查第 ')+(wrong+1))+' '+warning();
    if(wrong>=0)form.querySelector('[name=q'+wrong+']:checked').focus();
  };
  dialog.showModal();
}
home.onclick=e=>{
  const id=e.target.closest('[data-path]')?.dataset.path;
  if(id)return openPath(id);
  if(!e.target.matches('[data-print]')||!statusOf(read).certificate)return;
  dialog.innerHTML=`<button data-close>${close()}</button><section class="diploma"><strong>TraCkO₂</strong><h2>${cert()}</h2>
    <input maxlength="48" placeholder="${tr('Nama','Name','姓名')}" aria-label="${tr('Nama','Name','姓名')}"><div></div>
    <p>${tr('Telah menyelesaikan 7 course dan tantangan akhir','Completed 7 courses and the final challenge','已完成7门课程和最终挑战')}</p><h2>Sustainable AI</h2>
    <small>${tr('Catatan lokal · Dicetak','Local record · Printed','本地记录 · 打印日期')} ${new Date().toLocaleDateString(lang())}</small></section>
    <button data-paper>${tr('Cetak / Simpan PDF','Print / Save PDF','打印 / 保存 PDF')}</button>`;
  renderControls(dialog);
  dialog.querySelector('[data-close]').onclick=()=>dialog.close();
  const input=dialog.querySelector('input');
  input.oninput=()=>input.nextElementSibling.textContent=input.value;
  dialog.querySelector('[data-paper]').onclick=()=>window.print();
  dialog.showModal();
};
dialog.onclose=()=>home.querySelector('button')?.focus();
window.addEventListener('pageshow',render);
window.addEventListener('storage',render);
document.addEventListener('tracko2:locale',render);
render();
