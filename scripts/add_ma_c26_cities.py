#!/usr/bin/env python3
"""Morocco 2nd pass, new cities (2026-12-03, user approved): Meknes, Ifrane (Fès-Meknès); Tétouan, Asilah, Al Hoceima
(Tanger-Tétouan-Al Hoceïma); El Jadida (Casablanca-Settat); Ouarzazate, Tinghir (Drâa-Tafilalet); Agadir, Taroudant
(Souss-Massa). Aït Benhaddou is a nearby sight of Ouarzazate and the Dadès Gorges of Tinghir.
Facts from Wikipedia en (Meknes imperial city, capital under Moulay Ismail 1672–1727; Bab Mansour finished 1732 by
Moulay Abdallah, named after the architect Mansour al-'Alj, on el-Hedim square; Mausoleum of Moulay Isma'il inside his
kasbah; Bou Inania Madrasa founded 1335–36 by Abu al-Hasan, Marinid; Heri es-Swani granary/silos and House of the Ten
Norias; Volubilis Amazigh-Roman city, 42 ha, 2.6 km walls, basilica/temple/arch, mosaics, Idris I; Moulay Idriss
Zerhoun on two hills, tomb of Idris I, 3 km from Volubilis; Ifrane founded 1929 as a hill station, >1,650 m, "Little
Switzerland", snow; Ifrane NP est. 2004, Barbary macaque; Tétouan medina UNESCO 1997, rebuilt by Granada refugees,
Spanish protectorate capital until 1956; Tetouan Archaeological Museum 1939, finds from Lixus and Tamuda; Asilah 31 km
south of Tangier, Portuguese walls 1471, ramparts intact, International Cultural Moussem since 1978, murals repainted
every year; Al Hoceima on the Rif coast, Quemado beach where Sanjurjo landed in 1925; Al Hoceima NP 2004, 480 km²
incl. 196 km² sea, limestone cliffs; El Jadida 96 km SW of Casablanca, Portuguese Mazagan, UNESCO 2004, Manueline
cistern and Church of the Assumption; Ouarzazate 1,151 m, gateway to the Draa valley, film studios, Kasbah Taourirt
of the Glaoui family; Aït Benhaddou ksar on the caravan route, UNESCO 1987; Tinghir capital of its province, 38 km of
palm oasis along the Todgha; Todgha Gorge last 600 m only 10 m wide, walls up to 160 m; Dadès Gorges walls 200–500 m;
Agadir rebuilt after the 1960 earthquake (old kasbah destroyed), 10 km beach, winter sun; Taroudant Saadian walls
6–8 km, souks by Assarag and Talmoklate squares, national heritage medina).
Korean travel alert from 0404.go.kr (3 Dec 2026): all Morocco outside Western Sahara is level 1.
Train minutes from oncf-voyages.ma, bus minutes from booking.ctm.ma (3–4 Dec 2026); drive times by OSRM. Run once."""
import os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'add_pl_c26_cities.py')).read()
exec(src[src.index('import add_daytrip_places3'):src.index('GDN = lambda')])

RC = 'routes-central.ts'
R_AFTER = r"^  r\('casablanca', 'marrakech', 'train', 160, .*\),\n"
TOWN = ['walk', 'taxi']
MOSQUE = '모로코의 모스크는 대부분 무슬림만 안에 들어갈 수 있어 밖에서 봅니다.|Most mosques in Morocco are open to Muslims only, so non-Muslims view them from outside.'
ATL = '봄(4~6월)과 가을(9~10월)이 다니기 좋습니다. 대서양 바람으로 여름에도 내륙보다 덜 덥습니다.|Spring (Apr–Jun) and autumn (Sep–Oct) are best; Atlantic breezes keep summer cooler than inland.'
NORTH = '봄과 가을이 다니기 좋고, 여름은 해변 철입니다. 겨울엔 비가 잦습니다.|Spring and autumn are best and summer is beach season; winters are rainy.'
INLAND = '봄(3~5월)과 가을(9~11월)이 다니기 좋습니다. 여름 낮은 덥고 겨울밤은 쌀쌀합니다.|Spring (Mar–May) and autumn (Sep–Nov) are best; summer days are hot and winter nights chilly.'
MTN = '해발 1,650m가 넘어 여름에도 시원하고 겨울엔 눈이 내립니다. 따뜻한 옷을 챙기세요.|At over 1,650 m it stays cool in summer and snows in winter; bring warm layers.'
SOUTH = '봄과 가을이 다니기 좋습니다. 여름 낮은 아주 덥고, 겨울엔 낮은 따뜻해도 밤은 춥습니다.|Spring and autumn are best; summer days are very hot, and winter nights are cold even when days are mild.'
SUN = '겨울에도 따뜻해 1년 내내 해변을 즐길 수 있습니다. 여름엔 안개가 끼는 날이 많습니다.|Warm even in winter, a year-round beach town; haze is common in summer.'


def C(**k):
    d = dict(country='ma', after='casablanca', hubs_file='hubs-central.ts', hubs_before='  tunis: {\n',
             itin_file='itinerary-iberia.ts', itin_before='  tunis: {', visit_file='visit-iberia.ts',
             visit_after=r"^  'casablanca-h\d+': v\(.*\),\n", stay_before='  tunis: [', transit_before='  tunis: {',
             places=None, daytrips=[], apps='', group_title=None)
    d.update(k)
    return d


def R(a, b, mode, m, *opts):
    extra = f", {{ {', '.join(opts)} }}" if opts else ''
    return (RC, R_AFTER, f"  r('{a}', '{b}', '{mode}', {m}{extra}),\n")


def CEN(ko, en, q, nko, nen):
    return (ko, en, q, FIRST, f'{nko}|{nen}')


def BASE(ko, en, nko, nen):
    return (f'{ko}에서 다녀오기', f'Base in {en}', en, '거점에서 다녀오기|Day trip from a base', f'{nko}|{nen}')


def CARM(m, frm_ko, frm_en):
    h, mm = divmod(m, 60)
    ko = (f'{h}시간 {mm}분' if mm else f'{h}시간') if h else f'{mm}분'
    en = (f'{h} hr {mm}' if mm else f'{h} hr') if h else f'{mm} min'
    return f'{frm_ko}에서 차로 약 {ko}입니다.|About {en} by car from {frm_en}.'


def tr(modes=TOWN, **k):
    return dict(modes=modes, **k)


def st(name, ko, note=None):
    return f"['{name}', '{ko}'" + (f", '{note}']" if note else ']')


RAK = lambda n=None: AP('RAK', 'Marrakech Menara', '마라케시 메나라 공항', n)
FEZ = lambda n=None: AP('FEZ', 'Fès–Saïs', '페스 사이스 공항', n)
TNG = lambda n=None: AP('TNG', 'Tangier Ibn Battouta', '탕헤르 이븐 바투타 공항', n)
AGA = lambda n=None: AP('AGA', 'Agadir–Al Massira', '아가디르 알마시라 공항', n)
OZZ = lambda n=None: AP('OZZ', 'Ouarzazate', '우아르자자트 공항', n)
AHU = lambda n=None: AP('AHU', 'Al Hoceima Cherif Al Idrissi', '알호세이마 공항', n)
CMN = lambda n=None: AP('CMN', 'Casablanca Mohammed V', '카사블랑카 모하메드 5세 공항', n)
CTM = lambda city_ko, note=None: st('Gare CTM', f'CTM 버스터미널', note)

CITIES = [
    # —— Fès-Meknès ——
    C(id='meknes', ko='메크네스', en='Meknes', native='مكناس · Meknès', lat=33.8936, lng=-5.5546,
      blurb=['모로코의 네 왕도 가운데 하나로, 알라위 왕조의 술탄 물레이 이스마일(재위 1672~1727)의 수도였습니다. 그가 지은 거대한 왕궁 단지와 성벽, 기념비적인 성문이 남아 있습니다.',
             'One of Morocco’s four imperial cities, capital of the Alaouite sultan Moulay Ismail (r. 1672–1727), whose vast palace complex, ramparts and monumental gates still stand.'],
      highlights=[
          H('바브 만수르와 엘헤딤 광장', 'Bab Mansour & el-Hedim Square', '물레이 이스마일 왕궁 단지(카스바)의 정문으로, 1732년 아들 물레이 압달라 때 완성되었습니다. 설계자 만수르 알이리지의 이름을 땄고, 앞의 엘헤딤 광장은 옛 건물을 허문 ‘잔해’라는 뜻입니다.', 'The ceremonial gate to Moulay Ismail’s kasbah, finished in 1732 under his son Moulay Abdallah and named after its architect Mansour al-‘Alj; el-Hedim square in front means “the rubble”, from the buildings demolished to make way.', 'Bab Mansour Meknes', 20, 30, b='no'),
          H('물레이 이스마일 영묘', 'Mausoleum of Moulay Ismail', '1672년부터 1727년까지 모로코를 다스린 술탄 물레이 이스마일이 잠든 묘역으로, 그의 옛 카스바 안에 있습니다.', 'The funerary complex of Sultan Moulay Ismail, who ruled Morocco from 1672 to 1727, inside his former kasbah.', 'Mausoleum of Moulay Ismail Meknes', 30, 45, n='단정한 옷을 입으세요.|Dress modestly.'),
          H('부 이나니아 마드라사', 'Bou Inania Madrasa', '1335~1336년 마리니드 왕조의 아부 알하산이 세운 이슬람 학교로, 화려한 마리니드 장식이 잘 남아 있습니다.', 'An Islamic college founded in 1335–36 by the Marinid ruler Abu al-Hasan, a fine and well-preserved example of Marinid decoration.', 'Medersa Bou Inania Meknes', 30, 45, n=TIX),
          H('헤리 에스수아니(곡물 창고)', 'Heri es-Souani (royal granaries)', '물레이 이스마일의 왕궁에 곡물을 대던 거대한 창고로, 물을 끌어 올리던 ‘열 개의 물레방아 집’과 이어져 있습니다.', 'The colossal granary of Moulay Ismail’s palace, joined to the House of the Ten Norias that raised its water.', 'Heri es-Souani Meknes', 45, 60, n=TIX),
          H('볼루빌리스', 'Volubilis', '베르베르와 로마의 고대 도시 유적으로, 마우레타니아 왕국의 수도였을 것으로 봅니다. 42ha 넓이에 성벽 2.6km, 바실리카·신전·개선문과 큰 모자이크 바닥의 집들이 남아 있습니다.', 'The ruins of an Amazigh-Roman city, probably capital of the kingdom of Mauretania: 42 ha within 2.6 km of walls, with a basilica, temple, triumphal arch and houses with large mosaic floors.', 'Volubilis', 90, 120, n=CARM(33, '메크네스', 'Meknes'), group=NEAR),
          H('물레이 이드리스 제르훈', 'Moulay Idriss Zerhoun', '제르훈산 기슭 두 언덕에 펼쳐진 마을로, 이드리스 왕조를 연 이드리스 1세의 묘가 있는 성지입니다. 볼루빌리스에서 3km 떨어져 있습니다.', 'A town on two hills at the foot of Mount Zerhoun, a holy place with the tomb of Idris I, founder of the Idrisid dynasty; 3 km from Volubilis.', 'Moulay Idriss Zerhoun', 60, 90, b='no', n=MOSQUE, group=NEAR),
      ],
      hubs=hubs([FEZ('차로 약 1시간|about 1 hr by car')], st('Meknès', '메크네스역 (ONCF)'), CTM('메크네스')),
      itinerary={'days': [['왕도 메크네스|Imperial Meknes', 1, 2, 4, 3]], 'trips': [['볼루빌리스와 물레이 이드리스|Volubilis & Moulay Idriss', 5, 6]]}, season=INLAND,
      stay=[CEN('메디나', 'Medina', 'Medina Meknes', '엘헤딤 광장과 바브 만수르가 걸어서 닿습니다.', 'El-Hedim square and Bab Mansour on foot.'), BASE('페스', 'Fez', '기차로 약 36분입니다.', 'About 36 min by train.')],
      routes=[R('fez', 'meknes', 'train', 36, "n: '거의 1시간마다|roughly hourly'")],
      transit=tr(['walk', 'taxi'], ko='메디나는 걸어서, 볼루빌리스와 물레이 이드리스는 택시를 대절해 갑니다.', en='Walk the medina; hire a taxi for Volubilis and Moulay Idriss.')),
    C(id='ifrane', ko='이프란', en='Ifrane', native='إفران · Ifrane', lat=33.5333, lng=-5.1167,
      blurb=['중부 아틀라스산맥 해발 1,650m가 넘는 곳에 프랑스가 1929년 여름 피서지로 세운 도시로, 알프스풍 집과 겨울 눈 덕에 ‘작은 스위스’라 불립니다.',
             'A town above 1,650 m in the Middle Atlas, founded by the French in 1929 as a summer hill station; its Alpine-style houses and winter snow earned it the nickname “Little Switzerland”.'],
      highlights=[
          H('이프란 시내', 'Ifrane town', '경사 지붕 집과 공원이 이어지는 깔끔한 피서지 거리로, 모로코의 다른 도시와 전혀 다른 분위기입니다.', 'A tidy resort town of pitched-roof houses and parks, unlike anywhere else in Morocco.', 'Ifrane', 60, 90, b='no'),
          H('이프란 국립공원(바바리마카크)', 'Ifrane National Park (Barbary macaques)', '2004년 지정한 중부 아틀라스의 국립공원으로, 멸종 위기종 바바리마카크가 남은 몇 안 되는 서식지입니다.', 'A Middle Atlas national park established in 2004, one of the few remaining habitats of the endangered Barbary macaque.', 'Ifrane National Park', 90, 180, b='no', n=CARM(42, '이프란', 'Ifrane') + ' 원숭이에게 먹이를 주지 마세요.|Do not feed the monkeys.', group=NEAR),
      ],
      hubs=hubs([FEZ('차로 약 1시간|about 1 hr by car')], None, CTM('이프란')),
      itinerary=[1, 2], season=MTN,
      stay=[CEN('시내 중심', 'Town centre', 'Ifrane', '공원과 식당이 걸어서 닿습니다.', 'Parks and restaurants on foot.'), BASE('페스', 'Fez', '차로 약 1시간 10분입니다.', 'About 1 hr 10 by car.')],
      routes=[R('fez', 'ifrane', 'bus', 55, "n: 'CTM · 하루 2편 안팎|CTM, about 2 a day'")],
      transit=tr(['walk', 'taxi'], ko='시내는 걸어서, 국립공원은 차나 택시로 갑니다.', en='Walk the town; car or taxi to the national park.')),
    # —— Tanger-Tétouan-Al Hoceïma ——
    C(id='tetouan', ko='테투안', en='Tétouan', native='تطوان · Tiṭwān', lat=35.5711, lng=-5.3724,
      blurb=['탕헤르에서 동남동쪽 약 60km 리프산맥 기슭의 도시로, 15세기 말 그라나다에서 온 사람들이 다시 세웠습니다. 1956년까지 스페인 보호령의 수도였고, 메디나는 1997년 세계유산이 되었습니다.',
             'A city at the foot of the Rif about 60 km east-south-east of Tangier, rebuilt in the late 15th century by refugees from Granada; capital of the Spanish protectorate until 1956, its medina became World Heritage in 1997.'],
      highlights=[
          H('테투안 메디나', 'Tétouan medina', '그라나다 이주민이 다시 세운 옛 도시로, 성벽과 일곱 성문, 세 요새가 남아 있습니다. 1997년 세계유산이 되었고 2017년엔 유네스코 공예·민속예술 창의도시가 되었습니다.', 'The old town rebuilt by refugees from Granada, still ringed by walls, seven gates and three forts; World Heritage since 1997 and a UNESCO Creative City of Crafts and Folk Art since 2017.', 'Medina of Tetouan', 120, 180, b='no'),
          H('테투안 고고학 박물관', 'Tetouan Archaeological Museum', '1939년에 문을 연 박물관으로, 로마 도시 릭수스와 타무다 유적에서 나온 도기·장신구·동전·조각을 보여 줍니다.', 'Opened in 1939, showing pottery, jewellery, coins and carvings from the Roman city of Lixus and the site of Tamuda.', 'Musée archéologique de Tétouan', 45, 60, n=TIX),
      ],
      hubs=hubs([TNG('차로 약 1시간|about 1 hr by car')], None, CTM('테투안')),
      itinerary=[1, 2], season=NORTH,
      stay=[CEN('메디나와 신시가지 경계', 'Medina edge & Ensanche', 'Place Hassan II Tetouan', '메디나와 스페인풍 신시가지가 모두 가깝습니다.', 'Close to both the medina and the Spanish-era new town.'), BASE('탕헤르', 'Tangier', '버스로 약 1시간입니다.', 'About 1 hr by bus.')],
      routes=[R('tangier', 'tetouan', 'bus', 60, "n: 'CTM · 하루 6편 안팎|CTM, about 6 a day'")],
      transit=tr(['walk', 'taxi'], ko='메디나는 걸어서, 셰프샤우엔은 차로 약 1시간 15분입니다.', en='Walk the medina; Chefchaouen is about 1 hr 15 by car.')),
    C(id='asilah', ko='아실라', en='Asilah', native='أصيلة · Aṣīlah', lat=35.4653, lng=-6.0346,
      blurb=['탕헤르에서 남쪽으로 31km 대서양 연안의 성벽 도시로, 1471년 포르투갈이 쌓은 성벽이 온전히 남아 있습니다. 1978년부터 열리는 국제 문화 축제 때마다 메디나 벽에 새 벽화가 그려집니다.',
             'A walled town on the Atlantic 31 km south of Tangier, its Portuguese ramparts of 1471 still intact; every year since 1978 its cultural festival paints new murals on the medina walls.'],
      highlights=[
          H('아실라 메디나와 성벽', 'Asilah medina & ramparts', '포르투갈이 쌓은 성벽에 둘러싸인 하얀 메디나로, 해마다 축제 때 화가들이 집 벽에 새 벽화를 그립니다.', 'A white medina inside Portuguese ramparts, where artists paint new murals on the house walls at each year’s festival.', 'Medina of Asilah', 90, 120, b='no'),
      ],
      hubs=hubs([TNG('차로 약 40분|about 40 min by car')], st('Asilah', '아실라역 (ONCF)')),
      itinerary=[1], season=ATL,
      stay=[CEN('메디나', 'Medina', 'Medina Asilah', '성벽 안 숙소에서 바다와 골목이 가깝습니다.', 'Inside the walls, by the sea and the lanes.'), BASE('탕헤르', 'Tangier', '기차로 약 35분입니다.', 'About 35 min by train.')],
      routes=[R('tangier', 'asilah', 'train', 33, "n: '직행 하루 6편 안팎|about 6 direct a day'")],
      transit=tr(['walk', 'taxi'], ko='작은 마을이라 걸어서 다닙니다. 역에서 메디나까지는 택시로 갑니다.', en='A small town to walk; take a taxi from the station to the medina.')),
    C(id='al-hoceima', ko='알호세이마', en='Al Hoceima', native='الحسيمة · Lḥusima', lat=35.2472, lng=-3.9322,
      blurb=['리프산맥 북쪽 지중해 연안의 작은 도시로, 청록빛 바다의 모래 해변과 산으로 둘러싸인 풍경이 아름답습니다. 1921~1926년 리프 공화국 시대의 중심지였습니다.',
             'A small town on the Mediterranean edge of the Rif, known for sandy beaches of turquoise water backed by mountains; a focal point of the Republic of the Rif in 1921–1926.'],
      highlights=[
          H('케마도 해변', 'Quemado beach', '시내 바로 아래의 이름난 해변으로, 1925년 스페인군 산후르호 장군이 상륙한 곳입니다.', 'The town’s well-known beach right below the centre, where General Sanjurjo’s Spanish troops landed in 1925.', 'Plage Quemado Al Hoceima', 60, 180, b='no'),
          H('알호세이마 국립공원', 'Al Hoceima National Park', '2004년 지정한 480km²(바다 196km² 포함)의 국립공원으로, 높은 석회암 절벽과 손대지 않은 해안이 이어집니다.', 'A 480 km² national park created in 2004, including 196 km² of sea, with high limestone cliffs and an unspoilt rocky coast.', 'Al Hoceima National Park', 180, 300, b='no', n=CARM(108, '알호세이마', 'Al Hoceima'), group=NEAR),
      ],
      hubs=hubs([AHU()], None, CTM('알호세이마')),
      itinerary=[1, 2], season=NORTH,
      stay=[CEN('시내와 케마도 해변', 'Town & Quemado beach', 'Al Hoceima', '해변과 식당이 걸어서 닿습니다.', 'Beach and restaurants on foot.')],
      routes=[R('fez', 'al-hoceima', 'bus', 315, "n: 'CTM · 하루 2편 안팎|CTM, about 2 a day'")],
      transit=tr(['walk', 'taxi'], ko='시내는 걸어서, 국립공원과 먼 해변은 차나 택시로 갑니다.', en='Walk the town; car or taxi to the park and outlying beaches.')),
    # —— Casablanca-Settat ——
    C(id='el-jadida', ko='엘자디다', en='El Jadida', native='الجديدة · El Jadida', lat=33.2316, lng=-8.5007,
      blurb=['카사블랑카 남서쪽 96km 대서양 연안의 항구 도시로, 16세기 초 포르투갈이 쌓은 요새 도시 마자간이 2004년 세계유산이 되었습니다.',
             'An Atlantic port 96 km south-west of Casablanca, whose Portuguese fortified city of Mazagan, built in the early 16th century, became World Heritage in 2004.'],
      highlights=[
          H('포르투갈 도시 마자간', 'Portuguese City of Mazagan', '16세기 초 포르투갈이 바다 위에 쌓은 요새 도시로, 1769년 모로코에 넘어왔습니다. 유럽과 모로코 문화가 섞인 르네상스 요새로 2004년 세계유산이 되었습니다.', 'The fortified sea town the Portuguese built in the early 16th century and gave up in 1769; World Heritage since 2004 as a Renaissance fortress blending European and Moroccan influences.', 'Cité portugaise El Jadida', 60, 90, b='no'),
          H('포르투갈 저수조', 'Portuguese Cistern', '요새 안 마누엘 양식의 지하 저수조로, 유네스코가 성모 승천 성당과 함께 포르투갈 시대의 가장 중요한 건물로 꼽습니다.', 'A Manueline underground cistern inside the fortress, which UNESCO ranks with the Church of the Assumption as the most important Portuguese-period buildings.', 'Citerne portugaise El Jadida', 20, 30, n=TIX),
      ],
      hubs=hubs([CMN('차로 약 1시간|about 1 hr by car')], st('El Jadida', '엘자디다역 (ONCF)')),
      itinerary=[1, 2], season=ATL,
      stay=[CEN('포르투갈 도시 주변', 'Around the Portuguese City', 'Cité portugaise El Jadida', '요새와 해변이 걸어서 닿습니다.', 'The fortress and beach on foot.'), BASE('카사블랑카', 'Casablanca', '기차로 약 1시간 30분입니다.', 'About 1 hr 30 by train.')],
      routes=[R('casablanca', 'el-jadida', 'train', 90, "fa: '카사블랑카 보야죄르역|Casa-Voyageurs'")],
      transit=tr(['walk', 'taxi'], ko='요새와 바닷가는 걸어서, 역에서는 택시로 갑니다.', en='Walk the fortress and seafront; taxi from the station.')),
    # —— Drâa-Tafilalet ——
    C(id='ouarzazate', ko='우아르자자트', en='Ouarzazate', native='ورزازات · Warzazat', lat=30.92, lng=-6.90,
      blurb=['하이 아틀라스산맥 남쪽 해발 1,151m 고원의 도시로, 드라 계곡과 사막 여행의 출발점입니다. 모로코에서 가장 큰 영화 촬영소가 있어 「글래디에이터」 등 여러 영화를 여기서 찍었습니다.',
             'A town on a plateau at 1,151 m south of the High Atlas, the starting point for the Draa valley and the desert; home to Morocco’s biggest film studios, where films such as Gladiator were shot.'],
      highlights=[
          H('타우리르트 카스바', 'Kasbah Taourirt', '주로 흙벽돌로 지은 옛 요새 저택으로, 19세기 글라위 가문이 넓혔습니다. 여러 강 계곡이 만나는 사하라 교역로의 길목을 지키던 곳입니다.', 'A rammed-earth fortified residence expanded by the Glaoui family in the 19th century, guarding the meeting of river valleys on the Saharan trade routes.', 'Kasbah Taourirt Ouarzazate', 45, 60, n=TIX),
          H('아이트 벤 하두', 'Aït Benhaddou', '사하라와 마라케시를 잇던 대상로의 흙벽돌 요새 마을(크사르)로, 모로코 흙 건축의 대표작입니다. 1987년 세계유산이 되었습니다.', 'A fortified earthen village (ksar) on the old caravan route between the Sahara and Marrakech, a showpiece of Moroccan earthen architecture and World Heritage since 1987.', 'Ait Benhaddou', 90, 120, b='no', n=CARM(47, '우아르자자트', 'Ouarzazate'), group=NEAR),
      ],
      hubs=hubs([OZZ()], None, CTM('우아르자자트')),
      itinerary={'days': [['', 1]], 'trips': [['아이트 벤 하두|Aït Benhaddou', 2]]}, season=SOUTH,
      stay=[CEN('시내 중심', 'Town centre', 'Ouarzazate', '카스바와 버스터미널이 가깝습니다.', 'Close to the kasbah and the bus station.')],
      routes=[R('marrakech', 'ouarzazate', 'bus', 285, "n: 'CTM · 하루 3편 안팎|CTM, about 3 a day'")],
      transit=tr(['walk', 'taxi'], ko='시내는 걸어서, 아이트 벤 하두는 택시나 투어로 갑니다.', en='Walk the town; taxi or tour to Aït Benhaddou.')),
    C(id='tinghir', ko='팅히르', en='Tinghir', native='تنغير · Tinɣir', lat=31.5147, lng=-5.5328,
      blurb=['하이 아틀라스산맥 남쪽의 오아시스 도시로, 토드가강을 따라 38km에 걸쳐 야자수 숲이 펼쳐집니다. 토드가 협곡과 다데스 협곡을 찾는 거점입니다.',
             'An oasis town south of the High Atlas, with palm groves stretching 38 km along the Todgha river — the base for the Todgha and Dadès gorges.'],
      highlights=[
          H('토드가 협곡', 'Todgha Gorge', '석회암 계곡의 마지막 600m가 가장 극적인 곳으로, 폭이 10m까지 좁아지고 양쪽 절벽이 160m까지 솟습니다.', 'The last 600 m of this limestone canyon are the most dramatic, narrowing to 10 m between sheer walls up to 160 m high.', 'Todgha Gorge', 90, 120, b='no', n=CARM(21, '팅히르', 'Tinghir'), group=NEAR),
          H('다데스 협곡', 'Dadès Gorges', '다데스강이 깎아 낸 협곡으로, 절벽 높이가 200~500m에 이릅니다.', 'Gorges carved by the Dadès river, with walls 200–500 m high.', 'Dades Gorges', 120, 180, b='no', n=CARM(90, '팅히르', 'Tinghir'), group=NEAR),
      ],
      hubs=hubs([OZZ('차로 약 3시간|about 3 hr by car')], None, CTM('팅히르')),
      itinerary={'days': [['토드가 협곡|Todgha Gorge', 1]], 'trips': [['다데스 협곡|Dadès Gorges', 2]]}, season=SOUTH,
      stay=[CEN('토드가 협곡 길', 'Todgha Gorge road', 'Todgha Gorge', '협곡 입구와 오아시스가 가깝습니다.', 'Close to the gorge and the oasis.'), CEN('시내', 'Town', 'Tinghir', '버스터미널과 식당이 가깝습니다.', 'Close to the bus station and restaurants.')],
      routes=[],
      transit=tr(['taxi'], ko='협곡은 택시나 차로 갑니다. 우아르자자트에서 차로 약 3시간, 메르주가까지 약 3시간 30분입니다.', en='Taxi or car to the gorges; about 3 hr by car from Ouarzazate and 3 hr 30 to Merzouga.')),
    # —— Souss-Massa ——
    C(id='agadir', ko='아가디르', en='Agadir', native='أكادير · Agadir', lat=30.4214, lng=-9.5831,
      blurb=['수스강 하구 북쪽 대서양 연안의 도시로, 1960년 지진으로 무너진 뒤 새로 세웠습니다. 10km 넘는 해변과 겨울에도 따뜻한 날씨로 모로코에서 가장 큰 해변 휴양지입니다.',
             'An Atlantic city just north of the Souss estuary, rebuilt after the 1960 earthquake; with over 10 km of beach and mild winters, Morocco’s largest seaside resort.'],
      highlights=[
          H('아가디르 해변과 산책로', 'Agadir beach & promenade', '10km 넘게 이어지는 모래 해변과 바닷가 산책로로, 1년 내내 해수욕을 할 수 있습니다.', 'More than 10 km of sand with a seafront promenade, swimmable year-round.', 'Agadir Beach', 60, 180, b='no'),
          H('아가디르 우플라(옛 카스바 언덕)', 'Agadir Oufella (old kasbah hill)', '1960년 지진으로 무너진 옛 카스바가 있던 언덕으로, 도시와 항구, 해변이 내려다보입니다.', 'The hill of the old kasbah destroyed in the 1960 earthquake, looking over the city, port and beach.', 'Kasbah Agadir Oufella', 45, 60, b='no'),
      ],
      hubs=hubs([AGA()], None, CTM('아가디르')),
      itinerary=[1, 2], season=SUN,
      stay=[CEN('해변 지구', 'Beachfront', 'Agadir Beach', '해변과 산책로, 식당이 가깝습니다.', 'Beach, promenade and restaurants close by.')],
      routes=[R('marrakech', 'agadir', 'bus', 195, "n: 'CTM · 하루 7편 안팎|CTM, about 7 a day'")],
      transit=tr(['walk', 'taxi'], ko='해변은 걸어서, 카스바 언덕과 수크는 택시로 갑니다.', en='Walk the beachfront; taxi to the kasbah hill and souk.')),
    C(id='taroudant', ko='타루단트', en='Taroudant', native='تارودانت · Tarudant', lat=30.471, lng=-8.8806,
      blurb=['아가디르 동쪽 수스 계곡의 시장 도시로, 16세기 사디 왕조 때 모습을 갖춘 성벽이 옛 도시를 감쌉니다. 메디나는 국가 문화유산입니다.',
             'A market town in the Souss valley east of Agadir, its old town wrapped in walls laid out under the 16th-century Saadians; the medina is a national heritage monument.'],
      highlights=[
          H('타루단트 성벽', 'Taroudant ramparts', '6~8km에 이르는 흙 성벽으로, 사디 왕조 때 지금 모습이 되었습니다.', 'Earthen ramparts 6–8 km long, given their present layout under the Saadians.', 'Remparts de Taroudant', 60, 90, b='no'),
          H('아사라그·탈모클라트 광장 수크', 'Souks of Assarag & Talmoklate squares', '두 중심 광장 곁에 하나씩 서는 시장으로, 관광지보다 현지 사람들의 장터에 가깝습니다.', 'A souk beside each of the two main squares, more a local market than a tourist one.', 'Place Assarag Taroudant', 60, 90, b='no'),
      ],
      hubs=hubs([AGA('차로 약 1시간 15분|about 1 hr 15 by car')], None, CTM('타루단트')),
      itinerary=[1, 2], season=SOUTH,
      stay=[CEN('메디나', 'Medina', 'Taroudant', '광장과 수크가 걸어서 닿습니다.', 'The squares and souks on foot.'), BASE('아가디르', 'Agadir', '차로 약 1시간 15분입니다.', 'About 1 hr 15 by car.')],
      routes=[],
      transit=tr(['walk', 'taxi'], ko='메디나는 걸어서 다닙니다. 아가디르에서 차로 약 1시간 15분입니다.', en='Walk the medina; about 1 hr 15 by car from Agadir.')),
]

T.json = __import__('json')
T.CITIES = CITIES
T.main()
