import { createControl } from '../lib/controls.js';
// Teaching models with invented inputs. No per-request footprint estimates.
const models = {
  solar: {
    title:['Produksi surya aktual (kWh)','Actual solar output (kWh)','实际太阳能发电量（kWh）'],
    range:[0,16,1,8],
    result(n,i){
      return ['Pasokan jaringan','Grid supply','电网供电'][i]+' · '+Math.max(0,12-n)+' kWh   /   '+
        ['Surplus','Surplus','剩余'][i]+' · '+Math.max(0,n-12)+' kWh';
    },
  },
  birds: {
    title:['Ambang skor','Score threshold','分数阈值'],
    range:[0,100,10,50],
    result(n,i){
      const birds=[95,85,60,40,20];
      const empty=[75,45,30,15,5];
      const hits=birds.filter(score=>score>=n).length;
      const falseAlarms=empty.filter(score=>score>=n).length;
      return [
        hits+' terdeteksi · '+(5-hits)+' terlewat · '+falseAlarms+' alarm palsu',
        hits+' detected · '+(5-hits)+' missed · '+falseAlarms+' false alarms',
        '检出 '+hits+' 张 · 漏检 '+(5-hits)+' 张 · 误报 '+falseAlarms+' 张',
      ][i];
    },
  },
  netEnergy: {
    title:['Listrik sistem AI (kWh)','AI system electricity (kWh)','AI 系统用电量（kWh）'],
    range:[0,20,1,4],
    result(n,i){
      return ['Penghematan bersih','Net savings','净节电量'][i]+' · 100 − (88 + '+n+') = '+(12-n)+' kWh';
    },
  },
  retries: {
    title:['Jumlah revisi A','Revisions to A','A 的修改次数'],
    range:[0,5,1,1],
    result:n=>'A · 120 + '+n+' × 60 = '+(120+60*n)+' Wh   /   B · 210 Wh',
  },
  intensity: {
    title:['Intensitas listrik','Grid intensity','电网碳强度'],
    range:[100,900,50,400],
    result:n=>'2 kWh × '+n+' g CO₂e/kWh = '+2*n+' g CO₂e',
  },
  schedule: {
    title:['Jam mulai','Start hour','开始时间'],
    range:[0,23,1,8],
    result(n){
      const factor=n<6?500:n<12?350:n<18?200:550;
      return String(n).padStart(2,'0')+':00 · 3 kWh × '+factor+' g CO₂e/kWh = '+3*factor+' g CO₂e';
    },
  },
  allocation: {
    title:['Jumlah permintaan','Request count','请求数'],
    range:[100,1000,100,500],
    result(n,i){
      const average=new Intl.NumberFormat(['id','en','zh-CN'][i],{maximumFractionDigits:2}).format(200/n);
      return '200 Wh ÷ '+n+' ≈ '+average+' '+['Wh/permintaan','Wh/request','Wh/次'][i];
    },
  },
  parallel: {
    title:['Jalur paralel','Parallel lanes','并行通道'],
    range:[1,8,1,4],
    result(n,i){
      const rounds=Math.ceil(12/n);
      return [rounds+' putaran untuk 12 klip',rounds+' rounds for 12 clips','处理 12 段录音需要 '+rounds+' 轮'][i];
    },
  },
  energy: {
    title:['Durasi (menit)','Duration (minutes)','时长（分钟）'],
    range:[15,120,15,60],
    result:n=>'500 W × '+n+'/60 h = '+500*n/60+' Wh',
  },
  heat: {
    title:['Panas yang dilepas (kW)','Heat removed (kW)','散热功率（kW）'],
    range:[0,5,1,2],
    result(n,i){
      const balance=4-n;
      const state=balance>0?['Energi tersimpan bertambah','Stored energy rises','储存的能量增加']:
        balance<0?['Energi tersimpan berkurang','Stored energy falls','储存的能量减少']:['Seimbang','Balanced','平衡'];
      return '4 kW − '+n+' kW = '+balance+' kW · '+state[i];
    },
  },
  lifetime: {
    title:['Pemakaian (tahun)','Use (years)','使用年数'],
    range:[1,8,1,2],
    result(n,i){
      const saved=50*n;
      return ['Emisi operasi yang dihindari','Operating emissions avoided','避免的运行排放'][i]+
        ' · '+saved+' kg CO₂e. '+['Selisih total','Net change','排放总变化'][i]+' · '+(200-saved)+' kg CO₂e';
    },
  },
};

export function setupInfrastructure(root){
  for(const box of root.querySelectorAll('[data-experiment]')){
    const name=box.dataset.experiment;
    const model=models[name];
    const i=['id','en','zh-CN'].indexOf(box.closest('[lang]').lang);
    const label=createControl('label');
    const slider=createControl('input', 'range');
    slider.type='range';
    [slider.min,slider.max,slider.step,slider.value]=model.range;
    const value=document.createElement('strong');
    label.append(model.title[i]+' · ',value,slider);
    const visual=document.createElement('div');
    visual.setAttribute('aria-hidden','true');
    const result=document.createElement('output');
    box.append(label,visual,result);
    const draw=()=>{
      const n=slider.valueAsNumber;
      value.textContent=n;
      result.textContent=model.result(n,i);
      if(name==='parallel'){
        visual.style.gridTemplateColumns='repeat('+n+',1fr)';
        visual.replaceChildren(...Array.from({length:12},(_,index)=>{
          const cell=document.createElement('span');
          cell.textContent=index+1;
          return cell;
        }));
      }
    };
    slider.oninput=()=>{
      for(const peer of root.querySelectorAll('[data-experiment="'+name+'"] input')){
        peer.value=slider.value;
        peer.dispatchEvent(new Event('sync-value'));
      }
    };
    slider.addEventListener('sync-value',draw);
    draw();
  }
}
