#!/usr/bin/env python3
"""Spain batch 1 (2026-12-10, user decision): eight places promoted from other cities' lists — San Lorenzo de El
Escorial (madrid-h15), Alcalá de Henares (madrid-h16), Aranjuez (madrid-h17), Figueres (barcelona-h25), Baeza (ubeda-h5),
Albarracín (teruel-h5), Santillana del Mar (santander-h5), Valldemossa (palma-h7) — plus Trujillo (caceres-h5 moves
there), Arcos de la Frontera, Hondarribia, Cangas de Onís (oviedo-h5 Covadonga moves there), Olite (pamplona-h7 moves
there) and Chinchón. City groups keep the 17 autonomous communities, the new towns placed after their base.

Sources: English and Spanish Wikipedia for facts; closing days from the operators (Patrimonio Nacional closes the El
Escorial and Aranjuez palaces on Mondays; the Altamira museum and the Cervantes birthplace close on Mondays); other
hours marked to check locally. Travel times are the usual Cercanías, Renfe and regional bus times. Run once."""
import json
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import centre, GEO

FREE = '무료입니다.|Free.'
CHECK = '운영 시간은 계절마다 달라 현지에서 확인하세요.|Hours change with the season; check locally.'
MON = '월요일에 닫습니다. 운영 시간은 계절마다 다릅니다.|Closed on Mondays; hours change with the season.'
VF = 'visit-iberia.ts'
FEW = '버스가 적어 차나 투어가 편합니다.|Buses are few; a car or a tour is easier.'
RENFE = "      ta('renfe'),\n      ta('alsa'),\n"
MAD = "MAD()"
BCN = "BCN()"
AGP = "AGP()"
GRO = "['Girona–Costa Brava (GRO)', '지로나 공항 (GRO)', '지로나|Girona']"
GRX = "['Granada (GRX)', '그라나다 공항 (GRX)', '그라나다|Granada']"
VLC = "['Valencia (VLC)', '발렌시아 공항 (VLC)', '발렌시아|Valencia']"
SDR = "['Santander Seve Ballesteros (SDR)', '산탄데르 공항 (SDR)', '산탄데르|Santander']"
PMI = "['Palma de Mallorca (PMI)', '팔마 공항 (PMI)', '팔마|Palma']"
BJZ = "['Badajoz (BJZ)', '바다호스 공항 (BJZ)', '바다호스|Badajoz']"
XRY = "['Jerez (XRY)', '헤레스 공항 (XRY)', '헤레스|Jerez']"
SVQ = "['Sevilla (SVQ)', '세비야 공항 (SVQ)', '세비야|Seville']"
EAS = "['San Sebastián (EAS)', '산세바스티안 공항 (EAS)', '온다리비아 바로 옆|right beside Hondarribia']"
BIQ = "['Biarritz (BIQ)', '비아리츠 공항 (BIQ)', '프랑스 비아리츠|Biarritz, France']"
OVD = "['Asturias (OVD)', '아스투리아스 공항 (OVD)', '아빌레스 근처|near Avilés']"
PNA = "['Pamplona (PNA)', '팜플로나 공항 (PNA)', '팜플로나|Pamplona']"


def hubs(air, bus=None, rail=None, port=None):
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
    return [('routes-central.ts', r"^  r\('madrid', 'cuenca', 'train', .*\),\n", out)]


def C(**k):
    d = dict(country='es', hubs_file='hubs-central.ts', hubs_before='\n  // —— ad ——\n', itin_file='itinerary-iberia.ts',
             itin_before='  lisbon: {', visit_file=VF, visit_after=r"^  'caceres-h4': v\(.*\),\n", stay_before='  akureyri: [',
             transit_before='  // —— pt ——\n  lisbon: {', apps=RENFE, places=None, daytrips=[])
    d.update(k)
    return d


def walk(ko, en, modes=('walk', 'bus')):
    return dict(modes=list(modes), ko=ko, en=en)


MD, AN, AR, AS, BA, CB, EX, NA, PV, CT = ('마드리드 지방', '안달루시아', '아라곤', '아스투리아스', '발레아레스 제도', '칸타브리아',
                                          '에스트레마두라', '나바라', '바스크 지방', '카탈루냐')

CITIES = [
    # ——— Community of Madrid ———
    C(id='el-escorial', after='madrid', group_title=MD, ko='산로렌소데엘에스코리알', en='San Lorenzo de El Escorial',
      native='San Lorenzo de El Escorial', lat=40.5894, lng=-4.1478,
      blurb=['과다라마 산맥 기슭의 왕실 도시. 16세기 펠리페 2세가 지은 거대한 수도원 겸 궁전 엘에스코리알이 마을 한가운데 서 있고, 유네스코 세계유산입니다.',
             'A royal town at the foot of the Guadarrama mountains, built around El Escorial, the vast monastery-palace Philip II raised in the 16th century — a UNESCO World Heritage Site.'],
      highlights=[
          H('엘에스코리알 왕립 수도원', 'Royal Monastery of El Escorial', '펠리페 2세가 지은 수도원 겸 궁전으로, 역대 스페인 왕들이 잠든 왕실 묘소와 천장화가 화려한 도서관, 왕의 거처가 이어집니다.', 'Philip II’s monastery-palace, with the royal pantheon where Spain’s kings lie, a library under painted vaults and the king’s own rooms.', 'Real Monasterio de San Lorenzo de El Escorial',
            min=120, max=180, c='mon', b='rec', s='https://www.patrimonionacional.es/en/visit/monasterio-de-san-lorenzo-de-el-escorial', n=MON),
          H('왕자의 별궁', 'Casita del Príncipe', '수도원 아래 정원 속 18세기 별궁으로, 훗날 카를로스 4세가 될 왕자를 위해 지은 작은 궁전입니다.', 'An 18th-century pavilion in gardens below the monastery, built for the prince who became Charles IV.', 'Casita del Príncipe El Escorial',
            min=45, max=60, b='rec', n='개방일이 제한되니 패트리모니오 나시오날 사이트에서 확인하세요.|Open on limited days; check the Patrimonio Nacional site.'),
          H('펠리페 2세의 의자', 'Silla de Felipe II', '마을 남쪽 숲속 바위 전망대로, 펠리페 2세가 공사를 지켜봤다고 전해집니다. 수도원 전체가 한눈에 들어옵니다.', 'A rock lookout in the woods south of town where Philip II is said to have watched the building work, with the whole monastery in view.', 'Silla de Felipe II',
            min=30, max=45, b='no', n='시내에서 차로 약 10분 또는 걸어서 약 1시간입니다.|About 10 min by car or an hour on foot from town.'),
      ],
      hubs=hubs([MAD], ["['Estación de Autobuses de San Lorenzo de El Escorial', '엘에스코리알 버스터미널', '마드리드 몬클로아행 661·664번|buses 661 and 664 to Moncloa, Madrid']"],
                ["['El Escorial', '엘에스코리알역', '세르카니아스 C-8 · 수도원까지 오르막 걸어서 약 20분|Cercanías C-8; about 20 min uphill on foot to the monastery']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='여름에도 마드리드보다 선선해 피서지로 쓰였습니다. 겨울엔 산바람이 차갑습니다.|Cooler than Madrid even in summer, long a retreat from the heat; mountain winds are cold in winter.',
      stay=village('마드리드', 'Madrid', 'Madrid', '세르카니아스 기차나 버스로 약 1시간입니다.', 'About 1 hr by Cercanías train or bus.', '엘에스코리알', 'El Escorial'),
      routes=R(('madrid', 'el-escorial', 'train', 60, {'n': '세르카니아스 C-8|Cercanías C-8'}),
               ('madrid', 'el-escorial', 'bus', 55, {'fa': '몬클로아 환승 터미널|Intercambiador de Moncloa', 'n': '661·664번 버스|buses 661 and 664'})),
      transit=walk('마을과 수도원은 걸어서 다닙니다. 역에서 수도원까지는 오르막이라 버스도 다닙니다.', 'Walk the town and the monastery; it is uphill from the station, and a local bus runs.'),
      daytrips=[('madrid', trip('el-escorial', '세르카니아스나 버스로 약 1시간. 펠리페 2세의 수도원 겸 궁전과 왕실 묘소를 봅니다(월요일 휴관).|About 1 hr by Cercanías or bus: Philip II’s monastery-palace and the royal pantheon (closed Mondays).'))]),
    C(id='alcala-de-henares', after='el-escorial', group_title=MD, ko='알칼라데에나레스', en='Alcalá de Henares',
      native='Alcalá de Henares', lat=40.4818, lng=-3.3643,
      blurb=['마드리드 동쪽의 대학 도시. 1499년 세운 대학은 계획된 대학 도시의 본보기가 되어 유네스코 세계유산이 되었고, 돈키호테를 쓴 세르반테스가 태어난 곳입니다.',
             'A university town east of Madrid whose university, founded in 1499, became the model of a planned university city and a UNESCO World Heritage Site; Cervantes, author of Don Quixote, was born here.'],
      highlights=[
          H('알칼라 대학 산일데폰소 학교', 'University of Alcalá — Colegio de San Ildefonso', '1499년 시스네로스 추기경이 세운 대학의 본관으로, 플라테레스코 양식 정면과 세 개의 안뜰, 해마다 세르반테스상을 주는 강당이 있습니다.', 'The main building of the university founded by Cardinal Cisneros in 1499, with a Plateresque façade, three courtyards and the hall where the Cervantes Prize is awarded each year.', 'Universidad de Alcalá Colegio de San Ildefonso',
            min=45, max=60, b='rec', n='강당과 안뜰은 가이드 투어로 봅니다.|The hall and courtyards are seen on a guided tour.'),
          H('세르반테스 생가 박물관', 'Cervantes Birthplace Museum', '세르반테스가 태어난 집터에 16세기 집을 재현한 박물관으로, 안뜰과 방마다 당시 생활과 돈키호테 판본이 전시됩니다.', 'A 16th-century house recreated where Cervantes was born, with a courtyard, period rooms and editions of Don Quixote.', 'Museo Casa Natal de Cervantes',
            min=30, max=45, c='mon', n='월요일에 닫습니다. 무료입니다.|Closed on Mondays; free.'),
          H('산티아고와 산후스토 대성당', 'Cathedral of Saints Justus and Pastor', '도시의 수호성인을 모신 후기 고딕 성당으로, ‘마지스트랄’이라는 드문 지위를 가진 성당입니다.', 'The late-Gothic cathedral of the town’s patron saints, one of the few churches with the rare rank of “Magistral”.', 'Catedral Magistral de Alcalá de Henares',
            min=20, max=30, b='no'),
      ],
      hubs=hubs([MAD], ["['Estación de Autobuses de Alcalá de Henares', '알칼라 버스터미널']"],
                ["['Alcalá de Henares', '알칼라데에나레스역', '세르카니아스 C-2·C-7 · 구시가까지 걸어서 약 15분|Cercanías C-2 and C-7; about 15 min walk to the old town']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='일 년 내내 좋습니다. 10월 세르반테스 주간엔 중세 시장이 열립니다.|Good all year; a medieval market fills the town during Cervantes week in October.',
      stay=village('마드리드', 'Madrid', 'Madrid', '세르카니아스로 약 35분입니다.', 'About 35 min by Cercanías.', '알칼라', 'Alcalá'),
      routes=R(('madrid', 'alcala-de-henares', 'train', 35, {'n': '세르카니아스 C-2·C-7|Cercanías C-2 and C-7'})),
      transit=walk('구시가는 걸어서 다닙니다.', 'Walk the old town.', ('walk',)),
      daytrips=[('madrid', trip('alcala-de-henares', '세르카니아스로 약 35분. 유네스코 대학과 세르반테스 생가를 봅니다.|About 35 min by Cercanías: the UNESCO university and Cervantes’s birthplace.'))]),
    C(id='aranjuez', after='alcala-de-henares', group_title=MD, ko='아랑후에스', en='Aranjuez', native='Aranjuez', lat=40.0331, lng=-3.6028,
      blurb=['타호강과 하라마강이 만나는 곳의 왕실 별궁 도시. 봄철 왕궁과 강변 정원으로 쓰여, 궁전과 정원, 도시 전체가 ‘문화 경관’으로 유네스코 세계유산입니다.',
             'A royal spring residence where the Tagus and Jarama rivers meet; the palace, riverside gardens and the town itself are a UNESCO World Heritage “cultural landscape”.'],
      highlights=[
          H('아랑후에스 왕궁', 'Royal Palace of Aranjuez', '스페인 왕실이 봄을 보내던 궁전으로, 도자기로 벽을 덮은 방과 아랍풍 흡연실 등 화려한 방들이 이어집니다.', 'The palace where the Spanish court spent the spring, with a room walled in porcelain, an Arab-style smoking room and other lavish rooms.', 'Palacio Real de Aranjuez',
            min=60, max=90, c='mon', b='rec', s='https://www.patrimonionacional.es/en/visit/palacio-real-de-aranjuez', n=MON),
          H('왕자의 정원', 'Jardín del Príncipe', '타호강을 따라 길게 이어진 넓은 정원으로, 왕실 뱃놀이 배를 모은 박물관이 안에 있습니다.', 'A long landscaped park along the Tagus, with a museum of royal pleasure boats inside.', 'Jardín del Príncipe Aranjuez',
            min=60, max=120, b='no', n='정원은 무료입니다.|The gardens are free.'),
          H('섬의 정원', 'Jardín de la Isla', '왕궁 바로 옆 강 가운데 섬에 꾸민 정원으로, 분수와 조각상이 늘어서 있습니다.', 'A garden laid out on an island in the river beside the palace, lined with fountains and statues.', 'Jardín de la Isla Aranjuez',
            min=30, max=45, b='no', n=FREE),
      ],
      hubs=hubs([MAD], ["['Estación de Autobuses de Aranjuez', '아랑후에스 버스터미널']"],
                ["['Aranjuez', '아랑후에스역', '세르카니아스 C-3 · 왕궁까지 걸어서 약 15분|Cercanías C-3; about 15 min walk to the palace']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='정원이 꽃피는 봄이 가장 좋고, 아랑후에스 딸기와 아스파라거스도 봄이 제철입니다. 한여름 낮은 덥습니다.|Spring is best, with the gardens in flower and the local strawberries and asparagus in season; summer afternoons are hot.',
      stay=village('마드리드', 'Madrid', 'Madrid', '세르카니아스로 약 45분입니다.', 'About 45 min by Cercanías.', '아랑후에스', 'Aranjuez'),
      routes=R(('madrid', 'aranjuez', 'train', 45, {'fa': '아토차역|Madrid Atocha', 'n': '세르카니아스 C-3|Cercanías C-3'})),
      transit=walk('왕궁과 정원은 걸어서 다닙니다.', 'Walk between the palace and the gardens.', ('walk',)),
      daytrips=[('madrid', trip('aranjuez', '세르카니아스로 약 45분. 왕실의 봄 궁전과 타호강 정원을 봅니다(왕궁 월요일 휴관).|About 45 min by Cercanías: the royal spring palace and the Tagus gardens (palace closed Mondays).'))]),
    C(id='chinchon', after='aranjuez', group_title=MD, ko='친촌', en='Chinchón', native='Chinchón', lat=40.1406, lng=-3.4228,
      blurb=['마드리드 남동쪽 언덕 마을. 나무 발코니가 둘러싼 중세 마요르 광장이 유명해 여름엔 광장이 투우장으로 바뀌고, 아니스 술로도 알려져 있습니다.',
             'A hill village south-east of Madrid famous for its medieval Plaza Mayor ringed by wooden balconies, turned into a bullring in summer; it is also known for its anise liqueur.'],
      highlights=[
          H('친촌 마요르 광장', 'Plaza Mayor of Chinchón', '3층 나무 발코니 집 234채가 둥글게 둘러싼 15세기 광장으로, 영화 촬영지로도 자주 쓰였습니다. 발코니 아래 식당에서 구운 양고기를 먹습니다.', 'A 15th-century square ringed by three storeys of wooden balconies — 234 of them — often used as a film set; eat roast lamb in the restaurants beneath.', 'Plaza Mayor de Chinchón',
            min=45, max=60, b='no', n=FREE),
          H('성모 승천 성당', 'Church of Our Lady of the Assumption', '광장 위 언덕의 성당으로, 제단에 고야가 그린 ‘성모 승천’이 걸려 있습니다. 고야의 형이 이 마을 신부였습니다.', 'The church above the square, with Goya’s Assumption over the altar — Goya’s brother was the village priest.', 'Iglesia de Nuestra Señora de la Asunción Chinchón',
            min=15, max=20, b='no', n='미사 시간 외엔 닫혀 있을 때가 많습니다.|Often closed outside mass times.'),
          H('친촌 백작의 성', 'Castle of the Counts of Chinchón', '마을 남쪽 언덕의 16세기 성으로, 안은 공개하지 않지만 성 앞에서 마을과 들판이 내려다보입니다.', 'A 16th-century castle on the hill south of the village; the inside is closed, but the view over the village and fields is open.', 'Castillo de los Condes de Chinchón',
            min=20, max=30, b='no', n='외관만 볼 수 있습니다.|Outside only.'),
      ],
      hubs=hubs([MAD], ["['Chinchón', '친촌 버스 정류장', '마드리드 콘데 데 카살행 337번|bus 337 to Conde de Casal, Madrid']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='봄·가을이 좋습니다. 부활절 수난극과 여름 축제 때 광장이 붐빕니다.|Spring and autumn are best; the square fills for the Easter passion play and the summer fiesta.',
      stay=village('마드리드', 'Madrid', 'Madrid', '337번 버스로 약 50분입니다.', 'About 50 min by bus 337.', '친촌', 'Chinchón'),
      routes=R(('madrid', 'chinchon', 'bus', 50, {'fa': '콘데 데 카살|Conde de Casal', 'n': '337번 버스|bus 337'})),
      transit=walk('마을은 걸어서 다닙니다. 언덕길이 가파릅니다.', 'Walk the village; the lanes are steep.', ('walk',)),
      daytrips=[('madrid', trip('chinchon', '버스로 약 50분. 나무 발코니가 둘러싼 중세 광장에서 점심을 먹습니다.|About 50 min by bus: lunch on the medieval square ringed by wooden balconies.'))]),
    # ——— Andalusia ———
    C(id='baeza', after='ubeda', group_title=AN, ko='바에사', en='Baeza', native='Baeza', lat=37.9939, lng=-3.4706,
      blurb=['올리브 숲 언덕 위 르네상스 도시. 이웃 우베다와 함께 유네스코 세계유산이고, 시인 안토니오 마차도가 교사로 지낸 옛 대학이 있습니다.',
             'A Renaissance town on a hill among olive groves, a UNESCO World Heritage Site together with neighbouring Úbeda, with the old university where the poet Antonio Machado taught.'],
      highlights=[
          H('포풀로 광장과 사자 분수', 'Plaza del Pópulo & Fountain of the Lions', '옛 도축장과 법원, 성문으로 둘러싸인 작은 광장으로, 가운데 로마 시대 조각을 쓴 사자 분수가 있습니다.', 'A small square framed by the old slaughterhouse, the courthouse and a town gate, around a lion fountain made with Roman-era sculpture.', 'Fuente de los Leones Baeza',
            min=15, max=20, b='no', n=FREE),
          H('바에사 대성당', 'Baeza Cathedral', '언덕 꼭대기 광장의 대성당으로, 고딕과 르네상스가 섞인 내부와 회랑이 있습니다.', 'The cathedral on the hilltop square, its interior a mix of Gothic and Renaissance, with a cloister.', 'Catedral de Baeza',
            min=30, max=45, n=CHECK),
          H('하발킨토 궁전', 'Jabalquinto Palace', '뾰족한 돌 장식으로 덮인 15세기 귀족 저택 정면이 인상적인 궁전으로, 안뜰은 신학교로 쓰입니다.', 'A 15th-century noble palace with a façade studded with pointed stone bosses; its courtyard now belongs to a seminary.', 'Palacio de Jabalquinto',
            min=15, max=20, b='no', n=CHECK),
          H('옛 대학과 마차도의 교실', 'Old University & Machado’s classroom', '16세기 대학 건물로, 시인 안토니오 마차도가 프랑스어를 가르치던 교실이 그대로 남아 있습니다.', 'The 16th-century university building, where the classroom in which Antonio Machado taught French is kept as it was.', 'Antigua Universidad de Baeza',
            min=20, max=30, n=CHECK),
      ],
      hubs=hubs([GRX, AGP], ["['Estación de Autobuses de Baeza', '바에사 버스터미널', '우베다·하엔·그라나다행|buses to Úbeda, Jaén and Granada']"],
                ["['Linares-Baeza', '리나레스 바에사역', '시내에서 약 13km · 버스나 택시|about 13 km out; bus or taxi']"]),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='봄·가을이 좋고, 한여름 낮은 40도 가까이 오릅니다. 올리브 수확은 11~1월입니다.|Spring and autumn are best; summer afternoons near 40 °C. The olive harvest runs November–January.',
      stay=centre('구시가', 'Old town', 'Plaza del Pópulo Baeza', '광장과 대성당이 걸어서 닿고, 우베다까지 버스로 약 15분입니다.', 'The squares and cathedral on foot, about 15 min by bus from Úbeda.'),
      routes=R(('ubeda', 'baeza', 'bus', 15, None), ('granada', 'baeza', 'bus', 120, None)),
      transit=walk('구시가는 걸어서 다닙니다.', 'Walk the old town.', ('walk',)),
      daytrips=[('ubeda', trip('baeza', '버스로 약 15분. 함께 세계유산인 이웃 르네상스 도시로, 대성당과 사자 분수를 봅니다.|About 15 min by bus: the neighbouring Renaissance town, a World Heritage Site with Úbeda.'))]),
    C(id='arcos-de-la-frontera', after='jerez', group_title=AN, ko='아르코스데라프론테라', en='Arcos de la Frontera',
      native='Arcos de la Frontera', lat=36.7509, lng=-5.8070,
      blurb=['과달레테강 위 절벽 꼭대기에 매달린 하얀 마을. 안달루시아 ‘하얀 마을 길’의 서쪽 관문으로, 절벽 끝 광장에서 들판이 끝없이 내려다보입니다.',
             'A white town clinging to a clifftop above the Guadalete river, the western gateway of Andalusia’s “Route of the White Towns”, with a square at the cliff edge looking over endless fields.'],
      highlights=[
          H('카빌도 광장과 페냐 누에바 전망대', 'Plaza del Cabildo & Mirador de la Peña Nueva', '구시가 꼭대기 광장 끝이 바로 절벽이라, 난간에서 과달레테강과 들판이 수직으로 내려다보입니다.', 'The square at the top of the old town ends at the cliff edge; from the railing you look straight down to the Guadalete and the fields.', 'Mirador de la Peña Nueva Arcos de la Frontera',
            min=20, max=30, b='no', n=FREE),
          H('산타마리아 대성당', 'Basilica of Santa María', '카빌도 광장에 선 고딕·바로크 성당으로, 미완성 종탑과 화려한 제단이 있습니다.', 'The Gothic-Baroque church on the Plaza del Cabildo, with an unfinished bell tower and an ornate altarpiece.', 'Basílica de Santa María de la Asunción Arcos de la Frontera',
            min=20, max=30, n=CHECK),
          H('산페드로 성당', 'Church of San Pedro', '절벽 동쪽 끝의 성당으로, 종탑에 올라 하얀 마을 전체를 내려다볼 수 있습니다.', 'The church at the eastern end of the cliff; climb its bell tower for a view over the whole white town.', 'Iglesia de San Pedro Arcos de la Frontera',
            min=20, max=30, n=CHECK),
      ],
      hubs=hubs([XRY, SVQ], ["['Estación de Autobuses de Arcos de la Frontera', '아르코스 버스터미널', '헤레스·세비야·론다행|buses to Jerez, Seville and Ronda']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='봄·가을이 좋습니다. 부활절 성주간 행렬이 좁은 언덕길을 지나는 모습이 유명합니다.|Spring and autumn are best; the Holy Week processions squeezing through the steep lanes are famous.',
      stay=village('헤레스', 'Jerez', 'Jerez de la Frontera', '버스로 약 40분입니다.', 'About 40 min by bus.', '아르코스', 'Arcos'),
      routes=R(('jerez', 'arcos-de-la-frontera', 'bus', 40, None), ('seville', 'arcos-de-la-frontera', 'bus', 120, None)),
      transit=walk('구시가는 걸어서 다닙니다. 터미널에서 꼭대기까지 가파른 오르막이라 시내버스나 택시가 편합니다.', 'Walk the old town; it is a steep climb from the bus station, so a town bus or taxi helps.'),
      daytrips=[('jerez', trip('arcos-de-la-frontera', '버스로 약 40분. 절벽 위 하얀 마을과 전망대를 봅니다.|About 40 min by bus: the white town on its cliff and the lookout.')),
                ('seville', trip('arcos-de-la-frontera', '버스로 약 2시간. ‘하얀 마을 길’의 첫 마을로, 절벽 위 광장에서 들판을 내려다봅니다.|About 2 hr by bus: the first of the White Towns, with a clifftop square over the fields.'))]),
    # ——— Aragon ———
    C(id='albarracin', after='teruel', group_title=AR, ko='알바라신', en='Albarracín', native='Albarracín', lat=40.4083, lng=-1.4433,
      blurb=['과달라비아르강 협곡 위 바위 능선에 붙은 중세 마을. 붉은 흙빛 집과 산등성이를 따라 오르는 성벽이 그대로 남아 스페인에서 가장 아름다운 마을로 꼽힙니다.',
             'A medieval village clinging to a rocky ridge above the Guadalaviar gorge, its rust-pink houses and the walls climbing the hillside so intact that it is often called Spain’s most beautiful village.'],
      highlights=[
          H('알바라신 마을', 'Albarracín village', '붉은 흙빛 회반죽 집과 나무 발코니가 좁은 골목 위로 기울어진 마을로, 걷기만 해도 볼거리입니다.', 'A village of rust-pink plastered houses and wooden balconies leaning over narrow lanes — walking it is the sight.', 'Albarracín',
            min=120, max=180, b='no', n='테루엘에서 차로 약 40분이고, 버스는 하루 한두 편뿐입니다.|About 40 min by car from Teruel; only one or two buses a day.'),
          H('알바라신 성벽', 'Albarracín walls', '마을 뒤 산등성이를 따라 오르는 성벽으로, 꼭대기 탑에서 마을과 협곡이 내려다보입니다.', 'Walls climbing the ridge behind the village; from the top tower you look down on the village and the gorge.', 'Murallas de Albarracín',
            min=45, max=60, b='no', n='무료입니다. 오르막이 가파릅니다.|Free; the climb is steep.'),
          H('알바라신 대성당', 'Albarracín Cathedral', '16세기 성당으로, 플랑드르 태피스트리를 모은 교구 박물관이 함께 있습니다.', 'The 16th-century cathedral, with a diocesan museum of Flemish tapestries.', 'Catedral de Albarracín',
            min=30, max=45, n=CHECK),
      ],
      hubs=hubs([VLC], ["['Albarracín', '알바라신 버스 정류장', '테루엘행 버스 하루 한두 편|one or two buses a day to Teruel']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='봄·가을이 좋습니다. 해발 1,200m 가까이라 겨울엔 눈이 오고 춥습니다.|Spring and autumn are best; at almost 1,200 m it is cold with snow in winter.',
      stay=village('테루엘', 'Teruel', 'Teruel', '차로 약 40분입니다. 버스가 하루 한두 편뿐입니다.', 'About 40 min by car; only one or two buses a day.', '알바라신', 'Albarracín'),
      routes=R(('teruel', 'albarracin', 'bus', 45, {'n': '하루 한두 편 · 차로 약 40분|one or two a day · about 40 min by car'})),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the village.', ('walk',)),
      daytrips=[('teruel', trip('albarracin', '차로 약 40분. 협곡 위 붉은 중세 마을과 성벽을 봅니다(버스 적음).|About 40 min by car: the rust-pink medieval village and its walls (few buses).'))]),
    # ——— Asturias ———
    C(id='cangas-de-onis', after='gijon', group_title=AS, ko='캉가스데오니스', en='Cangas de Onís', native='Cangas de Onís', lat=43.3507, lng=-5.1291,
      blurb=['피코스 데 에우로파 국립공원의 관문 마을이자 옛 아스투리아스 왕국의 첫 수도. 셀라강의 아치 다리와, 레콩키스타가 시작된 곳으로 전해지는 코바동가 성지가 가깝습니다.',
             'The gateway village to the Picos de Europa and the first capital of the old Kingdom of Asturias, with a soaring bridge over the Sella and, nearby, the shrine of Covadonga, where the Reconquista is said to have begun.'],
      highlights=[
          H('코바동가 호수', 'Lakes of Covadonga', '피코스 데 에우로파 산속 해발 1,100m 위의 두 빙하 호수 에놀과 에르시나로, 호수를 잇는 산책로가 있습니다.', 'Enol and Ercina, two glacial lakes at about 1,100 m in the Picos de Europa, linked by a walking trail.', 'Lagos de Covadonga',
            min=180, max=300, b='rec', n='여름·연휴엔 일반 차량을 막고 캉가스데오니스에서 셔틀버스가 다닙니다.|In summer and on holidays the road is closed to cars and shuttle buses run from Cangas de Onís.'),
          H('코바동가 성지', 'Sanctuary of Covadonga', '절벽 동굴 속 성모 예배당 ‘산타 쿠에바’와 분홍빛 석조 대성당으로 이뤄진 성지로, 722년 펠라요 왕의 전투 전설이 깃든 곳입니다.', 'A shrine of the Santa Cueva chapel in a cliff cave and a rose-stone basilica, tied to the legend of King Pelayo’s battle in 722.', 'Santuario de Covadonga',
            min=60, max=90, b='no', n='캉가스데오니스에서 버스로 약 20분입니다.|About 20 min by bus from Cangas de Onís.'),
          H('캉가스데오니스 다리', 'Roman bridge of Cangas de Onís', '셀라강 위 높은 아치 다리로, ‘로마 다리’라 불리지만 실제론 중세에 지었습니다. 아치 아래 아스투리아스 승리의 십자가 복제품이 매달려 있습니다.', 'The high-arched bridge over the Sella, called “Roman” but built in the Middle Ages, with a copy of the Asturian Victory Cross hanging under the arch.', 'Puente Romano de Cangas de Onís',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([OVD], ["['Estación de Autobuses de Cangas de Onís', '캉가스데오니스 버스터미널', '오비에도·코바동가행 알사 버스|ALSA buses to Oviedo and Covadonga']"]),
      itinerary={'days': [['', 3, 2], ['', 1]]},
      season='6~9월이 산책하기 좋고, 겨울엔 호수 길에 눈이 쌓여 막힐 수 있습니다.|June–September is best for walking; in winter snow can close the road to the lakes.',
      stay=centre('캉가스데오니스 시내', 'Cangas de Onís centre', 'Puente Romano de Cangas de Onís', '호수 셔틀과 코바동가행 버스가 여기서 출발합니다.', 'The lake shuttles and Covadonga buses leave from here.'),
      routes=R(('oviedo', 'cangas-de-onis', 'bus', 80, None)),
      transit=walk('마을은 걸어서 다니고, 코바동가와 호수는 버스나 셔틀로 갑니다.', 'Walk the village; take the bus or shuttle to Covadonga and the lakes.'),
      daytrips=[('oviedo', trip('cangas-de-onis', '버스로 약 1시간 20분. 코바동가 성지와 산속 빙하 호수를 봅니다.|About 1 hr 20 by bus: the Covadonga shrine and the glacial lakes in the mountains.'))]),
    # ——— Balearic Islands ———
    C(id='valldemossa', after='palma', group_title=BA, ko='바야데모사', en='Valldemossa', native='Valldemossa', lat=39.7106, lng=2.6225,
      blurb=['트라문타나 산맥 속 계곡 마을. 1838~39년 겨울 쇼팽과 조르주 상드가 머문 옛 수도원이 있고, 돌집 문마다 화분과 성녀 카탈리나의 타일이 붙어 있습니다.',
             'A valley village in the Tramuntana mountains, with the old charterhouse where Chopin and George Sand spent the winter of 1838–39; every stone doorway carries flowerpots and a tile of Saint Catherine.'],
      highlights=[
          H('바야데모사 마을', 'Valldemossa village', '꿀빛 돌집과 화분이 이어진 골목 마을로, 마요르카의 성녀 카탈리나 톰아스의 생가가 있습니다.', 'A village of honey-coloured stone lanes full of flowerpots, home of Mallorca’s saint, Catalina Thomàs.', 'Valldemossa',
            min=60, max=90, b='no', n='팔마에서 버스로 약 30분입니다.|About 30 min by bus from Palma.'),
          H('바야데모사 카르투하 수도원', 'Royal Charterhouse of Valldemossa', '옛 카르투시오회 수도원으로, 쇼팽과 상드가 묵은 방에 쇼팽의 피아노와 악보가 전시되어 있습니다.', 'The former Carthusian monastery, where the cells Chopin and Sand stayed in display Chopin’s piano and manuscripts.', 'Real Cartuja de Valldemossa',
            min=60, max=75, n=CHECK),
          H('미라마르와 대공의 길', 'Miramar & the Archduke’s Path', '오스트리아 대공 루트비히 잘바토르가 19세기에 산 해안 영지로, 그가 낸 산길에서 지중해가 내려다보입니다.', 'The coastal estate bought by Archduke Ludwig Salvator in the 19th century; the mountain paths he laid out look over the Mediterranean.', 'Miramar Valldemossa',
            min=60, max=180, n='미라마르까지 차로 약 10분입니다. 산길은 등산 장비를 갖추세요.|About 10 min by car to Miramar; wear proper shoes for the mountain path.'),
      ],
      hubs=hubs([PMI], ["['Valldemossa', '바야데모사 버스 정류장', '팔마행 TIB 203번|TIB bus 203 to Palma']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='봄·가을이 걷기 좋고, 여름엔 낮에 관광버스로 붐벼 아침 일찍 가는 편이 좋습니다.|Spring and autumn are best for walking; in summer coach groups crowd the village by midday, so go early.',
      stay=village('팔마', 'Palma', 'Palma de Mallorca', '버스로 약 30분입니다.', 'About 30 min by bus.', '바야데모사', 'Valldemossa'),
      routes=R(('palma', 'valldemossa', 'bus', 30, {'n': 'TIB 203번|TIB bus 203'})),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the village.', ('walk',)),
      apps="      ta('tib-mallorca', { ko: '노선·실시간', en: 'Routes, live times' }),\n",
      daytrips=[('palma', trip('valldemossa', '버스로 약 30분. 산속 돌집 마을과 쇼팽이 머문 수도원을 봅니다.|About 30 min by bus: the stone mountain village and the charterhouse where Chopin stayed.'))]),
    # ——— Cantabria ———
    C(id='santillana-del-mar', after='santander', group_title=CB, ko='산티야나델마르', en='Santillana del Mar', native='Santillana del Mar',
      lat=43.3897, lng=-4.1081,
      blurb=['돌길과 문장 새긴 저택이 그대로 남은 중세 마을. 근처 알타미라 동굴의 구석기 들소 벽화로 유명하며, 동굴을 재현한 국립 박물관이 마을 옆에 있습니다.',
             'A medieval village of cobbled lanes and crested mansions, famous for the Palaeolithic bison painted in the nearby Altamira cave, recreated in a national museum beside the village.'],
      highlights=[
          H('알타미라 박물관', 'Altamira Museum', '알타미라 동굴의 구석기 벽화를 실물 크기로 재현한 ‘네오 동굴’과 선사 시대 전시가 있는 국립 박물관입니다. 진짜 동굴은 보존을 위해 닫혀 있습니다.', 'The national museum with the “Neocave”, a full-size replica of the Altamira cave and its Palaeolithic paintings, plus a prehistory exhibition; the real cave is closed to protect it.', 'Museo de Altamira',
            min=90, max=120, c='mon', b='rec', s='https://www.culturaydeporte.gob.es/mnaltamira/', n=MON),
          H('산티야나 구시가', 'Santillana old village', '자갈길을 따라 귀족 저택과 탑이 이어진 중세 마을로, 차 없이 걷는 골목입니다.', 'A medieval village of cobbled lanes lined with noble houses and towers, closed to cars.', 'Santillana del Mar',
            min=60, max=90, b='no', n=FREE),
          H('산타 훌리아나 참사회 성당', 'Collegiate Church of Santa Juliana', '칸타브리아를 대표하는 로마네스크 성당으로, 기둥머리 조각이 아름다운 회랑이 있습니다.', 'Cantabria’s finest Romanesque church, with a cloister of beautifully carved capitals.', 'Colegiata de Santa Juliana',
            min=30, max=45, n=CHECK),
      ],
      hubs=hubs([SDR], ["['Santillana del Mar', '산티야나 버스 정류장', '산탄데르·코미야스행 버스|buses to Santander and Comillas']"]),
      itinerary={'days': [['', 2, 3, 1]]},
      season='여름엔 붐비니 아침 일찍 가세요. 비가 잦은 지역이라 우산을 챙기세요.|It is crowded in summer, so go early; rain is frequent here, so bring an umbrella.',
      stay=village('산탄데르', 'Santander', 'Santander', '버스로 약 40분입니다.', 'About 40 min by bus.', '산티야나', 'Santillana'),
      routes=R(('santander', 'santillana-del-mar', 'bus', 40, None)),
      transit=walk('마을은 걸어서 다닙니다. 알타미라 박물관까지 걸어서 약 20분입니다.', 'Walk the village; the Altamira Museum is about 20 min on foot.', ('walk',)),
      daytrips=[('santander', trip('santillana-del-mar', '버스로 약 40분. 중세 돌길 마을과 알타미라 동굴 벽화 박물관을 봅니다(박물관 월요일 휴관).|About 40 min by bus: the medieval village and the Altamira cave-art museum (museum closed Mondays).'))]),
    # ——— Catalonia ———
    C(id='figueres', after='girona', group_title=CT, ko='피게레스', en='Figueres', native='Figueres', lat=42.2667, lng=2.9611,
      blurb=['살바도르 달리가 태어나고 묻힌 엠포르다 평야의 도시. 옛 극장 자리에 달리가 직접 꾸민 극장 박물관이 있고, 유럽에서 가장 큰 별 모양 요새가 언덕 위에 있습니다.',
             'The town on the Empordà plain where Salvador Dalí was born and is buried, with the Theatre-Museum he designed himself in the old theatre and one of Europe’s largest star forts on the hill.'],
      highlights=[
          H('달리 극장 박물관', 'Dalí Theatre-Museum', '달리가 옛 시립 극장을 고쳐 만든 박물관으로, 지붕의 거대한 달걀과 ‘메이 웨스트의 방’ 같은 설치 작품이 있고 달리가 무대 아래에 묻혀 있습니다.', 'The museum Dalí made from the old municipal theatre, with giant eggs on the roof and installations such as the Mae West Room; Dalí is buried beneath the stage.', 'Teatre-Museu Dalí Figueres',
            min=90, max=120, b='rec', s='https://www.salvador-dali.org/en/museums/dali-theatre-museum-in-figueres/', n='온라인 예약을 권합니다. 겨울엔 월요일에 닫는 날이 있습니다.|Booking online is advised; it closes on some Mondays in winter.'),
          H('산페란 성', 'Sant Ferran Castle', '18세기에 지은 거대한 별 모양 요새로, 둘레 약 3km에 지하 저수조를 배로 둘러보는 투어가 있습니다.', 'A huge 18th-century star fort, about 3 km round, with tours that take a boat through its underground cisterns.', 'Castell de Sant Ferran',
            min=60, max=120, n=CHECK),
          H('카탈루냐 장난감 박물관', 'Toy Museum of Catalonia', '람블라 거리의 옛 호텔 건물에 자리한 박물관으로, 달리와 미로가 갖고 놀던 장난감도 있습니다.', 'A museum in an old hotel on the Rambla, including toys that belonged to Dalí and Miró.', 'Museu del Joguet de Catalunya',
            min=45, max=60, n=CHECK),
      ],
      hubs=hubs([GRO, BCN], ["['Estació d’Autobusos de Figueres', '피게레스 버스터미널']"],
                ["['Figueres Vilafant', '피게레스 빌라판트역', '고속열차 · 시내까지 걸어서 약 20분|high-speed trains; about 20 min walk to the centre']",
                 "['Figueres', '피게레스역', '로달리에스 R11 · 시내|Rodalies R11; in town']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='일 년 내내 좋습니다. 북풍 트라문타나가 불면 바람이 매우 셉니다. 여름 달리 박물관은 일찍 가세요.|Good all year, though the tramuntana north wind can blow hard; go early to the Dalí museum in summer.',
      stay=centre('람블라 주변', 'Around the Rambla', 'Rambla de Figueres', '달리 박물관과 역이 걸어서 닿습니다.', 'The Dalí museum and the station on foot.'),
      routes=R(('barcelona', 'figueres', 'train', 55, {'fb': '피게레스 빌라판트역|Figueres Vilafant', 'n': '고속열차 · 로달리에스 R11은 약 2시간|high-speed; Rodalies R11 takes about 2 hr'}),
               ('girona', 'figueres', 'train', 30, {'n': '로달리에스 R11|Rodalies R11'})),
      transit=walk('시내는 걸어서 다닙니다.', 'Walk the town.', ('walk',)),
      daytrips=[('barcelona', trip('figueres', '고속열차로 약 55분. 달리가 꾸민 극장 박물관과 별 모양 요새를 봅니다.|About 55 min by high-speed train: the Theatre-Museum Dalí designed and the star fort.'))]),
    # ——— Extremadura ———
    C(id='trujillo', after='caceres', group_title=EX, ko='트루히요', en='Trujillo', native='Trujillo', lat=39.4597, lng=-5.8822,
      blurb=['화강암 언덕 위 무어인 성 아래 펼쳐진 정복자들의 도시. 잉카를 정복한 프란시스코 피사로가 태어났고, 아메리카에서 번 돈으로 지은 저택들이 마요르 광장을 둘러쌉니다.',
             'The town of the conquistadors below a Moorish castle on a granite hill — birthplace of Francisco Pizarro, conqueror of the Inca — with mansions built on New World fortunes around its Plaza Mayor.'],
      highlights=[
          H('트루히요 마요르 광장', 'Plaza Mayor of Trujillo', '피사로 기마상이 선 계단식 광장으로, 정복자 가문들의 저택과 산마르틴 성당이 둘러쌉니다.', 'A tiered square with the equestrian statue of Pizarro, framed by conquistadors’ mansions and the church of San Martín.', 'Estatua ecuestre de Francisco Pizarro Trujillo Cáceres',
            min=30, max=45, b='no', n=FREE),
          H('트루히요 성', 'Trujillo Castle', '언덕 꼭대기의 무어인 성으로, 성벽 위에서 에스트레마두라 평원이 사방으로 내려다보입니다.', 'The Moorish castle on the hilltop; from its walls the Extremaduran plain spreads in every direction.', 'Castillo de Trujillo',
            min=30, max=45, n=CHECK),
          H('산타마리아 라 마요르 성당', 'Church of Santa María la Mayor', '구시가 위쪽의 로마네스크·고딕 성당으로, 종탑에 오르면 광장과 성이 함께 보입니다.', 'A Romanesque-Gothic church in the upper town; climb the bell tower to see the square and the castle together.', 'Iglesia de Santa María la Mayor Trujillo',
            min=30, max=45, n=CHECK),
      ],
      hubs=hubs([BJZ, MAD], ["['Estación de Autobuses de Trujillo', '트루히요 버스터미널', '카세레스·마드리드행|buses to Cáceres and Madrid']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='봄·가을이 좋고, 한여름 낮은 40도 가까이 오릅니다. 5월엔 치즈 축제가 열립니다.|Spring and autumn are best; summer afternoons near 40 °C. A cheese fair fills the square in May.',
      stay=village('카세레스', 'Cáceres', 'Cáceres', '버스로 약 45분입니다.', 'About 45 min by bus.', '트루히요', 'Trujillo'),
      routes=R(('caceres', 'trujillo', 'bus', 45, None), ('madrid', 'trujillo', 'bus', 165, {'fa': '남부 버스터미널|Estación Sur'})),
      transit=walk('구시가는 걸어서 다닙니다. 성까지 가파른 오르막입니다.', 'Walk the old town; it is a steep climb to the castle.', ('walk',)),
      daytrips=[('caceres', trip('trujillo', '버스로 약 45분. 피사로 기마상이 선 광장과 언덕 위 무어인 성을 봅니다.|About 45 min by bus: the square with Pizarro’s statue and the Moorish castle on the hill.'))]),
    # ——— Navarre ———
    C(id='olite', after='pamplona', group_title=NA, ko='올리테', en='Olite', native='Olite / Erriberri', lat=42.4817, lng=-1.6497,
      blurb=['나바라 왕국의 옛 궁정 도시. 15세기 카를로스 3세가 지은 탑 많은 왕궁이 동화 속 성처럼 서 있고, 주변은 나바라 와인 산지입니다.',
             'The old court town of the Kingdom of Navarre, where the many-towered palace Charles III built in the 15th century stands like a fairy-tale castle amid Navarre’s vineyards.'],
      highlights=[
          H('올리테 왕궁', 'Royal Palace of Olite', '15세기 나바라 왕 카를로스 3세의 궁전으로, 탑과 회랑, 옛 정원 자리를 오르내리며 성 꼭대기에 오를 수 있습니다.', 'The 15th-century palace of Charles III of Navarre; climb its towers and galleries up to the battlements.', 'Royal Palace of Olite',
            min=60, max=90, n=CHECK),
          H('산타마리아 라 레알 성당', 'Church of Santa María la Real', '왕궁 바로 옆의 고딕 성당으로, 섬세한 조각 정문과 르네상스 제단이 있습니다.', 'The Gothic church right beside the palace, with a finely carved portal and a Renaissance altarpiece.', 'Iglesia de Santa María la Real Olite',
            min=20, max=30, n=CHECK),
          H('올리테 중세 지하 회랑', 'Medieval galleries of Olite', '마요르 광장 아래 남은 중세 지하 회랑으로, 올리테의 역사를 전시합니다.', 'Medieval underground galleries beneath the Plaza Carlos III, with an exhibition on Olite’s history.', 'Galerías Medievales Olite',
            min=20, max=30, n=CHECK),
      ],
      hubs=hubs([PNA], ["['Olite', '올리테 버스 정류장', '팜플로나행 버스|buses to Pamplona']"],
                ["['Olite/Erriberri', '올리테역', '팜플로나·사라고사 방면 열차|trains toward Pamplona and Zaragoza']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='봄·가을이 좋고, 9월 포도 수확 무렵 와인 축제가 열립니다. 8월엔 중세 축제가 있습니다.|Spring and autumn are best; there is a wine festival at the September harvest and a medieval fair in August.',
      stay=village('팜플로나', 'Pamplona', 'Pamplona', '버스로 약 40분입니다.', 'About 40 min by bus.', '올리테', 'Olite'),
      routes=R(('pamplona', 'olite', 'bus', 40, None)),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the town.', ('walk',)),
      daytrips=[('pamplona', trip('olite', '버스로 약 40분. 동화 같은 탑이 솟은 나바라 왕궁을 봅니다.|About 40 min by bus: the fairy-tale towers of the Navarrese royal palace.'))]),
    # ——— Basque Country ———
    C(id='hondarribia', after='san-sebastian', group_title=PV, ko='온다리비아', en='Hondarribia', native='Hondarribia', lat=43.3681, lng=-1.7953,
      blurb=['프랑스 국경 비다소아강 하구의 성벽 도시. 성벽 안 구시가엔 문장 새긴 저택이 늘어서 있고, 성벽 밖 어부 동네 라 마리나엔 색색의 발코니 집과 핀초 바가 모여 있습니다.',
             'A walled town at the mouth of the Bidasoa on the French border: crested mansions inside the walls, and outside them the fishermen’s quarter of La Marina, with colourful balconied houses and pintxo bars.'],
      highlights=[
          H('온다리비아 구시가', 'Hondarribia old town', '성벽 안 언덕길을 따라 나무 발코니와 문장 새긴 돌집이 이어지는 구시가입니다.', 'The walled old town, its sloping streets lined with stone houses carrying wooden balconies and coats of arms.', 'Puerta de Santa María Hondarribia',
            min=60, max=90, b='no', n=FREE),
          H('카를로스 5세 성', 'Castle of Charles V', '구시가 꼭대기 아르마스 광장의 중세 성으로, 지금은 파라도르(국영 호텔)입니다.', 'The medieval castle on the Plaza de Armas at the top of the old town, now a parador (state-run hotel).', 'Parador de Hondarribia',
            min=15, max=30, b='no', n='호텔이라 안뜰과 바만 둘러볼 수 있습니다.|A hotel; you can see the courtyard and bar.'),
          H('라 마리나', 'La Marina', '성벽 밖 옛 어부 동네로, 초록·빨강·파랑 발코니 집 아래 핀초 바가 모여 있습니다.', 'The old fishermen’s quarter outside the walls, with pintxo bars beneath houses with green, red and blue balconies.', 'San Pedro Kalea Hondarribia',
            min=60, max=90, b='no'),
      ],
      hubs=hubs([EAS, BIQ], ["['Hondarribia', '온다리비아 버스 정류장', '산세바스티안·이룬행 버스|buses to San Sebastián and Irun']"],
                port=["['Hondarribia', '온다리비아 선착장', '프랑스 앙다이행 작은 배|small boat to Hendaye, France']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='여름이 가장 활기차고 9월 8일 무렵 군대 행진 축제 ‘알라르데’가 열립니다. 비가 잦은 지역입니다.|Summer is liveliest, and the Alarde parade fills the town around 8 September; it rains often here.',
      stay=village('산세바스티안', 'San Sebastián', 'Donostia-San Sebastián', '버스로 약 45분입니다.', 'About 45 min by bus.', '온다리비아', 'Hondarribia'),
      routes=R(('san-sebastian', 'hondarribia', 'bus', 45, None)),
      transit=walk('구시가와 라 마리나는 걸어서 다닙니다. 프랑스 앙다이까지 배로 건넙니다.', 'Walk the old town and La Marina; a small boat crosses to Hendaye in France.', ('walk', 'bus')),
      daytrips=[('san-sebastian', trip('hondarribia', '버스로 약 45분. 국경의 성벽 도시와 어부 동네의 핀초 바를 찾습니다.|About 45 min by bus: the walled border town and the pintxo bars of the fishermen’s quarter.'))]),
]

# base-city sights that become these cities (photo goes to the new city's sheet as candidate ①)
MOVED = {'madrid-h15': 'el-escorial-h1', 'madrid-h16': 'alcala-de-henares-h1', 'madrid-h17': 'aranjuez-h1',
         'barcelona-h25': 'figueres-h1', 'ubeda-h5': 'baeza-h1', 'teruel-h5': 'albarracin-h1',
         'santander-h5': 'santillana-del-mar-h1', 'palma-h7': 'valldemossa-h1', 'caceres-h5': 'trujillo-h1',
         'pamplona-h7': 'olite-h1', 'oviedo-h5': 'cangas-de-onis-h1'}

ITIN = [
    ("    trips: [['엘에스코리알|El Escorial', 15], ['알칼라 데 에나레스|Alcalá de Henares', 16], ['아랑후에스|Aranjuez', 17]],\n", ''),
    ("    trips: [['피게레스 달리 극장 박물관|Figueres Dalí Museum', 25], ['카바 와이너리|Cava cellars', 30]],\n",
     "    trips: [['카바 와이너리|Cava cellars', 30]],\n"),
    ("  pamplona: { days: [['', 1, 2, 6, 3, 5, 4]], trips: [['올리테 왕궁|Olite', 7], ['론세스바예스|Roncesvalles', 8], ['푸엔테 라 레이나|Puente la Reina', 9]] },\n",
     "  pamplona: { days: [['', 1, 2, 6, 3, 5, 4]], trips: [['론세스바예스|Roncesvalles', 8], ['푸엔테 라 레이나|Puente la Reina', 9]] },\n"),
    ("  santander: { days: [['', 4, 3, 1, 2]], trips: [['알타미라와 산티야나 델 마르|Altamira & Santillana del Mar', 5]] },\n",
     "  santander: { days: [['', 4, 3, 1, 2]] },\n"),
    ("  oviedo: { days: [['', 1, 4, 3, 2]], trips: [['코바동가|Covadonga', 5]] },\n", "  oviedo: { days: [['', 1, 4, 3, 2]] },\n"),
    ("  teruel: { days: [['', 4, 1, 3, 2]], trips: [['알바라신|Albarracín', 5]] },\n", "  teruel: { days: [['', 4, 1, 3, 2]] },\n"),
    ("  caceres: { days: [['', 1, 2, 3, 4]], trips: [['트루히요|Trujillo', 5]] },\n", "  caceres: { days: [['', 1, 2, 3, 4]] },\n"),
    ("  ubeda: { days: [['', 1, 2, 3, 4]], trips: [['바에사|Baeza', 5]] },\n", "  ubeda: { days: [['', 1, 2, 3, 4]] },\n"),
    ("  palma: { days: [['', 1, 10, 3, 5, 2, 9, 4, 6]], trips: [['발데모사|Valldemossa', 7], ['소예르 기차|Sóller train', 8]] },\n",
     "  palma: { days: [['', 1, 10, 3, 5, 2, 9, 4, 6]], trips: [['소예르 기차|Sóller train', 8]] },\n"),
]


def remove_sight(hid):
    s = rd('cities.ts')
    m = re.search(r'\n      \{\n        id: "' + re.escape(hid) + r'",\n.*?\n      \},?', s, re.S)
    assert m, hid
    if m.group(0).endswith('},'):
        s = s[:m.start()] + s[m.end():]
    else:
        s = s[:m.start()].rstrip(',') + s[m.end():]
    wr('cities.ts', s)
    s = rd(VF)
    s, n = re.subn(rf"^  '{re.escape(hid)}': v\(.*\),\n", '', s, flags=re.M)
    assert n <= 1, hid
    wr(VF, s)


def keep_maps():
    """The moved sights keep the Google Maps link checked in the 2026-12 Spain check."""
    s = rd('cities.ts')
    urls = {}
    for old, new in MOVED.items():
        m = re.search(r'id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: "([^"]*)"' % old, s, re.S)
        urls[new] = m[1]
    return urls


def set_maps(urls):
    s = rd('cities.ts')
    for hid, url in urls.items():
        s, n = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % hid, lambda m: m[1] + url + '"', s, count=1, flags=re.S)
        assert n == 1, hid
    wr('cities.ts', s)


def fix_itineraries():
    s = rd('itinerary-iberia.ts')
    for old, new in ITIN:
        assert s.count(old) == 1, old
        s = s.replace(old, new)
    wr('itinerary-iberia.ts', s)


def geo_moves():
    g = json.load(open(GEO))
    geo = rd('geo.ts')
    for old, new in MOVED.items():
        m = re.search(rf"^  '{re.escape(old)}': \[([-\d.]+), ([-\d.]+)\]", geo, re.M)
        if m:
            g[new] = [float(m[1]), float(m[2])]
        g.pop(old, None)
    json.dump(g, open(GEO, 'w'), ensure_ascii=False, indent=2)
    open(GEO, 'a').write('\n')


if __name__ == '__main__':
    own = []
    for c in CITIES:
        own += c['daytrips']
        c['daytrips'] = []
    urls = keep_maps()
    geo_moves()
    for old in MOVED:
        remove_sight(old)
    T.CITIES = CITIES
    T.main()
    set_maps(urls)
    fix_itineraries()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
