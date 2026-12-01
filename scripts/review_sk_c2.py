#!/usr/bin/env python3
"""Slovakia 2nd pass (2026-11-30, user approved): +4 sights in existing cities. Facts (Wikipedia en/sk): Slovak National
Gallery, est. 29 July 1949, Water Barracks and Esterházy Palace in Bratislava; Slovak Technical Museum, est. 1947, opened
1948, Captain's Palace on Hlavná, Košice; Dražovce church, 11th-century early Romanesque, shown on the old 50-koruna note;
Master Paul of Levoča, late-Gothic carver of the 15th–16th century. Run once."""
from add_daytrip_places import rd, wr
from sight_order import add_sights, reorder
from review_sk import S
from review_se_c import groups_of, ins

VF = 'visit-central.ts'
N = '유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on its site.'
ADD = {
 'bratislava': [
  (13, S('슬로바키아 국립 미술관', 'Slovak National Gallery', '1949년에 세운 국립 미술관으로, 도나우 강변에 나란히 선 ‘물의 병영’과 에스테르하지 궁전에서 슬로바키아 미술을 보여 줍니다.', 'The national gallery founded in 1949, showing Slovak art in the Water Barracks and the adjoining Esterházy Palace on the Danube embankment.', 'Slovenská národná galéria Bratislava', 60, 120, s='https://www.sng.sk/', n=N)),
 ],
 'kosice': [
  (10, S('슬로바키아 기술 박물관', 'Slovak Technical Museum', '1947년에 세워 이듬해 문을 연 기술 박물관으로, 흐라브나 거리 북쪽의 옛 ‘대위의 궁전’에서 광업과 제철, 과학 기술의 역사를 보여 줍니다.', 'Founded in 1947 and opened a year later, in the historic Captain’s Palace at the north end of Hlavná, on mining, ironworking, science and technology.', 'Slovenské technické múzeum Košice', 60, 120, s='https://www.stm-ke.sk/', n=N)),
 ],
 'nitra': [
  (6, S('드라조우체 교회', 'Dražovce Church', '니트라 북쪽 드라조우체의 바위 언덕에 선 11세기 초기 로마네스크 교회로, 슬로바키아에서 가장 오래된 교회 가운데 하나입니다. 유로 이전의 50코루나 지폐에도 그려졌습니다.', 'An 11th-century early Romanesque church on a hill at Dražovce on the north side of Nitra, one of the oldest in Slovakia and once shown on the 50-koruna note.', 'Dražovský kostolík', 45, 60, b='no', n='겉모습과 언덕 전망은 무료입니다.|The exterior and hilltop view are free.')),
 ],
 'levoca': [
  (7, S('파볼 장인의 집', 'Master Paul’s House', '광장에 있는 박물관으로, 성 야고보 대성당의 제단을 깎은 후기 고딕 조각가 파볼 장인의 삶과 작품을 다룹니다.', 'A museum on the square about Master Paul, the late-Gothic carver of the altar in St James’s.', 'Dom Majstra Pavla Levoča', 30, 45, n='유료입니다. 운영 시간은 현지에서 확인하세요.|Ticketed; check opening times locally.')),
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
    c = place(c, 'bratislava', [(4, [(13, 'same')])])
    c = place(c, 'kosice', [(5, [(10, None)])])
    c = place(c, 'nitra', [(5, [(6, None)])])
    c = place(c, 'levoca', [(1, [(7, None)])])
    wr('cities.ts', c)
    it = rd('itinerary-north.ts')
    R = [
     ("bratislava: { days: [['', 2, 9, 7, 4, 6, 3, 1, 8, 10, 11]]", "bratislava: { days: [['', 2, 9, 7, 4, 13, 6, 3, 1, 8, 10, 11]]"),
     ("  kosice: [5, 9, 1, 8, 4, 6, 7, 2, 3],", "  kosice: [5, 9, 1, 8, 4, 6, 7, 2, 10, 3],"),
     ("  nitra: [3, 4, 2, 1, 5],", "  nitra: { days: [['', 3, 4, 2, 1, 5]], trips: [['드라조우체|Dražovce', 6]] },"),
     ("  levoca: { days: [['', 3, 1, 2, 4]]", "  levoca: { days: [['', 3, 1, 7, 2, 4]]"),
    ]
    for a, b in R:
        assert it.count(a) == 1, a
        it = it.replace(a, b)
    wr('itinerary-north.ts', it)


if __name__ == '__main__':
    main()
