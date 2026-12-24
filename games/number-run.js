// The track runs away from the player along z. x is -1.7 (left edge) to 1.7, heights are in the same units.
const D=5.2,VIEW=62,EDGE=1.7,GAP=9.5,LANES=[-1.1,0,1.1],WALLS=[10,25,50,100,250,500,1000,2500,5000,10000,25000,50000];
let n,px,want,grab,level,banked,items,nextZ,row,phase,timer,speed,run,bump,bits,pops,length,lives,heartRow,heartTaken,oops='',mouse=false;
const LIVES=3,MAX=5; // lives at the start, and the most you can hold by picking up hearts
const fmt=v=>v<10000?String(v):v<1e6?(v/1000).toFixed(v<1e5?1:0)+'K':(v/1e6).toFixed(1)+'M';
const APPLY={'+':(a,v)=>a+v,'−':(a,v)=>Math.max(1,a-v),'×':(a,v)=>a*v,'÷':(a,v)=>Math.max(1,Math.ceil(a/v))};
const label=(op,v)=>op==='÷'?'Half':op+fmt(v); // a heavy ÷ reads as + from far away
const coin=()=>Math.random()<.5,any=a=>a[Math.floor(Math.random()*a.length)];

const game=kit({key:'numberrun',title:'Number run',
  lines:['Run down the track and grow your number.','Green numbers are smaller than yours or equal: grab them to add them on. Red ones are bigger and cost you a life.','Pick the better gate, then smash as many walls as you can.',`You have ${LIVES} lives. Lose one and you only start that track again. Grab a heart on the track for an extra one.`,'Slide a finger or the mouse to steer, or use ← →.'],
  reset(G){lives=LIVES;heartTaken=0;level=1;banked=0;px=want=0;grab=0;run=0;bits=[];pops=[];bump=0;track(G)},
  move(G,x,type){mouse=type==='mouse';if(mouse)want=clamp((x-G.W/2)/unit(G),-1.45,1.45)},
  press(G){if(fingers.size<2)grab=want},
  drag(G,dx){if(!mouse)want=clamp(grab+dx/unit(G)*1.25,-1.45,1.45)},
  update(G,dt){
    for(const b of bits){b.vy-=14*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.t-=dt}bits=bits.filter(b=>b.t>0);
    for(const p of pops)p.t-=dt;pops=pops.filter(p=>p.t>0);bump=Math.max(0,bump-dt*4);
    if(G.mode!=='play')return;
    const k=G.keys,turn=(k.ArrowRight||k.d?1:0)-(k.ArrowLeft||k.a?1:0);
    if(turn)want=clamp(want+turn*4.6*dt,-1.45,1.45);
    px+=(want-px)*Math.min(1,dt*18);
    if(phase==='bank'){timer-=dt;if(timer<=0){level++;track(G);G.note('Track '+level)}return}
    if(phase==='hurt'){timer-=dt;if(timer<=0){track(G);px=want;G.note('Track '+level+' again')}return}
    const go=speed*(phase==='walls'?1.25:1)*dt;run+=go;nextZ-=go;length.done+=go;
    while(nextZ<VIEW&&row<=length.rows)spawn();
    for(const i of items){
      const was=i.z;i.z-=go;if(i.sway)i.x=Math.sin(run*.28+i.sway)*1.1;
      if(was<=0||i.z>0||G.mode!=='play'||phase==='bank'||phase==='hurt')continue;
      if(i.type==='num'&&Math.abs(i.x-px)<(i.v>n?.5:.68))meet(G,i);
      else if(i.type==='life'){if(Math.abs(i.x-px)<.68)life(G,i)}
      else if(i.type==='gate')gate(G,i);
      else if(i.type==='wall')wall(G,i);
    }
    items=items.filter(i=>i.z>-3&&!i.gone);
    if(phase==='walls'&&!items.some(i=>i.type==='wall'))bank(G,'Every wall smashed!');
  },
  draw(G,c,t){scene(G,c,t)}
});
function unit(G){return Math.min(G.W*.86/(EDGE*2),G.H*.17)}
function track(G){
  n=1+level;items=[];nextZ=22;row=0;phase='run';speed=Math.min(9.5+level*1.1,17);length={rows:Math.min(18+level*2,30),done:0};length.all=22+length.rows*GAP;score(G);
  // one heart at most per track: always when you are missing a life, now and then as a spare, and never twice on a track you retry
  heartRow=heartTaken!==level&&lives<MAX&&(lives<LIVES||Math.random()<.35)?any([5,6,7,9,10,11,13,14,15]):0;
}
function score(G){G.add(banked+n-G.score)}
function spawn(){
  const z=nextZ;nextZ+=GAP;row++;
  if(row>length.rows){WALLS.forEach((v,i)=>items.push({type:'wall',z:z+5+i*5.5,v}));return}
  const v=(a,b)=>Math.max(1,Math.round(n*rand(a,b)));
  if(row%4===0){
    const k=any(level<2?['ab','ac','ad']:['ab','ab','ac','ad','cd','ae']),a=v(.5,1.6),o={a:['+',a],b:['×',n>400?2:any([2,2,3])],c:['−',v(.25,.6)],d:['÷',2],e:['+',v(.1,.4)]};
    const pair=[o[k[0]],o[k[1]]];if(coin())pair.reverse();items.push({type:'gate',z,l:pair[0],r:pair[1]});return;
  }
  if(row===heartRow){ // the heart, a red number, and a green one you give up by taking the heart
    const at=any([0,1,2]),red=(at+(coin()?1:2))%3;
    LANES.forEach((x,i)=>items.push(i===at?{type:'life',x,z}:{type:'num',x,z,v:i===red?v(1.8,5)+2:v(.2,.6)}));return;
  }
  // one lane is always safe: empty, or a number small enough to survive a couple of bad gates
  const safe=any([0,1,2]),sway=level>1&&Math.random()<Math.min(.32,.1+level*.04);
  if(sway){items.push({type:'num',x:0,z,v:v(1.8,5)+2,sway:rand(.1,TAU)});return}
  LANES.forEach((x,i)=>{
    if(i===safe){if(Math.random()<.8)items.push({type:'num',x,z,v:v(.08,.24)})}
    else if(Math.random()<.72)items.push({type:'num',x,z,v:Math.random()<.42?v(.2,.7):v(1.6,5)+1});
  });
}
function burst(x,y,z,col,k=12){for(let i=0;i<k;i++)bits.push({x,y,z,vx:rand(-2.6,2.6),vy:rand(1.5,6),vz:rand(-1,5),r:rand(.04,.12),t:rand(.35,.8),col})}
function pop(x,text,good){pops=pops.slice(-1);pops.push({x,text,good,t:.65})}
function meet(G,i){
  if(i.v>n){burst(px,.7,0,'#ffc928',22);const why=`${fmt(i.v)} was bigger than your ${fmt(n)}!`;
    if(--lives>0){phase='hurt';timer=1.6;oops=why;buzz('crash');G.tone(110,.45,'sawtooth',.12,60)}else G.end(why);
    return}
  i.gone=true;n+=i.v;bump=1;score(G);buzz('tap');pop(i.x,'+'+fmt(i.v),true);burst(i.x,.6,0,'#3ee08f',8);G.tone(420+Math.min(row,30)*14,.12,'triangle',.12,700+Math.min(row,30)*18);
}
function life(G,i){
  i.gone=true;lives++;heartTaken=level;bump=1;buzz('streak',4);pop(i.x,'+1 life',true);burst(i.x,.7,0,'#ff5f86',18);G.note('Extra life!');G.tone(660,.16,'triangle',.13,990);G.tone(784,.5,'triangle',.1,1568);
}
function gate(G,i){
  const [op,v]=px<0?i.l:i.r,good=op==='+'||op==='×';n=APPLY[op](n,v);bump=1;score(G);i.used=px<0?-1:1;
  pop(px,label(op,v),good);buzz(good?'good':'tap');good?G.tone(520,.25,'triangle',.13,1040):G.tone(300,.25,'sawtooth',.06,150);
}
function wall(G,i){
  phase='walls';
  if(n<i.v){i.z=.35;bank(G,'');return}
  i.gone=true;const b=Math.ceil(i.v/5);banked+=b;score(G);bump=1;pop(0,'Bonus +'+fmt(b),true);buzz('good');G.tone(180,.18,'square',.07,90);
  for(let k=0;k<5;k++)burst(-1.4+k*.7,rand(.4,1.4),.2,k%2?'#ff7aa8':'#ffd0df',6);
}
function bank(G,why){phase='bank';timer=1.5;banked+=n;G.note(why||'Banked '+fmt(n)+'!');n=0;score(G);buzz('good');G.tone(523,.4,'triangle',.13,1046)}

function scene(G,c,t){
  const{W,H}=G,u=unit(G),hor=H*.25,drop=H*.5,s=z=>u*D/(z+D),X=(x,z)=>W/2+x*s(z),Y=(y,z)=>hor+drop*D/(z+D)-y*s(z);
  const quad=(a,f)=>{c.fillStyle=f;c.beginPath();a.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.fill()};
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1fa3c4');g.addColorStop(.3,'#a6ecdf');g.addColorStop(1,'#e9fbe9');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<9;i++){const z=((i*14-run*.55)%126+126)%126-2,x=(i%2?1:-1)*(5+i*13%7),q=s(z);if(q>u*1.7)continue;c.beginPath();for(const[a,b,r]of[[-1.3,0,.7],[-.3,.35,1],[.9,.05,.8]]){c.moveTo(X(x,z)+(a+r)*q,Y(b-1.2,z));c.arc(X(x,z)+a*q,Y(b-1.2,z),r*q,0,TAU)}c.fill()}
  // track: striped slabs with a thick near side
  const far=90,near=-2.6;
  quad([[X(-EDGE-.14,near),Y(0,near)],[X(-EDGE-.14,far),Y(0,far)],[X(EDGE+.14,far),Y(0,far)],[X(EDGE+.14,near),Y(0,near)]],'#ffc928');
  for(let i=0,z=near-((run-near)%4);z<far;z+=2,i++){const a=Math.max(z,near),b=z+2;if(b<near)continue;quad([[X(-EDGE,a),Y(0,a)],[X(-EDGE,b),Y(0,b)],[X(EDGE,b),Y(0,b)],[X(EDGE,a),Y(0,a)]],i%2?'#5b3fc4':'#6549d1')}
  const text=(str,x,y,z,size,face,side,line)=>{ // chunky number: stacked copies make the thick side
    const q=s(z)*size;if(q<2)return;c.save();c.translate(X(x,z),Y(y,z));c.scale(q/100*slim(str),q/100);c.font='900 100px Rubik,system-ui,sans-serif';c.textAlign='center';c.textBaseline='alphabetic';c.lineJoin='round';
    c.strokeStyle=side;c.lineWidth=line||13;c.fillStyle=side;for(let i=q<18?0:2;i>=0;i--)c.strokeText(str,0,3+i*4);c.fillStyle=face;c.fillText(str,0,3);c.restore()};
  const shade=(x,z,w)=>{c.fillStyle='rgba(25,10,80,.32)';c.beginPath();c.ellipse(X(x,z),Y(0,z),w*s(z),w*.26*s(z),0,0,TAU);c.fill()};
  const slim=str=>str.length>3?.76:str.length>2?.88:1,fit=(str,big,wide=1.03)=>Math.min(big,wide/(str.length*.62*slim(str)+.1)) // never wider than a lane;
  const things=[...items.filter(i=>i.z<VIEW+3)].sort((a,b)=>b.z-a.z);let me=false;
  for(const i of things){
    if(!me&&i.z<0){me=true;if(G.mode!=='start')hero()}
    c.globalAlpha=clamp((i.type==='num'||i.type==='life'?46-i.z:VIEW+3-i.z)/9,0,1);
    if(i.type==='num'){const str=fmt(i.v),ok=i.v<=n||phase==='bank',z=Math.max(i.z,-2.5);shade(i.x,z,.5);text(str,i.x,.08,z,fit(str,ok?.68:.78),'#fff',ok?'#087a45':'#c8102e')}
    else if(i.type==='life'){
      const z=Math.max(i.z,-2.5),q=s(z)*.036,y=.52+(G.reduced?0:Math.sin(t*5)*.07),h=()=>{c.beginPath();c.moveTo(0,11);c.bezierCurveTo(-18,-1,-10,-15,0,-5.5);c.bezierCurveTo(10,-15,18,-1,0,11);c.closePath()};
      shade(i.x,z,.42);c.save();c.translate(X(i.x,z),Y(y,z));c.scale(q,q);c.lineJoin='round';
      c.translate(0,2.2);h();c.lineWidth=5;c.strokeStyle='#a3124a';c.stroke();c.translate(0,-2.2);h();c.lineWidth=5;c.strokeStyle='#fff';c.stroke();c.fillStyle='#ff3f7a';c.fill();
      c.fillStyle='#fff';c.fillRect(-1.3,-5,2.6,9);c.fillRect(-4.5,-1.8,9,2.6);c.restore();
    }
    else if(i.type==='gate'&&i.z>-1.5){
      for(const[side,[op,v]]of[[-1,i.l],[1,i.r]]){
        if(i.used===side)continue;const good=op==='+'||op==='×',a=side<0?-EDGE:.05,b=side<0?-.05:EDGE,h=1.9;
        quad([[X(a,i.z),Y(0,i.z)],[X(a,i.z),Y(h,i.z)],[X(b,i.z),Y(h,i.z)],[X(b,i.z),Y(0,i.z)]],good?'rgba(32,190,255,.62)':'rgba(255,72,96,.62)');
        c.strokeStyle='#fff';c.lineWidth=Math.max(1,s(i.z)*.07);c.strokeRect(X(a,i.z),Y(h,i.z),X(b,i.z)-X(a,i.z),Y(0,i.z)-Y(h,i.z));
        const str=label(op,v);text(str,(a+b)/2,.62,i.z,fit(str,.72,1.4),'#fff',good?'#0b5fa8':'#a3112e')}
    }else if(i.type==='wall'){
      const z=i.z,h=1.7,L=X(-EDGE,z),R=X(EDGE,z),top=Y(h,z),bot=Y(0,z),ok=n>=i.v;
      quad([[L,top],[X(-EDGE,z+.7),Y(h,z+.7)],[X(EDGE,z+.7),Y(h,z+.7)],[R,top]],'#ffd0df');c.fillStyle='#f0588c';c.fillRect(L,top,R-L,bot-top);
      c.fillStyle='#ff7aa8';const bw=(R-L)/5,bh=(bot-top)/4,m=Math.max(.6,bw*.05);for(let r=0;r<4;r++)for(let k=0;k<6;k++){const x0=Math.max(L,L+(k-(r%2?.5:0))*bw)+m/2,x1=Math.min(R,L+(k+1-(r%2?.5:0))*bw)-m/2;if(x1>x0)c.fillRect(x0,top+r*bh+m/2,x1-x0,bh-m)}
      const str=fmt(i.v);text(str,0,.5,z,fit(str,1,2.4),'#fff',ok?'#087a45':'#7a1140')}
    c.globalAlpha=1;
  }
  if(!me&&G.mode!=='start')hero();
  for(const b of bits){c.globalAlpha=Math.min(1,b.t*3);c.fillStyle=b.col;c.beginPath();c.arc(X(b.x,b.z),Y(b.y,b.z),b.r*s(Math.max(b.z,-3)),0,TAU);c.fill()}c.globalAlpha=1;
  for(const p of pops){c.globalAlpha=Math.min(1,p.t*2);c.font=`900 ${Math.round(u*.3)}px Rubik,system-ui,sans-serif`;c.textAlign='center';c.lineJoin='round';c.lineWidth=u*.08;c.strokeStyle=p.good?'#0c6a50':'#a3112e';const y=Y(1.45+(.65-p.t)*1.1,0);c.strokeText(p.text,X(p.x,0),y);c.fillStyle='#fff';c.fillText(p.text,X(p.x,0),y)}c.globalAlpha=1;
  if(G.mode==='start')return;
  const bx=16,by=58,bw=Math.min(110,W*.28);c.fillStyle='rgba(20,30,80,.35)';c.beginPath();c.roundRect(bx,by,bw,10,5);c.fill();c.fillStyle='#ffc928';c.beginPath();c.roundRect(bx,by,Math.max(10,bw*clamp(length.done/length.all,0,1)),10,5);c.fill();
  c.fillStyle='#fff';c.textAlign='left';c.font='700 14px Rubik,system-ui,sans-serif';c.fillText('Track '+level,bx,by+28);
  for(let i=0;i<Math.max(LIVES,lives);i++){c.save();c.translate(bx+10+i*25,by+47);c.fillStyle=i<lives?'#ff3f62':'rgba(20,30,80,.35)';c.beginPath();c.moveTo(0,9);c.bezierCurveTo(-15,-1,-8,-12,0,-4.5);c.bezierCurveTo(8,-12,15,-1,0,9);c.fill();c.restore()}
  if(phase==='hurt'&&G.mode==='play'){
    const say=(str,size,y,col)=>{c.font=`900 ${size}px Rubik,system-ui,sans-serif`;c.textAlign='center';c.lineJoin='round';c.lineWidth=size*.28;c.strokeStyle='#2a1a6e';c.strokeText(str,W/2,y);c.fillStyle=col;c.fillText(str,W/2,y)},f=Math.min(24,W*.056);
    say(oops,f,H*.42,'#fff');say(lives>1?lives+' lives left':'Last life!',f*1.5,H*.42+f*2,'#ffc928');
  }
  function hero(){
    if(G.mode==='over'||phase==='hurt')return;
    const str=phase==='bank'?'✓':fmt(n),size=fit(str,.95,1.3)*(1+bump*.18),q=s(0),still=phase==='bank',w=Math.max(.22,str.length*.17*size);
    const st=Math.sin(run*2.1),hop=still?Math.abs(Math.sin(t*9))*.25:Math.abs(st)*.07;shade(px,0,.5);
    c.lineCap='round';c.lineWidth=q*.12;c.strokeStyle='#2a1a6e';
    for(const d of[-1,1]){const lift=still?hop:Math.max(0,st*d)*.24,x=px+d*w*.6;c.beginPath();c.moveTo(X(x,0),Y(.45+hop,0));c.lineTo(X(x+d*.05,0),Y(.1+lift,0));c.stroke();c.fillStyle='#fff';c.beginPath();c.ellipse(X(x+d*.05,0),Y(.06+lift,0),q*.13,q*.08,0,0,TAU);c.fill()}
    text(str,px,.44+hop,0,size,'#fff3b8','#b85200');
    const ey=.44+hop+size*.8;for(const d of[-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(X(px+d*.14,0),Y(ey,0),q*.125,0,TAU);c.fill();c.fillStyle='#2a1a6e';c.beginPath();c.arc(X(px+d*.14+(want-px)*.08,0),Y(ey+.03,0),q*.06,0,TAU);c.fill()}
  }
}
