// The world is 100 units tall and as wide as the screen allows. One tap is one flap.
const GROUND=90,R=3.3,PW=10,GRAV=250,FLAP=-76,STEP=47;
const SKIES=[['#4f9fd6','#e4f3fb','#c3dcec','#f3f9fd'],['#6b4a9c','#ffb9a0','#c99cc0','#f7e3ec'],['#0c1a44','#3a5f9c','#5674ad','#c9daf2']]; // snowy day, pink dusk, Christmas Eve
const BULBS=['#ff4d5e','#ffd23f','#4fd1ff','#6fe08a'];
const any=a=>a[Math.floor(Math.random()*a.length)];
let S=1,VW=100,bird,poles,nextX,mid,made,way=0,waiting,feathers=[],flash=0;
const speedFor=n=>Math.min(35+n*.28,46)*clamp(VW/80,.86,1),gapFor=n=>Math.max(33-n*.22,25);

const game=kit({key:'flaphappy',title:'Sleigh happy',
  lines:['Tap to lift Santa\'s sleigh. Fly through the gaps between the candy canes.','Every gap is a point. Touch a candy cane or the snow and it\'s over.','Tap, click or press Space'],
  resize(G){S=G.H/100;VW=G.W/S},
  reset(G){bird={x:Math.min(28,VW*.28),y:45,vy:0,tilt:0,wing:0};poles=[];feathers=[];made=0;mid=46;nextX=VW+25;waiting=true;flash=0;fill()},
  press(G){
    waiting=false;bird.vy=FLAP;bird.wing=1;buzz('tick');G.tone(420,.09,'triangle',.08,640);
    for(let i=0;i<5;i++)feathers.push({x:bird.x-rand(3,5),y:bird.y+rand(1.5,3.5),vx:rand(-24,-10),vy:rand(4,18),t:rand(.3,.6),c:'#ffe27a'});
  },
  update(G,dt){
    bird.wing=Math.max(0,bird.wing-dt*4);flash=Math.max(0,flash-dt*3);
    for(const f of feathers){f.x+=f.vx*dt;f.y+=f.vy*dt;f.t-=dt}feathers=feathers.filter(f=>f.t>0);
    if(G.mode==='start'||(G.mode==='play'&&waiting)){way+=22*dt;bird.y=45+Math.sin(way*.16)*2;return}
    bird.vy=Math.min(bird.vy+GRAV*dt,98);bird.y+=bird.vy*dt;
    bird.tilt+=((bird.vy<20?-.38:clamp((bird.vy-20)/55,0,1.35))-bird.tilt)*Math.min(1,dt*(bird.vy<20?18:7));
    if(bird.y>GROUND-R){bird.y=GROUND-R;bird.vy=0;if(G.mode==='play')crash(G,'Face first into the snow!')}
    if(G.mode==='over')return;
    if(bird.y<R){bird.y=R;bird.vy=Math.max(0,bird.vy)}
    const mv=speedFor(G.score)*dt;way+=mv;nextX-=mv;for(const p of poles)p.x-=mv;fill();
    for(const p of poles){
      if(!p.done&&p.x+PW/2<bird.x-R*.5){p.done=1;G.add(1);buzz(G.score%10?'tap':'good');G.tone(G.score%10?700:784,.12,'sine',.11,G.score%10?940:1568);if(G.score%10===0){G.note(G.score===10?'Ho ho ho!':G.score===20?'Merry Christmas!':G.score+' gaps!');[659,659,659].forEach((f,i)=>setTimeout(()=>G.tone(f,.16,'triangle',.1),140+i*170))}}
      const nx=clamp(bird.x,p.x-PW/2,p.x+PW/2),r=R*.88;
      if(Math.hypot(bird.x-nx,bird.y-Math.min(bird.y,p.top))<r||Math.hypot(bird.x-nx,bird.y-Math.max(bird.y,p.bot))<r){crash(G,'Bonked a candy cane!');return}
    }
    poles=poles.filter(p=>p.x>-12);
  },
  draw(G,c){
    const{W,H}=G,n=Math.floor(G.score/10)%3,sky=SKIES[n];
    backdrop(c,W,H,sky);
    c.save();c.scale(S,S);
    for(const p of poles){cane(c,p.x,p.bot,GROUND+1,1);cane(c,p.x,p.top,-1,-1)}
    ground(c);snow(c);
    for(const f of feathers){c.globalAlpha=f.t*2;c.fillStyle=f.c;c.beginPath();for(let i=0;i<8;i++){const q=i%2?.28:.95,a=i*Math.PI/4+f.t*3;c.lineTo(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q)}c.fill()}c.globalAlpha=1;
    if(G.mode!=='start'){
      sleigh(c,bird.x,bird.y,bird.tilt,bird.wing);
      if(waiting&&G.mode==='play'){c.fillStyle='#fff';c.textAlign='center';c.font='900 5px Rubik,system-ui,sans-serif';c.lineJoin='round';c.lineWidth=1.3;c.strokeStyle='#14432f';c.strokeText('Tap to fly',VW/2,66);c.fillText('Tap to fly',VW/2,66)}
    }
    c.restore();
    if(flash>0&&!G.reduced){c.fillStyle=`rgba(255,255,255,${flash*.7})`;c.fillRect(0,0,W,H)}
  }
});
function fill(){
  while(nextX<VW+60){
    const g=gapFor(made);mid=clamp(mid+rand(-25,25),g/2+9,GROUND-g/2-9);poles.push({x:nextX,top:mid-g/2,bot:mid+g/2});nextX+=STEP;made++;
  }
}
function crash(G,why){flash=1;for(let i=0;i<10;i++)feathers.push({x:bird.x,y:bird.y,vx:rand(-30,30),vy:rand(-30,20),t:rand(.3,.6),c:any(BULBS)});if(bird.vy)bird.vy=-45;G.end(why)}
function backdrop(c,W,H,sky){
  const[a,b,far,near]=sky,night=sky===SKIES[2],g=c.createLinearGradient(0,0,0,H*.9);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.scale(S,S);
  if(night){c.fillStyle='#fff';for(let i=0;i<34;i++){c.globalAlpha=.4+i%3*.2;c.beginPath();c.arc((i*37.7)%VW,(i*23.3)%58,.18+i%3*.12,0,TAU);c.fill()}c.globalAlpha=1;c.fillStyle='#fff3c4';c.beginPath();c.arc(VW*.8,24,5.5,0,TAU);c.fill()}
  else{c.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<5;i++){const span=VW+50,x=((i*43-way*.12)%span+span)%span-25,y=13+(i*17)%30;c.beginPath();c.arc(x,y,4,0,TAU);c.arc(x+5,y-2,5.4,0,TAU);c.arc(x+11,y,4,0,TAU);c.rect(x,y,11,4);c.fill()}}
  const top=(x,rate,y,amp,f)=>{const u=(x+way*rate)*f;return y-Math.abs(Math.sin(u))*amp-Math.sin(u*.43)*amp*.3};
  const hill=(col,...h)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,100);for(let x=0;x<=VW+3;x+=3)c.lineTo(x,top(x,...h));c.lineTo(VW+3,100);c.fill()};
  const wood=(gap,size,col,lit,...h)=>{const at=way*h[0];for(let i=Math.floor(at/gap)-1;i*gap-at<VW+12;i++){const x=i*gap+((i*7)%5+5)%5*1.3-at;pine(c,x,top(x,...h)+1.2,size*(.8+((i*3)%4+4)%4*.13),col,lit&&((i%2)+2)%2===0)}};
  hill(far,.18,80,16,.05);wood(13,9,night?'#33548c':sky===SKIES[1]?'#a06d9c':'#8fb7cf',false,.18,80,16,.05);
  hill(near,.36,88,12,.085);wood(19,14,night?'#12503f':'#1f7a52',true,.36,88,12,.085);c.restore();
}
function pine(c,x,y,h,col,lit){
  c.fillStyle='#6b4226';c.fillRect(x-h*.05,y-h*.14,h*.1,h*.16);
  for(let i=0;i<3;i++){const b=y-h*(.1+i*.26),w=h*(.34-i*.075),t=b-h*.4;
    c.fillStyle=col;c.beginPath();c.moveTo(x-w,b);c.lineTo(x,t);c.lineTo(x+w,b);c.fill();
    if(h>10){c.fillStyle='#fff';c.beginPath();c.moveTo(x,t);c.lineTo(x+w*.36,t+h*.144);c.lineTo(x+w*.1,t+h*.11);c.lineTo(x-w*.12,t+h*.16);c.lineTo(x-w*.36,t+h*.144);c.fill()}}
  if(!lit)return;
  for(let i=0;i<7;i++){const v=[.16,.2,.16,.4,.42,.66,.64][i],u=[-.2,.02,.22,-.13,.12,-.05,.07][i];c.fillStyle=BULBS[(i+Math.floor(way/9))%4];c.beginPath();c.arc(x+u*h,y-v*h,h*.036,0,TAU);c.fill()}
  c.fillStyle='#ffd23f';c.beginPath();for(let i=0;i<10;i++){const q=(i%2?.035:.085)*h,a=i*Math.PI/5-Math.PI/2;c.lineTo(x+Math.cos(a)*q,y-h*1.03+Math.sin(a)*q)}c.fill();
}
function ground(c){
  c.fillStyle='#d5e6f3';c.fillRect(0,GROUND,VW,11);c.fillStyle='#fff';c.fillRect(0,GROUND,VW,2.4);
  for(let i=Math.floor(way/8)-1;i*8-way<VW+8;i++){const x=i*8-way;c.beginPath();c.ellipse(x,GROUND+2.2,4.6,1.5+((i%3)+3)%3*.5,0,0,TAU);c.fill()}
  for(let i=Math.floor(way/31)-1;i*31-way<VW+8;i++){ // presents half buried in the snow
    const k=((i%4)+4)%4,x=i*31+k*4-way,w=4.4+k%2*1.4,h=3.6+k%3*.7,y=98.6-h;
    c.fillStyle=['#d62839','#1f8a4c','#7a4fc4','#2b7fc9'][k];c.fillRect(x-w/2,y,w,h);c.fillStyle='#ffd23f';c.fillRect(x-.45,y,.9,h);
    c.strokeStyle='#ffd23f';c.lineWidth=.6;for(const d of[-1,1]){c.beginPath();c.ellipse(x+d*.95,y-.55,.95,.5,d*.5,0,TAU);c.stroke()}
  }
  c.fillStyle='#fff';c.fillRect(0,98.2,VW,2);
}
function snow(c){
  c.fillStyle='#fff';const t=performance.now()/1000,span=VW+6;
  for(let i=0;i<46;i++){const d=.5+i%4*.25,x=((i*29.3-way*d*.8+Math.sin(t*.9+i)*2)%span+span)%span-3,y=(i*17.9+t*(6+i%5*2.2)*d)%(GROUND+2);c.globalAlpha=.5+d*.3;c.beginPath();c.arc(x,y,.24+d*.26,0,TAU);c.fill()}
  c.globalAlpha=1;
}
function cane(c,x,from,to,dir){ // a striped pole with a ribboned end facing the gap
  const w=PW,top=Math.min(from,to),h=Math.abs(to-from);
  c.save();c.beginPath();c.rect(x-w/2+.7,top,w-1.4,h);c.fillStyle='#fff';c.fill();c.clip();
  c.fillStyle='#dc2036';for(let k=-1;k*9<h+18;k++){const y=from+dir*k*9;c.beginPath();c.moveTo(x-w/2,y+4.5);c.lineTo(x+w/2,y-4.5);c.lineTo(x+w/2,y);c.lineTo(x-w/2,y+9);c.fill()}
  c.fillStyle='rgba(255,255,255,.5)';c.fillRect(x-w/2+1.7,top,1.3,h);c.fillStyle='rgba(70,10,50,.2)';c.fillRect(x+w/2-2.9,top,2.3,h);c.restore();
  const y=Math.min(from,from+dir*4.6);
  c.fillStyle='#15703c';c.beginPath();c.roundRect(x-w/2-.6,y,w+1.2,4.6,1.3);c.fill();c.fillStyle='#2ba35c';c.beginPath();c.roundRect(x-w/2-.6,y,w+1.2,3.3,1.3);c.fill();
  const by=y+2.5;c.fillStyle='#ffd23f';for(const d of[-1,1]){c.beginPath();c.moveTo(x,by);c.quadraticCurveTo(x+d*1.4,by-2.2,x+d*3,by-1.4);c.quadraticCurveTo(x+d*3.4,by,x+d*3,by+1.4);c.quadraticCurveTo(x+d*1.4,by+1.6,x,by);c.fill()}c.fillStyle='#e0a010';c.beginPath();c.arc(x,by,.8,0,TAU);c.fill();
  if(dir>0){c.fillStyle='#fff';c.beginPath();c.moveTo(x-w/2-.7,y+1.5);c.quadraticCurveTo(x-w/2-.5,y,x-w/2+1.4,y);c.lineTo(x+w/2-1.4,y);c.quadraticCurveTo(x+w/2+.5,y,x+w/2+.7,y+1.5);for(let i=0;i<4;i++){const q=x+w/2+.7-(i+.5)*2.85;c.quadraticCurveTo(q,y+(i%2?1.5:2.6),q-1.42,y+1)}c.fill()}
}
// Santa's sleigh as [path, fill, stroke, width]; the arcade poster uses the same shapes
const SLEIGH=[[["M-3 1.6V2.9M1.9 1.6V2.9","","#e0a010",0.5],["M-4.6 2.9H3.2Q5.2 2.9 5 1.3 4.7.5 4 1","","#ffd23f",0.65],["M-3.9-.4Q-5-3.2-3.3-3.9L-2.6-4.6-1.8-3.8Q-.4-2.6-.9.2z","#a8703c","",0],["M-3.4-3.8L-1.8-3.7","","#ffd23f",0.45],["M-3.2-4.2h1.2v-1.2h-1.2z","#2ba35c","",0],["M-2.6-4.2v-1.2","","#ffd23f",0.3]],[["M-1.6.6Q-1.6-2.7.4-2.7 2.2-2.6 2.2.6z","#d62839","",0],["M.5-1.4Q1.8-.9 2.7-1.2","","#b81c2e",1.15],["M2.4 -1.3a0.6 0.55 0 1 0 1.2 0a0.6 0.55 0 1 0 -1.2 0z","#2b1330","",0],["M-0.85 -3.3a1.45 1.4 0 1 0 2.9 0a1.45 1.4 0 1 0 -2.9 0z","#f6c6a4","",0],["M-.9-3.3Q-.8-1.1.9-1 2.4-1.2 2.1-3Q1.3-2.5.6-2.9-.3-3.4-.9-3.3z","#fff","",0],["M1.39 -3.15a0.36 0.32 0 1 0 0.72 0a0.36 0.32 0 1 0 -0.72 0z","#ef8a78","",0],["M0.81 -3.6a0.24 0.3 0 1 0 0.48 0a0.24 0.3 0 1 0 -0.48 0z","#2b1330","",0]],[["M-1-4Q-.8-6.4-2.8-6.1 .7-7.6 1.9-4.3z","#d62839","",0],["M-1-3.95Q.4-4.8 1.9-4.25","","#fff",0.8],["M-3.52 -5.9a0.62 0.62 0 1 0 1.24 0a0.62 0.62 0 1 0 -1.24 0z","#fff","",0]],[["M-4.6-1.9Q-4.9 2 -2.4 2H2.6Q4.4 1.9 4.3-.4 4.2-1.6 3.4-1.2 3.2.2 1.6-.1 -.6-.6-2.2-.4-3.7-.4-3.7-1.9z","#d62839","",0],["M-4.3.7Q-3.8 1.9-2.4 2H2.6Q3.9 1.9 4.2.7z","#a8182b","",0],["M-4.2-1.9Q-4.1.2-2.2.1-.4-.1 1.6.4 3.6.6 3.8-1","","#ffd23f",0.42],["M-2.22 1.05a0.32 0.32 0 1 0 0.64 0a0.32 0.32 0 1 0 -0.64 0zM-0.52 1.05a0.32 0.32 0 1 0 0.64 0a0.32 0.32 0 1 0 -0.64 0zM1.18 1.05a0.32 0.32 0 1 0 0.64 0a0.32 0.32 0 1 0 -0.64 0z","#ffd23f","",0]]].map(g=>g.map(([d,...o])=>[new Path2D(d),...o]));
function sleigh(c,x,y,tilt,kick){
  c.save();c.translate(x,y);c.rotate(tilt*.6);c.lineCap=c.lineJoin='round';
  SLEIGH.forEach((g,i)=>{c.save();if(i===1)c.translate(0,-kick*.35);if(i===2){c.translate(0,-kick*.6);c.rotate(-kick*.08)}
    for(const[p,f,l,w]of g){if(f){c.fillStyle=f;c.fill(p)}if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke(p)}}c.restore()});
  c.restore();
}
