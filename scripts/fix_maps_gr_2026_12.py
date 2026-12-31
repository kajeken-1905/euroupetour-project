"""Greek Google Maps check (2026-12-29~). Part 1: the first 85 of 259 sights (to chios-h3); part 2 (2026-12-30): the other
174 sights and 220 of 373 shops (to parga-fine_dining-4);
part 3 (2026-12-31): the last 153 shops. Links that opened a list, "찾을 수 없음" or a wrong place now open
one place. Stand-ins: the Athens Riviera road -> Varkiza beach, the Keri cliffs -> Keri lighthouse, Zakynthos town ->
Solomos Square, Philopappos Hill -> the monument on top, Its Kale -> the Byzantine Museum inside it, Prespa Lakes -> the
basilica on Agios Achillios, the Aegiali trails -> Aegiali port. Kept: '임시 휴업', and Alexis 4 Seasons (Rhodes): Google
says '폐업함' but Tripadvisor has reviews dated August-September 2026. Re-running is safe.
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_gr_2026_12.py"""
import re

from fix_maps_it_b1_2026_12 import url

S = {
    'volos-h1': ('Volos Seaside', '0x14a76dbbd96a5faf:0x906a830a5010bd88'),
    'skiathos-h4': ('Byzantine Castle of Skiathos', '0x14a6e1249a73463f:0xa72315c1d4d192dd'),
    'skopelos-h2': ('Chapel of St. John Skopelos', '0x14a6e96eb9defcf7:0xc22516a8573e2864'),
    'skopelos-h4': ('Panormos Beach Skopelos', '0x14a6c3251759c065:0xd3529996a77b0278'),
    'delphi-h2': ('Sanctuary of Athena Pronaia Delphi', '0x135f795b963921cd:0xc636a370f7f16549'),
    'sounion-h3': ('Lake Vouliagmeni', '0x14a1eab8eb79e605:0x6ebd8feb290eec7f'),
    'sounion-h4': ('Paralia Varkiza', '0x14a1952a1a865e83:0x1f4f2ca46ab39ad1'),
    'aegina-h2': ('Aegina Port', '0x14a1cd799dbceb3b:0x4cb6685ee9d454b6'),
    'aegina-h3': ('Monastery of Saint Nektarios Aegina', '0x14a1ce747724e37b:0x999b80afe2240f3b'),
    'zakynthos-h3': ('Μαραθονήσι Ζάκυνθος', '0x13673991b6276ff7:0xf17fff2852f0a6ec'),
    'zakynthos-h4': ('Solomos Square Zakynthos', '0x136747d5b2fa1bd1:0xffd0f18042dbfc17'),
    'zakynthos-h5': ('Φάρος Κεριού', '0x13673b006b9584eb:0x16e117590a5496cc'),
    'monemvasia-h1': ('Fortress Town of Monemvasia', '0x149e410075b8ce9f:0x32b0efbffc9843fb'),
    # part 2
    'chania-h6': ('Maritime Museum of Crete', '0x149c7dbc4a4179cf:0xda13e2e6cf2aa1b'),
    'naxos-h2': ('Venetian Castle of Naxos', '0x14980b38a1ca77a3:0x27ac7c6d690b4106'),
    'paros-h2': ('Frankish Castle of Parikia', '0x14987106ac6c3cb9:0x7efaa8ef6117c0eb'),
    'athens-h1': ('Acropolis of Athens', '0x14a1bd1837f5acf3:0x5c97c042f5eb0df6'),
    'athens-h2': ('Acropolis Museum', '0x14a1bd173f46e4e1:0xb00fb46a2c010a3c'),
    'athens-h15': ('Philopappos Monument Athens', '0x14a1bd1c819d29e1:0x2dbe2f2fb919060c'),
    'athens-h13': ('Benaki Museum', '0x14a1bd40b33c5e75:0xcf926930e14a3270'),
    'milos-h1': ('Sarakiniko Beach Milos', '0x1498e099a99968d1:0x5d7b410fc19e9c1a'),
    'milos-h3': ('Klima Milos', '0x1498d8b7cb30f5a3:0xa8ed0d5676dc6e85'),
    'heraklion-h4': ('Heraklion Central Market Odos 1866', '0x149a5b02639813af:0x393a9a594fd763bc'),
    'heraklion-h9': ('Phaistos Archaeological Site', '0x149b1ec9fcd29155:0xcf072e19eb573423'),
    'mykonos-h3': ('Χώρα Μυκόνου', '0x14a2bf0024f6e0a5:0xc2288c786d442883'),
    'mykonos-h4': ('Paralia Paradise Mykonos', '0x14a2bebe43610bd9:0xa6ec9de6f7219323'),
    'mykonos-h5': ('Archaeological Site of Delos', '0x14a29610b4d23465:0x702cdf4d58bf54a5'),
    'rhodes-h1': ('Medieval City of Rhodes', '0x149561c23ef16311:0x55728aa8dd5dbafd'),
    'symi-h2': ('Ano Symi', '0x14be2bddca4cd501:0x3c24766d4b1da10a'),
    'kos-h3': ('Ancient Agora of Kos', '0x14be0f3a7aff25db:0xee138cb671eaf10a'),
    'thessaloniki-h2': ('Aristotelous Square', '0x14a8390885a99cbd:0xe39e3d18ec8160ab'),
    'kastoria-h5': ('Basilica of Agios Achillios Prespa', '0x1350b33a41a68c5b:0x9b4fc3e67486a3fc'),
    'kavala-h5': ('Philippi archaeological site Krinides', '0x14aeafcacedce75d:0xe0bfba23588f0e50'),
    'ioannina-h1': ('Byzantine Museum of Ioannina Its Kale', '0x135be831f6e823b9:0x79519a3485f5c5c8'),
    'ioannina-h6': ('Archaeological Site of Dodoni', '0x135bedf208dbe1af:0xe07c33d66a65e2d3'),
    'parga-h2': ('Paralia Valtos', '0x135c6331d6d01e79:0xbb69a8099ec1267e'),
    'parga-h3': ('Acheron Springs', '0x135c73ffa55a17f7:0x4b24a010905d9dac'),
    'corfu-h3': ('Liston Corfu', '0x135b5d86484a7081:0xaa64b672b37368e7'),
    'corfu-h5': ('Achilleion', '0x135b5fa0f2680e9b:0xf94b0ff84cee869b'),
    'nafplio-h5': ('Paralia Arvanitias Nafplio', '0x149ffaa2af0c28b3:0xa412908d0ff2a3ad'),
    'nafplio-h2': ('Bourtzi Castle Nafplio', '0x149ffac1d67319bf:0x4539cafaf8bac9fc'),
    'nafplio-h7': ('Ancient Theatre of Epidaurus', '0x149f8bc5e7b2f867:0x47ba752e3e5ec40b'),
    'amorgos-h4': ('Aegiali Port Amorgos', '0x1497e6edda59aab7:0xd565b07d46a1ac4e'),
}
PL = {
    'heraklion-bakery-2': ('Phyllosophies Liontaria', '0x149a5a2ed4791039:0xd087954d0d0bc16e'),
    'heraklion-cafe-1': ('Crumb Healthy Living Lab', '0x149a5a2ecf7a3aad:0x8dce9532c7c7bec5'),
    'mykonos-fine_dining-3': ('Karavaki Restaurant Mykonos', '0x14a2bf07447c5dfd:0x7e82b462d7a8bcb9'),
    'rhodes-fine_dining-1': ('Marco Polo Mansion Rhodes', '0x149561ebd0fe0b4b:0xdf96462c62333bcc'),
    'rhodes-fine_dining-3': ('Romeo Restaurant Rhodes', '0x149561e97ca2fe97:0x71d069ea819ed50d'),
    'thessaloniki-bakery-3': ('Trigona Elenidi', '0x14a83903e254bf63:0x942f91bf13c9f089'),
    'aegina-bakery-1': ('Mourtzis Pistachio Aegina', '0x14a1cd005c8469db:0xed0220bd05504ffe'),
    'naxos-bakery-1': ('Naxos Bakery Naxos Chora', '0x14980b4f4e408959:0x27eb315c9ddb8728'),
    'kalamata-cafe-3': ('Kalimera Artisan Coffee Kalamata', '0x1361b19422bfa735:0x9df27cbc90ec5e78'),
    'monemvasia-fine_dining-3': ('Mateos Monemvasia', '0x149e4028b57f5d95:0x142a17f2eff4920e'),
    'monemvasia-bakery-1': ('Χαράμης Cakeshop Μονεμβασιά', '0x149e402f35f58445:0xa2eabe9a8d7c7783'),
    'ioannina-bakery-1': ('Melisitos Ioannina', '0x135be95aae09afcf:0xf7fac4e582cec546'),
    'ioannina-cafe-1': ('YARD Specialty Coffee & Brunch Ioannina', '0x135be932d34c954d:0x6ef6f234f1ed87e4'),
    'agios-nikolaos-fine_dining-4': ('Limni Agios Nikolaos', '0x1490813d401042a1:0x1978ffca3aae180c'),
    'agios-nikolaos-bakery-1': ('Μήλο Ζαχαροπλαστείο ΚΤΕΛ Άγιος Νικόλαος', '0x14908177893d4ed5:0x2fe3de50c381923c'),
    'symi-fine_dining-1': ('Agora Symi', '0x14be2b8e9491ff09:0x2fa37031464c5131'),
    'kos-bakery-1': ('Γιαννιώτικο Αρτοζαχαροπλαστείο Κως', '0x14be0fe3d3dead41:0x3b624215554add25'),
    # part 3
    'parga-bakery-4': ('Axni Parga', '0x135c63005e4e0013:0x99db94ea38fc6e19'),
    'parga-cafe-3': ('5th Street Cafe Parga', '0x135c637b79486773:0x102d2bf95f2c45f5'),
    'volos-bakery-3': ('Farine cafe-boulangerie Iolkou 314 Volos', '0x14a76da3bb2c2bed:0xd1fcb1c6e16f5dd0'),
    'skiathos-fine_dining-1': ('Agnadio Skiathos', '0x14a6e73925a24257:0xb048f2b024ca8ea3'),
    'skiathos-bakery-3': ('Ariston Skiathos patisserie', '0x14a6e74067b72953:0x20f8aeae8e581e07'),
    'skiathos-cafe-1': ('Gusto Skiathos', '0x14a6e733fb067b2d:0x8956da5d5d92c0fa'),
    'lefkada-bakery-4': ('Argiros Bakery Lefkada', '0x135c4a0172aa5f89:0x64a6733798187805'),
    'patras-fine_dining-3': ('Salumeria Patras', '0x135e49dc4163b057:0x6cc5da81b0a09a60'),
    'patras-bakery-3': ('Kooky & Co Patras', '0x135e4954d122282d:0xcf985b568c9c8e8a'),
    'spetses-fine_dining-3': ('Agios Spetses', '0x14a1a4aaceb4d2cf:0x2fcef2d0aab36a32'),
    'spetses-bakery-2': ('Karagiannis Bakery Spetses', '0x149fbce2fddc0025:0x7a48057a22e71a2c'),
    'pylos-fine_dining-1': ('Sto Steno Pylos', '0x1361736ca731537b:0x611e6aaef03b0c32'),
    'pylos-fine_dining-3': ('Γωνιά της Γεύσης Πύλος', '0x136172f1994850b1:0x3cb7af473eb4a648'),
    'pylos-fine_dining-4': ('Ο Αετός Πύλος', '0x136172f218b16057:0x4e6c712b5151cafb'),
    'lesbos-fine_dining-2': ('Το Καντάρι Μυτιλήνη', '0x14ba672ec58af167:0x5c37b383a8cf616e'),
    'syros-bakery-2': ('Ntanos Ermoupoli', '0x14a28979eb534bd7:0x4c258d98597be139'),
    'syros-bakery-3': ('Artisti Προζύμι Ermoupoli', '0x14a289a127acd257:0x4d19d6d17f195681'),
    'syros-cafe-3': ('Happen Ermoupoli', '0x14a2897d34f0aeaf:0x7f331584577d9c3c'),
    'tinos-fine_dining-2': ('Travixti Tinos', '0x14a2edbb8e2aadad:0x58ca9916e1c83023'),
    'tinos-bakery-2': ('To Spitiko Tinos', '0x14a2ecbffd0b7097:0x570f1b57cb55238'),
    'tinos-bakery-3': ('Ο Τριανταρίτης Τήνος', '0x14a2ec95473041c1:0xf622072efbd33ddb'),
    'amorgos-fine_dining-3': ('Mythos Katapola Amorgos', '0x1497ee2fdd5e31eb:0xfa40da2c49f9c2e'),
}
# Google '폐업함', no recent sign of trading (Tripadvisor also labels Argo closed)
GONE = ['santorini-fine_dining-2', 'corfu-bakery-3']

if __name__ == '__main__':
    u = lambda q: url(*q)
    F = 'src/data/cities.ts'
    t = open(F, encoding='utf-8').read()
    for k, q in S.items():
        t, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % re.escape(k), lambda m: m[1] + u(q) + '"', t, count=1, flags=re.S)
        assert c == 1, k
    open(F, 'w', encoding='utf-8').write(t)
    F = 'src/data/places-gr-extra.ts'
    t = open(F, encoding='utf-8').read()
    for k, q in PL.items():
        line = re.search(r"  place\('%s',[^\n]*\n" % re.escape(k), t)[0].rstrip('\n')
        if 'mapsUrl:' in line:
            new = re.sub(r"mapsUrl: '[^']*'", lambda m: "mapsUrl: '%s'" % u(q), line)
        elif line.rstrip(',').endswith('})'):
            new = line.rstrip(',')[:-2].rstrip() + ", mapsUrl: '%s' })" % u(q) + ','
        else:
            new = line.rstrip(',')[:-1] + ", { mapsUrl: '%s' })" % u(q) + ','
        t = t.replace(line, new)
    for k in GONE:
        t = re.sub(r"  place\('%s',[^\n]*\n" % re.escape(k), '', t)
    open(F, 'w', encoding='utf-8').write(t)
    print(len(S), 'sights,', len(PL), 'shop links,', len(GONE), 'removed')
