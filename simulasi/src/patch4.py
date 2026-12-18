import re
s=open('tpl3.html',encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(s.count(a),a[:70]);s=s.replace(a,b)

# ---- model
m=open('model4.js',encoding='utf-8').read().replace("if(typeof module!=='undefined')module.exports={MODES,P,fresh,step};","")
i0=s.index("const bump=");i1=s.index("const SEGN=")
s=s[:i0]+m+"\n"+s[i1:]

rep("<title>Tegalluar 3D, Tahap 3: air mengalir dan dua mode hujan</title>","<title>NADI Kota di Tegalluar: simulasi sinematik 3D</title>")
rep("Tahap 3: pilih mode hujan di bagian atas. Ini kondisi dasar tanpa NADI, untuk melihat masalahnya dulu. Aksi NADI menyusul di tahap 4.","Mode jelajah bebas: putar peta, nyalakan atau matikan lapisan.")
rep('pos petugas</label>\n</div>','pos petugas</label>\n <button id="back" class="big" style="margin-top:10px;width:100%">Kembali ke menu</button>\n</div>')

# ---- HTML
a=s.index('<div class="p" id="sim">');b=s.index('<div class="p" id="north">')
s=s[:a]+'''<div class="p" id="intro">
 <h1>NADI Kota, Tegalluar</h1>
 <p>Satu "otak" membaca sensor di saluran, mendeteksi sumbatan, lalu menggerakkan petugas, kolam, dan bypass sebelum jalan banjir. Pilih kondisi hujan, lalu tonton alurnya.</p>
 <div class="row"><button id="pB" class="big">Putar: hujan biasa</button><button id="pD" class="big">Putar: hujan deras</button></div>
 <button id="free" class="ghost">Jelajah bebas</button>
 <small>Peta dari OpenStreetMap. Saluran, sensor, kolam, lapangan, dan angka simulasi adalah asumsi, bukan data lapangan.</small>
</div>
<div class="p" id="hud" hidden>
 <div class="bar"><i id="pg"></i></div>
 <div class="row"><span id="tm"></span><span id="rn"></span><span id="fl"></span></div>
 <div class="row"><button id="pp">Jeda</button><button id="nx">Bab berikutnya</button><button id="ex">Keluar</button></div>
</div>
<div class="p" id="cap" hidden>
 <div class="tags"><span data-g="Indra">Indra: sensor</span><span data-g="Otak">Otak: analisis</span><span data-g="Tindakan">Tindakan: aktuator</span></div>
 <h2 id="ct"></h2><p id="cx"></p>
 <div id="bars" hidden><div class="br"><span>Prediksi tanpa sumbatan</span><b><i id="b1"></i></b><em id="v1"></em></div><div class="br"><span>Terukur di sensor</span><b><i id="b2"></i></b><em id="v2"></em></div><div class="br"><span>Dugaan sumbatan</span><b><i id="b3"></i></b><em id="v3"></em></div></div>
</div>
<div class="p" id="end" hidden>
 <h2 id="et"></h2>
 <table><thead><tr><th></th><th>Tanpa NADI</th><th>Dengan NADI</th></tr></thead><tbody id="eb"></tbody></table>
 <p id="en"></p>
 <div class="row"><button id="again">Ulangi</button><button id="other">Mode lain</button><button id="free2" class="ghost">Jelajah bebas</button></div>
</div>
'''+s[b:]
rep("@media (max-width:900px){#sim{top:auto;bottom:92px}#info{max-height:38vh}}","@media (max-width:900px){#info{max-height:38vh}}")
a=s.index("#sim{top:12px");b=s.index("@media (max-width:900px)")
s=s[:a]+'''body:not(.free) #info,body:not(.free) #views,body:not(.free) #scale{display:none}
[hidden]{display:none!important}
.p{z-index:5}
.row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center}
#intro{top:50%;left:50%;transform:translate(-50%,-50%);width:min(470px,calc(100vw - 24px));text-align:left}
#intro h1{font-size:22px;margin:0 0 4px}#intro p{margin:0 0 12px}#intro .row{justify-content:flex-start}
#intro small{display:block;margin-top:12px;color:var(--mut);font-size:12px}
button.big{background:var(--ink);color:var(--bg);font-weight:600;padding:10px 14px}button.ghost{margin-top:8px;border-style:dashed}
#hud{top:12px;left:50%;transform:translateX(-50%);width:min(640px,calc(100vw - 90px));padding:8px 10px}
#hud .row{margin-top:6px;font-size:12.5px;color:var(--mut);gap:4px 14px}#hud button{padding:5px 10px;min-height:32px;color:var(--ink)}
.bar{height:5px;background:var(--line);border-radius:3px;overflow:hidden}.bar i{display:block;height:100%;width:0;background:#2f7dd1}
#cap{bottom:34px;left:50%;transform:translateX(-50%);width:min(700px,calc(100vw - 24px))}
#cap h2{font-size:18px;margin:6px 0 2px}#cap p{margin:0;font-size:15px;line-height:1.5}
.tags{display:flex;gap:6px;font-size:12px}.tags span{padding:2px 9px;border:1px solid var(--line);border-radius:99px;color:var(--mut)}
.tags span.on{background:var(--ink);color:var(--bg);border-color:var(--ink);font-weight:600}
#bars{margin-top:8px;display:grid;gap:4px;font-size:12.5px}.br{display:grid;grid-template-columns:150px 1fr 60px;gap:8px;align-items:center}
.br b{height:9px;background:var(--line);border-radius:5px;overflow:hidden;display:block}.br b i{display:block;height:100%;width:0;background:#2f7dd1}
.br:nth-child(2) b i{background:#e08a1e}.br:nth-child(3) b i{background:#d83a3a}.br em{font-style:normal;text-align:right}
#end{top:50%;left:50%;transform:translate(-50%,-50%);width:min(520px,calc(100vw - 24px))}#end h2{font-size:19px;margin:0 0 8px}
#end table{width:100%;border-collapse:collapse;font-size:13.5px}#end th,#end td{padding:5px 6px;border-bottom:1px solid var(--line);text-align:right}#end th:first-child,#end td:first-child{text-align:left}
#end p{color:var(--mut);font-size:12.5px;margin:8px 0}
@media (max-width:560px){#hud{left:10px;transform:none;width:calc(100vw - 84px)}.br{grid-template-columns:100px 1fr 50px}#cap p{font-size:14px}}
'''+s[b:]

# ---- objek 3D
rep("// lapangan bypass (area korban) dengan marka","let BTex,BCv,KW,LW,TRK;\n// lapangan bypass (area korban) dengan marka")
rep("cv.width=256;cv.height=128;","cv.width=256;cv.height=128;BCv=cv;")
rep("new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)})","new THREE.MeshBasicMaterial({map:(BTex=new THREE.CanvasTexture(cv))})")
rep("const wt=new THREE.Mesh(new THREE.PlaneGeometry(w-2,h-2),M('#3d6f8f'));wt.rotation.x=-Math.PI/2;wt.position.set(cx,.35,cz);G.konsep.add(wt);}",
    "KW=new THREE.Mesh(new THREE.BoxGeometry(w-2,1,h-2),M('#3d6f8f'));KW.position.set(cx,.4,cz);G.konsep.add(KW);}")
rep("function dashed(pts,y,col){const mm=M(col);","const PKm=M('#e08a1e'),PBm=M('#e08a1e');\nfunction dashed(pts,y,mm){")
rep("dashed(X.pipa_bypass,.45,'#e08a1e');dashed(X.pipa_kolam,.45,'#e08a1e');","dashed(X.pipa_bypass,.45,PBm);dashed(X.pipa_kolam,.45,PKm);")
rep("// pos petugas: bangunan kecil dan dua petugas","""{const [x0,z0,x1,z1]=X.lap;LW=new THREE.Mesh(new THREE.BoxGeometry(x1-x0-2,1,z1-z0-2),M('#7d8f86',{transparent:true,opacity:.88}));LW.position.set((x0+x1)/2,.2,(z0+z1)/2);LW.visible=false;G.konsep.add(LW);}
// pos petugas: bangunan kecil dan dua petugas""")
rep("{t:'Papan jalan (konsep)',","{t:'Otak NADI (server)',p:[X.pos[0],19,X.pos[1]],s:2},{t:'Papan jalan (konsep)',")



rep("const SEGN=[0,0,0,1,1,1,2];","const SEGN=[0,0,0,1,1,1,2,2,2];")
rep("const PATH=X.d1.concat([[-75.5,68],[-76,72],[-101,69.5],[-112.8,67.7]]);","const PATH=X.d1.concat([[-84.4,70.8],[-85,72.4],[-101,69.5],[-112.8,67.7]]);")
rep("{t:'Kolam retensi (konsep)',p:","{t:'Kolam retensi (konsep)',id:'LKOL',p:")
rep("{t:'Lapangan bypass (konsep)',p:","{t:'Lapangan bypass (konsep)',id:'LLAP',p:")
rep("{t:'Papan jalan (konsep)',","{t:'Pintu bypass: tutup',id:'GB',p:[-63,6,-6],s:2},{t:'Pintu kolam: tutup',id:'GK',p:[24,6,-103],s:2},{t:'Papan jalan (konsep)',")


# env5
rep("sc.add(new THREE.HemisphereLight('#ffffff','#6f757a',.55));","const hemi=new THREE.HemisphereLight('#ffffff','#7c8a70',.62);sc.add(hemi);")
rep("const sun=new THREE.DirectionalLight('#fff4e0',.55);","const sun=new THREE.DirectionalLight('#fff0d4',1.0);")
rep("sun.position.set(-200,300,150)","sun.position.set(-220,320,140)")
rep("</style></head>","#vig{position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 62%,rgba(10,20,30,.22) 100%)}\n</style></head>")
rep('<canvas id="c"','<div id="vig"></div><canvas id="c"')

# trash baru
a=s.index("function trash(c,dir,n,across,along)");b=s.index("// air gorong-gorong/outfall tidak digambar")
s=s[:a]+open('trash4.js',encoding='utf-8').read()+"\n"+s[b:]
rep("{t:'Otak NADI (server)'","{t:'Pompa kolam (konsep)',id:'PMP',p:[88,7,-101],s:2},{t:'Otak NADI (server)'")

# ---- UI/film
a=s.index("// status sensor");b=s.index("applyState();loop();")
ui=open('ui4.js',encoding='utf-8').read()
s=s[:a]+ui+"\n"+open('env5.js',encoding='utf-8').read()+"\n"+open('game5.js',encoding='utf-8').read()+"\n"+s[b:]
rep("(l.s===1?G.sensor.visible:l.s===2?G.konsep.visible:true)","(l.s===1?G.sensor.visible:l.s===2?G.konsep.visible:!film)")
open('tpl4.html','w',encoding='utf-8').write(s)
open('index4.html','w',encoding='utf-8').write(s.replace('__DATA__',open('scene.json').read()).replace('__X__',open('x.json').read()))

