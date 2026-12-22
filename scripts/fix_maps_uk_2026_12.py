"""UK Google Maps check (2026-12-22~). Part 1: all sights (437) and the first London shops. Links that opened a list
now open the one place (candidates picked by name; same-name ones matched by address: St Cross is in Winchester,
not Rugby; St Ives Harbour on Wharf Rd; Swallow Falls at Betws-y-Coed, not the US parks). Tobermory harbour opened
a Tobermory in Canada. Kept as lists on purpose: Cambridge punting and Bristol Banksy (many operators / works).
Kept: winter '임시 휴업', day-trip sights far from the base town, and Whitby's Whalebone Arch (an outdoor
landmark Google marks closed). Later parts add to S and P; re-running is safe.
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_uk_2026_12.py"""
import re

from fix_maps_it_b1_2026_12 import url

S = {  # sights in cities.ts
    'london-h6': ('St Paul\'s Cathedral', '0x487604aca207bc87:0x3a1d3501a9af5fde'),
    'edinburgh-h11': ('Dean Village Edinburgh', '0x4887c7001c45c4f1:0xfbe963b5fc91a9ed'),
    'edinburgh-h15': ('Scottish National Gallery', '0x4887c648eae6c6eb:0xc47f9545e742193'),
    'edinburgh-h14': ('The Royal Yacht Britannia', '0x4887b801b2da11ef:0xeff5957ee8a7c174'),
    'manchester-h6': ('John Rylands Library', '0x487bb1c302125cd1:0x8ecd789c6104b25c'),
    'manchester-h7': ('MediaCityUK', '0x487bae6a6bc6b7fb:0x1b350fb57324bc35'),
    'bath-h2': ('The Royal Crescent', '0x4871816abae8d41d:0x591798a020371552'),
    'oxford-h1': ('Christ Church Oxford', '0x4876c6b023ce50cf:0x4e7d5b2a18299b40'),
    'norwich-h5': ('Wroxham Broad', '0x47d757ddde17afe1:0xe46cdb3e1e2ae777'),
    'liverpool-h6': ('Royal Liverpool Philharmonic', '0x487b21133113832b:0x3ae00f755e846eeb'),
    'liverpool-h10': ("St George's Hall", '0x487b212920708c5d:0x3cdad38e75f01dab'),
    'liverpool-h8': ('The Cavern Club', '0x487b212e349cd1c9:0x3b50330ca98cf538'),
    'liverpool-h1': ('Royal Albert Dock', '0x487b212bcc348b1f:0xfb50f3d7bf154da9'),
    'liverpool-h9': ('LFC Stadium Tours', '0x487b21b17839bf85:0x8099dda697907374'),
    'chester-h2': ('The Rows Chester', '0x487add4979665327:0x8a3e3565352ed354'),
    'brighton-h1': ('Royal Pavilion', '0x487585a0796af357:0xd2c862bdabac1121'),
    'winchester-h4': ('The Hospital of St Cross', '0x48740d83301aea97:0xbb65a2407a11c1c3'),
    'lincoln-h5': ('The Usher Gallery', '0x48785b61337963ad:0xb4f42c4216825e31'),
    'peak-district-h1': ('Chatsworth House', '0x487987f2c5df9d0b:0x2070d33d3079800f'),
    'peak-district-h4': ('Monsal Head', '0x487a2f2b9981ee53:0x6a9604e561705329'),
    'alnwick-h5': ('Lindisfarne Priory', '0x48874d42052b3a21:0xb96694a83a635570'),
    'whitby-h2': ('199 Steps', '0x487f176e753ba149:0x2b44157d2fe474d0'),
    'canterbury-h3': ('Westgate Towers Museum & Viewpoint', '0x47decbb679412269:0x665b2c48727b7203'),
    'dover-h5': ('Walmer Castle and Gardens', '0x47deaf30456c67c7:0x1afa2781c4c898a0'),
    'salisbury-h4': ('Avebury Henge and Stone Circles', '0x48715bbc9e1e7827:0x10eef73ea3f3bf94'),
    'cotswolds-h2': ('Arlington Row', '0x48713dd94c910ae9:0xf4fe41241c18b434'),
    'stratford-upon-avon-h1': ("Shakespeare's Birthplace", '0x4870ce339cf907a3:0xf8126785b93eff68'),
    'stratford-upon-avon-h3': ('Royal Shakespeare Theatre', '0x4870b8fb3f8c6253:0x2d7564aaab07c132'),
    'st-ives-h1': ('St Ives Harbour', '0x486add7df73155dd:0x5e12cc9d3eb0764b'),
    'glasgow-h7': ('Hunterian Museum', '0x4888459e4fc433f9:0xbc6d18ccf9195da'),
    'dundee-h2': ('Discovery Point and RRS Discovery', '0x48865c959b7bb757:0x8c2a48e12d866119'),
    'pitlochry-h4': ("Queen's View Visitor Centre", '0x488602d334c28ed5:0xfcafcc73783bdf'),
    'speyside-h2': ('Speyside Cooperage Visitor Centre', '0x4885a567d6c85a45:0x66380b5416505e5a'),
    'cairngorms-h1': 'CairnGorm Mountain ski centre Aviemore',
    'mull-h1': ('Tobermory Harbour', '0x488bf18bcd4289cf:0x228a9b62f363fbc9'),
    'inverness-h3': ('Culloden Battlefield and Visitor Centre', '0x488f7ba42f344a6d:0x2bf60693f13618e5'),
    'inverness-h6': ('Glenfiddich Distillery', '0x4885a55d09e3a6ab:0x8e2073b731c97b1c'),
    'isle-of-skye-h6': ('Talisker Distillery', '0x488c38024195d213:0xcd8593488ee63489'),
    'isle-of-skye-h5': ('Neist Point Lighthouse', '0x488c5483bc1702b9:0x78f53e09e127bc23'),
    'orkney-h1': ('Skara Brae Prehistoric Village', '0x489af7c3cd9c4721:0xca626d855ab94ded'),
    'orkney-h3': ('Maeshowe Chambered Cairn', '0x489af9a322883cff:0x686f2efbc0008d5d'),
    'cardiff-h3': ('Principality Stadium', '0x486e1d2424266f13:0x7dabe9e6f75f26b5'),
    'swansea-h3': ('Three Cliffs Bay', '0x486e8d8262f3d1ab:0x83d779b0639d0085'),
    'swansea-h4': ('Dylan Thomas Centre', '0x486ef54c949532fb:0x76352ad93ea174a9'),
    'swansea-h5': ('National Waterfront Museum', '0x486e8b08216ac46f:0x463972b106a773f0'),
    'hay-on-wye-h1': ("Richard Booth's Bookshop", '0x4870298f9ecdf98b:0x58febb726a8560e0'),
    'llangollen-h7': ('Chirk Castle', '0x487ab73b4f455555:0x4b021ab5d606f578'),
    'snowdonia-h2': ('Snowdon Mountain Railway', '0x4865096d72310e9b:0xddcd4dc3f6c578ce'),
    'snowdonia-h4': ('Swallow Falls Betws-y-Coed', '0x486517a4c5bcec1f:0x273df9149e3e2b77'),
    'caernarfon-h3': ('Welsh Highland Railway Caernarfon', '0x4865a56372dd7a5d:0x6d53e109db84dd79'),
    'belfast-h2': ('Belfast City Hall', '0x486108562c8242a1:0xa923f9ba0ada408'),
    'strangford-lough-h1': ('Mount Stewart', '0x486171448181d2cf:0x4d8421bd9e57db4b'),
    'newcastle-mourne-h2': ('Slieve Donard', '0x48612494a77067bb:0x4aadc8b8cabd3bae'),
    'armagh-h1': ("St Patrick's Church of Ireland Cathedral Armagh", '0x4860936672942985:0xfb866ee337c09c75'),
    'armagh-h4': ('Navan Centre and Fort', '0x4860938575ff4e85:0xdfebe0d12c8e6b12'),
    'giants-causeway-h1': ("Giant's Causeway", '0x48602944f4158f0f:0xf3228ca019de1fd2'),
}
P = {  # shops in places-part1.ts (object style)
    'lon-fd-2': ('Restaurant Gordon Ramsay', '0x487605f0a8504091:0x95cc2f42ec47f8b4'),
    'lon-fd-4': ('The Lecture Room & Library at sketch', '0x4876058e41218793:0x571edbc76a97190f'),
    'lon-bk-3': ('Bread Ahead Bakery Borough Market', '0x487603570f8d0007:0xf57270d04805e5d2'),
    'lon-bk-4': ('Fortnum & Mason Piccadilly', '0x487604d65e3fffff:0x583412f059ed32b5'),
}


def u(q):
    return url(*q) if isinstance(q, tuple) else url(q)


F = 'src/data/cities.ts'
t = open(F, encoding='utf-8').read()
for k, q in S.items():
    t, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % re.escape(k), lambda m: m[1] + u(q) + '"', t, count=1, flags=re.S)
    assert c == 1, k
open(F, 'w', encoding='utf-8').write(t)
F = 'src/data/places-part1.ts'
t = open(F, encoding='utf-8').read()
for k, q in P.items():
    t, c = re.subn(r"(id: '%s',\n(?:(?!\n  \},).)*?mapsUrl: ')([^']*)'" % re.escape(k), lambda m: m[1] + u(q) + "'", t, count=1, flags=re.S)
    assert c == 1, k
open(F, 'w', encoding='utf-8').write(t)
print(len(S), 'sights,', len(P), 'shops')
