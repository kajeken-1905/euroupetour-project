"""Greek Google Maps check (2026-12-29~). Part 1: the first 85 of 259 sights (to chios-h3). Links that opened a list or
"찾을 수 없음" now open one place. Stand-ins: the Athens Riviera road -> Varkiza beach, the Keri cliffs -> Keri lighthouse
(the link opened a restaurant), Zakynthos town -> Solomos Square. Kept: '임시 휴업'. Re-running is safe.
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
}

if __name__ == '__main__':
    F = 'src/data/cities.ts'
    t = open(F, encoding='utf-8').read()
    for k, q in S.items():
        t, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % re.escape(k), lambda m: m[1] + url(*q) + '"', t, count=1, flags=re.S)
        assert c == 1, k
    open(F, 'w', encoding='utf-8').write(t)
    print(len(S), 'sights')
