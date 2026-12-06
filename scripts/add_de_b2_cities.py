#!/usr/bin/env python3
"""Germany batch 2 (2026-12-05, user decision): 14 new cities — Koblenz, Wiesbaden, Worms, Braunschweig, Kiel, Schleswig,
Lübbenau (Spreewald), Bautzen, Jena, Gotha, Coburg, Fulda, Meersburg and Mittenwald. Only Meersburg Castle was a sight of
another city before (konstanz-h5); it moves to meersburg-h1 with its pin. Nearby base cities get day-trip cards.

Sources: German Wikipedia for facts; official pages read 2026-12-05 for hours and closures (Nerobergbahn winter break,
Seilbahn Koblenz off-season, Schloss Gottorf renovation and Globus winter break, Wikinger Museum Haithabu, Freilandmuseum
Lehde, Stiftung Friedenstein, Point Alpha, Burg Meersburg, Neues Schloss Meersburg, Geigenbaumuseum, Karwendelbahn);
train and bus times from Transitous (api.transitous.org, official GTFS) for Tuesday 15 December 2026. Run once."""
import json
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import A, hubs, R, C, centre, remove_sight, GEO, HAJ, BER, MUC, FRA, HAM, DRS, LEJ, NUE

K = '2026-12'
FREE = '무료입니다.|Free.'
NEAR = ('근교', 'Nearby')
FDH = "['Friedrichshafen (FDH)', '프리드리히스하펜 공항 (FDH)', '{}']"
INN = "['Innsbruck (INN)', '인스브루크 공항 (INN)', '{}']"

ITIN = [('["메르스부르크|Meersburg", 5]', None)]

CITIES = [
    # ——— Schleswig-Holstein ———
    C(id='kiel', after='lubeck', group_title='슐레스비히홀슈타인', ko='킬', en='Kiel', native='Kiel', lat=54.3233, lng=10.1228,
      blurb=['슐레스비히홀슈타인의 주도이자 독일 최북단의 대도시. 킬 피오르(푀르데) 끝에 자리해 북해와 발트해를 잇는 킬 운하가 시작되는 항구 도시입니다.',
             'The capital of Schleswig-Holstein and Germany’s northernmost big city, a port at the head of the Kiel Fjord where the Kiel Canal to the North Sea begins.'],
      highlights=[
          H('킬리니에 해안 산책로', 'Kiellinie waterfront', '킬 피오르를 따라 북쪽으로 이어지는 해안 산책로로, 요트 항구와 오가는 배를 보며 걷습니다.', 'The promenade running north along the Kiel Fjord, past yacht harbours and passing ships.', 'Kiellinie Kiel',
            min=45, max=60, b='no', n=FREE),
          H('킬 해양 박물관', 'Kiel Maritime Museum', '1978년 자르토리 부두의 옛 어시장 건물에 문을 연 박물관으로, 앞 부두에 옛 구조선과 소방선 등 박물관 배가 떠 있습니다.', 'A museum opened in 1978 in the old fish-auction hall on the Sartori quay, with historic ships such as a lifeboat and a fireboat moored alongside.', 'Schifffahrtsmuseum Kiel',
            min=45, max=60),
          H('홀테나우 갑문(킬 운하)', 'Holtenau locks (Kiel Canal)', '1895년 개통한 킬 운하(북해-발트해 운하)의 동쪽 끝 갑문으로, 큰 배가 갑문을 통과하는 모습을 볼 수 있습니다.', 'The eastern locks of the Kiel Canal, opened in 1895 between the North Sea and the Baltic, where big ships pass through.', 'Schleuse Kiel-Holtenau',
            min=30, max=45, b='no', n=FREE),
          H('라보에 해군 기념관과 U-995', 'Laboe Naval Memorial and U 995', '바다에서 숨진 모든 나라 선원을 기리는 기념관으로, 72m 탑이 킬 피오르의 상징입니다. 앞 해변에 2차 대전 잠수함 U-995가 전시돼 있습니다.', 'A memorial to seafarers of all nations lost at sea, its 72 m tower a landmark of the Kiel Fjord, with the WWII submarine U 995 on the beach in front.', 'Marine-Ehrenmal Laboe', NEAR,
            min=90, max=120),
      ],
      hubs=hubs([A(HAM, '기차로 약 1시간 45분|about 1 hr 45 by train')],
                ["['Kiel Hbf', '킬 중앙역', '항구 바로 앞|right by the harbour']"]),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['라보에|Laboe', 4]]},
      season='매년 6월 하순 세계적인 요트 대회이자 여름 축제인 킬 주간(Kieler Woche)이 열려 시내가 붐빕니다.|Kiel Week (Kieler Woche), the big sailing regatta and summer festival, fills the city in late June every year.',
      stay=centre('중앙역과 구시가 사이', 'Between the station and the old town', 'Kiel Hauptbahnhof', '항구와 해양 박물관, 킬리니에가 모두 걸어서 닿습니다.', 'The harbour, maritime museum and Kiellinie are all on foot.'),
      routes=R(('hamburg', 'kiel', 'train', 74, {'n': 'RE70'}),
               ('lubeck', 'kiel', 'train', 69, {'n': 'RE83'})),
      transit=dict(modes=['walk', 'bus', 'train', 'ferry'], ko='시내는 걸어서 다니고, 홀테나우와 라보에는 버스나 피오르 정기선으로 갑니다.', en='Walk the centre; take a bus or the fjord ferry to Holtenau and Laboe.'),
      daytrips=[('hamburg', trip('kiel', '킬 피오르의 해안 산책로와 운하 갑문을 봅니다. 6월 하순엔 킬 주간이 열립니다.|The fjord promenade and the canal locks; Kiel Week runs in late June.')),
                ('lubeck', trip('kiel', '발트해 항구 도시의 해안 산책로와 해양 박물관을 봅니다.|The waterfront and maritime museum of the Baltic port.'))]),
    C(id='schleswig', after='kiel', group_title='슐레스비히홀슈타인', ko='슐레스비히', en='Schleswig', native='Schleswig', lat=54.5149, lng=9.5668,
      blurb=['발트해의 긴 피오르 슐라이 끝에 자리한 옛 슐레스비히 공국의 수도. 고토르프 성과 바이킹 교역지 하이타부 유적이 있습니다.',
             'The former capital of the Duchy of Schleswig at the head of the Schlei inlet, with Gottorf Castle and the Viking trading town of Hedeby.'],
      highlights=[
          H('슐레스비히 대성당', 'Schleswig Cathedral', '슐레스비히홀슈타인에서 손꼽히는 문화재인 성 베드로 대성당으로, 구시가 한가운데에 있습니다.', 'St Peter’s Cathedral in the middle of the old town, one of the most important monuments in Schleswig-Holstein.', 'Schleswiger Dom',
            min=30, max=45),
          H('홀름 어촌 마을', 'Holm fishing quarter', '구시가와 슐라이 사이의 작은 어촌 마을로, 낮은 집들이 묘지와 예배당을 둥글게 둘러쌉니다.', 'The small fishing quarter on the Schlei between the old town and the Freiheit district, its low houses ringing a cemetery and chapel.', 'Holm Schleswig',
            min=30, max=45, b='no', n=FREE),
          H('고토르프 박물관 섬', 'Gottorf museum island', '중세 성에서 바로크 궁전으로 바뀐 고토르프 성을 중심으로 한 주립 박물관 단지입니다.', 'The state museum complex around Gottorf Castle, a medieval stronghold turned Baroque palace.', 'Schloss Gottorf',
            min=90, max=120, s='https://schloss-gottorf.de/', n='성 본관은 현대화 공사로 닫혀 있고, 주변 건물의 고고학 박물관과 미술·문화사 박물관은 엽니다.|The castle itself is closed for modernisation; the archaeology and art museums in the surrounding buildings stay open.', k=K),
          H('고토르프 지구본과 바로크 정원', 'Gottorf Globe and Baroque garden', '1650~1664년 만든 지름 3m의 들어가는 지구본을 2005년 복원한 것으로, 원본은 1717년 표트르 대제에게 선물해 상트페테르부르크에 있습니다.', 'A 2005 replica of the walk-in globe, 3 m across, built in 1650–1664; the original was given to Peter the Great in 1717 and is in St Petersburg.', 'Gottorfer Globus',
            min=45, max=60, s='https://schloss-gottorf.de/', n='겨울엔 쉬고 2027년 3월 23일에 다시 엽니다.|Closed in winter; reopens on 23 March 2027.', k=K),
          H('하이타부 바이킹 박물관', 'Hedeby Viking Museum', '770년쯤 생겨 1066년 파괴된 바이킹 교역지 하이타부 유적 옆의 박물관으로, 바이킹 집을 다시 지은 야외 전시장이 있습니다.', 'The museum beside Hedeby, a Viking trading town founded around 770 and destroyed in 1066, with rebuilt Viking houses outdoors.', 'Wikinger Museum Haithabu', NEAR,
            min=90, max=120, s='https://haithabu.de/', n='겨울엔 전시관만 화~일요일 11~16시에 열고, 야외 전시장은 2027년 3월 22일에 다시 엽니다.|In winter only the exhibition hall opens, Tuesday to Sunday 11:00–16:00; the open-air site reopens on 22 March 2027.', k=K),
      ],
      hubs=hubs([A(HAM, '기차로 약 2시간 20분|about 2 hr 20 by train')],
                ["['Schleswig', '슐레스비히역', '구시가까지 버스로 약 5분|about 5 min by bus to the old town']"]),
      itinerary={'days': [['', 1, 2, 3, 4], ['', 5]]},
      season='고토르프 지구본과 하이타부 야외 전시장은 3월 말~가을에 엽니다.|The Gottorf Globe and the Hedeby open-air site open from late March to autumn.',
      stay=centre('구시가와 대성당 주변', 'Old town around the cathedral', 'Schleswiger Dom', '대성당과 홀름, 슐라이 강변이 걸어서 닿습니다.', 'The cathedral, the Holm and the Schlei waterfront are on foot.'),
      routes=R(('hamburg', 'schleswig', 'train', 100, {'n': 'RE7'}),
               ('kiel', 'schleswig', 'train', 70, {'n': '노이뮌스터 환승|change at Neumünster'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='역에서 구시가까지 버스로 가고, 고토르프와 하이타부도 버스로 다닙니다.', en='Take a bus from the station to the old town, Gottorf and Hedeby.'),
      daytrips=[('kiel', trip('schleswig', '대성당과 홀름 어촌 마을, 바이킹 박물관 하이타부를 봅니다.|The cathedral, the Holm fishing quarter and the Hedeby Viking Museum.')),
                ('hamburg', trip('schleswig', '옛 공국 수도의 대성당과 바이킹 교역지 하이타부를 봅니다.|The old ducal capital’s cathedral and the Viking town of Hedeby.', '기차로 약 1시간 40분|About 1 hr 40 by train'))]),
    # ——— Lower Saxony ———
    C(id='braunschweig', after='wolfsburg', group_title='니더작센', ko='브라운슈바이크', en='Braunschweig', native='Braunschweig', lat=52.2689, lng=10.5268,
      blurb=['하노버 다음가는 니더작센 제2의 도시. 12세기 사자공 하인리히가 성과 대성당, 청동 사자상을 세운 옛 공국의 수도입니다.',
             'Lower Saxony’s second city after Hanover, the old ducal capital where Henry the Lion built a castle, a cathedral and a bronze lion in the 12th century.'],
      highlights=[
          H('부르크 광장과 사자상', 'Burgplatz and the Lion', '사자공 하인리히가 12세기 후반 권력의 상징으로 세운 청동 사자상이 도시의 상징입니다. 옆의 단크바르데로데 성은 공작들의 거처였습니다.', 'The bronze lion Henry the Lion raised in the late 12th century as a symbol of his power is the emblem of the city; beside it stands Dankwarderode Castle, long the dukes’ residence.', 'Burgplatz Braunschweig',
            min=20, max=30, b='no', n=FREE),
          H('브라운슈바이크 대성당', 'Braunschweig Cathedral', '사자공 하인리히가 1173년 세운 성 블라시우스 대성당으로, 하인리히와 그의 아내 마틸다가 이곳에 묻혔습니다.', 'St Blasius’ Cathedral, founded by Henry the Lion in 1173 as the burial place for himself and his wife Matilda.', 'Braunschweiger Dom',
            min=30, max=45),
          H('헤르초크 안톤 울리히 미술관', 'Herzog Anton Ulrich Museum', '1754년 문을 연 독일에서 손꼽히는 미술관으로, 3,000년에 걸친 미술품 약 4,000점을 보여 줍니다.', 'Opened in 1754, one of Germany’s great art museums, showing about 4,000 works spanning 3,000 years.', 'Herzog Anton Ulrich-Museum',
            min=90, max=120),
          H('궁전(레지덴츠슐로스)', 'Residenzschloss', '1833~1841년 지은 공작 궁전으로, 1960년 철거됐다가 2005~2007년 다시 지었습니다. 지금은 쇼핑몰과 궁전 박물관이 들어 있습니다.', 'The ducal palace built in 1833–1841, demolished in 1960 and rebuilt in 2005–2007; it now holds a shopping arcade and the palace museum.', 'Schloss Braunschweig',
            min=30, max=45),
          H('해피 리치 하우스', 'Happy Rizzi House', '미국 팝아트 화가 제임스 리치가 디자인한 알록달록한 건물입니다.', 'A colourful building designed by the American pop artist James Rizzi.', 'Happy Rizzi House Braunschweig',
            min=10, max=15, b='no', n=FREE),
      ],
      hubs=hubs([A(HAJ, '기차로 약 1시간 15분|about 1 hr 15 by train'), A(BER, '기차로 약 2시간 30분|about 2 hr 30 by train')],
                ["['Braunschweig Hbf', '브라운슈바이크 중앙역', '시내까지 트램으로 약 10분|about 10 min by tram to the centre']"]),
      itinerary={'days': [['', 1, 2, 5, 4], ['', 3]]},
      season='실내 명소가 많아 계절을 덜 탑니다.|Mostly indoor sights, so any season works.',
      stay=centre('부르크 광장과 구시가', 'Burgplatz and the old town', 'Burgplatz Braunschweig', '대성당과 사자상, 궁전이 모두 걸어서 닿습니다.', 'The cathedral, the Lion and the palace are all on foot.'),
      routes=R(('hannover', 'braunschweig', 'train', 38, {'n': 'ICE'}),
               ('wolfsburg', 'braunschweig', 'train', 18, {'n': 'RE50'}),
               ('berlin', 'braunschweig', 'train', 123, {'n': 'ICE'})),
      transit=dict(modes=['walk', 'tram', 'bus', 'train'], ko='중앙역에서 시내까지 트램을 타고, 구시가는 걸어서 다닙니다.', en='Take a tram from the main station; walk the old town.'),
      daytrips=[('hannover', trip('braunschweig', '사자공 하인리히의 도시에서 대성당과 사자상, 미술관을 봅니다.|The cathedral, the Lion and the art museum in Henry the Lion’s city.')),
                ('wolfsburg', trip('braunschweig', '기차로 20분 거리의 옛 공국 수도를 걷습니다.|The old ducal capital, 20 min away by train.'))]),
    # ——— Hesse ———
    C(id='wiesbaden', after='frankfurt', group_title='헤센', ko='비스바덴', en='Wiesbaden', native='Wiesbaden', lat=50.0825, lng=8.2400,
      blurb=['헤센의 주도이자 온천과 광천 15곳을 가진 유럽에서 가장 오래된 온천 도시 가운데 하나. 라인강 건너 마인츠와 마주 봅니다.',
             'The capital of Hesse and one of Europe’s oldest spa towns, with 15 thermal and mineral springs, facing Mainz across the Rhine.'],
      highlights=[
          H('쿠어하우스와 카지노', 'Kurhaus and Casino', '독일에서 손꼽히게 화려한 축제 건물로, 큰 연회장과 카지노가 들어 있습니다.', 'One of Germany’s grandest festival buildings, with its great halls and the casino.', 'Kurhaus Wiesbaden',
            min=30, max=45),
          H('코흐브루넨 온천', 'Kochbrunnen', '66°C가 넘는 비스바덴에서 가장 뜨거운 온천으로, 19세기 온천수 마시기 요법의 중심이었습니다.', 'Wiesbaden’s hottest spring at over 66 °C, the centre of the 19th-century drinking cure.', 'Kochbrunnen Wiesbaden',
            min=10, max=15, b='no', n=FREE),
          H('마르크트 교회', 'Marktkirche', '1853~1862년 지은 네오고딕 개신교 교회로, 당시 나사우 공국에서 가장 큰 벽돌 건물이었습니다.', 'The neo-Gothic Protestant church built in 1853–1862, then the largest brick building in the Duchy of Nassau.', 'Marktkirche Wiesbaden',
            min=20, max=30, b='no', n=FREE),
          H('비스바덴 박물관', 'Museum Wiesbaden', '미술과 자연사를 함께 다루는 헤센 주립 박물관입니다.', 'The Hessian state museum of art and natural history.', 'Museum Wiesbaden',
            min=90, max=120),
          H('네로베르크 산악열차', 'Nerobergbahn', '1888년 개통한 물의 무게로 움직이는 푸니쿨라로, 같은 방식으로는 독일에 하나 남았습니다. 438m를 올라 네로베르크 언덕에 닿습니다.', 'A water-ballast funicular opened in 1888, the last of its kind in Germany, climbing 438 m to the Neroberg.', 'Nerobergbahn Wiesbaden',
            min=30, max=45, s='https://www.eswe-verkehr.de/nerobergbahn', n='겨울엔 운행하지 않고 2027년 3월 26일에 다시 운행합니다.|Not running in winter; service resumes on 26 March 2027.', k=K),
          H('러시아 정교회 성당', 'Russian Orthodox Church', '네로베르크 언덕 위의 성 엘리자베트 성당으로, 비스바덴의 유일한 러시아 정교회 성당입니다.', 'St Elizabeth’s Church on the Neroberg, Wiesbaden’s only Russian Orthodox church.', 'Russisch-Orthodoxe Kirche Wiesbaden',
            min=20, max=30),
          H('비브리히 궁전', 'Biebrich Palace', '1734년부터 지은 나사우우징겐 영주의 바로크 궁전으로, 라인강 가에 정원이 펼쳐집니다.', 'The Baroque palace of the princes of Nassau-Usingen, built from 1734, with its park on the Rhine.', 'Schloss Biebrich',
            min=30, max=45, b='no', n='정원은 무료입니다. 궁전은 관청으로 쓰입니다.|The park is free; the palace houses a state office.'),
      ],
      hubs=hubs([A(FRA, 'S반으로 약 40분|about 40 min by S-Bahn')],
                ["['Wiesbaden Hbf', '비스바덴 중앙역', '쿠어하우스까지 버스로 약 10분|about 10 min by bus to the Kurhaus']"]),
      itinerary={'days': [['', 1, 2, 3, 4], ['', 5, 6, 7]]},
      season='네로베르크 산악열차는 3월 말~10월에만 운행합니다.|The Nerobergbahn runs only from late March to October.',
      stay=centre('쿠어하우스와 구시가 사이', 'Between the Kurhaus and the old town', 'Kurhaus Wiesbaden', '온천과 교회, 박물관이 모두 걸어서 닿습니다.', 'The springs, church and museum are all on foot.'),
      routes=R(('frankfurt', 'wiesbaden', 'train', 32, {'n': 'RB10'}),
               ('mainz', 'wiesbaden', 'train', 10, {'n': 'S반|S-Bahn'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='시내는 걸어서 다니고, 네로베르크와 비브리히는 버스로 갑니다.', en='Walk the centre; take a bus to the Neroberg and Biebrich.'),
      daytrips=[('frankfurt', trip('wiesbaden', '쿠어하우스와 온천, 네로베르크 산악열차(3월 말~10월)를 봅니다.|The Kurhaus, the springs and the Nerobergbahn (late March to October).')),
                ('mainz', trip('wiesbaden', '라인강 건너 온천 도시의 쿠어하우스와 마르크트 교회를 봅니다.|The Kurhaus and Marktkirche of the spa town across the Rhine.'))]),
    C(id='fulda', after='marburg', group_title='헤센', ko='풀다', en='Fulda', native='Fulda', lat=50.5531, lng=9.6779,
      blurb=['풀다강 가의 동부 헤센 중심 도시. 성 보니파시오가 묻힌 대성당과 영주 수도원장의 궁전이 바로크 지구를 이룹니다.',
             'The main town of eastern Hesse on the river Fulda, whose Baroque quarter centres on the cathedral where St Boniface is buried and the prince-abbots’ palace.'],
      highlights=[
          H('풀다 대성당', 'Fulda Cathedral', '성 보니파시오의 무덤이 있는 순례 성당으로, 1704~1712년 요한 디엔첸호퍼의 설계로 지은 바로크 대성당이 도시의 상징입니다.', 'The pilgrimage church over the tomb of St Boniface, rebuilt in 1704–1712 to plans by Johann Dientzenhofer; the city’s landmark.', 'Fuldaer Dom',
            min=30, max=45),
          H('미하엘 교회', 'St Michael’s Church', '820~822년 지은 카롤링거 시대의 교회로, 대성당 바로 옆에 있습니다.', 'A Carolingian church built in 820–822, right next to the cathedral.', 'Michaelskirche Fulda',
            min=15, max=20, b='no', n=FREE),
          H('풀다 궁전', 'Fulda Palace', '1706~1714년 요한 디엔첸호퍼가 지은 영주 수도원장의 바로크 궁전으로, 정원과 오랑주리가 이어집니다.', 'The Baroque palace of the prince-abbots built by Johann Dientzenhofer in 1706–1714, with its gardens and orangery.', 'Stadtschloss Fulda',
            min=45, max=60),
          H('포인트 알파', 'Point Alpha', '동서독 국경의 옛 미군 관측소에 세운 기념관으로, 냉전 시대 국경 시설을 보여 줍니다.', 'A memorial at a former US observation post on the inner-German border, showing the Cold War frontier.', 'Point Alpha', NEAR,
            min=90, max=120, c='mon', s='https://pointalpha.com/', n='화~일요일 10~16시 30분에 열고 월요일에 쉽니다. 대중교통이 드물어 차가 편합니다.|Open Tuesday to Sunday 10:00–16:30, closed on Mondays; public transport is scarce, so a car helps.', k=K),
          H('바서쿠페', 'Wasserkuppe', '해발 950m로 헤센에서 가장 높은 산으로, ‘글라이더 비행의 요람’이라 불리며 풀다강이 이곳에서 시작됩니다.', 'At 950 m the highest mountain in Hesse, known as the cradle of gliding and the source of the river Fulda.', 'Wasserkuppe', NEAR,
            min=90, max=120, b='no', n=FREE),
      ],
      hubs=hubs([A(FRA, '기차로 약 1시간 30분|about 1 hr 30 by train')],
                ["['Fulda', '풀다역', '대성당까지 걸어서 약 15분|about 15 min walk to the cathedral']"]),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['포인트 알파|Point Alpha', 4], ['바서쿠페|Wasserkuppe', 5]]},
      season='포인트 알파와 바서쿠페는 차로 가는 편이 좋고, 바서쿠페는 겨울에 눈이 쌓입니다.|Point Alpha and the Wasserkuppe are best reached by car; the Wasserkuppe gets snow in winter.',
      stay=centre('바로크 지구', 'Baroque quarter', 'Fuldaer Dom', '대성당과 궁전, 역이 모두 걸어서 닿습니다.', 'The cathedral, the palace and the station are all on foot.'),
      routes=R(('frankfurt', 'fulda', 'train', 56, {'n': 'ICE'}),
               ('kassel', 'fulda', 'train', 30, {'n': 'ICE'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='바로크 지구는 걸어서 다니고, 근교는 버스나 차로 갑니다.', en='Walk the Baroque quarter; reach the countryside by bus or car.'),
      daytrips=[('frankfurt', trip('fulda', 'ICE로 1시간 거리의 바로크 도시에서 대성당과 궁전을 봅니다.|The cathedral and palace of the Baroque town, an hour away by ICE.')),
                ('kassel', trip('fulda', 'ICE로 30분 거리에서 성 보니파시오의 대성당과 궁전을 봅니다.|St Boniface’s cathedral and the palace, 30 min away by ICE.'))]),
    # ——— Rhineland-Palatinate ———
    C(id='koblenz', after='mainz', group_title='라인란트팔츠', ko='코블렌츠', en='Koblenz', native='Koblenz', lat=50.3569, lng=7.5939,
      blurb=['라인강과 모젤강이 만나는 곳에 자리한 라인란트팔츠 제3의 도시. 강 건너 언덕 위에 에렌브라이트슈타인 요새가 서 있습니다.',
             'Rhineland-Palatinate’s third city, where the Moselle meets the Rhine, with the Ehrenbreitstein fortress on the heights across the river.'],
      highlights=[
          H('도이체스 에크', 'Deutsches Eck', '라인강과 모젤강이 만나는 곶에 1897년 세운 빌헬름 1세 황제의 기마상입니다.', 'The headland where the Moselle joins the Rhine, crowned in 1897 with an equestrian statue of Emperor Wilhelm I.', 'Deutsches Eck Koblenz',
            min=20, max=30, b='no', n=FREE),
          H('에렌브라이트슈타인 요새', 'Ehrenbreitstein Fortress', '강 건너 언덕 위의 요새로, 1817~1828년 프로이센이 지금 모습으로 다시 지었습니다. 두 강이 만나는 풍경이 내려다보입니다.', 'The fortress on the heights across the Rhine, rebuilt in its present form by Prussia in 1817–1828, looking down on the meeting of the rivers.', 'Festung Ehrenbreitstein',
            min=120, max=180),
          H('코블렌츠 케이블카', 'Koblenz cable car', '2011년 연방 정원 박람회를 위해 2010년 개통한 케이블카로, 라인강을 건너 요새까지 올라갑니다.', 'Opened in 2010 for the 2011 Federal Garden Show, the cable car crosses the Rhine up to the fortress.', 'Seilbahn Koblenz',
            min=15, max=20, s='https://www.seilbahn-koblenz.de/', n='겨울 비수기엔 행사가 있는 날만 운행하니 미리 확인하세요.|In the winter off-season it runs only on event days, so check first.', k=K),
          H('성 카스토르 바실리카', 'Basilica of St Castor', '9세기 전반에 처음 지은 코블렌츠에서 가장 오래된 교회로, 도이체스 에크 바로 뒤에 있습니다.', 'Koblenz’s oldest church, first built in the early 9th century, just behind the Deutsches Eck.', 'Basilika St. Kastor Koblenz',
            min=20, max=30, b='no', n=FREE),
          H('구시가와 성모 교회', 'Old town and Liebfrauenkirche', '구시가 가장 높은 곳의 로마네스크 교회로, 5세기까지 거슬러 올라갑니다. 주변으로 골목과 광장이 이어집니다.', 'The Romanesque church on the highest point of the old town, with origins in the 5th century, amid lanes and squares.', 'Liebfrauenkirche Koblenz',
            min=45, max=60, b='no', n=FREE),
          H('선제후 궁전', 'Electoral Palace', '18세기 말 트리어의 마지막 선제후가 지은 궁전으로, 지금은 관청으로 쓰여 정원과 겉모습만 봅니다.', 'The palace built in the late 18th century for the last Elector of Trier; now government offices, so see the gardens and façade.', 'Kurfürstliches Schloss Koblenz',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([A(FRA, '기차로 약 1시간 30분|about 1 hr 30 by train')],
                ["['Koblenz Hbf', '코블렌츠 중앙역', '구시가까지 버스로 약 10분|about 10 min by bus to the old town']"]),
      itinerary={'days': [['', 1, 4, 3, 2], ['', 5, 6]]},
      season='케이블카는 겨울 비수기에 운행일이 줄어듭니다. 강변과 요새는 봄~가을이 좋습니다.|The cable car runs on fewer days in the winter off-season; the riverbanks and fortress are best from spring to autumn.',
      stay=centre('구시가', 'Old town', 'Altstadt Koblenz', '도이체스 에크와 케이블카 승강장, 교회들이 걸어서 닿습니다.', 'The Deutsches Eck, the cable car and the churches are all on foot.'),
      routes=R(('mainz', 'koblenz', 'train', 51, {'n': 'IC'}),
               ('cologne', 'koblenz', 'train', 53, {'n': 'ICE'}),
               ('bacharach', 'koblenz', 'train', 31, {'n': 'RE2'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='구시가는 걸어서 다니고, 요새는 케이블카나 버스로 올라갑니다.', en='Walk the old town; go up to the fortress by cable car or bus.'),
      daytrips=[('cologne', trip('koblenz', '두 강이 만나는 도이체스 에크와 에렌브라이트슈타인 요새를 봅니다.|The Deutsches Eck where the rivers meet and the Ehrenbreitstein fortress.')),
                ('mainz', trip('koblenz', '라인강 협곡을 따라 올라가 두 강이 만나는 도시를 봅니다.|Up the Rhine gorge to the city where two rivers meet.')),
                ('bacharach', trip('koblenz', '라인강 협곡 북쪽 끝의 도시에서 요새와 구시가를 봅니다.|The fortress and old town at the northern end of the Rhine gorge.'))]),
    C(id='worms', after='speyer', group_title='라인란트팔츠', ko='보름스', en='Worms', native='Worms', lat=49.6331, lng=8.3608,
      blurb=['라인강 왼쪽 기슭의 오래된 도시. 니벨룽겐의 도시이자 1521년 루터가 제국 의회에 섰던 곳으로, 유대 유산이 세계유산입니다.',
             'An ancient city on the left bank of the Rhine, the city of the Nibelungs, where Luther stood before the imperial diet in 1521; its Jewish heritage is a World Heritage Site.'],
      highlights=[
          H('보름스 대성당', 'Worms Cathedral', '라인강의 세 황제 대성당 가운데 가장 작고 날씬한 성 베드로 대성당으로, 주로 1130~1181년에 지었습니다.', 'St Peter’s, the smallest and slenderest of the three imperial cathedrals on the Rhine, built mainly in 1130–1181.', 'Wormser Dom',
            min=30, max=45),
          H('루터 기념비', 'Luther Monument', '1868년 제막한 종교 개혁 기념비로, 제네바의 종교 개혁 기념비와 함께 세계에서 가장 큰 규모입니다.', 'The Reformation monument unveiled in 1868, the largest in the world together with the one in Geneva.', 'Lutherdenkmal Worms',
            min=10, max=15, b='no', n=FREE),
          H('하일리거 잔트 유대인 묘지', 'Heiliger Sand Jewish cemetery', '유럽에서 제자리에 남은 가장 오래된 유대인 묘지로, 11세기 것부터 비석 약 2,500기가 있습니다. 슈파이어·마인츠와 함께 유네스코 세계유산입니다.', 'Europe’s oldest Jewish cemetery still in place, with about 2,500 gravestones from the 11th century on; a UNESCO World Heritage Site with Speyer and Mainz.', 'Heiliger Sand Worms',
            min=30, max=45),
          H('보름스 시나고그', 'Worms Synagogue', '1034년 세운 기도소에서 비롯해 여러 번 다시 지은 시나고그로, 하일리거 잔트와 함께 세계유산입니다.', 'A synagogue going back to a prayer house founded in 1034 and rebuilt several times; World Heritage together with the Heiliger Sand.', 'Synagoge Worms',
            min=30, max=45),
      ],
      hubs=hubs([A(FRA, '기차로 약 1시간 15분|about 1 hr 15 by train')],
                ["['Worms Hbf', '보름스 중앙역', '대성당까지 걸어서 약 10분|about 10 min walk to the cathedral']"]),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='명소가 모여 있어 반나절이면 둘러봅니다.|The sights are close together, so half a day is enough.',
      stay=centre('대성당 주변 구시가', 'Old town by the cathedral', 'Wormser Dom', '대성당과 루터 기념비, 유대인 지구가 걸어서 닿습니다.', 'The cathedral, the Luther Monument and the Jewish quarter are on foot.'),
      routes=R(('mainz', 'worms', 'train', 26, {'n': 'RE4'}),
               ('heidelberg', 'worms', 'train', 48, {'n': '만하임 환승|change at Mannheim'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='역에서 구시가까지 걸어서 다닙니다.', en='Walk from the station to the old town.'),
      daytrips=[('mainz', trip('worms', '황제 대성당과 루터 기념비, 세계유산 유대인 묘지를 봅니다.|The imperial cathedral, the Luther Monument and the World Heritage Jewish cemetery.')),
                ('heidelberg', trip('worms', '라인강 건너 니벨룽겐의 도시에서 대성당과 유대 유산을 봅니다.|The cathedral and Jewish heritage of the city of the Nibelungs across the Rhine.')),
                ('speyer', trip('worms', '같은 세계유산(SchUM)으로 묶인 보름스의 유대인 묘지와 대성당을 봅니다.|Worms’s Jewish cemetery and cathedral, listed with Speyer in the same World Heritage site.', '기차로 약 1시간(만하임·루트비히스하펜 환승)|About 1 hr by train, changing at Ludwigshafen'))]),
    # ——— Baden-Württemberg ———
    C(id='meersburg', after='konstanz', group_title='바덴뷔르템베르크', ko='메르스부르크', en='Meersburg', native='Meersburg', lat=47.6939, lng=9.2711,
      blurb=['보덴호 북쪽 기슭의 작은 도시. 독일에서 가장 오래된 거주 성으로 꼽히는 옛 성과 18세기 새 궁전이 포도밭 위에 서 있습니다.',
             'A small town on the north shore of Lake Constance, where Germany’s oldest inhabited castle and an 18th-century palace stand above the vineyards.'],
      highlights=[
          H('메르스부르크 성', 'Meersburg Castle', '7세기에 처음 성이 섰다고 보는 곳으로, 독일에서 가장 오래된 거주 성으로 꼽힙니다. 지금도 사람이 살며 성 박물관을 엽니다.', 'A castle site believed to date from the 7th century, counted as Germany’s oldest inhabited castle; still lived in, with a castle museum.', 'Burg Meersburg',
            min=60, max=90, s='https://www.burg-meersburg.de/', n='매일 엽니다(10~18시 30분, 11월~3월 중순엔 짧게 엶).|Open daily (10:00–18:30; shorter hours from November to mid-March).', k=K),
          H('새 궁전', 'New Palace', '18세기 전반 콘스탄츠 주교가 지은 바로크 궁전으로, 호수가 내려다보이는 테라스가 있습니다.', 'The Baroque palace built for the prince-bishops of Constance in the first half of the 18th century, with a terrace over the lake.', 'Neues Schloss Meersburg',
            min=45, max=60, s='https://www.neues-schloss-meersburg.de/', n='11월 2일~12월 24일엔 토·일요일·공휴일 11~17시에만 열고, 12월 25일~1월 6일엔 매일 엽니다.|From 2 November to 24 December open only on Saturdays, Sundays and holidays 11:00–17:00; daily from 25 December to 6 January.', k=K),
          H('윗마을·아랫마을과 포도밭', 'Upper and lower town and vineyards', '호숫가 아랫마을에서 성이 있는 윗마을로 계단길이 오르고, 그 위로 포도밭이 펼쳐집니다.', 'Stepped lanes climb from the lakeside lower town to the upper town by the castle, with vineyards above.', 'Meersburg Unterstadt',
            min=45, max=60, b='no', n=FREE),
          H('운터울딩겐 수상 가옥 박물관', 'Unteruhldingen Pile Dwelling Museum', '석기·청동기 시대의 수상 가옥 23채를 다시 지은 야외 고고학 박물관입니다.', 'An open-air archaeology museum with 23 reconstructed Stone and Bronze Age pile dwellings.', 'Pfahlbaumuseum Unteruhldingen', NEAR,
            min=90, max=120, n='겨울엔 여는 날이 적으니 미리 확인하세요.|It opens on fewer days in winter, so check first.'),
      ],
      hubs=hubs([A(FDH, '버스로 약 1시간 20분|about 1 hr 20 by bus')], [],
                ["['Meersburg Fähre', '메르스부르크 카페리 선착장', '콘스탄츠행 카페리|car ferry to Konstanz']"]),
      itinerary={'days': [['', 1, 3, 2]], 'trips': [['운터울딩겐|Unteruhldingen', 4]]},
      season='호숫가 산책과 배는 봄~가을이 좋습니다. 새 궁전은 겨울에 주말 위주로 엽니다.|Spring to autumn is best for the lakeside and boats; the New Palace opens mostly at weekends in winter.',
      stay=village('콘스탄츠', 'Konstanz', 'Konstanz', '콘스탄츠에서 카페리로 약 20분입니다.', 'About 20 min by car ferry from Konstanz.', '구시가', 'the old town'),
      routes=R(('konstanz', 'meersburg', 'ferry', 20, {'fa': '콘스탄츠슈타트 선착장|Konstanz-Staad', 'fb': '메르스부르크 선착장|Meersburg', 'n': '카페리|car ferry'}),
               ('lindau', 'meersburg', 'mixed', 80, {'n': '프리드리히스하펜까지 기차, 이어서 버스|train to Friedrichshafen, then bus'})),
      transit=dict(modes=['walk', 'bus', 'ferry'], ko='기차역이 없어 버스나 배로 오고, 마을은 걸어서 다닙니다.', en='There is no train station, so arrive by bus or boat; walk the town.'),
      daytrips=[('konstanz', trip('meersburg', '카페리로 호수를 건너 옛 성과 새 궁전, 포도밭 골목을 걷습니다.|Cross the lake by car ferry to the old castle, the New Palace and the vineyard lanes.', '카페리로 약 20분|About 20 min by car ferry')),
                ('lindau', trip('meersburg', '보덴호 북쪽 기슭의 성 마을을 봅니다.|The castle town on the north shore of the lake.', '기차와 버스로 약 1시간 20분|About 1 hr 20 by train and bus'))]),
    # ——— Bavaria ———
    C(id='coburg', after='bamberg', group_title='바이에른', ko='코부르크', en='Coburg', native='Coburg', lat=50.2581, lng=10.9640,
      blurb=['튀링겐과 맞닿은 오버프랑켄의 도시. 1918년까지 작센코부르크 공작들의 거처였고, 언덕 위 요새 ‘프랑켄의 왕관’이 도시를 내려다봅니다.',
             'An Upper Franconian town on the Thuringian border, seat of the dukes of Saxe-Coburg until 1918, overlooked by the hilltop fortress called the Crown of Franconia.'],
      highlights=[
          H('마르크트 광장', 'Market Square', '15세기 초에 생긴 도시의 중심 광장으로, 구시가 골목이 이곳에서 뻗어 나갑니다.', 'The town’s central square, laid out in the early 15th century, from which the old-town lanes radiate.', 'Marktplatz Coburg',
            min=20, max=30, b='no', n=FREE),
          H('에렌부르크 궁전', 'Ehrenburg Palace', '작센코부르크고타 공작들의 거처였던 궁전으로, 1543~1547년 처음 지었고 지금은 네오고딕 모습입니다.', 'The residence of the dukes of Saxe-Coburg and Gotha, first built in 1543–1547 and now neo-Gothic in style.', 'Schloss Ehrenburg Coburg',
            min=45, max=60),
          H('코부르크 요새', 'Veste Coburg', '시내보다 약 160m 높은 언덕 위의 중세 요새로, 매우 잘 남아 있어 ‘프랑켄의 왕관’이라 불립니다. 미술 소장품을 전시합니다.', 'A medieval fortress about 160 m above the town, so well preserved it is called the Crown of Franconia; it houses art collections.', 'Veste Coburg',
            min=90, max=120),
          H('로제나우 성', 'Rosenau Palace', '영국 빅토리아 여왕의 남편 앨버트 공이 태어난 성으로, 공원 안에 있으며 박물관으로 엽니다.', 'The birthplace of Prince Albert, husband of Queen Victoria, set in a park and open as a museum.', 'Schloss Rosenau Rödental', NEAR,
            min=60, max=90),
      ],
      hubs=hubs([A(NUE, '기차로 약 1시간 40분|about 1 hr 40 by train')],
                ["['Coburg', '코부르크역', '마르크트 광장까지 걸어서 약 10분|about 10 min walk to the Market Square']"]),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['로제나우 성|Rosenau Palace', 4]]},
      season='요새는 언덕길을 걸어 오르거나 버스를 탑니다.|Walk up the hill to the fortress or take the bus.',
      stay=centre('마르크트 광장 주변', 'Around the Market Square', 'Marktplatz Coburg', '광장과 궁전, 역이 걸어서 닿습니다.', 'The square, the palace and the station are on foot.'),
      routes=R(('bamberg', 'coburg', 'train', 24, {'n': 'RE19'}),
               ('nuremberg', 'coburg', 'train', 71, {'n': 'RE19'}),
               ('erfurt', 'coburg', 'train', 36, {'n': 'RE29'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='시내는 걸어서 다니고, 요새와 로제나우 성은 버스로 갑니다.', en='Walk the town; take a bus to the fortress and Rosenau Palace.'),
      daytrips=[('bamberg', trip('coburg', '기차로 30분 거리에서 요새와 궁전, 마르크트 광장을 봅니다.|The fortress, the palace and the Market Square, 30 min away by train.')),
                ('erfurt', trip('coburg', '튀링겐 숲을 넘어 프랑켄의 요새 도시를 봅니다.|Over the Thuringian Forest to the fortress town of Franconia.'))]),
    C(id='mittenwald', after='garmisch-partenkirchen', group_title='바이에른', ko='미텐발트', en='Mittenwald', native='Mittenwald', lat=47.4419, lng=11.2603,
      blurb=['카르벤델과 베터슈타인 산맥 사이, 오스트리아 국경에 붙은 독일에서 가장 높은 휴양지. 300년 넘는 바이올린 제작의 고장입니다.',
             'Germany’s highest-lying climatic resort, between the Karwendel and Wetterstein ranges on the Austrian border, and a home of violin-making for over 300 years.'],
      highlights=[
          H('그림 장식 집이 늘어선 오버마르크트', 'Obermarkt and its painted houses', '외벽에 그림을 그린 집들이 이어지는 중심 거리로, 산을 배경으로 교회 탑이 섭니다.', 'The main street lined with houses painted on their façades, the church tower set against the mountains.', 'Obermarkt Mittenwald',
            min=30, max=45, b='no', n=FREE),
          H('바이올린 제작 박물관', 'Violin Making Museum', '1930년 세운 박물관으로, 마을에서 가장 오래된 집 가운데 하나에서 300년 넘는 바이올린 제작의 역사를 보여 줍니다.', 'Founded in 1930 and housed in one of the oldest houses in the village, it tells the 300-year story of violin-making.', 'Geigenbaumuseum Mittenwald',
            min=45, max=60, s='https://www.geigenbaumuseum-mittenwald.de/', n='2026년 11월 9일~12월 9일엔 쉽니다.|Closed from 9 November to 9 December 2026.', k=K),
          H('카르벤델 케이블카', 'Karwendelbahn', '독일에서 두 번째로 높이 올라가는 케이블카로, 카르벤델 산맥 위 전망대에 닿습니다.', 'Germany’s second-highest cable car, rising to a viewpoint high in the Karwendel range.', 'Karwendelbahn Mittenwald',
            min=120, max=180, s='https://www.karwendelbahn.de/', n='정기 점검으로 2026년 12월 25일까지 운행하지 않습니다.|Closed for its annual overhaul until 25 December 2026.', k=K),
          H('로이타슈 협곡', 'Leutasch Gorge', '독일·오스트리아 국경의 협곡으로, 로이타슈 개울이 좁은 바위 틈을 흐릅니다.', 'A gorge on the German-Austrian border where the Leutascher Ache runs through a narrow cleft.', 'Leutaschklamm',
            min=60, max=90),
      ],
      hubs=hubs([A(INN, '기차와 버스로 약 1시간 30분|about 1 hr 30 by train and bus'), A(MUC, '기차로 약 2시간 45분|about 2 hr 45 by train')],
                ["['Mittenwald', '미텐발트역', '오버마르크트까지 걸어서 약 5분|about 5 min walk to the Obermarkt']"]),
      itinerary={'days': [['', 1, 2, 4], ['', 3]]},
      season='케이블카와 협곡 산책은 날씨에 따라 닫을 수 있어 미리 확인하세요.|The cable car and the gorge walk can close in bad weather, so check first.',
      stay=village('가르미슈파르텐키르헨', 'Garmisch-Partenkirchen', 'Garmisch-Partenkirchen', '가르미슈파르텐키르헨에서 기차로 약 20분입니다.', 'About 20 min by train from Garmisch-Partenkirchen.'),
      routes=R(('garmisch-partenkirchen', 'mittenwald', 'train', 21, {'n': 'RB6'}),
               ('innsbruck', 'mittenwald', 'train', 58, {'n': '미텐발트선|Mittenwald Railway'}),
               ('munich', 'mittenwald', 'train', 110, {'n': 'RB6'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='마을은 걸어서 다니고, 케이블카 승강장도 역에서 걸어갑니다.', en='Walk the village; the cable car station is also on foot from the station.'),
      daytrips=[('garmisch-partenkirchen', trip('mittenwald', '그림 장식 집과 바이올린 제작 박물관을 보고 카르벤델 케이블카를 탑니다.|Painted houses, the violin museum and the Karwendel cable car.')),
                ('innsbruck', trip('mittenwald', '미텐발트선을 타고 국경 너머 바이올린의 마을에 갑니다.|Over the border on the Mittenwald Railway to the violin-making village.'))]),
    # ——— Brandenburg ———
    C(id='lubbenau', after='potsdam', group_title='브란덴부르크', ko='뤼베나우(슈프레발트)', en='Lübbenau (Spreewald)', native='Lübbenau/Spreewald', lat=51.8667, lng=13.9667,
      blurb=['베를린 남동쪽 약 80km, 슈프레강이 수많은 물길로 갈라지는 슈프레발트 생물권 보전지역의 관문 도시. 소르브 문화가 깃든 곳입니다.',
             'About 80 km south-east of Berlin, the gateway to the Spreewald biosphere reserve, where the Spree splits into countless channels, in a landscape shaped by the Sorbs.'],
      highlights=[
          H('슈프레발트 거룻배 타기', 'Spreewald punt trip', '항구에서 장대로 미는 거룻배를 타고 숲 사이 물길을 따라갑니다. 마을 레데까지 다녀오는 코스가 많습니다.', 'From the harbour, a poled punt glides along the channels through the woods, often out to the village of Lehde and back.', 'Großer Spreewaldhafen Lübbenau',
            min=120, max=180),
          H('레데 야외 박물관', 'Lehde Open-Air Museum', '19세기 슈프레발트의 생활을 보여 주는 야외 박물관으로, 물길 마을 레데에 있습니다.', 'An open-air museum of 19th-century Spreewald life in the canal village of Lehde.', 'Freilandmuseum Lehde',
            min=60, max=90, s='https://www.museum-osl.de/freilandmuseum-lehde', n='겨울(2026년 11월 2일~2027년 3월 31일)엔 쉽니다.|Closed in winter (2 November 2026 to 31 March 2027).', k=K),
          H('뤼베나우 궁전', 'Lübbenau Palace', '1817~1839년 지은 고전주의 궁전으로, 지금은 호텔이고 공원을 산책할 수 있습니다.', 'A Neoclassical palace built in 1817–1839, now a hotel, with a park to stroll.', 'Schloss Lübbenau',
            min=20, max=30, b='no', n='공원은 무료입니다.|The park is free.'),
      ],
      hubs=hubs([A(BER, '기차로 약 1시간|about 1 hr by train')],
                ["['Lübbenau (Spreewald)', '뤼베나우역', '항구까지 걸어서 약 15분|about 15 min walk to the harbour']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='거룻배와 야외 박물관은 봄~가을이 제철입니다. 겨울엔 운항이 줄어듭니다.|Punts and the open-air museum are at their best from spring to autumn; fewer boats run in winter.',
      stay=village('베를린', 'Berlin', 'Berlin Hauptbahnhof', '베를린에서 기차로 약 1시간 15분입니다.', 'About 1 hr 15 by train from Berlin.'),
      routes=R(('berlin', 'lubbenau', 'train', 75, {'n': 'RE7'}),),
      transit=dict(modes=['walk', 'bike', 'ferry', 'train'], ko='시내는 걸어서 다니고, 물길은 거룻배나 자전거로 다닙니다.', en='Walk the town; explore the channels by punt or bike.'),
      daytrips=[('berlin', trip('lubbenau', '슈프레발트 물길을 거룻배로 따라가 마을 레데에 들릅니다.|A punt along the Spreewald channels to the village of Lehde.'))]),
    # ——— Saxony ———
    C(id='bautzen', after='leipzig', group_title='작센', ko='바우첸', en='Bautzen', native='Bautzen', lat=51.1814, lng=14.4239,
      blurb=['슈프레강 위 바위 언덕에 자리한 오버라우지츠의 옛 수도. 소르브 문화의 중심지로, 거리 이름이 독일어와 소르브어로 함께 적혀 있습니다.',
             'The historic capital of Upper Lusatia on a rock above the Spree and the centre of Sorbian culture, with street signs in German and Sorbian.'],
      highlights=[
          H('성 페트리 대성당', 'St Peter’s Cathedral', '가톨릭과 개신교가 함께 쓰는 독일에서 가장 큰 공동 사용 교회 가운데 하나로, 바우첸에서 가장 높은 건물입니다.', 'One of Germany’s largest churches shared by Catholics and Protestants, and the tallest building in Bautzen.', 'Dom St. Petri Bautzen',
            min=30, max=45),
          H('라이헨 탑', 'Reichenturm', '옛 성벽의 탑으로, 기울어진 모습으로 유명하며 올라가 구시가를 내려다볼 수 있습니다.', 'A tower of the old town walls, known for its lean, with a view over the old town from the top.', 'Reichenturm Bautzen',
            min=20, max=30, n='4~10월에만 엽니다.|Open from April to October only.'),
          H('옛 급수탑', 'Alte Wasserkunst', '슈프레강 가에서 도시에 물을 대던 탑으로, 강 건너 다리에서 보는 구시가 풍경의 중심입니다.', 'The tower that once supplied the town with water from the Spree, the centrepiece of the old-town view from the bridge.', 'Alte Wasserkunst Bautzen',
            min=20, max=30),
          H('오르텐부르크와 소르브 박물관', 'Ortenburg and Sorbian Museum', '1405년 기록에 처음 나오는 슈프레강 위 바위 언덕의 성으로, 안에 소르브 문화를 다루는 가장 중요한 박물관이 있습니다.', 'The castle on a rock above the Spree, first recorded in 1405, housing the leading museum of Sorbian culture.', 'Sorbisches Museum Bautzen',
            min=60, max=90),
          H('바우첸 추모관', 'Bautzen Memorial', '‘슈타지 감옥’이라 불린 옛 특별 교도소 바우첸 II에 1993년 문을 연 추모관으로, 두 교도소의 희생자를 기립니다.', 'Opened in 1993 in the former Stasi special prison Bautzen II, remembering the victims of both Bautzen prisons.', 'Gedenkstätte Bautzen',
            min=60, max=90),
      ],
      hubs=hubs([A(DRS, '기차로 약 1시간|about 1 hr by train')],
                ["['Bautzen', '바우첸역', '구시가까지 걸어서 약 15분|about 15 min walk to the old town']"]),
      itinerary={'days': [['', 1, 2, 3, 4], ['', 5]]},
      season='라이헨 탑은 4~10월에만 엽니다.|The Reichenturm opens only from April to October.',
      stay=centre('구시가', 'Old town', 'Hauptmarkt Bautzen', '대성당과 탑, 오르텐부르크가 모두 걸어서 닿습니다.', 'The cathedral, the towers and the Ortenburg are all on foot.'),
      routes=R(('dresden', 'bautzen', 'train', 63, {'n': 'RB60'}),
               ('gorlitz', 'bautzen', 'train', 29, {'n': 'RE1'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='구시가는 걸어서 다닙니다.', en='Walk the old town.'),
      daytrips=[('dresden', trip('bautzen', '소르브 문화의 도시에서 탑과 대성당, 오르텐부르크를 봅니다.|The towers, the cathedral and the Ortenburg in the city of Sorbian culture.')),
                ('gorlitz', trip('bautzen', '기차로 30분 거리의 탑의 도시를 봅니다.|The city of towers, 30 min away by train.'))]),
    # ——— Thuringia ———
    C(id='jena', after='weimar', group_title='튀링겐', ko='예나', en='Jena', native='Jena', lat=50.9272, lng=11.5864,
      blurb=['잘레강 가의 대학 도시이자 튀링겐 제2의 도시. 차이스 광학 회사가 시작된 곳으로, 세계에서 가장 오래 운영 중인 대형 투영 천문관이 있습니다.',
             'A university city on the Saale and Thuringia’s second city, where the Zeiss optical works began, home to the world’s oldest operating large projection planetarium.'],
      highlights=[
          H('차이스 천문관', 'Zeiss Planetarium', '1926년 7월 18일 문을 연, 세계에서 가장 오래 운영 중인 대형 투영 천문관입니다.', 'Opened on 18 July 1926, the world’s oldest operating large projection planetarium.', 'Zeiss-Planetarium Jena',
            min=60, max=90),
          H('예나 식물원', 'Jena Botanical Garden', '독일에서 두 번째로 오래된 식물원으로, 4.5헥타르 크기입니다.', 'Germany’s second-oldest botanical garden, covering 4.5 hectares.', 'Botanischer Garten Jena',
            min=45, max=60),
          H('옌타워', 'JenTower', '높이 144.5m로 튀링겐에서 가장 높은 사무용 건물로, 꼭대기에 레스토랑과 공개 전망대가 있습니다.', 'At 144.5 m the tallest office building in Thuringia, with a restaurant and a public viewing platform at the top.', 'JenTower',
            min=30, max=45),
          H('도른부르크 성', 'Dornburg Castles', '잘레강이 내려다보이는 석회암 절벽 위에 옛 성과 르네상스 성, 로코코 성 세 채가 나란히 섭니다.', 'Three castles—old, Renaissance and Rococo—side by side on a limestone cliff above the Saale.', 'Dornburger Schlösser', NEAR,
            min=90, max=120),
      ],
      hubs=hubs([A(LEJ, '기차로 약 2시간|about 2 hr by train')],
                ["['Jena Paradies', '예나 파라디스역', '라이프치히·뉘른베르크 방면|trains to Leipzig and Nuremberg']", "['Jena West', '예나 서역', '바이마르·에르푸르트 방면|trains to Weimar and Erfurt']"]),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['도른부르크 성|Dornburg Castles', 4]]},
      season='독일 광학 박물관은 개편 공사로 2028년쯤까지 닫혀 있습니다.|The German Optical Museum is closed for redevelopment until about 2028.',
      stay=centre('구시가', 'Old town', 'Markt Jena', '천문관과 식물원, 옌타워가 모두 걸어서 닿습니다.', 'The planetarium, the botanical garden and the JenTower are all on foot.'),
      routes=R(('weimar', 'jena', 'train', 14, {'fb': '예나 서역|Jena West', 'n': 'RE1'}),
               ('erfurt', 'jena', 'train', 29, {'fb': '예나 서역|Jena West', 'n': 'RE1'}),
               ('leipzig', 'jena', 'train', 69, {'fb': '예나 파라디스역|Jena Paradies', 'n': 'RE15'})),
      transit=dict(modes=['walk', 'tram', 'bus', 'train'], ko='시내는 걸어서 다니고, 트램과 버스가 역과 시내를 잇습니다.', en='Walk the centre; trams and buses link the stations and the centre.'),
      daytrips=[('weimar', trip('jena', '기차로 15분 거리에서 차이스 천문관과 식물원을 봅니다.|The Zeiss Planetarium and the botanical garden, 15 min away by train.')),
                ('erfurt', trip('jena', '대학 도시의 천문관과 옌타워 전망대를 봅니다.|The planetarium and the JenTower view in the university city.')),
                ('leipzig', trip('jena', '잘레강 가 대학 도시의 차이스 천문관과 식물원을 봅니다.|The Zeiss Planetarium and botanical garden of the university city on the Saale.'))]),
    C(id='gotha', after='erfurt', group_title='튀링겐', ko='고타', en='Gotha', native='Gotha', lat=50.9489, lng=10.7183,
      blurb=['튀링겐 숲 북쪽의 옛 공국 수도. 1640~1825년 작센고타알텐부르크, 이후 작센코부르크고타 공작들이 프리덴슈타인 궁전에 머물렀습니다.',
             'The old ducal capital north of the Thuringian Forest, where the dukes of Saxe-Gotha-Altenburg (1640–1825) and then Saxe-Coburg and Gotha held court at Friedenstein Palace.'],
      highlights=[
          H('프리덴슈타인 궁전', 'Friedenstein Palace', '1643년부터 지은 초기 바로크 궁전으로, 17세기 독일에서 손꼽히는 새 궁전입니다. 박물관과 소장품이 들어 있습니다.', 'An early Baroque palace begun in 1643, one of the most important new palaces of 17th-century Germany, now full of museums and collections.', 'Schloss Friedenstein Gotha',
            min=120, max=180, c='mon', s='https://stiftung-friedenstein.de/', n='월요일에 쉬고, 겨울엔 화~일요일 10~16시에 엽니다.|Closed on Mondays; in winter open Tuesday to Sunday 10:00–16:00.', k=K),
          H('에크호프 극장', 'Ekhof Theatre', '궁전 서쪽 탑 안의 바로크 극장으로, 17세기 무대 장치가 지금도 손으로 움직입니다.', 'The Baroque theatre in the palace’s west tower, whose 17th-century stage machinery is still worked by hand.', 'Ekhof-Theater Gotha',
            min=30, max=45),
          H('고타 오랑주리', 'Gotha Orangery', '18세기 프리드리히 3세 공작이 이국 식물을 기르려고 만든 튀링겐 최대의 오랑주리 정원입니다.', 'The largest orangery in Thuringia, laid out in the 18th century by Duke Frederick III for exotic plants.', 'Orangerie Gotha',
            min=30, max=45, b='no', n=FREE),
          H('하우프트마르크트와 시청', 'Hauptmarkt and town hall', '궁전 언덕 아래로 이어지는 구시가 중심 광장으로, 가운데 시청이 섭니다.', 'The old town’s main square below the palace hill, with the town hall in the middle.', 'Hauptmarkt Gotha',
            min=20, max=30, b='no', n=FREE),
          H('튀링겐 숲 트램', 'Thüringerwaldbahn', '고타에서 튀링겐 숲 북쪽 가장자리까지 가는 미터 궤간 교외 트램(4번)입니다.', 'The metre-gauge interurban tram (line 4) from Gotha to the northern edge of the Thuringian Forest.', 'Thüringerwaldbahn Gotha',
            min=60, max=120),
      ],
      hubs=hubs([A(LEJ, '기차로 약 2시간|about 2 hr by train')],
                ["['Gotha', '고타역', '궁전까지 걸어서 약 15분|about 15 min walk to the palace']"]),
      itinerary={'days': [['', 1, 2, 3, 4], ['', 5]]},
      season='프리덴슈타인 궁전은 월요일에 쉽니다.|Friedenstein Palace is closed on Mondays.',
      stay=centre('하우프트마르크트 주변', 'Around the Hauptmarkt', 'Hauptmarkt Gotha', '궁전과 오랑주리, 구시가가 걸어서 닿습니다.', 'The palace, the orangery and the old town are on foot.'),
      routes=R(('erfurt', 'gotha', 'train', 15, {'n': 'ICE'}),
               ('eisenach', 'gotha', 'train', 22, {'n': 'RB20'})),
      transit=dict(modes=['walk', 'tram', 'train'], ko='시내는 걸어서 다니고, 튀링겐 숲 쪽은 트램 4번을 탑니다.', en='Walk the town; take tram 4 towards the Thuringian Forest.'),
      daytrips=[('erfurt', trip('gotha', '기차로 15분 거리의 프리덴슈타인 궁전과 바로크 극장을 봅니다. 월요일엔 쉽니다.|Friedenstein Palace and its Baroque theatre, 15 min away by train; closed on Mondays.')),
                ('eisenach', trip('gotha', '옛 공국 수도의 프리덴슈타인 궁전과 오랑주리를 봅니다.|Friedenstein Palace and the orangery in the old ducal capital.'))]),
]


def fix_itineraries():
    s = rd('itinerary-central.ts')
    for old, new in ITIN:
        assert s.count(old) == 1, old
        s = s.replace(', ' + old, '') if new is None else s.replace(old, new)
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
    g = json.load(open(GEO))
    if 'konstanz-h5' in g:
        g['meersburg-h1'] = g['konstanz-h5']
        json.dump(g, open(GEO, 'w'), ensure_ascii=False, indent=2)
        open(GEO, 'a').write('\n')
    remove_sight('konstanz-h5')
    print(len(CITIES), 'cities')
