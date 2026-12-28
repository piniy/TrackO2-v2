import { createControl } from '../lib/controls.js';
export function setupNarration(root){
  if(!window.speechSynthesis)return;
  const synth=window.speechSynthesis;
  const labels={
    id:['Dengarkan','Berhenti','Suara lokal tidak tersedia.'],
    en:['Listen','Stop','Local voice unavailable.'],
    'zh-CN':['听讲解','停止','本地语音不可用。']
  };
  let active;
  function stop(){
    if(!active)return;
    active();
    active=null;
    synth.cancel();
  }
  window.addEventListener('pagehide',stop);
  window.addEventListener('hashchange',stop);
  root.querySelector('.course-languages')?.addEventListener('click',stop);
  root.querySelector('[data-reader-language]')?.addEventListener('change',stop);
  for(const chapter of root.querySelectorAll('[data-chapter]')){
    const lang=chapter.closest('[data-course-language]').lang;
    const [listen,pause,error]=labels[lang];
    const button=createControl('button');
    button.type='button';
    button.classList.add('listen');
    button.textContent=listen;
    chapter.querySelector('h2').after(button);
    button.onclick=()=>{
      const reset=()=>button.textContent=listen;
      const playing=button.textContent===pause;
      stop();
      if(playing)return;
      const voice=synth.getVoices().find(v=>v.localService&&v.lang.startsWith(lang.split('-')[0]));
      if(!voice){button.textContent=error;return}
      const text=[...chapter.querySelectorAll('h2,h3,p,li,legend')].filter(el=>el.getClientRects().length).map(el=>el.innerText).join('. ');
      const speech=new SpeechSynthesisUtterance(text);
      speech.voice=voice;
      speech.lang=voice.lang;
      active=reset;
      button.textContent=pause;
      speech.onend=()=>{if(active===reset){reset();active=null}};
      speech.onerror=()=>{if(active===reset){button.textContent=error;active=null}};
      synth.speak(speech);
    };
  }
  synth.getVoices();
}
