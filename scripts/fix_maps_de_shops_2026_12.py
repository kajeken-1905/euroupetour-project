"""Germany shops Google Maps check (2026-12-20~). Links that opened a list (or the wrong place) now open the one place,
each re-opened to confirm name and address. Removed: Meilenstein (Lübeck, '폐업함' on Google, no recent sign of it open)
and weimar-fine_dining-2 (Clara is in Erfurt and is already listed there as erfurt-fine_dining-1).
Later parts add to PL and GONE; re-running is safe (links are overwritten, removed lines are skipped).
LOUIS (saarbrucken-fine_dining-3) is in Saarlouis, 20 km away, as its description says; kept. Winter '임시 휴업' kept.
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
    # part 2 (2026-12-21): bonn-fine_dining-4 to erfurt-cafe-4 (274)
    'bonn-cafe-3': ('Café Nova Bonn', '0x47bee182054612d1:0xf83af36527c10f45'),
    'wuppertal-cafe-3': ('Xafé Wuppertal', '0x47b8d7d0c537df93:0xe50ab5356316fa3e'),
    'essen-fine_dining-3': 'Chefs Atelier Essen',
    'marburg-bakery-3': ('Klingelhöfer Wettergasse', '0x47bc6286dfc24a07:0x62a60cc6837cedf6'),
    'kassel-bakery-1': ('Bread Garden Vollkornbäckerei', '0x47bb3f69ee159941:0xa4a87faa058c49b6'),
    'saarbrucken-fine_dining-1': ('ESPLANADE Saarbrücken', '0x4795b6a76183929d:0x683ba6bf2a43aaf'),
    'karlsruhe-fine_dining-1': 'sein Restaurant Karlsruhe',
    'karlsruhe-bakery-1': ('Pâtisserie Ludwig', '0x4797065a13a7cbdb:0xfa46b93d959fe6c9'),
    'augsburg-bakery-1': 'CUMPANUM Mittlerer Lech Augsburg',
    'landshut-bakery-3': ('Mareis Bäckerei Café', '0x479e271da6f8a253:0x452ca4cd86b3ef71'),
    'chiemsee-fine_dining-4': ('Maa Indische Spezialitäten Restaurant', '0x477613f550ce5e15:0xd9fd3ce13009392a'),
    'chiemsee-bakery-1': ('Bäckerei Konditorei A. Müller', '0x477612e30f2433a9:0xe1130d7cc76af5af'),
    'bayreuth-bakery-1': 'Rettberg Backwaren Bayreuth',
    'passau-cafe-2': ('Café & Tagesbar Minoo 1 Passau', '0x4774f750454a455d:0xacc2ae1252e36d9c'),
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
