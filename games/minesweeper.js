// Boards are taller than wide on phones and turned on their side on wide screens.
// earn: how many safe digs fill the Hint button. Every board starts with one hint.
const LEVELS={
  easy:{name:'Easy',short:8,long:10,mines:10,earn:6,color:'#8fd694'},
  medium:{name:'Medium',short:10,long:14,mines:22,earn:8,color:'#ffd23f'},
  hard:{name:'Hard',short:12,long:16,mines:40,earn:10,color:'#ff9b7a'}};
const $=id=>document.getElementById(id);
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const FLAG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v18M4 21h7" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M8 3l11 5-11 5z" fill="#ffd23f"/></svg>';
const MINE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="#12302f" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="12" r="7" fill="#12302f"/><circle cx="9.500" cy="9.500" r="2" fill="#fff"/></svg>';
let level='easy',L=LEVELS.easy,cols=8,rows=10,mine=[],open=[],flag=[],state='idle',tool='dig',hints=1,digs=0,clock=0,endAt=0,muted=store.get('arcade-muted')==='1',actx=null;

function tone(f,d,type='sine',v=.1,slide){
  if(muted)return;
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();
    const s=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime;s.type=type;s.frequency.setValueAtTime(f,t);
    if(slide)s.frequency.exponentialRampToValueAtTime(slide,t+d);
    g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(g).connect(actx.destination);s.start(t);s.stop(t+d)}catch(e){}
}
const time=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const around=i=>{const x=i%cols,y=Math.floor(i/cols),o=[];for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if((a||b)&&x+a>=0&&x+a<cols&&y+b>=0&&y+b<rows)o.push(i+a+b*cols);return o};
const count=i=>around(i).filter(k=>mine[k]).length;
const pickOne=a=>a[Math.floor(Math.random()*a.length)];
const say=t=>$('msg').textContent=t;

function menu(){
  state='idle';$('play').hidden=true;$('menu').hidden=false;
  $('levels').innerHTML=Object.entries(LEVELS).map(([k,l])=>{const b=+store.get('minesweeper-time-'+k)||0;return `<button data-level="${k}" style="--c:${l.color}"><b>${l.name}</b><i>${b?'Best '+time(b):''}</i><span>${l.short*l.long} squares, ${l.mines} mines</span></button>`}).join('');
}
function begin(k){
  level=k;L=LEVELS[k];const wide=innerWidth>innerHeight;cols=wide?L.long:L.short;rows=wide?L.short:L.long;
  const n=cols*rows;mine=Array(n).fill(false);open=Array(n).fill(false);flag=Array(n).fill(false);
  state='ready';hints=1;digs=0;clock=0;setTool('dig');
  $('menu').hidden=true;$('play').hidden=false;$('tools').hidden=false;$('after').hidden=true;$('board').className='';
  $('board').style.setProperty('--cols',cols);
  $('board').innerHTML=Array.from({length:n},(_,i)=>`<button data-i="${i}" tabindex="${i?-1:0}"></button>`).join('');
  for(let i=0;i<n;i++)paint(i);
  fit();hud();say('Tap anywhere to start. The first square is always safe.');
}
function fit(){if($('play').hidden)return;const w=$('wrap');$('board').style.setProperty('--s',Math.max(18,Math.floor(Math.min(w.clientWidth/cols,w.clientHeight/rows,56)))+'px')}
function paint(i){
  const b=$('board').children[i],n=open[i]?count(i):0,at=`Row ${Math.floor(i/cols)+1}, column ${i%cols+1}: `;
  b.className=open[i]?'open'+(n?' n'+n:''):'';
  if(open[i])b.textContent=n||'';else b.innerHTML=flag[i]?FLAG:'';
  b.setAttribute('aria-label',at+(open[i]?(n?n+(n===1?' mine':' mines')+' nearby':'empty'):flag[i]?'flagged':'closed'));
}
function hud(){
  const left=L.mines-flag.filter(Boolean).length;
  $('minesleft').innerHTML=FLAG+left;$('minesleft').setAttribute('aria-label',left+' mines left to flag');$('clock').textContent=time(clock);
  $('hint').disabled=!hints||state!=='on';$('hint').lastElementChild.textContent=hints===1?'1 hint':hints+' hints';
  $('hint').firstElementChild.style.transform=`scaleX(${digs/L.earn})`;
}
function lay(first){ // mines go down after the first tap, never on or beside it
  const keep=new Set([first,...around(first)]),free=mine.map((_,i)=>i).filter(i=>!keep.has(i));
  for(let n=0;n<L.mines;n++)mine[free.splice(Math.floor(Math.random()*free.length),1)[0]]=true;
  state='on';say('');
}
function reveal(list){ // opens squares, spreading out from empty ones; returns how many opened
  const todo=[...list];let n=0;
  while(todo.length){const i=todo.pop();if(open[i]||flag[i]||mine[i])continue;open[i]=true;n++;paint(i);if(!count(i))todo.push(...around(i))}
  return n;
}
function dig(i){
  if(state==='ready')lay(i);
  if(state!=='on'||flag[i])return;
  let list=[i];
  if(open[i]){ // a number with all its flags opens the rest around it
    const near=around(i);if(!count(i)||near.filter(k=>flag[k]).length!==count(i))return;
    list=near.filter(k=>!open[k]&&!flag[k]);if(!list.length)return;
  }
  const hit=list.filter(k=>mine[k]);
  if(hit.length)return lose(hit);
  const n=reveal(list);if(!n)return;
  say('');buzz('tap');tone(n>1?520:440,.09,'triangle',.1,n>1?780:500);
  if(won())return;
  if(++digs>=L.earn){digs=0;hints++;say('You earned a hint!');buzz('good');tone(784,.12,'triangle',.12);setTimeout(()=>tone(1175,.2,'triangle',.12),100)}
  hud();
}
function mark(i){
  if(state!=='on'&&state!=='ready'||open[i])return;
  flag[i]=!flag[i];paint(i);buzz('tap');tone(flag[i]?620:380,.07,'square',.04);hud();
}
function hint(){
  if(state!=='on'||!hints)return;
  const wrong=flag.map((f,i)=>f&&!mine[i]?i:-1).filter(i=>i>=0),safe=open.map((o,i)=>!o&&!mine[i]&&!flag[i]?i:-1).filter(i=>i>=0);
  const edge=safe.filter(i=>around(i).some(k=>open[k])),i=pickOne(wrong.length?wrong:edge.length?edge:safe); // next to open squares, where it helps most
  hints--;flag[i]=false;reveal([i]);
  const b=$('board').children[i];b.classList.add('told');setTimeout(()=>b.classList.remove('told'),1600);
  say(wrong.length?'That flag was wrong. The square is safe.':'This square is safe.');buzz('good');tone(880,.16,'sine',.1,1175);
  if(!won())hud();
}
function won(){
  if(open.filter(Boolean).length<open.length-L.mines)return false;
  mine.forEach((m,i)=>{if(m&&!flag[i]){flag[i]=true;paint(i)}});
  const k='minesweeper-time-'+level,t=Math.max(1,Math.floor(clock)),b=+store.get(k)||0,nb=!b||t<b;if(nb)store.set(k,t);
  store.set('minesweeper-best',(+store.get('minesweeper-best')||0)+1); // boards cleared, shown in the lobby
  finish(`Cleared in ${time(t)}! `+(nb?'New best time.':'Best '+time(b)+'.'));
  buzz('streak',4);[523,659,784,1047].forEach((f,j)=>setTimeout(()=>tone(f,.2,'triangle',.12),j*110));return true;
}
function lose(hit){
  mine.forEach((m,i)=>{const b=$('board').children[i];
    if(m&&!flag[i]){b.className='open'+(hit.includes(i)?' boom':'');b.innerHTML=MINE;b.setAttribute('aria-label','Mine')}else if(!m&&flag[i])b.classList.add('bad')});
  const n=open.filter(o=>!o).length-L.mines;finish(`Boom! You had ${n} safe ${n===1?'square':'squares'} to go.`);
  buzz('crash');tone(110,.5,'sawtooth',.13,50);
}
function finish(text){state='over';endAt=performance.now();hud();say(text);$('board').className='over';$('tools').hidden=true;$('after').hidden=false}
function setTool(t){tool=t;for(const b of $('tool').children)b.setAttribute('aria-pressed',b.dataset.t===t)}

// Tap digs (or flags), press and hold flags, right-click flags.
let press=null,skip=false,pointer='mouse';
const cell=e=>{const b=e.target.closest('#board button');return b?+b.dataset.i:-1};
const drop=()=>{clearTimeout(press?.timer);press=null};
$('board').addEventListener('pointerdown',e=>{
  pointer=e.pointerType;skip=false;drop();const i=cell(e);if(i<0||pointer==='mouse')return;
  press={x:e.clientX,y:e.clientY,timer:setTimeout(()=>{skip=true;press=null;mark(i)},350)};
});
$('board').addEventListener('pointermove',e=>{if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>12)drop()});
for(const t of['pointerup','pointercancel'])addEventListener(t,drop);
$('board').addEventListener('click',e=>{const i=cell(e);if(i<0)return;if(skip&&e.detail){skip=false;return}focusOn(i,false);tool==='flag'&&!open[i]?mark(i):dig(i)});
$('play').addEventListener('contextmenu',e=>{e.preventDefault();const i=cell(e);if(i>=0&&pointer==='mouse')mark(i)});
function focusOn(i,go=true){const old=$('board').querySelector('[tabindex="0"]');if(old)old.tabIndex=-1;const b=$('board').children[i];b.tabIndex=0;if(go)b.focus()}
addEventListener('keydown',e=>{
  if($('play').hidden||e.metaKey||e.ctrlKey||e.altKey)return;
  const i=cell(e),step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[e.key];
  if(step){e.preventDefault();if(i<0)return focusOn(+$('board').querySelector('[tabindex="0"]').dataset.i);const x=i%cols+(Math.abs(step)===1?step:0);if(x>=0&&x<cols&&i+step>=0&&i+step<open.length)focusOn(i+step)}
  else if(e.key.toLowerCase()==='f'&&i>=0&&!e.repeat)mark(i);
  else if(e.key.toLowerCase()==='h'&&!e.repeat)hint();
});
$('levels').onclick=e=>{const b=e.target.closest('button');if(b){buzz('tap');begin(b.dataset.level)}};
$('tool').onclick=e=>{const b=e.target.closest('button');if(b){setTool(b.dataset.t);buzz('tap')}};
$('hint').onclick=hint;
const later=f=>()=>{if(performance.now()-endAt>500)f()}; // these appear where Dig, Flag and Hint were, so ignore a stray tap
$('again').onclick=later(()=>begin(level));$('pick').onclick=later(menu);$('leave').onclick=menu;
const setMute=()=>{$('mute').setAttribute('aria-label',muted?'Unmute sound':'Mute sound');$('mute').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="${muted?'M17 9l5 6M22 9l-5 6':'M16.5 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12'}"/></svg>`};
$('mute').onclick=()=>{muted=!muted;setMute();store.set('arcade-muted',muted?'1':'0');$('mute').blur()};
addEventListener('resize',fit);
let last=performance.now();
setInterval(()=>{const t=performance.now(),d=(t-last)/1000;last=t;if(state==='on'&&!document.hidden){clock+=Math.min(d,1.5);$('clock').textContent=time(clock)}},250); // stops while the page is hidden
setMute();menu();
