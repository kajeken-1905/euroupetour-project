#!/usr/bin/env python3
"""Pin gateway map links that opened as a Google Maps result list to one place (checked in Chrome 2026-11-30): writes
placeId (from the Google feature id of the right result) after `maps:`. Safe to run again."""
import base64, glob, re, struct
F = {
 'gw-durres-port': '0x134fda39eb45687b:0x16a9c3bd8446a6b4', 'gw-sarande-port': '0x135b14fc9d2df583:0xafeed12b82afa3c5',
 'gw-salzburg-hbf': '0x4776907866f643f7:0x73016fd5f2690c8e', 'gw-brussels-midi': '0x47c3c4e87f85c5b9:0xa3b206161a5f91a8',
 'gw-zurich-hb': '0x47900a08cc0e6e41:0xf5c698b65f8c52a7', 'gw-praha-hln': '0x470b9493dbd624df:0x2743b9a02dbd7d76',
 'gw-frankfurt-hbf': '0x47bd0bfe3791b2f9:0x4366c932973aafac', 'gw-munich-hbf': '0x479e75fec5b151b9:0x43ec2bf2c2451cc2',
 'gw-berlin-hbf': '0x47a851bdbfdfe77b:0x7a3c781495bcfcaa',
 'gw-barcelona-port': '0x12a4a251125aa8f7:0x67856d01b7afab43', 'gw-palma-port': '0x1297920f07e67919:0x8389b14beed361ea',
 'gw-helsinki-port': '0x46920bacc64ca641:0x8d65e4fceaf23cfd', 'gw-paris-nord': '0x47e66e6bfc58a37f:0x4fb63768d2dd790c',
 'gw-split-port': '0x13355e009edd57a1:0xb1fa77c1f95f0404', 'gw-klaipeda-port': '0x46e4dc7aa21ab89b:0x8f5780af8c3f5d8b',
 'gw-liepaja-port': '0x46faa64f5c91f54d:0xe9e76e365b3252c5', 'gw-ventspils-port': '0x46f1c8f1d441f04f:0x81e86b35a21f7bf6',
 'gw-tangier-port': '0xd0c7f0045f27c57:0xa97c12dac03e0e7e', 'gw-lisboa-santa-apolonia': '0xd19340aa4698d3b:0x47d5906b4c012909',
 'gw-jeddah-haramain': '0x15c3cd33d46b9467:0x928c6de500b1ce7e', 'gw-la-goulette': '0x12fd4b00067195ed:0x4b1db84375d35659',
}


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


n = 0
for f in glob.glob('src/data/gateways/*.ts'):
    s = o = open(f).read()
    for g, h in F.items():
        s, k = re.subn(r"(id: '%s',\n(?:(?!\n  \},).)*?\n    maps: [^\n]*\n)(?!    placeId)" % g, lambda m: m.group(1) + f"    placeId: '{pid(h)}',\n", s, flags=re.S)
        n += k
    if s != o:
        open(f, 'w').write(s)
print(n)
