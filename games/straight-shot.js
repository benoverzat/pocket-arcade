// A bow swings at the bottom, a line of balloons rises straight above it. The arrow flies exactly where it points,
// so the nearer to upright, the further up the line it keeps popping. The world is 100 units tall.
const ARROWS=8,FIRST=12,SWING=48*Math.PI/180; // arrows per game, balloons in the first line, how far the bow leans each way
const START=65,FASTER=1.045,FASTEST=140;      // swing speed through the middle in degrees a second, growth per shot, limit
const BOWY=93,LOW=76,BIG=3.2,SMALL=1.45,FLY=190,SCALE=[0,2,4,5,7,9,11];
const BEAT=.075; // seconds between pops: any closer and the separate vibrations blur into one
let S=1,VW=100,bellY=14.6,ring=0,high=22.3,count=FIRST,next=FIRST,size=[],dist=[],phase=0,aim=0,shots,left,line,hue=0,shot,wait,grow,bits=[],perfects,bestShot,flash=0;
const speed=()=>Math.min(START*FASTER**shots,FASTEST)*Math.PI/180/SWING;
const far=i=>dist[i]; // distance from the bow to a balloon
// Long lines have tiny balloons on top. The .0204 keeps those hittable: at full swing speed the bow moves 2.3 degrees a frame.
const hits=(i,a)=>far(i)*Math.abs(Math.sin(a))<Math.max(size[i]+.4,far(i)*.0204);
function lineUp(){ // balloons shrink evenly on the way up, and sit closer together as they do
  size=Array.from({length:count},(_,i)=>BIG+(SMALL-BIG)*i/(count-1));
  dist=[0];for(let i=1;i<count;i++)dist[i]=dist[i-1]+size[i-1]+size[i];
  const k=(LOW-high)/dist[count-1];dist=dist.map(d=>BOWY-LOW+d*k);size=size.map(r=>r*Math.min(1,k/1.17));
}

const game=kit({key:'straightshot',title:'Straight shot',
  lines:['The bow swings from side to side. Tap to fire the way it points.','The closer to straight up, the more balloons you pop. They get smaller toward the top. Pop a whole line to ring the bell, get the arrow back and add a balloon to the next line.','Tap, click or press Space'],
  resize(G){S=G.H/100;VW=G.W/S;bellY=Math.max(14.6,(42+clamp(G.W*.1,48,76))/S+.8);high=bellY+7.7;lineUp()},
  reset(){next=FIRST;shots=0;left=ARROWS;perfects=0;bestShot=0;ring=0;shot=null;wait=0;bits=[];phase=-Math.PI/2;fresh()},
  press(G){
    if(shot||wait>0||left<1)return;
    shot={a:aim,s:11,n:0,v:FLY,t:1};left--;shots++;buzz('tick');G.tone(300,.16,'triangle',.12,120);
  },
  update(G,dt){
    flash=Math.max(0,flash-dt*2);grow=Math.min(1,grow+dt*3.2);ring=Math.max(0,ring-dt*.7);
    for(const b of bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=90*dt;b.t-=dt}bits=bits.filter(b=>b.t>0);
    if(!shot&&!(wait>0)&&G.mode!=='over'){phase+=speed()*dt;aim=Math.sin(phase)*SWING}
    if(G.mode!=='play')return;
    if(shot&&!shot.done){
      const along=Math.cos(shot.a),reach=i=>far(i)*along-size[i],up=line.findIndex((b,i)=>b.on&&hits(i,shot.a));
      if(up>0)shot.v=Math.min(FLY,(reach(up)-reach(up-1))/BEAT);else if(up<0)shot.v+=(FLY-shot.v)*Math.min(1,dt*9); // one pop per beat, then away
      shot.s+=shot.v*dt;shot.t+=dt;
      line.forEach((b,i)=>{if(b.on&&shot.t>BEAT-.012&&hits(i,shot.a)&&shot.s>=reach(i))pop(G,b,i)});
      if(shot.n===count&&!shot.rang&&shot.t>BEAT-.012&&shot.s>=BOWY-bellY-4.6)ringBell(G);
      if(shot.s>118||Math.abs(Math.sin(shot.a)*shot.s)>VW/2+12){shot.done=true;landed(G)}
    }else if(wait>0&&(wait-=dt)<=0){
      shot=null;
      if(left)fresh();else G.end('Out of arrows! Best shot: '+bestShot+(bestShot===1?' balloon':' balloons'),'good');
    }
  },
  draw(G,c){
    const{W,H}=G,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#41216b');g.addColorStop(.55,'#b0487f');g.addColorStop(1,'#ffb072');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.save();c.scale(S,S);
    c.fillStyle='rgba(255,226,205,.16)';for(let i=0;i<Math.ceil(VW/34)+1;i++){const x=i*34+(i%2?4:-6),y=24+(i*29)%46;c.beginPath();c.arc(x,y,4,0,TAU);c.arc(x+6,y-2.4,5.6,0,TAU);c.arc(x+12,y,4,0,TAU);c.rect(x,y,12,4);c.fill()}
    c.fillStyle='#7d3269';c.beginPath();c.moveTo(0,100);for(let x=0;x<=VW+3;x+=3)c.lineTo(x,92-Math.abs(Math.sin(x*.045+1))*7);c.lineTo(VW+3,100);c.fill();
    c.fillStyle='#4b1f55';c.fillRect(0,95,VW,5);
    const mx=VW/2;
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=.22;c.beginPath();const lit=line.map((b,i)=>b.on?i:-1).filter(i=>i>=0);
    if(lit.length){c.moveTo(mx,BOWY-far(lit[lit.length-1]));c.lineTo(mx,BOWY-far(lit[0])+size[lit[0]]*1.8)}c.stroke();
    line.forEach((b,i)=>{if(b.on)balloon(c,mx,BOWY-far(i),size[i]*clamp(grow*2.2-i*1.2/count,0,1),b.c)});
    for(const b of bits){c.globalAlpha=Math.min(1,b.t*3);c.fillStyle=b.c;c.save();c.translate(b.x,b.y);c.rotate(b.t*9);c.fillRect(-.7,-.35,1.4,.7);c.restore()}c.globalAlpha=1;
    bow(c,mx,BOWY,shot?shot.a:aim,!shot&&(left>0||G.mode==='start'));
    if(shot&&!shot.done)arrow(c,mx+Math.sin(shot.a)*shot.s,BOWY-Math.cos(shot.a)*shot.s,shot.a,1);
    bell(c,mx,bellY);
    if(G.mode!=='start')for(let i=0;i<left;i++)arrow(c,3+i*2.3,90,0,.62);
    c.restore();
    if(flash>0&&!G.reduced){c.fillStyle=`rgba(255,226,122,${flash*.45})`;c.fillRect(0,0,W,H)}
  }
});
function fresh(){grow=0;count=next;lineUp();hue=(hue+47)%360;line=Array.from({length:count},(_,i)=>({on:true,c:(hue+i*28)%360}))}
function pop(G,b,i){
  b.on=false;shot.n++;shot.t=0;G.add(1);buzz('tap');G.tone(330*2**((SCALE[(shot.n-1)%7]+12*Math.floor((shot.n-1)/7))/12),.13,'triangle',.13);
  for(let k=0;k<(G.reduced?4:9);k++){const a=rand(0,TAU),v=rand(8,30);bits.push({x:VW/2,y:BOWY-far(i),vx:Math.cos(a)*v,vy:Math.sin(a)*v-10,t:rand(.35,.7),c:`hsl(${b.c} 90% 62%)`})}
}
function landed(G){
  const n=shot.n;bestShot=Math.max(bestShot,n);wait=n?.55:.4;
  if(n===count){left++;next=count+1;perfects++;wait=.8}
  else{perfects=0;G.note(n?n+' popped':'Missed!');if(!n){buzz('crash');G.tone(160,.25,'sawtooth',.07,90)}}
}
function ringBell(G){
  shot.rang=true;ring=1;flash=1;buzz('streak',2+perfects*2);G.note('Whole line! Next up: '+(count+1)+' balloons');
  [[1,1.7,.13],[2,1.3,.08],[2.76,.9,.06],[5.4,.45,.035]].forEach(([k,d,v])=>G.tone(880*k,d,'sine',v)); // a bell's overtones, the high ones fading first
}
function bell(c,x,y){ // hangs from y and swings about it
  const t=1-ring,a=Math.sin(t*34)*ring*ring*.6,lag=Math.sin(t*34-1)*ring*ring*.9;
  if(ring>0){c.strokeStyle='#ffe27a';c.lineWidth=.45;c.lineCap='round';c.globalAlpha=ring;for(const d of[-1,1])for(let i=0;i<3;i++){const q=4.6+i*1.7+t*3;c.beginPath();c.arc(x,y+2.6,q,d>0?-.5:Math.PI-.5,d>0?.5:Math.PI+.5);c.stroke()}c.globalAlpha=1}
  c.save();c.translate(x,y);c.rotate(a);
  c.strokeStyle='#e0a010';c.lineWidth=.5;c.beginPath();c.arc(0,.35,.6,0,TAU);c.stroke();
  c.save();c.translate(0,1.2);c.rotate(lag-a);c.fillStyle='#b8740c';c.beginPath();c.arc(0,3.5,.75,0,TAU);c.fill();c.restore();
  c.fillStyle='#ffc928';c.beginPath();c.moveTo(-2.7,4.3);c.quadraticCurveTo(-1.75,3.6,-1.7,2.4);c.quadraticCurveTo(-1.6,.8,0,.8);c.quadraticCurveTo(1.6,.8,1.7,2.4);c.quadraticCurveTo(1.75,3.6,2.7,4.3);c.fill();
  c.fillStyle='#e0a010';c.beginPath();c.roundRect(-2.8,3.85,5.6,.7,.35);c.fill();
  c.fillStyle='rgba(255,255,255,.65)';c.beginPath();c.ellipse(-.75,2.2,.28,.8,.15,0,TAU);c.fill();
  c.restore();
}
function balloon(c,x,y,r,h){
  if(r<=0)return;
  c.fillStyle=`hsl(${h} 75% 42%)`;c.beginPath();c.moveTo(x,y+r*1.05);c.lineTo(x-r*.3,y+r*1.5);c.lineTo(x+r*.3,y+r*1.5);c.fill();
  c.fillStyle=`hsl(${h} 88% 60%)`;c.beginPath();c.ellipse(x,y,r,r*1.14,0,0,TAU);c.fill();
  c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(x-r*.36,y-r*.42,r*.2,r*.34,.5,0,TAU);c.fill();
}
function arrow(c,x,y,a,k){ // x,y is the tip
  c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
  c.strokeStyle='#ffe9c9';c.lineWidth=.7;c.beginPath();c.moveTo(0,1);c.lineTo(0,10.5);c.stroke();
  c.fillStyle='#fff';c.beginPath();c.moveTo(0,-.6);c.lineTo(1.25,2.4);c.lineTo(0,1.7);c.lineTo(-1.25,2.4);c.fill();
  c.fillStyle='#ffd23f';for(const d of[-1,1]){c.beginPath();c.moveTo(0,8);c.lineTo(d*1.2,9.2);c.lineTo(d*1.2,11.6);c.lineTo(0,10.4);c.fill()}
  c.restore();
}
function bow(c,x,y,a,loaded){
  c.save();c.translate(x,y);
  c.fillStyle='#2f1238';c.beginPath();c.moveTo(-4,7);c.lineTo(-1.2,0);c.lineTo(1.2,0);c.lineTo(4,7);c.fill();
  c.rotate(a);c.lineCap='round';const pull=loaded?1.2:-4;
  if(loaded){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=.5;c.setLineDash([.1,1.7]);c.beginPath();c.moveTo(0,-13);c.lineTo(0,-22);c.stroke();c.setLineDash([])}
  c.strokeStyle='#fff';c.lineWidth=.3;c.beginPath();c.moveTo(-7.4,-3.4);c.lineTo(0,pull);c.lineTo(7.4,-3.4);c.stroke();
  c.strokeStyle='#ffd23f';c.lineWidth=1.3;c.beginPath();c.moveTo(-7.4,-3.4);c.quadraticCurveTo(-4.6,-7.6,0,-7.6);c.quadraticCurveTo(4.6,-7.6,7.4,-3.4);c.stroke();
  c.strokeStyle='#c98a2b';c.lineWidth=1.1;c.beginPath();c.moveTo(0,0);c.lineTo(0,-7.4);c.stroke();
  c.fillStyle='#fff';c.beginPath();c.arc(0,0,1.2,0,TAU);c.fill();
  if(loaded)arrow(c,0,-11,0,1);
  c.restore();
}
