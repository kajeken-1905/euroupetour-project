#!/usr/bin/env python3
"""Hungary batch 2 (2026-12-08): Google Maps check of the 36 new sight links (chrome localStorage gmHUB2). Links that
opened a list, nothing, or the wrong place now open the one place, re-opened and confirmed by title and address
(gmHUB2c-e): Szombathely Fő tér opens its fountain, Kaposvár's square its town hall, Nyíregyháza's square the
co-cathedral (Kossuth tér 4), Szigetvár's Ali Pasha mosque church the Szent Rókus church on Zrínyi tér (the plain query
opened the castle mosque). Removed: nyiregyhaza-h4 András Jósa Museum (closed for renovation; Google: temporarily
closed). The MICHELIN restaurants Pajta (Őriszentpéter) and Platán Bisztró (Tata) get the checked links. Run once."""
import base64, re, struct, sys, urllib.parse

sys.path.insert(0, 'scripts')
from add_hu_b1_cities import remove_sight
from add_daytrip_places import rd, wr

B = 'https://www.google.com/maps/search/?api=1&query='
P = {
    'szombathely-h3': ('Járdányi Paulovics István Romkert', '0x476eb92b3c23acd1:0x3bae5198a4928cb9'),
    'szombathely-h5': ('Szombathely Fő tér szökőkút', '0x476eb9b7ebcafae9:0x2a52a2201bb27e74'),
    'mohacs-h3': ('Busóudvar Mohács', '0x4742d6b304de396d:0x110a4f986daa2cc8'),
    'kaposvar-h1': ('Rippl-Rónai Emlékmúzeum', '0x4768161d0088150b:0x71bd67f2e63a8a50'),
    'kaposvar-h2': ('Kaposvár Városháza', '0x476815b089470869:0x6695a6c5233fc1e7'),
    'kaposvar-h4': ('Rippl-Rónai Megyei Hatókörű Városi Múzeum', '0x476817091ef64a23:0x15c961f3ec05ccd5'),
    'mezokovesd-h3': ('Mezőkövesdi Szent László-templom', '0x4740ebef96b781a5:0x9f69061482e5f649'),
    'zirc-h2': ('Zirci Ciszterci Apátság Könyvtára', '0x476981299cdc7a09:0xc966477257410a5b'),
}
Q = {'oriszentpeter-h2': 'Pityerszer Népi Műemlékegyüttes', 'nyiregyhaza-h3': 'Nyíregyházi Társszékesegyház',
     'szigetvar-h3': 'Szigetvár Zrínyi tér római katolikus templom', 'zirc-h4': 'Bakonyi Természettudományi Múzeum Zirc'}
PL = {'oriszentpeter-fine_dining-1': 'Pajta Őriszentpéter', 'tata-fine_dining-1': 'Platán Bisztró Tata'}


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


s = open('src/data/cities.ts').read()
for k in [*P, *Q]:
    u = B + urllib.parse.quote(P[k][0]) + '&query_place_id=' + pid(P[k][1]) if k in P else B + urllib.parse.quote(Q[k])
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
    assert c == 1, k
open('src/data/cities.ts', 'w').write(s)
t = open('src/data/places-hu-extra.ts').read()
for k, q in PL.items():
    t, c = re.subn(r"(place\('%s',.*?\{ michelin: '[^']+')( \})" % k, lambda m: m[1] + f", mapsUrl: '{B + urllib.parse.quote(q)}'" + m[2], t, count=1)
    assert c == 1, k
open('src/data/places-hu-extra.ts', 'w').write(t)
remove_sight('nyiregyhaza-h4')
t = rd('itinerary-north.ts')
t, c = re.subn(r'^  nyiregyhaza: .*\n', "  nyiregyhaza: { days: [['', 1, 2], ['', 3, 5]] },\n", t, flags=re.M)
assert c == 1
wr('itinerary-north.ts', t)
v = rd('visit-central.ts')
old = "시내에서 남서쪽으로 약 7km입니다. 겨울엔 9~16시에 엽니다. 방문 전 확인하세요.|About 7 km south-west of town; 9:00–16:00 in winter. Check before visiting."
new = "시내에서 남서쪽으로 약 7km입니다. 전면 보수 공사 중이라 구글 지도엔 임시 휴업으로 나옵니다. 방문 전 확인하세요.|About 7 km south-west of town; under full renovation and shown as temporarily closed on Google Maps. Check before visiting."
assert v.count(old) == 1
wr('visit-central.ts', v.replace(old, new))
print(len(P) + len(Q) + len(PL), 'links')
