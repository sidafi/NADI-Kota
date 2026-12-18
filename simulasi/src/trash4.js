// tumpukan sampah: potongan beragam, menggunung di tengah, dibangun dari tengah keluar
const TG={bag:new THREE.PlaneGeometry(.9,.7),bot:new THREE.CylinderGeometry(.11,.11,.55,6),box:new THREE.BoxGeometry(.7,.35,.5),stick:new THREE.CylinderGeometry(.05,.05,1.7,5),foam:new THREE.BoxGeometry(.6,.3,.45),sack:new THREE.SphereGeometry(.45,7,5)};
const TC={bag:['#f2f2ee','#3f7bd1','#222a30','#d9d04a'],bot:['#5aa9d6','#4caf6a','#d8d8cf'],box:['#a07a48','#8a6a3a'],stick:['#5b4326','#6e5a35'],foam:['#f5f5ef'],sack:['#7a6f55','#4a5a3a']};
const TM={};for(const k in TC)TM[k]=TC[k].map(c=>M(c,k==='bag'?{side:THREE.DoubleSide}:{}));
function inBld(x,z){for(const pl of D.bld){let c=false;for(let i=0,n=pl.length;i<n;i++){const a=pl[i],b=pl[(i+1)%n];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}if(c)return true}return false}
function trash(c,dir,n,across,along){const grp=new THREE.Group(),arr=[],kinds=['bag','bag','bot','bot','box','stick','foam','sack'];
 const items=[];
 for(let i=0;i<n;i++){const r=Math.pow(Math.random(),1.25),ang=Math.random()*6.283;items.push({r,ang})}
 items.sort((a,b)=>a.r-b.r);
 for(const it of items){const k=kinds[Math.floor(Math.random()*kinds.length)],cl=TM[k][Math.floor(Math.random()*TM[k].length)];
  const m=new THREE.Mesh(TG[k],cl);
  const ax=Math.cos(it.ang)*it.r*across*1.25,al=Math.sin(it.ang)*it.r*along;
  const y=.2+Math.pow(1-it.r,1.4)*1.15+Math.random()*.25;
  let px=c[0]+Math.cos(dir)*al+Math.sin(dir)*ax,pz=c[1]-Math.sin(dir)*al+Math.cos(dir)*ax;
  for(let q=0;q<6&&inBld(px,pz);q++){px=c[0]+(px-c[0])*.5;pz=c[1]+(pz-c[1])*.5}
  m.position.set(px,y,pz);
  m.rotation.set(Math.random()*3,Math.random()*6,Math.random()*3);
  m.scale.setScalar(1.5+Math.random()*.8);
  m.visible=false;grp.add(m);arr.push(m)}
 G.sensor.add(grp);return arr}
const TR2=trash([X.cul[0][0],X.cul[0][1]-3],Math.PI/2,170,1.0,3.4),TR3=trash([-90,71.4],0,170,1.15,3.2);
