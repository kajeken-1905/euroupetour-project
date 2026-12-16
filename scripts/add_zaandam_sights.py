#!/usr/bin/env python3
"""Zaandam h4–h7 (user request, 2026-12-16): the much-photographed stacked green houses by the station and the
town's other sights. Run once from the repo root: PYTHONPATH=scripts python3 scripts/add_zaandam_sights.py

Sources: Inntel Hotels Amsterdam Zaandam by WAM Architecten (Wilfried van Winden), opened 18 March 2010, about 70
Zaan houses in four greens stacked on a concrete core (Dezeen 2010-05-17, ArchDaily); bar of Restaurant Puur Saen
11:00–23:00 (inntelhotels.nl/amsterdamzaandam/restaurant-bars). Zaanstad city hall by Sjoerd Soeters (Soeters Van
Eldonk), part of his Inverdan master plan, eight enlarged Zaan houses (architectureguide.nl, welingelichtekringen.nl).
MonetAtelier: Westzijde 14g, Thursday–Sunday 12:00–16:30, €6, replicas of the 25 paintings Monet made here in 1871
(monetinzaandam.nl). Hembrug Museum: open-air presentation in two former transformer houses on the old state arms and
munitions works (late 19th century–2003), free daily, tours on the first Sunday of April–November; works on the site
(zaansmuseum.nl/hembrug-museum)."""
from add_daytrip_places import rd, wr
from review_hr import S
from sight_order import add_sights

ITEM = [
    (4, S('인텔 호텔 암스테르담 잔담', 'Inntel Hotel Amsterdam Zaandam',
          '잔 지방의 초록 목조 주택 약 70채를 층층이 쌓아 올린 모양의 호텔로, 2010년 문을 연 뒤 잔담역 앞의 사진 명소가 됐습니다. 초록 집들 사이 꼭대기의 파란 집 한 채는 모네가 1871년 잔담에서 그린 ‘파란 집’을 따온 것입니다.',
          'A hotel built to look like about 70 green Zaan wooden houses stacked on top of each other; since opening in 2010 it has been the photo spot by Zaandam station. The one blue house near the top is a nod to Monet’s painting The Blue House, made in Zaandam in 1871.',
          'Inntel Hotels Amsterdam Zaandam Provincialeweg 102', 15, 30, b='no',
          n='건물 밖은 언제든 무료로 볼 수 있습니다. 1층 레스토랑 Puur Saen의 바는 11:00~23:00에 엽니다.|Free to see from outside at any time; the bar of Restaurant Puur Saen on the ground floor opens 11:00–23:00.')),
    (5, S('잔스타드 시청', 'Zaanstad City Hall',
          '잔 지방 전통 가옥 여덟 채를 크게 키워 이어 붙인 듯한 시청 건물로, 건축가 쇠르트 수테르스가 잔담 도심을 새로 짠 ‘인베르단’ 계획의 중심입니다. 인텔 호텔과 같은 거리에 있어 함께 둘러보기 좋습니다.',
          'A city hall that looks like eight giant Zaan houses joined together, the centrepiece of architect Sjoerd Soeters’s Inverdan plan that rebuilt central Zaandam. It stands on the same street as the Inntel hotel.',
          'Stadhuis Zaanstad Stadhuisplein 100 Zaandam', 10, 20, b='no',
          n='건물 밖은 무료로 언제든 볼 수 있습니다. 역에서 걸어서 몇 분입니다.|Free to see from outside at any time; a few minutes’ walk from the station.')),
    (6, S('모네 아틀리에', 'MonetAtelier',
          '1871년 여름 잔담에 머문 모네가 그린 그림 25점의 복제화를 모아 보여 주는 작은 전시관입니다. 모네가 이젤을 세웠던 잔강 서쪽 둑에 있습니다.',
          'A small gallery with replicas of all 25 paintings Monet made during his summer in Zaandam in 1871, on the west bank of the Zaan where he set up his easel.',
          'MonetAtelier Westzijde 14g Zaandam', 30, 45, c='mon,tue,wed', s='https://monetinzaandam.nl/',
          t='https://www.monetinzaandam.nl/tickets', k='2026-12',
          n='목~일 12:00~16:30에 열고 입장료는 6유로입니다. 12월 25·26·31일과 1월 1일은 쉽니다.|Open Thursday–Sunday 12:00–16:30; €6. Closed 25, 26 and 31 December and 1 January.')),
    (7, S('헴브뤼흐 지구', 'Hembrug site',
          '19세기 말부터 2003년까지 국가 무기·탄약 공장이 있던 숲속의 공장 지대로, 지금은 공방과 전시, 1918년 실험실 건물의 레스토랑이 들어선 창작 공간입니다. 옛 변전소 두 채에 공장 역사를 보여 주는 헴브뤼흐 박물관이 있습니다.',
          'The wooded grounds of the state arms and munitions works, in use from the late 19th century until 2003, now a creative quarter of workshops, exhibitions and a restaurant in a 1918 laboratory. The Hembrug Museum tells the factory’s story in two former transformer houses.',
          'Hembrug Museum Kanonnenloods 14 Zaandam', 45, 90, b='no', s='https://zaansmuseum.nl/hembrug-museum/',
          n='박물관은 야외 전시라 매일 무료로 볼 수 있습니다. 4~11월 첫째 일요일에 유료 가이드 투어가 있고, 지금 지구 안에 공사가 있어 길이 바뀔 수 있습니다.|The museum is an open-air display, free to see daily. Paid guided tours run on the first Sunday of April–November; works on the site may change the paths.')),
]


def main():
    c = rd('cities.ts')
    c = add_sights(c, 'zaandam', ITEM, 'visit-benelux.ts')
    wr('cities.ts', c)
    it = rd('itinerary-central.ts')
    a = "  zaandam: { days: [['', 3, 2, 1]] },"
    assert it.count(a) == 1
    wr('itinerary-central.ts', it.replace(a, "  zaandam: { days: [['잔담 시내|Zaandam centre', 4, 5, 3, 6, 7], ['잔세스칸스|Zaanse Schans', 1, 2]] },"))


if __name__ == '__main__':
    main()
