"""Italy batch 1 (2026-12-11): Google Maps links of new sights that opened a list or nothing, each re-opened as one
place; the Otranto bauxite quarry shows as permanently closed on Google, so it is removed. Run from scripts/."""
import base64, re, struct, urllib.parse
import add_es_b1_cities as ES

B = 'https://www.google.com/maps/search/?api=1&query='
P = {
    'civita-di-bagnoregio-h3': ('Belvedere su Civita di Bagnoregio', '0x132ed36d87d61e47:0x23d5c6719de6633d'),
    'udine-h1': ('Loggia del Lionello Udine', None),
    'montalcino-h2': ('Palazzo dei Priori Montalcino', None),
    'otranto-h3': ('Bastione dei Pelasgi Otranto', None),
    'noto-h2': ('Palazzo Ducezio Noto', None),
}


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


def url(q, h=None):
    return B + urllib.parse.quote(q) + ('&query_place_id=' + pid(h) if h else '')


if __name__ == '__main__':
    ES.VF = 'visit-it.ts'
    ES.remove_sight('otranto-h4')
    s = ES.rd('itinerary-it.ts')
    old = "  otranto: {\"days\": [[\"\", 1, 3, 2, 4]]},\n"
    if old not in s:
        old = re.search(r"^  otranto: .*\n", s, re.M)[0]
    s = s.replace(old, re.sub(r',\s*4\]', ']', old))
    ES.wr('itinerary-it.ts', s)
    s = ES.rd('cities.ts')
    for k, (q, h) in P.items():
        u = url(q, h)
        s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
        assert c == 1, k
    ES.wr('cities.ts', s)
    f = '../src/data/places-it-extra.ts'
    s = open(f).read()
    u = url('Dabbanna Modica', '0x131190c83085b74f:0xeefa382f936bf7f1')
    s = re.sub(r"(place\('modica-fine_dining-1',[^\n]*mapsUrl: ')[^']*'", lambda m: m[1] + u + "'", s)
    open(f, 'w').write(s)
    print(len(P), 'links, 1 removed, 1 place link')
