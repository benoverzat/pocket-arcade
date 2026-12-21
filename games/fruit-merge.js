// The crate is 100 units wide inside. Fruits are circles moved by position-based physics:
// each small step moves them, pushes overlaps apart, then reads the velocity back from the movement.
const RAD=[3.7,4.9,6.2,7.6,9.2,11.2,13.4,15.8,18.6,21.6,25],NAMES=['Blueberry','Cherry','Strawberry','Plum','Tangerine','Apple','Lemon','Peach','Pineapple','Melon','Watermelon'];
const TOPY=40,LINE=46,FLOOR=140,HOLD=30,TALL=154;
const SLOP=10; // a finger that travels further than this many pixels is dragging, not tapping
let grab=0,from=null,dragged=false,mouse=false;
let S=1,OX=0,OY=0,fruits,aim,held,next,wait,drops,juice=[],danger,pops=[];
const pick=()=>Math.floor(Math.random()*Math.min(5,2+drops/4));
const R=f=>RAD[f.k]*f.g;

const game=kit({key:'fruitmerge',title:'Fruit merge',
  lines:['Drop fruit into the crate. Two of the same join into a bigger one.','Work your way up from blueberries to a watermelon, and keep the pile below the line.','Drag to move the fruit, then tap anywhere to drop it. With a mouse, point and click, or use ← → and Space.'],
  resize(G){S=Math.min(G.W/109,(G.H-128)/(TALL-20));OX=(G.W-100*S)/2;OY=128-20*S+(G.H-128-(TALL-20)*S)/2},
  reset(){fruits=[];aim=50;drops=0;held=0;next=0;wait=0;juice=[];pops=[];danger=0},
  move(G,x,type){mouse=type==='mouse';if(G.mode==='play'&&mouse)aim=(x-OX)/S}, // a mouse points; a finger drags from wherever it lands
  press(G,x,key){grab=aim;from=null;dragged=!key&&fingers.size>1},
  drag(G,dx,dy){
    if(from===null&&Math.hypot(dx,dy)>SLOP){from=dx;dragged=true}
    if(from!==null&&!mouse)aim=grab+(dx-from)/S;
  },
  release(G,key,lost){
    if(G.mode!=='play'||wait>0||dragged||lost)return;
    const r=RAD[held];fruits.push({k:held,x:clamp(aim,r,100-r)+rand(-.05,.05),y:HOLD,vx:0,vy:20,a:rand(-.3,.3),g:1,age:0,over:0});
    drops++;held=next;next=pick();wait=.5;buzz('tick');G.tone(300,.1,'sine',.08,180);
  },
  update(G,dt){
    for(const j of juice){j.vy+=120*dt;j.x+=j.vx*dt;j.y+=j.vy*dt;j.t-=dt}juice=juice.filter(j=>j.t>0);
    for(const p of pops)p.t-=dt;pops=pops.filter(p=>p.t>0);
    if(G.mode==='start')return;
    const k=G.keys,r=RAD[held];
    if(G.mode==='play'){aim=clamp(aim+((k.ArrowRight||k.d?1:0)-(k.ArrowLeft||k.a?1:0))*70*dt,r,100-r);wait-=dt}
    const n=8,h=dt/n;if(h>0)for(let i=0;i<n;i++)step(G,h);
    danger=0;
    for(const f of fruits){
      f.age+=dt;f.g=Math.min(1,f.g+dt*3.2);
      f.over=f.age>1&&f.y-R(f)<LINE?f.over+dt:0;danger=Math.max(danger,f.over);
    }
    if(danger>1.8)G.end('The crate overflowed!');
  },
  draw(G,c,t){
    const{W,H}=G;c.fillStyle='#ff9477';c.fillRect(0,0,W,H);
    c.fillStyle='#ffa78c';for(let i=0;i<W/90+1;i++)c.fillRect(i*90,0,45,H);
    c.save();c.translate(OX,OY);c.scale(S,S);
    const box=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
    box(-3,TOPY+1.5,106,FLOOR-TOPY+3,3,'rgba(110,30,30,.22)');
    box(0,TOPY,100,FLOOR-TOPY,0,'#fff1d6');c.fillStyle='#fbe3ba';for(let i=0;i<5;i++)c.fillRect(0,TOPY+6+i*20,100,10);
    if(G.mode!=='start'){
      if(G.mode==='play'&&wait<=0){
        const r=RAD[held],x=clamp(aim,r,100-r);c.strokeStyle='rgba(120,50,40,.4)';c.lineWidth=.6;c.setLineDash([1.5,2]);
        let end=FLOOR;for(const f of fruits){const d=Math.abs(f.x-x);if(d<R(f))end=Math.min(end,f.y-Math.sqrt(R(f)**2-d*d))}
        c.beginPath();c.moveTo(x,HOLD+r+1);c.lineTo(x,end);c.stroke();c.setLineDash([]);
      }
      const hot=danger>.5;c.strokeStyle=hot&&Math.floor(t*6)%2?'#fff':'#e23b4e';c.globalAlpha=hot?1:.55;c.lineWidth=.8;c.setLineDash([3,2]);c.beginPath();c.moveTo(0,LINE);c.lineTo(100,LINE);c.stroke();c.setLineDash([]);c.globalAlpha=1;
      for(const f of fruits)fruit(c,f.k,f.x,f.y,R(f),f.a,f.over>.5?1:0);
      if(G.mode==='play'){const r=RAD[held];fruit(c,held,clamp(aim,r,100-r),HOLD,r*(wait>0?clamp(1-wait*2,0,1):1),0,0)}
    }
    // crate walls sit in front of the fruit
    box(-3.4,TOPY-1,3.6,FLOOR-TOPY+4.6,1,'#b8672f');box(99.8,TOPY-1,3.6,FLOOR-TOPY+4.6,1,'#b8672f');box(-3.4,FLOOR,106.8,4,1,'#a4551f');box(-3.4,FLOOR,106.8,1.2,.6,'#d98a4a');
    for(const j of juice){c.globalAlpha=Math.min(1,j.t*3);c.fillStyle=j.c;c.beginPath();c.arc(j.x,j.y,j.r,0,TAU);c.fill()}
    c.textAlign='center';c.lineJoin='round';
    for(const p of pops){c.globalAlpha=Math.min(1,p.t*2);c.font='900 6px Rubik,system-ui,sans-serif';c.strokeStyle='#5b1f3a';c.lineWidth=1.4;const y=p.y-(1-p.t)*9;c.strokeText('+'+p.n,p.x,y);c.fillStyle='#fff';c.fillText('+'+p.n,p.x,y)}c.globalAlpha=1;
    // the ladder of fruit, smallest to largest
    for(let i=0;i<11;i++)fruit(c,i,5+i*9,149.4,2.3+i*.14,0,0);
    c.restore();
    if(G.mode==='start')return;
    const px=W-34,py=92;c.fillStyle='rgba(91,31,58,.35)';c.beginPath();c.roundRect(px-28,py-32,56,72,14);c.fill();
    c.fillStyle='#fff';c.textAlign='center';c.font='700 14px Rubik,system-ui,sans-serif';c.fillText('Next',px,py-14);fruit(c,next,px,py+13,10+next*2,0,0);
  }
});
function step(G,h){
  for(const f of fruits){f.vy+=190*h;f.px=f.x;f.py=f.y;f.x+=f.vx*h;f.y+=f.vy*h;f.hit=false}
  for(let it=0;it<3;it++){
    for(let i=0;i<fruits.length;i++){
      const a=fruits[i];
      for(let j=i+1;j<fruits.length;j++){
        const b=fruits[j],dx=b.x-a.x,dy=b.y-a.y,s=R(a)+R(b),d2=dx*dx+dy*dy;
        if(d2>=s*s)continue;
        if(a.k===b.k&&!a.gone&&!b.gone&&G.mode==='play'){merge(G,a,b);continue}
        if(a.gone||b.gone)continue;
        const d=Math.sqrt(d2)||.01,ma=RAD[a.k]**2,mb=RAD[b.k]**2,p=(s-d)*.8/(ma+mb)/d;
        a.x-=dx*p*mb;a.y-=dy*p*mb;b.x+=dx*p*ma;b.y+=dy*p*ma;a.hit=b.hit=true;
      }
    }
    for(const f of fruits){const r=R(f);if(f.x<r){f.x=r;f.hit=true}if(f.x>100-r){f.x=100-r;f.hit=true}if(f.y>FLOOR-r){f.y=FLOOR-r;f.hit=true}}
  }
  if(fruits.some(f=>f.gone))fruits=fruits.filter(f=>!f.gone);
  for(const f of fruits){
    if(f.px===undefined)continue;
    f.vx=(f.x-f.px)/h;f.vy=(f.y-f.py)/h;
    if(f.hit){const q=1-2.2*h;f.vx*=q;f.vy=f.vy<0?f.vy*(1-9*h):f.vy}
    const v=Math.hypot(f.vx,f.vy);if(v>150){f.vx*=150/v;f.vy*=150/v}
    if(f.hit&&Math.hypot(f.vx,f.vy)<.5){f.x=f.px;f.vx=0} // let a settled pile rest
    f.a+=f.hit?f.vx*h/R(f):0;
  }
}
function merge(G,a,b){
  a.gone=b.gone=true;const x=(a.x+b.x)/2,y=(a.y+b.y)/2,k=a.k,pts=k===10?100:(k+1)*(k+2)/2;
  G.add(pts);pops.push({x,y,n:pts,t:1});buzz(k>=4?'good':'tap');G.tone(260*Math.pow(1.122,k),.18,'triangle',.13,390*Math.pow(1.122,k));
  for(let i=0;i<8+k;i++)juice.push({x,y,vx:rand(-45,45),vy:rand(-60,15),r:rand(.5,1.3),t:rand(.25,.6),c:SKIN[k][0]});
  if(k<10){fruits.push({k:k+1,x,y,vx:(a.vx+b.vx)/2,vy:(a.vy+b.vy)/2,a:a.a,g:RAD[k]/RAD[k+1],age:0,over:0,px:x,py:y,hit:true});if(k>=5)G.note(NAMES[k+1]+'!')}
  else G.note('Watermelon burst +100');
}
var SKIN=[['#5673e0','#3a50b0'],['#e8283f','#b01530'],['#ff4d5e','#d42a45'],['#8b4bc9','#66309c'],['#ff9a2e','#e07412'],['#7ac943','#539e28'],['#ffe04a','#e6b51d'],['#ffab8a','#f07f6a'],['#f5b52e','#cf8516'],['#b9e38a','#86bf58'],['#3fa34d','#23743a']];
function fruit(c,k,x,y,r,a,worry){
  if(r<=.05)return;const[main,dark]=SKIN[k];c.save();c.translate(x,y);c.scale(r,r);c.rotate(a);
  const dot=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()},leaf=(x,y,l,w,an,f)=>{c.save();c.translate(x,y);c.rotate(an);c.fillStyle=f;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l/2,-w,l,0);c.quadraticCurveTo(l/2,w,0,0);c.fill();c.restore()};
  const stem=()=>{c.strokeStyle='#6f4524';c.lineWidth=.1;c.lineCap='round';c.beginPath();c.moveTo(0,-.85);c.quadraticCurveTo(.02,-1.08,.14,-1.2);c.stroke()};
  if(k===8)for(const an of[-2.5,-2.05,-1.57,-1.1,-.65])leaf(0,-.8,.72,.17,an,an===-1.57?'#57b356':'#3b8f45');
  dot(0,0,1,main);c.save();c.clip();c.fillStyle=dark;c.globalAlpha=.55;c.beginPath();c.arc(0,0,1.5,0,TAU);c.arc(-.2,-.24,1.06,0,TAU,true);c.fill();c.globalAlpha=1;
  if(k===2)for(const[u,v]of[[-.6,-.3],[0,-.5],[.6,-.3],[-.72,.25],[.72,.25],[-.4,.68],[.4,.68],[0,.85]]){c.fillStyle='#ffe9a0';c.beginPath();c.ellipse(u,v,.05,.09,0,0,TAU);c.fill()}
  if(k===4)for(const[u,v]of[[-.6,-.45],[.55,-.5],[-.75,.2],[.7,.3],[-.3,.75],[.3,.8],[0,-.65]])dot(u,v,.04,dark);
  if(k===7){c.strokeStyle='#e06a5c';c.lineWidth=.06;c.beginPath();c.moveTo(0,-1);c.quadraticCurveTo(.35,-.6,.1,-.3);c.stroke();c.globalAlpha=.35;dot(-.65,.3,.4,'#ff6f6f');c.globalAlpha=1}
  if(k===8){c.strokeStyle='#cf8516';c.lineWidth=.045;c.beginPath();for(let i=-4;i<=4;i++){c.moveTo(i*.36-1,-1);c.lineTo(i*.36+1,1);c.moveTo(i*.36+1,-1);c.lineTo(i*.36-1,1)}c.stroke()}
  if(k===9){c.strokeStyle='#dcf3bb';c.lineWidth=.06;for(const q of[.95,.55,.15]){c.beginPath();c.ellipse(0,0,q,1,0,0,TAU);c.stroke()}}
  if(k===10){c.strokeStyle='#17552b';c.lineWidth=.15;for(const q of[-.75,-.3,.15,.6]){c.beginPath();for(let i=0;i<=8;i++){const v=-1+i/4;c.lineTo(q*Math.sqrt(Math.max(0,1.05-v*v*.9))+(i%2?.07:-.07)+.08,v)}c.stroke()}}
  c.restore();
  if(k===0){c.fillStyle='#2f4296';c.beginPath();for(let i=0;i<10;i++){const q=i%2?.14:.34,b=i*Math.PI/5-Math.PI/2;c.lineTo(Math.cos(b)*q,Math.sin(b)*q-.62)}c.fill()}
  if(k===2){for(const an of[-2.8,-2.2,-1.57,-.95,-.35])leaf(0,-.92,.46,.13,an+(an<-1.57?-.5:an>-1.57?.5:0),'#4cae4f')}
  if([1,3,5,7].includes(k)){stem();if(k!==1)leaf(.05,-1,.55,.17,-.35,'#4cae4f')}if(k===1){leaf(.1,-1.12,.5,.15,.15,'#4cae4f')}
  if(k===4)leaf(0,-.92,.5,.17,-.3,'#4cae4f');if(k===6){c.fillStyle=dark;c.beginPath();c.ellipse(0,-.99,.2,.13,0,0,TAU);c.fill()}
  c.globalAlpha=.55;c.fillStyle='#fff';c.beginPath();c.ellipse(-.48,-.5,.2,.11,-.7,0,TAU);c.fill();c.globalAlpha=1;
  // face
  const ink='#3a1626';dot(-.3,.02,.1,ink);dot(.3,.02,.1,ink);dot(-.27,-.02,.035,'#fff');dot(.33,-.02,.035,'#fff');
  c.strokeStyle=ink;c.lineWidth=.07;c.lineCap='round';c.beginPath();if(worry)c.ellipse(0,.3,.1,.13,0,0,TAU);else c.arc(0,.14,.15,.35,Math.PI-.35);c.stroke();
  c.restore();
}
