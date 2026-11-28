#!/usr/bin/env python3
"""Denmark 2nd pass (2026-11-28, user approved): +4 sights in existing cities. Facts (Wikipedia en/da): Church of Our
Saviour (Vor Frelsers Kirke), Baroque church in Christianshavn consecrated 1696, its external corkscrew spire with an
outside staircase completed 1752; Botanical Garden (Botanisk Have), the University of Copenhagen garden beside
Rosenborg, with the Palm House of 1874; Dueodde, the fine white-sand beach at Bornholm's southern tip, with
Denmark's tallest lighthouse; Marselisborg Palace, the royal summer residence in Aarhus given by the city in 1902,
its park open when the royal family is not in residence. Run once."""
from add_daytrip_places import rd, wr
from sight_order import add_sights, reorder
from review_sk import S
from review_se_c import groups_of, ins

VF = 'visit-nordic.ts'
FREE = '무료입니다.|Free.'
ADD = {
 'copenhagen': [
  (18, S('구세주 교회', 'Church of Our Saviour', '1696년 봉헌한 바로크 교회로, 1752년 완성한 나선형 첨탑 바깥 계단을 따라 꼭대기까지 오르면 시내가 내려다보입니다.', 'A Baroque church consecrated in 1696, whose corkscrew spire of 1752 has an outside staircase winding to the top, with views over the city.', 'Vor Frelsers Kirke', 45, 60, n='탑은 유료이며, 날씨가 나쁘면 닫을 수 있습니다.|The spire is ticketed and may close in bad weather.')),
  (19, S('코펜하겐 식물원', 'Botanical Garden', '로센보르 성 옆 코펜하겐 대학 식물원으로, 1874년에 지은 유리 온실 팜 하우스가 있습니다.', 'The University of Copenhagen’s garden beside Rosenborg Castle, with the glass Palm House built in 1874.', 'Botanisk Have København', 45, 60, b='no', n='정원은 무료입니다.|The garden is free.')),
 ],
 'bornholm': [
  (5, S('듀오데 해변', 'Dueodde', '보른홀름 남쪽 끝의 아주 고운 흰 모래 해변으로, 덴마크에서 가장 높은 등대가 서 있습니다.', 'A beach of very fine white sand at Bornholm’s southern tip, with Denmark’s tallest lighthouse.', 'Dueodde', 60, 120, b='no', n=FREE)),
 ],
 'aarhus': [
  (7, S('마르셀리스보르 궁전', 'Marselisborg Palace', '1902년 오르후스 시민이 왕실에 선물한 여름 궁전으로, 왕실이 머물지 않을 때 정원을 걸어 볼 수 있습니다.', 'The royal summer residence, a gift from the people of Aarhus in 1902; its park is open when the royal family is not in residence.', 'Marselisborg Slot', 30, 45, b='no', n='무료이며, 왕실이 머물 때는 정원을 닫습니다.|Free; the park closes while the royal family is in residence.')),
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
    c = place(c, 'copenhagen', [(8, [(19, 'same')]), (4, [(18, 'same')])])
    c = place(c, 'bornholm', [(4, [(5, 'same')])])
    c = place(c, 'aarhus', [(6, [(7, 'same')])])
    wr('cities.ts', c)
    it = rd('itinerary-north.ts')
    R = [
     ("['로센보르와 구시가|Rosenborg & the old town', 8, 7, 9, 6, 10, 4],", "['로센보르와 구시가|Rosenborg & the old town', 8, 19, 7, 9, 6, 10, 4, 18],"),
     ('bornholm: {"days": [["", 1, 3, 2]], "trips": [["크리스티안쇠|Christiansø", 4]]},', 'bornholm: {"days": [["", 1, 3, 2]], "trips": [["크리스티안쇠|Christiansø", 4], ["듀오데|Dueodde", 5]]},'),
     ("aarhus: { days: [['', 2, 1, 4, 3, 5]], trips: [['모에스고르 박물관|Moesgaard Museum', 6]] },", "aarhus: { days: [['', 2, 1, 4, 3, 5]], trips: [['마르셀리스보르와 모에스고르|Marselisborg & Moesgaard', 7, 6]] },"),
    ]
    for a, b in R:
        assert it.count(a) == 1, a
        it = it.replace(a, b)
    wr('itinerary-north.ts', it)


if __name__ == '__main__':
    main()
