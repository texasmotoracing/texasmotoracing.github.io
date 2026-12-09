"""
Builds public/models/tmr_bike.glb from a per-component STL export of the master SolidWorks assembly.

  python tools/stl2glb.py <folder with the STL files> <output .glb>

Export first (SolidWorks: Save As > STL with Options: binary, millimetres, "Save all components of an assembly in a
single file" OFF, "Do not translate STL output data to positive space" ON). Each STL is named
"<file name> - <component path>.STL". Components are grouped into the five systems on the home page; each group is
welded and decimated with vertex clustering (the organiser's engine much more coarsely, so it shows as a shape only).
Hidden components are not exported by SolidWorks, so unhide the side fairing before exporting.
Needs only numpy.
"""
import os, re, sys, json, struct
import numpy as np

STL_DIR, OUT = sys.argv[1], sys.argv[2]


def read_stl(p):
    with open(p, 'rb') as f:
        f.seek(80); n = struct.unpack('<I', f.read(4))[0]
        a = np.frombuffer(f.read(n * 50), dtype=np.dtype([('n', '<f4', 3), ('v', '<f4', (3, 3)), ('a', '<u2')]), count=n)
    return a['v'].astype(np.float64)


def weld(tri, s):
    v = tri.reshape(-1, 3)
    k = np.floor(v / s).astype(np.int64)
    u, inv = np.unique(k, axis=0, return_inverse=True); inv = inv.ravel()
    cnt = np.bincount(inv, minlength=len(u)).astype(np.float64)
    nv = np.stack([np.bincount(inv, weights=v[:, i], minlength=len(u)) for i in range(3)], 1) / cnt[:, None]
    f = inv.reshape(-1, 3)
    f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
    _, ui = np.unique(np.sort(f, 1), axis=0, return_index=True); f = f[np.sort(ui)]
    used = np.unique(f); remap = -np.ones(len(nv), np.int64); remap[used] = np.arange(len(used))
    return nv[used], remap[f]


# top-level component -> (system, material). Material names must match LIVERY in lib/bikeStage.js.
TOPS = {
    '01-00-000-000_Structure-1': ('chassis', 'frame'), '01-01-000-011_Cradle_v2_pivot_clear-1': ('chassis', 'frame'),
    '01-02-000-006_Seat_subframe_v6_plate-2': ('chassis', 'frame'), '01-03-000-013_Swingarm_v10_underslung-1': ('chassis', 'alu'),
    '01-03-000-014_Chain_adjusters_rear_axle_v1-1': ('chassis', 'alu'),
    'solo motor-1': ('powertrain', 'engine'), '02-03-000-002_Fuel_tank_v2-1': ('powertrain', 'alu'),
    'horquilla gsx modificable-1': ('dynamics', 'fork'), 'Amortisseur SACHS Aprilia TUONO V4-1': ('dynamics', 'shock'),
    '01-03-000-010_Rocker_v2-1': ('dynamics', 'alu'), '01-03-000-011_Dogbones_v1-1': ('dynamics', 'alu'),
    'front wheel -1': ('dynamics', 'rim'), 'rear wheel-1': ('dynamics', 'rim'), '04-02-000-002_Rear_tyre_kit_ref-1': ('dynamics', 'tyre'),
    '05-00-000-000_Brakes-1': ('dynamics', 'disc'),
    '01-04-000-001_Rearset_QS_v1-1': ('ergonomics', 'alu'), '06-03-000-002_Seat_pad_lowered-1': ('ergonomics', 'seat'),
    '02_Carenat-1': ('bodywork', 'body'), '06-01-000-002_Cupula-1': ('bodywork', 'screen'), 'Part1-1': ('bodywork', 'body'),
    '06-02-000-001_Side_fairing_widened-1': ('bodywork', 'body2'), '06-03-000-001_Tail_structure_lowered-1': ('bodywork', 'body'),
    '06-04-000-001_Guardabarros-1': ('bodywork', 'body2'),
}


def classify(base):
    for t, (sysn, mat) in TOPS.items():
        if base == t or base.startswith(t + ' '):
            sub = base[len(t):].strip()
            if 'neumatico' in sub: mat = 'tyre'
            if 'caliper' in sub.lower() or 'master_cylinder' in sub.lower(): mat = 'caliper'
            if t.startswith('Amort') and 'ressort' in sub: mat = 'spring'
            if t.startswith('horquilla') and any(w in sub for w in ('TRIPLE', 'NUTT', 'CORTAR-EXTRUIR2', 'REDONDEO7')): mat = 'clamp'
            if t.startswith('horquilla') and 'NONE' in sub: sysn, mat = 'ergonomics', 'clamp'   # clip-ons and levers
            if t.startswith('solo') and ('MAGNETO' in sub or 'CLUTCHCOVER' in sub): mat = 'engine2'
            return t, sysn, mat
    return None, None, None


def cell_for(n, top):
    if top == 'solo motor-1': return 6.0
    if n > 100000: return 2.4
    if n > 60000: return 1.6
    if n > 25000: return 1.0
    return 0.12


parts = {}
for f in sorted(os.listdir(STL_DIR)):
    if not f.lower().endswith('.stl') or ' - ' not in f: continue
    base = f.split(' - ', 1)[1][:-4]
    t, sysn, mat = classify(base)
    if t is None: continue
    tri = read_stl(os.path.join(STL_DIR, f))
    if len(tri): parts.setdefault((t, sysn, mat), []).append(tri)

meshes = []
for (t, sysn, mat), lst in parts.items():
    tri = np.concatenate(lst)
    v, fc = weld(tri, cell_for(len(tri), t))
    if len(fc):
        meshes.append(dict(top=t, sys=sysn, mat=mat, v=(v / 1000.0).astype(np.float32), f=fc.astype(np.uint32)))
        print(f'{sysn:10s} {mat:8s} {len(tri):8d} -> {len(fc):7d}  {t}')

MATS = sorted({m['mat'] for m in meshes})
gl = {'asset': {'version': '2.0', 'generator': 'TMR stl2glb'}, 'scene': 0, 'scenes': [{'name': 'TMR', 'nodes': []}],
      'nodes': [], 'meshes': [], 'materials': [{'name': n, 'doubleSided': True} for n in MATS],
      'accessors': [], 'bufferViews': [], 'buffers': []}
blob = bytearray()


def add_view(b, target):
    while len(blob) % 4: blob.append(0)
    off = len(blob); blob.extend(b)
    gl['bufferViews'].append({'buffer': 0, 'byteOffset': off, 'byteLength': len(b), 'target': target})
    return len(gl['bufferViews']) - 1


sysnode = {}
for s in ['chassis', 'powertrain', 'dynamics', 'ergonomics', 'bodywork']:
    gl['nodes'].append({'name': s, 'children': [], 'extras': {'system': s}}); sysnode[s] = len(gl['nodes']) - 1
    gl['scenes'][0]['nodes'].append(sysnode[s])
for m in meshes:
    v, f = m['v'], m['f']
    ap = len(gl['accessors'])
    gl['accessors'].append({'bufferView': add_view(v.tobytes(), 34962), 'componentType': 5126, 'count': len(v), 'type': 'VEC3',
                            'min': v.min(0).tolist(), 'max': v.max(0).tolist()})
    small = len(v) < 65536
    ai = len(gl['accessors'])
    gl['accessors'].append({'bufferView': add_view((f.astype(np.uint16) if small else f).tobytes(), 34963),
                            'componentType': 5123 if small else 5125, 'count': f.size, 'type': 'SCALAR'})
    gl['meshes'].append({'name': m['top'], 'primitives': [{'attributes': {'POSITION': ap}, 'indices': ai, 'material': MATS.index(m['mat'])}]})
    gl['nodes'].append({'name': re.sub(r'-\d+$', '', m['top']) + '|' + m['mat'], 'mesh': len(gl['meshes']) - 1,
                        'extras': {'system': m['sys'], 'mat': m['mat']}})
    gl['nodes'][sysnode[m['sys']]]['children'].append(len(gl['nodes']) - 1)
while len(blob) % 4: blob.append(0)
gl['buffers'].append({'byteLength': len(blob)})
js = json.dumps(gl, separators=(',', ':')).encode()
while len(js) % 4: js += b' '
with open(OUT, 'wb') as fo:
    fo.write(struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(blob)))
    fo.write(struct.pack('<II', len(js), 0x4E4F534A)); fo.write(js)
    fo.write(struct.pack('<II', len(blob), 0x004E4942)); fo.write(blob)
print('triangles', sum(len(m['f']) for m in meshes), '·', round(os.path.getsize(OUT) / 1e6, 2), 'MB')
