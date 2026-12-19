"""France shops Google Maps check (2026-12-16~). Links that opened a list now open the one place, each re-opened to
confirm name and address. Closed for good on Google: Sixsa (Nice, korean), Les Nymphéas (Giverny), Le Bréard (Honfleur), L'Ami du Pain (Metz), removed. Winter '임시 휴업' kept.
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
    # part 2 (2026-12-18): antibes-fine_dining-3 to nantes-fine_dining-2
    'grasse-fine_dining-1': ('La Bastide Saint-Antoine - Jacques Chibois', '0x12cc28a5df46bf43:0xf6aa48859ec232e'),
    'saint-paul-de-vence-fine_dining-1': ('La Table de Pierre', '0x12cdd31b4a7cc2fd:0xd48af7c8e77d9e45'),
    'eze-fine_dining-1': ("Restaurant La Chèvre d'Or", '0x12cdc329a04b3ebf:0xb65b58ac9974aaec'),
    'les-baux-de-provence-fine_dining-1': ("Restaurant L'Oustau de Baumanière", '0x12b5e1421368f71f:0xe9435102e8373e3a'),
    'nimes-fine_dining-3': ('Restaurant Gastronomique Jérôme Nutile', '0x12b42d8dcb9f02a3:0x6838b705a12c0556'),
    'avignon-fine_dining-1': ('Le Restaurant - La Mirande', '0x12b5eb7175fe9315:0xfca4b83de6d066c'),
    'chamonix-bakery-1': ('Le Fournil Chamoniard - Aiguille', '0x47894e710a44e339:0xaf062b07a143ba27'),
    'bonifacio-fine_dining-3': ("Restaurant Au Jardin d'A Cheda", '0x12dbd7ed7a93186f:0xea9b29cac164d884'),
    'gordes-fine_dining-1': 'Les Bories restaurant Gordes',
    'arles-cafe-1': 'Le Petit Arles Coffee Shop Arles',
    'honfleur-cafe-1': ('Le Brunch Café', '0x47e033c7f4af6a37:0xbd88004c111c2866'),
    'la-rochelle-bakery-2': ('PÂTON Boulangerie', '0x480153308162bbf5:0x618ad489b5c2e955'),
    'arcachon-bakery-1': ('Dunes Blanches Chez Pascal Arcachon', '0xd549f03e370087f:0xd1afbe745fab65f7'),
    'carcassonne-cafe-1': "Bay'Cake Carcassonne",
    'antibes-bakery-1': ('Lilian Bonnefoi', '0x12cdd5eab42e9dbf:0xb116e133416a81cd'),
    # part 3 (2026-12-18): nantes-fine_dining-3 to tours-cafe-4
    'blois-fine_dining-3': ('Le Médicis Restaurant', '0x47e3579a923055bb:0xa775833de99e82f3'),
    'rocamadour-fine_dining-3': ('Hôtel Restaurant Le Bellevue', '0x12acc5b29d499015:0x14f4c56d8a56debb'),
    'rocamadour-fine_dining-4': ('Beau Site - Jehan de Valon', '0x12acc5209503008f:0xc12ebce675c268f1'),
    'saint-jean-pied-de-port-bakery-1': ('Pâtisserie Artizarra', '0xd50d563bc371a41:0xb4e1614b9fd31626'),
    'bastia-bakery-2': ('Pâtisserie Chocolaterie Leoncini', '0x12d72403faf9a01b:0x989de7da36e299e1'),
    'tours-fine_dining-2': ("Le Pavillon d'Olivier Arlot", '0x47fcd5006c6d3b83:0xd05c878c4d195dd1'),
    # part 4 (2026-12-19): tours-cafe-5 to vezelay-fine_dining-5. Le Jardin de Bellevue (Metz) shows closed on Google
    # but Michelin and Gault&Millau 2026 list it under new owners (Fabuel), so it stays.
    'riquewihr-fine_dining-4': ('La Table de Sandrine', '0x479161658d856dc7:0x210c2558c97dbdb8'),
    'riquewihr-bakery-2': ('Maison Alsacienne de Biscuiterie', '0x479160aa1219e365:0x1d38dca544cbb319'),
    'metz-bakery-2': ('Aux Merveilleux de Fred', '0x4794dc1d5a395b5f:0xc1ec0447bd63e6d0'),
    'amiens-cafe-1': 'Créa Latte Amiens',
    'carnac-fine_dining-3': ('Le Celtique Hôtel & Wellness - Carnac-Plage', '0x48106d65dd739831:0x735ae62f2c705277'),
    'vezelay-fine_dining-3': "Restaurant L'Éternel - Hôtel de la Poste et du Lion d'Or Vézelay",
}
GONE = ['nice-korean-1', 'giverny-fine_dining-1', 'honfleur-fine_dining-3', 'metz-bakery-4']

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
