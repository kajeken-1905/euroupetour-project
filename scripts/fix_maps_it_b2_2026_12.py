"""Italy batch 2 (2026-12-11): Google Maps links of new sights/places that opened a list or nothing, each re-opened as
one place (squares and streets go to a building on them). Run from the repo root."""
import re
from fix_maps_it_b1_2026_12 import url

P = {
    'viterbo-h2': ('Piazza San Pellegrino Viterbo', '0x132f2d6bc7d23049:0xdb11310ed91d716e'),
    'alba-h1': ('Torre Sineo Alba', None),
    'bassano-del-grappa-h3': ('Torre Civica Bassano del Grappa', None),
    'bassano-del-grappa-h4': ('Castello Inferiore Marostica', None),
    'rimini-h1': ('Ponte di Tiberio Rimini', '0x132cc3fa35bab4b7:0x663bd0170949c30e'),
    'rimini-h4': ('Fellini Museum Rimini', '0x132cc3aae71820e3:0x8c95e93d68f817ea'),
    'ascoli-piceno-h1': ('Palazzo dei Capitani del Popolo Ascoli Piceno', None),
    'loreto-h2': ('Palazzo Apostolico Loreto', None),
    'l-aquila-h4': ('Campo Imperatore', '0x1331d40991875f9f:0x251523b39f2f8838'),
    'sulmona-h1': ('Acquedotto Medievale Sulmona', '0x1330407cb739adb5:0x5573cb3bc4932189'),
    'maratea-h2': ('Chiesa di Santa Maria Maggiore Maratea', None),
    'scilla-h2': ('Chiesa di San Giuseppe Chianalea Scilla', None),
}
PL = {'alba-fine_dining-1': ('Piazza Duomo Alba ristorante', '0x12d2b35d2e860f4b:0xafa26d7929f2cc5f')}

if __name__ == '__main__':
    f = 'src/data/cities.ts'
    s = open(f).read()
    for k, (q, h) in P.items():
        u = url(q, h)
        s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
        assert c == 1, k
    open(f, 'w').write(s)
    f = 'src/data/places-it-extra.ts'
    s = open(f).read()
    for k, (q, h) in PL.items():
        u = url(q, h)
        s, c = re.subn(r"(place\('%s',[^\n]*mapsUrl: ')[^']*'" % k, lambda m: m[1] + u + "'", s)
        assert c == 1, k
    open(f, 'w').write(s)
    print(len(P), 'sight links,', len(PL), 'place link')
