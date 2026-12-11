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

# Part 2 (2026-12-11): sights 331-440 and the first 110 places (Lecce to Florence; gmIT, replacements in gmITc3/gmITc4).
# Piazza San Carlo opens the San Carlo church on it, Piazza Grande (Arezzo) the Logge Vasariane, Via Garibaldi (Genoa)
# Palazzo Rosso, the Siena contrada lanes Fontebranda, Corso Umberto (Taormina) its clock tower, Costa Smeralda the
# Capriccioli beach.
P.update({
    'lecce-h3': ("Anfiteatro romano di Lecce Piazza Sant'Oronzo", None),
    'tropea-h3': ('Belvedere Piazza del Cannone Tropea', None),
    'tropea-h4': ('Cattedrale di Maria Santissima di Romania Tropea', None),
    'taormina-h3': ("Torre dell'Orologio Taormina", None),
    'taormina-h7': ('Parco Botanico e Geologico Gole Alcantara', None),
    'lipari-h8': ('Isola di Stromboli', None),
    'siracusa-h5': ('Fonte Aretusa', '0x1313cc1900e77043:0x561978acd4286d42'),
    'cagliari-h1': ('Quartiere Castello Cagliari', '0x12e7340ebe2d1f4f:0xc83e6248ec063a1'),
    'cagliari-h4': ('Parco Naturale Molentargius Saline', '0x12e733634105786f:0x60a26a76635a9ba1'),
    'alghero-h1': ('Bastioni Marco Polo', '0x12dcf1e39645aa19:0x6fdc87161606deac'),
    'alghero-h2': ("Neptune's Grotto", '0x12dce9bebad4a433:0xa1d020076a5bfc21'),
    'alghero-h5': ('Cattedrale di Santa Maria Immacolata Alghero', '0x12dcf1e0925d7629:0x99df73689147622c'),
    'positano-h5': ('Punto panoramico Positano', None),
    'olbia-h1': ('Spiaggia Capriccioli', None),
    'verona-h2': ('Casa di Giulietta', '0x477f5f49accf88dd:0xb4a2e6793382ceb'),
    'turin-h3': ('Chiesa di San Carlo Borromeo Torino', None),
    'turin-h4': ('Parco del Valentino Torino', None),
    'turin-h7': ('La Pista 500', '0x478813006c07e10b:0xc4bc07e8a37a4889'),
    'aosta-h2': ('Porta Pretoria Aosta', '0x478920b031b90fa3:0xab21ff63d897edb0'),
    'amalfi-h2': ('Amalfi Port', '0x133b955c849195fb:0xabb87115062d152d'),
    'siena-h1': ('Piazza del Campo', '0x132a2cb9f1439513:0x46ab39303192025a'),
    'siena-h6': ('Palazzo Pubblico Siena', '0x132a2cb0ac5d367d:0x77121015bc6d1da7'),
    'siena-h3': ('Torre del Mangia Siena', None),
    'siena-h4': ('Fonte Branda Siena', None),
    'arezzo-h2': ('Logge Vasariane Arezzo', '0x132bed004c2b6419:0xd9f1b92d486f0d6f'),
    'genoa-h6': ('Palazzo Rosso Genova', None),
    'genoa-h5': ('Lanterna di Genova', '0x12d3416c84a3538d:0xcfb7df6fc459bf37'),
    'palermo-h1': ('Cattedrale Metropolitana di Palermo', None),
    'palermo-h4': ('Quattro Canti', '0x1319e58ad6a9c999:0x22ef94a7ba5bfaa0'),
    'palermo-h3': ('Mercato Ballarò', '0x1319e5002a185d1b:0x87d28ad4f22cfb82'),
    'palermo-h6': ('Teatro Massimo di Palermo', '0x1319e5f58244ce49:0x8eecc03c703a402d'),
    'trapani-h1': ('Mura di Tramontana Trapani', '0x131961d9fd9063c1:0x9ff9639d93c0ef69'),
})
# Removed 2026-12-11: Particolare di Siena and Hostaria Ducale (Genoa) show as permanently closed; Pasticceria Le
# Campane (Siena) is not on Google Maps at its address.
PL = {
    'rome-bakery-3': ('Antico Forno Roscioli Roma', None),
    'florence-fine_dining-6': ('Trattoria Dalloste SMN', '0x132a575a38964609:0x1022ac59e594ea5'),
    # part 4 (2026-12-11): last 218 shops
    'cinque-terre-bakery-2': ('Pizzeria La Cambusa Manarola', '0x12d4fa8348f60025:0xa16af712ac2c69d1'),
    'assisi-bakery-1': ('Bar Pasticceria Sensi Assisi', '0x132e9d68d5db8cd3:0xb9cc82d9f6e48628'),
    'urbino-fine_dining-1': ('Osteria Km0 Urbino', None),
    'cala-gonone-fine_dining-1': ('Ristorante Il Nuovo Gabbiano Cala Gonone', '0x12def78f8abd86e1:0x8a0ce14f2e5c9b6d'),
    'cala-gonone-fine_dining-3': ('La Poltrona Cala Gonone', '0x12def54fcaf908e1:0xd84834df1d36e05'),
    'ragusa-fine_dining-2': ('Ristorante Locanda Don Serafino Ragusa', '0x13119978b97bb37b:0xa88e675e1d06615e'),
    'lipari-fine_dining-3': ('Hotel Signum Malfa', '0x13166e2d90496e6b:0x3e5d71de710c52ed'),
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

f = 'src/data/places-it-extra.ts'
t = open(f).read()
for k, (q, h) in PL.items():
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
