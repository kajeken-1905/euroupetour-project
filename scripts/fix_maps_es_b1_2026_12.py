"""Spain batch 1 (2026-12-10): Google Maps links of new sights/places that opened a list or nothing, each re-opened as one place."""
import base64, re, struct, urllib.parse

B = 'https://www.google.com/maps/search/?api=1&query='
P = {
    'alcala-de-henares-h3': ('Catedral Magistral Alcalá de Henares', '0xd4249700dbf480d:0x54eb6e1a5a09cbc8'),
    'aranjuez-h2': ('Jardín del Príncipe Aranjuez', '0xd420597de4fb8bf:0x9c4681c2c4953d1'),
    'santillana-del-mar-h3': ('Colegiata de Santillana del Mar', '0xd49152192fb069d:0x1016d5d7a469f2f'),
    'trujillo-h2': ('Castillo de Trujillo', '0xd15a2df4c65a8fd:0xa9b4def0ceaf6bcc'),
    'olite-h3': ('Galerías Medievales Olite', '0xd5a7707cffa298b:0x5dc8a8db72747f69'),
    'hondarribia-h1': ('Puerta de Santa María Hondarribia', '0xd5109000353d107:0xc5ff5082c3142b5f'),
    'hondarribia-h3': ('Cofradía de Pescadores San Pedro Hondarribia', '0xd5109f80c072d11:0xdd16ef52e0b05567'),
}
PL = {'baeza-fine_dining-1': 'Vandelvira Restaurante Baeza', 'hondarribia-fine_dining-3': 'Laia Hondarribia asador'}
PLH = {'baeza-fine_dining-1': ('', '0xd6e8be6f58d84b7:0x86533819f374b9cb')}
def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


def url(q, h=None):
    return B + urllib.parse.quote(q) + ('&query_place_id=' + pid(h) if h else '')


s = open('src/data/cities.ts').read()
for k, (q, h) in P.items():
    u = url(q, h)
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
    assert c == 1, k
open('src/data/cities.ts', 'w').write(s)

f = 'src/data/places-es-extra.ts'
t = open(f).read()
for k, q in PL.items():
    h = PLH.get(k, (None, None))[1]
    u = url(q, h)
    line = re.search(r"place\('%s',[^\n]*\)" % re.escape(k), t)[0]
    if 'mapsUrl:' in line:
        new = re.sub(r"mapsUrl: '[^']*'", "mapsUrl: '%s'" % u, line)
    elif line.endswith('})'):
        new = line[:-2].rstrip() + ", mapsUrl: '%s' })" % u
    else:
        new = line[:-1] + ", { mapsUrl: '%s' })" % u
    t = t.replace(line, new)
open(f, 'w').write(t)
print(len(P), 'sight links,', len(PL), 'place links')
