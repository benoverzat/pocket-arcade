// Shared shell for the arcade's games: canvas, score, sound, start and game-over panels.
// A game calls kit({...}) with reset / update / draw and optional press / release / move / resize,
// plus drag (finger offset so far) and swipe (offset and speed in px/s when the finger lifts).
const $=id=>document.getElementById(id),TAU=Math.PI*2;
const rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fingers=new Map(); // every finger on the board and its x, for games with held zones
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

function kit(o){
  $('game').innerHTML=`<canvas id="c" aria-label="${o.title} game board"></canvas>
  <div id="best"></div><div id="hud"><div id="score">0</div><div id="note"></div></div>
  <div id="start" class="panel"><div class="card"><h1>${o.title}</h1>${o.lines.map(l=>`<p>${l}</p>`).join('')}<button id="go">Play</button></div></div>
  <div id="over" class="panel hide"><div class="card"><p id="why"></p><div class="big" id="final">0</div><p id="fb"></p><button id="again">Play again</button></div></div>
  <button id="mute"></button>`;
  const cv=$('c'),ctx=cv.getContext('2d');
  let muted=store.get('arcade-muted')==='1',actx=null,overAt=0,noteT=0,held=false,trail=null;
  const G={W:0,H:0,ctx,mode:'start',score:0,best:+store.get(o.key+'-best')||0,keys:{},
    reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,
    add(n){G.score+=n;$('score').textContent=G.score},
    note(t){$('note').textContent=t;$('note').classList.add('on');clearTimeout(noteT);noteT=setTimeout(()=>$('note').classList.remove('on'),1000)},
    tone(f,d,type='sine',v=.1,slide){
      if(muted)return;
      try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();
        const s=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime;s.type=type;s.frequency.setValueAtTime(f,t);
        if(slide)s.frequency.exponentialRampToValueAtTime(slide,t+d);
        g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(g).connect(actx.destination);s.start(t);s.stop(t+d)}catch(e){}
    },
    end(why,feel='crash'){
      if(G.mode!=='play')return;
      G.mode='over';overAt=performance.now();buzz(feel);feel==='good'?G.tone(523,.4,'triangle',.14,1046):G.tone(110,.45,'sawtooth',.12,60);
      const nb=G.score>G.best;if(nb){G.best=G.score;store.set(o.key+'-best',G.best)}
      $('why').textContent=why;$('final').textContent=G.score;$('fb').textContent=nb?'New best!':'Best '+G.best;
      showBest();setTimeout(()=>{if(G.mode==='over')$('over').classList.remove('hide')},700);
    }};
  const showBest=()=>$('best').textContent=G.best?'Best '+G.best:'';
  const setMute=()=>{$('mute').setAttribute('aria-label',muted?'Unmute sound':'Mute sound');
    $('mute').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="${muted?'M17 9l5 6M22 9l-5 6':'M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12'}"/></svg>`};
  function begin(){G.score=0;G.add(0);G.mode='play';held=false;$('start').classList.add('hide');$('over').classList.add('hide');o.reset(G)}
  function press(x,key=false){
    if(G.mode==='play'){held=true;o.press?.(G,x,key)}
    else if(G.mode==='start'||performance.now()-overAt>700)begin();
  }
  function release(key=false,lost=false){if(held){held=false;o.release?.(G,key===true,lost)}}
  function swiped(e){
    if(!trail||trail.id!==e.pointerId)return;
    const p=trail.pts,end=p[p.length-1],now=performance.now();
    let a=p.find(q=>end.t-q.t<110);if(a===end&&p.length>1)a=p[p.length-2]; // a stutter can leave a single late point
    const ms=end.t-a.t;
    const live=e.type==='pointerup'&&ms>0&&now-end.t<90;
    trail=null;if(G.mode==='play')o.swipe?.(G,live?{dx:end.x-p[0].x,dy:end.y-p[0].y,vx:(end.x-a.x)/ms*1000,vy:(end.y-a.y)/ms*1000}:{dx:0,dy:0,vx:0,vy:0});
  }
  $('game').addEventListener('contextmenu',e=>e.preventDefault());
  $('go').onclick=$('again').onclick=()=>begin();
  $('mute').onclick=()=>{muted=!muted;setMute();store.set('arcade-muted',muted?'1':'0');$('mute').blur()};
  $('game').addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;if(e.pointerType==='mouse')e.preventDefault();window.focus();fingers.set(e.pointerId,e.clientX);o.move?.(G,e.clientX,e.pointerType);
    if(G.mode==='play'&&!trail){trail={id:e.pointerId,pts:[{x:e.clientX,y:e.clientY,t:performance.now()}]};if(o.swipe&&e.pointerType==='mouse')try{$('game').setPointerCapture(e.pointerId)}catch(x){}}
    press(e.clientX)});
  addEventListener('pointermove',e=>{if(fingers.has(e.pointerId))fingers.set(e.pointerId,e.clientX);o.move?.(G,e.clientX,e.pointerType);
    if(trail&&trail.id===e.pointerId){const p=trail.pts;p.push({x:e.clientX,y:e.clientY,t:performance.now()});if(p.length>40)p.splice(1,1);if(G.mode==='play')o.drag?.(G,e.clientX-p[0].x,e.clientY-p[0].y)}});
  const lift=e=>{fingers.delete(e.pointerId);swiped(e);release(false,e.type==='pointercancel')};
  addEventListener('pointerup',lift);addEventListener('pointercancel',lift);addEventListener('blur',()=>{release(false,true);fingers.clear();G.keys={}});
  addEventListener('keydown',e=>{
    G.keys[e.key]=true;
    if(e.key.startsWith('Arrow'))e.preventDefault();
    if(e.code==='Space'||e.key==='ArrowUp'||(e.code==='Enter'&&e.target.tagName!=='BUTTON')){
      if(e.target.id==='mute')return;
      e.preventDefault();if(!e.repeat)press(G.W/2,true);
    }
  });
  addEventListener('keyup',e=>{delete G.keys[e.key];if(e.code==='Space'||e.key==='ArrowUp'||e.code==='Enter')release(true)});
  let dpr=1;
  const ro=new ResizeObserver(size);
  function size(){dpr=Math.min(devicePixelRatio||1,2);G.W=cv.clientWidth;G.H=cv.clientHeight;cv.width=Math.round(G.W*dpr);cv.height=Math.round(G.H*dpr);o.resize?.(G)}
  size();o.reset(G);setMute();showBest();ro.observe(cv);
  let last=performance.now();
  requestAnimationFrame(function frame(now){
    const dt=clamp((now-last)/1000,0,.05);last=now;
    if(G.W&&G.H){o.update(G,dt);ctx.setTransform(dpr,0,0,dpr,0,0);o.draw(G,ctx,now/1000)}
    requestAnimationFrame(frame);
  });
  return G;
}
