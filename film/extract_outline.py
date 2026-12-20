"""One-time step: build india_outline.json from Survey of India state boundaries.

Input: SOI_States.parquet (india-geodata, release admin/states; source Survey of India).
Needs pyarrow, shapely (and pyproj if the file is not in lon/lat). Not needed for a rebuild.
    python extract_outline.py SOI_States.parquet india_outline.json
"""
import json, math, sys
import pyarrow.parquet as pq
from shapely import wkb
from shapely.ops import unary_union

src, out = sys.argv[1], sys.argv[2]
table = pq.read_table(src)
crs = json.loads(table.schema.metadata[b"geo"])["columns"]["geometry"].get("crs")
shapes = [wkb.loads(g.as_py()) for g in table.column("geometry")]
xmin, ymin, xmax, ymax = unary_union(shapes).bounds
lonlat = xmax <= 180 and ymax <= 90
if not lonlat:
    from pyproj import CRS, Transformer
    from shapely.ops import transform
    tr = Transformer.from_crs(CRS.from_user_input(crs), 4326, always_xy=True).transform
    shapes = [transform(tr, s) for s in shapes]
# buffer(.02) closes hairline gaps between states before the union; ~2 km at this latitude
land = unary_union([s.buffer(0.02) for s in shapes]).buffer(-0.02)
land = land.simplify(0.045, preserve_topology=True)
parts = sorted(getattr(land, "geoms", [land]), key=lambda p: -p.area)
k = math.cos(math.radians(22))  # equirectangular, true scale at 22 N
rings = [[[round(x * k, 3), round(y, 3)] for x, y in p.exterior.coords]
         for p in parts if p.area > 0.02]
json.dump({"source": "Survey of India state boundaries via india-geodata admin/states",
           "projection": "x = lon*cos(22 deg), y = lat", "k": round(k, 6), "rings": rings},
          open(out, "w"), separators=(",", ":"))
print(crs if not lonlat else "lon/lat", len(rings), "rings", sum(map(len, rings)), "points")
