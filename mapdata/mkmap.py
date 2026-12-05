import json, math, numpy as np
from matplotlib.path import Path as MPath
def decode(topo, obj):
    t=topo.get('transform'); sc=t['scale'] if t else [1,1]; tr=t['translate'] if t else [0,0]
    arcs=[]
    for a in topo['arcs']:
        x=y=0; pts=[]
        for dx,dy in a:
            x+=dx;y+=dy; pts.append((x*sc[0]+tr[0], y*sc[1]+tr[1]))
        arcs.append(pts)
    def ring(r):
        out=[]
        for i in r:
            p=arcs[i] if i>=0 else arcs[~i][::-1]
            out+= p if not out else p[1:]
        return out
    res={}
    for g in topo['objects'][obj]['geometries']:
        polys=[]
        if g['type']=='Polygon': polys=[[ring(r) for r in g['arcs']]]
        elif g['type']=='MultiPolygon': polys=[[ring(r) for r in p] for p in g['arcs']]
        res[g.get('properties',{}).get('name',g.get('id'))]=polys
    return res
C=decode(json.load(open('countries.json')),'countries')
S=decode(json.load(open('states.json')),'states')
lat0,lon0,p1,p2=39.5,-88.0,33.0,45.0
r=math.radians; n=math.log(math.cos(r(p1))/math.cos(r(p2)))/math.log(math.tan(math.pi/4+r(p2)/2)/math.tan(math.pi/4+r(p1)/2))
F=math.cos(r(p1))*math.tan(math.pi/4+r(p1)/2)**n/n
rho0=F/math.tan(math.pi/4+r(lat0)/2)**n
def proj(lon,lat):
    rho=F/math.tan(math.pi/4+r(lat)/2)**n; th=n*r(lon-lon0)
    return rho*math.sin(th), rho0-rho*math.cos(th)
# bbox from corner points
corners=[proj(-107,24.3),proj(-107,50),proj(-63,24.3),proj(-63,50),proj(-88,51.5),proj(-88,24.3)]
xs=[c[0] for c in corners]; ys=[c[1] for c in corners]
x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys)
W=1000; H=round(W*(y1-y0)/(x1-x0)); s=W/(x1-x0)
def P(lon,lat):
    x,y=proj(lon,lat); return ((x-x0)*s, H-(y-y0)*s)
def paths(polys):
    out=[]
    for poly in polys:
        for ring in poly[:1]:
            out.append(MPath(np.array([P(*p) for p in ring])))
    return out
land=[]
for nm in ['Canada','United States of America','Mexico']: land+=paths(C[nm])
served=['Ohio','Pennsylvania','New York','New Jersey','Connecticut','Michigan','Illinois','Wisconsin','Minnesota','Indiana','Kentucky','Missouri','Texas','Maryland','Oklahoma','Tennessee','Georgia','South Carolina','Florida']
sp=[];[sp.extend(paths(S[n])) for n in served]
ont=MPath(np.array([P(lon,lat) for lon,lat in [(-95.2,49),(-95.2,52.5),(-89,52.5),(-80,52),(-79.5,51),(-79.5,47.5),(-74.4,45.6),(-74.4,44.9),(-76.5,43.6),(-79,43.2),(-79.05,42.8),(-82.5,41.6),(-83.1,42.3),(-82.4,43),(-82.5,45.3),(-84.6,46.5),(-89.6,48),(-95.2,49)]]))
step=8.5
G=[(x,y) for y in np.arange(step/2,H,step) for x in np.arange(step/2,W,step)]
pts=np.array(G)
inland=np.zeros(len(pts),bool)
for p in land: inland|=p.contains_points(pts)
ins=np.zeros(len(pts),bool)
for p in sp: ins|=p.contains_points(pts)
lk=json.load(open('lakes.geojson'))
water=np.zeros(len(pts),bool)
for f in lk['features']:
    g=f['geometry']; polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
    for poly in polys:
        ring=poly[0]
        if not any(-107<x<-63 and 25<y<52 for x,y in ring): continue
        water|=MPath(np.array([P(x,y) for x,y in ring])).contains_points(pts)
inland&=~water; ins&=~water
can=np.zeros(len(pts),bool)
for p in paths(C['Canada']): can|=p.contains_points(pts)
inon=can&inland&~ins
def dp(mask): return ''.join(f'M{x:.1f} {y:.1f}h0' for x,y in pts[mask])
cities={'Brampton':(-79.76,43.73),'Port Huron':(-82.42,42.99),'Detroit':(-83.05,42.33),'Buffalo':(-78.90,42.91),'Lacolle':(-73.40,45.03),'Montreal':(-73.57,45.50),
 'Chicago':(-87.63,41.88),'Milwaukee':(-87.91,43.04),'Minneapolis':(-93.27,44.98),'Columbus':(-82.99,39.96),'Indianapolis':(-86.16,39.77),
 'Louisville':(-85.76,38.25),'St. Louis':(-90.2,38.63),'Oklahoma City':(-97.52,35.47),'Dallas':(-96.8,32.78),
'Pittsburgh':(-80,40.44),'Harrisburg':(-76.88,40.27),'Syracuse':(-76.15,43.05),'Newark':(-74.17,40.74),
 'Hartford':(-72.68,41.76),'Hagerstown':(-77.72,39.64),'Grand Rapids':(-85.67,42.96),
 'Nashville':(-86.78,36.16),'Atlanta':(-84.39,33.75)}
out={'w':W,'h':H,'land':dp(inland&~ins&~inon),'served':dp(ins),'ontario':dp(inon),'cities':{k:[round(v,1) for v in P(*ll)] for k,ll in cities.items()}}
json.dump(out,open('map.json','w'))
print(W,H,inland.sum(),ins.sum(),inon.sum(), len(json.dumps(out)))
