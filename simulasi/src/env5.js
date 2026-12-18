// ===== Lingkungan: low-poly rapi (langit, bayangan, air, jalan, bangunan, pohon, tiang listrik) =====
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const rnd=rng(20261216);
// -- langit + kabut
const SKY={clear:[new THREE.Color(dark?'#1a2633':'#5fa8dc'),new THREE.Color(dark?'#2a3947':'#eaf3f6')],rain:[new THREE.Color('#6f7e8b'),new THREE.Color('#a9b3ba')]};
const skyU={top:{value:new THREE.Color()},bot:{value:new THREE.Color()}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(2400,24,12),new THREE.ShaderMaterial({uniforms:skyU,side:THREE.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 top;uniform vec3 bot;varying vec3 vP;void main(){float h=clamp(vP.y*1.7,0.,1.);gl_FragColor=vec4(mix(bot,top,pow(h,.65)),1.);}'}));
sky.renderOrder=-1;sc.add(sky);sc.fog=new THREE.Fog(0xeaf3f6,800,2300);
function updateSky(r){skyU.top.value.copy(SKY.clear[0]).lerp(SKY.rain[0],r);skyU.bot.value.copy(SKY.clear[1]).lerp(SKY.rain[1],r);sc.fog.color.copy(skyU.bot.value);
 sun.intensity=1.0-.55*r;hemi.intensity=.62-.1*r}
// -- bayangan
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);{const c=sun.shadow.camera;c.left=-290;c.right=290;c.top=290;c.bottom=-290;c.near=50;c.far=900;sun.shadow.bias=-.0006;sun.shadow.normalBias=.4}
// -- tekstur kanvas
function ctex(w,h,draw,rx,ry){const cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d'),w,h);const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
const tGround=ctex(512,512,(c,w,h)=>{c.fillStyle='#86a463';c.fillRect(0,0,w,h);const cl=['#789a55','#97b46a','#b3a773','#80a05a'];for(let i=0;i<260;i++){c.fillStyle=cl[i%4];c.globalAlpha=.22;const x=rnd()*w,y=rnd()*h,r=8+rnd()*26;for(const dx of [-w,0,w])for(const dy of [-h,0,h]){c.beginPath();c.ellipse(x+dx,y+dy,r,r*(.5+rnd()*.5),rnd()*3,0,6.3);c.fill()}}c.globalAlpha=1},14,14);
ground.material=new THREE.MeshLambertMaterial({map:tGround});base.material.color.set('#7a6a52');
const tPaddy=ctex(256,256,(c,w,h)=>{c.fillStyle='#a8c46e';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){c.fillStyle='#93b35a';c.fillRect(x,0,18,h);c.fillStyle='#d9e6a6';c.fillRect(x+22,0,3,h)}for(let i=0;i<300;i++){c.fillStyle='rgba(60,100,30,.25)';c.fillRect(rnd()*w,rnd()*h,2,3)}},.12,.12);
G.sawah.children.forEach(m=>{m.material=new THREE.MeshLambertMaterial({map:tPaddy})});
const tWater=ctex(256,256,(c,w,h)=>{c.fillStyle='#3f88b0';c.fillRect(0,0,w,h);for(let i=0;i<90;i++){const x=rnd()*w,y=rnd()*h,l=20+rnd()*60;c.strokeStyle=rnd()<.5?'rgba(255,255,255,.18)':'rgba(20,70,110,.22)';c.lineWidth=1+rnd()*2.2;for(const dx of [-w,0,w]){c.beginPath();c.moveTo(x+dx,y);c.quadraticCurveTo(x+dx+l/2,y+(rnd()-.5)*6,x+dx+l,y);c.stroke()}}},1,1);
const tStream=tWater.clone();tStream.needsUpdate=true;
// -- pita dengan UV
function ribbonUV(pts,w,y,mat,grp,uvLen){const n=pts.length,pos=[],uv=[],idx=[];let cum=0;
 for(let i=0;i<n;i++){let dx=0,dz=0;if(i>0){dx+=pts[i][0]-pts[i-1][0];dz+=pts[i][1]-pts[i-1][1]}if(i<n-1){dx+=pts[i+1][0]-pts[i][0];dz+=pts[i+1][1]-pts[i][1]}
  const L=Math.hypot(dx,dz)||1,nx=-dz/L,nz=dx/L;if(i>0)cum+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
  pos.push(pts[i][0]+nx*w/2,y,pts[i][1]+nz*w/2,pts[i][0]-nx*w/2,y,pts[i][1]-nz*w/2);uv.push(cum/uvLen,0,cum/uvLen,1);
  if(i<n-1){const a=2*i;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 mat.side=THREE.DoubleSide;const m=new THREE.Mesh(g,mat);grp.add(m);return m}
// -- sungai dan anak sungai: tepi lumpur + air beralur
G.sungai.clear();
const mBank=M('#8d7c5a');
ribbonUV(RIV,29,.06,mBank,G.sungai,30);
const mRiv=new THREE.MeshLambertMaterial({map:tWater});tWater.repeat.set(1,1);
const riverMesh=ribbonUV(RIV,24,.12,mRiv,G.sungai,40);
const mStr=new THREE.MeshLambertMaterial({map:tStream,color:'#c8e4f2'});tStream.repeat.set(1,1);
for(const w of D.water)if(w.k!=='river'){ribbonUV(w.p,4.6,.05,mBank,G.sungai,30);ribbonUV(w.p,2.6,.1,mStr,G.sungai,14)}
// -- jalan: trotoar, aspal, marka putus-putus
G.jalan.clear();
const mSide=M('#c5c4ba'),mAsp=M('#4e535a'),mAsp2=M('#6a6e73'),mMark=new THREE.MeshBasicMaterial({color:'#f2efe0'});
const dashG=new THREE.BoxGeometry(2.2,.06,.3),dashes=[];
for(const r of D.roads){const un=r.k==='unclassified',w=un?5.2:3.2,y=.2+(r.br?.15:0);
 ribbonUV(r.p,w+1.8,y-.04,mSide,G.jalan,10);ribbonUV(r.p,w,y,un?mAsp:mAsp2,G.jalan,10);
 if(un){let carry=0;for(let i=0;i<r.p.length-1;i++){const a=r.p[i],b=r.p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),th=Math.atan2(b[0]-a[0],b[1]-a[1]);
  for(let s=carry;s<L;s+=5){const t=s/L;dashes.push([a[0]+(b[0]-a[0])*t,y+.04,a[1]+(b[1]-a[1])*t,th])}carry=(carry+Math.ceil((L-carry)/5)*5)-L}}}
{const im=new THREE.InstancedMesh(dashG,mMark,dashes.length||1),o=new THREE.Object3D();dashes.forEach((d,i)=>{o.position.set(d[0],d[1],d[2]);o.rotation.set(0,d[3]+Math.PI/2,0);o.updateMatrix();im.setMatrixAt(i,o.matrix)});G.jalan.add(im)}
// -- bangunan: dinding, atap pelana/datar, jendela, pintu
const pip2=(x,z,pl)=>{let c=false;for(let i=0,n=pl.length;i<n;i++){const a=pl[i],b=pl[(i+1)%n];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
G.bangunan.clear();
const WALL=['#efe3cc','#e2cfae','#d9c2a2','#cfdcc6','#e8cfc0','#d4d9e0'],ROOF=['#c05a3c','#b04a33','#a5543d','#8b95a0','#6f8499','#9b4a3a'];
const winG=new THREE.BoxGeometry(1,1.2,.14),doorG=new THREE.BoxGeometry(1.1,2.1,.16),winM=M('#46688a'),doorM=M('#6e4a2c');
const wins=[],doors=[];
D.bld.forEach((b,bi)=>{const pts=b.slice();let sa=0,cx=0,cz=0;for(let i=0;i<pts.length;i++){const a=pts[i],c=pts[(i+1)%pts.length];sa+=a[0]*c[1]-c[0]*a[1];cx+=a[0];cz+=a[1]}cx/=pts.length;cz/=pts.length;const area=Math.abs(sa)/2;
 const h=area<45?3.2:area<130?3.7:area<320?5.8:6.6,wc=WALL[bi%WALL.length],rc=ROOF[(bi*7+3)%ROOF.length];
 const shp=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],-p[1])));
 const wall=new THREE.Mesh(new THREE.ExtrudeGeometry(shp,{depth:h,bevelEnabled:false}),M(wc));wall.rotation.x=-Math.PI/2;wall.position.y=.05;wall.castShadow=true;wall.receiveShadow=true;G.bangunan.add(wall);
 // kotak terorientasi terkecil
 let best=null;for(let a=0;a<90;a+=3){const t=a*Math.PI/180,c=Math.cos(t),s=Math.sin(t);let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(const p of pts){const u=p[0]*c+p[1]*s,v=-p[0]*s+p[1]*c;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}const A=(u1-u0)*(v1-v0);if(!best||A<best.A)best={A,t,c,s,u0,u1,v0,v1}}
 const bu=(best.u0+best.u1)/2,bv=(best.v0+best.v1)/2;let ha=(best.u1-best.u0)/2,hb=(best.v1-best.v0)/2,ux=best.c,uz=best.s,vx=-best.s,vz=best.c;
 if(hb>ha){[ha,hb]=[hb,ha];[ux,vx]=[vx,ux];[uz,vz]=[vz,uz]}
 const ocx=bu*best.c-bv*best.s,ocz=bu*best.s+bv*best.c;const ctr=[ocx,ocz];
 if(area>=320){const slab=new THREE.Mesh(new THREE.ExtrudeGeometry(shp,{depth:.35,bevelEnabled:false}),M('#9a9c98'));slab.rotation.x=-Math.PI/2;slab.position.y=h+.05;slab.castShadow=true;G.bangunan.add(slab)}
 else{const ea=ha+.45,eb=hb+.45,rh=Math.min(2.6,Math.max(1.1,hb*.6)),y0=h+.05;
  const P=(sx,sy,sz)=>[ctr[0]+ux*sx+vx*sz,y0+sy,ctr[1]+uz*sx+vz*sz];
  const A1=P(-ea,0,-eb),A2=P(ea,0,-eb),A3=P(ea,0,eb),A4=P(-ea,0,eb),R1=P(-ea,rh,0),R2=P(ea,rh,0);
  const v=[...A1,...A2,...R2,...A1,...R2,...R1,...A4,...R1,...R2,...A4,...R2,...A3,...A1,...A4,...R1,...A2,...R2,...A3];
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();
  const rm=new THREE.Mesh(g,M(rc,{side:THREE.DoubleSide}));rm.castShadow=true;rm.receiveShadow=true;G.bangunan.add(rm)}
 // jendela dan pintu
 const ccw=sa>0;let longest=-1,ll=0;
 for(let i=0;i<pts.length;i++){const a=pts[i],c=pts[(i+1)%pts.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L>ll){ll=L;longest=i}}
 for(let i=0;i<pts.length;i++){const a=pts[i],c=pts[(i+1)%pts.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<3)continue;
  let nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L;if(!ccw){nx=-nx;nz=-nz}
  const n=Math.floor((L-1)/3),ry=Math.atan2(nx,nz);
  for(let k=0;k<n;k++){const t=((k+.5)/n),px=a[0]+(c[0]-a[0])*t+nx*.07,pz=a[1]+(c[1]-a[1])*t+nz*.07;
   if(i===longest&&k===0){doors.push([px,1.15,pz,ry]);continue}
   wins.push([px,1.9,pz,ry]);if(h>5)wins.push([px,4.5,pz,ry])}}});
{const mk=(g,m,arr)=>{const im=new THREE.InstancedMesh(g,m,arr.length||1),o=new THREE.Object3D();arr.forEach((d,i)=>{o.position.set(d[0],d[1],d[2]);o.rotation.set(0,d[3],0);o.updateMatrix();im.setMatrixAt(i,o.matrix)});G.bangunan.add(im)};mk(winG,winM,wins);mk(doorG,doorM,doors)}
// -- penghalang penempatan
const BL=[];const addL=(pts,r)=>{for(let i=0;i<pts.length-1;i++)BL.push([pts[i],pts[i+1],r])};
for(const r of D.roads)addL(r.p,(r.k==='unclassified'?3.4:2.4)+1);addL(RIV,15);for(const w of D.water)if(w.k!=='river')addL(w.p,3.6);
addL(X.d1.concat([X.cul[1]]),3.4);addL(X.pipa_bypass,2.2);addL(X.pipa_kolam,2.2);addL([[88,-104],[88,-130],[82,-157]],2.2);addL(TP,3.5);
const BR=[[X.kolam[0]-5,X.kolam[1]-5,X.kolam[2]+5,X.kolam[3]+5],[X.lap[0]-5,X.lap[1]-5,X.lap[2]+5,X.lap[3]+5]],BP=[[X.pos[0],X.pos[1],7],[X.papan[0],X.papan[1],4],[88,-101,6],[-90,71.4,6],[X.cul[0][0],X.cul[0][1],6]].concat(Object.values(X.S).map(s=>[s[0],s[1],6]));
function dsg(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz;const t=L2?Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/L2)):0;return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)}
function nearBld(x,z){let m=1e9;for(const pl of D.bld){if(pip2(x,z,pl))return -1;for(let i=0;i<pl.length;i++)m=Math.min(m,dsg(x,z,pl[i],pl[(i+1)%pl.length]))}return m}
function blocked(x,z,pad=0){for(const s of BL)if(dsg(x,z,s[0],s[1])<s[2]+pad)return true;
 for(const r of BR)if(x>r[0]-pad&&x<r[2]+pad&&z>r[1]-pad&&z<r[3]+pad)return true;
 for(const p of BP)if(Math.hypot(x-p[0],z-p[1])<p[2]+pad)return true;
 for(const f of D.farm)if(pip2(x,z,f))return true;return false}
// -- pohon, semak, alang-alang
const TREE=[];let tries=0;
while(TREE.length<190&&tries++<9000){const x=(rnd()-.5)*488,z=(rnd()-.5)*488;if(blocked(x,z,1.5))continue;const nb=nearBld(x,z);if(nb>=0&&nb<2.5)continue;if(nb<0)continue;
 let dr=1e9;for(let i=0;i<RIV.length-1;i++)dr=Math.min(dr,dsg(x,z,RIV[i],RIV[i+1]));
 const p=(dr>15&&dr<30)?.95:(nb<14?.75:.18);if(rnd()>p)continue;
 if(TREE.some(t=>Math.hypot(t[0]-x,t[1]-z)<5))continue;TREE.push([x,z,.8+rnd()*.7,rnd()])}
{const gT=new THREE.CylinderGeometry(.2,.32,2.4,6),gC=new THREE.IcosahedronGeometry(2,0),gP=new THREE.ConeGeometry(1.7,4.6,7),n=TREE.length;
 const trunk=new THREE.InstancedMesh(gT,M('#6b4a30'),n),crown=new THREE.InstancedMesh(gC,M('#ffffff'),n),pine=new THREE.InstancedMesh(gP,M('#ffffff'),n);
 const gc=['#5ea34a','#79b24f','#4b8f43','#9cc055','#6aa84e','#c3bb48'],pc=['#3f7f46','#4d8b4a'],o=new THREE.Object3D(),col=new THREE.Color();let ic=0,ip=0;
 TREE.forEach((t,i)=>{const s=t[2];o.rotation.set(0,t[3]*6,0);o.scale.set(s,s,s);o.position.set(t[0],1.2*s,t[1]);o.updateMatrix();trunk.setMatrixAt(i,o.matrix);
  if(t[3]<.78){o.position.set(t[0],2.4*s+1.5*s,t[1]);o.scale.set(s*1.1,s*.95,s*1.1);o.updateMatrix();crown.setMatrixAt(ic,o.matrix);crown.setColorAt(ic++,col.set(gc[Math.floor(t[3]*40)%6]))}
  else{o.position.set(t[0],2.4*s+2.1*s,t[1]);o.scale.set(s,s,s);o.updateMatrix();pine.setMatrixAt(ip,o.matrix);pine.setColorAt(ip++,col.set(pc[ip%2]))}});
 trunk.count=n;crown.count=ic;pine.count=ip;for(const m of [trunk,crown,pine]){m.castShadow=true;m.receiveShadow=true;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;sc.add(m)}}
{const BUSH=[];let tr=0;while(BUSH.length<140&&tr++<6000){const x=(rnd()-.5)*488,z=(rnd()-.5)*488;if(blocked(x,z,.8))continue;const nb=nearBld(x,z);if(nb<0||nb>10||nb<1.2)continue;BUSH.push([x,z,.6+rnd()*.7])}
 const im=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.9,0),M('#ffffff'),BUSH.length),o=new THREE.Object3D(),col=new THREE.Color(),bc=['#6aa84e','#84b957','#4f9448','#c9a63f','#c25a6a'];
 BUSH.forEach((b,i)=>{o.position.set(b[0],.5*b[2],b[1]);o.scale.set(b[2],b[2]*.75,b[2]);o.rotation.y=rnd()*6;o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,col.set(bc[i%5===4&&rnd()<.5?4:i%4]))});im.castShadow=true;sc.add(im)}
{const RE=[];for(let i=0;i<RIV.length-1;i++){const a=RIV[i],b=RIV[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L;for(let s=2;s<L;s+=6+rnd()*5){const t=s/L;for(const sd of [-1,1]){const off=sd*(12.6+rnd()*1.6),x=a[0]+(b[0]-a[0])*t+nx*off,z=a[1]+(b[1]-a[1])*t+nz*off;if(Math.abs(x)<248&&Math.abs(z)<248&&!BL.slice(0,0).length&&nearBld(x,z)>0&&dsg(x,z,X.d1[0],X.d1[1])>0)for(let k=0;k<3;k++)RE.push([x+(rnd()-.5)*1.6,z+(rnd()-.5)*1.6,.8+rnd()*.8])}}}
 const im=new THREE.InstancedMesh(new THREE.ConeGeometry(.16,1.8,4),M('#7f9f3e'),RE.length),o=new THREE.Object3D();RE.forEach((r,i)=>{o.position.set(r[0],.9*r[2],r[1]);o.scale.set(1,r[2],1);o.rotation.set((rnd()-.5)*.3,rnd()*6,(rnd()-.5)*.3);o.updateMatrix();im.setMatrixAt(i,o.matrix)});sc.add(im)}
// -- tiang listrik + kabel di sisi pemukiman jalan inspeksi
{const road=D.roads[4].p,poles=[];let carry=8;const ok=(x,z)=>nearBld(x,z)>1.8&&!BL.some(s=>s[2]<10&&dsg(x,z,s[0],s[1])<s[2]-.4&&false);
 for(let i=0;i<road.length-1;i++){const a=road[i],b=road[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L;
  for(let s=carry;s<L;s+=32){const t=s/L,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;for(const sd of [1,-1]){const px=x+nx*sd*5.2,pz=z+nz*sd*5.2;const r=nearBld(px,pz);if(r>2&&Math.abs(px)<246&&Math.abs(pz)<246&&dsg(px,pz,X.d1[Math.min(i,X.d1.length-2)],X.d1[Math.min(i+1,X.d1.length-1)])>3){poles.push([px,pz]);break}}}
  carry=(carry+Math.ceil((L-carry)/32)*32)-L}
 const mP=M('#5d5346'),g=new THREE.Group();const wp=[];
 poles.forEach(p=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.14,.2,8.4,6),mP);m.position.set(p[0],4.2,p[1]);m.castShadow=true;g.add(m);const ca=new THREE.Mesh(new THREE.BoxGeometry(2.6,.16,.16),mP);ca.position.set(p[0],8,p[1]);g.add(ca)});
 for(let i=0;i<poles.length-1;i++){const a=poles[i],b=poles[i+1];if(Math.hypot(a[0]-b[0],a[1]-b[1])>60)continue;for(const ox of [-1.1,0,1.1]){let prev=null;for(let k=0;k<=8;k++){const t=k/8,x=a[0]+(b[0]-a[0])*t+ox*.5,z=a[1]+(b[1]-a[1])*t,y=8-Math.sin(t*Math.PI)*.9;if(prev)wp.push(...prev,x,y,z);prev=[x,y,z]}}}
 const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wp,3));g.add(new THREE.LineSegments(wg,new THREE.LineBasicMaterial({color:'#2b2b2b'})));sc.add(g)}
// -- bayangan: semua permukaan menerima, objek konsep dan sensor ikut menaungi
sc.traverse(o=>{if(o.isMesh&&o!==sky){o.receiveShadow=true}});
[G.sensor,G.konsep].forEach(g=>g.traverse(o=>{if(o.isMesh)o.castShadow=true}));
TRK.traverse(o=>{if(o.isMesh)o.castShadow=true});
// -- air sungai mengalir
function animWater(dt,spd){tWater.offset.x-=dt*.012*spd;tStream.offset.x-=dt*.02*spd}
