// ===== Tahap 4: sinematik =====
const NODEOF={S1:0,S2:2,S3:3,S4:1},SNAME={S1:'S1 hulu',S2:'S2 gorong-gorong',S3:'S3 saluran penghubung',S4:'S4 badan jalan'};
const STAT=[['Aman','#2fd45f'],['Waspada','#f0d020'],['Siaga','#f08a1c'],['Awas','#e02a2a']];
function lvl(f){return f>1?3:f>.8?2:f>.5?1:0}
const V3=THREE.Vector3,$=id=>document.getElementById(id);
const TS=+new URLSearchParams(location.search).get('ts')||1;
let film=false,cur=null,DIR=null,S=fresh('biasa',false),TW=[],INFO=null,lastBd=-1;
const skyN=new THREE.Color(dark?'#12171b':'#dfe5e8'),skyR=new THREE.Color(dark?'#2b343b':'#9aa5ad');
// otak, jalur data, truk
const HUB=new V3(X.pos[0],14,X.pos[1]);
const hub=new THREE.Mesh(new THREE.OctahedronGeometry(2.4),new THREE.MeshBasicMaterial({color:'#ffb347'}));hub.position.copy(HUB);G.konsep.add(hub);
const pk=[];
function mkLine(a,b,col){return new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),new THREE.LineBasicMaterial({color:col,transparent:true,opacity:.75}))}
function packets(a,b,col,n,grp){grp.add(mkLine(a,b,col));for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.55,8,6),new THREE.MeshBasicMaterial({color:col}));grp.add(m);pk.push({a,b,u:i/n,m})}}
const LINK=new THREE.Group();sc.add(LINK);LINK.visible=false;
for(const k in X.S){const q=X.S[k];packets(new V3(q[0],6.5,q[1]),HUB,'#35c6ff',3,LINK)}
const AG={};
for(const [k,v] of Object.entries({kolam:new V3((X.kolam[0]+X.kolam[2])/2,4,(X.kolam[1]+X.kolam[3])/2),byp:new V3(X.pipa_bypass[0][0],3,X.pipa_bypass[0][1]),papan:new V3(X.papan[0],6,X.papan[1])})){const g=new THREE.Group();sc.add(g);g.visible=false;packets(HUB,v,'#ffb347',3,g);AG[k]=g}
const AGc=new THREE.Group();sc.add(AGc);AGc.visible=false;let crewLine=mkLine(HUB,HUB.clone(),'#ffb347');AGc.add(crewLine);
{const g=new THREE.Group();const bd=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.2,5.5),M('#e08a1e'));bd.position.y=1.8;g.add(bd);
 const cb=new THREE.Mesh(new THREE.BoxGeometry(2.4,1.8,1.8),M('#c9c9c0'));cb.position.set(0,1.6,3.6);g.add(cb);
 for(const sx of [-1,1])for(const sz of [-1.8,2.8]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.4,10),M('#222'));w.rotation.z=Math.PI/2;w.position.set(sx*1.3,.55,sz);g.add(w)}
 g.visible=false;sc.add(g);TRK=g}
// rumah pompa, pipa buang, semburan ke sungai
const PWm=M('#e08a1e'),PUMP=new V3(88,0,-101),OUTF=new V3(82,1.8,-158),LAND=new V3(79,.3,-167);
{const g=new THREE.Group();g.position.set(PUMP.x,0,PUMP.z);
 const hs=new THREE.Mesh(new THREE.BoxGeometry(4.5,3,3.6),M('#6b8aa8'));hs.position.y=1.5;g.add(hs);
 const rf=new THREE.Mesh(new THREE.BoxGeometry(5.1,.3,4.2),M('#3d4f63'));rf.position.y=3.15;g.add(rf);
 const mt=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,1.6,10),M('#c9c9c0'));mt.position.set(0,.8,2.6);mt.rotation.z=Math.PI/2;g.add(mt);
 const st=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,3,8),M('#6b7176'));st.position.set(2.7,1.3,1.4);g.add(st);
 G.konsep.add(g)}
dashed([[88,-104],[88,-130],[82,-157]],.5,PWm);
const JET=[];for(let i=0;i<22;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.45,6,5),new THREE.MeshBasicMaterial({color:'#d9f3ff',transparent:true,opacity:.9}));m.visible=false;sc.add(m);JET.push({m,u:i/22})}
const RIP=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.RingGeometry(.8,1.1,24),new THREE.MeshBasicMaterial({color:'#e6f4fb',transparent:true,opacity:.6,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(LAND.x,.42,LAND.z);m.visible=false;sc.add(m);return {m,u:i/3}});
AG.pump=new THREE.Group();sc.add(AG.pump);AG.pump.visible=false;packets(HUB,new V3(88,4,-101),'#ffb347',3,AG.pump);
// pintu air, tanggul lapangan, penunjuk tinggi air, aliran di pipa, semburan masuk
const LBI={};LB.forEach((l,i)=>{if(l.id)LBI[l.id]=lbEls[i]});
const GATES=[];
function gate(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;
 for(const sx of [-1.8,1.8]){const p=new THREE.Mesh(new THREE.BoxGeometry(.35,3.6,.5),M('#6b7176'));p.position.set(sx,1.8,0);g.add(p)}
 const top=new THREE.Mesh(new THREE.BoxGeometry(4,.3,.5),M('#6b7176'));top.position.y=3.7;g.add(top);
 const pl=new THREE.Mesh(new THREE.BoxGeometry(3.3,2.4,.3),M('#e08a1e'));pl.position.y=1.2;g.add(pl);
 G.konsep.add(g);GATES.push(pl);return pl}
const GB=gate(-62.5,-6,.5),GK=gate(24.4,-102.1,1.0);
{const [x0,z0,x1,z1]=X.lap,w=x1-x0,h=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,mB=M('#9a8a5a');
 for(const [bw,bh,px,pz] of [[w+2,1.6,cx,z0-.8],[w+2,1.6,cx,z1+.8],[1.6,h,x0-.8,cz],[1.6,h,x1+.8,cz]]){const m=new THREE.Mesh(new THREE.BoxGeometry(bw,1.1,bh),mB);m.position.set(px,.55,pz);G.konsep.add(m)}
 LW.material.color.set('#4f87a8')}
const GAU={};
function gauge(key,x,z,H){const g=new THREE.Group();g.position.set(x,0,z);
 const po=new THREE.Mesh(new THREE.BoxGeometry(.4,H,.4),M('#e8e8e0'));po.position.y=H/2;g.add(po);
 for(let i=1;i<=4;i++){const tk=new THREE.Mesh(new THREE.BoxGeometry(1.1,.12,.5),M('#222'));tk.position.y=H*i/5;g.add(tk)}
 const mk=new THREE.Mesh(new THREE.BoxGeometry(1.3,.4,.7),new THREE.MeshBasicMaterial({color:'#2fd4ff'}));mk.position.set(.9,.3,0);g.add(mk);
 G.konsep.add(g);GAU[key]=mk;mk.userData.H=H}
gauge('kol',X.kolam[0]-2.5,X.kolam[3]+2,4.5);gauge('lap',X.lap[0]-2.5,X.lap[3]+2,4.5);
function mkFlow(pts,n,col,rad){const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
 const ms=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(rad,8,6),new THREE.MeshBasicMaterial({color:col}));m.visible=false;sc.add(m);ms.push({m,u:i/n})}
 return {pts,cum,tot:cum[cum.length-1],ms}}
function flowPos(F,u){const T=F.tot*u;let i=1;while(i<F.pts.length-1&&F.cum[i]<T)i++;const t=(T-F.cum[i-1])/(F.cum[i]-F.cum[i-1]||1),a=F.pts[i-1],b=F.pts[i];return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
const FLB=mkFlow(X.pipa_bypass,16,'#7fe3ff',.75),FLK=mkFlow(X.pipa_kolam,10,'#7fe3ff',.75),FLP=mkFlow([[88,-104],[88,-130],[82,-157]],14,'#7fe3ff',.75);
function mkJet(from,to,n){const a=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.4,6,5),new THREE.MeshBasicMaterial({color:'#d9f3ff',transparent:true,opacity:.9}));m.visible=false;sc.add(m);a.push({m,u:i/n})}
 const rg2=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.RingGeometry(.8,1.1,24),new THREE.MeshBasicMaterial({color:'#e6f4fb',transparent:true,opacity:.6,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.visible=false;sc.add(m);return {m,u:i/3}});
 return {from,to,a,rg:rg2}}
const JB=mkJet(new V3(5,1.2,-20),new V3(14,.9,-20),16),JK=mkJet(new V3(50,1.2,-88),new V3(57,.95,-87),14);
// sampah hanyut menuju sumbatan
const FT=[];{const cols=['#f2f2ee','#3f7bd1','#a07a48','#5aa9d6','#222a30'];
 for(let i=0;i<32;i++){const m=new THREE.Mesh(i%3?TG.bag:TG.box,TM[i%3?'bag':'box'][i%2]);m.userData={seg:0,u:Math.random(),n:i<16?2:3,th:(i%16+1)/16};if(i%3)m.scale.setScalar(.9);m.visible=false;sc.add(m);FT.push(m)}}
const TP=[[-12,-54],[-19.3,-64.7],[-25,-70.5],[-31.8,-64.8],[-48.6,-44.8],[-61,-21.8],[-69.2,-4],[-73.8,11],[-77.7,29],[-81.3,43],[-84.2,54],[-87.3,65]];
{const g=new THREE.Mesh(new THREE.BoxGeometry(4.2,.25,5.5),M('#b8b8b0'));g.position.set(-22.15,1.15,-67.6);g.rotation.y=Math.atan2(-.70,-.72);G.konsep.add(g)}
const TPl=(()=>{let c=0;return TP.map((p,i)=>{if(i)c+=Math.hypot(p[0]-TP[i-1][0],p[1]-TP[i-1][1]);return {p,s:c}})})();
function atPath(u){const T=TPl[TPl.length-1].s*Math.max(0,Math.min(1,u));let i=1;while(i<TPl.length-1&&TPl[i].s<T)i++;const a=TPl[i-1],b=TPl[i],t=(T-a.s)/(b.s-a.s||1);return [a.p[0]+(b.p[0]-a.p[0])*t,a.p[1]+(b.p[1]-a.p[1])*t,Math.atan2(b.p[0]-a.p[0],b.p[1]-a.p[1])]}
const US2=(()=>{let c=0;for(let i=1;i<=10;i++)c+=Math.hypot(TP[i][0]-TP[i-1][0],TP[i][1]-TP[i-1][1]);return c/TPl[TPl.length-1].s})();
function truckAt(S){const ev=S.ev,t=S.t;let u=0,off=0;
 if(S.nadi&&ev.det!=null&&t>=ev.det){if(t<ev.cs2)u=US2*(t-ev.det)/(ev.cs2-ev.det);else{const end=ev.cs3!=null?ev.cs3+12:ev.cs2+12;u=US2;if(ev.cs3!=null&&t>=ev.cs3-3)u=US2+(1-US2)*Math.min(1,(t-(ev.cs3-3))/3);if(t>=end){const f=ev.cs3!=null?1:US2;u=Math.max(0,f*(1-(t-end)/15))}}}
 const q=atPath(u),s=u*TPl[TPl.length-1].s,sa=TPl[1].s,sb=TPl[2].s,hh=Math.max(0,Math.min(1,(s-(sa-2.5))/2.5,(sb+2.5-s)/2.5));return [q[0]+off,q[1],q[2],1.28*hh]}
function drawBoard(st){if(!BCv||st===lastBd)return;lastBd=st;const c=BCv.getContext('2d');
 const D=[['#0f5a2c','JALAN','AMAN',34],['#8a5a00','HATI-HATI','AIR NAIK',28],['#8a1c1c','TERGENANG','ALIH RUTE',27]][st];
 c.fillStyle=D[0];c.fillRect(0,0,256,128);c.fillStyle='#fff6e0';c.font='bold '+D[3]+'px sans-serif';c.textAlign='center';c.fillText(D[1],128,56);c.fillText(D[2],128,98);BTex.needsUpdate=true}
function applyState(){
 const f=S.h.map((h,i)=>h/P.D[i]);
 segs.forEach(sg=>{const i=sg.node,v=Math.min(1.05,Math.max(.04,f[i]));sg.wt.scale.y=v;sg.wt.position.y=.1+v/2;
  const fd=S.flood[i];sg.fl.visible=fd>.3;if(fd>.3){const w=3.4+Math.min(1,fd/30)*10,th=.05+Math.min(fd,40)/40*.7;sg.fl.scale.set(w,th,1);sg.fl.position.y=.35+th/2;sg.fl.material.opacity=.7+Math.min(.25,fd/60)}
  sg.wt.material.color.set(f[i]>1?'#7e5f38':'#7a6a4f');});
 TR2.forEach((m,i)=>m.visible=i<TR2.length*Math.min(1,S.c2/.85));TR3.forEach((m,i)=>m.visible=i<TR3.length*Math.min(1,S.c3/.85));
 for(const k in NODEOF){const l=lvl(f[NODEOF[k]]);LED[k].color.set(STAT[l][1]);const el=lbEls.find((e,i)=>LB[i].id===k);if(el){el.textContent=SNAME[k]+': '+STAT[l][0];el.style.borderColor=STAT[l][1]}}
 KW.scale.y=Math.max(.05,S.k*1.1);KW.position.y=.1+KW.scale.y/2;
 LW.visible=S.lp>.02;LW.scale.y=S.lp*.55+.02;LW.position.y=.12+LW.scale.y/2;
 PKm.color.set(S.qk>0?'#2fd4ff':'#e08a1e');PWm.color.set(S.pump?'#2fd4ff':'#e08a1e');PBm.color.set(S.qb>0?'#2fd4ff':'#e08a1e');
 drawBoard(S.board);
 updateSky(Math.min(1,S.R/40));rain.visible=S.R>.8;rg.setDrawRange(0,Math.round(NR*Math.min(1,S.R/50)));
 const tq=truckAt(S);TRK.visible=film&&S.nadi;TRK.position.set(tq[0],tq[3]||0,tq[1]);TRK.rotation.y=tq[2];
 const ev=S.ev,t=S.t;
 AG.kolam.visible=film&&S.nadi&&S.qk>0;AG.pump.visible=film&&S.nadi&&!!S.pump;AG.byp.visible=film&&S.qb>0;AG.papan.visible=film&&S.nadi&&S.board>0;
 AGc.visible=film&&S.nadi&&ev.det!=null&&t>=ev.det&&t<ev.cs2+3;crewLine.geometry.setFromPoints([HUB,new V3(tq[0],2,tq[1])]);
 GATES[0].position.y=S.qb>0?3.1:1.2;GATES[1].position.y=S.qk>0?3.1:1.2;
 GAU.kol.position.y=.3+S.k*(GAU.kol.userData.H-.6);GAU.lap.position.y=.3+S.lp*(GAU.lap.userData.H-.6);
 if(LBI.GB){LBI.GB.textContent='Pintu bypass: '+(S.qb>0?'BUKA':'tutup');LBI.GB.style.borderColor=S.qb>0?'#2fd4ff':'#e08a1e'}
 if(LBI.GK){LBI.GK.textContent='Pintu kolam: '+(S.qk>0?'BUKA':'tutup');LBI.GK.style.borderColor=S.qk>0?'#2fd4ff':'#e08a1e'}
 if(LBI.PMP){LBI.PMP.textContent='Pompa kolam: '+(S.pump?'MENYALA':'mati');LBI.PMP.style.borderColor=S.pump?'#2fd4ff':'#e08a1e'}
 if(LBI.LKOL)LBI.LKOL.textContent='Kolam retensi: '+rd(S.k*100)+'% ('+rd(S.k*P.Vk/1000).toLocaleString('id-ID')+' m³)';
 if(LBI.LLAP)LBI.LLAP.textContent='Lapangan bypass: '+rd(S.lp*100)+'% ('+rd(S.lp*P.Vl/1000).toLocaleString('id-ID')+' m³)';
 FT.forEach((m,i)=>{const c=m.userData.n===2?S.c2:S.c3;m.visible=film&&c>.1&&(i%16)<16*Math.min(1,c/.7)});
 const mx=Math.max(S.flood[0],S.flood[1],S.flood[2]);
 $('tm').textContent=cur?('Menit '+Math.floor(S.t)+' / '+MODES[cur].dur):'';$('rn').textContent='Hujan '+S.R.toFixed(0)+' mm/jam';
 $('fl').textContent='Genangan jalan '+mx.toFixed(0)+' cm';
}
// ----- narasi
const rd=n=>Math.round(n);
function chapters(mode,I){const e=I.D.ev,B=I.B,N=I.D,pk=I.peak,bm=Math.max(B.mx[0],B.mx[1],B.mx[2]),nm=Math.max(N.mx[0],N.mx[1],N.mx[2]);
 const sh=(p,t)=>()=>({p,t}),fol=()=>{const q=TRK.position;return {p:[q.x-13,11,q.z-11],t:[q.x,1,q.z]}};
 const OV=sh([-10,330,430],[0,0,0]),LOW=sh([30,150,210],[-30,0,20]),SEN=sh([-106,20,34],[-84,.8,57]),ROAD=sh([-22,20,34],[-62,0,-4]),
  HUBV=sh([8,44,-6],[-32,8,-44]),KOL=sh([140,50,-62],[80,0,-115]),BYP=sh([-70,34,18],[-12,0,-16]),KOL2=sh([14,24,-60],[50,0,-92]);
 const c=(m0,m1,sec,tag,title,text,shot,o={})=>Object.assign({m0,m1,sec,tag,title,text,shot,tr:Math.min(3,sec*.35)},o);
 if(mode==='biasa')return [
  c(0,30,7,'','Tegalluar saat cerah','Kawasan ini diambil dari data OpenStreetMap: Sungai Ci Keruh, saluran di tepi jalan, dan permukiman. Semua sensor hijau.',OV),
  c(30,e.det-10,9,'Indra','Sensor membaca saluran','Empat sensor ultrasonik mengukur tinggi air tiap menit dan mengirim datanya lewat LoRaWAN. Di S2, sampah mulai menumpuk di mulut gorong-gorong.',SEN,{link:1}),
  c(e.det-10,e.det+8,10,'Otak','Otak membandingkan prediksi dan kenyataan','Untuk hujan yang sama, air di S2 seharusnya lebih rendah. Selisihnya dibaca sebagai sumbatan, dan dugaannya naik terus.',HUBV,{link:1,bars:1}),
  c(e.det+8,e.cs2+12,11,'Tindakan','Petugas dikirim sebelum meluap','Perintah kerja masuk ke WhatsApp petugas. Truk berangkat dari pos, tiba di S2, lalu mengangkat sampah. Papan jalan berubah ke hati-hati.',fol,{bars:1}),
  c(e.cs2+12,170,8,'Tindakan','Puncak hujan lewat, jalan tetap aman','Hujan mencapai '+pk+' mm/jam. Saluran sudah bersih, jadi air terbuang normal ke Ci Keruh.',ROAD),
  c(170,216,10,'Tindakan','Hasil: pompa mengembalikan air ke sungai','Hujan reda. Pompa menyala dan membuang air kolam ke Ci Keruh, lalu saluran kembali normal.',KOL,{act:1})];
 return [
  c(0,20,6,'','Tegalluar saat cerah','Kawasan nyata dari OpenStreetMap. Sensor hijau, kolam retensi (konsep) berisi sekitar 65%.',OV),
  c(20,50,9,'Otak','Prakiraan hujan lebat, kolam dikosongkan','NADI menerima prakiraan hujan deras. Pompa kolam menyala dan membuang air ke Ci Keruh, supaya kolam punya ruang sebelum hujan tiba.',KOL,{act:1}),
  c(50,e.det+2,9,'Indra','Sampah hanyut menyumbat gorong-gorong','Hujan membawa sampah ke S2 dan S3. Sensor mencatat air yang naik lebih cepat dari biasanya.',SEN,{link:1}),
  c(e.det+2,e.det+16,9,'Otak','Sumbatan terdeteksi di S2','Air terukur melebihi prediksi untuk hujan yang sama. Otak menduga sumbatan dan langsung membuat perintah kerja.',HUBV,{link:1,bars:1}),
  c(e.det+16,e.cs2+12,9,'Tindakan','Petugas berangkat ke titik sumbatan','Truk pembersih menuju S2, lalu S3. Papan jalan memberi peringatan ke pengendara.',fol,{bars:1}),
  c(e.cs2+12,e.byp+13,9,'Tindakan','Pintu bypass dibuka, air dialihkan ke lapangan','Selagi petugas bekerja, air tetap naik. Pintu bypass di dekat S4 terangkat, air mengalir lewat pipa ke lapangan yang jadi tempat tampung sementara.',BYP,{act:1,fill:1}),
  c(e.byp+13,e.byp+32,9,'Tindakan','Sebagian air masuk ke kolam retensi','Pintu di hulu (dekat S1) ikut terbuka. Air masuk ke kolam yang sudah dikosongkan, sehingga volume ke hilir berkurang.',KOL2,{act:1,fill:1}),
  c(e.byp+30,170,8,'Tindakan','Puncak hujan, jalan terlindungi','Hujan mencapai '+pk+' mm/jam. Genangan tertinggi di jalan: '+rd(nm)+' cm.',ROAD),
  c(170,216,10,'Tindakan','Hasil: pompa mengembalikan air ke sungai','Hujan reda. Pompa menyala lagi dan membuang air kolam ke Ci Keruh, sementara air di lapangan surut perlahan.',KOL,{act:1})];
}
function buildInfo(mode){const D=fresh(mode,true),B=fresh(mode,false),T=fresh(mode,false,.02);TW=[];let peak=0;
 for(let i=0;i<MODES[mode].dur;i++){TW.push(T.h.slice());step(T,1);step(D,1);step(B,1);peak=Math.max(peak,D.R)}
 return {D,B,peak:rd(peak)}}
// ----- sutradara
function setCh(i){DIR.i=i;DIR.t=0;const c=DIR.ch[i];DIR.cf=cam.position.clone();DIR.tf=ctl.target.clone();
 $('ct').textContent=c.title;$('cx').textContent=c.text;$('bars').hidden=!c.bars;
 document.querySelectorAll('.tags span').forEach(x=>x.classList.toggle('on',x.dataset.g===c.tag));
 LINK.visible=!!c.link}
function startFilm(mode){cur=mode;S=fresh(mode,true);INFO=buildInfo(mode);lastBd=-1;
 film=true;document.body.classList.remove('free');ctl.enabled=false;
 ['intro','end'].forEach(x=>$(x).hidden=true);['hud','cap'].forEach(x=>$(x).hidden=false);
 const ch=chapters(mode,INFO);DIR={mode,ch,i:0,t:0,el:0,tot:ch.reduce((a,c)=>a+c.sec,0),paused:false,done:false};
 $('pp').textContent='Jeda';setCh(0);applyState()}
function finish(){DIR.done=true;LINK.visible=false;['hud','cap'].forEach(x=>$(x).hidden=true);$('end').hidden=false;
 const B=INFO.B,D=INFO.D,bm=Math.max(B.mx[0],B.mx[1],B.mx[2]),dm=Math.max(D.mx[0],D.mx[1],D.mx[2]);
 $('et').textContent=MODES[cur].name+': hasil simulasi';
 const lead=B.ev.bd2!=null&&D.ev.det!=null?Math.round(B.ev.bd2-D.ev.det):null;
 const rows=[['Genangan jalan tertinggi',rd(bm)+' cm',rd(dm)+' cm'],['Jalan mulai tergenang',B.ev.bd2!=null?'menit '+rd(B.ev.bd2):'tidak tergenang',D.ev.bd2!=null?'menit '+rd(D.ev.bd2):'tidak tergenang'],
  ['Sumbatan diketahui petugas','setelah banjir','menit '+rd(D.ev.det)+(lead>0?' ('+lead+' menit lebih awal)':'')],['Sumbatan dibersihkan','manual, setelah banjir','menit '+rd(D.ev.cs2)],
  ['Kolam retensi terisi','tidak ada',rd(D.k*100)+'% (akhir)'],['Lapangan bypass terisi','tidak ada',rd(D.lp*100)+'% (akhir)']];
 $('eb').innerHTML=rows.map(r=>'<tr><td>'+r.join('</td><td>')+'</td></tr>').join('');
 $('en').textContent='Angka berasal dari model hidrolik sederhana dengan parameter asumsi, bukan data lapangan atau kalibrasi. Nilai yang berarti adalah urutan kejadiannya.'}
function exitFilm(toFree){film=false;DIR=null;LINK.visible=false;Object.values(AG).forEach(g=>g.visible=false);AGc.visible=false;
 ['hud','cap','end'].forEach(x=>$(x).hidden=true);S=fresh('biasa',false);cur=null;lastBd=-1;applyState();ctl.enabled=true;
 if(toFree){$('intro').hidden=true;document.body.classList.add('free');go('miring')}else{$('intro').hidden=false;document.body.classList.remove('free');go('miring')}}
$('back').onclick=()=>exitFilm(false);
$('pB').onclick=()=>startFilm('biasa');$('pD').onclick=()=>startFilm('deras');
$('free').onclick=()=>exitFilm(true);$('free2').onclick=()=>exitFilm(true);$('other').onclick=()=>exitFilm(false);$('again').onclick=()=>startFilm(DIR.mode);$('ex').onclick=()=>exitFilm(false);
$('pp').onclick=()=>{DIR.paused=!DIR.paused;$('pp').textContent=DIR.paused?'Lanjut':'Jeda'};
$('nx').onclick=()=>{if(DIR.i<DIR.ch.length-1)setCh(DIR.i+1);else finish()};
addEventListener('keydown',e=>{if(e.code==='Space'&&film&&DIR&&!DIR.done&&e.target.tagName!=='BUTTON'){e.preventDefault();$('pp').click()}});
window.NADI={jump:i=>{DIR.i=i;setCh(i)},get d(){return DIR},get s(){return S}};
function camUpdate(){const c=DIR.ch[DIR.i],s=c.shot(),k=rm?1:Math.min(1,DIR.t/c.tr),e=k*k*(3-2*k);
 const p=new V3(...s.p),t=new V3(...s.t);
 p.sub(t).multiplyScalar(window.GS?GS.k:1).add(t);
 if(!rm&&DIR.t>c.tr){const a=.03*(DIR.t-c.tr),o=p.clone().sub(t),ca=Math.cos(a),sa=Math.sin(a);p.set(t.x+o.x*ca-o.z*sa,p.y,t.z+o.x*sa+o.z*ca)}
 cam.position.lerpVectors(DIR.cf,p,e);ctl.target.lerpVectors(DIR.tf,t,e)}
let last=performance.now();
function tick(){const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;
 if(film&&DIR&&!DIR.done){
  if(!DIR.paused){DIR.t+=dt*TS;DIR.el+=dt*TS;if(DIR.t>=DIR.ch[DIR.i].sec){if(DIR.i<DIR.ch.length-1)setCh(DIR.i+1);else{finish();return}}}
  const c=DIR.ch[DIR.i],m=c.m0+(c.m1-c.m0)*Math.min(1,DIR.t/c.sec);while(S.t<m-1e-6&&S.t<MODES[cur].dur)step(S,1);
  applyState();camUpdate();$('pg').style.width=Math.min(100,DIR.el/DIR.tot*100)+'%';
  if(!$('bars').hidden){const i2=Math.min(MODES[cur].dur-1,Math.floor(S.t)),ex=TW[i2][2]/P.D[2]*100,ms=S.h[2]/P.D[2]*100,cl=Math.max(S.c2,S.c3>.3?S.c3:0)*100;
   $('b1').style.width=Math.min(100,ex)+'%';$('b2').style.width=Math.min(100,ms)+'%';$('b3').style.width=Math.min(100,cl)+'%';$('v1').textContent=rd(ex)+'%';$('v2').textContent=rd(ms)+'%';$('v3').textContent=rd(cl)+'%'}}
 const run=film&&DIR&&!DIR.done&&!DIR.paused;
 const spd=run?1:film?0:1;
 FL.forEach(m=>{const u0=m.userData.u,p=onPath(PN,u0);const node=p[3]<9?SEGN[p[3]]:p[3]<11?2:3;
  const v=film?(1.2+9*Math.min(1,S.Q[node]/900)):1.2;m.userData.u=(u0+v*dt*spd+PN.total)%PN.total;
  const y=p[3]<9?.15+Math.min(1.05,Math.max(.04,S.h[node]/P.D[node]))+.04:.25;m.position.set(p[0],y,p[1]);m.rotation.y=p[2]});
 RF.forEach(m=>{m.userData.u=(m.userData.u+(film&&S.R>10?6:3.5)*dt*spd+RN.total)%RN.total;const p=onPath(RN,m.userData.u);m.position.set(p[0]+Math.cos(p[2])*3*Math.sin(m.userData.u),.28,p[1]-Math.sin(p[2])*3*Math.sin(m.userData.u));m.rotation.y=p[2]});
 if(rain.visible){const pa=rg.attributes.position,v=pa.array;for(let i=0;i<NR;i++){v[i*3+1]-=70*dt*spd;if(v[i*3+1]<0)v[i*3+1]+=120}pa.needsUpdate=true}
 for(const q of pk){if(!q.m.parent||!q.m.parent.visible)continue;q.u=(q.u+dt*spd*.55)%1;q.m.position.lerpVectors(q.a,q.b,q.u)}
 hub.rotation.y+=dt*.8;
 animWater(dt,spd);
 gameTick(dt,run);
 const act=film&&S.nadi;
 for(const [F,on,sp] of [[FLB,act&&S.qb>0,.35],[FLK,act&&S.qk>0,.3],[FLP,act&&!!S.pump,.25]])for(const q of F.ms){q.m.visible=on;if(!on)continue;if(run)q.u=(q.u+dt*sp)%1;const p=flowPos(F,q.u);q.m.position.set(p[0],.95,p[1])}
 for(const [J,on] of [[JB,act&&S.qb>0],[JK,act&&S.qk>0]]){for(const j of J.a){j.m.visible=on;if(!on)continue;if(run)j.u=(j.u+dt*1.0)%1;const u=j.u;j.m.position.set(J.from.x+(J.to.x-J.from.x)*u,J.to.y+Math.sin(u*Math.PI)*1.6+(1-u)*(J.from.y-J.to.y),J.from.z+(J.to.z-J.from.z)*u)}
  for(const r of J.rg){r.m.visible=on;if(!on)continue;if(run)r.u=(r.u+dt*.5)%1;r.m.position.set(J.to.x,J.to.y,J.to.z);r.m.scale.setScalar(1+r.u*5);r.m.material.opacity=.6*(1-r.u)}}
 const pon=film&&S.nadi&&!!S.pump&&run;
 JET.forEach(j=>{j.m.visible=film&&S.nadi&&!!S.pump;if(!j.m.visible)return;if(run)j.u=(j.u+dt*.9)%1;const u=j.u;j.m.position.set(OUTF.x+(LAND.x-OUTF.x)*u,.3+Math.sin(u*Math.PI)*2.6+(1-u)*1.5,OUTF.z+(LAND.z-OUTF.z)*u)});
 RIP.forEach(r=>{r.m.visible=film&&S.nadi&&!!S.pump;if(!r.m.visible)return;if(run)r.u=(r.u+dt*.5)%1;r.m.scale.setScalar(1+r.u*7);r.m.material.opacity=.6*(1-r.u)});
 FT.forEach(m=>{if(!m.visible)return;const d=m.userData;if(run)d.u+=dt*.05*(1.1-d.u*.9);if(d.u>1)d.u=Math.random()*.2;
  const L=d.n===2?26:9,mouth=d.n===2?PN[9].s-1:PN[11].s+9.5,uu=Math.max(0,Math.min(1,d.u)),p=onPath(PN,mouth-L*(1-uu)*(.35+.65*d.th));
  const node=d.n===2?2:3;m.position.set(p[0]+Math.sin(d.th*9+d.u*6)*.35,.15+Math.min(1.05,Math.max(.04,S.h[node]/P.D[node]))+.1,p[1]);m.rotation.y=p[2]+d.th*5});
}
