"""France shops Google Maps check (2026-12-16~). Links that opened a list now open the one place, each re-opened to
confirm name and address. Closed for good on Google: Sixsa (Nice, korean), removed. Winter '임시 휴업' kept.
Later parts add to PL and GONE; re-running is safe (links are overwritten, removed lines are skipped).
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_fr_shops_2026_12.py"""
import re

from fix_maps_it_b1_2026_12 import url

F = 'src/data/places-fr-extra.ts'
PL = {
    'lyon-bakery-3': ('Pralus La Boulangerie', '0x47f4eb6f7e8f47db:0x4657f13aa0cdb1d0'),
    'marseille-fine_dining-1': ('Le Petit Nice Passedat', '0x12c9c77ae5971e3b:0xf73f70e3b17aec39'),
    'saint-tropez-fine_dining-1': ("La Vague d'Or", '0x12cec70eb67dbbbf:0xd13fc2fe39d0bd21'),
    'saint-tropez-fine_dining-2': ('Restaurant Colette by Sezz', '0x12cec0ce8366dad3:0xddc51ef2314559f6'),
}
GONE = ['nice-korean-1']

t = open(F, encoding='utf-8').read()
for k, q in PL.items():
    u = url(*q) if isinstance(q, tuple) else url(q)
    line = re.search(r"  place\('%s',[^\n]*\n" % re.escape(k), t)[0].rstrip('\n')
    if 'mapsUrl:' in line:
        new = re.sub(r"mapsUrl: '[^']*'", "mapsUrl: '%s'" % u, line)
    elif line.rstrip(',').endswith('})'):
        body = line.rstrip(',')
        new = body[:-2].rstrip() + ", mapsUrl: '%s' })" % u + (',' if line.endswith(',') else '')
    else:
        body = line.rstrip(',')
        new = body[:-1] + ", { mapsUrl: '%s' })" % u + (',' if line.endswith(',') else '')
    t = t.replace(line, new)
for k in GONE:
    t = re.sub(r"  place\('%s',[^\n]*\n" % re.escape(k), '', t)
open(F, 'w', encoding='utf-8').write(t)
print(len(PL), 'links,', len(GONE), 'removed')
