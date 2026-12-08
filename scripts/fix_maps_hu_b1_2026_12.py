#!/usr/bin/env python3
"""Hungary batch 1 (2026-12-08): Google Maps check of the 34 new sight links (chrome localStorage gmHUB1; the six moved
sights kept their checked links). Links that opened a list or nothing now open the one place, re-opened and confirmed by
title and address (gmHUB1c-d): Vác's main square opens its town hall (Március 15. tér 11), Fertőd's Muzsikaház the local
history and Haydn room (Madách sétány 1), Szilvásvárad's carriage museum the stud courtyard (Fenyves u. 4). Removed:
badacsony-h3 Szegedy Róza House, shown as permanently closed ('폐업함'). Run once from the repository root."""
import base64, re, struct, sys, urllib.parse

sys.path.insert(0, 'scripts')
from add_hu_b1_cities import remove_sight
from add_daytrip_places import rd, wr

B = 'https://www.google.com/maps/search/?api=1&query='
P = {
    'vac-h1': ('Városháza Vác', '0x47402bb9e8fdd35d:0x5eadc04328c2ffc2'),
    'fertod-h2': ('Haydn Emlékszoba Fertőd', '0x476c1aa4a50cff2d:0x6e05505b92d63050'),
    'hajduszoboszlo-h1': ('Hajdúszoboszló Spa', '0x4747197c156b8f47:0xe277fd280c65eb96'),
    'szilvasvarad-h3': ('Ménesudvar Szilvásvárad', '0x474081334df83069:0xe5f426bcad481dd8'),
    'tata-h1': ('Kuny Domokos Museum Tata', '0x476a45e43978db33:0x9180d570033d4141'),
    'siofok-h4': ('Siófoki Makovecz-templom', '0x4769c15b2f1fdfd5:0xad7c58688e44b72d'),
}
Q = {'tata-h2': 'Öreg-tó'}


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


s = open('src/data/cities.ts').read()
for k in [*P, *Q]:
    u = B + urllib.parse.quote(P[k][0]) + '&query_place_id=' + pid(P[k][1]) if k in P else B + urllib.parse.quote(Q[k])
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
    assert c == 1, k
open('src/data/cities.ts', 'w').write(s)
remove_sight('badacsony-h3')
t = rd('itinerary-north.ts')
old = '  badacsony: {"days": [["", 1, 3, 2, 4]]},\n'
assert t.count(old) == 1
wr('itinerary-north.ts', t.replace(old, "  badacsony: { days: [['', 1, 2, 4]] },\n"))
print(len(P) + len(Q), 'links')

