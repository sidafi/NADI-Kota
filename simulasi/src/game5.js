// ===== Tampilan game (opsional): miniatur tilt-shift, cipratan hujan, misi, notifikasi, sensor berkedip =====
window.GS={k:1,t:1};const GKF=1.25,FOV0=cam.fov,FOV1=34;let GAME=false;
{const st=document.createElement('style');st.textContent=`
#gmb{position:fixed;right:16px;top:84px;z-index:8;font-size:13px;font-weight:700;padding:6px 12px;min-height:34px;background:var(--panel);border:2px solid #16202b;border-radius:999px;box-shadow:0 3px 0 #16202b}
#gmb[aria-pressed=true]{background:#ffd23f;color:#16202b}
.ts{position:fixed;left:0;right:0;pointer-events:none;z-index:3;display:none;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
body.game .ts{display:block}
#tsT{top:0;height:22%;-webkit-mask-image:linear-gradient(#000,transparent);mask-image:linear-gradient(#000,transparent)}
#tsB{bottom:0;height:24%;-webkit-mask-image:linear-gradient(transparent,#000);mask-image:linear-gradient(transparent,#000)}
body.game #c{filter:saturate(1.3) contrast(1.05)}
body.game .lb{z-index:4;border-width:2px;font-weight:700}
body.game .p{border:2px solid #16202b;box-shadow:0 4px 0 #16202b;border-radius:14px}
@keyframes blk{50%{box-shadow:0 0 0 6px var(--gc,#f0d020)}}
body.game .lb.blink{animation:blk .9s infinite}
#msn{position:fixed;left:16px;top:16px;z-index:6;width:250px;display:none;font-size:13px}
body.game #msn:not([hidden]){display:block}
#msn h3{margin:0 0 6px;font-size:14px;display:flex;justify-content:space-between}
#msn ul{list-style:none;margin:0;padding:0;display:grid;gap:5px}
#msn li{display:flex;gap:8px;align-items:center;color:var(--mut)}
#msn li i{flex:none;width:16px;height:16px;border-radius:50%;border:2px solid #16202b;background:#fff;font-style:normal;font-size:11px;line-height:12px;text-align:center;font-weight:800}
#msn li.ok{color:var(--ink)}#msn li.ok i{background:#2fd45f}#msn li.ok i::after{content:"\\2713"}
#msn li.na i{background:#d0d5da}
#msn li.on{color:var(--ink);font-weight:700}#msn li.on i{background:#ffd23f;animation:pls 1s infinite}
@keyframes pls{50%{transform:scale(1.25)}}
#ntf{position:fixed;right:16px;top:130px;z-index:6;width:280px;display:none;flex-direction:column;gap:8px;pointer-events:none}
body.game #ntf{display:flex}
.nt{background:var(--panel);border:2px solid #16202b;border-left:8px solid #2f7dd1;border-radius:10px;box-shadow:0 3px 0 #16202b;padding:7px 10px;font-size:13px;font-weight:600;animation:nin .25s ease-out;transition:opacity .5s,transform .5s}
.nt.out{opacity:0;transform:translateX(30px)}
@keyframes nin{from{opacity:0;transform:translateX(30px)}}
@media(max-width:1000px){#msn{top:auto;bottom:210px;width:210px}#ntf{width:220px}}
@media(prefers-reduced-motion:reduce){body.game .lb.blink,#msn li.on i{animation:none}}`;document.head.appendChild(st);
 const mk=(t,id,c,h)=>{const d=document.createElement(t);d.id=id;if(c)d.className=c;if(h)d.innerHTML=h;document.body.appendChild(d);return d};
 mk('div','tsT','ts');mk('div','tsB','ts');
 var msn=mk('div','msn','p','<h3>Misi <em id="mc" style="font-style:normal"></em></h3><ul id="ml"></ul>');msn.hidden=true;
}
const MIS=[['Pantau sensor S1 sampai S4',(S,t)=>t>=8],['Deteksi sumbatan lebih awal',(S,t)=>S.nadi&&S.ev.det!=null&&t>=S.ev.det],['Kirim petugas ke S2 dan S3',(S,t)=>S.nadi&&S.ev.cs2!=null&&t>=S.ev.cs2],
 ['Alihkan air ke kolam atau bypass (bila perlu)',null],['Jaga jalan tetap aman',null]];
const ml=document.getElementById('ml');ml.innerHTML=MIS.map(m=>'<li><i></i><span>'+m[0]+'</span></li>').join('');
const seen=new Set();let lastT=0,lvlPrev={};const mseen={};
function once(k){seen.add(k)}
// cipratan hujan (instancing, shader sederhana)
const SPN=320,spPh=new Float32Array(SPN),spG=new THREE.RingGeometry(.55,1,14);spG.rotateX(-Math.PI/2);spG.setAttribute('ph',new THREE.InstancedBufferAttribute(spPh,1));
const spU={time:{value:0},inten:{value:1}};
const spM=new THREE.ShaderMaterial({uniforms:spU,transparent:true,depthWrite:false,vertexShader:'attribute float ph;uniform float time;varying float vA;void main(){float a=fract(time*.85+ph);vA=(1.-a)*(1.-a);vec3 p=position*(.3+a*1.6);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);}',fragmentShader:'varying float vA;uniform float inten;void main(){gl_FragColor=vec4(1.,1.,1.,vA*.75*inten);}'});
const spI=new THREE.InstancedMesh(spG,spM,SPN);spI.frustumCulled=false;spI.visible=false;sc.add(spI);
{const o=new THREE.Object3D();let n=0;const put=(x,y,z,s)=>{if(n>=SPN)return;o.position.set(x,y,z);o.scale.setScalar(s);o.updateMatrix();spI.setMatrixAt(n,o.matrix);spPh[n]=rnd();n++};
 const along=(pl,w,y,cnt,s)=>{const tot=pl.reduce((a,p,i)=>a+(i?Math.hypot(p[0]-pl[i-1][0],p[1]-pl[i-1][1]):0),0);for(let c=0;c<cnt;c++){let d=rnd()*tot,i=1;while(i<pl.length-1&&d>Math.hypot(pl[i][0]-pl[i-1][0],pl[i][1]-pl[i-1][1])){d-=Math.hypot(pl[i][0]-pl[i-1][0],pl[i][1]-pl[i-1][1]);i++}
  const a=pl[i-1],b=pl[i],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,t=Math.min(1,d/L),nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L,off=(rnd()-.5)*w;put(a[0]+(b[0]-a[0])*t+nx*off,y,a[1]+(b[1]-a[1])*t+nz*off,s*(.6+rnd()*.8))}};
 along(RIV,21,.17,150,1.1);for(const w of D.water)if(w.k!=='river')along(w.p,2,.13,14,.6);
 for(const r of D.roads)if(r.k==='unclassified')along(r.p,4.6,.3,22,.9);
 spI.count=n;spI.instanceMatrix.needsUpdate=true;spG.attributes.ph.needsUpdate=true;spI.userData.n=n}
function setGame(v){GAME=v;document.body.classList.toggle('game',v);GS.t=v?GKF:1; if(!film)go(window.__v||'miring');applyState();if(!v){lbEls.forEach(e=>e.classList.remove('blink'));spI.visible=false;msn.hidden=true}}
setGame(true);
function gameTick(dt,run){
 GS.k+=(GS.t-GS.k)*Math.min(1,dt*3.5);const fv=FOV0+(FOV1-FOV0)*((GS.k-1)/(GKF-1));if(Math.abs(cam.fov-fv)>.01){cam.fov=fv;cam.updateProjectionMatrix()}
 if(!GAME)return;
 const now=performance.now(),inF=film&&DIR&&!DIR.done;
 spU.time.value=now/1000;const R=inF?S.R:0;spI.visible=R>.8;if(spI.visible)spI.count=Math.round(spI.userData.n*Math.min(1,R/45));
 for(const k in NODEOF){const f=S.h[NODEOF[k]]/P.D[NODEOF[k]],l=lvl(f);const el=LBI[k]||lbEls.find((e,i)=>LB[i].id===k);
  if(l>=1){const b=.45+.55*(Math.sin(now*.008)*.5+.5);LED[k].color.set(STAT[l][1]).multiplyScalar(b)}
  if(el){el.classList.toggle('blink',l>=1);el.style.setProperty('--gc',STAT[l][1])}
  }
 msn.hidden=!inF;if(!inF)return;
 const t=S.t,ev=S.ev,dur=MODES[cur].dur;if(t<lastT-1){seen.clear();lvlPrev={};for(const k in mseen)delete mseen[k]}lastT=t;
 if(S.nadi&&ev.det!=null&&t>=ev.det)once('det','NADI mendeteksi sumbatan di S2. Petugas dikirim.','#e02a2a');
 if(S.nadi&&ev.cs2!=null&&t>=ev.cs2)once('cs2','Petugas tiba dan mulai membersihkan S2.','#2fd45f');
 if(S.nadi&&ev.cs3!=null&&t>=ev.cs3)once('cs3','Petugas pindah ke S3.','#2fd45f');
 if(S.qk>0){once('qk','Pintu kolam dibuka: air dialihkan ke kolam retensi.','#2fd4ff');mseen.alih=1}
 if(S.qb>0){once('qb','Pintu bypass dibuka: air mengalir ke lapangan.','#2fd4ff');mseen.alih=1}
 if(S.pump)once('pump','Pompa menyala: kolam dikosongkan ke sungai.','#2fd4ff');
 if(S.nadi&&S.board===1)once('b1','Papan jalan: HATI-HATI, air naik.','#f0a020');
 if(S.nadi&&S.board===2)once('b2','Papan jalan: ALIH RUTE.','#e02a2a');
 const mx=Math.max(...S.mx),end=t>=dur-8;if(end&&mx<1)once('ok','Jalan tetap aman sepanjang hujan.','#2fd45f');
 const done=[MIS[0][1](S,t),MIS[1][1](S,t),MIS[2][1](S,t),!!mseen.alih,end&&mx<1],lis=ml.children;let act=-1,cnt=0;
 done.forEach((d,i)=>{const na=i===3&&!d&&end;lis[i].classList.toggle('ok',d);lis[i].classList.toggle('na',na);if(d)cnt++;if(!d&&!na&&act<0)act=i});
 done.forEach((d,i)=>lis[i].classList.toggle('on',i===act));document.getElementById('mc').textContent=cnt+'/5'}
