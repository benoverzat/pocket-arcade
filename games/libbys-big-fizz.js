// The shaft is 100 units wide. y runs downward, so climbing means y gets smaller.
const GRAV=150,HOP=-96,SPRING=-172,NEED=5,ZONE=900,FEAST=8;
const SKY=[['#5d9dbd','#d3eaf3'],['#5a1a1c','#d8743c'],['#131a3c','#5b6db0']];
let S=1,OX=0,VH=150,lib,ledges,cans,avos,cam,topY,target,meter,rocket,foam=[],high,lastAvo,face,boxes,feast,nextBox;

const game=kit({key:'libbysbigfizz',title:"Libby's Big Fizz",
  lines:['Help Libby bounce to the top of the world\'s tallest fridge.',`Grab Diet Cokes: every ${NEED} cans set off a fizz rocket. Mints are springs, and evil avocados are bad news unless you squash them from above.`,`Open a take-out carton for ${FEAST} seconds of noodle power: cans fly to you and avocados can't hurt you.`,'Slide a finger or the mouse to steer, or use ← →.','<small>A fan-made game, not affiliated with The Coca-Cola Company.</small>'],
  resize(G){S=Math.min(G.W/100,G.H/135);OX=(G.W-100*S)/2;VH=G.H/S},
  reset(){
    lib={x:50,y:0,vx:0,vy:HOP,sq:0};target=50;meter=0;rocket=0;foam=[];high=0;face=1;lastAvo=-400;boxes=[];feast=0;nextBox=rand(180,300);
    ledges=[{x:50,y:4,w:100,kind:'floor'}];cans=[];avos=[];topY=4;cam=-VH+22;grow();
  },
  move(G,x){if(G.mode==='play')target=clamp((x-OX)/S,4,96)},
  update(G,dt){
    for(const f of foam){f.x+=f.vx*dt;f.y+=f.vy*dt;f.t-=dt}foam=foam.filter(f=>f.t>0);
    if(G.mode==='start')return;
    const k=G.keys,turn=(k.ArrowRight||k.d?1:0)-(k.ArrowLeft||k.a?1:0),play=G.mode==='play';
    if(!play){lib.vy+=GRAV*dt;lib.y+=lib.vy*dt;return}
    if(turn)target=clamp(lib.x+turn*14,4,96);
    const want=clamp((target-lib.x)*9,-115,115);lib.vx+=(want-lib.vx)*Math.min(1,dt*14);lib.x=clamp(lib.x+lib.vx*dt,4,96);
    if(Math.abs(lib.vx)>6)face=Math.sign(lib.vx);lib.sq=Math.max(0,lib.sq-dt*5);
    const was=lib.y;
    if(rocket>0){
      rocket-=dt;lib.vy=-200*Math.min(1,.35+rocket);
      for(let i=0;i<3;i++)foam.push({x:lib.x+rand(-2,2),y:lib.y+5,vx:rand(-16,16),vy:rand(20,70),r:rand(.8,2.4),t:rand(.3,.8)});
      if(rocket<=0)lib.vy=-90;
    }else lib.vy=Math.min(lib.vy+GRAV*dt,130);
    lib.y+=lib.vy*dt;
    for(const l of ledges){
      if(l.kind==='slide'){l.x+=l.v*dt;if(l.x<l.w/2||l.x>100-l.w/2){l.x=clamp(l.x,l.w/2,100-l.w/2);l.v*=-1}}
      if(l.gone){l.vy+=GRAV*dt;l.y+=l.vy*dt;continue}
      if(lib.vy>0&&was<=l.y+.01&&lib.y>=l.y&&Math.abs(lib.x-l.x)<l.w/2+2){
        lib.y=l.y;lib.sq=1;
        if(l.kind==='mint'&&Math.abs(lib.x-l.x)<5){lib.vy=SPRING;buzz('good');G.note('Mint boost!');G.tone(330,.35,'triangle',.13,990);spray(lib.x,l.y,14)}
        else{lib.vy=HOP;buzz('tick');G.tone(260,.1,'triangle',.08,430);if(l.kind==='crack'){l.gone=true;l.vy=0}}
        break;
      }
    }
    if(feast>0){
      feast-=dt;if(feast<=0)G.note('Noodles all gone');
      for(const c of cans){const dx=lib.x-c.x,dy=lib.y-6-c.y,d=Math.hypot(dx,dy);c.pull=d<48;if(c.pull&&d>1){const v=Math.min(d,(110+Math.abs(lib.vy)*.6)*dt);c.x+=dx/d*v;c.y+=dy/d*v}}
    }else for(const c of cans)c.pull=false;
    for(const b of boxes)if(!b.got&&Math.abs(b.x-lib.x)<7.5&&Math.abs(b.y-(lib.y-6))<10){
      b.got=true;feast=FEAST;G.add(10);G.note('Noodle power! +10');buzz('good');G.tone(523,.14,'triangle',.12);setTimeout(()=>G.tone(784,.3,'triangle',.12,1046),110);spray(b.x,b.y,18,'#ffd36b');
    }
    for(const c of cans)if(!c.got&&Math.abs(c.x-lib.x)<6.5&&Math.abs(c.y-(lib.y-6))<9){
      c.got=true;G.add(5);buzz('tap');G.tone(900,.12,'sine',.1,1300);spray(c.x,c.y,6);
      if(rocket<=0&&++meter>=NEED){meter=0;rocket=1.7;buzz('good');G.note('Fizz rocket!');G.tone(150,1.2,'sawtooth',.06,600)}
    }
    for(const m of avos){
      if(m.hit){m.vy+=GRAV*dt;m.y+=m.vy*dt;continue}
      m.x+=m.v*dt;if(m.x<8||m.x>92)m.v*=-1,m.x=clamp(m.x,8,92);
      if(rocket>0||Math.abs(m.x-lib.x)>7||lib.y<m.y-6||lib.y-11>m.y+4)continue;
      if(feast>0){m.hit=true;m.vy=-30;G.add(3);G.note('Noodle whip! +3');spray(m.x,m.y,16,'#8fbf45');buzz('tap');G.tone(200,.15,'square',.06,320)}
      else if(lib.vy>0&&was<m.y+1){m.hit=true;m.vy=20;lib.vy=HOP*1.1;G.add(3);G.note('Guacamole! +3');spray(m.x,m.y,16,'#8fbf45');buzz('tap');G.tone(200,.15,'square',.06,320)}
      else if(lib.vy<=0&&lib.vy<-120)m.hit=true,m.vy=0; // mint boosts punch straight through
      else{lib.vy=-40;G.end('An evil avocado got Libby!');return}
    }
    if(-lib.y>high){const a=Math.floor(high/10);high=-lib.y;const b=Math.floor(high/10);if(b>a)G.add(b-a)}
    cam=Math.min(cam,lib.y-VH*.52);grow();
    const low=cam+VH;ledges=ledges.filter(l=>l.y<low+4);cans=cans.filter(c=>!c.got&&c.y<low+8);avos=avos.filter(m=>m.y<low+8);boxes=boxes.filter(b=>!b.got&&b.y<low+8);
    if(lib.y-12>low)G.end('Libby fell out of the fridge!');
  },
  draw(G,c,t){
    const{W,H}=G,alt=Math.max(0,-(cam+VH*.6)),z=alt/ZONE,n=Math.floor(z)%3,mix=clamp((z%1-.85)/.15,0,1);
    room(c,W,H,n,t);if(mix>0){c.globalAlpha=mix;room(c,W,H,(n+1)%3,t);c.globalAlpha=1}
    c.save();c.translate(OX,0);c.scale(S,S);
    if(OX>1){c.fillStyle='rgba(255,255,255,.13)';c.fillRect(0,0,100,VH);c.fillStyle='rgba(255,255,255,.45)';c.fillRect(-1,0,1,VH);c.fillRect(100,0,1,VH)}
    c.translate(0,-cam);
    for(const l of ledges)ledge(c,l);
    if(feast>0)for(const k of cans)if(k.pull){ // a noodle reels each can in
      const dx=lib.x-k.x,dy=lib.y-6-k.y,d=Math.hypot(dx,dy)||1;c.strokeStyle='#ffd36b';c.lineWidth=1.1;c.lineCap='round';c.beginPath();
      for(let i=0;i<=16;i++){const f=i/16,w=Math.sin(f*14+t*16)*1.6*Math.sin(f*Math.PI);c.lineTo(k.x+dx*f-dy/d*w,k.y+dy*f+dx/d*w)}c.stroke()}
    for(const b of boxes)carton(c,b.x,b.y+Math.sin(t*2.6+b.x)*.8,1,Math.sin(t*2+b.x)*.08,t);
    for(const k of cans)can(c,k.x,k.y+Math.sin(t*3+k.x)*.7,1,Math.sin(t*2+k.x)*.1);
    for(const m of avos)avocado(c,m.x,m.y,t,m.hit);
    for(const f of foam){c.globalAlpha=Math.min(1,f.t*2.5)*.9;c.fillStyle=f.c||'#fff';c.beginPath();c.arc(f.x,f.y,f.r,0,TAU);c.fill()}c.globalAlpha=1;
    if(G.mode!=='start'){if(rocket>0)can(c,lib.x,lib.y+3,1.25,clamp(lib.vx*.003,-.3,.3));
      if(feast>0&&(feast>2||t*6%1<.6))for(let j=0;j<2;j++){c.strokeStyle=j?'#ffe7a6':'#ffc94d';c.lineWidth=.9;c.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,q=9.6+Math.sin(a*7+t*(j?-7:7))*.9;c.lineTo(lib.x+Math.cos(a)*q,lib.y-7+Math.sin(a)*q)}c.stroke()}
      libby(c,lib.x,lib.y,t,G.mode==='over')}
    c.restore();
    if(G.mode==='start')return;
    for(let i=0;i<NEED;i++){c.save();c.translate(25+i*19,66);c.scale(2.7,2.7);c.globalAlpha=rocket>0||i<meter?1:.28;can(c,0,0,1,0);c.restore()}
    if(feast>0){c.save();c.translate(27,103);c.scale(2.3,2.3);carton(c,0,0,1,0,t);c.restore();c.fillStyle='rgba(20,10,30,.35)';c.beginPath();c.roundRect(46,99,66,9,4.5);c.fill();c.fillStyle='#ffd36b';c.beginPath();c.roundRect(46,99,Math.max(9,66*feast/FEAST),9,4.5);c.fill()}
  }
});
function grow(){
  while(topY>cam-30){
    const h=-topY,hard=Math.min(1,h/2600),gap=rand(12,16+hard*9.5),y=topY-gap,w=20-hard*6;
    const r=Math.random(),kind=h>120&&r<.1?'mint':h>500&&r<.1+.28*hard+.08?'slide':'shelf',l={x:rand(w/2+1,99-w/2),y,w,kind,v:(Math.random()<.5?-1:1)*rand(12,18+hard*14)};
    ledges.push(l);topY=y;
    if(h>200&&Math.random()<.25){const x=(l.x+rand(35,65))%100;ledges.push({x:clamp(x,9,91),y:y-rand(4,8),w:15,kind:'crack'})}
    if(kind==='shelf'&&h>nextBox){nextBox=h+rand(380,560);boxes.push({x:l.x,y:y-7.5})}
    else if(kind!=='mint'&&Math.random()<.34)cans.push({x:kind==='slide'?rand(10,90):l.x,y:y-(kind==='slide'?14:7.5)});
    if(h>650&&y<lastAvo-rand(220,320)+hard*110){lastAvo=y;avos.push({x:(l.x+50)%84+8,y:y-gap*.5,v:h>1200?rand(8,16)*(Math.random()<.5?-1:1):0,vy:0})}
  }
}
function spray(x,y,n,c='#fff'){for(let i=0;i<n;i++)foam.push({x,y,vx:rand(-26,26),vy:rand(-30,18),r:rand(.5,1.5),t:rand(.25,.6),c})}
function room(c,W,H,n,t){
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,SKY[n][0]);g.addColorStop(1,SKY[n][1]);c.fillStyle=g;c.fillRect(0,0,W,H);
  const wrap=(v,m)=>((v%m)+m)%m;
  if(n===0){ // fridge wall: shelves, jars and bottles far behind
    const step=H*.36;for(let i=-1;i<4;i++){const y=wrap(i*step-cam*S*.35,step*4)-step*.3;c.fillStyle='rgba(255,255,255,.28)';c.fillRect(0,y,W,7);c.fillStyle='rgba(50,105,135,.2)';
      for(let j=0;j<W/70+1;j++){const h=[62,40,80,50][(j+i+4)%4],w=[26,40,22,34][(j+i+4)%4];c.beginPath();c.roundRect(j*70+12,y-h,w,h,7);c.fill()}}
  }else{const star=n===2;for(let i=0;i<46;i++){const x=(i*97.3)%W,y=wrap(i*61.7-(cam*S*(.12+i%4*.07))-(star?0:t*(14+i%5*9)),H+30)-15,r=star?.7+i%3*.6:2+i%5*2.2;c.beginPath();c.arc(x,y,r,0,TAU);if(star){c.fillStyle='rgba(255,255,255,.75)';c.fill()}else{c.strokeStyle='rgba(255,226,190,.4)';c.lineWidth=1.6;c.stroke()}}}
}
function ledge(c,l){
  const x=l.x-l.w/2,box=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
  if(l.kind==='floor'){box(-400,l.y,900,40,0,'#c4d3db');box(-400,l.y,900,2,0,'#fff');return}
  if(l.kind==='crack'){box(x,l.y,l.w,3.6,.8,'#cfe9f5');c.strokeStyle='#5f9ab8';c.lineWidth=.5;c.beginPath();c.moveTo(l.x-4,l.y);c.lineTo(l.x-2,l.y+2);c.lineTo(l.x+1,l.y+1);c.lineTo(l.x+3,l.y+3.6);c.stroke();return}
  const red=l.kind==='slide';box(x,l.y+.7,l.w,3.2,1.4,red?'#9c1522':'#8498a5');box(x,l.y,l.w,2.7,1.3,red?'#e4263a':'#f4f9fc');box(x+1.5,l.y+.5,l.w*.5,.6,.3,red?'#ff8a94':'#fff');
  if(l.kind==='mint'){for(const[dx,dy]of[[-2.2,-1.1],[2.2,-1.1],[0,-2.9]]){c.fillStyle='#a9cfc4';c.beginPath();c.ellipse(l.x+dx,l.y+dy+.4,2.4,1.25,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(l.x+dx,l.y+dy,2.4,1.2,0,0,TAU);c.fill()}}
}
function can(c,x,y,k,a){
  c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
  const g=c.createLinearGradient(-3,0,3,0);g.addColorStop(0,'#98a4ad');g.addColorStop(.3,'#f7fafc');g.addColorStop(.65,'#d3dbe1');g.addColorStop(1,'#87939c');
  c.fillStyle='#8a959d';c.beginPath();c.roundRect(-2.4,-5.4,4.8,10.8,.9);c.fill();c.fillStyle=g;c.beginPath();c.roundRect(-3,-4.7,6,9.4,.9);c.fill();
  c.fillStyle='#c4ccd2';c.beginPath();c.ellipse(0,-5.2,2.3,.55,0,0,TAU);c.fill();
  c.save();c.rotate(-Math.PI/2);c.fillStyle='#d3122a';c.textAlign='center';c.textBaseline='middle';c.font='900 2.5px Rubik,system-ui,sans-serif';c.fillText('Coke',.1,.75);c.fillStyle='#1c1f24';c.font='700 1.6px Rubik,system-ui,sans-serif';c.fillText('Diet',.1,-1.45);c.restore();
  c.restore();
}
function carton(c,x,y,k,a,t){ // take-out pail: noodles, chopsticks, wire handle
  const line=(w,f,...p)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](a,b));c.stroke()},shape=(f,...p)=>{c.fillStyle=f;c.beginPath();p.forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](a,b));c.closePath();c.fill()};
  c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
  c.globalAlpha=.22+.1*Math.sin(t*5);c.fillStyle='#ffe9a0';c.beginPath();c.arc(0,-1,8.6,0,TAU);c.fill();c.globalAlpha=1;
  line(.8,'#b5652b',[1,-3],[4.6,-9.6]);line(.8,'#d98a45',[2.2,-3],[6.4,-8.8]);
  c.strokeStyle='#ffc94d';c.lineWidth=1;for(const q of[-2.7,-1,.7,2.3]){c.beginPath();c.arc(q,-3.3,1.5,Math.PI,TAU);c.stroke()}
  shape('#d9dee6',[-4.9,-4],[-3.6,-5.4],[-2.6,-3.2]);shape('#d9dee6',[4.9,-4],[3.6,-5.4],[2.6,-3.2]);
  shape('#fff',[-4.9,-3.4],[4.9,-3.4],[3.6,5.4],[-3.6,5.4]);shape('#e3e8ef',[4.9,-3.4],[3.6,5.4],[2,5.4],[2.9,-3.4]);
  c.strokeStyle='#8b95a3';c.lineWidth=.5;c.beginPath();c.moveTo(-4.3,-1.4);c.quadraticCurveTo(0,3.4,4.3,-1.4);c.stroke();
  c.fillStyle='#e4263a';for(let i=0;i<5;i++){const q=i/5*TAU-Math.PI/2;c.beginPath();c.arc(-.4+Math.cos(q)*1.15,2.6+Math.sin(q)*1.15,.85,0,TAU);c.fill()}c.fillStyle='#ffd36b';c.beginPath();c.arc(-.4,2.6,.65,0,TAU);c.fill();
  c.restore();
}
function avocado(c,x,y,t,hit){
  c.save();c.translate(x,y);if(hit){c.rotate(.3);c.scale(1.2,.6)}else c.rotate(Math.sin(t*4+x)*.09);
  const pear=(k,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(0,-6.6*k);c.bezierCurveTo(3.1*k,-6.6*k,3*k,-3*k,4.4*k,-.4*k);c.bezierCurveTo(6.4*k,3.4*k,3.6*k,6*k,0,6*k);c.bezierCurveTo(-3.6*k,6*k,-6.4*k,3.4*k,-4.4*k,-.4*k);c.bezierCurveTo(-3*k,-3*k,-3.1*k,-6.6*k,0,-6.6*k);c.fill()};
  const line=(w,f,...p)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](a,b));c.stroke()},dot=(a,b,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(a,b,r,0,TAU);c.fill()};
  const w=hit?0:Math.sin(t*7+x)*.7;line(.9,'#24401c',[-4.4,.4],[-6.4,-1.2+w],[-6.9,-3+w]);line(.9,'#24401c',[4.4,.4],[6.4,-1.2-w],[6.9,-3-w]);
  pear(1,'#24401c');pear(.86,'#7fae3a');pear(.74,'#dbe88a');
  dot(0,2.7,2.15,'#6b3a1c');dot(-.6,2.1,.65,'#a4683a');
  for(const s of[-1,1]){dot(s*1.35,-2.1,.95,'#fff');dot(s*1.1,-1.9,.5,'#d3122a');line(.75,'#1d2f16',[s*2.5,-3.7],[s*.5,-2.6])}
  c.fillStyle='#3a1220';c.beginPath();c.moveTo(-1.7,-.75);c.quadraticCurveTo(0,-.1,1.7,-.75);c.quadraticCurveTo(0,1,-1.7,-.75);c.fill();
  c.fillStyle='#fff';for(const s of[-.8,.8]){c.beginPath();c.moveTo(s-.35,-.5);c.lineTo(s+.35,-.5);c.lineTo(s,.35);c.fill()}
  c.restore();
}
function libby(c,x,y,t,sad){ // feet at (x, y)
  const up=lib.vy<-20,sq=lib.sq*.16,line=(p,w,f)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](a,b));c.stroke()},oval=(a,b,rx,ry,f,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(a,b,rx,ry,r,0,TAU);c.fill()};
  c.save();c.translate(x,y);c.scale(face*(1+sq),1-sq);c.rotate(clamp(Math.abs(lib.vx)*.0016,0,.2));
  const tail=clamp(lib.vy*.02,-2,2.2);line([[-2.6,-12],[-4.9,-11.6-tail*.6],[-5.7,-9.6-tail]],2,'#7a3f1d'); // ponytail lags behind
  const ly=up?[[-1.2,-3.6],[-1.7,-1.6],[-1.3,-.5]]:[[-1.2,-3.6],[-2.6,-2.4],[-2,-.7]],lr=up?[[1.2,-3.6],[1.3,-1.8],[1.9,-.5]]:[[1.2,-3.6],[2.7,-2.6],[2.3,-.7]];
  line(ly,1.5,'#2d3b5e');line(lr,1.5,'#2d3b5e');for(const p of[ly,lr])oval(p[2][0]+.4,p[2][1],1.35,.75,'#fff');
  line([[-1.9,-6.6],[-3.6,up?-8.4:-5.2]],1.35,'#b8132a');
  c.fillStyle='#e4263a';c.beginPath();c.roundRect(-2.5,-7.9,5,4.9,1.4);c.fill();c.fillStyle='#fff';c.beginPath();c.roundRect(-2.5,-5.4,5,.8,0);c.fill();
  line([[1.9,-6.6],[3.8,up?-9:-5.4]],1.35,'#e4263a');oval(3.9,up?-9.3:-5.1,.75,.75,'#f3bd98');oval(-3.7,up?-8.7:-4.9,.75,.75,'#f3bd98');
  oval(0,-11.3,3.75,3.6,'#7a3f1d');oval(.55,-10.7,3,2.85,'#f6c6a4');
  c.fillStyle='#7a3f1d';c.beginPath();c.moveTo(-2.9,-11.2);c.quadraticCurveTo(-1.5,-14.6,1.6,-14.2);c.quadraticCurveTo(3.8,-13.4,3.6,-11.4);c.quadraticCurveTo(1.8,-11.8,.8,-12.9);c.quadraticCurveTo(-.6,-11.5,-2.9,-11.2);c.fill();
  line([[-2.9,-13],[-1.5,-14.3]],1.1,'#e4263a');
  oval(.1,-10.5,.42,.58,'#2b1330');oval(2.1,-10.5,.42,.58,'#2b1330');oval(-.7,-9.5,.6,.38,'#f2937f');oval(2.9,-9.5,.5,.38,'#f2937f');
  c.strokeStyle='#8a2d2d';c.lineWidth=.45;c.beginPath();if(sad)c.ellipse(1.15,-8.9,.5,.6,0,0,TAU);else c.arc(1.15,-9.6,.95,.35,Math.PI-.35);c.stroke();
  c.restore();
}
