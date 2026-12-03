#!/usr/bin/env python3
"""Egypt 2nd pass, new cities (2026-12-03, user approved): Rashid (Beheira); Faiyum (Faiyum); Bahariya Oasis (Giza);
Marsa Alam, El Quseir (Red Sea); El Alamein, Siwa (Matrouh); Sharm El Sheikh, Dahab, Saint Catherine (South Sinai).
Facts from Wikipedia en (Rosetta 65 km east of Alexandria, Ottoman mansions; Rashid National Museum in the Arab Killy
house of governor Arab Gali Hussein Bey, opened 1959, redeveloped 1986, Rosetta Stone copy; Fort Julien 5 km NW, built
by the Mamluks, Rosetta Stone found 1799; Faiyum 100 km SW of Cairo, four waterwheels = governorate symbol; Lake Qarun
= remnant of Lake Moeris, hypersaline; Wadi El Rayan two lakes 50.9 and 62 km², largest waterfalls in Egypt; Wadi
Al-Hitan UNESCO 2005, earliest whales; Bahariya ~370 km from Cairo, Giza Governorate, El Bawiti, tours to White and
Black Deserts; White Desert protected 2002, chalk formations, 45 km N of Qasr al-Farafra, 300 km²; Marsa Alam built
from 1995, airport 2003, "Egyptian Maldives", Abu Dabbab turtles and dolphins; Wadi El Gemal NP 7,450 km², 450 coral
species, dugong, green turtles; El Qoseir ~5,000 years, Tjau / Myos Hormos, end of the Wadi Hammamat trail, 138 km
south of Hurghada; de: Ottoman fort of Sultan Selim (16th c.) on the main road; El Alamein 106 km west of Alexandria,
battles July and Oct–Nov 1942; Alamein Memorial 11,866 names, 6,425 identified Commonwealth graves; Italian memorial
on Tel el-Eisa (Hill 33), white marble tower, largest national memorial, cemetery and museum; Siwa 50 km from Libya,
560 km from Cairo, ~200 springs, Siwi Berbers, Shali of kershif towering five storeys with one restored mosque, oracle
temple ruins in Aghurmi with 4th-c. BC inscriptions, Alexander's visit, Gebel al-Mawta Roman rock-cut tombs,
Cleopatra's Bath spring, >40 °C possible from March; Sharm El Sheikh South Sinai hub, Naama Bay main tourist area,
Ras Muhammad NP at the southern tip between the Gulfs of Suez and Aqaba; Dahab 80 km NE of Sharm, "diving capital";
Blue Hole a few km north, just over 100 m deep, Arch ceiling 55 m, deaths, police check for certified guides; Saint
Catherine town 1,586 m, UNESCO 2002, monastery 548–565 by Justinian, oldest continuously inhabited Christian
monastery, burning bush; Mount Sinai 2,285 m, Mount Catherine 2,629 m highest in Egypt).
Korean travel alert from 0404.go.kr (3 Dec 2026): level 2 Western Desert and St Catherine/Taba; level 1 Dahab,
Sharm, Nile cities, Matrouh–Mediterranean. Bus minutes from go-bus.com timetables (6 Dec 2026); drive times by OSRM.
Run once."""
import os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'add_pl_c26_cities.py')).read()
exec(src[src.index('import add_daytrip_places3'):src.index('GDN = lambda')])

RC = 'routes-central.ts'
R_AFTER = r"^  r\('cairo', 'alexandria', 'train', 150, .*\),\n"
EGY = 'https://egymonuments.gov.eg/'
TIXE = '유료입니다. 표는 현장이나 관광유물부 공식 사이트에서 삽니다.|Ticketed; buy at the gate or on the Ministry of Tourism and Antiquities site.'
L2 = ' 외교부 여행경보 2단계(여행자제) 지역입니다.'
L2EN = ' Rated level 2 (avoid non-essential travel) in the Korean travel alert.'
TOWN = ['walk', 'taxi']
SEA = '1년 내내 바다에 들어갈 수 있지만 여름 낮은 아주 덥습니다. 겨울 바다는 조금 차갑습니다.|Swimmable all year, though summer days are very hot and the winter sea a little cool.'
DES = '봄부터 더위가 시작돼 3월에도 40°C를 넘는 날이 있습니다. 늦가을부터 겨울(대략 11~2월)이 다니기 좋고, 사막의 겨울밤은 춥습니다.|Heat builds from spring, with days over 40 °C possible even in March; late autumn to winter (roughly Nov–Feb) is best, and desert winter nights are cold.'
MED = '지중해 바람으로 다른 지역보다 덜 덥습니다. 여름엔 이집트 사람들이 많이 찾는 휴양지가 붐빕니다.|Mediterranean winds keep it cooler than inland; resorts fill with Egyptian holidaymakers in summer.'
MILD = '봄(3~4월)과 가을(10~11월)이 다니기 좋고, 여름 낮은 덥습니다.|Spring (Mar–Apr) and autumn (Oct–Nov) are best; summer days are hot.'
MTN = '해발 1,500m가 넘어 여름에도 밤엔 서늘하고 겨울밤은 영하로 내려가기도 합니다. 따뜻한 옷을 챙기세요.|At over 1,500 m, nights are cool even in summer and can drop below freezing in winter; bring warm layers.'


def C(**k):
    d = dict(country='eg', after='hurghada', hubs_file='hubs-central.ts', hubs_before='  amman: {\n',
             itin_file='itinerary-iberia.ts', itin_before='  amman: {', visit_file='visit-iberia.ts',
             visit_after=r"^  'cairo-h\d+': v\(.*\),\n", stay_before='  amman: [', transit_before='  amman: {',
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


CAI = lambda n=None: AP('CAI', 'Cairo International', '카이로 국제공항', n)
HBE = lambda n=None: AP('HBE', 'Borg El Arab', '보르그 엘 아랍 공항', n)
SSH = lambda n=None: AP('SSH', 'Sharm El Sheikh International', '샴엘셰이크 국제공항', n)
RMF = lambda n=None: AP('RMF', 'Marsa Alam International', '마르사알람 국제공항', n)
HRG = lambda n=None: AP('HRG', 'Hurghada International', '후르가다 공항', n)
MUH = lambda n=None: AP('MUH', 'Marsa Matruh', '마르사마트루흐 공항', n)

CITIES = [
    # —— Beheira ——
    C(id='rashid', ko='라시드(로제타)', en='Rashid (Rosetta)', native='رشيد · Rashīd', lat=31.4044, lng=30.4164,
      blurb=['알렉산드리아 동쪽 65km 나일강 하구의 항구 도시로, 1799년 근처 요새에서 로제타석이 나왔습니다. 19세기엔 오스만 시대 저택과 감귤 과수원으로 이름난 여행지였습니다.',
             'A port at the Nile mouth 65 km east of Alexandria, near the fort where the Rosetta Stone was found in 1799; in the 19th century a favourite stop known for its Ottoman mansions and citrus groves.'],
      highlights=[
          H('라시드 국립 박물관(아랍 킬리 저택)', 'Rashid National Museum (Arab Killy House)', '오스만 시대 총독 아랍 갈리 후세인 베이가 살던 3층 저택에 든 박물관으로, 프랑스·영국군과 싸운 도시의 역사와 생활 도구, 로제타석 복제품을 보여 줍니다. 1959년 군사 박물관으로 문을 열어 1986년 지금 모습이 되었습니다.', 'A museum in the three-storey townhouse of the Ottoman governor Arab Gali Hussein Bey, telling the story of the town’s battles against the French and British, with everyday objects and a copy of the Rosetta Stone; opened as a military museum in 1959 and redeveloped in 1986.', 'Rashid National Museum', 45, 60, n=TIXE, t=EGY),
          H('포르 쥘리앵(로제타석 발견지)', 'Fort Julien (Rosetta Stone find site)', '라시드 북서쪽 약 5km 나일강 서안의 요새로, 맘루크가 처음 짓고 나폴레옹 원정 때 프랑스군이 차지했습니다. 1799년 이곳에서 로제타석이 나왔습니다.', 'A fort on the west bank of the Nile about 5 km north-west of Rashid, first built by the Mamluks and held by the French during Napoleon’s campaign; the Rosetta Stone was found here in 1799.', 'Fort Qaitbay Rashid', 30, 45, n='시내에서 차로 약 10분입니다.|About 10 min by car from town.'),
      ],
      hubs=hubs([HBE('알렉산드리아|Alexandria')]),
      itinerary=[1, 2], season=MILD,
      stay=[BASE('알렉산드리아', 'Alexandria', '차로 약 50분입니다.', 'About 50 min by car.'), CEN('시내', 'Town', 'Rashid', '박물관과 옛 저택이 걸어서 닿습니다.', 'The museum and old houses are on foot.')],
      routes=[], transit=tr(ko='시내는 걸어서, 알렉산드리아에서는 차나 택시로 갑니다(약 50분).', en='Walk the town; car or taxi from Alexandria (about 50 min).')),
    # —— Faiyum ——
    C(id='faiyum', ko='파이윰', en='Faiyum', native='الفيوم · el-Fayyūm', lat=29.3084, lng=30.8441,
      blurb=['카이로 남서쪽 100km 파이윰 오아시스의 중심 도시로, 이집트에서 가장 오래된 도시 가운데 하나입니다. 근교에 카룬 호수와 와디 엘라얀 폭포, 고래 화석의 와디 엘히탄이 있습니다.',
             'The main town of the Faiyum Oasis, 100 km south-west of Cairo and one of the oldest cities in Egypt, with Lake Qarun, the Wadi El Rayan falls and the whale fossils of Wadi Al-Hitan nearby.'],
      highlights=[
          H('파이윰 물레방아', 'Faiyum waterwheels', '시내 한가운데 운하에서 도는 네 개의 물레방아로, 파이윰 주의 상징입니다.', 'Four waterwheels turning on the canal in the town centre, the symbol of Faiyum Governorate.', 'Sawaqi Faiyum waterwheels', 15, 20, b='no', n=FREE),
          H('카룬 호수', 'Lake Qarun', '파이윰 오아시스를 넓게 덮었던 고대 모이리스 호수가 줄어들어 남은 짠물 호수입니다.', 'The salt lake that remains of ancient Lake Moeris, which once covered much of the Faiyum Oasis.', 'Lake Qarun', 60, 120, b='no', group=NEAR),
          H('와디 엘라얀 폭포', 'Wadi El Rayan waterfalls', '사막 속 위·아래 두 호수 사이로 떨어지는 폭포로, 이집트에서 가장 큰 폭포로 꼽히는 보호구역입니다.', 'Falls between an upper and a lower lake in the desert — counted as the largest waterfalls in Egypt, inside a nature reserve.', 'Wadi El Rayan Waterfalls', 90, 120, n=CARM(68, '파이윰', 'Faiyum'), group=NEAR),
          H('와디 엘히탄(고래 계곡)', 'Wadi Al-Hitan (Valley of the Whales)', '육지에서 바다로 돌아간 초기 고래 화석 수백 점이 드러난 골짜기로, 2005년 세계유산이 되었습니다.', 'A valley exposing hundreds of fossils of the earliest whales, which moved from land to sea; a World Heritage Site since 2005.', 'Wadi Al-Hitan', 120, 180,
            n='파이윰에서 차로 약 2시간 45분이며, 마지막 길은 사륜구동 차가 필요해 투어로 많이 갑니다. 서부 사막 안이라 외교부 여행경보 2단계(여행자제) 지역에 해당합니다.|About 2 hr 45 by car from Faiyum, the last stretch needing a 4×4, so most go on a tour; it lies in the Western Desert, rated level 2 in the Korean travel alert.', group=NEAR),
      ],
      hubs=hubs([CAI('카이로|Cairo')]),
      itinerary={'days': [['', 1, 2]], 'trips': [['와디 엘라얀과 와디 엘히탄|Wadi El Rayan & Wadi Al-Hitan', 3, 4]]}, season=MILD,
      stay=[BASE('카이로', 'Cairo', '차로 약 1시간 15분입니다.', 'About 1 hr 15 by car.'), CEN('카룬 호숫가', 'Lake Qarun shore', 'Lake Qarun', '호수와 사막 투어 출발이 가깝습니다.', 'Close to the lake and desert tours.')],
      routes=[], transit=tr(['taxi', 'walk'], ko='근교는 차를 빌리거나 투어로 다닙니다. 카이로에서 차로 약 1시간 15분입니다.', en='Hire a car or join a tour for the surroundings; about 1 hr 15 by car from Cairo.')),
    # —— Giza ——
    C(id='bahariya', ko='바하리야 오아시스', en='Bahariya Oasis', native='الواحات البحرية · el-Wāḥāt el-Baḥrīya', lat=28.3486, lng=28.8656,
      blurb=['카이로에서 약 370km 떨어진 서부 사막의 오아시스로, 중심 마을 바위티에서 흑사막·백사막 투어가 출발합니다.' + L2,
             'A Western Desert oasis about 370 km from Cairo; tours to the Black and White Deserts leave from its main village, El Bawiti.' + L2EN],
      highlights=[
          H('백사막 국립공원', 'White Desert National Park', '바람과 모래가 깎아 낸 하얀 백악 바위들이 늘어선 300km² 넓이의 보호구역으로, 2002년 보호구역이 되었습니다. 카스르 알파라프라 북쪽 45km에 있습니다.', 'A 300 km² reserve of white chalk formations sculpted by wind and sand, protected since 2002, 45 km north of Qasr al-Farafra.', 'White Desert National Park', 240, 600,
            n='바하리야에서 출발하는 사막 투어(사륜구동)로 가며, 바위티에서 차로 약 2시간입니다.|Reached on a desert tour by 4×4 from Bahariya, about 2 hr by car from El Bawiti.', group=NEAR),
      ],
      hubs=hubs([CAI('카이로, 차로 약 4시간 30분|Cairo, about 4 hr 30 by car')]),
      itinerary={'days': [['백사막|White Desert', 1]]}, season=DES,
      stay=[CEN('바위티', 'El Bawiti', 'Bawiti', '사막 투어가 출발하는 중심 마을입니다.', 'The main village, where desert tours start.')],
      routes=[], transit=tr(['taxi'], ko='사막은 투어 차량(사륜구동)으로만 다닙니다. 카이로에서 차로 약 4시간 30분입니다.', en='The desert is reached only on 4×4 tours; about 4 hr 30 by car from Cairo.')),
    # —— Red Sea ——
    C(id='el-quseir', ko='엘쿠세이르', en='El Quseir', native='القصير · el-Qoṣēr', lat=26.1039, lng=34.2811,
      blurb=['약 5,000년 동안 사람이 살아온 홍해 연안의 항구 도시로, 나일강에서 사막을 건너오는 와디 함마마트 길의 끝이었습니다. 후르가다에서 남쪽으로 138km입니다.',
             'A Red Sea port lived in for some 5,000 years, once the end of the Wadi Hammamat trail across the desert from the Nile; 138 km south of Hurghada.'],
      highlights=[
          H('쿠세이르 요새(술탄 셀림 요새)', 'Quseir Fort (Fort of Sultan Selim)', '큰길가에 선 16세기 오스만 요새로, 도시의 대표 볼거리입니다.', 'The 16th-century Ottoman fort on the main road, the town’s chief sight.', 'Quseir Fort', 30, 45, n=TIXE),
      ],
      hubs=hubs([RMF('차로 약 1시간|about 1 hr by car'), HRG('차로 약 1시간 45분|about 1 hr 45 by car')], None, st('Go Bus El Quseir', '고버스 정류장', '카이로행|to Cairo')),
      itinerary=[1], season=SEA,
      stay=[CEN('구시가와 해변', 'Old town & beaches', 'El Quseir', '요새와 옛 항구가 걸어서 닿습니다.', 'The fort and old harbour are on foot.')],
      routes=[R('cairo', 'el-quseir', 'bus', 480, "n: '하루 2편 안팎|about 2 a day'")],
      transit=tr(ko='시내는 걸어서, 해변 리조트는 택시로 다닙니다.', en='Walk the town; taxis to the beach resorts.')),
    C(id='marsa-alam', ko='마르사알람', en='Marsa Alam', native='مرسى علم · Marsā ʿAlam', lat=25.0667, lng=34.9,
      blurb=['1995년부터 개발한 홍해 남부의 휴양지로, 2003년 국제공항이 생기며 커졌습니다. 맑은 바다와 흰 모래 해변으로 ‘이집트의 몰디브’라 불립니다.',
             'A southern Red Sea resort developed from 1995 and boosted by its international airport in 2003, nicknamed the “Egyptian Maldives” for its clear water and white sand.'],
      highlights=[
          H('아부 다바브 해변', 'Abu Dabbab beach', '바다거북과 돌고래, 상어를 보았다는 이야기가 많은 해변으로, 스노클링으로 유명합니다.', 'A beach where visitors report turtles, dolphins and sharks, popular for snorkelling.', 'Abu Dabbab Bay', 120, 240, b='no'),
          H('와디 엘게말 국립공원', 'Wadi El Gemal National Park', '바다와 육지를 합쳐 7,450km²인 국립공원으로, 산호 450종과 듀공·푸른바다거북이 사는 바다, 섬 다섯 곳을 품고 있습니다.', 'A 7,450 km² park of land and sea, with 450 species of coral, dugongs and green turtles, and five islands.', 'Wadi El Gemal National Park', 180, 300, b='no', n='투어나 차로 갑니다.|Visit on a tour or by car.', group=NEAR),
      ],
      hubs=hubs([RMF('차로 약 55분|about 55 min by car')], None, st('Go Bus Marsa Alam', '고버스 정류장', '카이로행|to Cairo')),
      itinerary=[1, 2], season=SEA,
      stay=[CEN('해변 리조트', 'Beach resorts', 'Marsa Alam', '리조트마다 바다 앞 산호초가 있습니다.', 'Most resorts have a house reef.')],
      routes=[R('cairo', 'marsa-alam', 'bus', 660, "n: '하루 2편 안팎|about 2 a day'")],
      transit=tr(['taxi'], ko='리조트가 흩어져 있어 택시나 투어 차량으로 다닙니다.', en='Resorts are spread out; use taxis or tour transport.')),
    # —— Matrouh ——
    C(id='el-alamein', ko='엘알라메인', en='El Alamein', native='العلمين · el-ʿAlamein', lat=30.8333, lng=28.95,
      blurb=['알렉산드리아 서쪽 106km 지중해 연안의 도시로, 1942년 두 차례 엘알라메인 전투가 벌어진 곳입니다. 지금은 해변 리조트가 늘어선 여름 휴양지입니다.',
             'A Mediterranean town 106 km west of Alexandria, scene of the two Battles of El Alamein in 1942 and now a summer resort lined with beach hotels.'],
      highlights=[
          H('엘알라메인 전쟁 묘지와 알라메인 기념비', 'El Alamein War Cemetery & Alamein Memorial', '영연방 전쟁묘지위원회의 묘지로, 신원이 확인된 영연방 군인 6,425명이 묻혀 있고 입구의 기념비에는 무덤이 없는 11,866명의 이름이 새겨 있습니다.', 'A Commonwealth War Graves Commission cemetery with 6,425 identified Commonwealth burials; the memorial at its entrance names 11,866 men with no known grave.', 'El Alamein War Cemetery', 45, 60, b='no', n=FREE),
          H('이탈리아 전쟁 기념관', 'Italian War Memorial', '격전지 텔 엘에이사(33고지)에 세운 흰 대리석 탑의 묘지 겸 박물관으로, 엘알라메인의 나라별 기념관 가운데 가장 큽니다.', 'A white marble tower with a cemetery and museum on Tel el-Eisa (Hill 33), scene of heavy fighting — the largest of the national memorials at El Alamein.', 'Italian War Memorial El Alamein', 30, 45, b='no'),
      ],
      hubs=hubs([HBE('알렉산드리아, 차로 약 1시간 30분|Alexandria, about 1 hr 30 by car')]),
      itinerary=[1, 2], season=MED,
      stay=[BASE('알렉산드리아', 'Alexandria', '차로 약 1시간 30분입니다.', 'About 1 hr 30 by car.'), CEN('해변 리조트', 'Beach resorts', 'El Alamein', '여름 휴가철에 붐빕니다.', 'Busy in the summer holidays.')],
      routes=[], transit=tr(['taxi'], ko='기념관들은 서로 떨어져 있어 차나 택시로 다닙니다.', en='The memorials are spread out; get around by car or taxi.')),
    C(id='siwa', ko='시와 오아시스', en='Siwa Oasis', native='واحة سيوة · Wāḥat Sīwah', lat=29.2032, lng=25.5196,
      blurb=['리비아 국경에서 동쪽으로 50km, 카이로에서 560km 떨어진 서부 사막의 오아시스로, 베르베르계 시와 사람들이 삽니다. 샘 200여 곳과 대추야자·올리브 숲, 알렉산드로스 대왕이 찾은 아몬 신탁으로 유명합니다.' + L2,
             'A Western Desert oasis 50 km east of the Libyan border and 560 km from Cairo, home to the Berber Siwi people, with some 200 springs, date and olive groves and the oracle of Amun visited by Alexander the Great.' + L2EN],
      highlights=[
          H('샬리 요새', 'Shali fortress', '소금과 진흙을 섞은 벽돌 ‘케르시프’와 야자나무로 바위 언덕 위에 지은 옛 마을 겸 요새로, 무너져 가면서도 지금 마을 위로 5층 높이에 솟아 있고 밤엔 조명을 켭니다. 안의 모스크 하나는 고쳐서 지금도 씁니다.', 'The old fortified town built on a rock of kershif — salt and mud brick — and palm logs; slowly crumbling, it still towers five storeys over the modern town and is floodlit at night. One mosque inside has been restored and is in use.', 'Shali Siwa', 45, 60, b='no'),
          H('아몬 신탁 신전', 'Temple of the Oracle of Amun', '아그후르미 마을 폐허 속에 남은 신탁 신전 터로, 기원전 4세기 비문이 남아 있습니다. 알렉산드로스 대왕이 이곳을 찾아 신탁을 받았다고 전합니다.', 'The remains of the oracle temple in the ruins of Aghurmi, with inscriptions from the 4th century BC; Alexander the Great came here to consult the oracle.', 'Temple of the Oracle Siwa', 45, 60, n=TIXE),
          H('죽은 자의 산(제벨 알마우타)', 'Gebel al-Mawta (Mountain of the Dead)', '바위를 파서 만든 무덤 수십 기가 있는 로마 시대 공동묘지입니다.', 'A Roman-era necropolis with dozens of rock-cut tombs.', 'Gebel al-Mawta', 30, 45, n=TIXE),
          H('클레오파트라 샘', 'Cleopatra’s Spring', '옛날부터 이용해 온 천연 샘으로, 지금도 물에 들어갈 수 있습니다.', 'A natural spring used since antiquity, where you can still bathe.', 'Cleopatra Spring Siwa', 30, 60, b='no'),
      ],
      hubs=hubs([MUH('차로 약 3시간 45분|about 3 hr 45 by car')]),
      itinerary=[1, 2, 3, 4], season=DES,
      stay=[CEN('시와 마을', 'Siwa town', 'Siwa', '샬리 요새 아래 마을로, 자전거로 유적을 돌 수 있습니다.', 'The town below the Shali; the sights are a bike ride away.')],
      routes=[], transit=tr(['walk', 'bike', 'taxi'], ko='마을과 유적은 자전거나 당나귀 수레, 툭툭으로 다닙니다. 마르사마트루흐에서 차로 약 3시간 45분입니다.', en='Get around by bike, donkey cart or tuk-tuk; about 3 hr 45 by car from Marsa Matruh.')),
    # —— South Sinai ——
    C(id='sharm-el-sheikh', ko='샴엘셰이크', en='Sharm El Sheikh', native='شرم الشيخ · Sharm el-Sheikh', lat=27.915, lng=34.3275,
      blurb=['시나이반도 남쪽 끝 티란 해협을 내려다보는 휴양 도시로, 남시나이 주의 중심입니다. 어촌이던 곳이 국제 휴양지와 회의 도시로 컸습니다.',
             'A resort city on the southern tip of Sinai overlooking the Straits of Tiran, the hub of South Sinai — a former fishing village grown into an international resort and conference city.'],
      highlights=[
          H('나마 베이', 'Naama Bay', '카페와 식당, 호텔, 바자가 모인 샴엘셰이크 관광의 중심 만입니다.', 'The bay at the heart of tourist Sharm, packed with cafés, restaurants, hotels and bazaars.', 'Naama Bay', 60, 120, b='no'),
          H('라스 무함마드 국립공원', 'Ras Muhammad National Park', '시나이반도 남쪽 끝, 수에즈만과 아카바만이 만나는 곳의 국립공원으로 산호초와 해안 풍경을 보호합니다.', 'A national park at the southern tip of Sinai, where the Gulfs of Suez and Aqaba meet, protecting coral reefs and coastline.', 'Ras Muhammad National Park', 180, 300, n=CARM(29, '샴엘셰이크', 'Sharm El Sheikh'), group=NEAR),
      ],
      hubs=hubs([SSH()], None, st('Go Bus Sharm El Sheikh', '고버스 정류장', '카이로·다합행|to Cairo and Dahab')),
      itinerary={'days': [['', 1]], 'trips': [['라스 무함마드|Ras Muhammad', 2]]}, season=SEA,
      stay=[CEN('나마 베이', 'Naama Bay', 'Naama Bay', '식당과 가게가 모여 있어 걸어 다니기 좋습니다.', 'Restaurants and shops within walking distance.')],
      routes=[R('cairo', 'sharm-el-sheikh', 'bus', 420)],
      transit=tr(['taxi', 'rideshare'], ko='리조트와 나마 베이 사이는 택시로 다닙니다.', en='Use taxis between the resorts and Naama Bay.')),
    C(id='dahab', ko='다합', en='Dahab', native='دهب · Dahab', lat=28.4931, lng=34.5133,
      blurb=['샴엘셰이크 북동쪽 약 80km 아카바만의 작은 마을로, ‘남시나이의 다이빙 수도’라 불리며 세계적인 다이빙 명소가 모여 있습니다.',
             'A small town on the Gulf of Aqaba about 80 km north-east of Sharm El Sheikh, known as the “diving capital” of South Sinai.'],
      highlights=[
          H('블루홀', 'Blue Hole', '다합 북쪽 몇 km 바닷가의 깊이 100m가 넘는 수직 구멍으로, 해변에서 바로 깊은 물에 들어갈 수 있어 프리다이빙 명소입니다. 수심 55m의 ‘아치’에서 사고가 잦아 경찰이 자격 있는 가이드 동행을 확인합니다.', 'A sinkhole just over 100 m deep a few kilometres north of Dahab, popular for freediving straight from the shore; the “Arch” at 55 m has claimed many lives, and police now check that divers have a certified guide.', 'Blue Hole Dahab', 120, 240, b='no', n='수면 스노클링은 누구나 할 수 있지만, 다이빙은 반드시 현지 다이빙 센터 가이드와 함께 하세요.|Anyone can snorkel at the surface, but dive only with a local dive-centre guide.'),
      ],
      hubs=hubs([SSH('차로 약 1시간 15분|about 1 hr 15 by car')], None, st('Go Bus Dahab', '고버스 정류장', '카이로행|to Cairo')),
      itinerary=[1], season=SEA,
      stay=[CEN('마스밧(아살라)', 'Masbat (Asalah)', 'Masbat Dahab', '바닷가 산책로에 식당과 다이빙 센터가 모여 있습니다.', 'Restaurants and dive centres line the seafront promenade.')],
      routes=[R('cairo', 'dahab', 'bus', 600)],
      transit=tr(['walk', 'taxi'], ko='마을은 걸어서, 블루홀은 택시로 갑니다.', en='Walk the town; take a taxi to the Blue Hole.')),
    C(id='saint-catherine', ko='세인트캐서린', en='Saint Catherine', native='سانت كاترين · Sānt Kātrīn', lat=28.5564, lng=33.9524,
      blurb=['시나이산 기슭 해발 1,586m의 마을로, 세계유산 성 카타리나 수도원이 있습니다.' + L2,
             'A town at 1,586 m at the foot of Mount Sinai, home to the World Heritage Saint Catherine’s Monastery.' + L2EN],
      highlights=[
          H('성 카타리나 수도원', 'Saint Catherine’s Monastery', '548~565년 비잔틴 황제 유스티니아누스가 모세의 ‘불타는 떨기나무’로 전하는 곳을 둘러 지은 수도원으로, 사람이 계속 살아온 기독교 수도원 가운데 세계에서 가장 오래되었습니다.', 'Built in 548–565 by the Byzantine emperor Justinian around what is said to be Moses’ burning bush — the world’s oldest continuously inhabited Christian monastery.', 'Saint Catherine’s Monastery', 60, 90, n='단정한 옷을 입으세요. 방문 시간이 짧으니 현지에서 확인하세요.|Dress modestly; visiting hours are short, so check locally.'),
          H('시나이산(제벨 무사)', 'Mount Sinai (Jebel Musa)', '모세가 십계명을 받았다고 전하는 산 가운데 하나로 높이 2,285m입니다. 바로 옆 카타리나산(2,629m)은 이집트 최고봉입니다.', 'One of the places held to be where Moses received the Ten Commandments, 2,285 m high; neighbouring Mount Catherine (2,629 m) is the highest peak in Egypt.', 'Mount Sinai', 240, 360, b='no', n='오르막 길을 몇 시간 걸어 오르니 편한 신발과 따뜻한 옷을 챙기세요.|A climb of several hours; bring good shoes and warm layers.'),
      ],
      hubs=hubs([SSH('차로 약 2시간 35분|about 2 hr 35 by car')]),
      itinerary=[1, 2], season=MTN,
      stay=[CEN('수도원 근처', 'Near the monastery', 'Saint Catherine', '수도원과 등산로 입구가 가깝습니다.', 'Close to the monastery and the trailhead.'), BASE('다합', 'Dahab', '차로 약 1시간 35분입니다.', 'About 1 hr 35 by car.')],
      routes=[], transit=tr(['walk', 'taxi'], ko='마을과 수도원은 걸어서, 다합·샴엘셰이크에서는 차나 투어로 갑니다.', en='Walk around the village and monastery; car or tour from Dahab or Sharm.')),
]

T.json = __import__('json')
T.CITIES = CITIES
T.main()
