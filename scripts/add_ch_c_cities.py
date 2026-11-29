#!/usr/bin/env python3
"""Switzerland 2nd pass, new cities (2026-11-29, user picked all 16): Thun, Brienz (Bern); Engelberg (Obwalden);
Solothurn; Schaffhausen, Stein am Rhein (Schaffhausen); Appenzell (Appenzell Innerrhoden); Davos (Graubünden);
Fribourg, Murten (Fribourg); Neuchâtel; Vevey (Vaud); Sion, Saas-Fee, Leukerbad (Valais); Andermatt (Uri).
Facts from Wikipedia and the sights' own pages. Rail/bus times from the SBB timetable via transport.opendata.ch
(weekday morning, 2 December 2026, fastest usual connection, rounded). Groups rebuilt afterwards into the official
cantons. Run once."""
import json
import add_daytrip_places3 as T

FREE = '무료입니다.|Free.'
NEAR = ('근교', 'Nearby')
FIRST = '처음 가는 여행에 추천|Best for a first visit'
LIFT = '케이블카·산악열차는 계절 운행이고 날씨에 따라 운휴하니 당일 운행 여부를 확인하세요.|Lifts and mountain trains are seasonal and weather-dependent—check on the day.'
SBB = "      ta('sbb'),\n"
RW = 'routes-west.ts'
R_AFTER = r"^  r\('st-gallen', 'chur', 'train', 83\),\n"
BRN = "['Bern (BRN)', '베른 공항 (BRN)', '운항편 적음|few flights']"
BSL = "['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '유로에어포트 바젤 (BSL)', '바젤|Basel']"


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
    return (RW, R_AFTER, f"  r('{a}', '{b}', '{mode}', {m}{extra}),\n")


def C(**k):
    d = dict(country='ch', hubs_file='hubs-west.ts', hubs_before='  vaduz: {\n', itin_file='itinerary-central.ts',
             itin_before='  stuttgart: {', visit_file='visit-ch.ts', visit_after=r"^  'chur-h6': v\(.*\),\n",
             stay_before='  montserrat: [', transit_before='  vienna: {', places=None, daytrips=[], apps=SBB,
             group_title=None)
    d.update(k)
    return d


def hubs(air, rail=None, bus=None, port=None):
    s = f"    air: [{', '.join(air)}],\n"
    if rail:
        s += f"    rail: [{rail}],\n"
    if bus:
        s += f"    bus: [{bus}],\n"
    if port:
        s += f"    port: [{port}],\n"
    return s


def ZRH(n):
    return f"ZRH('{n}')"


def GVA(n):
    return f"GVA('{n}')"


TOWN = ['walk', 'bus', 'train', 'taxi']

CITIES = [
    C(id='thun', after='geneva', ko='툰', en='Thun', native='Thun', lat=46.7580, lng=7.6280,
      blurb=['툰 호수가 아레강으로 흘러 나가는 곳의 옛 도시로, 언덕 위 툰 성과 호숫가 성들이 있습니다. 베른에서 기차로 20분이면 닿습니다.',
             'An old town where Lake Thun flows out into the Aare, with Thun Castle on its hill and more castles along the shore; 20 minutes from Bern by train.'],
      highlights=[
          H('툰 성', 'Thun Castle', '12세기 말에 지은 네 모서리 탑의 성으로, 안은 역사 박물관이고 꼭대기에서 호수와 알프스가 보입니다.', 'A late-12th-century keep with four corner towers, now a history museum, with views of the lake and the Alps from the top.', 'Schloss Thun', 60, 90, s='https://schlossthun.ch/'),
          H('구시가와 오버레 하우프트가세', 'Old town & Obere Hauptgasse', '아래층 가게 지붕 위로 또 한 줄의 보도와 가게가 이어지는 독특한 2층 거리와 아레강 다리가 있는 구시가입니다.', 'The old town, with its unusual two-level main street where a second row of shops runs along the roofs of the first, and bridges over the Aare.', 'Obere Hauptgasse Thun', 45, 60, b='no', n=FREE),
          H('샤다우 성과 툰 파노라마', 'Schadau Park & Thun Panorama', '호숫가 공원 안의 19세기 성과, 1814년 마르크바르트 보허가 그린 툰 시가지 원형 파노라마화가 있는 전시관입니다.', 'A lakeside park with a 19th-century castle and the pavilion showing Marquard Wocher’s circular panorama of Thun, painted in 1814.', 'Thun-Panorama', 45, 60, n='공원은 무료이고 파노라마 전시관은 유료이며 겨울에 쉽니다.|The park is free; the panorama is ticketed and closes in winter.'),
          H('오버호펜 성', 'Oberhofen Castle', '호수 안으로 탑이 나와 있는 호숫가 성으로, 정원과 옛 방들을 볼 수 있습니다. 툰에서 배나 버스로 갑니다.', 'A lakeside castle whose tower stands out in the water, with gardens and period rooms; reached from Thun by boat or bus.', 'Schloss Oberhofen', 60, 90, group=NEAR, s='https://schlossoberhofen.ch/', n='성 안은 봄부터 가을까지만 열고, 정원은 일 년 내내 엽니다.|The castle opens spring to autumn; the garden all year.'),
      ],
      hubs=hubs([BRN, ZRH('기차로 약 1시간 20분|About 1 hr 20 by train')], "['Thun', '툰역']", port="['Thun', '툰 선착장', '툰 호수 유람선|Lake Thun boats']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['오버호펜 성|Oberhofen Castle', 4]]},
      season='5~10월에 호수 배가 자주 다니고, 여름이 가장 좋습니다.|May–October for frequent lake boats; summer is best.',
      stay=[('구시가', 'Old town', 'Thun Altstadt', FIRST, '성과 거리, 역이 걸어서 가깝습니다.|Castle, streets and station on foot.'),
            ('베른에서 당일치기', 'Day trip from Bern', 'Bern', '당일치기|As a day trip', '기차로 약 20분입니다.|About 20 min by train.')],
      routes=[R('bern', 'thun', 'train', 19), R('interlaken', 'thun', 'train', 30, "fb: '인터라켄 서역|Interlaken West'")],
      transit=dict(modes=TOWN + ['ferry'], ko='구시가는 걸어서 다니고, 호숫가 성은 배나 버스로 갑니다.', en='Walk the old town; take the boat or bus to the lakeside castles.')),
    C(id='brienz', after='thun', ko='브리엔츠', en='Brienz', native='Brienz', lat=46.7546, lng=8.0383,
      blurb=['청록빛 브리엔츠 호숫가의 목각 마을로, 증기 산악열차와 스위스 야외 박물관 발렌베르크가 가깝습니다.',
             'A woodcarving village on turquoise Lake Brienz, close to a steam rack railway and the Ballenberg open-air museum.'],
      highlights=[
          H('브리엔츠 로트호른 철도', 'Brienz Rothorn Railway', '1892년부터 달리는 증기 톱니바퀴 산악열차로, 로트호른 정상 근처까지 올라 호수와 알프스를 내려다봅니다.', 'A steam rack railway running since 1892, climbing to just below the Rothorn summit for views over the lake and the Alps.', 'Brienz Rothorn Bahn', 180, 240, s='https://brienz-rothorn-bahn.ch/', n='여름 시즌(대체로 6~10월)에만 운행합니다.|Runs in the summer season only (roughly June–October).'),
          H('발렌베르크 야외 박물관', 'Ballenberg Open-Air Museum', '스위스 곳곳에서 옮겨 온 옛 농가와 공방 100채 넘게 모아 놓은 넓은 야외 박물관입니다.', 'A large open-air museum of more than 100 old farmhouses and workshops moved here from all over Switzerland.', 'Freilichtmuseum Ballenberg', 180, 300, group=NEAR, s='https://www.ballenberg.ch/', n='4~10월에만 엽니다.|Open April–October only.'),
          H('브룬가세', 'Brunngasse', '꽃으로 꾸민 목조 가옥이 늘어선 브리엔츠의 옛 골목으로, 목각 공방이 모인 마을 분위기를 느낄 수 있습니다.', 'Brienz’s old lane of flower-decked wooden houses, in a village known for woodcarving workshops.', 'Brunngasse Brienz', 20, 30, b='no', n=FREE),
          H('기스바흐 폭포', 'Giessbach Falls', '숲속 절벽을 따라 열네 단으로 떨어지는 폭포로, 배 선착장에서 1879년 푸니쿨라를 타고 오릅니다.', 'A waterfall dropping in 14 steps through the forest, reached from the boat landing by a funicular of 1879.', 'Giessbachfälle', 60, 90, group=NEAR, n='배와 푸니쿨라는 봄부터 가을까지 운행합니다.|The boat and funicular run spring to autumn.'),
      ],
      hubs=hubs([ZRH('기차로 약 2시간|About 2 hr by train')], "['Brienz', '브리엔츠역']", port="['Brienz', '브리엔츠 선착장', '브리엔츠 호수 유람선|Lake Brienz boats']"),
      itinerary={'days': [['', 3, 1]], 'trips': [['발렌베르크|Ballenberg', 2], ['기스바흐 폭포|Giessbach Falls', 4]]},
      season='6~10월에 산악열차·야외 박물관·배가 모두 운행합니다.|June–October, when the rack railway, open-air museum and boats all run.',
      stay=[('브리엔츠 호숫가', 'Brienz lakefront', 'Brienz', FIRST, '역·선착장·로트호른 철도가 한곳에 모여 있습니다.|Station, pier and rack railway together.'),
            ('인터라켄에서 당일치기', 'Day trip from Interlaken', 'Interlaken', '당일치기|As a day trip', '기차로 약 20분입니다.|About 20 min by train.')],
      routes=[R('interlaken', 'brienz', 'train', 17, "fb: '인터라켄 동역|Interlaken Ost'"), R('lucerne', 'brienz', 'train', 87, "n: '브뤼니히 고개 넘어|over the Brünig Pass'")],
      transit=dict(modes=['walk', 'bus', 'train', 'ferry'], ko='마을은 걸어서, 발렌베르크는 버스로, 기스바흐는 배로 갑니다.', en='Walk the village; bus to Ballenberg, boat to Giessbach.')),
    C(id='engelberg', after='brienz', ko='엥겔베르크', en='Engelberg', native='Engelberg', lat=46.8211, lng=8.4013,
      blurb=['12세기 수도원을 중심으로 생긴 산골 마을로, 티틀리스 회전 케이블카가 출발합니다. 루체른에서 기차로 45분입니다.',
             'A mountain village grown around a 12th-century abbey, where the rotating cable car to Titlis begins; 45 minutes from Lucerne by train.'],
      highlights=[
          H('티틀리스', 'Mount Titlis', '케이블카를 갈아타고 오르는 해발 3,000m 넘는 빙하 산으로, 마지막 구간 케이블카가 360도 돌아갑니다. 정상엔 빙하 동굴과 출렁다리가 있습니다.', 'A glaciated peak over 3,000 m, reached by a chain of cable cars, the last one rotating 360°; at the top are a glacier cave and a suspension bridge.', 'Titlis', 240, 360, s='https://www.titlis.ch/', n=LIFT),
          H('엥겔베르크 수도원', 'Engelberg Abbey', '1120년에 세운 베네딕도회 수도원으로, 지금도 수도사들이 살고 있으며 안에 치즈 공방이 있습니다.', 'A Benedictine abbey founded in 1120 and still home to monks, with a show cheese dairy inside.', 'Kloster Engelberg', 45, 60, n='교회와 치즈 공방은 무료로 볼 수 있습니다.|The church and cheese dairy are free to visit.'),
          H('트뤼프제', 'Trübsee', '티틀리스로 오르는 중간역의 산상 호수로, 호숫가 한 바퀴 산책이 쉽습니다.', 'The mountain lake at the mid-station on the way to Titlis, with an easy walk around its shore.', 'Trübsee', 60, 120, n=LIFT),
          H('브루니', 'Brunni', '마을 맞은편 산으로, 케이블카와 리프트로 올라 해르츨리 호수와 가족 산책길을 걷습니다.', 'The mountain across the valley, up by cable car and chairlift to the little Härzlisee lake and family trails.', 'Brunni Engelberg', 120, 180, n=LIFT),
      ],
      hubs=hubs([ZRH('기차로 약 1시간 40분|About 1 hr 40 by train')], "['Engelberg', '엥겔베르크역']"),
      itinerary={'days': [['', 1, 3], ['', 2, 4]]},
      season='여름(6~9월) 하이킹과 겨울(12~4월) 스키 시즌이 있고, 늦가을엔 케이블카 정비로 쉴 수 있습니다.|Summer hiking (June–September) and winter skiing (December–April); lifts may close for maintenance in late autumn.',
      stay=[('역 주변', 'Around the station', 'Engelberg', FIRST, '역과 티틀리스 케이블카 역이 걸어서 가깝습니다.|Close to the station and the Titlis lift.'),
            ('루체른에서 당일치기', 'Day trip from Lucerne', 'Lucerne', '당일치기|As a day trip', '기차로 45분이라 다녀오기 좋습니다.|45 min by train.')],
      routes=[R('lucerne', 'engelberg', 'train', 43)],
      transit=dict(modes=['walk', 'bus', 'train'], ko='마을은 걸어서 다니고, 케이블카 역까지는 마을 버스가 다닙니다.', en='Walk the village; village buses run to the lift stations.')),
    C(id='solothurn', after='engelberg', ko='졸로투른', en='Solothurn', native='Solothurn', lat=47.2088, lng=7.5323,
      blurb=['스위스에서 가장 아름다운 바로크 도시로 꼽히는 아레강 가의 옛 도시로, 숫자 11을 아끼는 도시로 알려져 있습니다.',
             'An old town on the Aare often called Switzerland’s finest Baroque town, known for its love of the number 11.'],
      highlights=[
          H('성 우르스 대성당', 'St. Ursus Cathedral', '18세기에 지은 신고전주의 대성당으로, 종탑에 오르면 구시가 지붕이 내려다보입니다.', 'An 18th-century Neoclassical cathedral; climb the bell tower for views over the old-town roofs.', 'St. Ursen-Kathedrale Solothurn', 30, 45, n='성당은 무료이고 종탑은 유료이며 여름에만 엽니다.|The cathedral is free; the tower is ticketed and opens in summer.'),
          H('구시가', 'Old town', '분수와 바로크 저택, 시계탑이 모인 구시가로, 아레강 변을 따라 걷기 좋습니다.', 'The old town of fountains, Baroque mansions and a clock tower, with walks along the Aare.', 'Zytglogge Solothurn', 60, 90, b='no', n=FREE),
          H('졸로투른 미술관', 'Kunstmuseum Solothurn', '스위스 근현대 미술과 함께 홀바인의 ‘졸로투른의 성모’를 소장한 미술관입니다.', 'An art museum of Swiss modern art, also holding Holbein’s Solothurn Madonna.', 'Kunstmuseum Solothurn', 60, 90, c='mon'),
          H('바이센슈타인', 'Weissenstein', '곤돌라로 오르는 쥐라산맥 능선으로, 맑은 날엔 알프스 전체가 한눈에 보입니다.', 'A Jura ridge reached by gondola, with the whole Alpine chain in view on a clear day.', 'Weissenstein Solothurn', 120, 180, group=NEAR, n=LIFT),
      ],
      hubs=hubs([ZRH('기차로 약 1시간 10분|About 1 hr 10 by train'), BSL], "['Solothurn', '졸로투른역']"),
      itinerary={'days': [['', 2, 1, 3]], 'trips': [['바이센슈타인|Weissenstein', 4]]},
      season='봄부터 가을까지 걷기 좋고, 여름엔 아레강 배가 비엘까지 다닙니다.|Spring to autumn; in summer boats run on the Aare to Biel.',
      stay=[('구시가', 'Old town', 'Solothurn Altstadt', FIRST, '대성당과 강가가 걸어서 가깝습니다.|Cathedral and river on foot.'),
            ('베른에서 당일치기', 'Day trip from Bern', 'Bern', '당일치기|As a day trip', '기차로 약 35분입니다.|About 35 min by train.')],
      routes=[R('bern', 'solothurn', 'train', 35), R('zurich', 'solothurn', 'train', 54)],
      transit=dict(modes=TOWN, ko='구시가는 걸어서 다니고, 바이센슈타인은 기차와 곤돌라로 갑니다.', en='Walk the old town; train and gondola to the Weissenstein.')),
    C(id='schaffhausen', after='solothurn', ko='샤프하우젠', en='Schaffhausen', native='Schaffhausen', lat=47.6973, lng=8.6349,
      blurb=['라인강 가의 옛 상업 도시로, 둥근 요새 무노트와 그림이 그려진 퇴창 집들이 있습니다. 유럽에서 가장 큰 라인 폭포가 가깝습니다.',
             'An old trading town on the Rhine, with the round Munot fortress and houses with painted oriel windows; Europe’s largest waterfall, the Rhine Falls, is close by.'],
      highlights=[
          H('라인 폭포', 'Rhine Falls', '폭 약 150m로 흘러내리는 유럽에서 가장 큰 폭포로, 배를 타고 폭포 가운데 바위까지 갈 수 있습니다.', 'Europe’s largest waterfall, about 150 m wide; boats run out to the rock in the middle.', 'Rheinfall', 90, 120, group=NEAR, s='https://rheinfall.ch/', n='폭포 주변 길은 무료이고, 라우펜 성 쪽 전망대와 배는 유료입니다.|The paths are free; the Schloss Laufen viewing platforms and boats are ticketed.'),
          H('무노트', 'Munot', '16세기에 지은 둥근 요새로, 꼭대기에서 구시가와 라인강이 보입니다. 저녁 9시엔 탑의 종을 칩니다.', 'A round 16th-century fortress with views of the old town and the Rhine; its bell is rung every evening at 9.', 'Munot', 30, 45, b='no', n=FREE),
          H('구시가와 기사의 집', 'Old town & Haus zum Ritter', '170개가 넘는 퇴창과 벽화로 꾸민 집들이 이어지는 구시가로, 기사의 집 정면엔 16세기 르네상스 벽화가 있습니다.', 'An old town of more than 170 oriel windows and painted houses; the Haus zum Ritter bears 16th-century Renaissance murals.', 'Haus zum Ritter Schaffhausen', 45, 60, b='no', n=FREE),
          H('올세인츠 박물관', 'Museum zu Allerheiligen', '11세기 수도원 건물 안의 박물관으로, 지역 역사와 미술, 회랑을 함께 봅니다.', 'A museum in an 11th-century monastery, with local history, art and the cloister.', 'Museum zu Allerheiligen', 60, 90, c='mon'),
      ],
      hubs=hubs([ZRH('기차로 약 30분|About 30 min by train')], "['Schaffhausen', '샤프하우젠역']", port="['Schaffhausen', '샤프하우젠 선착장', '슈타인암라인행 라인강 배(여름)|Rhine boats to Stein am Rhein (summer)']"),
      itinerary={'days': [['', 3, 2, 4]], 'trips': [['라인 폭포|Rhine Falls', 1]]},
      season='4~10월에 라인 폭포 배와 라인강 유람선이 다닙니다.|April–October for the Rhine Falls boats and river cruises.',
      stay=[('구시가', 'Old town', 'Schaffhausen Altstadt', FIRST, '역과 무노트가 걸어서 가깝습니다.|Station and Munot on foot.'),
            ('취리히에서 당일치기', 'Day trip from Zurich', 'Zurich', '당일치기|As a day trip', '기차로 약 40분입니다.|About 40 min by train.')],
      routes=[R('zurich', 'schaffhausen', 'train', 38)],
      transit=dict(modes=TOWN + ['ferry'], ko='구시가는 걸어서 다니고, 라인 폭포는 기차나 버스로 10분 남짓입니다.', en='Walk the old town; the Rhine Falls are about 10 min by train or bus.')),
    C(id='stein-am-rhein', after='schaffhausen', ko='슈타인암라인', en='Stein am Rhein', native='Stein am Rhein', lat=47.6594, lng=8.8597,
      blurb=['라인강이 보덴호에서 흘러 나오는 곳의 작은 중세 마을로, 광장의 집마다 벽화가 그려져 있습니다.',
             'A small medieval town where the Rhine leaves Lake Constance, its square lined with painted houses.'],
      highlights=[
          H('시청 광장', 'Rathausplatz', '정면 가득 벽화를 그린 목조 골조 집들이 둘러싼 광장으로, 스위스에서 손꼽히게 잘 보존된 중세 거리입니다.', 'A square ringed by half-timbered houses with murals covering their fronts, among the best-preserved medieval streets in Switzerland.', 'Rathausplatz Stein am Rhein', 45, 60, b='no', n=FREE),
          H('호엔클링엔 성', 'Hohenklingen Castle', '마을 위 언덕의 중세 성으로, 탑에서 라인강과 마을 지붕이 내려다보입니다.', 'A medieval castle on the hill above the town, its tower looking over the Rhine and the roofs.', 'Burg Hohenklingen', 60, 90, n='걸어서 오르면 약 30분입니다.|About 30 min uphill on foot.'),
          H('장크트게오르겐 수도원', 'St. George’s Abbey', '라인강 가의 옛 베네딕도회 수도원으로, 르네상스 벽화가 남은 방들을 박물관으로 엽니다.', 'A former Benedictine abbey on the Rhine, its rooms with Renaissance murals open as a museum.', 'Kloster Sankt Georgen Stein am Rhein', 45, 60, n='봄부터 가을까지만 엽니다.|Open spring to autumn only.'),
          H('라인강 배', 'Rhine boat trip', '슈타인암라인과 샤프하우젠 사이 라인강을 따라 내려가는 배로, 강가 마을과 숲을 지납니다.', 'A boat down the Rhine between Stein am Rhein and Schaffhausen, past riverside villages and woods.', 'Schifflände Stein am Rhein', 120, 150, n='4~10월에 운행합니다.|Runs April–October.'),
      ],
      hubs=hubs([ZRH('기차로 약 1시간|About 1 hr by train')], "['Stein am Rhein', '슈타인암라인역']", port="['Stein am Rhein', '슈타인암라인 선착장', '샤프하우젠·보덴호행 배(여름)|boats to Schaffhausen and Lake Constance (summer)']"),
      itinerary={'days': [['', 1, 3, 2, 4]]},
      season='4~10월에 배와 수도원 박물관이 열립니다.|April–October, when the boats and abbey museum are open.',
      stay=[('구시가', 'Old town', 'Stein am Rhein', FIRST, '작은 마을이라 어디서든 걸어서 다닙니다.|A small town to walk everywhere.'),
            ('샤프하우젠에서 당일치기', 'Day trip from Schaffhausen', 'Schaffhausen', '당일치기|As a day trip', '기차로 약 25분입니다.|About 25 min by train.')],
      routes=[R('schaffhausen', 'stein-am-rhein', 'train', 24), R('zurich', 'stein-am-rhein', 'train', 66, "n: '빈터투어 환승|change at Winterthur'")],
      transit=dict(modes=['walk', 'train', 'ferry'], ko='마을은 걸어서 둘러봅니다.', en='Walk the town.')),
    C(id='appenzell', after='stein-am-rhein', ko='아펜첼', en='Appenzell', native='Appenzell', lat=47.3307, lng=9.4087,
      blurb=['알프슈타인 산자락의 작은 주도로, 알록달록 그림을 그린 집과 주민이 광장에 모여 손을 들어 투표하는 전통이 남아 있습니다.',
             'The small cantonal capital below the Alpstein, with brightly painted houses and an open-air assembly where citizens still vote by show of hands.'],
      highlights=[
          H('하우프트가세', 'Hauptgasse', '정면을 꽃과 무늬로 칠한 집들이 이어지는 마을 중심 거리입니다.', 'The main street of houses painted with flowers and patterns.', 'Hauptgasse Appenzell', 30, 45, b='no', n=FREE),
          H('란츠게마인데 광장', 'Landsgemeindeplatz', '해마다 4월 마지막 일요일에 주민들이 모여 손을 들어 주의 일을 정하는 야외 주민 총회가 열리는 광장입니다.', 'The square where the open-air cantonal assembly meets on the last Sunday of April, voting by show of hands.', 'Landsgemeindeplatz Appenzell', 15, 20, b='no', n=FREE),
          H('에벤알프와 애셔 산장', 'Ebenalp & Aescher', '케이블카로 에벤알프에 올라 절벽에 붙은 애셔 산장과 동굴 예배당까지 걸어 내려갑니다.', 'Up by cable car to the Ebenalp, then down to the cliff-hugging Aescher guesthouse and the cave chapel.', 'Berggasthaus Aescher', 180, 240, group=NEAR, n=LIFT),
          H('제알프 호수', 'Seealpsee', '바서라우엔에서 걸어 오르는 산속 호수로, 알프슈타인 봉우리가 물에 비칩니다.', 'A mountain lake reached on foot from Wasserauen, reflecting the Alpstein peaks.', 'Seealpsee', 150, 210, group=NEAR, b='no', n=FREE),
      ],
      hubs=hubs([ZRH('기차로 약 1시간 40분|About 1 hr 40 by train')], "['Appenzell', '아펜첼역']"),
      itinerary={'days': [['', 1, 2]], 'trips': [['에벤알프와 애셔|Ebenalp & Aescher', 3], ['제알프 호수|Seealpsee', 4]]},
      season='5~10월이 하이킹 철이고, 4월 마지막 일요일엔 란츠게마인데가 열립니다.|May–October for hiking; the Landsgemeinde is on the last Sunday of April.',
      stay=[('마을 중심', 'Village centre', 'Appenzell', FIRST, '역과 광장이 걸어서 가깝습니다.|Station and square on foot.'),
            ('장크트갈렌에서 당일치기', 'Day trip from St. Gallen', 'St. Gallen', '당일치기|As a day trip', '기차로 약 35분입니다.|About 35 min by train.')],
      routes=[R('st-gallen', 'appenzell', 'train', 36), R('zurich', 'appenzell', 'train', 112, "n: '고사우 또는 장크트갈렌 환승|change at Gossau or St. Gallen'")],
      transit=dict(modes=['walk', 'train', 'bus'], ko='마을은 걸어서 다니고, 바서라우엔(에벤알프 케이블카)까지 기차로 약 10분입니다.', en='Walk the village; Wasserauen (Ebenalp cable car) is about 10 min by train.')),
    C(id='davos', after='appenzell', ko='다보스', en='Davos', native='Davos', lat=46.8027, lng=9.8360,
      blurb=['해발 1,500m가 넘는 고산 휴양 도시로, 화가 키르히너가 말년을 보낸 곳이자 세계경제포럼이 열리는 곳입니다.',
             'A resort town above 1,500 m, where the painter Kirchner spent his last years and the World Economic Forum meets.'],
      highlights=[
          H('키르히너 미술관', 'Kirchner Museum', '1917년부터 다보스에 살았던 표현주의 화가 에른스트 루트비히 키르히너의 작품을 모은 미술관입니다.', 'A museum devoted to the Expressionist Ernst Ludwig Kirchner, who lived in Davos from 1917.', 'Kirchner Museum Davos', 60, 90, s='https://www.kirchnermuseum.ch/'),
          H('샤츠알프', 'Schatzalp', '푸니쿨라로 오르는 옛 요양 호텔과 고산 식물원으로, 썰매와 산책을 즐깁니다.', 'A former sanatorium hotel and alpine garden up by funicular, with sledging and walks.', 'Schatzalp Davos', 90, 150, n=LIFT),
          H('파르젠·바이스플루요흐', 'Parsenn & Weissfluhjoch', '푸니쿨라와 케이블카로 오르는 다보스의 큰 스키·하이킹 산입니다.', 'Davos’s big ski and hiking mountain, up by funicular and cable car.', 'Weissfluhjoch', 180, 300, n=LIFT),
          H('다보스 호수', 'Lake Davos', '마을 북쪽 호수로, 여름엔 한 바퀴 산책과 수영, 요트를 즐깁니다.', 'The lake north of town, for summer walks around it, swimming and sailing.', 'Davosersee', 60, 90, b='no', n=FREE),
      ],
      hubs=hubs([ZRH('기차로 약 2시간 30분|About 2 hr 30 by train')], "['Davos Platz', '다보스 플라츠역'], ['Davos Dorf', '다보스 도르프역']"),
      itinerary={'days': [['', 1, 4, 2], ['', 3]]},
      season='겨울(12~4월) 스키와 여름(6~9월) 하이킹 시즌이 있고, 1월 세계경제포럼 기간엔 숙소가 매우 비쌉니다.|Winter skiing (December–April) and summer hiking (June–September); rooms are very expensive during the January World Economic Forum.',
      stay=[('다보스 플라츠', 'Davos Platz', 'Davos Platz', FIRST, '미술관과 샤츠알프 푸니쿨라가 가깝습니다.|Near the museum and the Schatzalp funicular.'),
            ('다보스 도르프', 'Davos Dorf', 'Davos Dorf', '산 가까이|Near the slopes', '파르젠 푸니쿨라와 호수가 가깝습니다.|Near the Parsenn funicular and the lake.')],
      routes=[R('zurich', 'davos', 'train', 140, "n: '란트콰르트 환승|change at Landquart'"), R('chur', 'davos', 'train', 86, "n: '란트콰르트 환승|change at Landquart'")],
      transit=dict(modes=['bus', 'train', 'walk'], ko='플라츠와 도르프 사이는 시내버스로 다닙니다.', en='Town buses link Platz and Dorf.')),
    C(id='fribourg', after='davos', ko='프리부르', en='Fribourg', native='Fribourg / Freiburg', lat=46.8065, lng=7.1620,
      blurb=['프랑스어권과 독일어권 경계의 사란강 협곡 위 중세 도시로, 고딕 대성당과 아랫마을로 내려가는 옛 푸니쿨라가 있습니다.',
             'A medieval town above the Sarine gorge on the French–German language border, with a Gothic cathedral and an old funicular down to the lower town.'],
      highlights=[
          H('성 니콜라 대성당', 'St. Nicholas Cathedral', '13~15세기에 지은 고딕 대성당으로, 74m 탑에 오르면 협곡과 구시가가 보입니다.', 'A Gothic cathedral built from the 13th to the 15th century; its 74 m tower looks over the gorge and old town.', 'Cathédrale Saint-Nicolas Fribourg', 30, 60, n='성당은 무료이고 탑은 유료이며 여름에만 엽니다.|The cathedral is free; the tower is ticketed and opens in summer.'),
          H('아랫마을과 다리들', 'Lower town & bridges', '사란강 굽이를 따라 중세 집과 목조 지붕 다리가 이어지는 옛 동네입니다.', 'The old quarter along the bend of the Sarine, with medieval houses and a covered wooden bridge.', 'Pont de Berne Fribourg', 60, 90, b='no', n=FREE),
          H('프리부르 푸니쿨라', 'Fribourg funicular', '1899년부터 오가는 푸니쿨라로, 윗마을 하수를 물탱크에 채워 그 무게로 움직입니다.', 'A funicular running since 1899, powered by the weight of the upper town’s waste water in its tank.', 'Funiculaire de Fribourg', 15, 20),
          H('장 팅겔리·니키 드 생팔 미술관', 'Espace Jean Tinguely – Niki de Saint Phalle', '옛 트램 차고에 프리부르 출신 팅겔리의 움직이는 조각과 니키 드 생팔의 작품을 모은 미술관입니다.', 'Kinetic sculptures by Fribourg-born Jean Tinguely and works by Niki de Saint Phalle, in a former tram depot.', 'Espace Jean Tinguely Niki de Saint Phalle', 45, 60, c='mon,tue'),
      ],
      hubs=hubs([GVA('기차로 약 1시간 20분|About 1 hr 20 by train'), BRN], "['Fribourg/Freiburg', '프리부르역']"),
      itinerary={'days': [['', 1, 4, 3, 2]]},
      season='봄부터 가을까지 걷기 좋고, 대성당 탑은 여름에만 엽니다.|Spring to autumn for walking; the cathedral tower opens in summer only.',
      stay=[('윗마을', 'Upper town', 'Fribourg', FIRST, '역과 대성당이 걸어서 가깝습니다.|Station and cathedral on foot.'),
            ('베른에서 당일치기', 'Day trip from Bern', 'Bern', '당일치기|As a day trip', '기차로 약 22분입니다.|About 22 min by train.')],
      routes=[R('bern', 'fribourg', 'train', 22), R('lausanne', 'fribourg', 'train', 45)],
      transit=dict(modes=TOWN, ko='윗마을과 아랫마을은 걸어서, 또는 푸니쿨라로 오갑니다.', en='Walk between the upper and lower towns, or take the funicular.')),
    C(id='murten', after='fribourg', ko='무르텐', en='Murten', native='Murten / Morat', lat=46.9283, lng=7.1173,
      blurb=['무르텐 호숫가의 성벽 마을로, 중세 성벽 위를 걸으며 붉은 지붕과 호수를 내려다봅니다.',
             'A walled town on Lake Murten, where you can walk the medieval ramparts above red roofs and the lake.'],
      highlights=[
          H('무르텐 성벽', 'Murten town walls', '마을을 감싼 중세 성벽으로, 지붕 덮인 성벽 길을 걸으며 마을과 호수를 봅니다.', 'The medieval walls around the town, with a covered wall-walk overlooking the roofs and the lake.', 'Ringmauer Murten', 30, 45, b='no', n=FREE),
          H('하우프트가세', 'Hauptgasse', '아케이드가 이어지는 중심 거리로, 시계탑 문과 옛 집들이 있습니다.', 'The arcaded main street, with the clock-tower gate and old houses.', 'Hauptgasse Murten', 30, 45, b='no', n=FREE),
          H('무르텐 호수', 'Lake Murten', '호숫가 산책길과 배 선착장이 있는 호수로, 여름엔 뇌샤텔 호수까지 배가 다닙니다.', 'A lake with a shore promenade and boat pier; in summer boats run through to Lake Neuchâtel.', 'Murtensee', 60, 120, b='no', n='산책은 무료이고 배는 여름에 운행합니다.|The promenade is free; boats run in summer.'),
          H('아방슈 로마 유적', 'Aventicum (Avenches)', '로마 시대 헬베티아의 수도였던 아방슈에 원형 경기장과 박물관이 남아 있습니다.', 'Avenches, once the Roman capital of Helvetia, with its amphitheatre and museum.', 'Amphithéâtre d’Avenches', 60, 90, group=NEAR),
      ],
      hubs=hubs([BRN, ZRH('기차로 약 1시간 40분|About 1 hr 40 by train')], "['Murten/Morat', '무르텐역']", port="['Murten/Morat', '무르텐 선착장', '호수 배(여름)|lake boats (summer)']"),
      itinerary={'days': [['', 2, 1, 3]], 'trips': [['아방슈|Avenches', 4]]},
      season='5~9월에 호수 배가 다니고 호숫가가 가장 좋습니다.|May–September, when lake boats run.',
      stay=[('성벽 안 구시가', 'Inside the walls', 'Murten', FIRST, '작은 마을이라 어디든 걸어서 갑니다.|A small town to walk everywhere.'),
            ('베른에서 당일치기', 'Day trip from Bern', 'Bern', '당일치기|As a day trip', '기차로 약 35분입니다.|About 35 min by train.')],
      routes=[R('bern', 'murten', 'train', 35), R('fribourg', 'murten', 'train', 30)],
      transit=dict(modes=['walk', 'train', 'ferry'], ko='마을은 걸어서 둘러봅니다.', en='Walk the town.')),
    C(id='neuchatel', after='murten', ko='뇌샤텔', en='Neuchâtel', native='Neuchâtel', lat=46.9900, lng=6.9293,
      blurb=['뇌샤텔 호숫가의 프랑스어권 도시로, 노란 석회암으로 지은 구시가가 ‘버터로 조각한 것 같다’고 불립니다. 시계 산업의 고장입니다.',
             'A French-speaking town on Lake Neuchâtel whose yellow-limestone old town is said to look carved from butter; the heart of Swiss watchmaking country.'],
      highlights=[
          H('뇌샤텔 성과 참사회 성당', 'Castle & Collegiate Church', '언덕 위에 나란히 선 중세 성과 12세기 참사회 성당으로, 성은 지금도 주 정부가 씁니다.', 'The medieval castle and 12th-century collegiate church side by side on the hill; the castle still houses the cantonal government.', 'Collégiale de Neuchâtel', 45, 60, b='no', n='성당은 무료입니다.|The church is free.'),
          H('구시가', 'Old town', '노란 돌로 지은 집과 분수가 있는 구시가로, 메종 데 알 주변 광장이 중심입니다.', 'An old town of yellow stone and fountains, centred on the square around the Maison des Halles.', 'Maison des Halles Neuchâtel', 45, 60, b='no', n=FREE),
          H('미술·역사 박물관', 'Museum of Art and History', '18세기 자케드로가 만든 글 쓰는 소년 등 자동인형 세 점으로 유명한 박물관입니다.', 'A museum famous for the three automata made by Jaquet-Droz in the 18th century, including the Writer.', 'Musée d’art et d’histoire Neuchâtel', 60, 90, c='mon', n='자동인형 시연은 정해진 날에만 하니 누리집에서 확인하세요.|The automata are demonstrated on set days only; check the museum’s website.'),
          H('라테니움', 'Laténium', '호숫가에 있는 스위스 최대 고고학 박물관으로, 켈트 라텐 문화 유물이 이곳 이름에서 왔습니다.', 'Switzerland’s largest archaeology museum, on the lakeshore near the site that gave the Celtic La Tène culture its name.', 'Laténium', 90, 120, group=NEAR, c='mon'),
      ],
      hubs=hubs([GVA('기차로 약 1시간 10분|About 1 hr 10 by train'), BRN], "['Neuchâtel', '뇌샤텔역']", port="['Neuchâtel', '뇌샤텔 선착장', '호수 배|lake boats']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['라테니움|Laténium', 4]]},
      season='봄부터 가을까지 호숫가가 좋고, 9월 마지막 주말엔 포도 수확 축제가 열립니다.|Spring to autumn by the lake; the wine harvest festival is on the last weekend of September.',
      stay=[('구시가·호숫가', 'Old town & lakefront', 'Neuchâtel', FIRST, '성과 호숫가가 걸어서 가깝습니다.|Castle and lake on foot.'),
            ('베른에서 당일치기', 'Day trip from Bern', 'Bern', '당일치기|As a day trip', '기차로 약 35분입니다.|About 35 min by train.')],
      routes=[R('bern', 'neuchatel', 'train', 35), R('lausanne', 'neuchatel', 'train', 47), R('zurich', 'neuchatel', 'train', 93)],
      transit=dict(modes=['walk', 'bus', 'train', 'ferry'], ko='구시가와 호숫가는 걸어서 다니고, 역에서 호숫가 쪽으로 푸니쿨라 퓡앙뷜이 다닙니다.', en='Walk the old town and lakefront; the Fun’ambule funicular runs from the station down towards the lake.')),
    C(id='vevey', after='neuchatel', ko='브베', en='Vevey', native='Vevey', lat=46.4628, lng=6.8419,
      blurb=['레만 호숫가의 작은 도시로, 찰리 채플린이 말년을 보낸 곳이자 호수에 꽂힌 거대한 포크로 유명합니다. 라보 포도밭의 동쪽 끝입니다.',
             'A small town on Lake Geneva where Charlie Chaplin spent his last years, famous for the giant fork in the lake; the eastern end of the Lavaux vineyards.'],
      highlights=[
          H('찰리 채플린 동상과 호숫가', 'Chaplin statue & quays', '호숫가 산책길에 선 채플린 동상과 함께 꽃 정원이 이어지는 강변입니다.', 'The lakeside promenade with its statue of Charlie Chaplin and flower gardens.', 'Charlie Chaplin Statue Vevey', 30, 45, b='no', n=FREE),
          H('알리망타리움과 호수의 포크', 'Alimentarium & the Fork', '음식을 주제로 한 박물관 앞 호수에 높이 8m의 스테인리스 포크가 꽂혀 있습니다.', 'A food museum with an 8 m stainless-steel fork standing in the lake in front of it.', 'Alimentarium', 60, 90, c='mon', n='포크는 호숫가에서 언제든 볼 수 있고 박물관은 유료입니다.|The fork can be seen any time; the museum is ticketed.'),
          H('그랑 플라스 시장', 'Grande Place market', '호숫가 큰 광장에서 화·토요일 아침에 열리는 시장으로, 여름엔 와인 시장도 섭니다.', 'A market on the big lakeside square on Tuesday and Saturday mornings, with wine markets in summer.', 'Grande Place Vevey', 45, 60, b='no', n=FREE),
          H('몽펠르랭 푸니쿨라', 'Mont-Pèlerin funicular', '포도밭 사이로 올라가는 푸니쿨라로, 꼭대기에서 레만 호수와 알프스가 펼쳐집니다.', 'A funicular climbing through the vineyards to views over Lake Geneva and the Alps.', 'Funiculaire Vevey Chardonne Mont-Pèlerin', 60, 90, group=NEAR),
      ],
      hubs=hubs([GVA('기차로 약 1시간 10분|About 1 hr 10 by train')], "['Vevey', '브베역']", port="['Vevey', '브베 선착장', '레만호 유람선|Lake Geneva boats']"),
      itinerary={'days': [['', 3, 1, 2]], 'trips': [['몽펠르랭|Mont-Pèlerin', 4]]},
      season='4~10월이 호숫가와 포도밭이 가장 좋습니다.|April–October is best for the lake and vineyards.',
      stay=[('호숫가 구시가', 'Lakeside old town', 'Vevey', FIRST, '역과 광장, 호숫가가 걸어서 가깝습니다.|Station, square and lake on foot.'),
            ('몽트뢰', 'Montreux', 'Montreux', '함께 묵기|Stay nearby', '기차로 6~8분 거리입니다.|6–8 min by train.')],
      routes=[R('lausanne', 'vevey', 'train', 14), R('montreux', 'vevey', 'train', 6)],
      transit=dict(modes=['walk', 'bus', 'train', 'ferry'], ko='호숫가는 걸어서, 몽트뢰까지는 기차·버스·배로 갑니다.', en='Walk the lakefront; train, bus or boat to Montreux.')),
    C(id='sion', after='vevey', ko='시옹', en='Sion', native='Sion', lat=46.2331, lng=7.3606,
      blurb=['발레주의 주도로, 두 언덕 위에 발레르 성당과 투르비용 성이 마주 서 있습니다. 론 계곡 포도밭 한가운데 있습니다.',
             'The capital of Valais, with Valère basilica and Tourbillon castle facing each other on two hills, amid the vineyards of the Rhône valley.'],
      highlights=[
          H('발레르 성당', 'Valère Basilica', '언덕 위 요새 같은 중세 성당으로, 지금도 연주할 수 있는 세계에서 가장 오래된 오르간 가운데 하나가 있습니다.', 'A fortified medieval church on a hill, with one of the oldest playable organs in the world.', 'Basilique de Valère', 60, 90),
          H('투르비용 성', 'Tourbillon Castle', '13세기 말 주교가 세운 성의 폐허로, 오르는 길에 시옹과 론 계곡이 내려다보입니다.', 'The ruins of a castle built by the bishops in the late 13th century, with views of Sion and the Rhône valley on the climb.', 'Château de Tourbillon', 60, 90, b='no', n='무료이며, 겨울엔 닫을 수 있습니다.|Free; may close in winter.'),
          H('구시가', 'Old town', '시청과 대성당, 그랑퐁 거리가 있는 구시가로, 토요일 아침엔 시장이 섭니다.', 'The old town of the town hall, cathedral and Rue du Grand-Pont, with a market on Saturday mornings.', 'Rue du Grand-Pont Sion', 45, 60, b='no', n=FREE),
          H('생레오나르 지하 호수', 'St-Léonard Underground Lake', '유럽에서 가장 큰 자연 지하 호수로 꼽히는 곳으로, 배를 타고 동굴 안을 돕니다.', 'Often called Europe’s largest natural underground lake, toured by boat inside the cave.', 'Lac Souterrain de Saint-Léonard', 45, 60, group=NEAR, n='봄부터 가을까지만 엽니다.|Open spring to autumn only.'),
      ],
      hubs=hubs([GVA('기차로 약 2시간|About 2 hr by train'), "['Sion (SIR)', '시옹 공항 (SIR)', '운항편 적음|few flights']"], "['Sion', '시옹역']", bus="['Sion gare routière', '시옹 버스터미널', '발레 산골 마을행 포스트버스|PostBuses to the Valais valleys']"),
      itinerary={'days': [['', 3, 1, 2]], 'trips': [['생레오나르 지하 호수|St-Léonard lake', 4]]},
      season='봄과 가을이 걷기 좋고, 9~10월엔 포도 수확철입니다.|Spring and autumn for walking; September–October is grape harvest.',
      stay=[('역·구시가', 'Station & old town', 'Sion', FIRST, '역에서 구시가까지 걸어서 10분 남짓입니다.|About 10 min on foot from the station to the old town.'),
            ('로잔에서 당일치기', 'Day trip from Lausanne', 'Lausanne', '당일치기|As a day trip', '기차로 약 1시간입니다.|About 1 hr by train.')],
      routes=[R('geneva', 'sion', 'train', 111), R('lausanne', 'sion', 'train', 65)],
      transit=dict(modes=TOWN, ko='구시가와 두 언덕은 걸어서 다닙니다.', en='Walk the old town and both hills.')),
    C(id='saas-fee', after='sion', ko='사스페', en='Saas-Fee', native='Saas-Fee', lat=46.1081, lng=7.9277,
      blurb=['해발 4,000m급 봉우리 열세 개로 둘러싸인 차 없는 빙하 마을로, ‘알프스의 진주’라 불립니다.',
             'A car-free glacier village ringed by thirteen 4,000 m peaks, nicknamed the Pearl of the Alps.'],
      highlights=[
          H('미텔알랄린', 'Mittelallalin', '케이블카와 지하 푸니쿨라 메트로 알핀으로 오르는 해발 약 3,500m 지점으로, 세계에서 가장 높은 회전 레스토랑이 있습니다.', 'About 3,500 m up by cable car and the underground Metro Alpin funicular, with the world’s highest revolving restaurant.', 'Mittelallalin', 180, 240, n=LIFT),
          H('빙하 동굴 아이스 파빌리온', 'Ice Pavilion', '미텔알랄린의 빙하 속을 파서 만든 얼음 동굴입니다.', 'An ice cave dug into the glacier at Mittelallalin.', 'Eispavillon Saas-Fee', 30, 45, n=LIFT),
          H('예배당 길', 'Chapel Path', '사스그룬트에서 사스페까지 숲속 17~18세기 작은 예배당들을 지나 걷는 순례길입니다.', 'A pilgrims’ path through the woods from Saas-Grund towards Saas-Fee, past small 17th–18th-century chapels.', 'Kapellenweg Saas-Fee', 60, 90, b='no', n=FREE),
          H('하니히', 'Hannig', '곤돌라로 오르는 마을 앞산으로, 빙하를 바라보며 걷는 쉬운 산책길과 겨울 썰매길이 있습니다.', 'The village’s gentle mountain, up by gondola, with easy walks facing the glaciers and winter sledging.', 'Hannig Saas-Fee', 90, 150, n=LIFT),
      ],
      hubs=hubs([GVA('기차·버스로 약 3시간 30분|About 3 hr 30 by train and bus'), ZRH('기차·버스로 약 3시간 30분|About 3 hr 30 by train and bus')], bus="['Saas-Fee, Busterminal', '사스페 버스터미널', '피스프·사스그룬트행 포스트버스|PostBus to Visp and Saas-Grund']"),
      itinerary={'days': [['', 1, 2], ['', 4, 3]]},
      season='여름(7~9월) 하이킹과 겨울 스키 시즌이 있고, 빙하 스키는 여름에도 탑니다. 봄·가을엔 케이블카가 정비로 쉴 수 있습니다.|Summer hiking (July–September) and winter skiing; glacier skiing runs in summer too. Lifts may close for maintenance in spring and autumn.',
      stay=[('마을 중심', 'Village centre', 'Saas-Fee', FIRST, '차 없는 마을이라 버스터미널에서 걸어서 다닙니다.|Car-free; walk from the bus terminal.'),
            ('사스그룬트', 'Saas-Grund', 'Saas-Grund', '조금 저렴하게|For lower prices', '버스로 10분 남짓 아래 마을입니다.|The village below, about 10 min by bus.')],
      routes=[R('bern', 'saas-fee', 'mixed', 117, "n: '피스프까지 기차 후 포스트버스|train to Visp, then PostBus'"), R('zermatt', 'saas-fee', 'mixed', 140, "n: '피스프 또는 슈탈덴 환승|change at Visp or Stalden'")],
      transit=dict(modes=['walk', 'bus'], ko='마을 안에 일반 차가 들어오지 못해 걸어서 다닙니다.', en='Cars are not allowed in the village; walk everywhere.')),
    C(id='leukerbad', after='saas-fee', ko='로이커바트', en='Leukerbad', native='Leukerbad', lat=46.3790, lng=7.6271,
      blurb=['거대한 절벽 아래 온천 마을로, 알프스에서 가장 큰 온천 휴양지입니다. 겜미 고개를 넘어 칸더슈테크까지 걸어갈 수 있습니다.',
             'A spa village beneath towering cliffs, the largest thermal resort in the Alps; you can hike over the Gemmi Pass to Kandersteg.'],
      highlights=[
          H('로이커바트 테르메', 'Leukerbad Therme', '실내외 온천 풀과 슬라이드가 있는 마을 공영 온천으로, 절벽을 보며 노천탕에 몸을 담급니다.', 'The village’s public thermal baths, indoor and outdoor, with slides and the cliffs above.', 'Leukerbad Therme', 120, 180),
          H('발리저 알펜테르메', 'Walliser Alpentherme & Spa', '로마-아일랜드식 목욕과 노천 온천 풀이 있는 온천 스파입니다.', 'A thermal spa with Roman-Irish baths and outdoor pools.', 'Walliser Alpentherme & Spa Leukerbad', 120, 180),
          H('겜미 고개', 'Gemmi Pass', '절벽 위로 케이블카가 오르는 고개로, 다우벤 호수를 지나 칸더슈테크까지 하이킹을 이어 갈 수 있습니다.', 'A pass reached by cable car up the cliff face, with a hike past the Daubensee on to Kandersteg.', 'Gemmipass', 120, 360, n=LIFT),
          H('토렌트', 'Torrent', '마을 맞은편 곤돌라로 오르는 산으로, 발레 알프스 전망이 넓게 펼쳐집니다.', 'The mountain across the valley, up by gondola, with wide views of the Valais Alps.', 'Torrent Leukerbad', 120, 180, n=LIFT),
      ],
      hubs=hubs([GVA('기차·버스로 약 2시간 40분|About 2 hr 40 by train and bus')], bus="['Leukerbad, Busterminal', '로이커바트 버스터미널', '로이크역행 버스|bus to Leuk station']"),
      itinerary={'days': [['', 1, 3], ['', 4, 2]]},
      season='온천은 일 년 내내 열고, 겜미 하이킹은 6~10월이 좋습니다.|The baths open all year; June–October for the Gemmi hike.',
      stay=[('마을 중심', 'Village centre', 'Leukerbad', FIRST, '온천과 케이블카가 걸어서 가깝습니다.|Baths and lifts on foot.'),
            ('시옹에서 당일치기', 'Day trip from Sion', 'Sion', '당일치기|As a day trip', '기차·버스로 약 55분입니다.|About 55 min by train and bus.')],
      routes=[R('sion', 'leukerbad', 'mixed', 52, "n: '로이크까지 기차 후 버스|train to Leuk, then bus'"), R('bern', 'leukerbad', 'mixed', 122, "n: '피스프 경유, 로이크에서 버스|via Visp, bus from Leuk'")],
      transit=dict(modes=['walk', 'bus'], ko='마을은 걸어서 다닙니다.', en='Walk the village.')),
    C(id='andermatt', after='leukerbad', ko='안데르마트', en='Andermatt', native='Andermatt', lat=46.6356, lng=8.5939,
      blurb=['고타르·푸르카·오버알프 세 고개가 만나는 알프스 교차로 마을로, 빙하특급이 서고 악마의 다리 협곡이 가깝습니다.',
             'An Alpine crossroads village where the Gotthard, Furka and Oberalp passes meet, a Glacier Express stop near the Devil’s Bridge gorge.'],
      highlights=[
          H('쇨레넨 협곡과 악마의 다리', 'Schöllenen Gorge & Devil’s Bridge', '고타르 길의 좁은 협곡으로, 전설이 깃든 악마의 다리와 러시아 장군 수보로프 기념비가 있습니다.', 'The narrow gorge on the Gotthard route, with the legendary Devil’s Bridge and the Suvorov memorial.', 'Teufelsbrücke Andermatt', 60, 90, b='no', n=FREE),
          H('겜스슈토크', 'Gemsstock', '케이블카로 오르는 해발 약 2,960m 봉우리로, 알프스 봉우리 수백 개가 보이는 전망대가 있습니다.', 'A peak of about 2,960 m up by cable car, with a viewing platform over hundreds of Alpine summits.', 'Gemsstock', 120, 180, n=LIFT),
          H('오버알프 고개와 토마 호수', 'Oberalp Pass & Lake Toma', '빙하특급이 넘는 고개로, 라인강의 발원지인 토마 호수까지 걸어 오를 수 있습니다.', 'The pass crossed by the Glacier Express, with a hike up to Lake Toma, the source of the Rhine.', 'Oberalppass', 180, 240, group=NEAR, n='고개 길과 하이킹은 여름(대체로 6~10월)에만 다닙니다.|The pass road and hike are open in summer only (roughly June–October).'),
          H('안데르마트 옛 마을', 'Andermatt village', '고타르 거리를 따라 옛 여관과 바로크 교회가 이어지는 마을 중심입니다.', 'The village centre along the Gotthardstrasse, with old inns and a Baroque church.', 'Gotthardstrasse Andermatt', 30, 45, b='no', n=FREE),
      ],
      hubs=hubs([ZRH('기차로 약 2시간|About 2 hr by train')], "['Andermatt', '안데르마트역', '빙하특급 정차|Glacier Express stop']"),
      itinerary={'days': [['', 4, 1, 2]], 'trips': [['오버알프 고개|Oberalp Pass', 3]]},
      season='여름(6~10월)엔 고개가 열리고, 겨울(12~4월)엔 스키 시즌입니다.|The passes open in summer (June–October); winter (December–April) is ski season.',
      stay=[('마을 중심', 'Village centre', 'Andermatt', FIRST, '역과 케이블카가 걸어서 가깝습니다.|Station and lifts on foot.'),
            ('루체른에서 당일치기', 'Day trip from Lucerne', 'Lucerne', '당일치기|As a day trip', '기차로 약 1시간 50분입니다.|About 1 hr 50 by train.')],
      routes=[R('zurich', 'andermatt', 'train', 121, "n: '괴셰넨 환승|change at Göschenen'"), R('lucerne', 'andermatt', 'train', 108, "n: '괴셰넨 환승|change at Göschenen'"), R('zermatt', 'andermatt', 'train', 223, "n: '빙하특급 노선, 브리크 환승|Glacier Express line, change at Brig'")],
      transit=dict(modes=['walk', 'train', 'bus'], ko='마을과 쇨레넨 협곡은 걸어서 갈 수 있습니다.', en='The village and the Schöllenen gorge can be reached on foot.')),
]


class Jx:
    @staticmethod
    def dumps(o, **k):
        return json.dumps(o, **{**k, 'ensure_ascii': False})


if __name__ == '__main__':
    T.json = Jx
    T.CITIES = CITIES
    T.main()
