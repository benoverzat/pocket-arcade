// Ten frames with real bowling scoring. Everything on the lane is in inches: x across, z toward the pins, y up.
// Pins really collide: the ball knocks pins, and flying pins knock other pins.
const HEAD=230,EDGE=20.75,GUT=25.5,BALLR=4.25,PINR=2.4,BACK=HEAD+56,VIEWD=120;
const SPOTS=[];for(let r=0;r<4;r++)for(let j=0;j<=r;j++)SPOTS.push([(j-r/2)*12,HEAD+r*10.4]);
let ball,pins,phase,t,place,aim,hook,drag,keysOn,hold,power,dir,rolls,frame,first,cam=0,shown,bits=[],big=null,clack=0,strikes,sweepZ;

const game=kit({key:'bowling',title:'Bowling',
  lines:['Slide the ball sideways to line it up, then swipe up to bowl. A faster swipe rolls a faster ball.','Bend the end of your swipe to make the ball curve.','Ten frames. Strikes and spares earn bonus pins, just like at the alley.','On a keyboard, move with ← →, aim with A and D, and hold Space for power.'],
  reset(){pins=rack();ball=null;phase='aim';t=0;place=0;aim=0;hook=0;drag=null;keysOn=false;hold=false;power=0;dir=1;rolls=[];frame=0;first=true;shown=[];bits=[];big=null;strikes=0;cam=0},
  drag(G,dx,dy){
    if(phase!=='aim')return;
    keysOn=false;drag=drag||{from:place,lock:0,pts:[]};
    if(dy>-16){drag.lock=dx;drag.pts=[[dx,dy]];place=clamp(drag.from+dx/near(G),-16,16);aim=0;drag.up=false}
    else{drag.up=true;drag.pts.push([dx,dy]);aim=clamp((dx-drag.lock)/-dy,-1,1)}
  },
  swipe(G,s){
    const d=drag;drag=null;if(phase!=='aim')return;
    const speed=-s.vy,ref=1300*Math.sqrt(G.H/700);
    if(!d||!d.up||s.dy>-30||speed<ref*.12){aim=0;return} // sliding or a tap only moves the ball
    const bend=curve(d.pts);
    bowl(G,clamp(.1+.5*speed/ref,0,1),aim,Math.abs(bend)<.14?0:clamp((bend-Math.sign(bend)*.14)*3.2,-1,1));
  },
  press(G,x,key){if(key&&phase==='aim'){keysOn=true;hold=true;power=0;dir=1;buzz('tick')}},
  release(G,key){if(key&&hold){hold=false;if(phase==='aim'&&G.mode==='play')bowl(G,power,aim+Math.sin(performance.now()/240)*.03,0)}},
  update(G,dt){
    for(const b of bits){b.vy+=520*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.w*dt;b.t-=dt}bits=bits.filter(b=>b.t>0);
    if(big&&(big.t-=dt)<=0)big=null;
    const want=G.reduced||phase==='aim'||phase==='set'||!ball?0:clamp(ball.z-90,0,55);cam+=(want-cam)*Math.min(1,dt*(want>cam?5:3.5));
    if(G.mode!=='play')return;
    t+=dt;clack-=dt;
    const k=G.keys;
    if(phase==='aim'){
      const mv=(k.ArrowRight?1:0)-(k.ArrowLeft?1:0),tn=(k.d||k.D?1:0)-(k.a||k.A?1:0);
      if(mv||tn){keysOn=true;place=clamp(place+mv*22*dt,-16,16);aim=clamp(aim+tn*.45*dt,-1,1)}
      if(hold){power+=dir*1.1*dt;if(power>=1){power=1;dir=-1;buzz('tick')}if(power<=0){power=0;dir=1}}
    }else if(phase==='roll'){
      for(let i=0;i<8;i++)step(G,dt/8);
      if(ball.z>BACK&&!ball.gone){ball.gone=t}
      if(ball.gone&&(t>ball.gone+2.2||(t>ball.gone+.7&&!pins.some(p=>p.down&&!p.out&&Math.hypot(p.vx,p.vz)>5)))){tally(G)}
    }else if(phase==='sweep'){
      sweepZ=HEAD-14+(BACK-HEAD+16)*clamp((t-.65)/.55,0,1);for(const p of pins)if(p.down&&p.z<sweepZ&&t>.65)p.z=sweepZ;
      const up=Math.min(clamp(t/.4,0,1),clamp((1.65-t)/.35,0,1));for(const p of pins)if(!p.down)p.y=24*up*up*(3-2*up); // the machine lifts standing pins out of the way
      if(t>1.65){pins=pins.filter(p=>!p.down);for(const p of pins)p.y=0;ball=null;next(G)}
    }else if(phase==='set'){for(const p of pins)p.y=26*(1-Math.min(1,t/.5))**2;if(t>.55){for(const p of pins)p.y=0;phase='aim';t=0}}
  },
  draw(G,c,now){scene(G,c,now)}
});
// How much a swipe bends: its sideways lean over the last part minus its lean over the first part.
function curve(p){
  const a=p[0],z=p[p.length-1],up=a[1]-z[1];if(p.length<4||up<40)return 0;
  const at=k=>{const y=a[1]-up*k;let i=1;while(i<p.length-1&&p[i][1]>y)i++;const u=p[i-1],v=p[i],q=clamp((u[1]-y)/((u[1]-v[1])||1),0,1);return u[0]+(v[0]-u[0])*q};
  return clamp((z[0]-at(.6))/(up*.4),-1.5,1.5)-clamp((at(.4)-a[0])/(up*.4),-1.5,1.5);
}
function near(G){return Math.min(G.W*.86,G.H*.62)/60} // pixels per inch at the foul line
function rack(){return SPOTS.map(([x,z])=>({x,z,y:0,vx:0,vz:0,vy:0,tilt:0,dx:0,dz:1,down:false,out:false}))}
function bowl(G,p,a,h){
  phase='roll';t=0;hook=h;ball={x:place,z:0,vz:150+170*p,vx:0,spin:0,gut:0,gone:0,hit:false};
  ball.vx=ball.vz*a*.2; // the lane is long, so aim is softened
  aim=0;buzz('tap');G.tone(70,1.1,'triangle',.16,95);
}
function step(G,dt){
  const b=ball;
  if(!b.gone||b.z<BACK+20){
    if(!b.gut&&b.z>HEAD*.35&&b.z<HEAD)b.vx+=hook*62*dt*(b.vz/200);
    b.x+=b.vx*dt;b.z+=b.vz*dt;b.spin+=b.vz*dt/BALLR;
    if(!b.gut&&Math.abs(b.x)>EDGE&&b.z<HEAD+36){b.gut=Math.sign(b.x);b.vx=0;G.note('Gutter');buzz('crash');G.tone(90,.5,'sawtooth',.07,50)}
    if(b.gut)b.x+=(b.gut*GUT-b.x)*Math.min(1,dt*14);
  }
  for(const p of pins){
    if(!p.down||p.out)continue;
    p.x+=p.vx*dt;p.z+=p.vz*dt;p.age+=dt;p.tilt=Math.min(Math.PI/2,p.tilt+p.rate*dt);
    p.vy-=386*dt;p.y+=p.vy*dt;if(p.y<0){p.y=0;p.vy=p.vy<-30?-p.vy*.3:0}
    const v=Math.hypot(p.vx,p.vz),f=Math.max(0,v-(p.y>0?20:170)*dt)/(v||1);p.vx*=f;p.vz*=f;
    if(Math.abs(p.x)>29){p.x=29*Math.sign(p.x);p.vx*=-.5} // side walls
    if(p.z>BACK+6)p.out=true;
  }
  if(!b.gut&&b.z<BACK)for(const p of pins)if(!p.out&&p.y<8)hit(G,b,p,4.3,BALLR+(p.down?3:PINR),.62);
  for(let i=0;i<pins.length;i++)for(let j=i+1;j<pins.length;j++){
    const p=pins[i],q=pins[j];if((!p.down&&!q.down)||p.out||q.out||Math.abs(p.y-q.y)>13)continue;
    hit(G,p,q,1,reach(p)+reach(q),.55);
  }
}
const reach=p=>p.down?PINR+Math.min(1.6,p.age*12):PINR; // a toppling pin sweeps a wider path
function hit(G,a,b,ma,r,e){
  let nx=b.x-a.x,nz=b.z-a.z;const d=Math.hypot(nx,nz)||1;if(d>=r)return;
  nx/=d;nz/=d;const rel=(a.vx-b.vx)*nx+(a.vz-b.vz)*nz;if(rel<=0)return;
  const j=(1+e)*rel/(1/ma+1),turn=rand(-.16,.16),ca=Math.cos(turn),sa=Math.sin(turn);
  a.vx-=j/ma*nx;a.vz-=j/ma*nz;b.vx+=j*(nx*ca-nz*sa);b.vz+=j*(nz*ca+nx*sa);
  if(a===ball){a.vz=Math.max(a.vz,70);if(!a.hit){a.hit=true;buzz('good')}}
  for(const p of[a,b])if(p!==ball&&!p.down&&Math.hypot(p.vx,p.vz)>7)topple(p);
  if(clack<=0&&rel>25){clack=.035;G.tone(rand(700,1300),.09,'square',Math.min(.07,rel/2600),rand(260,420));G.tone(rand(180,260),.12,'triangle',.1,110)}
}
function topple(p){const v=Math.hypot(p.vx,p.vz);p.down=true;p.age=0;p.dx=p.vx/v;p.dz=p.vz/v;p.rate=clamp(v/14,4,13);p.vy=v>120?rand(10,70):0}

// ---- frames and scoring
function tally(G){
  const n=pins.filter(p=>p.down).length,up=pins.length-n,whole=pins.length===10;
  rolls.push({n,frame,mark:up===0?(whole&&first?'X':'/'):n?String(n):'–'});
  if(up===0&&first){strikes++;cheer(G,strikes===3?'Turkey!':strikes>3?strikes+' strikes!':strikes===2?'Double!':'Strike!',Math.min(10,3+strikes*2))}
  else{strikes=0;if(up===0)cheer(G,'Spare!',2);else if(!ball.gut||n)G.note(n+(n===1?' pin':' pins'))}
  G.add(totals().live-G.score);phase='sweep';t=0;sweepZ=HEAD-14;
}
function cheer(G,text,level){
  big={text,t:1.5};buzz('streak',level);[523,659,784,1046].forEach((f,i)=>setTimeout(()=>G.tone(f,.3,'triangle',.11),i*85));
  if(!G.reduced)for(let i=0;i<24+level*7;i++)bits.push({x:G.W/2+rand(-60,60),y:G.H*.5,vx:rand(-240,240),vy:rand(-520,-120),a:rand(0,6),w:rand(-9,9),t:rand(.8,1.7),col:['#ff8a3d','#ffd23f','#35d0ba','#ff5f86','#fff'][i%5]});
}
function next(G){
  const mine=rolls.filter(r=>r.frame===frame),sum=mine.reduce((a,r)=>a+r.n,0);let over,fresh=false;
  if(frame<9){over=mine.length===2||mine[0].n===10;fresh=over}
  else{over=mine.length===3||(mine.length===2&&sum<10);fresh=!pins.length}
  if(over&&frame===9){const s=totals().live;G.end(s===300?'A perfect game!':s>=200?'What a game!':s>=130?'Nice bowling!':'Ten frames done','good');return}
  if(over)frame++;
  first=fresh;place=aim=0;t=0;
  if(fresh){pins=rack();for(const p of pins)p.y=26;phase='set'}else phase='aim';
}
// Real scoring: a strike adds the next two rolls, a spare the next one. live counts bonuses as they arrive.
function totals(){
  let live=0,run=0,open=true;const cum=[];
  for(let f=0;f<10;f++){
    const i=rolls.findIndex(r=>r.frame===f);if(i<0)break;
    const own=rolls.filter(r=>r.frame===f),v=k=>rolls[i+k]?.n;let need=2;
    if(f===9){need=own[0].n===10||(own.length>1&&own[0].n+own[1].n===10)?3:2}
    else if(v(0)===10||(v(1)!==undefined&&v(0)+v(1)===10))need=3;
    let s=0,done=true;for(let k=0;k<need;k++){if(v(k)===undefined)done=false;else s+=v(k)}
    live+=s;run+=s;if(!done)open=false;cum[f]=open?run:null;
  }
  return{live,cum};
}

// ---- drawing
function scene(G,c,now){
  const{W,H}=G,s0=near(G),hor=H*.2,hc=H*.7/s0,s=z=>s0*VIEWD/Math.max(12,z+VIEWD-cam),X=(x,z)=>W/2+x*s(z),Y=(y,z)=>hor+(hc-y)*s(z);
  const nearZ=cam-VIEWD+70,quad=(x0,x1,z0,z1,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(X(x0,z0),Y(0,z0));c.lineTo(X(x0,z1),Y(0,z1));c.lineTo(X(x1,z1),Y(0,z1));c.lineTo(X(x1,z0),Y(0,z0));c.fill()};
  const wall=(x0,x1,y0,y1,z,f)=>{c.fillStyle=f;c.fillRect(X(x0,z),Y(y1,z),X(x1,z)-X(x0,z),Y(y0,z)-Y(y1,z))};
  c.fillStyle='#1d1147';c.fillRect(0,0,W,H);
  const far=BACK+6,side=Math.ceil(W/2/s(far)/64)*64+32;
  // floor and lanes
  quad(-side*3,side*3,nearZ,far,'#3a2470');
  const lanes=Math.min(6,Math.ceil(side/64));
  for(let k=-lanes;k<=lanes;k++){
    const o=k*64,me=k===0;quad(o-30,o+30,Math.max(0,nearZ),far,me?'#24124f':'#2a175c');quad(o-EDGE,o+EDGE,Math.max(0,nearZ),far,me?'#f0b469':'#a8794f');
    if(me){for(let i=-4;i<5;i+=2)quad(i*4.6-2.3,i*4.6+2.3,Math.max(0,nearZ),far,'#e8a557');
      c.fillStyle='#8a4b1c';for(let i=-3;i<4;i++){const z=78-Math.abs(i)*8,x=i*5.2;if(z<nearZ)continue;c.beginPath();c.moveTo(X(x-1.3,z),Y(0,z));c.lineTo(X(x+1.3,z),Y(0,z));c.lineTo(X(x,z+9),Y(0,z+9));c.fill()}}
  }
  if(nearZ<0){quad(-side*3,side*3,nearZ,-1.6,'#c98647');quad(-side*3,side*3,-1.6,0,'#1d1147');c.fillStyle='#8a4b1c';for(let i=-3;i<4;i++){c.beginPath();c.ellipse(X(i*5.2,-9),Y(0,-9),s(-9)*.7,s(-9)*.45,0,0,TAU);c.fill()}}
  // pit and the panel above it
  wall(-side*2,side*2,0,26,far,'#0d0726');wall(-side*2,side*2,24,58,far,'#5a2fb8');
  const q=s(far);c.save();c.beginPath();c.rect(0,Y(58,far),W,34*q);c.clip();
  for(let k=-lanes*2;k<=lanes*2;k++){const x=X(k*32,far),y=Y(41,far);c.fillStyle=k%2?'#ff8a3d':'#35d0ba';c.beginPath();if(k%2)c.arc(x,y,9*q,0,TAU);else{for(let i=0;i<10;i++){const a=i*TAU/10-TAU/4,r=(i%2?5:11)*q;c[i?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}}c.fill()}
  c.restore();wall(-side*2,side*2,57,59,far,'#ffd23f');wall(-side*2,side*2,23,24.5,far,'#ffd23f');
  // everything standing on the lane, farthest first
  const things=pins.filter(p=>!p.out).map(p=>({z:p.z,f:()=>pin(p)}));
  for(let k=-lanes;k<=lanes;k++)if(k)for(const[x,z]of SPOTS)things.push({z:z+.1,f:()=>pin({x:x+k*64,z,y:0,tilt:0,dx:0,dz:1},true)});
  if(ball&&ball.z<BACK)things.push({z:ball.z,f:()=>orb(ball.x,ball.z,ball.gut?-3:0,ball.spin)});
  if(phase==='sweep')things.push({z:sweepZ-3,f:()=>{const lift=t<.35?1-t/.35:t>1.15?(t-1.15)/.2:0,y=lift*26;wall(-29,29,y+1,y+9,sweepZ-3,'#ff5f86');wall(-29,29,y+7,y+9,sweepZ-3,'#fff')}});
  things.sort((a,b)=>b.z-a.z).forEach(o=>o.f());
  if(phase==='aim'&&G.mode!=='start'&&G.mode!=='over'){
    if(keysOn||(drag&&drag.up)){c.strokeStyle='#fff';c.lineWidth=Math.max(3,s0*.7);c.lineCap='round';c.setLineDash([.1,s0*2.2]);c.beginPath();c.moveTo(X(place,8),Y(0,8));const z=150;c.lineTo(X(place+z*aim*.2,z),Y(0,z));c.stroke();c.setLineDash([])}
    else if(!drag&&rolls.length<2){const m=G.reduced?.5:(now*.8)%1;c.strokeStyle='#fff';c.lineWidth=s0*.9;c.lineCap=c.lineJoin='round';for(let i=0;i<3;i++){c.globalAlpha=clamp(1-Math.abs(m*3-i),.2,1);const z=16+i*13;c.beginPath();c.moveTo(X(place-3,z),Y(0,z));c.lineTo(X(place,z+6),Y(0,z+6));c.lineTo(X(place+3,z),Y(0,z));c.stroke()}c.globalAlpha=1}
    orb(place,0,0,0);
    if(hold||keysOn){const h=Math.min(180,H*.26),x=W-34,y=H-30;c.fillStyle='rgba(13,7,38,.75)';c.beginPath();c.roundRect(x-4,y-h-4,22,h+8,11);c.fill();if(hold){c.fillStyle=power>.93?'#ff5f86':'#ffd23f';c.beginPath();c.roundRect(x,y-Math.max(14,h*power),14,Math.max(14,h*power),7);c.fill()}}
  }
  if(G.mode!=='start')sheet();
  for(const b of bits){c.save();c.globalAlpha=Math.min(1,b.t*2);c.translate(b.x,b.y);c.rotate(b.a);c.fillStyle=b.col;c.fillRect(-5,-3,10,6);c.restore()}
  if(big){const z=Math.min(1,(1.5-big.t)*7),f=Math.min(84,W*.17)*(G.reduced?1:.6+.4*z);c.globalAlpha=Math.min(1,big.t*3);c.font=`900 ${f}px Rubik,system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=f*.2;c.strokeStyle='#1d1147';c.strokeText(big.text,W/2,H*.44);c.fillStyle='#ffd23f';c.fillText(big.text,W/2,H*.44);c.globalAlpha=1;c.textBaseline='alphabetic'}

  function orb(x,z,y,spin){
    const r=BALLR*s(z),px=X(x,z),py=Y(y+BALLR,z);c.fillStyle='rgba(40,12,20,.35)';c.beginPath();c.ellipse(px+r*.12,Y(y,z),r*1.02,r*.42,0,0,TAU);c.fill();
    const g=c.createRadialGradient(px-r*.35,py-r*.4,r*.1,px,py,r);g.addColorStop(0,'#7df0de');g.addColorStop(.45,'#17a693');g.addColorStop(1,'#0a5f5c');c.fillStyle=g;c.beginPath();c.arc(px,py,r,0,TAU);c.fill();
    c.fillStyle='#07403f';for(const[a,b]of[[-.2,.25],[.2,.25],[0,-.12]]){const th=1.05+b-spin,v=Math.cos(th),d=Math.sin(th);if(d<.05)continue;c.beginPath();c.ellipse(px+a*r,py-v*r*.95,r*.1,r*.1*Math.max(.25,d),0,0,TAU);c.fill()}
  }
  function pin(p,dim){
    const st=Math.sin(p.tilt),ct=Math.cos(p.tilt),z1=p.z+15*st*p.dz,q0=s(p.z),x0=X(p.x,p.z),y0=Y(p.y+st*2,p.z),x1=X(p.x+15*st*p.dx,z1),y1=Y(p.y+st*2+15*ct,z1);
    const len=Math.max(Math.hypot(x1-x0,y1-y0),q0*5),a=Math.atan2(x1-x0,y0-y1);
    c.fillStyle='rgba(40,12,20,.3)';c.beginPath();c.ellipse(x0+q0*.4,Y(0,p.z),q0*(2.2+st*2),q0*1.1,0,0,TAU);c.fill();
    c.save();c.translate(x0,y0);c.rotate(a);c.scale(q0,len/15);
    const body=()=>{c.beginPath();c.moveTo(-1.1,0);c.bezierCurveTo(-2.6,-3,-2.7,-6,-1.1,-9.4);c.bezierCurveTo(-.7,-10.6,-1.3,-11.6,-1.3,-13);c.bezierCurveTo(-1.3,-15.4,1.3,-15.4,1.3,-13);c.bezierCurveTo(1.3,-11.6,.7,-10.6,1.1,-9.4);c.bezierCurveTo(2.7,-6,2.6,-3,1.1,0);c.closePath()};
    body();c.fillStyle=dim?'#9d8fc4':'#fffaf0';c.fill();c.save();c.clip();c.fillStyle=dim?'#8576b3':'#d9cfe0';c.fillRect(.9,-16,3,17);c.fillStyle=dim?'#8a3f78':'#e8304a';c.fillRect(-3,-10.6,6,.9);c.fillRect(-3,-9.2,6,.7);c.restore();c.restore();
  }
  function sheet(){
    const w=Math.min(W-16,600),x=(W-w)/2,y=48+clamp(W*.1,48,76),h=42,cw=w/10.6,{cum}=totals();
    c.fillStyle='rgba(13,7,38,.82)';c.beginPath();c.roundRect(x,y,w,h,8);c.fill();c.textAlign='center';
    for(let f=0;f<10;f++){
      const fx=x+f*cw,fw=f===9?w-9*cw:cw,mine=rolls.filter(r=>r.frame===f),on=f===frame&&G.mode==='play';
      if(on){c.fillStyle='#ff8a3d';c.beginPath();c.roundRect(fx+1,y+1,fw-2,h-2,7);c.fill()}
      else if(f&&f!==frame+1){c.fillStyle='rgba(255,255,255,.18)';c.fillRect(fx,y+7,1,h-14)}
      c.fillStyle=on?'#2a0f00':'#fff';c.font='700 13px Rubik,system-ui,sans-serif';
      const marks=mine.map(r=>r.mark);if(!marks.length){c.globalAlpha=on?1:.6;c.fillText(f+1,fx+fw/2,y+17);c.globalAlpha=1}
      marks.forEach((m,i)=>c.fillText(m,fx+fw/2+(i-(marks.length-1)/2)*(f===9?12:13),y+17));
      if(cum[f]!=null){c.font='700 14px Rubik,system-ui,sans-serif';c.fillText(cum[f],fx+fw/2,y+35)}
    }
  }
}
