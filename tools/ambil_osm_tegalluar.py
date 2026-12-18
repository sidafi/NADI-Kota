"""Ambil data OSM + elevasi kasar untuk kotak 500x500 m Tegalluar. Tanpa library tambahan (Python 3.8+).
Jalankan: python ambil_osm_tegalluar.py   -> hasil: tegalluar_osm.json"""
import json, sys, time, urllib.request, urllib.parse, collections

S, W, N, E = -6.97875, 107.70324, -6.97425, 107.70776   # bbox dari spesifikasi
SERVERS = ["https://overpass-api.de/api/interpreter",
           "https://overpass.private.coffee/api/interpreter",
           "https://overpass.kumi.systems/api/interpreter",
           "https://overpass.openstreetmap.fr/api/interpreter",
           "https://maps.mail.ru/osm/tools/overpass/api/interpreter"]
B = f"({S},{W},{N},{E})"
LAYERS = {  # query kecil per layer supaya server tidak kewalahan
 "jalan": f'way["highway"]{B};', "bangunan": f'nwr["building"]{B};',
 "saluran": f'way["waterway"]{B};way["man_made"~"ditch|pipeline|dyke"]{B};way["tunnel"="culvert"]{B};',
 "air": f'nwr["natural"="water"]{B};', "lahan": f'way["landuse"]{B};way["railway"]{B};nwr["amenity"]{B};'}

def post(url, q):
    req = urllib.request.Request(url, data=urllib.parse.urlencode({"data": q}).encode(),
                                 headers={"User-Agent": "NADI-Kota-student-project/1.0 (polman bandung)"})
    raw = urllib.request.urlopen(req, timeout=120).read().decode("utf-8", "replace")
    try: return json.loads(raw)
    except Exception: raise RuntimeError("bukan JSON: " + raw[:150].replace("\n", " "))

els = {}
for name, body in LAYERS.items():
    q = f"[out:json][timeout:60];({body});out geom tags;"
    ok = False
    for rnd in range(3):
        for u in SERVERS:
            try:
                r = post(u, q)
                for el in r["elements"]: els[(el["type"], el["id"])] = el
                print(f"OK  {name}: {len(r['elements'])} objek  ({u.split('/')[2]})"); ok = True; break
            except Exception as ex:
                print(f"  gagal {name} @ {u.split('/')[2]}: {str(ex)[:120]}")
        if ok: break
        print("  semua server sibuk, tunggu 20 detik lalu ulang..."); time.sleep(20)
    if not ok: print(f"!! layer {name} dilewati")
    time.sleep(2)
if not els: sys.exit("Semua gagal. Pakai cara cadangan: ekspor manual dari openstreetmap.org (lihat petunjuk Claude).")
osm = {"elements": list(els.values())}

# Elevasi kasar (DEM ~90 m, hanya untuk arah lereng, bukan survei). Boleh gagal.
elev = []
try:
    n = 7
    pts = [(S + (N - S) * i / (n - 1), W + (E - W) * j / (n - 1)) for i in range(n) for j in range(n)]
    url = ("https://api.open-meteo.com/v1/elevation?latitude=" + ",".join(f"{p[0]:.6f}" for p in pts) +
           "&longitude=" + ",".join(f"{p[1]:.6f}" for p in pts))
    z = json.load(urllib.request.urlopen(url, timeout=60))["elevation"]
    elev = [{"lat": p[0], "lon": p[1], "z": v} for p, v in zip(pts, z)]
except Exception as ex:
    print("Elevasi dilewati:", ex)

out = {"bbox": {"s": S, "w": W, "n": N, "e": E}, "osm": osm, "elevation_grid": elev}
json.dump(out, open("tegalluar_osm.json", "w"), ensure_ascii=False)

c = collections.Counter()
for el in osm["elements"]:
    t = el.get("tags", {})
    k = ("highway:" + t["highway"]) if "highway" in t else ("building" if "building" in t else
        ("waterway:" + t["waterway"]) if "waterway" in t else ("landuse:" + t["landuse"]) if "landuse" in t else
        "air" if t.get("natural") == "water" else "lain")
    c[k] += 1
print("\nRINGKASAN (kirim teks ini juga ke Claude):")
for k, v in sorted(c.items()): print(f"  {k}: {v}")
print("Elevasi:", f"{min(e['z'] for e in elev)}-{max(e['z'] for e in elev)} m" if elev else "tidak ada")
print("Selesai -> tegalluar_osm.json")
