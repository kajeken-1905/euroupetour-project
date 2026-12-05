#!/usr/bin/env python3
"""France sights whose Google Maps link opened a result list (checked in Chrome, 2026-12-04).
P: place id of the right result (words kept); G: use the geo.ts pin; Q: new search words.
Generic activities (wine tastings, boat trips, guided bay walks) stay as lists on purpose.
Batch 2 (2026-12-05, already applied in cities.ts): place ids for lens-h2, poitiers-h5, saint-cirq-lapopie-h2/h3,
besancon-h5; OSM pier coordinates 46.4016,6.59477 for evian-les-bains-h3."""
import base64, re, struct, urllib.parse
P = {'versailles-h3': '0x47e67d94d7b14c75:0xffa5d5599afcd3cb', 'villefranche-sur-mer-h3': '0x12cddb0d2bfb9337:0xb28aa48b7010f13c',
     'mulhouse-h1': '0x47919b643d0117ed:0x9a2189f61444c593', 'saint-remy-de-provence-h1': '0x12b5e5190b49c08d:0x96b3fbe31b33b5cf',
     'saint-remy-de-provence-h2': '0x12b5e46b4e1854c3:0xf44bb5596aab6c51', 'dinan-h1': '0x480e8b0042e710b3:0xd94054e6166daca5',
     'cancale-h1': '0x480e9d006956bf2b:0xfcec87edbb2336af', 'cancale-h2': '0x480e9daec040a5e3:0xf5cc5b6513b2d9e7',
     'ile-de-re-h1': '0x48040700347b2533:0x6445650811d8f11c', 'cognac-h2': '0x4800f3143b80d57f:0x178dbbed41971a24',
     'saint-jean-de-luz-h2': '0xd51110071c714ab:0xfa803f3d8d388674', 'paris-h50': '0x47e66e24abc808bb:0x29519e71cc82813f',
     'paris-h43': '0x47e66e00f9521b7d:0xc8c16b75253918c1', 'lyon-h6': '0x47f4eba8c1526e29:0x8678207310296143',
     'lyon-h9': '0x47f4eaeb185f2a45:0xef56b64bed8543c', 'marseille-h9': '0x12c9bf62559b4381:0xe8758c4ddd3ba377',
     'cassis-h3': '0x12c9ba0b58644b87:0x6896f100e0586c8d', 'saint-tropez-h1': '0x12cec71512ecbcab:0x2a2419a6acf9560f',
     'saint-tropez-h4': '0x12cec71572ca72b9:0x4c72b45263c545dc', 'eze-h5': '0x12cdc3663cf01ac9:0xeff9ab463dca445f',
     'strasbourg-h5': '0x4796c853671b9b15:0x13e5532f5874f1f1', 'riquewihr-h2': '0x479160a9d4be44ab:0xad98ed6838cf5a3e',
     'tours-h4': '0x47fcd5b33de73cdb:0x8901c30c84e3cdc5', 'tours-h6': '0x47fd3add7de067bd:0x78b51e78111a6166',
     'orange-h3': '0x12b5974b1674ce3b:0x58537eae036bc7ad', 'arles-h5': '0x12b67672723cb70b:0x5ae21aac2a8b7d1',
     'isle-sur-la-sorgue-h1': '0x12b5f5f0c797fcf1:0x8ae66ba993a572ce', 'isle-sur-la-sorgue-h2': '0x12b5f585c6117f19:0xaa0825ecad2234e3',
     'aix-en-provence-h3': '0x12c98dbc9b493bbf:0x4a37ba4ce06ff195', 'aix-en-provence-h4': '0x12c98db212fb4869:0x889c0385c249cb07',
     'aix-en-provence-h5': '0x12c992be916d5ce5:0x77a50edb02fc04a1', 'amiens-h2': '0x47e784346c7ddcdf:0xb8db79886d4fe48e',
     'caen-h7': '0x480a667c30c12c21:0x3a7583f1f4863dbc', 'rennes-h1': '0x480ede3681e2d06b:0xcf09973360f4d459',
     'carnac-h5': '0x48106d66ef6e290f:0xcb748957fde8bd9', 'sarlat-h3': '0x12aca9d0d308b415:0xc306240a7b7a9549',
     'rocamadour-h2': '0x12acc44a841f74f7:0xbe90e648fc7461c0', 'saint-jean-pied-de-port-h6': '0xd50d569518bde25:0x42b9cd03db8a2fad',
     'pau-h3': '0xd5648d67d048575:0xdf4bf2141ea17cd5', 'lourdes-h3': '0xd57d50048d21f05:0xbab27f17caf003c3',
     'corte-h4': '0x12d0a8f518fdb56b:0xa9bd3bc02ce431a', 'albi-h3': '0x12adc2a99b37cb87:0x3c37cef56a1e7435',
     'narbonne-h1': '0x12b1ac6f61edb72b:0x9778fed5a8f01a0', 'narbonne-h2': '0x12b1ac6588ace51b:0xf3303b19d9b601ef',
     'perpignan-h2': '0x12b06e526ee79767:0xff70d47945490e2', 'grenoble-h1': '0x478af464a6402ea7:0x5794041a4489560b',
     'grenoble-h2': '0x478af4f4b38dff7d:0xdd66c42bbf04a627', 'antibes-h1': '0x12cdd570fdfac1dd:0x5b135680597b635d',
     'antibes-h5': '0x12ce7fa72ac57f5d:0x218a252bb981915b', 'grasse-h3': '0x12cc2602648b7687:0xe6674d5d792d462c'}
G = ['cancale-h3', 'tours-h2', 'bayonne-h2', 'saint-jean-pied-de-port-h7', 'bastia-h6', 'collioure-h3', 'rocamadour-h4',
     'saint-emilion-h3', 'vezelay-h2', 'vezelay-h4', 'saint-tropez-h5']
Q = {}
# OpenStreetMap coordinates (streets/square/church Notre-Dame-de-l'Assomption) for ones Google opens as a list
C = {'dinan-h2': '48.45482,-2.04179', 'ajaccio-h6': '41.91894,8.73887', 'saint-jean-pied-de-port-h3': '43.16239,-1.23699'}


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


geo = dict(re.findall(r"^  '([^']+)': \[([^\]]+)\]", open('src/data/geo.ts').read(), re.M))
B = 'https://www.google.com/maps/search/?api=1&query='
s = open('src/data/cities.ts').read()
n = 0
geo.update(C)
for k in [*Q, *P, *G, *C]:
    def sub(m):
        if k in P:
            return m[1] + m[2].split('&query_place_id')[0] + '&query_place_id=' + pid(P[k]) + '"'
        return m[1] + B + (urllib.parse.quote(Q[k]) if k in Q else geo[k].replace(' ', '')) + '"'
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, sub, s, count=1, flags=re.S)
    n += c
    if not c:
        print('missing', k)
open('src/data/cities.ts', 'w').write(s)
print(n)
