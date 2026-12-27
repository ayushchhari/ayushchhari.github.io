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
var x1=X*cy+Z*sy,z1=-X*sy+Z*cy,y1=Y*cx-z1*sx,z2=Y*sx+z1*cx,f=3.6,s=f/(f+z2),u=Math.min(W,H*1.05)*.2*z;return {x:W/2+x1*u*s,y:H/2-18-y1*u*s,s:s,z:z2}}
var vis3=true;var raf=0,ac=new AbortController(),sig=ac.signal,armed=false;var io=new IntersectionObserver(function(e){vis3=e[0].isIntersecting});io.observe(c);
// A person as if sketched with a pen: every line goes over twice, slightly off, with the same wobble each frame.
function pen(pts,seed,px,py,r,close){for(var k=0;k<2;k++){x.beginPath();for(var j=0;j<pts.length;j++){var wx=Math.sin(seed*7.3+j*2.9+k*4.1)*.045,wy=Math.cos(seed*5.1+j*3.7+k*2.3)*.045,X=px+(pts[j][0]+wx)*r,Y=py+(pts[j][1]+wy)*r;if(!j)x.moveTo(X,Y);else if(j<pts.length-1){var nx=px+(pts[j+1][0]+wx)*r,ny=py+(pts[j+1][1]+wy)*r;x.quadraticCurveTo(X,Y,(X+nx)/2,(Y+ny)/2)}else x.lineTo(X,Y)}if(close&&!k){x.closePath();x.fill()}x.stroke()}}
function ring(cx,cy,rad){var o=[];for(var j=0;j<=13;j++){var a=-1.9+j/11*6.283;o.push([cx+Math.cos(a)*rad,cy+Math.sin(a)*rad])}return o}
function person(px,py,r,col,i,on){var f=i==4||i==5;x.save();x.lineCap='round';x.lineJoin='round';x.strokeStyle=on?'#111':col;x.lineWidth=Math.max(1,r*(on?.1:.07));
x.fillStyle=col;if(f)pen([[-.5,-1.2],[-.2,-1.46],[.24,-1.44],[.54,-1.14],[.62,-.6],[.7,-.22],[.3,-.36],[-.3,-.36],[-.7,-.22],[-.62,-.6],[-.5,-1.2]],i+11,px,py,r,true);
x.fillStyle='#fff';pen(ring(0,-.9,.46),i+1,px,py,r,true);
pen([[-.44,-1.05],[-.3,-1.38],[.08,-1.44],[.4,-1.24],[.44,-1],[.14,-1.16],[-.18,-1.1],[-.44,-1.05]],i+2,px,py,r);
x.fillStyle=col;pen([[-.15,-.94],[-.14,-.92]],i+3,px,py,r);pen([[.17,-.94],[.18,-.92]],i+4,px,py,r);pen([[-.17,-.72],[0,-.63],[.18,-.73]],i+5,px,py,r);
x.fillStyle=col=='#2447C6'?'#dfe5f6':col=='#047857'?'#d6eee5':'#e4e5e7';
pen(f?[[-.66,.8],[-.3,0],[-.34,-.36],[0,-.42],[.34,-.36],[.3,0],[.66,.8],[0,.86],[-.66,.8]]:[[-.52,.5],[-.55,-.1],[-.34,-.36],[0,-.42],[.34,-.36],[.55,-.1],[.52,.5],[0,.55],[-.52,.5]],i+6,px,py,r,true);
var wave=i%3==1;pen(wave?[[f?.33:.5,-.14],[.82,-.3],[.9,-.72]]:[[f?.33:.52,-.12],[.82,.16],[.74,.56]],i+7,px,py,r);pen([[f?-.33:-.52,-.12],[-.82,.16],[-.74,.56]],i+8,px,py,r);
pen([[-.22,f?.85:.54],[-.28,1.08],[-.34,1.36],[-.56,1.4]],i+9,px,py,r);pen([[.22,f?.85:.54],[.28,1.08],[.34,1.36],[.56,1.4]],i+10,px,py,r);x.restore()}
function frame(t){if(!vis3){raf=requestAnimationFrame(frame);return}if(!drag){ay+=vy;vy+=(.0035-vy)*.02;ax+=(.22-ax)*.003+vx;vx*=.9;if(reduce){ay-=vy}}
x.clearRect(0,0,W,H);
dust.forEach(function(d){var p=proj(d[0],d[1],d[2],t,d[3]);x.fillStyle='rgba(36,71,198,'+(.15*p.s*d[4])+')';x.beginPath();x.arc(p.x,p.y,1.5*p.s*z+.6,0,7);x.fill()});
var P=N.map(function(n,i){return proj(n[2],n[3],n[4],t,i*1.7)});
var order=E.map(function(e,i){return [i,(P[e[0]].z+P[e[1]].z)/2]}).sort(function(a,b){return b[1]-a[1]});
order.forEach(function(o){var e=E[o[0]],a=P[e[0]],b=P[e[1]],on=hov>=0&&(e[0]==hov||e[1]==hov),s=(a.s+b.s)/2;x.strokeStyle=on?'rgba(36,71,198,.9)':'rgba(17,17,17,'+(.12+.3*(s-.7))+')';x.lineWidth=(on?3:1.6)*s*z;x.lineCap='round';var mx=(a.x+b.x)/2,my=(a.y+b.y)/2,bend=((o[0]%2)?1:-1)*.07;x.beginPath();x.moveTo(a.x,a.y);x.quadraticCurveTo(mx-(b.y-a.y)*bend,my+(b.x-a.x)*bend,b.x,b.y);x.stroke()});
var idx=N.map(function(_,i){return i}).sort(function(a,b){return P[b].z-P[a].z});
idx.forEach(function(i){var n=N[i],p=P[i],r=(n[5]=='me'?30:20)*p.s*z*(1+(hov==i?.15:0));pts[i]=[p.x,p.y,r];
var col=n[5]=='me'?'#2B2D31':n[1]=='IIT Delhi'?'#2447C6':'#047857';person(p.x,p.y,r,col,i,hov==i);
x.textAlign='center';var fs=Math.max(9,12*p.s*Math.sqrt(z)),mid=function(s){var w=x.measureText(s).width/2+2;return Math.max(w,Math.min(W-w,p.x))},under=p.y+r*1.45;
x.font='600 '+fs+'px "YA Hand","Roboto Mono",monospace';x.fillStyle='#111111';x.fillText(n[0],mid(n[0]),under+fs);
if(n[5]!='me'){x.font='400 '+(fs*.85)+'px "YA Hand","Roboto Mono",monospace';x.fillStyle='#55585E';x.fillText(n[1],mid(n[1]),under+fs*2+1)}});
raf=requestAnimationFrame(frame)}
function hit(e){var b=c.getBoundingClientRect(),mx=e.clientX-b.left,my=e.clientY-b.top,h=-1;for(var i in pts){if(Math.hypot(pts[i][0]-mx,pts[i][1]-my)<pts[i][2]*1.3+6)h=+i}return h}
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
