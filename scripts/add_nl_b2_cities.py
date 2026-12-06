#!/usr/bin/env python3
"""Netherlands batch 2 (2026-12-06, user decision): ten cities outside the Randstad — 's-Hertogenbosch, Eindhoven,
Arnhem, Nijmegen, Groningen, Leeuwarden, Deventer, Zwolle, Middelburg, Valkenburg — with new province groups
(Groningen, Friesland, Gelderland, Zeeland, North Brabant) in CBS order after the capital's North Holland.

Sources: English and Dutch Wikipedia for facts; official pages read 2026-12-06 for hours and closures (Jheronimus Bosch
Art Center, Het Noordbrabants Museum, Van Abbemuseum, Nederlands Openluchtmuseum, Airborne Museum, Kröller-Müller,
Hoge Veluwe, Fries Museum, Princessehof, Zeeuws Museum, Gemeentegrot; the Valkhof Museum reopened on 6 June 2026);
train times from Transitous (api.transitous.org, official GTFS) for Tuesday 15 December 2026. Run once."""
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import A, centre

K = '2026-12'
FREE = '무료입니다.|Free.'
NEAR = ('근교', 'Nearby')
AMS = "AMS('{}')"
EIN = "['Eindhoven (EIN)', '에인트호번 공항 (EIN)', '{}']"
MST = "['Maastricht Aachen (MST)', '마스트리흐트 아헨 공항 (MST)', '{}']"
GRQ = "['Groningen Airport Eelde (GRQ)', '흐로닝언 엘더 공항 (GRQ)', '{}']"
RTM = "['Rotterdam The Hague (RTM)', '로테르담 헤이그 공항 (RTM)', '{}']"
APPS = "      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),\n      ta('ns'),\n"
MON = 'mon'


def hubs(air, rail=None, bus=None):
    out = f"    air: [{', '.join(air)}],\n"
    for k, v in (('rail', rail), ('bus', bus)):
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
    d = dict(country='nl', group_title=None, hubs_file='hubs-central.ts', hubs_before='  // —— lu ——\n',
             itin_file='itinerary-central.ts', itin_before='  leiden: [4, 7', visit_file='visit-benelux.ts',
             visit_after=r"^  'leiden-h7': v\(.*\),\n", stay_before='  leiden: [\n', transit_before='  leiden: {\n',
             apps=APPS, places=None, daytrips=[])
    d.update(k)
    return d


def walk(ko, en):
    return dict(modes=['walk', 'bus', 'train'], ko=ko, en=en)


CITIES = [
    # ——— Groningen ———
    C(id='groningen', after='texel', ko='흐로닝언', en='Groningen', native='Groningen', lat=53.2190, lng=6.5680,
      blurb=['‘북부의 수도’라 불리는 흐로닝언주의 주도이자 네덜란드 북부에서 가장 큰 도시. 대학 도시라 젊고, 높은 마르티니 탑이 구시가 어디서나 보입니다.',
             'The capital of Groningen province, called the “capital of the north” and the largest city in the northern Netherlands; a young university town whose tall Martini Tower is seen from all over the old centre.'],
      highlights=[
          H('마르티니 탑', 'Martinitoren', '그로터 마르크트 광장 북동쪽 모퉁이에 선 마르티니 교회의 종탑으로, 높이 96.8m로 흐로닝언에서 가장 높은 탑입니다. 260계단을 올라갑니다.', 'The bell tower of the Martinikerk at the north-east corner of the Grote Markt, 96.8 m high and the tallest tower in Groningen, climbed by 260 steps.', 'Martinitoren',
            min=45, max=60),
          H('흐로닝언 미술관', 'Groninger Museum', '1874년 문을 연 현대 미술관으로, 지금 건물은 멘디니·스타르크·쿠프 힘멜블라우가 따로 설계한 세 전시관으로 1994년 완공됐습니다.', 'A museum of modern and contemporary art opened in 1874; its present building of three pavilions, each by a different designer — Mendini, Starck and Coop Himmelb(l)au — was completed in 1994.', 'Groninger Museum',
            min=90, max=120),
          H('프린선호프와 정원', 'Prinsenhof and Prinsentuin', '마르티니 교회 뒤편 건물로, 가장 오래된 부분은 1487년의 옛 교회입니다. 담으로 둘러싼 정원 프린선타윈이 딸려 있습니다.', 'A building behind the Martinikerk whose oldest part is a former church of 1487, with the walled Prinsentuin garden behind it.', 'Prinsentuin Groningen',
            min=30, max=45),
          H('부르탕어 요새', 'Fort Bourtange', '독일 국경 가까이 1593년 네덜란드 독립 전쟁 때 쌓아 1851년까지 쓴 별 모양 요새 마을로, 1967~1992년 18세기 중반 모습으로 복원했습니다.', 'A star-fort village near the German border, built in 1593 during the Dutch Revolt and used until 1851, restored in 1967–1992 to its mid-18th-century state.', 'Vesting Bourtange', NEAR,
            min=90, max=150),
      ],
      hubs=hubs([A(GRQ, '운항편 적음|few flights'), A(AMS, '기차로 약 2시간 30분|about 2 hr 30 by train')], ["['Groningen', '흐로닝언역']"]),
      itinerary={'days': [['', 1, 3, 2]], 'trips': [['부르탕어|Bourtange', 4]]},
      season='대학 도시라 학기 중엔 활기차고, 겨울엔 북해 바람이 차가워 두툼한 옷이 필요합니다.|Lively in term time; in winter the North Sea wind is cold, so dress warmly.',
      stay=centre('그로터 마르크트 주변 구시가', 'Old centre around the Grote Markt', 'Grote Markt Groningen', '탑과 미술관, 역이 모두 걸어서 닿습니다.', 'The tower, the museum and the station are all on foot.'),
      routes=R(('amsterdam', 'groningen', 'train', 140, {'n': '아메르스포르트에서 환승|change at Amersfoort'})),
      transit=walk('구시가는 걸어서 다니고, 역에서 그로터 마르크트까지 걸어서 약 15분입니다. 자전거 도시라 자전거를 빌려도 좋습니다.', 'Walk the old centre, about 15 min from the station to the Grote Markt; it is a cycling city, so a hired bike works well.')),
    # ——— Friesland ———
    C(id='leeuwarden', after='groningen', ko='레이우아르던', en='Leeuwarden', native='Leeuwarden', lat=53.2012, lng=5.7999,
      blurb=['프리슬란트주의 주도. 프리슬란트어로는 ‘리아우워트’라 부르며, 기울어진 채 짓다 만 올더호버 탑과 도자기 박물관이 있습니다.',
             'The capital of Friesland, Ljouwert in West Frisian, with the leaning, unfinished Oldehove tower and a ceramics museum.'],
      highlights=[
          H('올더호버 탑', 'Oldehove', '흐로닝언의 마르티니 탑보다 높은 탑을 원한 시민들의 요구로 1529년 짓기 시작했지만, 공사 중에 기울기 시작해 미완성으로 남은 탑입니다.', 'A church tower begun in 1529 because the citizens wanted one taller than Groningen’s Martini Tower; it began to lean during construction and was left unfinished.', 'Oldehove Leeuwarden',
            min=20, max=45),
          H('프리스 박물관', 'Fries Museum', '프리슬란트의 역사와 미술, 문화·전통을 보여 주는 박물관으로, 프리슬란트 레지스탕스 박물관도 같은 건물에 있습니다.', 'A museum of the history, art, culture and traditions of Friesland, which also houses the Frisian Resistance Museum.', 'Fries Museum',
            min=90, max=120, c=MON, s='https://www.friesmuseum.nl/', n='화~일요일 11~17시에 열고 월요일은 쉽니다.|Open Tuesday to Sunday 11:00–17:00; closed on Mondays.', k=K),
          H('프린세서호프 도자기 박물관', 'Princessehof Ceramics Museum', '1693년에 지은 작은 도시 궁전에 1917년 문을 연 도자기 박물관으로, 옆의 15세기 옛 성채 건물도 함께 씁니다.', 'A ceramics museum opened in 1917 in a small town palace of 1693, together with the neighbouring 15th-century stronghold.', 'Keramiekmuseum Princessehof',
            min=60, max=90, c=MON, s='https://www.princessehof.nl/', n='화~일요일에 열고 월요일은 쉽니다.|Open Tuesday to Sunday; closed on Mondays.', k=K),
      ],
      hubs=hubs([A(GRQ, '흐로닝언 근처, 운항편 적음|near Groningen, few flights'), A(AMS, '기차로 약 2시간 30분|about 2 hr 30 by train')], ["['Leeuwarden', '레이우아르던역']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='작은 구시가라 하루면 둘러봅니다. 겨울엔 바람이 차갑습니다.|The old centre is small enough for a day; winter wind is cold.',
      stay=centre('구시가', 'Old centre', 'Oldehove Leeuwarden', '탑과 박물관 두 곳이 모두 걸어서 닿습니다.', 'The tower and both museums are on foot.'),
      routes=R(('groningen', 'leeuwarden', 'train', 36, None),
               ('amsterdam', 'leeuwarden', 'train', 135, {'n': '아메르스포르트에서 환승|change at Amersfoort'})),
      transit=walk('역에서 구시가까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.', 'The old centre is about a 10-minute walk from the station; walk everywhere.'),
      daytrips=[('groningen', trip('leeuwarden', '기차로 약 40분. 기울어진 올더호버 탑과 프리스 박물관, 도자기 박물관을 봅니다.|About 40 min by train: the leaning Oldehove, the Fries Museum and the ceramics museum.'))]),
    # ——— Overijssel ———
    C(id='zwolle', after='giethoorn', ko='즈볼러', en='Zwolle', native='Zwolle', lat=52.5125, lng=6.0944,
      blurb=['오버레이설주의 주도로, 에이설강 동쪽에 자리합니다. 15세기 성문 사선포르트와 ‘후추통’이라 불리는 성당 탑이 구시가를 지킵니다.',
             'The capital of Overijssel on the east side of the IJssel, its old town marked by the 15th-century Sassenpoort gate and a church tower nicknamed the Pepperpot.'],
      highlights=[
          H('사선포르트', 'Sassenpoort', '1409년 성벽의 일부로 지은 성문으로, 주로 조면암과 응회암을 썼습니다. 네덜란드 100대 문화유산에 들어갑니다.', 'A city-wall gatehouse of 1409, built mostly of trachyte and tuff, and one of the Top 100 Dutch heritage sites.', 'Sassenpoort Zwolle',
            min=15, max=30),
          H('페퍼르뷔스 탑', 'Peperbus', '성모 승천 대성당의 후기 고딕 탑으로, 모양이 후추통을 닮아 이런 별명이 붙었습니다. 높이 75m이고 236계단을 올라 51m 전망대까지 갈 수 있습니다.', 'The late Gothic tower of the Basilica of Our Lady, nicknamed for its pepper-pot shape; 75 m high, with 236 steps up to a gallery at 51 m.', 'Peperbus Zwolle',
            min=30, max=45),
          H('퓐다시 미술관', 'Museum de Fundatie', '중세 말부터 지금까지의 작품을 모은 미술관으로, 보이만스 판뵈닝언 미술관 관장이던 디르크 한네마의 수집품에서 시작했습니다.', 'An art museum with works from the late Middle Ages to the present day, built on the collection of Dirk Hannema, a former director of Museum Boijmans Van Beuningen.', 'Museum de Fundatie Zwolle',
            min=60, max=90),
      ],
      hubs=hubs([A(AMS, '기차로 약 1시간 30분|about 1 hr 30 by train')], ["['Zwolle', '즈볼러역']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='구시가는 일 년 내내 걷기 좋습니다. 즈볼러역에서 기차로 스테인베이크까지 약 25분이라 히트호른과 묶기 좋습니다.|The old town is good all year; Steenwijk, for Giethoorn, is about 25 min away by train.',
      stay=centre('운하로 둘러싼 구시가', 'Inside the canal ring', 'Grote Markt Zwolle', '성문과 탑, 미술관이 모두 걸어서 닿습니다.', 'The gate, the tower and the museum are all on foot.'),
      routes=R(('utrecht', 'zwolle', 'train', 53, None),
               ('zwolle', 'groningen', 'train', 56, None),
               ('zwolle', 'leeuwarden', 'train', 56, None)),
      transit=walk('역에서 구시가까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.', 'The old town is about a 10-minute walk from the station; walk everywhere.')),
    C(id='deventer', after='zwolle', ko='데벤터르', en='Deventer', native='Deventer', lat=52.2512, lng=6.1600,
      blurb=['에이설강 동쪽 기슭의 옛 도시. 브링크 광장의 네덜란드에서 가장 오래된 계량소와 큰 교회, 옛 강변 언덕의 베르흐 구역이 있습니다. 영화 ‘머나먼 다리’를 이곳 에이설 다리에서 찍었습니다.',
             'An old city on the east bank of the IJssel, with the oldest purpose-built weigh house in the Netherlands on the Brink, a great church and the Bergkwartier on an old river dune; A Bridge Too Far was filmed on its IJssel bridge.'],
      highlights=[
          H('레뷔뉘스 교회', 'Lebuïnuskerk', '데벤터르의 중심 교회로, ‘큰 교회’라고도 부릅니다.', 'The main church of Deventer, also called the Great Church.', 'Lebuïnuskerk Deventer',
            min=30, max=45),
          H('데벤터르 계량소', 'De Waag Deventer', '브링크 광장의 계량소로, 처음부터 계량소로 지은 건물로는 네덜란드에서 가장 오래됐습니다.', 'The weigh house on the Brink, the oldest building in the Netherlands built as a weigh house.', 'De Waag Deventer',
            min=20, max=30),
          H('베르흐 구역', 'Bergkwartier', '옛 강변 모래 언덕 위의 동네로, 중세에 세운 성 니콜라스 교회(베르흐 교회)가 있습니다.', 'A neighbourhood on an old river dune, around the medieval St Nicholas or Berg Church.', 'Bergkwartier Deventer',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([A(AMS, '기차로 약 1시간 30분|about 1 hr 30 by train')], ["['Deventer', '데벤터르역']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='구시가는 일 년 내내 걷기 좋습니다.|The old town is good all year.',
      stay=centre('브링크 광장 주변 구시가', 'Old town around the Brink', 'Brink Deventer', '교회와 계량소, 베르흐 구역이 모두 걸어서 닿습니다.', 'The church, the weigh house and the Bergkwartier are all on foot.'),
      routes=R(('amsterdam', 'deventer', 'train', 72, None),
               ('deventer', 'zwolle', 'train', 24, None)),
      transit=walk('역에서 브링크 광장까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.', 'The Brink is about a 10-minute walk from the station; walk everywhere.'),
      daytrips=[('zwolle', trip('deventer', '기차로 약 25분. 브링크 광장의 계량소와 큰 교회, 베르흐 구역을 걷습니다.|About 25 min by train: the weigh house on the Brink, the Great Church and the Bergkwartier.'))]),
    # ——— Gelderland ———
    C(id='arnhem', after='deventer', ko='아른험', en='Arnhem', native='Arnhem', lat=51.9800, lng=5.9111,
      blurb=['라인강 가의 헬데를란트주 주도. 1944년 아른험 전투의 다리와 네덜란드 야외 박물관이 있고, 반 고흐 그림이 많은 크뢸러뮐러 미술관이 가깝습니다.',
             'The capital of Gelderland on the Rhine, with the bridge of the 1944 Battle of Arnhem and the Netherlands Open Air Museum; the Kröller-Müller Museum, rich in Van Gogh, is close by.'],
      highlights=[
          H('네덜란드 야외 박물관', 'Netherlands Open Air Museum', '1912년 세워 1918년 문을 연 국립 야외 박물관으로, 옛 농가와 풍차 등을 옮겨 와 평범한 사람들의 옛 생활을 보여 줍니다.', 'A national open-air museum founded in 1912 and opened in 1918, showing the everyday life of ordinary people in the old Netherlands.', 'Nederlands Openluchtmuseum',
            min=180, max=300, s='https://www.openluchtmuseum.nl/', n='2026년 12월 5일~2027년 1월 10일엔 겨울 프로그램으로 엽니다. 10월 말~12월 초 비수기엔 옛 건물 안에 들어갈 수 없고 트램도 다니지 않습니다.|A winter programme runs from 5 December 2026 to 10 January 2027; in the low season from late October to early December the historic buildings are closed and the tram does not run.', k=K),
          H('존 프로스트 다리', 'John Frost Bridge', '1944년 9월 아른험 전투에서 영국군이 한때 지켜 낸 라인강 다리 자리에 전쟁 뒤 새로 놓은 다리로, 그때 지휘관 존 프로스트의 이름을 땄습니다. 영화 ‘머나먼 다리’의 그 다리입니다.', 'The road bridge over the Rhine built after the war where British troops briefly held the old bridge in the Battle of Arnhem in September 1944, named after their commander John Frost; the bridge of A Bridge Too Far.', 'John Frostbrug',
            min=20, max=30, b='no', n=FREE),
          H('부르허르스 동물원', 'Royal Burgers’ Zoo', '1913년 요한 부르허르스가 세운 45ha 넓이의 동물원으로, 네덜란드에서 가장 큰 동물원 가운데 하나입니다. 해마다 약 100만 명이 찾습니다.', 'A 45-hectare zoo founded by Johan Burgers in 1913, one of the largest in the Netherlands, with about a million visitors a year.', "Burgers' Zoo",
            min=180, max=300),
          H('에어본 박물관 하르턴스테인', 'Airborne Museum Hartenstein', '오스테르베이크의 하르턴스테인 저택에 있는 아른험 전투 박물관입니다. 1944년 영국 제1공수사단 본부가 있던 곳입니다.', 'A museum of the Battle of Arnhem in the Hartenstein villa at Oosterbeek, headquarters of the British 1st Airborne Division in 1944.', 'Airborne Museum Hartenstein', NEAR,
            min=90, max=120, s='https://www.airbornemuseum.nl/', n='매일 10~17시에 열고, 12월 25일과 1월 1일엔 쉽니다.|Open daily 10:00–17:00; closed on 25 December and 1 January.', k=K),
          H('크뢸러뮐러 미술관', 'Kröller-Müller Museum', '호허 펠뤼버 국립공원 안의 국립 미술관이자 조각 정원으로, 1938년 문을 열었습니다. 반 고흐 미술관 다음으로 반 고흐 그림이 많습니다.', 'A national art museum and sculpture garden in the Hoge Veluwe National Park, opened in 1938, with the second-largest collection of Van Gogh paintings after the Van Gogh Museum.', 'Kröller-Müller Museum', NEAR,
            min=180, max=240, c=MON, s='https://www.krollermuller.nl/', n='화~일요일과 공휴일 10~17시에 열고, 1월 1일엔 쉽니다. 국립공원 입장료가 따로 듭니다. 11월 16일~1월 8일엔 스하르스베르헌 입구로 차가 들어갈 수 없습니다(걷거나 자전거는 가능).|Open Tuesday to Sunday and on holidays 10:00–17:00; closed on 1 January. Park admission is extra. From 16 November to 8 January cars cannot use the Schaarsbergen entrance (walkers and cyclists can).', k=K),
      ],
      hubs=hubs([A(AMS, '기차로 약 1시간 10분|about 1 hr 10 by train')], ["['Arnhem Centraal', '아른험 중앙역']"]),
      itinerary={'days': [['', 1], ['', 2, 3]], 'trips': [['오스테르베이크|Oosterbeek', 4], ['크뢸러뮐러|Kröller-Müller', 5]]},
      season='야외 박물관과 국립공원은 봄~가을이 좋습니다. 겨울엔 야외 박물관 운영이 줄어드니 날짜를 확인하세요.|The open-air museum and the national park are best from spring to autumn; check the open-air museum’s reduced winter dates.',
      stay=centre('아른험 중앙역 주변 시내', 'City centre by Arnhem Centraal', 'Arnhem Centraal', '다리와 시내가 걸어서 닿고, 야외 박물관·국립공원 가는 버스가 역에서 떠납니다.', 'The bridge and centre are on foot; buses to the open-air museum and the national park leave from the station.'),
      routes=R(('utrecht', 'arnhem', 'train', 33, None),
               ('deventer', 'arnhem', 'train', 34, None)),
      transit=walk('시내와 다리는 걸어서 다니고, 야외 박물관·동물원·오스테르베이크·국립공원은 역에서 버스로 갑니다.', 'Walk the centre and to the bridge; take buses from the station to the open-air museum, the zoo, Oosterbeek and the national park.'),
      daytrips=[('utrecht', trip('arnhem', '기차로 약 35분. 네덜란드 야외 박물관과 아른험 전투의 다리를 봅니다.|About 35 min by train: the Netherlands Open Air Museum and the bridge of the Battle of Arnhem.'))]),
    C(id='nijmegen', after='arnhem', ko='네이메헌', en='Nijmegen', native='Nijmegen', lat=51.8450, lng=5.8640,
      blurb=['발강 가의 헬데를란트주 최대 도시. 로마 시대부터 도시로 기록된 네덜란드에서 가장 오래된 도시 가운데 하나로, 2005년 2,000주년을 맞았습니다.',
             'The largest city in Gelderland, on the river Waal; one of the oldest cities in the Netherlands and the first recognised as a city in Roman times, it celebrated 2,000 years in 2005.'],
      highlights=[
          H('성 스테번 교회', 'St Stephen’s Church', '13세기에 작은 언덕 훈디스뷔르흐 위에 지은 네이메헌에서 가장 오래되고 큰 교회입니다.', 'The oldest and largest church in Nijmegen, built in the 13th century on a small hill, the Hundisburg.', 'Stevenskerk Nijmegen',
            min=30, max=45),
          H('발크호프 박물관', 'Valkhof Museum', '로마 시대 유물과 미술을 보여 주는 박물관으로, 로마 제국 국경 리메스에 특히 관심을 둡니다. 고쳐 지어 2026년 6월 6일 다시 문을 열었습니다.', 'A museum of archaeology and art, strong on local Roman finds and the Limes, the Roman frontier; it reopened after rebuilding on 6 June 2026.', 'Valkhof Museum',
            min=90, max=120, s='https://valkhofmuseum.nl/', n='2026년 12월 11일~2027년 5월 9일엔 메두사 특별전이 열립니다.|A Medusa exhibition runs from 11 December 2026 to 9 May 2027.', k=K),
          H('발 다리', 'Waalbrug', '발강을 건너는 길이 604m의 아치교로, 244m 아치는 완공 당시 유럽에서 가장 길었습니다.', 'An arch bridge 604 m long over the Waal; its 244 m arch was the longest in Europe when it was built.', 'Waalbrug Nijmegen',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([A(AMS, '기차로 약 1시간 30분|about 1 hr 30 by train'), A(EIN, '에인트호번|Eindhoven')], ["['Nijmegen', '네이메헌역']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='구시가와 강변은 일 년 내내 걷기 좋습니다.|The old town and the riverside are good all year.',
      stay=centre('그로터 마르크트 주변 구시가', 'Old town around the Grote Markt', 'Grote Markt Nijmegen', '교회와 박물관, 강변이 모두 걸어서 닿습니다.', 'The church, the museum and the riverside are all on foot.'),
      routes=R(('arnhem', 'nijmegen', 'train', 12, None),
               ('amsterdam', 'nijmegen', 'train', 83, None)),
      transit=walk('역에서 구시가까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.', 'The old town is about a 10-minute walk from the station; walk everywhere.'),
      daytrips=[('arnhem', trip('nijmegen', '기차로 약 15분. 로마 시대부터 이어진 옛 도시의 교회와 발크호프 박물관, 발 다리를 봅니다.|About 15 min by train: the church, the Valkhof Museum and the Waal bridge in a city going back to Roman times.'))]),
    # ——— Zeeland ———
    C(id='middelburg', after='kinderdijk', ko='미델뷔르흐', en='Middelburg', native='Middelburg', lat=51.4988, lng=3.6136,
      blurb=['남서쪽 끝 제일란트주의 주도. 옛 수도원과 후기 고딕 시청이 남은 구시가가 있고, 북해를 막는 델타 공사의 방조제가 가깝습니다.',
             'The capital of Zeeland in the far south-west, with an old abbey and a late Gothic town hall in its old town, close to the sea barriers of the Delta Works.'],
      highlights=[
          H('미델뷔르흐 수도원', 'Middelburg Abbey', '옛 성모 수도원으로, 1812년부터 주 의회가, 1972년부터 제일란트 박물관이 쓰고 있습니다. 수도원 탑 ‘랑어 얀’이 있습니다.', 'The former Abbey of Our Lady, home to the provincial government since 1812 and to the Zeeuws Museum since 1972, with its abbey tower, the Lange Jan.', 'Abdij Middelburg',
            min=30, max=45, b='no'),
          H('제일란트 박물관', 'Zeeuws Museum', '1972년부터 수도원 광장의 옛 수도원 건물에 있는 제일란트주 박물관입니다.', 'The museum of the province of Zeeland, in the old abbey on the Abdijplein since 1972.', 'Zeeuws Museum',
            min=60, max=90, s='https://www.zeeuwsmuseum.nl/', n='11~17시에 엽니다.|Open 11:00–17:00.', k=K),
          H('미델뷔르흐 시청', 'Middelburg Town Hall', '마르크트 광장의 후기 고딕 시청으로, 메헬런 출신 켈더만스 집안이 여러 대에 걸쳐 1452~1520년에 지었습니다.', 'The late Gothic town hall on the Markt, built in 1452–1520 by several generations of the Keldermans family of architects from Mechelen.', 'Stadhuis Middelburg',
            min=15, max=30),
          H('오스테르스헬더 방조제', 'Oosterscheldekering', '1953년 북해 대홍수 뒤 지은 델타 공사 가운데 가장 큰 방조제로, 중간의 작업섬 닐체 얀스에 델타 공사 전시관이 있습니다.', 'The largest of the Delta Works, built after the North Sea flood of 1953; the works island of Neeltje Jans halfway along has an exhibition on the Delta Works.', 'Neeltje Jans', NEAR,
            min=90, max=180),
      ],
      hubs=hubs([A(RTM, '로테르담|Rotterdam'), A(AMS, '기차로 약 2시간 30분|about 2 hr 30 by train')], ["['Middelburg', '미델뷔르흐역']"]),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['오스테르스헬더 방조제|Oosterscheldekering', 4]]},
      season='구시가는 일 년 내내 걷기 좋고, 바닷가와 방조제는 바람이 약한 여름이 좋습니다.|The old town is good all year; the coast and the barrier are best in calmer summer weather.',
      stay=centre('구시가', 'Old town', 'Markt Middelburg', '수도원과 박물관, 시청이 모두 걸어서 닿습니다.', 'The abbey, the museum and the town hall are all on foot.'),
      routes=R(('rotterdam', 'middelburg', 'train', 83, None)),
      transit=walk('역에서 구시가까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다. 방조제는 버스로 갑니다.', 'The old town is about a 10-minute walk from the station; walk everywhere and take a bus to the barrier.')),
    # ——— North Brabant ———
    C(id='den-bosch', after='middelburg', ko='스헤르토헨보스', en="'s-Hertogenbosch", native="'s-Hertogenbosch", lat=51.6886, lng=5.3047,
      blurb=['북브라반트주의 주도로, 흔히 ‘덴보스’라 부릅니다. 화가 히에로니무스 보스가 태어난 도시로, 브라반트 고딕의 대성당과 구시가 사이를 흐르는 물길이 있습니다.',
             'The capital of North Brabant, usually called Den Bosch: the birthplace of the painter Hieronymus Bosch, with a Brabantine Gothic cathedral and waterways winding through the old town.'],
      highlights=[
          H('성 요한 대성당', 'St John’s Cathedral', '14세기 말~16세기 초에 지은 대성당으로, 브라반트 고딕의 걸작으로 꼽힙니다. 오랜 공사 기간에도 한 양식을 지켜 실내가 조화롭습니다.', 'A cathedral built from the late 14th to the early 16th century, seen as a high point of Brabantine Gothic; one style was kept throughout, giving a harmonious interior.', 'Sint-Janskathedraal',
            min=45, max=60),
          H('빈넨디저 물길', 'Binnendieze', '구시가 안을 흐르는 여러 물길을 통틀어 부르는 이름으로, 배를 타고 둘러보는 관광 명소입니다.', 'The collective name for the streams running through the old town, a tourist attraction toured by boat.', 'Binnendieze',
            min=50, max=60),
          H('북브라반트 박물관', 'Het Noordbrabants Museum', '스헤르토헨보스의 미술관입니다.', 'An art museum in ’s-Hertogenbosch.', 'Het Noordbrabants Museum',
            min=90, max=120, c=MON, s='https://www.hetnoordbrabantsmuseum.nl/', n='화~일요일 11~17시에 열고 월요일은 쉽니다.|Open Tuesday to Sunday 11:00–17:00; closed on Mondays.', k=K),
          H('히에로니무스 보스 아트 센터', 'Jheronimus Bosch Art Center', '옛 성 야고보 교회에 2007년 문을 연 전시관으로, 이 도시에서 태어난 보스의 삶과 작품을 실물 크기 사진 복제화로 보여 줍니다.', 'An exhibition opened in 2007 in the former St James’s Church on the life and work of Bosch, born in the city, shown through framed photographic replicas.', 'Jheronimus Bosch Art Center',
            min=60, max=90, c=MON, s='https://jheronimusbosch-artcenter.nl/', n='3·11·12월엔 화~일요일 12~17시, 4~10월엔 화~일요일 11~17시 30분에 엽니다. 월요일은 쉽니다.|Open Tuesday to Sunday, 12:00–17:00 in March, November and December and 11:00–17:30 from April to October; closed on Mondays.', k=K),
      ],
      hubs=hubs([A(EIN, '에인트호번|Eindhoven'), A(AMS, '기차로 약 1시간 15분|about 1 hr 15 by train')], ["[\"'s-Hertogenbosch\", '스헤르토헨보스역']"]),
      itinerary={'days': [['', 1, 2, 4, 3]]},
      season='빈넨디저 배는 계절에 따라 운행이 달라지니 미리 확인하세요.|Binnendieze boat times change with the season, so check ahead.',
      stay=centre('마르크트 광장 주변 구시가', 'Old town around the Markt', "Markt 's-Hertogenbosch", '대성당과 박물관, 물길 배 타는 곳이 모두 걸어서 닿습니다.', 'The cathedral, the museums and the boat landings are all on foot.'),
      routes=R(('utrecht', 'den-bosch', 'train', 28, None),
               ('amsterdam', 'den-bosch', 'train', 58, None)),
      transit=walk('역에서 마르크트 광장까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.', 'The Markt is about a 10-minute walk from the station; walk everywhere.'),
      daytrips=[('utrecht', trip('den-bosch', '기차로 약 30분. 브라반트 고딕 대성당과 히에로니무스 보스 아트 센터, 빈넨디저 물길을 봅니다.|About 30 min by train: the Brabantine Gothic cathedral, the Jheronimus Bosch Art Center and the Binnendieze.'))]),
    C(id='eindhoven', after='den-bosch', ko='에인트호번', en='Eindhoven', native='Eindhoven', lat=51.4381, lng=5.4752,
      blurb=['필립스가 시작된 북브라반트의 디자인·기술 도시. 유럽 최초의 공공 현대 미술관 가운데 하나인 판아버 미술관과 옛 필립스 공장 지구가 있습니다.',
             'The North Brabant city of design and technology where Philips began, with the Van Abbemuseum, one of Europe’s first public museums of contemporary art, and a former Philips factory district.'],
      highlights=[
          H('판아버 미술관', 'Van Abbemuseum', '유럽에서 처음 생긴 공공 현대 미술관 가운데 하나로, 3,400점 넘는 소장품 가운데 엘 리시츠키 회화는 세계에서 손꼽히는 규모입니다. 피카소·샤갈 작품도 있습니다.', 'One of Europe’s first public museums of contemporary art, with more than 3,400 works, among them one of the world’s largest collections of El Lissitzky paintings, and Picasso and Chagall.', 'Van Abbemuseum',
            min=90, max=120, c=MON, s='https://vanabbemuseum.nl/', n='화~일요일 11~17시에 열고 월요일은 쉽니다.|Open Tuesday to Sunday 11:00–17:00; closed on Mondays.', k=K),
          H('필립스 박물관', 'Philips Museum', '필립스의 첫 전구 공장 건물에서 회사의 역사를 보여 주는 박물관입니다.', 'A museum of the history of Philips in the company’s first light-bulb factory.', 'Philips Museum Eindhoven',
            min=60, max=90),
          H('스트레이프 S', 'Strijp-S', '필립스가 쓰던 옛 공업 지구로, 2000년부터 옛 공장 건물에 창작 기업과 집이 들어섰습니다.', 'A former Philips industrial park where creative companies and homes have moved into the old factory buildings since 2000.', 'Strijp-S',
            min=45, max=90, b='no', n=FREE),
      ],
      hubs=hubs([A(EIN, '버스로 시내 연결|bus to the centre'), A(AMS, '기차로 약 1시간 30분|about 1 hr 30 by train')], ["['Eindhoven Centraal', '에인트호번 중앙역']", "['Eindhoven Strijp-S', '에인트호번 스트레이프 S역', '스트레이프 S|Strijp-S']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='해마다 10월 말 더치 디자인 위크가 열려 디자인을 좋아하면 그때가 좋습니다.|Design lovers time visits for Dutch Design Week in late October.',
      stay=centre('중앙역 남쪽 시내', 'City centre south of the station', 'Eindhoven Centraal', '필립스 박물관과 미술관이 걸어서 닿고, 스트레이프 S는 기차 한 정거장입니다.', 'The Philips Museum and the Van Abbemuseum are on foot; Strijp-S is one stop by train.'),
      routes=R(('den-bosch', 'eindhoven', 'train', 20, None),
               ('amsterdam', 'eindhoven', 'train', 81, None),
               ('eindhoven', 'maastricht', 'train', 63, None)),
      transit=walk('시내는 걸어서 다니고, 스트레이프 S는 기차나 버스로 갑니다.', 'Walk the centre; reach Strijp-S by train or bus.')),
    # ——— Limburg ———
    C(id='valkenburg', after='maastricht', ko='발켄뷔르흐', en='Valkenburg aan de Geul', native='Valkenburg aan de Geul', lat=50.8650, lng=5.8311,
      blurb=['남림뷔르흐 언덕 사이 횔강 가의 작은 도시. 네덜란드에서 유일한 언덕 위 성의 폐허와 이회토를 캐던 동굴들이 있습니다.',
             'A small town on the river Geul in the hills of South Limburg, with the only hilltop castle in the Netherlands, now a ruin, and caves left by marl quarrying.'],
      highlights=[
          H('발켄뷔르흐 성', 'Valkenburg Castle', '헤인스베르흐 언덕 위의 성으로, 네덜란드에서 드문 언덕 위 성입니다. 1672년 부서졌지만 다 헐리지 않고 폐허로 남았고, 아래에 탈출 통로와 채석 동굴이 있습니다.', 'A castle on the Heunsberg, rare in the Netherlands for standing on a hill; wrecked in 1672 but never fully pulled down, with escape tunnels and a quarry cave beneath.', 'Kasteelruïne Valkenburg',
            min=45, max=60),
          H('헤메인터 동굴', 'Gemeentegrot', '1950년대까지 이회토를 캐던 채석장 동굴로, 로마 시대에도 이미 이회토를 캤습니다.', 'A marl quarry worked until the 1950s, already mined in Roman times.', 'Gemeentegrot Valkenburg',
            min=60, max=75, s='https://gemeentegrot.nl/', n='크리스마스 마켓이 열리는 동안엔 1월 10일까지 일반 투어가 없습니다(15명 이상 단체만).|While the Christmas market is on, there are no regular tours until 10 January (groups of 15 or more only).', k=K),
          H('플뤼벨런 동굴', 'Fluweelengrot', '이회토를 캐면서 생긴 통로들로, 안내 투어로 둘러볼 수 있습니다.', 'A network of passages left by marl quarrying, open on guided tours.', 'Fluweelengrot',
            min=60, max=75),
      ],
      hubs=hubs([A(MST, '운항편 적음|few flights')], ["['Valkenburg', '발켄뷔르흐역']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='11월 중순~1월 초엔 동굴 안에서 크리스마스 마켓이 열려 붐빕니다.|From mid-November to early January Christmas markets are held inside the caves and the town is busy.',
      stay=centre('그로테 거리 주변 시내', 'Town centre', 'Grotestraat Valkenburg', '성과 동굴이 모두 걸어서 닿습니다.', 'The castle and the caves are all on foot.'),
      routes=R(('maastricht', 'valkenburg', 'train', 11, None)),
      transit=walk('작은 도시라 걸어서 다닙니다. 역에서 시내까지 걸어서 약 10분입니다.', 'A small town to walk; the centre is about 10 min on foot from the station.'),
      daytrips=[('maastricht', trip('valkenburg', '기차로 약 10분. 언덕 위 성의 폐허와 이회토 동굴을 봅니다.|About 10 min by train: the hilltop castle ruin and the marl caves.'))]),
]

GROUPS = """    cityGroups: [
      { title: { ko: '노르트홀란트', en: 'North Holland' }, cityIds: ['amsterdam', 'haarlem', 'zaandam', 'volendam', 'alkmaar', 'hoorn', 'enkhuizen', 'texel'] },
      { title: { ko: '흐로닝언주', en: 'Groningen' }, cityIds: ['groningen'] },
      { title: { ko: '프리슬란트', en: 'Friesland' }, cityIds: ['leeuwarden'] },
      { title: { ko: '오버레이설', en: 'Overijssel' }, cityIds: ['giethoorn', 'zwolle', 'deventer'] },
      { title: { ko: '헬데를란트', en: 'Gelderland' }, cityIds: ['arnhem', 'nijmegen'] },
      { title: { ko: '위트레흐트주', en: 'Utrecht' }, cityIds: ['utrecht'] },
      { title: { ko: '자위트홀란트', en: 'South Holland' }, cityIds: ['rotterdam', 'the-hague', 'delft', 'leiden', 'gouda', 'dordrecht', 'kinderdijk'] },
      { title: { ko: '제일란트', en: 'Zeeland' }, cityIds: ['middelburg'] },
      { title: { ko: '노르트브라반트', en: 'North Brabant' }, cityIds: ['den-bosch', 'eindhoven'] },
      { title: { ko: '림뷔르흐', en: 'Limburg' }, cityIds: ['maastricht', 'valkenburg'] },
    ],
"""


def fix_groups():
    s = rd('countries.ts')
    i = s.index("    id: 'nl',")
    a = s.index('    cityGroups: [\n', i)
    b = s.index('    ],\n', a) + len('    ],\n')
    assert "'texel'] }," in s[a:b] and 'maastricht' in s[a:b]
    wr('countries.ts', s[:a] + GROUPS + s[b:])


def fix_itineraries():
    s = rd('itinerary-central.ts')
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
    fix_groups()
    fix_itineraries()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
