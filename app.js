/* MosieAtelier.
   1 The name. Its first "o" is a lens; scrolling carries you through it to the camera that took the photographs, takes the camera apart,
     follows the light down the lens to the sensor and along a ribbon into the memory card, and goes down into its chip, to its shimmering blocks. (camera.js draws that; without WebGL, or with
     reduced motion, the "o" opens straight onto the album.)
   2 The album: the same blocks, seen straight on. Every place with photographs turns one of them into its cover; the others stay as they are until their turn comes. Pick one to go in.
   3 Inside a place: white-bordered prints that slide past, one after the other.
   Q is the list of stops and pos the position in it: whole numbers are stops, fractions are on the way. */
{
const $=i=>document.getElementById(i),cv=$('view'),g=cv.getContext('2d'),body=document.body;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),smooth=t=>(t=clamp(t,0,1),t*t*(3-2*t)),lerp=(a,b,t)=>a+(b-a)*t;
let W,H,Q=[],pos=0,aim=0,last=-1,touched=0,shown='',where='',fill=1,fillTo=1,dirty=1,cur=0,hover=-1,dir=1,then=0,blank=0,mx=0,my=0,tx=0,ty=0,awake=0,res=(devicePixelRatio||1)>=2?.9:1,hot=0,beat=17,slowness=0,seen=0,landed=0;

/* stops. fill: 1 = whole print with its border, 0 = filling the screen */
const COVERS=PLACES.map((p,k)=>({kind:'place',src:BASE+'img/'+p.img,w:p.w,h:p.h,f:p.f,p,k,lit:0})),ALBUM={kind:'album'},trip0=!still&&(()=>{try{return!!document.createElement('canvas').getContext('webgl2')}catch(e){return false}})(),HOME=[{kind:'name'},...(trip0?[1,2,3,4].map(n=>({kind:'cam',n})):[]),ALBUM];
let J=HOME.indexOf(ALBUM),rig=null,born=0,trip=trip0;                  // J: where the album is. rig: the camera, once it is built
const photos=s=>PHOTOS[s].map((q,k)=>({kind:'photo',src:BASE+s+'/img/'+q.n+(Math.max(innerWidth,innerHeight)*(devicePixelRatio||1)>1500?'':'m')+'.jpg',w:q.w,h:q.h,f:q.f,k,s}));

/* pictures, decoded ahead of time */
const store=new Map();
function get(s){if(s.kind==='name'||s.kind==='cam')return{ok:1};if(s.kind==='album')return{ok:COVERS.map(get).every(o=>o.ok||o.bad)};let o=store.get(s.src);if(!o){o={im:new Image()};store.set(s.src,o);o.im.src=s.src;o.im.decode().then(()=>s.kind==='place'?sharpen(o,s):0).then(()=>{o.ok=dirty=1},()=>{o.bad=dirty=1});
  if(store.size>16){const k=[...store.keys()].find(k=>!COVERS.some(q=>q.src===k)&&!Q.slice(Math.max(0,cur-4),cur+6).some(q=>q.src===k));if(k)store.delete(k)}}return o}
/* the covers are kept unpacked, at the size they have in the album */
function sharpen(o,s){const w=Math.min(o.im.naturalWidth,Math.ceil(lay().w*Math.min(devicePixelRatio||1,2))),h=Math.round(w*s.h/s.w);return createImageBitmap(o.im,{resizeWidth:w,resizeHeight:h,resizeQuality:'high'}).then(b=>{o.im=b},()=>{})}
const ready=x=>[Math.floor(x),Math.ceil(x)].map(k=>Q[k]&&get(Q[k])).every(o=>!o||o.ok||o.bad);

/* the name, and where its first o is */
const N={};
function measure(){const tall=H>W,f=400,c=document.createElement('canvas');c.width=c.height=500;const x=c.getContext('2d',{willReadFrequently:true});x.font=`500 ${f}px Hanken`;x.fillStyle='#fff';x.fillText('o',50,400);const d=x.getImageData(0,0,500,500).data,on=(a,b)=>d[(b*500+a)*4+3]>127,mw=x.measureText('o').width;
  let cx=Math.round(50+mw/2),cy=400-Math.round(f*.26);let l=cx,r=cx,t=cy,b=cy;while(l>0&&!on(l,cy))l--;while(r<499&&!on(r,cy))r++;cx=Math.round((l+r)/2);while(t>0&&!on(cx,t))t--;while(b<499&&!on(cx,b))b++;
  N.lines=tall?['Mosie','Atelier']:['MosieAtelier'];x.font='500 100px Hanken';N.kern=-.035;const wide=Math.max(...N.lines.map(t=>x.measureText(t).width/100+t.length*N.kern));N.size=Math.min(W*.8/wide,H*.42);N.x=(W-wide*N.size)/2;N.y=H/2+N.size*(tall?-.1:.3);
  const m=x.measureText('M').width/100+N.kern;N.ox=N.x+(m+((l+r)/2-50)/f)*N.size;N.oy=N.y+((t+b)/2-400)/f*N.size;N.rx=(r-l)/2/f*N.size;N.ry=(b-t)/2/f*N.size}
function name(z,X,Y){g.save();g.translate(X,Y);g.scale(z,z);g.translate(-N.ox,-N.oy);g.fillStyle='#fff';g.font=`500 ${N.size}px Hanken`;g.letterSpacing=N.kern*N.size+'px';N.lines.forEach((t,i)=>g.fillText(t,N.x,N.y+i*N.size*.92));g.restore()}

/* what is etched into one block of the chip, to be multiplied with its colour. w pixels wide, 3:2 */
function pad(w){const c=document.createElement('canvas'),h=Math.round(w/1.5),x=c.getContext('2d');c.width=w;c.height=h;x.scale(w/300,h/200);
  const q=x.createLinearGradient(0,0,300,200);q.addColorStop(0,'#fff');q.addColorStop(1,'#cfcfcf');x.fillStyle=q;x.fillRect(0,0,300,200);x.fillStyle='rgba(0,0,0,.13)';for(let i=1;i<36;i++)x.fillRect(0,i*200/36,300,1.5);x.fillStyle='rgba(0,0,0,.09)';for(let i=1;i<27;i++)x.fillRect(i*300/27,0,1.5,200);
  x.lineWidth=2;x.strokeStyle='rgba(0,0,0,.35)';x.strokeRect(1,1,298,198);return c}
/* the colour of the chip at x,y (0 to 1 across the whole of it), as the camera sees it straight on: the same sum as in camera.js */
const TINT=[.60,.42,.30],FULL=[.62,.72,.74],DEEP=[.05,.07,.13];
function shimmer(x,y,v){const p=.265+(x*.9+(1-y)*.5-.7)*1.6;return TINT.map((t,n)=>{const c=(DEEP[n]*.4+.6*FULL[n]*(.5+.5*Math.cos(6.283*(p+t))))*v;return 255*(c<.0031308?c*12.92:1.055*Math.pow(c,1/2.4)-.055)})}
/* the whole wall of blocks, drawn once per window size */
function wall(){const d=Math.min(devicePixelRatio||1,2),c=document.createElement('canvas'),x=c.getContext('2d'),{pw,ph,box}=L,P=pad(Math.ceil(L.w*d)),s=document.createElement('canvas'),y=s.getContext('2d');c.width=W*d;c.height=H*d;s.width=24;s.height=16;x.scale(d,d);x.fillStyle='#000';x.fillRect(0,0,W,H);x.imageSmoothingQuality='high';
  for(let j=Math.floor(L.y-H/2/ph);j<L.y+H/2/ph;j++)for(let i=Math.floor(L.x-W/2/pw);i<L.x+W/2/pw;i++){const m=y.createImageData(24,16),v=.72+.45*(((i*5+j*3)%7+7)%7/7);for(let k=0;k<384;k++){const a=shimmer((i+(k%24)/23)/8,(j+(k/24|0)/15)/6,v);m.data.set([...a,255],k*4)}y.putImageData(m,0,0);
    const b=box(i,j);x.globalCompositeOperation='source-over';x.drawImage(s,.5,.5,23,15,...b);x.globalCompositeOperation='multiply';x.drawImage(P,...b)}return c}
/* the album: blocks on the chip's own grid (8 x 6), as large as the places allow, the places in the middle of it */
const GAP=.045;
function lay(){const tall=H>W,n=COVERS.length;let best=null;for(let c=1;c<=n;c++){const r=Math.ceil(n/c),pw=Math.min(W*(tall?.86:.72)/c,(H-(tall?200:150))/r*1.5);if(!best||pw>best.pw)best={c,r,pw}}
  const{c,r,pw}=best,c0=Math.floor((8-c)/2),r0=Math.floor((6-r)/2),x=c0+c/2,y=r0+r/2,ph=pw/1.5,w=pw*(1-GAP*.667),h=ph*(1-GAP),box=(i,j)=>[W/2+(i+.5-x)*pw-w/2,H/2+(j+.5-y)*ph-h/2,w,h];
  return{pw,ph,w,h,x,y,box,cells:COVERS.map((_,k)=>[c0+k%c,r0+Math.floor(k/c)])}}
let L=null,CHIP=null,zoom=1;
/* t: 0 = all chip, as the camera leaves it; 1 = the covers are there and the chip has gone quiet. a: opacity of the chip, for the hand-over. z: how close the eye is, 1 = there */
function album(t,a=1,z=1){const{box,cells}=L,at=()=>{g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2)};if(a>0){at();g.globalAlpha=a;g.drawImage(CHIP,0,0,W,H);g.restore();g.globalAlpha=1}
  /* the light goes down, except for a glow that follows the pointer */
  const d=smooth(t*1.25);if(d>0){const X=W/2*(1+mx),Y=H/2*(1+my),q=g.createRadialGradient(X,Y,0,X,Y,Math.max(W,H)*.62);q.addColorStop(0,`rgba(0,0,0,${.08*d})`);q.addColorStop(.35,`rgba(0,0,0,${.26*d})`);q.addColorStop(1,`rgba(0,0,0,${.52*d})`);g.fillStyle=q;g.fillRect(0,0,W,H)}
  const lit=Math.max(...COVERS.map(s=>s.lit));
  /* a plain fade from the block to the picture, all of them together, while the eye is still coming closer */
  at();
  COVERS.forEach((s,k)=>{const o=get(s),b=box(...cells[k]),u=smooth(t);if(!o.ok)return;if(u>0){g.globalAlpha=u;g.drawImage(o.im,...b)}
    if(lit>s.lit){g.globalAlpha=u*.5*(lit-s.lit);g.fillStyle='#000';g.fillRect(...b)}});g.restore();g.globalAlpha=1}
/* the names lie on the covers as real buttons, for the keyboard and for screen readers; the pointer is handled by the canvas */
const tiles=$('tiles');COVERS.forEach((s,k)=>{const b=document.createElement('button'),n=document.createElement('span'),l=document.createElement('small');n.textContent=s.p.name;l.textContent=s.p.loc;l.lang=s.p.lang||'';b.append(n,l);b.setAttribute('aria-label',`${s.p.name}, ${PHOTOS[s.p.slug].length} photographs`);b.onclick=()=>enter(s.p.slug,1);b.onfocus=()=>hover=k;b.onblur=()=>hover=-1;tiles.append(b)});
function place(){L=lay();const w=Math.ceil(L.w*Math.min(devicePixelRatio||1,2));CHIP=wall();if(rig)rig.album(L.x,L.y,L.pw);[...tiles.children].forEach((b,k)=>{const r=L.box(...L.cells[k]);Object.assign(b.style,{left:r[0]+'px',top:r[1]+'px',width:r[2]+'px',height:r[3]+'px',fontSize:clamp(r[2]*.072,17,34)+'px'})});
  COVERS.forEach(s=>{const o=store.get(s.src);if(!o||!o.ok)return;if(o.im.width<Math.min(w,s.w)-1)store.delete(s.src)})}

/* prints */
function cover(s){const k=Math.max(W/s.w,H/s.h),w=s.w*k,h=s.h*k;return[clamp(W/2-s.f[0]*w,W-w,0),clamp(H*.46-s.f[1]*h,H-h,0),w,h]}
function whole(s){const e=Math.min(W,H)*.018,top=64,bot=H>W?110:76,k=Math.min((W-2*e-(H>W?28:80))/s.w,(H-top-bot)/s.h),w=s.w*k,h=s.h*k;return[(W-w)/2,top+(H-top-bot-h)/2,w,h]}
function print(s){const o=get(s);if(!o.ok)return;const c=cover(s),t=whole(s),[x,y,w,h]=c.map((v,i)=>lerp(v,t[i],fill)),e=fill*Math.min(W,H)*.018;if(e>.3){g.fillStyle='#fff';g.fillRect(x-e,y-e,w+2*e,h+2*e)}g.drawImage(o.im,x,y,w,h)}

function draw(){
  const i=Math.min(Q.length-1,Math.floor(pos)),f=pos-i,A=Q[i],B=Q[i+1];for(const k of[i+2,i+3,i-1])if(Q[k])get(Q[k]);
  const gl=$('gl'),on=!!rig&&Q===HOME&&pos<J&&trip;gl.style.visibility=on?'visible':'hidden';
  g.globalAlpha=1;const bare=on&&i>0&&i<4;if(bare!==blank){blank=bare;cv.style.transition=bare?'none':'';cv.style.opacity=bare?0:''}if(on){if(!bare)g.clearRect(0,0,W,H);journey(i,f)}else if(A.kind==='name'||A.kind!=='cam'){g.fillStyle='#000';g.fillRect(0,0,W,H)}
  if(on);
  else if(A.kind==='name'&&trip){const Z=Math.max(W/N.rx,H/N.ry)*.9,t=clamp(f/.62,0,1),u=smooth(t);name(Math.pow(Z,t),lerp(N.ox,W/2,u),lerp(N.oy,H/2,u))}
  else if(A.kind==='name'){                                                 // no camera: the album lies behind the o
    const Z=Math.max(W/N.rx,H/N.ry)*.85,z=Math.pow(Z,f),m=Math.max(N.rx*2/W,N.ry*2/H)*1.12,s=Math.min(1,m*z),t=(s-m)/(1-m),X=lerp(N.ox,W/2,t),Y=lerp(N.oy,H/2,t);g.save();g.beginPath();g.ellipse(X,Y,N.rx*z*1.1,N.ry*z*1.1,0,0,7);g.clip();g.translate(X,Y);g.scale(s,s);g.translate(-W/2,-H/2);album(clamp((f-.5)/.5,0,1));g.restore();
    name(z,X,Y)}
  else[[A,-f*H],[B,(1-f)*H]].forEach(([s,y])=>{if(!s||y>=H)return;g.save();g.beginPath();g.rect(0,y,W,H);g.clip();g.translate(0,y);s.kind==='photo'?print(s):album(1);g.restore()});
  words(Math.round(pos),Math.min(f,1-f));
}
/* the journey: camera.js draws underneath, this adds the name and the hand-over to the album */
function journey(i,f){
  const tall=H>W;
  if(i===0){const Z=Math.max(W/N.rx,H/N.ry)*.9,t=clamp(f/.62,0,1),z=Math.pow(Z,t),u=smooth(t),X=lerp(N.ox,W/2,u),Y=lerp(N.oy,H/2,u),s0=Math.max(N.rx,N.ry)*1.03/rig.rim(),s=Math.pow(s0,1-smooth(f/.7));
    rig.render(f,[s,X-W/2,Y-H/2],mx,my,clockOf());if(t<1){g.fillStyle='#000';g.beginPath();g.rect(0,0,W,H);g.moveTo(X+N.rx*z*1.04,Y);g.ellipse(X,Y,N.rx*z*1.04,N.ry*z*1.04,0,0,7,true);g.fill();if(born<1){g.globalAlpha=1-born;g.fillRect(0,0,W,H);g.globalAlpha=1}name(z,X,Y)}return}
  if(i<3)hot=0;else if(i===3&&f>.15&&!hot){hot=1;upload()}   // hand the covers to the graphics chip while there is little to draw
  if(i<4)rig.render(i+f,0,mx,my,clockOf());
  else{/* one movement: from the moment the eye looks straight at the chip the places come up on their blocks, and grow with them until both are there */
    rig.render(4+f,0,mx,my,clockOf());zoom=rig.near();if(f>.58)album(clamp((f-.58)/.36,0,1),smooth((f-.88)/.1),zoom)}
}
/* hand the pictures to the graphics chip while there is little to draw */
const upload=()=>{g.globalAlpha=.004;g.drawImage(CHIP,0,0,W,H);COVERS.forEach(k=>{const o=get(k);if(o.ok)g.drawImage(o.im,0,0,W,H)});g.globalAlpha=1};
const count=s=>`${s.k+1} of ${PHOTOS[s.s].length}`;
function words(n,off){
  const s=Q[n],o=clamp(1-off*(s.kind==='photo'?9:4.5),0,1),cap=$('cap');cap.style.opacity=s.kind==='photo'?o:0;const q=s.kind==='album'?clamp(1-off*7,0,1):0;tiles.style.opacity=q;tiles.style.transform=Q===HOME&&trip&&pos<J&&rig?`scale(${zoom})`:'';tiles.style.visibility=q<.05?'hidden':'visible';$('line').style.opacity=s.kind==='name'?o:0;cap.style.visibility=o<.05?'hidden':'';$('shade').style.opacity=s.kind==='photo'?1-fill:0;
  body.classList.toggle('gold',Q===HOME&&trip&&pos>J-.8&&pos<J);body.classList.toggle('start',Q[0].kind==='name'&&pos<J-.07);const go=trip&&Q===HOME&&film.on&&pos<J?'Skip':'Places';if($('ix').textContent!==go)$('ix').textContent=go;
  const key=where+n+fillTo;if(key===shown)return;shown=key;cur=n;body.classList.toggle('in',s.kind==='photo');body.classList.toggle('row',s.kind==='album');body.classList.toggle('cam',s.kind==='cam');
  const h=cap.querySelector('h1'),p=cap.querySelector('p'),b=$('act');b.hidden=true;
  if(s.kind==='cam'){h.textContent=p.textContent='';cv.setAttribute('aria-label',['The camera these photographs were taken with','The camera taken apart','Its memory card','Inside the memory card'][s.n-1])}
  if(s.kind==='album'){h.textContent=p.textContent='';cv.setAttribute('aria-label','Places')}
  if(s.kind==='photo'){h.textContent='';p.textContent=count(s);b.hidden=false;b.className='quiet';b.textContent=fillTo?'Fill the screen':'Show whole photo';cv.setAttribute('aria-label',$('crumb').textContent+', photograph '+count(s))}
  [...$('rail').children].forEach((e,k)=>{const on=k===n-1;e.classList.toggle('on',on);on?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current')});
}

/* moving about */
function use(q,w,n){Q=q;where=w;pos=aim=n;last=-1;shown='';dirty=1;$('crumb').hidden=!w;const r=$('rail');r.replaceChildren();
  if(w){Q.forEach((s,k)=>{if(s.kind!=='photo')return;const b=document.createElement('button');b.title=count(s);b.setAttribute('aria-label','Photograph '+count(s));b.onclick=()=>fly(k);r.append(b)});$('crumb').textContent=PLACES.find(p=>p.slug===w).name}
  document.title=w?$('crumb').textContent+', MosieAtelier':'MosieAtelier'}
/* a place is its photographs between two views of the album, so the scroll never hits a wall */
function enter(slug,go){fill=fillTo=1;use([ALBUM,...photos(slug),ALBUM],slug,go?0:1);if(go)step(1);note(slug)}
const note=s=>{if(!START&&location.hash.slice(1)!==s)history.pushState(null,'',s?'#'+s:location.pathname+location.search)};
function leave(){use(HOME,'',J);note('')}
/* The journey is a film: one scroll starts it and it plays to the end by itself. FILM says when (in seconds) it reaches which point: it rushes through the ways between
   and slows down, without ever stopping, for the camera, the parts hanging in the air, the photograph on the sensor, the card and the chip.
   Scrolling on hurries it, scrolling back rewinds it, a tap or the space bar holds it still, "Skip" leaves it. */
const FILM=[[0,0],[.8,.52],[1.25,.84],[1.75,1.03],[2.3,1.32],[3.5,1.62],[4.25,1.95],[4.85,2.25],[5.3,2.5],[5.65,2.62],[6.3,2.7],[6.65,2.88],[7.15,3.03],[7.6,3.43],[8.05,3.84],[8.4,4.14],[8.8,4.55],[9.4,5]];
const REEL=(()=>{const n=FILM.length,h=[],d=[],m=[0];for(let i=0;i<n-1;i++){h[i]=FILM[i+1][0]-FILM[i][0];d[i]=(FILM[i+1][1]-FILM[i][1])/h[i]}for(let i=1;i<n-1;i++){const a=2*h[i]+h[i-1],b=h[i]+2*h[i-1];m[i]=(a+b)/(a/d[i-1]+b/d[i])}m[n-1]=0;
  const at=t=>{t=clamp(t,0,FILM[n-1][0]);let i=0;while(i<n-2&&t>FILM[i+1][0])i++;const s=(t-FILM[i][0])/h[i],s2=s*s,s3=s2*s;return FILM[i][1]*(2*s3-3*s2+1)+m[i]*h[i]*(s3-2*s2+s)+FILM[i+1][1]*(3*s2-2*s3)+m[i+1]*h[i]*(s3-s2)};
  /* read through a soft window, so that a change of speed is a ramp and not a step */
  const N=1200,T=FILM[n-1][0],p=[];for(let i=0;i<=N;i++){const t=i/N*T,w=Math.min(.36,t,T-t);let a=0,b=0;for(let k=-6;k<=6;k++){const g=1+Math.cos(k/7*Math.PI);a+=g*at(t+k/6*w);b+=g}p[i]=a/b}p[N]=FILM[n-1][1];return{T,at:t=>{const x=clamp(t/T,0,1)*N,i=Math.min(N-1,Math.floor(x));return lerp(p[i],p[i+1],x-i)},when:q=>{let a=0,b=N;while(b-a>1){const c=a+b>>1;p[c]<=q?a=c:b=c}return(a+clamp((q-p[a])/(p[b]-p[a]||1),0,1))/N*T}}})();
const clockOf=()=>film.on?film.t:REEL.when(pos);
const film={on:0,t:0,rate:0,goal:0,held:0,want:0};let gesture=0,fresh=0;const ride=()=>Q===HOME&&trip&&pos<J,riding=()=>Q===HOME&&trip&&(pos<J||film.on);
function play(d){if(film.held&&rig)sharp();if(!rig){if(d>0)film.want=1;return}if(!film.on){film.t=REEL.when(pos);film.rate=0}film.on=1;film.held=0;film.goal=d>0?1:-2.4;aim=d>0?J:0;dir=d;awake=performance.now();shown=''}
function hold(){awake=performance.now();film.held=!film.held;if(!film.on)play(1);else sharp(film.held)}
function step(d){dir=d;if(Q===HOME&&trip&&(pos<J||aim===J&&d<0)){film.on&&!film.held&&Math.sign(film.goal)===d?film.goal=d>0?Math.min(4,film.goal+1.2):-4.5:play(d);return}aim=clamp(Math.round(aim)+d,0,Q.length-1);touched=0;if(still)pos=aim}
/* past the journey without playing it: a short fade */
function jump(k){if(body.classList.contains('cut'))return;body.classList.add('cut');setTimeout(()=>{film.on=0;pos=aim=k;last=-1;dirty=1;shown='';body.classList.remove('cut')},280)}
function fly(k){const n=Math.round(pos);if(Q===HOME&&trip&&Math.min(k,n)<J&&Math.abs(k-n)>1){jump(k);return}if(k===n)return;if(Q[k].kind==='photo'){pos=k>n?k-1:k+1;last=-1}aim=k;touched=0;if(still)pos=k;dirty=1}
function push(d){dir=d<0?-1:1;touched=awake=performance.now();
  /* a gesture is everything up to a pause in the scrolling: the one that starts the film only starts it, the next ones hurry it or turn it round */
  const gap=touched-gesture;if(gap>170)fresh=1;gesture=touched;
  if(Q===HOME&&trip&&d>0&&pos===J&&aim===J&&landed){if(gap>350&&touched-landed>600)landed=0;else return}                      // the scrolling that brought you here is over before the next one counts
  if(Q===HOME&&trip&&(pos<J||d<0&&aim===J)){const s=d>0?1:-1;if(!rig){play(s);return}if(film.on&&!film.held&&Math.sign(film.goal)===s){if(fresh)film.goal=s>0?Math.min(4,film.goal+.9):Math.max(-5,film.goal-1)}else if(fresh)play(s);fresh=0;return}
  fresh=0;
  aim=clamp(aim+d,Q===HOME&&trip?J:0,Q.length-1)}
/* if this machine cannot keep up, draw fewer pixels rather than fewer frames */
function measurePace(now){const d=now-seen;seen=now;if(d>100)return;slowness+=(d-slowness)*.05;if(slowness>27&&now>held&&res>.5){res*=.84;held=now+900;slowness=16;sharp()}}
let held=0;const sharp=full=>{rig.dpr(Math.max(Math.min(1,devicePixelRatio||1),Math.min(devicePixelRatio||1,2)*(full?1:res)));dirty=1};
function tick(now){
  if(now-then>5)beat=Math.min(beat,now-then);const dt=Math.min(3,(now-then)/16.7||1);then=now;
  if(trip&&Q===HOME&&!rig&&pos<J){aim=0;const g=film.want?.17:0;pos+=(g-pos)*(1-Math.exp(-dt*.022));if(g-pos<.0005&&!film.want)pos=0}
  if(rig&&born<1){born=Math.min(1,born+dt/45);dirty=1;if(born===1&&film.want){film.want=0;if(Q===HOME&&pos<J)play(1)}}
  if(aim!==Math.round(aim)&&now-touched>300&&!riding()){const R=Math.round(aim);aim+=(R-aim)*.15;if(Math.abs(aim-R)<.002)aim=R}
  if(riding()){
    if(film.on){const g=film.held?0:film.goal,s=Math.min(.05,dt*.0167);film.rate+=(g-film.rate)*(1-Math.exp(-s*(Math.abs(film.rate)<.9&&Math.abs(g)>=1?9:5)));if(film.goal>1&&now-gesture>500)film.goal+=(1-film.goal)*(1-Math.exp(-s*1.6));
      film.t=clamp(film.t+film.rate*s,0,REEL.T);pos=REEL.at(film.t);if(film.goal>0&&film.t>=REEL.T){pos=aim=J;film.on=0;landed=now;shown=''}else if(film.goal<0&&film.t<=0){pos=aim=0;film.on=0;shown=''}
      if(rig&&pos!==last)measurePace(now)}}
  else{const d=aim-pos,slow=Q[Math.floor(Math.min(pos,aim))].kind==='name';pos+=still?d:Math.sign(d)*Math.min(Math.abs(d)*(slow?.085:.12),slow?.03:.055);if(Math.abs(aim-pos)<.0006)pos=aim}
  /* the camera leans a little towards the pointer, and breathes while you look at it */
  if(rig&&Q===HOME&&trip&&pos>.7||Q[Math.round(pos)].kind==='album'){const idle=(now-awake)/1000,b=idle<25?1:clamp(26-idle,0,1),X=tx+Math.sin(now*.00055)*.32*b,Y=ty+Math.sin(now*.00041+1)*.28*b,k=1-Math.pow(.95,dt),a=(X-mx)*k,c=(Y-my)*k;if(Math.abs(a)+Math.abs(c)>.00004){mx+=a;my+=c;dirty=1}}
  if(fill!==fillTo){fill+=(fillTo-fill)*.16;if(Math.abs(fill-fillTo)<.004)fill=fillTo;dirty=1}
  COVERS.forEach(s=>{const t=s.k===hover?1:0;if(s.lit!==t){s.lit+=(t-s.lit)*.18;if(Math.abs(s.lit-t)<.01)s.lit=t;dirty=1}});
  if(!ready(pos)){if(last>=0&&Math.abs(pos-last)<.5&&ready(last))pos=last}else if(pos!==last||dirty){dirty=0;last=pos;draw()}
  if(where&&pos===aim&&Q[pos]?.kind==='album')leave();
  requestAnimationFrame(tick)}
const at=e=>Q[Math.round(pos)].kind!=='album'||pos!==aim&&!(riding()&&pos>J-.25)?-1:L.cells.findIndex(c=>{const r=L.box(...c);return e.clientX>=r[0]&&e.clientX<=r[0]+r[2]&&e.clientY>=r[1]&&e.clientY<=r[1]+r[3]});
function tap(e){if(riding()&&pos>0){const k=at(e);if(k>=0){film.on=film.held=0;enter(COVERS[k].p.slug,1)}else hold();return}if(Q[Math.round(pos)].kind!=='album'){step(1);return}const k=at(e);if(k>=0)enter(COVERS[k].p.slug,1)}
/* the arrow keys walk through the album; up or left from the first cover goes back out */
function walk(d){const b=[...tiles.children],i=b.indexOf(document.activeElement),k=i<0?(d>0?0:-1):i+d;if(k<0){document.activeElement.blur();step(-1)}else b[Math.min(k,b.length-1)].focus()}
/* a notch of a mouse wheel counts the same on every screen (Chrome reports less of it on a scaled display) */
addEventListener('wheel',e=>{if(e.ctrlKey)return;e.preventDefault();const u=e.deltaMode===1?33:1,y=Math.abs(e.deltaY)>Math.abs(e.deltaX),v=e.wheelDeltaY||0,w=v%120===0?v:Math.round(v*(devicePixelRatio||1)),notch=riding()&&y&&w&&w%120===0;push(clamp((notch?-w/1.2:(y?e.deltaY:e.deltaX)*u)/640,-.3,.3))},{passive:false});
let from=null,moved=0;cv.onpointerdown=e=>{if(e.button)return;from=[e.clientX,e.clientY];moved=0;gesture=0;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(e.pointerType==='mouse'){tx=e.clientX/W*2-1;ty=e.clientY/H*2-1;awake=performance.now();hover=at(e);cv.style.cursor=Q[Math.round(pos)].kind!=='album'||hover>=0?'pointer':'default'}if(!from)return;const x=from[0]-e.clientX,y=from[1]-e.clientY,d=Math.abs(x)>Math.abs(y)?x:y;moved+=Math.abs(d);from=[e.clientX,e.clientY];if(moved>6)push(d/(Math.min(W,H)*.75))};
cv.onpointerup=e=>{if(from&&moved<=6)tap(e);from=null};cv.onpointercancel=()=>from=null;cv.onpointerleave=()=>hover=-1;
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const b=e.target.tagName==='BUTTON',s=Q[Math.round(pos)];
  if(e.key==='Escape'){if(where)leave();else if(riding())jump(J)}else if(e.key===' '&&!b&&riding()&&pos>0){e.preventDefault();hold()}else if(e.key==='Enter'&&!b){if(s.kind==='album'){if(pos===aim)enter(COVERS[Math.max(0,hover)].p.slug,1)}else if(s.kind!=='photo')step(1)}
  else if(['ArrowDown','ArrowRight','PageDown'].includes(e.key)||e.key===' '&&!b){e.preventDefault();s.kind==='album'&&pos===aim?walk(1):step(1)}else if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();s.kind==='album'&&pos===aim?walk(-1):step(-1)}else if(e.key==='Home')fly(where?1:0);else if(e.key==='End')fly(Q.length-(where?2:1))});
$('act').onclick=()=>{fillTo=1-fillTo;dirty=1};
$('brand').onclick=()=>{if(START){location.href=BASE+'index.html';return}if(where)leave();fly(0)};$('crumb').onclick=()=>fly(1);$('ix').onclick=()=>{if(where)leave();else if(Math.round(pos)<J)trip?jump(J):fly(J)};

function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);g.imageSmoothingQuality='high';measure();place();if(rig){rig.size(W,H,d);sharp()}shown='';dirty=1}
const route=()=>{const s=START||location.hash.slice(1);if(PHOTOS[s]){if(where!==s)enter(s,0)}else if(where||!Q.length)use(HOME,'',where?J:0)};
addEventListener('resize',size);addEventListener('popstate',route);
document.fonts.load('500 100px Hanken','MosieAtelier').catch(()=>{}).then(()=>{L=lay();route();size();requestAnimationFrame(tick);if(trip)load()});
/* the camera is built after the name is on screen; if it cannot be, the "o" opens onto the album */
function load(){const plain=()=>{if(rig)return;const n=pos;HOME.splice(1,J-1);if(!where)pos=aim=Math.max(0,n-J+1);J=1;trip=false;last=-1;shown='';dirty=1};const s=document.createElement('script');s.src=BASE+'camera.js';s.onerror=plain;
  s.onload=()=>requestAnimationFrame(async()=>{try{const c=await CAMERA.start($('gl'),pad(768));c.film(REEL.at,REEL.T);$('gl').addEventListener('webglcontextrestored',()=>dirty=1);Promise.race([Promise.all([600,700].map(w=>document.fonts.load(w+' 20px Hanken'))).then(()=>c.ready)]).then(()=>{let w=W,h=H;const fit=()=>{w=W;h=H;c.album(L.x,L.y,L.pw);c.size(W,H,Math.min(devicePixelRatio||1,2))};fit();COVERS.forEach(get);let ms=0;
    /* one small job per frame, so that the name never stands still: every stage once, the covers, then how fast this machine draws: that sets the sharpness, once, before the film */
    const jobs=[1.5,2.5,2.84,3.5,4.4].map(j=>()=>c.warm(j)).concat(()=>{upload();dirty=1},[1.6,2.46].map(j=>()=>{ms=Math.max(ms,c.cost(j))}));
    const go=()=>{if(jobs.length){jobs.shift()();c.done().then(()=>requestAnimationFrame(go))}else{if(w!==W||h!==H)fit();rig=c;room=clamp(beat*.74,7.5,12.4);if(ms>room)res=clamp(res*Math.sqrt(room/ms),.6,1);sharp();shown='';dirty=1;slowness=0;held=performance.now()+2500;awake=performance.now()}};go()})}catch(e){console.warn(e);plain()}});document.head.append(s)}
}
