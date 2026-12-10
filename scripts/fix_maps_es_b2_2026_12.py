"""Spain batch 2 (2026-12-10): Google Maps links of new sights/places that opened a list or nothing, each re-opened as one place."""
import base64, re, struct, urllib.parse

B = 'https://www.google.com/maps/search/?api=1&query='
P = {
    'frigiliana-h3': ('El Ingenio Casa Solariega Frigiliana', '0xd72250037030935:0x455a11b14781e739'),
    'xativa-h2': ('Colegiata de Xàtiva', '0xd61a2012830945f:0x58dd4a0a90e7e520'),
    'morella-h3': ('Porta de Sant Miquel Morella', '0xd5f826e8fc93dab:0xc2743061ff86b9aa'),
    'soria-h2': ('Ermita de San Saturio', '0xd5b2d3432b9ec29:0x450843775b7774fd'),
    'cambados-h1': ('Pazo de Fefiñáns', '0xd2f6ac9f38c355d:0x2d01ed3d575cafb9'),
    'ourense-h1': ('As Burgas Ourense', '0xd2ffec8d796d5cf:0xef3254c575328bdb'),
    'ourense-h3': ('Ponte Vella de Ourense', '0xd2ffeb3907882c5:0x820a786e79c3876b'),
    'ourense-h4': ('Termas Outariz e Canedo', '0xd2ff979bcd9c81f:0x56318c2f4c391498'),
    'besalu-h3': ('Sinagoga y baños judíos de Besalú', '0x12bac0ac8f7a160b:0xfd1b06d250f42dc4'),
    'vejer-de-la-frontera-h1': ('Plaza de los Pescaítos Vejer de la Frontera', None),
    'setenil-de-las-bodegas-h2': ('Cuevas de la Sombra', None),
    'guadalupe-h2': ('Plaza Mayor de Guadalupe Cáceres', None),
    'getaria-h3': ('Parroquia de San Salvador Getaria', None),
}
PL = {'besalu-fine_dining-1': 'Restaurant Pont Vell Besalú', 'ourense-fine_dining-4': 'Nova Ourense', 'jaen-fine_dining-1': 'Restaurante Bagá Jaén'}
PLH = {'besalu-fine_dining-1': ('', '0x12bac0ac84c46881:0x816ec27307786355'), 'ourense-fine_dining-4': ('', '0xd2ffec81be2b295:0x9baa7e954cd39858')}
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
