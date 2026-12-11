#!/usr/bin/env python3
"""MICHELIN Guide restaurants for the Italy batch 1 cities (read on guide.michelin.com 2026-12-11; stars from the town
listing pages, addresses and cuisine from each restaurant page). Only places in the town itself, plus starred estates
inside the same comune (Montalcino). Bagnoregio, Pienza and Erice have no selected restaurant in town. Run once."""
import urllib.parse

F = 'src/data/places-it-extra.ts'
M = 'https://www.google.com/maps/search/?api=1&query='
STAR = {1: ('미쉐린 1스타.', 'One MICHELIN star.', 'star1'), 2: ('미쉐린 2스타.', 'Two MICHELIN stars.', 'star2'), 0: ('미쉐린 가이드 선정.', 'Listed in the MICHELIN Guide.', None)}

P = [
    ('tivoli', 'Al Madrigale | Nuova Cucina Rurale', 'Via Ponte Gregoriano 1, 00019 Tivoli', 1,
     '중세 저택 안 우아한 식당에서 라치오 시골 재료로 현대 요리를 냅니다.', 'Modern cooking from Lazio country produce in an elegant room inside a medieval palazzo.', 'Al Madrigale Tivoli'),
    ('tivoli', 'NUH Osteria Contemporanea', 'Via della Missione 56/58, 00019 Tivoli', 0,
     '구시가의 젊은 셰프가 라치오 전통 요리를 현대적으로 풀어냅니다.', 'A young chef in the old town reworking Lazio traditions.', 'NUH Osteria Contemporanea Tivoli'),
    ('tivoli', 'Li Somari', 'Piazza Rivarola 21, 00019 Tivoli', 0,
     '구시가 입구 광장의 라치오 전통 요리 식당.', 'Traditional Lazio cooking on the square at the entrance to the old town.', 'Li Somari Tivoli'),
    ('tivoli', 'Sibilla', 'Via della Sibilla 50, 00019 Tivoli', 0,
     '베스타 신전 옆 협곡 위의 오래된 가족 식당.', 'A long-established family restaurant beside the Temple of Vesta, above the gorge.', 'Ristorante Sibilla Tivoli'),
    ('bellagio', 'Mistral', 'Via Teresio Olivelli 1, 22021 Bellagio', 0,
     '곶 끝 그랜드 호텔 빌라 세르벨로니의 호숫가 현대 요리 레스토랑.', 'Modern cooking by the lake at the Grand Hotel Villa Serbelloni, at the tip of the promontory.', 'Ristorante Mistral Bellagio'),
    ('riva-del-garda', 'Al Volt', 'Via Fiume 73, 38066 Riva del Garda', 0,
     '구시가 골목 안의 정통 지역 요리 식당.', 'Classic regional cooking in a lane of the old town.', 'Ristorante Al Volt Riva del Garda'),
    ('udine', "Vitello d'Oro", 'Via Erasmo Valvason 4, 33100 Udine', 0,
     '구시가 한가운데의 오래된 식당으로, 해산물과 프리울리 요리를 냅니다.', 'A long-established restaurant in the old town serving seafood and Friulian dishes.', "Vitello d'Oro Udine"),
    ('udine', 'Hostaria alla Tavernetta', 'Via Artico di Prampero 2, 33100 Udine', 0,
     '가족이 꾸리는 아늑한 프리울리 전통 요리 식당.', 'A warm, family-run restaurant of traditional Friulian cooking.', 'Hostaria alla Tavernetta Udine'),
    ('volterra', 'Enoteca Del Duca', 'Via di Castello 2, 56048 Volterra', 0,
     '구시가 중심의 토스카나 요리 식당 겸 와인 바.', 'Tuscan cooking and a wine cellar in the old town.', 'Enoteca Del Duca Volterra'),
    ('montalcino', 'Taverna del Grappolo Blu', 'Scale di via Moglio 1, 53024 Montalcino', 0,
     '마을 한가운데 계단 골목의 소박한 토스카나 요리 식당.', 'A rustic Tuscan tavern on a stepped lane in the heart of the village.', 'Taverna del Grappolo Blu Montalcino'),
    ('montalcino', 'Boccon DiVino', 'Via Traversa dei Monti 201, 53024 Montalcino', 0,
     '마을 끝 농가를 고친 식당으로, 테라스에서 발도르차가 보입니다.', 'A restored farmhouse at the edge of town, its terrace looking over the Val d’Orcia.', 'Boccon DiVino Montalcino'),
    ('montalcino', 'Campo del Drago', 'Località Castiglion del Bosco, 53024 Montalcino', 2,
     '포도밭 사이 카스틸리온 델 보스코 영지의 레스토랑. 마을에서 차로 약 30분입니다.', 'The restaurant of the Castiglion del Bosco estate among the vineyards, about 30 min by car from the village.', 'Campo del Drago Castiglion del Bosco'),
    ('montalcino', 'La Sala dei Grappoli', 'Castello di Poggio alle Mura, 53024 Montalcino', 1,
     '반피 와이너리의 포조 알레 무라 성 안 레스토랑. 마을에서 차로 약 25분입니다.', 'Inside the Castello di Poggio alle Mura of the Banfi winery, about 25 min by car from the village.', 'La Sala dei Grappoli Castello Banfi'),
    ('caserta', 'Sunrise Restaurant', 'Corso Trieste 112, 81100 Caserta', 0,
     '시내 중심의 해산물과 현대 이탈리아 요리 레스토랑.', 'Seafood and contemporary Italian cooking in the town centre.', 'Sunrise Restaurant Caserta'),
    ('caserta', 'Le Colonne', 'Viale Giulio Douhet 7/9, 81100 Caserta', 0,
     '왕궁 근처 대리석 기둥 식당의 캄파니아 요리.', 'Campanian cooking in a marble-columned dining room near the palace.', 'Le Colonne Caserta'),
    ('caserta', 'Antica Locanda', 'Piazza della Seta, 81100 San Leucio, Caserta', 0,
     '산 레우초 비단 마을 광장의 트라토리아식 식당.', 'A trattoria-style restaurant on the square of the San Leucio silk village.', 'Antica Locanda San Leucio'),
    ('paestum', 'Osteria Arbustico', 'Via Porta Sirena, 84047 Paestum', 1,
     '고고학 공원 성문 바로 옆의 현대 캄파니아 요리.', 'Modern Campanian cooking right beside a gate of the archaeological park.', 'Osteria Arbustico Paestum'),
    ('paestum', 'Tre Olivi', 'Via Poseidonia 41, 84047 Paestum', 1,
     '사보이 호텔 안의 창의적인 칠렌토 요리 레스토랑.', 'Creative Cilento cooking at the Savoy Hotel.', 'Tre Olivi Paestum'),
    ('paestum', 'Le Trabe', 'Via Capo di Fiume 4, 84047 Paestum', 1,
     '샘물이 흐르는 카포디피우메 영지의 옛 방앗간 레스토랑.', 'In an old mill on the spring-fed Capodifiume estate.', 'Le Trabe Paestum'),
    ('paestum', 'Da Nonna Sceppa', 'Via Laura 45, 84047 Paestum', 0,
     '1960년대 할머니 주세파가 연 캄파니아 전통 요리 식당.', 'A traditional Campanian inn founded in the 1960s by Grandma Giuseppa.', 'Da Nonna Sceppa Paestum'),
    ('otranto', 'Retrogusto', 'Via Tenente Eula 7, 73028 Otranto', 0,
     '구시가에서 조금 떨어진 현대 풀리아 요리 식당.', 'Modern Apulian cooking a little back from the old town.', 'Retrogusto Otranto'),
    ('noto', 'Crocifisso', 'Via Principe Umberto 46, 96017 Noto', 1,
     '위 동네 크로치피소 성당 근처의 현대 시칠리아 요리.', 'Contemporary Sicilian cooking in the upper town near the Crocifisso church.', 'Ristorante Crocifisso Noto'),
    ('modica', 'Dabbanna', 'Piazza Principe di Napoli 8/9, 97015 Modica', 0,
     '1971년 할아버지의 통닭집에서 시작한 시칠리아 요리 식당.', 'Sicilian cooking that began as grandfather Carmelo’s rotisserie in 1971.', 'Dabbanna Modica'),
    ('modica', 'Radici', 'Via Grimaldi 55, 97015 Modica', 0,
     '셰프 아쿠르시오 크라파로의 소박한 시칠리아 전통 요리 식당.', 'Chef Accursio Craparo’s simple restaurant of traditional Sicilian dishes.', 'Radici Modica'),
    ('modica', 'Fattoria delle Torri', 'Vico Napolitano 14, 97015 Modica', 0,
     '구시가의 테라스 정원에서 내는 현대 시칠리아 요리.', 'Modern Sicilian cooking with a garden terrace in the old town.', 'Fattoria delle Torri Modica'),
]

if __name__ == '__main__':
    s = open(F).read()
    n = {}
    lines = ''
    for city, name, addr, star, dko, den, q in P:
        n[city] = n.get(city, 0) + 1
        sko, sen, mic = STAR[star]
        opt = ("{ michelin: '%s', " % mic if mic else '{ ') + "mapsUrl: '%s' }" % (M + urllib.parse.quote(q))
        esc = lambda x: x.replace("'", "\\'")
        lines += f"  place('{city}-fine_dining-{n[city]}', '{city}', 'fine_dining', '{esc(name)}', '{esc(addr)}', '{esc(dko)} {sko}', '{esc(den)} {sen}', {opt}),\n"
    k = s.rindex('\n]')
    s = s[:k + 1] + '  // Italy batch 1 cities — MICHELIN Guide (2026-12-11)\n' + lines + s[k + 1:]
    open(F, 'w').write(s)
    print(len(P), 'places')
