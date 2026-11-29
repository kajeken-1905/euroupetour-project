#!/usr/bin/env python3
"""Croatia 2nd pass, new cities (2026-11-29, user picked all 16): Varaždin; Samobor (Zagreb County); Krapina
(Krapina-Zagorje); Karlovac; Rijeka, Opatija, Krk, Rab (Primorje-Gorski Kotar); Omiš, Makarska, Bol, Vis
(Split-Dalmatia); Osijek (Osijek-Baranja); Vukovar (Vukovar-Syrmia); Cavtat, Mljet (Dubrovnik-Neretva).
Facts from Wikipedia en/hr (Varaždin cemetery by Hermann Haller from 1905; Krapina Neanderthal Museum opened 27 Feb
2010 at Hušnjakovo; Karlovac founded 1579; Dubovac castle above the Kupa; Villa Angiolina 1844; Makarska Malacological
Museum 1963 in the Franciscan monastery; Vidova gora 778–780 m, highest Adriatic island peak; Blaca hermitage 1551;
Mirabella 13th c., Fortica 15th c.; Vis = Greek Issa, 4th c. BC; Tvrđa Habsburg star fort; Osijek co-cathedral 1898,
94 m spire; Vukovar water tower 1968; Vučedol Culture Museum 2015; Račić mausoleum by Meštrović; Mljet NP with
Veliko/Malo jezero and St. Mary's islet). Transit times from Google Maps transit (Sunday 29 Nov 2026 listing) or the
operator (Jadrolinija Split–Bol 65 min, Split–Vis car ferry 140 min; Libertas line 10 ~30 min; Krilo/TP Line
Dubrovnik–Pomena ~90 min seasonal; Samobor buses from Črnomerec ~30 min). Run once."""
import json
import add_daytrip_places3 as T

FREE = '무료입니다.|Free.'
NEAR = ('근교', 'Nearby')
FIRST = '처음 가는 여행에 추천|Best for a first visit'
TIX = '유료입니다.|Ticketed.'
FLIX = "      ta('flixbus'),\n"
RE = 'routes-east.ts'
R_AFTER = r"^  r\('pula', 'porec', 'bus', 90\),\n"
ZAG = "ZAG('{}')"
RJK = "['Rijeka (RJK)', '리예카 공항 (RJK)', '크르크섬|on Krk']"
OSI = "['Osijek (OSI)', '오시예크 공항 (OSI)', '운항편 적음|few flights']"
BWK = "['Brač (BWK)', '브라치 공항 (BWK)', '여름 운항편 위주|mostly summer flights']"


def H(ko, en, dko, den, maps, mn, mx, n=None, group=None, **vk):
    v = dict(min=mn, max=mx, **vk)
    if n:
        v['n'] = n
    d = dict(ko=ko, en=en, dko=dko, den=den, maps=maps, visit=v)
    if group:
        d['group'] = group
    return d


def R(a, b, mode, m, *opts):
    extra = f", {{ {', '.join(opts)} }}" if opts else ''
    return (RE, R_AFTER, f"  r('{a}', '{b}', '{mode}', {m}{extra}),\n")


def C(**k):
    d = dict(country='hr', hubs_file='hubs-east.ts', hubs_before='  plitvice: {\n', itin_file='itinerary-south.ts',
             itin_before='  trogir: [', visit_file='visit-balkan.ts', visit_after=r"^  'korcula-h7': v\(.*\),\n",
             stay_before='  trogir: [', transit_before='  ljubljana: {', places=None, daytrips=[], apps=FLIX,
             group_title=None)
    d.update(k)
    return d


def hubs(air, rail=None, bus=None, port=None):
    s = f"    air: [{', '.join(air)}],\n"
    for k, v in (('rail', rail), ('bus', bus), ('port', port)):
        if v:
            s += f"    {k}: [{v}],\n"
    return s


def Z(n):
    return f"ZAG('{n}')"


def SP(n):
    return f"SPU('{n}')"


def DB(n):
    return f"DBV('{n}')"


TOWN = ['walk', 'bus', 'taxi']

CITIES = [
    C(id='samobor', after='zagreb', ko='사모보르', en='Samobor', native='Samobor', lat=45.8011, lng=15.7110,
      blurb=['자그레브 서쪽 사모보르 언덕 기슭의 바로크 소도시로, 크렘슈니타(커스터드 크림 케이크)와 2월 카니발로 유명합니다. 자그레브에서 버스로 30분쯤입니다.',
             'A Baroque small town at the foot of the Samobor Hills west of Zagreb, known for its kremšnita custard slice and February carnival; about 30 minutes from Zagreb by bus.'],
      highlights=[
          H('토미슬라프 왕 광장', 'King Tomislav Square', '그라드나 개울가에 파스텔빛 바로크 집들이 둘러싼 구시가 광장으로, 카페마다 크렘슈니타를 팝니다.', 'The old-town square by the Gradna stream, ringed by pastel Baroque houses, with kremšnita in every café.', 'Trg kralja Tomislava Samobor', 30, 60, b='no', n=FREE),
          H('사모보르 옛 성', 'Samobor Old Castle', '마을 위 언덕 숲속에 남은 중세 성터로, 광장에서 걸어서 20분쯤 오릅니다.', 'The ruins of a medieval castle in the woods on the hill above town, about a 20-minute walk up from the square.', 'Stari grad Samobor', 45, 75, b='no', n=FREE),
          H('사모보르 박물관', 'Samobor Museum', '옛 귀족 저택에 있는 시립 박물관으로, 마을의 역사와 공예를 보여 줍니다.', 'The town museum in a former manor house, on Samobor’s history and crafts.', 'Samoborski muzej', 30, 45, n=TIX),
          H('성 아나스타시아 성당', 'St. Anastasia Church', '광장 옆에 선 바로크 본당으로, 마을의 중심 성당입니다.', 'The Baroque parish church beside the square, the heart of the town.', 'Crkva sv. Anastazije Samobor', 15, 20, b='no', n='미사 시간에는 관람을 삼가세요.|Avoid visiting during Mass.'),
      ],
      hubs=hubs([Z('버스로 약 1시간|About 1 hr by bus')], bus="['Autobusni kolodvor Samobor', '사모보르 버스터미널', '자그레브 츠르노메레츠행|buses to Zagreb Črnomerec']"),
      itinerary={'days': [['', 1, 4, 3, 2]]},
      season='봄·가을이 걷기 좋고, 2월엔 카니발이 열립니다.|Spring and autumn for walking; carnival in February.',
      stay=[('자그레브에서 당일치기', 'Day trip from Zagreb', 'Zagreb', '당일치기|As a day trip', '버스로 약 30분입니다.|About 30 min by bus.'),
            ('구시가', 'Old town', 'Samobor', '조용한 저녁|Quiet evenings', '광장과 성 오르는 길이 걸어서 가깝습니다.|Square and castle path on foot.')],
      routes=[R('zagreb', 'samobor', 'bus', 30, "n: '츠르노메레츠 출발|from Črnomerec'")],
      apps='',
      transit=dict(modes=TOWN, ko='구시가와 옛 성은 걸어서 다닙니다.', en='Walk the old town and up to the castle.')),
    C(id='krapina', after='samobor', ko='크라피나', en='Krapina', native='Krapina', lat=46.1608, lng=15.8789,
      blurb=['자고레 언덕 지방의 작은 도시로, 세계적으로 유명한 네안데르탈인 유적과 박물관이 있습니다. 근처에 중세 성과 옛 마을이 모여 있습니다.',
             'A small town in the hills of Zagorje with a world-famous Neanderthal site and museum, close to medieval castles and an old village museum.'],
      highlights=[
          H('크라피나 네안데르탈인 박물관', 'Krapina Neanderthal Museum', '네안데르탈인 뼈가 대량으로 나온 후슈냐코보 언덕 유적 옆에 2010년 문을 연 박물관으로, 실물 크기 복원 모형이 있습니다.', 'Opened in 2010 beside the Hušnjakovo hill, where Neanderthal bones were found in great numbers, with life-size reconstructions.', 'Muzej krapinskih neandertalaca', 90, 120, s='https://mkn.mhz.hr/', n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on the official site.'),
          H('트르슈키 브르흐 성당', 'Trški Vrh Church', '도시 위 언덕의 바로크 순례 성당으로, 안쪽 벽과 천장이 그림으로 덮여 있습니다.', 'A Baroque pilgrimage church on the hill above town, its walls and ceilings covered in paintings.', 'Crkva Majke Božje Jeruzalemske Trški Vrh', 30, 45, n='내부는 미사·순례 시간 위주로 엽니다.|The interior opens mainly for Mass and pilgrimages.'),
          H('벨리키 타보르 성', 'Veliki Tabor Castle', '15세기 중반에 짓기 시작한 자고레의 언덕 위 성으로, 지금은 국가가 운영하는 박물관입니다.', 'A hilltop castle in Zagorje begun in the mid-15th century, now a state-run museum.', 'Dvor Veliki Tabor', 60, 90, group=NEAR, n='유료입니다. 대중교통이 드물어 차가 편합니다.|Ticketed; public transport is sparse, so a car helps.'),
          H('쿰로베츠 옛 마을', 'Kumrovec Old Village', '수틀라강가의 마을로, 티토가 태어난 집과 옛 농가를 모아 놓은 야외 민속 박물관이 있습니다.', 'A village on the Sutla where Tito was born, with an open-air museum of old farmhouses.', 'Muzej Staro selo Kumrovec', 60, 90, group=NEAR, n='유료입니다. 대중교통이 드물어 차가 편합니다.|Ticketed; public transport is sparse, so a car helps.'),
      ],
      hubs=hubs([Z('기차로 약 1시간 30분|About 1 hr 30 by train')], "['Krapina', '크라피나역', '열차 적음 · 자보크 환승|few trains · change at Zabok']"),
      itinerary={'days': [['', 1, 2]], 'trips': [['벨리키 타보르와 쿰로베츠|Veliki Tabor & Kumrovec', 3, 4]]},
      season='봄부터 가을까지 언덕 드라이브가 좋습니다.|Spring to autumn for the hill country.',
      stay=[('자그레브에서 당일치기', 'Day trip from Zagreb', 'Zagreb', '당일치기|As a day trip', '기차로 약 1시간 15분이며 자보크에서 갈아탑니다.|About 1 hr 15 by train, changing at Zabok.'),
            ('크라피나 시내', 'Krapina centre', 'Krapina', '조용한 저녁|Quiet evenings', '박물관까지 걸어서 갑니다.|The museum is walkable.')],
      routes=[R('zagreb', 'krapina', 'train', 75, "n: '자보크 환승|change at Zabok'")],
      apps='',
      transit=dict(modes=['walk', 'bus', 'taxi'], ko='시내는 걸어서 다니고, 성과 쿰로베츠는 차로 가는 편이 쉽습니다.', en='Walk the town; the castle and Kumrovec are easiest by car.')),
    C(id='karlovac', after='krapina', ko='카를로바츠', en='Karlovac', native='Karlovac', lat=45.4870, lng=15.5478,
      blurb=['1579년 오스만에 맞서 별 모양 요새로 세운 도시로, 네 강이 만납니다. 자그레브와 플리트비체 사이에 있습니다.',
             'A city founded in 1579 as a star-shaped fortress against the Ottomans, where four rivers meet, between Zagreb and Plitvice.'],
      highlights=[
          H('즈비예즈다 구시가', 'Zvijezda old town', '별 모양 요새의 해자 자리 안쪽에 남은 바둑판 구시가로, 바로크 광장과 성당이 있습니다.', 'The grid-plan old town inside the line of the star fort’s moat, with a Baroque square and church.', 'Zvijezda Karlovac', 45, 60, b='no', n=FREE),
          H('아쿠아티카 민물 수족관', 'Aquatika Freshwater Aquarium', '코라나 강가에 있는 크로아티아 강과 호수의 물고기를 보여 주는 민물 수족관입니다.', 'A freshwater aquarium on the Korana showing fish of Croatia’s rivers and lakes.', 'Aquatika Karlovac', 60, 90, s='https://www.aquariumkarlovac.com/', n=TIX),
          H('두보바츠 성', 'Dubovac Castle', '쿠파강 위 언덕에 선 고딕 요소의 르네상스 성으로, 탑에서 시내가 내려다보입니다.', 'A Renaissance castle with Gothic touches on a hill above the Kupa, with views over town from its tower.', 'Stari grad Dubovac', 45, 60, n=TIX),
          H('코라나 강변', 'Korana riverside', '시내를 감도는 맑은 강으로, 여름엔 강변 수영장 풀이 열립니다.', 'The clear river curling round the city, with a riverside bathing spot in summer.', 'Foginovo kupalište Karlovac', 30, 60, b='no', n=FREE),
      ],
      hubs=hubs([Z('기차로 약 1시간 30분|About 1 hr 30 by train')], "['Karlovac', '카를로바츠역']", bus="['Autobusni kolodvor Karlovac', '카를로바츠 버스터미널', '플리트비체행|buses to Plitvice']"),
      itinerary={'days': [['', 1, 4, 2, 3]]},
      season='여름엔 강 수영, 봄·가을엔 걷기 좋습니다.|Summer for river swimming; spring and autumn for walking.',
      stay=[('즈비예즈다 구시가', 'Zvijezda old town', 'Zvijezda Karlovac', FIRST, '역과 강, 구시가가 걸어서 가깝습니다.|Station, rivers and old town on foot.'),
            ('자그레브에서 당일치기', 'Day trip from Zagreb', 'Zagreb', '당일치기|As a day trip', '기차·버스로 약 1시간 15분입니다.|About 1 hr 15 by train or bus.')],
      routes=[R('zagreb', 'karlovac', 'train', 74)],
      transit=dict(modes=TOWN, ko='구시가와 강변은 걸어서, 성과 수족관도 걸어서 갈 수 있습니다.', en='The old town, river, castle and aquarium are all walkable.')),
    C(id='varazdin', after='karlovac', ko='바라주딘', en='Varaždin', native='Varaždin', lat=46.3044, lng=16.3378,
      blurb=['한때 크로아티아의 수도였던 바로크 도시로, 대륙 크로아티아에서 가장 잘 남은 옛 시가와 해자를 두른 옛 성이 있습니다.',
             'A Baroque city that was once Croatia’s capital, with continental Croatia’s best-preserved historic centre and a moated old castle.'],
      highlights=[
          H('바라주딘 옛 성', 'Varaždin Old Town (castle)', '14세기에 짓기 시작해 고딕 둥근 탑을 더한 하얀 요새로, 안은 시립 박물관입니다.', 'The white fortress begun in the 14th century with round Gothic towers added, now the city museum.', 'Stari grad Varaždin', 60, 90, n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on the official site.'),
          H('바로크 구시가와 시청', 'Baroque old town & Town Hall', '귀족 궁전들이 늘어선 구시가와 광장의 시청입니다.', 'The old town of noble palaces around the square and its town hall.', 'Trg kralja Tomislava Varaždin', 45, 60, b='no', n=FREE),
          H('바라주딘 묘지', 'Varaždin Cemetery', '1905년부터 헤르만 할러가 정원처럼 설계한 묘지로, 다듬은 측백나무 길이 이어집니다.', 'A cemetery laid out like a garden by Hermann Haller from 1905, with avenues of clipped thuja.', 'Varaždinsko groblje', 30, 45, b='no', n=FREE),
          H('트라코슈찬 성', 'Trakošćan Castle', '호숫가 언덕 위에 선 13세기 기원의 성으로, 크로아티아에서 가장 잘 보존된 성으로 꼽힙니다.', 'A castle of 13th-century origin on a hill above its lake, considered Croatia’s best-preserved.', 'Dvorac Trakošćan', 90, 120, group=NEAR, s='https://trakoscan.hr/', n='유료입니다. 대중교통이 드물어 차가 편합니다.|Ticketed; public transport is sparse, so a car helps.'),
      ],
      hubs=hubs([Z('버스로 약 1시간 30분|About 1 hr 30 by bus')], "['Varaždin', '바라주딘역']", bus="['Autobusni kolodvor Varaždin', '바라주딘 버스터미널']"),
      itinerary={'days': [['', 2, 1, 3]], 'trips': [['트라코슈찬 성|Trakošćan Castle', 4]]},
      season='봄·가을이 걷기 좋습니다.|Spring and autumn for walking.',
      stay=[('구시가', 'Old town', 'Varaždin', FIRST, '성·광장·묘지가 걸어서 가깝습니다.|Castle, square and cemetery on foot.'),
            ('자그레브에서 당일치기', 'Day trip from Zagreb', 'Zagreb', '당일치기|As a day trip', '버스로 약 1시간 30분입니다.|About 1 hr 30 by bus.')],
      routes=[R('zagreb', 'varazdin', 'bus', 90)],
      transit=dict(modes=TOWN, ko='구시가는 걸어서 다니고, 트라코슈찬은 차나 버스로 갑니다.', en='Walk the old town; Trakošćan by car or bus.')),
    C(id='rijeka', after='varazdin', ko='리예카', en='Rijeka', native='Rijeka', lat=45.3271, lng=14.4422,
      blurb=['크로아티아 제3의 도시이자 가장 큰 항구로, 언덕 위 트르사트 성과 시계탑이 선 코르조 거리가 중심입니다. 크바르네르 섬과 오파티야로 가는 거점입니다.',
             'Croatia’s third city and largest port, centred on the Korzo with its clock tower and Trsat Castle on the hill; the gateway to Opatija and the Kvarner islands.'],
      highlights=[
          H('트르사트 성', 'Trsat Castle', '레치나 협곡 위 138m 언덕의 성으로, 성벽에서 항구와 크바르네르만이 내려다보입니다.', 'The castle on a 138 m hill above the Rječina gorge, with views over the port and the Kvarner Gulf.', 'Trsat Castle', 45, 60, n='성 마당은 대체로 무료입니다.|The castle grounds are usually free.'),
          H('트르사트 성모 성지', 'Shrine of Our Lady of Trsat', '성 옆의 크로아티아에서 손꼽히는 순례 성당으로, 시내에서 페타르 크루지치 계단으로 오를 수 있습니다.', 'One of Croatia’s major pilgrimage churches, beside the castle, reached from town by the Petar Kružić steps.', 'Svetište Majke Božje Trsatske', 30, 45, n='미사 시간에는 관람을 삼가세요.|Avoid visiting during Mass.'),
          H('코르조와 시계탑', 'Korzo & City Clock Tower', '시내 중심의 보행자 거리와 그 위에 선 바로크 시계탑 성문입니다.', 'The pedestrian main street in the centre and the Baroque clock-tower gate above it.', 'Gradski toranj Rijeka', 30, 45, b='no', n=FREE),
          H('리예카 시립 박물관(설탕 궁전)', 'Rijeka City Museum (Sugar Palace)', '18세기 설탕 정제 회사의 화려한 궁전 건물에 있는 시립 박물관입니다.', 'The city museum in the ornate 18th-century palace of a sugar refinery company.', 'Muzej grada Rijeke Palača šećerane', 60, 90, s='https://muzej-rijeka.hr/', n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on the official site.'),
      ],
      hubs=hubs([RJK, Z('버스로 약 2시간 30분|About 2 hr 30 by bus')], "['Rijeka', '리예카역', '열차 적음|few trains']", bus="['Autobusni kolodvor Rijeka', '리예카 버스터미널']", port="['Luka Rijeka', '리예카 항구', '라브·크레스 쾌속선|catamarans to Rab and Cres']"),
      itinerary={'days': [['', 3, 4, 2, 1]]},
      season='2월 카니발이 크로아티아에서 가장 큽니다. 여름엔 해변이 좋습니다.|February’s carnival is Croatia’s biggest; summer for the beaches.',
      stay=[('시내 중심(코르조)', 'City centre (Korzo)', 'Korzo Rijeka', FIRST, '버스터미널·항구·박물관이 걸어서 가깝습니다.|Bus station, port and museums on foot.'),
            ('오파티야에서 묵기', 'Stay in Opatija', 'Opatija', '바닷가 휴양|Seaside resort', '버스로 약 35분입니다.|About 35 min by bus.')],
      routes=[R('zagreb', 'rijeka', 'bus', 150), R('pula', 'rijeka', 'bus', 92)],
      apps=FLIX + "      ta('uber'),\n",
      transit=dict(modes=['walk', 'bus', 'taxi'], ko='시내는 걸어서, 트르사트는 시내버스나 계단으로 오릅니다.', en='Walk the centre; take the city bus or the steps up to Trsat.')),
    C(id='opatija', after='rijeka', ko='오파티야', en='Opatija', native='Opatija', lat=45.3378, lng=14.3054,
      blurb=['1844년 빌라 안지올리나에서 시작된 오스트리아·헝가리 시대의 해변 휴양지로, 해안 산책로 룽고마레와 옛 호텔이 늘어서 있습니다.',
             'An Austro-Hungarian seaside resort that began with Villa Angiolina in 1844, lined with grand old hotels along the Lungomare promenade.'],
      highlights=[
          H('룽고마레', 'Lungomare', '볼로스코에서 오파티야를 지나 로브란까지 바닷가를 따라 이어지는 긴 산책로입니다.', 'The long seaside promenade from Volosko through Opatija towards Lovran.', 'Lungomare Opatija', 60, 180, b='no', n=FREE),
          H('빌라 안지올리나와 공원', 'Villa Angiolina & park', '1844년 리예카 상인이 지은 저택과 이국 식물 정원으로, 안에는 크로아티아 관광 박물관이 있습니다.', 'The 1844 villa of a Rijeka merchant with its garden of exotic plants, home to the Croatian Museum of Tourism.', 'Villa Angiolina Opatija', 45, 60, n='공원은 무료이고 박물관은 유료입니다.|The park is free; the museum is ticketed.'),
          H('갈매기와 소녀 상', 'Maiden with the Seagull', '바다로 튀어나온 바위 위에 선 오파티야의 상징 조각입니다.', 'Opatija’s emblematic statue on a rock jutting out into the sea.', 'Djevojka s galebom Opatija', 10, 15, b='no', n=FREE),
          H('볼로스코', 'Volosko', '룽고마레 북쪽 끝의 작은 어촌 마을로, 골목과 항구 식당이 있습니다.', 'The little fishing village at the northern end of the Lungomare, with lanes and harbour restaurants.', 'Volosko', 45, 60, b='no', n=FREE),
      ],
      hubs=hubs([RJK, Z('버스로 약 2시간 30분|About 2 hr 30 by bus')], bus="['Opatija, Autobusni kolodvor', '오파티야 버스 정류장', '리예카행 32번|line 32 to Rijeka']"),
      itinerary={'days': [['', 2, 3, 1, 4]]},
      season='5~10월 바다 수영, 겨울엔 대림절 장터가 열립니다.|May–October for swimming; an Advent fair in winter.',
      stay=[('룽고마레 중심', 'Central Lungomare', 'Opatija', FIRST, '공원·해변·버스 정류장이 걸어서 가깝습니다.|Park, beaches and bus stop on foot.'),
            ('리예카에서 당일치기', 'Day trip from Rijeka', 'Rijeka', '당일치기|As a day trip', '버스로 약 35분입니다.|About 35 min by bus.')],
      routes=[R('rijeka', 'opatija', 'bus', 35, "n: '32번 시외버스|line 32'")],
      transit=dict(modes=TOWN, ko='룽고마레를 따라 걸어 다닙니다.', en='Walk along the Lungomare.')),
    C(id='krk', after='opatija', ko='크르크', en='Krk', native='Krk', lat=45.0262, lng=14.5756,
      blurb=['다리로 본토와 이어진 크르크섬의 중심 마을로, 프란코판 성과 대성당이 선 성벽 도시입니다. 섬엔 글라골 문자 유적이 많습니다.',
             'The main town of Krk island, linked to the mainland by bridge—a walled town with the Frankopan castle and cathedral, on an island rich in Glagolitic heritage.'],
      highlights=[
          H('크르크 구시가와 프란코판 성', 'Krk old town & Frankopan Castle', '고대부터 사람이 살아온 성벽 마을로, 바닷가 광장 옆에 프란코판 성이 남아 있습니다.', 'A walled town inhabited since antiquity, with the Frankopan castle on the seafront square.', 'Kaštel Frankopan Krk', 45, 60, n='성 안은 여름 위주로 엽니다.|The castle opens mainly in summer.'),
          H('크르크 대성당', 'Krk Cathedral', '크르크 교구의 성모 승천 대성당으로, 옛 로마 목욕탕 자리에 지었습니다.', 'The Cathedral of the Assumption, seat of the diocese of Krk, built over Roman baths.', 'Katedrala Uznesenja Blažene Djevice Marije Krk', 20, 30, n='미사 시간에는 관람을 삼가세요.|Avoid visiting during Mass.'),
          H('브르브니크', 'Vrbnik', '바다 위 50m 석회암 절벽에 선 중세 마을로, 지역 백포도주 주플라프카로 유명합니다.', 'A medieval village on a limestone cliff 50 m above the sea, known for its Žlahtina white wine.', 'Vrbnik', 60, 90, group=NEAR, b='no', n=FREE),
          H('바슈카 석판과 성 루치아 성당', 'Baška tablet & St. Lucy’s Church', '1100년쯤의 글라골 문자 석판이 1851년에 발견된 유라드보르의 성당으로, 지금은 복제본이 있습니다.', 'The church at Jurandvor where the Glagolitic Baška tablet of about 1100 was found in 1851; a replica is shown there.', 'Crkva sv. Lucije Jurandvor', 30, 45, group=NEAR, n=TIX),
      ],
      hubs=hubs([RJK.replace('크르크섬|on Krk', '섬 북쪽|north of the island')], bus="['Autobusni kolodvor Krk', '크르크 버스터미널', '리예카·자그레브행|buses to Rijeka and Zagreb']"),
      itinerary={'days': [['', 1, 2]], 'trips': [['브르브니크|Vrbnik', 3], ['바슈카|Baška', 4]]},
      season='6~9월 바다 수영 철, 봄·가을은 한적합니다.|June–September for swimming; quieter in spring and autumn.',
      stay=[('크르크 구시가', 'Krk old town', 'Krk', FIRST, '버스터미널과 항구가 걸어서 가깝습니다.|Bus station and harbour on foot.'),
            ('바슈카', 'Baška', 'Baška', '해변|Beaches', '섬 남쪽의 긴 자갈 해변 마을입니다.|A long pebble-beach village in the south of the island.')],
      routes=[R('rijeka', 'krk', 'bus', 85)],
      transit=dict(modes=['walk', 'bus', 'taxi'], ko='마을은 걸어서, 섬 안 마을들은 버스나 차로 다닙니다.', en='Walk the town; buses or a car for the rest of the island.')),
    C(id='rab', after='krk', ko='라브', en='Rab', native='Rab', lat=44.7569, lng=14.7600,
      blurb=['네 개의 종탑이 줄지어 선 중세 섬 마을로, 북쪽 로파르엔 모래 해변이 있습니다.',
             'A medieval island town with a row of four bell towers, and sandy beaches at Lopar in the north.'],
      highlights=[
          H('라브 구시가와 네 종탑', 'Rab old town & four bell towers', '좁은 반도 위에 성당 종탑 넷이 일렬로 솟은 구시가로, 바다에서 보는 모습이 유명합니다.', 'The old town on its narrow peninsula, with four church bell towers rising in a row—famous seen from the sea.', 'Rab old town', 60, 90, b='no', n=FREE),
          H('성모 마리아 성당과 큰 종탑', 'St. Mary’s Church & Great Bell Tower', '13세기에 지은 마을에서 가장 큰 성당으로, 옆의 큰 종탑에 올라 구시가를 내려다볼 수 있습니다.', 'The town’s largest church, built in the 13th century, with the great bell tower beside it to climb for views over the old town.', 'Veliki zvonik Rab', 30, 45, n='종탑은 유료이며 여름 위주로 엽니다.|The tower is ticketed and opens mainly in summer.'),
          H('콤르차르 공원', 'Komrčar Park', '구시가 옆 언덕의 소나무 숲 공원으로, 바닷가 산책로로 이어집니다.', 'A pine-forest park on the slope beside the old town, leading down to a seaside path.', 'Park Komrčar Rab', 30, 60, b='no', n=FREE),
          H('로파르 라이스카 해변', 'Lopar Paradise Beach', '섬 북쪽 로파르의 얕은 모래 해변으로, 아이와 함께 가기 좋습니다.', 'The shallow sandy beach at Lopar in the north of the island, good with children.', 'Rajska plaža Lopar', 120, 240, group=NEAR, b='no', n=FREE),
      ],
      hubs=hubs([RJK], bus="['Autobusni kolodvor Rab', '라브 버스터미널']", port="['Luka Rab', '라브 항구', '리예카행 쾌속선|catamaran to Rijeka']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['로파르|Lopar', 4]]},
      season='6~9월 바다 수영 철입니다.|June–September for swimming.',
      stay=[('라브 구시가', 'Rab old town', 'Rab', FIRST, '항구와 종탑이 걸어서 가깝습니다.|Harbour and bell towers on foot.'),
            ('로파르', 'Lopar', 'Lopar', '모래 해변|Sandy beaches', '모래 해변 바로 옆입니다.|Right by the sandy beaches.')],
      routes=[R('rijeka', 'rab', 'bus', 190, "n: '하루 1~2편 · 페리 포함|1–2 a day · includes the ferry'")],
      apps='',
      transit=dict(modes=['walk', 'bus', 'ferry'], ko='구시가는 걸어서, 로파르는 버스로 갑니다.', en='Walk the old town; bus to Lopar.')),
    C(id='omis', after='trogir', ko='오미시', en='Omiš', native='Omiš', lat=43.4447, lng=16.6889,
      blurb=['체티나강이 바다로 나가는 협곡 입구의 작은 마을로, 중세 해적의 근거지였던 요새 두 곳이 남아 있습니다.',
             'A small town at the mouth of the Cetina gorge, once a base of medieval pirates, with two fortresses above it.'],
      highlights=[
          H('미라벨라 요새', 'Mirabella Fortress', '구시가 바로 위의 13세기 요새(페오비차)로, 탑에서 강 입구와 바다가 보입니다.', 'The 13th-century fortress (Peovica) just above the old town, with views of the river mouth and the sea.', 'Tvrđava Mirabela Omiš', 30, 45, n='유료이며 여름 위주로 엽니다.|Ticketed; opens mainly in summer.'),
          H('포르티차 요새', 'Fortica (Starigrad) Fortress', '마을 위 높은 바위산 꼭대기의 15세기 요새로, 가파른 길을 1시간쯤 오릅니다.', 'The 15th-century fortress high on the rocky peak above town, about an hour’s steep climb.', 'Tvrđava Starigrad Fortica Omiš', 120, 150, n='유료입니다. 여름 한낮은 피하고 물을 챙기세요.|Ticketed; avoid midday in summer and bring water.'),
          H('체티나 협곡', 'Cetina Gorge', '마을 뒤 깎아지른 절벽 사이로 흐르는 강으로, 배 투어·래프팅·짚라인을 합니다.', 'The river running between sheer cliffs behind town, for boat trips, rafting and zip lines.', 'Cetina river canyon Omiš', 120, 240, n='배 투어와 래프팅은 여름 위주로 운영합니다.|Boat trips and rafting run mainly in summer.'),
          H('오미시 구시가', 'Omiš old town', '절벽 아래 좁은 골목과 작은 광장이 모인 구시가입니다.', 'The old town of narrow lanes and little squares beneath the cliffs.', 'Omiš old town', 30, 45, b='no', n=FREE),
      ],
      hubs=hubs([SP('버스로 약 1시간|About 1 hr by bus')], bus="['Autobusni kolodvor Omiš', '오미시 버스 정류장', '스플리트·마카르스카행|buses to Split and Makarska']"),
      itinerary={'days': [['', 4, 1, 3]], 'trips': [['포르티차 요새|Fortica', 2]]},
      season='5~9월에 강 투어가 다니고 바다 수영도 좋습니다.|May–September for river trips and swimming.',
      stay=[('스플리트에서 당일치기', 'Day trip from Split', 'Split', '당일치기|As a day trip', '버스로 약 30분입니다.|About 30 min by bus.'),
            ('구시가', 'Old town', 'Omiš', '조용한 저녁|Quiet evenings', '요새와 강이 걸어서 가깝습니다.|Fortresses and river on foot.')],
      routes=[R('split', 'omis', 'bus', 30)],
      transit=dict(modes=TOWN, ko='마을과 요새는 걸어서 다닙니다.', en='Walk the town and up to the fortresses.')),
    C(id='makarska', after='omis', ko='마카르스카', en='Makarska', native='Makarska', lat=43.2969, lng=17.0178,
      blurb=['비오코보 산 아래 자갈 해변이 이어지는 마카르스카 리비에라의 중심 마을로, 산 위엔 유리 바닥 전망대가 있습니다.',
             'The main town of the Makarska Riviera, with pebble beaches beneath Mount Biokovo and a glass-floored viewpoint up on the mountain.'],
      highlights=[
          H('비오코보 스카이워크', 'Biokovo Skywalk', '비오코보 자연공원 안 절벽에서 바다 쪽으로 튀어나온 유리 바닥 전망대입니다.', 'The glass-floored platform jutting out from a cliff in Biokovo Nature Park, over the coast.', 'Skywalk Biokovo', 180, 240, s='https://pp-biokovo.hr/', n='자연공원 입장료가 있고, 산길이 좁아 차나 투어로 갑니다.|Park entry fee; the narrow mountain road needs a car or a tour.'),
          H('마카르스카 리바와 카치치 광장', 'Riva & Kačić Square', '야자수가 늘어선 항구 산책로와 성 마르코 성당 앞 광장입니다.', 'The palm-lined harbour promenade and the square before St. Mark’s Church.', 'Kačićev trg Makarska', 30, 60, b='no', n=FREE),
          H('패류 박물관', 'Malacological Museum', '프란치스코회 수도원 안에 1963년 문을 연 전 세계 조개껍데기 모음입니다.', 'A collection of seashells from around the world, opened in 1963 in the Franciscan monastery.', 'Malakološki muzej Makarska', 30, 45, n=TIX),
          H('브렐라 푼타 라타 해변', 'Punta Rata, Brela', '바위섬과 소나무가 어우러진 브렐라의 자갈 해변입니다.', 'Brela’s pebble beach of pines and a little rock islet.', 'Punta Rata Brela', 120, 240, group=NEAR, b='no', n=FREE),
      ],
      hubs=hubs([SP('버스로 약 1시간 30분|About 1 hr 30 by bus')], bus="['Autobusni kolodvor Makarska', '마카르스카 버스터미널']", port="['Luka Makarska', '마카르스카 항구', '브라치 수마르틴행 카페리|car ferry to Sumartin, Brač']"),
      itinerary={'days': [['', 2, 3]], 'trips': [['비오코보 스카이워크|Biokovo Skywalk', 1], ['브렐라|Brela', 4]]},
      season='6~9월 바다 수영 철이고, 비오코보는 봄·가을이 덜 덥습니다.|June–September for swimming; Biokovo is cooler in spring and autumn.',
      stay=[('리바 주변', 'Around the Riva', 'Makarska', FIRST, '해변과 버스터미널이 걸어서 가깝습니다.|Beaches and bus station on foot.'),
            ('브렐라', 'Brela', 'Brela', '조용한 해변|Quieter beaches', '마카르스카에서 버스로 20분쯤입니다.|About 20 min by bus from Makarska.')],
      routes=[R('split', 'makarska', 'bus', 75)],
      transit=dict(modes=TOWN, ko='해변과 시내는 걸어서, 비오코보는 차나 투어로 갑니다.', en='Walk the town and beaches; Biokovo by car or tour.')),
    C(id='bol', after='hvar', ko='볼', en='Bol', native='Bol', lat=43.2617, lng=16.6553,
      blurb=['브라치섬 남쪽 바닷가 마을로, 바다로 뾰족하게 튀어나온 즐라트니 라트 해변이 가깝습니다. 스플리트에서 쾌속선으로 1시간쯤입니다.',
             'A harbour town on the south coast of Brač, near the pointed Zlatni Rat beach; about an hour from Split by catamaran.'],
      highlights=[
          H('즐라트니 라트', 'Zlatni Rat', '마을 서쪽 2km에 바람과 물결 따라 모양이 바뀌는 뾰족한 자갈 곶 해변으로, 윈드서핑 명소입니다.', 'A pointed pebble spit 2 km west of town whose tip shifts with wind and waves—a windsurfing hotspot.', 'Zlatni Rat', 120, 240, b='no', n=FREE),
          H('볼 도미니코회 수도원', 'Dominican Monastery, Bol', '마을 동쪽 곶의 15세기 수도원으로, 작은 박물관과 틴토레토 제단화가 있습니다.', 'The 15th-century monastery on the cape east of town, with a small museum and an altarpiece attributed to Tintoretto.', 'Dominikanski samostan Bol', 30, 45, n='박물관은 유료이며 여름 위주로 엽니다.|The museum is ticketed and opens mainly in summer.'),
          H('비도바 고라', 'Vidova Gora', '해발 약 778m로 아드리아해 섬 가운데 가장 높은 봉우리로, 즐라트니 라트와 흐바르섬이 내려다보입니다.', 'At about 778 m the highest peak on any Adriatic island, looking down on Zlatni Rat and Hvar.', 'Vidova gora', 120, 240, b='no', n='무료입니다. 걸어 오르면 2시간쯤 걸립니다.|Free; about 2 hours on foot.'),
          H('블라차 은수처', 'Blaca Hermitage', '1551년 글라골 수도사들이 절벽 아래 세운 은수처로, 걸어서만 갈 수 있습니다.', 'A hermitage founded in 1551 by Glagolitic monks beneath a cliff, reached only on foot.', 'Pustinja Blaca', 180, 240, group=NEAR, n='유료입니다. 운영 시간을 미리 확인하세요.|Ticketed; check opening times first.'),
      ],
      hubs=hubs([BWK, SP('쾌속선으로 약 1시간|About 1 hr by catamaran')], port="['Luka Bol', '볼 항구', '스플리트행 쾌속선|catamaran to Split']"),
      itinerary={'days': [['', 2, 1]], 'trips': [['비도바 고라|Vidova Gora', 3], ['블라차 은수처|Blaca Hermitage', 4]]},
      season='6~9월 해변 철, 바람 부는 오후는 윈드서핑에 좋습니다.|June–September for the beach; windy afternoons for windsurfing.',
      stay=[('볼 항구 주변', 'Around Bol harbour', 'Bol', FIRST, '선착장과 즐라트니 라트 산책로가 가깝습니다.|Near the pier and the promenade to Zlatni Rat.'),
            ('스플리트에서 당일치기', 'Day trip from Split', 'Split', '당일치기|As a day trip', '쾌속선으로 약 1시간입니다.|About 1 hr by catamaran.')],
      routes=[R('split', 'bol', 'ferry', 65, "n: '쾌속선|catamaran'")],
      apps='',
      transit=dict(modes=['walk', 'bus', 'ferry'], ko='마을과 해변은 걸어서 다닙니다.', en='Walk the town and to the beach.')),
    C(id='vis', after='bol', ko='비스', en='Vis', native='Vis', lat=43.0617, lng=16.1836,
      blurb=['기원전 4세기 그리스 식민 도시 이사에서 비롯된 먼 섬의 항구 마을로, 비셰보 푸른 동굴과 스티니바 만으로 가는 배가 출발합니다.',
             'A harbour town on a remote island that began as the Greek colony of Issa in the 4th century BC, starting point for boats to the Blue Cave and Stiniva cove.'],
      highlights=[
          H('비셰보 푸른 동굴', 'Blue Cave, Biševo', '비셰보섬의 바다 동굴로, 맑은 날 한낮에 물속으로 들어온 햇빛이 동굴 안을 푸르게 비춥니다.', 'A sea cave on Biševo where, around midday on sunny days, light through the water turns the cave blue.', 'Modra špilja Biševo', 240, 360, group=NEAR, n='유료이며 배 투어로만 갑니다. 파도가 높으면 들어가지 못합니다.|Ticketed and reached only by boat tour; closed in rough seas.'),
          H('스티니바 만', 'Stiniva Cove', '높은 바위 절벽 사이 좁은 입구 안쪽의 작은 자갈 해변으로, 자연 보호 구역입니다.', 'A tiny pebble beach behind a narrow gap in tall rock cliffs, a protected nature site.', 'Stiniva', 120, 180, group=NEAR, n='여름엔 입장 인원을 제한하거나 요금을 받기도 합니다.|Visitor numbers or fees may apply in summer.'),
          H('코미자', 'Komiža', '섬 서쪽의 어촌 마을로, 푸른 동굴행 배가 많이 출발합니다.', 'The fishing village on the west of the island, where many Blue Cave boats leave.', 'Komiža', 90, 120, group=NEAR, b='no', n=FREE),
          H('비스 항구와 이사 유적', 'Vis harbour & ancient Issa', '만을 따라 이어진 항구 마을로, 그리스 도시 이사의 유적과 고고학 전시가 있습니다.', 'The harbour town along its bay, with remains of Greek Issa and an archaeological collection.', 'Vis harbour', 60, 90, b='no', n=FREE),
      ],
      hubs=hubs([SP('배로 약 1시간 10분~2시간 20분|About 1 hr 10–2 hr 20 by boat')], port="['Luka Vis', '비스 항구', '스플리트행 카페리·쾌속선|car ferry and catamaran to Split']"),
      itinerary={'days': [['', 4]], 'trips': [['푸른 동굴과 스티니바|Blue Cave & Stiniva', 1, 2], ['코미자|Komiža', 3]]},
      season='6~9월에 배 투어가 다니고, 푸른 동굴은 맑은 날 정오 무렵이 가장 예쁩니다.|June–September for boat trips; the Blue Cave is best around noon on sunny days.',
      stay=[('비스 항구', 'Vis harbour', 'Vis', FIRST, '스플리트행 배가 출발합니다.|Ferries to Split leave from here.'),
            ('코미자', 'Komiža', 'Komiža', '푸른 동굴 가까이|Close to the Blue Cave', '푸른 동굴행 배가 많이 출발합니다.|Many Blue Cave boats leave from here.')],
      routes=[R('split', 'vis', 'ferry', 140, "n: '카페리 · 쾌속선은 약 1시간 10분|car ferry · catamaran about 70 min'")],
      apps='',
      transit=dict(modes=['walk', 'bus', 'ferry'], ko='항구 마을은 걸어서, 코미자는 버스로, 동굴은 배 투어로 갑니다.', en='Walk the harbour; bus to Komiža; boat tours to the caves.')),
    C(id='osijek', after='plitvice', ko='오시예크', en='Osijek', native='Osijek', lat=45.5550, lng=18.6955,
      blurb=['드라바 강가의 동부 크로아티아 중심 도시로, 18세기 합스부르크 별 모양 요새 안의 바로크 지구 트브르자가 있습니다.',
             'Eastern Croatia’s main city on the Drava, with Tvrđa, the Baroque quarter inside an 18th-century Habsburg star fort.'],
      highlights=[
          H('트브르자', 'Tvrđa', '드라바 강변의 합스부르크 별 모양 요새 안쪽으로, 크로아티아에서 가장 크고 잘 남은 바로크 건물군입니다.', 'Inside the Habsburg star fort on the Drava—Croatia’s largest and best-preserved ensemble of Baroque buildings.', 'Tvrđa Osijek', 60, 90, b='no', n=FREE),
          H('성 베드로·바오로 공동 주교좌 성당', 'Co-cathedral of St. Peter & St. Paul', '1898년에 지은 붉은 벽돌의 신고딕 성당으로, 94m 첨탑이 도시의 상징입니다.', 'The red-brick neo-Gothic church built in 1898, whose 94 m spire is the city’s landmark.', 'Konkatedrala sv. Petra i Pavla Osijek', 20, 30, n='미사 시간에는 관람을 삼가세요.|Avoid visiting during Mass.'),
          H('드라바 강변 산책로', 'Drava promenade', '도심과 트브르자를 잇는 강변 산책로와 보행자 다리입니다.', 'The riverside walk and footbridge linking the centre with Tvrđa.', 'Promenada Osijek', 45, 60, b='no', n=FREE),
          H('코파치키 리트 자연공원', 'Kopački Rit Nature Park', '드라바강과 도나우강이 만나는 곳 북서쪽의 넓은 습지로, 배와 나무 데크로 새를 봅니다.', 'A vast wetland north-west of where the Drava meets the Danube, explored by boat and boardwalk for birdwatching.', 'Park prirode Kopački rit', 180, 240, group=NEAR, s='https://pp-kopacki-rit.hr/', n='유료입니다. 차나 투어로 가는 편이 쉽습니다.|Ticketed; easiest by car or tour.'),
      ],
      hubs=hubs([OSI, Z('버스로 약 4시간|About 4 hrs by bus')], "['Osijek', '오시예크역']", bus="['Autobusni kolodvor Osijek', '오시예크 버스터미널']"),
      itinerary={'days': [['', 2, 3, 1]], 'trips': [['코파치키 리트|Kopački Rit', 4]]},
      season='봄·가을 철새 철에 코파치키 리트가 가장 좋습니다.|Spring and autumn migrations for Kopački Rit.',
      stay=[('시내 중심', 'City centre', 'Osijek', FIRST, '성당과 강변이 가깝고 트브르자까지 걸어서 갑니다.|Near the cathedral and river; walk to Tvrđa.'),
            ('트브르자', 'Tvrđa', 'Tvrđa Osijek', '옛 시가 분위기|Historic quarter', '요새 지구 안의 바·식당 사이입니다.|Among the bars and restaurants of the fortress quarter.')],
      routes=[R('zagreb', 'osijek', 'bus', 255)],
      transit=dict(modes=['walk', 'tram', 'bus', 'taxi'], ko='시내와 트브르자는 걸어서, 또는 트램으로 다닙니다.', en='Walk or take the tram between the centre and Tvrđa.')),
    C(id='vukovar', after='osijek', ko='부코바르', en='Vukovar', native='Vukovar', lat=45.3453, lng=19.0010,
      blurb=['도나우 강가의 바로크 도시로, 1991년 포위전으로 크로아티아 독립 전쟁의 상징이 되었습니다. 근처에 선사 시대 부치에돌 문화 유적이 있습니다.',
             'A Baroque town on the Danube that became the symbol of the Croatian War of Independence after the 1991 siege, near the prehistoric Vučedol site.'],
      highlights=[
          H('부코바르 급수탑', 'Vukovar Water Tower', '1968년에 지은 급수탑으로, 1991년 포위전의 포탄 자국을 남긴 채 기념관이 되어 꼭대기 전망대에 오를 수 있습니다.', 'The 1968 water tower, kept with the shell scars of the 1991 siege as a memorial, with a viewing deck on top.', 'Vukovarski vodotoranj', 45, 60, n=TIX),
          H('부치에돌 문화 박물관', 'Vučedol Culture Museum', '도나우 강가 유적지에 2015년 문을 연 박물관으로, 기원전 3000년쯤 부치에돌 문화와 비둘기 모양 토기를 보여 줍니다.', 'Opened in 2015 at the Danube-side site, on the Vučedol culture of around 3000 BC and its dove-shaped vessel.', 'Muzej vučedolske kulture', 90, 120, s='https://vucedol.hr/', n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on the official site.'),
          H('엘츠 성(시립 박물관)', 'Eltz Castle (City Museum)', '도나우 강가의 바로크 귀족 저택으로, 전쟁 뒤 복원해 시립 박물관이 되었습니다.', 'The Baroque manor on the Danube, restored after the war as the city museum.', 'Dvorac Eltz Vukovar', 60, 90, n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on the official site.'),
          H('부코바르 병원 기억의 장소', 'Place of Memory – Vukovar Hospital', '포위전 동안 부상자를 치료하던 병원 지하를 그대로 보여 주는 기념관입니다.', 'A memorial showing the hospital basements where the wounded were treated during the siege.', 'Mjesto sjećanja Vukovarska bolnica 1991', 45, 60, n='무료이며, 운영 시간을 미리 확인하세요.|Free; check opening hours first.'),
      ],
      hubs=hubs([OSI.replace('운항편 적음|few flights', '오시예크|Osijek'), Z('버스로 약 4시간 30분|About 4 hr 30 by bus')], "['Vukovar', '부코바르역', '열차 적음|few trains']", bus="['Autobusni kolodvor Vukovar', '부코바르 버스터미널']"),
      itinerary={'days': [['', 3, 4, 1], ['', 2]]},
      season='봄·가을이 걷기 좋습니다. 11월 18일엔 추모 행렬이 열립니다.|Spring and autumn for walking; a remembrance procession on 18 November.',
      stay=[('오시예크에서 당일치기', 'Day trip from Osijek', 'Osijek', '당일치기|As a day trip', '버스로 약 35분입니다.|About 35 min by bus.'),
            ('부코바르 시내', 'Vukovar centre', 'Vukovar', '조용한 저녁|Quiet evenings', '도나우 강변과 박물관이 걸어서 가깝습니다.|Danube and museums on foot.')],
      routes=[R('osijek', 'vukovar', 'bus', 35)],
      transit=dict(modes=TOWN, ko='시내는 걸어서, 부치에돌은 차나 택시로 갑니다.', en='Walk the town; car or taxi to Vučedol.')),
    C(id='cavtat', after='dubrovnik', ko='차브타트', en='Cavtat', native='Cavtat', lat=42.5815, lng=18.2180,
      blurb=['두브로브니크 남쪽의 작은 항구 마을로, 소나무 곶과 야자수 산책로가 있습니다. 두브로브니크 공항이 가깝습니다.',
             'A small harbour town south of Dubrovnik, with a pine-covered cape and a palm-lined promenade, close to Dubrovnik Airport.'],
      highlights=[
          H('라치치 가문 영묘', 'Račić Family Mausoleum', '언덕 위 묘지에 이반 메슈트로비치가 장식한 하얀 돌 영묘로, 마을과 바다가 내려다보입니다.', 'The white stone mausoleum decorated by Ivan Meštrović in the hilltop cemetery, overlooking town and sea.', 'Mauzolej obitelji Račić Cavtat', 30, 45, n='유료이며 여름 위주로 엽니다.|Ticketed; opens mainly in summer.'),
          H('항구 산책로와 라트 곶', 'Harbour promenade & Rat peninsula', '야자수 늘어선 항구와, 소나무 숲 곶을 한 바퀴 도는 바닷가 산책길입니다.', 'The palm-lined harbour and the seaside path round the pine-covered cape.', 'Rat peninsula Cavtat', 60, 90, b='no', n=FREE),
          H('블라호 부코바츠 생가', 'Vlaho Bukovac House', '크로아티아의 대표 화가 블라호 부코바츠(1855~1922)가 태어난 집으로, 그의 작품과 벽화를 보여 줍니다.', 'The birthplace of Vlaho Bukovac (1855–1922), Croatia’s leading painter, showing his work and murals.', 'Kuća Bukovac Cavtat', 30, 45, n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on the official site.'),
          H('소콜 성', 'Sokol Fortress', '콘나블레 지방 바위 위에 선 중세 요새로, 두브로브니크 공화국의 국경을 지켰습니다.', 'A medieval fortress on a rock in Konavle that guarded the border of the Dubrovnik Republic.', 'Sokol Grad Konavle', 60, 90, group=NEAR, n='유료입니다. 차나 투어로 갑니다.|Ticketed; reached by car or tour.'),
      ],
      hubs=hubs([DB('차로 약 10분|About 10 min by car')], bus="['Cavtat, autobusni kolodvor', '차브타트 버스 정류장', '두브로브니크행 10번|line 10 to Dubrovnik']", port="['Luka Cavtat', '차브타트 항구', '두브로브니크 구시가행 여름 배|summer boats to Dubrovnik old town']"),
      itinerary={'days': [['', 2, 1, 3]], 'trips': [['소콜 성|Sokol Fortress', 4]]},
      season='5~10월 바다 수영 철입니다.|May–October for swimming.',
      stay=[('항구 주변', 'Around the harbour', 'Cavtat', FIRST, '조용하고 공항이 가깝습니다.|Quiet and close to the airport.'),
            ('두브로브니크에서 당일치기', 'Day trip from Dubrovnik', 'Dubrovnik', '당일치기|As a day trip', '10번 버스로 약 30분이며, 여름엔 배도 다닙니다.|About 30 min on bus 10; boats in summer.')],
      routes=[R('dubrovnik', 'cavtat', 'bus', 30, "n: '리베르타스 10번|Libertas line 10'")],
      apps="      ta('libertas-app'),\n",
      transit=dict(modes=['walk', 'bus', 'ferry'], ko='마을은 걸어서 다닙니다.', en='Walk the town.')),
    C(id='mljet', after='korcula', ko='믈레트', en='Mljet', native='Mljet', lat=42.7840, lng=17.3740,
      blurb=['숲이 짙은 남부 달마티아의 섬으로, 서쪽은 바닷물 호수 두 개와 호수 속 섬의 수도원이 있는 국립공원입니다. 두브로브니크에서 쾌속선으로 1시간 30분쯤입니다.',
             'A densely wooded island in southern Dalmatia whose western end is a national park of two saltwater lakes and a monastery on an islet; about 90 minutes from Dubrovnik by catamaran.'],
      highlights=[
          H('믈레트 국립공원 호수', 'Mljet National Park lakes', '바다와 이어진 큰 호수(벨리코 예제로)와 작은 호수(말로 예제로)를 숲길과 자전거로 돕니다.', 'The big and small saltwater lakes (Veliko and Malo jezero), circled on forest paths or by bike.', 'Nacionalni park Mljet', 180, 300, s='https://np-mljet.hr/', n='국립공원 입장료가 있습니다.|National park ticket required.'),
          H('성모 마리아섬 수도원', 'St. Mary’s Island monastery', '큰 호수 가운데 작은 섬의 12세기 베네딕도회 수도원과 성당으로, 공원 배로 건너갑니다.', 'The 12th-century Benedictine monastery and church on the islet in the big lake, reached by park boat.', 'Otočić Sveta Marija Mljet', 60, 90, n='국립공원 표에 배가 포함됩니다.|The park boat is included in the ticket.'),
          H('폴라체 로마 궁전', 'Polače Roman palace', '폴라체 항구 마을에 남은 고대 로마 궁전의 높은 벽입니다.', 'The tall walls of an ancient Roman palace in the harbour village of Polače.', 'Polače Roman palace', 20, 30, b='no', n=FREE),
          H('오디세우스 동굴', 'Odysseus Cave', '섬 남쪽 해안 절벽 아래 바다 동굴로, 오디세우스 전설이 깃든 곳입니다. 헤엄쳐 들어갑니다.', 'A sea cave beneath the cliffs on the island’s south coast, tied to the Odysseus legend; swim in.', 'Odisejeva špilja Mljet', 90, 120, group=NEAR, b='no', n='무료이며, 내려가는 길이 가파르고 파도가 높으면 위험합니다.|Free; the path down is steep and it is unsafe in rough seas.'),
      ],
      hubs=hubs([DB('배로 약 1시간 30분|About 1 hr 30 by catamaran')], port="['Luka Pomena', '포메나 항구', '두브로브니크·코르출라행 쾌속선 · 계절 운항|catamarans to Dubrovnik and Korčula · seasonal']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['오디세우스 동굴|Odysseus Cave', 4]]},
      season='쾌속선이 다니는 4~10월에 가고, 6~9월은 호수 수영이 좋습니다.|Go April–October when the catamarans run; June–September for lake swimming.',
      stay=[('포메나·폴라체', 'Pomena / Polače', 'Pomena', FIRST, '국립공원 입구 마을로 아침 일찍 호수에 닿기 좋습니다.|Park-gate villages, handy for an early start on the lakes.'),
            ('두브로브니크에서 당일치기', 'Day trip from Dubrovnik', 'Dubrovnik', '당일치기|As a day trip', '쾌속선으로 약 1시간 30분이며 봄~가을에 다닙니다.|About 90 min by catamaran, spring to autumn.')],
      routes=[R('dubrovnik', 'mljet', 'ferry', 90, "n: '쾌속선 · 봄~가을 운항|catamaran · runs spring to autumn'")],
      apps='',
      transit=dict(modes=['walk', 'bus', 'bike', 'ferry'], ko='공원은 걷거나 자전거를 빌려 다닙니다.', en='Walk or rent a bike in the park.')),
]


class Jx:
    @staticmethod
    def dumps(o, **k):
        return json.dumps(o, **{**k, 'ensure_ascii': False})


if __name__ == '__main__':
    T.json = Jx
    T.CITIES = CITIES
    T.main()
