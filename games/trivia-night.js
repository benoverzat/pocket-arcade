// The quiz itself. The questions live in trivia-questions.js.
const SECONDS=20,LIVES=3,HEAL=5,WARMUP=3; // time per question, chances, right answers in a row that win back a life, easy questions at the start
const $=id=>document.getElementById(id);
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ALL=TRIVIA.flatMap(c=>[...c.questions.map(q=>({...q,cat:c,hard:false})),...c.hard.map(q=>({...q,cat:c,hard:true}))]);
// Questions already asked are remembered, so new games start with ones you haven't had yet.
let seen;try{seen=new Set(JSON.parse(store.get('trivia-seen'))||[])}catch(e){seen=new Set()}
let topic=null,easy=[],tough=[],hardOnly=store.get('trivia-level')==='hard',now=null,score=0,lives=LIVES,streak=0,right=0,asked=0,left=0,open=false,timer=0,muted=store.get('arcade-muted')==='1',actx=null;

function tone(f,d,type='sine',v=.1,slide){
  if(muted)return;
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();
    const s=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime;s.type=type;s.frequency.setValueAtTime(f,t);
    if(slide)s.frequency.exponentialRampToValueAtTime(slide,t+d);
    g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(g).connect(actx.destination);s.start(t);s.stop(t+d)}catch(e){}
}
function show(id){for(const k of['menu','quiz','done'])$(k).hidden=k!==id;scrollTo(0,0)}
const bestKey=c=>'trivia-best-'+(hardOnly?'hard-':'')+(c?c.id:'any');
const pool=c=>ALL.filter(q=>(!c||q.cat===c)&&(!hardOnly||q.hard));
function menu(){
  const best=c=>{const b=+store.get(bestKey(c))||0;return b?'Best '+b:''};
  $('cats').innerHTML=`<button class="any" data-i="-1"><b>Surprise me</b><span>${['Any category, '+pool(null).length+' questions',best(null)].filter(Boolean).join(' · ')}</span></button>`+
    TRIVIA.map((c,i)=>`<button data-i="${i}" style="--c:${c.color}"><b>${c.name}</b><span>${best(c)||pool(c).length+' questions'}</span></button>`).join('');
  for(const b of $('level').children)b.setAttribute('aria-pressed',(b.dataset.level==='hard')===hardOnly);
  $('levelnote').textContent=hardOnly?'Every question is a tough one, worth double.':'Starts easy and gets tougher as you go. Hard questions are worth double.';
  document.body.style.removeProperty('--c');show('menu');
}
function begin(c){
  topic=c;score=streak=right=asked=0;lives=LIVES;
  const all=pool(c);
  if(all.every(q=>seen.has(q.q)))all.forEach(q=>seen.delete(q.q));
  const order=list=>[...shuffle(list.filter(q=>!seen.has(q.q))),...shuffle(list.filter(q=>seen.has(q.q)))]; // new ones first
  easy=order(all.filter(q=>!q.hard));tough=order(all.filter(q=>q.hard));
  hud();show('quiz');ask();
}
function hud(){
  $('score').textContent=score;$('streak').textContent=streak>1?streak+' in a row':'';
  $('lives').setAttribute('aria-label',lives+' lives left');
  $('lives').innerHTML=Array.from({length:LIVES},(_,i)=>`<svg viewBox="0 0 24 24" class="${i<lives?'on':''}"><path d="M12 21C2 14 1 9 3.500 5.500 6 2.500 10 3 12 6.500 14 3 18 2.500 20.500 5.500 23 9 22 14 12 21z"/></svg>`).join('');
}
// The first few questions are easy, then hard ones turn up more and more often.
function deal(){
  if(!easy.length||!tough.length)return (easy.length?easy:tough).shift();
  let hard=Math.random()<(asked<WARMUP?0:Math.min(.8,.35+(asked-WARMUP)*.06));
  const old=q=>seen.has(q.q);
  if(old((hard?tough:easy)[0])&&!old((hard?easy:tough)[0]))hard=!hard; // rather a new question than a repeat
  return (hard?tough:easy).shift();
}
function ask(){
  clearTimeout(timer);
  if(!easy.length&&!tough.length)return finish('You answered every question!');
  now=deal();asked++;seen.add(now.q);store.set('trivia-seen',JSON.stringify([...seen]));
  document.body.style.setProperty('--c',now.cat.color);
  $('topic').textContent=now.cat.name;$('hard').hidden=!now.hard;$('q').textContent=now.q;$('msg').textContent='';$('next').hidden=true;
  $('answers').replaceChildren(...shuffle(now.a.map((text,i)=>({text,ok:i===0}))).map((a,i)=>{
    const b=document.createElement('button'),l=document.createElement('i'),t=document.createElement('span');
    l.textContent='ABCD'[i];t.textContent=a.text;b.append(l,t);b.ok=a.ok;b.onclick=()=>answer(b);return b}));
  left=SECONDS;open=true;
}
function answer(b){ // b is null when time runs out
  if(!open)return;
  open=false;
  const all=[...$('answers').children],good=b&&b.ok;
  for(const k of all){k.disabled=true;k.classList.add(k.ok?'right':k===b?'wrong':'dim')}
  if(good){
    const pts=(10+Math.ceil(left/SECONDS*10))*(now.hard?2:1);score+=pts;streak++;right++;let extra='';
    if(streak%HEAL===0&&lives<LIVES){lives++;extra=' and a life back!'}
    $('msg').textContent='Right! +'+pts+extra;buzz('good');tone(660,.12,'triangle',.12);setTimeout(()=>tone(990,.2,'triangle',.12),90);
    timer=setTimeout(ask,extra?1700:1200);
  }else{
    lives--;streak=0;$('msg').textContent=b?'Not quite.':'Time\'s up!';buzz('crash');tone(170,.4,'sawtooth',.09,90);
    $('next').textContent=lives>0?'Next':'See score';$('next').hidden=false;$('next').focus({preventScroll:true});$('next').scrollIntoView({block:'nearest'});
  }
  hud();
}
function finish(why){
  open=false;clearTimeout(timer);
  const k=bestKey(topic),b=+store.get(k)||0,nb=score>b;if(nb)store.set(k,score);
  if(score>(+store.get('trivia-best')||0))store.set('trivia-best',score); // shown in the lobby
  $('why').textContent=why;$('final').textContent=score;$('fb').textContent=nb?'New best for '+(topic?topic.name:'Surprise me')+(hardOnly?', hard only!':'!'):'Best '+b;
  $('tally').textContent=`${right} of ${asked} right`;show('done');$('again').focus({preventScroll:true});
}
$('cats').onclick=e=>{const b=e.target.closest('button');if(b){buzz('tap');begin(TRIVIA[+b.dataset.i]||null)}};
$('level').onclick=e=>{const b=e.target.closest('button');if(b){hardOnly=b.dataset.level==='hard';store.set('trivia-level',b.dataset.level);buzz('tap');menu()}};
$('next').onclick=()=>lives>0?ask():finish('Out of lives');
$('again').onclick=()=>begin(topic);
$('pick').onclick=menu;
const setMute=()=>{$('mute').setAttribute('aria-label',muted?'Unmute sound':'Mute sound');$('mute').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="${muted?'M17 9l5 6M22 9l-5 6':'M16.5 8.5a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12'}"/></svg>`};
$('mute').onclick=()=>{muted=!muted;setMute();store.set('arcade-muted',muted?'1':'0');$('mute').blur()};
addEventListener('keydown',e=>{
  if($('quiz').hidden||!open||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
  const i='1234'.indexOf(e.key),j='abcd'.indexOf(e.key.toLowerCase()),b=$('answers').children[i>=0?i:j];if(b)answer(b);
});
let last=performance.now();
requestAnimationFrame(function frame(t){ // the clock stops while the page is hidden
  const dt=Math.min(.1,Math.max(0,(t-last)/1000));last=t;
  if(open){left-=dt;$('time').firstElementChild.style.transform=`scaleX(${Math.max(0,left/SECONDS)})`;$('time').classList.toggle('low',left<5);if(left<=0){left=0;answer(null)}}
  requestAnimationFrame(frame);
});
setMute();menu();
