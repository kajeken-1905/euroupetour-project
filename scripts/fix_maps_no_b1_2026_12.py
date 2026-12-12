"""Norway batch 1 Google Maps check (2026-12-12): links that opened a list or nothing now open one place, each
re-opened to confirm. Squares and old-town streets that Google has no single place for point at the church on them.
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_no_b1_2026_12.py"""
import re
from fix_maps_it_b1_2026_12 import url

P = {
    'drobak-h1': ('Drøbak kirke', None),
    'drammen-h3': ('Bragernes kirke Drammen', None),
    'notodden-h2': ('Heddal Bygdetun', '0x4640b5b2b7521659:0x24ce885cd5d0a4a'),
    'notodden-h3': ('Verdensarvsenteret Notodden', '0x4640ca7ba480b9f1:0x7b9fc7c350db85e2'),
    'grimstad-h2': ('Grimstad kirke', None),
    'mandal-h1': ('Lindesnes fyr', '0x463777e4ef731687:0xe7bbad6cb5cda660'),
    'haugesund-h1': ('Haraldshaugen', '0x463b9e26da05b245:0x16e85a994ec5806a'),
    'haugesund-h3': ('Smedasundet', None),
    'molde-h1': ('Varden Molde', '0x461151002a51341f:0x8a65c50c73ce218e'),
    'narvik-h2': ('Narvik stasjon', '0x45dbbe23e1950885:0x45f262459702964b'),
    'narvik-h3': ('Narvik Gondol', '0x45dbbe23e1950885:0xc534bcccad1afac8'),
}

p = 'src/data/cities.ts'
s = open(p, encoding='utf-8').read()
for k, (q, h) in P.items():
    u = url(q, h)
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
    assert c == 1, k
open(p, 'w', encoding='utf-8').write(s)
print(len(P), 'links fixed')
