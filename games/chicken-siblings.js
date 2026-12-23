const RESTAURANT='The Chicken Siblings'; // the restaurant's name: the title, the sign and all in-game text use this

// Run the counter and the fryers of a chicken restaurant. The scene is 100 units wide and 135 tall,
// anchored to the bottom of the screen; any spare height becomes wall.
const LIVES=3,DAY=45,SPOTS=[13,37.7,62.3,87],FRY=[13,37.7,62.3,87];
const FOOD={chicken:{pay:5,cook:4.2,hold:6,make:2},fries:{pay:3,cook:3.2,hold:6,make:2},drink:{pay:2,cook:1.3,hold:1e9,make:1}},KINDS=Object.keys(FOOD);
const SHOP=[
  {id:'fryer',name:'Extra fryer',how:'Cook more chicken at once',cost:[40,90]},
  {id:'oil',name:'Hotter oil',how:'Food is ready sooner',cost:[35,80,140]},
  {id:'tray',name:'Bigger trays',how:'Keep 2 more of everything',cost:[25,60,110]},
  {id:'bench',name:'Cozy seats',how:'Guests wait longer',cost:[30,70,120]},
  {id:'tips',name:'Tip jar',how:'$1 more from every guest',cost:[30,75,130]}];
const LOOKS=[['#f3c19b','#5b3420','#e8604c'],['#8d5836','#20140f','#f2b632'],['#d99c6c','#2a1a14','#4a7fd6'],['#f8d5b8','#d78b3a','#8a5cc4'],['#6e4229','#3a2416','#3fae7a'],['#efb992','#8c8c96','#e07fa6']];
let healed=false,S=1,OX=0,VH=135,OY=0,py=0,day,clock,spawn,guests,pots,stock,up,cash,lives,phase,shopT,pops=[],lost,served,buttons=[];

document.title=RESTAURANT;
addEventListener('pointerdown',e=>{py=e.clientY},true); // the shared shell only passes x

const game=kit({key:'henhouserush', // where best scores are saved; changing it would reset them
  title:RESTAURANT,
  lines:[`You run ${RESTAURANT}, the busiest chicken place in town.`,'Tap a fryer to cook and tap again when it\'s golden, before it burns. Tap a guest to hand over what they ordered.',`Quick service earns tips. Spend your cash on upgrades after each day. If ${LIVES} guests storm out, you close for good.`,'<small>Keys: C chicken, F fries, D drink, 1 to 4 for guests</small>'],
  resize(G){S=Math.min(G.W/100,G.H/152);OX=(G.W-100*S)/2;VH=G.H/S;OY=VH-135},
  reset(G){lives=LIVES;cash=0;up={fryer:0,oil:0,tray:0,bench:0,tips:0};stock={chicken:0,fries:0,drink:0};pops=[];day=0;nextDay(G)},
  press(G,x,key){
    if(key){if(phase==='shop'&&shopT>.6)nextDay(G);return}
    const ux=(x-OX)/S,uy=py/S-OY;
    if(phase==='shop'){if(shopT<.6)return;const b=buttons.find(b=>ux>b.x&&ux<b.x+b.w&&uy>b.y&&uy<b.y+b.h);if(b)b.go();return}
    if(uy<67){const i=near(SPOTS,ux);if(uy>8)serve(G,guests.find(g=>g.spot===i&&!g.out))}
    else if(uy>78&&uy<108)tapPot(G,pots.find(p=>p.kind==='chicken'&&p.x===FRY[near(FRY,ux)]));
    else if(uy>=108)tapPot(G,pots.find(p=>p.kind===(ux<50?'fries':'drink')));
  },
  update(G,dt){
    for(const p of pops){p.y-=9*dt;p.t-=dt}pops=pops.filter(p=>p.t>0);
    if(G.mode!=='play')return;
    if(phase==='shop'){shopT+=dt;return}
    clock=Math.max(0,clock-dt);spawn-=dt;
    if(spawn<=0&&clock>0){
      const free=[0,1,2,3].filter(i=>!guests.some(g=>g.spot===i));
      if(free.length){arrive(free[Math.floor(Math.random()*free.length)]);spawn=Math.max(1.5,6.2-day*.42)*rand(.8,1.2)}
    }
    for(const p of pots)if(p.on){
      const f=FOOD[p.kind],was=p.t;p.t+=dt*(1+up.oil*.22);
      const real=f.cook,burn=real+f.hold*(1+up.oil*.22);
      if(was<real&&p.t>=real){buzz('tick');G.tone(p.kind==='drink'?620:760,.12,'sine',.08,980)}
      if(was<burn&&p.t>=burn){p.burnt=true;G.tone(140,.3,'sawtooth',.05,80)}
    }
    for(const g of guests){
      g.age+=dt;if(g.out){g.gone+=dt;continue}
      g.wait-=dt;
      if(g.wait<=0){
        g.out='angry';g.gone=0;lives--;lost++;pop(SPOTS[g.spot],40,'Too slow!','#ff5a4f');
        if(lives<=0){G.end(`${RESTAURANT} closed on day ${day}. ${served} guest${served===1?'':'s'} fed!`);return}
        buzz('crash');G.tone(180,.4,'sawtooth',.09,90);G.note(lives>1?lives+' chances left':'Last chance!');
      }
    }
    guests=guests.filter(g=>!g.out||g.gone<.8);
    if(clock<=0&&!guests.length){
      phase='shop';shopT=0;buzz('good');G.tone(523,.4,'triangle',.12,1046);
      if(!lost&&lives<LIVES){lives++;healed=true}else healed=false;
    }
  },
  draw:scene
});
function near(a,x){let b=0;a.forEach((v,i)=>{if(Math.abs(v-x)<Math.abs(a[b]-x))b=i});return b}
function cap(){return 4+up.tray*2}
function pop(x,y,s,c){pops.push({x,y,s,c,t:1.1})}
function nextDay(G){
  day++;clock=DAY;spawn=.6;guests=[];lost=0;phase='open';if(day===1)served=0;
  pots=[...FRY.slice(0,2+up.fryer).map(x=>({kind:'chicken',x,t:0})),{kind:'fries',x:25,t:0},{kind:'drink',x:75,t:0}];
  if(G.mode==='play')G.note('Day '+day);
}
function arrive(spot){
  const size=1+Math.floor(Math.random()*Math.min(4,1.6+day*.4)),want={chicken:0,fries:0,drink:0};
  want[Math.random()<.7?'chicken':'fries']++;for(let i=1;i<size;i++)want[KINDS[Math.floor(Math.random()*(day<2?2:3))]]++;
  if(day===1&&served<1)want.drink=0;
  const full=(Math.max(9,25-day*.9)+size*1.5)*(1+up.bench*.2);
  guests.push({spot,want,wait:full,full,age:0,pay:0,look:LOOKS[Math.floor(Math.random()*LOOKS.length)],hat:Math.floor(Math.random()*4)});
}
function tapPot(G,p){
  if(!p)return;
  const f=FOOD[p.kind];
  if(!p.on){p.on=true;p.t=0;p.burnt=false;buzz('tick');G.tone(p.kind==='drink'?420:240,.16,p.kind==='drink'?'sine':'triangle',.07,p.kind==='drink'?700:180);return}
  if(p.burnt){p.on=p.burnt=false;const c=Math.min(2,cash);cash-=c;pop(p.x,p.kind==='chicken'?86:112,c?'Burnt! −$'+c:'Burnt!','#ff8a6b');G.tone(120,.2,'square',.05);buzz('tap');return}
  if(p.t<f.cook)return;
  if(stock[p.kind]>=cap()){pop(p.x,p.kind==='chicken'?86:112,'Tray is full','#fff');return}
  stock[p.kind]=Math.min(cap(),stock[p.kind]+f.make);p.on=false;buzz('tap');G.tone(520,.1,'triangle',.09,780);
}
function serve(G,g){
  if(!g)return;
  let gave=0;
  for(const k of KINDS)while(g.want[k]>0&&stock[k]>0){g.want[k]--;stock[k]--;g.pay+=FOOD[k].pay;gave++}
  if(!gave){pop(SPOTS[g.spot],42,'Not ready yet','#fff');return}
  if(KINDS.some(k=>g.want[k])){buzz('tick');G.tone(480,.08,'triangle',.08,560);return}
  const tip=Math.round(g.wait/g.full*4)+up.tips,sum=g.pay+tip;
  g.out='happy';g.gone=0;served++;cash+=sum;G.add(sum);pop(SPOTS[g.spot],40,'+$'+sum,'#ffe27a');buzz('good');G.tone(660,.1,'triangle',.1);setTimeout(()=>G.tone(990,.18,'triangle',.1),80);
}
addEventListener('keydown',e=>{
  if(game.mode!=='play'||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
  const k=e.key.toLowerCase(),n=+k;
  if(phase==='shop'){if(shopT>.6&&n>=1&&n<=SHOP.length)buy(game,SHOP[n-1]);return}
  if(n>=1&&n<=4)serve(game,guests.find(g=>g.spot===n-1&&!g.out));
  const kind={c:'chicken',f:'fries',d:'drink'}[k];
  if(kind){const a=pots.filter(p=>p.kind===kind);tapPot(game,a.find(p=>p.on&&!p.burnt&&p.t>=FOOD[kind].cook&&stock[kind]<cap())||a.find(p=>p.burnt)||a.find(p=>!p.on))}
});
function buy(G,u){
  const c=u.cost[up[u.id]];if(c===undefined)return;
  if(cash<c){buzz('tick');G.tone(160,.15,'square',.05);return}
  cash-=c;up[u.id]++;buzz('good');G.tone(600,.2,'triangle',.11,1200);
}

/* ---------- drawing ---------- */
function scene(G,c,t){
  const box=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},oval=(x,y,a,b,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill()};
  const text=(s,x,y,z,f,al='center',w=900)=>{c.font=`${w} ${z}px Rubik,system-ui,sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y)};
  c.save();c.translate(OX,0);c.scale(S,S);c.translate(0,OY);
  const L=-OX/S-1,R=100+OX/S+1,WW=R-L;
  box(L,-OY-1,WW,OY+66,0,'#1f6f78');
  for(let x=Math.floor(L/10)*10;x<R;x+=10)box(x,-OY-1,5,OY+66,0,'#237c86');
  box(L,56,WW,12,0,'#174f57');
  const sx=OY>48?50:-OX/S/2,sy=OY>48?-OY/2+4:Math.min(46,120/S-OY+16); // hanging sign: above the guests, or on the side wall of a wide screen
  if(OY>48||OX/S>44){
    c.font='900 7px Rubik,system-ui,sans-serif';const sw=Math.max(40,Math.min(OY>48?92:OX/S-4,c.measureText(RESTAURANT).width+14));
    box(sx-sw/2+5,sy-16,.8,10,0,'#12454c');box(sx+sw/2-5.8,sy-16,.8,10,0,'#12454c');box(sx-sw/2,sy-7,sw,15,4,'#8e2f22');box(sx-sw/2+1,sy-6,sw-2,13,3.2,'#ffe9c9');
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#d9573f';c.fillText(RESTAURANT,sx,sy+.8,sw-8);
  }
  if(G.mode!=='start'&&phase==='open')for(const g of guests)guest(c,g,t,{box,oval,text});
  // counter
  box(L,60,WW,3.4,0,'#ffe9c9');box(L,63.4,WW,14,0,'#d9573f');for(let x=Math.floor(L/8)*8;x<R;x+=8)box(x,63.4,.7,14,0,'#c24a35');
  KINDS.forEach((k,i)=>{const x=18+i*32;box(x-14,65.6,28,9.6,2.4,'#8e2f22');food(c,k,x-7,70.4,.85);const n=stock?.[k]||0;text(n+'/'+cap(),x+5,70.7,5.2,n?'#fff':'#f0b3a5')});
  // kitchen
  box(L,77.4,WW,60,0,'#efe3cf');c.strokeStyle='#decfb6';c.lineWidth=.4;c.beginPath();for(let y=84;y<136;y+=7){c.moveTo(L,y);c.lineTo(R,y)}for(let x=Math.floor(L/9)*9;x<R;x+=9){c.moveTo(x,77.4);c.lineTo(x,136)}c.stroke();
  FRY.forEach(x=>{const p=pots.find(p=>p.kind==='chicken'&&p.x===x);
    if(!p){c.save();c.globalAlpha=.35;box(x-11,81,22,26,3,'#b9a98c');c.restore();text('For sale',x,94,3.6,'#7a6a50','center',700);return}
    pot(c,p,x,81,22,26,t,{box,oval,text})});
  pot(c,pots.find(p=>p.kind==='fries'),25,110,46,22.5,t,{box,oval,text});
  pot(c,pots.find(p=>p.kind==='drink'),75,110,46,22.5,t,{box,oval,text});
  for(const p of pops){c.globalAlpha=Math.min(1,p.t*2.5);c.font='900 5.2px Rubik,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=1.6;c.strokeStyle='#3a1a14';const x=clamp(p.x,14,86);c.strokeText(p.s,x,p.y);c.fillStyle=p.c;c.fillText(p.s,x,p.y)}c.globalAlpha=1;
  if(phase==='shop'&&G.mode==='play')shop(c,G,{box,text,L,WW});
  c.restore();
  if(G.mode==='start')return;
  // clock, chances and cash, top left under "Best"
  const px=16;c.textBaseline='alphabetic';
  if(phase==='open'){box(px,50,92,9,4.5,'rgba(0,0,0,.3)');box(px,50,Math.max(9,92*(1-clock/DAY)),9,4.5,'#ffe27a');text(clock>0?'Day '+day:'Last orders',px,72,15,'#fff','left',700)}
  for(let i=0;i<LIVES;i++){c.save();c.translate(px+10+i*24,phase==='open'?93:58);c.fillStyle=i<lives?'#ff5a4f':'rgba(0,0,0,.3)';c.beginPath();c.moveTo(0,9);c.bezierCurveTo(-15,-1,-8,-12,0,-4.5);c.bezierCurveTo(8,-12,15,-1,0,9);c.fill();c.restore()}
}
function guest(c,g,t,{box,oval,text}){
  const x=SPOTS[g.spot],inn=Math.min(1,g.age*3),off=g.out?g.gone*g.gone*60:(1-inn)*24,mood=g.wait/g.full,[skin,hair,shirt]=g.look;
  c.save();c.beginPath();c.rect(-1e3,-1e3,3e3,1e3+60);c.clip();
  c.translate(x+(g.out==='angry'?Math.sin(g.gone*50)*.6:0),off+(g.out?0:Math.sin(t*2+x)*.35));
  box(-7,50,14,22,5,shirt);box(-2,46,4,6,1.5,skin);
  oval(0,41,6.2,6.6,hair);oval(0,42.2,5.3,5.7,skin);
  c.fillStyle=hair;c.beginPath();c.ellipse(0,38.4,5.7,3.1,0,Math.PI,TAU);c.fill();
  if(g.hat===1){box(-6,35.4,12,2.4,1,shirt);box(-4.4,32.4,8.8,4,2,shirt)}else if(g.hat===2){oval(-5.6,37.4,2.3,2.3,hair);oval(5.6,37.4,2.3,2.3,hair)}else if(g.hat===3){c.strokeStyle='#2b1a18';c.lineWidth=.55;for(const s of[-2.1,2.1]){c.beginPath();c.arc(s,42,1.7,0,TAU);c.stroke()}}
  oval(-2.1,42,.75,.95,'#2b1a18');oval(2.1,42,.75,.95,'#2b1a18');
  c.strokeStyle='#2b1a18';c.lineWidth=.6;c.lineCap='round';
  if(mood<.35&&g.out!=='happy'){c.beginPath();c.moveTo(-3.4,39.6);c.lineTo(-1.2,40.4);c.moveTo(3.4,39.6);c.lineTo(1.2,40.4);c.stroke()}
  c.beginPath();if(g.out==='happy'||mood>.6)c.arc(0,44,1.9,.3,Math.PI-.3);else if(mood>.35){c.moveTo(-1.5,45.4);c.lineTo(1.5,45.4)}else c.arc(0,46.8,1.7,Math.PI+.4,-.4);c.stroke();
  c.restore();
  if(g.out||inn<1)return;
  // order bubble: what is still owed, and patience underneath
  const items=KINDS.filter(k=>g.want[k]),bx=x-11.3,w=22.6,n=items.length;
  box(bx,14,w,17,2.6,'#fff');c.fillStyle='#fff';c.beginPath();c.moveTo(x-2,30.5);c.lineTo(x+2,30.5);c.lineTo(x,33.6);c.fill();
  const gap=w/n;items.forEach((k,i)=>{const q=bx+gap*(i+.5);food(c,k,q,n>2?19.4:20,n>2?.72:.9);text('×'+g.want[k],q,n>2?26:26.4,n>2?3.8:4.3,'#3a1a14')});
  box(bx+2,28.4,w-4,1.7,.85,'#e2dccf');box(bx+2,28.4,Math.max(1.7,(w-4)*mood),1.7,.85,mood>.6?'#3fae5a':mood>.35?'#f2a92e':'#e23b2e');
}
function pot(c,p,x,y,w,h,t,{box,oval,text}){
  const f=FOOD[p.kind],l=x-w/2,ready=p.on&&!p.burnt&&p.t>=f.cook,drink=p.kind==='drink',cook=p.on&&p.t<f.cook,cy=y+h*.42;
  box(l,y+1,w,h,3,'#5e6b73');box(l,y,w,h-1,3,ready?'#ffd45a':p.burnt?'#8d5a50':'#aab7bd');
  const iw=w-5,ih=h-9.5;
  box(l+2.5,y+2.5,iw,ih,2,drink?'#33525c':p.on?'#d98a1f':'#7b4a16');
  if(drink){
    box(x-9,y+2.5,18,3.4,1,'#d9573f');box(x-1.2,y+5.9,2.4,1.8,.4,'#dfe6e9');
    c.strokeStyle='#dff3f7';c.lineWidth=.7;c.beginPath();c.moveTo(x-3.6,y+7.8);c.lineTo(x-2.7,y+15);c.lineTo(x+2.7,y+15);c.lineTo(x+3.6,y+7.8);c.stroke();
    if(p.on){const q=Math.min(1,p.t/f.cook),top=15-6.6*q;c.fillStyle='#ff9d3c';c.beginPath();c.moveTo(x-2.6-.8*q,y+top);c.lineTo(x-2.5,y+14.7);c.lineTo(x+2.5,y+14.7);c.lineTo(x+2.6+.8*q,y+top);c.fill();if(q<1)box(x-.5,y+7.5,1,7,.4,'#ff9d3c')}
  }else if(p.on){
    c.save();c.beginPath();c.roundRect(l+2.5,y+2.5,iw,ih,2);c.clip();
    if(!p.burnt)for(let i=0;i<9;i++){const a=t*3+i*2.1;c.globalAlpha=.55;oval(x+Math.sin(i*7.3)*iw*.46,y+4+((i*3.7-t*5)%ih+ih)%ih,.6+Math.sin(a)*.3,.6+Math.sin(a)*.3,'#ffe3a0')}
    c.globalAlpha=1;const pale=cook?1-p.t/f.cook:0,s=p.kind==='chicken'?1.05:1.15,j=cook?Math.sin(t*20)*.25:0,at=p.kind==='chicken'?[-4,4]:[-9,0,9];
    for(const q of at){food(c,p.kind,x+q,cy+j*(q||1)*.2,s,p.burnt?'burnt':pale)}
    if(p.burnt)for(let i=0;i<4;i++){c.globalAlpha=.35;oval(x+Math.sin(t*1.5+i*2)*5,y+3+((i*4-t*6)%ih+ih)%ih,2.4,1.8,'#2c2320')}
    c.restore();c.globalAlpha=1;
  }else food(c,p.kind,x,cy,1.1,.75,.45);
  const by=y+h-5.2;
  if(cook){box(l+3,by,w-6,2.6,1.3,'#5e6b73');box(l+3,by,Math.max(2.6,(w-6)*p.t/f.cook),2.6,1.3,'#fff')}
  else if(ready&&!drink){const left=1-(p.t-f.cook)/(f.hold*(1+up.oil*.22));if(left>.4||t*5%1<.6)text('Ready!',x,by+1.2,4.6,left>.4?'#7a3d00':'#c4210f')}
  else text(ready?'Ready!':p.burnt?'Burnt':p.kind==='chicken'?'Chicken':p.kind==='fries'?'Fries':'Drink',x,by+1.2,ready?4.6:4.2,p.burnt?'#fff':ready?'#7a3d00':'#26343a');
}
function food(c,k,x,y,s,pale=0,alpha=1){ // pale 1 = raw, 0 = golden, or 'burnt'
  const burnt=pale==='burnt',mix=(a,b)=>burnt?'#33251f':`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*pale)).join()})`;
  c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha*=alpha;
  const r=(x,y,w,h,q,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,q);c.fill()};
  if(k==='chicken'){
    c.rotate(.7);r(-.8,1.4,1.6,4,.7,'#fff3df');c.fillStyle='#fff3df';for(const q of[-.8,.8]){c.beginPath();c.arc(q,5.2,1,0,TAU);c.fill()}
    c.fillStyle=mix([176,88,24],[226,170,140]);c.beginPath();c.moveTo(-1.2,2.4);c.bezierCurveTo(-5,-.4,-3.8,-5.6,0,-5.6);c.bezierCurveTo(3.8,-5.6,5,-.4,1.2,2.4);c.closePath();c.fill();
    c.fillStyle=mix([226,140,48],[245,200,175]);c.beginPath();c.ellipse(-.9,-2.4,1.7,2.1,.3,0,TAU);c.fill();
  }else if(k==='fries'){
    for(let i=0;i<5;i++)r(-3.2+i*1.35,-5.2+Math.abs(i-2)*.7+(i%2)*.6,1.05,6,.2,mix(i%2?[255,206,84]:[244,180,48],[250,236,196]));
    c.fillStyle='#2f9aa5';c.beginPath();c.moveTo(-3.9,-1);c.quadraticCurveTo(0,.7,3.9,-1);c.lineTo(3,4.8);c.lineTo(-3,4.8);c.fill();
  }else{
    r(.4,-6.4,.9,4,.3,'#e8604c');r(-3.5,-3.6,7,1.3,.5,'#fff');c.strokeStyle='#cfd8da';c.lineWidth=.3;c.strokeRect(-3.2,-3.4,6.4,.9);
    c.fillStyle='#ff9d3c';c.beginPath();c.moveTo(-3,-2.3);c.lineTo(3,-2.3);c.lineTo(2.3,4.8);c.lineTo(-2.3,4.8);c.fill();c.fillStyle='#ffd9a8';c.beginPath();c.arc(0,1,1.3,0,TAU);c.fill();
  }
  c.restore();
}
function shop(c,G,{box,text,L,WW}){
  box(L,-OY-1,WW,VH+2,0,'rgba(20,45,50,.72)');buttons=[];
  box(3,20,94,112,4,'#fff6e6');
  text(`Day ${day} done`,50,28,7.4,'#3a1a14');
  text(lost?`${lost} guest${lost>1?'s':''} left hungry`:healed?'Everyone fed: you win back a heart!':'Everyone went home happy!',50,35.4,4,'#6b4a3a','center',700);
  text('$'+cash+' to spend',50,42.6,5.6,'#1f7a4a');
  SHOP.forEach((u,i)=>{
    const y=48+i*13.6,n=up[u.id],cost=u.cost[n],can=cost!==undefined&&cash>=cost;
    box(7,y,86,12.2,2.6,'#f3e3c6');text(u.name,11,y+4.2,4.7,'#3a1a14','left');text(u.how,11,y+8.8,3.6,'#6b4a3a','left',500);
    for(let j=0;j<u.cost.length;j++){c.fillStyle=j<n?'#d9573f':'#d6c3a0';c.beginPath();c.arc(64-(u.cost.length-1-j)*3.6,y+4.1,1.2,0,TAU);c.fill()}
    box(69,y+1.6,21,9,4.5,cost===undefined?'#d6c3a0':can?'#1f7a4a':'#b9a98c');text(cost===undefined?'Max':'$'+cost,79.5,y+6.3,4.8,'#fff');
    buttons.push({x:7,y,w:86,h:12.2,go:()=>buy(G,u)});
  });
  box(20,117.4,60,12,6,'#d9573f');text('Open day '+(day+1),50,123.7,5.8,'#fff');buttons.push({x:20,y:116.6,w:60,h:14,go:()=>nextDay(G)});
}
