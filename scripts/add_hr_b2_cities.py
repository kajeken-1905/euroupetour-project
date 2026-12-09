#!/usr/bin/env python3
"""Croatia batch 2 (2026-12-09, user decision): twelve towns — Čakovec, Koprivnica, Sisak, Slavonski Brod, Požega, Đakovo,
Knin, Sinj, Imotski, Metković, Crikvenica and Cres. Five sit in counties new to the app (Međimurje, Koprivnica-Križevci,
Sisak-Moslavina, Brod-Posavina, Požega-Slavonia); their groups are added in the official county order (ISO 3166-2:HR),
the City of Zagreb staying first.

Sources: English Wikipedia for facts; opening hours not confirmed on official sites are marked to check locally. Travel
times are the usual train, bus and ferry times of the regional operators. Run once."""
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import centre
from add_hr_b1_cities import C, R, hubs, walk, ZAG, SPU, DBV, RJK, ZAD, OSI, FREE, CHECK, K, SK, SD, DN, PG, VS

OS = '오시예크바라냐'
NEWG = 'NEWGROUP'

CITIES = [
    # ——— Sisak-Moslavina (new group) ———
    C(id='sisak', after='krapina', group_title=None, ko='시사크', en='Sisak', native='Sisak', lat=45.4872, lng=16.3761,
      blurb=['쿠파강과 사바강이 만나는 곳의 도시. 로마 시대 시스키아에서 시작했고, 1593년 오스만 군대를 막아 낸 세모꼴 요새가 강가에 남아 있습니다. 근처 론스코폴레 습지는 황새 마을로 유명합니다.',
             'A town where the Kupa meets the Sava, founded as Roman Siscia; the triangular fortress where an Ottoman army was beaten in 1593 still stands on the riverbank, and the nearby Lonjsko Polje wetlands are known for their stork villages.'],
      highlights=[
          H('시사크 요새', 'Sisak Fortress', '쿠파강 가에 선 16세기 세모꼴 요새로, 1593년 시사크 전투에서 오스만 군대를 막아 냈습니다.', 'A triangular 16th-century fortress on the Kupa, where an Ottoman army was defeated at the Battle of Sisak in 1593.', 'Stari grad Sisak',
            min=30, max=45, n=CHECK),
          H('시사크 시립 박물관', 'Sisak Town Museum', '로마 도시 시스키아의 유물과 시사크의 역사를 보여 주는 박물관입니다.', 'A museum of finds from Roman Siscia and the history of Sisak.', 'Gradski muzej Sisak',
            min=45, max=60, c='mon', n=CHECK),
          H('치고치 황새 마을', 'Čigoć stork village', '론스코폴레 자연공원 안의 마을로, 지붕마다 황새 둥지가 있어 ‘유럽 황새 마을’로 뽑혔습니다. 목조 전통 가옥이 늘어서 있습니다.', 'A village in Lonjsko Polje Nature Park with a stork’s nest on nearly every roof, named a European Stork Village, lined with traditional wooden houses.', 'Čigoć',
            min=90, max=120, b='no', n='황새는 봄~여름(4~8월)에 머뭅니다. 시사크에서 차로 약 30분입니다.|The storks stay from spring to summer (April–August); about 30 min by car from Sisak.'),
      ],
      hubs=hubs([ZAG], ["['Autobusni kolodvor Sisak', '시사크 버스터미널']"], rail=["['Sisak', '시사크역']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['치고치 황새 마을|Čigoć', 3]]},
      season='치고치의 황새는 4~8월에 볼 수 있습니다.|The storks of Čigoć can be seen April–August.',
      stay=village('자그레브', 'Zagreb', 'Zagreb', '기차로 약 1시간입니다.', 'About 1 hr by train.', '시사크', 'Sisak'),
      routes=R(('zagreb', 'sisak', 'train', 60, None)),
      transit=walk('시내와 요새는 걸어서 다닙니다. 치고치는 차가 편합니다.', 'Walk the town and the fortress; Čigoć is easiest by car.', ('walk', 'bus', 'train')),
      daytrips=[('zagreb', trip('sisak', '기차로 약 1시간. 강가의 세모꼴 요새를 보고, 봄~여름엔 치고치 황새 마을까지 갑니다.|About 1 hr by train: the triangular river fortress, and from spring to summer the stork village of Čigoć.'))]),
    # ——— Koprivnica-Križevci (new group) ———
    C(id='koprivnica', after='varazdin', group_title=None, ko='코프리브니차', en='Koprivnica', native='Koprivnica', lat=46.1628, lng=16.8275,
      blurb=['드라바강 가까운 포드라비나 지방의 중심 도시. 근처 흘레비네 마을은 농부 화가들이 유리 뒷면에 그린 ‘흘레비네 화파’ 나이브 아트의 고향입니다.',
             'The main town of the Podravina region near the Drava; the nearby village of Hlebine is the home of the Hlebine School of naïve art, painted by farmers on the back of glass.'],
      highlights=[
          H('즈린스키 광장', 'Zrinski Square', '바로크 건물과 카페가 둘러싼 코프리브니차의 중앙 광장입니다.', 'Koprivnica’s main square, ringed by Baroque buildings and cafés.', 'Zrinski trg Koprivnica',
            min=20, max=30, b='no', n=FREE),
          H('코프리브니차 시립 박물관', 'Koprivnica Town Museum', '포드라비나 지방의 역사와 민속, 나이브 아트 소장품을 보여 주는 박물관입니다.', 'A museum of Podravina history and folk life, with a collection of naïve art.', 'Muzej grada Koprivnice',
            min=45, max=60, n=CHECK),
          H('흘레비네 나이브 아트 갤러리', 'Gallery of Naïve Art, Hlebine', '1930년대 농부 화가들이 시작한 흘레비네 화파의 유리화와 유화를 모은 갤러리입니다.', 'A gallery of glass paintings and oils by the Hlebine School, begun by farmer-painters in the 1930s.', 'Galerija naivne umjetnosti Hlebine',
            min=45, max=60, n='코프리브니차에서 차로 약 15분입니다. 운영 시간은 현지에서 확인하세요.|About 15 min by car from Koprivnica; check hours locally.'),
      ],
      hubs=hubs([ZAG], ["['Autobusni kolodvor Koprivnica', '코프리브니차 버스터미널']"], rail=["['Koprivnica', '코프리브니차역']"]),
      itinerary={'days': [['', 1, 2], ['', 3]]},
      season='일 년 내내 다닐 수 있습니다. 흘레비네 갤러리는 미리 운영 시간을 확인하세요.|Fine all year; check the Hlebine gallery’s hours ahead.',
      stay=centre('시내 중심', 'Town centre', 'Zrinski trg Koprivnica', '광장과 박물관, 역이 모두 걸어서 닿습니다.', 'The square, the museum and the station are all on foot.'),
      routes=R(('zagreb', 'koprivnica', 'train', 75, None), ('varazdin', 'koprivnica', 'train', 60, None)),
      transit=walk('시내는 걸어서 다니고, 흘레비네는 차가 편합니다.', 'Walk the town; Hlebine is easiest by car.', ('walk', 'bus', 'train')),
      daytrips=[('zagreb', trip('koprivnica', '기차로 약 1시간 15분. 포드라비나의 중심 도시와 흘레비네 나이브 아트를 봅니다.|About 1 hr 15 by train: the Podravina town and Hlebine’s naïve art.'))]),
    # ——— Požega-Slavonia (new group) ———
    C(id='pozega', after='plitvice', group_title=None, ko='포제가', en='Požega', native='Požega', lat=45.3403, lng=17.6853,
      blurb=['슬라보니아 산들로 둘러싸인 ‘황금 계곡’의 옛 도시. 바로크 삼위일체 광장이 아름답고, 근처 쿠트예보는 13세기 수도원 와인 저장고로 이름난 와인 산지입니다.',
             'An old town in the “Golden Valley” ringed by the Slavonian hills, with a beautiful Baroque Holy Trinity Square; nearby Kutjevo is a wine area famous for its 13th-century monastic cellar.'],
      highlights=[
          H('성 삼위일체 광장', 'Holy Trinity Square', '1749년 흑사병이 끝난 것을 기념한 삼위일체 기둥이 서 있는 바로크 광장입니다.', 'A Baroque square around a Holy Trinity column put up in 1749 when the plague ended.', 'Trg Svetog Trojstva Požega',
            min=20, max=30, b='no', n=FREE),
          H('포제가 대성당', 'Požega Cathedral', '18세기 말에 지은 아빌라의 성 테레사 대성당으로, 크로아티아 화가들의 벽화가 있습니다.', 'The late-18th-century Cathedral of St Teresa of Ávila, with murals by Croatian painters.', 'Katedrala sv. Terezije Avilske Požega',
            min=15, max=20, b='no'),
          H('쿠트예보 와인 저장고', 'Kutjevo wine cellar', '1232년 시토회 수도원이 만든 와인 저장고로, 지금도 와인을 숙성하고 시음을 합니다.', 'A wine cellar founded by Cistercian monks in 1232, still ageing wine and offering tastings.', 'Kutjevo d.d. stari podrum',
            min=60, max=90, b='rec', n='포제가에서 차로 약 25분입니다.|About 25 min by car from Požega.'),
      ],
      hubs=hubs([OSI, ZAG], ["['Autobusni kolodvor Požega', '포제가 버스터미널']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['쿠트예보|Kutjevo', 3]]},
      season='9~10월 포도 수확 철이 좋습니다.|Best in the September–October grape harvest.',
      stay=centre('시내 중심', 'Town centre', 'Trg Svetog Trojstva Požega', '광장과 대성당이 모두 걸어서 닿습니다.', 'The square and the cathedral are both on foot.'),
      routes=R(('zagreb', 'pozega', 'bus', 150, None), ('slavonski-brod', 'pozega', 'bus', 60, None)),
      transit=walk('시내는 걸어서 다니고, 쿠트예보는 차가 편합니다.', 'Walk the town; Kutjevo is easiest by car.'),
      daytrips=[]),
    # ——— Brod-Posavina (new group) ———
    C(id='slavonski-brod', after='pozega', group_title=None, ko='슬라본스키브로드', en='Slavonski Brod', native='Slavonski Brod', lat=45.1603, lng=18.0156,
      blurb=['사바강 건너 보스니아를 마주한 슬라보니아의 도시. 18세기 오스트리아가 쌓은 거대한 별 모양 요새가 남아 있고, 동화 작가 이바나 브를리치마주라니치가 살았던 곳입니다.',
             'A Slavonian town facing Bosnia across the Sava, with a huge star-shaped fortress built by the Austrians in the 18th century; the children’s author Ivana Brlić-Mažuranić lived here.'],
      highlights=[
          H('브로드 요새', 'Brod Fortress', '18세기 오스만 국경을 지키려고 쌓은 별 모양 요새로, 크로아티아에서 손꼽히게 큰 바로크 요새입니다. 안에 미술관과 박물관이 있습니다.', 'A star-shaped fortress built in the 18th century to guard the Ottoman border, one of the largest Baroque forts in Croatia, with galleries and a museum inside.', 'Tvrđava Brod',
            min=60, max=90, n=CHECK),
          H('프란치스코회 수도원', 'Franciscan monastery', '18세기에 지은 바로크 수도원과 성 삼위일체 성당으로, 회랑이 아름답습니다.', 'An 18th-century Baroque friary and Holy Trinity church with a fine cloister.', 'Franjevački samostan Slavonski Brod',
            min=20, max=30, b='no'),
          H('이바나 브를리치마주라니치 광장', 'Ivana Brlić-Mažuranić Square', '시내 중심 광장으로, 작가의 동상과 옛 집이 있습니다. 사바강 산책로로 이어집니다.', 'The main square, with a statue of the author and her old house, leading down to the Sava promenade.', 'Trg Ivane Brlić-Mažuranić Slavonski Brod',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([OSI, ZAG], ["['Autobusni kolodvor Slavonski Brod', '슬라본스키브로드 버스터미널']"], rail=["['Slavonski Brod', '슬라본스키브로드역']"]),
      itinerary={'days': [['', 3, 1, 2]]},
      season='일 년 내내 다닐 수 있습니다.|Fine all year.',
      stay=centre('시내 중심', 'Town centre', 'Trg Ivane Brlić-Mažuranić Slavonski Brod', '요새와 광장, 강변이 모두 걸어서 닿습니다.', 'The fortress, the square and the riverside are all on foot.'),
      routes=R(('zagreb', 'slavonski-brod', 'train', 150, None), ('osijek', 'slavonski-brod', 'bus', 90, None)),
      transit=walk('시내와 요새는 걸어서 다닙니다.', 'Walk the town and the fortress.', ('walk', 'bus', 'train')),
      daytrips=[('slavonski-brod', trip('pozega', '버스로 약 1시간. 바로크 광장과 쿠트예보 와인 산지를 봅니다.|About 1 hr by bus: the Baroque square and the Kutjevo wine area.'))]),
    # ——— Osijek-Baranja ———
    C(id='djakovo', after='osijek', group_title=OS, ko='자코보', en='Đakovo', native='Đakovo', lat=45.3100, lng=18.4100,
      blurb=['슬라보니아 평원의 주교 도시. 19세기 슈트로스마예르 주교가 지은 붉은 벽돌 대성당이 평원 멀리서도 보이고, 1506년부터 이어 온 리피자너 국립 종마장이 있습니다.',
             'A bishop’s town on the Slavonian plain, whose red-brick cathedral, built by Bishop Strossmayer in the 19th century, can be seen far across the fields; it also has a state Lipizzaner stud dating back to 1506.'],
      highlights=[
          H('자코보 대성당', 'Đakovo Cathedral', '1866~1882년에 지은 성 베드로 대성당으로, 높이 84m의 두 탑과 성경 이야기 벽화가 있습니다.', 'St Peter’s Cathedral, built 1866–1882, with two 84 m towers and murals of Bible stories.', 'Katedrala sv. Petra Đakovo',
            min=30, max=45, b='no'),
          H('자코보 국립 종마장', 'Đakovo State Stud', '1506년 기록이 남은 리피자너 종마장으로, 시내 마구간에서 말을 보고 근처 이반다르 목장에서 말들이 뛰노는 모습을 봅니다.', 'A Lipizzaner stud recorded since 1506; see the horses in the town stables and running free at the nearby Ivandvor farm.', 'Državna ergela Đakovo',
            min=45, max=60, n=CHECK),
          H('슈트로스마예르 박물관', 'Strossmayer Museum', '대성당을 지은 슈트로스마예르 주교의 삶과 자코보의 역사를 보여 주는 박물관입니다.', 'A museum of Bishop Strossmayer, who built the cathedral, and of Đakovo’s history.', 'Spomen-muzej biskupa Josipa Jurja Strossmayera',
            min=30, max=45, n=CHECK),
      ],
      hubs=hubs([OSI, ZAG], ["['Autobusni kolodvor Đakovo', '자코보 버스터미널']"], rail=["['Đakovo', '자코보역']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='7월 초에 민속 축제 ‘자코보 자수’가 열립니다.|The Đakovo Embroidery folk festival is held in early July.',
      stay=village('오시예크', 'Osijek', 'Osijek', '버스나 기차로 약 45분입니다.', 'About 45 min by bus or train.', '자코보', 'Đakovo'),
      routes=R(('osijek', 'djakovo', 'bus', 45, None)),
      transit=walk('대성당과 종마장은 걸어서 다닙니다.', 'Walk between the cathedral and the stud.', ('walk', 'bus', 'train')),
      daytrips=[('osijek', trip('djakovo', '버스로 약 45분. 붉은 벽돌 대성당과 리피자너 종마장을 봅니다.|About 45 min by bus: the red-brick cathedral and the Lipizzaner stud.'))]),
    # ——— Šibenik-Knin ———
    C(id='knin', after='primosten', group_title=SK, ko='크닌', en='Knin', native='Knin', lat=44.0406, lng=16.1997,
      blurb=['크르카강 상류 스피치산 위에 거대한 요새가 선 도시. 중세 크로아티아 왕국의 수도였고, 근처에 크르카강 수원과 폭포가 있습니다.',
             'A town under a huge fortress on Spas hill near the source of the Krka; it was a capital of the medieval Croatian kingdom, and the Krka spring and waterfalls are close by.'],
      highlights=[
          H('크닌 요새', 'Knin Fortress', '언덕 위로 길게 이어진 크로아티아 최대급 요새로, 중세 왕국 시대부터 여러 번 고쳐 쌓았습니다. 안에 크닌 박물관이 있습니다.', 'One of the largest fortresses in Croatia, stretching along the hilltop and rebuilt many times since the medieval kingdom, with the Knin Museum inside.', 'Kninska tvrđava',
            min=60, max=90, n=CHECK),
          H('크르카 수원과 크르치치 폭포', 'Krka spring & Krčić waterfall', '크르카강이 시작되는 샘으로, 겨울~봄엔 바로 위 크르치치 개울이 20m 폭포가 되어 떨어집니다.', 'The spring where the Krka begins; in winter and spring the Krčić stream above it falls 20 m as a waterfall.', 'Izvor Krke',
            min=45, max=60, b='no', n='폭포는 비가 많은 겨울~봄에만 물이 흐릅니다.|The waterfall flows only in the wetter months, winter to spring.'),
      ],
      hubs=hubs([SPU, ZAD], ["['Autobusni kolodvor Knin', '크닌 버스터미널']"], rail=["['Knin', '크닌역']"]),
      itinerary={'days': [['', 1, 2]]},
      season='크르치치 폭포는 겨울~봄에 물이 흐릅니다. 8월 5일은 ‘폭풍 작전’ 기념일로 붐빕니다.|The Krčić falls run in winter and spring; 5 August, Victory Day, brings crowds.',
      stay=village('시베니크', 'Šibenik', 'Šibenik', '버스로 약 1시간입니다.', 'About 1 hr by bus.', '크닌', 'Knin'),
      routes=R(('sibenik', 'knin', 'bus', 60, None), ('split', 'knin', 'bus', 120, None), ('zagreb', 'knin', 'train', 240, None)),
      transit=walk('시내는 걸어서 다니고, 요새까지는 오르막입니다.', 'Walk the town; the fortress is uphill.', ('walk', 'bus', 'train')),
      daytrips=[('sibenik', trip('knin', '버스로 약 1시간. 언덕 위의 거대한 요새와 크르카강 수원을 봅니다.|About 1 hr by bus: the huge hilltop fortress and the source of the Krka.'))]),
    # ——— Split-Dalmatia ———
    C(id='sinj', after='omis', group_title=SD, ko='시니', en='Sinj', native='Sinj', lat=43.7036, lng=16.6394,
      blurb=['스플리트 내륙 체티나 들판의 도시. 1715년 오스만 군대를 물리친 것을 기념해 해마다 8월 기사들이 말을 달려 고리를 창으로 찌르는 ‘시니 알카’가 열리며, 유네스코 무형유산입니다.',
             'A town on the Cetina plain inland from Split; every August its knights gallop to spear a ring in the Sinjska Alka, held since a 1715 victory over the Ottomans and inscribed by UNESCO as intangible heritage.'],
      highlights=[
          H('시니 알카 박물관', 'Museum of the Sinjska Alka', '300년 넘게 이어 온 기마 대회 알카의 의상과 무기, 역사를 보여 주는 박물관입니다.', 'A museum of the costumes, weapons and history of the Alka tournament, held for over 300 years.', 'Muzej Sinjske alke',
            min=45, max=60, n=CHECK),
          H('시니 성모 성지', 'Shrine of Our Lady of Sinj', '1715년 승리를 성모의 기적으로 여기는 순례 성당으로, 성모 그림이 모셔져 있습니다.', 'A pilgrimage church honouring the Virgin, credited with the 1715 victory, home to her revered painting.', 'Svetište Čudotvorne Gospe Sinjske',
            min=20, max=30, b='no'),
          H('카미차크 요새', 'Kamičak Fortress', '시내 위 언덕의 18세기 요새로, 체티나 들판이 내려다보입니다.', 'An 18th-century fort on the hill above town, looking over the Cetina plain.', 'Tvrđava Kamičak Sinj',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([SPU], ["['Autobusni kolodvor Sinj', '시니 버스터미널']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='알카는 해마다 8월 첫째 주 무렵에 열립니다.|The Alka is held around the first week of August each year.',
      stay=village('스플리트', 'Split', 'Split', '버스로 약 45분입니다.', 'About 45 min by bus.', '시니', 'Sinj'),
      routes=R(('split', 'sinj', 'bus', 45, None)),
      transit=walk('시내는 걸어서 다닙니다.', 'Walk the town.'),
      daytrips=[('split', trip('sinj', '버스로 약 45분. 기마 대회 알카의 박물관과 성모 성지를 봅니다.|About 45 min by bus: the Alka tournament museum and the shrine of Our Lady.'))]),
    C(id='imotski', after='makarska', group_title=SD, ko='이모츠키', en='Imotski', native='Imotski', lat=43.4456, lng=17.2156,
      blurb=['헤르체고비나 국경 가까운 내륙 도시. 석회암 땅이 무너져 생긴 깊은 싱크홀 호수 두 곳, 붉은 호수와 푸른 호수가 시내 바로 옆에 있습니다.',
             'An inland town near the Herzegovina border with two lakes in deep limestone sinkholes, the Red Lake and the Blue Lake, right beside the town.'],
      highlights=[
          H('푸른 호수', 'Blue Lake', '시내 바로 아래의 싱크홀 호수로, 여름엔 물이 줄어 바닥까지 걸어 내려가 수영을 하기도 합니다.', 'A sinkhole lake just below the town; in summer the water drops and people walk down to swim.', 'Modro jezero Imotski',
            min=45, max=90, b='no', n=FREE),
          H('붉은 호수', 'Red Lake', '깊이 500m가 넘는 싱크홀 속 호수로, 붉은 절벽에 둘러싸여 있습니다. 위에서 내려다봅니다.', 'A lake in a sinkhole over 500 m deep, ringed by red cliffs and seen from the rim.', 'Crveno jezero Imotski',
            min=30, max=45, b='no', n=FREE),
          H('토파나 요새', 'Topana Fortress', '푸른 호수 위 절벽에 선 옛 요새 터로, 호수와 시내가 내려다보입니다.', 'The remains of a fort on the cliff above the Blue Lake, looking over the lake and the town.', 'Topana Imotski',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([SPU], ["['Autobusni kolodvor Imotski', '이모츠키 버스터미널']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='푸른 호수는 여름에 물이 줄고, 봄엔 가득 찹니다.|The Blue Lake shrinks in summer and fills up in spring.',
      stay=village('마카르스카', 'Makarska', 'Makarska', '버스로 약 1시간입니다.', 'About 1 hr by bus.', '이모츠키', 'Imotski'),
      routes=R(('split', 'imotski', 'bus', 90, None), ('makarska', 'imotski', 'bus', 60, None)),
      transit=walk('두 호수와 요새는 시내에서 걸어서 닿습니다.', 'Both lakes and the fort are on foot from town.'),
      daytrips=[('split', trip('imotski', '버스로 약 1시간 30분. 싱크홀 속 붉은 호수와 푸른 호수를 봅니다.|About 1 hr 30 by bus: the Red and Blue Lakes in their sinkholes.'))]),
    # ——— Dubrovnik-Neretva ———
    C(id='metkovic', after='mljet', group_title=DN, ko='메트코비치', en='Metković', native='Metković', lat=43.0539, lng=17.6483,
      blurb=['네레트바강 하구 삼각주의 도시. 운하와 귤밭이 이어지는 삼각주를 전통 나룻배로 돌고, 근처 비드 마을에서는 로마 도시 나로나의 유적을 그 자리에서 봅니다.',
             'A town on the Neretva delta, where you tour the canals and mandarin orchards in traditional flat boats; in nearby Vid the Roman city of Narona can be seen where it was found.'],
      highlights=[
          H('나로나 고고학 박물관', 'Narona Archaeological Museum', '로마 신전 터 위에 지은 박물관으로, 발굴된 황제 조각상들을 원래 자리에서 보여 줍니다.', 'A museum built over a Roman temple, showing the excavated imperial statues where they were found.', 'Arheološki muzej Narona',
            min=45, max=60, c='mon', n=CHECK),
          H('네레트바 삼각주 나룻배 투어', 'Neretva delta boat tour', '전통 나룻배를 타고 갈대숲 운하와 귤밭 사이를 도는 투어입니다.', 'A ride in a traditional flat boat through reed-lined canals and mandarin orchards.', 'Neretva delta boat safari',
            min=90, max=150, b='rec', n='주로 봄~가을에 운영합니다. 귤 수확 철은 10~11월입니다.|Runs mainly spring to autumn; the mandarin harvest is October–November.'),
          H('조류 박물관', 'Ornithological Collection', '네레트바 삼각주에 사는 새 수백 종의 표본을 모은 전시관입니다.', 'A collection of hundreds of bird species of the Neretva delta.', 'Ornitološka zbirka Metković',
            min=30, max=45, n=CHECK),
      ],
      hubs=hubs([DBV, SPU], ["['Autobusni kolodvor Metković', '메트코비치 버스터미널']"]),
      itinerary={'days': [['', 1, 3]], 'trips': [['네레트바 삼각주|Neretva delta', 2]]},
      season='귤 수확 철(10~11월)과 9월 말 무렵 나룻배 경주 ‘마라톤 라다’가 볼거리입니다.|The mandarin harvest (October–November) and the Marathon of Boats in late summer are highlights.',
      stay=village('두브로브니크', 'Dubrovnik', 'Dubrovnik', '버스로 약 1시간 45분입니다.', 'About 1 hr 45 by bus.', '메트코비치', 'Metković'),
      routes=R(('dubrovnik', 'metkovic', 'bus', 105, None), ('split', 'metkovic', 'bus', 120, None)),
      transit=walk('시내는 걸어서 다니고, 비드와 삼각주는 차나 투어로 갑니다.', 'Walk the town; Vid and the delta need a car or a tour.'),
      daytrips=[]),
    # ——— Primorje-Gorski Kotar ———
    C(id='crikvenica', after='opatija', group_title=PG, ko='츠리크베니차', en='Crikvenica', native='Crikvenica', lat=45.1772, lng=14.6928,
      blurb=['리예카 남쪽 바닷가의 휴양 도시. 19세기 말부터 해수욕장으로 이름났고, 긴 모래·자갈 해변과 바닷가 산책로가 이어집니다.',
             'A seaside resort south of Rijeka, known for sea bathing since the late 19th century, with long sand-and-pebble beaches and a seafront promenade.'],
      highlights=[
          H('츠리크베니차 해변과 산책로', 'Crikvenica beach & promenade', '시내 앞으로 길게 이어진 해변과 야자수 산책로로, 크르크섬이 건너다보입니다.', 'The long town beach and palm-lined promenade, looking across to the island of Krk.', 'Gradsko kupalište Crikvenica',
            min=90, max=180, b='no', n=FREE),
          H('츠리크베니차 시립 박물관', 'Crikvenica Town Museum', '로마 시대 도기 공방 유적과 휴양 도시의 역사를 보여 주는 박물관입니다.', 'A museum of the town’s Roman pottery workshop and its history as a resort.', 'Gradski muzej Crikvenica',
            min=30, max=45, n=CHECK),
          H('츠리크베니차 수족관', 'Crikvenica Aquarium', '아드리아해 물고기와 바다 생물을 보여 주는 작은 수족관입니다.', 'A small aquarium of Adriatic fish and sea life.', 'Akvarij Crikvenica',
            min=30, max=45, n=CHECK),
      ],
      hubs=hubs([RJK, ZAG], ["['Autobusni kolodvor Crikvenica', '츠리크베니차 버스 정류장']"]),
      itinerary={'days': [['', 2, 3, 1]]},
      season='해수욕은 6~9월이 좋습니다.|Swimming is best June–September.',
      stay=centre('바닷가', 'Seafront', 'Gradsko kupalište Crikvenica', '해변과 산책로, 호텔이 모여 있습니다.', 'The beach, the promenade and the hotels are all here.'),
      routes=R(('rijeka', 'crikvenica', 'bus', 40, None), ('zagreb', 'crikvenica', 'bus', 150, None)),
      transit=walk('시내와 해변은 걸어서 다닙니다.', 'Walk the town and the beach.'),
      daytrips=[('rijeka', trip('crikvenica', '버스로 약 40분. 바닷가 휴양 도시의 해변과 산책로를 걷습니다.|About 40 min by bus: the seaside resort’s beach and promenade.'))]),
    C(id='cres', after='rab', group_title=PG, ko='츠레스', en='Cres', native='Cres', lat=44.9606, lng=14.4078,
      blurb=['크바르네르만의 긴 섬 츠레스의 중심 마을. 베네치아풍 항구 마을이고, 섬 북쪽에선 멸종 위기의 흰목대머리수리를 보호하며, 절벽 위 마을 루베니체가 유명합니다.',
             'The main town of the long Kvarner island of Cres, a Venetian-style harbour town; the island’s north protects the endangered griffon vulture, and the clifftop village of Lubenice is famous.'],
      highlights=[
          H('츠레스 옛 시가지와 로자', 'Cres old town & loggia', '항구를 둘러싼 베네치아풍 골목과 15세기 로자(회랑)가 있는 옛 시가지입니다.', 'Venetian-style lanes around the harbour and a 15th-century loggia.', 'Gradska loža Cres',
            min=45, max=60, b='no', n=FREE),
          H('루베니체', 'Lubenice', '바다 위 378m 절벽 꼭대기의 돌집 마을로, 아래 만의 해변까지 가파른 길이 이어집니다.', 'A stone village on a clifftop 378 m above the sea, with a steep path down to a beach in the bay below.', 'Lubenice',
            min=60, max=120, b='no', n='츠레스에서 차로 약 30분입니다.|About 30 min by car from Cres.'),
          H('벨리 흰목대머리수리 센터', 'Beli griffon vulture centre', '섬 북쪽 벨리 마을의 방문자 센터로, 흰목대머리수리 보호와 섬의 자연을 소개합니다.', 'A visitor centre in the village of Beli on the island’s north, devoted to protecting the griffon vulture and to the island’s nature.', 'Beli Visitor Centre Cres',
            min=45, max=60, n='주로 봄~가을에 엽니다.|Open mainly from spring to autumn.'),
      ],
      hubs=hubs([RJK], ["['Cres', '츠레스 버스 정류장', '리예카·자그레브행 버스|buses to Rijeka and Zagreb']"],
                ["['Luka Cres', '츠레스 항구', '리예카행 쾌속선|catamaran to Rijeka']"]),
      itinerary={'days': [['', 1], ['', 2]], 'trips': [['벨리|Beli', 3]]},
      season='해수욕과 수리 센터는 6~9월이 좋습니다.|Best June–September for swimming and the vulture centre.',
      stay=centre('항구 주변', 'Around the harbour', 'Gradska loža Cres', '옛 시가지와 쾌속선 부두가 걸어서 닿습니다.', 'The old town and the catamaran pier are on foot.'),
      routes=R(('rijeka', 'cres', 'ferry', 80, {'n': '쾌속선|catamaran'}), ('cres', 'mali-losinj', 'bus', 75, None)),
      transit=walk('시내는 걸어서 다니고, 루베니체와 벨리는 차가 편합니다.', 'Walk the town; Lubenice and Beli are easiest by car.', ('walk', 'bus', 'ferry')),
      daytrips=[]),
    # ——— Međimurje (new group) ———
    C(id='cakovec', after='metkovic', group_title=None, ko='차코베츠', en='Čakovec', native='Čakovec', lat=46.3897, lng=16.4339,
      blurb=['크로아티아 최북단 메지무례 지방의 중심 도시. 즈린스키 가문의 성이 공원 한가운데 남아 있고, 주변 언덕은 화이트 와인 산지입니다.',
             'The main town of Međimurje, Croatia’s northernmost region, with the Zrinski family’s castle in the middle of a park; the hills around it grow white wine.'],
      highlights=[
          H('즈린스키 성과 메지무례 박물관', 'Zrinski Castle & Museum of Međimurje', '해자로 둘러싸인 즈린스키 가문의 성으로, 메지무례 지방의 역사와 민속을 보여 주는 박물관이 들어 있습니다.', 'The moated castle of the Zrinski family, housing the Museum of Međimurje with the region’s history and folk life.', 'Muzej Međimurja Čakovec',
            min=60, max=90, c='mon', n=CHECK),
          H('성 니콜라 성당', 'St Nicholas’ Church', '시내 중심의 프란치스코회 바로크 성당입니다.', 'The Franciscan Baroque church in the town centre.', 'Crkva sv. Nikole Čakovec',
            min=15, max=20, b='no'),
          H('슈트리고바 성 히에로니무스 성당', 'St Jerome’s Church, Štrigova', '와인 언덕 위의 18세기 바로크 성당으로, 이반 랑거의 벽화가 있습니다.', 'An 18th-century Baroque church on the wine hills, with frescoes by Ivan Ranger.', 'Crkva sv. Jeronima Štrigova',
            min=30, max=45, n='차코베츠에서 차로 약 25분입니다.|About 25 min by car from Čakovec.'),
      ],
      hubs=hubs([ZAG], ["['Autobusni kolodvor Čakovec', '차코베츠 버스터미널']"], rail=["['Čakovec', '차코베츠역']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['슈트리고바|Štrigova', 3]]},
      season='포도 수확 철인 9~10월이 좋습니다.|Best in the September–October grape harvest.',
      stay=village('바라주딘', 'Varaždin', 'Varaždin', '기차로 약 15분입니다.', 'About 15 min by train.', '차코베츠', 'Čakovec'),
      routes=R(('varazdin', 'cakovec', 'train', 15, None), ('zagreb', 'cakovec', 'train', 120, None)),
      transit=walk('시내와 성은 걸어서 다닙니다.', 'Walk the town and the castle.', ('walk', 'bus', 'train')),
      daytrips=[('varazdin', trip('cakovec', '기차로 약 15분. 해자로 둘러싸인 즈린스키 성과 메지무례 박물관을 봅니다.|About 15 min by train: the moated Zrinski castle and the Museum of Međimurje.'))]),
]

# new county groups (official ISO 3166-2:HR order): (title ko, title en, city ids, insert after the group titled ...)
GROUPS = [
    ('시사크모슬라비나', 'Sisak-Moslavina County', ['sisak'], '크라피나자고레'),
    ('코프리브니차크리제브치', 'Koprivnica-Križevci County', ['koprivnica'], '바라주딘'),
    ('포제가슬라보니아', 'Požega-Slavonia County', ['pozega'], '리카센'),
    ('브로드포사비나', 'Brod-Posavina County', ['slavonski-brod'], '포제가슬라보니아'),
    ('메지무례', 'Međimurje County', ['cakovec'], '두브로브니크네레트바'),
]


def add_groups():
    s = rd('countries.ts')
    for ko, en, ids, after in GROUPS:
        m = re.search(r"\n      \{ title: \{ ko: '%s', en: '[^']*' \}, cityIds: \[[^\]]*\] \},\n" % after, s)
        assert m, after
        line = "      { title: { ko: '%s', en: '%s' }, cityIds: [%s] },\n" % (ko, en, ', '.join(f"'{i}'" for i in ids))
        s = s[:m.end()] + line + s[m.end():]
    wr('countries.ts', s)


if __name__ == '__main__':
    own = []
    for c in CITIES:
        own += c['daytrips']
        c['daytrips'] = []
    T.CITIES = CITIES
    T.main()
    add_groups()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
