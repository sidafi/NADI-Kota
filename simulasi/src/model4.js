// Model hidrolik sederhana (asumsi, bukan kalibrasi lapangan). Satuan: cm, L/s, menit.
const bump=(t,c,w,a)=>a*Math.exp(-Math.pow((t-c)/w,2));
const MODES={
 biasa:{name:'Hujan biasa',dur:240,rain:t=>3+bump(t,110,38,22),
   c2:t=>Math.min(.5,.02+Math.max(0,t-30)/90*.48),c3:t=>.02},
 deras:{name:'Hujan deras',dur:240,rain:t=>4+bump(t,125,30,56),
   c2:t=>Math.min(.85,.02+Math.max(0,t-35)/70*.83),c3:t=>Math.min(.85,.02+Math.max(0,t-60)/60*.83)}
};
const P={D:[90,90,90,105],a:[4.8,6,7.2,0],C:[700,1000,1300,1500],drop:[0,15,30,45],
 A0:[900,900,900,1400],Aspill:[15000,15000,15000,22000],Ks:[5,5,5,5],pw:2,
 Vk:3.5e6,Vl:1.2e6,qk:250,qb:300,kthr:.55,bthr:.8};
function fresh(mode,nadi,force){return {mode,nadi:!!nadi,force,t:0,h:[8,8,8,12],mx:[0,0,0,0],flood:[0,0,0,0],c2:0,c3:0,R:0,Q:[0,0,0,0],spill:[0,0,0,0],
 k:mode==='deras'?.65:.3,lp:0,qk:0,qb:0,ev:{},board:0}}
function step(S,dt){
 const M=MODES[S.mode],n=5,d=dt/n,ev=S.ev;
 for(let k=0;k<n;k++){
  const t=S.t+k*d,R=Math.max(0,M.rain(t));
  let c2=M.c2(t),c3=M.c3(t);const r2=c2,r3=c3;
  S.pump=0;
  if(S.force!=null){c2=c3=S.force}
  else if(S.nadi){
   if(ev.det==null&&r2>=.3){ev.det=t;ev.cs2=t+(S.mode==='biasa'?25:24)}
   if(ev.cs2!=null&&t>=ev.cs2){if(ev.c20==null)ev.c20=r2;c2=Math.min(r2,t<ev.cs2+12?Math.max(.08,ev.c20*(1-(t-ev.cs2)/12)):.1)}
   if(ev.cs2!=null&&r3>=.3){if(ev.cs3==null)ev.cs3=Math.max(t,ev.cs2+14);
    if(t>=ev.cs3){if(ev.c30==null)ev.c30=r3;c3=Math.min(r3,t<ev.cs3+12?Math.max(.08,ev.c30*(1-(t-ev.cs3)/12)):.1)}}
   if(S.mode==='deras'){if(ev.pre==null&&t>=20)ev.pre=t;if(t>=20&&t<70){S.k=Math.max(.05,S.k-.6/50*d);S.pump=1}}
   if(t>150&&R<10){if(S.k>.08){S.k=Math.max(.08,S.k-.6/150*d);S.pump=1}if(S.lp>0)S.lp=Math.max(0,S.lp-.5/90*d)}
  }
  S.R=R;S.c2=c2;S.c3=c3;
  const rv=Math.min(1,R/60)*.9,rf=1-.45*rv,h=S.h,out=[0,0,0,0];
  const eff=[1,1,Math.pow(1-c2,P.pw),Math.pow(1-c3,P.pw)*rf];
  for(let i=0;i<4;i++){
   const free=P.C[i]*eff[i]*Math.pow(Math.max(0,Math.min(h[i],P.D[i]*1.6))/P.D[i],1.5);
   let sub=1;if(i<3){const r=Math.max(0,(h[i+1]-(P.drop[i+1]-P.drop[i])))/Math.max(1,h[i]);sub=Math.sqrt(Math.max(.03,1-r*r))}
   out[i]=free*sub}
  const dv=[0,0,0,0];S.qk=0;S.qb=0;
  if(S.nadi&&S.force==null){
   if(h[0]/P.D[0]>P.kthr&&S.k<.97){S.qk=P.qk;dv[0]=S.qk;S.k=Math.min(1,S.k+S.qk*60*d/P.Vk);if(ev.pond==null)ev.pond=t}
   if(h[1]/P.D[1]>P.bthr&&S.lp<.98){S.qb=P.qb;dv[1]=S.qb;S.lp=Math.min(1,S.lp+S.qb*60*d/P.Vl);if(ev.byp==null)ev.byp=t}
  }
  for(let i=0;i<4;i++){
   const inflow=P.a[i]*R+(i>0?out[i-1]:0);
   const sp=h[i]>P.D[i]?P.Ks[i]*Math.pow(h[i]-P.D[i],1.5):0;
   S.spill[i]=sp;S.Q[i]=out[i];
   const A=h[i]<=P.D[i]?P.A0[i]:P.Aspill[i];
   h[i]=Math.max(2,h[i]+60*d*(inflow-out[i]-sp-dv[i])/A);
   S.flood[i]=Math.max(0,h[i]-P.D[i]);S.mx[i]=Math.max(S.mx[i],S.flood[i]);
  }
  const f=Math.max(h[0]/P.D[0],h[1]/P.D[1],h[2]/P.D[2]);
  S.board=(S.flood[1]>.3||S.flood[2]>.3)?2:(f>.8||(S.nadi&&R>15))?1:0;
  if(S.board>=1&&ev.bd1==null)ev.bd1=t;if(S.board==2&&ev.bd2==null)ev.bd2=t;
 }
 S.t+=dt;
}
if(typeof module!=='undefined')module.exports={MODES,P,fresh,step};
