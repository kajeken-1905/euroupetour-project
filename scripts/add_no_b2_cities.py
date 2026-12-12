#!/usr/bin/env python3
"""Norway batch 2 (2026-12-12, user approved): nature, stave churches and the far north — Geilo, Larvik, Lærdal,
Rosendal, Solvorn, Runde, Stiklestad, Oppdal, Mo i Rana, Brønnøysund, Lyngen, Hammerfest, Karasjok and Vardø.
Groups follow the official county numbering; each town goes after its neighbour in its county.

Sources: English and Norwegian Wikipedia for facts (Borgund stave church c. 1180; Urnes stave church UNESCO 1979;
Baroniet Rosendal built 1665; Battle of Stiklestad 1030; Vang burial ground; Struve Geodetic Arc meridian column in
Hammerfest UNESCO 2005; Sámi Parliament opened in Karasjok 1989; Steilneset Memorial by Peter Zumthor and Louise
Bourgeois, 2011; Vardøhus Fortress; Torghatten; Vega Archipelago UNESCO 2004; Havmannen by Antony Gormley). Town
coordinates from Wikipedia. Travel times are the usual Vy, SJ Nord, Skyss, Snelandia and Troms and Finnmark bus times.
Run once, after batch 1."""
import add_daytrip_places3 as T
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_it_b1_cities import hubs
from add_no_b1_cities import C, R, walk, town, FREE, CHECK, SUMMER, OSL, TRF

BGO = "['Bergen Flesland (BGO)', '베르겐 공항 (BGO)']"
SOG = "['Sogndal Haukåsen (SOG)', '송달 공항 (SOG)', '오슬로·베르겐행 소형기|small planes to Oslo and Bergen']"
AES = "['Ålesund Vigra (AES)', '올레순 공항 (AES)']"
TRD = "['Trondheim Værnes (TRD)', '트론헤임 공항 (TRD)']"
MQN = "['Mo i Rana Røssvoll (MQN)', '모이라나 공항 (MQN)', '보되·트론헤임행 소형기|small planes to Bodø and Trondheim']"
BNN = "['Brønnøysund Brønnøy (BNN)', '브뢰뇌이순 공항 (BNN)', '보되·트론헤임행 소형기|small planes to Bodø and Trondheim']"
TOS = "['Tromsø (TOS)', '트롬쇠 공항 (TOS)']"
HFT = "['Hammerfest (HFT)', '함메르페스트 공항 (HFT)', '트롬쇠·알타행 소형기|small planes to Tromsø and Alta']"
LKL = "['Lakselv Banak (LKL)', '락셀브 공항 (LKL)', '버스로 약 1시간 15분|about 1 hr 15 by bus']"
VAW = "['Vardø Svartnes (VAW)', '바르되 공항 (VAW)', '키르케네스·트롬쇠행 소형기|small planes to Kirkenes and Tromsø']"
ALF = "['Alta (ALF)', '알타 공항 (ALF)']"

BU, VE, VL, MR, TL, NO, TR, FI = ('부스케루', '베스트폴', '베스틀란', '뫼레오그롬스달', '트뢴델라그', '노를란', '트롬스', '핀마르크')

CITIES = [
    # ——— Buskerud ———
    C(id='geilo', after='drammen', group_title=BU, ko='예일로', en='Geilo', native='Geilo', lat=60.5167, lng=8.2,
      blurb=['베르겐선 철도가 지나는 산간 휴양 마을로, 겨울엔 스키, 여름엔 하르당에르비다 고원 산행의 거점입니다. 기차로 한 정거장씩 올라가면 빙하가 보이는 핀세가 나옵니다.',
             'A mountain resort on the Bergen Line — skiing in winter, a base for hiking the Hardangervidda plateau in summer — with Finse and its glacier a short train ride up the line.'],
      highlights=[
          H('예일로 스키장', 'Geilo ski area (Geilolia)', '마을 양쪽 비탈의 스키장으로, 완만한 코스가 많아 가족 스키와 크로스컨트리에 좋습니다.', 'Ski slopes on both sides of the village, mostly gentle — good for families and cross-country skiing.', 'Geilo Skisenter',
            min=180, max=360, n='겨울(12~4월)에 운영합니다.|Runs in winter (December–April).'),
          H('핀세와 하르당에르 빙하', 'Finse & Hardangerjøkulen', '베르겐선에서 가장 높은 역(해발 1,222m)으로, 역에서 바로 하르당에르 빙하 쪽 고원 산행이 시작됩니다.', 'The highest station on the Bergen Line (1,222 m), where hikes towards the Hardangerjøkulen glacier start from the platform.', 'Finse stasjon',
            min=180, max=360, b='no', n='예일로에서 기차로 약 40분입니다. 날씨가 빠르게 변하니 대비하세요.|About 40 min by train from Geilo; the weather changes fast, so come prepared.'),
          H('홀 민속 박물관', 'Hol Folk Museum', '할링달 지방의 옛 농가 건물을 모아 놓은 야외 박물관입니다.', 'An open-air museum of old farm buildings from the Hallingdal valley.', 'Hol bygdemuseum',
            min=45, max=60, n=SUMMER),
      ],
      hubs=hubs([OSL], None, ["['Geilo', '예일로역', '베르겐선 · 오슬로 약 3시간 30분, 베르겐 약 3시간|Bergen Line · about 3 hrs 30 to Oslo, 3 hrs to Bergen']"]),
      itinerary={'days': [['', 1, 3]], 'trips': [['핀세|Finse', 2]]},
      season='스키는 12~4월, 고원 산행은 7~9월이 좋습니다.|Skiing December–April; plateau hikes July–September.',
      stay=town('역 주변 마을', 'Village by the station', 'Geilo', '역과 스키장, 호텔이 걸어서 닿습니다.|The station, slopes and hotels on foot.'),
      routes=R(('oslo', 'geilo', 'train', 210, '베르겐선|Bergen Line'), ('bergen', 'geilo', 'train', 180, '베르겐선|Bergen Line'), ('voss', 'geilo', 'train', 105, None)),
      transit=walk('마을은 걸어서 다니고, 핀세엔 기차로 갑니다.', 'Walk the village; take the train up to Finse.', ('walk', 'train', 'bus')),
      daytrips=[]),
    # ——— Vestfold ———
    C(id='larvik', after='sandefjord', group_title=VE, ko='라르비크', en='Larvik', native='Larvik', lat=59.0533, lng=10.0352,
      blurb=['탐험가 토르 헤위에르달이 태어난 항구 도시. 17세기 백작의 저택과 노르웨이 가장 북쪽의 너도밤나무 숲이 있고, 옆 마을 스타베른엔 옛 해군 기지가 남아 있습니다.',
             'The port where explorer Thor Heyerdahl was born, with a 17th-century count’s manor and Norway’s northernmost beech forest; next door, Stavern keeps an old naval base.'],
      highlights=[
          H('라르비크 영주 저택', 'Larvik Manor (Herregården)', '1677년 지은 라르비크 백작의 목조 저택으로, 당시 실내가 남아 있습니다.', 'The Count of Larvik’s timber manor, built in 1677, with its period interiors.', 'Herregården Larvik',
            min=45, max=60, n=SUMMER),
          H('뵈케스코겐 너도밤나무 숲', 'Bøkeskogen', '세계에서 가장 북쪽의 너도밤나무 숲으로, 시내 바로 옆에 산책로가 있습니다.', 'The world’s northernmost beech forest, with trails right beside town.', 'Bøkeskogen Larvik',
            min=45, max=90, b='no', n=FREE),
          H('스타베른과 프레드릭스베른 조선소', 'Stavern & Fredriksvern', '여름 휴양 마을 스타베른의 18세기 해군 기지로, 성벽과 옛 건물 사이를 걷습니다.', 'The 18th-century naval base at the summer resort of Stavern, with ramparts and old buildings to wander.', 'Fredriksvern verft Stavern',
            min=60, max=90, b='no', n='시내에서 버스로 약 15분입니다.|About 15 min by bus from town.'),
      ],
      hubs=hubs([TRF, OSL], ["['Larvik bussterminal', '라르비크 버스터미널']"], ["['Larvik', '라르비크역', '오슬로·시엔 방면|trains to Oslo and Skien']"],
                ["['Larvik ferjeterminal', '라르비크 페리 터미널', '덴마크 히르트스할스행|ferries to Hirtshals, Denmark']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['스타베른|Stavern', 3]]},
      season='5~9월이 좋고, 5월 말 너도밤나무 새잎이 가장 곱습니다.|May–September; the beech leaves are freshest in late May.',
      stay=town('라르비크 시내', 'Larvik centre', 'Larvik', '역과 항구, 저택이 가깝습니다. 여름엔 스타베른도 좋습니다.|Near the station, harbour and manor; Stavern is lovely in summer.'),
      routes=R(('oslo', 'larvik', 'train', 130, None), ('sandefjord', 'larvik', 'train', 15, None)),
      transit=walk('시내는 걸어서 다니고, 스타베른은 버스로 갑니다.', 'Walk the centre; take a bus to Stavern.'),
      daytrips=[('sandefjord', trip('larvik', '기차로 약 15분. 백작의 저택과 너도밤나무 숲, 스타베른을 봅니다.|About 15 min by train: the count’s manor, the beech forest and Stavern.'))]),
    # ——— Vestland ———
    C(id='rosendal', after='odda', group_title=VL, ko='로센달', en='Rosendal', native='Rosendal', lat=59.9833, lng=6.0166,
      blurb=['하르당에르 피오르 남쪽 기슭, 빙하 산 아래의 작은 마을. 1665년 지은 노르웨이 유일의 귀족 영지 저택 바로니에트와 장미 정원이 있습니다.',
             'A small village on the south shore of the Hardangerfjord below glacier peaks, home to the Barony — Norway’s only baronial manor, built in 1665 — and its rose garden.'],
      highlights=[
          H('바로니에트 로센달', 'Baroniet Rosendal', '1665년 지은 귀족 영지 저택으로, 실내와 장미 정원, 온실 정원을 둘러봅니다.', 'The baronial manor of 1665, with its interiors, rose garden and greenhouse garden.', 'Baroniet Rosendal',
            min=90, max=120, b='rec', n=SUMMER),
          H('크빈헤라드 교회', 'Kvinnherad Church', '13세기 후반에 지은 고딕 돌 교회로, 저택 앞 들판에 있습니다.', 'A Gothic stone church from the late 13th century, in the fields in front of the manor.', 'Kvinnherad kyrkje',
            min=15, max=20, b='no'),
          H('하테베르그 폭포', 'Hattebergsfossen', '마을 뒤 계곡에서 떨어지는 폭포로, 빙하 쪽 산길 입구에 있습니다.', 'The waterfall in the valley behind the village, at the start of the trails towards the glacier.', 'Hattebergsfossen',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([BGO], ["['Rosendal', '로센달 버스 정류장']"], None,
                ["['Rosendal kai', '로센달 선착장', '베르겐행 쾌속선 · 약 1시간 45분|express boats to Bergen, about 1 hr 45']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='5~9월이 좋고, 장미는 6~7월에 핍니다.|May–September; the roses bloom in June and July.',
      stay=village('베르겐', 'Bergen', 'Bergen', '쾌속선으로 약 1시간 45분입니다.', 'About 1 hr 45 by express boat.', '로센달', 'Rosendal'),
      routes=R(('bergen', 'rosendal', 'ferry', 105, '쾌속선|express boat')),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the village.', ('walk', 'ferry')),
      daytrips=[('bergen', trip('rosendal', '쾌속선으로 약 1시간 45분. 피오르 가 귀족 저택 바로니에트와 장미 정원을 봅니다.|About 1 hr 45 by express boat: the fjord-side Barony and its rose garden.'))]),
    C(id='laerdal', after='flam', group_title=VL, ko='레르달', en='Lærdal', native='Lærdalsøyri', lat=61.1, lng=7.4737,
      blurb=['송네 피오르 안쪽의 마을로, 목조 가옥이 잘 남은 옛 거리 레르달쇠위리가 있습니다. 계곡 위쪽엔 가장 원래 모습에 가까운 통널교회 보르군 교회가 서 있습니다.',
             'A village at the head of a Sognefjord arm with the well-kept wooden lanes of old Lærdalsøyri; up the valley stands Borgund, the best-preserved stave church of all.'],
      highlights=[
          H('보르군 통널교회', 'Borgund Stave Church', '1180년 무렵 지은 통널교회로, 거의 손대지 않은 원래 모습과 용머리 지붕으로 유명합니다.', 'A stave church from around 1180, famous for its almost untouched original form and dragon-headed roofs.', 'Borgund stavkyrkje',
            min=45, max=60, n='마을에서 차로 약 30분입니다. 여름에 관람객에게 엽니다.|About 30 min by car from the village; open to visitors in summer.'),
          H('옛 레르달쇠위리', 'Old Lærdalsøyri', '18~19세기 목조 가옥 160여 채가 남은 옛 거리로, 보존 지구입니다.', 'Some 160 wooden houses of the 18th and 19th centuries, preserved as a heritage district.', 'Gamle Lærdalsøyri',
            min=45, max=60, b='no', n=FREE),
          H('레르달 터널', 'Lærdal Tunnel', '길이 24.5km로 세계에서 가장 긴 도로 터널로, 중간중간 푸른 조명의 동굴 같은 쉼터가 있습니다.', 'At 24.5 km the world’s longest road tunnel, broken by blue-lit, cave-like rest halls.', 'Lærdalstunnelen',
            min=20, max=30, b='no', n='차나 버스로 지나가며 봅니다.|Seen while driving or riding the bus through.'),
      ],
      hubs=hubs([SOG], ["['Lærdal skysstasjon', '레르달 버스 정류장', '오슬로·베르겐·플롬행|to Oslo, Bergen and Flåm']"]),
      itinerary={'days': [['', 2, 3]], 'trips': [['보르군 통널교회|Borgund Stave Church', 1]]},
      season='5~9월이 좋습니다. 보르군 교회 방문 센터는 여름에 엽니다.|May–September; the Borgund visitor centre opens in summer.',
      stay=village('플롬', 'Flåm', 'Flåm', '버스로 약 40분입니다.', 'About 40 min by bus.', '레르달', 'Lærdal'),
      routes=R(('flam', 'laerdal', 'bus', 40, '레르달 터널 경유|via the Lærdal Tunnel'), ('oslo', 'laerdal', 'bus', 330, None)),
      transit=walk('옛 거리는 걸어서 다니고, 보르군 교회는 버스나 차로 갑니다.', 'Walk the old town; take a bus or car to Borgund.'),
      daytrips=[('flam', trip('laerdal', '버스로 약 40분. 세계에서 가장 긴 도로 터널을 지나 옛 거리와 보르군 통널교회를 봅니다.|About 40 min by bus through the world’s longest road tunnel: the old town and Borgund stave church.'))]),
    C(id='solvorn', after='balestrand', group_title=VL, ko='솔보른', en='Solvorn', native='Solvorn', lat=61.3013, lng=7.2475,
      blurb=['루스트라 피오르 가의 작은 목조 마을로, 배로 건너편의 가장 오래된 통널교회 우르네스 교회(유네스코 세계유산)에 갑니다. 요스테달 빙하의 니가르 빙하도 가깝습니다.',
             'A tiny wooden village on the Lustrafjord, where a ferry crosses to Urnes, the oldest stave church and a UNESCO World Heritage Site; the Nigardsbreen glacier is close by.'],
      highlights=[
          H('우르네스 통널교회', 'Urnes Stave Church', '12세기 초에 지은 가장 오래된 통널교회로, 바이킹 양식의 정교한 나무 조각이 남아 있습니다. 유네스코 세계유산입니다.', 'The oldest stave church, from the early 12th century, with intricate Viking-style carvings — a UNESCO World Heritage Site.', 'Urnes stavkyrkje',
            min=60, max=90, b='rec', n='솔보른에서 배로 약 15분 건너갑니다. 여름에 관람객에게 엽니다.|About 15 min by ferry from Solvorn; open to visitors in summer.'),
          H('솔보른 마을', 'Solvorn village', '피오르 가 하얀 목조 가옥이 모인 작은 마을로, 1640년부터 이어진 옛 여관이 있습니다.', 'A cluster of white wooden houses on the fjord, with an inn in business since 1640.', 'Solvorn',
            min=30, max=45, b='no', n=FREE),
          H('니가르 빙하', 'Nigardsbreen', '유럽 본토에서 가장 큰 요스테달 빙하의 한 갈래로, 빙하 호수 앞까지 걸어가거나 가이드와 빙하 위를 걷습니다.', 'An arm of Jostedalsbreen, mainland Europe’s largest glacier; walk to the lake at its foot or join a guided glacier walk.', 'Nigardsbreen',
            min=120, max=300, n='차로 약 1시간입니다. 빙하 위는 가이드와만 걷습니다.|About 1 hr by car; go on the ice only with a guide.'),
      ],
      hubs=hubs([SOG], ["['Solvorn', '솔보른 버스 정류장', '송달행 버스|buses to Sogndal']"], None,
                ["['Solvorn ferjekai', '솔보른 선착장', '우르네스행 차량 페리|car ferry to Urnes']"]),
      itinerary={'days': [['', 2, 1]], 'trips': [['니가르 빙하|Nigardsbreen', 3]]},
      season='5~9월이 좋습니다. 우르네스 교회와 빙하 투어는 여름에만 운영합니다.|May–September; Urnes and the glacier walks run only in summer.',
      stay=village('발레스트란', 'Balestrand', 'Balestrand', '차로 약 1시간입니다.', 'About 1 hr by car.', '솔보른', 'Solvorn'),
      routes=R(('balestrand', 'solvorn', 'bus', 75, '송달 환승|change at Sogndal'), ('bergen', 'solvorn', 'ferry', 300, '송달까지 쾌속선 후 버스|express boat to Sogndal, then bus')),
      transit=walk('마을은 걸어서 다니고, 우르네스엔 배, 빙하엔 차로 갑니다.', 'Walk the village; ferry to Urnes, car to the glacier.', ('walk', 'ferry', 'bus')),
      daytrips=[]),
    # ——— Møre og Romsdal ———
    C(id='runde', after='alesund', group_title=MR, ko='룬데', en='Runde', native='Runde', lat=62.4006, lng=5.6241,
      blurb=['올레순 남서쪽 바다의 새 섬으로, 봄부터 여름까지 퍼핀 등 수십만 마리 바닷새가 절벽에 둥지를 틉니다. 섬 끝 등대까지 산길이 이어집니다.',
             'A bird island off Ålesund where hundreds of thousands of seabirds, puffins among them, nest on the cliffs from spring to summer, with a trail out to the lighthouse.'],
      highlights=[
          H('룬데 새 절벽', 'Runde bird cliffs', '퍼핀과 바다오리, 북방가넷이 둥지를 트는 섬 서쪽 절벽으로, 산길 위에서 내려다봅니다.', 'The western cliffs where puffins, guillemots and gannets nest, seen from the trail above.', 'Runde fuglefjell',
            min=150, max=240, b='no', n='퍼핀은 4월 초~8월 초에 머뭅니다. 둥지 쪽으로 내려가지 마세요.|Puffins stay from early April to early August; keep off the nesting slopes.'),
          H('룬데 환경 센터', 'Runde Environmental Centre', '섬의 새와 바다를 소개하는 전시관으로, 보트 투어 출발지입니다.', 'An exhibition on the island’s birds and sea, and the departure point for boat trips.', 'Runde Miljøsenter',
            min=45, max=60, n=CHECK),
          H('룬데 등대', 'Runde Lighthouse', '섬 서쪽 끝의 1767년부터 이어진 등대로, 새 절벽을 지나 걸어서 갑니다.', 'The lighthouse at the island’s western tip, in use since 1767, reached on foot past the bird cliffs.', 'Runde fyr',
            min=90, max=150, b='no', n=FREE),
      ],
      hubs=hubs([AES], ["['Runde', '룬데 버스 정류장', '올레순행 버스(환승)|buses to Ålesund (with a change)']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='새를 보려면 4~7월이 좋습니다. 8월 이후엔 퍼핀이 바다로 떠납니다.|April–July for the birds; the puffins leave for the sea from August.',
      stay=village('올레순', 'Ålesund', 'Ålesund', '버스나 차로 약 2시간입니다.', 'About 2 hrs by bus or car.', '룬데', 'Runde'),
      routes=R(('alesund', 'runde', 'bus', 120, None)),
      transit=walk('섬은 걸어서 다닙니다. 버스는 하루 몇 편뿐이라 차가 편합니다.', 'Walk the island; buses are few, so a car is easier.', ('walk', 'bus', 'taxi')),
      daytrips=[('alesund', trip('runde', '버스나 차로 약 2시간. 퍼핀이 둥지를 트는 새 섬의 절벽을 걷습니다.|About 2 hrs by bus or car: walk the cliffs of the puffin island.'))]),
    # ——— Trøndelag ———
    C(id='stiklestad', after='roros', group_title=TL, ko='스티클레스타', en='Stiklestad', native='Stiklestad', lat=63.796, lng=11.5588,
      blurb=['1030년 올라프 하랄손 왕이 전사해 성인이 된 전쟁터로, 노르웨이 그리스도교의 출발점으로 여겨집니다. 7월 말 성 올라프 축일엔 야외 연극이 열립니다.',
             'The battlefield where King Olaf Haraldsson fell in 1030 and became a saint, seen as the birthplace of Christian Norway; an open-air play is staged around St Olaf’s Day in late July.'],
      highlights=[
          H('스티클레스타 국립 문화 센터', 'Stiklestad National Culture Centre', '전투와 성 올라프 이야기를 보여 주는 전시관과 옛 농가를 옮겨 놓은 야외 박물관입니다.', 'Exhibitions on the battle and St Olaf, with an open-air museum of old farmhouses.', 'Stiklestad Nasjonale Kultursenter',
            min=90, max=120, n=CHECK),
          H('스티클레스타 교회', 'Stiklestad Church', '올라프가 쓰러진 자리에 세웠다고 전하는 12세기 돌 교회입니다.', 'A 12th-century stone church said to stand where Olaf fell.', 'Stiklestad kirke',
            min=20, max=30, b='no'),
      ],
      hubs=hubs([TRD], ["['Stiklestad', '스티클레스타 버스 정류장', '베르달역행 버스|buses to Verdal station']"], ["['Verdal', '베르달역', '트론헤임행 · 스티클레스타까지 버스로 약 10분|trains to Trondheim; about 10 min by bus to Stiklestad']"]),
      itinerary={'days': [['', 1, 2]]},
      season='7월 말 성 올라프 축일(7월 29일) 전후에 야외 연극과 축제가 열립니다.|Around St Olaf’s Day (29 July), with the open-air play and festival.',
      stay=village('트론헤임', 'Trondheim', 'Trondheim', '기차와 버스로 약 1시간 30분입니다.', 'About 1 hr 30 by train and bus.', '스티클레스타', 'Stiklestad'),
      routes=R(('trondheim', 'stiklestad', 'train', 90, '베르달역까지 기차 후 버스|train to Verdal, then bus')),
      transit=walk('센터와 교회는 걸어서 둘러봅니다.', 'Walk between the centre and the church.', ('walk', 'bus')),
      daytrips=[('trondheim', trip('stiklestad', '기차와 버스로 약 1시간 30분. 성 올라프가 전사한 전쟁터와 교회를 봅니다.|About 1 hr 30 by train and bus: the battlefield where St Olaf fell, and its church.'))]),
    C(id='oppdal', after='stiklestad', group_title=TL, ko='오프달', en='Oppdal', native='Oppdal', lat=62.5945, lng=9.6912,
      blurb=['도브레선 철도가 지나는 산간 마을로, 겨울엔 스키, 여름엔 도브레피엘 국립공원의 사향소 사파리가 유명합니다. 마을 옆엔 철기 시대 무덤 언덕이 모여 있습니다.',
             'A mountain village on the Dovre Line, known for skiing in winter and musk ox safaris in Dovrefjell National Park in summer, with an Iron Age burial field beside the village.'],
      highlights=[
          H('도브레피엘 사향소 사파리', 'Dovrefjell musk ox safari', '도브레피엘 고원에 사는 사향소를 가이드와 함께 걸어서 찾아가는 투어입니다.', 'A guided walk across the Dovrefjell plateau to find its musk oxen.', 'Dovrefjell–Sunndalsfjella nasjonalpark',
            min=300, max=360, b='req', n='여름철 가이드 투어로만 갑니다. 사향소에게 200m 이상 떨어지세요.|Guided summer tours only; keep at least 200 m from the animals.'),
          H('반 고분군', 'Vang burial ground', '700개가 넘는 철기 시대 무덤 언덕이 모인 노르웨이에서 손꼽히게 큰 고분군입니다.', 'More than 700 Iron Age burial mounds, one of Norway’s largest grave fields.', 'Vang gravfelt Oppdal',
            min=30, max=45, b='no', n=FREE),
          H('오프달 스키장', 'Oppdal Skisenter', '네 개의 산비탈에 걸친 넓은 스키장으로, 노르웨이에서 손꼽히게 큽니다.', 'A broad ski area spread over four mountainsides, one of Norway’s largest.', 'Oppdal Skisenter',
            min=180, max=360, n='겨울(12~4월)에 운영합니다.|Runs in winter (December–April).'),
      ],
      hubs=hubs([TRD], ["['Oppdal skysstasjon', '오프달 버스 정류장']"], ["['Oppdal', '오프달역', '도브레선 · 트론헤임·오슬로 방면|Dovre Line trains to Trondheim and Oslo']"]),
      itinerary={'days': [['', 2]], 'trips': [['사향소 사파리|Musk ox safari', 1], ['스키|Skiing', 3]]},
      season='사향소 사파리는 6~9월, 스키는 12~4월입니다.|Musk ox safaris June–September; skiing December–April.',
      stay=town('오프달 마을', 'Oppdal village', 'Oppdal', '역과 스키장, 투어 출발지가 가깝습니다.|Near the station, slopes and tour departures.'),
      routes=R(('trondheim', 'oppdal', 'train', 95, '도브레선|Dovre Line'), ('oslo', 'oppdal', 'train', 300, '도브레선|Dovre Line'), ('roros', 'oppdal', 'bus', 150, None)),
      transit=walk('마을은 걸어서 다니고, 사파리는 투어 차량으로 갑니다.', 'Walk the village; safaris include transport.', ('walk', 'bus', 'taxi')),
      daytrips=[]),
    # ——— Nordland ———
    C(id='mo-i-rana', after='narvik', group_title=NO, ko='모이라나', en='Mo i Rana', native='Mo i Rana', lat=66.3128, lng=14.1428,
      blurb=['북극권 바로 남쪽의 피오르 도시로, 스바르티센 빙하와 지하 동굴, 북극권 경계선 센터로 가는 거점입니다. 바다를 바라보는 곰리의 조각 ‘바다 사나이’가 서 있습니다.',
             'A fjord town just south of the Arctic Circle, a base for the Svartisen glacier, show caves and the Arctic Circle Centre, with Antony Gormley’s Havmannen gazing out to sea.'],
      highlights=[
          H('스바르티센 빙하', 'Svartisen glacier', '노르웨이에서 두 번째로 큰 빙하로, 스바르티스바트네트 호수를 배로 건너 빙하 혀 앞까지 걸어갑니다.', 'Norway’s second-largest glacier: cross Svartisvatnet lake by boat, then walk to the glacier tongue.', 'Svartisvatnet',
            min=240, max=360, n='시내에서 차로 약 30분, 배는 여름에만 다닙니다.|About 30 min by car from town; the boat runs in summer only.'),
          H('그뢴리 동굴', 'Grønligrotta', '지하 강이 흐르는 석회암 동굴로, 조명이 켜진 동굴 안을 가이드와 걷습니다.', 'A limestone cave with an underground river, toured with a guide along lit passages.', 'Grønligrotta',
            min=45, max=60, b='rec', n=SUMMER),
          H('북극권 센터', 'Arctic Circle Centre', '살트피엘 고원 위 북극권 경계선(북위 66.5도)에 선 전시관으로, 기념 돌탑이 늘어서 있습니다.', 'The visitor centre on the Arctic Circle (66.5° N) on the Saltfjellet plateau, ringed by visitors’ cairns.', 'Polarsirkelsenteret',
            min=45, max=60, n='시내에서 차로 약 1시간입니다. ' + SUMMER.split('|')[0] + '|About 1 hr by car from town. ' + SUMMER.split('|')[1]),
          H('바다 사나이 조각', 'Havmannen', '안토니 곰리가 만든 높이 11m의 화강암 조각으로, 피오르 물속에 서서 바다를 바라봅니다.', 'Antony Gormley’s 11 m granite figure, standing in the fjord and looking out to sea.', 'Havmannen Mo i Rana',
            min=10, max=15, b='no', n=FREE),
      ],
      hubs=hubs([MQN], ["['Mo i Rana rutebilstasjon', '모이라나 버스터미널']"], ["['Mo i Rana', '모이라나역', '노를란선 · 보되·트론헤임 방면|Nordland Line trains to Bodø and Trondheim']"]),
      itinerary={'days': [['', 4, 2]], 'trips': [['스바르티센 빙하|Svartisen', 1], ['북극권 센터|Arctic Circle Centre', 3]]},
      season='빙하 배와 동굴은 6~8월에 운영합니다. 오로라는 9~3월입니다.|The glacier boat and caves run June–August; northern lights September–March.',
      stay=town('모이라나 시내', 'Mo i Rana centre', 'Mo i Rana', '역과 버스터미널, 식당이 가깝습니다.|Near the station, bus terminal and restaurants.'),
      routes=R(('bodo', 'mo-i-rana', 'train', 180, '노를란선|Nordland Line'), ('trondheim', 'mo-i-rana', 'train', 420, '노를란선|Nordland Line')),
      transit=walk('시내는 걸어서 다니고, 빙하와 동굴, 북극권 센터는 차로 갑니다.', 'Walk the centre; drive to the glacier, caves and Arctic Circle Centre.'),
      daytrips=[]),
    C(id='bronnoysund', after='mo-i-rana', group_title=NO, ko='브뢰뇌이순', en='Brønnøysund', native='Brønnøysund', lat=65.4681, lng=12.2075,
      blurb=['헬겔란 해안의 항구 마을로, 가운데에 커다란 구멍이 뚫린 산 토르가텐과 유네스코 세계유산 베가 군도로 가는 거점입니다.',
             'A harbour town on the Helgeland coast, the base for Torghatten — the mountain with a hole through it — and the UNESCO-listed Vega archipelago.'],
      highlights=[
          H('토르가텐', 'Torghatten', '산 한가운데 길이 160m의 구멍이 뚫린 바위산으로, 산길로 구멍 안까지 올라갑니다.', 'A rock mountain pierced by a 160 m-long hole, which you hike up into.', 'Torghatten',
            min=60, max=90, b='no', n='시내에서 차로 약 15분입니다.|About 15 min by car from town.'),
          H('베가 군도', 'Vega Archipelago', '솜털오리 둥지를 돌보며 살아온 섬마을 문화로 유네스코 세계유산에 오른 수천 개의 섬입니다.', 'Thousands of islands on the UNESCO list for their way of life tending eider ducks’ nests.', 'Verdensarvsenteret E-huset Vega',
            min=360, max=480, n='브뢰뇌이순에서 쾌속선과 차량 페리로 갑니다.|Reached by express boat or car ferry from Brønnøysund.'),
          H('브뢰뇌이 교회', 'Brønnøy Church', '시내 북쪽 옛 교회 터의 19세기 돌 교회로, 중세 교회 벽 일부가 남아 있습니다.', 'A 19th-century stone church north of town, keeping part of its medieval predecessor’s walls.', 'Brønnøy kirke',
            min=15, max=20, b='no'),
      ],
      hubs=hubs([BNN], ["['Brønnøysund', '브뢰뇌이순 버스 정류장', '모셰엔·노를란선행 버스|buses to Mosjøen and the Nordland Line']"], None,
                ["['Brønnøysund hurtigrute', '브뢰뇌이순 항구', '후르티그루텐 기항 · 베가행 배|Hurtigruten calls; boats to Vega']"]),
      itinerary={'days': [['', 1, 3]], 'trips': [['베가 군도|Vega', 2]]},
      season='5~9월이 좋습니다. 베가의 솜털오리는 봄·초여름에 둥지를 틉니다.|May–September; Vega’s eider ducks nest in spring and early summer.',
      stay=town('항구 마을', 'Harbour town', 'Brønnøysund', '항구와 버스 정류장, 식당이 가깝습니다.|Near the harbour, bus stop and restaurants.'),
      routes=R(('bodo', 'bronnoysund', 'flight', 50, None), ('trondheim', 'bronnoysund', 'flight', 55, None)),
      transit=walk('마을은 걸어서 다니고, 토르가텐은 버스나 차, 베가는 배로 갑니다.', 'Walk the town; bus or car to Torghatten, boat to Vega.', ('walk', 'bus', 'ferry')),
      daytrips=[]),
    # ——— Troms ———
    C(id='lyngen', after='harstad', group_title=TR, ko='링엔', en='Lyngen', native='Lyngseidet', lat=69.5763, lng=20.2188,
      blurb=['피오르 위로 뾰족한 봉우리와 빙하가 솟은 링엔 알프스의 마을. 봄엔 산악 스키, 여름엔 빙하 호수 산행, 겨울엔 오로라를 보러 옵니다.',
             'The village below the Lyngen Alps, whose sharp peaks and glaciers rise straight from the fjord — ski touring in spring, glacier-lake hikes in summer and northern lights in winter.'],
      highlights=[
          H('링엔 알프스', 'Lyngen Alps', '해발 1,800m 넘는 봉우리와 빙하가 피오르에서 바로 솟은 산맥으로, 봄 산악 스키의 명소입니다.', 'A range of peaks over 1,800 m and glaciers rising straight out of the fjord, famed for spring ski touring.', 'Lyngsalpan',
            min=120, max=480, b='no', n='산행과 산악 스키는 가이드와 함께하길 권합니다.|Hiking and ski touring are best done with a guide.'),
          H('블로이스바트네트', 'Blåisvatnet', '빙하 녹은 물이 고인 짙푸른 호수로, 왕복 약 3~4시간 산길로 갑니다.', 'A vivid blue glacial lake, reached on a hike of about 3–4 hours return.', 'Blåisvatnet',
            min=180, max=240, b='no', n='여름(7~9월)에만 갑니다.|Summer only (July–September).'),
          H('링엔 교회', 'Lyngen Church', '1782년 지은 목조 교회로, 링엔세이데 마을 가운데에 있습니다.', 'A wooden church of 1782 in the middle of Lyngseidet.', 'Lyngen kirke',
            min=15, max=20, b='no'),
      ],
      hubs=hubs([TOS], ["['Lyngseidet', '링엔세이데 버스 정류장', '트롬쇠행 버스(페리 포함)|buses to Tromsø, including a ferry']"], None,
                ["['Lyngseidet ferjekai', '링엔세이데 선착장', '올데르달렌행 차량 페리|car ferry to Olderdalen']"]),
      itinerary={'days': [['', 3]], 'trips': [['링엔 알프스|Lyngen Alps', 1], ['블로이스바트네트|Blåisvatnet', 2]]},
      season='산악 스키는 3~5월, 산행은 7~9월, 오로라는 9~3월입니다.|Ski touring March–May, hiking July–September, northern lights September–March.',
      stay=village('트롬쇠', 'Tromsø', 'Tromsø', '버스와 페리로 약 2시간입니다.', 'About 2 hrs by bus and ferry.', '링엔', 'Lyngen'),
      routes=R(('tromso', 'lyngen', 'bus', 120, '페리 포함|including a ferry')),
      transit=walk('마을은 걸어서 다니고, 산과 호수는 차로 갑니다.', 'Walk the village; drive to the trailheads.'),
      daytrips=[('tromso', trip('lyngen', '버스와 페리로 약 2시간. 피오르 위로 솟은 링엔 알프스를 봅니다.|About 2 hrs by bus and ferry: the Lyngen Alps rising from the fjord.'))]),
    # ——— Finnmark ———
    C(id='hammerfest', after='alta', group_title=FI, ko='함메르페스트', en='Hammerfest', native='Hammerfest', lat=70.6634, lng=23.6821,
      blurb=['세계에서 가장 북쪽에 있는 도시 중 하나로, 2차 대전 때 불탄 뒤 다시 세워졌습니다. 유네스코 세계유산 슈트루베 측지 아크의 북쪽 끝 기념탑이 있습니다.',
             'One of the world’s northernmost towns, rebuilt after being burned in the Second World War, with the northern end point of the UNESCO-listed Struve Geodetic Arc.'],
      highlights=[
          H('자오선 기념탑', 'Meridian Column', '19세기 지구 크기를 재던 슈트루베 측지 아크의 북쪽 끝을 표시하는 기념탑으로, 유네스코 세계유산입니다.', 'The column marking the northern end of the Struve Geodetic Arc, the 19th-century survey of the Earth’s size — a UNESCO World Heritage Site.', 'Meridianstøtta Hammerfest',
            min=15, max=20, b='no', n=FREE),
          H('재건 박물관', 'Museum of Reconstruction', '1944년 독일군이 불태운 핀마르크와 북노르웨이의 피란, 전후 재건 이야기를 보여 줍니다.', 'The story of Finnmark’s burning by German forces in 1944, the evacuation, and the post-war rebuilding.', 'Gjenreisningsmuseet Hammerfest',
            min=60, max=90, n=CHECK),
          H('북극곰 협회', 'Royal and Ancient Polar Bear Society', '북극 사냥과 탐험의 역사를 보여 주는 작은 전시관으로, 회원이 되면 증서를 받습니다.', 'A small exhibition on Arctic hunting and exploration, where you can join and get a membership certificate.', 'Isbjørnklubben Hammerfest',
            min=30, max=45),
          H('살렌 전망대', 'Salen viewpoint', '시내 뒤 언덕 전망대로, 항구와 바다가 내려다보입니다.', 'The lookout on the hill behind town, over the harbour and sea.', 'Salen Hammerfest',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([HFT, ALF], ["['Hammerfest rutebilstasjon', '함메르페스트 버스터미널', '알타·호닝스보그행|to Alta and Honningsvåg']"], None,
                ["['Hammerfest', '함메르페스트 항구', '후르티그루텐 기항|Hurtigruten calls']"]),
      itinerary={'days': [['', 1, 3, 2, 4]]},
      season='백야는 5월 중순~7월 말, 오로라는 9~3월입니다.|Midnight sun mid-May–late July; northern lights September–March.',
      stay=town('함메르페스트 시내', 'Hammerfest centre', 'Hammerfest', '항구와 버스터미널, 박물관이 걸어서 닿습니다.|The harbour, bus terminal and museums on foot.'),
      routes=R(('alta', 'hammerfest', 'bus', 135, None), ('tromso', 'hammerfest', 'flight', 60, None)),
      transit=walk('시내는 걸어서 다닙니다.', 'Walk around town.', ('walk', 'bus', 'taxi')),
      daytrips=[]),
    C(id='karasjok', after='hammerfest', group_title=FI, ko='카라쇼크', en='Karasjok', native='Kárášjohka', lat=69.4722, lng=25.5189,
      blurb=['사미족 문화의 중심지로, 노르웨이 사미 의회와 사미 박물관이 있습니다. 순록 썰매와 사미 천막 라부 체험을 하는 내륙 마을입니다.',
             'The heart of Sámi culture, with Norway’s Sámi Parliament and Sámi museum, an inland village for reindeer sledding and nights in a lavvu tent.'],
      highlights=[
          H('사미 의회', 'Sámi Parliament (Sámediggi)', '라부 천막을 본뜬 나무 건물의 사미 의회로, 안내 관람으로 들어가 봅니다.', 'The Sámi Parliament in a timber building shaped like a lavvu tent, open for guided visits.', 'Sámediggi Karasjok',
            min=45, max=60, n='평일 안내 관람 때 들어갑니다.|Visit on weekday guided tours.'),
          H('사미 박물관', 'Sámi Collections (RiddoDuottarMuseat)', '사미족의 전통 의복과 공예, 순록 유목 생활을 보여 주는 박물관입니다.', 'A museum of Sámi dress, crafts and reindeer-herding life.', 'Sámiid Vuorká-Dávvirat Karasjok',
            min=60, max=90, n=CHECK),
          H('사프미 공원', 'Sápmi Park', '사미족 생활과 신화를 체험하는 테마 공원으로, 순록과 라부 천막이 있습니다.', 'A theme park on Sámi life and myth, with reindeer and lavvu tents.', 'Sápmi Park Karasjok',
            min=90, max=120, n=CHECK),
          H('카라쇼크 옛 교회', 'Karasjok Old Church', '1807년 지은 목조 교회로, 1944년 전쟁 때 핀마르크에서 불타지 않은 몇 안 되는 건물입니다.', 'A wooden church of 1807, one of the few buildings in Finnmark not burned in 1944.', 'Karasjok gamle kirke',
            min=15, max=20, b='no'),
      ],
      hubs=hubs([LKL, ALF], ["['Karasjok', '카라쇼크 버스 정류장', '락셀브·알타·키르케네스행|to Lakselv, Alta and Kirkenes']"]),
      itinerary={'days': [['', 1, 2, 4, 3]]},
      season='순록 썰매와 오로라는 12~3월, 부활절엔 사미 축제가 열립니다. 겨울엔 영하 30도 아래로 내려가기도 합니다.|Reindeer sledding and northern lights December–March, with Sámi festivals at Easter; winter can drop below −30 °C.',
      stay=town('카라쇼크 마을', 'Karasjok village', 'Karasjok', '박물관과 의회, 숙소가 가깝습니다.|Near the museums, parliament and lodgings.'),
      routes=R(('alta', 'karasjok', 'bus', 270, None), ('kirkenes', 'karasjok', 'bus', 300, None)),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk around the village.', ('walk', 'bus', 'taxi')),
      daytrips=[]),
    C(id='vardo', after='kirkenes', group_title=FI, ko='바르되', en='Vardø', native='Vardø', lat=70.3706, lng=31.1101,
      blurb=['노르웨이 가장 동쪽의 섬 도시로, 세계에서 가장 북쪽의 요새가 있습니다. 17세기 마녀재판 희생자를 기리는 스테일네세 기념관이 바다 앞에 서 있습니다.',
             'Norway’s easternmost town, on an island, with the world’s northernmost fortress; the Steilneset Memorial to the victims of the 17th-century witch trials stands by the sea.'],
      highlights=[
          H('스테일네세 기념관', 'Steilneset Memorial', '17세기 마녀재판으로 처형된 91명을 기리는 기념관으로, 건축가 페터 춤토르와 예술가 루이즈 부르주아가 만들었습니다.', 'The memorial to the 91 people executed in the 17th-century witch trials, by architect Peter Zumthor and artist Louise Bourgeois.', 'Steilneset Minnested',
            min=30, max=45, b='no', n=FREE),
          H('바르되후스 요새', 'Vardøhus Fortress', '1730년대에 지은 별 모양 요새로, 세계에서 가장 북쪽의 요새입니다.', 'A star-shaped fortress of the 1730s, the world’s northernmost.', 'Vardøhus festning',
            min=30, max=45, n=CHECK),
          H('호르뇌위아 새 섬', 'Hornøya', '퍼핀과 바다오리가 둥지를 트는 노르웨이 가장 동쪽의 섬으로, 항구에서 작은 배로 건너갑니다.', 'Norway’s easternmost island, where puffins and guillemots nest, reached by small boat from the harbour.', 'Hornøya',
            min=150, max=240, n='새는 4~8월에 머뭅니다. 배는 여름에만 다닙니다.|Birds stay April–August; boats run in summer only.'),
      ],
      hubs=hubs([VAW], ["['Vardø', '바르되 버스 정류장', '바데쇠·키르케네스행|to Vadsø and Kirkenes']"], None,
                ["['Vardø', '바르되 항구', '후르티그루텐 기항|Hurtigruten calls']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['호르뇌위아|Hornøya', 3]]},
      season='새를 보려면 4~7월, 오로라는 9~3월이 좋습니다.|April–July for the birds; northern lights September–March.',
      stay=town('바르되 시내', 'Vardø centre', 'Vardø', '항구와 요새, 기념관이 걸어서 닿습니다.|The harbour, fortress and memorial on foot.'),
      routes=R(('kirkenes', 'vardo', 'bus', 210, None)),
      transit=walk('섬은 걸어서 다닙니다.', 'Walk around the island.', ('walk', 'bus', 'taxi')),
      daytrips=[]),
]


if __name__ == '__main__':
    own = []
    for c in CITIES:
        own += c['daytrips']
        c['daytrips'] = []
    T.CITIES = CITIES
    T.main()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
