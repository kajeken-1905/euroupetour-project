"""Turkish Google Maps check. Part 1 (2026-12-31): all 251 sights. Links that opened a list, "찾을 수 없음" or an address pin
now open one place. Stand-ins: Istiklal Avenue -> Taksim Square, Kaleici -> its clock tower, Kekova boat trip -> Simena
castle, balloons -> the balloon viewpoint in Goreme, Porsuk riverside -> the gondola pier, Ayvalik old town -> the antique
bazaar. Kept as a list on purpose: goreme-h11 (cave hotels). Kept: '임시 휴업'. Re-running is safe.
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_tr_2026_12.py"""
import re

from fix_maps_it_b1_2026_12 import url

S = {
    'istanbul-h2': ('Blue Mosque Istanbul', '0x14cab9bd6570f4e1:0xe52df7368a157ca4'),
    'istanbul-h12': ('Mısır Çarşısı Istanbul', '0x14cab9eb6f7cdb9f:0x44bbef8d97b0505d'),
    'istanbul-h18': ('Taksim Meydanı Istanbul', '0x14cab7650656bd63:0x8ca058b28c20b6c3'),
    'istanbul-h4': ('Şehir Hatları Bosphorus Cruises Eminönü', '0x14cab9ebcbf1042f:0xcc9ea0b92d3e2638'),
    'istanbul-h25': ('Kadıköy Çarşı', '0x14cab900630cba19:0xd7d286ffc404c840'),
    'edirne-h2': ('Eski Cami Edirne', '0x14b32f77943fffff:0x466f56ada5a3e418'),
    'ankara-h5': ('Hamamönü Historical Ankara Houses', '0x14d34e437b54184b:0x2fc41aae5bc2045f'),
    'ankara-h1': ('Anıtkabir', '0x14d34f190a9cea8f:0xd3862ea8248d08a0'),
    'izmir-h4': ('Kadifekale İzmir', '0x14bbd8ec67c0f48b:0x40371fd23e20e43a'),
    'izmir-h1': ('Kordon İzmir', '0x14bbd9a1f3c0dffd:0x29b94e4efc5c59b4'),
    'cesme-h3': ('Ilıca Beach Çeşme', '0x14bb79a815e8d005:0x71229a040edafc23'),
    'cesme-h4': ('Erythrae Antik Kenti', '0x14bb9d599ae0ce99:0xe9f4e1d9898f3b25'),
    'ayvalik-h1': ('Ayvalık Antikacılar Çarşısı', '0x14ba767d4fb39c51:0xfe36e64f3b4b663c'),
    'selcuk-h3': ('Ephesus Museum Selçuk', '0x14bead49aab09aad:0x68960e46cc67902'),
    'selcuk-h4': ('Basilica of Saint John Selçuk', '0x14b94d574d77f2ed:0x11056fac46c6f02c'),
    'kusadasi-h2': ('Öküz Mehmed Pasha Caravanserai', '0x14bea92f90f00001:0x840fdebf95f1c668'),
    'kusadasi-h4': ('Dilek Peninsula National Park', '0x14bea92e37f36be1:0x6d1a9fb097d2335'),
    'bodrum-h1': ('Bodrum Castle', '0x14be6c4234600e63:0x2bd4f1f586d41c71'),
    'bodrum-h2': ('Milta Bodrum Marina', '0x14be6c44284aec1d:0x134aa96411acfc09'),
    'datca-h1': ('Datça Limanı', '0x14be2536b4dc9885:0x55bff7275e1ab35e'),
    'dalyan-h3': ('İztuzu Beach', '0x14bf88e0da08a73d:0x92291bc5c3786fc'),
    'antalya-h1': ('Antalya Saat Kulesi Kaleiçi', '0x14c39137cf8915e9:0x38f6879c0d90a5fb'),
    'antalya-h8': ('Konyaaltı Beach', '0x14c391af09197bb1:0xbce62bbf063d5b18'),
    'side-h2': ('Side Antik Tiyatro', '0x14c35b23bf500edb:0x92318cc6e678d88c'),
    'fethiye-h1': ('Paspatur Çarşısı Fethiye', '0x14c04163becf90ed:0x7d1bded6a1998a43'),
    'fethiye-h6': ('Saklıkent National Park', '0x14c04aa8d2b88d5f:0x73cd5e161507819d'),
    'kas-h1': ('Lion Tomb Kaş', '0x14c1da573546baed:0x2371e10258013cf6'),
    'kas-h3': ('Simena Castle', '0x14c1e8a305e5ee0b:0x11991ee7ce163fac'),
    'kalkan-h1': ('Kalkan Yat Limanı', '0x14c02cd5b44e129d:0x755706a05a157c93'),
    'kalkan-h4': ('Patara Ancient City', '0x14c02d299fe9a7cd:0x15498ee97f108be1'),
    'olympos-h4': ('Phaselis Örenyeri', '0x14c3b5c03f811177:0x6b65b38b55449cd7'),
    'goreme-h1': ('Sunset and Sunrise Balloon Viewpoint Göreme', '0x152a67eb1c7938b5:0x60154bb0383e28be'),
    'goreme-h6': ('Paşabağ Monks Valley', '0x152a677942fd5285:0x555253d32320a0c0'),
    'goreme-h3': ('Love Valley Cappadocia', '0x152a670063b10ad3:0xa2000d390ec04f1d'),
    'konya-h5': ('Mevlana Cultural Center Konya', '0x14d0853db8542637:0x9be2714d885f7c86'),
    'kayseri-h4': ('Erciyes Ski Resort', '0x152ba0653629e699:0x1a5201d128a64876'),
    'eskisehir-h1': ('Eskişehir Odunpazarı Evleri', '0x14cc161d10158d8d:0x6506b97d8bc9fca7'),
    'eskisehir-h4': ('Gondola Point of Embarkation Eskişehir', '0x14cc1607f53b6987:0xa05b2c8b87c5e4f9'),
    'bursa-h3': ('Koza Han Bursa', '0x14ca3de180100d4b:0xc31f434d2d7b03cd'),
    'bursa-h6': ('Muradiye Complex Bursa', '0x14ca16001e9e891b:0x75dd78601252c893'),
    'iznik-h2': ('Yeşil Camii İznik', '0x14cb0bbc43a6616b:0x71e5b0b9fe413ccc'),
    'iznik-h3': ('İstanbul Kapı İznik', '0x14cb0b9536ce1727:0xeab3d3a759574285'),
    'iznik-h4': ('İznik Gölü', '0x14cb075b34c53429:0x6d2d61af9109a3c8'),
    'trabzon-h3': ('Uzungöl', '0x4065945de49ab2e7:0x4e935acb0b0a48ad'),
    'kars-h2': ('Kümbet Camii Kars', '0x40698ee87cae93cb:0x6d0a02568638c32'),
    'van-h3': ('Van Kahvaltıcılar Sokağı', '0x4012716878130477:0x1f51dbb3f1336511'),
    'van-h4': ('Hoşap Kalesi Güzelsu', '0x401203fc8f25bad3:0x17c63a5b332bad9b'),
    'gaziantep-h1': ('Zeugma Mosaic Museum Gaziantep', '0x1531e6aa7739a5c9:0xb12794a759648b56'),
    'sanliurfa-h4': ('Haleplibahçe Mosaic Museum', '0x1534719c20fdfa81:0x9af5109903f522da'),
    'sanliurfa-h5': ('Göbekli Tepe', '0x153466b65f6e3a5f:0x1667510255794d71'),
    'sanliurfa-h6': ('Harran Historical Cupola Houses', '0x15343d788b6f5023:0x7dc0bec1738afe62'),
    'nemrut-h1': ('Nemrut Dağı', '0x4075ff1830234cd9:0xf0918fbc17d0a023'),
    'nemrut-h2': ('Arsameia', '0x1534aa79987b61fb:0xb1d7b7a8e56ac729'),
    'mardin-h2': ('Zinciriye Madrasa Mardin', '0x400a88c069f8abbd:0xfdc48c42e8244a80'),
    'mardin-h5': ('Deyrulzafaran Monastery', '0x400a88be55555555:0x9de9332bc19ddb4c'),
    'mardin-h6': ('Dara Ancient City', '0x400a88ca55555555:0xbefb6209220b6e3b'),
    'safranbolu-h2': ('Cinci Han Safranbolu', '0x4083552956f2a3ef:0xe6881a7fe1fbf847'),
    'safranbolu-h3': ('Kaymakamlar Gezi Evi Safranbolu', '0x408355291544d5df:0xec09c4eb0c014cd5'),
    'safranbolu-h4': ('Hıdırlık Tepesi Safranbolu', '0x4083550a014e0f79:0x9307f2879044370'),
    'sinop-h1': ('Sinop Historic Prison', '0x408f12c3a306decd:0xe53d1d69a89f494f'),
    'amasya-h4': ('Bayezid II Mosque Amasya', '0x40876e527704dd45:0x24fa081ee63eac90'),
    'pamukkale-h2': ('Hierapolis', '0x14c7123078143189:0x9401976242555932'),
    'pamukkale-h6': ('Laodikeia Antik Kenti', '0x14c715b3e6275289:0xd07e2e5ffb29ef9f'),
    'pamukkale-h8': ('Karahayıt Kırmızı Su', '0x14c70d887f245d27:0xd32d650018d03153'),
}

# shops (2027-01-01), each matched to the address in the app
PL = {
    'istanbul-cafe-2': ('Mandabatmaz Beyoğlu', '0x14cab76450c22f7b:0xf389f934f1b967f1'),
    'ankara-bakery-1': ('Hatun Pastanesi Ankara', '0x14d34dc9204df70b:0x98d5ffa3f42efa17'),
    'ankara-bakery-2': ('Cafe des Cafes Ankara', '0x14d34fa5a1d84213:0x7eb11633bef481d6'),
    'izmir-fine_dining-1': ('Etçiahmet Bostanlı İzmir', '0x14bbd99485be5e1f:0xaa43645e0627a69f'),
    'izmir-bakery-1': ('Çelebi Unlu Mamuller Alsancak', '0x14bbd844822a478b:0xfd552c10e4336b8f'),
    'bursa-fine_dining-2': ('İskender Tarihi Ahşap Dükkan Bursa', '0x14ca3d616c618225:0xde9c0387c71c4010'),
    'selcuk-cafe-2': ('Stairs Coffee Selçuk', '0x14b94daf7b360d87:0x1415a58ab94e420f'),
    'kas-cafe-1': ('Bla Bla Cafe Kaş', '0x14c1dbbcacc9be27:0x75b5add917feed57'),
    'kas-cafe-3': ('Blue Soul Coffee & More Kaş', '0x14c1db1ccd84846d:0xf2d05b130b1b5da'),
    'canakkale-fine_dining-1': ('Köfteci Yaşar Usta Çanakkale', '0x14b1a9f5f2af0389:0xf7d0edf4b33b678e'),
    'konya-fine_dining-4': ('Ali Baba Fırın Kebap Konya', '0x14d0850f0e056381:0x8ccb708f9459db6d'),
    'konya-bakery-1': ('Makara Tatlı Evi Konya', '0x14d085003f108b2d:0x228bfcca1f0edc51'),
    'safranbolu-fine_dining-1': ('Taş Bahçe Safranbolu', '0x4083554a133e6b6b:0x281e79094c35ed5f'),
    'safranbolu-fine_dining-3': ('Atiş Butik Restaurant Safranbolu', '0x408355295ab482bd:0xc58ac9bfd2e17937'),
    'safranbolu-fine_dining-4': ('Filinta Konak Restaurant Safranbolu', '0x4083554945fe2d3f:0x24f64f4ac7a39388'),
    'amasra-cafe-2': ('Marina Cafe Amasra', '0x409b0be5b7e4855d:0x7bc921ee6ae0e205'),
    'amasra-cafe-3': ('Star Cafe & Bistro Amasra', '0x409b0be6154a0c5b:0x5b7798ccffa1c786'),
    'edirne-bakery-1': ('Konak Patisserie Edirne', '0x14b325583bc0f445:0xe4bb37694023b6e0'),
    'kars-fine_dining-1': ('1855 Gazi Restaurant Kars', '0x40698fab7e239ffb:0x4b9e1f59260abd36'),
    'kars-fine_dining-2': ('Kale Cafe & Restaurant Kars', '0x40698f7c363614ab:0xd742cdb184dd0251'),
    'kars-cafe-2': ('David People Coffee Kars', '0x40698f16d2b50a21:0x979bd392134666fa'),
    'gaziantep-fine_dining-1': ('Kelebek Restoran Gaziantep', '0x1531e199170410bf:0x879d0fe54f570cc9'),
    'mardin-fine_dining-1': ('Daar Restaurant Dara Mardin', '0x400a71be5d9724af:0xdfab1f64a9cdc792'),
    'mardin-fine_dining-2': ('Lummi Restaurant Mardin', '0x400a898ac9e3cfb5:0xfa7191cad0a42563'),
    'mardin-cafe-1': ('Tarihi Mardin Kahvecisi', '0x400a89b00af4669f:0x3a5a3f8f298227ac'),
    'iznik-fine_dining-1': ('İznik Rıhtım', '0x14cb0bcdfc1319d1:0xce7929cea2f05dcc'),
    'iznik-bakery-2': ('İznik Ballı Dondurma ve Tatlı', '0x14cb0b4a2173a031:0xc2905d62386b91e7'),
    'iznik-cafe-1': ('Ada Kahve İznik', '0x14cb0beda4689827:0x99008551d4def095'),
    'assos-bakery-1': ('Assos Dondurmacısı Ali Usta', '0x14b07ff149467fed:0xd505e65d93eb3f4e'),
    'cesme-cafe-3': ('Unda Alaçatı', '0x14bb79c88d3c4e13:0xfde137fa729b3ad7'),
    'bergama-fine_dining-2': ('Bergama Arasta Lokantası', '0x14b9f900067ea735:0xdf408125ff0018e3'),
    'bergama-cafe-2': ('Vikont Coffee & Roastery Bergama', '0x14b9f9aebb276257:0xe47e524ead592352'),
    'kusadasi-fine_dining-3': ('Mezgit Restaurant Kuşadası', '0x14bea9357866167d:0x5766857eb1face5d'),
    'kusadasi-bakery-2': ('İstanköy Marina Kuşadası', '0x14bea9ad1c5e7d8d:0x53c018ce7057fde4'),
    'kusadasi-cafe-5': ('Deja Vu Cafe & Bar Kuşadası', '0x14bea92fb800233f:0x9b6d654fe7dc8064'),
    'kalkan-fine_dining-1': ('Blue Terrace Restaurant Kalkan', '0x14c02d83af308ef7:0xd282f851c59620a8'),
    'kalkan-fine_dining-2': ('Sade Terrace Restaurant Kalkan', '0x14c02cd572125553:0x50c3a39b31d319e0'),
    'rize-fine_dining-2': ('Etli Keyf Rize', '0x40667bc17f004c8b:0x6419ec903f0dcb74'),
    'sinop-cafe-3': ('Bouche Coffee Sinop', '0x408f13c1eef5a25b:0x328ab8ff2192796d'),
    'amasya-fine_dining-5': ('Amasya Kocabey Restaurant', '0x40876f19eecd1d91:0xc7a61e5bcbf53e7a'),
    'amasya-bakery-1': ('Amasya Çörekçisi', '0x40876f85471b824b:0xfff27e0790751142'),
    'amasya-bakery-2': ('Pasta Sanatı Mycakeshop Amasya', '0x40876e3653a0a25b:0xfbe3b3c6ae74b274'),
    'amasya-cafe-2': ('Rafine Coffee Amasya', '0x40876f6b92284699:0x45ba3e6630d0fea8'),
    'kayseri-fine_dining-2': ('Chef Remzi Restaurant Kayseri', '0x152a5df2e3c8df1f:0xf77109fa61d51c69'),
    'kayseri-cafe-2': ('LUX Lounge Talas Kayseri', '0x152b0d92aa066463:0x681f74eed2325a69'),
    'eskisehir-fine_dining-1': ('Köşk Balaban Eskişehir', '0x14cc17919f2a2abf:0x92a8f976e5bf0d2d'),
    'eskisehir-cafe-4': ('Aura Cafe & Patisserie Eskişehir', '0x14cc17c62d533715:0x3cf85689e225e0c3'),
    'eskisehir-cafe-5': ('Monk Coffee & Books Eskişehir', '0x14cc1608bb670413:0xdbda3c7758f3c1e7'),
    'van-bakery-1': ('Özpulatlar Unlu Mamülleri Van', '0x4012706941c0ad21:0x76ada083ecad6ee4'),
    'nemrut-fine_dining-2': ('Kahta Ustam Çiğköfte Çarşı', '0x1533594ef505dea7:0x209e9cafd353375e'),
    'nemrut-fine_dining-4': ('Kahta Mangal', '0x15335f7c53198abf:0x17ab9e066faab253'),
}
# addresses changed to the one on Google (Daar is in Dara village, 23 km from Mardin; Etli Keyf is listed only here)
ADDR = [
    ("'Küme Evleri No:53, Mardin'", "'Dara, Küme Evleri No:53, Artuklu/Mardin'"),
    ("'Şht. Ömer Halisdemir Cd. No:8A, Rize, Türkiye'", "'Zihni Derin Cd. No:17, Rize, Türkiye'"),
]
# Google '폐업함', no dated sign of trading found
GONE = ['izmir-cafe-2', 'ayvalik-cafe-2', 'mardin-cafe-2']

if __name__ == '__main__':
    u = lambda q: url(*q)
    F = 'src/data/cities.ts'
    t = open(F, encoding='utf-8').read()
    for k, q in S.items():
        t, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % re.escape(k), lambda m: m[1] + u(q) + '"', t, count=1, flags=re.S)
        assert c == 1, k
    open(F, 'w', encoding='utf-8').write(t)
    F = 'src/data/places-tr-extra.ts'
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
    for a, b in ADDR:
        t = t.replace(a, b)
    for k in GONE:
        t = re.sub(r"  place\('%s',[^\n]*\n" % re.escape(k), '', t)
    open(F, 'w', encoding='utf-8').write(t)
    print(len(S), 'sights,', len(PL), 'shop links,', len(GONE), 'removed')
