import { createControl, renderControls } from '../lib/controls.js';
const copy={
  id:['Contoh','Jurnal saya','Hari','Percobaan','Mutu','Sesuai','Belum','Sebelum','Sesudah','percobaan/tugas','sesuai','Belum ada data','Hanya di browser ini. Kosongkan kedua kolom untuk menghapus catatan hari itu.','Penyimpanan tidak tersedia. Catatan hanya bertahan selama sesi ini.','Lengkapi jumlah percobaan (bilangan bulat minimal 1) dan mutu.'],
  en:['Example','My journal','Day','Attempts','Quality','Met','Missed','Before','After','attempts/task','met','No data','This browser only. Clear both fields to remove a day.','Storage unavailable. Entries last for this session only.','Enter a positive whole number of attempts and choose a quality result.'],
  'zh-CN':['示例','我的记录','天','尝试次数','质量','达标','未达标','之前','之后','次/任务','达标','暂无数据','仅保存在本浏览器。清空两栏即可删除当天记录。','无法保存，记录仅在本次会话中有效。','请填写至少一次的整数次数，并选择质量结果。'],
};
const key='tracko2:habit-journal:v1';
const sample=[[3,1],[2,0],[4,1],[2,1],[1,1],[2,0],[1,1]];
const valid=row=>Array.isArray(row)&&Number.isSafeInteger(row[0])&&row[0]>0&&[0,1].includes(row[1]);

export function setupJournal(root){
  let personal=false,temporary=false;
  const rows=Array(7).fill(null);
  try{
    const saved=JSON.parse(localStorage.getItem(key));
    rows.forEach((_,i)=>{if(valid(saved?.[i]))rows[i]=saved[i];});
  }catch{temporary=true;}
  const boxes=[...root.querySelectorAll('[data-journal]')];
  function summarize(box){
    const lang=box.closest('[lang]').lang;
    const t=copy[lang];
    const data=personal?rows:sample;
    const summary=(group,label)=>{
      const filled=group.filter(valid);
      if(!filled.length)return label+' · '+t[11];
      const average=filled.reduce((sum,row)=>sum+row[0],0)/filled.length;
      const met=filled.filter(row=>row[1]===1).length;
      return label+' · '+average.toLocaleString(lang,{maximumFractionDigits:2})+' '+t[9]+' · '+met+'/'+filled.length+' '+t[10];
    };
    box.querySelector('output').textContent=summary(data.slice(0,3),t[7])+'\n'+summary(data.slice(3),t[8]);
    box.querySelector('small').textContent=personal?t[temporary?13:12]:'';
  }
  function render(box){
    const t=copy[box.closest('[lang]').lang];
    box.innerHTML='<div></div><table><thead><tr><th>'+t[2]+'</th><th>'+t[3]+'</th><th>'+t[4]+'</th></tr></thead><tbody></tbody></table><output></output><small></small>';
    for(const mode of [false,true]){
      const button=createControl('button', 'choice');
      button.textContent=t[Number(mode)];
      button.setAttribute('aria-pressed',String(mode===personal));
      button.onclick=()=>{
        if(mode===personal)return;
        personal=mode;
        boxes.forEach(render);
        box.querySelector('[aria-pressed=true]').focus();
      };
      box.firstElementChild.append(button);
    }
    (personal?rows:sample).forEach((row,i)=>{
      const tr=box.querySelector('tbody').insertRow();
      tr.insertCell().textContent=i+1;
      if(!personal){
        tr.insertCell().textContent=row[0];
        tr.insertCell().textContent=t[row[1]?5:6];
        return;
      }
      const count=createControl('input');
      count.type='number'; count.min='1'; count.value=row?.[0]??'';
      const quality=createControl('select');
      quality.add(new Option('—',''));
      quality.add(new Option(t[5],'1'));
      quality.add(new Option(t[6],'0'));
      quality.value=row?.[1]??'';
      for(const [field,label] of [[count,t[3]],[quality,t[4]]]){
        field.setAttribute('aria-label',t[2]+' '+(i+1)+' · '+label);
        tr.insertCell().append(field);
        field.oninput=()=>{
          const pair=[count.valueAsNumber,quality.value===''?null:Number(quality.value)];
          const empty=!count.value&&!count.validity.badInput&&!quality.value;
          const complete=empty||valid(pair);
          if(complete)rows[i]=empty?null:pair;
          if(complete)try{
            if(rows.some(valid))localStorage.setItem(key,JSON.stringify(rows));
            else localStorage.removeItem(key);
          }catch{temporary=true;}
          for(const peer of boxes){
            const current=peer.querySelector('tbody').rows[i];
            if(peer!==box){
              current.querySelector('input').value=count.value;
              current.querySelector('select').value=quality.value;
            }
            current.toggleAttribute('data-incomplete',!complete);
            summarize(peer);
            if(peer.querySelector('[data-incomplete]'))peer.querySelector('small').textContent+=' '+copy[peer.closest('[lang]').lang][14];
          }
        };
      }
    });
    renderControls(box);
    summarize(box);
  }
  boxes.forEach(render);
}
