#!/usr/bin/env python3
"""Morocco 2nd pass (2026-12-03, user approved): +16 sights in Marrakech, Fez, Rabat, Casablanca, Tangier and Essaouira.
Facts from Wikipedia en (El Badi Palace commissioned by Ahmad al-Mansur 1578, ruined after 1603, Kutubiyya minbar shown
there; Dar Si Said built 1894–1900 by vizier Si Sa'id ibn Musa, National Museum of Weaving and Carpets since 2018; Mellah
of Marrakesh created 1558 by Abdallah al-Ghalib outside El Badi, second oldest in Morocco; Menara Gardens c. 1157 by Abd
al-Mu'min, UNESCO 1985, basin and 19th-c. pavilion against the High Atlas; YSL Museum opened 2017 next to Majorelle;
Dar Batha palace of Hassan I finished under Abdelaziz, museum 1915, 6,500+ objects, Al Batha Museum of Islamic Arts
since 2025 renovation; Funduq al-Najjarin caravanserai, Nejjarine Museum of Wooden Arts & Crafts; Marinid Tombs 14th c.,
lookout over Fes el-Bali; Salé opposite Rabat on the Bou Regreg, 17th-c. pirate republic, Marinid monuments, Great Mosque
1196 third-largest in Morocco; St Peter's Cathedral Art Deco 1919–1921 (Laforgue), towers 1930s, seat of the Archdiocese;
Museum of History and Civilizations open since 1932, bust of Juba II; Casablanca Cathedral (Sacré-Cœur) 1930 by Paul
Tournon, Art Deco, cultural centre since 1956, never a bishop's seat; Museum of Moroccan Judaism est. 1997, first in the
Arab world, 1948 orphanage building; St Andrew's Church Tangier consecrated 1905, Moorish style, minaret-shaped tower,
Matisse 1913; Essaouira mellah with old synagogues, Bayt Dakira Jewish heritage house with the Simon Attias Synagogue,
visited by Mohammed VI on 15 Jan 2020). Run once."""
from add_daytrip_places import rd, wr
from sight_order import add_sights, reorder
from review_sk import S

VF = 'visit-iberia.ts'
DAY = ('근교 당일치기', 'Day trip')
TIX = '유료입니다.|Ticketed.'
MOSQUE = '모로코의 모스크는 대부분 무슬림만 안에 들어갈 수 있어 밖에서 봅니다.|Most mosques in Morocco are open to Muslims only, so non-Muslims view them from outside.'
ADD = {
 'marrakech': [
  (9, S('엘 바디 궁전', 'El Badi Palace', '사디 왕조의 술탄 아흐마드 알만수르가 1578년 즉위 직후 짓기 시작한 궁전으로, 이탈리아에서 말리까지 여러 나라의 재료로 꾸며 권력과 부를 과시했습니다. 1603년 그가 죽은 뒤 버려져 폐허가 되었고, 지금은 쿠투비아 모스크의 민바르(설교단)를 전시합니다.', 'Begun by the Saadian sultan Ahmad al-Mansur months after his accession in 1578 and decorated with materials from Italy to Mali to show off his wealth; neglected after his death in 1603 and now a ruin, it displays the minbar of the Kutubiyya Mosque.', 'El Badi Palace Marrakech', 60, 90, n=TIX)),
  (10, S('다르 시 사이드(국립 직물·카펫 박물관)', 'Dar Si Said (National Museum of Weaving and Carpets)', '1894~1900년 재상 시 사이드 이븐 무사가 지은 저택으로, 1930년대부터 박물관이 되었고 2018년 국립 직물·카펫 박물관으로 다시 문을 열었습니다.', 'A mansion built in 1894–1900 by the vizier Si Sa’id ibn Musa, a museum since the 1930s and reopened in 2018 as the National Museum of Weaving and Carpets.', 'Dar Si Said Museum', 45, 60, n=TIX)),
  (11, S('멜라(옛 유대인 지구)', 'Mellah (old Jewish quarter)', '1558년 사디 왕조 술탄 압달라 알갈리브의 명으로 엘 바디 궁전 성벽 바깥에 만든 유대인 지구로, 모로코에서 두 번째로 오래된 멜라입니다.', 'The Jewish quarter created in 1558 by decree of the Saadian sultan Abdallah al-Ghalib outside the walls of El Badi Palace — the second-oldest mellah in Morocco.', 'Mellah Marrakech', 45, 60, b='no')),
  (12, S('메나라 정원', 'Menara Gardens', '1157년 무렵 알모하드 왕조의 압드 알무민이 만든 정원 겸 과수원으로, 1985년 마라케시 메디나와 함께 세계유산이 되었습니다. 큰 저수지와 19세기 정자 뒤로 아틀라스산맥이 보이는 풍경이 마라케시의 상징입니다.', 'A garden and orchard laid out around 1157 by the Almohad ruler Abd al-Mu’min and listed as World Heritage with the medina in 1985; its great basin and 19th-century pavilion framed by the High Atlas are an emblem of Marrakech.', 'Menara Gardens Marrakech', 45, 60, b='no')),
  (13, S('이브 생로랑 박물관', 'Yves Saint Laurent Museum', '디자이너 이브 생로랑의 작품을 보여 주는 박물관으로, 2017년 마조렐 정원 옆에 문을 열었습니다. 생로랑은 모로코의 색과 형태에서 많은 영감을 받았습니다.', 'A museum of the designer Yves Saint Laurent’s work, opened in 2017 beside the Majorelle Garden; he drew much of his colour and form from Morocco.', 'Musée Yves Saint Laurent Marrakech', 60, 90, n=TIX)),
 ],
 'fez': [
  (9, S('바타 박물관(다르 바타)', 'Al Batha Museum (Dar Batha)', '술탄 하산 1세가 짓기 시작해 압델아지즈 때 마친 왕궁으로, 1915년 공예 박물관이 되었습니다. 6,500점이 넘는 소장품을 갖추었고, 2025년 보수를 마친 뒤 ‘바타 이슬람 미술관’이 되었습니다.', 'A royal palace begun by Sultan Hassan I and finished under Abdelaziz, turned into a museum of arts and crafts in 1915; with over 6,500 objects, it reopened after renovation in 2025 as the Al Batha Museum of Islamic Arts.', 'Musée Al Batha Fès', 60, 90, n=TIX)),
  (10, S('네자린 목공 박물관(푼두크 알나자린)', 'Nejjarine Museum (Funduq al-Najjarin)', '메디나 한가운데 네자린 광장의 옛 대상 숙소(푼두크)로, 지금은 목공예 박물관입니다. 광장의 장식 샘과 함께 페스에서 손꼽히는 건축물입니다.', 'A historic caravanserai on Nejjarine Square in the heart of the medina, now a museum of woodwork; with the ornate fountain beside it, one of the finest ensembles in Fez.', 'Nejjarine Museum Fes', 45, 60, n=TIX)),
  (11, S('마리니드 왕릉', 'Marinid Tombs', '페스 엘 발리 북쪽 언덕의 14세기 마리니드 왕조 묘역 폐허로, 옛 도시 전체가 내려다보이는 전망대로 인기입니다.', 'The ruined 14th-century royal tombs of the Marinid dynasty on the hill north of Fes el-Bali, a popular lookout over the whole old city.', 'Marinid Tombs Fes', 30, 45, b='no')),
 ],
 'rabat': [
  (6, S('살레 메디나', 'Salé medina', '부레그레그강 건너 라바트 맞은편의 옛 도시로, 17세기엔 독립 해적 공화국이었습니다. 마리니드 시대 건축이 많이 남았고, 1196년 다시 지은 대모스크는 모로코에서 세 번째로 큽니다.', 'The old town across the Bou Regreg from Rabat, a pirate republic in the 17th century, rich in Marinid monuments; its Great Mosque, rebuilt in 1196, is the third-largest in Morocco.', 'Medina of Salé', 60, 120, b='no', n=MOSQUE)),
  (7, S('생피에르 대성당', 'St Peter’s Cathedral', '1919~1921년 아드리앵 라포르그가 지은 아르데코 성당으로, 두 탑은 1930년대에 더했습니다. 라바트 대교구의 주교좌 성당이며 지금도 매일 미사를 드립니다.', 'An Art Deco cathedral built in 1919–1921 by Adrien Laforgue, its two towers added in the 1930s; seat of the Archdiocese of Rabat, with Mass celebrated daily.', 'Cathédrale Saint-Pierre de Rabat', 15, 20, b='no', n='미사 시간에는 관람을 삼가세요.|Avoid visiting during Mass.')),
  (8, S('역사·문명 박물관', 'Museum of History and Civilizations', '1932년부터 문을 연 국립 고고학 박물관으로, 모로코에서 나온 유물을 가장 많이 소장하고 있습니다. 베르베르 왕 유바 2세의 흉상이 대표 소장품입니다.', 'The national archaeological museum, open since 1932, holding the largest collection of finds from Morocco; its best-known piece is a bust of the Amazigh king Juba II.', 'Musée de l’Histoire et des Civilisations Rabat', 60, 90, n=TIX)),
 ],
 'casablanca': [
  (6, S('사크레쾨르 성당', 'Sacré-Cœur Cathedral', '1930년 폴 투르농이 설계한 아르데코 성당으로, 1956년 독립 뒤 예배를 멈추고 전시가 열리는 문화 공간이 되었습니다. 주교좌였던 적은 없지만 흔히 대성당이라 부릅니다.', 'An Art Deco church designed by Paul Tournon in 1930; it ceased worship after independence in 1956 and became a cultural venue for exhibitions. Never a bishop’s seat, it is still called the cathedral.', 'Cathédrale du Sacré-Cœur Casablanca', 20, 30, b='no')),
  (7, S('모로코 유대 박물관', 'Museum of Moroccan Judaism', '1997년 아랍 세계에서 처음으로 문을 연 유대교 박물관으로, 1948년 유대인 고아원이던 건물에 있습니다. 회화·사진·의례 용품·의상·보석과 모로코 회당을 재현한 공간을 보여 줍니다.', 'Founded in 1997 as the first museum of Judaism in the Arab world, in a building that was a Jewish orphanage from 1948; paintings, photographs, ritual objects, costumes, jewellery and reconstructed Moroccan synagogues.', 'Musée du Judaïsme Marocain Casablanca', 45, 60, n=TIX)),
 ],
 'tangier': [
  (6, S('세인트 앤드루 교회', 'St Andrew’s Church', '술탄 하산 1세가 영국인 공동체에 내준 땅에 세워 1905년 축성한 성공회 교회로, 무어 양식으로 꾸몄고 종탑이 첨탑(미나레트) 모양입니다. 마티스가 1913년 이 교회를 그렸습니다.', 'An Anglican church on land given to the British community by Sultan Hassan I, consecrated in 1905; built in Moorish style with a minaret-shaped tower, and painted by Matisse in 1913.', 'St Andrew’s Church Tangier', 20, 30, b='no')),
 ],
 'essaouira': [
  (6, S('멜라와 바이트 다키라(기억의 집)', 'Mellah & Bayt Dakira (House of Memory)', '옛 회당이 여럿 남은 유대인 지구로, 안쪽의 바이트 다키라는 시몬 아티아스 회당을 포함한 유대 유산관입니다. 무슬림과 유대인의 공존을 보여 주며, 2020년 1월 15일 국왕 모하메드 6세가 찾았습니다.', 'The Jewish quarter, with many old synagogues; inside it, Bayt Dakira is a Jewish heritage house including the Simon Attias Synagogue, telling of Muslim–Jewish coexistence — visited by King Mohammed VI on 15 January 2020.', 'Bayt Dakira Essaouira', 45, 60)),
 ],
}

ORDER = {
    'marrakech': ([1, 2, 6, 5, 3, 10, 7, 9, 11, 4, 13, 12], [8]),
    'fez': ([5, 9, 1, 4, 10, 6, 3, 2, 7, 11], [8]),
    'rabat': ([1, 7, 5, 8, 3, 2, 4, 6], []),
    'casablanca': ([1, 4, 7, 2, 3, 6, 5], []),
    'tangier': ([1, 2, 6, 4, 3], [5]),
    'essaouira': ([1, 2, 3, 6, 4], [5]),
}

IT = [
    ("  marrakech: { days: [['', 2, 1, 6, 5, 3, 7, 4]], trips: [['아틀라스산맥|Atlas Mountains', 8]] },",
     "  marrakech: { days: [['마조렐과 메디나 북쪽|Majorelle & the northern medina', 4, 13, 5, 6, 1], ['카스바와 궁전|Kasbah & palaces', 2, 7, 9, 11, 3, 10, 12]], trips: [['아틀라스산맥|Atlas Mountains', 8]] },"),
    ("  essaouira: { days: [['', 3, 1, 2, 4]], trips: [['아르간 협동조합|Argan cooperative', 5]] },",
     "  essaouira: { days: [['', 3, 6, 1, 2, 4]], trips: [['아르간 협동조합|Argan cooperative', 5]] },"),
    ("  fez: { days: [['', 5, 1, 4, 6, 3, 2, 7]], trips: [['볼루빌리스와 메크네스|Volubilis & Meknes', 8]] },",
     "  fez: { days: [['메디나와 마드라사|Medina & madrasas', 5, 9, 4, 1, 10, 6, 3], ['가죽 염색장과 왕궁|Tanneries & royal palace', 2, 7, 11]], trips: [['볼루빌리스와 메크네스|Volubilis & Meknes', 8]] },"),
    ("  tangier: { days: [['', 2, 1, 4, 3]], trips: [['헤라클레스 동굴|Caves of Hercules', 5]] },",
     "  tangier: { days: [['', 2, 6, 1, 4, 3]], trips: [['헤라클레스 동굴|Caves of Hercules', 5]] },"),
    ("  rabat: [1, 3, 4, 2, 5],",
     "  rabat: { days: [['신시가와 셸라|New town & Chellah', 1, 7, 5, 8, 3], ['우다이아와 살레|Oudaya & Salé', 2, 4, 6]] },"),
    ("  casablanca: [1, 4, 3, 5, 2],", "  casablanca: [1, 4, 7, 2, 3, 6, 5],"),
]


def main():
    c = rd('cities.ts')
    for cid, items in ADD.items():
        c = add_sights(c, cid, items, VF)
    for cid, (main_, day) in ORDER.items():
        c = reorder(c, cid, [(n, DAY if n in day else None) for n in main_ + day])
    wr('cities.ts', c)
    it = rd('itinerary-iberia.ts')
    for a, b in IT:
        assert it.count(a) == 1, a
        it = it.replace(a, b)
    wr('itinerary-iberia.ts', it)


if __name__ == '__main__':
    main()
