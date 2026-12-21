// Playfield is 100 units wide and as tall as the screen allows.
let S=1,OX=0,VH=130,sled,balls,blocks,fish,shards=[],lives,level,wide,ready;
const COLS=7,BW=100/COLS,BH=6.4,TOP=27,R=1.9;
const SHAPES=[(r,c)=>true,(r,c)=>(r+c)%2===0||r<2,(r,c)=>Math.abs(c-3)<=r+1,(r,c)=>c!==3||r%2===0,(r,c)=>(c%2===0)||r===0];
const spd=()=>Math.min(68+level*5,104);

function build(){
  blocks=[];const rows=Math.min(3+level,7),shape=SHAPES[(level-1)%SHAPES.length];
  for(let r=0;r<rows;r++)for(let c=0;c<COLS;c++)if(shape(r,c))blocks.push({x:c*BW+.5,y:TOP+r*(BH+1),w:BW-1,h:BH,hp:level>1&&r<Math.min(level-1,3)?2:1,hue:196+r*5,fish:Math.random()<.15?(Math.random()<.5?'ball':'wide'):null});
  if(!blocks.some(b=>b.fish))blocks[Math.floor(Math.random()*blocks.length)].fish='ball';
}
function serve(){ready=true;balls=[{x:sled.x,y:0,vx:0,vy:0}]}
const sledY=()=>VH-13,sledW=()=>wide>0?34:23;
const moveTo=x=>{sled.x=clamp(x,sledW()/2,100-sledW()/2)};
const game=kit({key:'icebreaker',title:'Ice breaker',
  lines:['Slide the sled to bounce the snowball and smash the ice.','Catch thawed fish: gold adds a snowball, pink stretches the sled.','Drag or use ← →, then tap or press Space to throw'],
  resize(G){S=Math.min(G.W,G.H*.78)/100;OX=(G.W-100*S)/2;VH=G.H/S},
  reset(){level=1;lives=3;wide=0;sled={x:50};fish=[];shards=[];build();serve()},
  move(G,x){if(G.mode==='play')moveTo((x-OX)/S)},
  press(G){if(!ready)return;ready=false;buzz('tick');const a=rand(-.45,.45),v=spd();balls[0].vx=Math.sin(a)*v;balls[0].vy=-Math.cos(a)*v;G.tone(420,.1,'triangle',.1)},
  update(G,dt){
    for(const s of shards){s.vy+=160*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.t-=dt}shards=shards.filter(s=>s.t>0);
    if(G.mode!=='play')return;
    const k=(G.keys.ArrowRight||G.keys.d?1:0)-(G.keys.ArrowLeft||G.keys.a?1:0);moveTo(sled.x+k*105*dt);
    if(wide>0)wide-=dt;
    if(ready){balls[0].x=sled.x;balls[0].y=sledY()-R-.2;return}
    for(let i=0;i<5;i++)for(const b of balls)step(G,b,dt/5);
    balls=balls.filter(b=>b.y<VH+4);
    for(const f of fish){f.y+=30*dt;if(f.y>sledY()-2&&f.y<sledY()+5&&Math.abs(f.x-sled.x)<sledW()/2+2){
      f.got=1;buzz('good');G.add(5);G.tone(780,.2,'sine',.14,1170);
      if(f.kind==='wide'){wide=12;G.note('Longer sled')}else{const a=rand(-.6,.6),v=spd();balls.push({x:sled.x,y:sledY()-R-1,vx:Math.sin(a)*v,vy:-Math.cos(a)*v});G.note('Extra snowball')}}}
    fish=fish.filter(f=>!f.got&&f.y<VH+5);
    if(!blocks.length){level++;G.add(10);buzz('good');G.note('Level '+level);G.tone(523,.3,'triangle',.14,1046);fish=[];build();serve();return}
    if(!balls.length){lives--;if(lives<=0){G.end('Out of snowballs!');return}wide=0;buzz('crash');G.tone(200,.3,'triangle',.12,90);G.note(lives===1?'Last snowball':lives+' snowballs left');serve()}
  },
  draw(G,c){
    const{W,H}=G,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2f6fae');g.addColorStop(1,'#f7b8a8');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    const peaks=(col,y,a,n)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let i=0;i<=n;i++){c.lineTo(i/n*W,H*(y+(i%2?0:a)+(i%3)*.02))}c.lineTo(W,H);c.fill()};
    peaks('#d79fb0',.6,.13,8);peaks('#8fa6cc',.72,.1,11);
    c.save();c.translate(OX,0);c.scale(S,S);
    if(OX>1){c.fillStyle='rgba(18,58,99,.22)';c.fillRect(0,0,100,VH)}
    c.fillStyle='#eef7fd';c.fillRect(-OX/S,VH-6.5,W/S+1,8);c.fillStyle='#bcdcf0';c.fillRect(-OX/S,VH-2.6,W/S+1,4);
    for(const b of blocks)ice(c,b);
    for(const f of fish)fishy(c,f.x,f.y,f.kind);
    for(const s of shards){c.globalAlpha=Math.min(1,s.t*2);c.fillStyle='#e4f7ff';c.beginPath();c.moveTo(s.x,s.y-s.r);c.lineTo(s.x+s.r,s.y+s.r);c.lineTo(s.x-s.r,s.y+s.r*.4);c.fill()}c.globalAlpha=1;
    if(G.mode!=='start'){
      penguin(c,sled.x,sledY(),sledW());
      for(const b of balls){c.fillStyle='#fff';c.beginPath();c.arc(b.x,b.y,R,0,TAU);c.fill();c.fillStyle='#b9d4ea';c.beginPath();c.arc(b.x+.5,b.y+.5,R*.55,0,TAU);c.fill()}
      for(let i=0;i<lives;i++){c.fillStyle='#fff';c.beginPath();c.arc(4+i*5,VH-3.2,1.7,0,TAU);c.fill();c.strokeStyle='#5f86ad';c.lineWidth=.4;c.stroke()}
    }
    c.restore();
  }
});
function step(G,b,dt){
  b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.x<R){b.x=R;b.vx=Math.abs(b.vx)}if(b.x>100-R){b.x=100-R;b.vx=-Math.abs(b.vx)}if(b.y<R){b.y=R;b.vy=Math.abs(b.vy)}
  const sy=sledY(),w=sledW()/2;
  if(b.vy>0&&b.y>sy-R&&b.y<sy+3&&Math.abs(b.x-sled.x)<w+R){
    const a=clamp((b.x-sled.x)/w,-1,1)*1.05,v=spd();b.vx=Math.sin(a)*v;b.vy=-Math.cos(a)*v;b.y=sy-R;buzz('tick');G.tone(300,.07,'triangle',.09);
  }
  for(const k of blocks){
    const nx=clamp(b.x,k.x,k.x+k.w),ny=clamp(b.y,k.y,k.y+k.h),dx=b.x-nx,dy=b.y-ny;
    if(dx*dx+dy*dy>=R*R)continue;
    if(Math.abs(dx)>Math.abs(dy)){b.vx=Math.abs(b.vx)*Math.sign(dx);b.x=nx+Math.sign(dx)*R}
    else{const s=Math.sign(dy)||-Math.sign(b.vy);b.vy=Math.abs(b.vy)*s;b.y=(s>0?k.y+k.h:k.y)+s*R}
    const v=spd();if(Math.abs(b.vy)<v*.25){b.vy=v*.25*(Math.sign(b.vy)||1);b.vx=Math.sign(b.vx||1)*Math.sqrt(v*v-b.vy*b.vy)}
    k.hp--;buzz('tap');for(let i=0;i<(k.hp?3:9);i++)shards.push({x:rand(k.x,k.x+k.w),y:k.y+k.h/2,vx:rand(-30,30),vy:rand(-45,10),r:rand(.5,1.5),t:rand(.4,.8)});
    if(k.hp>0)G.tone(620,.06,'square',.04);
    else{G.add(1);G.tone(900+Math.random()*300,.09,'triangle',.1);blocks.splice(blocks.indexOf(k),1);if(k.fish)fish.push({x:k.x+k.w/2,y:k.y+k.h/2,kind:k.fish})}
    break;
  }
}
function ice(c,b){
  const L=b.hp>1?48:70;
  c.fillStyle=`hsl(${b.hue} 70% ${L-16}%)`;c.beginPath();c.roundRect(b.x,b.y,b.w,b.h,1.2);c.fill();
  c.fillStyle=`hsl(${b.hue} 80% ${L}%)`;c.beginPath();c.roundRect(b.x,b.y,b.w,b.h-1.3,1.2);c.fill();
  if(b.fish)c.globalAlpha=.75,fishy(c,b.x+b.w/2,b.y+b.h/2-.5,b.fish),c.globalAlpha=1;
  c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.roundRect(b.x+1.2,b.y+.9,b.w*.42,.8,.4);c.fill();
}
function fishy(c,x,y,kind){
  c.fillStyle=kind==='ball'?'#ffc02e':'#ff6f91';c.beginPath();c.ellipse(x,y,2.6,1.6,0,0,TAU);c.fill();
  c.beginPath();c.moveTo(x-2,y);c.lineTo(x-4.2,y-1.6);c.lineTo(x-4.2,y+1.6);c.fill();
  c.fillStyle='#1b1530';c.beginPath();c.arc(x+1.4,y-.4,.4,0,TAU);c.fill();
}
function penguin(c,x,y,w){ // sled deck sits at y, the penguin rides behind it
  c.fillStyle='#1d2b44';c.beginPath();c.ellipse(x,y+.6,3.6,4.2,0,Math.PI,TAU);c.fill();
  c.fillStyle='#fff';c.beginPath();c.ellipse(x,y+.8,2.4,3,0,Math.PI,TAU);c.fill();
  c.fillStyle='#1d2b44';for(const s of[-1,1]){c.beginPath();c.arc(x+s*.9,y-1,.42,0,TAU);c.fill()}
  c.fillStyle='#ff9d2e';c.beginPath();c.moveTo(x-.8,y-.5);c.lineTo(x+.8,y-.5);c.lineTo(x,y+.5);c.fill();
  c.fillStyle='#ff5d6c';c.beginPath();c.roundRect(x-w/2,y,w,2.6,1.3);c.fill();
  c.fillStyle='#c52e44';c.beginPath();c.roundRect(x-w/2+1,y+1.6,w-2,1,.5);c.fill();
  c.strokeStyle='#5b3320';c.lineWidth=.8;c.beginPath();c.moveTo(x-w/2+3,y+2.6);c.lineTo(x-w/2+3,y+5);c.moveTo(x+w/2-3,y+2.6);c.lineTo(x+w/2-3,y+5);c.moveTo(x-w/2+.5,y+5.2);c.lineTo(x+w/2-1,y+5.2);c.quadraticCurveTo(x+w/2+1.5,y+5,x+w/2+1,y+3);c.stroke();
}
