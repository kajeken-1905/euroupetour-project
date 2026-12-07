import json,sys
cc=sys.argv[1]
d=json.load(open(f'src/data/by-country/{cc}.json'))
C={c['id']:c for c in d['cities']}
L=[]
for c in d['cities']:
    for h in c.get('highlights',[]):
        L.append([h['id'],h['mapsUrl'].split('google.com')[1],round(c['lat'],3),round(c['lng'],3)])
for p in d['places']:
    c=C.get(p['cityId'])
    L.append([p['id'],p['mapsUrl'].split('google.com')[1],round(c['lat'],3) if c else 0,round(c['lng'],3) if c else 0])
json.dump(L,open(f'{sys.argv[2]}/{cc}.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(L))
