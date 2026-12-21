// World y runs downward like the screen; the climb goes toward negative y.
let S=1,planets,man,cam,made,fuse,fuseMax,dust=[],fell;
const STAR=Array.from({length:90},()=>[Math.random(),Math.random(),rand(.5,1.8),rand(.2,.8)]);
const PAL=[['#ff8a5c','#d9573b','#ffc09a'],['#58d6b0','#23977f','#b0f2dc'],['#ffd23f','#dd9a16','#fff0a6'],['#7db4ff','#3f74cf','#cbe1ff'],['#ff86a8','#cf4775','#ffc9d8']];

function addPlanet(){
  const p=planets[planets.length-1],n=made++,r=Math.max(13.5-n*.16,8);
  let x=0,y=0;
  if(p){const d=rand(46,56)+p.r*.3;x=clamp(p.x+rand(-34,34),-32,32);y=p.y-Math.sqrt(d*d-(x-p.x)**2)}
  planets.push({x,y,r,rot:0,spin:(Math.random()<.5?-1:1)*Math.min(1.7+n*.055,3.7),c:PAL[n%PAL.length],ring:n%4===3,crater:Math.random()*TAU});
}
const game=kit({key:'planethop',title:'Planet hop',
  lines:['You leap straight up from where you stand. Tap when you face the next planet.','Land dead centre for a bonus. Later planets crack if you wait.','Tap, click or press Space'],
  resize(G){S=Math.min(G.W/100,G.H/118)},
  reset(){planets=[];made=0;for(let i=0;i<4;i++)addPlanet();man={a:-Math.PI/2+1.2,air:false,x:0,y:0,vx:0,vy:0};dust=[];cam={x:0,y:planets[0].y-26};fuseMax=0;fuse=0;fell=0},
  press(G){
    if(man.air)return;
    const p=planets[0];buzz('tick');man.air=true;man.t=0;man.x=p.x+Math.cos(man.a)*(p.r+2);man.y=p.y+Math.sin(man.a)*(p.r+2);
    man.vx=Math.cos(man.a)*125;man.vy=Math.sin(man.a)*125;puff(man.x,man.y,p.c[2]);G.tone(330,.18,'triangle',.12,700);
  },
  update(G,dt){
    for(const p of planets)p.rot+=p.spin*dt;
    for(const d of dust){d.x+=d.vx*dt;d.y+=d.vy*dt;d.t-=dt}dust=dust.filter(d=>d.t>0);
    const cur=planets[0];
    if(!man.air){
      man.a+=cur.spin*dt;
      if(G.mode==='play'&&fuseMax){fuse-=dt;if(fuse<=0){for(let i=0;i<4;i++)puff(cur.x+rand(-6,6),cur.y+rand(-6,6),cur.c[0]);planets.shift();man.air=true;man.t=0;man.x=cur.x+Math.cos(man.a)*cur.r;man.y=cur.y+Math.sin(man.a)*cur.r;man.vx=Math.cos(man.a)*30;man.vy=Math.sin(man.a)*30;G.end('The planet broke apart!')}}
    }else{
      man.x+=man.vx*dt;man.y+=man.vy*dt;man.t+=dt;
      if(G.mode==='play'){
        for(let i=1;i<planets.length;i++){
          const p=planets[i],dx=man.x-p.x,dy=man.y-p.y;
          if(Math.hypot(dx,dy)<p.r+2){
            const v=Math.hypot(man.vx,man.vy),miss=Math.abs(dx*man.vy-dy*man.vx)/v; // how far the flight line passes from the centre
            const perfect=miss<p.r*.3;let pts=perfect?2:1;if(i>1)pts+=3*(i-1);
            G.add(pts);buzz(perfect||i>1?'good':'tap');G.note(i>1?'Skipped a planet +'+pts:perfect?'Dead centre +2':'');
            G.tone(perfect?660:440,.2,'sine',.15,perfect?990:520);puff(man.x,man.y,p.c[2]);
            man.air=false;man.a=Math.atan2(dy,dx);planets.splice(0,i);while(planets.length<4)addPlanet();
            fuseMax=made>8?Math.max(6.5-(made-8)*.09,3.6):0;fuse=fuseMax;break;
          }
        }
        if(man.air&&man.t>1.05)G.end('Lost in space!');
      }
    }
    const f=planets[0],n=planets[1],ty=(f.y+n.y)/2,k=G.reduced?1:1-Math.pow(.01,dt);
    if(G.mode!=='over'){cam.x+=((f.x+n.x)/2*.7-cam.x)*k;cam.y+=(ty-cam.y)*k}
  },
  draw(G,c,t){
    const{W,H}=G,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1a33');g.addColorStop(1,'#145066');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    for(const[x,y,r,d]of STAR){c.globalAlpha=.35+.45*(G.reduced?.5:Math.abs(Math.sin(t*d+x*20)));c.fillStyle='#fff';const yy=((y*H-cam.y*S*.12*d)%H+H)%H;c.beginPath();c.arc(x*W,yy,r,0,TAU);c.fill()}
    c.globalAlpha=1;c.save();c.translate(W/2,H*.56);c.scale(S,S);c.translate(-cam.x,-cam.y);
    if(G.mode!=='start'){
      for(let i=planets.length-1;i>=0;i--)planet(c,planets[i],i);
      if(G.mode==='play'&&!man.air){
        const p=planets[0];
        if(made<8){c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=.6;c.setLineDash([1.6,2.4]);c.beginPath();c.moveTo(p.x+Math.cos(man.a)*(p.r+9),p.y+Math.sin(man.a)*(p.r+9));c.lineTo(p.x+Math.cos(man.a)*(p.r+34),p.y+Math.sin(man.a)*(p.r+34));c.stroke();c.setLineDash([])}
        if(fuseMax){c.strokeStyle=fuse<1.5?'#ff5d6c':'rgba(255,255,255,.75)';c.lineWidth=1;c.beginPath();c.arc(p.x,p.y,p.r*.55,-Math.PI/2,-Math.PI/2+TAU*Math.max(0,fuse/fuseMax));c.stroke()}
      }
      for(const d of dust){c.globalAlpha=Math.min(1,d.t*2);c.fillStyle=d.c;c.beginPath();c.arc(d.x,d.y,d.r,0,TAU);c.fill()}c.globalAlpha=1;
      const p=planets[0];
      if(man.air)astro(c,man.x,man.y,Math.atan2(man.vy,man.vx)+Math.PI/2+(G.mode==='over'?man.t*4:0),1);
      else astro(c,p.x+Math.cos(man.a)*p.r,p.y+Math.sin(man.a)*p.r,man.a+Math.PI/2,0);
    }
    c.restore();
  }
});
function puff(x,y,col){for(let i=0;i<9;i++){const a=Math.random()*TAU,v=rand(6,24);dust.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:rand(.4,1.2),t:rand(.3,.7),c:col})}}
function planet(c,p,i){
  c.save();c.translate(p.x,p.y);
  const ring=(a,b)=>{c.strokeStyle=p.c[2];c.lineWidth=1.3;c.beginPath();c.ellipse(0,0,p.r*1.5,p.r*.4,-.35,a,b);c.stroke()};
  if(p.ring)ring(Math.PI,TAU);
  c.fillStyle=p.c[0];c.beginPath();c.arc(0,0,p.r,0,TAU);c.fill();c.save();c.clip();
  c.save();c.rotate(p.rot+p.crater);c.fillStyle=p.c[1];for(const[a,d,r]of[[0,.55,.22],[2.2,.6,.16],[4,.35,.27],[5.2,.8,.13]]){c.beginPath();c.arc(Math.cos(a)*d*p.r,Math.sin(a)*d*p.r,r*p.r,0,TAU);c.fill()}c.restore();
  c.fillStyle='rgba(10,20,50,.24)';c.beginPath();c.arc(0,0,p.r*1.6,0,TAU);c.arc(-p.r*.38,-p.r*.38,p.r*1.08,0,TAU,true);c.fill();
  c.restore();if(p.ring)ring(0,Math.PI);
  if(i===1){c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=.5;c.beginPath();c.arc(0,0,p.r+4,0,TAU);c.stroke()}
  c.restore();
}
function astro(c,x,y,a,fly){ // feet at the origin, head toward -y
  c.save();c.translate(x,y);c.rotate(a);
  c.fillStyle='#c9d3e2';c.beginPath();c.roundRect(-2,-1.8,1.6,2+fly,.6);c.roundRect(.4,-1.8,1.6,2-fly*.5,.6);c.fill();
  c.fillStyle='#ff5d6c';c.beginPath();c.roundRect(-3.1,-5,6.2,3,.8);c.fill();
  c.fillStyle='#fff';c.beginPath();c.roundRect(-2.2,-5.3,4.4,4.2,1.3);c.fill();
  c.beginPath();c.arc(0,-6.8,2.7,0,TAU);c.fill();
  c.fillStyle='#173a5e';c.beginPath();c.ellipse(.3,-6.8,1.9,1.5,0,0,TAU);c.fill();c.fillStyle='#8fe3ff';c.beginPath();c.ellipse(-.3,-7.3,.7,.4,-.4,0,TAU);c.fill();
  if(fly){c.fillStyle='#ffd23f';c.beginPath();c.moveTo(-1.4,.6);c.lineTo(0,5);c.lineTo(1.4,.6);c.fill()}
  c.restore();
}
