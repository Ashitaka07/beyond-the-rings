"""Build map geometry from the included Natural Earth 1:110m country archive."""
import json
import math
import struct
import zipfile
from pathlib import Path

OUT = Path(__file__).resolve().parent
ROOT = OUT.parent

# Country groupings use present-day geography. Separate host records are retained.
HOSTS = {
    "GRC": ("希腊", "1896-athens 2004-athens"),
    "FRA": ("法国", "1900-paris 1924-chamonix 1924-paris 1968-grenoble 1992-albertville 2024-paris"),
    "USA": ("美国", "1904-st-louis 1932-lake-placid 1932-los-angeles 1960-squaw-valley 1980-lake-placid 1984-los-angeles 1996-atlanta 2002-salt-lake-city"),
    "GBR": ("英国", "1908-london 1948-london 2012-london"),
    "SWE": ("瑞典", "1912-stockholm 1956-stockholm"),
    "BEL": ("比利时", "1920-antwerp"),
    "CHE": ("瑞士", "1928-st-moritz 1948-st-moritz"),
    "NLD": ("荷兰", "1928-amsterdam"),
    "DEU": ("德国", "1936-garmisch-partenkirchen 1936-berlin 1972-munich"),
    "NOR": ("挪威", "1952-oslo 1994-lillehammer"),
    "FIN": ("芬兰", "1952-helsinki"),
    "ITA": ("意大利", "1956-cortina-d-ampezzo 1960-rome 2006-torino 2026-milano-cortina"),
    "AUS": ("澳大利亚", "1956-melbourne 2000-sydney"),
    "AUT": ("奥地利", "1964-innsbruck 1976-innsbruck"),
    "JPN": ("日本", "1964-tokyo 1972-sapporo 1998-nagano 2020-tokyo"),
    "MEX": ("墨西哥", "1968-mexico"),
    "CAN": ("加拿大", "1976-montreal 1988-calgary 2010-vancouver"),
    "RUS": ("俄罗斯", "1980-moscow 2014-sochi"),
    "BIH": ("波斯尼亚和黑塞哥维那", "1984-sarajevo"),
    "KOR": ("韩国", "1988-seoul 2018-pyeongchang"),
    "ESP": ("西班牙", "1992-barcelona"),
    "CHN": ("中国", "2008-beijing 2022-beijing"),
    "BRA": ("巴西", "2016-rio"),
}

def project(lon, lat):
    a, b, c, d = 1.340264, -0.081106, 0.000893, 0.003796
    t = math.asin(math.sqrt(3)/2 * math.sin(math.radians(lat)))
    x = 2*math.sqrt(3)*math.radians(lon)*math.cos(t)/(3*(9*d*t**8+7*c*t**6+3*b*t**2+a))
    y = t*(a+b*t**2+c*t**6+d*t**8)
    return round(550+x*195, 2), round(275-y*195, 2)

def dbf(raw):
    count, header, size = struct.unpack_from("<IHH", raw, 4)
    fields = []
    pos = 32
    while raw[pos] != 13:
        fields.append((raw[pos:pos+11].split(b"\0")[0].decode(), raw[pos+16]))
        pos += 32
    rows = []
    for i in range(count):
        pos = header+i*size+1
        row = {}
        for name, length in fields:
            row[name] = raw[pos:pos+length].decode("utf-8", "replace").strip()
            pos += length
        rows.append(row)
    return rows

with zipfile.ZipFile(OUT / "ne-countries.zip") as z:
    rows = dbf(z.read("ne_110m_admin_0_countries.dbf"))
    shp = z.read("ne_110m_admin_0_countries.shp")

countries = []
pos = 100
for row in rows:
    _, words = struct.unpack_from(">ii", shp, pos)
    data = shp[pos+8:pos+8+words*2]
    pos += 8+words*2
    if row["ADMIN"] == "Antarctica" or struct.unpack_from("<i", data)[0] != 5:
        continue
    parts, points = struct.unpack_from("<ii", data, 36)
    starts = list(struct.unpack_from("<"+"i"*parts, data, 44))+[points]
    coords = [struct.unpack_from("<dd", data, 44+4*parts+16*i) for i in range(points)]
    paths = []
    for a, b in zip(starts, starts[1:]):
        xy = [project(*p) for p in coords[a:b]]
        if len(xy) >= 3:
            paths.append("M"+"L".join(f"{x},{y}" for x,y in xy)+"Z")
    code = row["ADM0_A3"]
    countries.append({"code": code, "name": row["ADMIN"], "path": "".join(paths),
                      "label": project(float(row["LABEL_X"]), float(row["LABEL_Y"]))})

source = (ROOT / "olympic-posters/olympic-posters/posters-data.js").read_text(encoding="utf-8")
archive = json.loads(source.split(" = ", 1)[1].strip().rstrip(";"))
ids = {i: code for code, (_, entries) in HOSTS.items() for i in entries.split()}
assert len(ids) == len(archive) and set(ids) == {p["id"] for p in archive}, "Host mapping mismatch"
assert set(HOSTS) <= {c["code"] for c in countries}, "Missing country geometry"
hosts = {code: {"name": name, "editions": entries.split()} for code, (name, entries) in HOSTS.items()}
result = {"countries": countries, "hosts": hosts}
(OUT / "map-data.js").write_text("window.OlympicWorldMap = "+json.dumps(result, ensure_ascii=False, separators=(",", ":"))+";\n", encoding="utf-8")
print(f"Built {len(countries)} map shapes and {len(hosts)} host countries.")
