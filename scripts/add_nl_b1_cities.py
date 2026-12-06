#!/usr/bin/env python3
"""Netherlands batch 1 (2026-12-06, user decision): Amsterdam and Rotterdam day trips promoted to cities (Zaandam with the
Zaanse Schans, Volendam with Marken, Alkmaar, Kinderdijk) plus five Holland towns (Hoorn, Enkhuizen, Texel, Gouda,
Dordrecht). The day-trip sights amsterdam-h8/h9/h10 and rotterdam-h7 move to the new cities with their pins.

Sources: English and Dutch Wikipedia for facts; official pages read 2026-12-06 for hours and closures (Zaans Museum,
Volendams Museum, Hollands Kaasmuseum, kaasmarkt.nl, Kinderdijk, Zuiderzeemuseum, Sint-Jan Gouda, Goudse Waag, Museum
Gouda; the Westfries Museum in Hoorn is closed for rebuilding and left out); train and bus times from Transitous
(api.transitous.org, official GTFS) for Tuesday 15 December 2026. Run once."""
import json
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import A, centre, remove_sight, GEO

K = '2026-12'
FREE = '무료입니다.|Free.'
NEAR = ('근교', 'Nearby')
AMS = "AMS('{}')"
RTM = "['Rotterdam The Hague (RTM)', '로테르담 헤이그 공항 (RTM)', '{}']"
NH, ZH = '노르트홀란트', '자위트홀란트'
APPS = "      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),\n      ta('ns'),\n"

ITIN = [
    ("    trips: [['잔세스칸스|Zaanse Schans', 8], ['폴렌담과 마르컨|Volendam & Marken', 9], ['알크마르 치즈 시장|Alkmaar cheese market', 10], ['케우켄호프|Keukenhof', 11]],",
     "    trips: [['케우켄호프|Keukenhof', 11]],"),
    ("  rotterdam: { days: [['', 3, 1, 4, 2, 9, 5, 6, 8]], trips: [['킨더다이크 풍차|Kinderdijk windmills', 7]] },",
     "  rotterdam: { days: [['', 3, 1, 4, 2, 9, 5, 6, 8]] },"),
]
MOVED = {'amsterdam-h8': 'zaandam-h1', 'amsterdam-h9': 'volendam-h1', 'amsterdam-h10': 'alkmaar-h1', 'rotterdam-h7': 'kinderdijk-h1'}


def hubs(air, rail=None, bus=None, port=None):
    out = f"    air: [{', '.join(air)}],\n"
    for k, v in (('rail', rail), ('bus', bus), ('port', port)):
        if v:
            out += f"    {k}: [{', '.join(v)}],\n"
    return out


def R(*rows):
    out = ''
    for a, b, m, n, o in rows:
        opt = (', { ' + ', '.join(f'{k}: {js(v)}' for k, v in o.items()) + ' }') if o else ''
        out += f"  r({js(a)}, {js(b)}, {js(m)}, {n}{opt}),\n"
    return [('routes-central.ts', r"^  r\('leiden', 'delft', 'train', 20\),\n", out)]


def C(**k):
    d = dict(country='nl', hubs_file='hubs-central.ts', hubs_before='  // —— lu ——\n', itin_file='itinerary-central.ts',
             itin_before='  leiden: [4, 7', visit_file='visit-benelux.ts', visit_after=r"^  'leiden-h7': v\(.*\),\n",
             stay_before='  leiden: [\n', transit_before='  leiden: {\n', apps=APPS, places=None, daytrips=[])
    d.update(k)
    return d


CITIES = [
    # ——— North Holland ———
    C(id='zaandam', after='haarlem', group_title=NH, ko='잔담', en='Zaandam', native='Zaandam', lat=52.4386, lng=4.8139,
      blurb=['암스테르담 바로 북쪽 잔강 가의 도시. 옛 풍차와 초록 목조 가옥을 옮겨 모은 잔세스칸스와 러시아 표트르 대제가 묵은 오두막이 있습니다.',
             'A town on the river Zaan just north of Amsterdam, with the Zaanse Schans of relocated windmills and green wooden houses, and the cottage where Peter the Great stayed.'],
      highlights=[
          H('잔세스칸스', 'Zaanse Schans', '1961~1974년 잔 지역 곳곳의 옛 풍차와 초록 목조 가옥을 트레일러로 옮겨 모은 동네로, 나막신·치즈 공방이 있습니다.', 'A neighbourhood of old windmills and green wooden houses moved here by trailer from across the Zaan region in 1961–1974, with clog and cheese workshops.', 'Zaanse Schans',
            min=120, max=180, n='마을은 무료이고 풍차와 박물관은 따로 표를 삽니다. 코흐잔데이크역에서 걸어서 약 15분입니다.|The village is free; windmills and museums charge separately. About a 15-minute walk from Koog-Zaandijk station.'),
          H('잔스 박물관', 'Zaans Museum', '1998년 잔세스칸스 남쪽에 문을 연 잔 지역 생활·산업사 박물관으로, 2009년 베르카더 초콜릿·과자 공장 체험관이 더해졌습니다.', 'A museum of life and industry in the Zaan region, opened in 1998 at the south end of the Zaanse Schans; the Verkade Experience of the chocolate and biscuit factory was added in 2009.', 'Zaans Museum',
            min=60, max=90, s='https://zaansmuseum.nl/en/plan-your-visit/', n='매일 10~17시에 엽니다. 12월 24·26·31일은 16시까지, 12월 25일과 1월 1일엔 쉽니다.|Open daily 10:00–17:00; until 16:00 on 24, 26 and 31 December; closed on 25 December and 1 January.', k=K),
          H('차르 표트르의 집', 'Czar Peter House', '1632년에 지은 목조 오두막으로, 러시아 표트르 대제가 8일 동안 묵었습니다. 1823년부터 돌로 된 건물이 감싸 보호하고 있습니다.', 'A wooden cottage of 1632 where Tsar Peter the Great stayed for eight days, sheltered since 1823 inside a stone hall.', 'Czaar Peterhuisje',
            min=20, max=30),
      ],
      hubs=hubs([A(AMS, '기차로 약 15분|about 15 min by train')], ["['Zaandam', '잔담역']", "['Koog-Zaandijk', '코흐잔데이크역', '잔세스칸스|Zaanse Schans']"]),
      itinerary={'days': [['', 3, 2, 1]]},
      season='잔세스칸스는 일 년 내내 갈 수 있지만 낮에는 단체 관광객이 많아 아침 일찍이 한적합니다.|The Zaanse Schans is open all year but busy with groups by day; go early.',
      stay=village('암스테르담', 'Amsterdam', 'Amsterdam Centraal', '암스테르담 중앙역에서 기차로 약 15분입니다.', 'About 15 min by train from Amsterdam Centraal.', '잔담', 'Zaandam'),
      routes=R(('amsterdam', 'zaandam', 'train', 13, None)),
      transit=dict(modes=['walk', 'bus', 'train'], ko='잔담역 주변은 걸어서 다니고, 잔세스칸스는 코흐잔데이크역에서 걷거나 버스로 갑니다.', en='Walk around Zaandam station; reach the Zaanse Schans on foot from Koog-Zaandijk station or by bus.'),
      daytrips=[('amsterdam', trip('zaandam', '기차로 약 15분. 잔세스칸스 풍차 마을과 잔스 박물관, 표트르 대제가 묵은 오두막을 봅니다.|About 15 min by train: the Zaanse Schans windmills, the Zaans Museum and Peter the Great’s cottage.'))]),
    C(id='volendam', after='zaandam', group_title=NH, ko='폴렌담', en='Volendam', native='Volendam', lat=52.4994, lng=5.0675,
      blurb=['옛 어선과 제방 거리, 높고 뾰족한 모자를 쓰는 여성 전통 의상으로 알려진 마르커르 호숫가의 옛 어촌입니다.',
             'An old fishing town on the Markermeer known for its dyke, old fishing boats and the women’s costume with its high, pointed bonnet.'],
      highlights=[
          H('폴렌담 제방 거리', 'Volendam harbour dyke', '옛 어촌의 제방 거리로, 옛 어선과 생선 가게, 카페가 늘어서 있습니다.', 'The old fishing town’s dyke, lined with old fishing boats, fish stalls and cafés.', 'Haven Volendam',
            min=60, max=90, b='no', n=FREE),
          H('폴렌담 박물관', 'Volendams Museum', '1850~1950년 폴렌담의 전통 의상과 옛 집 안 모습, 가게와 여관을 꾸며 보여 주는 향토 박물관입니다.', 'A local museum of Volendam in 1850–1950, with its traditional costume and rebuilt rooms, a shop and an inn.', 'Volendams Museum',
            min=45, max=60, s='https://www.volendamsmuseum.nl/openingstijden-en-prijzen', n='화~일요일 10~17시에 열고, 월요일은 당분간 11~16시에 엽니다.|Open Tuesday to Sunday 10:00–17:00; on Mondays, for now, 11:00–16:00.', k=K),
          H('마르컨', 'Marken', '1957년까지 조이데르해의 섬이었던 반도 마을로, 초록 목조 가옥이 늘어서 있습니다.', 'A village on a peninsula in the Markermeer, an island in the Zuiderzee until 1957, known for its green wooden houses.', 'Marken', NEAR,
            min=90, max=120, n='폴렌담–마르컨 배는 일 년 내내 다니며 약 30분 걸립니다.|The Volendam–Marken boat runs all year and takes about 30 min.'),
          H('에담', 'Edam', '같은 이름의 치즈가 처음 나온 작은 도시로, 폴렌담과 함께 한 지자체를 이룹니다.', 'The small town that gave its name to Edam cheese, sharing a municipality with Volendam.', 'Edam', NEAR,
            min=60, max=90, b='no', n=FREE),
      ],
      hubs=hubs([A(AMS, '버스로 약 50분|about 50 min by bus')], bus=["['Volendam, Centrum', '폴렌담 센트룸 정류장', '암스테르담 중앙역행 316번 버스|bus 316 to Amsterdam Centraal']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['마르컨|Marken', 3], ['에담|Edam', 4]]},
      season='제방 거리는 일 년 내내 붐비고, 여름 주말엔 특히 관광객이 많습니다.|The dyke is busy all year, especially on summer weekends.',
      stay=village('암스테르담', 'Amsterdam', 'Amsterdam Centraal', '암스테르담 중앙역에서 316번 버스로 약 30분입니다.', 'About 30 min on bus 316 from Amsterdam Centraal.', '폴렌담', 'Volendam'),
      routes=R(('amsterdam', 'volendam', 'bus', 26, {'n': '316번 버스|bus 316'})),
      transit=dict(modes=['walk', 'bus', 'ferry'], ko='마을은 걸어서 다니고, 마르컨은 배로, 에담은 버스로 갑니다.', en='Walk the town; take the boat to Marken and a bus to Edam.'),
      daytrips=[('amsterdam', trip('volendam', '버스로 약 30분. 폴렌담 제방 거리를 걷고 배로 마르컨에 건너갑니다.|About 30 min by bus: Volendam’s dyke, then the boat across to Marken.'))]),
    C(id='alkmaar', after='volendam', group_title=NH, ko='알크마르', en='Alkmaar', native='Alkmaar', lat=52.6317, lng=4.7486,
      blurb=['전통 치즈 시장으로 유명한 노르트홀란트의 도시. 운하로 둘러싸인 구시가에 계량소와 큰 교회가 있습니다.',
             'A North Holland city famous for its traditional cheese market, with the Weigh House and a great church in its canal-ringed old town.'],
      highlights=[
          H('알크마르 치즈 시장', 'Alkmaar Cheese Market', '계량소 앞 바흐 광장에서 흰 옷의 운반꾼들이 치즈를 나르며 옛 거래를 재현합니다.', 'Porters in white carry cheeses across the Waagplein by the Weigh House, re-enacting the old trade.', 'Kaasmarkt Alkmaar',
            min=90, max=120, s='https://www.kaasmarkt.nl/', n='봄~초가을 금요일 10~13시에만 열립니다. 2027년 첫 시장은 3월 26일입니다.|Held only on Friday mornings, 10:00–13:00, from spring to early autumn; the first market of 2027 is on 26 March.', k=K),
          H('네덜란드 치즈 박물관', 'Dutch Cheese Museum', '1983년 계량소 건물에 문을 연 박물관으로, 농장과 공장에서 치즈를 만드는 과정과 치즈 거래를 보여 줍니다.', 'A museum opened in 1983 in the Weigh House, showing how cheese is made on farms and in factories and how it was traded.', 'Hollands Kaasmuseum',
            min=45, max=60, s='https://www.kaasmuseum.nl/openingstijden', n='겨울엔 닫는 기간이 있으니 공식 달력에서 여는 날을 확인하세요.|Closed for part of the winter; check the official calendar.', k=K),
          H('성 라우렌스 교회', 'Grote Sint-Laurenskerk', '1470~1518년에 지은 큰 교회로, 지금도 연주할 수 있는 네덜란드에서 가장 오래된 교회 오르간이 있습니다. 1996년부터는 예배를 드리지 않습니다.', 'A great church built in 1470–1518, home to the oldest playable church organ in the Netherlands; it has not been used for worship since 1996.', 'Grote Sint-Laurenskerk Alkmaar',
            min=30, max=45),
          H('알크마르 시립 박물관', 'Stedelijk Museum Alkmaar', '알크마르와 주변 지역의 역사와 문화를 보여 주는 시립 박물관입니다.', 'The city museum of Alkmaar and its region’s history and culture.', 'Stedelijk Museum Alkmaar',
            min=60, max=90),
      ],
      hubs=hubs([A(AMS, '기차로 약 50분|about 50 min by train')], ["['Alkmaar', '알크마르역']"]),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='치즈 시장은 3월 말~9월 금요일 오전에만 열려 그때 맞춰 가는 사람이 많습니다.|The cheese market runs only on Friday mornings from late March to September, so most visits are timed for it.',
      stay=centre('운하 안쪽 구시가', 'Inside the canal ring', 'Waagplein Alkmaar', '치즈 시장과 교회, 박물관이 모두 걸어서 닿습니다.', 'The cheese market, church and museums are all on foot.'),
      routes=R(('amsterdam', 'alkmaar', 'train', 37, None)),
      transit=dict(modes=['walk', 'bus', 'train'], ko='역에서 구시가까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.', en='The old town is about a 10-minute walk from the station; walk everywhere.'),
      daytrips=[('amsterdam', trip('alkmaar', '기차로 약 40분. 3월 말~9월 금요일 오전엔 치즈 시장이 열립니다.|About 40 min by train; the cheese market runs on Friday mornings from late March to September.'))]),
    C(id='hoorn', after='alkmaar', group_title=NH, ko='호른', en='Hoorn', native='Hoorn', lat=52.6400, lng=5.0590,
      blurb=['마르커르 호숫가의 서프리슬란트 중심 도시. 옛 항구와 증기 기관차 관광 열차가 있습니다.',
             'The traditional capital of West Friesland on the Markermeer, with its old harbour and a heritage steam tram.'],
      highlights=[
          H('로더 스테인 광장', 'Roode Steen', '옛 치즈 시장 광장으로, 계량소와 웨스트프리스 박물관 건물이 있습니다. 1893년에 세운 얀 피터르스존 쿤 동상이 서 있습니다.', 'The old cheese-market square with the Weigh House and the Westfries Museum building; a statue of Jan Pieterszoon Coen has stood here since 1893.', 'Roode Steen Hoorn',
            min=20, max=30, b='no', n=FREE),
          H('호프트 탑', 'Hoofdtoren', '1464년에 만든 나무 부두 옆에 남은 옛 방어탑으로, 1968년부터 카페와 식당으로 쓰입니다.', 'One of Hoorn’s last surviving defence towers, by the harbour jetty first built in 1464; a café-restaurant since 1968.', 'Hoofdtoren Hoorn',
            min=20, max=30, b='no', n=FREE),
          H('호른–메뎀블릭 증기 기관차', 'Hoorn–Medemblik steam tram', '호른에서 메뎀블릭까지 약 20km를 달리는 증기 관광 열차로, 메뎀블릭–엔크하위전 배와 이어 ‘역사의 삼각형’ 하루 여행을 할 수 있습니다.', 'A heritage steam line running about 20 km from Hoorn to Medemblik; with the Medemblik–Enkhuizen boat it makes the Historic Triangle day trip.', 'Museumstoomtram Hoorn-Medemblik',
            min=120, max=240, s='https://www.stoomtram.nl/', n='운행일과 시간표는 공식 누리집에서 확인하세요.|Check the official site for running days and times.'),
      ],
      hubs=hubs([A(AMS, '기차로 약 45분|about 45 min by train')], ["['Hoorn', '호른역']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['증기 기관차|Steam tram', 3]]},
      season='증기 기관차와 메뎀블릭–엔크하위전 배는 운행일이 정해져 있어 시간표를 먼저 확인하세요.|The steam tram and the Medemblik–Enkhuizen boat run on set days; check the timetable first.',
      stay=centre('항구와 로더 스테인 사이', 'Between the harbour and the Roode Steen', 'Roode Steen Hoorn', '옛 항구와 광장, 역이 모두 걸어서 닿습니다.', 'The old harbour, the square and the station are all on foot.'),
      routes=R(('amsterdam', 'hoorn', 'train', 33, None), ('alkmaar', 'hoorn', 'train', 23, None)),
      transit=dict(modes=['walk', 'bus', 'train'], ko='구시가는 걸어서 다닙니다. 증기 기관차는 역 옆에서 떠납니다.', en='Walk the old town; the steam tram leaves from beside the station.'),
      daytrips=[('amsterdam', trip('hoorn', '기차로 약 35분. 옛 항구와 로더 스테인 광장을 보고, 운행일엔 증기 기관차를 탑니다.|About 35 min by train: the old harbour and the Roode Steen, plus the steam tram on running days.'))]),
    C(id='enkhuizen', after='hoorn', group_title=NH, ko='엔크하위전', en='Enkhuizen', native='Enkhuizen', lat=52.7030, lng=5.2920,
      blurb=['중세와 황금시대에 손꼽히게 부유한 어항이자 무역항이던 서프리슬란트의 도시. 옛 조이데르해 문화를 보여 주는 조이데르해 박물관이 있습니다.',
             'A West Friesland town that was one of the richest fishing and trading ports of the Middle Ages and the Golden Age, home to the Zuiderzee Museum.'],
      highlights=[
          H('조이데르해 박물관', 'Zuiderzee Museum', '1948년부터 옛 조이데르해 지역의 문화와 바다 역사를 보여 주는 박물관으로, 1983년 주변 마을의 집과 가게, 공방을 옮겨 지은 야외 마을이 더해졌습니다.', 'A museum of the culture and maritime history of the old Zuiderzee since 1948; an open-air village of houses, shops and workshops rebuilt from around the Zuiderzee was added in 1983.', 'Zuiderzeemuseum',
            min=180, max=240, s='https://www.zuiderzeemuseum.nl/plan-je-reis', n='실내 전시관(스하트하위스)은 매일 10~17시에 엽니다. 야외 마을은 겨울엔 닫고, 2027년 3월 26일부터 박물관 배가 다시 다닙니다.|The indoor museum (Schathuys) opens daily 10:00–17:00; the open-air village is closed in winter, with the museum ferry running again from 26 March 2027.', k=K),
          H('드로메다리스', 'Drommedaris', '엔크하위전의 남쪽 성문으로, 도시에서 가장 유명한 건물입니다.', 'The southern gateway of Enkhuizen and the town’s best-known building.', 'Drommedaris Enkhuizen',
            min=15, max=20, b='no', n=FREE),
          H('서교회', 'Westerkerk', '15세기에 지은 성 호마루스 교회로, 1572년 종교 개혁 뒤 개신교 교회가 됐습니다.', 'The 15th-century church of St Gummarus, Protestant since the Reformation reached Enkhuizen in 1572.', 'Westerkerk Enkhuizen',
            min=20, max=30),
      ],
      hubs=hubs([A(AMS, '기차로 약 1시간 20분|about 1 hr 20 by train')], ["['Enkhuizen', '엔크하위전역', '항구 바로 앞|by the harbour']"]),
      itinerary={'days': [['', 2, 3, 1]]},
      season='조이데르해 박물관 야외 마을은 봄~가을에만 열어 3월 말 이후가 좋습니다.|The Zuiderzee Museum’s open-air village opens only from spring to autumn, so late March onwards is best.',
      stay=centre('역과 항구 주변 구시가', 'Old town by the station and harbour', 'Enkhuizen', '항구와 성문, 박물관이 모두 걸어서 닿습니다.', 'The harbour, the gateway and the museum are all on foot.'),
      routes=R(('hoorn', 'enkhuizen', 'train', 25, None)),
      transit=dict(modes=['walk', 'train', 'ferry'], ko='시내는 걸어서 다닙니다. 박물관 야외 마을엔 봄~가을 박물관 배가 다닙니다.', en='Walk the town; from spring to autumn the museum ferry runs to the open-air village.'),
      daytrips=[('hoorn', trip('enkhuizen', '기차로 약 25분. 조이데르해 박물관과 드로메다리스 성문을 봅니다.|About 25 min by train: the Zuiderzee Museum and the Drommedaris gateway.'))]),
    C(id='texel', after='enkhuizen', group_title=NH, ko='텍설', en='Texel', native='Texel', lat=53.0540, lng=4.7970,
      blurb=['와덴해 서프리지아 제도에서 가장 크고 사람이 많이 사는 섬. 서쪽 해안 전체가 사구 국립공원이고 물범 보호소가 있습니다.',
             'The largest and most populated of the West Frisian Islands in the Wadden Sea, its whole west coast a dune national park, with a seal sanctuary.'],
      highlights=[
          H('에코마레', 'Ecomare', '와덴해와 북해 자연 센터로, 물범과 새 보호소에 자연 박물관과 수족관을 함께 운영합니다. 물범 15마리를 영구히 돌봅니다.', 'The Wadden Sea and North Sea centre, combining a seal and bird sanctuary with a natural history museum and aquarium; fifteen seals live here permanently.', 'Ecomare Texel',
            min=120, max=150),
          H('텍설 사구 국립공원', 'Dunes of Texel National Park', '섬 서쪽의 모든 사구와 남북 끝의 넓은 해안 평지를 아우르는 약 43km² 국립공원으로, 2002년에 지정됐습니다.', 'About 43 km² of dunes along the whole west side of the island and the coastal plains at its northern and southern tips, a national park since 2002.', 'Nationaal Park Duinen van Texel',
            min=90, max=180, b='no', n=FREE),
          H('카프 스킬 해양 박물관', 'Kaap Skil Museum', '오우데스힐트의 해양 박물관으로, 텍설 앞바다가 해운의 요지였던 17~18세기를 다룹니다.', 'A maritime museum in Oudeschild about the 17th and 18th centuries, when the roads off Texel were a hub of shipping.', 'Museum Kaap Skil',
            min=90, max=120),
          H('에이를란트 등대', 'Eierland Lighthouse', '섬 최북단 끝에 선 새빨간 등대로, 텍설 사진에 자주 나옵니다.', 'The bright red lighthouse on the island’s northern tip, seen in countless photos of Texel.', 'Vuurtoren Texel',
            min=30, max=60),
          H('덴부르흐', 'Den Burg', '섬 한가운데의 중심 마을로, 상점과 식당이 모여 있습니다.', 'The main village in the middle of the island, with its shops and restaurants.', 'Den Burg Texel',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([A(AMS, '기차와 페리로 약 2시간 30분|about 2 hr 30 by train and ferry')], ["['Den Helder', '덴헬더르역', 'TESO 페리 선착장까지 버스|bus to the TESO ferry']"],
                port=["['TESO ferry terminal, ’t Horntje', '트 호른처 TESO 페리 터미널', '덴헬더르행 페리 약 20분|ferry to Den Helder, about 20 min']"]),
      itinerary={'days': [['', 5, 1, 2], ['', 3, 4]]},
      season='여름엔 해변과 자전거 여행객으로 붐빕니다. 겨울에도 페리는 다니지만 섬은 조용합니다.|Busy with beachgoers and cyclists in summer; the ferry runs in winter too, when the island is quiet.',
      stay=centre('덴부르흐', 'Den Burg', 'Den Burg Texel', '섬 한가운데 마을이라 섬 어디든 가기 좋습니다.', 'In the middle of the island, handy for everywhere.'),
      routes=R(('amsterdam', 'texel', 'mixed', 148, {'n': '기차로 덴헬더르, 33번 버스, TESO 페리(약 20분)|train to Den Helder, bus 33, then the TESO ferry (about 20 min)'})),
      transit=dict(modes=['bus', 'ferry', 'walk'], ko='덴헬더르역에서 버스로 TESO 선착장에 가서 페리를 탑니다. 섬 안은 버스로 다닙니다.', en='Take a bus from Den Helder station to the TESO ferry; get around the island by bus.'),
      daytrips=[]),
    # ——— South Holland ———
    C(id='gouda', after='leiden', group_title=ZH, ko='하우다', en='Gouda', native='Gouda', lat=52.0117, lng=4.7106,
      blurb=['로테르담과 위트레흐트 사이의 도시로, 하우다 치즈와 스트루프와플, 15세기 시청으로 유명합니다.',
             'A city between Rotterdam and Utrecht, famous for Gouda cheese, stroopwafels and its 15th-century city hall.'],
      highlights=[
          H('하우다 시청', 'Gouda City Hall', '마르크트 광장 한가운데에 선 15세기 시청으로, 네덜란드에서 가장 오래된 고딕 시청 가운데 하나입니다.', 'The 15th-century city hall in the middle of the Markt, one of the oldest Gothic town halls in the Netherlands.', 'Stadhuis Gouda',
            min=15, max=30, b='no', n=FREE),
          H('성 요한 교회', 'Sint-Janskerk', '길이 123m로 네덜란드에서 가장 긴 고딕 교회로, 스테인드글라스 연작 ‘하우다 유리창’으로 유명합니다.', 'At 123 m the longest church in the Netherlands, a Gothic church famous for its series of stained-glass windows.', 'Sint-Janskerk Gouda',
            min=45, max=60, c='sun', s='https://sintjan.com/', n='월~토요일 10~16시에 열고 일요일엔 쉽니다.|Open Monday to Saturday 10:00–16:00; closed on Sundays.', k=K),
          H('하우다 계량소', 'Goudse Waag', '1668년 피터르 포스트의 설계로 마르크트 광장에 지은 계량소로, 지금은 박물관입니다.', 'The weigh house built on the Markt in 1668 to a design by Pieter Post, now a museum.', 'Goudse Waag',
            min=45, max=60, s='https://goudsewaag.nl/', n='11월~3월엔 매일 10~16시, 4~10월엔 10~17시에 엽니다. 왕의 날과 12월 25일, 1월 1일엔 쉽니다.|Open daily 10:00–16:00 from November to March and 10:00–17:00 from April to October; closed on King’s Day, 25 December and 1 January.', k=K),
          H('하우다 박물관', 'Museum Gouda', '성 요한 교회 뒤편에 있는 하우다 시립 박물관입니다.', 'The city museum, just behind the Sint-Janskerk.', 'Museum Gouda',
            min=60, max=90, c='mon', s='https://www.museumgouda.nl/', n='화~일요일 11~17시에 열고 월요일엔 쉽니다.|Open Tuesday to Sunday 11:00–17:00; closed on Mondays.', k=K),
      ],
      hubs=hubs([A(RTM, '로테르담|Rotterdam'), A(AMS, '기차로 약 1시간|about 1 hr by train')], ["['Gouda', '하우다역']"]),
      itinerary={'days': [['', 1, 3, 2, 4]]},
      season='성 요한 교회는 일요일에 쉽니다. 구시가가 작아 하루면 충분합니다.|The Sint-Janskerk is closed on Sundays; the compact centre fits in a day.',
      stay=centre('마르크트 광장 주변', 'Around the Markt', 'Markt Gouda', '시청과 교회, 계량소가 모두 걸어서 닿습니다.', 'The city hall, church and weigh house are all on foot.'),
      routes=R(('rotterdam', 'gouda', 'train', 18, None), ('utrecht', 'gouda', 'train', 18, None)),
      transit=dict(modes=['walk', 'bus', 'train'], ko='역에서 마르크트 광장까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.', en='The Markt is about a 10-minute walk from the station; walk everywhere.'),
      daytrips=[('rotterdam', trip('gouda', '기차로 약 20분. 마르크트 광장의 시청과 계량소, 스테인드글라스로 유명한 성 요한 교회를 봅니다.|About 20 min by train: the city hall and weigh house on the Markt and the Sint-Janskerk’s stained glass.')),
                ('utrecht', trip('gouda', '기차로 약 20분. 시청과 계량소, 성 요한 교회를 봅니다. 교회는 일요일에 쉽니다.|About 20 min by train: the city hall, weigh house and Sint-Janskerk (closed on Sundays).'))]),
    C(id='dordrecht', after='gouda', group_title=ZH, ko='도르드레흐트', en='Dordrecht', native='Dordrecht', lat=51.8133, lng=4.6690,
      blurb=['여러 강에 둘러싸인 섬 위의 도시로, 자위트홀란트에서 다섯째로 큰 도시입니다. 옛 항구와 큰 교회, 비스보스 국립공원이 가깝습니다.',
             'South Holland’s fifth-largest city, on an island ringed by rivers, with old harbours, a great church and the Biesbosch National Park nearby.'],
      highlights=[
          H('도르드레흐트 대교회', 'Grote Kerk Dordrecht', '브라반트 고딕 양식의 십자형 바실리카로 도시에서 가장 큰 교회입니다. 탑은 끝내 완성되지 않았습니다.', 'A Brabantine Gothic cross basilica, the city’s largest church, with a tower that was never finished.', 'Grote Kerk Dordrecht',
            min=30, max=60),
          H('도르드레흐트 미술관', 'Dordrechts Museum', '1842년에 생겨 1904년부터 지금 자리에 있는 미술관으로, 주로 회화를 소장합니다.', 'An art museum founded in 1842 and in its present building since 1904, mainly paintings.', 'Dordrechts Museum',
            min=90, max=120),
          H('판 게인의 집', 'Huis Van Gijn', '시몬 판 게인이 살던 집을 그대로 보여 주는 박물관으로, 100여 년 전 생활 모습을 볼 수 있습니다.', 'The home of Simon van Gijn kept as if time had stood still, showing life a century and more ago.', 'Huis Van Gijn',
            min=60, max=90),
          H('흐로트호프트 성문', 'Groothoofdspoort', '지금도 남아 있는 옛 성문으로, 1969~1975년에 복원했습니다.', 'A surviving city gate, restored in 1969–1975.', 'Groothoofdspoort',
            min=15, max=20, b='no', n=FREE),
          H('비스보스 국립공원', 'Biesbosch National Park', '조수 간만이 있는 민물 습지와 개울, 버드나무 숲이 특징인 강 하구의 국립공원입니다.', 'A national park of freshwater tidal wetlands, creeks and willow forests between the rivers.', 'Nationaal Park De Biesbosch', NEAR,
            min=180, max=240),
      ],
      hubs=hubs([A(RTM, '로테르담|Rotterdam'), A(AMS, '기차로 약 1시간|about 1 hr by train')], ["['Dordrecht', '도르드레흐트역']"]),
      itinerary={'days': [['', 1, 4, 3, 2]], 'trips': [['비스보스 국립공원|Biesbosch', 5]]},
      season='옛 항구 주변 구시가는 실내 박물관이 많아 계절을 덜 탑니다.|The old town has plenty of indoor museums, so any season works.',
      stay=centre('옛 항구 주변 구시가', 'Old town around the harbours', 'Grote Kerk Dordrecht', '교회와 박물관, 옛 항구가 모두 걸어서 닿습니다.', 'The church, museums and old harbours are all on foot.'),
      routes=R(('rotterdam', 'dordrecht', 'train', 15, None)),
      transit=dict(modes=['walk', 'bus', 'train', 'ferry'], ko='시내는 걸어서 다니고, 로테르담과는 기차나 워터버스로 오갑니다.', en='Walk the centre; travel to Rotterdam by train or waterbus.'),
      daytrips=[('rotterdam', trip('dordrecht', '기차로 약 15분. 옛 항구와 대교회, 판 게인의 집을 봅니다.|About 15 min by train: the old harbours, the Grote Kerk and Huis Van Gijn.'))]),
    C(id='kinderdijk', after='dordrecht', group_title=ZH, ko='킨더다이크', en='Kinderdijk', native='Kinderdijk', lat=51.8840, lng=4.6390,
      blurb=['로테르담 동쪽 약 15km, 레크강과 노르트강이 만나는 곳의 마을. 1740년쯤 세운 풍차 19기가 1997년 유네스코 세계유산이 됐습니다.',
             'A village about 15 km east of Rotterdam where the Lek and Noord rivers meet; its 19 windmills, built around 1740, became a UNESCO World Heritage Site in 1997.'],
      highlights=[
          H('킨더다이크 풍차', 'Kinderdijk windmills', '알블라서바르트 간척지의 물을 빼려고 1738~1740년에 세운 풍차 19기로, 세계에서 옛 풍차가 가장 많이 모인 곳입니다.', 'Nineteen mills built mostly in 1738–1740 to drain the Alblasserwaard polder, the largest group of classic windmills in the world.', 'Kinderdijk',
            min=120, max=180, s='https://kinderdijk.nl/en/opening-hours/', n='11월 2일~12월 말엔 10:30~16시에 엽니다. 12월 25일과 2027년 1월 4~21일엔 닫습니다.|Open 10:30–16:00 from 2 November to the end of December; closed on 25 December and from 4 to 21 January 2027.', k=K),
          H('풍차 내부', 'Museum mills', '풍차 가운데 세 곳은 안에 들어가 볼 수 있습니다. 풍차 줄은 걷거나 자전거로 둘러봐야 잘 보입니다.', 'Three of the mills are open inside; the rows of mills are best seen on foot or by bike.', 'Museummolen Nederwaard Kinderdijk',
            min=45, max=60, s='https://kinderdijk.nl/en/opening-hours/'),
      ],
      hubs=hubs([A(RTM, '로테르담|Rotterdam'), A(AMS, '대중교통으로 약 1시간 40분|about 1 hr 40 by public transport')],
                bus=["['Kinderdijk, Molenkade', '킨더다이크 몰렌카더 정류장', '489번 버스|bus 489']"]),
      itinerary={'days': [['', 1, 2]]},
      season='겨울엔 문 여는 시간이 짧고, 2027년 1월 4~21일엔 닫습니다.|Shorter hours in winter; closed from 4 to 21 January 2027.',
      stay=village('로테르담', 'Rotterdam', 'Rotterdam Centraal', '로테르담에서 메트로와 489번 버스로 약 1시간 10분입니다.', 'About 1 hr 10 by metro and bus 489 from Rotterdam.', '킨더다이크', 'Kinderdijk'),
      routes=R(('rotterdam', 'kinderdijk', 'mixed', 72, {'n': '메트로 A선으로 크랄링서 조옴, 489번 버스|metro A to Kralingse Zoom, then bus 489'})),
      transit=dict(modes=['bus', 'walk', 'ferry'], ko='로테르담에서 버스나 워터버스로 오고, 풍차 사이는 걸어서 다닙니다.', en='Come from Rotterdam by bus or waterbus and walk between the mills.'),
      daytrips=[('rotterdam', trip('kinderdijk', '메트로와 버스로 약 1시간 10분. 세계유산 풍차 19기를 걸어서 둘러봅니다.|About 1 hr 10 by metro and bus: walk among the 19 World Heritage windmills.'))]),
]


def fix_itineraries():
    s = rd('itinerary-central.ts')
    for old, new in ITIN:
        assert s.count(old) == 1, old
        s = s.replace(old, new)
    for c in CITIES:
        key = f"'{c['id']}'" if '-' in c['id'] else c['id']
        it = c['itinerary']
        days = ', '.join('[' + ', '.join([js(d[0])] + [str(n) for n in d[1:]]) + ']' for d in it['days'])
        body = f'days: [{days}]'
        if it.get('trips'):
            body += ', trips: [' + ', '.join('[' + ', '.join([js(t[0])] + [str(n) for n in t[1:]]) + ']' for t in it['trips']) + ']'
        s, n = re.subn(rf"^  {re.escape(key)}: \{{.*\}},\n", f'  {key}: {{ {body} }},\n', s, flags=re.M)
        assert n == 1, c['id']
    wr('itinerary-central.ts', s)


if __name__ == '__main__':
    own = []
    for c in CITIES:
        own += c['daytrips']
        c['daytrips'] = []
    T.CITIES = CITIES
    T.main()
    fix_itineraries()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    # carry the old pins over: geo.ts pins came from geo.json/geo-nom/geo-wd/geo-wiki (Zaanse Schans, Kinderdijk) or
    # geo-manual (Volendam); copy them into geo-manual under the new ids before the old sights go
    g = json.load(open(GEO))
    old = {'amsterdam-h8': [52.47505, 4.81798, 'moved from amsterdam-h8 (OSM Zaanse Schans + Wikidata)'],
           'rotterdam-h7': [51.8887, 4.6357, 'moved from rotterdam-h7 (OSM Kinderdijk + Wikidata)']}
    if 'amsterdam-h9' in g:
        old['amsterdam-h9'] = g['amsterdam-h9']
    for o, n in MOVED.items():
        if o in old:
            g[n] = old[o]
    json.dump(g, open(GEO, 'w'), ensure_ascii=False, indent=2)
    open(GEO, 'a').write('\n')
    for hid in MOVED:
        remove_sight(hid)
    print(len(CITIES), 'cities')
