/* MosieAtelier.
   1 The name. Its first "o" is a window; scrolling carries you through it.
   2 The places: slits of photographs side by side. Scrolling opens one to its full shape and closes the last. Nothing is enlarged.
   3 Inside a place: white-bordered prints that slide past, one after the other.
   Q is the list of stops and pos the position in it: whole numbers are stops, fractions are on the way. */
{
const $=i=>document.getElementById(i),cv=$('view'),g=cv.getContext('2d'),body=document.body;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),smooth=t=>(t=clamp(t,0,1),t*t*(3-2*t)),lerp=(a,b,t)=>a+(b-a)*t;
let W,H,Q=[],pos=0,aim=0,last=-1,touched=0,shown='',where='',fill=1,fillTo=1,dirty=1,cur=0,hover=-1;

/* stops. fill: 1 = whole print with its border, 0 = filling the screen */
const COVERS=PLACES.map((p,k)=>({kind:'place',src:BASE+'img/'+p.img,w:p.w,h:p.h,f:p.f,p,k,lit:0})),HOME=[{kind:'name'},...COVERS];
const photos=s=>PHOTOS[s].map((q,k)=>({kind:'photo',src:BASE+s+'/img/'+q.n+(Math.max(innerWidth,innerHeight)*(devicePixelRatio||1)>1500?'':'m')+'.jpg',w:q.w,h:q.h,f:q.f,k,s}));

/* pictures, decoded ahead of time */
const store=new Map();
function get(s){if(s.kind==='name')return{ok:1};let o=store.get(s.src);if(!o){o={im:new Image()};store.set(s.src,o);o.im.src=s.src;o.im.decode().then(()=>{o.ok=dirty=1},()=>{o.bad=dirty=1});
  if(store.size>16){const k=[...store.keys()].find(k=>!Q.slice(Math.max(0,cur-4),cur+6).some(q=>q.src===k));if(k)store.delete(k)}}return o}
const ready=x=>[Math.floor(x),Math.ceil(x)].map(k=>Q[k]&&get(Q[k])).every(o=>!o||o.ok||o.bad);

/* the name, and where its first o is */
const N={};
function measure(){const tall=H>W,f=400,c=document.createElement('canvas');c.width=c.height=500;const x=c.getContext('2d',{willReadFrequently:true});x.font=`500 ${f}px Hanken`;x.fillStyle='#fff';x.fillText('o',50,400);const d=x.getImageData(0,0,500,500).data,on=(a,b)=>d[(b*500+a)*4+3]>127,mw=x.measureText('o').width;
  let cx=Math.round(50+mw/2),cy=400-Math.round(f*.26);let l=cx,r=cx,t=cy,b=cy;while(l>0&&!on(l,cy))l--;while(r<499&&!on(r,cy))r++;cx=Math.round((l+r)/2);while(t>0&&!on(cx,t))t--;while(b<499&&!on(cx,b))b++;
  N.lines=tall?['Mosie','Atelier']:['MosieAtelier'];x.font='500 100px Hanken';N.kern=-.035;const wide=Math.max(...N.lines.map(t=>x.measureText(t).width/100+t.length*N.kern));N.size=Math.min(W*.8/wide,H*.42);N.x=(W-wide*N.size)/2;N.y=H/2+N.size*(tall?-.1:.3);
  const m=x.measureText('M').width/100+N.kern;N.ox=N.x+(m+((l+r)/2-50)/f)*N.size;N.oy=N.y+((t+b)/2-400)/f*N.size;N.rx=(r-l)/2/f*N.size;N.ry=(b-t)/2/f*N.size}
function name(z,X,Y){g.save();g.translate(X,Y);g.scale(z,z);g.translate(-N.ox,-N.oy);g.fillStyle='#fff';g.font=`500 ${N.size}px Hanken`;g.letterSpacing=N.kern*N.size+'px';N.lines.forEach((t,i)=>g.fillText(t,N.x,N.y+i*N.size*.92));g.restore()}

/* the row of slits: side by side on a wide screen, stacked on a tall one. Returns [x,y,w,h, picture offset, openness] per place */
function row(at){
  const tall=H>W,top=68,low=clamp(H*.21,128,190),gap=tall?8:clamp(W*.008,8,14),slit=tall?46:clamp(W*.045,34,84),n=COVERS.length;
  const room=(tall?H:W)-(tall?top+low:2*clamp(W*.03,18,44)),across=tall?W-36:Math.min(H-top-low,...COVERS.map(s=>(room-2*(slit+gap))*s.h/s.w));
  const full=COVERS.map(s=>tall?Math.min(across*s.h/s.w,room-2*(slit+gap)):across*s.w/s.h),open=COVERS.map((s,k)=>smooth(1-Math.abs(k-at))),len=full.map((L,k)=>lerp(slit,L,open[k]));
  const start=[];let u=0;len.forEach((v,k)=>{start[k]=u;u+=v+gap});const total=u-gap,i=clamp(Math.floor(at),0,n-1),j=Math.min(n-1,i+1),mid=k=>start[k]+len[k]/2;
  const fits=(n-1)*(slit+gap)+Math.max(...full)<=room,a=tall?top:(W-room)/2,off=a+(fits?(room-total)/2:room/2-lerp(mid(i),mid(j),clamp(at-i,0,1)));
  const c=tall?18:top+(H-top-low-across)/2;
  return COVERS.map((s,k)=>{const F=tall?across*s.h/s.w:full[k],p=lerp(clamp(slit/2-s.f[tall?1:0]*F,slit-F,0),(full[k]-F)/2,open[k]);return tall?[c,off+start[k],across,len[k],p,open[k],F]:[off+start[k],c,len[k],across,p,open[k],F]})}
function strip(at,skip=-1,alpha=1){const tall=H>W;row(at).forEach((r,k)=>{const s=COVERS[k],o=k===skip||r[0]>W||r[1]>H||r[0]+r[2]<0||r[1]+r[3]<0?0:get(s);if(!o||!o.ok)return;g.save();g.globalAlpha=alpha*lerp(.5+.35*s.lit,1,r[5]);g.beginPath();g.rect(r[0],r[1],r[2],r[3]);g.clip();tall?g.drawImage(o.im,r[0],r[1]+r[4],r[2],r[6]):g.drawImage(o.im,r[0]+r[4],r[1],r[6],r[3]);g.restore()})}

/* prints */
function cover(s){const k=Math.max(W/s.w,H/s.h),w=s.w*k,h=s.h*k;return[clamp(W/2-s.f[0]*w,W-w,0),clamp(H*.46-s.f[1]*h,H-h,0),w,h]}
function whole(s){const e=Math.min(W,H)*.018,top=64,bot=H>W?110:76,k=Math.min((W-2*e-(H>W?28:80))/s.w,(H-top-bot)/s.h),w=s.w*k,h=s.h*k;return[(W-w)/2,top+(H-top-bot-h)/2,w,h]}
function print(s){const o=get(s);if(!o.ok)return;const c=cover(s),t=whole(s),[x,y,w,h]=c.map((v,i)=>lerp(v,t[i],fill)),e=fill*Math.min(W,H)*.018;if(e>.3){g.fillStyle='#fff';g.fillRect(x-e,y-e,w+2*e,h+2*e)}g.drawImage(o.im,x,y,w,h)}

function draw(){
  const i=Math.min(Q.length-1,Math.floor(pos)),f=pos-i,A=Q[i],B=Q[i+1];for(const k of[i+2,i+3,i-1])if(Q[k])get(Q[k]);
  g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,W,H);
  if(A.kind==='name'){
    const Z=Math.max(W/N.rx,H/N.ry)*.85,z=Math.pow(Z,f),m=Math.max(N.rx*2/W,N.ry*2/H)*1.12,s=Math.min(1,m*z),t=(s-m)/(1-m),X=lerp(N.ox,W/2,t),Y=lerp(N.oy,H/2,t),o=get(B),q=row(0)[0],e=smooth((f-.62)/.38);
    if(f>.86)strip(0,0,smooth((f-.86)/.14));if(o.ok){const c=cover(B),r=H>W?[q[0],q[1]+q[4],q[2],q[6]]:[q[0]+q[4],q[1],q[6],q[3]],[x,y,w,h]=c.map((v,k)=>lerp(v,r[k],e));g.save();g.beginPath();g.ellipse(X,Y,N.rx*z*1.1,N.ry*z*1.1,0,0,7);g.clip();if(H>W&&e>0){const v=[0,0,W,H].map((v,k)=>lerp(v,q[k],e));g.beginPath();g.rect(...v);g.clip()}g.drawImage(o.im,X+(x-W/2)*s,Y+(y-H/2)*s,w*s,h*s);g.restore()}
    name(z,X,Y)}
  else if(A.kind==='place'&&(!B||B.kind==='place'))strip(A.k+f);
  else[[A,-f*H],[B,(1-f)*H]].forEach(([s,y])=>{if(!s||y>=H)return;g.save();g.beginPath();g.rect(0,y,W,H);g.clip();g.translate(0,y);s.kind==='photo'?print(s):strip(s.k);g.restore()});
  words(Math.round(pos),Math.min(f,1-f));
}
const count=s=>`${s.k+1} of ${PHOTOS[s.s].length}`;
function words(n,off){
  const s=Q[n],o=clamp(1-off*(s.kind==='photo'?9:4.5),0,1),cap=$('cap');cap.style.opacity=s.kind==='name'?0:o;$('line').style.opacity=s.kind==='name'?o:0;cap.style.visibility=o<.05?'hidden':'';$('shade').style.opacity=s.kind==='photo'?1-fill:0;
  body.classList.toggle('start',Q[0].kind==='name'&&pos<.93);
  const key=where+n+fillTo;if(key===shown)return;shown=key;cur=n;body.classList.toggle('in',s.kind==='photo');body.classList.toggle('row',s.kind==='place');
  const h=cap.querySelector('h1'),p=cap.querySelector('p'),b=$('act'),soon=$('soon');b.hidden=soon.hidden=true;
  if(s.kind==='place'){h.textContent=s.p.name;p.textContent=s.p.loc;if(PHOTOS[s.p.slug]){b.hidden=false;b.className='';b.textContent=`See ${PHOTOS[s.p.slug].length} photographs`}else soon.hidden=false;cv.setAttribute('aria-label',s.p.name)}
  if(s.kind==='photo'){h.textContent='';p.textContent=count(s);b.hidden=false;b.className='quiet';b.textContent=fillTo?'Fill the screen':'Show whole photo';cv.setAttribute('aria-label',$('crumb').textContent+', photograph '+count(s))}
  [...$('rail').children].forEach((e,k)=>{const on=k===n-1;e.classList.toggle('on',on);on?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current')});
}

/* moving about */
function use(q,w,n){Q=q;where=w;pos=aim=n;last=-1;shown='';dirty=1;$('crumb').hidden=!w;const r=$('rail');r.replaceChildren();
  if(w){Q.forEach((s,k)=>{if(s.kind!=='photo')return;const b=document.createElement('button');b.title=count(s);b.setAttribute('aria-label','Photograph '+count(s));b.onclick=()=>fly(k);r.append(b)});$('crumb').textContent=PLACES.find(p=>p.slug===w).name}
  document.title=w?$('crumb').textContent+', MosieAtelier':'MosieAtelier'}
/* a place is its cover, its photographs, then the next place (or, after the last one, its cover again), so the scroll never hits a wall */
function enter(slug,go){const i=PLACES.findIndex(p=>p.slug===slug);fill=fillTo=1;use([COVERS[i],...photos(slug),COVERS[i+1]||COVERS[i]],slug,go?0:1);if(go)step(1);note(slug)}
const note=s=>{if(!START&&location.hash.slice(1)!==s)history.pushState(null,'',s?'#'+s:location.pathname+location.search)};
function leave(){const s=Q[Math.round(pos)];use(HOME,'',(s.kind==='place'?s.k:PLACES.findIndex(p=>p.slug===where))+1);note('')}
function step(d){aim=clamp(Math.round(aim)+d,0,Q.length-1);touched=0;if(still)pos=aim}
function fly(k){const n=Math.round(pos);if(k===n)return;if(Q[k].kind==='photo'){pos=k>n?k-1:k+1;last=-1}aim=k;touched=0;if(still)pos=k;dirty=1}
function push(d){aim=clamp(aim+d,0,Q.length-1);touched=performance.now()}
function tick(){
  if(aim!==Math.round(aim)&&performance.now()-touched>300){aim+=(Math.round(aim)-aim)*.15;if(Math.abs(aim-Math.round(aim))<.002)aim=Math.round(aim)}
  const d=aim-pos,slow=Q[Math.floor(Math.min(pos,aim))].kind==='name';pos+=still?d:Math.sign(d)*Math.min(Math.abs(d)*(slow?.085:.12),slow?.03:.055);if(Math.abs(aim-pos)<.0006)pos=aim;
  if(fill!==fillTo){fill+=(fillTo-fill)*.16;if(Math.abs(fill-fillTo)<.004)fill=fillTo;dirty=1}
  COVERS.forEach(s=>{const t=s.k===hover?1:0;if(s.lit!==t){s.lit+=(t-s.lit)*.18;if(Math.abs(s.lit-t)<.01)s.lit=t;dirty=1}});
  if(!ready(pos)){if(last>=0&&Math.abs(pos-last)<.5&&ready(last))pos=last}else if(pos!==last||dirty){dirty=0;last=pos;draw()}
  if(where&&pos===aim&&Q[pos]?.kind==='place')leave();
  requestAnimationFrame(tick)}
const at=e=>{const s=Q[Math.round(pos)];if(s.kind!=='place')return-1;return row(s.k).findIndex(r=>e.clientX>=r[0]-4&&e.clientX<=r[0]+r[2]+4&&e.clientY>=r[1]-4&&e.clientY<=r[1]+r[3]+4)};
function tap(e){const s=Q[Math.round(pos)];if(s.kind!=='place'){step(1);return}const k=at(e);if(k<0)return;if(k!==s.k)fly(Q.indexOf(COVERS[k]));else if(PHOTOS[s.p.slug])enter(s.p.slug,1)}
addEventListener('wheel',e=>{if(e.ctrlKey)return;e.preventDefault();const u=e.deltaMode===1?33:1;push(clamp((Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX)*u/640,-.3,.3))},{passive:false});
let from=null,moved=0;cv.onpointerdown=e=>{if(e.button)return;from=[e.clientX,e.clientY];moved=0;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(e.pointerType==='mouse'){hover=at(e);const s=Q[Math.round(pos)];cv.style.cursor=s.kind!=='place'||hover>=0&&(hover!==s.k||PHOTOS[s.p.slug])?'pointer':'default'}if(!from)return;const x=from[0]-e.clientX,y=from[1]-e.clientY,d=Math.abs(x)>Math.abs(y)?x:y;moved+=Math.abs(d);from=[e.clientX,e.clientY];if(moved>6)push(d/(Math.min(W,H)*.75))};
cv.onpointerup=e=>{if(from&&moved<=6)tap(e);from=null};cv.onpointercancel=()=>from=null;cv.onpointerleave=()=>hover=-1;
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const b=e.target.tagName==='BUTTON',s=Q[Math.round(pos)];
  if(e.key==='Escape'){if(where)leave()}else if(e.key==='Enter'&&!b){if(s.kind==='place'&&PHOTOS[s.p.slug])enter(s.p.slug,1);else if(s.kind==='name')step(1)}
  else if(['ArrowDown','ArrowRight','PageDown'].includes(e.key)||e.key===' '&&!b){e.preventDefault();step(1)}else if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();step(-1)}else if(e.key==='Home')fly(where?1:0);else if(e.key==='End')fly(Q.length-(where?2:1))});
$('act').onclick=()=>{const s=Q[Math.round(pos)];if(s.kind==='place')enter(s.p.slug,1);else{fillTo=1-fillTo;dirty=1}};
$('brand').onclick=()=>{if(START){location.href=BASE+'index.html';return}if(where)leave();fly(0)};$('crumb').onclick=()=>fly(1);$('ix').onclick=()=>{if(where)leave();else fly(1)};

function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);g.imageSmoothingQuality='high';measure();shown='';dirty=1}
const route=()=>{const s=START||location.hash.slice(1);if(PHOTOS[s]){if(where!==s)enter(s,0)}else if(where||!Q.length)use(HOME,'',where?PLACES.findIndex(p=>p.slug===where)+1:0)};
addEventListener('resize',size);addEventListener('popstate',route);
document.fonts.load('500 100px Hanken','MosieAtelier').catch(()=>{}).then(()=>{route();size();tick()});
}
