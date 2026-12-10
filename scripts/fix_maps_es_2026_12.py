#!/usr/bin/env python3
"""Spain (2026-12-09/10): Google Maps check of the sights and places (chrome localStorage gmES; replacements re-opened
and confirmed by title and address in gmESc/gmESc2/gmESc3). Streets and squares that Google keeps as no single place
now open a landmark on them (Gran Vía the Telefónica building, Plaza del Callao the Palacio de la Prensa, Carrera del
Darro the church of San Pedro y San Pablo, Girona's Onyar houses the Pont de les Peixateries Velles, Plaza Mayor of
Cuenca, Almagro, Sigüenza and Astorga their town halls). Trujillo's Plaza Mayor was opening a square in Peru. Safe to re-run from the repository root (part 2 added
shops from Logroño to Tenerife, part 3 the rest)."""
import base64, re, struct, urllib.parse

B = 'https://www.google.com/maps/search/?api=1&query='
P = {'madrid-h21': ('Chocolatería San Ginés', '0xd42287ebe5ee41d:0x6895d6342c12c3d5'),
    'madrid-h4': ('Plaza Mayor Madrid', '0xd42287ed77a7e65:0x49a63c540111181c'),
    'madrid-h11': ('Mercado de San Miguel', '0xd42287921196e2d:0x162fe6d34dd190e8'),
    'madrid-h22': ('Rastro de Madrid', '0xd42270051e9a07f:0xe7c3e3a0e961ef29'),
    'madrid-h25': ('Antiguo Banco Bilbao Vizcaya Madrid', '0xd42299d3f1f6dd9:0x32d0382e6c222388'),
    'madrid-h20': ('Edificio Telefónica Gran Vía 28 Madrid', None),
    'madrid-h28': ('Palacio de la Prensa Madrid', None),
    'madrid-h1': ('Museo Nacional del Prado', None),
    'madrid-h18': ('Museo Nacional Centro de Arte Reina Sofía', None),
    'madrid-h9': ('Templo de Debod', None),
    'barcelona-h18': ('Palau Güell, Barcelona', None),
    'barcelona-h3': ('Gothic Quarter Barcelona', None),
    'barcelona-h28': ('Bunkers del Carmel', '0x12a4a34ce3cd2c89:0x78eec059f995ffe3'),
    'barcelona-h29': ('Tibidabo', '0x12a49789cff3db45:0xdb92ebc64b4e2a63'),
    'barcelona-h30': ('Caves Codorniu', '0x12a47cd299c6f307:0xb8d6fc3febc832b5'),
    'seville-h7': ('Archivo General de Indias', None),
    'seville-h9': ('Ayuntamiento de Sevilla', '0xd126c108a004ae3:0x4ad7669e0eee2dd1'),
    'cadiz-h2': ('Torre Tavira', '0xd0dd161ab79f94b:0x63ddf6f71af43f30'),
    'cadiz-h4': ('Castillo de Santa Catalina Cádiz', '0xd0dd159141d9353:0xb23c64fcb59193e0'),
    'tarifa-h3': ('Playa de los Lances Tarifa', None),
    'tarifa-h4': ('Port of Tarifa', '0xd0c8e57cb598f93:0x7ed71f33c7b1ea38'),
    'granada-h14': ('Alcaicería Granada', '0xd71fcbef8e16d5b:0x4c0962065d998ab5'),
    'granada-h8': ('Iglesia de San Pedro y San Pablo Granada', None),
    'granada-h13': ('Mirador de San Nicolás', '0xd71fcc7c9e8cf95:0x59be6c3e219b6498'),
    'valencia-h7': ('Torres de Serranos', '0xd604f5315fd9427:0x2ea5d20801e3ab45'),
    'valencia-h12': ('Estación del Norte Valencia', '0xd604f27f56441d9:0x1b872da159a8de84'),
    'valencia-h5': ('Platja de la Malvarrosa', '0xd604f4b7d94247b:0x8f773987fd1f97b4'),
    'peniscola-h2': ('Portal Fosc Peníscola', '0x12a046fa0d7897af:0x9242386fc049ff2f'),
    'alicante-h1': ('Castillo de Santa Bárbara Alicante', '0xd6237a56ded8379:0x9ca9cf4c94663cd5'),
    'murcia-h3': ('Museo Salzillo', None),
    'cartagena-h4': ('Casino de Cartagena', None),
    'malaga-h2': ('Museo Picasso Málaga', '0xd72f795542a70b7:0x1c82c7e9854c2bb9'),
    'antequera-h1': ('Archaeological Dolmens of Antequera', '0xd728feeae1c1e1f:0xadf0a533c9ef9a9e'),
    'bilbao-h7': ('Artxanda Funicular', '0xd4e4fea60022a29:0xa90900ca04428011'),
    'toledo-h4': ('Monasterio de San Juan de los Reyes', '0xd6a0b09ab6b8423:0x689825578730a0d0'),
    'toledo-h5': ('Mirador del Valle Toledo', '0xd6a0b752d42008f:0x4775d79c1fbd013a'),
    'toledo-h9': ('Palacio de Galiana', '0xd6a0bc9653a7615:0x6185f0ba7b808c11'),
    'cuenca-h4': ('Ayuntamiento de Cuenca', None),
    'almagro-h2': ('Ayuntamiento de Almagro', None),
    'siguenza-h3': ('Ayuntamiento de Sigüenza', None),
    'siguenza-h4': ('Casa del Doncel Sigüenza', None),
    'ubeda-h1': ('Palacio de las Cadenas Úbeda', None),
    'ubeda-h5': ('Fuente de los Leones Baeza', '0xd6e8b97f0bd0f51:0xf8e48dd299f73586'),
    'san-sebastian-h7': ('Peine del Viento, Donostia', None),
    'san-sebastian-h6': ('Monte Igueldo', '0xd51ba845ff170bb:0xc8a82594ad7c65d5'),
    'vitoria-gasteiz-h3': ('Casco Viejo Vitoria-Gasteiz', '0xd4fc2690c954fab:0xc5de0871715d28b3'),
    'pamplona-h7': ('Royal Palace of Olite', '0xd5a771683921c8d:0x25ce4904b49ea416'),
    'santander-h2': ('Primera Playa del Sardinero', '0xd494b0996eaa781:0x2e210d8dc1fc16b7'),
    'huesca-h2': ('Abbey of San Pedro el Viejo', '0xd5844366ff28f63:0xce18b1cb5ab42eed'),
    'huesca-h5': ('Pradera de Ordesa Torla', None),
    'logrono-h3': ('Bodegas Franco Españolas', None),
    'logrono-h5': ('Bodegas Marqués de Riscal', '0xd455956dd71ac2f:0x438bc4a015c67e05'),
    'santo-domingo-de-la-calzada-h3': ('Monasterio de Yuso', '0xd456f2f7bb2b7a1:0x3eb6960ce9dbd187'),
    'teruel-h1': ('Torre de El Salvador Teruel', '0xd5e73085eec898d:0xf65244fe623a954c'),
    'leon-h2': ('Basílica de San Isidoro León', '0xd379a9aea572929:0x24b4d45d649d9ab'),
    'astorga-h1': ('Palacio Gaudí Astorga', '0xd3760bae70c9f67:0xf10f6d126f1c1de'),
    'astorga-h3': ('Museo del Chocolate Astorga', '0xd3760bb941bfcf5:0x46399bbb5bb1f862'),
    'astorga-h5': ('Ayuntamiento de Astorga', None),
    'valladolid-h1': ('Museo Nacional de Escultura', '0xd4712ac3837018b:0x1b35aa889ba8ff2f'),
    'valladolid-h3': ('Plaza Mayor de Valladolid', '0xd476d0035511f93:0xad6da6403a6a0ae7'),
    'valladolid-h6': ('Parque Campo Grande Valladolid', '0xd476d4b02076c9b:0x9d62eaffb0acd12d'),
    'santiago-h8': ('Mosteiro de San Martiño Pinario', '0xd2efe4478a64d37:0x7ea36559306a6894'),
    'santiago-h6': ('Mercado de Abastos Santiago', '0xd2efe4678ca090d:0x554980aec7926c42'),
    'a-coruna-h3': ('Concello da Coruña', None),
    'lugo-h3': ('Concello de Lugo', None),
    'sarria-h2': ('Iglesia de San Salvador Sarria', '0xd3047e08cf5b22b:0xa36afce8c63ab00b'),
    'vigo-h4': ('MARCO Vigo', '0xd2f626a677a5749:0x2bf3edcb59caa0c9'),
    'pontevedra-h1': ('Santuario da Peregrina', '0xd2f710009a73e21:0xcf76a166128e286d'),
    'oviedo-h2': ('Iglesia de Santa María del Naranco', '0xd368ce45b2224bd:0x6c0b43f9c6123104'),
    'oviedo-h4': ('Museo de Bellas Artes de Asturias, Oviedo', None),
    'gijon-h4': ('Laboral Ciudad de la Cultura', '0xd367b1a200bd50f:0x88711636275e0532'),
    'segovia-h1': ('Aqueduct of Segovia', None),
    'segovia-h6': ('Iglesia de San Millán, Segovia', None),
    'segovia-h4': ('Centro Didáctico de la Judería Segovia', None),
    'segovia-h9': ('Palacio Real de La Granja', '0xd4141e80c5f0825:0x3e87e0a5f8a0e6cf'),
    'avila-h1': ('Walls of Ávila', '0xd40f31c6f04d461:0x90672b9bdb15c9a6'),
    'avila-h2': ('Catedral de Ávila, Ávila', None),
    'avila-h4': ('Convento de Santa Teresa Ávila', '0xd40f3194693cb81:0x956ca388388b66d9'),
    'avila-h5': ('Mirador de los Cuatro Postes, Ávila', None),
    'ronda-h1': ('Puente Nuevo Ronda', '0xd0d31007ee76955:0x43f7bb95857c383'),
    'ronda-h2': ('El Tajo de Ronda', '0xd0d3138c61c2951:0x8d3fc263e952b0dd'),
    'girona-h4': ('Pont de les Peixateries Velles, Girona', None),
    'girona-h2': ('El Call Girona', '0x12bae6e7a65bbb2b:0x4c17646fe12ffef4'),
    'tarragona-h5': ('Balcó del Mediterrani', '0x12a3fcd348662315:0x5b333c4fbc5ebc41'),
    'montserrat-h4': ('Santa Cova de Montserrat', '0x12a4f54ce31d17cf:0x6b35de8571895f75'),
    'palma-h10': ('Fundació Bartolomé March Palma', '0x12979245154b0a6b:0xc1d2833526ba0e87'),
    'palma-h6': ('Platja des Portitxol, Palma', None),
    'palma-h8': ('Ferrocarril de Sóller Palma station', '0x12979256a071f9a5:0x2746db424c476f4d'),
    'ibiza-h2': ('Catedral de Ibiza', '0x129947290ad80f75:0xdb5c90f4ba8181e6'),
    'ibiza-h3': ('Platja de ses Salines', '0x12994512c694c323:0x43da1a1c4afcdf63'),
    'ibiza-h5': ('Mirador Es Vedrà', '0x12994d0035cd0c89:0x2c1b386692c927b6'),
    'menorca-h2': ('Destilería Xoriguer', '0x129587904974228d:0x7ad6809aed41b894'),
    'menorca-h4': ('Naveta des Tudons', '0x12be04a6a62f0a69:0x4d672776680bf6ff'),
    'tenerife-h1': ('Teide Cable Car', '0xc6a8386feaf6b95:0x8a90b97491150633'),
    'tenerife-h5': ('Mirador Archipenque Los Gigantes', None),
    'lanzarote-h5': ('Fundación César Manrique', '0xc409f002ba6c9b5:0x3dede4d1129924a6')}
P.update({'barcelona-h9': ('Plaça de Catalunya', '0x12a4a2f1602b4819:0x1eecc2af1c60d64b'), 'granada-h1': ('Alhambra', '0xd71fcb7977fb93b:0x808dd1ef1221a27f'), 'valencia-h8': ('Parque Natural de la Albufera', '0xd604be3b9363753:0x73a2af3e2947bc44'), 'tarragona-h3': ('Passeig Arqueològic Tarragona', '0x12a3fd2eb00ea205:0xf628873dccc95747'), 'palma-h5': ('Ajuntament de Palma', None)})
P.update({'valencia-h10': ('Basílica de la Virgen de los Desamparados', '0xd604f52bb3afca3:0xad4b5a7a09bfd912'), 'leon-h4': ('Barrio Húmedo León', None), 'santiago-h4': ('Praza da Quintana de Vivos', '0xd2efe441a5fb645:0x64fa76717254fbd2'), 'nerja-h1': ('Balcón de Europa', '0xd7225cab7307489:0x3399e76d9a2f587e')})
P.update({'a-coruna-h2': ('Galerías de la Marina', '0xd2e7d0071f64375:0xc968549dc75ed24d'), 'oviedo-h3': ('Sidrería Tierra Astur Gascona', '0xd368cf02432a8b3:0x2d0babc52f771ce3'), 'caceres-h5': ('Estatua ecuestre de Francisco Pizarro Trujillo Cáceres', None), 'alicante-h2': ('Casa Carbonell Alicante', None), 'murcia-h4': ('Iglesia de Santa Catalina Murcia', None), 'malaga-h11': ('Fuente de Génova Málaga', None), 'cordoba-h6': ('Calleja de las Flores mirador Córdoba', None), 'cordoba-h9': ('Mercado de la Corredera Córdoba', None), 'pamplona-h2': ('Plaza de Toros de Pamplona', None), 'logrono-h1': ('Bar Soriano Logroño', None), 'santo-domingo-de-la-calzada-h2': ('Parador de Santo Domingo de la Calzada', None), 'lugo-h4': ('Porta Nova Lugo', None), 'sarria-h1': ('Igrexa de Santa Mariña Sarria', None), 'vigo-h2': ('Mercado da Pedra Vigo', None), 'pontevedra-h2': ('Edificio Castro Monteagudo Pontevedra', None), 'sitges-h2': ('Platja de la Fragata Sitges', None), 'sitges-h5': ('Ajuntament de Sitges', None)})
PL = {'madrid-fine_dining-5': 'Casa Lucio Cava Baja 35 Madrid', 'barcelona-cafe-1': 'Mauri Rambla de Catalunya'}
PLH = {'barcelona-cafe-1': ('Mauri Rambla de Catalunya', '0x12a4a293d689b983:0x66b792dbbf2d29d6')}
for _k, (_q, _h) in {'toledo-fine_dining-1': ('Restaurante Adolfo Toledo', None), 'toledo-cafe-4': ('Naturalmente Italian Coffee Toledo', None), 'cordoba-fine_dining-4': ('Bodegas Mezquita Corregidor', '0xd6d2083228a31b5:0xfe8e6989fbe785a7'), 'avila-fine_dining-1': ('Restaurante Barro Ávila', None), 'palma-cafe-1': ("Ca'n Joan de s'Aigo", '0x1297924e6e9d6cfd:0xc6853557970a9c73'), 'palma-cafe-2': ('Mistral Coffee Banc', '0x1297925036c2001f:0x6d2bedf1d2137218'), 'palma-korean-2': ('HANOK Corean BBQ Palma', '0x1297930044b61e4d:0xc7a38e55de952abd'), 'nerja-fine_dining-3': ('Bar El Pulguilla Nerja', '0xd72250fbdc74c0b:0xffbc54eac0b756e9')}.items():
    PL[_k] = _q
    if _h:
        PLH[_k] = (_q, _h)

for _k, (_q, _h) in {'bilbao-cafe-4': ('Panadería Bertiz Colón de Larreátegui 31', '0xd4e4fd9ea29a439:0x92450fd352923f79'), 'burgos-fine_dining-1': ('Restaurante Cobo Evolución', '0xd45fd090c6c7e8b:0x283485cbcdc57ec9'), 'cadiz-bakery-1': ('Pastelería Casa Hidalgo Cádiz', None), 'cadiz-cafe-2': ('Clandestine Library Cádiz', None), 'avila-cafe-1': ('Picco Café Ávila', None), 'avila-cafe-2': ('Catacafé Ávila', None), 'leon-fine_dining-2': ('Cocinandos León', None), 'leon-bakery-2': ('Nazaré Hojaldrería León', None)}.items():
    PL[_k] = _q
    if _h:
        PLH[_k] = (_q, _h)
for _k, (_q, _h) in {'caceres-fine_dining-1': ('Atrio Restaurante Hotel Cáceres', None), 'caceres-cafe-1': ('Zeri’s Specialty Coffee Cáceres', '0xd15df71769b3103:0xd3ac37915815c355'), 'ubeda-fine_dining-3': ('Vandelvira Restaurante Baeza', '0xd6e8be6f58d84b7:0x86533819f374b9cb'), 'jerez-bakery-2': ('La Rosa de Oro Jerez', '0xd0dc6ecc8e315ef:0xcf4135a52386dc89'), 'almeria-bakery-2': ('Days Cakes Almería', '0xd707700475b9d47:0x79f19cf4278b77f7'), 'alicante-fine_dining-3': ('Restaurant La Ereta Alicante', '0xd6237b1ad66986b:0x6be792f97091fad8'), 'ibiza-fine_dining-2': ('Brula Ibiza Gran Hotel', '0x129946ca8dbf2957:0xa5a30ef607a3f016'), 'tenerife-cafe-2': ('coffeeURBANroasters La Laguna', None)}.items():
    PL[_k] = _q
    if _h:
        PLH[_k] = (_q, _h)
for _k, (_q, _h) in {'murcia-fine_dining-1': ('Cabaña Buenavista Murcia', '0xd637f1b5ef0520f:0xae0c224d7bbe128a'), 'murcia-fine_dining-2': ('Almo Juan Guillamón Murcia', None), 'sarria-fine_dining-3': ('Restaurante dpCristal Sarria', '0xd3047859e073671:0x2b4164f20d67668e'), 'sarria-fine_dining-5': ('Matías Locanda Sarria', '0xd3047e08875e9f5:0x94e16052ea9ce4ef'), 'sarria-cafe-1': ('Guayoyo Roasters Sarria', None)}.items():
    PL[_k] = _q
    if _h:
        PLH[_k] = (_q, _h)
for _k, (_q, _h) in {'vigo-bakery-2': ('Framenti 42 Vigo', '0xd2f632545143023:0xddfd4e0a432dbb29'), 'las-palmas-cafe-1': ('Kafema specialty coffee Las Palmas', '0xc4095d4b2952f37:0x4596416eb8200fcb'), 'lanzarote-fine_dining-1': ('Kamezí Restaurant Playa Blanca', '0xc463744cadd3547:0xf6d1eee802d3d866')}.items():
    PL[_k] = _q
    if _h:
        PLH[_k] = (_q, _h)
for _k, (_q, _h) in {'lanzarote-bakery-3': ('La Guinda Arrecife panadería', None), 'valladolid-fine_dining-3': ('Restaurante Refectorio Abadía Retuerta', '0xd471d3a9f3282f1:0xa808eeb4cb274e37'), 'valladolid-bakery-1': ('Masa Madre panadería Valladolid Duque de Lerma', None), 'siguenza-fine_dining-2': ('El Restaurante del Molino de Alcuneza', '0xd4351069d450d51:0x890f4ef46550f416'), 'antequera-fine_dining-2': ('Restaurante A Mi Manera Antequera', None)}.items():
    PL[_k] = _q
    if _h:
        PLH[_k] = (_q, _h)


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
