// buzz('tick' | 'tap' | 'good' | 'crash'): one vibration vocabulary for every game.
// Android browsers have navigator.vibrate. iPhones don't: the only haptic a web page can cause is the
// small tick of a native switch. Up to iOS 26.4 script could flip a hidden switch; from 26.5 only a real
// finger tap counts. So games loaded with <script data-tap> get an invisible switch label over the board,
// and each tap ticks as the finger lifts. Swipes and holds can't tick on those iPhones, and iPads have no motor.
{
const FEEL={tick:[8],tap:[18],good:[15,45,28],crash:[70,40,100]};
const tapGame='tap' in (document.currentScript?.dataset||{});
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
if(iphone&&tapGame&&on())document.readyState==='complete'?cover():addEventListener('load',cover);
window.canBuzz=iphone||(!!navigator.vibrate&&navigator.maxTouchPoints>0);
window.buzz=kind=>{
  if(!on()||(iphone&&tapGame&&kind==='tick'))return; // the tap itself already ticks
  const p=FEEL[kind]||FEEL.tap;
  try{
    if(navigator.vibrate)navigator.vibrate(p);
    else if(iphone)for(let i=0;i<p.length;i+=2)i?setTimeout(flip,i*50):flip();
  }catch(e){}
};
}
