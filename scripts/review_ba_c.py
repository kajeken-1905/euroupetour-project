#!/usr/bin/env python3
"""Bosnia and Herzegovina 2nd pass (2026-12-03, user approved): +5 sights in existing cities.
Facts from Wikipedia en (Emperor's Mosque 1457, first after the conquest, largest single-dome; Church of the Holy
Archangels Michael and Gabriel 1539, national monument; Sacred Heart Cathedral, largest cathedral in BiH, seat of the
Archbishop of Vrhbosna; National Museum 1888, Pařík pavilions 1913, Sarajevo Haggadah; Partisan Memorial Cemetery in
Mostar 1965, Bijeli Brijeg). Run once."""
from add_daytrip_places import rd, wr
from sight_order import add_sights, reorder
from review_sk import S
from review_se_c import groups_of, ins

VF = 'visit-balkan.ts'
MOSQUE = '예배 시간에는 들어가지 마세요. 단정한 옷을 입으세요.|Avoid prayer times and dress modestly.'
ADD = {
 'sarajevo': [
  (11, S('황제 모스크(차레바 자미야)', 'Emperor’s Mosque (Careva džamija)', '1457년에 완공한 모스크로, 오스만이 보스니아를 정복한 뒤 처음 지었고 정복자 메흐메트 2세에게 바쳤습니다. 돔 하나로 된 모스크로는 나라에서 가장 큽니다.', 'Completed in 1457, the first mosque built after the Ottoman conquest of Bosnia, dedicated to Sultan Mehmed the Conqueror; the largest single-dome mosque in the country.', 'Careva džamija Sarajevo', 15, 20, n=MOSQUE)),
  (12, S('옛 정교회 성당(성 미카엘·가브리엘 대천사 성당)', 'Old Orthodox Church (Holy Archangels Michael and Gabriel)', '1539년 더 오래된 터 위에 세운 세르비아 정교회 성당으로, 국가 기념물입니다.', 'A Serbian Orthodox church established in 1539 on older foundations, listed as a National Monument.', 'Stara pravoslavna crkva Sarajevo', 15, 20, n='단정한 옷을 입으세요. 예배 시간에는 조용히 둘러보세요.|Dress modestly and keep quiet during services.')),
  (13, S('예수 성심 대성당', 'Sacred Heart Cathedral', '보스니아 헤르체고비나에서 가장 큰 대성당으로, 브르흐보스나 대주교좌이자 사라예보 가톨릭 신앙의 중심입니다.', 'The largest cathedral in Bosnia and Herzegovina, seat of the Archbishop of Vrhbosna and the centre of Catholic worship in the city.', 'Katedrala Srca Isusova Sarajevo', 10, 20, n='미사 시간에는 관람을 삼가세요.|Avoid visiting during Mass.')),
  (14, S('국립 박물관', 'National Museum of Bosnia and Herzegovina', '1888년에 세운 박물관으로, 1913년 체코 건축가 카렐 파르지크가 고고학·민속·자연사 전시관과 도서관 네 동을 더했습니다. 가장 오래된 세파르디 유대 문서로 꼽히는 채색 필사본 ‘사라예보 하가다’를 소장하고 있습니다.', 'Founded in 1888 and expanded in 1913 by the Czech architect Karel Pařík with four pavilions for archaeology, ethnology, natural history and the library; it holds the Sarajevo Haggadah, an illuminated manuscript regarded as the oldest Sephardic Jewish document.', 'Zemaljski muzej Bosne i Hercegovine', 90, 120,
        s='https://www.zemaljskimuzej.ba/', n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on the official site.')),
 ],
 'mostar': [
  (10, S('파르티잔 묘지 기념공원', 'Partisan Memorial Cemetery', '제2차 세계대전 때 숨진 모스타르의 유고슬라비아 파르티잔을 기려 1965년 비옐리 브리예그에 만든 묘역으로, 건축과 조경을 하나로 설계한 기념 공간입니다.', 'Built in 1965 on Bijeli Brijeg to honour Mostar’s Yugoslav Partisans killed in World War II, a memorial designed as one architectural and landscape composition.', 'Partizansko spomen-groblje Mostar', 30, 45, b='no', n='무료입니다.|Free.')),
 ],
}


def place(c, cid, steps):
    new = {n for n, _ in ADD[cid]}
    o = [x for x in groups_of(c, cid) if x[0] not in new]
    for after, items in steps:
        o = ins(o, after, items)
    return reorder(c, cid, o)


def main():
    c = rd('cities.ts')
    for cid, items in ADD.items():
        c = add_sights(c, cid, items, VF)
    c = place(c, 'sarajevo', [(1, [(12, None), (13, None)]), (6, [(11, None)]), (9, [(14, None)])])
    c = place(c, 'mostar', [(7, [(10, None)])])
    wr('cities.ts', c)
    it = rd('itinerary-south.ts')
    R = [
     ("      ['바슈차르시야와 구시가|Baščaršija & old town', 1, 2, 6, 4, 7, 9],\n      ['산과 전쟁의 기억|Mountain & war memory', 5, 8],",
      "      ['바슈차르시야와 구시가|Baščaršija & old town', 1, 12, 13, 2, 6, 11, 4, 7, 9],\n      ['박물관과 트레베비치|Museums & Trebević', 14, 8, 5],"),
     ("  mostar: { days: [['', 3, 2, 1, 4, 6, 7]]", "  mostar: { days: [['', 3, 2, 1, 4, 6, 7, 10]]"),
    ]
    for a, b in R:
        assert it.count(a) == 1, a
        it = it.replace(a, b)
    wr('itinerary-south.ts', it)


if __name__ == '__main__':
    main()
