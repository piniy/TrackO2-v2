import './register-library.js';
import { startSite } from '../main.js';
import './edukasi.css';
import './path.js';

startSite();

function revealResource(){
  const target=document.getElementById(location.hash.slice(1));
  const group=target?.closest('.study-group');
  if(!group)return;
  group.open=true;
  requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
}
window.addEventListener('hashchange',revealResource);
window.addEventListener('pageshow',revealResource);
document.addEventListener('click',event=>{
  const link=event.target.closest('#path-home a, #library a');
  if(link?.hash && link.hash===location.hash)revealResource();
});
