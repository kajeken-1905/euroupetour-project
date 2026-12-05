#!/usr/bin/env python3
"""Germany sights whose Google Maps link opened a result list (checked in Chrome, 2026-12-05, 475 sights).
P: place id of the right result (words kept); G: use the geo.ts pin (two-source checked).
binz-h3 (Prora, a 4 km building) stays a search on purpose."""
import base64, re, struct, urllib.parse
P = {
'berlin-h19':'0x47a851df1aff53eb:0x7c1c9f9055789ad1','berlin-h14':'0x47a851f217b14267:0xea53fe8afbc1b1ac','berlin-h7':'0x47a85125754291f3:0x8bb8ae492a79fe1a','munich-h10':'0x479e75812686b2b3:0x252a0171ecf2f16e','munich-h19':'0x479e7385128a251f:0xed4d60428e32c423','augsburg-h1':'0x479ebd57b4de50d3:0xa7941a5fce005115','chiemsee-h3':'0x477612c4b5512fc7:0x65fed3a860cd6231','berchtesgaden-h1':'0x4776eecee3fd13a1:0x2ffeda19ea35cd8','berchtesgaden-h3':'0x4776eb68f9a2d9df:0x509f7ac3468eddf6','garmisch-partenkirchen-h5':'0x479d0727fd2c3c6d:0x815e125a2793a1df','hamburg-h2':'0x47b18f066770c44f:0xb2e4ab2a68984286','hamburg-h8':'0x47b18f0ce37fc5b9:0x62ab87f088002e96','hamburg-h14':'0x47b18f0ce5bf9bb7:0xd767f0eceb94c0c9','hildesheim-h1':'0x47baafa7aea23b97:0x47a04c1f239b7a59','celle-h1':'0x47b0232181790d31:0x4d6632c3604a2ba2',
'lubeck-h3':'0x47b20959e7a33b07:0x6c6f81ce1eb1e4b3','bremen-h2':'0x47b1281097f123e5:0xe46dd7f2260f7c34','cologne-h4':'0x47bf25c406a4688b:0x267f89c3d739943e','cologne-h7':'0x47bf25f67fc75e97:0xd3d74c652be6e771','cologne-h10':'0x47bf228d20b98e27:0x6298bccc607ee3f8','dusseldorf-h2':'0x47b8cbefdd5da11b:0xbe2fe0f20874b520','essen-h4':'0x47b8dcb4c7bd3727:0x1e07e44b594d84e4','aachen-h4':'0x47c0996312556c85:0x8eb3785ac7865d2e','aachen-h6':'0x47c09a0b6cc83bef:0xca601f8cd66c6826','cochem-h3':'0x47be47a005da5a7b:0x440414d2129e8cc4','trier-h1':'0x47957c91d2077aab:0x8d96aff3292fdbfd','mainz-h3':'0x47bd971ec0704f29:0xb11a1fb6822fa62e','speyer-h3':'0x4797b70922aee0d9:0x2d11eb6006090077','frankfurt-h6':'0x47bd0bfe3791b2f9:0x4366c932973aafac','rudesheim-h2':'0x47bdef5c018a336b:0x110d81084ab688c4',
'marburg-h3':'0x47bc6300743c130f:0xb00d7b2311291f90','kassel-h2':'0x47bb3f8d8e842ef7:0x30151ac5e5ccc2cf','fussen-h4':'0x479cf64325f111bd:0xe5e28cdca0ca1360','oberstdorf-h1':'0x479c9bb4adbf324d:0xca77f194a8c24afc','lindau-h5':'0x479af7d09a1786b5:0x3d33996859eef7b8','baden-baden-h3':'0x410be6fe276542af:0x49b4bef24ab2f361','baden-baden-h5':'0x47971f3d2f1b17a7:0x294313becdb47b11','freiburg-h7':'0x4790c328bc504bbb:0x564460d7131930c0','leipzig-h5':'0x47a6f707d553e405:0xa360e091246e61b9','leipzig-h4':'0x47a6f9acd894c62b:0x27c1122cfc70cd94','quedlinburg-h4':'0x47a5a423939c6597:0x8addb139d5f17bb5','dessau-h3':'0x47a616cc02807efb:0xf4627a8907ccfad8','dessau-h4':'0x47a611bfe8d34a17:0x1e20725076f8ee99','erfurt-h3':'0x47a47291a76f3005:0x471f9bb3624289dc','potsdam-h6':'0x47a8f67867362337:0x2a34ee9f71600806'}
G = ['berlin-h12', 'berchtesgaden-h5', 'garmisch-partenkirchen-h4', 'luneburg-h1', 'rostock-h3', 'bremen-h4', 'cochem-h2',
     'trier-h2', 'mainz-h4', 'speyer-h1', 'rudesheim-h1', 'gorlitz-h1', 'heidelberg-h7', 'bamberg-h6', 'passau-h4', 'lindau-h2',
     'saarbrucken-h2', 'baden-baden-h4', 'freiburg-h2', 'leipzig-h2', 'wernigerode-h1', 'rothenburg-h1', 'wuppertal-h1',
     'stuttgart-h5', 'rostock-h5', 'marburg-h5', 'passau-h5']
def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


geo = dict(re.findall(r"^  '([^']+)': \[([^\]]+)\]", open('src/data/geo.ts').read(), re.M))
B = 'https://www.google.com/maps/search/?api=1&query='
s = open('src/data/cities.ts').read()
n = 0
for k in [*P, *G]:
    def sub(m):
        if k in P:
            return m[1] + m[2].split('&query_place_id')[0] + '&query_place_id=' + pid(P[k]) + '"'
        return m[1] + B + (geo[k].replace(' ', '')) + '"'
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, sub, s, count=1, flags=re.S)
    n += c
    if not c:
        print('missing', k)
open('src/data/cities.ts', 'w').write(s)
print(n)
