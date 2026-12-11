#!/usr/bin/env python3
"""MICHELIN Guide restaurants for the Italy batch 2 cities (read on guide.michelin.com 2026-12-11; distinction from each
restaurant page's structured data and the town Bib Gourmand listing, address and cuisine from the restaurant page).
Only places in the town itself. Viterbo, Aquileia, Ascoli Piceno, Scilla and Bosa have no selected restaurant in town.
Run once."""
import urllib.parse

F = 'src/data/places-it-extra.ts'
M = 'https://www.google.com/maps/search/?api=1&query='
STAR = {3: ('미쉐린 3스타.', 'Three MICHELIN stars.', 'star3'), 1: ('미쉐린 1스타.', 'One MICHELIN star.', 'star1'),
        'b': ('미쉐린 빕 구르망.', 'MICHELIN Bib Gourmand.', 'bib'), 0: ('미쉐린 가이드 선정.', 'Listed in the MICHELIN Guide.', None)}

P = [
    ('alba', 'Piazza Duomo', "Piazza Risorgimento 4, 12051 Alba", 3,
     '대성당 광장 2층의 엔리코 크리파 셰프 레스토랑으로, 랑게 채소밭 재료로 창작 요리를 냅니다.', 'Chef Enrico Crippa’s restaurant above the cathedral square, creative cooking from his own Langhe gardens.', 'Piazza Duomo Alba'),
    ('alba', 'Locanda del Pilone', 'Frazione Madonna di Como 34, 12051 Alba', 1,
     '시내 남쪽 포도밭 언덕 위의 창작 요리 레스토랑.', 'Creative cooking on a vineyard hill south of town.', 'Locanda del Pilone Alba'),
    ('alba', 'Ventuno.1', 'Via Cuneo 8, 12051 Alba', 0,
     '구시가의 피에몬테 요리 식당.', 'Piedmontese cooking in the old town.', 'Ventuno.1 Alba'),
    ('alba', 'Trattoria del Bollito', 'Via Don Giacomo Alberione 3/e, 12051 Alba', 0,
     '피에몬테식 삶은 고기 요리 ‘볼리토 미스토’가 대표인 트라토리아.', 'A trattoria known for Piedmont’s bollito misto of boiled meats.', 'Trattoria del Bollito Alba'),
    ('bassano-del-grappa', "Ca' 7", 'Via Cunizza da Romano 4, 36061 Bassano del Grappa', 0,
     '시내 북쪽의 해산물 레스토랑.', 'A seafood restaurant north of the centre.', "Ca' 7 Bassano del Grappa"),
    ('rimini', 'Abocar Due Cucine', 'Via Carlo Farini 13, 47921 Rimini', 1,
     '아르헨티나와 이탈리아 두 부엌을 섞은 구시가의 창작 요리 레스토랑.', 'Creative cooking that blends Argentine and Italian kitchens, in the old town.', 'Abocar Due Cucine Rimini'),
    ('rimini', 'Osteria de Börg', 'Via Forzieri 12, 47921 Rimini', 'b',
     '티베리우스 다리 건너 산 줄리아노 어부 동네의 로마냐 요리 식당.', 'Romagna cooking in the old fishermen’s quarter of San Giuliano, across the Bridge of Tiberius.', 'Osteria de Börg Rimini'),
    ('rimini', 'Quartopiano', 'Via Chiabrera 34/c, 47924 Rimini', 0,
     '건물 4층의 창작 요리 레스토랑.', 'Creative cooking on the fourth floor.', 'Quartopiano Rimini'),
    ('loreto', 'Andreina', 'Via Brodolini 2, 60025 Loreto', 1,
     '셰프 에리코 레카나티의 현대 요리 레스토랑으로, 숯불 요리로 이름났습니다.', 'Chef Errico Recanati’s modern cooking, famed for its open-fire grill.', 'Ristorante Andreina Loreto'),
    ('l-aquila', 'FØRMA contemporary restaurant', 'Via Fortebraccio 53, 67100 L’Aquila', 0,
     '구시가의 창작 요리 레스토랑.', 'Creative cooking in the old town.', 'FØRMA contemporary restaurant L’Aquila'),
    ('sulmona', 'Clemente', 'Piazza Santa Monica, 67039 Sulmona', 'b',
     '구시가 광장의 아브루초 전통 요리 식당.', 'Traditional Abruzzo cooking on a square in the old town.', 'Ristorante Clemente Sulmona'),
    ('termoli', 'Svevia', 'Via Giudicato Vecchio 24, 86039 Termoli', 0,
     '성벽 마을 안의 지중해 요리 식당.', 'Mediterranean cooking inside the walled old town.', 'Ristorante Svevia Termoli'),
    ('termoli', 'Federico II', 'Via Duomo 30, 86039 Termoli', 0,
     '대성당 근처 구시가의 해산물 식당.', 'Seafood in the old town near the cathedral.', 'Federico II Termoli'),
    ('maratea', 'Taverna Rovita', 'Via Rovita 13, 85046 Maratea', 0,
     '구시가 골목의 바실리카타 요리 식당.', 'Basilicata cooking in a lane of the old village.', 'Taverna Rovita Maratea'),
    ('reggio-calabria', 'La Ristobottega', 'Via Vittorio Veneto 46A, 89121 Reggio Calabria', 0,
     '칼라브리아 재료로 만드는 지역 요리 식당.', 'Calabrian cooking from regional produce.', 'La Ristobottega Reggio Calabria'),
    ('reggio-calabria', "L'A Gourmet L'Accademia", 'Largo Cristoforo Colombo 6, 89125 Reggio Calabria', 0,
     '해안 산책로 옆의 해산물 레스토랑.', 'A seafood restaurant beside the seafront promenade.', "L'A Gourmet L'Accademia Reggio Calabria"),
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
    s = s[:k + 1] + '  // Italy batch 2 cities — MICHELIN Guide (2026-12-11)\n' + lines + s[k + 1:]
    open(F, 'w').write(s)
    print(len(P), 'places')
