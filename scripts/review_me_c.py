#!/usr/bin/env python3
"""Montenegro 2nd pass (2026-12-03, user approved): +4 sights in existing cities.
Facts from Wikipedia (en Doclea (Illyria), Šas, Osanna of Cattaro; hr Ozana Kotorska; sr Владин дом на Цетињу).
Drive times by OSRM. Run once."""
from add_daytrip_places import rd, wr
from sight_order import add_sights, reorder
from review_sk import S
from review_se_c import groups_of, ins

VF = 'visit-balkan.ts'
ADD = {
 'kotor': [
  (9, S('성 마리아 성당(콜레지아타)', 'St Mary’s Collegiate Church', '구시가의 가톨릭 성당으로, 코토르의 복녀 오잔나의 유해를 1807년부터 모시고 있습니다. 오잔나는 15~16세기 성당 곁 작은 방에 스스로 갇혀 기도하며 산 은수자입니다.', 'An old-town Catholic church that has kept the relics of Blessed Osanna of Kotor since 1807 — a recluse who spent her life walled in a tiny cell beside a church in the 15th–16th centuries.', 'Crkva Svete Marije Kotor', 10, 20,
        n='예배 시간에는 조용히 둘러보세요.|Keep quiet during services.')),
 ],
 'cetinje': [
  (7, S('블라딘 돔(국립 박물관)', 'Government House (National Museum)', '이탈리아 건축가 코라디니가 설계해 1910년 몬테네그로 왕국 선포 때 문을 연 옛 정부 청사로, 지금은 몬테네그로 국립 박물관의 역사·미술관이 들어 있습니다.', 'The former government building designed by the Italian architect Corradini and opened in 1910 when the Kingdom of Montenegro was proclaimed; today it houses the History and Art Museums of the National Museum of Montenegro.', 'Vladin dom Cetinje', 60, 90,
        s='https://mnmuseum.org/', n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on the official site.')),
 ],
 'podgorica': [
  (10, S('독레아(두클랴) 유적', 'Doclea (Duklja) ruins', '포드고리차 북쪽의 일리리아·로마 도시 유적으로, 클라우디우스 황제 때 자치시가 되었고 297년 뒤에는 로마 속주 프라이발리타나의 수도였습니다.', 'The ruins of an Illyrian and Roman city just north of Podgorica; it became a municipium under Emperor Claudius and, after 297, the capital of the Roman province of Praevalitana.', 'Doclea Podgorica', 60, 90,
        n='포드고리차 시내에서 차로 약 10분입니다. 그늘이 거의 없으니 여름엔 아침에 가세요.|About 10 min by car from central Podgorica. There is little shade, so go in the morning in summer.')),
 ],
 'ulcinj': [
  (7, S('스바치 유적', 'Svač ruins', '샤스 호수 위 언덕의 중세 도시 유적으로, 1242년 몽골군에게 파괴되었습니다. ‘1년의 날 수만큼 교회가 있었다’는 전설이 전하며 로마네스크 대성당 터가 남아 있습니다.', 'The ruins of a medieval town on a hill above Lake Šas, destroyed by the Mongols in 1242. Legend says it once had as many churches as there are days in the year; the remains of its Romanesque cathedral still stand.', 'Svač Šas Ulcinj', 60, 90,
        n='울치니에서 차로 약 30분입니다. 언덕길을 걸어 올라가니 편한 신발을 신으세요.|About 30 min by car from Ulcinj; wear good shoes for the walk up the hill.')),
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
    c = place(c, 'kotor', [(2, [(9, None)])])
    c = place(c, 'cetinje', [(2, [(7, None)])])
    c = place(c, 'podgorica', [(7, [(10, None)])])
    c = place(c, 'ulcinj', [(6, [(7, None)])])
    wr('cities.ts', c)
    it = rd('itinerary-south.ts')
    R = [
     ("  kotor: { days: [['', 1, 2, 8, 7, 5, 3]]", "  kotor: { days: [['', 1, 2, 9, 8, 7, 5, 3]]"),
     ("  cetinje: { days: [['', 1, 2, 3, 4]]", "  cetinje: { days: [['', 1, 2, 7, 3, 4]]"),
     ("['오스트로그 수도원|Ostrog Monastery', 9]] },", "['오스트로그 수도원|Ostrog Monastery', 9], ['독레아 유적|Doclea ruins', 10]] },"),
     ("trips: [['아다 보야나|Ada Bojana', 6]] },", "trips: [['아다 보야나|Ada Bojana', 6], ['스바치 유적|Svač ruins', 7]] },"),
    ]
    for a, b in R:
        assert it.count(a) == 1, a
        it = it.replace(a, b)
    wr('itinerary-south.ts', it)


if __name__ == '__main__':
    main()
