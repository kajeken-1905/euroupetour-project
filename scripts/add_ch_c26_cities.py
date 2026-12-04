#!/usr/bin/env python3
"""Switzerland step 3 (2026-12-04, user decision): 15 new towns for the cantons that had only one city —
Winterthur, Eglisau (Zurich); Vitznau, Sursee (Lucerne); Altdorf, Flüelen (Uri); Sarnen, Flüeli-Ranft (Obwalden);
Dornach (Solothurn); Rapperswil-Jona, Bad Ragaz, Walenstadt (St. Gallen); La Chaux-de-Fonds, Le Locle (Neuchâtel);
Carouge (Geneva). Reuses the batch-3 writer (add_daytrip_places3.main).

Sources: Wikipedia (de/en/fr) for history and facts; the sights' own pages for hours (read 2026-12-04);
rail, bus and boat times from the SBB timetable via transport.opendata.ch (Tuesday 15 December 2026);
activities from official tourism pages (weg-der-schweiz.ch, heidiland.com); MICHELIN Guide 2026 restaurants read
from each restaurant's guide.michelin.com page (JSON-LD). Lake boats follow the existing Swiss pattern: a port line in
hubs and a 'ferry' route only where the timetable shows at least two boats a day all year. Run once."""
import json
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip, village

NEAR = ('근교', 'Nearby')
FREE = '무료입니다.|Free.'
SBB = "      ta('sbb'),\n"
ZRH = "['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '취리히|Zurich']"
GVA = "['Genève Aéroport (GVA)', '제네바 공항 (GVA)']"
BSL = "['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '바젤 유로에어포트 (BSL)', '바젤|Basel']"
K = '2026-12'
RW = 'routes-west.ts'
R_AFTER = r"^  r\('lucerne', 'brienz', .*\),\n"


def Z(t):
    return f"['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '{t}']"


def R(*lines):
    return [(RW, R_AFTER, ''.join(lines))]


def C(**k):
    d = dict(country='ch', hubs_file='hubs-west.ts', hubs_before='  vaduz: {\n', itin_file='itinerary-central.ts',
             itin_before='  stuttgart: {', visit_file='visit-ch.ts', visit_after=r"^  'thun-h4': v\(.*\),\n",
             stay_before='  montserrat: [', transit_before='  vienna: {', apps=SBB, places=None, daytrips=[])
    d.update(k)
    return d


CITIES = [
    # ——— Canton of Zurich ———
    C(id='winterthur', after='zurich', group_title='취리히주', ko='빈터투어', en='Winterthur', native='Winterthur', lat=47.4990, lng=8.7287,
      blurb=['취리히에서 기차로 20분, 스위스에서 여섯째로 큰 도시. 수집가 오스카 라인하르트의 인상파 컬렉션 덕분에 \'미술관 도시\'로 불립니다.',
             'Switzerland’s sixth-largest city, 20 minutes by train from Zurich, known as a museum town thanks to collector Oskar Reinhart’s Impressionist paintings.'],
      highlights=[
          dict(ko='구시가', en='Old town', dko='차 없는 골목에 옛 상점과 카페가 이어지는 구시가로, 국가 중요 문화재로 지정돼 있습니다.', den='Car-free lanes of old shops and cafés, protected as a cultural property of national importance.', maps='Marktgasse Winterthur',
               visit=dict(min=45, max=60, b='no', n=FREE)),
          dict(ko='오스카 라인하르트 컬렉션 「암 뢰머홀츠」', en='Oskar Reinhart Collection “Am Römerholz”', dko='수집가 오스카 라인하르트가 살던 언덕 위 저택으로, 브뤼헐·크라나흐부터 고야, 르누아르, 세잔까지 200점 넘는 작품을 연방 문화청이 운영합니다.', den='Collector Oskar Reinhart’s villa on the hill, run by the Federal Office of Culture, with over 200 works from Bruegel and Cranach to Goya, Renoir and Cézanne.', maps='Sammlung Oskar Reinhart am Römerholz',
               visit=dict(min=90, max=120, c='mon', s='https://www.roemerholz.ch/de/regulaere-offnungszeiten', n='2026년 5월 9일에 다시 열었습니다. 화~일 10~17시(수요일 20시까지)에 열고 월요일에 쉽니다.|Reopened on 9 May 2026. Open Tuesday to Sunday 10:00–17:00 (Wednesday until 20:00); closed Mondays.', k=K)),
          dict(ko='빈터투어 미술관', en='Kunst Museum Winterthur', dko='세 개의 관(시청 옆·시립 공원·빌라 플로라)으로 나뉜 미술관으로, 모네·시슬레·세잔·고흐 같은 인상파와 후기 인상파, 레제의 작품이 있습니다.', den='A museum in three houses (by the Stadthaus, on the Stadtgarten and the Villa Flora), with Impressionists and Post-Impressionists such as Monet, Sisley, Cézanne and van Gogh, and major works by Léger.', maps='Kunst Museum Winterthur Beim Stadthaus',
               visit=dict(min=90, max=150, c='mon', s='https://www.kmw.ch/besuch', n='세 관 모두 화~일 10~17시에 열고 월요일에 쉽니다. 관마다 하루씩 20시까지 엽니다(시청 옆 관은 화요일, 빌라 플로라는 수요일, 시립 공원 관은 목요일).|All three houses open Tuesday to Sunday 10:00–17:00 and close on Mondays; each stays open until 20:00 one evening a week (Beim Stadthaus Tuesday, Villa Flora Wednesday, Reinhart am Stadtgarten Thursday).', k=K)),
          dict(ko='테크노라마', en='Swiss Science Center Technorama', dko='빛·물·자석 같은 과학 원리를 직접 만지고 실험해 보는 체험형 과학관으로, 아이와 함께 가기 좋습니다.', den='A hands-on science centre where you play with light, water, magnets and more—good with children.', maps='Swiss Science Center Technorama',
               visit=dict(min=150, max=240, s='https://www.technorama.ch/de/besuch/preise', n='성인 CHF 34, 6~15세 CHF 21. 운영 시간은 공식 사이트에서 확인하세요.|Adults CHF 34, children 6–15 CHF 21. Check opening times on the official site.', k=K)),
          dict(ko='빈터투어 사진 미술관', en='Fotomuseum Winterthur', dko='1993년 조지 라인하르트가 세운 사진 전문 미술관으로, 현대 사진전이 자주 바뀝니다.', den='A photography museum founded in 1993 by George Reinhart, with changing exhibitions of contemporary photography.', maps='Fotomuseum Winterthur',
               visit=dict(min=60, max=90, s='https://www.fotomuseum.ch/en/visit/', n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on the official site.')),
      ],
      hubs=f"    air: [{Z('기차로 약 15분|About 15 min by train')}],\n    rail: [['Winterthur', '빈터투어역']],\n",
      itinerary={'days': [['', 1, 2, 3], ['', 4, 5]]},
      season='미술관 도시라 날씨와 상관없이 일 년 내내 좋습니다. 미술관 대부분이 월요일에 쉬니 월요일은 피하세요.|A museum town that works in any weather all year; most museums close on Mondays, so avoid that day.',
      stay=[('구시가', 'Old town', 'Winterthur Altstadt', '처음 가는 여행에 추천|Best for a first visit', '역과 미술관, 식당이 모두 걸어서 가깝습니다.|Station, museums and restaurants all within walking distance.'),
            ('취리히에서 다녀오기', 'Base in Zurich', 'Zürich', '거점에서 다녀오기|Day trip from a base', '취리히 중앙역에서 기차로 약 20분, 30분마다 몇 대씩 다닙니다.|About 20 min by train from Zurich HB, several trains every half hour.')],
      routes=R("  r('zurich', 'winterthur', 'train', 21),\n", "  r('winterthur', 'st-gallen', 'train', 33),\n"),
      transit=dict(modes=['walk', 'bus', 'train'], ko='구시가와 시내 미술관은 걸어서 다닙니다. 뢰머홀츠는 역에서 버스를 타거나 언덕길을 걸어 오르고, 테크노라마는 S반이나 버스로 갑니다.', en='Walk the old town and central museums; take a bus or walk up the hill to the Römerholz, and the S-Bahn or a bus to the Technorama.'),
      daytrips=[('zurich', trip('winterthur', '기차로 20분, 뢰머홀츠와 빈터투어 미술관에서 인상파를 보고 구시가를 걷습니다. 월요일엔 미술관이 쉽니다.|Twenty minutes by train for the Impressionists at the Römerholz and the Kunst Museum, plus the old town; museums close on Mondays.'))]),
    C(id='eglisau', after='winterthur', group_title='취리히주', ko='에글리자우', en='Eglisau', native='Eglisau', lat=47.5760, lng=8.5240,
      blurb=['라인강 굽이에 기대선 작은 옛 마을. 강가의 옛 집들이 스위스 보존 가치가 높은 마을 목록(ISOS)에 올라 있습니다.',
             'A small old town on a bend of the Rhine, its riverside houses listed in Switzerland’s inventory of heritage townscapes (ISOS).'],
      highlights=[
          dict(ko='라인 강변 옛 마을', en='Rhine-side old town', dko='강가 경사지에 빼곡한 옛 집과 골목을 걷고, 강변 산책로에서 마을과 라인강을 함께 봅니다.', den='Wander the lanes of old houses stacked up the riverbank, then take the riverside path for a view of the town and the Rhine.', maps='Eglisau Altstadt',
               visit=dict(min=45, max=60, b='no', n=FREE)),
          dict(ko='에글리자우 개혁교회', en='Reformed Church of Eglisau', dko='고딕 성가대석에 1716~17년 바로크 본당을 더한 교회로, 국가 중요 문화재입니다. 라인강 위 언덕에 서 있습니다.', den='A church with a Gothic choir and a baroque nave of 1716–17, a cultural property of national importance above the Rhine.', maps='Reformierte Kirche Eglisau',
               visit=dict(min=15, max=20, b='no', n='무료입니다. 예배 시간에는 관람을 삼가세요.|Free; avoid visiting during services.')),
      ],
      hubs=f"    air: [{Z('기차로 약 30분|About 30 min by train')}],\n    rail: [['Eglisau', '에글리자우역']],\n",
      itinerary={'days': [['', 1, 2]]},
      season='강가 산책은 봄~가을이 좋습니다. 작은 마을이라 샤프하우젠이나 라인 폭포와 함께 묶어 다니기 좋습니다.|Riverside walks are best from spring to autumn; it is a small town, easily combined with Schaffhausen and the Rhine Falls.',
      stay=village('취리히', 'Zurich', 'Zürich', '취리히 중앙역에서 S9 기차로 약 30분, 30분마다 다닙니다.', 'About 30 min from Zurich HB on the S9, every half hour.'),
      routes=R("  r('zurich', 'eglisau', 'train', 32),\n", "  r('eglisau', 'schaffhausen', 'train', 25),\n"),
      transit=dict(modes=['walk', 'train'], ko='마을은 걸어서 다닙니다. 역에서 강가 옛 마을까지 걸어서 약 10분입니다.', en='Walk everywhere; the old riverside town is about 10 min on foot from the station.')),

    # ——— Canton of Lucerne ———
    C(id='vitznau', after='lucerne', group_title='루체른주', ko='피츠나우', en='Vitznau', native='Vitznau', lat=47.0094, lng=8.4836,
      blurb=['리기산 아래 루체른 호숫가 마을. 1871년 유럽 최초의 산악 철도가 이곳에서 리기 정상을 향해 출발했습니다.',
             'A Lake Lucerne village at the foot of the Rigi, where Europe’s first mountain railway set off for the summit in 1871.'],
      highlights=[
          dict(ko='피츠나우–리기 산악 철도', en='Vitznau–Rigi Railway', dko='1871년 5월 21일 개통한 유럽 최초의 산악 철도로, 톱니바퀴 열차가 \'산의 여왕\' 리기의 정상 리기 쿨름(1,797m)까지 오릅니다.', den='Europe’s first mountain railway, opened on 21 May 1871: a cogwheel train up to Rigi Kulm (1,797 m), the top of the “Queen of the Mountains”.', maps='Rigi Bahnen Vitznau',
               visit=dict(min=180, max=300, s='https://www.rigi.ch/en/', n='산악 철도는 일 년 내내 다니지만 정비 기간에는 쉬니 공식 사이트에서 확인하세요. 스위스 트래블 패스로 무료입니다.|The railway runs all year but pauses for maintenance—check the official site. Free with the Swiss Travel Pass.', k=K)),
          dict(ko='루체른 호수 유람선', en='Lake Lucerne boats', dko='루체른과 피츠나우 사이를 증기선과 유람선이 오가며, 배에서 호숫가 마을과 산을 봅니다.', den='Paddle steamers and motor vessels link Lucerne and Vitznau, with lakeside villages and mountains all the way.', maps='Schiffstation Vitznau',
               visit=dict(min=60, max=60, s='https://www.lakelucerne.ch/en/timetable/', n='루체른에서 배로 약 55분이며, 겨울 시간표에도 하루 여러 편이 있습니다. 스위스 트래블 패스로 무료입니다.|About 55 min by boat from Lucerne, with several boats a day even on the winter timetable. Free with the Swiss Travel Pass.', k=K)),
          dict(ko='피츠나우 호숫가', en='Vitznau lakefront', dko='선착장과 산악 철도역이 마주 보는 호숫가로, 기후가 온화해 산책하며 쉬어 가기 좋습니다.', den='The lakefront where the boat pier faces the railway station; the mild climate makes it a pleasant place for a stroll.', maps='Vitznau Seestrasse',
               visit=dict(min=20, max=30, b='no', n=FREE)),
      ],
      hubs=(f"    air: [{Z('기차·버스로 약 1시간 45분|About 1 hr 45 by train and bus')}],\n"
            "    bus: [['Vitznau, Station', '피츠나우 정류장', '퀴스나흐트행 버스|buses to Küssnacht']],\n"
            "    port: [['Vitznau', '피츠나우 선착장', '루체른 호수 유람선|Lake Lucerne boats']],\n"),
      itinerary={'days': [['', 3, 1, 2]]},
      season='맑은 날을 골라 리기에 오르세요. 유람선은 여름에 편이 가장 많고, 겨울에도 루체른행 배가 다닙니다.|Pick a clear day for the Rigi. Boats are most frequent in summer, though some still run to Lucerne in winter.',
      stay=village('루체른', 'Lucerne', 'Luzern', '루체른에서 배로 약 55분, 또는 기차와 버스로 약 50분입니다.', 'About 55 min by boat from Lucerne, or about 50 min by train and bus.'),
      routes=R("  r('lucerne', 'vitznau', 'ferry', 54, { n: '루체른 호수 유람선|Lake Lucerne boat' }),\n"),
      transit=dict(modes=['walk', 'bus', 'ferry'], ko='마을은 걸어서 다닙니다. 선착장 바로 앞에서 리기 산악 철도가 출발합니다.', en='Walk the village; the Rigi railway leaves right opposite the boat pier.')),
    C(id='sursee', after='vitznau', group_title='루체른주', ko='주어제', en='Sursee', native='Sursee', lat=47.1744, lng=8.1083,
      blurb=['젬파흐 호수 북쪽 끝의 작은 중세 도시. 후기 고딕 시청이 서 있는 옛 시가지가 잘 남아 있습니다.',
             'A small medieval town at the north end of Lake Sempach, with a well-kept old town around its late-Gothic town hall.'],
      highlights=[
          dict(ko='구시가와 시청', en='Old town and Rathaus', dko='중세 말 모습이 남은 구시가로, 계단 모양 박공을 얹은 후기 고딕 시청이 한가운데 섭니다.', den='A late-medieval old town centred on its famous late-Gothic town hall.', maps='Rathaus Sursee',
               visit=dict(min=30, max=45, b='no', n=FREE)),
          dict(ko='장크트 우르반호프 박물관', en='Museum Sankturbanhof', dko='옛 수도원 저택을 쓰는 시립 박물관으로, 지역의 역사와 미술을 전시합니다.', den='The town museum in a former monastery manor, showing the area’s history and art.', maps='Museum Sankturbanhof Sursee',
               visit=dict(min=45, max=60, s='https://www.sankturbanhof.ch/', n='전시 기간에만 엽니다. 운영 시간은 공식 사이트에서 확인하세요.|Open during exhibitions; check opening times on the official site.')),
          dict(ko='마리아첼 예배당', en='Mariazell Chapel', dko='젬파흐 호수가 내려다보이는 언덕 위 순례 예배당입니다.', den='A pilgrimage chapel on a rise overlooking Lake Sempach.', maps='Wallfahrtskapelle Mariazell Sursee',
               visit=dict(min=20, max=30, b='no', n=FREE)),
          dict(ko='젬파흐 호숫가', en='Lake Sempach shore', dko='넓이 14.5㎢의 잔잔한 호수로, 구시가에서 호숫가까지 걸어가 산책합니다.', den='A calm lake of 14.5 km², a walk from the old town to the shore.', maps='Sempachersee Sursee',
               visit=dict(min=30, max=60, b='no', n=FREE)),
      ],
      hubs=f"    air: [{Z('기차로 약 1시간 20분|About 1 hr 20 by train')}],\n    rail: [['Sursee', '주어제역']],\n",
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='호숫가 산책은 봄~가을이 좋습니다. 루체른에서 기차로 20분 남짓이라 반나절 나들이로 다녀오기 좋습니다.|Best from spring to autumn for the lakeshore; about 20 min by train from Lucerne, an easy half-day trip.',
      stay=village('루체른', 'Lucerne', 'Luzern', '루체른에서 기차로 약 20분, 자주 다닙니다.', 'About 20 min by frequent train from Lucerne.'),
      routes=R("  r('lucerne', 'sursee', 'train', 17),\n"),
      transit=dict(modes=['walk', 'bus', 'train'], ko='구시가는 역에서 걸어서 약 10분이고, 호숫가까지도 걸어서 갑니다.', en='The old town is about 10 min on foot from the station, and the lakeshore is a walk from there.')),

    # ——— Canton of Uri ———
    C(id='altdorf', after='andermatt', group_title='우리주', ko='알트도르프', en='Altdorf', native='Altdorf', lat=46.8818, lng=8.6439,
      blurb=['우리주의 주도. 전설 속 빌헬름 텔이 아들 머리 위의 사과를 쏜 곳입니다.',
             'The capital of Uri, where in legend William Tell shot the apple from his son’s head.'],
      highlights=[
          dict(ko='텔 기념비', en='Tell Monument', dko='조각가 리하르트 키슬링이 만들어 1895년 8월 28일에 세운 빌헬름 텔과 아들의 동상으로, 시청 광장에 섭니다.', den='Richard Kissling’s statue of William Tell and his son, unveiled on 28 August 1895 on the town-hall square.', maps='Telldenkmal Altdorf',
               visit=dict(min=15, max=20, b='no', n=FREE)),
          dict(ko='텔 박물관(뷔르글렌)', en='Tell Museum, Bürglen', dko='텔의 고향으로 전해지는 \'텔의 마을\' 뷔르글렌의 옛 탑에 1966년부터 들어선 박물관으로, 500년 동안 그려지고 쓰인 텔 이야기를 보여 줍니다.', den='In the old Wattigwiler tower of Bürglen, the “Tell village” said to be his birthplace, since 1966—five centuries of the Tell story in pictures and objects.', maps='Tell-Museum Bürglen', group=NEAR,
               visit=dict(min=45, max=60, s='https://www.tellmuseum.ch/', n='알트도르프에서 버스로 약 5분입니다. 유료이며 운영 시간은 공식 사이트에서 확인하세요.|About 5 min by bus from Altdorf. Ticketed; check opening times on the official site.')),
      ],
      hubs=f"    air: [{Z('기차로 약 1시간 20분|About 1 hr 20 by train')}],\n    rail: [['Altdorf', '알트도르프역']],\n",
      itinerary={'days': [['', 1, 2]]},
      season='고트하르트 고개와 우르너 호수로 가는 길목이라 봄~가을이 다니기 좋습니다.|On the way to the Gotthard and Lake Uri, best visited from spring to autumn.',
      stay=village('루체른', 'Lucerne', 'Luzern', '루체른에서 기차로 약 1시간입니다.', 'About 1 hr by train from Lucerne.', '알트도르프', 'Altdorf'),
      routes=R("  r('lucerne', 'altdorf', 'train', 59),\n", "  r('altdorf', 'andermatt', 'train', 48, { n: '괴셰넨 환승|change at Göschenen' }),\n"),
      transit=dict(modes=['walk', 'bus', 'train'], ko='시내는 걸어서 다닙니다. 뷔르글렌과 플뤼엘렌은 버스로 몇 분 거리입니다.', en='Walk the town; Bürglen and Flüelen are a few minutes by bus.')),
    C(id='flueelen', after='altdorf', group_title='우리주', ko='플뤼엘렌', en='Flüelen', native='Flüelen', lat=46.9000, lng=8.6239,
      blurb=['우르너 호수 남쪽 끝의 항구 마을. 옛날 고트하르트 길에서 배와 짐을 옮겨 싣던 곳으로, 텔 예배당과 뤼틀리로 가는 배가 떠납니다.',
             'A port village at the south end of Lake Uri, once where Gotthard traffic switched between boat and road, and the start for boats to Tell’s Chapel and the Rütli.'],
      highlights=[
          dict(ko='텔 예배당', en='Tell’s Chapel', dko='텔이 배에서 뛰어내려 탈출했다고 전하는 호숫가 바위(텔스플라테)에 1879년 지은 예배당으로, 1880~82년 슈튀켈베르크의 벽화가 있습니다.', den='A chapel of 1879 on the lakeside rock (Tellsplatte) where Tell is said to have leapt from the boat, with frescoes by Stückelberg from 1880–82.', maps='Tellskapelle Sisikon', group=NEAR,
               visit=dict(min=30, max=45, b='no', n='무료입니다. 호숫가 길을 걷거나 여름에 배로 갑니다.|Free; walk the lakeside path or, in summer, go by boat.')),
          dict(ko='뤼틀리 초원', en='Rütli meadow', dko='1291년 세 주의 대표가 동맹을 맹세했다고 전하는 호숫가 초원으로, 스위스 건국의 상징입니다.', den='The lakeside meadow where, by tradition, the three founding cantons swore their alliance in 1291—the symbol of Switzerland’s founding.', maps='Rütli', group=NEAR,
               visit=dict(min=60, max=90, b='no', s='https://www.lakelucerne.ch/en/timetable/', n='무료입니다. 플뤼엘렌에서 배로 약 35분이며 겨울엔 하루 2편 정도라 시간표를 확인하세요.|Free. About 35 min by boat from Flüelen; in winter there are only about two boats a day, so check the timetable.', k=K)),
      ],
      hubs=(f"    air: [{Z('기차로 약 1시간 25분|About 1 hr 25 by train')}],\n    rail: [['Flüelen', '플뤼엘렌역']],\n"
            "    port: [['Flüelen', '플뤼엘렌 선착장', '뤼틀리·루체른행 호수 배|lake boats to the Rütli and Lucerne']],\n"),
      itinerary={'days': [['', 2, 1]]},
      season='호수 배는 여름(5~10월)에 편이 많습니다. 겨울에도 뤼틀리행 배가 하루 몇 편 다니지만 텔 예배당 쪽은 걸어가는 편이 확실합니다.|Boats are frequent in summer (May–October); in winter a few still reach the Rütli, but walking is the surer way to Tell’s Chapel.',
      stay=village('루체른', 'Lucerne', 'Luzern', '루체른에서 기차로 약 1시간이며, 여름엔 배로 돌아오는 길도 좋습니다.', 'About 1 hr by train from Lucerne; in summer the boat makes a fine way back.', '플뤼엘렌', 'Flüelen'),
      routes=R("  r('lucerne', 'flueelen', 'train', 56),\n", "  r('altdorf', 'flueelen', 'bus', 6),\n"),
      transit=dict(modes=['walk', 'bus', 'train', 'ferry'], ko='역과 선착장이 붙어 있습니다. 알트도르프까지는 버스로 약 6분이고, 뤼틀리와 텔 예배당은 배나 호숫가 길로 갑니다.', en='Station and pier sit side by side; Altdorf is about 6 min by bus, and the Rütli and Tell’s Chapel are reached by boat or the lakeside path.')),

    # ——— Obwalden ———
    C(id='sarnen', after='engelberg', group_title='옵발덴주', ko='자르넨', en='Sarnen', native='Sarnen', lat=46.8961, lng=8.2456,
      blurb=['루체른 남쪽 20km, 자르넨 호숫가에 자리한 옵발덴주의 주도. 텔 이야기가 처음 적힌 「자르넨 백서」가 이곳 문서고에 있습니다.',
             'Obwalden’s capital on Lake Sarnen, 20 km south of Lucerne, whose archive holds the White Book of Sarnen—the earliest written Tell story.'],
      highlights=[
          dict(ko='란덴베르크 언덕', en='Landenberg', dko='옛 성터가 남은 언덕으로, 주민이 모여 투표하던 주민 총회(란츠게마인데)가 열리던 곳입니다. 시내와 호수가 내려다보입니다.', den='A hill with the remains of a castle, long the meeting place of the open-air cantonal assembly (Landsgemeinde), looking over the town and lake.', maps='Landenberg Sarnen',
               visit=dict(min=20, max=30, b='no', n=FREE)),
          dict(ko='마녀의 탑', en='Hexenturm', dko='1291년 이전에 지은 탑으로, 1474년 무렵의 「자르넨 백서」를 보관하는 주립 문서고로 쓰입니다. 밖에서 봅니다.', den='A tower built before 1291, now the cantonal archive keeping the White Book of Sarnen (1474); seen from outside.', maps='Hexenturm Sarnen',
               visit=dict(min=10, max=15, b='no', n='건물 밖에서만 봅니다.|Seen from outside only.')),
          dict(ko='자르넨 호수', en='Lake Sarnen', dko='길이 5.7km의 호수로, 시내 앞 호숫가를 따라 산책합니다.', den='A lake 5.7 km long, with a path along the shore in front of town.', maps='Sarnersee',
               visit=dict(min=30, max=60, b='no', n=FREE)),
      ],
      hubs=f"    air: [{Z('기차로 약 1시간 35분|About 1 hr 35 by train')}],\n    rail: [['Sarnen', '자르넨역']],\n",
      itinerary={'days': [['', 1, 2, 3]]},
      season='호숫가는 봄~가을이 좋습니다. 루체른–인터라켄 익스프레스가 서는 곳이라 오가는 길에 들르기 좋습니다.|Best for the lake from spring to autumn; the Luzern–Interlaken Express stops here, so it is easy to break the journey.',
      stay=village('루체른', 'Lucerne', 'Luzern', '루체른에서 기차로 약 20분입니다.', 'About 20 min by train from Lucerne.', '자르넨', 'Sarnen'),
      routes=R("  r('lucerne', 'sarnen', 'train', 18),\n", "  r('sarnen', 'interlaken', 'train', 90, { fb: '인터라켄 동역|Interlaken Ost', n: '루체른–인터라켄 익스프레스|Luzern–Interlaken Express' }),\n"),
      transit=dict(modes=['walk', 'bus', 'train'], ko='시내는 걸어서 다닙니다. 플뤼엘리란프트는 역 앞에서 버스로 약 25분입니다.', en='Walk the town; Flüeli-Ranft is about 25 min by bus from the station.')),
    C(id='flueeli-ranft', after='sarnen', group_title='옵발덴주', ko='플뤼엘리란프트', en='Flüeli-Ranft', native='Flüeli-Ranft', lat=46.8718, lng=8.2698,
      blurb=['스위스의 수호성인 니클라우스 폰 플뤼에(성 클라우스 형제, 1417~1487)가 태어나 살고 은둔한 해발 728m의 순례 마을입니다.',
             'A pilgrimage village at 728 m where Switzerland’s patron saint, Niklaus von Flüe (Brother Klaus, 1417–1487), was born, lived and withdrew as a hermit.'],
      highlights=[
          dict(ko='니클라우스 폰 플뤼에의 생가와 집', en='Birthplace and house of Niklaus von Flüe', dko='성 클라우스 형제가 태어난 집과 가족과 함께 살던 집이 마을 안에 남아 있습니다.', den='The house where Brother Klaus was born and the house where he lived with his family, both in the village.', maps='Geburtshaus Bruder Klaus Flüeli',
               visit=dict(min=20, max=30, b='no', n=FREE)),
          dict(ko='란프트 협곡과 은둔처', en='Ranft gorge and hermit’s cell', dko='1467년 그가 가족을 떠나 머문 계곡으로, 위아래 두 예배당과 그가 지낸 작은 방이 있습니다. 마을에서 숲길로 내려갑니다.', den='The gorge where he withdrew in 1467, with an upper and a lower chapel and his tiny cell, reached by a woodland path down from the village.', maps='Ranft Flüeli-Ranft',
               visit=dict(min=60, max=90, b='no', n='무료입니다. 내려가는 길이 가파르니 편한 신발을 신으세요.|Free; the path down is steep, so wear good shoes.')),
          dict(ko='작셀른 순례 교회', en='Sachseln pilgrimage church', dko='1684년 봉헌된 교회로, 성 클라우스 형제의 무덤이 있습니다.', den='A church consecrated in 1684 that holds Brother Klaus’s grave.', maps='Pfarr- und Wallfahrtskirche Sachseln', group=NEAR,
               visit=dict(min=20, max=30, b='no', n='무료입니다. 미사 시간에는 관람을 삼가세요.|Free; avoid visiting during Mass.')),
      ],
      hubs=f"    air: [{Z('기차·버스로 약 2시간|About 2 hr by train and bus')}],\n    bus: [['Flüeli-Ranft, Dorf', '플뤼엘리란프트 마을 정류장', '자르넨·작셀른행 버스|buses to Sarnen and Sachseln']],\n",
      itinerary={'days': [['', 1, 2, 3]]},
      season='란프트 협곡 숲길은 눈이 녹은 봄~가을이 걷기 좋습니다.|The woodland path into the Ranft gorge is best from spring to autumn, once the snow has gone.',
      stay=village('루체른', 'Lucerne', 'Luzern', '루체른에서 기차로 자르넨까지 가서 버스로 갈아타 약 50분입니다.', 'About 50 min from Lucerne: train to Sarnen, then the bus.', '플뤼엘리', 'Flüeli'),
      routes=R("  r('sarnen', 'flueeli-ranft', 'bus', 25),\n"),
      transit=dict(modes=['walk', 'bus'], ko='마을과 란프트 협곡은 걸어서 다닙니다. 자르넨·작셀른까지는 버스로 갑니다.', en='Walk the village and down to the Ranft; take the bus to Sarnen or Sachseln.')),

    # ——— Canton of Solothurn ———
    C(id='dornach', after='solothurn', group_title='졸로투른주', ko='도르나흐', en='Dornach', native='Dornach', lat=47.4789, lng=7.6181,
      blurb=['바젤 남쪽 교외의 마을. 1499년 도르나흐 전투의 무대이자, 루돌프 슈타이너가 설계한 거대한 콘크리트 건물 괴테아눔이 있는 곳입니다.',
             'A village just south of Basel, scene of the Battle of Dornach in 1499 and home of the Goetheanum, Rudolf Steiner’s vast concrete building.'],
      highlights=[
          dict(ko='괴테아눔', en='Goetheanum', dko='인지학을 세운 루돌프 슈타이너가 설계해 1928년 완공한 두 번째 괴테아눔으로, 직선을 피한 노출 콘크리트 건물입니다. 안에 큰 무대 극장이 있습니다.', den='The second Goetheanum, designed by Rudolf Steiner, founder of anthroposophy, and completed in 1928—an exposed-concrete building that avoids right angles, with a large stage inside.', maps='Goetheanum Dornach',
               visit=dict(min=60, max=90, c='daily', b='no', s='https://goetheanum.ch/en/campus/opening-hours', n='건물은 매일 9~20시에 엽니다. 가이드 투어도 있습니다.|Open daily 9:00–20:00; guided tours are available.', k=K)),
      ],
      hubs=f"    air: [{BSL}],\n    rail: [['Dornach-Arlesheim', '도르나흐아를레스하임역']],\n",
      itinerary={'days': [['', 1]]},
      season='건물 구경은 일 년 내내 좋습니다. 바젤에서 S반으로 10분이라 반나절로 충분합니다.|Good in any season; just 10 min from Basel on the S-Bahn, so half a day is plenty.',
      stay=village('바젤', 'Basel', 'Basel', '바젤 SBB역에서 S3 기차로 약 10분입니다.', 'About 10 min from Basel SBB on the S3.', '도르나흐', 'Dornach'),
      routes=R("  r('basel', 'dornach', 'train', 10),\n"),
      transit=dict(modes=['walk', 'bus', 'train'], ko='도르나흐아를레스하임역에서 괴테아눔까지 언덕길을 걸어서 약 20분이고, 버스도 다닙니다.', en='From Dornach-Arlesheim station it is about 20 min uphill on foot to the Goetheanum; buses also run.'),
      daytrips=[('basel', trip('dornach', 'S반으로 10분, 루돌프 슈타이너의 콘크리트 건물 괴테아눔을 봅니다.|Ten minutes on the S-Bahn to Rudolf Steiner’s concrete Goetheanum.'))]),

    # ——— Canton of St. Gallen ———
    C(id='rapperswil-jona', after='st-gallen', group_title='장크트갈렌주', ko='라퍼스빌요나', en='Rapperswil-Jona', native='Rapperswil-Jona', lat=47.2267, lng=8.8183,
      blurb=['취리히 호숫가의 \'장미의 도시\'. 13세기 성이 내려다보는 구시가와 호수를 가로지르는 841m 나무다리가 있습니다.',
             'The “town of roses” on Lake Zurich, with an old town under a 13th-century castle and an 841 m wooden footbridge across the lake.'],
      highlights=[
          dict(ko='라퍼스빌 성과 폴란드 박물관', en='Rapperswil Castle and Polish Museum', dko='13세기 초에 지은 성으로, 1870년부터 폴란드 망명자들이 세운 폴란드 박물관이 자리해 왔습니다. 성 언덕에서 호수가 내려다보입니다.', den='An early-13th-century castle that has housed the Polish Museum, founded by Polish exiles, since 1870; the castle hill looks out over the lake.', maps='Schloss Rapperswil',
               visit=dict(min=45, max=60, s='https://www.polenmuseum.ch/', n='성 언덕은 무료로 둘러봅니다. 박물관 운영 시간은 공식 사이트에서 확인하세요.|The castle hill is free; check the museum’s opening times on its site.')),
          dict(ko='구시가', en='Old town', dko='성 아래 호숫가로 내려가는 구시가 골목으로, 광장마다 카페가 있습니다.', den='Old-town lanes running down from the castle to the lakefront, with cafés on the squares.', maps='Hauptplatz Rapperswil',
               visit=dict(min=30, max=45, b='no', n=FREE)),
          dict(ko='장미 정원', en='Rose gardens', dko='구시가 곳곳에 있는 장미 정원으로, 이곳이 \'장미의 도시\'라 불리는 이유입니다. 6~7월에 가장 화려합니다.', den='Rose gardens dotted around the old town, the reason it is called the town of roses; at their best in June and July.', maps='Rosengarten Rapperswil',
               visit=dict(min=20, max=30, b='no', n=FREE)),
          dict(ko='라퍼스빌–후르덴 나무다리', en='Rapperswil–Hurden wooden footbridge', dko='2001년 4월 6일 놓인 길이 841m의 스위스에서 가장 긴 나무다리로, 산티아고 순례길이 지납니다. 호수 위를 걸어 맞은편 후르덴까지 갑니다.', den='At 841 m, Switzerland’s longest wooden bridge, opened on 6 April 2001 and part of the Way of St James—a walk across the lake to Hurden.', maps='Holzbrücke Rapperswil-Hurden',
               visit=dict(min=30, max=60, b='no', n=FREE)),
          dict(ko='크니 어린이 동물원', en='Knies Kinderzoo', dko='서커스 가문 크니가 운영하는 어린이 동물원으로, 동물을 가까이에서 보고 먹이를 줄 수 있습니다.', den='A children’s zoo run by the Knie circus family, where you can get close to and feed the animals.', maps='Knies Kinderzoo Rapperswil',
               visit=dict(min=120, max=180, s='https://www.knieskinderzoo.ch/', n='겨울엔 쉬고 봄부터 가을까지 엽니다. 유료입니다.|Closed in winter, open spring to autumn. Ticketed.', k=K,
                          x=[('2027년 1월 29일까지 겨울 휴장이며 1월 30일에 새 시즌을 엽니다.|Closed for winter until 29 January 2027; the new season opens on 30 January.', '2027-01-29')])),
      ],
      hubs=(f"    air: [{Z('기차로 약 50분|About 50 min by train')}],\n    rail: [['Rapperswil SG', '라퍼스빌역']],\n"
            "    port: [['Rapperswil SG', '라퍼스빌 선착장', '취리히 호수 유람선|Lake Zurich boats']],\n"),
      itinerary={'days': [['', 1, 2, 3, 4], ['', 5]]},
      season='장미는 6~7월이 절정입니다. 취리히 호수 유람선은 봄~가을에 편이 많습니다.|Roses peak in June and July; Lake Zurich boats run most often from spring to autumn.',
      stay=[('구시가', 'Old town', 'Rapperswil Altstadt', '처음 가는 여행에 추천|Best for a first visit', '성과 호숫가, 역이 걸어서 가깝습니다.|Castle, lakefront and station on foot.'),
            ('취리히에서 다녀오기', 'Base in Zurich', 'Zürich', '거점에서 다녀오기|Day trip from a base', '취리히 중앙역에서 S반으로 약 40분입니다.|About 40 min from Zurich HB on the S-Bahn.')],
      routes=R("  r('zurich', 'rapperswil-jona', 'train', 37),\n", "  r('rapperswil-jona', 'st-gallen', 'train', 48),\n"),
      transit=dict(modes=['walk', 'bus', 'train', 'ferry'], ko='구시가와 나무다리, 동물원은 역에서 걸어서 갑니다. 여름엔 취리히까지 배로 오갈 수도 있습니다.', en='The old town, the footbridge and the zoo are all a walk from the station; in summer you can also go to Zurich by boat.'),
      daytrips=[('zurich', trip('rapperswil-jona', 'S반으로 40분, 성과 장미 정원을 보고 841m 나무다리로 호수를 건넙니다. 여름엔 돌아올 때 배를 타도 좋습니다.|Forty minutes on the S-Bahn for the castle, the rose gardens and the 841 m footbridge across the lake; in summer, come back by boat.'))]),
    C(id='bad-ragaz', after='rapperswil-jona', group_title='장크트갈렌주', ko='바트라가츠', en='Bad Ragaz', native='Bad Ragaz', lat=47.0021, lng=9.5005,
      blurb=['타미나 협곡의 온천수로 이름난 온천 휴양 도시. 『하이디』의 무대 마이엔펠트가 바로 옆입니다.',
             'A spa town famed for the thermal water of the Tamina Gorge, right next to Maienfeld, the setting of Heidi.'],
      highlights=[
          dict(ko='타미나 협곡과 옛 온천장 페퍼스', en='Tamina Gorge and Altes Bad Pfäfers', dko='길이 750m, 깊이 70m의 좁은 협곡 안으로 들어가 온천수가 솟는 샘까지 걷습니다. 입구의 옛 온천장 건물에 식당과 박물관이 있습니다.', den='Walk into a narrow gorge 750 m long and 70 m deep to the spring where the thermal water rises; the old spa building at the entrance has a restaurant and a museum.', maps='Altes Bad Pfäfers', group=NEAR,
               visit=dict(min=120, max=180, s='https://www.altes-bad-pfaefers.ch/', n='2026년엔 5월 2일~8월 30일 9:30~17:30, 8월 31일~10월 25일 9:30~16:30에 매일 열었고 겨울엔 쉽니다. 날씨에 따라 협곡 길을 닫을 수 있습니다.|In 2026 it opened daily 9:30–17:30 from 2 May to 30 August and 9:30–16:30 from 31 August to 25 October, closing for winter; the gorge path can close in bad weather.', k=K)),
          dict(ko='하이디 마을(마이엔펠트)', en='Heidi Village, Maienfeld', dko='요한나 슈피리의 소설 『하이디』의 무대가 된 마이엔펠트의 산마을로, 하이디의 집을 꾸며 놓았습니다.', den='The hillside hamlet above Maienfeld where Johanna Spyri set Heidi, with Heidi’s house furnished as in the story.', maps='Heididorf Maienfeld', group=NEAR,
               visit=dict(min=90, max=120, s='https://www.heididorf.ch/oeffnungszeiten/', n='바트라가츠에서 기차로 한 정거장인 마이엔펠트역에서 걸어서 갑니다. 유료이며 운영 시간은 공식 사이트에서 확인하세요.|Walk from Maienfeld station, one stop from Bad Ragaz. Ticketed; check opening times on the official site.')),
      ],
      hubs=f"    air: [{Z('기차로 약 1시간 25분|About 1 hr 25 by train')}],\n    rail: [['Bad Ragaz', '바트라가츠역']],\n",
      itinerary={'days': [['', 1], ['', 2]]},
      season='타미나 협곡은 5월 초~10월 말에만 엽니다. 겨울엔 온천과 근처 스키장을 즐기기 좋습니다.|The Tamina Gorge opens only from early May to late October; in winter, enjoy the spa and nearby ski slopes.',
      stay=[('바트라가츠 온천 지구', 'Bad Ragaz spa quarter', 'Bad Ragaz', '처음 가는 여행에 추천|Best for a first visit', '온천 호텔이 모여 있고 역까지 걸어서 갑니다.|Spa hotels together, within walking distance of the station.'),
            ('쿠어에서 다녀오기', 'Base in Chur', 'Chur', '거점에서 다녀오기|Day trip from a base', '쿠어에서 기차로 약 15분입니다.|About 15 min by train from Chur.')],
      routes=R("  r('chur', 'bad-ragaz', 'train', 14),\n", "  r('zurich', 'bad-ragaz', 'train', 79),\n"),
      transit=dict(modes=['walk', 'bus', 'train'], ko='시내는 걸어서 다닙니다. 타미나 협곡은 여름철 버스를 타거나 걸어서 가고, 마이엔펠트는 기차로 한 정거장입니다.', en='Walk the town; reach the Tamina Gorge by the summer bus or on foot, and Maienfeld is one stop by train.')),
    C(id='walenstadt', after='bad-ragaz', group_title='장크트갈렌주', ko='발렌슈타트', en='Walenstadt', native='Walenstadt', lat=47.1234, lng=9.3150,
      blurb=['추르피르스텐 절벽 아래 발렌 호수 동쪽 끝의 마을. 차 없는 호숫가 마을 크빈텐과 절벽 위 평화 기념물 팍스말로 가는 출발점입니다.',
             'A village at the east end of the Walensee under the Churfirsten cliffs, the start for car-free Quinten and the Paxmal peace monument above.'],
      highlights=[
          dict(ko='발렌 호수', en='Walensee', dko='깎아지른 추르피르스텐 봉우리가 호수로 떨어지는 풍경 때문에 \'스위스의 피오르\'로 불리는 호수입니다.', den='A lake where the sheer Churfirsten peaks drop straight into the water, often called the Swiss fjord.', maps='Walensee Walenstadt',
               visit=dict(min=30, max=60, b='no', n=FREE)),
          dict(ko='크빈텐', en='Quinten', dko='차가 들어가지 못하는 호숫가 포도밭 마을로, 배나 걸어서만 갈 수 있습니다.', den='A car-free lakeside village among vineyards, reached only by boat or on foot.', maps='Quinten', group=NEAR,
               visit=dict(min=120, max=240, s='https://www.heidiland.com/region/quinten.html', n='맞은편 무르크에서 배가 일 년 내내 다니고, 여름엔 호수를 도는 배가 모든 마을을 잇습니다. 발렌슈타트에서는 날씨가 좋을 때 걸어서도 갑니다.|Boats run all year from Murg on the opposite shore, and in summer a lake-length boat links every village; in good weather you can also walk from Walenstadt.', k=K)),
          dict(ko='팍스말', en='Paxmal', dko='화가 카를 비켈이 발렌슈타트베르크 언덕에 세운 평화 기념물로, 모자이크 벽과 계단 너머로 호수가 내려다보입니다.', den='Karl Bickel’s peace monument on the slopes of Walenstadtberg, with mosaic walls and terraces looking down on the lake.', maps='Paxmal Walenstadtberg', group=NEAR,
               visit=dict(min=60, max=90, b='no', n=FREE)),
      ],
      hubs=(f"    air: [{Z('기차로 약 1시간 20분|About 1 hr 20 by train')}],\n    rail: [['Walenstadt', '발렌슈타트역']],\n"
            "    port: [['Walenstadt', '발렌슈타트 선착장', '발렌 호수 유람선(여름)|Walensee boats (summer)']],\n"),
      itinerary={'days': [['', 1, 3]], 'trips': [['크빈텐|Quinten', 2]]},
      season='호수를 도는 배는 여름에 다니고, 크빈텐행 배는 맞은편 무르크에서 일 년 내내 다닙니다. 크빈텐 길은 날씨가 좋을 때 걸으세요.|The lake-length boat runs in summer, while boats to Quinten leave Murg all year; walk the Quinten path only in good weather.',
      stay=village('취리히', 'Zurich', 'Zürich', '취리히 중앙역에서 기차로 약 1시간입니다.', 'About 1 hr by train from Zurich HB.', '발렌슈타트', 'Walenstadt'),
      routes=R("  r('zurich', 'walenstadt', 'train', 64),\n", "  r('chur', 'walenstadt', 'train', 31),\n"),
      transit=dict(modes=['walk', 'bus', 'train', 'ferry'], ko='마을은 걸어서 다닙니다. 팍스말은 발렌슈타트베르크까지 버스를 타고 걸어 오르며, 크빈텐은 배나 호숫가 길로 갑니다.', en='Walk the village; take the bus to Walenstadtberg and walk up for the Paxmal, and go to Quinten by boat or the lakeside path.')),

    # ——— Canton of Neuchâtel ———
    C(id='la-chaux-de-fonds', after='neuchatel', group_title='뇌샤텔주', ko='라쇼드퐁', en='La Chaux-de-Fonds', native='La Chaux-de-Fonds', lat=47.0996, lng=6.8296,
      blurb=['해발 992m 쥐라 산지의 시계 도시. 1794년 큰불 뒤 시계 공방에 맞춰 바둑판처럼 다시 지은 거리가 르로클과 함께 유네스코 세계유산이며, 르코르뷔지에가 태어난 곳입니다.',
             'A watchmaking town at 992 m in the Jura, rebuilt on a grid around its workshops after the fire of 1794—a UNESCO World Heritage site with Le Locle—and Le Corbusier’s birthplace.'],
      highlights=[
          dict(ko='국제 시계 박물관(MIH)', en='International Museum of Horology (MIH)', dko='해시계부터 기계식 시계, 원자시계까지 시간 측정의 역사를 모은 세계적인 시계 박물관입니다.', den='A world-class museum of timekeeping, from sundials and mechanical watches to atomic clocks.', maps='Musée international d’horlogerie La Chaux-de-Fonds',
               visit=dict(min=90, max=120, c='mon', s='https://www.mih.ch/fr/horaires-et-tarifs/', n='화~일 10~17시에 열고 월요일에 쉽니다. 성인 CHF 15, 12세 미만 무료이며 예약은 필요 없습니다.|Open Tuesday to Sunday 10:00–17:00; closed Mondays. Adults CHF 15, under-12s free; no booking needed.', k=K)),
          dict(ko='시계 도시 거리(세계유산)', en='Watchmaking town plan (World Heritage)', dko='햇빛이 공방에 잘 들도록 바둑판처럼 줄지어 지은 집과 거리로, 시계 산업이 만든 도시 계획을 그대로 보여 줍니다.', den='Rows of houses and streets laid out on a grid to give the workshops daylight—a town plan shaped by the watch industry.', maps='La Chaux-de-Fonds Avenue Léopold-Robert',
               visit=dict(min=45, max=60, b='no', n=FREE)),
          dict(ko='메종 블랑슈', en='Maison Blanche', dko='르코르뷔지에가 1912년 부모님을 위해 지은 그의 첫 작품 집으로, 시내가 내려다보이는 언덕에 있습니다.', den='Le Corbusier’s first work, built in 1912 for his parents, on a hillside above town.', maps='Maison Blanche Le Corbusier',
               visit=dict(min=45, max=60, c='tue,wed,thu', b='no', s='https://www.maisonblanche.ch/', n='10~5월엔 금~일, 6~9월엔 금~월 10~17시에 엽니다. 예약은 필요 없습니다.|Open 10:00–17:00 Friday to Sunday from October to May, and Friday to Monday from June to September; no booking needed.', k=K)),
          dict(ko='빌라 튀르크', en='Villa Turque', dko='르코르뷔지에가 1912~1917년 지은 집으로, 지금은 시계 회사 에벨이 소유하고 있습니다.', den='A house Le Corbusier built in 1912–1917, now owned by the watch company Ebel.', maps='Villa Turque La Chaux-de-Fonds',
               visit=dict(min=10, max=15, b='no', n='기업 건물이라 주로 밖에서 봅니다.|Company-owned, so usually seen from outside.')),
      ],
      hubs=f"    air: [{GVA}],\n    rail: [['La Chaux-de-Fonds', '라쇼드퐁역']],\n",
      itinerary={'days': [['', 2, 1, 3, 4]]},
      season='해발 1,000m 가까운 고원이라 겨울이 춥고 눈이 많습니다. 메종 블랑슈는 6~9월에 여는 날이 더 많습니다.|A high plateau near 1,000 m, cold and snowy in winter; Maison Blanche opens on more days from June to September.',
      stay=[('역 주변·레오폴로베르 거리', 'Station and Avenue Léopold-Robert', 'La Chaux-de-Fonds gare', '처음 가는 여행에 추천|Best for a first visit', '박물관과 세계유산 거리가 걸어서 가깝습니다.|Museum and World Heritage streets within walking distance.'),
            ('뇌샤텔에서 다녀오기', 'Base in Neuchâtel', 'Neuchâtel', '거점에서 다녀오기|Day trip from a base', '뇌샤텔에서 기차로 약 30분입니다.|About 30 min by train from Neuchâtel.')],
      routes=R("  r('neuchatel', 'la-chaux-de-fonds', 'train', 27),\n", "  r('bern', 'la-chaux-de-fonds', 'train', 64),\n"),
      transit=dict(modes=['walk', 'bus', 'train'], ko='역 주변과 박물관은 걸어서 다니고, 언덕 위 메종 블랑슈는 버스를 타거나 걸어 오릅니다. 르로클까지는 기차로 약 7분입니다.', en='Walk around the station and museum; take a bus or walk up to Maison Blanche. Le Locle is about 7 min by train.')),
    C(id='le-locle', after='la-chaux-de-fonds', group_title='뇌샤텔주', ko='르로클', en='Le Locle', native='Le Locle', lat=47.0532, lng=6.7482,
      blurb=['라쇼드퐁과 함께 세계유산에 오른 쥐라의 시계 도시. 바위 속 지하 물레방아와 시계 박물관이 있습니다.',
             'A Jura watchmaking town listed with La Chaux-de-Fonds as a World Heritage site, with underground mills cut into the rock and a watch museum.'],
      highlights=[
          dict(ko='콜데로슈 지하 물레방아', en='Underground mills of Col-des-Roches', dko='1652년부터 바위 동굴 안에 만든 물레방아로, 일 년 내내 7℃를 유지하는 지하에서 옛 제분 장치를 봅니다.', den='Water mills built inside a rock cave from 1652, kept at a steady 7 °C, with the old milling machinery to see.', maps='Moulins souterrains du Col-des-Roches',
               visit=dict(min=60, max=90, s='https://www.lesmoulins.ch/', n='11~4월엔 화~일 14~17시에 엽니다. 안이 서늘하니 겉옷을 챙기세요.|November to April, open Tuesday to Sunday 14:00–17:00. It is cool inside, so bring a layer.', k=K)),
          dict(ko='몽 성 시계 박물관', en='Château des Monts watch museum', dko='1785~90년 지은 저택에 꾸민 시계 박물관으로, 르로클 시계 장인들의 작품을 보여 줍니다.', den='A watch museum in a manor house of 1785–90, showing the work of Le Locle’s watchmakers.', maps='Musée d’horlogerie du Locle Château des Monts',
               visit=dict(min=60, max=90, c='mon', s='https://www.mhl-monts.ch/', n='5~10월엔 화~일 10~17시, 11~4월엔 화~일 14~17시에 열고 월요일에 쉽니다.|May to October open Tuesday to Sunday 10:00–17:00, November to April 14:00–17:00; closed Mondays.', k=K)),
      ],
      hubs=f"    air: [{GVA}],\n    rail: [['Le Locle', '르로클역']],\n",
      itinerary={'days': [['', 1, 2]]},
      season='겨울(11~4월)엔 두 박물관 모두 오후에만 엽니다. 라쇼드퐁과 하루에 묶어 다니기 좋습니다.|In winter (November–April) both museums open only in the afternoon; easily combined with La Chaux-de-Fonds in a day.',
      stay=village('라쇼드퐁', 'La Chaux-de-Fonds', 'La Chaux-de-Fonds', '라쇼드퐁에서 기차로 약 7분입니다.', 'About 7 min by train from La Chaux-de-Fonds.', '르로클', 'Le Locle'),
      routes=R("  r('la-chaux-de-fonds', 'le-locle', 'train', 7),\n"),
      transit=dict(modes=['walk', 'bus', 'train'], ko='시내와 몽 성은 걸어서 갑니다. 콜데로슈 물레방아는 역에서 버스로 갑니다.', en='Walk to the town centre and the Château des Monts; take the bus from the station to the Col-des-Roches mills.')),

    # ——— Canton of Geneva ———
    C(id='carouge', after='geneva', group_title='제네바주', ko='카루주', en='Carouge', native='Carouge', lat=46.1817, lng=6.1404,
      blurb=['제네바 남쪽 아르브강 건너의 작은 도시. 1760~70년대 사르데냐 왕이 지은 계획도시라, 제네바와 달리 이탈리아풍 거리가 이어집니다.',
             'A small town across the Arve from Geneva, laid out in the 1760s–70s by the King of Sardinia—hence its Italianate streets, so unlike Geneva’s.'],
      highlights=[
          dict(ko='카루주 구시가', en='Old Carouge', dko='사르데냐 왕 비토리오 아메데오 3세가 계획한 낮은 집과 안뜰이 이어지는 거리로, 비스트로 테라스와 공방이 많습니다.', den='Low houses and courtyards laid out under Victor Amadeus III of Sardinia, full of bistro terraces and craft workshops.', maps='Place du Marché Carouge',
               visit=dict(min=60, max=90, b='no', n=FREE)),
      ],
      hubs=f"    air: [['Genève Aéroport (GVA)', '제네바 공항 (GVA)', '기차·트램으로 약 30분|About 30 min by train and tram']],\n    rail: [['Genève', '제네바 코르나뱅역', '트램 약 15분|about 15 min by tram']],\n",
      itinerary={'days': [['', 1]]},
      season='테라스에 앉기 좋은 봄~가을이 좋습니다. 제네바 시내에서 트램으로 15분이라 반나절이나 저녁 식사로 다녀오기 좋습니다.|Best from spring to autumn for the terraces; 15 min by tram from central Geneva, ideal for half a day or dinner.',
      stay=[('카루주 구시가', 'Old Carouge', 'Carouge', '조용한 동네|Quieter area', '제네바보다 조용하고 식당이 많습니다.|Quieter than Geneva, with plenty of restaurants.'),
            ('제네바에서 다녀오기', 'Base in Geneva', 'Genève', '거점에서 다녀오기|Day trip from a base', '코르나뱅역에서 트램으로 약 15분입니다.|About 15 min by tram from Cornavin station.')],
      routes=R("  r('geneva', 'carouge', 'mixed', 15, { n: '트램 12·18번|trams 12 and 18' }),\n"),
      transit=dict(modes=['walk', 'tram'], ko='구시가는 걸어서 다닙니다. 제네바 시내와는 트램 12·18번으로 오갑니다.', en='Walk the old town; trams 12 and 18 link it with central Geneva.'),
      daytrips=[('geneva', trip('carouge', '트램으로 15분, 이탈리아풍 거리의 비스트로 테라스에서 점심이나 저녁을 먹습니다.|Fifteen minutes by tram for lunch or dinner on the bistro terraces of its Italianate streets.'))]),
]

# MICHELIN Guide 2026, read from each restaurant's guide.michelin.com page (JSON-LD) on 2026-12-04.
S1, S2, S3, BIB = 'star1', 'star2', 'star3', 'bib'
SK, SE = '미쉐린 가이드 선정.', 'In the MICHELIN Guide.'
DINING = {
    'winterthur': [
        ('Menoir', 'Römerstrasse 159, 8404 Winterthur', f'제철 재료로 요리하는 레스토랑. {SK}', f'Seasonal cooking. {SE}', None),
        ('Rosa Pulver', 'Steinberggasse 52, 8400 Winterthur', f'구시가의 모던 요리 레스토랑. {SK}', f'Modern cooking in the old town. {SE}', None),
    ],
    'vitznau': [
        ('focus ATELIER', 'Seestrasse 18, 6354 Vitznau', '호숫가 호텔의 창의적인 프랑스 요리. 미쉐린 2스타.', 'Creative French cooking at a lakeside hotel. Two Michelin stars.', S2),
        ('PRISMA Expérience', 'Seestrasse 18, 6354 Vitznau', f'아시아와 서양 요리를 섞은 호숫가 레스토랑. {SK}', f'Asian and Western cooking by the lake. {SE}', None),
    ],
    'sursee': [
        ('Chez Be', 'Mühleplatz 11, 6210 Sursee', f'구시가의 지중해 요리 레스토랑. {SK}', f'Mediterranean cooking in the old town. {SE}', None),
    ],
    'bad-ragaz': [
        ('Sven Wassmer Memories', 'Bernhard-Simon-Strasse 2, 7310 Bad Ragaz', '스벤 바스머 셰프의 창의 요리. 미쉐린 3스타.', 'Sven Wassmer’s creative cooking. Three Michelin stars.', S3),
        ('verve by sven', 'Bernhard-Simon-Strasse 2, 7310 Bad Ragaz', '같은 호텔의 모던 요리 레스토랑. 미쉐린 1스타.', 'Modern cooking in the same resort. One Michelin star.', S1),
        ('Rössli', 'Freihofweg 3, 7310 Bad Ragaz', f'인터내셔널 요리 레스토랑. {SK}', f'International cooking. {SE}', None),
    ],
    'walenstadt': [
        ('Löwen', 'Seestrasse 20, 8880 Walenstadt', f'지역 요리 레스토랑. {SK}', f'Regional cooking. {SE}', None),
    ],
    'la-chaux-de-fonds': [
        ('Luciole Restaurant', 'Rue Daniel-Jeanrichard 19, 2300 La Chaux-de-Fonds', f'지역 재료로 요리하는 레스토랑. {SK}', f'Regional cooking. {SE}', None),
    ],
    'le-locle': [
        ('Auberge du Prévoux', 'Le Prévoux 10, 2400 Le Locle', f'시골 여관의 클래식 프랑스 요리. {SK}', f'Classic French cooking at a country inn. {SE}', None),
    ],
    'carouge': [
        ('Bistrot du Lion d’Or', 'Rue Ancienne 53, 1227 Carouge', '클래식 프랑스 비스트로. 미쉐린 빕 구르망.', 'Classic French bistro. Michelin Bib Gourmand.', BIB),
        ('L’Artichaut', 'Quai du Cheval-Blanc 9, 1227 Carouge', f'모던 프랑스 요리 레스토랑. {SK}', f'Modern French cooking. {SE}', None),
    ],
}

# Activities, same shape as the existing Swiss entries in activities.ts (official tourism pages).
ACTIVITIES = '''  {
    id: 'flueelen-swiss-path',
    cityId: 'flueelen',
    kind: 'hiking',
    name: '스위스의 길 걷기|Swiss Path hike',
    about: '1991년 스위스 건국 700주년에 각 주가 선물한 35km 호숫가 길로, 플뤼엘렌에서 바우엔까지 약 10km 구간이 우르너 호수를 따라갑니다.|The 35 km lakeside trail the cantons gave the Swiss for the 700th anniversary in 1991; the Flüelen–Bauen stage follows Lake Uri for about 10 km.',
    where: '플뤼엘렌에서 출발해 바우엔 방향으로 걷습니다. 구간마다 배·버스·기차로 돌아올 수 있습니다.|Start in Flüelen and walk towards Bauen; boats, buses or trains bring you back from every stage.',
    season: '봄~가을(눈이 없을 때)|Spring to autumn, when there is no snow',
    time: '플뤼엘렌–바우엔 약 10km, 반나절|Flüelen–Bauen about 10 km, half a day',
    needs: '산길 걷기에 맞는 신발|Proper walking shoes',
    book: '예약 없이 걷습니다. 돌아오는 배 시간은 미리 확인하세요.|No booking; check the boat times for the way back.',
    site: 'https://www.weg-der-schweiz.ch/',
    checked: '2026-12',
  },
  {
    id: 'walenstadt-quinten',
    cityId: 'walenstadt',
    kind: 'hiking',
    name: '크빈텐 호숫가 길|Walk to Quinten',
    about: '차가 못 들어가는 포도밭 마을 크빈텐까지 발렌 호수 북쪽 기슭을 걷고, 돌아올 때는 배를 탑니다.|Walk the north shore of the Walensee to car-free Quinten among its vineyards, then take the boat back.',
    where: '발렌슈타트·베젠·베틀리스에서 걸어갈 수 있습니다. 배는 맞은편 무르크에서 일 년 내내 다닙니다.|Walk from Walenstadt, Weesen or Betlis; boats run all year from Murg on the opposite shore.',
    season: '날씨가 좋을 때만 걷습니다. 호수를 도는 배는 여름에만 다닙니다.|Walk only in good weather; the lake-length boat runs in summer only.',
    time: '하루|A full day',
    needs: '산길 걷기에 맞는 신발|Proper walking shoes',
    book: '예약 없이 걷습니다. 배 시간표는 발렌 호수 유람선 누리집에서 확인하세요.|No booking; check boat times on the Walensee boat company’s site.',
    site: 'https://www.heidiland.com/region/quinten.html',
    checked: '2026-12',
  },
'''

IDS = [c['id'] for c in CITIES]


def fix_itineraries():
    s = rd('itinerary-central.ts')
    for c in CITIES:
        key = f"'{c['id']}'" if '-' in c['id'] else c['id']
        it = c['itinerary']
        days = ', '.join('[' + ', '.join([js(d[0])] + [str(n) for n in d[1:]]) + ']' for d in it['days'])
        body = f'days: [{days}]'
        if it.get('trips'):
            body += ', trips: [' + ', '.join(f'[{js(t[0])}, {", ".join(str(n) for n in t[1:])}]' for t in it['trips']) + ']'
        s, n = re.subn(rf"^  {re.escape(key)}: \{{.*\}},\n", f'  {key}: {{ {body} }},\n', s, flags=re.M)
        assert n == 1, c['id']
    wr('itinerary-central.ts', s)


def add_dining():
    f = 'places-ch-extra.ts'
    s = rd(f)
    block = ''
    for cid, rows in DINING.items():
        assert f"'{cid}-fine_dining" not in s, cid
        block += f'\n  // —— {cid} ——\n'
        for i, (name, addr, ko, en, m) in enumerate(rows, 1):
            opts = f", {{ michelin: '{m}' }}" if m else ''
            block += f"  place('{cid}-fine_dining-{i}', '{cid}', 'fine_dining', {js(name)}, {js(addr)}, {js(ko)}, {js(en)}{opts}),\n"
    k = s.rstrip().rindex(']')
    wr(f, s[:k].rstrip('\n') + '\n' + block + s[k:])


def add_activities():
    s = rd('activities.ts')
    assert 'flueelen-swiss-path' not in s
    k = s.rstrip().rindex(']')
    wr('activities.ts', s[:k] + ACTIVITIES + s[k:])


if __name__ == '__main__':
    T.CITIES = CITIES
    T.main()
    fix_itineraries()
    add_dining()
    add_activities()
    print(len(IDS), 'cities')
