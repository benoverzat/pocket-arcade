// Pitch ear training in five modes. Pitches are MIDI numbers (60 is middle C); 1 is a half step, .01 is a cent.
const LIVES=3;
const $=id=>document.getElementById(id);
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const any=a=>a[Math.floor(Math.random()*a.length)],between=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const CENTS=[200,150,100,100,70,50,50,40,30,30,25,20,20,15,15,12,12,10,10,8]; // gap in each Higher or lower question
const NAMES=['','Minor second','Major second','Minor third','Major third','Perfect fourth','Tritone','Perfect fifth','Minor sixth','Major sixth','Minor seventh','Major seventh','Octave'];
const LEARN=[7,12,4,2,5,3,9,1,10,8,11,6]; // the order intervals join in
const TUNES=['','the Jaws theme','"Frère Jacques"','"Greensleeves"','"When the Saints Go Marching In"','"Here Comes the Bride"','"Maria" from West Side Story','"Twinkle, Twinkle, Little Star"','"Go Down, Moses"','"My Bonnie"','"Somewhere" from West Side Story','the chorus of "Take On Me"','"Over the Rainbow"']; // songs that open with each interval going up
const KEYS=['C','C sharp','D','E flat','E','F','F sharp','G','A flat','A','B flat','B','high C'],BLACK=[1,3,6,8,10];
const an=s=>(/^[AEO]/.test(s)?'an ':'a ')+s.toLowerCase();

// ---- sound ----
let muted=store.get('arcade-muted')==='1',actx=null,wave,ringing=[],held=null;
function audio(){
  if(!actx){
    try{navigator.audioSession.type='playback'}catch(e){} // lets iPhones play this with the silent switch on
    actx=new (window.AudioContext||window.webkitAudioContext)();
    wave=actx.createPeriodicWave(new Float32Array(7),new Float32Array([0,1,.45,.28,.12,.07,.03]));
  }
  if(actx.state!=='running')actx.resume();
  return actx;
}
const hz=m=>440*2**((m-69)/12);
function voice(m,at,d){ // d is the length in seconds, or 0 to hold until stopped
  const a=audio(),s=a.createOscillator(),g=a.createGain();
  s.setPeriodicWave(wave);s.frequency.setValueAtTime(hz(m),at);
  g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.2,at+.015);
  if(d){g.gain.setTargetAtTime(.09,at+.02,.25);g.gain.setTargetAtTime(0,at+d,.05)}
  s.connect(g).connect(a.destination);s.start(at);if(d)s.stop(at+d+.4);
  const v={s,g,stop(){const t=a.currentTime;try{g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.02);s.stop(t+.15)}catch(e){}}};
  return v;
}
let turn=0;
function hush(){turn++;ringing.forEach(v=>v.stop());ringing=[];release();for(const d of $('dots').children)d.classList.remove('on')}
function release(){clearTimeout(held?.timer);held?.stop();held=null}
function sing(notes,rinse=false,d=.75,gap=.12){ // plays notes in a row and lights a dot for each
  hush();if(muted)return;
  const mine=turn,t0=audio().currentTime+.06,t=t0+(rinse?1.5:0);
  if(rinse)for(let i=0;i<9;i++)ringing.push(voice(52+Math.random()*30,t0+i*.1,.07)); // random tones between the keys, to wipe the last note from memory
  notes.forEach((m,i)=>{
    const at=t+i*(d+gap);ringing.push(voice(m,at,d));
    const dot=$('dots').children[i];if(!dot)return;
    setTimeout(()=>mine===turn&&dot.classList.add('on'),(at-t0+.06)*1000);setTimeout(()=>mine===turn&&dot.classList.remove('on'),(at-t0+d+.06)*1000);
  });
}
function hold(m){ // a note that follows the slider and fades once it stops moving
  if(muted)return;
  if(!held){hush();held=voice(m,audio().currentTime,0)}
  held.s.frequency.setTargetAtTime(hz(m),actx.currentTime,.012);
  clearTimeout(held.timer);held.timer=setTimeout(release,900);
}
function chime(good){ // short and off the question's pitches, so it doesn't muddle the ear
  if(muted)return;const a=audio(),s=a.createOscillator(),g=a.createGain(),t=a.currentTime;
  s.type=good?'sine':'sawtooth';s.frequency.setValueAtTime(good?1320:150,t);s.frequency.exponentialRampToValueAtTime(good?1980:90,t+.18);
  g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);s.connect(g).connect(a.destination);s.start(t);s.stop(t+.26);
}

// A piano to answer on: 13 keys from C to C, or 12 for a single octave. home makes low C a reference key instead of an answer.
function piano(q,count,home){
  const whites=count===13?8:7;let white=0;
  $('area').innerHTML=`<div id="keys" style="--n:${whites}">`+KEYS.slice(0,count).map((k,i)=>{
    const b=BLACK.includes(i),ref=home&&!i,off=!ref&&!q.pool.includes(i),style=b?`style="left:${white*100/whites}%"`:'';if(!b)white++;
    return `<button class="${b?'b':'w'}${off?' off':''}${ref?' home':''}" ${style} data-n="${i}" aria-label="${k}"${off?' disabled':''}>${b?'':k.slice(-1)}</button>`}).join('')+'</div>';
  for(const b of $('area').querySelectorAll('button')){const n=+b.dataset.n;b.ok=n===q.n;b.onclick=home&&!n?home:()=>{if(open){q.guess=n;choose(b,q.notes[q.notes.length-1])}}}
}
function named(q){const d=Math.abs(q.guess-q.n);return `It was ${KEYS[q.n]}${d===1||(d===11&&mode==='absolute')?', just a half step away':''}.`}

// ---- the modes: ask() returns the question, draw() fills in the answer controls ----
const MODES={
  updown:{name:'Higher or lower',how:'Two notes. Did the second one go up or down? The gap keeps shrinking.',total:20,
    ask(){const c=CENTS[asked-1],up=Math.random()<.5,a=between(57,71);return{q:'Is the second note higher or lower?',notes:[a,a+(up?c:-c)/100],up,cents:c,dots:['1','2']}},
    draw(q){
      const arrow=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
      $('area').innerHTML=`<div class="two big"><button class="pick" data-up="0">${arrow('M12 4v16M5 13l7 7 7-7')}Lower</button><button class="pick" data-up="1">${arrow('M12 20V4M5 11l7-7 7 7')}Higher</button></div>`;
      for(const b of $('area').querySelectorAll('button')){b.ok=(b.dataset.up==='1')===q.up;b.onclick=()=>choose(b)}
    },
    tell:q=>`It went ${q.up?'up':'down'} ${q.cents} cents${q.cents===200?', a whole step':q.cents===100?', a half step':q.cents===50?', half of a half step':''}.`},
  note:{name:'Find the note',how:'You hear C, then a mystery note. Tap it on the piano.',total:20,
    ask(){
      const pool=asked<5?[2,4,5,7]:asked<11?[2,4,5,7,9,11,12]:[1,2,3,4,5,6,7,8,9,10,11,12];
      const n=any(pool.filter(k=>k!==last));last=n;return{q:'First comes C. What is the second note?',notes:[60,60+n],n,pool,dots:['C','?']}},
    draw:q=>piano(q,13,()=>sing([60])), // low C is free to replay
    tell:named},
  absolute:{name:'Perfect pitch',how:'One note, nothing to compare it with. Name it from memory. Starts with C, E and A, then adds the rest.',total:20,rinse:true,
    ask(){
      const pool=asked<6?[0,4,9]:asked<13?[0,2,4,5,7,9,11]:[0,1,2,3,4,5,6,7,8,9,10,11],n=any(pool.filter(k=>k!==last));last=n;
      return{q:'Which note is this?',notes:[n+any(asked<6?[60]:[48,60,60,72])],n,pool,dots:['?']}}, // later notes come from three octaves
    draw:q=>piano(q,12),
    tell:named},
  interval:{name:'Name the interval',how:'Hear two notes and pick the distance between them. More intervals join in as you go.',total:20,
    ask(){
      const pool=LEARN.slice(0,Math.min(12,4+Math.floor((asked-1)/2))),n=any(pool.filter(k=>k!==last)),down=asked>10&&Math.random()<.4;last=n;
      const a=down?between(62,74):between(53,64);
      return{q:'Which interval is this?',notes:[a,down?a-n:a+n],n,down,picks:[n,...shuffle(pool.filter(k=>k!==n)).slice(0,3)].sort((x,y)=>x-y),dots:['1','2']}},
    draw(q){
      $('area').innerHTML='<div class="two">'+q.picks.map(n=>`<button class="pick" data-n="${n}">${NAMES[n]}</button>`).join('')+'</div>';
      for(const b of $('area').querySelectorAll('button')){b.ok=+b.dataset.n===q.n;b.onclick=()=>choose(b)}
    },
    tell:q=>`That was ${an(NAMES[q.n])}${q.down?', going down':', like '+TUNES[q.n]}.`},
  tune:{name:'Tune it',how:'Listen to the target, then slide your own note until the two match.',total:12,
    ask(){
      let off;do off=between(-260,260);while(Math.abs(off)<60);
      const mid=between(57,69);return{q:'Slide until your note matches the target',notes:[mid+off/100],mid,off,room:[50,50,40,40,35,30,30,25,25,20,20,15][asked-1],dots:['?']}},
    draw(q){
      $('area').innerHTML='<div id="slide"><button aria-label="A little lower">−</button><input type="range" min="-300" max="300" step="1" value="0" aria-label="Your note"><button aria-label="A little higher">+</button></div><div class="ends"><span>Lower</span><span>Higher</span></div><button id="lock" class="go">Lock it in</button>';
      const bar=$('area').querySelector('input'),[less,more]=$('slide').querySelectorAll('button'),play=()=>hold(q.mid+bar.value/100);
      bar.oninput=play;bar.onpointerdown=play;
      less.onclick=()=>{bar.value=+bar.value-4;play()};more.onclick=()=>{bar.value=+bar.value+4;play()};
      $('lock').onclick=()=>{
        if(!open)return;const d=bar.value-q.off,near=Math.abs(d);q.miss=d;
        settle(near<=q.room,10+Math.round((1-near/q.room)*10));
      };
    },
    tell:q=>{const n=Math.abs(q.miss);return n===0?'Exactly on pitch!':`You were ${n} ${n===1?'cent':'cents'} too ${q.miss>0?'high':'low'}${n>q.room?`. It had to be within ${q.room}`:''}.`}}
};

// ---- the game ----
let mode=null,now=null,score=0,lives=LIVES,streak=0,right=0,asked=0,open=false,timer=0,last=-1;
function show(id){for(const k of['menu','play','done'])$(k).hidden=k!==id;scrollTo(0,0)}
function menu(){
  clearTimeout(timer);open=false;hush();
  $('modes').innerHTML=Object.entries(MODES).map(([k,m])=>{const b=+store.get('sharpear-best-'+k)||0;return `<button data-mode="${k}"><b>${m.name}</b><i>${b?'Best '+b:''}</i><span>${m.how}</span></button>`}).join('');
  show('menu');
}
function begin(m){mode=m;score=streak=right=asked=0;lives=LIVES;last=-1;show('play');ask()}
function hud(){
  $('score').textContent=score;$('lives').setAttribute('aria-label',lives+(lives===1?' life left':' lives left'));
  $('lives').innerHTML=Array.from({length:LIVES},(_,i)=>`<svg viewBox="0 0 24 24" class="${i<lives?'on':''}"><path d="M12 21C2 14 1 9 3.500 5.500 6 2.500 10 3 12 6.500 14 3 18 2.500 20.500 5.500 23 9 22 14 12 21z"/></svg>`).join('');
}
function ask(){
  clearTimeout(timer);const m=MODES[mode];
  if(asked>=m.total)return finish('You made it to the end!');
  asked++;now=m.ask();hud();
  $('count').textContent=`Question ${asked} of ${m.total}`;$('q').textContent=now.q;$('msg').textContent='';$('next').hidden=true;
  $('hear').textContent=mode==='tune'?'Hear the target':'Hear it again';
  $('dots').innerHTML=now.dots.map(d=>`<span>${d}</span>`).join('');
  m.draw(now);open=true;sing(now.notes,m.rinse);
}
function choose(b,m){
  if(!open)return;
  for(const k of $('area').querySelectorAll('button'))if(!k.classList.contains('off'))k.classList.add(k.ok?'right':k===b?'wrong':now.pool&&mode!=='interval'?'rest':'dim');
  settle(b.ok,10+Math.min(streak,10),m);
}
function settle(good,pts,m){
  open=false;for(const k of $('area').querySelectorAll('button,input'))k.disabled=true;
  if(mode!=='tune')hush();else release();
  // lift each dot to show where its pitch really sat
  if(now.notes.length>1){const d=now.notes[1]-now.notes[0],h=Math.sign(d)*Math.min(28,8+Math.abs(d)*2.2);$('dots').children[0].style.transform=`translateY(${h/2}px)`;$('dots').children[1].style.transform=`translateY(${-h/2}px)`}
  if(mode==='note'||mode==='absolute')$('dots').lastElementChild.textContent=KEYS[now.n].replace('high ','').replace(' sharp','♯').replace(' flat','♭');
  const tell=MODES[mode].tell(now);
  if(good){score+=pts;streak++;right++;$('msg').textContent=`Right! +${pts}. ${tell}`;buzz('good');if(m)sing([m]);else chime(true);timer=setTimeout(ask,mode==='interval'?2600:1900)}
  else{
    lives--;streak=0;$('msg').textContent=tell;buzz('crash');chime(false);timer=setTimeout(()=>sing(now.notes),500); // hear it once more, knowing the answer
    $('next').textContent=lives>0?'Next':'See score';$('next').hidden=false;$('next').focus({preventScroll:true});$('next').scrollIntoView({block:'nearest'});
  }
  hud();
}
function finish(why){
  clearTimeout(timer);hush();
  const k='sharpear-best-'+mode,b=+store.get(k)||0,nb=score>b;if(nb)store.set(k,score);
  if(score>(+store.get('sharpear-best')||0))store.set('sharpear-best',score); // shown in the lobby
  $('why').textContent=why;$('final').textContent=score;$('fb').textContent=nb?'New best for '+MODES[mode].name+'!':'Best '+b;
  $('tally').textContent=`${right} of ${asked} right`;show('done');$('again').focus({preventScroll:true});
}
$('modes').onclick=e=>{const b=e.target.closest('button');if(b){buzz('tap');begin(b.dataset.mode)}};
$('hear').onclick=()=>now&&sing(now.notes);
$('next').onclick=()=>lives>0?ask():finish('Out of lives');
$('again').onclick=()=>begin(mode);
$('leave').onclick=$('pick').onclick=menu;
function setMute(){
  $('silent').hidden=!muted;$('mute').setAttribute('aria-label',muted?'Unmute sound':'Mute sound');
  $('mute').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="${muted?'M17 9l5 6M22 9l-5 6':'M16.5 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12'}"/></svg>`;
}
$('mute').onclick=$('silent').firstElementChild.onclick=()=>{
  if(!muted)hush();muted=!muted;store.set('arcade-muted',muted?'1':'0');setMute();$('mute').blur();
  if(!muted&&open)sing(now.notes);
};
addEventListener('keydown',e=>{
  if(!open||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==='r'||e.key==='R')sing(now.notes);
  else if(mode==='updown'&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();choose($('area').querySelector(`[data-up="${e.key==='ArrowUp'?1:0}"]`))}
  else if(mode==='interval'&&'1234'.includes(e.key))choose($('area').querySelectorAll('button')[e.key-1]);
});
document.addEventListener('visibilitychange',()=>document.hidden&&hush());
setMute();menu();
