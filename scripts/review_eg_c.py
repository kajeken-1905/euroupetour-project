#!/usr/bin/env python3
"""Egypt 2nd pass (2026-12-03, user approved): +27 sights in Cairo, Luxor, Aswan and Alexandria.
Facts from Wikipedia en (Al-Azhar 970–972, university 2nd oldest; Sultan Hasan 1356–1363; Al-Rifa'i royal mausoleum
of Muhammad Ali's family, opposite Sultan Hasan; Ibn Tulun 876–879, oldest well-preserved mosque, spiral minaret;
Gayer-Anderson 17th-c. houses, lived there 1935–1942; Museum of Islamic Art 100,000+ objects, reopened Aug 2010;
NMEC inaugurated 3 Apr 2021, 22 royal mummies, Fustat; Al-Azhar Park 31 ha, Aga Khan, Ayyubid wall; Medinet Habu
Ramesses III, Sea Peoples reliefs; Ramesseum c. 10 ha; Valley of the Queens 91 tombs in main wadi; Deir el-Medina
workmen's village; Tombs of the Nobles 415+ catalogued; Luxor Museum 1975, 1989 statue cache, Ahmose I & Ramesses I
mummies 2004; Dendera one of best-preserved temple complexes; Seti I temple Abydos 13th c. BC, cult of Osiris;
Esna temple Khnum, 64 km south of Luxor, Ptolemaic, Roman hypostyle hall; Nubian Museum 23 Nov 1997, Aga Khan Award
2001, Mahmoud El-Hakim; Elephantine WHS 1979; Qubbet el-Hawa Old/Middle Kingdom tombs, WHS 1979; Kitchener's Island
botanical garden; Kalabsha temple Augustus, Mandulis, moved 1961–1963 to New Kalabsha, largest free-standing temple of
Egyptian Nubia; Pompey's Pillar for Diocletian 298–302, only ancient monument still in place; Kom el-Dikka largest
above-ground site, theatre, baths, lecture halls; Graeco-Roman Museum 1892, 40,000+ objects; Alexandria National
Museum 31 Dec 2003 in an Italian-style palace; Abu al-Abbas al-Mursi 13th-c. mystic, mosque & shrine in Anfoushi).
Run once."""
from add_daytrip_places import rd, wr
from sight_order import add_sights, reorder
from review_sk import S
from review_se_c import groups_of, ins

VF = 'visit-iberia.ts'
DAY = ('근교 당일치기', 'Day trip')
MOSQUE = '예배 시간에는 들어가지 마세요. 단정한 옷을 입고, 여성은 머리를 가릴 스카프를 챙기세요.|Avoid prayer times; dress modestly, and women should bring a headscarf.'
EGY = 'https://egymonuments.gov.eg/'
TIX = '유료입니다. 표는 현장이나 관광유물부 공식 사이트에서 삽니다.|Ticketed; buy at the gate or on the Ministry of Tourism and Antiquities site.'
ADD = {
 'cairo': [
  (9, S('알아즈하르 모스크', 'Al-Azhar Mosque', '파티마 왕조가 새 수도 카이로를 세우며 970년에 짓기 시작해 972년에 봉헌한 모스크로, ‘천 개 첨탑의 도시’에 처음 생긴 모스크입니다. 딸린 알아즈하르 대학은 지금도 이어지는 대학 가운데 두 번째로 오래되었습니다.', 'Begun in 970 as the Fatimids founded Cairo and dedicated in 972, the first mosque of the “city of a thousand minarets”; its Al-Azhar University is the second-oldest continuously running university in the world.', 'Al-Azhar Mosque Cairo', 30, 45, b='no', n=MOSQUE)),
  (10, S('술탄 하산 모스크', 'Mosque-Madrasa of Sultan Hasan', '맘루크 시대인 1356~1363년 술탄 안나시르 하산이 지은 모스크 겸 마드라사로, 엄청난 크기와 새로운 구조로 지금도 카이로에서 가장 인상적인 건물로 꼽힙니다.', 'A mosque and madrasa built in 1356–1363 by the Mamluk sultan an-Nasir Hasan, remarkable for its sheer size and still one of the most impressive monuments in Cairo.', 'Mosque of Sultan Hassan Cairo', 30, 45, n=TIX, t=EGY)),
  (11, S('알리파이 모스크', 'Al-Rifa’i Mosque', '술탄 하산 모스크 맞은편에 짝을 이루도록 지은 19~20세기 모스크로, 무함마드 알리 왕가의 묘가 있습니다.', 'A 19th–20th-century mosque built to pair with the Sultan Hasan mosque opposite, and the royal mausoleum of Muhammad Ali’s dynasty.', 'Al-Rifa’i Mosque Cairo', 20, 30, n=TIX, t=EGY)),
  (12, S('이븐 툴룬 모스크', 'Mosque of Ibn Tulun', '876~879년 아흐마드 이븐 툴룬이 지은, 이집트에서 가장 잘 남은 가장 오래된 모스크입니다. 넓은 안뜰을 뾰족 아치 회랑이 둘러싸고, 바깥으로 계단이 감아 오르는 첨탑이 독특합니다.', 'Built in 876–879 by Ahmad ibn Tulun, the oldest well-preserved mosque in Egypt: a vast courtyard ringed by pointed-arch arcades, with an unusual minaret wrapped by an outside spiral stair.', 'Mosque of Ibn Tulun', 30, 45, b='no', n=MOSQUE)),
  (13, S('가이어앤더슨 박물관', 'Gayer-Anderson Museum', '이븐 툴룬 모스크 옆 17세기 집 두 채로, 1935~1942년 영국 장교 가이어앤더슨이 살며 모은 가구·카펫·공예품을 보여 줍니다. 카이로에 드물게 남은 옛 주택입니다.', 'Two 17th-century houses beside the Ibn Tulun mosque where the British officer Gayer-Anderson lived from 1935 to 1942, filled with his furniture, carpets and curios — rare survivors of old Cairo homes.', 'Gayer-Anderson Museum', 45, 60, n=TIX, t=EGY)),
  (14, S('이슬람 미술관', 'Museum of Islamic Art', '이슬람 세계 전 시대의 목공예·금속·도자기·유리·직물과 귀한 꾸란 필사본을 모은 박물관으로, 소장품이 10만 점이 넘습니다. 8년의 보수를 마치고 2010년 다시 문을 열었습니다.', 'Woodwork, metal, ceramics, glass, textiles and rare Qur’an manuscripts from every period of the Islamic world — over 100,000 objects; reopened in 2010 after eight years of renovation.', 'Museum of Islamic Art Cairo', 90, 120, n=TIX, t=EGY)),
  (15, S('이집트 문명 박물관(NMEC)', 'National Museum of Egyptian Civilization', '선사 시대부터 현대까지 이집트 역사를 처음으로 한데 다룬 박물관으로, 2021년 4월 3일 ‘파라오 황금 행렬’로 왕 18명·왕비 4명의 미라 22구를 옮겨 와 정식 개관했습니다.', 'The first museum to trace all of Egyptian history, from prehistory to today; officially opened on 3 April 2021 when 22 royal mummies — 18 kings and four queens — arrived in the Pharaohs’ Golden Parade.', 'National Museum of Egyptian Civilization', 120, 150, s='https://nmec.gov.eg/', n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on the official site.')),
  (16, S('알아즈하르 공원', 'Al-Azhar Park', '쓰레기 매립지였던 다라사 언덕 31ha를 아가 칸 문화 재단이 바꾼 공원으로, 12세기 아이유브 왕조 성벽이 드러나 있고 이슬람 카이로와 성채가 내려다보입니다.', 'Thirty-one hectares of former landfill on the Darassa hills, turned into a park by the Aga Khan Trust for Culture, exposing a 12th-century Ayyubid wall and looking over Islamic Cairo and the Citadel.', 'Al-Azhar Park', 60, 90, s='https://www.azharpark.com/', n='유료입니다. 해 질 무렵이 인기입니다.|Ticketed; sunset is the popular time.')),
 ],
 'luxor': [
  (7, S('메디나트 하부(람세스 3세 장제전)', 'Medinet Habu (Temple of Ramesses III)', '서안 테베 언덕 아래 신왕국 시대의 큰 장제전으로, 가장 잘 남은 람세스 3세 신전입니다. ‘바다 민족’을 물리친 장면을 새긴 부조로 유명합니다.', 'A great New Kingdom mortuary temple at the foot of the Theban hills, the best preserved of Ramesses III, famous for reliefs of his defeat of the “Sea Peoples”.', 'Medinet Habu', 60, 90, n=TIX, t=EGY)),
  (8, S('라메세움', 'Ramesseum', '람세스 2세의 장제전으로 넓이가 약 10ha에 이르며, 이집트에서 두 번째로 큰 신전입니다.', 'The memorial temple of Ramesses II, about 10 hectares — the second-largest temple in Egypt.', 'Ramesseum Luxor', 45, 60, n=TIX, t=EGY)),
  (9, S('왕비의 계곡', 'Valley of the Queens', '기원전 1560~1130년 무렵 왕비와 왕자·공주, 고관을 묻은 골짜기로, 본 계곡에만 무덤 91기가 있습니다.', 'Where queens, princes, princesses and high officials were buried from about 1560 to 1130 BC; the main wadi alone holds 91 tombs.', 'Valley of the Queens', 60, 90, n=TIX, t=EGY)),
  (10, S('데이르 엘메디나(장인 마을)', 'Deir el-Medina (workmen’s village)', '왕가의 계곡 무덤을 만든 신왕국 장인들이 살던 마을 유적으로, 고대 이집트 서민의 삶이 가장 잘 기록된 곳 가운데 하나입니다.', 'The village of the New Kingdom craftsmen who built the tombs in the Valley of the Kings — one of the best-documented places of everyday life in ancient Egypt.', 'Deir el-Medina', 45, 60, n=TIX, t=EGY)),
  (11, S('귀족의 무덤', 'Tombs of the Nobles', '서안 테베 공동묘지에 있는 궁정 관리와 귀족의 무덤들로, 번호를 매긴 무덤만 415기가 넘습니다.', 'The tombs of courtiers and nobles in the Theban Necropolis on the west bank — more than 415 catalogued.', 'Tombs of the Nobles Luxor', 45, 90, n='무덤 묶음마다 표를 따로 삽니다.|Tickets are sold for separate groups of tombs.', t=EGY)),
  (12, S('룩소르 박물관', 'Luxor Museum', '1975년 동안 나일강변에 문을 연 박물관으로, 투탕카멘 무덤의 부장품과 1989년 룩소르 신전에서 나온 석상 26점, 아흐모세 1세와 람세스 1세의 미라를 전시합니다.', 'Opened in 1975 on the east-bank corniche, showing grave goods from Tutankhamun’s tomb, 26 statues from the 1989 Luxor Temple cache and the mummies of Ahmose I and Ramesses I.', 'Luxor Museum', 60, 90, n=TIX, t=EGY)),
  (13, S('덴데라 하토르 신전', 'Dendera Temple of Hathor', '고대 이집트에서 가장 잘 남은 신전 단지 가운데 하나로, 덴데라 마을 남동쪽 약 2.5km에 있습니다.', 'One of the best-preserved temple complexes of ancient Egypt, about 2.5 km south-east of the town of Dendera.', 'Dendera Temple', 90, 120, n='룩소르에서 차로 약 1시간 30분입니다.|About 1 hr 30 by car from Luxor.', group=DAY)),
  (14, S('아비도스 세티 1세 신전', 'Temple of Seti I, Abydos', '기원전 13세기 세티 1세가 짓기 시작해 아들 람세스 2세가 마친 신전으로, 오시리스 신앙의 중심지 아비도스에 있습니다.', 'Begun by Seti I in the 13th century BC and completed by his son Ramesses II, at Abydos, centre of the cult of Osiris.', 'Temple of Seti I Abydos', 90, 120, n='룩소르에서 차로 약 3시간이라 덴데라와 묶어 하루 투어로 많이 갑니다.|About 3 hr by car from Luxor; usually combined with Dendera on a day tour.', group=DAY)),
  (15, S('에스나 크눔 신전', 'Temple of Khnum, Esna', '룩소르 남쪽 약 64km 에스나의 프톨레마이오스 시대 신전으로, 창조의 신 크눔에게 바쳤습니다. 로마 시대에 더한 기둥 홀이 남아 있습니다.', 'A Ptolemaic temple to the creator god Khnum in Esna, about 64 km south of Luxor, with a columned hall added in Roman times.', 'Temple of Esna', 45, 60, n=TIX, t=EGY, group=DAY)),
 ],
 'aswan': [
  (6, S('누비아 박물관', 'Nubian Museum', '아스완 댐으로 물에 잠긴 누비아 유적을 구한 유네스코 캠페인 뒤 1997년 11월 23일 문을 연 박물관으로, 누비아의 문화와 역사를 보여 줍니다. 2001년 아가 칸 건축상을 받았습니다.', 'Opened on 23 November 1997 after UNESCO’s campaign to save the monuments of Nubia, devoted to Nubian culture and history; winner of the Aga Khan Award for Architecture in 2001.', 'Nubian Museum Aswan', 60, 90, n=TIX, t=EGY)),
  (7, S('엘레판티네섬', 'Elephantine Island', '아스완 시내 앞 나일강의 섬으로, 섬의 발굴 유적은 1979년 ‘아부심벨에서 필레까지의 누비아 유적’으로 세계유산이 되었습니다.', 'An island in the Nile opposite Aswan, whose excavations were listed as World Heritage in 1979 as part of the Nubian Monuments from Abu Simbel to Philae.', 'Elephantine Island Aswan', 60, 120, n='강변에서 공공 배나 펠루카로 건넙니다.|Cross by public ferry or felucca from the corniche.')),
  (8, S('쿠벳 엘하와 귀족 무덤', 'Qubbet el-Hawa tombs', '아스완 맞은편 서안 언덕에 있는 고왕국·중왕국 귀족과 사제의 무덤으로, 1979년 세계유산 목록에 함께 올랐습니다.', 'Tombs of Old and Middle Kingdom nobles and priests on the west-bank hill opposite Aswan, listed as World Heritage in 1979.', 'Qubbet el-Hawa', 60, 90, n='배로 건넌 뒤 계단을 걸어 오릅니다.|Cross by boat, then climb the steps.')),
  (9, S('아스완 식물원(키치너섬)', 'Aswan Botanical Garden (Kitchener’s Island)', '나일강 가운데 길이 1km가 안 되는 타원형 섬 전체가 식물원입니다.', 'A small oval island in the Nile, less than a kilometre long, given over entirely to a botanical garden.', 'Aswan Botanical Garden', 45, 60, n='배로만 갈 수 있습니다.|Reached only by boat.')),
  (10, S('칼랍샤 신전', 'Temple of Kalabsha', '아우구스투스 때 누비아의 태양신 만둘리스에게 바친 신전으로, 아스완 하이 댐 공사 때 1961~1963년 통째로 옮겨 다시 세웠습니다. 옮겨 세운 누비아 신전 가운데 아부심벨 다음으로 큽니다.', 'A temple to the Nubian sun god Mandulis from the reign of Augustus, dismantled and rebuilt at New Kalabsha when the High Dam was built — the largest free-standing temple of Egyptian Nubia to be moved.', 'Kalabsha Temple Aswan', 60, 90, n='하이 댐 옆 선착장에서 배로 건넙니다.|Reached by boat from a landing by the High Dam.', t=EGY)),
 ],
 'alexandria': [
  (6, S('폼페이 기둥', 'Pompey’s Pillar', '이름과 달리 298~302년 로마 황제 디오클레티아누스를 기려 세운 코린트식 개선 기둥으로, 세라페움 터에 있습니다. 알렉산드리아에서 제자리에 서 있는 유일한 고대 기념물입니다.', 'Despite its name, a Corinthian triumphal column raised for the emperor Diocletian in 298–302 on the site of the Serapeum — the only ancient monument in Alexandria still standing where it was built.', 'Pompey’s Pillar Alexandria', 30, 45, n=TIX, t=EGY)),
  (7, S('콤 엘딕카(로마 극장)', 'Kom el-Dikka (Roman theatre)', '알렉산드리아에서 땅 위로 드러난 가장 크고 온전한 유적으로, 로마 시대 극장과 목욕장, 강의실, 모자이크가 있는 집터가 남아 있습니다.', 'The largest and most complete above-ground archaeological site in Alexandria, with a Roman theatre, baths, lecture halls and villas with mosaics.', 'Kom el-Dikka Roman Amphitheatre', 45, 60, n=TIX, t=EGY)),
  (8, S('그리스·로마 박물관', 'Graeco-Roman Museum', '1892년에 세운 박물관으로, 조각·모자이크·목공예·동전 등 4만 점이 넘는 소장품을 갖추었습니다. 정면에 고대 그리스어로 ‘무세이온’이라 새겨 있습니다.', 'Founded in 1892, with over 40,000 objects — sculpture, mosaics, woodwork and coins — behind a facade inscribed MOUSEION in ancient Greek.', 'Graeco-Roman Museum Alexandria', 60, 90, n=TIX, t=EGY)),
  (9, S('알렉산드리아 국립 박물관', 'Alexandria National Museum', '2003년 12월 31일 이탈리아풍 옛 저택에 문을 연 박물관으로, 옛 미국 영사관 건물입니다.', 'Opened on 31 December 2003 in a renovated Italian-style palace that once housed the US consulate.', 'Alexandria National Museum', 60, 90, n=TIX, t=EGY)),
  (10, S('아부 알아바스 알무르시 모스크', 'Abu al-Abbas al-Mursi Mosque', '13세기 신비주의자 아부 알아바스 알무르시를 모신 모스크이자 수피 성소로, 안푸시 동네에 있습니다.', 'A mosque, mausoleum and Sufi shrine honouring the 13th-century mystic Abu al-Abbas al-Mursi, in the Anfoushi district.', 'Abu al-Abbas al-Mursi Mosque', 20, 30, b='no', n=MOSQUE)),
 ],
}


def place(c, cid, order):
    g = dict(groups_of(c, cid))
    return reorder(c, cid, [(n, DAY if n in order[1] else None) for n in order[0] + order[1]])


ORDER = {
    'cairo': ([1, 2, 3, 6, 5, 4, 7, 9, 10, 11, 12, 13, 14, 15, 16], [8]),
    'luxor': ([1, 2, 3, 4, 7, 8, 9, 10, 11, 12, 5, 6], [13, 14, 15]),
    'aswan': ([1, 2, 6, 7, 8, 9, 3, 4, 10], [5]),
    'alexandria': ([1, 2, 3, 6, 7, 8, 9, 10, 4, 5], []),
}


def main():
    c = rd('cities.ts')
    for cid, items in ADD.items():
        c = add_sights(c, cid, items, VF)
    for cid, o in ORDER.items():
        c = place(c, cid, o)
    wr('cities.ts', c)
    it = rd('itinerary-iberia.ts')
    R = [
     ("  cairo: { days: [['', 1, 2, 3, 6, 5, 4, 7]], trips: [['사카라와 다슈르|Saqqara & Dahshur', 8]] },",
      "  cairo: { days: [['기자와 대이집트 박물관|Giza & the Grand Egyptian Museum', 1, 2], ['이슬람 카이로|Islamic Cairo', 5, 4, 9, 16], "
      "['성채와 모스크|Citadel & mosques', 6, 10, 11, 12, 13, 14], ['박물관과 올드 카이로|Museums & Old Cairo', 3, 15, 7]], "
      "trips: [['사카라와 다슈르|Saqqara & Dahshur', 8]] },"),
     ("  luxor: [2, 1, 6, 3, 4, 5],",
      "  luxor: { days: [['동안 신전|East bank temples', 2, 1, 12], ['서안: 왕가의 계곡|West bank: Valley of the Kings', 6, 3, 4, 10, 5], "
      "['서안: 왕비의 계곡과 신전|West bank: Queens & temples', 9, 7, 8, 11]], "
      "trips: [['덴데라와 아비도스|Dendera & Abydos', 13, 14], ['에스나|Esna', 15]] },"),
     ("  aswan: { days: [['', 1, 3, 4, 2]], trips: [['아부심벨|Abu Simbel', 5]] },",
      "  aswan: { days: [['필레와 댐|Philae & the dams', 1, 3, 4, 10], ['나일강 섬과 서안|Islands & west bank', 2, 7, 9, 8, 6]], "
      "trips: [['아부심벨|Abu Simbel', 5]] },"),
     ("  alexandria: [2, 5, 1, 3, 4],",
      "  alexandria: { days: [['도서관과 코르니시|Library & Corniche', 1, 5, 2, 10], ['로마 유적과 박물관|Roman sites & museums', 6, 3, 7, 8, 9, 4]] },"),
    ]
    for a, b in R:
        assert it.count(a) == 1, a
        it = it.replace(a, b)
    wr('itinerary-iberia.ts', it)


if __name__ == '__main__':
    main()
