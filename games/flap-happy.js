// The world is 100 units tall and as wide as the screen allows. One tap is one flap.
const GROUND=90,R=3.3,PW=10,GRAV=250,FLAP=-76,STEP=47;
const SKIES=[['#58b9ea','#fdf0c4','#a8dcc0','#6fbf8b'],['#e8684a','#ffd98a','#d98a6a','#a85a55'],['#152a5e','#5b86b8','#2f5686','#1f3f6b']];
let S=1,VW=100,bird,poles,nextX,mid,made,way=0,waiting,feathers=[],flash=0;
const speedFor=n=>Math.min(35+n*.28,46)*clamp(VW/80,.86,1),gapFor=n=>Math.max(33-n*.22,25);

const game=kit({key:'flaphappy',title:'Flap happy',
  lines:['Tap to flap. Slip through the gaps in the bamboo.','Every gap is a point. Touch a pole or the ground and it\'s over.','Tap, click or press Space'],
  resize(G){S=G.H/100;VW=G.W/S},
  reset(G){bird={x:Math.min(28,VW*.28),y:45,vy:0,tilt:0,wing:0};poles=[];feathers=[];made=0;mid=46;nextX=VW+25;waiting=true;flash=0;fill()},
  press(G){
    waiting=false;bird.vy=FLAP;bird.wing=1;buzz('tick');G.tone(420,.09,'triangle',.08,640);
    feathers.push({x:bird.x-3,y:bird.y+2,vx:-14,vy:12,t:.4});
  },
  update(G,dt){
    bird.wing=Math.max(0,bird.wing-dt*4);flash=Math.max(0,flash-dt*3);
    for(const f of feathers){f.x+=f.vx*dt;f.y+=f.vy*dt;f.t-=dt}feathers=feathers.filter(f=>f.t>0);
    if(G.mode==='start'||(G.mode==='play'&&waiting)){way+=22*dt;bird.y=45+Math.sin(way*.16)*2;return}
    bird.vy=Math.min(bird.vy+GRAV*dt,98);bird.y+=bird.vy*dt;
    bird.tilt+=((bird.vy<20?-.38:clamp((bird.vy-20)/55,0,1.35))-bird.tilt)*Math.min(1,dt*(bird.vy<20?18:7));
    if(bird.y>GROUND-R){bird.y=GROUND-R;bird.vy=0;if(G.mode==='play')crash(G,'Hit the ground!')}
    if(G.mode==='over')return;
    if(bird.y<R){bird.y=R;bird.vy=Math.max(0,bird.vy)}
    const mv=speedFor(G.score)*dt;way+=mv;nextX-=mv;for(const p of poles)p.x-=mv;fill();
    for(const p of poles){
      if(!p.done&&p.x+PW/2<bird.x-R*.5){p.done=1;G.add(1);buzz(G.score%10?'tap':'good');G.tone(G.score%10?700:784,.12,'sine',.11,G.score%10?940:1568);if(G.score%10===0)G.note(G.score+' gaps!')}
      const nx=clamp(bird.x,p.x-PW/2,p.x+PW/2),r=R*.88;
      if(Math.hypot(bird.x-nx,bird.y-Math.min(bird.y,p.top))<r||Math.hypot(bird.x-nx,bird.y-Math.max(bird.y,p.bot))<r){crash(G,'Bonked the bamboo!');return}
    }
    poles=poles.filter(p=>p.x>-12);
  },
  draw(G,c){
    const{W,H}=G,n=Math.floor(G.score/10)%3,sky=SKIES[n];
    backdrop(c,W,H,sky);
    c.save();c.scale(S,S);
    for(const p of poles){bamboo(c,p.x,p.bot,GROUND+1,1);bamboo(c,p.x,p.top,-1,-1)}
    c.fillStyle='#e9c983';c.fillRect(0,GROUND,VW,11);c.fillStyle='#5fb04f';c.fillRect(0,GROUND,VW,2.6);c.fillStyle='#83cf63';for(let i=0;i<VW/6+2;i++){const x=i*6-way%6;c.beginPath();c.moveTo(x,GROUND);c.lineTo(x+3,GROUND);c.lineTo(x+1.6,GROUND+2.6);c.lineTo(x-1.4,GROUND+2.6);c.fill()}
    for(const f of feathers){c.globalAlpha=f.t*2;c.fillStyle='#ffd9d0';c.beginPath();c.ellipse(f.x,f.y,1.1,.5,f.t*9,0,TAU);c.fill()}c.globalAlpha=1;
    if(G.mode!=='start'){
      chick(c,bird.x,bird.y,bird.tilt,bird.wing);
      if(waiting&&G.mode==='play'){c.fillStyle='#fff';c.textAlign='center';c.font='900 5px Rubik,system-ui,sans-serif';c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=6;c.fillText('Tap to flap',VW/2,66);c.shadowBlur=0}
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
function crash(G,why){flash=1;for(let i=0;i<10;i++)feathers.push({x:bird.x,y:bird.y,vx:rand(-30,30),vy:rand(-30,20),t:rand(.3,.6)});if(bird.vy)bird.vy=-45;G.end(why)}
function backdrop(c,W,H,[a,b,far,near]){
  const g=c.createLinearGradient(0,0,0,H*.9);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.scale(S,S);
  c.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<5;i++){const span=VW+50,x=((i*43-way*.12)%span+span)%span-25,y=13+(i*17)%30;c.beginPath();c.arc(x,y,4,0,TAU);c.arc(x+5,y-2,5.4,0,TAU);c.arc(x+11,y,4,0,TAU);c.rect(x,y,11,4);c.fill()}
  const hill=(col,rate,y,amp,f)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,100);for(let x=0;x<=VW+3;x+=3){const u=(x+way*rate)*f;c.lineTo(x,y-Math.abs(Math.sin(u))*amp-Math.sin(u*.43)*amp*.3)}c.lineTo(VW+3,100);c.fill()};
  hill(far,.18,80,16,.05);hill(near,.36,88,12,.085);c.restore();
}
function bamboo(c,x,from,to,dir){
  const w=PW,top=Math.min(from,to),h=Math.abs(to-from);
  c.fillStyle='#57a63f';c.fillRect(x-w/2+.9,top,w-1.8,h);c.fillStyle='#8fd45c';c.fillRect(x-w/2+1.9,top,1.7,h);c.fillStyle='#3d8230';c.fillRect(x+w/2-3.2,top,2.3,h);
  c.fillStyle='#35742b';for(let y=from+dir*14;dir>0?y<to:y>to;y+=dir*14){c.beginPath();c.roundRect(x-w/2+.4,y-.6,w-.8,1.2,.6);c.fill()}
  c.fillStyle='#6fbf4a';c.beginPath();c.roundRect(x-w/2-.6,Math.min(from,from+dir*4.6),w+1.2,4.6,1.3);c.fill();c.fillStyle='#a8e477';c.beginPath();c.roundRect(x-w/2+1,Math.min(from,from+dir*4.6)+.9,2,2.8,.9);c.fill();
  if(h>24){const y=from+dir*14;c.fillStyle='#4f9d3b';for(const s of[1,1.5]){c.beginPath();c.moveTo(x+w/2-1,y);c.quadraticCurveTo(x+w/2+3*s,y-3.4*s,x+w/2+5*s,y-1.4*s);c.quadraticCurveTo(x+w/2+3*s,y-.6,x+w/2-1,y);c.fill()}}
}
function chick(c,x,y,tilt,wing){
  c.save();c.translate(x,y);c.rotate(tilt);const u=R/3.3;c.scale(u,u);
  c.fillStyle='#c73a4b';c.beginPath();c.moveTo(-2.6,-.4);c.lineTo(-5.6,-1.8);c.lineTo(-5,.2);c.lineTo(-5.7,1.7);c.lineTo(-2.4,1.4);c.fill();
  c.strokeStyle='#c73a4b';c.lineWidth=.7;c.lineCap='round';c.beginPath();c.moveTo(-.4,-3);c.quadraticCurveTo(-1.4,-4.8,-2.4,-4.6);c.moveTo(0,-3);c.quadraticCurveTo(-.2,-5,-1,-5.4);c.stroke();
  c.fillStyle='#f0566a';c.beginPath();c.ellipse(0,0,3.8,3.35,0,0,TAU);c.fill();c.save();c.clip();c.fillStyle='#ffe3d3';c.beginPath();c.ellipse(1,2.5,3.2,2.3,0,0,TAU);c.fill();c.restore();
  c.fillStyle='#ffb02e';c.beginPath();c.moveTo(3.1,-.9);c.lineTo(5.7,.1);c.lineTo(3.1,1.1);c.fill();c.fillStyle='#d9821a';c.beginPath();c.moveTo(3.1,.2);c.lineTo(5.7,.1);c.lineTo(3.1,1.1);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(1.7,-1.1,1.25,0,TAU);c.fill();c.fillStyle='#2b1330';c.beginPath();c.arc(2.1,-1,.62,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(2.3,-1.25,.2,0,TAU);c.fill();
  c.save();c.translate(-1,.2);c.rotate(-.9*Math.sin(wing*Math.PI)+.15);c.fillStyle='#d13f55';c.beginPath();c.ellipse(-1.1,.3,2.2,1.3,.2,0,TAU);c.fill();c.fillStyle='#ff8a94';c.beginPath();c.ellipse(-.9,0,1.5,.7,.2,0,TAU);c.fill();c.restore();
  c.restore();
}
