#!/usr/bin/env python3
"""Poland 2nd pass (2026-11-29, user approved): +4 sights in existing cities. Facts (Wikipedia en/pl): Central Museum of
Textiles, Łódź, in Ludwik Geyer's White Factory (classicist complex built 1835–1886), independent since 1960, named in 1975;
Lublin Archcathedral, former Jesuit church built 1586–1625, rebuilt Baroque after the 1752 fire with illusionist frescoes
(1757, Józef Mejer), cathedral since 1805, the 'acoustic sacristy' and crypts open to visitors, Trinitarian Tower beside it;
Gdańsk Main Town Hall, Gothic–Renaissance on the corner of Długa and Długi Targ, gilded statue of King Sigismund II Augustus
on the spire since 1561, Red Hall in Venetian style, burnt in March 1945 and rebuilt from 1946, home of the Museum of Gdańsk;
National Museum in Wrocław main building, late neo-Renaissance seat of the Silesian provincial government built 1883–1886
(Karl Friedrich Endell), museum since 1947–48, beside the Oder next to the Racławice Panorama, Silesian art. Run once."""
from add_daytrip_places import rd, wr
from sight_order import add_sights, reorder
from review_sk import S
from review_se_c import groups_of, ins

VF = 'visit-central.ts'
ADD = {
 'lodz': [
  (6, S('중앙 섬유 박물관', 'Central Museum of Textiles', '면직 공장주 루트비크 가이어 일가가 1835~1886년에 지은 고전주의 공장 단지 ‘하얀 공장’에 자리한 박물관으로, 우치를 키운 섬유 산업과 직물 예술을 보여 줍니다.', 'In the White Factory, the classicist mill complex the Geyer family built in 1835–1886, telling the story of the textile industry that made Łódź, with textile art.', 'Centralne Muzeum Włókiennictwa Łódź', 60, 90,
        s='https://cmwl.pl/', n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on its site.')),
 ],
 'lublin': [
  (7, S('루블린 대성당', 'Lublin Archcathedral', '1586~1625년에 예수회 성당으로 지어 1752년 화재 뒤 바로크로 다시 꾸민 대성당으로, 착시 기법의 천장 프레스코와 벽에 대고 속삭이면 반대편 구석에서 들리는 ‘소리의 제의실’이 유명합니다.', 'Built in 1586–1625 as the Jesuit church and redone in Baroque after a fire in 1752, famous for its illusionist frescoes and the “acoustic sacristy”, where a whisper into one corner is heard in the opposite one.', 'Archikatedra Lubelska', 30, 45,
          n='성당은 무료이고, 소리의 제의실·지하 묘소·트리니타르 탑은 유료입니다.|The church is free; the acoustic sacristy, crypts and Trinitarian Tower are ticketed.')),
 ],
 'gdansk': [
  (12, S('중앙 구시청사', 'Main Town Hall', '드우가 거리와 드우기 광장 모퉁이에 선 고딕·르네상스 시청사로, 1561년부터 탑 꼭대기에 지그문트 2세 아우구스트 왕의 금빛 조각상이 서 있습니다. 1945년에 불탄 뒤 다시 지었고, 베네치아풍 붉은 방이 있는 그단스크 박물관이 들어 있습니다.', 'The Gothic–Renaissance town hall on the corner of Długa and Długi Targ, its spire topped since 1561 by a gilded statue of King Sigismund II Augustus; burnt in 1945 and rebuilt, it now holds the Museum of Gdańsk with the Venetian-style Red Hall.', 'Ratusz Głównego Miasta Gdańsk', 45, 75,
          s='https://muzeumgdansk.pl/', n='유료입니다. 탑 전망대는 계절에 따라 엽니다.|Ticketed; the tower viewpoint opens seasonally.')),
 ],
 'wroclaw': [
  (11, S('브로츠와프 국립 박물관', 'National Museum in Wrocław', '오드라강 변, 라츠와비체 파노라마 옆에 선 1883~1886년 신르네상스 건물로, 옛 실레지아 주 정부 청사였습니다. 중세 실레지아의 석조 조각부터 폴란드 회화까지 보여 줍니다.', 'The 1883–1886 neo-Renaissance former Silesian provincial government building on the Oder, next to the Racławice Panorama, with Silesian medieval stone sculpture through to Polish painting.', 'Muzeum Narodowe we Wrocławiu', 60, 120,
           s='https://mnwr.pl/', n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on its site.')),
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
    c = place(c, 'lodz', [(4, [(6, None)])])
    c = place(c, 'lublin', [(2, [(7, None)])])
    c = place(c, 'gdansk', [(1, [(12, 'same')])])
    c = place(c, 'wroclaw', [(6, [(11, None)])])
    wr('cities.ts', c)
    it = rd('itinerary-north.ts')
    R = [
     ("  lodz: [2, 3, 1, 5, 4],", "  lodz: [2, 3, 1, 5, 4, 6],"),
     ("lublin: { days: [['', 2, 1, 4, 3, 5]]", "lublin: { days: [['', 2, 7, 1, 4, 3, 5]]"),
     ("    days: [['', 11, 1, 10, 2, 9, 6, 3, 7, 4]],", "    days: [['', 11, 1, 12, 10, 2, 9, 6, 3, 7, 4]],"),
     ("  wroclaw: [1, 4, 7, 5, 6, 2, 3, 8, 9, 10],", "  wroclaw: [1, 4, 7, 5, 6, 11, 2, 3, 8, 9, 10],"),
    ]
    for a, b in R:
        assert it.count(a) == 1, a
        it = it.replace(a, b)
    wr('itinerary-north.ts', it)


if __name__ == '__main__':
    main()
