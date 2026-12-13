"""Norway batch 2 Google Maps check (2026-12-13): links that opened a list or nothing now open one place, each
re-opened to confirm (name and address). Where Google had two entries, the one with a street address is used.
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_no_b2_2026_12.py"""
import re
from fix_maps_it_b1_2026_12 import url

P = {
    'geilo-h1': ('SkiGeilo', '0x463fbb247603aced:0xe3ed000fa452e0a1'),
    'laerdal-h1': ('Borgund stavkyrkje', '0x463e2901a1283115:0xd0fb3da54a49a658'),
    'laerdal-h3': ('Lærdal Tunnel', '0x463e211a09c3f431:0x1a5f8778b8add317'),
    'solvorn-h1': ('Urnes stavkyrkje', '0x4615f21ebe9d2f03:0xbc6c60d01e4a5d74'),
    'runde-h1': ('Runde', '0x46173cce7b776317:0x7a60f85319e3e750'),
    'runde-h2': ('Runde Environmental Center', '0x4617233bec21aa23:0x5f8538cfc55d9409'),
    'oppdal-h3': ('Oppdal Ski Center', '0x461351442522667b:0x7930beac525ede70'),
    'bronnoysund-h1': ('Torghatten', '0x46749d298a9ff3c5:0x58e644cca3db82e0'),
    'lyngen-h1': ('Lyngen Alps', '0x45c51a45e68cf3bf:0xa9e014664a068a6b'),
    'lyngen-h3': ('Lyngen kirke Parkveien 1 Lyngseidet', '0x45c53c150f3282e5:0x65103db55a5e12d9'),
    'hammerfest-h4': ('Salen Hammerfest', '0x45c8ba36150c7609:0x2a9901258b6987a4'),
    'vardo-h1': ('Steilneset Memorial', '0x45cac61fa6e6351d:0x213229f120242433'),
}

p = 'src/data/cities.ts'
s = open(p, encoding='utf-8').read()
for k, (q, h) in P.items():
    u = url(q, h)
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
    assert c == 1, k
open(p, 'w', encoding='utf-8').write(s)
print(len(P), 'links fixed')
