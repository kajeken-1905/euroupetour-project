#!/usr/bin/env python3
"""Norway batch 1 (2026-12-12, user approved): football and regional towns — Drøbak and Eidsvoll (new Akershus group),
Sarpsborg, Drammen, Hamar, Sandefjord, Notodden, Skien, Grimstad, Mandal, Haugesund, Molde, Narvik and Harstad.
Groups follow the official county numbering (Oslo first); Akershus sits between Østfold and Buskerud.

Sources: English and Norwegian Wikipedia for facts (Eidsvoll constitution 17 May 1814; Oscarsborg sank the Blücher on
9 April 1940; Heddal stave church, Norway's largest; Rjukan–Notodden industrial heritage UNESCO 2015; Hamar cathedral
ruins under a glass shelter (1998); Haraldshaugen national monument 1872; Trondenes church, the northernmost medieval
stone church; Adolf gun at Trondenes). Town coordinates from Wikipedia. Travel times are the usual Vy, Ruter, NOR-WAY
and regional bus times. Run once."""
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_it_b1_cities import hubs

FREE = '무료입니다.|Free.'
CHECK = '운영 시간은 계절마다 달라 현지에서 확인하세요.|Hours change with the season; check locally.'
SUMMER = '여름철 위주로 엽니다. 운영 기간을 미리 확인하세요.|Mainly open in summer; check the season before you go.'
OSL = "['Oslo Gardermoen (OSL)', '오슬로 가르데르모엔 공항 (OSL)']"
TRF = "['Sandefjord Torp (TRF)', '산데피오르 토르프 공항 (TRF)', '저비용 항공|low-cost carriers']"
KRS = "['Kristiansand Kjevik (KRS)', '크리스티안산 공항 (KRS)']"
SVG = "['Stavanger Sola (SVG)', '스타방에르 공항 (SVG)']"
HAU = "['Haugesund Karmøy (HAU)', '하우게순 공항 (HAU)', '카르뫼이섬|on Karmøy']"
MOL = "['Molde Årø (MOL)', '몰데 공항 (MOL)', '시내 동쪽 약 5km|about 5 km east of town']"
EVE = "['Harstad/Narvik Evenes (EVE)', '하르스타·나르비크 에베네스 공항 (EVE)']"


def R(*rows):
    out = ''
    for a, b, m, n, note in rows:
        out += f"  r('{a}', '{b}', '{m}', {n}" + (f", {{ n: '{note}' }}" if note else '') + '),\n'
    return [('routes-central.ts', r"^  r\('oslo', 'halden', 'train', 105\),\n", out)]


def C(**k):
    d = dict(country='no', hubs_file='hubs-central.ts', hubs_before='  // —— is ——\n', itin_file='itinerary-north.ts',
             itin_before='  sigtuna: ', visit_file='visit-nordic.ts', visit_after=r"^  'kristiansund-h5': v\(.*\),\n",
             stay_before='  oslo: [', transit_before='  oslo: {', apps='', places=None, daytrips=[])
    d.update(k)
    return d


def walk(ko, en, modes=('walk', 'bus', 'taxi')):
    return dict(modes=list(modes), ko=ko, en=en)


def town(ko, en, q, note):
    return [(ko, en, q, '처음 가는 여행에 추천|Best for a first visit', note)]


OF, BU, IN, VE, TE, AG, RO, MR, NO, TR = ('외스트폴', '부스케루', '인란데트', '베스트폴', '텔레마르크', '아그데르', '로갈란',
                                          '뫼레오그롬스달', '노를란', '트롬스')

CITIES = [
    # ——— Akershus (new group, added after Østfold by new_group) ———
    C(id='drobak', after='halden', group_title=None, ko='드뢰바크', en='Drøbak', native='Drøbak', lat=59.6633, lng=10.6303,
      blurb=['오슬로 피오르가 가장 좁아지는 곳의 하얀 목조 가옥 마을. 1940년 독일 순양함 블뤼허를 침몰시킨 오스카르스보르그 요새가 바로 앞 섬에 있습니다.',
             'A village of white wooden houses where the Oslofjord narrows, facing the island fortress of Oscarsborg that sank the German cruiser Blücher in 1940.'],
      highlights=[
          H('드뢰바크 옛 마을과 광장', 'Drøbak old town & square', '18~19세기 하얀 목조 가옥이 이어지는 골목과 작은 광장, 항구가 걸어서 한 바퀴입니다.', 'Lanes of 18th- and 19th-century white wooden houses, a small square and the harbour, all in one short walk.', 'Drøbak torget',
            min=60, max=90, b='no', n=FREE),
          H('오스카르스보르그 요새', 'Oscarsborg Fortress', '피오르 한가운데 섬의 19세기 요새로, 1940년 4월 9일 오슬로로 향하던 독일 순양함 블뤼허를 침몰시켰습니다.', 'The 19th-century island fortress in the fjord that sank the German cruiser Blücher on its way to Oslo on 9 April 1940.', 'Oscarsborg festning',
            min=120, max=180, n='드뢰바크에서 배로 건너갑니다. ' + SUMMER.split('|')[0] + '|Reached by boat from Drøbak. ' + SUMMER.split('|')[1]),
          H('트레고르덴 크리스마스 하우스', 'Tregaardens Julehus', '광장 옆 옛 목조 건물에 1년 내내 문을 여는 크리스마스 가게로, 드뢰바크는 ‘산타의 마을’로 알려져 있습니다.', 'A year-round Christmas shop in an old wooden house by the square — Drøbak styles itself Father Christmas’s town.', 'Tregaardens Julehus Drøbak',
            min=20, max=30, b='no'),
      ],
      hubs=hubs([OSL], ["['Drøbak', '드뢰바크 버스 정류장', '오슬로행 루테르 버스|Ruter buses to Oslo']"], None,
                ["['Drøbak brygge', '드뢰바크 선착장', '여름철 오슬로행 배 · 오스카르스보르그행 배|summer boats to Oslo and Oscarsborg']"]),
      itinerary={'days': [['', 1, 3]], 'trips': [['오스카르스보르그|Oscarsborg', 2]]},
      season='5~9월이 좋습니다. 오스카르스보르그 배와 오슬로행 여름 배는 여름에만 다닙니다.|May–September; the boats to Oscarsborg and the summer boat from Oslo run only in summer.',
      stay=village('오슬로', 'Oslo', 'Oslo', '버스로 약 1시간입니다.', 'About 1 hr by bus.', '드뢰바크', 'Drøbak'),
      routes=R(('oslo', 'drobak', 'bus', 60, None)),
      transit=walk('마을은 걸어서 다니고, 요새엔 배로 갑니다.', 'Walk the village; boats cross to the fortress.', ('walk', 'bus', 'ferry')),
      daytrips=[('oslo', trip('drobak', '버스로 약 1시간. 피오르 가 목조 마을과 오스카르스보르그 요새를 봅니다.|About 1 hr by bus: the fjord-side wooden village and Oscarsborg Fortress.'))]),
    C(id='eidsvoll', after='drobak', group_title=None, ko='에이드스볼', en='Eidsvoll', native='Eidsvoll', lat=60.3256, lng=11.1626,
      blurb=['1814년 노르웨이 헌법이 만들어진 곳. 헌법 제정 회의가 열린 저택 에이드스볼 건물이 그대로 남아 있고, 미에사 호수를 오가는 오래된 외륜선이 이곳에서 출발합니다.',
             'Where Norway’s constitution was written in 1814: the manor where the assembly met still stands, and an old paddle steamer sets off from here up Lake Mjøsa.'],
      highlights=[
          H('에이드스볼 건물', 'Eidsvoll House (Eidsvollsbygningen)', '1814년 헌법 제정 회의가 열린 저택으로, 5월 17일 헌법이 서명된 회의실이 당시 모습으로 복원돼 있습니다.', 'The manor where the constituent assembly met in 1814; the hall where the constitution was signed on 17 May is restored as it was.', 'Eidsvollsbygningen',
            min=60, max=90, n=CHECK),
          H('스키블라드네르 외륜선', 'Skibladner paddle steamer', '1856년 만든 세계에서 가장 오래된 운항 중인 외륜선으로, 여름에 미에사 호수를 따라 하마르·릴레함메르까지 갑니다.', 'Built in 1856, the world’s oldest paddle steamer still in service, sailing Lake Mjøsa to Hamar and Lillehammer in summer.', 'Skibladner Eidsvoll',
            min=120, max=360, b='rec', n='여름(6~8월)에만 운항합니다.|Sails in summer (June–August) only.'),
      ],
      hubs=hubs([OSL], None, ["['Eidsvoll Verk', '에이드스볼 베르크역', '오슬로행 지역 열차 · 에이드스볼 건물까지 걸어서 약 20분|local trains to Oslo; about 20 min walk to Eidsvoll House']"]),
      itinerary={'days': [['', 1]], 'trips': [['스키블라드네르|Skibladner', 2]]},
      season='5월 17일 헌법의 날 전후가 가장 뜻깊고, 외륜선은 여름에만 다닙니다.|Most meaningful around Constitution Day on 17 May; the paddle steamer runs only in summer.',
      stay=village('오슬로', 'Oslo', 'Oslo', '기차로 약 40분입니다.', 'About 40 min by train.', '에이드스볼', 'Eidsvoll'),
      routes=R(('oslo', 'eidsvoll', 'train', 40, None)),
      transit=walk('역에서 에이드스볼 건물까지 걸어서 갑니다.', 'Walk from the station to Eidsvoll House.', ('walk', 'bus', 'taxi')),
      daytrips=[('oslo', trip('eidsvoll', '기차로 약 40분. 1814년 헌법이 만들어진 에이드스볼 건물을 봅니다.|About 40 min by train: Eidsvoll House, where the 1814 constitution was written.'))]),
    # ——— Østfold ———
    C(id='sarpsborg', after='fredrikstad', group_title=OF, ko='사릅스보르그', en='Sarpsborg', native='Sarpsborg', lat=59.2858, lng=11.1119,
      blurb=['1016년 성 올라프가 세운 노르웨이에서 손꼽히게 오래된 도시. 글로마강의 거대한 사릅스폭포와 중세 교회 터를 품은 야외 박물관이 있습니다.',
             'One of Norway’s oldest towns, founded by St Olaf in 1016, beside the mighty Sarpsfossen falls on the Glomma, with an open-air museum around medieval church ruins.'],
      highlights=[
          H('보르가르쉬셀 박물관', 'Borgarsyssel Museum', '중세 성 니콜라스 교회 터를 중심으로 옛 농가와 건물을 옮겨 놓은 야외 박물관입니다.', 'An open-air museum of old farmhouses gathered around the ruins of the medieval St Nicholas church.', 'Borgarsyssel Museum Sarpsborg',
            min=60, max=90, n=CHECK),
          H('사릅스폭포', 'Sarpsfossen', '글로마강이 한꺼번에 떨어지는 폭포로, 흐르는 물의 양으로는 유럽에서 손꼽히게 큰 폭포입니다.', 'The Glomma tumbling over in one great rush — by volume of water, one of Europe’s mightiest falls.', 'Sarpsfossen',
            min=20, max=30, b='no', n=FREE),
          H('하프스룬 저택', 'Hafslund Manor', '18세기 바로크 저택과 정원으로, 사릅스폭포 위쪽 언덕에 있습니다.', 'An 18th-century Baroque manor and gardens on the hill above Sarpsfossen.', 'Hafslund hovedgård',
            min=30, max=45, n='정원은 자유롭게 걷고, 건물 안은 안내 관람 때만 들어갑니다.|Walk the gardens freely; the house opens for guided visits only.'),
      ],
      hubs=hubs([OSL, TRF], ["['Sarpsborg bussterminal', '사릅스보르그 버스터미널']"], ["['Sarpsborg', '사릅스보르그역', '오슬로·할덴·예테보리 방면|trains to Oslo, Halden and Gothenburg']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='5~9월이 좋고, 봄 눈 녹을 때 폭포가 가장 웅장합니다.|May–September; the falls are at their mightiest in the spring melt.',
      stay=town('사릅스보르그 시내', 'Sarpsborg centre', 'Sarpsborg', '역과 시내가 가깝고, 프레드릭스타드도 기차로 약 15분입니다.|The station is close to town; Fredrikstad is about 15 min by train.'),
      routes=R(('oslo', 'sarpsborg', 'train', 75, None), ('fredrikstad', 'sarpsborg', 'train', 15, None)),
      transit=walk('시내는 걸어서 다니고, 박물관과 폭포는 버스로도 갑니다.', 'Walk the centre; buses reach the museum and the falls.'),
      daytrips=[('fredrikstad', trip('sarpsborg', '기차로 약 15분. 사릅스폭포와 중세 교회 터의 야외 박물관을 봅니다.|About 15 min by train: Sarpsfossen and the open-air museum by the medieval church ruins.'))]),
    # ——— Buskerud ———
    C(id='drammen', after='kongsberg', group_title=BU, ko='드람멘', en='Drammen', native='Drammen', lat=59.7378, lng=10.205,
      blurb=['드람멘강 하구의 도시로, 강변 산책로와 광장이 시원합니다. 산속을 나선형으로 파고 올라가는 터널 도로 스피랄렌 끝에서 도시와 피오르가 내려다보입니다.',
             'A river-mouth city with breezy riverside walks and squares; the Spiralen road corkscrews up inside the hill to a view over the town and fjord.'],
      highlights=[
          H('스피랄렌', 'Spiralen', '산속에서 여섯 바퀴를 돌며 올라가는 1960년대 터널 도로로, 꼭대기 전망대와 숲길이 있습니다.', 'A 1960s tunnel road that corkscrews six times inside the hill, with a lookout and forest trails at the top.', 'Spiralen Drammen',
            min=45, max=90, b='no'),
          H('드람멘 박물관', 'Drammen Museum', '18세기 마리엔뤼스트 저택과 정원에 자리한 박물관으로, 이 지방의 생활과 미술을 보여 줍니다.', 'A museum in the 18th-century Marienlyst manor and gardens, on the region’s life and art.', 'Drammens Museum',
            min=60, max=90, n=CHECK),
          H('브라게르네스 광장과 강변', 'Bragernes Square & riverside', '분수가 있는 넓은 광장과 강을 따라 이어지는 산책로로, 여름엔 강변 카페가 붐빕니다.', 'The broad fountain square and the promenades along the river, busy with riverside cafés in summer.', 'Bragernes torg',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([OSL, TRF], ["['Drammen bussterminal', '드람멘 버스터미널']"], ["['Drammen', '드람멘역', '오슬로·베르겐선·남부선|trains to Oslo, the Bergen Line and the south']"]),
      itinerary={'days': [['', 3, 2]], 'trips': [['스피랄렌|Spiralen', 1]]},
      season='5~9월 강변이 가장 활기찹니다.|May–September, when the riverside is liveliest.',
      stay=town('강변 시내', 'Riverside centre', 'Drammen', '역과 광장, 강변 산책로가 걸어서 닿습니다.|The station, square and river walks on foot.'),
      routes=R(('oslo', 'drammen', 'train', 35, None), ('kongsberg', 'drammen', 'train', 30, None)),
      transit=walk('시내는 걸어서 다니고, 스피랄렌은 버스나 차로 오릅니다.', 'Walk the centre; take a bus or car up the Spiralen.'),
      daytrips=[('oslo', trip('drammen', '기차로 약 35분. 강변 도시와 나선 터널 도로 스피랄렌을 봅니다.|About 35 min by train: the river city and the corkscrew Spiralen road.'))]),
    # ——— Innlandet ———
    C(id='hamar', after='lillehammer', group_title=IN, ko='하마르', en='Hamar', native='Hamar', lat=60.7945, lng=11.068,
      blurb=['노르웨이에서 가장 큰 호수 미에사 가의 도시. 유리 지붕 아래 보존된 중세 대성당 터와 철도 박물관, 1994년 올림픽 빙상장 ‘바이킹 배’가 있습니다.',
             'A town on Lake Mjøsa, Norway’s largest lake, with medieval cathedral ruins under a glass roof, the national railway museum and the “Viking ship” rink of the 1994 Olympics.'],
      highlights=[
          H('돔키르케오덴 (대성당 유적)', 'Domkirkeodden (cathedral ruins)', '중세 하마르 대성당의 아치 기둥을 거대한 유리 보호 지붕이 덮고 있으며, 옆에 지방 박물관과 옛 건물들이 있습니다.', 'The arches of Hamar’s medieval cathedral sheltered under a vast glass roof, with a regional museum and old buildings around it.', 'Domkirkeodden Hamar',
            min=90, max=120, n=CHECK),
          H('노르웨이 철도 박물관', 'Norwegian Railway Museum', '호숫가에 옛 기관차와 객차, 역사 건물을 모아 놓은 국립 철도 박물관입니다.', 'The national railway museum by the lake, full of old locomotives, carriages and station buildings.', 'Norsk jernbanemuseum Hamar',
            min=60, max=120, n=CHECK),
          H('바이킹 배 빙상장', 'Vikingskipet', '뒤집힌 바이킹 배 모양의 1994년 릴레함메르 올림픽 스피드스케이트 경기장입니다.', 'The speed-skating hall of the 1994 Lillehammer Olympics, shaped like an upturned Viking ship.', 'Vikingskipet Hamar',
            min=20, max=60, b='no'),
      ],
      hubs=hubs([OSL], ["['Hamar skysstasjon', '하마르 버스 정류장']"], ["['Hamar', '하마르역', '오슬로·릴레함메르·트론헤임 방면|trains to Oslo, Lillehammer and Trondheim']"],
                ["['Hamar brygge', '하마르 선착장', '여름철 스키블라드네르 외륜선|Skibladner paddle steamer in summer']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='5~9월이 좋고, 여름엔 외륜선을 타고 호수를 건넙니다.|May–September; in summer cross the lake by paddle steamer.',
      stay=town('하마르 시내', 'Hamar centre', 'Hamar', '역과 호숫가, 식당이 가깝습니다.|Near the station, lakeshore and restaurants.'),
      routes=R(('oslo', 'hamar', 'train', 80, None), ('lillehammer', 'hamar', 'train', 40, None), ('hamar', 'trondheim', 'train', 360, None)),
      transit=walk('시내는 걸어서 다니고, 대성당 유적은 호숫가 길로 걸어서 약 25분입니다.', 'Walk the centre; the cathedral ruins are about 25 min along the lakeshore.'),
      daytrips=[('lillehammer', trip('hamar', '기차로 약 40분. 유리 지붕 아래 대성당 유적과 철도 박물관을 봅니다.|About 40 min by train: the glass-roofed cathedral ruins and the railway museum.'))]),
    # ——— Vestfold ———
    C(id='sandefjord', after='tonsberg', group_title=VE, ko='산데피오르', en='Sandefjord', native='Sandefjord', lat=59.1313, lng=10.2223,
      blurb=['20세기 남극 포경의 중심이었던 항구 도시. 포경 박물관과 바다를 향한 포경 기념비, 바이킹 배가 나온 고크스타 고분이 있습니다.',
             'The port that led 20th-century Antarctic whaling, with a whaling museum, a whaling monument facing the sea and the Gokstad mound where a Viking ship was found.'],
      highlights=[
          H('포경 박물관', 'Whaling Museum (Hvalfangstmuseet)', '산데피오르가 이끈 남극 포경의 역사와 실물 크기 대왕고래 모형을 보여 주는 박물관입니다.', 'The story of the Antarctic whaling Sandefjord led, with a life-size blue whale model.', 'Hvalfangstmuseet Sandefjord',
            min=60, max=90, n=CHECK),
          H('포경 기념비', 'Whaling Monument', '항구 가 둥근 분수 위에 고래와 작살잡이 배를 새긴 1960년 기념 조형물입니다.', 'The 1960 monument on the harbour, a whale and catcher boat rising from a round fountain.', 'Hvalfangstmonumentet Sandefjord',
            min=10, max=15, b='no', n=FREE),
          H('고크스타 고분', 'Gokstad mound', '1880년 거의 완전한 바이킹 배가 발굴된 9세기 무덤 언덕으로, 배는 지금 오슬로에 있습니다.', 'The 9th-century burial mound where an almost complete Viking ship was dug up in 1880; the ship is now in Oslo.', 'Gokstadhaugen',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([TRF, OSL], ["['Sandefjord bussterminal', '산데피오르 버스터미널']"], ["['Sandefjord', '산데피오르역', '오슬로·시엔 방면|trains to Oslo and Skien']"],
                ["['Sandefjord ferjeterminal', '산데피오르 페리 터미널', '스웨덴 스트룀스타드행|ferries to Strömstad, Sweden']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['고크스타 고분|Gokstad mound', 3]]},
      season='5~9월이 좋습니다. 토르프 공항이 가까워 도착·출발 날 들르기 좋습니다.|May–September; Torp airport is close, handy on arrival or departure day.',
      stay=town('항구 시내', 'Harbour centre', 'Sandefjord', '역과 항구, 박물관이 걸어서 닿습니다.|The station, harbour and museum on foot.'),
      routes=R(('oslo', 'sandefjord', 'train', 110, None), ('tonsberg', 'sandefjord', 'train', 20, None)),
      transit=walk('시내는 걸어서 다니고, 고크스타 고분은 버스로 갑니다.', 'Walk the centre; take a bus to the Gokstad mound.'),
      daytrips=[('tonsberg', trip('sandefjord', '기차로 약 20분. 남극 포경의 역사와 고크스타 바이킹 고분을 봅니다.|About 20 min by train: Antarctic whaling history and the Gokstad Viking mound.'))]),
    # ——— Telemark ———
    C(id='notodden', after='rjukan', group_title=TE, ko='노토덴', en='Notodden', native='Notodden', lat=59.5617, lng=9.2650,
      blurb=['노르웨이에서 가장 큰 통널교회 헤달 교회가 있는 곳. 류칸과 함께 수력 발전 산업 유산으로 유네스코 세계유산이고, 여름 블루스 축제로도 알려져 있습니다.',
             'Home of Heddal, Norway’s largest stave church; with Rjukan it forms a UNESCO hydro-industrial heritage site, and it is known for its summer blues festival.'],
      highlights=[
          H('헤달 통널교회', 'Heddal Stave Church', '13세기에 지은 노르웨이에서 가장 큰 통널교회로, 층층이 겹친 지붕과 용머리 장식이 있습니다.', 'Norway’s largest stave church, built in the 13th century, with tiers of shingled roofs and dragon heads.', 'Heddal stavkirke',
            min=45, max=60, n='여름에 관람객에게 엽니다. 예배·행사 때는 관람이 제한됩니다.|Open to visitors in summer; visits are limited during services and events.'),
          H('헤달 민속 마을', 'Heddal Bygdetun', '통널교회 옆 언덕에 옛 농가 건물을 옮겨 놓은 야외 민속 박물관입니다.', 'An open-air museum of old farm buildings on the slope beside the stave church.', 'Heddal Bygdetun',
            min=30, max=45, n=SUMMER),
          H('노토덴 산업 유산', 'Notodden industrial heritage', '20세기 초 노르스크 하이드로가 세운 발전소와 공장, 노동자 주택이 남은 유네스코 세계유산 지역입니다.', 'The power station, factories and workers’ housing Norsk Hydro built in the early 1900s, part of a UNESCO site.', 'Notodden industriarv',
            min=45, max=60, b='no'),
      ],
      hubs=hubs([TRF, OSL], ["['Notodden skysstasjon', '노토덴 버스 정류장', '오슬로·류칸·콩스베르그행|to Oslo, Rjukan and Kongsberg']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='통널교회는 여름에 열고, 8월 초엔 블루스 축제가 열립니다.|The stave church opens in summer; the blues festival is in early August.',
      stay=village('콩스베르그', 'Kongsberg', 'Kongsberg', '버스로 약 40분입니다.', 'About 40 min by bus.', '노토덴', 'Notodden'),
      routes=R(('kongsberg', 'notodden', 'bus', 40, None), ('oslo', 'notodden', 'bus', 130, None), ('notodden', 'rjukan', 'bus', 75, None)),
      transit=walk('시내는 걸어서 다니고, 헤달 교회까지는 버스나 차로 약 10분입니다.', 'Walk the town; Heddal church is about 10 min by bus or car.'),
      daytrips=[('kongsberg', trip('notodden', '버스로 약 40분. 노르웨이에서 가장 큰 헤달 통널교회를 봅니다.|About 40 min by bus: Heddal, Norway’s largest stave church.'))]),
    C(id='skien', after='notodden', group_title=TE, ko='시엔', en='Skien', native='Skien', lat=59.2081, lng=9.5528,
      blurb=['극작가 헨리크 입센이 태어난 텔레마르크의 중심 도시. 입센이 어린 시절을 보낸 농가 박물관이 있고, 호수와 갑문을 따라 내륙으로 가는 텔레마르크 운하가 여기서 시작합니다.',
             'Telemark’s main town and Henrik Ibsen’s birthplace, with the farm museum of his childhood; the Telemark Canal starts here, climbing inland through lakes and locks.'],
      highlights=[
          H('입센 박물관 (벤스퇴프)', 'Henrik Ibsen Museum, Venstøp', '입센이 여덟 살부터 열다섯 살까지 살던 농가로, 그의 희곡 속 장면의 바탕이 된 다락방이 남아 있습니다.', 'The farm where Ibsen lived from age eight to fifteen; its attic inspired scenes in his plays.', 'Henrik Ibsen museum Venstøp',
            min=60, max=90, n=SUMMER),
          H('브레케 공원과 텔레마르크 박물관', 'Brekkeparken & Telemark Museum', '언덕 위 영국식 정원과 18세기 저택 박물관으로, 옛 농가 건물도 옮겨 놓았습니다.', 'An English-style hilltop garden and 18th-century manor museum, with old farm buildings moved in.', 'Brekkeparken Skien',
            min=45, max=60, b='no', n='공원은 무료입니다.|The park is free.'),
          H('텔레마르크 운하', 'Telemark Canal', '시엔에서 달렌까지 호수와 18개 갑문을 지나는 19세기 운하로, 여름엔 옛 배가 하루 종일 오갑니다.', 'The 19th-century canal from Skien to Dalen through lakes and 18 locks, sailed in summer by vintage boats on all-day trips.', 'Telemarkskanalen Skien',
            min=240, max=600, b='rec', n='여름(5월 말~9월 초)에만 운항합니다.|Boats run in summer (late May–early September) only.'),
          H('시엔 교회', 'Skien Church', '시내 언덕 위 1894년 네오고딕 교회로, 높은 쌍둥이 탑이 시내 어디서나 보입니다.', 'The 1894 neo-Gothic church on the hill, its twin spires visible across town.', 'Skien kirke',
            min=15, max=20, b='no'),
      ],
      hubs=hubs([TRF], ["['Skien Landmannstorget', '시엔 버스 정류장']"], ["['Skien', '시엔역', '오슬로행 베스트폴선|Vestfold Line trains to Oslo']"],
                ["['Skien Handelstorget', '시엔 선착장', '여름철 텔레마르크 운하 배|Telemark Canal boats in summer']"]),
      itinerary={'days': [['', 1, 2, 4]], 'trips': [['텔레마르크 운하|Telemark Canal', 3]]},
      season='5~9월이 좋고, 운하 배는 여름에만 다닙니다.|May–September; the canal boats sail only in summer.',
      stay=town('시엔 시내', 'Skien centre', 'Skien', '역과 선착장, 식당이 가깝습니다.|Near the station, boat landing and restaurants.'),
      routes=R(('oslo', 'skien', 'train', 160, None), ('sandefjord', 'skien', 'train', 40, None)),
      transit=walk('시내는 걸어서 다니고, 입센 박물관은 버스나 차로 약 10분입니다.', 'Walk the centre; the Ibsen museum is about 10 min by bus or car.'),
      daytrips=[]),
    # ——— Agder ———
    C(id='grimstad', after='arendal', group_title=AG, ko='그림스타드', en='Grimstad', native='Grimstad', lat=58.3405, lng=8.5934,
      blurb=['하얀 목조 가옥이 바다를 향해 모여 있는 남부 해안 마을. 젊은 입센이 약국 견습생으로 일하며 첫 희곡을 쓴 집이 박물관으로 남아 있습니다.',
             'A southern coast village of white wooden houses facing the sea, where the young Ibsen worked as a pharmacy apprentice and wrote his first play — the house is now a museum.'],
      highlights=[
          H('입센 하우스와 그림스타드 박물관', 'Ibsen House & Grimstad Town Museum', '입센이 약국 견습생으로 살던 집으로, 당시 약국과 그의 방이 그대로 남아 있습니다.', 'The house where Ibsen lived as a pharmacy apprentice, with the old pharmacy and his room preserved.', 'Ibsenhuset Grimstad',
            min=45, max=60, n=SUMMER),
          H('그림스타드 옛 마을', 'Grimstad old town', '좁은 골목과 하얀 목조 가옥, 작은 항구가 이어지는 옛 선원 마을입니다.', 'Narrow lanes, white wooden houses and a small harbour in the old sailors’ town.', 'Storgaten Grimstad',
            min=45, max=60, b='no', n=FREE),
          H('피에레 교회', 'Fjære Church', '12세기 돌 교회로, 입센의 시 ‘테르예 비겐’ 주인공을 기리는 기념비가 묘지에 있습니다.', 'A 12th-century stone church, its churchyard holding a memorial to Terje Vigen, hero of Ibsen’s poem.', 'Fjære kirke Grimstad',
            min=20, max=30, b='no'),
      ],
      hubs=hubs([KRS], ["['Grimstad bussterminal', '그림스타드 버스터미널', '크리스티안산·아렌달·오슬로행|to Kristiansand, Arendal and Oslo']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='5~9월이 좋고, 6월엔 단편 영화제가 열립니다.|May–September; the short film festival is in June.',
      stay=village('크리스티안산', 'Kristiansand', 'Kristiansand', '버스로 약 50분입니다.', 'About 50 min by bus.', '그림스타드', 'Grimstad'),
      routes=R(('kristiansand', 'grimstad', 'bus', 50, None), ('arendal', 'grimstad', 'bus', 25, None)),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the village.', ('walk', 'bus')),
      daytrips=[('arendal', trip('grimstad', '버스로 약 25분. 하얀 목조 마을과 젊은 입센의 집을 봅니다.|About 25 min by bus: the white wooden village and the young Ibsen’s house.'))]),
    C(id='mandal', after='grimstad', group_title=AG, ko='만달', en='Mandal', native='Mandal', lat=58.0268, lng=7.4535,
      blurb=['노르웨이 본토 최남단의 도시. 하얀 목조 가옥 골목과 긴 모래 해변이 있고, 본토 남쪽 끝의 린데스네스 등대가 가깝습니다.',
             'Mainland Norway’s southernmost town, with lanes of white wooden houses and a long sandy beach, close to Lindesnes lighthouse at the mainland’s southern tip.'],
      highlights=[
          H('린데스네스 등대', 'Lindesnes Lighthouse', '노르웨이 본토 남쪽 끝 바위 곶의 등대로, 1655년 처음 불을 밝혔으며 바위 속 전시관이 있습니다.', 'The lighthouse on the rocky cape at mainland Norway’s southern tip, first lit in 1655, with an exhibition cut into the rock.', 'Lindesnes fyr',
            min=60, max=90, n=CHECK),
          H('시외산 해변', 'Sjøsanden', '소나무 숲 앞으로 펼쳐진 하얀 모래 해변으로, 노르웨이에서 손꼽히는 해변입니다.', 'A white-sand beach backed by pine woods, one of Norway’s best.', 'Sjøsanden Mandal',
            min=60, max=120, b='no', n=FREE),
          H('만달 옛 마을', 'Old Mandal', '강가에 하얀 목조 가옥이 늘어선 옛 동네로, 1821년 지은 큰 목조 교회가 있습니다.', 'The old quarter of white wooden houses along the river, with a large wooden church of 1821.', 'Mandal kirke',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([KRS], ["['Mandal rutebilstasjon', '만달 버스 정류장', '크리스티안산·스타방에르행|to Kristiansand and Stavanger']"]),
      itinerary={'days': [['', 3, 2]], 'trips': [['린데스네스 등대|Lindesnes Lighthouse', 1]]},
      season='6~8월 해변이 가장 좋습니다. 등대는 바람 부는 날 파도가 볼만합니다.|June–August for the beach; the lighthouse is dramatic on a windy day.',
      stay=village('크리스티안산', 'Kristiansand', 'Kristiansand', '버스로 약 45분입니다.', 'About 45 min by bus.', '만달', 'Mandal'),
      routes=R(('kristiansand', 'mandal', 'bus', 45, None)),
      transit=walk('시내와 해변은 걸어서 다니고, 등대는 차로 약 40분입니다.', 'Walk the town and beach; the lighthouse is about 40 min by car.'),
      daytrips=[('kristiansand', trip('mandal', '버스로 약 45분. 최남단 도시의 해변과 린데스네스 등대를 봅니다.|About 45 min by bus: the southernmost town’s beach and Lindesnes lighthouse.'))]),
    # ——— Rogaland ———
    C(id='haugesund', after='stavanger', group_title=RO, ko='하우게순', en='Haugesund', native='Haugesund', lat=59.4135, lng=5.2680,
      blurb=['노르웨이를 처음 하나로 묶은 하랄 미발왕을 기리는 국가 기념비가 있는 해안 도시. 바다 건너 카르뫼이섬엔 바이킹 왕들이 머물던 아발스네스가 있습니다.',
             'A coastal town with the national monument to Harald Fairhair, who first united Norway; across the sound on Karmøy lies Avaldsnes, seat of the Viking kings.'],
      highlights=[
          H('하랄의 언덕', 'Haraldshaugen', '하랄 미발왕의 무덤으로 전해지는 언덕에 1872년 세운 오벨리스크로, 옛 지방을 뜻하는 돌기둥이 둘러싸고 있습니다.', 'The 1872 obelisk on the mound said to be Harald Fairhair’s grave, ringed by stones for the old counties.', 'Haraldshaugen',
            min=30, max=45, b='no', n=FREE),
          H('아발스네스', 'Avaldsnes', '13세기 올라프 교회와 노르드베겐 역사 센터, 복원한 바이킹 농장이 있는 옛 왕의 터입니다.', 'The old royal seat, with the 13th-century St Olav’s church, the Nordvegen history centre and a reconstructed Viking farm.', 'Nordvegen Historiesenter Avaldsnes',
            min=90, max=120, n=CHECK),
          H('스메다순 항구', 'Smedasundet', '시내를 가르는 좁은 해협 양쪽 부둣가로, 마릴린 먼로 동상이 서 있습니다.', 'The quays on both sides of the narrow sound through town, with a statue of Marilyn Monroe.', 'Smedasundet Haugesund',
            min=30, max=45, b='no', n=FREE),
      ],
      hubs=hubs([HAU, SVG], ["['Haugesund bussterminal', '하우게순 버스터미널', '스타방에르·베르겐행|to Stavanger and Bergen']"]),
      itinerary={'days': [['', 3, 1]], 'trips': [['아발스네스|Avaldsnes', 2]]},
      season='5~9월이 좋고, 8월엔 노르웨이 국제 영화제가 열립니다.|May–September; the Norwegian International Film Festival is in August.',
      stay=town('하우게순 시내', 'Haugesund centre', 'Haugesund', '버스터미널과 부둣가, 식당이 가깝습니다.|Near the bus terminal, quays and restaurants.'),
      routes=R(('stavanger', 'haugesund', 'bus', 135, '해저 터널을 지나는 버스|bus through the undersea tunnels'), ('bergen', 'haugesund', 'bus', 210, '페리 포함|including a ferry')),
      transit=walk('시내는 걸어서 다니고, 아발스네스는 버스나 차로 약 20분입니다.', 'Walk the centre; Avaldsnes is about 20 min by bus or car.'),
      daytrips=[]),
    # ——— Møre og Romsdal ———
    C(id='molde', after='kristiansund', group_title=MR, ko='몰데', en='Molde', native='Molde', lat=62.7375, lng=7.1591,
      blurb=['‘장미의 도시’라 불리는 피오르 도시. 바르덴 전망대에서 피오르 건너 200여 개 봉우리가 이어진 롬스달 알프스가 보이고, 7월엔 오랜 역사의 재즈 축제가 열립니다.',
             'The “town of roses” on the fjord: from the Varden lookout some 200 peaks of the Romsdal Alps line the far shore, and July brings one of Europe’s oldest jazz festivals.'],
      highlights=[
          H('바르덴 전망대', 'Varden viewpoint', '시내 뒤 언덕 전망대로, 피오르 너머 롬스달 산봉우리들이 길게 펼쳐집니다.', 'The lookout above town, with the Romsdal peaks stretched out across the fjord.', 'Varden Molde',
            min=60, max=90, b='no', n='차로 오르거나 시내에서 걸어서 약 1시간입니다.|Drive up or walk about 1 hr from town.'),
          H('롬스달 박물관', 'Romsdal Museum', '옛 농가와 교회, 도시 거리를 옮겨 놓은 야외 박물관입니다.', 'An open-air museum of old farmhouses, a church and a town street.', 'Romsdalsmuseet Molde',
            min=60, max=90, n=CHECK),
          H('히에르퇴위아 어업 박물관', 'Fishery Museum on Hjertøya', '시내 앞바다 섬에 옛 어촌을 옮겨 놓은 박물관으로, 여름에 배로 건너갑니다.', 'An old fishing hamlet rebuilt on an island off town, reached by boat in summer.', 'Fiskerimuseet Hjertøya',
            min=90, max=120, n=SUMMER),
          H('몰데 대성당', 'Molde Cathedral', '1957년 다시 지은 붉은 벽돌 성당으로, 피오르 가 시내 중심에 있습니다.', 'The red-brick cathedral rebuilt in 1957, in the centre by the fjord.', 'Molde domkirke',
            min=15, max=20, b='no'),
      ],
      hubs=hubs([MOL], ["['Molde rutebilstasjon', '몰데 버스터미널', '올레순·크리스티안순·온달스네스행|to Ålesund, Kristiansund and Åndalsnes']"], None,
                ["['Molde', '몰데 항구', '연안 여객선 후르티그루텐 기항|Hurtigruten coastal ships call']"]),
      itinerary={'days': [['', 1, 4, 2]], 'trips': [['히에르퇴위아|Hjertøya', 3]]},
      season='6~8월이 좋고, 7월 중순엔 몰데 재즈 축제가 열립니다.|June–August; Moldejazz is in mid-July.',
      stay=town('피오르 가 시내', 'Fjord-side centre', 'Molde', '버스터미널과 항구, 식당이 걸어서 닿습니다.|The bus terminal, harbour and restaurants on foot.'),
      routes=R(('alesund', 'molde', 'bus', 135, '페리 포함|including a ferry'), ('kristiansund', 'molde', 'bus', 85, None), ('andalsnes', 'molde', 'bus', 75, None), ('oslo', 'molde', 'flight', 55, None)),
      transit=walk('시내는 걸어서 다니고, 바르덴은 차나 걸어서 오릅니다.', 'Walk the centre; drive or hike up to Varden.'),
      daytrips=[('kristiansund', trip('molde', '버스로 약 1시간 25분. 장미의 도시와 바르덴 전망대의 롬스달 산 풍경을 봅니다.|About 1 hr 25 by bus: the town of roses and the Romsdal panorama from Varden.'))]),
    # ——— Nordland ———
    C(id='narvik', after='vesteralen', group_title=NO, ko='나르비크', en='Narvik', native='Narvik', lat=68.4383, lng=17.4278,
      blurb=['스웨덴 철광석을 실어 내는 얼지 않는 항구 도시로, 1940년 격전지였습니다. 국경을 넘는 오포텐 철도와 시내 뒤 산 케이블카가 명물입니다.',
             'The ice-free port that ships Swedish iron ore and the scene of fierce battles in 1940, known for the Ofoten Railway over the border and the cable car up the mountain behind town.'],
      highlights=[
          H('나르비크 전쟁 박물관', 'Narvik War Museum', '1940년 나르비크 전투와 점령기, 전쟁 포로의 이야기를 보여 주는 박물관입니다.', 'A museum on the 1940 battles of Narvik, the occupation and the prisoners of war.', 'Narviksenteret Narvik',
            min=60, max=90, n=CHECK),
          H('오포텐 철도', 'Ofoten Railway', '피오르 위 절벽을 따라 스웨덴 국경 릭스그렌센까지 오르는 철도로, 창밖 풍경이 장관입니다.', 'The railway climbing the cliffs above the fjord to the Swedish border at Riksgränsen, with stunning views all the way.', 'Narvik stasjon',
            min=120, max=180, n='국경까지 약 1시간이며, 스웨덴 키루나까지 이어집니다.|About 1 hr to the border, continuing to Kiruna in Sweden.'),
          H('나르비크 산 케이블카', 'Narvikfjellet cable car', '시내 뒤 산으로 오르는 케이블카로, 피오르와 도시가 내려다보이고 겨울엔 스키장, 오로라 명소가 됩니다.', 'The cable car up the mountain behind town, over the fjord and city — a ski area and northern lights spot in winter.', 'Narvikfjellet',
            min=60, max=120, n=CHECK),
      ],
      hubs=hubs([EVE], ["['Narvik rutebilstasjon', '나르비크 버스터미널', '트롬쇠·보되·로포텐행|to Tromsø, Bodø and Lofoten']"],
                ["['Narvik', '나르비크역', '오포텐 철도 · 키루나·스톡홀름행|Ofoten Railway to Kiruna and Stockholm']"]),
      itinerary={'days': [['', 1, 3]], 'trips': [['오포텐 철도|Ofoten Railway', 2]]},
      season='오로라는 9~3월, 백야와 산행은 6~8월이 좋습니다.|Northern lights September–March; midnight sun and hikes June–August.',
      stay=town('나르비크 시내', 'Narvik centre', 'Narvik', '역과 버스터미널, 케이블카가 가깝습니다.|Near the station, bus terminal and cable car.'),
      routes=R(('tromso', 'narvik', 'bus', 255, None), ('bodo', 'narvik', 'bus', 400, '페리 포함|including a ferry'), ('lofoten', 'narvik', 'bus', 270, None), ('oslo', 'narvik', 'flight', 120, '에베네스 공항|to Evenes airport')),
      transit=walk('시내는 걸어서 다니고, 케이블카 승강장은 시내에서 걸어서 갑니다.', 'Walk the centre; the cable car station is walkable from town.'),
      daytrips=[]),
    # ——— Troms ———
    C(id='harstad', after='senja', group_title=TR, ko='하르스타', en='Harstad', native='Harstad', lat=68.7988, lng=16.5393,
      blurb=['노르웨이 북부의 항구 도시로, 가장 북쪽의 중세 돌 교회 트론데네스 교회가 있습니다. 2차 대전 때 만든 거대한 아돌프 대포가 언덕에 남아 있습니다.',
             'A northern port town with Trondenes, the northernmost medieval stone church, and the giant Adolf gun from the Second World War on the hill.'],
      highlights=[
          H('트론데네스 교회', 'Trondenes Church', '15세기 무렵 지은 세계에서 가장 북쪽의 중세 돌 교회로, 안에 중세 제단과 벽화가 남아 있습니다.', 'The world’s northernmost medieval stone church, from around the 15th century, with medieval altarpieces and wall paintings.', 'Trondenes kirke',
            min=30, max=45, n=SUMMER),
          H('트론데네스 역사 센터', 'Trondenes Historical Centre', '바이킹 족장의 터였던 트론데네스의 역사를 보여 주는 박물관으로, 교회 옆에 있습니다.', 'The museum of Trondenes, once a Viking chieftain’s seat, next to the church.', 'Trondenes historiske senter',
            min=60, max=90, n=CHECK),
          H('아돌프 대포', 'Adolf Gun', '2차 대전 때 독일군이 설치한 지름 40.6cm의 거대한 해안포로, 안내 관람으로 둘러봅니다.', 'A colossal 40.6 cm coastal gun installed by German forces in the Second World War, seen on a guided visit.', 'Adolfkanonen Trondenes',
            min=60, max=90, b='rec', n=SUMMER),
      ],
      hubs=hubs([EVE], ["['Harstad bussterminal', '하르스타 버스터미널', '나르비크·베스테롤렌행|to Narvik and Vesterålen']"], None,
                ["['Harstad hurtigbåtterminal', '하르스타 쾌속선 터미널', '트롬쇠행 쾌속선 · 후르티그루텐 기항|express boats to Tromsø; Hurtigruten calls']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['아돌프 대포|Adolf Gun', 3]]},
      season='6~8월이 좋고, 6월 말엔 북노르웨이 축제가 열립니다. 오로라는 9~3월입니다.|June–August, with the Festival of North Norway in late June; northern lights September–March.',
      stay=town('하르스타 시내', 'Harstad centre', 'Harstad', '부두와 버스터미널, 식당이 가깝습니다.|Near the quay, bus terminal and restaurants.'),
      routes=R(('tromso', 'harstad', 'ferry', 165, '쾌속선|express boat'), ('narvik', 'harstad', 'bus', 150, None)),
      transit=walk('시내는 걸어서 다니고, 트론데네스는 버스로 약 10분입니다.', 'Walk the centre; Trondenes is about 10 min by bus.'),
      daytrips=[]),
]


def new_group():
    """Akershus sits after Østfold (official county numbering); its towns were added only to the country list."""
    s = rd('countries.ts')
    m = re.search(r"^      \{ title: \{ ko: '외스트폴', en: 'Østfold' \}, cityIds: \[[^\]]*\] \},\n", s, re.M)
    assert m
    s = s[:m.end()] + "      { title: { ko: '아케르스후스', en: 'Akershus' }, cityIds: ['drobak', 'eidsvoll'] },\n" + s[m.end():]
    wr('countries.ts', s)


if __name__ == '__main__':
    own = []
    for c in CITIES:
        own += c['daytrips']
        c['daytrips'] = []
    T.CITIES = CITIES
    T.main()
    new_group()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
