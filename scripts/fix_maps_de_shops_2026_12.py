"""Germany shops Google Maps check (2026-12-20~). Links that opened a list (or the wrong place) now open the one place,
each re-opened to confirm name and address. Removed: Meilenstein (Lübeck, '폐업함' on Google, no recent sign of it open)
and weimar-fine_dining-2 (Clara is in Erfurt and is already listed there as erfurt-fine_dining-1).
Later parts add to PL and GONE; re-running is safe (links are overwritten, removed lines are skipped).
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_de_shops_2026_12.py"""
import re

from fix_maps_it_b1_2026_12 import url

F = 'src/data/places-de-extra.ts'
PL = {
    # part 1 (2026-12-20): berlin-fine_dining-1 to bonn-fine_dining-3 (330)
    'berlin-cafe-1': ('The Barn Café Potsdamer Platz', '0x47a851c6a8565945:0x396aa3238342cf3f'),
    'heidelberg-fine_dining-1': "Scharff's Schlossweinstube Heidelberg",
    'nuremberg-fine_dining-4': "Wirtshaus Hütt'n Nürnberg",
    'nuremberg-cafe-2': ('Machhörndl Coffee: Espresso Brew Bar', '0x479f57a617600ec1:0x5b8cc142d80c1b3a'),
    'rothenburg-fine_dining-2': 'Zur Höll Rothenburg ob der Tauber',
    'garmisch-partenkirchen-fine_dining-3': ('Restaurant Husar', '0x479d06d3a3780c3d:0x3b16329ab92dbf07'),
    'bremen-fine_dining-3': ('Park Restaurant', '0x47b129b823b10ad9:0xa41dca8dfb6fb291'),
    'weimar-fine_dining-1': ('AnnA', '0x47a41ac4cad0be49:0x1e96e60c6951b13d'),
    # Gastraum is the restaurant of Hotel Villa Hügel (same address); Google only has the hotel
    'trier-fine_dining-2': ('Hotel Villa Hügel Trier', '0x47957b7d48a0af49:0xcb729bbaf66ee2af'),
    'freiburg-fine_dining-2': 'Restaurant Wolfshöhle Konviktstraße 8 Freiburg',
    'lindau-fine_dining-2': 'Valentin Lindau',
    'quedlinburg-fine_dining-1': ('KIKU', '0x47a5a38d3cf3e417:0xa4f95c6754f2d5d3'),
    'quedlinburg-fine_dining-2': ('Weinstube am Brühl', '0x47a5a325c0f679e1:0xc41f5898bf64709f'),
    'schwerin-fine_dining-3': ('Weinbistro George', '0x47addb00120cda7b:0x7aaadf3d27123d15'),
    'eisenach-cafe-1': ('Zucker & Zimt Café-Restaurant', '0x47a49b8082119dc7:0x721bb0e44b309321'),
    'luneburg-fine_dining-4': ('einzigartig - Das Restaurant zum Verweilen und Genießen', '0x47b1ddc52e233e09:0x9a1584f428aedab7'),
    'luneburg-cafe-3': ('Avenir Café in der Innenstadt', '0x47b1ddc8b3775d91:0xc714e18ec2263829'),
    'wismar-bakery-2': ('Conditorei & Café Senf', '0x47adb89be86c9d85:0x9ca1204ab20e26cb'),
    'binz-fine_dining-1': ('freustil', '0x47ab3f2107645df7:0x5d0261b2357439ce'),
}
GONE = ['lubeck-fine_dining-2', 'weimar-fine_dining-2']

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
