#!/usr/bin/env python3
"""Open stations and ports that were not checked in Google Maps at coordinates instead of by search words (user's
decision, 2026-11-30): OSM Nominatim points that agree with Wikipedia or Wikidata within about 140 m. Safe to run again."""
import glob, json, re, subprocess, sys, time, urllib.parse
UA = 'EuropeTourGuide/1.0 curl'
T = json.load(open('scripts/itinerary/targets/gw_railport.json'))
T.update(json.load(open('scripts/itinerary/targets/gw_railport2.json')))
OK = '''koeln-hbf kobenhavn-h cairo-ramses madrid-chamartin barcelona-sants sevilla-santa-justa granada-station
lyon-part-dieu marseille-st-charles budapest-keleti jerusalem-navon roma-termini milano-centrale venezia-sl firenze-smn
napoli-centrale napoli-mergellina marrakech-station casa-voyageurs tanger-ville cirkewwa amsterdam-centraal oslo-s
warszawa-centralna lisboa-oriente porto-sao-bento aveiro-station stockholm-c rimini-sm edinburgh-waverley'''.split()
P = {'gw-landeyjahofn': (63.53090, -20.11699), 'gw-tallinn-port': (59.44349, 24.76674),
     'gw-virtsu': (58.57509, 23.50933), 'gw-madrid-atocha': (40.40581, -3.68969)}  # Wikidata agrees (30, 106, 74, 55 m)
for k in OK:
    k = 'gw-' + k
    time.sleep(1.2)
    u = 'https://nominatim.openstreetmap.org/search?' + urllib.parse.urlencode({'q': T[k][0], 'format': 'jsonv2', 'limit': 1})
    n = json.loads(subprocess.run(['curl', '-s', '-m', '25', '-A', UA, u], capture_output=True, text=True).stdout)[0]
    P[k] = (float(n['lat']), float(n['lon']))
    print(k, P[k], n['category'], n['type'], flush=True)
c = 0
for f in glob.glob('src/data/gateways/*.ts'):
    s = o = open(f).read()
    for g, (a, b) in P.items():
        s, k = re.subn(r"(id: '%s',\n(?:(?!\n  \},).)*?\n    maps: )'[^\n]*'," % g, lambda m: m.group(1) + f"'{a:.5f},{b:.5f}',", s, flags=re.S)
        c += k
    if s != o:
        open(f, 'w').write(s)
print(c, len(P))
