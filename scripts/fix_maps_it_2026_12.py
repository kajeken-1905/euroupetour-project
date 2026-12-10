#!/usr/bin/env python3
"""Italy (2026-12-10): Google Maps check, part 1 (the first 330 sights, Rome to Matera; chrome localStorage gmIT,
replacements re-opened and confirmed by title and address in gmITc/gmITc2). Squares and streets Google keeps as no
single place open a landmark on them (Gubbio Piazza Grande the Palazzo Pretorio, Treviso Piazza dei Signori the Palazzo
dei Trecento, Cortina Corso Italia its basilica, Ortisei Via Rezia the church of Sant'Ulrico, Milan Corso di Porta
Ticinese Sant'Eustorgio, Navigli the Darsena); generic searches (Modena acetaia, Parma dairy) open one visited place.
Safe to re-run from the repository root."""
import base64, re, struct, urllib.parse

B = 'https://www.google.com/maps/search/?api=1&query='
P = {'rome-h38': ('Terrazza del Gianicolo Roma', '0x132f60401d9c9df9:0xcfd56f4c39fc5cf'),
    'milan-h1': ('Duomo di Milano', '0x4786c6aec34636a1:0xab7f4e27101a2e13'),
    'milan-h14': ('Colonne di San Lorenzo', '0x4786c3002a7b08a5:0x5d006b403def5b30'),
    'milan-h10': ("Basilica di Sant'Eustorgio Milano", None),
    'milan-h4': ('Darsena Milano', None),
    'milan-h19': ('Fondazione Prada', '0x4786c69ef804a0d7:0x1545d69fc021179f'),
    'florence-h7': ('Basilica di Santa Maria Novella', '0x132a56a975219361:0x85e5747949866eb2'),
    'venice-h1': ('Piazza San Marco', '0x477eb1d76e418489:0x2d0bb9644fff61b'),
    'venice-h14': ('San Giorgio Maggiore', '0x477eae2b963f3aa9:0xffe4fc6534e3277b'),
    'venice-h6': ("Ca' Macana Original", '0x477eb1cee60d89f1:0x1de820c5de535d05'),
    'naples-h1': ('Spaccanapoli', '0x133b0900560cc997:0x5cf6a3ed0996fde1'),
    'naples-h10': ('Napoli Sotterranea', '0x133b0841f0e1c241:0xdf95d1da17095a68'),
    'naples-h17': ('Stazione Metro Toledo', '0x133b085a83209c7d:0x771546183b83a08e'),
    'naples-h5': ('Lungomare Napoli', '0x133b09003a82e6b9:0xb5f7809ecd59d225'),
    'naples-h4': ('Parco Nazionale del Vesuvio', None),
    'pisa-h4': ('Piazza dei Miracoli', '0x12d591a76bad7a8b:0x4be4b52e302e7f98'),
    'san-gimignano-h1': ('Torre e Casa Campatelli', '0x132a3c3f4b8c7ad1:0xefec3b0c70cd854d'),
    'san-gimignano-h4': ('Duomo di San Gimignano', '0x132a3deccb566ee9:0x5777899787f9d232'),
    'como-h5': ('Villa Carlotta', '0x478422cbbb375d57:0x424139f98fb0d74f'),
    'sirmione-h4': ('Imbarcadero di Sirmione', '0x47819353fb2f841d:0xd29fa5aa9c7bc424'),
    'treviso-h1': ('Palazzo dei Trecento Treviso', None),
    'treviso-h6': ('Porta San Tomaso', '0x47794829614485e5:0x9041bea522283364'),
    'trieste-h5': ('Molo Audace', '0x477b6b70064125d3:0x22665b600b9ad94f'),
    'trieste-h7': ('Grotta Gigante', '0x477b136f53630897:0x7cffe19fc6c67273'),
    'bolzano-h4': ('Funivia del Renon stazione a Valle', '0x47829fa1182010e5:0x4b2f725a5744b061'),
    'trento-h1': ('Duomo di Trento', '0x4782714b1323d225:0xbfce00d7274a29af'),
    'cortina-h5': ("Basilica dei Santi Filippo e Giacomo Cortina d'Ampezzo", None),
    'cortina-h6': ('Cabinovia Freccia nel Cielo', '0x477835f176c6c2ff:0xda4efc3bcbb0cb36'),
    'ortisei-h4': ("Chiesa di Sant'Ulrico Ortisei", None),
    'portofino-h1': ('Marina di Portofino', '0x12d49fc655555555:0xa19932ceeb1f9ad6'),
    'portofino-h3': ('Faro di Portofino', '0x12d49fc7eb10a68b:0x846be43cfbf6d17f'),
    'cinque-terre-h4': ('Monterosso public beach Fegina', '0x12d4efe94e726aed:0x649067f61ea93beb'),
    'cinque-terre-h6': ('Sentiero Monterosso - Vernazza', '0x12d4f1d537a38f75:0xd5d669151fe69a14'),
    'modena-h4': ('Mercato Storico Albinelli', '0x477fef09866f9b3f:0x51feb487c4323cc3'),
    'modena-h5': ('Acetaia Giusti', '0x477fee6d467534e1:0x6b84c53ddc799ca6'),
    'parma-h5': ('Caseificio Gennari Sergio e Figli', '0x47806ed42b229931:0x8ae3be2add3c555f'),
    'cortona-h2': ("MAEC Museo dell'Accademia Etrusca Cortona", '0x132bf981e15ca805:0x9f94032de42986f2'),
    'assisi-h1': ("Basilica Papale di San Francesco d'Assisi", None),
    'perugia-h4': ('Arco Etrusco', '0x132ea1005ee89903:0xb10ee6a654a916ab'),
    'gubbio-h2': ('Palazzo Pretorio Gubbio', None),
    'gubbio-h3': ('Funivia Colle Eletto', '0x132c39a60d863a99:0x578fcb118c50366b'),
    'gubbio-h5': ('Teatro romano Gubbio', '0x132c3908f8e2c871:0x9f2b28cad1e8878f'),
    'orvieto-h3': ('Orvieto Underground', '0x132ecd067cd49e6b:0xe784a745aeb038f7'),
    'capri-h6': ('Villa San Michele', '0x133b79d888ffb0c7:0x5af8515af1a6f568'),
    'capri-h2': ('Faraglioni', '0x133b783a3aea144f:0xa8c379baed98164c'),
    'ischia-h3': ('Giardini La Mortella', '0x133b41f806af6149:0x71c17f1400c3896e'),
    'matera-h1': ('Chiesa di San Pietro Barisano', '0x13477edf6e48d0e9:0xfc47fbf54d5e77f2'),
}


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

print(len(P), 'sight links')
