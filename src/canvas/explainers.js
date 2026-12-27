// Canvas animations for the instrument and significance explainers (800 x 440 units).
// Each entry: { L: loop seconds, name, caps: step captions, seg: seconds per step, draw(t) -> step, cit: sources per step }.
// components/Explainer.jsx runs them.
import { sketch } from './sketch.js';

export const W = 800, H = 440;
let x; // current 2d context
export function setContext(ctx) { x = sketch(ctx); }
function rng(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}
function lp(a,b,u){return a+(b-a)*u}function cl(u){return u<0?0:u>1?1:u}function sm(u){u=cl(u);return u*u*(3-2*u)}
function wp(tt,P){if(tt<=P[0][0])return [P[0][1],P[0][2]];for(var i=1;i<P.length;i++){if(tt<=P[i][0]){var u=(tt-P[i-1][0])/(P[i][0]-P[i-1][0]);return [lp(P[i-1][1],P[i][1],u),lp(P[i-1][2],P[i][2],u)]}}var q=P[P.length-1];return [q[1],q[2]]}
// Ink style, matching figures.jsx: black on white only. The colour names passed around below pick a pattern, not a colour.
const INK='#000',PAPER='#fff';
const KIND={'#111111':'solid','#2B2D31':'solid','#2447C6':'minus','#7C97F5':'barred','#047857':'dotted','#10B981':'half','#55585E':'cross','#8E9299':'open','#7A7E86':'ball','#E3E5E8':'open','#A3A6AC':'open'};
const isInk=function(c){return /^rgba\(17/.test(c)};
function dot(px,py,r,c,a){if(r<=0)return;x.globalAlpha=a==null?1:a;x.beginPath();x.arc(px,py,r,0,7);if(c==='#fff'){x.fillStyle=PAPER;x.fill();x.globalAlpha=1;return}
 var k=KIND[c]||(isInk(c)?'flash':'ball');x.fillStyle=k==='solid'||r<1?INK:k==='flash'?c:PAPER;x.fill();x.strokeStyle=INK;x.lineWidth=k==='open'?.9:r<2.2?.8:1.3;if(k!=='flash')x.stroke();
 if(r>=2.2){var d=r*.7;x.beginPath();x.lineWidth=1.1;
  if(k==='barred'||k==='cross'){x.moveTo(px-d,py+d);x.lineTo(px+d,py-d)}if(k==='cross'){x.moveTo(px-d,py-d);x.lineTo(px+d,py+d)}
  if(k==='minus'){x.moveTo(px-r*.55,py);x.lineTo(px+r*.55,py)}if(k==='ball'&&r>3.5)x.arc(px,py,r*.62,.15,1.4);x.stroke();
  if(k==='dotted'||k==='half'){x.fillStyle=INK;x.beginPath();k==='half'?x.arc(px,py,r,Math.PI/2,Math.PI*1.5):x.arc(px,py,r*.36,0,7);x.fill()}}
 x.globalAlpha=1}
function ring(px,py,r,c,a,w){x.globalAlpha=a==null?1:a;x.strokeStyle=INK;x.lineWidth=w||1.5;x.beginPath();x.arc(px,py,r,0,7);x.stroke();x.globalAlpha=1}
function rr(px,py,w,h,r){x.beginPath();x.roundRect?x.roundRect(px,py,w,h,r):x.rect(px,py,w,h)}
// 45 degree lines clipped to a rectangle; dir -1 leans the other way. Fixed to the page, so growing bars do not shimmer.
function hatch(px,py,w,h,gap,dir,heavy){x.save();x.beginPath();x.rect(px,py,w,h);x.clip();x.strokeStyle=INK;var lo=dir<0?px-py-h:px+py,n=(w+h)/gap+1,k0=Math.floor(lo/gap);
 [0,1].forEach(function(pass){x.lineWidth=pass?2.6:.9;x.beginPath();for(var k=k0;k<=k0+n;k++){if((heavy&&(k%4+4)%4===1?1:0)!==pass)continue;var c=k*gap;if(dir<0){x.moveTo(c+py,py);x.lineTo(c+py+h,py+h)}else{x.moveTo(c-py,py);x.lineTo(c-py-h,py+h)}}x.stroke()});x.restore()}
function shade(px,py,w,h){x.strokeStyle=INK;x.lineWidth=.8;x.beginPath();[.08,.68,.78,.86,.93].forEach(function(k,i){x.moveTo(px+(i%2?3:7),py+h*k);x.lineTo(px+w-(i%2?8:3),py+h*k)});x.stroke()}
// filled part; the "colour" picks solid, hatched, metal or plain
function bar(px,py,w,h,c){if(h<=.5||w<=.5)return;x.fillStyle=PAPER;x.fillRect(px,py,w,h);x.strokeStyle=INK;
 if(c==='#111111'||(w<9&&c!=='#fff')){x.fillStyle=INK;x.fillRect(px,py,w,h)}
 else if(c==='#2447C6')hatch(px,py,w,h,6,1);else if(c==='#047857'||/^rgba\(4,/.test(c))hatch(px,py,w,h,6,-1);else if(c==='#D5D7DA')hatch(px,py,w,h,6,1,true);
 else if(c==='#C9CBCF'||c==='#A3A6AC'||c==='#8E9299'){x.lineWidth=.8;x.beginPath();x.moveTo(px+3,py+h*.66);x.lineTo(px+w-3,py+h*.66);x.stroke()}
 x.lineWidth=c==='#E3E5E8'?.8:1.6;x.strokeStyle=INK;x.beginPath();x.rect(px,py,w,h);x.stroke()}
// lying cylinder with an open end
function tube(px,py,w,h){var e=Math.min(9,h*.22);x.fillStyle=PAPER;x.strokeStyle=INK;x.lineWidth=2;x.beginPath();x.moveTo(px+w,py);x.lineTo(px+e,py);x.ellipse(px+e,py+h/2,e,h/2,0,-Math.PI/2,Math.PI/2,true);x.lineTo(px+w,py+h);x.fill();x.stroke();shade(px+e,py,w-e,h);x.fillStyle=PAPER;x.lineWidth=2;x.beginPath();x.ellipse(px+w,py+h/2,e,h/2,0,0,7);x.fill();x.stroke()}
// pipe(width, x1, y1, x2, y2, ...): also cuts an opening where it crosses a wall
function pipe(w){var a=arguments;[[w+4,INK],[w,PAPER]].forEach(function(q){x.lineWidth=q[0];x.strokeStyle=q[1];x.lineJoin='round';x.beginPath();x.moveTo(a[1],a[2]);for(var i=3;i<a.length;i+=2)x.lineTo(a[i],a[i+1]);x.stroke()});x.lineJoin='miter'}
// Housing: a tube when low, a plain frame without a label, otherwise a chamber cut open to show its hatched walls.
function box(px,py,w,h,lab,fill,rad){var T=6,cut=lab&&!(h<=26||rad===22);
 if(!lab){x.fillStyle=PAPER;x.fillRect(px,py,w,h);x.strokeStyle=INK;x.lineWidth=1.6;x.strokeRect(px,py,w,h);return}
 if(!cut)tube(px,py,w,h);else{x.fillStyle=PAPER;x.fillRect(px-T,py-T,w+2*T,h+2*T);hatch(px-T,py-T,w+2*T,T,6,1,true);hatch(px-T,py+h,w+2*T,T,6,1,true);hatch(px-T,py,T,h,6,1,true);hatch(px+w,py,T,h,6,1,true);x.strokeStyle=INK;x.lineWidth=2;x.strokeRect(px-T,py-T,w+2*T,h+2*T);x.lineWidth=1.4;x.strokeRect(px,py,w,h)}
 tx(lab,px+w/2,py+h+(cut?20:16),INK,11)}
function tx(s,px,py,c,sz,al,wt){x.fillStyle=c==='#fff'?PAPER:INK;x.font=(wt||500)+' '+(sz||12)*.92+'px "YA Hand","Roboto Mono",monospace';x.textAlign=al||'center';x.fillText(s,px,py)}
function line(a,b,c,d,col,w,dash){x.strokeStyle=/^rgba/.test(col)?col.replace(/rgba\(\d+,\d+,\d+/,'rgba(0,0,0'):INK;x.lineWidth=w||1.5;x.setLineDash(dash||[]);x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke();x.setLineDash([])}
function arrow(a,b,c,d){line(a,b,c,d,INK,1.8);var an=Math.atan2(d-b,c-a);x.fillStyle=INK;x.beginPath();x.moveTo(c,d);x.lineTo(c-12*Math.cos(an-.32),d-12*Math.sin(an-.32));x.lineTo(c-12*Math.cos(an+.32),d-12*Math.sin(an+.32));x.fill()}
// fade everything except the part this step is about
function spot(r){x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.rect(0,0,W,H);x.rect(r[0],r[1],r[2],r[3]);x.fill('evenodd');x.strokeStyle=INK;x.lineWidth=1.3;x.setLineDash([14,4,3,4]);x.strokeRect(r[0],r[1],r[2],r[3]);x.setLineDash([])}
function gauss(r){return (r()+r()+r()-1.5)*.8}
function gas(rg,n,sd,t,x0,y0,w,h,a){rg=rng(n*97+Math.round(x0)); // same dots every frame
 for(var i=0;i<n;i++){var r=rg();var px=x0+((r*7919+i*.37)%1)*w,py=y0+((r*104729+i*.61)%1)*h;dot(px+Math.sin(t*1.3+i)*3,py+Math.cos(t*1.1+i*1.7)*3,1.3,'#A3A6AC',a||.55)}}

// ---------- 1. Nitrate CI-APi-TOF ----------
var CI=(function(){var L=24,rn=rng(11),TY={S:['H2SO4',4,'#111111',97],I:['HIO3',5.5,'#7C97F5',175],M:['MSA',4.6,'#047857',95],H:['HOM',8,'#55585E',310]};
var comp=['SS','SI','SM','SH','MS','IS','SSM','HM','SIS','MH','SH','IM','SSI'],G=[],bg=[],i;
for(i=0;i<comp.length;i++){var g={e:i*L/comp.length,cx:50+rn()*190,cy:70+rn()*200,m:[]};for(var k=0;k<comp[i].length;k++){var ty=TY[comp[i][k]],ang=rn()*6.28,d=40+rn()*30,mass=ty[3];g.m.push({ty:ty,bx:Math.cos(ang)*d,by:Math.sin(ang)*d,ph:rn()*6.28,a:[.4,.4,1.6][k],b:[2.0,2.0,3.2][k],oy:(rn()-.5)*26,tof:1.2+1.6*Math.sqrt(mass/100)+rn()*.15,k:k,n:comp[i].length})}G.push(g)}
for(i=0;i<34;i++){var t_=['S','I','M','H'][i%4];bg.push({ty:TY[t_],x:rn()*290,y:50+rn()*240,v:5+rn()*8,ph:rn()*6.28})}
var rg=rng(5),REG=[[10,40,285,265],[10,40,285,265],[280,150,98,62],[372,62,158,206],[532,138,150,98],[684,26,109,302]];
var caps=['Ambient air: sulfuric acid, iodic acid, methanesulfonic acid (MSA) and larger organics roam around as single molecules.','They stick together. Pairs form dimers, then small clusters. This is how new particles begin.','A sampling flow pulls the air into the instrument inlet.','X-rays charge the sheath gas to make nitrate (NO3-) reagent ions. These hand a charge to the vapours: strong acids lose a hydrogen (HSO4-, IO3-), organics keep a nitrate attached. Weak clusters can fall apart.','Pressure steps down chamber by chamber, to near vacuum, so ions fly freely.','Pulses push ions through the time-of-flight tube. Light ions arrive first, so arrival time gives mass and counts give amount.'];
function pos(g,m,tau){var c=wp(tau,[[0,g.cx,g.cy],[3.5,285,180],[4.3,300,180],[5.3,382,180],[6.2,420,180],[8,520,180],[10,690,180]]);
 if(tau<6.2){var u=sm((tau-m.a)/(m.b-m.a)),wo=[m.bx+Math.sin(tau*1.3+m.ph)*14,m.by+Math.cos(tau*1.1+m.ph)*14],an=tau*1.5+m.k*6.283/m.n,rr_=5+3*m.n,ro=[Math.cos(an)*rr_,Math.sin(an)*rr_],f=cl((tau-3)/2.5);
  return [c[0]+lp(wo[0],ro[0],u)*(1-f*.0),c[1]+lp(wo[1],ro[1],u)]}
 var s=sm((tau-6.2)/1.2),oy=m.oy*(1-sm((tau-7.4)/2)),a0=tau*1.5+m.k*6.283/m.n,rr0=5+3*m.n;
 if(tau<10)return [c[0]+Math.cos(a0)*rr0*(1-s)+(m.k-1)*10*s*(1-sm((tau-8)/2)),c[1]+Math.sin(a0)*rr0*(1-s)+oy*s];
 var te=10+m.tof,p=wp(tau,[[10,690,180],[10+m.tof*.4,735,66],[te,762,298]]);return p}
function draw(t){
 gas(rg,6,0,t,300,160,80,40);
 // instrument
 box(290,168,84,24,'Inlet','#F7F8F8',8);box(385,120,140,120,'Reaction, ~100 mbar','#F7F8F8');box(535,150,65,60,'~1 mbar','#F7F8F8',8);box(612,162,62,36,'~0.01 mbar','#F7F8F8',8);box(695,50,90,250,'TOF (~1e-6 mbar)','#F7F8F8');
 tx('reflector',740,38,'#55585E',10);bar(705,50,70,8,'#C9CBCF');bar(738,290,48,10,'#111111');tx('detector',760,284,'#55585E',10);bar(695,172,12,16,'#2447C6');tx('pulser',711,202,'#55585E',10,'left');
 bar(430,70,40,30,'#fff');x.strokeStyle=INK;x.lineWidth=1.5;x.stroke();tx('X-ray',450,89,'#111111',10,'center',600);
 var gl=.4+.4*Math.sin(t*6);for(var q=-2;q<=2;q++)line(450+q*3,121,450+q*18,152,'rgba(17,17,17,'+gl+')',1.2);
 gas(rg,22,0,t,390,125,130,110);gas(rg,12,0,t,540,155,55,50);gas(rg,5,0,t,615,165,55,30);
 pipe(16,374,180,386,180);pipe(14,524,180,536,180);pipe(12,599,180,613,180);pipe(12,673,180,696,180);pipe(14,450,99,450,121);
 // ambient decor
 bg.forEach(function(b){var px=(b.x+t*b.v)%290,py=b.y+Math.sin(t*.9+b.ph)*10;dot(px+8,py,b.ty[1]*.8,b.ty[2],.35)});
 // reagent ions
 for(var j=0;j<14;j++){var u=((t/2.2+j/14)%1),rx=450+Math.sin(j*2.3+t)*40*u,ry=132+u*95;dot(rx,ry,3,'#2447C6',.8*(1-u*.4));tx('−',rx,ry+3,'#fff',9)}
 // particles
 var hits={};
 G.forEach(function(g){var tau=((t-g.e)%L+L)%L;g.m.forEach(function(m){var te=10+m.tof;if(tau>te+.3)return;var p=pos(g,m,tau),a=tau>te?1-(tau-te)/.3:1,r=m.ty[1];
  dot(p[0],p[1],r,m.ty[2],a);
  if(tau>6.2){var ts=6.2+m.k*.25;if(tau>ts&&m.ty[0]!='HOM'){var hh=cl((tau-6.5)/1);if(hh<1)dot(p[0]+hh*14,p[1]-hh*22,2,'#fff',1-hh),ring(p[0]+hh*14,p[1]-hh*22,2,'#555',1-hh,1)}
   if(m.ty[0]=='HOM')dot(p[0]+r+2,p[1]-2,3.2,'#2447C6',a);ring(p[0],p[1],r+3,'#2447C6',.9*a,1.4);tx('−',p[0],p[1]+3,'#fff',9)}
  else if(tau>m.b)line(p[0],p[1],p[0],p[1],'#000',0);
 });
 if(((t-g.e)%L+L)%L<6.2){var tt=((t-g.e)%L+L)%L,ps=g.m.map(function(m){return pos(g,m,tt)});for(var a=0;a<ps.length;a++)for(var b=a+1;b<ps.length;b++)if(tt>2.2)line(ps[a][0],ps[a][1],ps[b][0],ps[b][1],'rgba(4,120,87,.5)',2)}
 });
 // hits for spectrum
 G.forEach(function(g){g.m.forEach(function(m){var th=(g.e+10+m.tof)%L,age=((t-th)%L+L)%L;hits[m.ty[3]]=(hits[m.ty[3]]||0)+Math.exp(-age/3.5)})});
 // spectrum
 var X0=40,X1=760,Y0=420,m2x=function(m){return X0+(m-50)/300*(X1-X0)};line(X0,Y0,X1,Y0,'#55585E',1.2);
 tx('spectrum (m/z)',X0+10,336,'#55585E',11,'left',600);[100,150,200,250,300,350].forEach(function(m){line(m2x(m),Y0,m2x(m),Y0+4,'#55585E',1);tx(m,m2x(m),Y0+13,'#55585E',9)});
 var pk=[[62,'NO3−','#2447C6',46+6*Math.sin(t*7)],[95,'MSA−','#047857',null],[97,'HSO4−','#111111',null],[175,'IO3−','#7C97F5',null],[310,'HOM·NO3−','#55585E',null]];
 pk.forEach(function(p){var hgt=p[3]!=null?p[3]:Math.min(74,6+26*(hits[p[0]]||0));bar(m2x(p[0])-3,Y0-hgt,6,hgt,p[2]);tx(p[1],m2x(p[0])+(p[0]==95?-6:p[0]==97?8:0),Y0-hgt-5,p[2],10,p[0]==95?'right':p[0]==97?'left':'center',600)});
 // legend
 var lg=[['H2SO4','#111111'],['HIO3','#7C97F5'],['MSA','#047857'],['organics (HOM)','#55585E']];lg.forEach(function(l,i){dot(20,26+i*0,0,'#fff');});var lx=16;lg.forEach(function(l){dot(lx,22,4,l[1]);tx(l[0],lx+8,26,'#55585E',10,'left');lx+=l[0].length*6+26});
 var s=Math.floor(t/4)%6;spot(REG[s]);return s}
return {L:L,name:'Nitrate CI-APi-TOF',caps:caps,seg:4,draw:draw}})();

// ---------- 2. SMPS ----------
var SM=(function(){var L=20,rn=rng(3),P=[],i;function lnd(tt){return lp(Math.log(12),Math.log(350),((tt%L)+L)%L/L)}
for(i=0;i<80;i++){var ts=i*.25,d=i%4==0?Math.exp(lnd(ts+2.9)+gauss(rn)*.03):Math.exp(Math.log(60)+gauss(rn)*1.6);d=Math.max(10,Math.min(380,d));P.push({ts:ts,d:d,pos:rn()<.5})}
var caps=['Sample air carries particles of many different sizes, here shown from about 10 to 350 nm.','Bipolar charger: a cloud of positive and negative ions gives each particle a known, predictable charge.','Differential mobility analyser (DMA): an electric field pulls charged particles toward the centre rod. Small ones hit it early, big ones fly past. Only one size passes the slit, and the voltage sweep scans through all sizes.','Condensation particle counter (CPC): butanol vapour condenses on the particle until it is big enough for a laser to count. Counts for each size build the size distribution.'];
var REG=[[10,142,102,62],[111,110,126,122],[238,80,328,226],[570,250,220,144]];
function draw(t){var s=Math.floor(t/5)%4;
 box(20,152,90,26,'Inlet','#F7F8F8',8);box(120,120,110,90,'Bipolar charger','#F7F8F8');box(260,90,290,190,'DMA','#F7F8F8');box(580,260,200,110,'CPC','#F7F8F8');
 pipe(12,112,165,121,165);pipe(10,229,165,245,165,245,100,262,100);pipe(12,549,135,566,135);bar(260,176,262,8,'#8E9299');tx('centre rod (voltage sweeps)',390,200,'#55585E',10);bar(503,175,6,10,'#fff');tx('slit',506,168,'#2447C6',10);tx('sheath air',400,104,'#55585E',10);tx('exhaust →',535,139,'#55585E',10,'right');
 for(var q=0;q<10;q++){dot(135+Math.random()*0+((q*37+t*20)%80),135+((q*53)%60),1.8,(q%2?'#2447C6':'#111111'),.35);tx(q%2?'−':'+',135+((q*37+t*20)%80),138+((q*53)%60),'#fff',7)}
 pipe(9,509,186,509,300,582,300);var ds=lnd(t),dsn=Math.exp(ds);
 rr(600,280,170,6,3);x.fillStyle='rgba(17,17,17,.0)';
 P.forEach(function(p){var tau=((t-p.ts)%L+L)%L,cp=p.pos?'#111111':'#2447C6',r=1.6+(Math.log(p.d)-Math.log(10))/(Math.log(350)-Math.log(10))*4.6,al=1,px,py,sel;
  var s_=Math.log(p.d)-lnd(p.ts+2.9),xh=Math.max(300,Math.min(900,509*Math.exp(1.4*s_)));sel=Math.abs(s_)<.07;
  if(tau<1.0){px=lp(20,110,tau);py=165;dot(px,py,r,'#8E9299')}
  else if(tau<1.8){px=lp(120,230,(tau-1)/.8);py=165;var chg=tau>1.4;dot(px,py,r,chg?cp:'#8E9299');if(chg)ring(px,py,r+2,cp,.7,1)}
  else if(tau<2.2){var w1=wp(tau,[[1.8,230,165],[1.92,245,165],[2.08,245,100],[2.2,270,100]]);px=w1[0];py=w1[1];dot(px,py,r,cp);ring(px,py,r+2,cp,.7,1)}
  else if(tau<3.4){var u=(tau-2.2)/1.2;
   if(sel){var u2=u<.8?u/.8:1;px=lp(270,509,u2);py=lp(100,176,Math.pow(u2,1.6));dot(px,py,r,cp);ring(px,py,r+2,cp,.7,1)}
   else if(xh<505){var uu=Math.min(1,u/ ((xh-270)/239+.01)*0.0+u);var f=cl(u*239/(xh-270));px=lp(270,xh,f);py=lp(100,176,Math.pow(f,1.6));al=f>=1?cl(1-(u-(xh-270)/239)*3):1;dot(px,py,r,cp,al);ring(px,py,r+2,cp,.7*al,1)}
   else{px=lp(270,560,u);py=lp(100,150,Math.pow(u,1.3)*(xh>700?.6:1));dot(px,py,r,cp,1-Math.max(0,u-.8)*5);ring(px,py,r+2,cp,.6,1)}}
  else if(sel){if(tau<4.4){var w2=wp(tau,[[3.4,509,176],[3.95,509,300],[4.4,590,300]]);px=w2[0];py=w2[1];dot(px,py,r,cp)}
   else if(tau<6){var u4=(tau-4.4)/1.6;px=lp(590,720,u4);py=lp(300,315,cl(u4*4));var rg=r+u4*(8-r);dot(px,py,rg,'rgba(4,120,87,.35)');dot(px,py,r,cp);if(u4>.9){dot(720,315,16,'rgba(17,17,17,'+(.5*(1-(u4-.9)*10))+')')}}}
 });
 // CPC laser
 line(720,285,720,345,'rgba(17,17,17,.7)',1.5,[3,3]);tx('laser',720,276,'#111111',10);tx('butanol vapour',640,276,'#10B981',10);for(var b=0;b<9;b++)dot(595+((b*43+t*12)%150),295+((b*29)%38),1.3,'#10B981',.4);
 // size distribution
 var X0=40,X1=540,Y0=422;tx('size distribution (counts vs particle size)',X0,332,'#55585E',11,'left',600);line(X0,Y0,X1,Y0,'#55585E',1.2);
 var nb=26;for(var k=0;k<nb;k++){var dk=Math.exp(lp(Math.log(10),Math.log(350),(k+.5)/nb)),xx=X0+(k+.5)/nb*(X1-X0),pdf=Math.exp(-Math.pow(Math.log(dk/60),2)/(2*.55*.55)),hgt=6+70*pdf;
  if(dk<dsn){bar(xx-7,Y0-hgt,14,hgt,'#2447C6')}else{bar(xx-7,Y0-4,14,4,'#E3E5E8')}}
 var mx=X0+(ds-Math.log(10))/(Math.log(350)-Math.log(10))*(X1-X0);line(mx,Y0,mx,340,'#111111',1.5,[4,4]);tx('selected '+Math.round(dsn)+' nm',mx+(mx>440?-7:7),346,'#111111',10,mx>440?'right':'left');
 [10,30,100,300].forEach(function(d){var xx=X0+(Math.log(d)-Math.log(10))/(Math.log(350)-Math.log(10))*(X1-X0);tx(d+' nm',xx,Y0+14,'#55585E',9)});
 spot(REG[s]);return s}
return {L:L,name:'SMPS (scanning mobility particle sizer)',caps:caps,seg:5,draw:draw}})();

// ---------- 3. NAIS ----------
var NA=(function(){var L=24,rn=rng(9),P=[],i;
for(i=0;i<60;i++){var m=i>=30,neu=m||i%3==0;P.push({ts:i*.4,s:rn(),neu:neu,pos:rn()<.5,m:m})}
var caps=['The air holds charged clusters (ions) and neutral particles, all between about 1 and 40 nm.','Ion mode: an electric field pulls charged ions sideways. Small, mobile ions land early, bigger ones land further along. Neutral particles pass through unseen.','Particle mode: a corona charger first gives neutral particles a charge. Now they can be pulled sideways and counted too.','Each landing on an electrometer ring is a tiny current. Rings along the analyser sort ions by size, giving the ion and particle size distributions. Positive and negative ions are measured separately.'];
var REG=[[10,152,92,62],[238,40,404,282],[98,136,126,118],[238,40,404,282]];
function draw(t){var s=Math.floor(t/6)%4,mode=(t%L)>=12;
 box(20,170,70,26,'Inlet','#F7F8F8',8);box(110,150,100,80,mode?'Corona charger: ON':'Corona charger: off',mode?'#F1F2F3':'#F7F8F8');box(250,66,380,230,'electrometer rings (− field)','#F7F8F8');tx('positive ions',618,92,INK,10,'right');tx('negative ions',618,278,INK,10,'right');line(262,183,618,183,INK,.9,[12,4,2,4]);
 for(var k=0;k<8;k++){bar(256+k*46,68,42,7,'#C9CBCF');bar(256+k*46,287,42,7,'#C9CBCF')}
 tx('electrometer rings (+ field)',440,54,'#55585E',10);
 if(mode){for(var c=0;c<8;c++){var a=t*8+c;line(160+Math.cos(a)*30,190+Math.sin(a)*22,160+Math.cos(a+1.5)*34,190+Math.sin(a+1.5)*26,'rgba(17,17,17,.4)',1)}}
 rr(560,326,0,0,0);var rec=[],bins=[0,0,0,0,0,0,0,0],binsN=[0,0,0,0,0,0,0,0],binsU=[0,0,0,0,0,0,0,0];
 pipe(14,92,183,111,183);pipe(14,209,183,251,183);pipe(14,629,183,652,183);
 P.forEach(function(p){var tau=((t-p.ts)%L+L)%L;var inMode=p.m==mode||false;
  if(p.m!=((p.ts%L)>=12))return;
  var cp=p.pos?'#111111':'#2447C6',life=6.5,px,py;if(tau>life)return;var r=2+p.s*5.5,seg=Math.min(7,Math.floor(p.s*8));
  if(tau<1.2){px=lp(20,100,tau/1.2);py=183;dot(px,py,r,p.neu?'#8E9299':cp);if(!p.neu)tx(p.pos?'+':'−',px,py+3,'#fff',8)}
  else if(p.neu&&!p.m){ if(tau<2.4){px=lp(110,250,(tau-1.2)/1.2);py=183;dot(px,py,r,'#8E9299')}else{px=lp(250,640,(tau-2.4)/3.6);py=183+Math.sin(tau*3)*4;dot(px,py,r,'#8E9299',1-cl((tau-5.4)/.8));if(tau<3.2)tx('not charged: not seen',320,202,'#55585E',9)}}
  else{ var chg=p.m?tau>1.9:true; if(tau<2.4){px=lp(110,250,(tau-1.2)/1.2);py=183;dot(px,py,r,chg?cp:'#8E9299');if(chg)ring(px,py,r+2,cp,.7,1)}
   else{var u=(tau-2.4)/3.6,xd=262+(seg+.5)*46*.97,tgt=p.pos?72:290,f=cl(u*(620-262)/(xd-262+1)),px_=lp(250,xd,cl(u/((xd-250)/390+0.001)*(390/390))*1);
    var uu=cl(u*390/(xd-250));px=lp(250,xd,uu);py=lp(183,p.pos?72:290,Math.pow(uu,1.5));var al=uu>=1?1-cl((u-(xd-250)/390)*5):1;dot(px,py,r,cp,al);ring(px,py,r+2,cp,.7*al,1);
    if(uu>=1&&uu<1.0001){} if(u>=(xd-250)/390&&u<(xd-250)/390+.3){bar(256+seg*46,p.pos?68:287,42,7,'#111111')}
    if(u>=(xd-250)/390){(p.pos?(p.m?binsN:bins):(p.m?binsN:binsU))[seg]+=0}}
  }
 });
 // bars: cumulative recent
 var Y0=424;tx('size distribution (ion and particle modes alternate)',40,342,'#55585E',11,'left',600);line(40,Y0,760,Y0,'#55585E',1.2);
 var rn2=rng(21);for(var b=0;b<8;b++){var base=10+60*Math.exp(-Math.pow(b-3,2)/6),xx=70+b*84;
  var ph=((t%12)/12);var up=cl(ph*1.4-b*.06);var ion=base*(!mode?up:1),neu=mode?base*.9*up:0;
  bar(xx-26,Y0-ion,24,ion,'#2447C6');bar(xx+2,Y0-neu,24,neu,'#047857');tx(Math.round(Math.exp(lp(Math.log(.8),Math.log(42),b/7)*1)*10)/10+' nm',xx,Y0+14,'#55585E',9)}
 bar(555,335,10,10,'#2447C6');tx('ions',568,344,'#55585E',10,'left');bar(608,335,10,10,'#047857');tx('neutral particles (via charger)',623,344,'#55585E',10,'left');
 bar(655,22,125,26,'#111111');tx(mode?'PARTICLE MODE':'ION MODE',717,39,'#fff',11,'center',600);
 spot(REG[s]);return s}
return {L:L,name:'NAIS (neutral cluster and air ion spectrometer)',caps:caps,seg:6,draw:draw}})();

// ---------- 4. DustTrak ----------
var DT=(function(){var L=20,rn=rng(14),P=[],i;for(i=0;i<50;i++)P.push({ts:i*.4,r:1.5+rn()*4.5,y:164+rn()*18});
var caps=['A pump draws air through a nozzle. Particles are focused into a thin stream.','The stream crosses a laser beam. Every particle scatters some of the light sideways, and bigger or more numerous particles scatter more.','A photodetector turns the scattered light into a voltage. A calibration turns it into mass concentration (PM, in micrograms per cubic metre), second by second.'];
var REG=[[10,134,280,78],[288,16,230,300],[446,212,340,198]];
function draw(t){var s=Math.floor(t/6.67)%3;
 box(20,160,164,26,'Inlet','#F7F8F8',8);box(300,120,200,120,'Optical chamber','#F7F8F8');x.fillStyle=PAPER;x.strokeStyle=INK;x.lineWidth=2;x.beginPath();[[190,158],[258,158],[301,171],[301,189],[258,202],[190,202]].forEach(function(q){x.lineTo(q[0],q[1])});x.closePath();x.fill();x.stroke();line(258,158,258,202,INK,1.2);line(196,190,254,190,INK,.8);line(200,195,250,195,INK,.8);x.fillStyle=PAPER;x.fillRect(292,173,10,14);tx('nozzle',235,148,'#55585E',10);
 bar(385,36,30,30,'#fff');x.strokeStyle=INK;x.lineWidth=1.5;x.stroke();tx('laser',400,30,'#111111',10);pipe(12,400,66,400,121);pipe(22,480,239,480,262);line(398,66,398,240,INK,1.1);line(402,66,402,240,INK,1.1);
 bar(455,262,50,30,'#fff');x.strokeStyle=INK;x.lineWidth=1.5;x.stroke();tx('photodetector',480,308,'#2447C6',10);
 pipe(12,499,180,592,180);tx('to pump',545,170,'#55585E',10);
 var scat=0;P.forEach(function(p){var tau=((t-p.ts)%L+L)%L;if(tau>5)return;var px=lp(20,590,tau/5),py=lp(p.y,180,Math.min(1,tau/3));var dx=Math.abs(px-400);dot(px,py,p.r,'#7A7E86');
  if(dx<18){var k=1-dx/18;scat+=k*p.r;for(var a=0;a<8;a++){var an=a*.785+t;line(px,py,px+Math.cos(an)*16*k,py+Math.sin(an)*16*k,'rgba(17,17,17,'+(.6*k)+')',1)}line(px,py,480,262,'rgba(4,120,87,'+(.7*k)+')',1.2)}});
 // reading
 var CX=560,CY=250,CW=215,CH=150;bar(CX,CY,CW,CH,'#fff');x.strokeStyle=INK;x.lineWidth=1.5;x.stroke();tx('PM reading (µg/m³, illustrative)',CX+CW/2,CY+18,'#55585E',10,'center',600);
 x.beginPath();x.strokeStyle=INK;x.lineWidth=2;for(var k2=0;k2<=100;k2++){var tt=t-(100-k2)*.12,v=40+28*Math.sin(tt*.55)+14*Math.sin(tt*1.7)+scat*.0,xx=CX+12+k2*1.9,yy=CY+CH-16-(v/110)*(CH-50);k2?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();
 tx(Math.round(55+28*Math.sin(t*.55)+14*Math.sin(t*1.7))+'',CX+CW-24,CY+38,'#2B2D31',22,'center',700);
 spot(REG[s]);return s}
return {L:L,name:'DustTrak (optical particle mass monitor)',caps:caps,seg:6.67,draw:draw}})();

// ---------- 5. Tenax tubes ----------
var TN=(function(){var L=22,rn=rng(30),M=[],B=[],i;
for(i=0;i<46;i++){var ty=i%3;M.push({ts:i*.4,ty:ty,y:150+rn()*80,stick:rn()<.9,sx:322+rn()*190,sy:178+rn()*36,ph:rn()*6})}
for(i=0;i<68;i++)B.push([(i%34<17?320:325)+(i%17)*11.6,164+Math.floor(i/17)*15.5+rn()*3]);
var caps=['A small pump draws ambient air through a steel tube packed with Tenax, a porous polymer that likes organic vapours.','VOC molecules (isoprene, monoterpenes, aromatics) stick to the porous beads while the air itself passes through. Hours of sampling build up the sample.','The tube is capped, stored cold and sent to the lab, where it is heated and analysed by TD-GC-MS.'];
var REG=[[10,112,276,152],[290,128,252,126],[290,128,252,126]];
var TY=[['isoprene',3.2,'#047857'],['monoterpene',5,'#7C97F5'],['aromatic',4.2,'#10B981']];
function draw(t){var s=Math.floor(t/7.34)%3;
 tx('ambient air',66,136,INK,10);arrow(24,252,110,252);bar(300,150,230,76,'#fff');x.strokeStyle=INK;x.lineWidth=2;x.stroke();tx('Tenax tube',415,244,'#55585E',11);
 B.forEach(function(b){dot(b[0],b[1],5.5,'#E3E5E8');ring(b[0],b[1],5.5,'#8E9299',1,1);for(var k=0;k<3;k++)dot(b[0]-2+k*2,b[1]+(k%2)*2-1,.8,'#8E9299')});
 box(610,160,90,56,'Pump','#F7F8F8');pipe(10,530,188,611,188);var fa=t*8;for(var f=0;f<3;f++){var an=fa+f*2.09;line(655,188,655+Math.cos(an)*20,188+Math.sin(an)*20,'#2447C6',3)}
 var cap=s==2;bar(296,158,10,60,cap?'#111111':'#fff');bar(526,158,10,60,cap?'#111111':'#fff');if(cap){tx('cap',301,144,'#111111',10);tx('cap',531,144,'#111111',10)}
 var cnt=[0,0,0];
 M.forEach(function(m){var tau=((t-m.ts)%L+L)%L,r=TY[m.ty][1],c=TY[m.ty][2];if(cap&&tau<L-0)tau=Math.min(tau,tau);
  var tF=2.6+(m.sx-300)/70;if(m.stick){if(tau<tF){var u=tau/tF,px=lp(30,m.sx,u),py=lp(m.y,m.sy,sm(Math.max(0,(px-300)/(m.sx-300))));dot(px,py,r,c)}else{dot(m.sx+Math.sin(t*5+m.ph)*1,m.sy+Math.cos(t*4+m.ph)*1,r,c);ring(m.sx,m.sy,r+3,c,.4,1)}}
  else{var px2=lp(30,620,tau/8),py2=lp(m.y,188,tau/8);if(tau<8)dot(px2,py2,r,c,tau>6?1-(tau-6)/2:1)}
 });
 [0,1,2].forEach(function(k){dot(40+k*0,0,0,'#fff')});var lx=20;TY.forEach(function(q){dot(lx,40,4,q[2]);tx(q[0],lx+8,44,'#55585E',10,'left');lx+=q[0].length*6.4+30});
 tx('sampled volume',655,120,'#55585E',10);tx((((t%L)/L)*3).toFixed(1)+' L',655,142,'#2B2D31',18,'center',700);
 spot(REG[s]);return s}
return {L:L,name:'Tenax sorbent tubes (VOC sampling)',caps:caps,seg:7.34,draw:draw}})();

// ---------- 6. TD-GC-MS ----------
var GC=(function(){var L=30,rn=rng(41),M=[],i;var T=[['isoprene',3.2,'#047857',5,17],['toluene',4.2,'#10B981',9,21],['a-pinene',5,'#7C97F5',13,25]];
for(i=0;i<24;i++){var c=i%3;M.push({c:c,r:.8+rn()*4,jit:rn()*.8,bx:50+rn()*120,by:78+rn()*24,ph:rn()*6})}
var COIL=[[270,100],[550,100],[550,130],[270,130],[270,160],[550,160],[550,190],[270,190],[270,220],[550,220],[550,250],[300,250]];
function col(f){f=cl(f);var tot=0,ls=[];for(var k=1;k<COIL.length;k++){var d=Math.hypot(COIL[k][0]-COIL[k-1][0],COIL[k][1]-COIL[k-1][1]);ls.push(d);tot+=d}var q=f*tot;for(k=0;k<ls.length;k++){if(q<=ls[k]){var u=q/ls[k];return [lp(COIL[k][0],COIL[k+1][0],u),lp(COIL[k][1],COIL[k+1][1],u)]}q-=ls[k]}return COIL[COIL.length-1]}
var caps=['Thermal desorption: the sampled tube is heated and a carrier gas (helium) sweeps the released VOCs out.','They are caught and focused in a small cold trap, then heated very quickly so all arrive at the column as one sharp pulse.','Gas chromatography: inside a long heated capillary column each compound moves at its own speed, so the mixture separates in time.','Mass spectrometry: electrons (70 eV) break each molecule into fragments. A quadrupole filters fragments by mass, and a detector counts them.','The chromatogram plots signal against time. Each peak is a compound, identified by its retention time and its fragment pattern.'];
var REG=[[32,30,170,100],[196,62,52,60],[246,66,325,226],[571,66,218,226],[30,302,745,134]];
function draw(t){var s=Math.floor(t/6)%5;
 box(40,60,150,44,'Thermal desorption tube','#F7F8F8',22);bar(205,84,34,30,'#fff');x.strokeStyle=INK;x.lineWidth=1.5;x.stroke();tx('cold trap',222,76,'#55585E',10);
 var heat=t<6?1:0;x.strokeStyle=INK;x.lineWidth=1.6;x.beginPath();for(var w_=0;w_<11;w_++)x.ellipse(58+w_*11.5,82,4,26,0,Math.PI*1.5,Math.PI*.5,true),x.moveTo(58+(w_+1)*11.5,56);x.stroke();if(heat)for(w_=0;w_<5;w_++){x.lineWidth=1.2;x.beginPath();for(var hy=0;hy<=14;hy++)x.lineTo(62+w_*27+Math.sin(hy*.7+t*7)*2.5,50-hy);x.stroke()}
 box(255,76,310,190,'GC oven (temperature ramp)','#F7F8F8');pipe(7,300,250,581,250);pipe.apply(null,[7,239,100].concat([].concat.apply([],COIL)));pipe(7,189,99,206,99);
 box(580,76,200,190,'Mass spectrometer','#F7F8F8');tx('ion source',620,96,'#55585E',10);tx('quadrupole',700,96,'#55585E',10);tx('detector',755,222,'#55585E',10);
 line(600,180,640,180,'rgba(17,17,17,.6)',2,[3,3]);tx('e⁻ beam',620,206,'#111111',9);for(var q=0;q<4;q++){bar(660,150+q*15,90,5,q%2?'#A3A6AC':'#C9CBCF')}bar(760,155,12,50,'#111111');
 var ch=[0,0,0];
 M.forEach(function(m){var cp=T[m.c],tr=1.0+m.jit*3.5,r=cp[1],c=cp[2],px,py,al=1;
  if(t<tr){px=m.bx+Math.sin(t*5+m.ph)*2;py=m.by+Math.cos(t*4+m.ph)*2;dot(px,py,r,c)}
  else if(t<7.2){var u=cl((t-tr)/(7-tr));px=lp(m.bx,222,u)+Math.sin(t*5+m.ph)*(1-u)*3;py=lp(m.by,99,u);dot(px,py,r,c)}
  else if(t<12+m.jit){px=222+Math.sin(t*9+m.ph)*3;py=99+Math.cos(t*8+m.ph)*3;dot(px,py,r,c)}
  else{var f=(t-12-m.jit)/cp[3];if(f<1){var p=col(f);dot(p[0],p[1],r,c)}else{var u2=cl((f-1)*cp[3]/1.6);if(u2<1){px=lp(300,620,u2);py=lp(250,180,u2);dot(px,py,r,c)}
   else{var tf=(f-1)*cp[3]-1.6;if(tf<.5){ for(var a=0;a<7;a++){var an=a*.9+m.ph,rd=tf*55;dot(620+Math.cos(an)*rd,180+Math.sin(an)*rd*.6,1.6,c,1-tf*2)}}else if(tf<1.6){var uu=(tf-.5)/1.1;dot(lp(640,760,uu),lp(180,178+m.c*6-6,uu),1.7,c,1)}}}}
 });
 // chromatogram
 var X0=50,X1=760,Y0=420,t0=12,t1=30;tx('chromatogram (signal vs retention time)',X0,318,'#55585E',11,'left',600);line(X0,Y0,X1,Y0,'#55585E',1.2);var nowx=lp(X0,X1,cl((t-t0)/(t1-t0)));
 x.beginPath();x.strokeStyle=INK;x.lineWidth=2;var first=true;for(var xx=X0;xx<=Math.min(nowx,X1);xx+=2){var tt=lp(t0,t1,(xx-X0)/(X1-X0)),v=2;T.forEach(function(p){v+=70*Math.exp(-Math.pow(tt-p[4]-0.8,2)/(2*.35*.35))*(p[0]=='toluene'?.8:p[0]=='a-pinene'?1:.6)});var yy=Y0-v;first?x.moveTo(xx,yy):x.lineTo(xx,yy);first=false}x.stroke();
 T.forEach(function(p){var px=lp(X0,X1,(p[4]+.8-t0)/(t1-t0));if(px<nowx-6)tx(p[0],px,Y0-84,p[2],10,'center',600)});if(t>=t0)dot(nowx,Y0,3,'#111111');tx('time',X1,Y0+14,'#55585E',9,'right');
 spot(REG[s]);return s}
return {L:L,name:'TD-GC-MS (VOC analysis)',caps:caps,seg:6,draw:draw}})();

export const RF={
kul:['Kulmala et al. (2004), J. Aerosol Sci. 35:143','https://doi.org/10.1016/j.jaerosci.2003.10.003'],
kirk:['Kirkby et al. (2011), Nature 476:429 (CLOUD)','https://doi.org/10.1038/nature10343'],
jok:['Jokinen et al. (2012), Atmos. Chem. Phys. 12:4117 (CI-APi-TOF)','https://doi.org/10.5194/acp-12-4117-2012'],
eis:['Eisele and Tanner (1993), J. Geophys. Res. 98:9001','https://doi.org/10.1029/93JD00031'],
bia:['Bianchi et al. (2019), Chem. Rev. 119:3472 (HOMs)','https://doi.org/10.1021/acs.chemrev.8b00395'],
sip:['Sipila et al. (2016), Nature 537:532 (iodic acid)','https://doi.org/10.1038/nature19314'],
jun:['Junninen et al. (2010), Atmos. Meas. Tech. 3:1039 (APi-TOF)','https://doi.org/10.5194/amt-3-1039-2010'],
wf:['Wang and Flagan (1990), Aerosol Sci. Technol. 13:230 (SMPS)','https://doi.org/10.1080/02786829008959441'],
wie:['Wiedensohler (1988), J. Aerosol Sci. 19:387 (bipolar charging)','https://doi.org/10.1016/0021-8502(88)90278-9'],
mir:['Mirme and Mirme (2013), Atmos. Meas. Tech. 6:1061 (NAIS)','https://doi.org/10.5194/amt-6-1061-2013'],
tsi:['TSI Inc., DustTrak operation manual (light-scattering photometry)',''],
woo:['Woolfenden (2010), J. Chromatogr. A 1217:2674 (sorbent sampling)','https://doi.org/10.1016/j.chroma.2009.12.042'],
hof:['Hoffmann and Stroobant, Mass Spectrometry: Principles and Applications (book)',''],
koh:['Kohler (1936), Trans. Faraday Soc. 32:1152','https://doi.org/10.1039/TF9363201152'],
sei:['Seinfeld and Pandis, Atmospheric Chemistry and Physics, 3rd ed. (book)',''],
alb:['Albrecht (1989), Science 245:1227','https://doi.org/10.1126/science.245.4923.1227'],
ros:['Rosenfeld et al. (2008), Science 321:1309','https://doi.org/10.1126/science.1160606'],
twm:['Twomey (1977), J. Atmos. Sci. 34:1149','https://doi.org/10.1175/1520-0469(1977)034%3C1149:TIOPOT%3E2.0.CO;2'],
ar6:['Forster et al. (2021), IPCC AR6 WG1 Ch. 7','https://doi.org/10.1017/9781009157896.009'],
gor:['Gordon et al. (2017), J. Geophys. Res. Atmos. 122:8739','https://doi.org/10.1002/2017JD026844'],
mer:['Merikanto et al. (2009), Atmos. Chem. Phys. 9:8601','https://doi.org/10.5194/acp-9-8601-2009']};
// a: 0 to 1 fades the outline in. bright: no shading lines.
function cloud(cx,cy,w,h,a,bright){if(a<=0)return;var n=7,v=Math.round(255*(1-cl(a)));[1,0].forEach(function(edge){for(var i=0;i<n;i++){var u=i/(n-1);x.beginPath();x.ellipse(cx-w/2+u*w,cy+Math.sin(u*3.14)*-h*.18,h*(.42+.2*Math.sin(u*3.14)),h*(.36+.22*Math.sin(u*3.14)),0,0,7);if(edge){x.strokeStyle='rgb('+v+','+v+','+v+')';x.lineWidth=4.4;x.stroke()}else{x.fillStyle=PAPER;x.fill()}}});
 if(!bright){x.strokeStyle='rgb('+v+','+v+','+v+')';x.lineWidth=.9;x.beginPath();[[-.5,.55,.27],[-.36,.56,.2],[-.05,.58,.13],[.2,.6,.06]].forEach(function(q){x.moveTo(cx+q[0]*w,cy+q[2]*h);x.lineTo(cx+q[1]*w,cy+q[2]*h)});x.stroke()}}
// ---- A: seeds of clouds
var SA=(function(){var L=24,rn=rng(5),AE=[],VP=[],i;for(i=0;i<22;i++)AE.push({x:100+rn()*470,y:90+rn()*250,r:2+rn()*3.2,ph:rn()*6});for(i=0;i<90;i++)VP.push({x:90+rn()*490,y:80+rn()*260,ph:rn()*6,a:Math.floor(rn()*22)});
var caps=['Air rises and cools, so its relative humidity climbs. Water vapour is present, but single molecules do not stick to each other.','With aerosols: once humidity is only a little above 100%, vapour condenses on the particles. Each one becomes a cloud droplet, and together they make a cloud.','Clean air: no particles, so no surfaces to condense on. Water would need several hundred percent humidity to form droplets by itself.','No aerosols, no cloud. Particles are the seeds of every cloud, which is why what they are made of, and how many there are, matters for climate.'];
function draw(t){var s=Math.floor(t/6)%4,m=t>=12?1:0,lc=t%12,rh=m?85+lc*24:lp(85,103,sm(lc/8));
 box(60,50,540,310,null,'#F7F8F8');bar(620,60,36,290,'#fff');x.strokeStyle=INK;x.lineWidth=1.5;x.stroke();
 var gh=Math.min(1,(rh-80)/320)*286;bar(622,62+286-gh,32,gh,'#2447C6');tx('humidity',638,376,'#55585E',10);tx(Math.round(rh)+'%',638,46,'#2B2D31',12,'center',700);
 var y100=62+286-(100-80)/320*286;line(612,y100,664,y100,'#2447C6',1.5,[4,3]);tx('100%: cloud',669,y100+4,'#2447C6',9,'left');var y300=62+286-(300-80)/320*286;line(612,y300,664,y300,'#111111',1.5,[4,3]);tx('~300%+ w/o seeds',669,y300+4,'#111111',9,'left');
 rr(34,70,16,0,0);arrow(30,300,30,120,'#55585E');tx('rising,',30,318,'#55585E',10);tx('cooling',30,331,'#55585E',10);tx('air',30,344,'#55585E',10);
 bar(300,18,200,24,'#111111');tx(m?'CLEAN AIR: NO AEROSOLS':'AIR WITH AEROSOLS',400,35,'#fff',11,'center',600);
 var grow=m?0:sm((lc-5.5)/6);if(!m&&lc>7)cloud(330,236,330,240,sm((lc-7)/4));
 if(!m)AE.forEach(function(a){var px=a.x+Math.sin(t+a.ph)*3,py=a.y+Math.cos(t*.8+a.ph)*3,r=a.r+grow*(6+a.r);if(grow>0){dot(px,py,r,'rgba(36,71,198,.22)');ring(px,py,r,'#2447C6',.8,1.2)}dot(px,py,a.r,'#111111')});
 VP.forEach(function(v,k){var u=m?0:sm((lc-5.5-(k%9)*.2)/2.8),A=AE[v.a],px=lp(v.x+Math.sin(t*1.4+v.ph)*8,A.x,u),py=lp(v.y+Math.cos(t*1.2+v.ph)*8,A.y,u);if(m||u<.98)dot(px,py,2,'#7C97F5',m?.8:1-u*.3)});
 if(m&&lc>7){tx('still just vapour: no droplets',330,200,'#111111',13,'center',600)}
 return s}
return{L:L,name:'Aerosols are the seeds of clouds',caps:caps,seg:6,draw:draw,cit:[['sei'],['koh','sei'],['koh','sei'],['koh','ar6']]}})();
// ---- B: rain or no rain
var SB=(function(){var L=24,rn=rng(8),D=[],P=[],i;for(i=0;i<8;i++)D.push({x:110+rn()*160,y:90+rn()*60,ph:rn()*12,sx:rn()*2});for(i=0;i<46;i++)P.push({x:440+rn()*210,y:85+rn()*70,ph:rn()*6});
var caps=['Same cloud water, two different skies. On the left the air is clean, on the right it is full of aerosols.','Clean air: few seeds, so droplets grow big. They collide, merge and become heavy enough to fall as rain.','Polluted air: the same water is shared among many more seeds, so droplets stay tiny and do not fall.','Result: more aerosols can suppress rain and make clouds last longer. Aerosols change when and where it rains.'];
function draw(t){var s=Math.floor(t/6)%4;
 box(40,50,350,310,null,'#F7F8F8');box(410,50,350,310,null,'#F7F8F8');tx('clean air: few seeds',215,40,'#2447C6',12,'center',600);tx('polluted air: many seeds',585,40,'#111111',12,'center',600);
 cloud(215,124,250,82,1);cloud(585,124,250,82,1);bar(60,338,310,8,'#D5D7DA');bar(430,338,310,8,'#D5D7DA');tx('ground',84,357,'#55585E',9);
 D.forEach(function(d){var u=(((t+d.ph)%12)/12);if(u<.55){var r=4+u/.55*7,px=d.x+Math.sin(t*.9+d.sx)*10,py=d.y+Math.cos(t*.7+d.sx)*6;dot(px,py,r,'rgba(36,71,198,.45)');ring(px,py,r,'#2447C6',.9,1.2);if(u>.2&&u<.3)ring(px,py,r+8*(u-.2)*10,'#2447C6',1-(u-.2)*10,1.2)}
  else{var f=(u-.55)/.45,px2=d.x+Math.sin(d.sx)*10,py2=lp(140,336,f*f);line(px2,py2-12*f,px2,py2,'rgba(36,71,198,.5)',2);dot(px2,py2,8,'rgba(36,71,198,.55)',1-Math.max(0,f-.9)*10)}});
 P.forEach(function(p){var px=p.x+Math.sin(t*1.2+p.ph)*7,py=p.y+Math.cos(t*1.1+p.ph)*5;dot(px,py,3,'rgba(36,71,198,.5)');ring(px,py,3,'#2447C6',.7,1)});
 tx('big drops merge and fall',215,378,'#2447C6',11,'center',600);tx('no rain: droplets too small',585,378,'#111111',11,'center',600);
 if(s==1)spot([32,24,366,364]);if(s==2)spot([402,24,366,364]);return s}
return{L:L,name:'Rain or no rain',caps:caps,seg:6,draw:draw,cit:[['alb','ros'],['alb','sei'],['alb','ros'],['alb','ros']]}})();
// ---- C: brighter clouds
var SC=(function(){var L=20,caps=['Sunlight arrives. Clouds decide how much of it reaches the surface and how much bounces straight back to space.','A cloud with few, larger droplets reflects part of the sunlight.','Same amount of water, but shared among many more tiny droplets, gives more total surface: a brighter cloud that reflects more (the Twomey effect).','Net result: aerosols make brighter clouds and cool the planet. The IPCC estimates the total aerosol effect at about -1.3 W/m2 (range -2.0 to -0.6), still the largest uncertainty in the energy budget.'];
function ray(cx,k,frac,t,idx){var per=3,u=((t/per+idx*.17+k*.13)%1),sx=cx-90+k*30,top=140;var refl=(k%10)/10<frac;
 if(u<.4){var f=u/.4;dot(sx-60+ f*60 + (0),lp(40,top,f),2.6,'#111111')}else if(refl){var f2=(u-.4)/.6;dot(sx+f2*80,lp(top,30,f2),2.6,'#111111',1-f2*.6)}else{var f3=(u-.4)/.6;dot(sx,lp(top+50,370,f3),2.6,'#111111',.9-f3*.4)}}
function draw(t){var s=Math.floor(t/5)%4;
 box(40,20,720,360,null,'#FFFFFF');bar(40,370,720,10,'#D5D7DA');tx('surface',70,392,'#55585E',10);tx('to space',390,14,'#55585E',10);
 dot(84,60,14,'#7A7E86');for(var a=0;a<10;a++){var an=a*.63+t*.5;line(84+Math.cos(an)*20,60+Math.sin(an)*20,84+Math.cos(an)*28,60+Math.sin(an)*28,'#10B981',2)}
 cloud(220,175,200,70,1);cloud(580,175,200,70,1,true);
 var gd=[0,1,2,3,4,5].map(function(k){return k});
 for(var k=0;k<8;k++){ray(220,k,.3,t,k);ray(580,k,.7,t,k)}
 for(var q=0;q<5;q++){dot(150+q*35,185+(q%2)*6,6,'rgba(36,71,198,.35)');ring(150+q*35,185+(q%2)*6,6,'#2447C6',.8,1.2)}
 for(var q2=0;q2<22;q2++){dot(500+(q2%11)*16.5,174+Math.floor(q2/11)*14+(q2%2)*3,3,'rgba(36,71,198,.4)');ring(500+(q2%11)*16.5,174+Math.floor(q2/11)*14+(q2%2)*3,3,'#2447C6',.7,1)}
 tx('clean: few large droplets',220,250,'#2447C6',11,'center',600);tx('polluted: many small droplets',580,250,'#111111',11,'center',600);
 tx('more sunlight reaches the ground',220,355,'#55585E',10);tx('less sunlight reaches the ground',580,355,'#55585E',10);
 if(s==1)spot([82,108,276,156]);if(s==2)spot([442,108,276,156]);if(s==3){bar(310,44,180,46,'rgba(255,255,255,.9)');tx('net cooling',400,73,'#2447C6',16,'center',700)}return s}
return{L:L,name:'Brighter clouds cool the planet',caps:caps,seg:5,draw:draw,cit:[['ar6'],['twm','sei'],['twm','sei'],['twm','ar6']]}})();
// ---- D: energy budget
var SD=(function(){var L=20,caps=['Earth warms when it absorbs more energy than it radiates. Scientists express changes as radiative forcing in watts per square metre.','Greenhouse gases trap heat. Since 1750 they have added roughly +3.3 W/m2.','Aerosols push the other way. Their net effect, through reflecting light and brightening clouds, is about -1.3 W/m2 (range -2.0 to -0.6).','Aerosols therefore hide part of the warming, and cleaner air would unmask it. Their uncertainty is the largest in the budget, which is why measuring how they form matters.'];
function draw(t){var s=Math.floor(t/5)%4,Y0=250,k=38;box(40,40,720,370,null,'#FFFFFF');line(100,Y0,740,Y0,'#55585E',1.5);tx('0',90,Y0+4,'#55585E',10,'right');tx('warming',110,70,'#111111',11,'left',600);tx('cooling',110,Y0+130,'#2447C6',11,'left',600);
 var g=sm(t/4)*3.32,a=sm((t-5)/4)*1.3,n=sm((t-10)/4);
 bar(160,Y0-g*k,100,g*k,'#111111');if(t>3)tx('greenhouse gases +3.3',210,Y0-g*k-8,'#111111',12,'center',600);
 bar(330,Y0,100,a*k,'#2447C6');if(t>8){tx('aerosols -1.3',438,Y0+a*k*.6,'#2447C6',12,'left',600);var wy1=Y0+2.0*k*sm((t-8)/2),wy0=Y0+.6*k*sm((t-8)/2);line(380,wy0,380,wy1,'#2B2D31',2);line(372,wy0,388,wy0,'#2B2D31',2);line(372,wy1,388,wy1,'#2B2D31',2)}
 var net=3.32-1.3;bar(500,Y0-net*k*n,100,net*k*n,'rgba(4,120,87,.8)');if(n>.5)tx('net of the two ≈ +2.0',550,Y0-net*k*n-8,'#2B2D31',12,'center',600);
 if(t>12){bar(600,330,150,60,'#fff');x.strokeStyle=INK;x.stroke();tx('error bar = uncertainty',675,356,'#55585E',10);tx('(other forcings omitted)',675,374,'#55585E',10)}
 return s}
return{L:L,name:'The energy budget: warming versus cooling',caps:caps,seg:5,draw:draw,cit:[['ar6'],['ar6'],['ar6','twm'],['ar6']]}})();
// ---- E: where seeds come from
var SE=(function(){var L=24,rn=rng(21),P=[],i;for(i=0;i<22;i++)P.push({ts:i*(12/22),y:150+rn()*90,ph:rn()*6});
var caps=['Many cloud seeds are not blown in: they are born in the air. Vapours such as sulfuric acid, iodic acid and oxidised organics stick together into molecular clusters, which my CI-APi-TOF measures.','Clusters grow by condensation of more vapour, from about 1 nm towards 10 nm.','A fraction survives to 50 to 100 nm. Particles that big can act as cloud seeds. One global model study found roughly half of cloud seeds at low supersaturation come from this process.','Over the polluted Indo-Gangetic Plain which vapours drive this, and how, is poorly known. That is the gap my research addresses.'];
var REG=[[40,100,150,190],[190,100,200,190],[390,100,170,190],[570,40,210,230]];
function draw(t){var s=Math.floor(t/6)%4;box(30,70,540,260,null,'#FFFFFF');line(60,300,540,300,'#55585E',1.5);
 [[60,'1 nm'],[220,'3 nm'],[380,'10 nm'],[540,'100 nm']].forEach(function(q){line(q[0],300,q[0],306,'#55585E',1.2);tx(q[1],q[0],318,'#55585E',10)});tx('particle size',300,347,'#55585E',10);
 tx('vapours',100,92,'#55585E',11,'center',600);tx('clusters',230,92,'#55585E',11,'center',600);tx('growth',380,92,'#55585E',11,'center',600);tx('cloud seeds',500,92,'#55585E',11,'center',600);
 cloud(672,120,120,80,.9);tx('cloud',672,230,'#55585E',11);
 P.forEach(function(p,j){var tau=((t-p.ts)%12+12)%12,col=['#111111','#7C97F5','#047857','#55585E'][j%4];
  if(tau<10){var u=tau/10,px=lp(70,520,u),py=p.y+Math.sin(t+p.ph)*10*(1-u*.3),r=2+Math.pow(u,1.6)*12;if(u<.25){dot(px+6,py,2,col);dot(px-6,py+4,2,col)}dot(px,py,r,r>6?'#7A7E86':col);if(u>.85)ring(px,py,r+3,'#2447C6',.7,1.2)}
  else{var f=(tau-10)/2,px2=lp(520,630+(j%5)*8,sm(f)),py2=lp(p.y,98+(j%4)*14,sm(f));dot(px2,py2,14-4*f,'rgba(36,71,198,.35)');ring(px2,py2,14-4*f,'#2447C6',.9,1.4)}});
 spot(REG[s]);return s}
return{L:L,name:'Where cloud seeds come from',caps:caps,seg:6,draw:draw,cit:[['kul','jok','kirk'],['kul','bia'],['gor','mer','kul'],['gor','sip']]}})();
CI.cit=[['kul','kirk'],['kul','kirk'],['jok'],['eis','jok','bia','sip'],['jun'],['jun','jok']];SM.cit=[['wf'],['wie','wf'],['wf'],['wf']];NA.cit=[['mir'],['mir'],['mir'],['mir']];DT.cit=[['tsi'],['tsi'],['tsi']];TN.cit=[['woo'],['woo'],['woo']];GC.cit=[['woo','hof'],['woo'],['hof'],['hof'],['hof']];
export const INSTRUMENT_ANIMATIONS = [CI, SM, NA, DT, TN, GC];
export const SIGNIFICANCE_ANIMATIONS = [SA, SB, SC, SD, SE];
