// The pitch is 100 units wide. Slimes are half-circles whose centre sits at their feet.
const SR=8.5,BR=3,GW=7,GH=21,NEED=3,JUMP=64,GRAV=135;
const TEAMS=[['#3f7bff','#2450bf'],['#a45cf0','#7434b8'],['#f04a4a','#aa2230'],['#20262f','#050608'],['#ffffff','#b8c4d6']];
let S=1,OX=0,VH=75,GY=60,me,foe,ball,mine,theirs,round,pause,stuck,think,plan,bits=[];
const TOUCH=navigator.maxTouchPoints>0;

function kickoff(dir){me={x:25,y:0,vx:0,vy:0};foe={x:75,y:0,vx:0,vy:0};ball={x:50+dir*3,y:-34,vx:dir*5,vy:0,spin:0};stuck=0;think=0;plan=75}
const game=kit({key:'slimesoccer',title:'Slime soccer',
  lines:['Head the ball into the goal on the right and guard your own.',`First to ${NEED} goals wins, then a quicker rival steps up. Lose a match and it's over.`,'Move with ← → and jump with ↑ or Space. On a touchscreen, use the buttons.'],
  resize(G){S=Math.min(G.W/100,G.H/76);OX=(G.W-100*S)/2;VH=G.H/S;GY=Math.min(VH-14,62+(VH-76)*.42)},
  reset(){mine=theirs=0;round=1;pause=0;bits=[];kickoff(-1)},
  press(G,x){},
  update(G,dt){
    for(const b of bits){b.vy+=90*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.t-=dt}bits=bits.filter(b=>b.t>0);
    if(G.mode==='start')return;
    if(pause>0){pause-=dt;if(pause<=0&&G.mode==='play'){
      if(mine>=NEED){round++;mine=theirs=0;G.note('Rival '+round+' steps up')}
      kickoff(Math.random()<.5?-1:1)}
    }
    const k=G.keys;let l=k.ArrowLeft||k.a||k.A,r=k.ArrowRight||k.d||k.D,j=k.ArrowUp||k[' ']||k.w||k.W;
    for(const x of fingers.values()){const u=x/G.W;if(u<.25)l=1;else if(u<.5)r=1;else j=1}
    if(G.mode!=='play')l=r=j=0;
    move(G,me,(r?1:0)-(l?1:0),j,50,GW*.5,100-GW,dt,true);
    // the rival re-reads the ball a few times a second, more sharply each round
    const lv=Math.min(round,7);think-=dt;
    if(think<=0){
      think=.26-lv*.025;const err=rand(-1,1)*Math.max(5-lv*.7,.6),land=ball.x+ball.vx*.22;
      plan=ball.x>foe.x+1?ball.x+9:(ball.x>44||ball.vx>12)?land+5.5+err:72+err;
    }
    const d=clamp(plan,46,95)-foe.x,near=Math.abs(ball.x-foe.x)<12&&ball.x<foe.x+3&&ball.y<-11&&ball.y>-24&&ball.vy>-10;
    move(G,foe,Math.abs(d)<1?0:Math.sign(d),near&&G.mode==='play'&&pause<=0,29+lv*3.4,GW,100-GW*.5,dt,false);
    for(let i=0;i<3;i++)physics(G,dt/3);
  },
  draw(G,c,t){
    const{W,H}=G,g=c.createLinearGradient(0,0,0,GY*S);g.addColorStop(0,'#1787a8');g.addColorStop(1,'#ffe9a8');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.save();c.translate(OX,0);c.scale(S,S);const x0=-OX/S,ww=W/S;
    c.fillStyle='#27566b';c.beginPath();c.moveTo(x0,GY-19);c.quadraticCurveTo(50,GY-27,x0+ww,GY-19);c.lineTo(x0+ww,GY);c.lineTo(x0,GY);c.fill();
    const cheer=pause>0&&!G.reduced;
    for(let row=0;row<3;row++)for(let i=0;i<ww/4.2+1;i++){const n=i*7+row*13;c.fillStyle=['#ff8a5c','#ffd23f','#f5f0e6','#58d6b0','#ff86a8'][n%5];const hop=cheer?Math.abs(Math.sin(t*9+n))*1.4:0;c.beginPath();c.arc(x0+i*4.2+(row%2)*2.1,GY-17+row*4.6-hop,1.25,0,TAU);c.fill()}
    c.fillStyle='#f5f0e6';c.fillRect(x0,GY-4.6,ww,4.6);c.fillStyle='#e5533d';for(let i=0;i<ww/16+1;i++)c.fillRect(x0+i*16,GY-4.6,8,4.6);
    c.fillStyle='#3da34d';c.fillRect(x0,GY,ww,VH-GY);c.fillStyle='#48b659';for(let i=0;i<ww/20+1;i++)c.fillRect(x0+i*20,GY,10,VH-GY);
    c.fillStyle='#fff';c.fillRect(x0,GY,ww,.7);
    goal(c,0,1);goal(c,100,-1);
    if(G.mode!=='start'){
      const sh=(x,y,r)=>{c.fillStyle='rgba(10,50,30,.28)';c.beginPath();c.ellipse(x,GY+1.4,r*(1+y*.012),.9,0,0,TAU);c.fill()};sh(me.x,me.y,SR);sh(foe.x,foe.y,SR);sh(ball.x,ball.y,BR);
      slime(c,foe,TEAMS[(round-1)%TEAMS.length]);slime(c,me,['#ff9a2e','#d56a10']);
      c.save();c.translate(ball.x,GY+ball.y);c.rotate(ball.spin);c.fillStyle='#fff';c.beginPath();c.arc(0,0,BR,0,TAU);c.fill();c.save();c.clip();c.fillStyle='#1b1530';
      for(let i=0;i<6;i++){const a=i*TAU/5,q=i<5?BR*.98:0;c.beginPath();for(let n=0;n<5;n++){const b=n*TAU/5+a;c.lineTo(Math.cos(a)*q+Math.cos(b)*1.05,Math.sin(a)*q+Math.sin(b)*1.05)}c.fill()}c.restore();c.strokeStyle='#1b1530';c.lineWidth=.3;c.stroke();c.restore();
      if(ball.y<-GY-BR){c.fillStyle='#fff';c.beginPath();c.moveTo(ball.x,1);c.lineTo(ball.x+2,4);c.lineTo(ball.x-2,4);c.fill()}
    }
    for(const b of bits){c.fillStyle=b.c;c.fillRect(b.x,GY+b.y,1.1,1.1)}
    c.restore();
    if(G.mode==='start')return;
    const pip=(x,dir,n,col)=>{for(let i=0;i<NEED;i++){c.beginPath();c.arc(x+dir*i*22,72,8,0,TAU);c.fillStyle=i<n?col:'rgba(0,0,0,.25)';c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke()}};
    pip(26,1,mine,'#ff9a2e');pip(W-26,-1,theirs,TEAMS[(round-1)%TEAMS.length][0]);
    if(TOUCH){const y=Math.min(H-44,(GY*S+H)/2+6),r=Math.min(32,W*.085);c.lineWidth=5;c.lineCap=c.lineJoin='round';
      for(const[u,a]of[[.125,-Math.PI/2],[.375,Math.PI/2],[.82,0]]){c.save();c.translate(W*u,y);c.fillStyle='rgba(10,50,30,.45)';c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.rotate(a);c.strokeStyle='#fff';c.beginPath();c.moveTo(-r*.35,r*.18);c.lineTo(0,-r*.22);c.lineTo(r*.35,r*.18);c.stroke();c.restore()}}
  }
});
function move(G,s,dir,jump,speed,lo,hi,dt,isMe){
  s.vx=dir*speed;s.x=clamp(s.x+s.vx*dt,lo+SR*.3,hi-SR*.3);
  if(jump&&s.y===0){s.vy=-JUMP;if(isMe){buzz('tick');G.tone(300,.12,'triangle',.07,480)}}
  s.vy+=GRAV*dt;s.y+=s.vy*dt;if(s.y>=0){s.y=0;s.vy=0}
}
function physics(G,dt){
  const b=ball;b.vy+=105*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.spin+=b.vx*dt/BR;
  for(const s of[me,foe]){
    const dx=b.x-s.x,dy=Math.min(b.y-s.y,-.01),d=Math.hypot(dx,dy);
    if(d<SR+BR){
      const nx=dx/d,ny=dy/d;b.x=s.x+nx*(SR+BR);b.y=Math.min(s.y+ny*(SR+BR),-BR);
      const rel=(b.vx-s.vx)*nx+(b.vy-s.vy)*ny;
      if(rel<0){b.vx-=1.55*rel*nx;b.vy-=1.42*rel*ny;if(rel<-14){if(s===me)buzz('tap');G.tone(s===me?250:210,.08,'triangle',.1,150)}}
    }
  }
  const v=Math.hypot(b.vx,b.vy);if(v>88){b.vx*=88/v;b.vy*=88/v}
  if(b.y>-BR){b.y=-BR;b.vy=b.vy>8?-b.vy*.66:0;b.vx*=1-.9*dt}
  for(const[a,e,out]of[[0,GW,1],[100-GW,100,-1]]){ // crossbars tip the ball back into play
    const nx=clamp(b.x,a,e),dx=b.x-nx,dy=b.y+GH,d=Math.hypot(dx,dy);
    if(d<BR&&d>0){b.x=nx+dx/d*BR;b.y=-GH+dy/d*BR;const r=(b.vx*dx+b.vy*dy)/d;if(r<0){b.vx-=1.65*r*dx/d;b.vy-=1.65*r*dy/d}b.vx+=out*8;}
  }
  if(b.x<BR){b.x=BR;b.vx=Math.abs(b.vx)*.8}if(b.x>100-BR){b.x=100-BR;b.vx=-Math.abs(b.vx)*.8}
  if(G.mode!=='play'||pause>0)return;
  if(b.y>-GH+1&&(b.x<GW-1||b.x>101-GW)){
    const won=b.x>50;pause=1.5;for(let i=0;i<26;i++)bits.push({x:b.x,y:b.y,vx:rand(-40,40),vy:rand(-70,-10),t:rand(.6,1.4),c:won?['#ff9a2e','#fff','#ffd23f'][i%3]:TEAMS[(round-1)%TEAMS.length][0]});
    if(won){mine++;G.add(1);buzz('good');G.tone(523,.3,'triangle',.15,1046);if(mine>=NEED){G.add(3);G.note('Match won +3')}else G.note('Goal!')}
    else{theirs++;if(theirs>=NEED){G.end('Rival '+round+' won the match');return}buzz('crash');G.tone(200,.35,'sawtooth',.09,90);G.note('Rival scores')}
    return;
  }
  // a ball wedged between two slimes or lying dead gets popped back up
  stuck=Math.abs(b.vx)+Math.abs(b.vy)<14||(Math.abs(me.x-foe.x)<SR*2.6&&b.y>-SR-BR)?stuck+dt:0;
  if(stuck>1.6){stuck=0;b.vy=-62;b.vx=rand(-12,12);b.y=-SR-BR-1;G.tone(400,.15,'sine',.1,800)}
}
function goal(c,x,d){
  c.save();c.translate(x,GY);c.scale(d,1);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(0,-GH,GW,GH);
  c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=.22;c.beginPath();for(let i=1;i<4;i++){c.moveTo(i*GW/4,-GH);c.lineTo(i*GW/4,0)}for(let i=1;i<9;i++){c.moveTo(0,-i*2);c.lineTo(GW,-i*2)}c.stroke();
  c.fillStyle='#fff';c.fillRect(0,-GH-.6,GW+.6,1.2);c.restore();
}
function slime(c,s,[main,dark]){
  const sq=clamp(-s.vy*.002,-.1,.1),y=GY+s.y,look=Math.atan2(ball.y-s.y+5,ball.x-s.x),side=s===me?1:-1;
  c.save();c.translate(s.x,y);c.scale(1-sq,1+sq);
  c.fillStyle=main;c.beginPath();c.arc(0,0,SR,Math.PI,TAU);c.quadraticCurveTo(SR,1,SR-1,1);c.lineTo(-SR+1,1);c.quadraticCurveTo(-SR,1,-SR,0);c.fill();
  c.save();c.clip();c.fillStyle=dark;c.beginPath();c.ellipse(0,1.4,SR*1.1,2.8,0,0,TAU);c.fill();c.restore();
  c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(-side*3.3,-5.6,1.9,.9,-side*.7,0,TAU);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(side*3.6,-4.6,2,0,TAU);c.fill();c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=.25;c.stroke();
  c.fillStyle='#1b1530';c.beginPath();c.arc(side*3.6+Math.cos(look)*.9,-4.6+Math.sin(look)*.9,1,0,TAU);c.fill();c.restore();
}
