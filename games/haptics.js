// buzz('tick' | 'tap' | 'good' | 'crash'): one vibration vocabulary for every game.
// Android browsers have navigator.vibrate. iPhones don't: the only haptic a web page can cause is the
// small tick of a native switch. Up to iOS 26.4 script could flip a hidden switch; from 26.5 only a real
// finger tap counts. So games loaded with <script data-tap> get an invisible switch label over the board,
// and each tap ticks as the finger lifts. iPads have no motor.
// <script data-slide> is for games where a finger stays down and slides. A switch also ticks when a held finger
// passes its middle, so a huge invisible switch covers the board and jumps sideways under the finger on each buzz;
// the finger's next movement then crosses the middle and ticks. (See CheckboxSwitch.cpp in WebKit.)
{
const FEEL={tick:[8],tap:[18],good:[15,45,28],crash:[70,40,100]};
const mode=document.currentScript?.dataset||{},tapGame='tap' in mode,slideGame='slide' in mode;
const iphone=!navigator.vibrate&&/iPhone/.test(navigator.userAgent)&&'switch' in HTMLInputElement.prototype;
const on=()=>{try{return localStorage.getItem('arcade-haptics')!=='0'}catch(e){return true}};
function makeSwitch(css){
  const l=document.createElement('label'),i=document.createElement('input');
  l.setAttribute('aria-hidden','true');l.style.cssText=css;
  i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;i.style.cssText='position:absolute;left:0;top:0;opacity:0;pointer-events:none';
  l.append(i);return l;
}
let hidden=null;
function flip(){if(!hidden){hidden=makeSwitch('position:fixed;left:-99px;top:0;width:1px;height:1px;overflow:hidden');document.body.append(hidden)}hidden.click()}
function cover(){ // sits just above the canvas, below every button and panel; touches still bubble to the game
  document.querySelector('#game canvas')?.after(makeSwitch('position:absolute;inset:0;overflow:hidden;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none'));
}
const WIDE=20000;
let queueTicks=()=>{};
function slideCover(){
  const box=document.createElement('div'),i=document.createElement('input');
  box.setAttribute('aria-hidden','true');box.style.cssText='position:absolute;inset:0;overflow:hidden';
  i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;
  i.style.cssText=`position:absolute;left:0;top:0;width:${WIDE}px;height:100%;margin:0;border:0;opacity:0;-webkit-appearance:none;appearance:none;touch-action:none;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none`;
  let side=false,seen=false,ready=false,down=0,last=0,queue=0,turn=0; // side: where the switch sits, seen: which side the browser last noticed
  const place=v=>{side=v;ready=false;i.style.transform=`translateX(${v?innerWidth+100-WIDE:-100}px)`;requestAnimationFrame(()=>requestAnimationFrame(()=>ready=true))};
  const pump=()=>{
    if(!queue||side!==seen)return;
    const mine=++turn;
    setTimeout(()=>{
      if(mine!==turn||!queue||!down||performance.now()-down<240)return;
      queue--;place(!seen);
      setTimeout(()=>{if(mine===turn&&side!==seen){queue=0;place(seen)}},280); // a still finger: drop it rather than tick late
    },Math.max(0,75-(performance.now()-last)));
  };
  i.addEventListener('touchstart',e=>{if(e.touches.length===1){down=performance.now();queue=0;turn++;seen=i.checked;place(seen)}},{passive:true});
  i.addEventListener('touchmove',()=>{if(ready&&side!==seen){seen=side;last=performance.now();turn++;pump()}},{passive:true});
  for(const t of['touchend','touchcancel'])i.addEventListener(t,()=>{down=0;queue=0;turn++},{passive:true});
  queueTicks=n=>{if(down){queue=Math.min(4,queue+n);pump()}};
  place(false);box.append(i);document.querySelector('#game canvas')?.after(box);
}
if(iphone&&slideGame&&on())document.readyState==='complete'?slideCover():addEventListener('load',slideCover);
if(iphone&&tapGame&&on())document.readyState==='complete'?cover():addEventListener('load',cover);
window.canBuzz=iphone||(!!navigator.vibrate&&navigator.maxTouchPoints>0);
// a run of perfect moves: more pulses, each longer than the last
const streak=n=>{const l=Math.min(n,10),p=[];for(let i=0,k=1+Math.ceil(l/2.5);i<k;i++)p.push(12+l*3+Math.round(i*(6+l*2.2)),34);p.pop();return p};
window.buzz=(kind,level=1)=>{
  if(!on()||(iphone&&tapGame&&kind==='tick'))return; // the tap itself already ticks
  const p=kind==='streak'?streak(level):FEEL[kind]||FEEL.tap;
  if(iphone&&slideGame){queueTicks(Math.ceil(p.length/2));return}
  try{
    if(navigator.vibrate)navigator.vibrate(p);
    else if(iphone)for(let i=0;i<p.length;i+=2)i?setTimeout(flip,i*50):flip();
  }catch(e){}
};
}
