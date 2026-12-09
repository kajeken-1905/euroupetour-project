#!/usr/bin/env python3
"""Croatia batch 1 (2026-12-08, user decision): six places promoted from other cities' lists — Motovun (porec-h5), Ston
(dubrovnik-h14), Skradin (sibenik-h6 Krka), Primošten (sibenik-h7), Nin (zadar-h10), Stari Grad (hvar-h5) — plus Mali
Lošinj, Pag, Labin, Grožnjan, Starigrad-Paklenica and Ilok. City groups keep the 21 official counties, the new towns
placed after their base.

Sources: English Wikipedia for facts; opening periods read 2026-12-08 from the official sites where they exist
(npkrka.hr winter hours and boat season, np-paklenica.hr) and otherwise marked to check locally. Travel times are the
usual bus and ferry times of the regional operators. Run once."""
import json
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import centre, GEO

K = '2026-12'
FREE = '무료입니다.|Free.'
CHECK = '운영 시간은 계절마다 달라 현지에서 확인하세요.|Hours change with the season; check locally.'
VF = 'visit-balkan.ts'
ZAG = "ZAG()"
SPU = "SPU()"
DBV = "DBV()"
PUY = "['Pula (PUY)', '풀라 공항 (PUY)', '풀라|Pula']"
RJK = "['Rijeka (RJK)', '리예카 공항 (RJK)', '크르크섬|Krk island']"
ZAD = "['Zadar (ZAD)', '자다르 공항 (ZAD)', '자다르|Zadar']"
OSI = "['Osijek (OSI)', '오시예크 공항 (OSI)', '오시예크|Osijek']"
BEG = "['Belgrade Nikola Tesla (BEG)', '베오그라드 공항 (BEG)', '세르비아 베오그라드|Belgrade, Serbia']"


def hubs(air, bus=None, port=None, rail=None):
    out = f"    air: [{', '.join(air)}],\n"
    for k, v in (('rail', rail), ('bus', bus), ('port', port)):
        if v:
            out += f"    {k}: [{', '.join(v)}],\n"
    return out


def R(*rows):
    out = ''
    for a, b, m, n, o in rows:
        opt = (', { ' + ', '.join(f'{k}: {js(v)}' for k, v in o.items()) + ' }') if o else ''
        out += f"  r({js(a)}, {js(b)}, {js(m)}, {n}{opt}),\n"
    return [('routes-east.ts', r"^  r\('split', 'dubrovnik', 'ferry', .*\),\n", out)]


def C(**k):
    d = dict(country='hr', hubs_file='hubs-east.ts', hubs_before='\n  // —— si ——\n', itin_file='itinerary-south.ts',
             itin_before='  istanbul: {', visit_file=VF, visit_after=r"^  'trogir-h7': v\(.*\),\n", stay_before='  akureyri: [',
             transit_before='  // —— si ——\n  samobor: {', apps='', places=None, daytrips=[])
    d.update(k)
    return d


def walk(ko, en, modes=('walk', 'bus')):
    return dict(modes=list(modes), ko=ko, en=en)


IS, DN, SK, ZD, SD, PG, VS = ('이스트라', '두브로브니크네레트바', '시베니크크닌', '자다르', '스플리트달마티아', '프리모레고르스키코타르',
                              '부코바르스리옘')
FEW = '버스가 적어 차나 투어가 편합니다.|Buses are few; a car or a tour is easier.'

CITIES = [
    # ——— Istria ———
    C(id='motovun', after='porec', group_title=IS, ko='모토분', en='Motovun', native='Motovun', lat=45.3364, lng=13.8286,
      blurb=['이스트라 내륙 미르나 계곡 위 언덕에 선 성벽 마을. 계곡 아래 숲은 송로버섯 산지로 유명하고, 여름엔 영화제가 열립니다.',
             'A walled hilltop town above the Mirna valley in inland Istria; the forest below is famous for truffles, and a film festival fills the town in summer.'],
      highlights=[
          H('모토분 성벽 마을', 'Motovun', '이스트라 내륙 언덕 위 성벽 마을로, 성벽 길을 한 바퀴 돌며 미르나 계곡의 송로버섯 숲을 내려다봅니다.', 'A walled hilltop town in inland Istria; walk the ramparts above the truffle forests of the Mirna valley.', 'Motovun',
            min=120, max=180, n='포레치에서 차로 약 40분입니다. 버스가 적어 차나 투어가 편합니다.|About 40 min by car from Poreč; buses are few, so a car or tour is easier.'),
          H('성 스테판 성당', 'St Stephen’s Church', '마을 꼭대기 광장의 17세기 성당으로, 베네치아 건축가 팔라디오의 설계를 바탕으로 했다고 전해집니다. 옆에 성벽 같은 종탑이 서 있습니다.', 'The 17th-century church on the hilltop square, said to follow a design by the Venetian architect Palladio, beside a fortress-like bell tower.', 'Crkva sv. Stjepana Motovun',
            min=15, max=20, b='no'),
          H('미르나 계곡 송로버섯 숲', 'Mirna valley truffle forest', '마을 아래 모토분 숲은 흰 송로버섯이 나는 곳으로, 송로버섯 사냥 체험과 시식이 가을에 특히 인기입니다.', 'The Motovun forest below the town yields white truffles; truffle hunts and tastings are popular, especially in autumn.', 'Motovun forest Mirna',
            min=120, max=180, b='rec', n='흰 송로버섯 철은 가을(9~12월 무렵)입니다.|White-truffle season is autumn (about September–December).'),
      ],
      hubs=hubs([PUY], ["['Motovun', '모토분 버스 정류장', '파진·포레치행 버스 적음|few buses to Pazin and Poreč']"]),
      itinerary={'days': [['', 1, 2], ['', 3]]},
      season='송로버섯 철인 가을이 좋고, 7~8월엔 모토분 영화제가 열려 붐빕니다.|Autumn is truffle season; the Motovun Film Festival packs the town in July–August.',
      stay=village('포레치', 'Poreč', 'Poreč', '차로 약 40분입니다. 버스가 적습니다.', 'About 40 min by car; buses are few.', '모토분', 'Motovun'),
      routes=R(('porec', 'motovun', 'bus', 60, {'n': '버스 적음 · 차로 약 40분|few buses · about 40 min by car'}),
               ('pula', 'motovun', 'bus', 90, {'n': '파진 경유 · 버스 적음|via Pazin · few buses'})),
      transit=walk('마을은 걸어서 다닙니다. 주차장에서 성문까지 오르막입니다.', 'Walk the town; it is uphill from the car park to the gate.'),
      daytrips=[('porec', trip('motovun', '차로 약 40분. 언덕 위 성벽 마을과 송로버섯 숲을 봅니다(버스 적음).|About 40 min by car: the walled hilltop town and the truffle forest (few buses).'))]),
    C(id='groznjan', after='motovun', group_title=IS, ko='그로즈냔', en='Grožnjan', native='Grožnjan', lat=45.3797, lng=13.7228,
      blurb=['미르나 계곡 북쪽 언덕 위 중세 마을. 1960년대부터 화가와 음악가가 모여 살아 ‘예술가 마을’이 되었고, 여름엔 청소년 음악 캠프가 열립니다.',
             'A medieval hilltop village north of the Mirna valley that became an “artists’ town” after painters and musicians settled here from the 1960s; a youth music camp fills it in summer.'],
      highlights=[
          H('그로즈냔 옛 마을', 'Grožnjan old village', '돌길 골목마다 작은 갤러리와 공방이 들어선 언덕 마을입니다.', 'A hilltop village of stone lanes lined with small galleries and workshops.', 'Grožnjan',
            min=60, max=90, b='no', n='갤러리 상당수는 봄~가을에만 엽니다.|Many galleries open only from spring to autumn.'),
          H('성 비투스·모데스투스·크레스켄티아 성당과 종탑', 'Church of Sts Vitus, Modestus & Crescentia', '18세기 바로크 성당과 그 옆의 높은 종탑으로, 마을 어디서나 보이는 그로즈냔의 상징입니다.', 'An 18th-century Baroque church and its tall bell tower beside it, the landmark of Grožnjan seen from all around.', 'Crkva sv. Vida Modesta i Kresencije Grožnjan',
            min=15, max=20, b='no'),
          H('로자와 포르티츠', 'Town loggia & gate', '마을 입구의 16세기 성문과 그 옆의 로자(옛 회랑)로, 베네치아 시대의 모습이 남아 있습니다.', 'The 16th-century town gate and the loggia beside it, keeping the look of Venetian times.', 'Loža Grožnjan',
            min=10, max=15, b='no', n=FREE),
      ],
      hubs=hubs([PUY], ["['Grožnjan', '그로즈냔', '정기 버스 거의 없음|almost no scheduled buses']"]),
      itinerary={'days': [['', 3, 1, 2]]},
      season='갤러리와 음악 캠프는 봄~가을, 특히 여름에 활기찹니다. 겨울엔 대부분 닫습니다.|Galleries and the music camp liven up from spring to autumn, especially in summer; most close in winter.',
      stay=village('포레치', 'Poreč', 'Poreč', '차로 약 45분입니다. 정기 버스가 거의 없습니다.', 'About 45 min by car; almost no scheduled buses.', '그로즈냔', 'Grožnjan'),
      routes=R(('porec', 'groznjan', 'bus', 45, {'n': '차로 약 45분 · 정기 버스 거의 없음|about 45 min by car · almost no buses'})),
      transit=walk('마을은 걸어서 다닙니다. 차가 있어야 닿기 쉽습니다.', 'Walk the village; it is easiest to reach by car.', ('walk',)),
      daytrips=[('porec', trip('groznjan', '차로 약 45분. 갤러리가 모인 예술가 마을로, 모토분과 묶어 다녀오기 좋습니다.|About 45 min by car: the artists’ village, easy to pair with Motovun.'))]),
    C(id='labin', after='pula', group_title=IS, ko='라빈', en='Labin', native='Labin', lat=45.0950, lng=14.1222,
      blurb=['이스트라 동해안 언덕 위 옛 시가지와, 그 아래 바닷가 휴양지 라바츠로 이뤄진 도시. 20세기엔 탄광 도시였습니다.',
             'A town of a hilltop old quarter on Istria’s east coast and the seaside resort of Rabac below; in the 20th century it was a coal-mining town.'],
      highlights=[
          H('라빈 옛 시가지', 'Labin old town', '언덕 위 베네치아풍 골목과 광장으로, 성벽 안에 르네상스 저택과 성당이 이어집니다.', 'Venetian-style lanes and squares on a hilltop, with Renaissance mansions and churches inside the walls.', 'Labin Old Town',
            min=60, max=90, b='no', n=FREE),
          H('라빈 시립 박물관', 'Labin Town Museum', '바텔리 저택에 자리한 박물관으로, 실제 갱도를 본뜬 탄광 전시가 있습니다.', 'A museum in the Battiala-Lazzarini palace, with a coal-mine exhibit modelled on a real shaft.', 'Narodni muzej Labin',
            min=45, max=60, n=CHECK),
          H('포르티차 전망대', 'Fortica lookout', '옛 시가지 꼭대기의 옛 요새 자리로, 크바르네르만과 츠레스섬이 내려다보입니다.', 'The site of the old fort at the top of the old town, looking over the Kvarner Gulf to Cres.', 'Fortica Labin',
            min=15, max=20, b='no', n=FREE),
          H('라바츠', 'Rabac', '언덕 아래 바닷가 휴양 마을로, 자갈 해변과 산책로가 이어집니다.', 'The seaside resort below the hill, with pebble beaches and a promenade.', 'Rabac',
            min=120, max=180, b='no', n='라빈에서 버스로 약 10분입니다.|About 10 min by bus from Labin.'),
      ],
      hubs=hubs([PUY, RJK], ["['Autobusni kolodvor Labin', '라빈 버스터미널']"]),
      itinerary={'days': [['', 1, 3, 2], ['', 4]]},
      season='라바츠 해변은 6~9월이 좋습니다. 옛 시가지는 일 년 내내 걸을 수 있습니다.|Rabac’s beaches are best June–September; the old town can be walked all year.',
      stay=centre('라바츠', 'Rabac', 'Rabac', '해변 호텔이 모여 있고 옛 시가지까지 버스로 약 10분입니다.', 'Beach hotels, about 10 min by bus from the old town.'),
      routes=R(('pula', 'labin', 'bus', 60, None), ('rijeka', 'labin', 'bus', 75, None)),
      transit=walk('옛 시가지는 걸어서 다니고, 라바츠는 버스로 갑니다.', 'Walk the old town; take the bus down to Rabac.'),
      daytrips=[('pula', trip('labin', '버스로 약 1시간. 언덕 위 옛 시가지와 바닷가 라바츠를 봅니다.|About 1 hr by bus: the hilltop old town and seaside Rabac.'))]),
    # ——— Primorje-Gorski Kotar ———
    C(id='mali-losinj', after='rab', group_title=PG, ko='말리로시니', en='Mali Lošinj', native='Mali Lošinj', lat=44.5311, lng=14.4683,
      blurb=['로시니섬 깊은 만 안쪽의 항구 도시. 소나무 숲과 맑은 공기로 19세기부터 휴양지였고, 1999년 바다에서 건져 올린 고대 그리스 청동상 아폭시오메노스를 위한 박물관이 있습니다.',
             'A harbour town at the head of a deep bay on Lošinj, a resort since the 19th century for its pine woods and clean air, with a museum built for the ancient Greek bronze Apoxyomenos raised from the sea in 1999.'],
      highlights=[
          H('아폭시오메노스 박물관', 'Museum of Apoxyomenos', '1999년 로시니 앞바다에서 발견된 고대 그리스 청동 운동선수상 하나만을 위해 지은 박물관으로, 전시 동선 자체가 작품처럼 꾸며졌습니다.', 'A museum built around a single statue, the ancient Greek bronze athlete found off Lošinj in 1999, with the route through it designed as part of the experience.', 'Museum of Apoxyomenos',
            min=45, max=60, c='mon', s='https://www.muzejapoksiomena.hr/', n='겨울엔 화~일요일 9~17시 무렵에 엽니다(2025~26년 기준).|In winter, open Tuesday to Sunday about 9:00–17:00 (as of 2025–26).', k=K),
          H('말리로시니 항구', 'Mali Lošinj harbour', '만 안쪽 항구를 따라 파스텔빛 선장 저택들이 늘어선 리바(바닷가 산책로)입니다.', 'The riva along the harbour at the head of the bay, lined with pastel sea captains’ houses.', 'Riva Mali Lošinj',
            min=30, max=45, b='no', n=FREE),
          H('치카트만', 'Čikat Bay', '시내 서쪽 소나무 숲 아래의 해변 만으로, 19세기 휴양 빌라와 산책로가 이어집니다.', 'The bay west of town below the pine woods, with 19th-century resort villas and a promenade.', 'Čikat Mali Lošinj',
            min=90, max=180, b='no'),
          H('벨리로시니', 'Veli Lošinj', '말리로시니에서 4km 떨어진 작은 항구 마을로, 성 안토니오 성당과 돌고래를 연구하는 해양 교육 센터가 있습니다.', 'A small harbour village 4 km from Mali Lošinj, with St Anthony’s Church and a marine education centre that studies the local dolphins.', 'Veli Lošinj',
            min=60, max=90, b='no', n='말리로시니에서 버스로 약 10분입니다.|About 10 min by bus from Mali Lošinj.'),
      ],
      hubs=hubs([RJK, ZAG], ["['Mali Lošinj', '말리로시니 버스 정류장', '리예카·자그레브행 버스|buses to Rijeka and Zagreb']"],
                ["['Luka Mali Lošinj', '말리로시니 항구', '리예카행 쾌속선|catamaran to Rijeka']"]),
      itinerary={'days': [['', 2, 1, 3], ['', 4]]},
      season='해수욕은 6~9월이 좋습니다. 겨울엔 쾌속선과 버스가 줄어듭니다.|Swimming is best June–September; boats and buses thin out in winter.',
      stay=centre('항구 주변', 'Around the harbour', 'Riva Mali Lošinj', '박물관과 식당, 쾌속선 부두가 모두 걸어서 닿습니다.', 'The museum, restaurants and the catamaran pier are all on foot.'),
      routes=R(('rijeka', 'mali-losinj', 'ferry', 210, {'n': '쾌속선 · 츠레스 경유|catamaran · via Cres'}),
               ('zagreb', 'mali-losinj', 'bus', 330, {'n': '브레스토바–포로지나 카페리 포함|includes the Brestova–Porozina car ferry'})),
      transit=walk('시내와 항구는 걸어서 다니고, 벨리로시니는 버스로 갑니다.', 'Walk the town and harbour; take the bus to Veli Lošinj.', ('walk', 'bus', 'ferry')),
      daytrips=[]),
    # ——— Zadar ———
    C(id='nin', after='zadar', group_title=ZD, ko='닌', en='Nin', native='Nin', lat=44.2420, lng=15.1786,
      blurb=['자다르 북쪽 석호 위 작은 섬 마을. 중세 크로아티아 왕들의 도시였고, ‘세계에서 가장 작은 대성당’ 성 십자가 성당과 천 년 넘은 소금밭이 있습니다.',
             'A tiny island town in a lagoon north of Zadar, once a seat of the medieval Croatian kings, with the Church of the Holy Cross, “the world’s smallest cathedral”, and salt pans over a thousand years old.'],
      highlights=[
          H('닌 옛 마을', 'Nin', '석호 위 작은 섬 마을로, ‘세계에서 가장 작은 대성당’이라 불리는 성 십자가 성당과 소금밭이 있습니다.', 'A tiny island town in a lagoon, with the Church of the Holy Cross, dubbed the world’s smallest cathedral, and salt pans.', 'Nin',
            min=60, max=90, b='no', n='자다르에서 버스로 약 30분입니다.|About 30 minutes by bus from Zadar.'),
          H('성 십자가 성당', 'Church of the Holy Cross', '9세기에 지은 십자 모양의 작은 성당으로, 창문이 해와 계절을 재는 달력 구실을 했다고 알려져 있습니다.', 'A small cross-shaped church of the 9th century, whose windows are said to have worked as a calendar of the sun and seasons.', 'Crkva sv. Križa Nin',
            min=10, max=15, b='no'),
          H('닌 소금밭', 'Nin Saltworks', '로마 시대부터 이어 온 소금밭으로, 소금 박물관과 소금밭 산책로가 있습니다.', 'Salt pans worked since Roman times, with a salt museum and a walk around the pans.', 'Solana Nin',
            min=45, max=60, s='https://www.solananin.hr/', n='소금 수확은 여름에 합니다.|The salt is harvested in summer.'),
          H('여왕의 해변', 'Queen’s Beach', '석호 앞의 긴 모래 해변으로, 얕은 물과 치료용 진흙으로 알려져 있습니다.', 'A long sandy beach by the lagoon, known for its shallow water and healing mud.', 'Kraljičina plaža Nin',
            min=120, max=180, b='no', n=FREE),
          H('그레고리우스 닌 주교 동상', 'Statue of Gregory of Nin', '10세기 크로아티아어 미사를 지켜 낸 닌의 주교 동상으로, 메슈트로비치의 작품입니다(스플리트 동상과 같은 작가).', 'The statue of the 10th-century bishop of Nin who defended the Croatian-language liturgy, by Meštrović (the sculptor of the one in Split).', 'Grgur Ninski Nin',
            min=5, max=10, b='no', n=FREE),
      ],
      hubs=hubs([ZAD], ["['Nin', '닌 버스 정류장', '자다르행 버스|buses to Zadar']"]),
      itinerary={'days': [['', 1, 2, 5, 3], ['', 4]]},
      season='해변과 소금밭은 여름(6~9월)이 좋습니다.|The beaches and salt pans are best in summer (June–September).',
      stay=village('자다르', 'Zadar', 'Zadar', '버스로 약 30분입니다.', 'About 30 min by bus.', '닌', 'Nin'),
      routes=R(('zadar', 'nin', 'bus', 30, None)),
      transit=walk('마을은 걸어서 다닙니다. 섬 마을이라 다리 두 개로 들어갑니다.', 'Walk the town, reached over two small bridges.'),
      daytrips=[('zadar', trip('nin', '버스로 약 30분. 세계에서 가장 작은 대성당과 소금밭, 모래 해변을 봅니다.|About 30 min by bus: the smallest cathedral, the salt pans and a sandy beach.'))]),
    C(id='pag', after='nin', group_title=ZD, ko='파그', en='Pag', native='Pag', lat=44.4442, lng=15.0567,
      blurb=['풀 한 포기 없는 바위섬 파그의 중심 마을. 15세기 계획도시로 지어졌고, 손으로 뜨는 파그 레이스(유네스코 무형유산)와 양젖 치즈로 유명합니다.',
             'The main town of the bare, rocky island of Pag, laid out as a planned town in the 15th century and famous for its hand-made Pag lace (UNESCO intangible heritage) and sheep’s cheese.'],
      highlights=[
          H('파그 옛 시가지와 성모 승천 성당', 'Pag old town & Collegiate Church', '15세기 유라이 달마티나츠가 설계한 바둑판 골목의 중심 광장으로, 장미창이 있는 성모 승천 성당이 서 있습니다.', 'The main square of the grid of lanes designed by Juraj Dalmatinac in the 15th century, with the rose-windowed Collegiate Church of the Assumption.', 'Zborna crkva Uznesenja Blažene Djevice Marije Pag',
            min=45, max=60, b='no'),
          H('파그 레이스 갤러리', 'Pag Lace Gallery', '옛 총독 관저에 자리한 전시관으로, 손으로 뜨는 파그 레이스의 역사와 작품을 보여 줍니다.', 'A gallery in the old Rector’s Palace showing the history and work of hand-made Pag lace.', 'Galerija paške čipke Pag',
            min=30, max=45, n='대체로 봄~가을에 엽니다.|Usually open from spring to autumn.'),
          H('파그 소금밭', 'Pag saltworks', '마을 옆 만을 따라 펼쳐진 소금밭으로, 파그는 크로아티아 최대의 소금 산지입니다.', 'The salt pans along the bay beside the town; Pag is Croatia’s largest salt producer.', 'Solana Pag',
            min=20, max=30, b='no'),
      ],
      hubs=hubs([ZAD], ["['Pag', '파그 버스 정류장', '자다르·리예카·자그레브행 버스|buses to Zadar, Rijeka and Zagreb']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='해수욕은 6~9월이 좋습니다. 레이스 갤러리는 겨울에 닫을 수 있습니다.|Swimming is best June–September; the lace gallery may close in winter.',
      stay=village('자다르', 'Zadar', 'Zadar', '버스로 약 1시간입니다.', 'About 1 hr by bus.', '파그', 'Pag'),
      routes=R(('zadar', 'pag', 'bus', 60, None)),
      transit=walk('옛 시가지는 걸어서 다닙니다.', 'Walk the old town.'),
      daytrips=[('zadar', trip('pag', '버스로 약 1시간. 바위섬의 계획도시와 레이스, 양젖 치즈를 맛봅니다.|About 1 hr by bus: the planned town on the rocky island, its lace and sheep’s cheese.'))]),
    C(id='starigrad-paklenica', after='pag', group_title=ZD, ko='스타리그라드파클레니차', en='Starigrad-Paklenica', native='Starigrad', lat=44.2972, lng=15.4417,
      blurb=['벨레비트산 기슭 바닷가 마을. 석회암 협곡 두 곳이 바다로 내려오는 파클레니차 국립공원의 입구로, 암벽 등반의 명소입니다.',
             'A seaside village at the foot of the Velebit range, the gateway to Paklenica National Park, where two limestone canyons run down to the sea; a famous rock-climbing spot.'],
      highlights=[
          H('벨리카 파클레니차 협곡', 'Velika Paklenica canyon', '높이 수백 m의 석회암 절벽 사이로 계곡길이 이어지는 협곡으로, 입구 가까이 안니차 쿠크 절벽이 등반 명소입니다.', 'A canyon trail between limestone cliffs hundreds of metres high; the Anića kuk wall near the entrance is a climbing landmark.', 'Velika Paklenica',
            min=180, max=300, s='https://www.np-paklenica.hr/', n='국립공원 입장료가 있습니다.|National park ticket required.'),
          H('마니타 페치 동굴', 'Manita peć cave', '협곡 위 산 중턱의 종유석 동굴로, 안내인과 함께 들어갑니다.', 'A stalactite cave high on the canyon side, visited with a guide.', 'Manita peć',
            min=60, max=90, n='여름 위주로만 열고, 협곡 입구에서 걸어서 약 2시간 오릅니다.|Open mainly in summer; about a 2-hour climb on foot from the canyon entrance.'),
          H('말라 파클레니차 협곡', 'Mala Paklenica canyon', '더 좁고 거친 두 번째 협곡으로, 사람이 적어 조용히 걷기 좋습니다.', 'The narrower, rougher second canyon, quieter and good for a hike away from the crowds.', 'Mala Paklenica',
            min=180, max=300, n='바위 구간이 있어 튼튼한 신발이 필요합니다.|Rocky in places; wear sturdy shoes.'),
      ],
      hubs=hubs([ZAD], ["['Starigrad', '스타리그라드 버스 정류장', '자다르·리예카행 버스|buses to Zadar and Rijeka']"]),
      itinerary={'days': [['', 1], ['', 3]], 'trips': [['마니타 페치 동굴|Manita peć', 2]]},
      season='등산과 등반은 봄·가을이 좋고, 한여름 협곡은 덥습니다.|Hiking and climbing are best in spring and autumn; the canyons are hot in high summer.',
      stay=village('자다르', 'Zadar', 'Zadar', '버스로 약 1시간입니다.', 'About 1 hr by bus.', '스타리그라드', 'Starigrad'),
      routes=R(('zadar', 'starigrad-paklenica', 'bus', 60, None)),
      transit=walk('마을에서 국립공원 입구까지 걸어서 약 30분입니다.', 'About 30 min on foot from the village to the park entrance.', ('walk', 'bus')),
      daytrips=[('zadar', trip('starigrad-paklenica', '버스로 약 1시간. 파클레니차 국립공원의 석회암 협곡을 걷습니다.|About 1 hr by bus: hike the limestone canyons of Paklenica National Park.'))]),
    # ——— Šibenik-Knin ———
    C(id='skradin', after='sibenik', group_title=SK, ko='스크라딘', en='Skradin', native='Skradin', lat=43.8175, lng=15.9236,
      blurb=['크르카강 하구의 작은 항구 마을로, 크르카 국립공원의 남쪽 입구입니다. 봄~가을엔 이곳에서 배를 타고 스크라딘스키 부크 폭포로 들어갑니다.',
             'A small harbour town on the Krka estuary and the southern entrance to Krka National Park; from spring to autumn, park boats run from here to the Skradinski buk falls.'],
      highlights=[
          H('크르카 국립공원 스크라딘스키 부크', 'Krka National Park – Skradinski buk', '석회암 계단 위로 물이 흘러내리는 크르카강 국립공원으로, 스크라딘스키 부크 폭포를 나무 데크로 한 바퀴 돕니다.', 'The national park where the Krka river spills over limestone terraces; boardwalks loop round the Skradinski buk falls.', 'Skradinski buk',
            min=180, max=300, s='https://www.npkrka.hr/', n='국립공원 배는 봄~가을(4~10월 무렵)에만 다니고, 겨울엔 9~16시에 열며 입장료가 쌉니다. 폭포에서의 수영은 금지입니다.|Park boats run only from spring to autumn (about April–October); in winter the park opens 9:00–16:00 at a lower price. Swimming at the falls is banned.', k=K),
          H('스크라딘 옛 마을과 항구', 'Skradin old town & harbour', '좁은 골목과 요트 항구가 있는 강가 마을로, 리조토로 이름난 식당이 모여 있습니다.', 'A riverside town of narrow lanes and a yacht harbour, with restaurants known for their risotto.', 'Skradin',
            min=45, max=60, b='no', n=FREE),
          H('투리나 요새', 'Turina Fortress', '마을 위 언덕의 중세 요새 터로, 크르카강 하구가 내려다보입니다.', 'The ruins of a medieval fortress on the hill above town, looking over the Krka estuary.', 'Tvrđava Turina Skradin',
            min=30, max=45, b='no', n=FREE),
          H('비소바츠섬 수도원', 'Visovac monastery', '크르카강 호수 위 작은 섬의 프란치스코회 수도원으로, 국립공원 유람선으로 갑니다.', 'A Franciscan monastery on a small island in a lake of the Krka, reached on a park boat tour.', 'Visovac',
            min=120, max=180, b='rec', n='유람선은 봄~가을에만 다닙니다.|Boat tours run only from spring to autumn.'),
      ],
      hubs=hubs([SPU, ZAD], ["['Skradin', '스크라딘 버스 정류장', '시베니크행 버스|buses to Šibenik']"]),
      itinerary={'days': [['', 2, 3, 1]], 'trips': [['비소바츠섬|Visovac', 4]]},
      season='국립공원 배가 다니는 4~10월이 좋습니다. 겨울엔 차로 폭포 가까이 들어갑니다.|Best April–October when the park boats run; in winter you drive in close to the falls.',
      stay=village('시베니크', 'Šibenik', 'Šibenik', '버스로 약 30분입니다.', 'About 30 min by bus.', '스크라딘', 'Skradin'),
      routes=R(('sibenik', 'skradin', 'bus', 30, None), ('split', 'skradin', 'bus', 105, {'n': '시베니크 환승|change in Šibenik'})),
      transit=walk('마을은 걸어서 다니고, 폭포까지는 국립공원 배(봄~가을)로 갑니다.', 'Walk the town; take the park boat to the falls (spring to autumn).', ('walk', 'bus', 'ferry')),
      daytrips=[('sibenik', trip('skradin', '버스로 약 30분. 봄~가을엔 배를 타고 크르카 국립공원 폭포로 들어갑니다.|About 30 min by bus; from spring to autumn take the park boat up to the Krka falls.'))]),
    C(id='primosten', after='skradin', group_title=SK, ko='프리모슈텐', en='Primošten', native='Primošten', lat=43.5865, lng=15.9233,
      blurb=['시베니크와 트로기르 사이 바다로 튀어나온 반도 마을. 옛 마을은 원래 섬이었다가 둑길로 이어졌고, 돌담으로 나눈 포도밭이 유명합니다.',
             'A peninsula town between Šibenik and Trogir whose old town was an islet until a causeway joined it to the mainland; famous for its stone-walled vineyards.'],
      highlights=[
          H('프리모슈텐 옛 마을', 'Primošten', '시베니크와 트로기르 사이의 바닷가 마을로, 옛 마을은 원래 섬이었다가 둑길로 이어졌습니다(이름도 ‘다리를 놓다’에서 왔습니다). 언덕 꼭대기 1485년 성 게오르기 성당에서 바다가 내려다보이고, 돌담 포도밭이 유명합니다.', 'A seaside town between Šibenik and Trogir whose old town was an islet until a causeway joined it to the mainland (its name comes from the word for “to bridge”). The hilltop St George’s Church (1485) looks over the sea, and its stone-walled vineyards are famous.', 'Primošten',
            min=60, max=90, b='no'),
          H('성 게오르기 성당', 'St George’s Church', '옛 마을 꼭대기의 1485년 성당으로, 묘지 너머로 사방의 바다가 내려다보입니다.', 'The 1485 church at the top of the old town, looking over the sea on all sides beyond its graveyard.', 'Crkva sv. Jurja Primošten',
            min=15, max=20, b='no'),
          H('부차바츠 포도밭', 'Bucavac vineyards', '돌담으로 작게 나눈 바위 언덕 포도밭으로, 이곳 바비치 포도주가 유명합니다.', 'Vineyards on a rocky hillside divided by stone walls into tiny plots, known for their Babić wine.', 'Vinogradi Bucavac Primošten',
            min=30, max=60, b='no', n=FREE),
          H('라두차 해변', 'Raduča beach', '옛 마을 옆 반도의 자갈 해변으로, 소나무 그늘이 있습니다.', 'A pebble beach on the peninsula beside the old town, with pine shade.', 'Plaža Velika Raduča Primošten',
            min=120, max=180, b='no', n=FREE),
      ],
      hubs=hubs([SPU], ["['Primošten', '프리모슈텐 버스 정류장', '시베니크·스플리트행 버스|buses to Šibenik and Split']"]),
      itinerary={'days': [['', 1, 2, 3], ['', 4]]},
      season='해수욕은 6~9월이 좋고, 9월엔 포도 수확 철입니다.|Swimming is best June–September; September is grape harvest.',
      stay=village('시베니크', 'Šibenik', 'Šibenik', '버스로 약 30분입니다.', 'About 30 min by bus.', '프리모슈텐', 'Primošten'),
      routes=R(('sibenik', 'primosten', 'bus', 30, None), ('split', 'primosten', 'bus', 60, None)),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the town.'),
      daytrips=[('sibenik', trip('primosten', '버스로 약 30분. 둑길로 이어진 반도 마을과 언덕 위 성당, 돌담 포도밭을 봅니다.|About 30 min by bus: the causeway town, its hilltop church and the stone-walled vineyards.')),
                ('split', trip('primosten', '버스로 약 1시간. 반도 마을과 돌담 포도밭, 해변을 봅니다.|About 1 hr by bus: the peninsula town, the stone-walled vineyards and its beaches.'))]),
    # ——— Vukovar-Syrmia ———
    C(id='ilok', after='vukovar', group_title=VS, ko='일로크', en='Ilok', native='Ilok', lat=45.2222, lng=19.3758,
      blurb=['크로아티아 동쪽 끝, 도나우강 위 언덕의 와인 도시. 중세 성벽 안에 오데스칼키 성이 있고, 이곳의 트라미너 와인은 1953년 영국 엘리자베스 2세 대관식에 올랐다고 전해집니다.',
             'A wine town on a hill above the Danube at Croatia’s eastern tip, with the Odescalchi castle inside medieval walls; its Traminer is said to have been served at Queen Elizabeth II’s coronation in 1953.'],
      highlights=[
          H('오데스칼키 성과 일로크 시립 박물관', 'Odescalchi Castle & Ilok Town Museum', '중세 성터에 선 오데스칼키 가문의 성으로, 시립 박물관이 들어 있습니다.', 'The Odescalchi family’s castle on the site of the medieval one, home to the town museum.', 'Muzej grada Iloka',
            min=60, max=90, s='https://www.mgi.hr/', n=CHECK),
          H('일로크 옛 와인 저장고', 'Ilok Old Cellars', '성 아래의 15세기 와인 저장고로, 시음과 저장고 견학을 할 수 있습니다.', 'Fifteenth-century wine cellars below the castle, with tastings and cellar tours.', 'Iločki podrumi',
            min=60, max=90, b='rec'),
          H('프란치스코회 수도원과 성 요한 카피스트라노 성당', 'Franciscan monastery & St John of Capistrano', '성 요한 카피스트라노가 묻힌 중세 수도원과 성당입니다.', 'The medieval friary and church where St John of Capistrano was buried.', 'Franjevački samostan Ilok',
            min=20, max=30, b='no'),
          H('일로크 성벽', 'Ilok town walls', '언덕 위 옛 도시를 두른 중세 성벽으로, 도나우강과 건너편 세르비아가 보입니다.', 'The medieval walls around the upper town, looking over the Danube to Serbia.', 'Iločke zidine',
            min=30, max=45, b='no', n=FREE),
      ],
      hubs=hubs([OSI, BEG], ["['Ilok', '일로크 버스 정류장', '부코바르·오시예크행 버스|buses to Vukovar and Osijek']"]),
      itinerary={'days': [['', 1, 4, 3, 2]]},
      season='9~10월 포도 수확 철이 좋습니다.|Best in the September–October grape harvest.',
      stay=village('부코바르', 'Vukovar', 'Vukovar', '버스로 약 45분입니다.', 'About 45 min by bus.', '일로크', 'Ilok'),
      routes=R(('vukovar', 'ilok', 'bus', 45, None), ('osijek', 'ilok', 'bus', 100, None)),
      transit=walk('언덕 위 옛 시가지는 걸어서 다닙니다.', 'Walk the upper town.'),
      daytrips=[('vukovar', trip('ilok', '버스로 약 45분. 도나우강 위 성과 15세기 와인 저장고를 봅니다.|About 45 min by bus: the castle above the Danube and the 15th-century wine cellars.')),
                ('osijek', trip('ilok', '버스로 약 1시간 40분. 크로아티아 동쪽 끝 와인 도시입니다.|About 1 hr 40 by bus: the wine town at Croatia’s eastern tip.'))]),
    # ——— Split-Dalmatia ———
    C(id='stari-grad', after='hvar', group_title=SD, ko='스타리그라드', en='Stari Grad', native='Stari Grad', lat=43.1838, lng=16.5953,
      blurb=['흐바르섬 북쪽 깊은 만 안쪽의 마을. 기원전 384년 그리스인이 세운 파로스가 기원으로, 고대 그리스인이 돌담으로 나눈 농경지가 지금도 쓰여 유네스코 세계유산이 되었습니다.',
             'A town at the head of a deep bay on Hvar’s north coast, founded by Greeks as Pharos in 384 BC; the farmland they divided with stone walls is still worked and is a UNESCO World Heritage Site.'],
      highlights=[
          H('스타리그라드 옛 마을', 'Stari Grad', '유네스코 평야 옆, 깊은 만 안쪽의 돌집 골목과 항구가 있는 흐바르섬의 옛 수도입니다.', 'Hvar’s old capital at the head of a deep bay, with stone-house lanes and a harbour beside the UNESCO plain.', 'Stari Grad Hvar',
            min=60, max=90, b='no', n=FREE),
          H('트브르달 성', 'Tvrdalj Castle', '16세기 시인 페타르 헥토로비치가 지은 요새 같은 저택으로, 물고기 연못을 둘러싼 회랑이 있습니다.', 'The fortified house of the 16th-century poet Petar Hektorović, with a cloister around a fishpond.', 'Tvrdalj',
            min=30, max=45, n='대체로 오전에 열고 현금만 받습니다. 운영 시간은 현지에서 확인하세요.|Usually open in the morning, cash only; check hours locally.'),
          H('스타리그라드 평야', 'Stari Grad Plain', '고대 그리스인이 돌담으로 나눈 농경지를 2,400년째 포도·올리브밭으로 쓰는 유네스코 세계유산입니다.', 'Farmland divided by the ancient Greeks with stone walls, worked as vineyards and olive groves for 2,400 years; a UNESCO World Heritage Site.', 'Starogradsko polje',
            min=60, max=120, b='no', n=FREE),
          H('도미니코회 수도원', 'Dominican Monastery', '15세기 수도원으로, 틴토레토의 그림과 고고학 유물을 보여 주는 박물관이 있습니다.', 'A 15th-century monastery with a museum showing a Tintoretto painting and archaeological finds.', 'Dominikanski samostan Stari Grad',
            min=30, max=45, n=CHECK),
      ],
      hubs=hubs([SPU], ["['Stari Grad', '스타리그라드 버스 정류장', '흐바르 시내행 버스|buses to Hvar town']"],
                ["['Trajektna luka Stari Grad', '스타리그라드 페리항', '스플리트행 카페리|car ferry to Split']"]),
      itinerary={'days': [['', 1, 2, 4], ['', 3]]},
      season='평야의 라벤더와 포도밭은 6~9월이 좋습니다.|The plain’s lavender and vineyards are best June–September.',
      stay=village('흐바르', 'Hvar', 'Hvar', '버스로 약 30분입니다.', 'About 30 min by bus.', '스타리그라드', 'Stari Grad'),
      routes=R(('split', 'stari-grad', 'ferry', 120, {'n': '카페리|car ferry'}), ('hvar', 'stari-grad', 'bus', 30, None)),
      transit=walk('마을은 걸어서 다니고, 페리항과 흐바르 시내는 버스로 갑니다.', 'Walk the town; buses go to the ferry port and Hvar town.', ('walk', 'bus', 'ferry')),
      daytrips=[('hvar', trip('stari-grad', '버스로 약 30분. 유네스코 평야와 헥토로비치의 트브르달 성을 봅니다.|About 30 min by bus: the UNESCO plain and Hektorović’s Tvrdalj.'))]),
    # ——— Dubrovnik-Neretva ———
    C(id='ston', after='dubrovnik', group_title=DN, ko='스톤', en='Ston', native='Ston', lat=42.8378, lng=17.6967,
      blurb=['펠레샤츠반도 입구의 작은 마을. 두브로브니크 공화국이 소금밭을 지키려고 쌓은 유럽에서 가장 긴 방어 성벽이 남아 있고, 이웃 말리스톤은 굴 양식으로 유명합니다.',
             'A small town at the neck of the Pelješac peninsula, with the longest defensive walls in Europe, built by the Republic of Ragusa to guard its salt pans; neighbouring Mali Ston is famous for oysters.'],
      highlights=[
          H('스톤 성벽', 'Walls of Ston', '두브로브니크 공화국이 소금밭을 지키려고 쌓은 길이 5km 남짓의 성벽으로, 마을은 굴과 홍합 양식으로도 유명합니다.', 'The 5-plus-kilometre walls the Republic of Ragusa built to guard its salt pans; the village is also known for its oysters and mussels.', 'Ston Walls',
            min=90, max=150, n='유료이고 오르막 계단이 가파릅니다. 겨울(11~3월 무렵)엔 9~15시 무렵에 엽니다.|Ticketed, with steep climbs; in winter (about November–March) open about 9:00–15:00.', k=K),
          H('스톤 소금밭', 'Ston Saltworks', '14세기부터 이어 온 유럽에서 가장 오래된 소금밭 가운데 하나로, 지금도 옛 방식으로 소금을 거둡니다.', 'One of the oldest salt pans in Europe, worked since the 14th century and still harvested the old way.', 'Solana Ston',
            min=30, max=45, n='소금 수확은 여름에 합니다.|The salt is harvested in summer.'),
          H('말리스톤', 'Mali Ston', '성벽 건너편 작은 항구 마을로, 만에서 기른 굴을 맛볼 수 있는 식당이 모여 있습니다.', 'The small harbour village across the walls, with restaurants serving oysters grown in the bay.', 'Mali Ston',
            min=60, max=90, b='no'),
      ],
      hubs=hubs([DBV], ["['Ston', '스톤 버스 정류장', '두브로브니크·오레비치행 버스|buses to Dubrovnik and Orebić']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='굴은 겨울~봄이 제철이고, 성벽은 한여름 낮엔 그늘이 없어 덥습니다.|Oysters are best from winter to spring; the walls have no shade on summer afternoons.',
      stay=village('두브로브니크', 'Dubrovnik', 'Dubrovnik', '버스로 약 1시간 15분입니다.', 'About 1 hr 15 by bus.', '스톤', 'Ston'),
      routes=R(('dubrovnik', 'ston', 'bus', 75, None)),
      transit=walk('마을과 성벽, 말리스톤은 걸어서 다닙니다.', 'Walk the town, the walls and Mali Ston.'),
      daytrips=[('dubrovnik', trip('ston', '버스로 약 1시간 15분. 유럽에서 가장 긴 성벽을 걷고 말리스톤에서 굴을 맛봅니다.|About 1 hr 15 by bus: walk Europe’s longest walls and eat oysters in Mali Ston.'))]),
]

# base-city sights that become these cities (photo goes to the new city's sheet as candidate ①)
MOVED = {'porec-h5': 'motovun-h1', 'dubrovnik-h14': 'ston-h1', 'sibenik-h6': 'skradin-h1', 'sibenik-h7': 'primosten-h1',
         'zadar-h10': 'nin-h1', 'hvar-h5': 'stari-grad-h1'}

ITIN = [
    ("      ['스톤|Ston', 20, 14],\n", "      ['펠레샤츠 다리|Pelješac Bridge', 20],\n"),
    ("  zadar: { days: [['', 7, 8, 5, 4, 3, 12, 11, 6, 9, 1, 2]], trips: [['닌|Nin', 10]] },\n",
     "  zadar: { days: [['', 7, 8, 5, 4, 3, 12, 11, 6, 9, 1, 2]] },\n"),
    ("      ['크르카 국립공원|Krka National Park', 6],\n      ['프리모슈텐|Primošten', 7],\n", ''),
    ("  porec: { days: [['', 2, 1, 3, 4]], trips: [['모토분|Motovun', 5], ['바레디네 동굴과 브르사르|Baredine Cave & Vrsar', 6, 7]] },\n",
     "  porec: { days: [['', 2, 1, 3, 4]], trips: [['바레디네 동굴과 브르사르|Baredine Cave & Vrsar', 6, 7]] },\n"),
    ("      ['스타리그라드와 라벤더 밭|Stari Grad & lavender fields', 5, 4],\n", "      ['라벤더 밭|Lavender fields', 4],\n"),
]


def remove_sight(hid):
    s = rd('cities.ts')
    m = re.search(r'\n      \{\n        id: "' + re.escape(hid) + r'",\n.*?\n      \},?', s, re.S)
    assert m, hid
    if m.group(0).endswith('},'):
        s = s[:m.start()] + s[m.end():]
    else:
        s = s[:m.start()].rstrip(',') + s[m.end():]
    wr('cities.ts', s)
    s = rd(VF)
    s, n = re.subn(rf"^  '{re.escape(hid)}': v\(.*\),\n", '', s, flags=re.M)
    assert n <= 1, hid
    wr(VF, s)


def keep_maps():
    """The moved sights keep the Google Maps link checked on 2026-12-08."""
    s = rd('cities.ts')
    urls = {}
    for old, new in MOVED.items():
        m = re.search(r'id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: "([^"]*)"' % old, s, re.S)
        urls[new] = m[1]
    return urls


def set_maps(urls):
    s = rd('cities.ts')
    for hid, url in urls.items():
        s, n = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % hid, lambda m: m[1] + url + '"', s, count=1, flags=re.S)
        assert n == 1, hid
    wr('cities.ts', s)


def fix_itineraries():
    s = rd('itinerary-south.ts')
    for old, new in ITIN:
        assert s.count(old) == 1, old
        s = s.replace(old, new)
    wr('itinerary-south.ts', s)


def geo_moves():
    g = json.load(open(GEO))
    geo = rd('geo.ts')
    for old, new in MOVED.items():
        m = re.search(rf"^  '{re.escape(old)}': \[([-\d.]+), ([-\d.]+)\]", geo, re.M)
        if m:
            g[new] = [float(m[1]), float(m[2])]
        g.pop(old, None)
    json.dump(g, open(GEO, 'w'), ensure_ascii=False, indent=2)
    open(GEO, 'a').write('\n')


if __name__ == '__main__':
    own = []
    for c in CITIES:
        own += c['daytrips']
        c['daytrips'] = []
    urls = keep_maps()
    geo_moves()
    for old in MOVED:
        remove_sight(old)
    T.CITIES = CITIES
    T.main()
    set_maps(urls)
    fix_itineraries()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
