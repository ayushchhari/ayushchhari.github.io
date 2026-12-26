// Floating 3D network of supervisors and collaborators.
export function mountNetwork(c){var x=c.getContext('2d'),W,H,dpr=Math.min(devicePixelRatio||1,2),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var N=[["Ayush","",0,0,0,"me",null],
["Shahzad Gani","IIT Delhi",-1.7,.7,.3,"",null],
["Pauli Paasonen","Univ. of Helsinki",1.8,.7,-.3,"","https://researchportal.helsinki.fi/en/persons/pauli-paasonen/"],
["Petri Clusius","Univ. of Helsinki",.3,-1.4,.9,"","https://researchportal.helsinki.fi/en/persons/?search=Petri+Clusius"],["Nina Sarnela","Univ. of Helsinki",1.3,-1.2,-.6,"","https://researchportal.helsinki.fi/en/persons/nina-sarnela/"],["Roseline Thakur","Univ. of Helsinki",-.5,-1.1,-1.1,"","https://researchportal.helsinki.fi/en/persons/?search=Roseline+Thakur"]];
var E=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2],[2,3],[2,4]];
var dust=[];for(var i=0;i<46;i++)dust.push([Math.random()*4-2,Math.random()*3-1.5,Math.random()*3-1.5,Math.random()*6.28,.3+Math.random()*.7]);
var ay=0,ax=.25,vy=.004,vx=0,z=1,drag=false,last=[0,0],moved=0,hov=-1,pts={},pd=0,pp=[];
function rs(){W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
function proj(X,Y,Z,t,ph){Y+=Math.sin(t/1400+ph)*.07;X+=Math.cos(t/1700+ph)*.05;var cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax);
var x1=X*cy+Z*sy,z1=-X*sy+Z*cy,y1=Y*cx-z1*sx,z2=Y*sx+z1*cx,f=3.6,s=f/(f+z2),u=Math.min(W,H*1.4)*.2*z;return {x:W/2+x1*u*s,y:H/2-y1*u*s,s:s,z:z2}}
var vis3=true;var raf=0,ac=new AbortController(),sig=ac.signal,armed=false;var io=new IntersectionObserver(function(e){vis3=e[0].isIntersecting});io.observe(c);
function frame(t){if(!vis3){raf=requestAnimationFrame(frame);return}if(!drag){ay+=vy;vy+=(.0035-vy)*.02;ax+=(.22-ax)*.003+vx;vx*=.9;if(reduce){ay-=vy}}
x.clearRect(0,0,W,H);
dust.forEach(function(d){var p=proj(d[0],d[1],d[2],t,d[3]);x.fillStyle='rgba(36,71,198,'+(.15*p.s*d[4])+')';x.beginPath();x.arc(p.x,p.y,1.5*p.s*z+.6,0,7);x.fill()});
var P=N.map(function(n,i){return proj(n[2],n[3],n[4],t,i*1.7)});
var order=E.map(function(e,i){return [i,(P[e[0]].z+P[e[1]].z)/2]}).sort(function(a,b){return b[1]-a[1]});
order.forEach(function(o){var e=E[o[0]],a=P[e[0]],b=P[e[1]],on=hov>=0&&(e[0]==hov||e[1]==hov),s=(a.s+b.s)/2;x.strokeStyle=on?'rgba(36,71,198,.9)':'rgba(17,17,17,'+(.12+.3*(s-.7))+')';x.lineWidth=(on?3:1.6)*s*z;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()});
var idx=N.map(function(_,i){return i}).sort(function(a,b){return P[b].z-P[a].z});
idx.forEach(function(i){var n=N[i],p=P[i],r=(n[5]=='me'?30:20)*p.s*z*(1+(hov==i?.15:0));pts[i]=[p.x,p.y,r];
var col=n[5]=='me'?'#2B2D31':n[1]=='IIT Delhi'?'#2447C6':'#047857';x.fillStyle=col;x.strokeStyle=hov==i?'#111':col;x.lineWidth=2*p.s;x.beginPath();x.arc(p.x,p.y,r,0,7);x.fill();x.stroke();
x.textAlign='center';var fs=Math.max(9,12*p.s*Math.sqrt(z));x.font='600 '+fs+'px "YA Hand","Roboto Mono",monospace';x.fillStyle='#fff';var ini=n[5]=='me'?'Ayush':n[0].split(' ').map(function(w){return w[0]}).join('');x.fillText(ini,p.x,p.y+fs*.35);
if(n[5]!='me'){x.fillStyle='#111111';var mid=function(s){var w=x.measureText(s).width/2+2;return Math.max(w,Math.min(W-w,p.x))};x.fillText(n[0],mid(n[0]),p.y+r+fs+3);x.font='400 '+(fs*.85)+'px "YA Hand","Roboto Mono",monospace';x.fillStyle='#55585E';x.fillText(n[1],mid(n[1]),p.y+r+fs*2+4)}});
raf=requestAnimationFrame(frame)}
function hit(e){var b=c.getBoundingClientRect(),mx=e.clientX-b.left,my=e.clientY-b.top,h=-1;for(var i in pts){if(Math.hypot(pts[i][0]-mx,pts[i][1]-my)<pts[i][2]+6)h=+i}return h}
function zm(f){z=Math.max(.5,Math.min(3,z*f))}
c.addEventListener('wheel',function(e){if(!armed&&!e.ctrlKey)return;e.preventDefault();zm(e.deltaY<0?1.1:1/1.1)},{passive:false,signal:sig});
c.addEventListener('pointerdown',function(e){pp[e.pointerId]=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId);drag=true;armed=true;moved=0;last=[e.clientX,e.clientY];var ids=Object.keys(pp).filter(function(k){return pp[k]});if(ids.length==2){var a=pp[ids[0]],b=pp[ids[1]];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}},{signal:sig});
c.addEventListener('pointermove',function(e){if(!drag){var h=hit(e);hov=h;c.style.cursor=h>0&&N[h][6]?'pointer':'grab';return}
pp[e.pointerId]=[e.clientX,e.clientY];var ids=Object.keys(pp).filter(function(k){return pp[k]});if(ids.length==2){var a=pp[ids[0]],b=pp[ids[1]],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zm(d/pd);pd=d;moved+=99;return}
var dx=e.clientX-last[0],dy=e.clientY-last[1];last=[e.clientX,e.clientY];moved+=Math.abs(dx)+Math.abs(dy);ay+=dx*.008;vy=dx*.004;ax=Math.max(-1.2,Math.min(1.2,ax+dy*.008))},{signal:sig});
c.addEventListener('pointerup',function(e){pp[e.pointerId]=null;drag=false;pd=0;if(moved<6){var h=hit(e);if(h>0&&N[h][6])window.open(N[h][6],'_blank','noopener')}},{signal:sig});
c.addEventListener('pointercancel',function(e){pp[e.pointerId]=null;drag=false},{signal:sig});
c.addEventListener('pointerleave',function(){hov=-1;armed=false},{signal:sig});
rs();var ro=new ResizeObserver(rs);ro.observe(c);raf=requestAnimationFrame(frame);
return{zoom:zm,destroy:function(){cancelAnimationFrame(raf);io.disconnect();ro.disconnect();ac.abort()}};
}
