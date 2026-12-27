import { WD } from './world.js';
import { INDIA } from './india.js';
import { sketch } from './sketch.js';

// Interactive globe: drag, inertia, pinch and wheel zoom, tap a pin. onSelect gets { title, text, photos } or null.
export function mountGlobe(c,onSelect){var x=sketch(c.getContext('2d')),S,dpr=Math.min(devicePixelRatio||1,2),R=Math.PI/180;
var V={356:1,246:1,276:1,233:1,792:1};// visited countries by ISO numeric id (India, Finland, Germany, Estonia, Turkey)
// kind: h=home/work, s=state/region visited, t=trek (shown when zoomed in). photos:[{u:url,t:title}] only approved public ones
var P=[["Delhi-NCR, India",28.6,77.2,"Home base. IIT Delhi MSR 2024-2026 and the measurement site.","h",[]],
["Helsinki, Finland",60.17,24.94,"Doctoral research at INAR, University of Helsinki (since September 2026).","h",[]],
["Hyytiälä, Finland",61.85,24.29,"SMEAR III station. MION-CIMS training.","h",[]],
["Rajasthan, India",26.9,74.2,"Travelled here. Region level.","s",[]],
["Madhya Pradesh, India",23.5,78.0,"Travelled here. Region level.","s",[]],
["Maharashtra, India",19.7,75.7,"Travelled here. Region level.","s",[]],
["Uttar Pradesh, India",26.8,80.9,"Travelled here. Region level.","s",[]],
["Uttarakhand Himalaya, India",30.1,79.4,"Trekking region. Zoom in to see treks.","s",[]],
["Brahmatal trek",30.04,79.63,"Winter trek, Uttarakhand. Approximate position.","t",[]],
["Frankfurt, Germany",50.11,8.68,"Visited in December 2026.","s",[]],
["Tallinn, Estonia",59.44,24.75,"Visited in October 2025.","s",[]],
["Istanbul, Turkey",41.26,28.75,"On the way between India and Europe.","s",[]],
["Tampere, Finland",61.5,23.78,"ACCC-FASN 2026 conference.","s",[]],
["Agra, India",27.17,78.04,"Visited in November 2025.","s",[]],
["Jaipur, India",26.95,75.83,"National Conference on e-Governance, July 2026.","s",[]],
["Chanderi, India",24.71,78.11,"Visited in December 2025.","s",[]]];
var A=[[0,1],[1,2],[0,7],[0,3],[0,4],[0,5],[0,6]];
var rot=[-54,30],home=true,k=1,vel=0,drag=false,sel=-1,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,ptr={},pd=0,moved=0;
var low=null,hi=null,fetching=false,onscr=true;var raf=0,ac=new AbortController(),sig=ac.signal,armed=false;var io=new IntersectionObserver(function(e){onscr=e[0].isIntersecting});io.observe(c);
function rs(){S=c.clientWidth;c.width=S*dpr;c.height=S*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
function pr(lo,la){var l=(lo+rot[0])*R,p=la*R,cp=Math.cos(p),X=cp*Math.sin(l),Y=Math.sin(p),Z=cp*Math.cos(l),a=rot[1]*R,y2=Y*Math.cos(a)-Z*Math.sin(a),z2=Y*Math.sin(a)+Z*Math.cos(a),r=S*.45*k;return [S/2+r*X,S/2-r*y2,z2,X,y2]}
function limb(p){var m=Math.hypot(p[3],p[4])||1,r=S*.45*k;return [S/2+r*p[3]/m,S/2-r*p[4]/m]}
// Rings wholly on the far side are skipped: squashed onto the limb they would fill the whole disc.
function front(ring){for(var i=0;i<ring.length;i++)if(pr(ring[i][0],ring[i][1])[2]>0)return true;return false}
function ringPath(ring,fill){var first=true,prevFront=false;for(var i=0;i<ring.length;i++){var p=pr(ring[i][0],ring[i][1]),f=p[2]>0;
if(fill){var q=f?p:limb(p);first?x.moveTo(q[0],q[1]):x.lineTo(q[0],q[1]);first=false}
else{if(f){prevFront?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}prevFront=f}}}
function topo(tj,name){var o=tj.objects[name],tr=tj.transform,arcs=tj.arcs.map(function(a){var xx=0,yy=0;return a.map(function(p){xx+=p[0];yy+=p[1];return [xx*tr.scale[0]+tr.translate[0],yy*tr.scale[1]+tr.translate[1]]})});
function ar(i){return i<0?arcs[~i].slice().reverse():arcs[i]}var out=[];
function poly(id,p){var rs=p.map(function(r){var q=[];r.forEach(function(i){q=q.concat(ar(i))});return q});out.push({id:+id,rings:rs})}
o.geometries.forEach(function(g){if(g.type=='Polygon')poly(g.id,g.arcs);else if(g.type=='MultiPolygon')g.arcs.forEach(function(p){poly(g.id,p)})});return out}
function load(u,n,cb){fetch(u).then(function(r){return r.json()}).then(function(j){cb(topo(j,n))}).catch(function(){})}
(function(){var o=[];WD.split('\n').forEach(function(l){var i=l.indexOf(':'),id=l.slice(0,i),rs=l.slice(i+1).split('|').map(function(r){var x=0,y=0;return r.split(' ').map(function(t){var a=t.split('.');x+=parseInt(a[0],36);y+=parseInt(a[1],36);return [x/3,y/3]})});o.push({id:id=='x'?-1:+id,rings:rs})});low=o})();
function gc(a,b,n){var o=[],p1=a[1]*R,l1=a[2]*R,p2=b[1]*R,l2=b[2]*R,d=Math.acos(Math.min(1,Math.sin(p1)*Math.sin(p2)+Math.cos(p1)*Math.cos(p2)*Math.cos(l2-l1)));
for(var i=0;i<=n;i++){var f=i/n,A_=Math.sin((1-f)*d)/Math.sin(d),B=Math.sin(f*d)/Math.sin(d),X=A_*Math.cos(p1)*Math.cos(l1)+B*Math.cos(p2)*Math.cos(l2),Y=A_*Math.cos(p1)*Math.sin(l1)+B*Math.cos(p2)*Math.sin(l2),Z=A_*Math.sin(p1)+B*Math.sin(p2);o.push([Math.atan2(Y,X)/R,Math.atan2(Z,Math.sqrt(X*X+Y*Y))/R])}return o}
function label(s,px,py){x.font='600 12px "YA Hand","Roboto Mono",monospace';x.textAlign='left';x.lineWidth=4;x.lineJoin='round';x.strokeStyle='#fff';x.strokeText(s,px,py);x.fillStyle='#111';x.fillText(s,px,py)}
function draw(t){x.clearRect(0,0,S,S);var r=S*.45*k,cx=S/2;
x.fillStyle='#fff';x.beginPath();x.arc(cx,cx,r,0,7);x.fill();
x.save();x.beginPath();x.arc(cx,cx,r,0,7);x.clip();
x.strokeStyle='#E3E5E8';x.lineWidth=.7;function grid(pts){var on=false;x.beginPath();pts.forEach(function(q){var p=pr(q[0],q[1]);if(p[2]>0){on?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]);on=true}else on=false});x.stroke()}
for(var la=-60;la<=60;la+=20){var a1=[];for(var lo=-180;lo<=180;lo+=5)a1.push([lo,la]);grid(a1)}for(var l2=-180;l2<180;l2+=20){var a2=[];for(var b2=-80;b2<=80;b2+=5)a2.push([l2,b2]);grid(a2)}
var D=(k>1.5&&hi)?hi:low;
D.forEach(function(c_){x.fillStyle=V[c_.id]&&c_.id!=356?'#047857':'#D5D7DA';x.beginPath();c_.rings.forEach(function(rg){if(front(rg)){ringPath(rg,true);x.closePath()}});x.fill('evenodd')});
x.strokeStyle='#fff';x.lineWidth=k>3?1.1:.7;D.forEach(function(c_){if(c_.id==356)return;x.beginPath();c_.rings.forEach(function(rg){ringPath(rg,false)});x.stroke()});
// India goes on top of its neighbours, from its own complete outline.
x.fillStyle='#047857';x.beginPath();INDIA.forEach(function(rg){if(front(rg)){ringPath(rg,true);x.closePath()}});x.fill();x.beginPath();INDIA.forEach(function(rg){ringPath(rg,false)});x.stroke();
x.restore();x.strokeStyle='#111';x.lineWidth=1.4;x.beginPath();x.arc(cx,cx,r,0,7);x.stroke();
A.forEach(function(e,n){var pts=gc(P[e[0]],P[e[1]],40),main=n<2;x.strokeStyle='#2447C6';x.lineWidth=main?2.4:1.1;x.setLineDash(main?[]:[4,5]);x.lineDashOffset=reduce?0:-t/60;x.beginPath();var on=false;pts.forEach(function(q){var p=pr(q[0],q[1]);if(p[2]>0){on?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]);on=true}else on=false});x.stroke();x.setLineDash([])});
P.forEach(function(q,i){var p=pr(q[2],q[1]);q.px=p;if(p[2]<=0)return;if(q[4]=='t'&&k<3.2)return;if(i==7&&k>=3.2)return;
var kk=reduce?0:(t/900+i*.3)%1,sz=q[4]=='h'?5.5:4;if(q[4]=='h'){x.strokeStyle='rgba(36,71,198,'+(.6*(1-kk))+')';x.lineWidth=1.5;x.beginPath();x.arc(p[0],p[1],sz+kk*14,0,7);x.stroke()}
x.fillStyle=i==sel?'#111':'#2447C6';x.beginPath();x.arc(p[0],p[1],i==sel?7:sz,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=1.5;x.stroke();
if(k>=1.8||i==sel||i<2){var nm=q[0].split(',')[0];x.font='600 12px "YA Hand","Roboto Mono",monospace';label(nm,i==3?p[0]-11-x.measureText(nm).width:p[0]+11,p[1]+(i==2?-6:4))}})}
// The frame must not crop India: if any part of it is in view, turn the globe until all of it fits.
// Zooming before the reader has moved the globe goes to India.
var EDGE=[[82.5,22],[74.7,37.1],[80.3,35.5],[97.4,28],[68.1,23.7],[77.5,8],[93.9,6.7]];
function keepIndiaWhole(){if(k<=1.05)return;var pts=[];INDIA[0].forEach(function(q){pts.push(pr(q[0],q[1]))});EDGE.forEach(function(q){pts.push(pr(q[0],q[1]))});
var inFrame=function(m){return function(p){return p[2]>0&&p[0]>m&&p[0]<S-m&&p[1]>m&&p[1]<S-m}};
if(pts.every(inFrame(8))||!home&&!pts.some(inFrame(0)))return;vel=0;var d=((-82.5-rot[0]+540)%360+360)%360-180,q=reduce?1:.08;rot[0]+=d*q;rot[1]+=(21.5-rot[1])*q}
function loop(t){if(!drag){keepIndiaWhole();if(Math.abs(vel)>.01){rot[0]+=vel;vel*=.95}else if(!reduce&&home&&k<1.6)rot[0]=-54+14*Math.sin(t/7000)}
if(k>1.5&&!hi&&!fetching){fetching=true;load('assets/data/countries-50m.json','countries',function(d){hi=d})}
if(onscr)draw(t);raf=requestAnimationFrame(loop)}
function zoom(f){k=Math.max(1,Math.min(3.7,k*f))}
// Wheel zoom only after the reader clicks the globe (or pinches), so the page still scrolls over it.
c.addEventListener('pointerleave',function(){armed=false},{signal:sig});
c.addEventListener('wheel',function(e){if(!armed&&!e.ctrlKey)return;e.preventDefault();zoom(e.deltaY<0?1.15:1/1.15)},{passive:false,signal:sig});
c.addEventListener('pointerdown',function(e){ptr[e.pointerId]=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId);drag=true;armed=true;home=false;moved=0;var ids=Object.keys(ptr);if(ids.length==2){var a=ptr[ids[0]],b=ptr[ids[1]];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}},{signal:sig});
c.addEventListener('pointermove',function(e){if(!ptr[e.pointerId])return;var o=ptr[e.pointerId],dx=e.clientX-o[0],dy=e.clientY-o[1];ptr[e.pointerId]=[e.clientX,e.clientY];var ids=Object.keys(ptr);
if(ids.length==2){var a=ptr[ids[0]],b=ptr[ids[1]],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoom(d/pd);pd=d;moved+=99;return}
moved+=Math.abs(dx)+Math.abs(dy);var s=.4/Math.sqrt(k);rot[0]+=dx*s;vel=dx*s;rot[1]=Math.max(-80,Math.min(80,rot[1]+dy*s*.75))},{signal:sig});
c.addEventListener('pointerup',function(e){delete ptr[e.pointerId];if(Object.keys(ptr).length){pd=0;return}drag=false;pd=0;
if(moved<6){var b=c.getBoundingClientRect(),mx=e.clientX-b.left,my=e.clientY-b.top,hit=-1,bd=18;P.forEach(function(q,i){if(q.px&&q.px[2]>0&&!(q[4]=='t'&&k<3.2)&&!(i==7&&k>=3.2)){var d=Math.hypot(q.px[0]-mx,q.px[1]-my);if(d<bd){bd=d;hit=i}}});
if(hit>=0){sel=hit;var q=P[hit];rot[0]=-q[2];rot[1]=q[1]*.8;vel=0;onSelect({title:q[0],text:q[3],photos:q[5]});if(q[4]=='s'||q[4]=='t')k=Math.max(k,q[4]=='t'?3.7:3)}else{sel=-1;onSelect(null)}}},{signal:sig});
c.addEventListener('pointercancel',function(e){delete ptr[e.pointerId];drag=false},{signal:sig});
rs();var ro=new ResizeObserver(rs);ro.observe(c);raf=requestAnimationFrame(loop);
return{zoom:zoom,destroy:function(){cancelAnimationFrame(raf);io.disconnect();ro.disconnect();ac.abort()}};
}
