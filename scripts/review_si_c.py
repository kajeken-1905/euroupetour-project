#!/usr/bin/env python3
"""Slovenia 2nd pass (2026-12-02, user approved): +4 sights in existing cities.
Facts from Wikipedia en (NUK, St Martin's Bled, Piran Minorite Monastery, Maribor Water Tower). Run once."""
from add_daytrip_places import rd, wr
from sight_order import add_sights, reorder
from review_sk import S
from review_se_c import groups_of, ins

VF = 'visit-balkan.ts'
ADD = {
 'ljubljana': [
  (13, S('국립 대학 도서관(NUK)', 'National and University Library (NUK)', '플레치니크가 설계해 1941년에 완공한 도서관으로, 그의 대표작으로 꼽히며 2021년 ‘플레치니크 작품’으로 유네스코 세계유산에 올랐습니다.', 'Designed by Plečnik and completed in 1941, the library is considered one of his greatest works and became part of the UNESCO-listed “Works of Plečnik” in 2021.', 'National and University Library Ljubljana', 15, 30, b='no', n='도서관으로 쓰는 건물이라 조용히 둘러보세요.|A working library—keep quiet inside.', group=('구시가와 강변', 'Old Town & riverside'))),
 ],
 'bled': [
  (7, S('성 마르티노 교회', 'St Martin’s Church', '1905년에 완공한 블레드 본당 네오고딕 교회로, 1930년 슬라브코 펭고프가 그린 프레스코가 안을 채웁니다.', 'Bled’s Gothic Revival parish church, completed in 1905, with frescoes painted by Slavko Pengov in 1930.', 'Župnijska cerkev sv. Martina Bled', 15, 20, b='no', n='예배 시간에는 조용히 둘러보세요.|Keep quiet during services.')),
 ],
 'piran': [
  (8, S('성 프란치스코 미노리 수도원', 'Minorite Monastery of St Francis', '1301년에 짓기 시작한 프란치스코회 수도원으로, 주세페 타르티니가 처음 음악을 배운 곳으로 전해지며 회랑에서 음악회가 열립니다.', 'A Franciscan monastery begun in 1301, where Giuseppe Tartini is said to have had his first music lessons; concerts are held in its cloister.', 'Minoritski samostan Piran', 20, 30, b='no', n='수도원이라 예배 시간에는 조용히 둘러보세요.|A working monastery—keep quiet during services.')),
 ],
 'maribor': [
  (9, S('급수탑', 'Water Tower', '1555년 드라바 강변에 세운 오각형 방어탑으로, 오스만의 습격에 대비해 성벽 남동쪽을 지켰습니다.', 'A pentagonal defensive tower built on the Drava in 1555 to guard the south-east corner of the walls against Ottoman raids.', 'Vodni stolp Maribor', 10, 15)),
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
    c = place(c, 'ljubljana', [(4, [(13, 'same')])])
    c = place(c, 'bled', [(4, [(7, None)])])
    c = place(c, 'piran', [(2, [(8, None)])])
    c = place(c, 'maribor', [(2, [(9, None)])])
    wr('cities.ts', c)
    it = rd('itinerary-south.ts')
    R = [
     ("['구시가와 성|Old town & castle', 3, 5, 6, 2, 1, 4],", "['구시가와 성|Old town & castle', 3, 5, 6, 2, 1, 4, 13],"),
     ("  bled: { days: [['', 1, 2, 4, 3, 5]]", "  bled: { days: [['', 1, 2, 4, 7, 3, 5]]"),
     ("  piran: { days: [['', 5, 1, 6, 2, 3, 4]]", "  piran: { days: [['', 5, 1, 6, 2, 8, 3, 4]]"),
     ("  maribor: { days: [['', 3, 1, 6, 8, 7, 2, 4]]", "  maribor: { days: [['', 3, 1, 6, 8, 7, 2, 9, 4]]"),
    ]
    for a, b in R:
        assert it.count(a) == 1, a
        it = it.replace(a, b)
    wr('itinerary-south.ts', it)


if __name__ == '__main__':
    main()
