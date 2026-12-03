#!/usr/bin/env python3
"""Montenegro 2nd pass, new cities (2026-12-03, user picked all 16): Nikšić, Danilovgrad (Central); Bar, Virpazar,
Tivat, Petrovac, Sveti Stefan, Risan (Coastal); Kolašin, Pljevlja, Bijelo Polje, Berane, Plav, Gusinje, Plužine,
Rožaje (Northern). Facts from Wikipedia en/sr (Tsar's Bridge 1894 Alexander III; Onogošt/Anagastum; Stara maslina
2,000+ years, protected 1957; Vila Topolica = Bar Homeland Museum; St Jovan Vladimir = largest cathedral in Montenegro;
Besac; Lesendro 18th c.; Žabljak Crnojevića capital until 1478; Heroj submarine at the Porto Montenegro museum 2013;
Michael's Prevlaka = seat of the Zeta bishopric; Gornja Lastva 300 m; Kastio Venetian 16th c.; Aman Sveti Stefan closed
since early 2020; Praskvica recorded 1307; Banja monastery 12th c.; Lipci rock drawings oldest in Montenegro;
Biogradska Gora NP 1952, lake 1,094 m; Morača monastery 1252; Husein-paša mosque c.1570, 42 m minaret, carpet 1573;
Holy Trinity Pljevlja 1465; St Peter Bijelo Polje c.1190, Miroslav's Gospel; Nikoljac 1370–1390; Đurđevi stupovi 1213;
Lake Plav 906 m; Redžepagić tower 1671; old mosque 1471; Vizier's mosque Gusinje 1765; Piva lake 220 m dam 1967–1975,
188 m deep; Piva monastery 1573–1586, moved by 1982; Ganić kula 1797, museum since 1991; Ibar source; Ždrebaonik
1818). Rail minutes from the ZPCG timetable (zpcg.me, 2026-12-03); bus routes added later. Run once."""
import os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'add_pl_c26_cities.py')).read()
exec(src[src.index('import add_daytrip_places3'):src.index('GDN = lambda')])

RE = 'routes-east.ts'
R_AFTER = r"^  r\('podgorica', 'cetinje', 'bus', 45\),\n"
TGD = lambda n=None: 'TGD()' if n is None else f"TGD('{n}')"
TIV = lambda n=None: 'TIV()' if n is None else f"TIV('{n}')"
DBV = lambda n=None: 'DBV()' if n is None else f"DBV('{n}')"
TOWN = ['walk', 'bus', 'taxi']
SMALL = ['walk', 'taxi']
SVC = '예배 시간에는 조용히 둘러보세요.|Keep quiet during services.'
DRESS = '단정한 옷을 입으세요. 예배 시간에는 조용히 둘러보세요.|Dress modestly and keep quiet during services.'
TIXL = '유료입니다. 운영 시간은 현지에서 확인하세요.|Ticketed; check opening times locally.'
OUT = '겉모습은 무료로 볼 수 있습니다.|The exterior is free to see.'
CAR = '차로 가는 편이 좋습니다.|Best reached by car.'


def C(**k):
    d = dict(country='me', hubs_file='hubs-east.ts', hubs_before='  // —— rs ——\n', itin_file='itinerary-south.ts',
             itin_before='  sarajevo: {', visit_file='visit-balkan.ts', visit_after=r"^  'herceg-novi-h6': v\(.*\),\n",
             stay_before='  podgorica: [', transit_before='  zabljak: {', places=None, daytrips=[], apps='', group_title=None)
    d.update(k)
    return d


def R(a, b, mode, m, *opts):
    extra = f", {{ {', '.join(opts)} }}" if opts else ''
    return (RE, R_AFTER, f"  r('{a}', '{b}', '{mode}', {m}{extra}),\n")


def CEN(ko, en, q, nko, nen):
    return (ko, en, q, FIRST, f'{nko}|{nen}')


def BASE(ko, en, nko, nen):
    return (f'{ko}에서 다녀오기', f'Base in {en}', en, '거점에서 다녀오기|Day trip from a base', f'{nko}|{nen}')


SPR = '봄부터 가을까지 걷기 좋습니다.|Good for walking from spring to autumn.'
SEA = '해수욕은 6~9월이 좋고, 봄·가을이 걷기 좋습니다. 7~8월엔 붐빕니다.|Swim June–September; spring and autumn are best for walking. July–August is crowded.'
MTN = '산길은 대략 6~9월이 좋고, 겨울엔 눈이 많이 옵니다.|Mountain trails are best roughly June–September; winters bring heavy snow.'
WALK = dict(ko='시내는 걸어서, 근교는 차나 버스로 다닙니다.', en='Walk the centre; car or bus for the surroundings.')


def tr(modes=TOWN, **k):
    return dict(modes=modes, **(k or WALK))


def st(name, ko):
    return f"['{name}', '{ko}']"


CITIES = [
    # —— Central ——
    C(id='niksic', after='cetinje', ko='니크시치', en='Nikšić', native='Никшић / Nikšić', lat=42.7724, lng=18.9508,
      blurb=['몬테네그로 둘째 도시로, 고트족 요새 아나가스툼에서 이어진 성채와 니콜라 왕 시절의 궁·다리가 남아 있습니다.',
             'Montenegro’s second city, with a fortress going back to the Gothic stronghold of Anagastum and a palace and bridge from King Nikola’s time.'],
      highlights=[
          H('베뎀 요새(오노고슈트)', 'Bedem Fortress (Onogošt)', '로마 군영 터에 고트족이 쌓은 요새 아나가스툼에서 시작한 옛 성채로, 중세 도시 이름 오노고슈트도 여기서 나왔습니다. 여름엔 록 축제가 열립니다.', 'The old fortress that began as the Gothic stronghold of Anagastum on the site of a Roman camp, giving the medieval town its name, Onogošt; a rock festival is held here in summer.', 'Tvrđava Bedem Nikšić', 30, 45, b='no', n=FREE),
          H('니콜라 왕 궁(향토 박물관)', 'King Nikola’s Palace (Heritage Museum)', '니콜라 왕이 지은 궁으로, 지금은 도시 역사를 보여 주는 향토 박물관입니다.', 'A palace built for King Nikola, now the heritage museum telling the city’s history.', 'Zavičajni muzej Nikšić', 45, 60, n=TIXL),
          H('성 바실리예 오스트로시키 대성당', 'Cathedral of St Basil of Ostrog', '19세기에 시내가 내려다보이는 언덕에 세운 정교회 대성당입니다.', 'A 19th-century Orthodox cathedral on a hill overlooking the town.', 'Saborni hram Svetog Vasilija Ostroškog Nikšić', 15, 20, b='no', n=DRESS),
          H('차르의 다리', 'Tsar’s Bridge', '러시아 황제 알렉산드르 3세가 비용을 대 1894년에 놓은 제타강의 돌다리로, 지금은 차가 다니지 않는 보호 문화재입니다.', 'A stone bridge over the Zeta paid for by Tsar Alexander III of Russia and built in 1894; a protected landmark no longer used by traffic.', 'Carev most Nikšić', 20, 30, b='no', n=CAR, group=NEAR),
      ],
      hubs=hubs([TGD()], st('Nikšić', '니크시치역'), st('Autobuska stanica Nikšić', '니크시치 버스터미널')),
      itinerary={'days': [['', 1, 3, 2]], 'trips': [['차르의 다리|Tsar’s Bridge', 4]]}, season=SPR,
      stay=[CEN('시내 중심', 'Centre', 'Nikšić centre', '역과 궁, 요새가 걸어서 닿습니다.', 'The station, palace and fortress are on foot.'), BASE('포드고리차', 'Podgorica', '기차로 약 1시간 5분입니다.', 'About 1 hr 5 by train.')],
      routes=[R('podgorica', 'niksic', 'train', 66, "n: '하루 5편 정도|about 5 a day'")], transit=tr()),
    C(id='danilovgrad', after='niksic', ko='다닐로브그라드', en='Danilovgrad', native='Даниловград / Danilovgrad', lat=42.5511, lng=19.1049,
      blurb=['제타강 비옐로파블리치 평야의 작은 도시로, 절벽에 박힌 오스트로그 수도원으로 가는 거점입니다.',
             'A small town on the Zeta in the Bjelopavlići plain, the base for the cliffside Ostrog Monastery.'],
      highlights=[
          H('오스트로그 수도원', 'Ostrog Monastery', '오스트로슈카 그레다의 거의 수직인 절벽 높이 자리한 수도원으로, 성 바실리예 오스트로시키에게 바쳐졌으며 몬테네그로에서 가장 많은 순례객이 찾습니다.', 'A monastery set high in the almost vertical cliff of Ostroška greda, dedicated to St Basil of Ostrog and the most visited pilgrimage site in Montenegro.', 'Manastir Ostrog', 120, 180, b='no', n='단정한 옷을 입으세요. 윗 수도원까지는 차로 가거나 아랫 수도원에서 걸어 오릅니다.|Dress modestly. Drive to the upper monastery or walk up from the lower one.', group=NEAR),
          H('즈드레바오니크 수도원', 'Ždrebaonik Monastery', '제타강 왼쪽 기슭의 여자 수도원으로, 1818년 대천사 미카엘 교회를 네마냐 시대 옛 교회 터 위에 지었습니다.', 'A convent on the left bank of the Zeta whose Church of the Archangel Michael was built in 1818 on the foundations of an older Nemanjić-era church.', 'Manastir Ždrebaonik', 20, 30, b='no', n=DRESS),
          H('성 테클라 교회', 'Church of St Thecla', '다닐로브그라드의 주교좌 교회로, 지역에서 가장 오래된 성당 가운데 하나입니다.', 'The main church of Danilovgrad and one of the oldest in the municipality.', 'Crkva Svete Tekle Danilovgrad', 10, 15, b='no', n=SVC),
      ],
      hubs=hubs([TGD()], st('Danilovgrad', '다닐로브그라드역'), st('Danilovgrad', '다닐로브그라드 버스 정류장')),
      itinerary={'days': [['', 3, 2]], 'trips': [['오스트로그 수도원|Ostrog Monastery', 1]]}, season=SPR,
      stay=[CEN('시내', 'Centre', 'Danilovgrad centre', '역과 강변이 가깝습니다.', 'Close to the station and the river.'), BASE('포드고리차', 'Podgorica', '기차로 약 30분입니다.', 'About 30 min by train.')],
      routes=[R('podgorica', 'danilovgrad', 'train', 29, "n: '하루 5편 정도|about 5 a day'")], transit=tr(SMALL, ko='시내는 걸어서, 오스트로그 수도원은 차나 택시로 다닙니다.', en='Walk the town; a car or taxi for Ostrog.')),
    # —— Coastal ——
    C(id='risan', after='perast', ko='리산', en='Risan', native='Рисан / Risan', lat=42.5145, lng=18.6948,
      blurb=['코토르만 가장 안쪽의 마을로, 만에서 가장 오래된 정착지 리존에서 시작했으며 로마 저택의 모자이크가 남아 있습니다.',
             'A village at the innermost end of the Bay of Kotor, descended from Rhizon, the oldest settlement on the bay, with mosaics from a Roman villa.'],
      highlights=[
          H('히프노스 저택 로마 모자이크', 'Roman mosaics of the Villa of Hypnos', '로마 시대 호화 저택의 바닥 모자이크로, 침실 바닥의 잠의 신 히프노스 그림은 동부 아드리아 해안에서 하나뿐입니다.', 'Floor mosaics from a luxurious Roman villa; the figure of Hypnos, god of sleep, on the bedroom floor is the only one on the eastern Adriatic.', 'Rimski mozaici Risan', 30, 45, n='대략 4~10월에 엽니다.|Open roughly April to October.'),
          H('바냐 수도원', 'Banja Monastery', '리산과 페라스트 사이 바닷가의 여자 수도원으로, 12세기 기록에 처음 나옵니다.', 'A seaside convent between Risan and Perast, first mentioned in the 12th century.', 'Manastir Banja Risan', 20, 30, b='no', n=DRESS),
          H('립치 선사 암각화', 'Lipci rock drawings', '립치 마을 바위에 그린 사슴과 사냥 그림으로, 기원전 3000년 무렵 것으로 몬테네그로에서 가장 오래된 그림입니다.', 'Drawings of deer and a hunt on a rock at Lipci, from around 3000 BC — the oldest in Montenegro.', 'Lipci praistorijski crteži', 30, 45, b='no', n=CAR, group=NEAR),
      ],
      hubs=hubs([TIV(), DBV()], None, st('Risan', '리산 버스 정류장', )),
      itinerary={'days': [['', 1, 2]], 'trips': [['립치 암각화|Lipci rock drawings', 3]]}, season=SEA,
      stay=[('마을 중심', 'Village centre', 'Risan', '마을에서 묵기|Stay in the village', '모자이크와 버스 정류장이 걸어서 닿습니다.|The mosaics and the bus stop are on foot.'), BASE('코토르', 'Kotor', '차로 약 30분입니다.', 'About 30 min by car.')],
      routes=[], transit=tr(SMALL, ko='마을은 걸어서, 코토르·헤르체그노비는 해안 버스로 다닙니다.', en='Walk the village; coastal buses to Kotor and Herceg Novi.')),
    C(id='tivat', after='kotor', ko='티바트', en='Tivat', native='Тиват / Tivat', lat=42.4317, lng=18.6990,
      blurb=['코토르만의 해안 도시로, 옛 해군 조선소가 요트 항구 포르토 몬테네그로로 바뀌었으며 공항이 바로 옆에 있습니다.',
             'A town on the Bay of Kotor whose old naval shipyard became the Porto Montenegro yacht marina, with the airport right next door.'],
      highlights=[
          H('포르토 몬테네그로와 해군 유산 박물관', 'Porto Montenegro & Naval Heritage Collection', '1889년 오스트리아가 세운 해군 조선소 자리를 바꾼 요트 항구로, 박물관에 2013년부터 유고슬라비아 잠수함 헤로이가 전시돼 있습니다.', 'A yacht marina built on the site of the naval arsenal founded by Austria in 1889; its museum has displayed the Yugoslav submarine Heroj since 2013.', 'Porto Montenegro Tivat', 60, 90, n='항구 산책은 무료입니다.|The marina is free to stroll.'),
          H('부차 여름 저택', 'Buća Summer House', '부유한 부차 가문의 르네상스 여름 저택으로, 지금은 티바트의 박물관·갤러리로 쓰입니다.', 'The Renaissance summer residence of the wealthy Buća family, now used for Tivat’s museums and galleries.', 'Ljetnjikovac Buća Tivat', 20, 30, n=TIXL),
          H('꽃의 섬(미홀스카 프레블라카)', 'Island of Flowers (Miholjska Prevlaka)', '코토르만 크르톨리 군도의 첫 섬으로, 옛 제타 주교좌였던 대천사 미카엘 수도원이 있습니다.', 'The first of the Krtoli islands in the bay, home to the Monastery of the Archangel Michael, historic seat of the bishops of Zeta.', 'Ostrvo cvijeća Tivat', 30, 45, b='no', n=CAR, group=NEAR),
          H('고르냐 라스트바', 'Gornja Lastva', '해발 300m 언덕 위의 옛 마을로, 돌집 사이로 만이 내려다보입니다.', 'An old village core 300 m up the hillside, its stone houses looking down over the bay.', 'Gornja Lastva', 45, 60, b='no', n=CAR, group=NEAR),
      ],
      hubs=hubs([TIV('시내에서 가까움|close to town'), TGD()], None, st('Autobuska stanica Tivat', '티바트 버스터미널')),
      itinerary={'days': [['', 1, 2]], 'trips': [['꽃의 섬|Island of Flowers', 3], ['고르냐 라스트바|Gornja Lastva', 4]]}, season=SEA,
      stay=[CEN('시내·포르토 몬테네그로', 'Centre & Porto Montenegro', 'Tivat centre', '해안 산책로와 항구가 걸어서 닿습니다.', 'The promenade and marina are on foot.'), BASE('코토르', 'Kotor', '차로 약 15분입니다.', 'About 15 min by car.')],
      routes=[], transit=tr()),
    C(id='sveti-stefan', after='budva', ko='스베티스테판', en='Sveti Stefan', native='Свети Стефан / Sveti Stefan', lat=42.2559, lng=18.8911,
      blurb=['좁은 모래톱으로 뭍과 이어진 바위섬 마을로, 몬테네그로 해안을 대표하는 풍경입니다. 섬은 호텔 부지라 겉에서만 봅니다.',
             'An islet village tied to the mainland by a narrow sandbar, the signature view of the Montenegrin coast; the island is a hotel, seen from outside.'],
      highlights=[
          H('스베티스테판 섬 전망', 'Sveti Stefan island view', '파슈트로비치 공동체의 중심이던 섬 마을로, 지금은 호텔 리조트입니다. 리조트는 2020년 초부터 문을 닫아 섬 안에는 들어갈 수 없습니다.', 'The island village that was once the centre of the Paštrovići community, now a hotel resort; it has been closed since early 2020, so the island cannot be entered.', 'Sveti Stefan', 30, 45, b='no', n='섬 안은 들어갈 수 없고, 뭍의 전망 지점과 해변에서 봅니다.|The island itself is closed; view it from the mainland viewpoints and beach.'),
          H('스베티스테판 해변', 'Sveti Stefan beach', '섬 양쪽에 펼쳐진 분홍빛 모래 해변입니다.', 'The pinkish sandy beaches on either side of the islet.', 'Plaža Sveti Stefan', 60, 180, b='no'),
          H('프라스크비차 수도원', 'Praskvica Monastery', '파슈트로비치의 영적·정치 중심이던 성 니콜라스 수도원으로, 1307년 기록에 처음 나옵니다.', 'The Monastery of St Nicholas, spiritual and political centre of the Paštrovići, first mentioned in 1307.', 'Manastir Praskvica', 20, 30, b='no', n=DRESS, group=NEAR),
      ],
      hubs=hubs([TIV(), TGD()], None, st('Sveti Stefan', '스베티스테판 버스 정류장')),
      itinerary={'days': [['', 1, 2]], 'trips': [['프라스크비차 수도원|Praskvica Monastery', 3]]}, season=SEA,
      stay=[('마을과 해변', 'Village & beach', 'Sveti Stefan', '마을에서 묵기|Stay in the village', '해변과 전망 지점이 걸어서 닿습니다.|The beach and viewpoints are on foot.'), BASE('부드바', 'Budva', '차로 약 20분입니다.', 'About 20 min by car.')],
      routes=[], transit=tr(SMALL, ko='마을은 걸어서, 부드바·페트로바츠는 해안 버스로 다닙니다.', en='Walk the village; coastal buses to Budva and Petrovac.')),
    C(id='petrovac', after='sveti-stefan', ko='페트로바츠', en='Petrovac', native='Петровац / Petrovac', lat=42.2056, lng=18.9425,
      blurb=['부드바와 바르 사이의 조용한 해변 마을로, 길이 600m 모래 해변 끝에 베네치아 시대 요새가 서 있습니다.',
             'A calm beach town between Budva and Bar, with a Venetian fortress at the end of its 600 m sandy beach.'],
      highlights=[
          H('카스텔로 요새', 'Kastio Fortress', '16세기 베네치아가 바위 위에 세운 작은 요새로, 마을의 옛 이름 카스텔라스트바가 여기서 나왔습니다.', 'A small fortress built on a rock by Venice in the 16th century, which gave the town its old name, Castellastva.', 'Kastio Petrovac', 20, 30, b='no', n=FREE),
          H('페트로바츠 해변', 'Petrovac beach', '마을 앞에 펼쳐진 길이 600m의 모래 해변으로, 해안 산책로가 이어집니다.', 'The 600 m sandy beach in front of the town, lined by a seaside promenade.', 'Plaža Petrovac', 60, 180, b='no'),
      ],
      hubs=hubs([TGD(), TIV()], None, st('Autobuska stanica Petrovac', '페트로바츠 버스 정류장')),
      itinerary=[1, 2], season=SEA,
      stay=[('해변 앞', 'Beachfront', 'Petrovac na Moru', '마을에서 묵기|Stay in the village', '해변과 요새가 걸어서 닿습니다.|The beach and fortress are on foot.'), BASE('부드바', 'Budva', '차로 약 30분입니다.', 'About 30 min by car.')],
      routes=[], transit=tr(SMALL, ko='마을은 걸어서, 부드바·바르는 해안 버스로 다닙니다.', en='Walk the village; coastal buses to Budva and Bar.')),
    C(id='bar', after='petrovac', ko='바르', en='Bar', native='Бар / Bar', lat=42.0975, lng=19.0955,
      blurb=['몬테네그로의 큰 항구 도시로, 언덕 위 옛 도시 유적 스타리 바르와 2,000년 넘은 올리브나무가 있습니다. 이탈리아행 페리와 베오그라드행 기차가 출발합니다.',
             'Montenegro’s main port, with the ruined hill town of Stari Bar and an olive tree over 2,000 years old; ferries leave for Italy and trains for Belgrade.'],
      highlights=[
          H('스타리 바르', 'Stari Bar', '10세기 기록에 처음 나오는 언덕 위 옛 도시로, 1979년 지진 뒤 버려져 성벽과 교회·수도교 유적이 남았습니다.', 'The old hill town first recorded in the 10th century, abandoned after the 1979 earthquake, leaving walls, churches and an aqueduct.', 'Stari Bar', 90, 120, n='돌길이 미끄러우니 편한 신발을 신으세요.|Wear good shoes on the slippery stone paths.'),
          H('오래된 올리브나무', 'Old Olive Tree', '미로비차 마을의 올리브나무로, 2,000년 넘은 것으로 여겨지며 1957년 자연 기념물이 되었습니다.', 'An olive tree at Mirovica believed to be over 2,000 years old, protected as a natural monument since 1957.', 'Stara maslina Bar', 15, 20, group=NEAR),
          H('토폴리차 저택(바르 향토 박물관)', 'Topolica Villa (Bar Heritage Museum)', '바닷가 니콜라 왕 산책로의 저택으로, ‘니콜라 왕 궁’으로도 불리며 지금은 향토 박물관이 있습니다.', 'A seafront villa on King Nikola’s Promenade, often called King Nikola’s Palace, now home to the town museum.', 'Dvorac kralja Nikole Bar', 30, 45, n=TIXL),
          H('성 요반 블라디미르 대성당', 'Cathedral of St Jovan Vladimir', '바르에서 태어난 성 요반 블라디미르에게 바친 몬테네그로에서 가장 큰 정교회 대성당입니다.', 'The largest Orthodox cathedral in Montenegro, dedicated to St Jovan Vladimir, who was born in Bar.', 'Hram Svetog Jovana Vladimira Bar', 15, 20, b='no', n=DRESS),
      ],
      hubs=hubs([TGD(), TIV()], st('Bar', '바르역'), st('Autobuska stanica Bar', '바르 버스터미널'), port=st('Luka Bar', '바르항') ),
      itinerary={'days': [['', 3, 4], ['스타리 바르|Stari Bar', 1, 2]]}, season=SEA,
      stay=[CEN('토폴리차·시내', 'Topolica & centre', 'Bar centre', '역과 항구, 바닷가 산책로가 가깝습니다.', 'Close to the station, port and promenade.')],
      routes=[R('podgorica', 'bar', 'train', 60)], transit=tr(ko='시내는 걸어서, 스타리 바르는 버스나 택시로 다닙니다.', en='Walk the centre; bus or taxi up to Stari Bar.')),
    C(id='virpazar', after='bar', ko='비르파자르', en='Virpazar', native='Вирпазар / Virpazar', lat=42.2407, lng=19.0888,
      blurb=['발칸에서 가장 큰 호수 스카다르 호수 서쪽 기슭의 마을로, 호수 배 투어와 크름니차 와인의 거점입니다.',
             'A village on the western shore of Lake Skadar, the largest lake in the Balkans — the base for boat trips and Crmnica wines.'],
      highlights=[
          H('스카다르 호수 배 투어', 'Lake Skadar boat trip', '비르파자르 부두에서 출발해 수련과 섬 수도원 사이를 도는 배 투어입니다.', 'Boat trips from the Virpazar quay among water lilies and island monasteries.', 'Virpazar boat tours Skadar Lake', 120, 180, n='여름이 성수기입니다. 부두에서 바로 표를 삽니다.|Summer is peak season; buy tickets at the quay.'),
          H('베사츠 요새', 'Besac Fortress', '비르파자르 위 언덕의 오스만 시대 요새로, 크름니차 들판이 내려다보입니다.', 'An Ottoman-era fortress on the hill above Virpazar, looking over the Crmnica plain.', 'Tvrđava Besac Virpazar', 30, 45, b='no', n=FREE),
          H('레센드로 요새', 'Lesendro Fortress', '브라니나 근처 호수의 18세기 요새로, 페타르 2세 페트로비치 녜고시가 터키 공격에 맞서 고쳐 쌓았습니다.', 'An 18th-century lake fortress near Vranjina, strengthened by Petar II Petrović-Njegoš against Ottoman attacks.', 'Lesendro', 20, 30, b='no', n=CAR, group=NEAR),
          H('자블랴크 츠르노예비차', 'Žabljak Crnojevića', '호수 북쪽 섬 요새로, 1478년 오스만에 넘어가기 전까지 츠르노예비치 가문의 수도였습니다.', 'An island fortress at the north end of the lake, capital of the Crnojević family until the Ottomans took it in 1478.', 'Žabljak Crnojevića', 60, 90, b='no', n=CAR, group=NEAR),
      ],
      hubs=hubs([TGD()], st('Virpazar', '비르파자르역'), st('Virpazar', '비르파자르 버스 정류장')),
      itinerary={'days': [['', 1, 2]], 'trips': [['레센드로 요새|Lesendro', 3], ['자블랴크 츠르노예비차|Žabljak Crnojevića', 4]]}, season=SPR,
      stay=[('마을 중심', 'Village centre', 'Virpazar', '마을에서 묵기|Stay in the village', '부두와 역이 걸어서 닿습니다.|The quay and station are on foot.'), BASE('포드고리차', 'Podgorica', '기차로 약 30분입니다.', 'About 30 min by train.')],
      routes=[R('podgorica', 'virpazar', 'train', 31)], transit=tr(SMALL, ko='마을은 걸어서, 호수는 배로, 요새들은 차로 다닙니다.', en='Walk the village; boats on the lake and a car for the fortresses.')),
    # —— Northern ——
    C(id='pluzine', after='zabljak', ko='플루지네', en='Plužine', native='Плужине / Plužine', lat=43.1530, lng=18.8390,
      blurb=['두르미토르 서쪽 피바 호숫가의 작은 마을로, 댐 공사 때 통째로 옮겨 지은 피바 수도원이 있습니다.',
             'A small town on Lake Piva west of Durmitor, home to the Piva Monastery that was moved stone by stone when the dam was built.'],
      highlights=[
          H('피바 호수', 'Lake Piva', '1967~1975년 피바 협곡에 높이 220m 댐을 쌓아 생긴 길이 45km, 깊이 188m의 몬테네그로 최대 인공 호수입니다.', 'Montenegro’s largest reservoir, 45 km long and 188 m deep, created by a 220 m dam built across the Piva canyon in 1967–1975.', 'Pivsko jezero', 60, 120, b='no', n=FREE),
          H('피바 수도원', 'Piva Monastery', '1573~1586년에 지은 성모 승천 교회로, 댐이 생기며 약 2km 떨어진 곳으로 옮겨 1982년 마쳤습니다. 프레스코가 뛰어납니다.', 'The Church of the Dormition built in 1573–1586, moved about 2 km when the dam was built and completed in its new place in 1982; famous for its frescoes.', 'Manastir Piva', 30, 45, b='no', n=DRESS, group=NEAR),
      ],
      hubs=hubs([TGD()], None, st('Plužine', '플루지네 버스 정류장')),
      itinerary=[1, 2], season=MTN,
      stay=[('마을 중심', 'Village centre', 'Plužine', '마을에서 묵기|Stay in the village', '호숫가와 버스 정류장이 가깝습니다.|Close to the lake and bus stop.'), BASE('자블야크', 'Žabljak', '차로 약 1시간입니다.', 'About 1 hr by car.')],
      routes=[], transit=tr(SMALL, ko='마을은 걸어서, 수도원과 호숫길은 차로 다닙니다.', en='Walk the village; a car for the monastery and lake roads.')),
    C(id='pljevlja', after='pluzine', ko='플랴블랴', en='Pljevlja', native='Пљевља / Pljevlja', lat=43.3567, lng=19.3583,
      blurb=['몬테네그로 북쪽 체호티나강의 옛 교역 도시로, 발칸에서 가장 높은 미너렛의 모스크와 15세기 수도원이 함께 있습니다.',
             'An old trading town on the Ćehotina in northern Montenegro, with the tallest minaret in the Balkans and a 15th-century monastery.'],
      highlights=[
          H('후세인 파샤 모스크', 'Husein Pasha Mosque', '1570년 무렵 짓기 시작한 모스크로, 높이 42m 미너렛이 발칸에서 가장 높고 1573년의 카펫이 아직 깔려 있습니다.', 'A mosque begun around 1570 whose 42 m minaret is the tallest in the Balkans; its floor still has the original carpet of 1573.', 'Husein-pašina džamija Pljevlja', 20, 30, b='no', n='예배 시간에는 들어가지 마세요. 단정한 옷을 입으세요.|Avoid prayer times and dress modestly.'),
          H('성삼위 수도원', 'Holy Trinity Monastery', '1465년 세운 수도원으로, 시내에서 2km 떨어져 있으며 중세부터 이어진 필사본과 성물을 간직하고 있습니다.', 'A monastery founded in 1465, 2 km from the centre, keeping manuscripts and treasures from the Middle Ages on.', 'Manastir Sveta Trojica Pljevlja', 30, 45, b='no', n=DRESS),
          H('플랴블랴 향토 박물관', 'Pljevlja Heritage Museum', '로마 도시 무니키피움 S의 코미니 묘지에서 나온 유리 잔 디아트레타 등 유물을 보여 줍니다.', 'Shows finds from the Komini necropolis of the Roman town Municipium S, including a glass cage cup.', 'Zavičajni muzej Pljevlja', 30, 45, n=TIXL),
          H('주르제비차 타라 다리', 'Đurđevića Tara Bridge', '타라 협곡을 가로지르는 아치 다리로, 자블야크·플랴블랴 사이 길에 있습니다.', 'The arched bridge across the Tara Canyon, on the road between Žabljak and Pljevlja.', 'Most na Đurđevića Tari', 30, 60, b='no', n=CAR, group=NEAR),
      ],
      hubs=hubs([TGD()], None, st('Autobuska stanica Pljevlja', '플랴블랴 버스터미널')),
      itinerary={'days': [['', 1, 3, 2]], 'trips': [['타라 다리|Tara Bridge', 4]]}, season=SPR,
      stay=[CEN('시내 중심', 'Centre', 'Pljevlja centre', '모스크와 박물관이 걸어서 닿습니다.', 'The mosque and museum are on foot.'), BASE('자블야크', 'Žabljak', '차로 약 1시간 20분입니다.', 'About 1 hr 20 by car.')],
      routes=[], transit=tr()),
    C(id='kolasin', after='pljevlja', ko='콜라신', en='Kolašin', native='Колашин / Kolašin', lat=42.8233, lng=19.5218,
      blurb=['비옐라시차산 아래의 산악 휴양 마을로, 겨울엔 스키를, 여름엔 원시림 비오그라드스카 고라 국립공원 하이킹을 즐깁니다.',
             'A mountain resort below Bjelasica — skiing in winter and, in summer, hiking in the virgin forest of Biogradska Gora National Park.'],
      highlights=[
          H('비오그라드스카 고라 국립공원', 'Biogradska Gora National Park', '1952년 국립공원이 된 유럽에 몇 남지 않은 원시림으로, 해발 1,094m 빙하호 비오그라드 호수에서 보트를 빌릴 수 있습니다.', 'One of Europe’s last virgin forests, a national park since 1952, with rowing boats for hire on the 1,094 m glacial Lake Biograd.', 'Biogradsko jezero', 120, 180, n='콜라신에서 약 16km입니다.|About 16 km from Kolašin.', group=NEAR),
          H('모라차 수도원', 'Morača Monastery', '1252년 네마냐 왕가의 스테판이 모라차 강가에 세운 수도원으로, 몬테네그로의 중요한 중세 유적입니다.', 'A monastery founded on the Morača in 1252 by Stefan, a prince of the Nemanjić dynasty — one of Montenegro’s key medieval monuments.', 'Manastir Morača', 30, 45, b='no', n=DRESS, group=NEAR),
          H('콜라신 향토 박물관', 'Kolašin Heritage Museum', '마을 한가운데의 작은 박물관으로, 모라차 지역의 역사를 보여 줍니다.', 'A small museum in the centre of town on the history of the Morača region.', 'Zavičajni muzej Kolašin', 30, 45, n=TIXL),
      ],
      hubs=hubs([TGD()], st('Kolašin', '콜라신역'), st('Autobuska stanica Kolašin', '콜라신 버스터미널')),
      itinerary={'days': [['', 3]], 'trips': [['비오그라드스카 고라|Biogradska Gora', 1], ['모라차 수도원|Morača Monastery', 2]]}, season=MTN,
      stay=[CEN('마을 중심', 'Village centre', 'Kolašin centre', '버스터미널과 식당이 가깝습니다.', 'Close to the bus station and restaurants.')],
      routes=[R('podgorica', 'kolasin', 'train', 87, "n: '하루 몇 편|a few a day'")], transit=tr(SMALL, ko='마을은 걸어서, 국립공원과 수도원은 차나 택시로 다닙니다.', en='Walk the village; a car or taxi for the park and monastery.')),
    C(id='bijelo-polje', after='kolasin', ko='비옐로폴레', en='Bijelo Polje', native='Бијело Поље / Bijelo Polje', lat=43.0338, lng=19.7467,
      blurb=['림강 기슭의 북부 중심 도시로, 미로슬라브 복음서를 위해 쓴 성 베드로 교회가 있습니다.',
             'The main town of the north on the Lim, home to the Church of St Peter, for which Miroslav’s Gospel was written.'],
      highlights=[
          H('성 베드로 교회', 'Church of St Peter', '네마냐의 형제 미로슬라브 공이 1190년 무렵 지은 교회로, 유네스코 세계기록유산인 미로슬라브 복음서가 이 교회를 위해 쓰였습니다.', 'Built around 1190 by Prince Miroslav, brother of Stefan Nemanja; Miroslav’s Gospel, on UNESCO’s Memory of the World register, was written for it.', 'Crkva Svetog Petra Bijelo Polje', 20, 30, b='no', n=DRESS),
          H('니콜랴츠(성 니콜라스 교회)', 'Nikoljac (Church of St Nicholas)', '처음엔 수도원이었던 교회로, 발굴 결과 1370~1390년 무렵 지은 것으로 봅니다.', 'Originally a monastery, the church was built around 1370–1390 according to excavations.', 'Manastir Nikoljac Bijelo Polje', 15, 20, b='no', n=DRESS),
      ],
      hubs=hubs([TGD()], st('Bijelo Polje', '비옐로폴레역'), st('Autobuska stanica Bijelo Polje', '비옐로폴레 버스터미널')),
      itinerary=[1, 2], season=SPR,
      stay=[CEN('시내 중심', 'Centre', 'Bijelo Polje centre', '역과 교회가 가깝습니다.', 'Close to the station and churches.')],
      routes=[R('podgorica', 'bijelo-polje', 'train', 140)], transit=tr()),
    C(id='berane', after='bijelo-polje', ko='베라네', en='Berane', native='Беране / Berane', lat=42.8440, lng=19.8700,
      blurb=['림강 상류의 도시로, 1213년에 완공한 주르제비 스투포비 수도원과 폴림레 지역 박물관이 있습니다.',
             'A town on the upper Lim with the Đurđevi Stupovi Monastery, completed in 1213, and the regional Polimlje Museum.'],
      highlights=[
          H('주르제비 스투포비 수도원', 'Đurđevi Stupovi Monastery', '1213년 완공한 수도원으로, 1219년 성 사바가 이곳에 부딤랴 주교좌를 세웠습니다.', 'A monastery completed in 1213, where St Sava established the Bishopric of Budimlja in 1219.', 'Manastir Đurđevi stupovi Berane', 30, 45, b='no', n=DRESS),
          H('폴림레 박물관', 'Polimlje Museum', '베라네·플라브·로자예 등 림강 상류 지역의 역사를 보여 주는 박물관입니다.', 'A museum on the history of the upper Lim region — Berane, Plav, Rožaje and beyond.', 'Polimski muzej Berane', 45, 60, n=TIXL),
      ],
      hubs=hubs([TGD()], None, st('Autobuska stanica Berane', '베라네 버스터미널')),
      itinerary=[1, 2], season=SPR,
      stay=[CEN('시내 중심', 'Centre', 'Berane centre', '버스터미널과 박물관이 가깝습니다.', 'Close to the bus station and museum.')],
      routes=[], transit=tr()),
    C(id='rozaje', after='berane', ko='로자예', en='Rožaje', native='Рожаје / Rožaje', lat=42.8413, lng=20.1673,
      blurb=['이바르강이 시작되는 하일라산 아래 도시로, 1797년 탑 가니치 쿨라가 박물관입니다.',
             'A town below Mount Hajla at the source of the Ibar, with the 1797 Ganić tower now a museum.'],
      highlights=[
          H('가니치 쿨라(향토 박물관)', 'Ganić Tower (Heritage Museum)', '1797년에 지은 방어용 탑으로, 1991년부터 로자예 향토 박물관입니다.', 'A defensive tower built in 1797, home to the Rožaje heritage museum since 1991.', 'Ganića kula Rožaje', 30, 45, n=TIXL),
          H('하일라산', 'Mount Hajla', '코소보 국경의 산으로, 가장 높은 봉우리는 2,403m이며 북쪽 비탈에 이바르강의 수원이 있습니다.', 'A mountain on the Kosovo border rising to 2,403 m, with the springs of the Ibar on its northern slopes.', 'Hajla', 240, 360, b='no', n='여름에만 오르기 좋고 길잡이와 함께 가는 편이 안전합니다.|Best climbed in summer, ideally with a guide.', group=NEAR),
      ],
      hubs=hubs([TGD()], None, st('Autobuska stanica Rožaje', '로자예 버스터미널')),
      itinerary={'days': [['', 1]], 'trips': [['하일라산|Mount Hajla', 2]]}, season=MTN,
      stay=[CEN('시내 중심', 'Centre', 'Rožaje centre', '버스터미널과 박물관이 가깝습니다.', 'Close to the bus station and museum.')],
      routes=[], transit=tr()),
    C(id='plav', after='rozaje', ko='플라브', en='Plav', native='Плав / Plav', lat=42.5975, lng=19.9412,
      blurb=['프로클레티예산 아래 빙하호 플라브 호숫가의 마을로, 림강이 이 호수에서 흘러나옵니다.',
             'A town on glacial Lake Plav below the Prokletije mountains, where the Lim river flows out of the lake.'],
      highlights=[
          H('플라브 호수', 'Lake Plav', '해발 906m 프로클레티예와 비시토르산 사이의 빙하호로, 길이 약 2.2km이며 림강이 시작되는 곳입니다.', 'A glacial lake at 906 m between Prokletije and Visitor, about 2.2 km long, where the Lim river begins.', 'Plavsko jezero', 60, 120, b='no', n=FREE),
          H('레제파기치 탑', 'Redžepagić Tower', '1671년 하산 베그 레제파기치가 방어와 손님맞이를 위해 지은 돌탑입니다.', 'A stone tower built in 1671 by Hasan Beg Redžepagić for defence and for receiving guests.', 'Redžepagića kula Plav', 15, 20, b='no', n=OUT),
          H('옛 나무 모스크', 'Old Wooden Mosque', '1471년에 지은 플라브의 옛 모스크입니다.', 'Plav’s old mosque, built in 1471.', 'Stara džamija Plav', 10, 15, b='no', n='예배 시간에는 들어가지 마세요.|Avoid prayer times.'),
      ],
      hubs=hubs([TGD()], None, st('Autobuska stanica Plav', '플라브 버스터미널')),
      itinerary=[1, 2, 3], season=MTN,
      stay=[CEN('마을 중심', 'Village centre', 'Plav centre', '호수와 탑이 걸어서 닿습니다.', 'The lake and tower are on foot.')],
      routes=[], transit=tr(SMALL, ko='마을은 걸어서, 구시녜와 산길은 차로 다닙니다.', en='Walk the village; a car for Gusinje and the mountains.')),
    C(id='gusinje', after='plav', ko='구시녜', en='Gusinje', native='Гусиње / Gusinje', lat=42.5636, lng=19.8330,
      blurb=['프로클레티예산 바로 아래의 작은 마을로, 알리 파샤 샘과 프로클레티예 국립공원 산길의 거점입니다.',
             'A small town right below the Prokletije mountains, the base for the Ali Pasha springs and the trails of Prokletije National Park.'],
      highlights=[
          H('알리 파샤 샘', 'Ali Pasha Springs', '마을 가까이 산기슭에서 솟는 샘들로, 구시녜의 알리 파샤 이름을 따서 부릅니다.', 'Springs welling up at the foot of the mountains near town, named after Ali Pasha of Gusinje.', 'Alipašini izvori Gusinje', 45, 60, b='no', n=FREE),
          H('베지르 모스크', 'Vizier’s Mosque', '1765년 슈코드라의 베지르 카라 마흐무드 부샤티가 지은 구시녜에서 가장 오래된 모스크입니다.', 'The oldest surviving mosque in Gusinje, built in 1765 by Kara Mahmud Bushati, vizier of Shkodër.', 'Vezirova džamija Gusinje', 10, 15, b='no', n='예배 시간에는 들어가지 마세요.|Avoid prayer times.'),
      ],
      hubs=hubs([TGD()], None, st('Gusinje', '구시녜 버스 정류장')),
      itinerary=[2, 1], season=MTN,
      stay=[('마을 중심', 'Village centre', 'Gusinje', '마을에서 묵기|Stay in the village', '산길 출발점까지 차로 가깝습니다.|A short drive to the trailheads.'), BASE('플라브', 'Plav', '차로 약 20분입니다.', 'About 20 min by car.')],
      routes=[], transit=tr(SMALL, ko='마을은 걸어서, 산길 입구는 차로 다닙니다.', en='Walk the village; a car to the trailheads.')),
]

T.json = __import__('json')
T.CITIES = CITIES
T.main()
