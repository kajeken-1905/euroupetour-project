#!/usr/bin/env python3
"""Switzerland 2nd pass (2026-11-29, user approved): +4 sights in existing cities. Facts (Wikipedia en/de/fr, official
sites): Swiss National Museum (Landesmuseum Zürich), Gustav Gull's castle-like building beside the main station opened
1898, new wing 2016, Swiss cultural history, closed Mondays; Basel Town Hall (Rathaus), the red late-Gothic hall on the
Marktplatz built 1504–1514 after Basel joined the Confederation in 1501, still the seat of the cantonal government and
parliament, its painted courtyard open on weekdays; International Red Cross and Red Crescent Museum, Geneva, opened 1988
beside ICRC headquarters opposite the Palais des Nations, closed Mondays; Musegg Wall (Museggmauer), Lucerne's 14th-century
city wall about 870 m long with nine towers, four of them open to climb in summer, the Zyt tower clock of 1535 striking
a minute before the city's other clocks. Run once."""
from add_daytrip_places import rd, wr
from sight_order import add_sights, reorder
from review_sk import S
from review_se_c import groups_of, ins

VF = 'visit-ch.ts'
ADD = {
 'zurich': [
  (12, S('스위스 국립 박물관', 'Swiss National Museum', '중앙역 바로 뒤의 성처럼 생긴 1898년 건물과 2016년 새 건물에서 스위스의 역사와 문화를 보여 주는 박물관입니다.', 'Switzerland’s museum of history and culture, in the castle-like 1898 building just behind the main station and its 2016 new wing.', 'Landesmuseum Zürich', 60, 120,
         s='https://www.landesmuseum.ch/', n='유료이며 월요일에 쉽니다.|Ticketed; closed on Mondays.')),
 ],
 'basel': [
  (9, S('바젤 시청사', 'Basel Town Hall', '마르크트 광장에 선 붉은 후기 고딕 시청사로, 바젤이 연방에 가입한 뒤 1504~1514년에 지었습니다. 지금도 주 정부와 의회가 쓰며, 벽화로 덮인 안뜰을 볼 수 있습니다.', 'The red late-Gothic town hall on the Marktplatz, built 1504–1514 after Basel joined the Confederation; still the seat of the cantonal government and parliament, with a courtyard covered in murals.', 'Rathaus Basel', 15, 30,
        n='안뜰은 평일 업무 시간에 무료로 들어갈 수 있습니다.|The courtyard is free to enter during weekday office hours.')),
 ],
 'geneva': [
  (11, S('국제 적십자·적신월 박물관', 'International Red Cross and Red Crescent Museum', '국제연합 유럽본부 맞은편, 국제적십자위원회 본부 옆에 1988년 문을 연 박물관으로, 인도주의 활동의 역사를 보여 줍니다.', 'Opened in 1988 beside the ICRC headquarters, opposite the Palais des Nations, telling the story of humanitarian action.', 'Musée international de la Croix-Rouge et du Croissant-Rouge', 60, 90,
         s='https://www.redcrossmuseum.ch/', n='유료이며 월요일에 쉽니다.|Ticketed; closed on Mondays.')),
 ],
 'lucerne': [
  (11, S('무제크 성벽', 'Musegg Wall', '구시가 북쪽 언덕을 두른 14세기 성벽으로, 약 870m에 탑이 아홉 개 있습니다. 여름에는 탑 네 곳에 오를 수 있고, 1535년 치트 탑 시계는 시내 다른 시계보다 1분 먼저 종을 칩니다.', 'The 14th-century wall along the hill north of the old town, about 870 m long with nine towers; four can be climbed in summer, and the Zyt tower clock of 1535 strikes a minute before every other clock in town.', 'Museggmauer Luzern', 45, 60,
         n='무료이며, 탑은 대체로 봄부터 가을까지만 엽니다.|Free; the towers open roughly spring to autumn only.')),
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
    c = place(c, 'zurich', [(7, [(12, 'same')])])
    c = place(c, 'basel', [(4, [(9, 'same')])])
    c = place(c, 'geneva', [(6, [(11, 'same')])])
    c = place(c, 'lucerne', [(4, [(11, 'same')])])
    wr('cities.ts', c)
    it = rd('itinerary-central.ts')
    R = [
     ("zurich: { days: [['', 9, 6, 3, 8, 7, 1, 2, 5, 4]]", "zurich: { days: [['', 9, 6, 3, 8, 7, 12, 1, 2, 5, 4]]"),
     ("basel: { days: [['', 5, 2, 1, 3, 8, 4]]", "basel: { days: [['', 5, 2, 1, 3, 8, 4, 9]]"),
     ("geneva: { days: [['', 8, 3, 2, 7, 10, 1, 5, 6, 4]]", "geneva: { days: [['', 8, 3, 2, 7, 10, 1, 5, 6, 11, 4]]"),
     ("lucerne: { days: [['', 6, 7, 1, 4, 3, 5]]", "lucerne: { days: [['', 6, 7, 1, 4, 11, 3, 5]]"),
    ]
    for a, b in R:
        assert it.count(a) == 1, a
        it = it.replace(a, b)
    wr('itinerary-central.ts', it)


if __name__ == '__main__':
    main()
