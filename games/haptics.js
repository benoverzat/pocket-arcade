// buzz('tick' | 'tap' | 'good' | 'crash'): one vibration vocabulary for every game.
// Android browsers have navigator.vibrate. iPhones don't, but recent iOS gives a small tick
// when a native switch flips, so a hidden one is flipped instead. iPads have no vibration motor.
{
const FEEL={tick:[8],tap:[18],good:[15,45,28],crash:[70,40,100]};
const iphone=!navigator.vibrate&&/iPhone/.test(navigator.userAgent)&&'switch' in HTMLInputElement.prototype;
let label=null;
function flip(){
  if(!label){
    label=document.createElement('label');label.setAttribute('aria-hidden','true');label.style.display='none';
    const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;
    label.append(i);document.head.append(label);
  }
  label.click();
}
const on=()=>{try{return localStorage.getItem('arcade-haptics')!=='0'}catch(e){return true}};
window.canBuzz=iphone||(!!navigator.vibrate&&navigator.maxTouchPoints>0);
window.buzz=kind=>{
  if(!on())return;
  const p=FEEL[kind]||FEEL.tap;
  try{
    if(navigator.vibrate)navigator.vibrate(p);
    else if(iphone)for(let i=0;i<p.length;i+=2)i?setTimeout(flip,i*50):flip();
  }catch(e){}
};
}
