"""Portugal Google Maps check (2026-12-25~). Part 1: all 298 sights and the first 102 shops (Lisbon to Braga cafes).
Links that opened a list or "찾을 수 없음" now open one place; squares and streets go to the building on them (Tomar town
hall, Elvas old cathedral, São Pedro church by Óbidos' Rua Direita, the Largo de Camões fountain), Porto's Foz to the
Felgueiras lighthouse, Sado dolphin trips to the Fontainhas dock. Kept: '임시 휴업'.
Removed: 4 shops Google marks '폐업함'. Casa Piriquita's address is now the original shop's.
Still open: lisbon-bakery-3 (no Rua Garrett 23 shop on Google), faro-fine_dining-1 (B-Heaven at the same address).
Part 2 (2026-12-26): the other 145 shops: 5 links fixed, Café Inglês in Silves removed (closed 3 Dec 2026, Portugal
Resident). Re-running is safe.
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_pt_2026_12.py"""
import re

from fix_maps_it_b1_2026_12 import url

BAT = ('Mosteiro da Batalha', '0xd227545c8a9b7b9:0x56110d7fa73d1de9')
S = {
    'lisbon-h10': ('Ascensor da Bica', '0xd19350049f7aaa7:0x237bc8669019b9cb'),
    'lisbon-h38': ('Mosteiro de São Vicente de Fora', '0xd1933c5dc7a6049:0x18b50cd3120e1d4a'),
    'porto-h25': ('Cruzeiro das 6 Pontes Porto', '0xd2464e0f499d449:0xa5ecfdf1d6c3647c'),
    'porto-h22': ('Farol de Felgueiras Porto', '0xd246f9977f0ed3d:0x24453ceb9735fa6e'),
    'porto-h5': ('Sandeman Porto', '0xd24659226d05fdf:0x6c321e68aba8122f'),
    'porto-h3': ('Torre dos Clérigos', '0xd2464e251ced649:0x425ec51327127c21'),
    'sintra-h3': ('Castelo dos Mouros', '0xd1edac752cb070d:0x24f7fbfe228323e0'),
    'ericeira-h3': ("Praia de Ribeira d'Ilhas", '0xd1f26fb9709fc35:0xbfd8b5afa164d301'),
    'faro-h1': ('Cidade Velha Faro', '0xd0552c1af87295b:0xa49f3cdc9338eb82'),
    'tavira-h1': ('Ponte Antiga Tavira', '0xd100300372bd7cb:0x931985b476677dce'),
    'coimbra-h7': ('Sé Nova de Coimbra', '0xd22f90bdff1fe3b:0xc8afd5fd9f8c3afe'),
    'coimbra-h5': ('Parque Verde do Mondego Coimbra', '0xd22f9a6b192f779:0x27f1a80c51fccf60'),
    'coimbra-h9': ('Ruínas de Conímbriga', '0xd2258a2a98bf6dd:0x3f88cddb934e2ff7'),
    'manteigas-h3': ('Poço do Inferno', '0xd3d20b6ec018993:0x18c5a8e8348f8008'),
    'almeida-h1': ('Castelo de Almeida', '0xd3c42c44ae76ffb:0xf80a26aad27ae239'),
    'funchal-h4': ('Sé do Funchal', '0xc6060088ea171a1:0xe3c8c6a9a8225e28'),
    'funchal-h6': ('Carreiros do Monte', '0xc60607b62a28543:0xa9e84d42378148e6'),
    'funchal-h8': ('Levada das 25 Fontes PR6', '0xc6050465778062d:0x32a0b548f1b21c1e'),
    'porto-moniz-h1': ('Piscinas Naturais Porto Moniz', '0xc6049366d780f27:0x653564cc8337f97c'),
    'porto-moniz-h2': ('Praia do Porto do Seixal', '0xc604f91f5db1a67:0xbe7b15c672cf9eab'),
    'porto-moniz-h3': ('Fanal Madeira', '0xc604f7ccd2ae709:0xde2c874bc5ee61f0'),
    'angra-do-heroismo-h2': ('Miradouro do Pico das Cruzinhas Monte Brasil', '0xb467efc1a8acdf3:0x4da06a59f8ad80ac'),
    'horta-h4': ('Caldeira do Faial', '0xb380a4a6e1131f3:0x19c767bca0210d03'),
    'lagos-h3': ('Lagos City Walls and Towers', '0xd1b310e1c3a9add:0x89622be58cd3cc30'),
    'cascais-h1': ('Praia da Ribeira Cascais', '0xd1ec42ddb607957:0x69eca96ee22bb8a'),
    'setubal-h2': ('Doca de Recreio das Fontainhas Setúbal', '0xd19430148478ed7:0x270adcadacdb40df'),
    'setubal-h5': ('Casa Museu José Maria da Fonseca', '0xd194f7e5a4e7539:0x290d0597600c683'),
    'aveiro-h6': ('Estação de Aveiro', '0xd23980da77f7b7b:0x226bbc7101d729b5'),
    'aveiro-h2': ('Moliceiros Pier Aveiro', '0xd2398039edd8d93:0x97be4470a51d655e'),
    'aveiro-h4': ('Praia da Costa Nova', '0xd23be060973d6b7:0xab188da2a58196b6'),
    'viseu-h3': ('Praça da República Viseu', '0xd23364d630804bd:0xcdfe6f7076342ae8'),
    'viseu-h4': ('Solar do Vinho do Dão', '0xd233700159724e7:0x64835a86245a6929'),
    'fatima-h5': ('Museu do Santuário de Fátima', '0xd189dc640314e57:0xe5bba4c2dea04abc'),
    'fatima-h6': BAT,
    'alcobaca-h2': BAT,
    'tomar-h5': ('Câmara Municipal de Tomar', '0xd18652314322db3:0x95099ac507b9bd41'),
    'evora-h6': ('Quinta de Valbom Cartuxa', '0xd19e502f10d7f13:0xa28f057e0f7ab0d3'),
    'elvas-h1': ('Aqueduto da Amoreira Elvas', '0xd171c7169866be3:0x64c95421a1263d0e'),
    'elvas-h3': ('Igreja de Nossa Senhora da Assunção Elvas', '0xd171c6f3c6d37a3:0x28ef4d25b642330b'),
    'obidos-h4': ('Igreja de São Pedro Óbidos', '0xd18b4902c3d8191:0x43fb537bd9f9a2df'),
    'obidos-h2': ('Muralha de Óbidos', '0xd18b50025761abf:0xec067fbb6d1852a'),
    'braga-h2': ('Sé de Braga', '0xd24fee794ea5567:0x88464e952d6ead51'),
    'viana-do-castelo-h1': ('Santuário de Santa Luzia Viana do Castelo', '0xd25b7d5989a15bd:0x90b10612ff8a008'),
    'ponte-de-lima-h2': ('Chafariz do Largo de Camões', '0xd25a5ef94e2eeb7:0xbc1005acbc1e31ac'),
    'valenca-h4': ('Ecopista do Rio Minho Valença', '0xd259a7e956c2faf:0x4112d9f132324a0c'),
    'nazare-h4': ('Ascensor da Nazaré', '0xd18a9b93284c6ab:0x98b957c3ec7af3d3'),
    'nazare-h2': ('Miradouro do Suberco Nazaré', '0xd18a9c83766379d:0x7d9daa45db5b1b5b'),
    'peso-da-regua-h5': ('Estação de Pinhão', '0xd3b5b4a3fa22129:0x7dbaa4212b18f86d'),
    'vila-real-h1': ('Fundação da Casa de Mateus', '0xd3ae49a89b3b831:0xa327de9e4aff107e'),
}
PL = {
    'lisbon-cafe-5': ('Buna Lisboa', '0xd193557d4cf0a37:0x14286724f80bfc87'),
    'sintra-bakery-1': ('Piriquita Sintra', '0xd1edac0197b469b:0xaa1c7d54bf379de2'),
    'sintra-bakery-2': ('Queijadas da Sapa', '0xd1eda9543c2d735:0x81514e867d2252f6'),
    'funchal-bakery-1': ('Padaria Pastelaria Mariazinha', '0xc606017eb8003cb:0xa5c969fc253f890c'),
    'cascais-fine_dining-1': ('Restaurante Fortaleza do Guincho', '0xd1ec3002c4a38fd:0x8abc8382cf52ebf'),
    'braga-cafe-2': ('A Brasileira Braga', '0xd24fec1fa20dba3:0x5659025c2071a3ed'),
    # part 2 (2026-12-26)
    'lamego-fine_dining-1': ('Cozinha do Douro', '0xd24ad7dbf37ca17:0xbd676d5ca6ea9814'),
    'viana-do-castelo-bakery-1': ('Manuel Natário', '0xd25b6f67f559c25:0x869eb17b437214e9'),
    'ericeira-bakery-2': ('O Pãozinho das Marias', '0xd1f270ee2fa3ce5:0x1179d2299cb2c0a6'),
    'geres-fine_dining-1': ('Restaurante Turismo Gerês', '0xd2519702048e07f:0x8c6e7ca2741f08d4'),
    'bucaco-cafe-1': ('Café Belo Luso', '0xd23019120cf5a81:0x7af5944e5c2447ae'),
}
# Google '폐업함'. Bijou: Time Out (closed end of 2024); Legs Eleven: thecoffeevine.com; the other two: no recent evidence
GONE = ['lisbon-korean-4', 'faro-fine_dining-3', 'funchal-cafe-2', 'cascais-bakery-2', 'silves-cafe-4']
ADDR = [('Av. D. Francisco Almeida 31, 2710-562 Sintra, Portugal', 'Rua das Padarias 1, 2710-603 Sintra')]

if __name__ == '__main__':
    u = lambda q: url(*q)
    F = 'src/data/cities.ts'
    t = open(F, encoding='utf-8').read()
    for k, q in S.items():
        t, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % re.escape(k), lambda m: m[1] + u(q) + '"', t, count=1, flags=re.S)
        assert c == 1, k
    open(F, 'w', encoding='utf-8').write(t)
    F = 'src/data/places-pt-extra.ts'
    t = open(F, encoding='utf-8').read()
    for a, b in ADDR:
        t = t.replace(a, b)
    for k, q in PL.items():
        line = re.search(r"  place\('%s',[^\n]*\n" % re.escape(k), t)[0].rstrip('\n')
        if 'mapsUrl:' in line:
            new = re.sub(r"mapsUrl: '[^']*'", lambda m: "mapsUrl: '%s'" % u(q), line)
        elif line.rstrip(',').endswith('})'):
            new = line.rstrip(',')[:-2].rstrip() + ", mapsUrl: '%s' })" % u(q) + ','
        else:
            new = line.rstrip(',')[:-1] + ", { mapsUrl: '%s' })" % u(q) + ','
        t = t.replace(line, new)
    for k in GONE:
        t = re.sub(r"  place\('%s',[^\n]*\n" % re.escape(k), '', t)
    open(F, 'w', encoding='utf-8').write(t)
    print(len(S), 'sights,', len(PL), 'shop links,', len(GONE), 'removed')
