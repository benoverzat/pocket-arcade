// Real 3D: x across, y up, z away from the player, in metres. A 100 x 150 box is the view.
const F=139,MID=79,EYE=1.6,G0=9.8,RIM=.36,BALL=.19,HY=3.05,HZ=6,T0=1.15,FROM={x:0,y:.75,z:2.4};
let S=1,OX=0,OY=0,VT=0,balls=[],hoop,clock,streak,made,cleans,ready,drag,keysOn,kAim,kPow,kDir,holding,net,tick,sparks=[];
const px=(x,z)=>50+x*F/z,py=(y,z)=>MID-(y-EYE)*F/z;
const hoopX=t=>made<5?0:Math.sin(t*Math.min(.9+made*.035,1.9))*Math.min(.35+(made-5)*.06,.95);

const game=kit({key:'basketball',title:'Basketball',
  lines:['Swipe up toward the hoop to shoot. A smooth, medium flick is about right.','Baskets are 2 points, or 3 without touching the rim or board. Clean shots add time.','After 5 baskets the hoop starts to move. On a keyboard, aim with ← → and hold Space for power.'],
  resize(G){S=Math.min(G.W/100,G.H/150);OX=(G.W-100*S)/2;OY=(G.H-150*S)/2},
  reset(){balls=[];hoop={x:0,t:0};clock=45;streak=0;made=0;cleans=0;ready=0;drag=null;keysOn=false;kAim=0;kPow=0;kDir=1;holding=false;net=0;tick=99;sparks=[]},
  drag(G,dx,dy){if(ready<=0){drag=[clamp(dx/S,-16,16),clamp(dy/S,-22,10)];keysOn=false}},
  swipe(G,s){
    drag=null;const speed=-s.vy;
    if(ready>0||s.dy>-24||speed<250*Math.sqrt(S/3.6))return; // a tap or a slow drag puts the ball back
    shoot(G,speed/(1300*Math.sqrt(S/3.6)),s.vx/speed);
  },
  press(G,x,key){if(key&&ready<=0){keysOn=true;holding=true;kPow=0;kDir=1;buzz('tick')}},
  release(G,key){if(key&&holding){holding=false;if(G.mode==='play')shoot(G,kPow,kAim/3.58)}},
  update(G,dt){
    for(const s of sparks){s.vy+=70*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.t-=dt}sparks=sparks.filter(s=>s.t>0);
    if(G.mode==='start')return;
    const k=G.keys,play=G.mode==='play';net=Math.max(0,net-dt*2.2);ready-=dt;
    if(made>=5)hoop.t+=dt;hoop.x=hoopX(hoop.t);
    if(play){
      const turn=(k.ArrowRight||k.d?1:0)-(k.ArrowLeft||k.a?1:0);if(turn){keysOn=true;kAim=clamp(kAim+turn*1.5*dt,-1.4,1.4)}
      if(holding){kPow+=kDir*1.5*dt;if(kPow>2){kPow=2;kDir=-1}if(kPow<0){kPow=0;kDir=1}}
    }
    for(let i=0;i<8;i++)for(const b of balls)fly(G,b,dt*1.12/8);
    for(const b of balls)if(!b.told&&!b.in&&b.y<HY-.5&&b.vy<0){b.told=1;if(play){streak=0;const e=b.power-1;G.note(Math.abs(b.off)>RIM*1.3?(b.off>0?'Too far right':'Too far left'):e>.2?'A bit too hard':e<-.2?'A bit too soft':'Off the rim')}}
    balls=balls.filter(b=>b.age<3&&b.bounces<4);
    if(!play)return;
    clock-=dt;if(clock<5.99&&Math.ceil(clock)<tick){tick=Math.ceil(clock);if(tick>0){buzz('tick');G.tone(880,.07,'square',.05)}}
    if(clock>7)tick=99;
    if(clock<=0){clock=0;if(!balls.some(b=>!b.in&&!b.told))G.end('That\'s the buzzer!','good')} // a shot in the air still counts
  },
  draw(G,c,t){
    const{W,H}=G,flo=OY+py(0,7.6)*S;
    c.fillStyle='#1f4690';c.fillRect(0,0,W,H);c.fillStyle='#285aa9';for(let i=0;i<W/80+1;i++)c.fillRect(i*80,0,40,flo);
    c.fillStyle='#f6ead2';c.fillRect(0,flo-34*S*.35,W,34*S*.35);c.fillStyle='#e8553a';c.fillRect(0,flo-34*S*.35,W,S*2);
    c.fillStyle='#c9853f';c.fillRect(0,flo,W,H-flo);c.strokeStyle='#b06f2e';c.lineWidth=1;c.beginPath();for(let i=-14;i<=14;i++){c.moveTo(W/2+i*18*S*.55,flo);c.lineTo(W/2+i*18*S*2.4,H)}c.stroke();
    c.save();c.translate(OX,OY);c.scale(S,S);
    c.strokeStyle='#fff';c.lineWidth=.8;c.fillStyle='#e8553a';c.beginPath();const lane=[[-1.2,7.6],[1.2,7.6],[1.2,3.6],[-1.2,3.6]];lane.forEach(([x,z],i)=>c[i?'lineTo':'moveTo'](px(x,z),py(0,z)));c.closePath();c.fill();c.stroke();
    if(G.mode!=='start'){
      const behind=balls.filter(b=>b.z>HZ+RIM*.4&&!(b.y>HY&&b.z<HZ+RIM+.1)),front=balls.filter(b=>!behind.includes(b));
      behind.filter(b=>b.z>HZ+RIM+.3).forEach(b=>orb(c,b));
      const x=px(hoop.x,HZ),y=py(HY,HZ),k=F/HZ,bk=F/(HZ+RIM+.12),bx=px(hoop.x,HZ+RIM+.12),by=py(HY,HZ+RIM+.12);
      c.fillStyle='#3a4152';c.fillRect(bx-1.4,by-4,2.8,py(0,7)-by+4);
      c.fillStyle='#fff';c.strokeStyle='#26304a';c.lineWidth=1.1;c.beginPath();c.roundRect(bx-.85*bk,by-1*bk,1.7*bk,1.12*bk,1.4);c.fill();c.stroke();
      c.strokeStyle='#e8553a';c.lineWidth=1;c.strokeRect(bx-.32*bk,by-.6*bk,.64*bk,.46*bk);
      behind.filter(b=>b.z<=HZ+RIM+.3).forEach(b=>orb(c,b));
      const ring=(a,b)=>{c.strokeStyle='#ff5a2c';c.lineWidth=1.35;c.lineCap='round';c.beginPath();c.ellipse(x,y,RIM*k,RIM*k*.27,0,a,b);c.stroke()};
      ring(Math.PI,TAU);
      const inside=front.filter(b=>b.in||(b.y<HY+.1&&Math.hypot(b.x-hoop.x,b.z-HZ)<RIM)),near=front.filter(b=>!inside.includes(b));
      inside.forEach(b=>orb(c,b));
      // net hangs in front of a ball dropping through
      const sw=Math.sin(net*14)*net*1.6,dep=10+net*2.5;c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=.45;c.beginPath();
      for(let i=0;i<=8;i++){const u=i/4-1;for(const d of[-1,1]){const v=clamp(u+d*.5,-1,1);c.moveTo(x+u*RIM*k,y+Math.sqrt(1-u*u)*RIM*k*.27);c.quadraticCurveTo(x+(u+v)*RIM*k*.4,y+dep*.5,x+v*RIM*k*.55+sw,y+dep)}}c.stroke();
      ring(0,Math.PI);
      near.sort((a,b)=>b.z-a.z).forEach(b=>orb(c,b));
      if(G.mode==='play'&&ready<=0&&clock>0){
        const d=drag||[0,0],bx=50+d[0],by=py(FROM.y,FROM.z)+d[1];
        if(!drag&&!keysOn&&!balls.length&&made<2){const q=G.reduced?.5:(t*.8)%1;c.strokeStyle='#fff';c.lineWidth=1.6;c.lineCap=c.lineJoin='round';for(let i=0;i<3;i++){c.globalAlpha=clamp(1-Math.abs(q*3-i),.2,1);const yy=108-i*6;c.beginPath();c.moveTo(46,yy);c.lineTo(50,yy-4);c.lineTo(54,yy);c.stroke()}c.globalAlpha=1}
        if(keysOn){c.strokeStyle='#fff';c.lineWidth=1;c.setLineDash([.1,3.5]);c.lineCap='round';c.beginPath();c.moveTo(50,114);c.lineTo(px(kAim,HZ),y+16);c.stroke();c.setLineDash([])}
        disc(c,bx,by,BALL*F/FROM.z,d[0]*.06);
        if(keysOn){c.fillStyle='#14264d';c.beginPath();c.roundRect(90,90,6,50,2);c.fill();c.fillStyle='#58d6a0';c.fillRect(91,139-24-4.5,4,9);c.fillStyle='#ffd23f';c.fillRect(90.2,139-24*kPow-.6,5.6,1.4)}
      }
    }
    for(const s of sparks){c.globalAlpha=Math.min(1,s.t*2);c.fillStyle=s.c;c.fillRect(s.x,s.y,1.2,1.2)}c.globalAlpha=1;
    c.restore();
    if(G.mode==='start')return;
    c.textAlign='left';c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=8;c.fillStyle=clock<6?'#ffd23f':'#fff';c.font='900 38px Rubik,system-ui,sans-serif';c.fillText(Math.ceil(clock),16,80);
    const tw=c.measureText(Math.ceil(clock)).width;c.font='700 15px Rubik,system-ui,sans-serif';c.fillText('sec',21+tw,80);c.shadowBlur=0;
  }
});
// power 1 is a perfect shot; slope is how far the swipe leans sideways for each bit it goes up
function shoot(G,power,slope){
  if(clock<=0)return;
  const T=T0,s=1+clamp(power-1,-1,1.2)*(power<1?.115:.17),goal=hoopX(hoop.t+T/1.12);let tx=slope*3.58;
  if(Math.abs(tx-goal)<RIM*2.4)tx+=(goal-tx)*.5; // near misses get half of the way back
  balls.push({...FROM,vx:tx/T,vy:((HY-FROM.y)/T+G0*T/2)*s,vz:(HZ-FROM.z)/T*s,power,off:tx-goal,age:0,bounces:0,spin:0,clean:true});
  ready=.6;buzz('tap');G.tone(200,.16,'triangle',.09,380);
}
function fly(G,b,h){
  const was=b.y;b.age+=h;b.vy-=G0*h;b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;b.spin+=h*7;
  const back=HZ+RIM+.12;
  if(!b.in&&b.vz>0&&b.z+BALL>back&&b.z<back+.15&&Math.abs(b.x-hoop.x)<.85+BALL*.5&&b.y>HY-.12-BALL&&b.y<HY+1+BALL*.6){b.z=back-BALL;b.vz*=-.55;b.clean=false;buzz('tick');G.tone(150,.1,'square',.06)}
  const dx=b.x-hoop.x,dz=b.z-HZ,d=Math.hypot(dx,dz)||.001;
  if(!b.in){
    const nx=b.x-(hoop.x+dx/d*RIM),nz=b.z-(HZ+dz/d*RIM),ny=b.y-HY,q=Math.hypot(nx,ny,nz);
    if(q<BALL+.015&&q>0){
      const v=(b.vx*nx+b.vy*ny+b.vz*nz)/q,fix=BALL+.015-q;b.x+=nx/q*fix;b.y+=ny/q*fix;b.z+=nz/q*fix;
      if(v<0){b.vx-=1.5*v*nx/q;b.vy-=1.5*v*ny/q;b.vz-=1.5*v*nz/q;if(v<-.8){buzz('tick');G.tone(420,.08,'square',.05,300)}}b.clean=false;
    }
    if(was>=HY&&b.y<HY&&b.vy<0&&d<RIM-.05){
      b.in=true;b.vx*=.25;b.vz*=.2;b.vy*=.55;net=1;
      if(G.mode==='play'){
        made++;streak++;const pts=b.clean?3:2;G.add(pts);if(b.clean)clock=Math.min(clock+Math.max(2-cleans++*.1,.3),60);
        G.note(b.clean?'Swish! +3':streak>2?streak+' in a row!':'Basket +2');buzz('good');G.tone(b.clean?660:523,.25,'triangle',.14,b.clean?1320:784);
        for(let i=0;i<(b.clean?22:10);i++)sparks.push({x:px(hoop.x,HZ),y:py(HY,HZ)+6,vx:rand(-35,35),vy:rand(-40,5),t:rand(.4,.9),c:['#ffd23f','#fff','#ff8a3c'][i%3]});
      }
    }
  }
  if(b.y<BALL&&b.vy<0){b.y=BALL;b.vy*=-.6;b.vx*=.8;b.vz*=.8;b.bounces++;if(b.bounces<3)G.tone(110,.08,'sine',.08)}
}
function orb(c,b){if(b.z<1)return;const k=F/b.z;if(b.y<2.2){c.fillStyle='rgba(60,25,5,.25)';c.beginPath();c.ellipse(px(b.x,b.z),py(0,b.z),BALL*k,BALL*k*.25,0,0,TAU);c.fill()}disc(c,px(b.x,b.z),py(b.y,b.z),BALL*k,b.spin)}
function disc(c,x,y,r,a){
  c.save();c.translate(x,y);c.scale(r,r);c.fillStyle='#f28a2e';c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.save();c.clip();
  c.fillStyle='rgba(150,60,10,.4)';c.beginPath();c.arc(0,0,1.5,0,TAU);c.arc(-.2,-.24,1.06,0,TAU,true);c.fill();
  c.rotate(a);c.strokeStyle='#4a2010';c.lineWidth=.08;c.beginPath();c.moveTo(-1,0);c.lineTo(1,0);c.moveTo(0,-1);c.lineTo(0,1);c.moveTo(-.55,-1);c.quadraticCurveTo(-.05,0,-.55,1);c.moveTo(.55,-1);c.quadraticCurveTo(.05,0,.55,1);c.stroke();c.restore();
  c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(-.45,-.5,.2,.11,-.7,0,TAU);c.fill();c.restore();
}
