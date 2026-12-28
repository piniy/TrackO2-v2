import { createControl } from '../lib/controls.js';
const examples = {
  patterns: [
    ['Burung di pohon','Langit kosong','Burung di langit','Ada pohon → burung','Ada paruh → burung','Ya','Tidak'],
    ['Bird in a tree','Empty sky','Bird in the sky','Tree → bird','Beak → bird','Yes','No'],
    ['树上的鸟','空旷的天空','天空中的鸟','有树 → 有鸟','有喙 → 有鸟','是','否'],
  ],
  tokens: [
    ['Kamus A','Kamus B','token',['Burung','␣terbang','.'],['Bu','rung','␣ter','bang','.']],
    ['Dictionary A','Dictionary B','tokens',['Birds','␣fly','.'],['Bird','s','␣f','ly','.']],
    ['词典 A','词典 B','个词元',['小鸟','飞翔','。'],['小','鸟','飞','翔','。']],
  ],
  prediction: [
    ['Tanpa petunjuk','Terdengar kicau','Burung','Daun','Sarang'],
    ['No clue','Chirping nearby','Bird','Leaf','Nest'],
    ['没有提示','听到鸟鸣','鸟','叶子','鸟巢'],
  ],
};

export function setupExamples(root) {
  for(const box of root.querySelectorAll('[data-example]')){
    const type=box.dataset.example;
    const locale=['id','en','zh-CN'].indexOf(box.closest('[lang]').lang);
    const labels=examples[type][locale];
    const controls=document.createElement('div');
    const result=document.createElement('div');
    result.setAttribute('role','status');
    box.append(controls,result);
    function select(index){
      Array.from(controls.children).forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
      if(type==='tokens'){
        const tokens=labels[index+3];
        result.innerHTML=tokens.map(piece=>'<code>'+piece+'</code>').join('')+'<strong>'+tokens.length+' '+labels[2]+'</strong>';
      }else if(type==='patterns'){
        result.innerHTML=[index===0,index!==1].map((yes,i)=>
          '<p>'+labels[3+i]+' <strong>'+labels[yes?5:6]+'</strong></p>').join('');
      }else{
        const values=index?[80,5,15]:[35,40,25];
        result.innerHTML='<ol class="lesson-chart-rows">'+values.map((value,i)=>
          '<li><div><span>'+labels[i+2]+'</span><strong>'+value+'%</strong></div><div class="lesson-chart-track"><span style="width:'+value+'%"></span></div></li>').join('')+'</ol>';
      }
    }
    labels.slice(0,type==='patterns'?3:2).forEach((label,index)=>{
      const button=createControl('button', 'choice');
      button.textContent=label;
      button.onclick=()=>{
        for(const peer of root.querySelectorAll('[data-example="'+type+'"]')){
          peer.dispatchEvent(new CustomEvent('select-example',{detail:index}));
        }
      };
      controls.append(button);
    });
    box.addEventListener('select-example',event=>select(event.detail));
    select(0);
  }
}
