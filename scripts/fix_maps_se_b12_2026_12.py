"""Sweden Google Maps check (2026-12-15): the new sights of batches 1 and 2, the last 106 Swedish shops and two
retries. Links that opened a list or nothing now open one place, each re-opened to confirm (name and address).
Squares and quarters Google has no single place for point at a building on them. Geci Coffee in Mora is not on
Google Maps under its name or its address, so it is removed.
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_se_b12_2026_12.py"""
import re
from fix_maps_it_b1_2026_12 import url

D = 'src/data/'
P = {
    'boras-h2': 'Pinocchio statue Borås',
    'trollhattan-h2': 'Trollhättan Locks',
    'sunne-h1': 'Mårbacka herrgård',
    'stromstad-h1': 'Kosterhavets nationalpark',
    'stromstad-h2': 'Strömstad Guest Harbor',
    'kristianstad-h3': 'Regionmuseet Skåne – Huvudkontoret',
    'bastad-h1': 'Norrviken Gardens Båstad',
    'bastad-h2': 'Hovs Hallar Nature Reserve',
    'falkenberg-h2': 'Skrea strand Falkenberg',
    'motala-h1': 'Baltzar von Platens grav Motala',
    'solvesborg-h3': 'Hälleviks Hamn',
    'nykoping-h1': 'Nyköpingshus castle',
    'trosa-h1': 'Trosa kyrka',
    'hudiksvall-h1': 'Möljens Café & Grill Hudiksvall',
    'sundsvall-h1': 'Sundsvalls rådhus Stora torget',
    'sundsvall-h3': 'Norra Berget utsiktstorn Sundsvall',
    'ostersund-h1': 'Jamtli Östersund museum',
    'malmo-h6': 'Malmö - Lilla Torg',
    'mora-h4': 'Holmen (Långbryggan)',
}
PL = {
    'linkoping-fine_dining-2': 'Restaurant Alfama Linköping',
    'helsingborg-fine_dining-3': 'Vibes Helsingborg restaurant',
    'simrishamn-fine_dining-1': 'Vyn Restaurant Simrishamn',
    'karlstad-fine_dining-5': 'Blackstone Steakhouse Karlstad',
}


def rd(f):
    return open(D + f, encoding='utf-8').read()


def wr(f, s):
    open(D + f, 'w', encoding='utf-8').write(s)


s = rd('cities.ts')
for k, q in P.items():
    u = url(q)
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
    assert c == 1, k
wr('cities.ts', s)

t = rd('places-se-extra.ts')
for k, q in PL.items():
    u = url(q)
    line = re.search(r"place\('%s',[^\n]*\)" % re.escape(k), t)[0]
    if 'mapsUrl:' in line:
        new = re.sub(r"mapsUrl: '[^']*'", "mapsUrl: '%s'" % u, line)
    elif line.endswith('})'):
        new = line[:-2].rstrip() + ", mapsUrl: '%s' })" % u
    else:
        new = line[:-1] + ", { mapsUrl: '%s' })" % u
    t = t.replace(line, new)
t, n = re.subn(r"^  place\('mora-cafe-3',[^\n]*\n", '', t, flags=re.M)
assert n == 1
wr('places-se-extra.ts', t)
print(len(P) + len(PL), 'links fixed, 1 shop removed')
