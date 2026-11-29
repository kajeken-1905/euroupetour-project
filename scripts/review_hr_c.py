#!/usr/bin/env python3
"""Croatia 2nd pass (2026-11-29, user approved): +4 sights in existing cities. Facts (Wikipedia en/hr, istra.hr,
visitkorcula.eu): Croatian National Theatre in Zagreb, Fellner & Helmer building on Republic of Croatia Square finished
1 October 1895, the institution itself dating from 1860; Archaeological Museum Zadar, founded 30 November 1832, Croatia's
second-oldest museum, beside St. Donatus; Zerostrasse, Pula's WWI air-raid shelter tunnels under the Kaštel hill, main
entrance Carrarina 3 (Pula Historical and Maritime Museum); Korčula Town Museum in the Renaissance Gabrielis Palace on
St. Mark's Square, stonemasonry and shipbuilding, the Greek Psephisma of Lumbarda. Run once."""
from add_daytrip_places import rd, wr
from sight_order import add_sights, reorder
from review_sk import S
from review_se_c import groups_of, ins

VF = 'visit-balkan.ts'
ADD = {
 'zagreb': [
  (17, S('크로아티아 국립 극장', 'Croatian National Theatre', '크로아티아 공화국 광장에 선 노란 신바로크 극장으로, 빈의 펠너와 헬머가 설계해 1895년에 완공했습니다. 1860년에 시작된 크로아티아에서 가장 오래된 극장 기관입니다.', 'The yellow neo-Baroque theatre on the Republic of Croatia Square, designed by Vienna’s Fellner & Helmer and finished in 1895; the company, founded in 1860, is Croatia’s oldest theatre institution.', 'Hrvatsko narodno kazalište Zagreb', 15, 30,
         s='https://www.hnk.hr/', n='겉모습은 언제든 볼 수 있고, 안은 공연 관람으로만 들어갑니다.|The outside can be seen any time; inside only with a performance ticket.')),
 ],
 'zadar': [
  (12, S('자다르 고고학 박물관', 'Archaeological Museum Zadar', '1832년에 세운 크로아티아에서 두 번째로 오래된 박물관으로, 성 도나투스 성당 옆에서 선사 시대부터 로마·중세까지의 유물을 보여 줍니다.', 'Founded in 1832, Croatia’s second-oldest museum, beside St. Donatus, with finds from prehistory through Roman and medieval times.', 'Arheološki muzej Zadar', 45, 75,
         s='https://amzd.hr/', n='유료입니다.|Ticketed.')),
 ],
 'pula': [
  (8, S('제로슈트라세', 'Zerostrasse', '카슈텔 언덕 아래에 제1차 세계 대전 때 공습 대피용으로 판 지하 터널로, 시내 여러 곳과 이어집니다.', 'Tunnels dug under the Kaštel hill in the First World War as air-raid shelters, linking several parts of town.', 'Zerostrasse Pula', 20, 40,
        n='유료이며, 카슈텔 요새와 묶은 표도 있습니다.|Ticketed; combined tickets with the Kaštel are available.')),
 ],
 'korcula': [
  (7, S('코르출라 시립 박물관', 'Korčula Town Museum', '성 마르코 광장의 르네상스 가브리엘리스 궁전에 있는 박물관으로, 섬의 석공·조선 역사와 고대 그리스어 비문 ‘룸바르다 프세피스마’를 보여 줍니다.', 'In the Renaissance Gabrielis Palace on St. Mark’s Square, on the island’s stonemasonry and shipbuilding, with the ancient Greek Psephisma of Lumbarda.', 'Gradski muzej Korčula', 30, 45,
         n='유료입니다.|Ticketed.')),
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
    c = place(c, 'zagreb', [(11, [(17, 'same')])])
    c = place(c, 'zadar', [(3, [(12, 'same')])])
    c = place(c, 'pula', [(5, [(8, 'same')])])
    c = place(c, 'korcula', [(2, [(7, 'same')])])
    wr('cities.ts', c)
    it = rd('itinerary-south.ts')
    R = [
     ("  zagreb: [4, 11, 3, 7, 10, 9, 6, 13, 1, 2, 15, 8, 14, 12, 5, 16],", "  zagreb: [17, 4, 11, 3, 7, 10, 9, 6, 13, 1, 2, 15, 8, 14, 12, 5, 16],"),
     ("zadar: { days: [['', 7, 8, 5, 4, 3, 11,", "zadar: { days: [['', 7, 8, 5, 4, 3, 12, 11,"),
     ("    days: [['', 1, 2, 3, 4, 5]],\n    trips: [\n      ['브리유니", "    days: [['', 1, 2, 3, 4, 5, 8]],\n    trips: [\n      ['브리유니"),
     ("    days: [['', 1, 2, 3, 6]],\n    trips: [\n      ['룸바르다", "    days: [['', 1, 2, 7, 3, 6]],\n    trips: [\n      ['룸바르다"),
    ]
    for a, b in R:
        assert it.count(a) == 1, a
        it = it.replace(a, b)
    wr('itinerary-south.ts', it)


if __name__ == '__main__':
    main()
