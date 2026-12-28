// Axonometric blocks share the same projection as the floor and equipment.
function block(x,y,w,d,h,top,front,side) {
  return `<g transform="translate(${x} ${y})">
    <path fill="var(--${front})" d="M0 0l${w} ${w/2}v${h}l-${w} -${w/2}Z"/>
    <path fill="var(--${side})" d="M${w} ${w/2}l${d} -${d/2}v${h}l-${d} ${d/2}Z"/>
    <path fill="var(--${top})" d="M0 0l${w} ${w/2} ${d} -${d/2} -${w} -${w/2}Z"/></g>`;
}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function rack(x,y,load) {
  return block(x,y,43,41,104,'forest-hover','night','forest')+
    `<g transform="translate(${x+4} ${y+10}) skewY(26.565)">${repeat(9,i=>
      `<rect y="${i*10}" width="35" height="7" rx="1" fill="var(--skyline)"/>
       <path d="M4 ${i*10+3}h13" stroke="var(--night)" stroke-width="3"/>
       <circle cx="30" cy="${i*10+3}" r="2" fill="var(--${i<load*.09?'lime':'forest'})"/>`)}</g>`;
}
const paths=['M75 280L196 340 322 277 322 200 262 170','M142 220L142 284 267 347 450 255 450 204','M301 166L359 137 465 190 530 157 530 86','M563 308L470 355 470 223 520 198'];
export const points=[[143,206],[258,141],[330,208],[260,330],[471,181]];
export function scene(load,layer,active,label) {
  return `<svg role="img" aria-label="${label}" viewBox="0 0 640 466">
  <circle cx="524" cy="80" r="44" fill="var(--sun)"/>
  <path fill="var(--sky-deep)" d="M0 158Q120 68 260 160T640 122V466H0Z"/>
  <path fill="var(--skyline)" d="M0 236Q155 120 360 224T640 188V466H0Z"/>
  <path fill="var(--green)" opacity=".45" d="M0 355Q220 252 455 373T640 320V466H0Z"/>
  ${[[49,213],[77,231],[582,217],[605,236],[92,380],[545,387],[63,403]].map(([x,y])=>
    `<g transform="translate(${x} ${y})"><path stroke="var(--night)" stroke-width="6" d="M0 0v16"/><path fill="var(--forest)" d="M0 -58L-20 0H20Z"/><path fill="var(--brand-leaf)" d="M0 -58L-20 0H0Z"/></g>`).join('')}
  ${block(36,270,282,282,20,'paper','mint','muted-on-dark')}
  ${block(49,213,11,269,56,'white','mint','muted-on-dark')}
  ${block(318,78.5,269,11,56,'white','mint','muted-on-dark')}
  ${rack(263,125,load)}${rack(211,151,load)}${rack(313,150,load)}${rack(261,176,load)}
  ${block(100,213,48,40,68,'sun','lime','brand-leaf')}
  <path d="M129 234l-13 18h9l-5 18 15-22h-10z" fill="var(--night)"/>
  ${block(405,185,64,60,80,'white','mint','muted-on-dark')}
  <ellipse cx="467" cy="186" rx="34" ry="17" fill="var(--forest)"/>
  ${repeat(6,i=>`<path transform="translate(467 186) scale(1 .5) rotate(${i*60})" d="M0 0Q6 -34 25 -14L0 0" fill="var(--sky)"/>`)}
  ${repeat(6,i=>`<path stroke="var(--skyline)" stroke-width="4" d="M416 ${207+i*8}l42 21"/>`)}
  ${block(195,313,85,38,29,'sky-deep','night','forest')}
  ${repeat(9,i=>`<path stroke="var(--lime)" stroke-width="6" d="M${205+i*8} ${327+i*4}v7"/>`)}
  ${layer>=0?`<path d="${paths[layer]}" fill="none" stroke="var(--night)" stroke-width="10"/><path class="flow" d="${paths[layer]}" fill="none" stroke="var(--sun)" stroke-width="6" stroke-dasharray="12 8"/>`:''}
  ${active>=0?points.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="19" stroke="var(--night)" stroke-width="3" fill="var(--${active===i?'sun':'white'})"/><text text-anchor="middle" y="7" font-size="20" font-weight="700" fill="var(--night)">${i+1}</text></g>`).join(''):''}
  </svg>`;
}
