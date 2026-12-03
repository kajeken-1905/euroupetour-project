#!/usr/bin/env python3
"""Bosnia and Herzegovina 2nd pass, new cities (2026-12-03, user picked all 16).
Federation: Bjelašnica, Kraljeva Sutjeska, Fojnica, Konjic, Međugorje, Stolac, Livno, Bihać, Cazin, Tuzla;
Republika Srpska: Prijedor, Doboj, Bijeljina, Jahorina, Foča; Brčko District: Brčko.
Facts from Wikipedia en/bs/hr/sr (Fethija 1266 church of St Anthony, oldest Gothic building; Captain's Tower national
monument 2007; Štrbački buk 25 m; Martin Brod sinter cascades, Rmanj fortress and monastery; Stara Ćuprija 1682–1683,
Ali-aga Hasečić, rebuilt 2003–2009; ARK D-0 for Tito and up to 350 people; Boračko lake 397 m, 786 m, ~17 m;
Međugorje since 1981, St James consecrated 1969, nihil obstat Sept 2024, Križevac 12 m cross completed 1934;
Radimlja 3 km west of Stolac, UNESCO; Vidoški mentioned 1444; Begovina 1840–1860; Daorson 300–50 BC, own coins;
Tuzla = salt mine, Pannonian lake opened 2003, 350,000+ visitors, Salt Square museum 2004, Turali-beg mosque reopened
14 Sept 2014; Livno first mentioned 892, Gorica monastery with Sts Peter and Paul, Duman source of the Bistrica,
geomorphological natural monument, Livno horses 418 in July 2015; Bjelašnica 2,067 m, 1984 men's alpine, Babin Do;
Lukomir 1,495 m, 13 residents 2013, 17 families in summer; Igman 1,510 m; Kraljeva Sutjeska capital of the Banate,
monastery first half of 14th c., Dusper house early 18th c., mosque by tradition 1463; Bobovac 14th–15th c. royal seat;
Fojnica monastery 16th c., 10,000+ titles, spa town; Prokoško lake 1,670 m, ~20,000 visitors; Cazin largest in
Una-Sana; Ostrožac Babonić 13th c., Ottoman 1592, rebuilt 1900–1906 by Lothar von Berks, national monument 2013;
Cazin old town 376 m with mosque, Ottoman 1576; Jahorina Ogorjelica 1,916 m, 1984 women's alpine, resort 15 km from
Pale and 30 km from Sarajevo airport; Aladža 1549, destroyed 1992, rebuilt from 2014, reopened May 2019; Tjentište
Valley of Heroes 1971 by Miodrag Živković; Perućica 6 km, 1,400 ha, rangers; Sutjeska NP 1962 oldest; Mrakovica
Monument to the Revolution by Džamonja 1972; Kozara NP protected 1967; Museum of Kozara 1953; Stanišići 2003, mills
1917 and 1937, free entry, St Nicholas monastery; Semberija Museum four halls; St Basil of Ostrog monastery 2001;
Doboj largest rail junction, fortress early 13th c., expanded 1415, attacked 18 times; Brčko largest river port,
City Hall pseudo-Moorish national monument, open to visitors since 2013).
Bus minutes from busticket4.me timetables (10 Dec 2026); drive times by OSRM. Run once."""
import os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'add_pl_c26_cities.py')).read()
exec(src[src.index('import add_daytrip_places3'):src.index('GDN = lambda')])

RE = 'routes-east.ts'
R_AFTER = r"^  r\('sarajevo', 'mostar', 'train', 120, .*\),\n"
SJJ = lambda n=None: 'SJJ()' if n is None else f"SJJ('{n}')"
SPU = lambda n=None: 'SPU()' if n is None else f"SPU('{n}')"
ZAG = lambda n=None: 'ZAG()' if n is None else f"ZAG('{n}')"
DBV = lambda n=None: 'DBV()' if n is None else f"DBV('{n}')"
OMO = "['Mostar (OMO)', '모스타르 공항 (OMO)', '운항편 적음|few flights']"
BNX = "['Banja Luka (BNX)', '바냐루카 공항 (BNX)']"
TZL = "['Tuzla (TZL)', '투즐라 공항 (TZL)']"
TOWN = ['walk', 'bus', 'taxi']
SMALL = ['walk', 'taxi']
SVC = '예배 시간에는 조용히 둘러보세요.|Keep quiet during services.'
DRESS = '단정한 옷을 입으세요. 예배 시간에는 조용히 둘러보세요.|Dress modestly and keep quiet during services.'
MOSQUE = '예배 시간에는 들어가지 마세요. 단정한 옷을 입으세요.|Avoid prayer times and dress modestly.'
TIXL = '유료입니다. 운영 시간은 현지에서 확인하세요.|Ticketed; check opening times locally.'
OUT = '겉모습은 무료로 볼 수 있습니다.|The exterior is free to see.'
CAR = '차로 가는 편이 좋습니다.|Best reached by car.'


def CARM(m, frm_ko, frm_en):
    return f'{frm_ko}에서 차로 약 {m}분입니다.|About {m} min by car from {frm_en}.'


def C(**k):
    d = dict(country='ba', hubs_file='hubs-east.ts', hubs_before='  // —— me ——\n', itin_file='itinerary-south.ts',
             itin_before='  kotor: {', visit_file='visit-balkan.ts', visit_after=r"^  'neum-h3': v\(.*\),\n",
             stay_before='  ulcinj: [', transit_before='  // —— me ——\n', places=None, daytrips=[], apps='', group_title=None)
    d.update(k)
    return d


def R(a, b, mode, m, *opts):
    extra = f", {{ {', '.join(opts)} }}" if opts else ''
    return (RE, R_AFTER, f"  r('{a}', '{b}', '{mode}', {m}{extra}),\n")


def CEN(ko, en, q, nko, nen):
    return (ko, en, q, FIRST, f'{nko}|{nen}')


def BASE(ko, en, nko, nen):
    return (f'{ko}에서 다녀오기', f'Base in {en}', en, '거점에서 다녀오기|Day trip from a base', f'{nko}|{nen}')


def VIL(ko, en, q, nko, nen):
    return (ko, en, q, '마을에서 묵기|Stay in the village', f'{nko}|{nen}')


SPR = '봄부터 가을까지 걷기 좋습니다.|Good for walking from spring to autumn.'
MTN = '산길은 대략 6~9월이 좋고, 겨울엔 눈이 많이 옵니다.|Mountain trails are best roughly June–September; winters bring heavy snow.'
SKI = '겨울엔 스키, 여름엔 산길 걷기를 즐깁니다. 봄·가을엔 문을 닫는 시설이 많습니다.|Skiing in winter and hiking in summer; many facilities close in spring and autumn.'
WALK = dict(ko='시내는 걸어서, 근교는 차나 버스로 다닙니다.', en='Walk the centre; car or bus for the surroundings.')


def tr(modes=TOWN, **k):
    return dict(modes=modes, **(k or WALK))


def st(name, ko):
    return f"['{name}', '{ko}']"


CITIES = [
    # —— Federation of Bosnia and Herzegovina ——
    C(id='bjelasnica', after='sarajevo', ko='비옐라시니차', en='Bjelašnica', native='Bjelašnica', lat=43.7165, lng=18.2867,
      blurb=['사라예보 남서쪽의 산(최고봉 2,067m)으로, 1984년 동계올림픽 남자 알파인 경기가 열렸고 나라에서 가장 높은 마을 루코미르가 있습니다.',
             'The mountain south-west of Sarajevo (2,067 m), where the men’s alpine events of the 1984 Winter Olympics were held and home to Lukomir, the country’s highest village.'],
      highlights=[
          H('비옐라시니차 스키장(바빈 도)', 'Bjelašnica ski area (Babin Do)', '1984년 동계올림픽 남자 알파인 경기를 위해 개발한 바빈 도 지역으로, 바빈 도에서 정상까지 긴 리프트가 놓였고 그때 지은 호텔과 시설이 남아 있습니다.', 'The Babin Do area developed for the men’s alpine events of the 1984 Winter Olympics, with a long lift from Babin Do to the summit and hotels and facilities from that time.', 'Babin Do Bjelašnica', 120, 300, b='no'),
          H('루코미르', 'Lukomir', '해발 최고 1,495m로 나라에서 가장 높은 마을로, 2013년 상주민은 13명이고 여름이면 17가구가 돌아옵니다.', 'The highest village in the country, up to 1,495 m; 13 people lived there year-round in 2013, and 17 families return every summer.', 'Lukomir', 120, 180, b='no', n=CARM(35, '바빈 도', 'Babin Do'), group=NEAR),
          H('이그만 고원', 'Mount Igman', '비옐라시니차와 맞닿은 사라예보 남서쪽의 숲 고원으로, 가장 높은 곳은 1,510m입니다.', 'The forested plateau south-west of Sarajevo next to Bjelašnica, rising to 1,510 m.', 'Igman', 60, 180, b='no', n=CAR),
      ],
      hubs=hubs([SJJ()]),
      itinerary={'days': [['', 1, 3]], 'trips': [['루코미르|Lukomir', 2]]}, season=SKI,
      stay=[('바빈 도', 'Babin Do', 'Babin Do Bjelašnica', '산에서 묵기|Stay on the mountain', '스키장 바로 앞입니다.|Right by the slopes.'), BASE('사라예보', 'Sarajevo', '차로 약 35분입니다.', 'About 35 min by car.')],
      routes=[], transit=tr(SMALL, ko='스키장 안은 걸어서, 사라예보와 루코미르는 차로 다닙니다.', en='Walk around the resort; a car to Sarajevo and Lukomir.')),
    C(id='kraljeva-sutjeska', after='bjelasnica', ko='크랄레바 수트예스카', en='Kraljeva Sutjeska', native='Kraljeva Sutjeska', lat=44.1198, lng=18.2009,
      blurb=['중세 보스니아 바나트의 수도였던 마을로, 14세기 프란치스코회 수도원이 있고 왕의 요새 보보바츠가 가깝습니다.',
             'A village that was the capital of the medieval Banate of Bosnia, with a 14th-century Franciscan monastery and the royal fortress of Bobovac nearby.'],
      highlights=[
          H('프란치스코회 수도원과 세례자 요한 성당', 'Franciscan Monastery and Church of St John the Baptist', '14세기 전반에 세운 프란치스코회 수도원으로, 이 지역의 정신·문화 중심이었습니다.', 'A Franciscan monastery founded in the first half of the 14th century, long the spiritual and cultural centre of the area.', 'Franjevački samostan Kraljeva Sutjeska', 30, 45, n='미사 시간에는 관람을 삼가세요.|Avoid visiting during Mass.'),
          H('술탄 메흐메트 파티흐 모스크', 'Sultan Mehmed Fatih Mosque', '마을 입구의 모스크로, 전승에 따르면 1463년에 지은 나라에서 가장 오래된 모스크 가운데 하나입니다.', 'The mosque at the entrance to the village, by tradition built in 1463 and one of the oldest in the country.', 'Džamija Kraljeva Sutjeska', 10, 15, b='no', n=MOSQUE),
          H('두스페르 집', 'Dusper House', '18세기 초에 지은 집으로, 보스니아 중부에서 가장 오래된 집입니다.', 'A house from the early 18th century, the oldest in central Bosnia.', 'Dusper kuća Kraljeva Sutjeska', 10, 15, b='no', n=OUT),
          H('보보바츠', 'Bobovac', '14~15세기 보스니아 왕들이 머문 요새 도시 유적으로, 국가 기념물입니다.', 'The ruins of the fortified royal seat of the Bosnian rulers in the 14th and 15th centuries, a National Monument.', 'Bobovac', 90, 120, b='no', n=CARM(25, '크랄레바 수트예스카', 'Kraljeva Sutjeska'), group=NEAR),
      ],
      hubs=hubs([SJJ()]),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['보보바츠|Bobovac', 4]]}, season=SPR,
      stay=[VIL('마을', 'Village', 'Kraljeva Sutjeska', '수도원 바로 옆입니다.', 'Right by the monastery.'), BASE('사라예보', 'Sarajevo', '차로 약 1시간입니다.', 'About 1 hr by car.')],
      routes=[], transit=tr(SMALL, ko='마을은 걸어서, 보보바츠는 차로 다닙니다.', en='Walk the village; a car for Bobovac.')),
    C(id='fojnica', after='kraljeva-sutjeska', ko='포이니차', en='Fojnica', native='Fojnica', lat=43.9617, lng=17.8925,
      blurb=['포이니차강 계곡의 온천 휴양 도시로, 16세기에 세운 성령 프란치스코회 수도원에 귀한 장서와 문서가 남아 있습니다.',
             'A spa town in the Fojnička valley whose 16th-century Franciscan Monastery of the Holy Spirit keeps a precious library and archive.'],
      highlights=[
          H('성령 프란치스코회 수도원', 'Franciscan Monastery of the Holy Spirit', '16세기에 처음 세운 프란치스코회 수도원으로, 박물관·문서고와 1만 권이 넘는 도서관을 갖추고 있습니다.', 'A Franciscan monastery first built in the 16th century, with a museum, an archive and a library of more than 10,000 titles.', 'Franjevački samostan Fojnica', 45, 60, n='미사 시간에는 관람을 삼가세요.|Avoid visiting during Mass.'),
          H('프로코슈코 호수', 'Prokoško Lake', '해발 1,670m의 산정 호수로, 해마다 약 2만 명이 찾습니다.', 'A mountain lake at 1,670 m visited by around 20,000 people a year.', 'Prokoško jezero', 120, 240, b='no', n=CARM(30, '포이니차', 'Fojnica'), group=NEAR),
      ],
      hubs=hubs([SJJ()]),
      itinerary={'days': [['', 1]], 'trips': [['프로코슈코 호수|Prokoško Lake', 2]]}, season=SPR,
      stay=[CEN('시내', 'Town', 'Fojnica centre', '수도원이 걸어서 닿습니다.', 'The monastery is on foot.'), BASE('사라예보', 'Sarajevo', '차로 약 1시간입니다.', 'About 1 hr by car.')],
      routes=[], transit=tr(SMALL, ko='시내는 걸어서, 호수는 차로 다닙니다.', en='Walk the town; a car to the lake.')),
    C(id='konjic', after='fojnica', ko='코니츠', en='Konjic', native='Konjic', lat=43.6544, lng=17.9608,
      blurb=['네레트바강 양쪽에 자리한 헤르체고비나 북부 도시로, 1682~1683년에 놓은 오스만 돌다리와 냉전 시대 티토의 핵 벙커가 있습니다.',
             'A town on both banks of the Neretva in northern Herzegovina, with an Ottoman stone bridge of 1682–1683 and Tito’s Cold War nuclear bunker.'],
      highlights=[
          H('스타라 추프리야(옛 다리)', 'Stara Ćuprija (Old Bridge)', '1682~1683년 알리아가 하세치치가 놓은 오스만 다리로, 나라에서 가장 잘 보존된 오스만 다리로 꼽힙니다. 2003~2009년 원래 모습으로 다시 지었고 국가 기념물입니다.', 'An Ottoman bridge built in 1682–1683 by Ali-aga Hasečić and among the best preserved in the country; rebuilt to its original form in 2003–2009, it is a National Monument.', 'Stara ćuprija Konjic', 10, 15, b='no', n=FREE),
          H('티토의 벙커(ARK D-0)', 'Tito’s Bunker (ARK D-0)', '핵전쟁 때 티토와 측근 350명까지 지키도록 지은 냉전 시대 핵 벙커이자 지휘 본부로, 유고슬라비아가 해체될 때까지 국가 기밀이었습니다.', 'A Cold War nuclear bunker and command centre built to protect Tito and up to 350 of his inner circle, kept a state secret until the break-up of Yugoslavia.', 'ARK D-0 Konjic', 60, 90, n='코니츠 시내에서 차로 약 15분입니다. 관람 방법은 미리 확인하세요.|About 15 min by car from Konjic; check how to visit in advance.', group=NEAR),
          H('보라치코 호수', 'Boračko Lake', '프레니산 북동쪽 기슭 해발 397m의 빙하호로, 길이 786m, 가장 깊은 곳은 약 17m입니다.', 'A glacial lake at 397 m at the north-eastern foot of Mount Prenj, 786 m long and about 17 m at its deepest.', 'Boračko jezero', 60, 180, b='no', n=CARM(35, '코니츠', 'Konjic'), group=NEAR),
      ],
      hubs=hubs([SJJ('버스로 약 1시간 20분|About 1 hr 20 by bus')], st('Konjic', '코니츠역'), st('Autobuska stanica Konjic', '코니츠 버스터미널')),
      itinerary={'days': [['', 1]], 'trips': [['티토의 벙커|Tito’s Bunker', 2], ['보라치코 호수|Boračko Lake', 3]]}, season=SPR,
      stay=[CEN('시내 중심', 'Centre', 'Konjic centre', '다리와 버스터미널이 가깝습니다.', 'Close to the bridge and bus station.'), BASE('사라예보', 'Sarajevo', '버스로 약 1시간 20분입니다.', 'About 1 hr 20 by bus.')],
      routes=[R('sarajevo', 'konjic', 'bus', 80), R('konjic', 'mostar', 'bus', 77)], transit=tr()),
    C(id='medjugorje', after='mostar', ko='메주고레', en='Međugorje', native='Međugorje', lat=43.1909, lng=17.6783,
      blurb=['1981년부터 여섯 아이가 성모 발현을 보았다고 전해지면서 가톨릭 순례지가 된 헤르체고비나의 마을입니다. 이름은 ‘산과 산 사이’라는 뜻입니다.',
             'A Herzegovinian village that has been a Catholic pilgrimage site since 1981, when six local children reported apparitions of the Virgin Mary; the name means “between mountains”.'],
      highlights=[
          H('성 야고보 성당', 'St James Church', '1969년에 축성한 본당 성당으로, 보스니아 프란치스코회가 맡고 있으며 순례의 중심입니다. 2024년 9월 교황청 신앙교리부가 이곳의 신심에 대해 ‘니힐 옵스타트’(막을 것이 없다)를 선언했습니다.', 'The parish church consecrated in 1969, run by the Bosnian Franciscans and the centre of the pilgrimage; in September 2024 the Vatican’s Dicastery for the Doctrine of the Faith declared a “nihil obstat” on the devotion here.', 'Crkva svetog Jakova Međugorje', 30, 60, b='no', n='미사 시간에는 관람을 삼가세요.|Avoid visiting during Mass.'),
          H('발현 언덕(포드브르도)', 'Apparition Hill (Podbrdo)', '아이들이 성모를 보았다고 전하는 포드브르도 언덕으로, 순례객이 기도하며 오릅니다.', 'Podbrdo, the hill where the children said they saw the Virgin, climbed by pilgrims in prayer.', 'Brdo ukazanja Međugorje', 60, 90, b='no', n='돌길이니 편한 신발을 신으세요.|The path is rocky; wear good shoes.'),
          H('크리제바츠(십자가 산)', 'Križevac (Cross Mountain)', '본당의 십자가의 길이 끝나는 산으로, 꼭대기에 1934년에 완성한 높이 12m의 십자가가 있습니다.', 'The mountain where the parish Stations of the Cross end, topped by a 12-metre cross completed in 1934.', 'Križevac Međugorje', 90, 150, b='no', n='돌길이니 편한 신발을 신으세요.|The path is rocky; wear good shoes.'),
      ],
      hubs=hubs([OMO, SJJ()], None, st('Međugorje', '메주고레 버스 정류장')),
      itinerary=[1, 2, 3], season=SPR,
      stay=[VIL('마을 중심', 'Village centre', 'Međugorje', '성당과 언덕이 걸어서 닿습니다.', 'The church and hills are on foot.'), BASE('모스타르', 'Mostar', '차로 약 40분입니다.', 'About 40 min by car.')],
      routes=[R('mostar', 'medjugorje', 'bus', 45, "n: '운행편 적음|few buses'")], transit=tr(SMALL, ko='마을은 걸어서 다닙니다.', en='Walk the village.')),
    C(id='stolac', after='medjugorje', ko='스톨라츠', en='Stolac', native='Stolac', lat=43.0825, lng=17.9558,
      blurb=['브레가바강 기슭의 헤르체고비나 옛 도시로, 유네스코 세계유산인 라디믈랴 중세 묘비군과 일리리아 도시 다오르손 유적이 가깝습니다.',
             'An old Herzegovinian town on the Bregava, close to the UNESCO-listed medieval tombstones of Radimlja and the Illyrian city of Daorson.'],
      highlights=[
          H('라디믈랴 스테차크 묘지', 'Radimlja stećak necropolis', '스톨라츠 서쪽 3km 비도보 폴레의 중세 묘비(스테차크) 묘지로, 유네스코 세계유산입니다.', 'A necropolis of medieval tombstones (stećci) in Vidovo polje, 3 km west of Stolac, on the UNESCO World Heritage List.', 'Radimlja Stolac', 30, 45, b='no', n='스톨라츠에서 차로 약 5분, 차플리나 가는 길가에 있습니다.|About 5 min by car from Stolac, beside the road to Čapljina.'),
          H('비도스키 요새', 'Vidoški Fortress', '시내 한가운데 언덕의 요새로, 이 지역에서 가장 넓은 요새 가운데 하나이며 1444년 문서에 이름이 나옵니다.', 'The hilltop fortress in the middle of town, one of the most extensive in the region, named in a document of 1444.', 'Stari grad Vidoški Stolac', 45, 60, b='no', n=FREE),
          H('베고비나', 'Begovina', '1840~1860년에 지은 오스만 양식 주택 단지로, 옛 요새 아래 브레가바강 동쪽에 있으며 국가 기념물입니다.', 'An Ottoman-style residential complex built in 1840–1860 on the east side of the Bregava below the old fortress, a National Monument.', 'Begovina Stolac', 20, 30, b='no', n=OUT),
          H('다오르손', 'Daorson', '기원전 300~50년 네레트바 계곡에 살던 일리리아 다오르시족의 수도 유적으로, 그리스 문명의 영향을 받았고 자체 동전을 만들었습니다.', 'The ruins of the capital of the Illyrian Daorsi, who lived in the Neretva valley in 300–50 BC; influenced by Greek civilisation, they minted their own coins.', 'Daorson Ošanjići', 60, 90, b='no', n=CARM(20, '스톨라츠', 'Stolac'), group=NEAR),
      ],
      hubs=hubs([OMO, DBV()], None, st('Autobuska stanica Stolac', '스톨라츠 버스 정류장')),
      itinerary={'days': [['', 2, 3]], 'trips': [['라디믈랴|Radimlja', 1], ['다오르손|Daorson', 4]]}, season=SPR,
      stay=[CEN('시내', 'Town', 'Stolac centre', '요새와 베고비나가 걸어서 닿습니다.', 'The fortress and Begovina are on foot.'), BASE('모스타르', 'Mostar', '차로 약 50분입니다.', 'About 50 min by car.')],
      routes=[], transit=tr(SMALL, ko='시내는 걸어서, 라디믈랴와 다오르손은 차로 다닙니다.', en='Walk the town; a car for Radimlja and Daorson.')),
    C(id='livno', after='jajce', ko='리브노', en='Livno', native='Livno', lat=43.8269, lng=17.0075,
      blurb=['리브노 들판 남동쪽 끝 비스트리차강 기슭의 도시로, 892년 처음 기록에 나옵니다. 근처 고원에는 들말 무리가 삽니다.',
             'A town on the Bistrica at the south-eastern edge of the Livno field, first recorded in 892; herds of wild horses live on the nearby plateau.'],
      highlights=[
          H('고리차 프란치스코회 수도원', 'Gorica Franciscan Monastery', '리브노 시내 가까이의 프란치스코회 수도원으로, 성 베드로·바오로 성당이 있습니다.', 'A Franciscan monastery by the town, with the Church of Sts Peter and Paul.', 'Franjevački samostan Gorica Livno', 20, 30, n='미사 시간에는 관람을 삼가세요.|Avoid visiting during Mass.'),
          H('두만 샘', 'Duman spring', '크르베니체 절벽 아래에서 솟는 비스트리차강의 수원으로, 지형 자연 기념물입니다. 이름은 물이 많을 때 피어오르는 물보라를 ‘연기’에 빗댄 튀르크어에서 왔다고도 합니다.', 'The source of the Bistrica below the Crvenice cliffs, a geomorphological natural monument; the name may come from the Turkish word for smoke, after the spray seen at high water.', 'Duman Livno', 20, 30, b='no', n=FREE),
          H('리브노의 들말', 'Wild horses of Livno', '크루그 고원에 사는 말 무리로, 농사일을 하던 말들이 기계화 뒤 풀려나 야생으로 살게 된 것입니다. 2015년 7월 기준 418마리였습니다.', 'Herds on the Krug plateau descended from farm horses set free once machines replaced them; there were 418 in July 2015.', 'Livanjski divlji konji', 120, 240, b='no', n=CAR, group=NEAR),
      ],
      hubs=hubs([SPU('차로 약 1시간 45분|About 1 hr 45 by car'), SJJ()], None, st('Autobuska stanica Livno', '리브노 버스터미널')),
      itinerary={'days': [['', 1, 2]], 'trips': [['들말 고원|Wild horses', 3]]}, season=SPR,
      stay=[CEN('시내', 'Town', 'Livno centre', '샘과 수도원이 걸어서 닿습니다.', 'The spring and monastery are on foot.')],
      routes=[], transit=tr(SMALL, ko='시내는 걸어서, 고원은 차로 다닙니다.', en='Walk the town; a car to the plateau.')),
    C(id='bihac', after='livno', ko='비하치', en='Bihać', native='Bihać', lat=44.8147, lng=15.8692,
      blurb=['우나강 기슭의 우나사나 칸톤 중심 도시로, 나라에서 가장 큰 우나 국립공원으로 가는 거점입니다.',
             'The centre of Una-Sana Canton on the banks of the Una, and the base for Una National Park, the largest in the country.'],
      highlights=[
          H('페티야 모스크', 'Fethija Mosque', '1266년 파도바의 성 안토니오 성당으로 지은 건물을 모스크로 바꾼 곳으로, 나라에서 가장 오래된 고딕 건물이며 국가 기념물입니다.', 'Built in 1266 as the Church of St Anthony of Padua and later turned into a mosque, the oldest Gothic building in the country and a National Monument.', 'Fethija džamija Bihać', 10, 15, b='no', n=MOSQUE),
          H('카페탄 탑', 'Captain’s Tower', '우나강 왼쪽 기슭에 남은 옛 요새의 탑으로, 2007년부터 국가 기념물입니다. 성벽 안 옛 도시 구조가 남아 있는 것이 비하치 요새의 특징입니다.', 'A tower of the former fortress on the left bank of the Una, a National Monument since 2007; the fortress is notable for its preserved street layout within the walls.', 'Kapetanova kula Bihać', 20, 30, b='no', n=OUT),
          H('슈트르바치 부크 폭포', 'Štrbački buk', '크로아티아 국경의 우나강에 있는 높이 25m 폭포로, 우나 국립공원에서 가장 높습니다.', 'A 25-metre waterfall on the Una on the Croatian border, the highest in Una National Park.', 'Štrbački buk', 60, 90, n=CARM(50, '비하치', 'Bihać'), group=NEAR),
          H('마르틴 브로드', 'Martin Brod', '우나 국립공원 안의 마을로, 우나강이 석회화 단구와 폭포를 이루다 우나츠강과 만나며, 합류점에 중세 르마니 요새와 르마니 수도원이 있습니다.', 'A village in Una National Park where the Una forms sinter terraces and cascades before meeting the Unac, with the medieval Rmanj fortress and Rmanj Monastery at the confluence.', 'Martin Brod', 60, 120, b='no', n=CARM(65, '비하치', 'Bihać'), group=NEAR),
      ],
      hubs=hubs([BNX, ZAG()], None, st('Autobuska stanica Bihać', '비하치 버스터미널')),
      itinerary={'days': [['', 1, 2]], 'trips': [['슈트르바치 부크|Štrbački buk', 3], ['마르틴 브로드|Martin Brod', 4]]}, season=SPR,
      stay=[CEN('시내 중심', 'Centre', 'Bihać centre', '모스크와 탑, 강변이 걸어서 닿습니다.', 'The mosque, tower and riverside are on foot.')],
      routes=[R('sarajevo', 'bihac', 'bus', 400)], transit=tr()),
    C(id='cazin', after='bihac', ko='차진', en='Cazin', native='Cazin', lat=44.9667, lng=15.9333,
      blurb=['우나사나 칸톤에서 가장 큰 도시로, 13세기에 처음 기록된 오스트로자츠 성이 가깝습니다.',
             'The largest town in Una-Sana Canton, close to Ostrožac Castle, first recorded in the 13th century.'],
      highlights=[
          H('오스트로자츠 성', 'Ostrožac Castle', '13세기 바보니치 가문의 성으로 1592년 오스만이 차지했고, 1900~1906년 비하치 시장 로타르 폰 베르크스가 아내의 생일 선물로 다시 지었습니다. 2013년 국가 기념물이 되었습니다.', 'A 13th-century castle of the Babonić family, taken by the Ottomans in 1592 and rebuilt in 1900–1906 by Lothar von Berks, mayor of Bihać, as a birthday present for his wife; a National Monument since 2013.', 'Ostrožac Cazin', 45, 60, n=CARM(10, '차진', 'Cazin'), group=NEAR),
          H('차진 옛 성', 'Cazin Old Town', '시내 해발 376m 원뿔 언덕의 중세 요새로, 꼭대기에 모스크가 있습니다. 1576년 오스만이 차지했습니다.', 'A medieval fortress on a conical hill (376 m) in town, with a mosque on its highest terrace; taken by the Ottomans in 1576.', 'Stari grad Cazin', 20, 30, b='no', n=FREE),
      ],
      hubs=hubs([BNX, ZAG()], None, st('Autobuska stanica Cazin', '차진 버스터미널')),
      itinerary={'days': [['', 2]], 'trips': [['오스트로자츠 성|Ostrožac Castle', 1]]}, season=SPR,
      stay=[CEN('시내', 'Town', 'Cazin centre', '옛 성이 걸어서 닿습니다.', 'The old town is on foot.'), BASE('비하치', 'Bihać', '차로 약 35분입니다.', 'About 35 min by car.')],
      routes=[], transit=tr()),
    C(id='tuzla', after='cazin', ko='투즐라', en='Tuzla', native='Tuzla', lat=44.5381, lng=18.6761,
      blurb=['나라 셋째 도시로, 이름이 오스만 튀르크어로 ‘소금 광산’을 뜻합니다. 도심에 유럽 본토의 하나뿐인 소금 호수 판노니아 호수가 있습니다.',
             'The country’s third city, whose name means “salt mine” in Ottoman Turkish; its centre has the Pannonian Lake, the only salt lake in mainland Europe.'],
      highlights=[
          H('판노니아 호수', 'Pannonian Lakes', '2003년에 문을 연 도심의 소금 호수로, 해마다 35만 명 넘게 찾습니다.', 'The salt lake in the city centre, opened in 2003 and visited by more than 350,000 people a year.', 'Panonska jezera Tuzla', 60, 180, b='no'),
          H('소금 광장 야외 박물관', 'Salt Square open-air museum', '2004년에 문을 연 솔니 트르그의 야외 박물관으로, 투즐라의 소금 생산 이야기를 보여 줍니다.', 'An open-air museum on Solni trg, opened in 2004, telling the story of salt production in Tuzla.', 'Solni trg Tuzla', 20, 30, b='no'),
          H('투랄리베그 모스크', 'Turali-beg Mosque', '도심 한가운데의 모스크로 국가 기념물이며, 마지막 보수를 마치고 2014년 9월에 다시 문을 열었습니다.', 'A mosque in the very centre, a National Monument, reopened in September 2014 after its latest restoration.', 'Turali-begova džamija Tuzla', 10, 15, b='no', n=MOSQUE),
      ],
      hubs=hubs([TZL, SJJ('버스로 약 3시간 10분|About 3 hrs 10 by bus')], None, st('Autobuska stanica Tuzla', '투즐라 버스터미널')),
      itinerary=[1, 2, 3], season=SPR,
      stay=[CEN('시내 중심', 'Centre', 'Tuzla centre', '호수와 광장이 걸어서 닿습니다.', 'The lake and squares are on foot.')],
      routes=[R('sarajevo', 'tuzla', 'bus', 190)], transit=tr()),
    # —— Republika Srpska ——
    C(id='prijedor', after='banja-luka', ko='프리예도르', en='Prijedor', native='Приједор / Prijedor', lat=44.9808, lng=16.7133,
      blurb=['사나강 기슭 코자라산 아래의 도시로, 1942년 코자라 공세를 기리는 므라코비차 기념비와 코자라 국립공원이 가깝습니다.',
             'A town on the Sana below Mount Kozara, close to the Mrakovica memorial to the 1942 Kozara Offensive and Kozara National Park.'],
      highlights=[
          H('혁명 기념비(므라코비차)', 'Monument to the Revolution (Mrakovica)', '코자라산 므라코비차에 1972년 완성한 두샨 자모냐의 기념 조형물로, 1942년 코자라 공세 때 숨지거나 수용소로 끌려간 파르티잔과 민간인을 기립니다.', 'Dušan Džamonja’s memorial at Mrakovica on Mount Kozara, completed in 1972, for the Partisans and civilians killed or deported to camps during the 1942 Kozara Offensive.', 'Spomenik revoluciji Mrakovica', 45, 60, b='no', n=CARM(25, '프리예도르', 'Prijedor'), group=NEAR),
          H('코자라 국립공원', 'Kozara National Park', '1967년 보호림으로 지정된 숲으로, 산길 걷기와 산악자전거로 많이 찾습니다.', 'A forest protected since 1967, popular for hiking and mountain biking.', 'Nacionalni park Kozara', 120, 240, b='no', n=CAR, group=NEAR),
          H('코자라 박물관', 'Museum of Kozara', '1953년에 세운 박물관으로, 지역의 역사와 문화를 보여 줍니다.', 'A museum founded in 1953 on the history and culture of the region.', 'Muzej Kozare Prijedor', 45, 60, n=TIXL),
      ],
      hubs=hubs([BNX], None, st('Autobuska stanica Prijedor', '프리예도르 버스터미널')),
      itinerary={'days': [['', 3]], 'trips': [['코자라와 므라코비차|Kozara & Mrakovica', 1, 2]]}, season=SPR,
      stay=[CEN('시내 중심', 'Centre', 'Prijedor centre', '버스터미널과 박물관이 가깝습니다.', 'Close to the bus station and museum.'), BASE('바냐루카', 'Banja Luka', '버스로 약 55분입니다.', 'About 55 min by bus.')],
      routes=[R('banja-luka', 'prijedor', 'bus', 55)], transit=tr()),
    C(id='doboj', after='prijedor', ko='도보이', en='Doboj', native='Добој / Doboj', lat=44.7314, lng=18.0844,
      blurb=['보스나강 기슭의 북부 도시로, 나라에서 가장 큰 철도 교차점이며 13세기 코트로마니치 왕가의 요새가 시내를 내려다봅니다.',
             'A northern town on the Bosna, the country’s largest railway junction, overlooked by a 13th-century fortress of the Kotromanić kings.'],
      highlights=[
          H('도보이 요새(그라디나)', 'Doboj Fortress (Gradina)', '13세기 초에 짓고 1415년에 넓힌 코트로마니치 왕가의 요새로, 공식 기록으로만 18번 공격을 받았습니다.', 'A royal Kotromanić fortress built in the early 13th century and enlarged in 1415, attacked at least 18 times by official record.', 'Dobojska tvrđava', 45, 60, b='no'),
      ],
      hubs=hubs([BNX, TZL], st('Doboj', '도보이역'), st('Autobuska stanica Doboj', '도보이 버스터미널')),
      itinerary=[1], season=SPR,
      stay=[CEN('시내 중심', 'Centre', 'Doboj centre', '역과 요새가 걸어서 닿습니다.', 'The station and fortress are on foot.')],
      routes=[R('banja-luka', 'doboj', 'bus', 150), R('sarajevo', 'doboj', 'bus', 167)], transit=tr()),
    C(id='bijeljina', after='doboj', ko='비옐리나', en='Bijeljina', native='Бијељина / Bijeljina', lat=44.7567, lng=19.2156,
      blurb=['나라 북동쪽 셈베리야 지역의 중심 도시로, 스릅스카 공화국에서 바냐루카 다음으로 큽니다.',
             'The centre of the Semberija region in the north-east, the second-largest town in Republika Srpska after Banja Luka.'],
      highlights=[
          H('스타니시치 민속 마을', 'Stanišići ethno village', '2003년 보리슬라프 스타니시치가 만든 민속 마을로, 1917년·1937년 물레방앗간과 옛 건물, 성 니콜라 수도원이 있습니다. 입장은 무료입니다.', 'An ethno village created in 2003 by Borislav Stanišić, with watermills from 1917 and 1937, old farm buildings and the Monastery of St Nicholas; entry is free.', 'Etno selo Stanišići', 60, 90, b='no', n='시내에서 차로 약 10분입니다.|About 10 min by car from town.'),
          H('셈베리야 박물관', 'Semberija Museum', '역사적인 건물에 전시실 네 곳을 둔 지역 박물관입니다.', 'A regional museum with four exhibition halls in a historic building.', 'Muzej Semberije Bijeljina', 45, 60, n=TIXL),
          H('성 바실리예 오스트로시키 수도원', 'Monastery of St Basil of Ostrog', '시내 한가운데에 2001년 새로 지은 수도원입니다.', 'A monastery newly built in 2001 in the centre of town.', 'Manastir Svetog Vasilija Ostroškog Bijeljina', 15, 20, b='no', n=DRESS),
      ],
      hubs=hubs([TZL], None, st('Autobuska stanica Bijeljina', '비옐리나 버스터미널')),
      itinerary=[2, 3, 1], season=SPR,
      stay=[CEN('시내 중심', 'Centre', 'Bijeljina centre', '박물관과 수도원이 걸어서 닿습니다.', 'The museum and monastery are on foot.')],
      routes=[R('sarajevo', 'bijeljina', 'bus', 330)], transit=tr()),
    C(id='jahorina', after='srebrenica', ko='야호리나', en='Jahorina', native='Јахорина / Jahorina', lat=43.7227, lng=18.5976,
      blurb=['사라예보 남동쪽의 산(최고봉 오고리엘리차 1,916m)으로, 1984년 동계올림픽 여자 알파인 경기가 열린 나라 최대의 스키장이 있습니다.',
             'The mountain south-east of Sarajevo (Ogorjelica, 1,916 m), home to the country’s largest ski resort, which hosted the women’s alpine events of the 1984 Winter Olympics.'],
      highlights=[
          H('야호리나 올림픽 센터(스키장)', 'Jahorina Olympic Centre (ski resort)', '나라에서 가장 크고 인기 있는 겨울 휴양지로, 1984년 동계올림픽 알파인 경기가 열렸습니다. 팔레에서 15km, 사라예보 공항에서 30km 떨어져 있습니다.', 'The largest and most popular winter resort in the country, which hosted alpine skiing at the 1984 Winter Olympics; 15 km from Pale and 30 km from Sarajevo airport.', 'Jahorina ski centar', 180, 480, b='no'),
          H('오고리엘리차 봉', 'Ogorjelica peak', '야호리나의 가장 높은 봉우리(1,916m)로, 사라예보를 둘러싼 산 가운데 비옐라시니차 다음으로 높습니다.', 'Jahorina’s highest summit (1,916 m), second only to Bjelašnica among Sarajevo’s mountains.', 'Ogorjelica Jahorina', 120, 240, b='no'),
      ],
      hubs=hubs([SJJ('약 30km|about 30 km')]),
      itinerary=[1, 2], season=SKI,
      stay=[('스키장 주변', 'Ski resort', 'Jahorina', '산에서 묵기|Stay on the mountain', '리프트가 가깝습니다.|Close to the lifts.'), BASE('사라예보', 'Sarajevo', '차로 약 50분입니다.', 'About 50 min by car.')],
      routes=[], transit=tr(SMALL, ko='스키장 안은 걸어서, 사라예보에서는 차나 택시로 갑니다.', en='Walk around the resort; car or taxi from Sarajevo.')),
    C(id='foca', after='jahorina', ko='포차', en='Foča', native='Фоча / Foča', lat=43.5064, lng=18.7747,
      blurb=['드리나강 기슭의 남동부 도시로, 나라에서 가장 오래된 수트예스카 국립공원의 관문입니다.',
             'A south-eastern town on the Drina and the gateway to Sutjeska, the country’s oldest national park.'],
      highlights=[
          H('알라자 모스크', 'Aladža Mosque', '1549년에 지은 ‘알록달록한 모스크’로 오스만 건축의 걸작으로 꼽혔으나 1992년 전쟁 초에 폭파되었고, 2014년부터 다시 지어 2019년 5월 문을 열었습니다.', 'The “Colourful Mosque” of 1549, counted among the finest Ottoman buildings in Europe; blown up at the start of the war in 1992, it was rebuilt from 2014 and reopened in May 2019.', 'Aladža džamija Foča', 15, 20, b='no', n=MOSQUE),
          H('티엔티슈테 영웅의 계곡', 'Valley of Heroes, Tjentište', '1943년 수트예스카 전투를 기리는 기념지로, 1971년 미오드라그 지브코비치가 만든 기념비와 유골 안치소가 있습니다.', 'The memorial to the 1943 Battle of the Sutjeska, with Miodrag Živković’s 1971 monument and an ossuary.', 'Tjentište spomenik', 45, 60, b='no', n=CARM(30, '포차', 'Foča'), group=NEAR),
          H('페루치차 원시림', 'Perućica primeval forest', '유럽에 마지막으로 남은 원시림 가운데 하나로, 수트예스카 국립공원 안에 있으며 길이 6km, 넓이 1,400ha입니다. 300년 된 나무가 많고 숲 안쪽은 공원 관리인과 함께만 들어갈 수 있습니다.', 'One of the last primeval forests in Europe, inside Sutjeska National Park, 6 km long and 1,400 ha; many trees are 300 years old, and parts can only be explored with rangers.', 'Perućica', 120, 240, b='no', n=CAR, group=NEAR),
      ],
      hubs=hubs([SJJ('버스로 약 1시간 45분|About 1 hr 45 by bus')], None, st('Autobuska stanica Foča', '포차 버스터미널')),
      itinerary={'days': [['', 1]], 'trips': [['수트예스카 국립공원|Sutjeska National Park', 2, 3]]}, season=MTN,
      stay=[CEN('시내', 'Town', 'Foča centre', '버스터미널과 모스크가 가깝습니다.', 'Close to the bus station and mosque.')],
      routes=[R('sarajevo', 'foca', 'bus', 105)], transit=tr(ko='시내는 걸어서, 국립공원은 차로 다닙니다.', en='Walk the town; a car for the national park.')),
    # —— Brčko District ——
    C(id='brcko', after='trebinje', ko='브르치코', en='Brčko', native='Brčko / Брчко', lat=44.8772, lng=18.8111,
      blurb=['사바강 건너 크로아티아와 마주한 브르치코 특별구의 중심 도시로, 나라에서 가장 큰 강 항구가 있습니다.',
             'The seat of Brčko District, facing Croatia across the Sava, with the largest river port in the country.'],
      highlights=[
          H('브르치코 시청(비예치니차)', 'Brčko City Hall (Vijećnica)', '나라에서 손꼽히는 유사 무어 양식 건물로 국가 기념물이며, 2013년부터 방문객에게 열려 있습니다.', 'One of the finest pseudo-Moorish buildings in the country, a National Monument open to visitors since 2013.', 'Vijećnica Brčko', 20, 30, b='no'),
      ],
      hubs=hubs([TZL], None, st('Autobuska stanica Brčko', '브르치코 버스터미널')),
      itinerary=[1], season=SPR,
      stay=[CEN('시내 중심', 'Centre', 'Brčko centre', '시청과 강변이 걸어서 닿습니다.', 'The city hall and riverside are on foot.')],
      routes=[], transit=tr()),
]

T.json = __import__('json')
T.CITIES = CITIES
T.main()
