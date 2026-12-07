#!/usr/bin/env python3
"""Austria batch 1 (2026-12-07): Google Maps check of the 51 new sight links (chrome localStorage gmAT1). Links that opened
a list or nothing now open the one place, each re-opened with its place id and confirmed by title and address (gmAT1c).
Winter closures shown as '임시 휴업' (Seebad Rust, Augustinermuseum, Mondsee museums, WasserWelten, Graz mausoleum) are
seasonal and left as they are. Run once from the repository root."""
import base64, re, struct, urllib.parse

B = 'https://www.google.com/maps/search/?api=1&query='
P = {  # id: (search text, feature id)
    'rust-h1': ('Rathausplatz Rust', '0x476c3f40b85e409d:0x4c868f58830f2a'),
    'st-gilgen-h2': ('Zwölferhorn Seilbahn', '0x4776badb93407e83:0x724c65f94ed56ae3'),
    'st-gilgen-h4': ('Wolfgangsee Schifffahrt Anlegestelle St. Gilgen', '0x4776bb005a74cd6f:0xca3262fd3d7f3352'),
    'hall-in-tirol-h3': ('Rathaus Hall in Tirol', '0x479d6f5e49e152b3:0x689d9aa44978acc'),
    'kufstein-h2': ('Auracher Löchl', '0x477637500f71f19d:0xebf88e9275417eb5'),
    'kufstein-h3': ('Kaisertal', '0x4776382e827cd0d9:0x335633c2954adefd'),
    'krems-h4': ('Pfarrkirche St. Veit Krems', '0x4772844351a9a83b:0x132c82a86dad0721'),
    'krems-h5': ('Stift Göttweig', '0x4772814945eb088f:0xbdaab2ef94d086df'),
    'baden-h4': ('Rosarium Baden', '0x476db11a631ea541:0x185cc43be80135fb'),
}
Q = {'kufstein-h1': 'Kufstein Fortress'}  # "Festung Kufstein" found nothing; this opens the fortress (Festung 2)


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


s = open('src/data/cities.ts').read()
for k in [*P, *Q]:
    url = B + urllib.parse.quote(P[k][0]) + '&query_place_id=' + pid(P[k][1]) if k in P else B + urllib.parse.quote(Q[k])
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + url + '"', s, count=1, flags=re.S)
    assert c == 1, k
open('src/data/cities.ts', 'w').write(s)
print(len(P) + len(Q), 'links')
