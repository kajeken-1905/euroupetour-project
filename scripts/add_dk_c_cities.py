#!/usr/bin/env python3
"""Denmark 2nd pass, new cities (2026-11-28, user picked all 16): Helsingør (Capital Region); Køge, Sorø, Møn
(Region Zealand); Kolding, Esbjerg & Fanø, Sønderborg, Svendborg, Ærøskøbing (Southern Denmark); Randers, Silkeborg,
Viborg, Ebeltoft (Central Denmark); Frederikshavn, Hirtshals, Thisted (North Denmark). Facts from Wikipedia and the
sites' own pages; train times are rounded usual DSB / Arriva / Nordjyske timings. Groups rebuilt afterwards into
the five official regions. Run once."""
import json
import add_daytrip_places3 as T

FREE = '무료입니다.|Free.'
DAY = ('근교 당일치기', 'Day trip')
NEAR = ('근교', 'Nearby')
FIRST = '처음 가는 여행에 추천|Best for a first visit'
SUMMER = '여름철 위주로 운영합니다.|Mainly in summer.'
RC = 'routes-central.ts'
R_AFTER = r"^  r\('aalborg', 'skagen', 'train', 120, .*\),\n"
APPS = "      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),\n      ta('dsb'),\n"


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
    return (RC, R_AFTER, f"  r('{a}', '{b}', '{mode}', {m}{extra}),\n")


def C(**k):
    d = dict(country='dk', hubs_file='hubs-central.ts', hubs_before='  // —— se ——\n', itin_file='itinerary-north.ts',
             itin_before='  budapest: {', visit_file='visit-nordic.ts', visit_after=r"^  'copenhagen-h1': v\(.*\),\n",
             stay_before='  copenhagen: [', transit_before='  copenhagen: {', places=None, daytrips=[], apps=APPS,
             group_title=None, after='copenhagen')
    d.update(k)
    return d


def hubs(air, rail=None, bus=None, port=None):
    s = f"    air: [{', '.join(air)}],\n" if air else ''
    if rail:
        s += f"    rail: [{rail}],\n"
    if bus:
        s += f"    bus: [{bus}],\n"
    if port:
        s += f"    port: [{port}],\n"
    return s


def CPH(n):
    return f"CPH('{n}')"


BLL = "['Billund (BLL)', '빌룬 공항 (BLL)', '{}']"
AAL = "['Aalborg (AAL)', '올보르 공항 (AAL)', '{}']"
AAR = "['Aarhus (AAR)', '오르후스 공항 (AAR)', '{}']"
TOWN = ['walk', 'bus', 'bike', 'taxi']

CITIES = [
    C(id='helsingor', ko='헬싱외르', en='Helsingør', native='Helsingør', lat=56.0361, lng=12.6136,
      blurb=['외레순 해협이 가장 좁아지는 곳의 항구 도시로, 햄릿의 무대 크론보르 성이 있습니다. 건너편 스웨덴 헬싱보리까지 배로 20분입니다.',
             'A harbour town at the narrowest point of the Øresund, home of Kronborg, Hamlet’s Elsinore; Helsingborg in Sweden is 20 minutes away by ferry.'],
      highlights=[
          H('크론보르 성', 'Kronborg Castle', '16세기 후반 르네상스 양식으로 다시 지은 세계유산 성으로, 셰익스피어 『햄릿』의 엘시노어로 알려졌습니다.', 'A World Heritage castle rebuilt in Renaissance style in the late 16th century, known as Elsinore in Shakespeare’s Hamlet.', 'Kronborg Slot', 90, 150),
          H('덴마크 해양 박물관', 'M/S Maritime Museum of Denmark', '옛 선박 수리 독 안을 파서 지은 박물관으로, 덴마크 바다 무역과 항해 역사를 보여 줍니다.', 'A museum built down inside an old dry dock, on Denmark’s seafaring and maritime trade.', 'M/S Museet for Søfart', 60, 90),
          H('카르멜 수도원과 성 마리아 교회', 'Carmelite Priory & St Mary’s Church', '중세 수도원 건물이 잘 남은 곳으로, 교회 안 천장 벽화가 아름답습니다.', 'One of the best-preserved medieval priories in the north, with a painted vaulted church.', 'Sankt Mariæ Kirke Helsingør', 30, 45, b='no'),
          H('헬싱외르 구시가', 'Helsingør old town', '자갈길과 알록달록한 상인 집들이 이어지는 골목으로, 성 올라프 대성당이 있습니다.', 'Cobbled lanes of colourful merchant houses, with St Olaf’s Cathedral.', 'Stengade Helsingør', 45, 60, b='no', n=FREE),
      ],
      hubs=hubs([CPH('기차로 약 1시간|About 1 hr by train')], "['Helsingør', '헬싱외르역']", port="['Helsingør', '헬싱외르 페리항', '헬싱보리(스웨덴)행 배 20분|20-min ferry to Helsingborg, Sweden']"),
      itinerary={'days': [['', 1, 2, 4, 3]]},
      season='5~9월이 좋고, 여름엔 크론보르 성에서 햄릿 공연이 열립니다.|May–September; Hamlet is staged at Kronborg in summer.',
      stay=[('역·구시가', 'Station & old town', 'Helsingør', FIRST, '역과 페리항, 성이 걸어서 닿습니다.|The station, ferry and castle on foot.'),
            ('코펜하겐에서 당일치기', 'Day trip from Copenhagen', 'Copenhagen', '당일치기|As a day trip', '해안 철도로 45분 남짓이라 다녀오기 좋습니다.|About 45 min on the coast line.')],
      routes=[R('copenhagen', 'helsingor', 'train', 45), R('helsingor', 'helsingborg', 'ferry', 20)],
      transit=dict(modes=TOWN, ko='시내와 성은 걸어서 다닙니다.', en='Walk the town and castle.')),
    C(id='koge', ko='쾨게', en='Køge', native='Køge', lat=55.4580, lng=12.1821,
      blurb=['코펜하겐 남쪽 항구 도시로, 광장 주변에 16세기 목조 골조 집들이 남아 있습니다. 근교에 백악 절벽 세계유산 스테운스 클린트가 있습니다.',
             'A harbour town south of Copenhagen with 16th-century half-timbered houses around its square; the chalk cliffs of Stevns Klint, a World Heritage Site, are nearby.'],
      highlights=[
          H('쾨게 광장과 구시가', 'Køge square & old town', '덴마크에서 손꼽히게 큰 광장 주변으로 옛 목조 골조 집과 상점이 이어집니다.', 'One of Denmark’s largest squares, ringed by old half-timbered houses and shops.', 'Køge Torv', 45, 60, b='no', n=FREE),
          H('쾨게 박물관', 'Køge Museum', '17세기 상인 집에 든 지역 박물관으로, 땅속에서 나온 은화 보물을 보여 줍니다.', 'A local museum in a 17th-century merchant house, with a hoard of silver coins found in the town.', 'Køge Museum', 45, 60),
          H('발뢰 성', 'Vallø Castle', '빨간 벽돌 성과 넓은 정원으로, 정원 산책은 누구나 할 수 있습니다.', 'A red-brick castle with large gardens open to walkers.', 'Vallø Slot', 45, 60, group=NEAR, b='no', n='정원은 무료입니다.|The gardens are free.'),
          H('스테운스 클린트', 'Stevns Klint', '공룡 멸종 시기의 지층이 드러난 백악 절벽으로, 세계유산입니다. 절벽 위 회이에루프 옛 교회가 아슬아슬하게 서 있습니다.', 'A World Heritage chalk cliff exposing the layer from the dinosaurs’ extinction, with the old Højerup church perched on its edge.', 'Stevns Klint', 90, 120, group=DAY, b='no', n=FREE),
      ],
      hubs=hubs([CPH('기차로 약 40분|About 40 min by train')], "['Køge', '쾨게역']", port="['Køge', '쾨게 항구', '보른홀름행 배|ferry to Bornholm']"),
      itinerary={'days': [['', 1, 2]], 'trips': [['발뢰 성|Vallø Castle', 3], ['스테운스 클린트|Stevns Klint', 4]]},
      season='5~9월이 좋고, 절벽은 맑은 날 가는 게 좋습니다.|May–September; visit the cliffs on a clear day.',
      stay=[('역·광장', 'Station & square', 'Køge', FIRST, '역과 광장, 항구가 걸어서 닿습니다.|The station, square and harbour on foot.'),
            ('코펜하겐에서 당일치기', 'Day trip from Copenhagen', 'Copenhagen', '당일치기|As a day trip', '기차로 40분 남짓입니다.|About 40 min by train.')],
      routes=[R('copenhagen', 'koge', 'train', 40)],
      transit=dict(modes=TOWN, ko='시내는 걸어서, 스테운스 클린트는 버스나 차로 갑니다.', en='Walk the town; reach Stevns Klint by bus or car.')),
    C(id='soro', ko='쇠뢰', en='Sorø', native='Sorø', lat=55.4319, lng=11.5552,
      blurb=['호숫가 숲에 둘러싸인 작은 학원 도시로, 12세기 수도원 교회에 중세 왕과 압살론 주교가 잠들어 있습니다. 근교엔 바이킹 원형 요새 트렐레보르가 있습니다.',
             'A small academy town in lakeside woods, whose 12th-century abbey church holds medieval kings and Bishop Absalon; the Viking ring fortress of Trelleborg is nearby.'],
      highlights=[
          H('쇠뢰 수도원 교회', 'Sorø Abbey Church', '12세기 벽돌 교회로, 코펜하겐을 세운 압살론 주교와 중세 왕들의 무덤이 있습니다.', 'A 12th-century brick church with the tombs of Bishop Absalon, founder of Copenhagen, and medieval kings.', 'Sorø Klosterkirke', 30, 45, b='no', n=FREE),
          H('쇠뢰 아카데미와 호수', 'Sorø Academy & lake', '오래된 학원 건물과 정원이 호숫가로 이어지는 산책길입니다.', 'Walks from the old academy buildings and grounds down to the lakeshore.', 'Sorø Akademi', 45, 60, b='no', n=FREE),
          H('트렐레보르 바이킹 요새', 'Trelleborg', '10세기 말에 쌓은 원형 바이킹 요새 터로, 세계유산 바이킹 원형 요새 중 하나입니다. 복원한 집과 박물관이 있습니다.', 'The site of a late-10th-century Viking ring fortress, one of the World Heritage Viking ring fortresses, with a reconstructed house and museum.', 'Trelleborg Slagelse', 60, 90, group=NEAR),
      ],
      hubs=hubs([CPH('기차로 약 1시간|About 1 hr by train')], "['Sorø', '쇠뢰역']"),
      itinerary={'days': [['', 1, 2]], 'trips': [['트렐레보르|Trelleborg', 3]]},
      season='5~9월 호숫가 산책이 좋습니다.|May–September for the lakeside walks.',
      stay=[('쇠뢰 시내', 'Sorø town', 'Sorø', FIRST, '교회와 호수가 걸어서 닿습니다. 역은 시내에서 버스로 몇 분입니다.|The church and lake on foot; the station is a few minutes by bus.')],
      routes=[R('copenhagen', 'soro', 'train', 55)],
      transit=dict(modes=TOWN, ko='시내는 걸어서, 트렐레보르는 버스나 차로 갑니다.', en='Walk the town; reach Trelleborg by bus or car.')),
    C(id='mon', ko='뫼엔섬', en='Møn', native='Møn', lat=54.9853, lng=12.2827,
      blurb=['셸란 남쪽의 섬으로, 바다로 떨어지는 하얀 백악 절벽 뫼엔스 클린트가 유명합니다. 중심 마을 스테게와 중세 벽화 교회들이 있고, 밤하늘 보호 구역으로도 지정됐습니다.',
             'An island south of Zealand famous for the white chalk cliffs of Møns Klint, with the main town of Stege, churches full of medieval frescoes and a dark-sky designation.'],
      highlights=[
          H('뫼엔스 클린트', 'Møns Klint', '높이 100m가 넘는 백악 절벽으로, 숲길과 계단을 따라 바닷가로 내려갑니다.', 'Chalk cliffs over 100 m high, reached down woodland paths and long staircases to the shore.', 'Møns Klint', 120, 180, b='no', n=FREE),
          H('지오센터 뫼엔스 클린트', 'GeoCenter Møns Klint', '절벽 위 자연사 체험관으로, 백악과 화석이 만들어진 과정을 보여 줍니다.', 'A natural-history centre above the cliffs on how the chalk and its fossils formed.', 'GeoCenter Møns Klint', 60, 90, n=SUMMER),
          H('엘멜룬데 교회', 'Elmelunde Church', '15세기 말~16세기 초에 그린 생생한 천장 벽화가 남은 시골 교회입니다.', 'A village church whose vaults are covered in vivid frescoes from around 1500.', 'Elmelunde Kirke', 20, 30, b='no', n=FREE),
          H('스테게 마을', 'Stege', '중세 성문 묄레포르텐이 남은 섬의 중심 마을입니다.', 'The island’s main town, with its medieval Mølleporten gate.', 'Mølleporten Stege', 30, 45, b='no', n=FREE),
      ],
      hubs=hubs([CPH('기차·버스로 약 2시간|About 2 hr by train and bus')], "['Vordingborg', '보르딩보르역', '스테게행 버스|buses to Stege']", "['Stege Busterminal', '스테게 버스터미널']"),
      itinerary={'days': [['', 4, 3], ['', 1, 2]]},
      season='5~9월이 좋고, 맑고 달 없는 밤엔 별 보기가 좋습니다.|May–September; clear, moonless nights for stargazing.',
      stay=[('스테게', 'Stege', 'Stege', FIRST, '섬 중심 마을로 버스와 상점이 모여 있습니다.|The island’s hub, with buses and shops.'),
            ('클린트 근처', 'Near the cliffs', 'Møns Klint', '자연 속에서|In nature', '절벽 근처 숙소와 캠핑장이 있습니다.|Lodges and campsites near the cliffs.')],
      routes=[R('copenhagen', 'mon', 'mixed', 120, "n: '보르딩보르에서 버스 환승|change to the bus at Vordingborg'")],
      transit=dict(modes=['bus', 'bike', 'taxi', 'walk'], ko='섬 안은 버스가 드물어 차나 자전거가 편합니다.', en='Buses are sparse on the island; a car or bike is easier.')),
    C(id='kolding', ko='콜딩', en='Kolding', native='Kolding', lat=55.4904, lng=9.4722,
      blurb=['남유틀란트의 피오르 끝 도시로, 1808년 불탄 왕궁 콜딩후스를 현대 건축으로 되살린 박물관이 있습니다. 디자인 미술관 트라폴트도 유명합니다.',
             'A fjord-head city in southern Jutland, where the royal castle of Koldinghus, burnt in 1808, has been revived with modern architecture as a museum; it is also known for the Trapholt design museum.'],
      highlights=[
          H('콜딩후스', 'Koldinghus', '1808년 화재로 폐허가 된 왕궁을 나무와 철로 덧대 고친 박물관으로, 탑 위에서 시내가 보입니다.', 'A royal castle ruined by fire in 1808 and restored with timber and steel as a museum, with views from the tower.', 'Koldinghus', 60, 90),
          H('트라폴트', 'Trapholt', '덴마크 현대 미술과 디자인 미술관으로, 아르네 야콥센의 작은 여름 집이 정원에 있습니다.', 'A museum of Danish modern art and design, with Arne Jacobsen’s small summer house in the garden.', 'Trapholt', 90, 120),
          H('지리 정원', 'Geographical Garden', '세계 여러 지역의 식물을 지역별로 심은 정원입니다.', 'A garden planted by region with plants from around the world.', 'Geografisk Have Kolding', 60, 90),
      ],
      hubs=hubs([BLL.format('버스로 약 1시간|About 1 hr by bus')], "['Kolding', '콜딩역']"),
      itinerary={'days': [['', 1, 3, 2]]},
      season='5~9월이 정원과 피오르 산책에 좋습니다.|May–September for the gardens and fjord walks.',
      stay=[('역·시내 중심', 'Station & centre', 'Kolding', FIRST, '역에서 콜딩후스까지 걸어서 10분 남짓입니다.|About 10 min on foot from the station to Koldinghus.')],
      routes=[R('copenhagen', 'kolding', 'train', 125), R('odense', 'kolding', 'train', 45)],
      transit=dict(modes=TOWN, ko='시내는 걸어서, 트라폴트는 버스로 갑니다.', en='Walk the centre; take the bus to Trapholt.')),
    C(id='esbjerg', ko='에스비에르·파뇌', en='Esbjerg & Fanø', native='Esbjerg', lat=55.4670, lng=8.4510,
      blurb=['덴마크 서해안의 항구 도시로, 바닷가에 하얀 거인 조각 네 개가 앉아 있습니다. 배로 12분 거리의 파뇌섬엔 넓은 해변과 초가지붕 마을이 있습니다.',
             'A port city on Denmark’s west coast, where four giant white figures sit by the sea; the island of Fanø, 12 minutes by ferry, has wide beaches and thatched villages.'],
      highlights=[
          H('바다를 만난 사람', 'Man Meets the Sea', '1995년 세운 높이 9m의 하얀 남자 조각 네 개가 바다를 바라보고 앉아 있습니다.', 'Four 9-metre white figures of seated men, set up in 1995 looking out to sea.', 'Mennesket ved Havet', 20, 30, b='no', n=FREE),
          H('어업·해양 박물관', 'Fisheries and Maritime Museum', '덴마크 서해안 어업 역사를 다루는 박물관으로, 물범 수조가 있습니다.', 'A museum of west-coast fishing history, with a seal pool.', 'Fiskeri- og Søfartsmuseet', 90, 120),
          H('파뇌섬', 'Fanø', '배로 12분, 넓은 모래 해변과 초가지붕 집이 모인 쇠네르회 마을이 있는 섬입니다.', 'An island 12 minutes away by ferry, with broad sand beaches and the thatched village of Sønderho.', 'Sønderho', 240, 360, group=DAY, b='no'),
      ],
      hubs=hubs([BLL.format('버스로 약 1시간|About 1 hr by bus')], "['Esbjerg', '에스비에르역']", port="['Esbjerg', '에스비에르 페리항', '파뇌행 배 12분|12-min ferry to Fanø']"),
      itinerary={'days': [['', 1, 2]], 'trips': [['파뇌섬|Fanø', 3]]},
      season='6~8월이 해변 시즌이고, 봄·가을엔 바덴해 철새가 모입니다.|June–August for beaches; spring and autumn for Wadden Sea birds.',
      stay=[('에스비에르 시내', 'Esbjerg centre', 'Esbjerg', FIRST, '역과 페리항이 가깝습니다.|Close to the station and ferry.'),
            ('파뇌 노르비', 'Nordby, Fanø', 'Nordby', '섬에서|On the island', '페리 선착장 마을로 해변까지 버스나 자전거로 갑니다.|The ferry village, with buses and bikes to the beach.')],
      routes=[R('copenhagen', 'esbjerg', 'train', 165), R('esbjerg', 'ribe', 'train', 35)],
      transit=dict(modes=TOWN + ['ferry'], ko='시내는 버스로, 파뇌는 배와 자전거로 다닙니다.', en='Buses in town; ferry and bike on Fanø.')),
    C(id='sonderborg', ko='쇤데르보르', en='Sønderborg', native='Sønderborg', lat=54.9091, lng=9.7922,
      blurb=['독일 국경 가까운 알스섬의 항구 도시로, 1864년 덴마크-프로이센 전쟁의 격전지 뒤뵐이 바로 옆에 있습니다.',
             'A harbour town on the island of Als near the German border, beside Dybbøl, the main battlefield of the 1864 war with Prussia.'],
      highlights=[
          H('쇤데르보르 성', 'Sønderborg Castle', '물가에 선 성으로, 남유틀란트 역사를 다루는 박물관이 들어 있습니다.', 'A waterside castle housing a museum of southern Jutland’s history.', 'Sønderborg Slot', 60, 90),
          H('뒤뵐 풍차와 역사 센터', 'Dybbøl Mill & History Centre', '1864년 전투가 벌어진 언덕의 풍차와 복원한 보루, 전시관입니다.', 'The windmill, reconstructed redoubts and exhibition on the hill fought over in 1864.', 'Dybbøl Banke', 60, 90),
          H('아우구스텐보르 궁전 정원', 'Augustenborg Palace park', '18세기 노란 궁전 앞에 펼쳐진 정원과 숲길입니다.', 'Gardens and woodland paths in front of an 18th-century yellow palace.', 'Augustenborg Slot', 45, 60, group=NEAR, b='no', n=FREE),
          H('그로스텐 궁전 정원', 'Gråsten Palace gardens', '왕실 여름 궁전의 정원으로, 왕실이 머물지 않을 때 열립니다.', 'The gardens of a royal summer palace, open when the royal family is away.', 'Gråsten Slotshave', 45, 60, group=NEAR, b='no', n='무료이며, 왕실이 머물 때는 닫습니다.|Free; closed while the royal family is in residence.'),
      ],
      hubs=hubs([CPH('기차로 약 3시간 20분|About 3 hr 20 min by train')], "['Sønderborg', '쇤데르보르역']"),
      itinerary={'days': [['', 1, 2]], 'trips': [['아우구스텐보르와 그로스텐|Augustenborg & Gråsten', 3, 4]]},
      season='5~9월이 좋고, 4월 18일 무렵엔 뒤뵐 전투 기념행사가 열립니다.|May–September; the Dybbøl battle is commemorated around 18 April.',
      stay=[('항구·시내 중심', 'Harbour & centre', 'Sønderborg', FIRST, '성과 항구 산책로가 가깝습니다.|Near the castle and harbour promenade.')],
      routes=[R('copenhagen', 'sonderborg', 'train', 200), R('kolding', 'sonderborg', 'train', 75)],
      transit=dict(modes=TOWN, ko='시내와 뒤뵐은 걸어서나 버스로 갑니다.', en='Walk or bus around town and to Dybbøl.')),
    C(id='svendborg', ko='스벤보르', en='Svendborg', native='Svendborg', lat=55.0598, lng=10.6068,
      blurb=['남퓐 섬들 사이의 항구 도시로, 타싱에섬과 애뢰섬으로 가는 배가 이곳에서 떠납니다. 다리 건너엔 17세기 성 발데마르 성이 있습니다.',
             'A harbour town among the South Funen islands, where boats leave for Tåsinge and Ærø; across the bridge stands the 17th-century Valdemars Castle.'],
      highlights=[
          H('스벤보르 항구와 구시가', 'Svendborg harbour & old town', '옛 범선이 정박한 항구와 언덕 위 골목길입니다.', 'A harbour of moored old sailing ships and the lanes rising above it.', 'Svendborg Havn', 45, 60, b='no', n=FREE),
          H('발데마르 성', 'Valdemars Castle', '크리스티안 4세가 아들을 위해 1640년대에 지은 바닷가 성으로, 저택 안과 정원을 둘러봅니다.', 'A seaside mansion built in the 1640s by Christian IV for his son, with rooms and gardens to visit.', 'Valdemars Slot', 60, 90, group=NEAR, n=SUMMER),
          H('트로엔세 마을', 'Troense', '타싱에섬의 초가지붕 선장 집들이 늘어선 바닷가 마을입니다.', 'A seaside village on Tåsinge lined with thatched sea captains’ houses.', 'Troense', 45, 60, group=NEAR, b='no', n=FREE),
      ],
      hubs=hubs([BLL.format('기차·버스로 약 2시간 30분|About 2 hr 30 min by train and bus')], "['Svendborg', '스벤보르역', '오덴세행|to Odense']", port="['Svendborg', '스벤보르 페리항', '애뢰스쾨빙행 배|ferry to Ærøskøbing']"),
      itinerary={'days': [['', 1]], 'trips': [['타싱에섬|Tåsinge', 2, 3]]},
      season='5~9월이 섬과 바다 여행 시즌입니다.|May–September for the islands and the sea.',
      stay=[('항구·역', 'Harbour & station', 'Svendborg', FIRST, '역과 페리항이 붙어 있어 섬 여행 거점으로 좋습니다.|The station and ferry are side by side, a good base for the islands.')],
      routes=[R('odense', 'svendborg', 'train', 60)],
      transit=dict(modes=TOWN + ['ferry'], ko='시내는 걸어서, 타싱에섬은 버스나 자전거로 다리를 건넙니다.', en='Walk the town; cross to Tåsinge by bus or bike.')),
    C(id='aeroskobing', ko='애뢰스쾨빙', en='Ærøskøbing', native='Ærøskøbing', lat=54.8886, lng=10.4114,
      blurb=['애뢰섬의 작은 항구 마을로, 18세기 상인 집과 자갈길이 거의 그대로 남아 있습니다. 바닷가엔 알록달록한 해수욕 오두막이 줄지어 있습니다.',
             'A small harbour town on the island of Ærø whose 18th-century merchant houses and cobbled lanes survive almost intact; colourful bathing huts line the shore.'],
      highlights=[
          H('애뢰스쾨빙 구시가', 'Ærøskøbing old town', '18세기 상인 집과 자갈길이 이어지는 동화 같은 골목입니다.', 'Storybook lanes of cobbles and 18th-century merchant houses.', 'Ærøskøbing', 60, 90, b='no', n=FREE),
          H('플라스케 페테르 컬렉션', 'Bottle Peter Museum', '배를 탔던 페테르 야콥센이 만든 병 속 배 모형 수백 점을 보여 주는 박물관입니다.', 'A museum of hundreds of ships in bottles made by the sailor Peter Jacobsen.', 'Flaske-Peters Samling', 30, 45),
          H('해수욕 오두막', 'Bathing huts', '마을 바닷가에 늘어선 알록달록한 작은 오두막들입니다.', 'Rows of small, brightly painted huts on the town’s shore.', 'Vesterstrand Ærøskøbing', 20, 30, b='no', n=FREE),
          H('마르스탈 해양 박물관', 'Marstal Maritime Museum', '범선 항구 마을 마르스탈의 해양 박물관으로, 배 모형과 선원 이야기가 가득합니다.', 'The maritime museum of the sailing-ship town of Marstal, full of models and sailors’ stories.', 'Marstal Søfartsmuseum', 60, 90, group=NEAR),
      ],
      hubs=hubs(None, port="['Ærøskøbing', '애뢰스쾨빙 페리항', '스벤보르행 배 약 1시간 15분|about 1 hr 15 min ferry to Svendborg']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['마르스탈|Marstal', 4]]},
      season='5~9월이 좋습니다. 섬 안 버스는 무료입니다.|May–September; the island buses are free.',
      stay=[('애뢰스쾨빙 마을', 'Ærøskøbing town', 'Ærøskøbing', FIRST, '페리항과 구시가가 걸어서 닿습니다.|The ferry and old town on foot.')],
      routes=[R('svendborg', 'aeroskobing', 'ferry', 75)],
      transit=dict(modes=['walk', 'bus', 'bike', 'ferry'], ko='마을은 걸어서, 섬 안은 무료 버스나 자전거로 다닙니다.', en='Walk the town; use the free island buses or a bike.')),
    C(id='randers', ko='라네르스', en='Randers', native='Randers', lat=56.4607, lng=10.0364,
      blurb=['구덴강 하구의 도시로, 커다란 돔 세 개 안에 열대 우림을 꾸민 동물원 라네르스 레인스코우가 유명합니다.',
             'A city at the mouth of the Gudenå river, known for Randers Regnskov, a zoo of tropical rainforest under three huge domes.'],
      highlights=[
          H('라네르스 레인스코우', 'Randers Regnskov', '남아메리카·아프리카·아시아 우림을 돔 세 개에 꾸민 열대 동물원입니다.', 'A tropical zoo recreating the rainforests of South America, Africa and Asia under three domes.', 'Randers Regnskov', 120, 180),
          H('라네르스 구시가', 'Randers old town', '중세 거리와 성 모르텐 교회 주변의 오래된 상인 집들입니다.', 'Medieval streets and old merchant houses around St Morten’s Church.', 'Sankt Mortens Kirke Randers', 45, 60, b='no', n=FREE),
          H('멤피스 맨션', 'Memphis Mansion', '엘비스 프레슬리의 그레이스랜드를 본떠 지은 박물관 겸 식당입니다.', 'A museum and diner built as a replica of Elvis Presley’s Graceland.', 'Memphis Mansion Randers', 45, 60),
      ],
      hubs=hubs([AAR.format('버스로 약 35분|About 35 min by bus')], "['Randers', '라네르스역']"),
      itinerary={'days': [['', 1, 2, 3]]},
      season='레인스코우는 사계절 따뜻해 겨울에도 좋습니다.|The rainforest domes are warm year-round, good even in winter.',
      stay=[('역·시내 중심', 'Station & centre', 'Randers', FIRST, '레인스코우와 구시가가 걸어서 닿습니다.|The rainforest and old town on foot.'),
            ('오르후스에서 당일치기', 'Day trip from Aarhus', 'Aarhus', '당일치기|As a day trip', '기차로 30분 남짓입니다.|About 30 min by train.')],
      routes=[R('aarhus', 'randers', 'train', 35)],
      transit=dict(modes=TOWN, ko='시내는 걸어서 다닙니다.', en='Walk the town.')),
    C(id='silkeborg', ko='실케보르', en='Silkeborg', native='Silkeborg', lat=56.1697, lng=9.5451,
      blurb=['유틀란트 호수 지방의 중심 도시로, 약 2,400년 전 늪에서 잠든 톨룬 맨을 볼 수 있습니다. 여름엔 1861년 외륜선을 타고 힘멜비에르게트 언덕까지 갑니다.',
             'The hub of Jutland’s lake district, where you can see the Tollund Man, preserved in a bog for some 2,400 years; in summer a paddle steamer from 1861 sails to Himmelbjerget.'],
      highlights=[
          H('실케보르 박물관과 톨룬 맨', 'Museum Silkeborg & Tollund Man', '약 2,400년 전 늪에 묻혀 얼굴까지 그대로 남은 톨룬 맨을 전시합니다.', 'Home of the Tollund Man, preserved in a bog for some 2,400 years, face and all.', 'Museum Silkeborg', 60, 90),
          H('요른 미술관', 'Museum Jorn', '덴마크 화가 아스게르 요른과 코브라 그룹의 작품을 모은 미술관입니다.', 'A museum of the Danish painter Asger Jorn and the CoBrA group.', 'Museum Jorn', 60, 90),
          H('힘멜비에르게트', 'Himmelbjerget', '호숫가 언덕 위 전망탑으로, 여름엔 외륜선 히엘렌을 타고 갑니다.', 'A lakeside hill crowned by a lookout tower, reached in summer by the paddle steamer Hjejlen.', 'Himmelbjerget', 120, 180, group=NEAR, b='no', n='언덕은 무료이고, 배는 여름에만 다닙니다.|The hill is free; the steamer sails only in summer.'),
      ],
      hubs=hubs([AAR.format('버스로 약 1시간|About 1 hr by bus'), BLL.format('버스로 약 1시간|About 1 hr by bus')], "['Silkeborg', '실케보르역']"),
      itinerary={'days': [['', 1, 2]], 'trips': [['힘멜비에르게트|Himmelbjerget', 3]]},
      season='6~8월이 호수와 배 시즌입니다.|June–August for the lakes and boats.',
      stay=[('시내 중심', 'Town centre', 'Silkeborg', FIRST, '박물관과 선착장이 걸어서 닿습니다.|The museums and boat pier on foot.'),
            ('오르후스에서 당일치기', 'Day trip from Aarhus', 'Aarhus', '당일치기|As a day trip', '기차로 50분 남짓입니다.|About 50 min by train.')],
      routes=[R('aarhus', 'silkeborg', 'train', 50)],
      transit=dict(modes=TOWN + ['ferry'], ko='시내는 걸어서, 힘멜비에르게트는 여름 배나 버스로 갑니다.', en='Walk the town; reach Himmelbjerget by summer boat or bus.')),
    C(id='viborg', ko='비보르', en='Viborg', native='Viborg', lat=56.4532, lng=9.4020,
      blurb=['중세 덴마크 왕을 뽑던 유틀란트의 옛 중심 도시로, 쌍탑 대성당 안이 화가 요아킴 스코우고르의 벽화로 가득합니다.',
             'Jutland’s old capital, where medieval Danish kings were acclaimed; its twin-towered cathedral is covered inside with Joakim Skovgaard’s paintings.'],
      highlights=[
          H('비보르 대성당', 'Viborg Cathedral', '쌍탑 대성당으로, 1900년대 초 요아킴 스코우고르가 그린 성경 벽화가 안을 덮고 있습니다.', 'A twin-towered cathedral whose interior is covered in biblical murals painted by Joakim Skovgaard in the early 1900s.', 'Viborg Domkirke', 45, 60),
          H('스코우고르 미술관', 'Skovgaard Museum', '대성당 옆 옛 시청에 든 미술관으로, 스코우고르 집안 화가들의 작품을 보여 줍니다.', 'A museum in the old town hall by the cathedral, showing the Skovgaard family of painters.', 'Skovgaard Museet', 45, 60),
          H('비보르 구시가와 호수', 'Viborg old town & lakes', '대성당 주변 옛 골목과 시내 옆 두 호수의 산책길입니다.', 'Old lanes around the cathedral and walks by the two lakes beside town.', 'Viborg Søndersø', 60, 90, b='no', n=FREE),
      ],
      hubs=hubs([AAR.format('기차·버스로 약 1시간 30분|About 1 hr 30 min by train and bus'), BLL.format('버스로 약 1시간 30분|About 1 hr 30 min by bus')], "['Viborg', '비보르역']"),
      itinerary={'days': [['', 1, 2, 3]]},
      season='5~9월 호숫가 산책이 좋습니다.|May–September for the lakeside walks.',
      stay=[('대성당 주변', 'Around the cathedral', 'Viborg', FIRST, '구시가와 미술관이 걸어서 닿습니다.|The old town and museum on foot.')],
      routes=[R('aarhus', 'viborg', 'train', 70)],
      transit=dict(modes=TOWN, ko='시내는 걸어서 다닙니다.', en='Walk the town.')),
    C(id='ebeltoft', ko='에벨토프트', en='Ebeltoft', native='Ebeltoft', lat=56.1944, lng=10.6800,
      blurb=['몰스 반도의 작은 항구 마을로, 1860년 진수한 목조 군함 프레가튼 윌란이 정박해 있습니다. 근교 몰스 비에르게 국립공원의 언덕길도 좋습니다.',
             'A small harbour town on the Mols peninsula, home to the wooden frigate Jylland, launched in 1860; the hills of Mols Bjerge National Park are close by.'],
      highlights=[
          H('프레가튼 윌란', 'Frigate Jylland', '1860년 진수한 목조 군함으로, 남아 있는 가장 긴 목조 배 중 하나입니다. 갑판과 선실을 둘러봅니다.', 'A wooden warship launched in 1860, one of the longest wooden ships still in existence; explore its decks and cabins.', 'Fregatten Jylland', 90, 120),
          H('에벨토프트 유리 미술관', 'Glass Museum Ebeltoft', '현대 유리 공예 작품을 모은 미술관으로, 유리 불기 시연도 봅니다.', 'A museum of contemporary glass art, with glass-blowing demonstrations.', 'Glasmuseet Ebeltoft', 60, 90),
          H('옛 시청', 'Old Town Hall', '1789년에 지은 작은 목조 골조 시청으로, 자갈길 구시가 한가운데 있습니다.', 'A tiny half-timbered town hall of 1789 in the middle of the cobbled old town.', 'Det Gamle Rådhus Ebeltoft', 20, 30),
          H('몰스 비에르게 국립공원', 'Mols Bjerge National Park', '빙하가 만든 언덕과 히스 들판을 걷는 국립공원입니다.', 'A national park of glacial hills and heath for walking.', 'Mols Bjerge', 120, 180, group=NEAR, b='no', n=FREE),
      ],
      hubs=hubs([AAR.format('차로 약 30분|About 30 min by car')], bus="['Ebeltoft Busstation', '에벨토프트 버스 정류장', '오르후스행|to Aarhus']"),
      itinerary={'days': [['', 1, 3, 2]], 'trips': [['몰스 비에르게|Mols Bjerge', 4]]},
      season='5~9월이 해변과 언덕길에 좋습니다.|May–September for beaches and hill walks.',
      stay=[('구시가·항구', 'Old town & harbour', 'Ebeltoft', FIRST, '군함과 미술관, 구시가가 걸어서 닿습니다.|The frigate, museum and old town on foot.')],
      routes=[R('aarhus', 'ebeltoft', 'bus', 75)],
      transit=dict(modes=TOWN, ko='마을은 걸어서, 국립공원은 차나 자전거로 갑니다.', en='Walk the town; reach the national park by car or bike.')),
    C(id='frederikshavn', ko='프레데릭스하운', en='Frederikshavn', native='Frederikshavn', lat=57.4407, lng=10.5366,
      blurb=['유틀란트 북동쪽 항구 도시로, 스웨덴 예테보리와 노르웨이 오슬로행 배가 떠납니다. 스카겐 가는 기차의 환승역이기도 합니다.',
             'A port on Jutland’s north-east coast with ferries to Gothenburg and Oslo, and the change point for trains to Skagen.'],
      highlights=[
          H('방스보 요새', 'Bangsbo Fort', '제2차 세계대전 때 독일군이 쌓은 해안 포대와 벙커가 숲속에 남아 있습니다.', 'German coastal guns and bunkers from the Second World War, preserved in the woods.', 'Bangsbo Fort', 60, 90),
          H('방스보 박물관', 'Bangsbo Museum', '옛 장원에 든 박물관으로, 바이킹 시대 배와 항구 역사를 보여 줍니다.', 'A museum on an old manor estate, with a Viking-age ship and the town’s harbour history.', 'Bangsbo Museum', 60, 90),
          H('팔메스트란덴', 'Palmestranden', '여름이면 야자나무 화분을 늘어놓는 시내 가까운 해변입니다.', 'A beach near town where potted palm trees line the sand in summer.', 'Palmestranden', 45, 60, b='no', n=FREE),
          H('레쇠섬', 'Læsø', '배로 1시간 30분, 해초 지붕 집과 소금 끓이는 곳이 있는 조용한 섬입니다.', 'A quiet island 90 minutes away by ferry, with seaweed-thatched houses and salt works.', 'Læsø', 360, 480, group=DAY, b='no'),
      ],
      hubs=hubs([AAL.format('기차로 약 1시간|About 1 hr by train')], "['Frederikshavn', '프레데릭스하운역', '스카겐행 환승|change for Skagen']",
                port="['Frederikshavn', '프레데릭스하운 페리항', '예테보리·오슬로·레쇠행 배|ferries to Gothenburg, Oslo and Læsø']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['레쇠섬|Læsø', 4]]},
      season='6~8월이 해변과 섬 시즌입니다.|June–August for beaches and the island.',
      stay=[('역·항구', 'Station & harbour', 'Frederikshavn', FIRST, '역과 페리항이 붙어 있습니다.|The station and ferry terminal sit side by side.')],
      routes=[R('aalborg', 'frederikshavn', 'train', 65), R('frederikshavn', 'gothenburg', 'ferry', 210)],
      transit=dict(modes=TOWN + ['ferry'], ko='시내는 걸어서, 방스보는 버스나 자전거로 갑니다.', en='Walk the town; reach Bangsbo by bus or bike.')),
    C(id='hirtshals', ko='히르트스할스', en='Hirtshals', native='Hirtshals', lat=57.5880, lng=9.9590,
      blurb=['북해를 마주한 어항으로, 노르웨이행 배가 떠납니다. 큰 수족관과 등대, 근교 모래언덕 위로 옮겨 놓은 루비에르 크누데 등대가 볼거리입니다.',
             'A North Sea fishing port with ferries to Norway; sights include a large aquarium, the lighthouse and, nearby, the Rubjerg Knude lighthouse moved across a shifting dune.'],
      highlights=[
          H('북해 해양관', 'North Sea Oceanarium', '북해 물고기를 보여 주는 대형 수조가 있는 수족관으로, 물범 먹이 주기도 봅니다.', 'An aquarium with a huge North Sea tank, plus seal feeding.', 'Nordsøen Oceanarium', 120, 180),
          H('히르트스할스 등대', 'Hirtshals Lighthouse', '1863년 세운 등대로, 올라가면 항구와 바다가 내려다보입니다.', 'A lighthouse of 1863 with views over the port and sea from the top.', 'Hirtshals Fyr', 30, 45, n=SUMMER),
          H('루비에르 크누데 등대', 'Rubjerg Knude Lighthouse', '모래언덕이 무너져 내리자 2019년 통째로 안쪽으로 옮긴 등대로, 모래언덕 위에 홀로 서 있습니다.', 'A lighthouse moved inland in one piece in 2019 as the eroding dune threatened it, now standing alone on the sand.', 'Rubjerg Knude Fyr', 60, 90, group=NEAR, b='no', n=FREE),
      ],
      hubs=hubs([AAL.format('기차로 약 1시간 15분|About 1 hr 15 min by train')], "['Hirtshals', '히르트스할스역', '예링 환승|change at Hjørring']",
                port="['Hirtshals', '히르트스할스 페리항', '노르웨이행 배|ferries to Norway']"),
      itinerary={'days': [['', 1, 2]], 'trips': [['루비에르 크누데|Rubjerg Knude', 3]]},
      season='6~8월이 좋고, 바닷바람이 세니 겉옷을 챙기세요.|June–August; bring a windproof layer.',
      stay=[('항구 주변', 'Harbour area', 'Hirtshals', FIRST, '역과 페리항, 수족관이 가깝습니다.|Near the station, ferry and aquarium.')],
      routes=[R('aalborg', 'hirtshals', 'train', 75, "n: '예링 환승|change at Hjørring'"), R('hirtshals', 'kristiansand', 'ferry', 135)],
      transit=dict(modes=TOWN, ko='시내는 걸어서, 루비에르 크누데는 차나 버스로 갑니다.', en='Walk the town; reach Rubjerg Knude by car or bus.')),
    C(id='thisted', ko='티스테드(티)', en='Thisted (Thy)', native='Thisted', lat=56.9558, lng=8.6945,
      blurb=['유틀란트 북서쪽 티 지방의 중심 도시로, 덴마크 첫 국립공원 티와 서핑 마을 클리트묄레르가 가깝습니다.',
             'The main town of Thy in north-west Jutland, close to Denmark’s first national park and the surf village of Klitmøller.'],
      highlights=[
          H('티 국립공원', 'Thy National Park', '2008년 덴마크 첫 국립공원으로 지정된 모래언덕과 히스, 호수가 이어지는 해안입니다.', 'Denmark’s first national park, designated in 2008: a coast of dunes, heath and lakes.', 'Nationalpark Thy', 120, 240, group=NEAR, b='no', n=FREE),
          H('클리트묄레르', 'Klitmøller', '‘콜드 하와이’라 불리는 서핑 마을로, 북해 파도를 타는 사람들이 모입니다.', 'The surf village nicknamed ‘Cold Hawaii’, where surfers ride the North Sea waves.', 'Klitmøller', 60, 90, group=NEAR, b='no', n=FREE),
          H('한스트홀름 벙커 박물관', 'Bunker Museum Hanstholm', '제2차 세계대전 때 독일군이 세운 거대한 해안 포대와 벙커 박물관입니다.', 'A museum in the huge German coastal battery and bunkers from the Second World War.', 'MuseumsCenter Hanstholm', 90, 120, group=NEAR),
          H('뇌레 보루프외르', 'Nørre Vorupør', '어선을 해변으로 끌어올리는 바닷가 마을로, 작은 수족관이 있습니다.', 'A seaside village where fishing boats are hauled up on the beach, with a small aquarium.', 'Nørre Vorupør', 45, 60, group=NEAR, b='no', n=FREE),
      ],
      hubs=hubs([AAL.format('버스로 약 2시간|About 2 hr by bus')], "['Thisted', '티스테드역', '스트루에르행|to Struer']"),
      itinerary={'days': [['', 2, 3], ['', 1, 4]]},
      season='6~8월이 해변 시즌이고, 서핑은 가을 파도가 좋습니다.|June–August for beaches; autumn brings the best surf.',
      stay=[('티스테드 시내', 'Thisted town', 'Thisted', FIRST, '역과 상점이 모인 지역 중심지입니다.|The area’s hub, with the station and shops.'),
            ('클리트묄레르', 'Klitmøller', 'Klitmøller', '바닷가에서|By the sea', '서핑과 해변이 바로 앞입니다.|Surf and beach on the doorstep.')],
      routes=[R('aarhus', 'thisted', 'train', 165, "n: '스트루에르 환승|change at Struer'")],
      transit=dict(modes=['bus', 'bike', 'taxi', 'walk'], ko='해안 마을은 버스가 드물어 차나 자전거가 편합니다.', en='Buses to the coast are sparse; a car or bike is easier.')),
]


class Jx:
    @staticmethod
    def dumps(o, **k):
        return json.dumps(o, **{**k, 'ensure_ascii': False})


if __name__ == '__main__':
    T.json = Jx
    T.CITIES = CITIES
    T.main()
