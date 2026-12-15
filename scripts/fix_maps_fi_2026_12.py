"""Finland Google Maps check (2026-12-15), first 200 of 398 places (sights of every Finnish city, then the shops of
Helsinki, Turku, Tampere, Rovaniemi and Porvoo). Links that opened a list, nothing or a wrong place now open one
place, each re-opened to confirm (name and address). Old towns and streets Google has no single place for point at a
building on them. Closed for good on Google: Yummy Korean (Turku, Tampere), Han Guk (Tampere) and Good Life Coffee's
Kallio café, so they are removed. Tours (northern lights, husky safaris) keep a search that lists operators.
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_fi_2026_12.py"""
import re
from fix_maps_it_b1_2026_12 import url

D = 'src/data/'
P = {
    'helsinki-h8': 'Uspenski Cathedral Helsinki',
    'helsinki-h3': ('Design District Helsinki', '0x46920bc96d574b71:0x3147614ec279cd1'),
    'helsinki-h11': 'Kiasma Helsinki',
    'helsinki-h6': 'Seurasaari Open-Air Museum',
    'kilpisjarvi-h2': 'Three Country Cairn',
    'saariselka-h1': 'Kaunispää Saariselkä',
    'akaslompolo-h2': 'Kellokas Äkäslompolo',
    'ruka-h1': ('Ruka Ski Resort', '0x442954b400000001:0xf8d416eb6a8210a4'),
    'ruka-h2': 'Pieni Karhunkierros Circle Trail',
    'levi-h3': 'husky safaris Levi Kittilä',
    'mantta-h1': ('Gösta Serlachius Museum, Museum of Art', '0x468f67418b3388b3:0x8de992e0e510573c'),
    'mikkeli-h4': ('Astuvansalmi rock paintings', '0x46907a206a13ecfb:0x665f55a0ff63d8bd'),
    'koli-h1': ('Ukko-Koli', '0x469c8d004cb29bbf:0x9622001278c71c0'),
    'vaasa-h1': 'Saltkaret Observation Tower',
    'vaasa-h4': 'Gamla Vasa ruins',
    'pori-h3': 'Pori Art Museum',
    'pori-h4': ('Yyterin sannat', '0x4689a3c583ae695d:0x8e916f57f3f45be'),
    'hanko-h1': 'Villa Tellina Hanko',
    'hanko-h2': 'Hangon vesitorni Vartiovuori',
    'hanko-h3': ('Plagen Beach', '0x468ce3649fa4db8f:0x8344339235433345'),
    'fiskars-h4': 'Ekenäs kyrka Raseborg',
    'lahti-h1': 'Salpausselkä Ski Jumps',
    'lahti-h3': 'Lahti Museum of Visual Arts Malva',
    'lahti-h5': ('Lahti Harbour', '0x468e2900c0abe637:0x80dbe6e98532ad67'),
    'hameenlinna-h4': 'Holy Cross Church Hattula',
    'turku-h4': 'Luostarinmäki Museum Quarter',
    'turku-h3': 'Föri Turku',
    'naantali-h2': 'Naantalin vanha kaupunki',
    'naantali-h4': 'Kultaranta Naantali',
    'rauma-h3': 'Rauma Museum Old Town Hall',
    'mariehamn-h4': 'Bomarsund fästningsruin Sund',
    'tampere-h7': 'Finlaysonin alue Tampere',
    'tampere-h1': ('퓌닉키 전망탑', '0x468ed9bb61d6a50d:0xc566463a61b6e5d5'),
    'tampere-h9': 'Rauhaniemi Folk Spa',
    'tampere-h5': 'Särkänniemi Amusement Park',
    'jyvaskyla-h3': 'Petäjävesi Old Church',
    'jyvaskyla-h4': 'Vesilinna Observation Tower Jyväskylä',
    'kuopio-h2': 'Jätkänkämppä Lumberjack Lodge Kuopio',
    'kuopio-h4': 'Riisa Orthodox Church Museum Kuopio',
    'savonlinna-h2': ('Riihisaari – Savonlinnan museo', '0x469a4ff6b81d337f:0x667d817ea6274900'),
    'kemi-h1': 'Sampo icebreaker Ajos Kemi',
    'kemi-h3': 'Tornion kirkko',
    'rovaniemi-h3': 'Arktikum Rovaniemi Pohjoisranta 4',
    'rovaniemi-h6': 'Ranua Zoo',
    'porvoo-h4': 'Porvoo Old Town',
}
PL = {'porvoo-bakery-1': 'Brunberg Välikatu 4 Porvoo'}


def rd(f):
    return open(D + f, encoding='utf-8').read()


def wr(f, s):
    open(D + f, 'w', encoding='utf-8').write(s)


s = rd('cities.ts')
for k, q in P.items():
    u = url(*q) if isinstance(q, tuple) else url(q)
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
    assert c == 1, k
wr('cities.ts', s)

t = rd('places-fi-extra.ts')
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
wr('places-fi-extra.ts', t)

p = rd('places-part3.ts')
p, n = re.subn(r"  \{\n    id: 'hel-cf-3',\n(?:(?!\n  \},).)*\n  \},\n", '', p, count=1, flags=re.S)
assert n == 1
wr('places-part3.ts', p)
print(len(P) + len(PL), 'links fixed, hel-cf-3 removed')
