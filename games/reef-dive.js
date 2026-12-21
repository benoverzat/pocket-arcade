// World is 100 units tall; x runs as wide as the screen allows.
let S=1,VW=100,sub,cols,pearls,bubbles=[],speed,nextX,mid,holding,wreck,travel=0;
const FLOOR=93,CW=11;
const speedFor=n=>Math.min(30+n*.8,54)*clamp(VW/110,.68,1);
const gapFor=n=>Math.max(44-n*.55,28);

function addCol(G){
  const n=cols.made++,g=gapFor(n);
  mid=clamp(mid+rand(-27,27),g/2+8,FLOOR-g/2-6);
  cols.push({x:nextX,top:mid-g/2,bot:mid+g/2,hue:[352,18,322][n%3],seed:Math.random()*9});
  if(Math.random()<.65)pearls.push({x:nextX+CW/2+rand(20,26),y:clamp(mid+rand(-16,16),12,84)});
  nextX+=56;
}
const game=kit({key:'reefdive',title:'Reef dive',
  lines:['Hold to rise, let go to sink. Steer the submarine through the coral.','Each gap is 1 point and each pearl is 2.','Hold a finger, the mouse or Space'],
  resize(G){S=G.H/100;VW=G.W/S},
  reset(G){
    sub={x:Math.min(30,VW*.27),y:46,vy:0,tilt:0};cols=[];cols.made=0;pearls=[];holding=false;wreck=0;mid=48;
    nextX=VW+22;while(nextX<VW+120)addCol(G);
  },
  press(G){holding=true;if(G.mode==='play')buzz('tick'),G.tone(260,.08,'sine',.05,340)},
  release(){holding=false},
  update(G,dt){
    if(G.mode==='start'){sub.y=46+Math.sin(performance.now()/700)*3;travel+=dt*14;return}
    if(G.mode==='over'){sub.vy+=30*dt;sub.y=Math.min(sub.y+sub.vy*dt,FLOOR-3);sub.tilt+=(.5-sub.tilt)*dt*3;if(sub.y<FLOOR-4&&Math.random()<.4)bubble(sub.x,sub.y);return stepBubbles(dt)}
    speed=speedFor(G.score);const mv=speed*dt;travel+=mv;
    sub.vy=clamp(sub.vy+(holding?-105:88)*dt,-44,44);sub.y+=sub.vy*dt;
    if(sub.y<6){sub.y=6;sub.vy=Math.max(0,sub.vy)}
    if(sub.y>FLOOR-4){sub.y=FLOOR-4;sub.vy=Math.min(0,sub.vy)}
    sub.tilt+=(sub.vy/110-sub.tilt)*Math.min(1,dt*8);
    if(Math.random()<dt*(holding?16:4))bubble(sub.x-6,sub.y+1);
    nextX-=mv;for(const c of cols)c.x-=mv;for(const p of pearls)p.x-=mv;
    while(nextX<VW+120)addCol(G);
    for(const c of cols){
      if(!c.done&&c.x+CW/2<sub.x-4){c.done=1;buzz('tap');G.add(1);G.tone(520,.1,'triangle',.09)}
      for(const dx of[-2.6,2.6]){ // two circles make a capsule-shaped hull
        const px=sub.x+dx,nx=clamp(px,c.x-CW/2,c.x+CW/2);
        const hit=y=>Math.hypot(px-nx,sub.y-y)<2.7;
        if(hit(Math.min(sub.y,c.top))||hit(Math.max(sub.y,c.bot))){for(let i=0;i<14;i++)bubble(sub.x+rand(-4,4),sub.y+rand(-3,3));sub.vy=-8;G.end('Bumped the coral!');return}
      }
    }
    for(const p of pearls)if(Math.hypot(p.x-sub.x,p.y-sub.y)<6){p.got=1;buzz('good');G.add(2);G.note('Pearl +2');G.tone(880,.2,'sine',.12,1320)}
    pearls=pearls.filter(p=>!p.got&&p.x>-10);
    const made=cols.made;cols=cols.filter(c=>c.x>-15);cols.made=made;
    stepBubbles(dt,mv);
  },
  draw(G,c){
    const{W,H}=G,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#35c4cf');g.addColorStop(1,'#07536b');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    c.save();c.scale(S,S);
    c.fillStyle='rgba(255,255,255,.09)';for(let i=0;i<6;i++){const x=((i*41-travel*.08)%(VW+60)+VW+60)%(VW+60)-30;c.beginPath();c.moveTo(x,0);c.lineTo(x+11,0);c.lineTo(x-14,100);c.lineTo(x-38,100);c.fill()}
    hills(c,'#0f7f93',.15,72,9);hills(c,'#0b6a80',.35,82,6);
    for(const k of cols){coral(c,k,k.bot,FLOOR+2,1);coral(c,k,k.top,-2,-1)}
    c.fillStyle='#e8c98a';c.fillRect(0,FLOOR,VW,8);
    c.fillStyle='#cfa862';for(let i=0;i<VW/9+2;i++){const x=i*9-(travel%9);c.beginPath();c.ellipse(x,FLOOR+3.4+(i%2),2.6,.6,0,0,TAU);c.fill()}
    for(const p of pearls){c.fillStyle='#f7a8b8';c.beginPath();c.ellipse(p.x,p.y+1.6,3.6,1.8,0,0,Math.PI);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(p.x,p.y,2.1,0,TAU);c.fill();c.fillStyle='#cfe6ee';c.beginPath();c.arc(p.x+.6,p.y+.6,.9,0,TAU);c.fill()}
    c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=.35;for(const b of bubbles){c.beginPath();c.arc(b.x,b.y,b.r,0,TAU);c.stroke()}
    if(G.mode!=='start')submarine(c,sub.x,sub.y,sub.tilt);
    c.restore();
  }
});
function bubble(x,y){bubbles.push({x,y,r:rand(.4,1.3),life:rand(.8,1.8)})}
function stepBubbles(dt,mv=0){for(const b of bubbles){b.y-=16*dt;b.x-=mv*.7;b.life-=dt}bubbles=bubbles.filter(b=>b.life>0)}
function hills(c,col,rate,y,amp){
  c.fillStyle=col;c.beginPath();c.moveTo(0,100);
  for(let x=0;x<=VW+4;x+=4){const u=x+travel*rate;c.lineTo(x,y+Math.sin(u*.06)*amp+Math.sin(u*.13+2)*amp*.4)}
  c.lineTo(VW+4,100);c.fill();
}
function coral(c,k,from,to,dir){ // a column of rounded coral with its lip at `from`
  const x=k.x,w=CW,main=`hsl(${k.hue} 78% 60%)`,dark=`hsl(${k.hue} 62% 44%)`,light=`hsl(${k.hue} 92% 76%)`;
  c.fillStyle=main;c.beginPath();c.roundRect(x-w/2+1,Math.min(from,to),w-2,Math.abs(to-from),2);c.fill();
  c.fillStyle=dark;c.fillRect(x+1.6,Math.min(from+dir*3,to),2.8,Math.abs(to-from)-3);
  c.fillStyle=main;c.beginPath();c.roundRect(x-w/2,Math.min(from,from+dir*5),w,5,2.4);c.fill();
  c.fillStyle=light;c.beginPath();c.roundRect(x-w/2+1.2,from+(dir>0?1:-2),w-4.5,1,.5);c.fill();
  for(let y=from+dir*11,i=0;dir>0?y<to:y>to;y+=dir*10,i++){c.fillStyle=light;c.beginPath();c.arc(x+(i%2?2.4:-2.4),y,1,0,TAU);c.fill()}
}
function submarine(c,x,y,tilt){
  c.save();c.translate(x,y);c.rotate(tilt);
  const spin=Math.abs(Math.sin(performance.now()/60));
  c.fillStyle='#8a3b12';c.beginPath();c.ellipse(-6.9,0,.6,.8+2.2*spin,0,0,TAU);c.fill();
  c.fillStyle='#e58a1f';c.beginPath();c.roundRect(-1.8,-5.3,4,3.2,.8);c.fill();
  c.strokeStyle='#e58a1f';c.lineWidth=.8;c.beginPath();c.moveTo(.4,-5);c.lineTo(.4,-7.2);c.lineTo(2.2,-7.2);c.stroke();
  c.fillStyle='#ffd23f';c.beginPath();c.ellipse(0,0,6.6,3.5,0,0,TAU);c.fill();
  c.save();c.clip();c.fillStyle='#e9a21c';c.beginPath();c.ellipse(0,3.4,8,2.6,0,0,TAU);c.fill();c.restore();
  for(const[px,r]of[[2.7,1.55],[-1.2,1.05]]){c.fillStyle='#8a3b12';c.beginPath();c.arc(px,-.4,r+.45,0,TAU);c.fill();c.fillStyle='#c8f4ff';c.beginPath();c.arc(px,-.4,r,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(px-.4,-.8,r*.3,0,TAU);c.fill()}
  c.restore();
}
