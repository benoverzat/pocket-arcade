// Distances are metres. The road is an endless list of short slices, each with a bend and a height.
const SEG=5,HALF=7,VIEW=150,BACK=7,EYE=4,VMAX=75,STAGE=1500,LANES=[-4.6,0,4.6];
const LAND=[
  {sky:['#22a7dd','#ffe3b3'],a:'#f1cf86',b:'#e8c173',hill:'#3d9a7c',sun:'#fff3c4',tree:'palm'},
  {sky:['#d9482f','#ffd27a'],a:'#dc9152',b:'#d08345',hill:'#a34a2c',sun:'#fff0b8',tree:'cactus'},
  {sky:['#101a4a','#e0578e'],a:'#2c5270',b:'#274a66',hill:'#1a2c5c',sun:'#ffe9f1',tree:'pine'}];
const PAINT=[['#ffd23f','#c98a10'],['#3fb8ff','#1c6fb3'],['#ffffff','#a9b4c4'],['#58d6a0','#1f8f66'],['#ff9350','#c2541c'],['#b48cff','#6d47bd']];
let road,first,bend,bendLeft,rise,lastY,cars,nextCar,pos,x,v,steer,clock,stage,shake,rough,tick,age,draft,fade,F=300,HOR=200;

function addSlice(){
  if(bendLeft--<=0){
    const hard=Math.min(1,.7+stage*.06);
    bend=Math.random()<.28?0:(Math.random()<.5?-1:1)*rand(.018,.062)*hard;bendLeft=Math.round(rand(40,90));rise=rand(-.5,.5);
  }
  const i=first+road.length,p=road[road.length-1]||{c:0,s:0,y:0};
  const c=p.c+(bend-p.c)*.06,s=p.s+(rise-p.y*.006-p.s)*.05;
  const o={i,c,s,y:i<30?0:p.y+s,land:Math.floor(i*SEG/STAGE)%LAND.length};
  if(i%4===0)o.tree={side:i%8?1:-1,off:HALF+3+Math.random()*14,k:rand(.8,1.25)};
  if(i>0&&i%(STAGE/SEG)===0)o.gate=true;
  road.push(o);
}
const at=z=>road[clamp(Math.floor(z/SEG)-first,0,road.length-1)];
const groundY=z=>{const a=at(z),b=at(z+SEG);return a.y+(b.y-a.y)*((z/SEG)%1)};

const game=kit({key:'turbocoast',title:'Turbo coast',
  lines:['Race the clock. Every checkpoint buys you more time.','Pass a car for 1 point, or squeeze by close for 2. Checkpoints are 5.','Hold the left or right side to steer, or use ← →. Hold both sides or ↓ to brake.'],
  resize(G){F=Math.min(G.W*1.05,G.H*.85);HOR=G.H*.42},
  reset(G){
    road=[];first=0;bend=0;bendLeft=45;rise=0;stage=0;pos=0;x=0;v=G.mode==='play'?12:0;steer=0;clock=33;shake=0;rough=0;tick=99;age=0;draft=0;fade=0;cars=[];nextCar=110;
    while(road.length<VIEW+30)addSlice();fillCars();if(G.mode==='play')G.note('Go!');
  },
  update(G,dt){
    if(shake>0)shake-=dt;fade=Math.max(0,fade-dt);
    if(G.mode==='start')return;
    const play=G.mode==='play',k=G.keys;age+=dt;
    let L=play&&(k.ArrowLeft||k.a||k.A),R=play&&(k.ArrowRight||k.d||k.D);
    if(play)for(const px of fingers.values())px<G.W/2?L=true:R=true;
    const brake=play&&(k.ArrowDown||k.s||k.S||(L&&R));
    steer+=((L&&R?0:R?1:L?-1:0)-steer)*Math.min(1,dt*9);
    const me=pos+BACK,off=Math.abs(x)>HALF-.6;
    // sitting right behind another car cuts the wind
    const lead=cars.find(c=>c.z-me>4&&c.z-me<24&&Math.abs(c.x-x)<1.7);
    if(play&&lead&&v>45){if(draft<=0)G.note('Slipstream');draft=1.1}else draft-=dt;
    const top=off?24:draft>0?VMAX*1.12:VMAX;
    if(!play)v=Math.max(0,v-38*dt);
    else if(brake)v=Math.max(8,v-55*dt);
    else if(v<top)v=Math.min(top,v+(5+24*(1-v/top))*dt);
    else v=Math.max(top,v-(off?48:12)*dt);
    const f=v/VMAX;
    x+=(steer*15*Math.min(1,f*1.6)-at(me).c*170*f*f)*dt;x=clamp(x,-13,13);
    pos+=v*dt;
    if(play&&off&&v>10){rough-=dt;if(rough<=0){rough=.16;buzz('tap');G.tone(70,.08,'sawtooth',.05)}}
    while((first+3)*SEG<pos){road.shift();first++}while(road.length<VIEW+30)addSlice();

    for(const c of cars){
      const ahead=cars.find(o=>o!==c&&o.x===c.x&&o.z>c.z&&o.z-c.z<13);c.z+=(ahead?Math.min(c.v,ahead.v):c.v)*dt;
      const dz=c.z-(pos+BACK),dx=Math.abs(c.x-x);
      if(play&&Math.abs(dz)<4.1&&dx<2){
        if(dz>-1){v=Math.min(v,c.v*.5);pos=c.z-BACK-4.3;c.z+=1.5;shake=.35;draft=0;buzz('crash');G.tone(95,.3,'sawtooth',.14,50);G.note('Crunch!')}
        else x+=Math.sign(x-c.x||1)*6*dt;
      }
      if(dz<-3.6&&!c.done){c.done=1;if(play){const close=dx<2.9;G.add(close?2:1);buzz(close?'good':'tick');if(close)G.note('Close pass +2');G.tone(close?740:520,.12,'triangle',.1,close?1110:600)}}
    }
    cars=cars.filter(c=>c.z>pos-25);fillCars();
    if(!play)return;
    const s=Math.floor((pos+BACK)/STAGE);
    if(s>stage){stage=s;fade=1;clock+=Math.max(26-s*.8,20.5);G.add(5);G.note('Checkpoint! More time');buzz('good');G.tone(523,.3,'triangle',.14,1046);tick=99}
    clock-=dt;
    if(clock<5.99&&Math.ceil(clock)<tick){tick=Math.ceil(clock);if(tick>0){buzz('tick');G.tone(880,.07,'square',.05)}}
    if(clock<=0){clock=0;G.end('Out of time!')}
  },
  draw(G,c){
    const{W,H}=G,here=at(pos+BACK),ld=LAND[here.land];
    c.save();if(shake>0&&!G.reduced)c.translate(rand(-9,9)*shake,rand(-9,9)*shake);
    backdrop(c,W,H,ld);if(fade>0){c.globalAlpha=fade;backdrop(c,W,H,LAND[(here.land+LAND.length-1)%LAND.length]);c.globalAlpha=1}
    c.fillStyle=ld.a;c.fillRect(-20,HOR,W+40,H);
    const camY=groundY(pos+BACK)+EYE,camX=x*.82,seen=[];
    const base=Math.floor(pos/SEG),part=(pos/SEG)%1;
    // each slice starts where the last one ended, so bends pile up toward the horizon
    // (shifted so the road is centred exactly where the player's car sits)
    const d0=-road[base-first].c*part,meIdx=(pos+BACK)/SEG-base;let wx=0,dx=d0;
    {let a=0,d=d0;for(let n=0;n<meIdx;n++){const t=Math.min(1,meIdx-n);a+=d*t;d+=road[base+n-first].c}wx=-a}
    let clip=H+30,prev=null;
    for(let n=0;n<VIEW;n++){
      const s=road[base+n-first];if(!s)break;
      const dz=Math.max((n-part)*SEG,1.6),k=F/dz,p={s,k,n,x:W/2+(wx-camX)*k,y:HOR-(s.y-camY)*k,wx};
      wx+=dx;dx+=s.c;
      if(prev&&p.y<clip&&prev.y>p.y)slice(c,W,prev,p,Math.min(clip,H+30));
      p.clip=clip;clip=Math.min(clip,p.y);seen.push(p);prev=p;
    }
    const list=[];
    for(const p of seen){
      if(p.n<1)continue;
      if(p.s.tree)list.push({z:p.s.i*SEG,p,f:()=>tree(c,LAND[p.s.land].tree,p.x+p.s.tree.side*p.s.tree.off*p.k,p.y,p.k*p.s.tree.k)});
      if(p.s.gate)list.push({z:p.s.i*SEG,p,f:()=>gate(c,p.x,p.y,p.k)});
    }
    for(const o of cars){
      const n=Math.floor(o.z/SEG)-base,a=seen[n],b=seen[n+1];if(!a||!b||o.z-pos<2.5)continue;
      const t=(o.z/SEG)%1,k=F/(o.z-pos),wxx=a.wx+(b.wx-a.wx)*t,wy=a.s.y+(b.s.y-a.s.y)*t;
      list.push({z:o.z,p:a,f:()=>car(c,W/2+(wxx-camX+o.x)*k,HOR-(wy-camY)*k,k,o.paint,0)});
    }
    if(G.mode!=='start')list.push({z:pos+BACK,p:null,f:()=>car(c,W/2+(x-camX)*F/BACK,HOR+EYE*F/BACK+(v>5&&!G.reduced?Math.sin(age*50)*.8:0),F/BACK,['#f0354b','#a81a35'],steer,draft>0)});
    list.sort((a,b)=>b.z-a.z);
    for(const o of list){
      if(o.p&&o.p.clip<H){c.save();c.beginPath();c.rect(-20,-H,W+40,H+o.p.clip);c.clip();o.f();c.restore()}else o.f();
    }
    c.restore();
    if(G.mode==='start')return;
    const low=clock<6&&G.mode==='play';
    c.textAlign='left';c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=8;c.fillStyle=low?'#ffd23f':'#fff';
    c.font='900 38px Rubik,system-ui,sans-serif';c.fillText(Math.ceil(clock),16,80);
    const tw=c.measureText(Math.ceil(clock)).width;c.font='700 15px Rubik,system-ui,sans-serif';c.fillText('sec',21+tw,80);
    c.fillStyle='#fff';c.textAlign='right';c.font='900 28px Rubik,system-ui,sans-serif';c.fillText(Math.round(v*3.6),W-62,H-20);
    c.font='700 15px Rubik,system-ui,sans-serif';c.fillText('km/h',W-16,H-20);c.shadowBlur=0;
    if(age<4&&G.mode==='play'){
      c.globalAlpha=Math.min(1,4-age)*.8;c.strokeStyle='#fff';c.lineWidth=7;c.lineCap=c.lineJoin='round';
      for(const s of[-1,1]){const ax=W/2+s*W*.4;c.beginPath();c.moveTo(ax-s*9,H*.62-20);c.lineTo(ax+s*9,H*.62);c.lineTo(ax-s*9,H*.62+20);c.stroke()}c.globalAlpha=1;
    }
  }
});
function fillCars(){ // single cars, or now and then two side by side: one lane always stays open
  while(nextCar<pos+VIEW*SEG){
    const free=[...LANES].sort(()=>Math.random()-.5),n=stage>0&&Math.random()<.25?2:1,sp=rand(36,50);
    for(let i=0;i<n;i++)cars.push({z:nextCar+i*3,x:free[i],v:sp,paint:PAINT[Math.floor(Math.random()*PAINT.length)]});
    nextCar+=rand(48,84)-Math.min(stage*3,20);
  }
}
function quad(c,x1,y1,w1,x2,y2,w2,col){c.fillStyle=col;c.beginPath();c.moveTo(x1-w1,y1);c.lineTo(x1+w1,y1);c.lineTo(x2+w2,y2);c.lineTo(x2-w2,y2);c.fill()}
function slice(c,W,a,b,clip){
  const l=LAND[a.s.land],odd=Math.floor(a.s.i/3)%2,y1=Math.min(a.y,clip)+.5;
  c.fillStyle=odd?l.a:l.b;c.fillRect(-20,b.y,W+40,y1-b.y);
  c.save();c.beginPath();c.rect(-20,b.y-1,W+40,clip-b.y+2.5);c.clip();
  quad(c,a.x,a.y+.9,(HALF+.8)*a.k,b.x,b.y,(HALF+.8)*b.k,odd?'#fff':'#f0354b');
  quad(c,a.x,a.y+.9,HALF*a.k,b.x,b.y,HALF*b.k,odd?'#4a4f5e':'#454a58');
  if(odd)for(const m of[-2.3,2.3])quad(c,a.x+m*a.k,a.y+.9,.13*a.k,b.x+m*b.k,b.y,.13*b.k,'#e9ecf2');
  c.restore();
}
function backdrop(c,W,H,l){
  const g=c.createLinearGradient(0,0,0,HOR);g.addColorStop(0,l.sky[0]);g.addColorStop(1,l.sky[1]);c.fillStyle=g;c.fillRect(-20,-20,W+40,HOR+22);
  c.fillStyle=l.sun;c.beginPath();c.arc(W*.7,HOR-H*.13,Math.min(W,H)*.075,0,TAU);c.fill();
  const drift=pos*.00012+(at(pos+60).c)*1.5;c.fillStyle=l.hill;c.beginPath();c.moveTo(-20,HOR+3);
  for(let i=0;i<=40;i++){const u=i/40*3+drift;c.lineTo(-20+i/40*(W+40),HOR-H*(.035+.03*Math.sin(u*3.1)+.018*Math.sin(u*7.3+1)))}
  c.lineTo(W+20,HOR+3);c.fill();
}
function tree(c,kind,x,y,k){
  if(k<.9)return;c.save();c.translate(x,y);c.scale(k,k);
  if(kind==='palm'){
    c.strokeStyle='#9a6236';c.lineWidth=.5;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.8,-3.5,.2,-7);c.stroke();
    c.fillStyle='#1f8a62';for(const a of[-2.9,-2.2,-1.2,-.4,.3,3.4]){c.save();c.translate(.2,-7);c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(1.8,-1.4,3.9,.4);c.quadraticCurveTo(1.8,-.3,0,0);c.fill();c.restore()}
  }else if(kind==='cactus'){
    c.strokeStyle='#3c8a55';c.lineCap=c.lineJoin='round';c.lineWidth=.95;c.beginPath();c.moveTo(0,-.2);c.lineTo(0,-5);c.stroke();
    c.lineWidth=.7;c.beginPath();c.moveTo(0,-2);c.lineTo(-1.5,-2);c.lineTo(-1.5,-3.7);c.moveTo(0,-2.7);c.lineTo(1.5,-2.7);c.lineTo(1.5,-4.4);c.stroke();
  }else{
    c.fillStyle='#4a3350';c.fillRect(-.25,-1.2,.5,1.2);c.fillStyle='#17455a';for(const[w,b,t]of[[2.2,-1,-4],[1.7,-2.8,-5.6],[1.2,-4.5,-7]]){c.beginPath();c.moveTo(-w,b);c.lineTo(0,t);c.lineTo(w,b);c.fill()}
  }
  c.restore();
}
function gate(c,x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);
  c.fillStyle='#fff';c.fillRect(-9,-7,.6,7);c.fillRect(8.4,-7,.6,7);c.fillStyle='#f0354b';c.fillRect(-9,-8.2,18,2.2);
  for(let i=0;i<30;i++){c.fillStyle=i%2?'#fff':'#1b1530';c.fillRect(-9+i*.6,-6,.6,.45);c.fillStyle=i%2?'#1b1530':'#fff';c.fillRect(-9+i*.6,-5.55,.6,.45)}
  c.fillStyle='#fff';c.font='900 1.5px Rubik,system-ui,sans-serif';c.textAlign='center';c.fillText('Checkpoint',0,-6.6);c.restore();
}
function car(c,x,y,k,[main,dark],turn,wind){ // seen from behind, 2.3 m wide
  c.save();c.translate(x,y);c.scale(k,k);
  c.fillStyle='rgba(20,20,35,.35)';c.beginPath();c.ellipse(0,0,1.4,.2,0,0,TAU);c.fill();
  c.rotate(turn*.035);const box=(a,b,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(a,b,w,h,r);c.fill()},t=turn*.16;
  box(-1.12,-.5,.45,.52,.1,'#1b1d24');box(.67,-.5,.45,.52,.1,'#1b1d24');
  c.fillStyle=dark;c.beginPath();c.moveTo(-.8,-.8);c.lineTo(-.55+t,-1.36);c.lineTo(.55+t,-1.36);c.lineTo(.8,-.8);c.fill();
  c.fillStyle='#bfeaff';c.beginPath();c.moveTo(-.64,-.82);c.lineTo(-.46+t,-1.25);c.lineTo(.46+t,-1.25);c.lineTo(.64,-.82);c.fill();
  box(-1.18,-.88,2.36,.68,.2,main);box(-1.18,-.42,2.36,.24,.1,dark);
  for(const s of[-1,1])box(s*.78-.27,-.76,.54,.2,.08,'#ffe1d8'),box(s*.78-.2,-.72,.4,.12,.05,'#ff5a4f');
  box(-.3,-.38,.6,.17,.03,'#f7f3ea');
  if(wind){c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=.06;c.lineCap='round';for(const s of[-1,1])for(let i=0;i<3;i++){const yy=-.4-i*.42;c.beginPath();c.moveTo(s*(1.4+i*.1),yy);c.lineTo(s*(2.2+i*.2+Math.random()*.4),yy+.2);c.stroke()}}
  c.restore();
}
