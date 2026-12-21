// The machine is drawn in a 100 x 150 box. A throw's power (0 to 1) sets how high up the board it lands:
// swipe speed gives the power and swipe direction gives the aim. Keyboards swing a power meter instead.
const RINGS=[[27,37,5,100],[73,37,5,100],[50,43,6.2,50],[50,57.5,7,40],[50,72,8,30],[50,60,25,20]],BALLS=9;
let S=1,OX=0,OY=0,aim,power,dir,hold,phase,t,shot,left,flash,lit,spots=[],drag,keysOn,last,from=[50,138];
const landY=p=>92-p*62;
const game=kit({key:'skeeball',title:'Skee ball',
  lines:['Swipe up to roll the ball. The faster you swipe, the higher it lands.',`You get ${BALLS} balls. The small corner pockets pay 100 and give the ball back.`,'On a keyboard, aim with ← → and hold Space for power.'],
  resize(G){S=Math.min(G.W/100,G.H/150);OX=(G.W-100*S)/2;OY=(G.H-150*S)/2},
  reset(){aim=0;power=0;dir=1;hold=false;phase='aim';t=0;left=BALLS;flash=0;lit=null;spots=[];drag=null;keysOn=false;last=null},
  drag(G,dx,dy){if(phase==='aim'){drag=[clamp(dx/S,-22,22),clamp(dy/S,-26,8)];keysOn=false;aim=dy<-8?clamp(-dx/dy*3.15,-1,1):0}},
  swipe(G,s){
    const speed=-s.vy,ref=1300*Math.sqrt(S/3.6),d=drag;drag=null;aim=0;
    if(phase!=='aim'||s.dy>-24||speed<ref*.15)return; // a tap or a slow drag puts the ball back
    let p=clamp(.05+.5*speed/ref,0,1);const near=[.79,.565,.32,.887].sort((a,b)=>Math.abs(a-p)-Math.abs(b-p))[0];
    p+=(near-p)*.35; // nudge toward the nearest pocket's height
    roll(G,p,clamp(s.vx/speed*3.15,-1,1),d?[50+d[0],138+d[1]]:[50,138]);
  },
  press(G,x,key){if(key&&phase==='aim'){keysOn=true;hold=true;power=0;dir=1;buzz('tick')}},
  release(G,key){if(key&&hold){hold=false;if(phase==='aim'&&G.mode==='play')roll(G,power,aim+sway(),[50+aim*5,138])}},
  update(G,dt){
    flash=Math.max(0,flash-dt);for(const s of spots)s.t-=dt;spots=spots.filter(s=>s.t>0);
    if(G.mode!=='play')return;
    const k=G.keys;const turn=(k.ArrowRight||k.d?1:0)-(k.ArrowLeft||k.a?1:0);if(turn){keysOn=true;aim=clamp(aim+turn*1.1*dt,-1,1)}
    if(hold){power+=dir*1.12*dt;if(power>=1){power=1;dir=-1;buzz('tick')}if(power<=0){power=0;dir=1}return}
    if(phase==='aim')return;
    t+=dt;
    if(phase==='roll'&&t>.5){
      if(!shot.pts){phase='back';t=0;G.note('Too soft')}else{phase='fly';t=0;buzz('tick')}
    }else if(phase==='fly'&&t>.45){
      phase='sink';t=0;G.add(shot.pts);lit=shot.ring;flash=.7;spots.push({x:shot.x,y:shot.y,t:.9,pts:shot.pts});
      if(shot.pts===100){left++;G.note('100! Ball back')}
      buzz(shot.pts>=40?'good':'tap');const f=[10,20,30,40,50,100].indexOf(shot.pts);G.tone(330*Math.pow(1.19,f),.28,'triangle',.14,330*Math.pow(1.19,f+1));
    }else if((phase==='sink'&&t>.5)||(phase==='back'&&t>.7)){phase='aim';if(left<=0)G.end('That was your last ball','good')}
  },
  draw(G,c,now){
    const{W,H}=G;c.fillStyle='#5c0f2c';c.fillRect(0,0,W,H);
    c.fillStyle='#6f1536';for(let i=0;i<W/64+1;i++)c.fillRect(i*64,0,32,H);
    c.save();c.translate(OX,OY);c.scale(S,S);
    const rr=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},disc=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
    // cabinet and bulbs
    rr(10,25,80,68,4,'#0f6f78');rr(13,28,74,62,3,'#0a4d57');
    for(let i=0;i<34;i++){const top=i<14,x=top?13+i*5.7:(i<24?11.5:88.5),y=top?26.5:31+((i-14)%10)*6.2,on=flash>0?Math.floor(now*12+i)%2:(i+Math.floor(now*2))%3>0;disc(x,y,.95,on||G.reduced?'#ffe38a':'#a8782c')}
    rr(16,31,68,57,2,'#f2dcae');c.fillStyle='#e0c288';c.fillRect(16,78,68,10);
    // rings, widest first
    const cols={20:'#e9553f',30:'#2b8fb0',40:'#f29a2e',50:'#d6336c',100:'#0f6f78'};
    for(const g of[...RINGS].reverse()){const[x,y,r,p]=g,hot=flash>0&&lit===g;
      disc(x,y+.7,r+.9,'rgba(70,30,10,.3)');disc(x,y,r+.8,hot?'#fff':cols[p]);disc(x,y,r-.7,p===20?'#f8ecd0':'#2a1020');
      if(p!==20){c.save();c.beginPath();c.arc(x,y,r-.7,0,TAU);c.clip();disc(x,y+1.6,r-.7,'#45203a');c.restore()}
    }
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';
    for(const[x,y,r,p]of RINGS){c.font=`900 ${p===100?3.4:4.4}px Rubik,system-ui,sans-serif`;c.fillStyle=p===20?'#c43c28':'#fff';c.fillText(p,p===20?31.5:x,p===20?62:y+.3)}
    c.fillStyle='#9c6a2c';c.fillText('10',22,82);
    // lane with its ramp
    c.fillStyle='#3a1a14';c.beginPath();c.moveTo(20,90);c.lineTo(80,90);c.lineTo(95,150);c.lineTo(5,150);c.fill();
    c.fillStyle='#d99a52';c.beginPath();c.moveTo(24,94);c.lineTo(76,94);c.lineTo(89,150);c.lineTo(11,150);c.fill();
    c.strokeStyle='#c07f3a';c.lineWidth=.5;c.beginPath();for(let i=1;i<8;i++){c.moveTo(24+i*6.5,94);c.lineTo(11+i*9.75,150)}c.stroke();
    c.fillStyle='#f0bd78';c.beginPath();c.moveTo(24,94);c.quadraticCurveTo(50,86,76,94);c.lineTo(77.2,99);c.quadraticCurveTo(50,95,22.8,99);c.fill();
    // aim
    const ax=50+(aim+(hold?sway():0))*32;
    if(phase==='aim'&&G.mode==='play'&&!keysOn&&!drag&&left>BALLS-2){
      const q=G.reduced?.5:(now*.8)%1;c.strokeStyle='#fff';c.lineWidth=1.6;c.lineCap=c.lineJoin='round';for(let i=0;i<3;i++){c.globalAlpha=clamp(1-Math.abs(q*3-i),.2,1);const y=124-i*6;c.beginPath();c.moveTo(46,y);c.lineTo(50,y-4);c.lineTo(54,y);c.stroke()}c.globalAlpha=1;
    }
    if(phase==='aim'&&G.mode==='play'&&(keysOn||(drag&&drag[1]<-8))){
      const ex=50+(ax-50)*.8;c.strokeStyle='#fff';c.lineWidth=1.3;c.lineCap='round';c.setLineDash([.1,4]);c.beginPath();c.moveTo(50+aim*5,130);c.lineTo(ex,98);c.stroke();c.setLineDash([]);
      c.fillStyle='#fff';c.beginPath();c.moveTo(ax-2,89.6);c.lineTo(ax+2,89.6);c.lineTo(ax,86);c.fill();
    }
    // ball
    const b=(x,y,r)=>{disc(x+.5,y+r*.75,r*.95,'rgba(50,20,10,.3)');disc(x,y,r,'#7b3fc4');disc(x-r*.3,y-r*.35,r*.35,'#c9a4f2')};
    const s0=phase!=='aim'?from:drag?[50+drag[0],138+drag[1]]:[50+(keysOn?aim*5:0),138],mid=shot&&[50+(shot.x-50)*.8,95],e=x=>x*x;
    if(G.mode!=='start'){
      if(phase==='aim'){if(left>0&&G.mode==='play')b(s0[0],s0[1],5)}
      else if(phase==='roll'){const q=Math.min(1,t/.5),z=1-e(1-q),top=shot.pts?1:.7;b(s0[0]+(mid[0]-s0[0])*z*top,s0[1]+(mid[1]-s0[1])*z*top,5-1.7*z*top)}
      else if(phase==='back'){const z=.7*(1-e(Math.min(1,t/.7)));b(s0[0]+(mid[0]-s0[0])*z,s0[1]+(mid[1]-s0[1])*z,5-1.7*z)}
      else if(phase==='fly'){const q=Math.min(1,t/.45);b(mid[0]+(shot.x-mid[0])*q,mid[1]+(shot.y-mid[1])*q-Math.sin(q*Math.PI)*9,3.3-.6*q)}
      else if(phase==='sink'){const q=Math.min(1,t/.3),tx=shot.ring&&shot.pts>20?shot.ring[0]:shot.x,ty=shot.ring&&shot.pts>20?shot.ring[1]:shot.y+(84-shot.y)*q;if(q<1)b(shot.x+(tx-shot.x)*q,shot.y+(ty-shot.y)*q,2.7*(1-q*.75))}
      // power meter, marked with what each height is worth
      rr(91,92,6,48,2,'#2a1020');rr(92,93,4,46,1.4,'#5b2a45');const shown=hold?power:last||0,h=46*shown;if(h>1)rr(92,139-h,4,h,1.4,shown>.95?'#ff5a4f':'#ffd23f');
      c.font='700 3px Rubik,system-ui,sans-serif';c.textAlign='right';for(const[p,y]of[[100,37],[50,43],[40,57.5],[30,72]]){const yy=139-46*(92-y)/62;c.fillStyle='#fff';c.fillRect(90.2,yy-.2,1.6,.5);if(p!==100||true)c.fillText(p,89.6,yy+(p===100?-.8:p===50?1:0))}
      for(let i=0;i<Math.min(left-(phase==='aim'?1:0),10);i++)disc(4.6,140-i*4.4,1.8,'#a56be8');
      c.textAlign='center';for(const s of spots){c.globalAlpha=Math.min(1,s.t*2);c.font='900 8px Rubik,system-ui,sans-serif';c.lineWidth=1.6;c.lineJoin='round';c.strokeStyle='#2a1020';const y=s.y-6-(.9-s.t)*9;c.strokeText('+'+s.pts,s.x,y);c.fillStyle='#ffd23f';c.fillText('+'+s.pts,s.x,y)}c.globalAlpha=1;
    }
    c.textBaseline='alphabetic';c.restore();
  }
});
function roll(G,p,a,start){
  const sx=50+a*32+rand(-.5,.5),sy=landY(p)+rand(-.6,.6),soft=p<.13,ring=soft?null:RINGS.find(([x,y,r])=>Math.hypot(sx-x,sy-y)<r);
  phase='roll';t=0;left--;last=p;from=start;buzz('tap');G.tone(120,.5,'triangle',.12,190);
  shot={x:clamp(sx,18,82),y:sy,pts:soft?0:ring?ring[3]:10,ring};
}
function sway(){return Math.sin(performance.now()/260)*.045} // a held ball is never perfectly steady
