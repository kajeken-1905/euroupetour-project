#!/usr/bin/env python3
"""Serbia 2nd pass (2026-12-01, user approved): +4 sights in existing cities, 4 official statistical regions as groups.
Facts from Wikipedia en (St Mark's, Gallery of Matica srpska, Bubanj, Tuman Monastery). Run once."""
from add_daytrip_places import rd, wr
from sight_order import add_sights, reorder
from review_sk import S
from review_se_c import groups_of, ins

VF = 'visit-balkan.ts'
ADD = {
 'belgrade': [
  (12, S('성 마르코 성당', 'St Mark’s Church', '타슈마이단 공원에 선 세르비아·비잔틴 양식 성당으로, 그라차니차 수도원을 본떴습니다. 세르비아에서 성 사바 성당 다음으로 큰 성당입니다.', 'A Serbo-Byzantine church in Tašmajdan park, modelled on Gračanica Monastery and the second largest in Serbia after St Sava.', 'Crkva Svetog Marka Beograd', 20, 30, b='no', n='예배 시간에는 조용히 둘러보세요.|Keep quiet during services.', group=('칼레메그단과 구시가', 'Kalemegdan & old town'))),
 ],
 'novi-sad': [
  (7, S('마티차 스릅스카 미술관', 'Gallery of Matica Srpska', '1847년에 세운, 세르비아에서 가장 크고 오래된 미술관 가운데 하나입니다.', 'Founded in 1847, one of the largest and oldest art galleries in Serbia.', 'Galerija Matice srpske Novi Sad', 60, 90, s='https://www.galerijamaticesrpske.rs/', n='유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on its site.')),
 ],
 'nis': [
  (6, S('부반 추모 공원', 'Bubanj Memorial Park', '제2차 세계 대전 때 이곳에서 총살된 1만 명이 넘는 사람들을 기리는 추모 공원입니다.', 'A memorial park to the more than 10,000 people shot here in the Second World War.', 'Memorijalni park Bubanj Niš', 30, 45, b='no', n='무료입니다. 시내에서 버스나 택시로 갑니다.|Free; take a bus or taxi from the centre.')),
 ],
 'golubac': [
  (6, S('투만 수도원', 'Tuman Monastery', '14세기에 세운 정교회 수도원으로, 세르비아 정교회에서 오스트로그 다음으로 많은 순례자가 찾습니다.', 'A 14th-century Orthodox monastery, the most visited pilgrimage site of the Serbian Church after Ostrog.', 'Manastir Tuman', 45, 60, b='no', n='차로 가는 편이 좋습니다. 단정한 옷을 입으세요.|Best reached by car; dress modestly.', group=('근교 당일치기', 'Day trip'))),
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
    c = place(c, 'belgrade', [(6, [(12, 'same')])])
    c = place(c, 'novi-sad', [(3, [(7, None)])])
    c = place(c, 'nis', [(3, [(6, None)])])

    c = place(c, 'golubac', [(5, [(6, 'same')])])
    wr('cities.ts', c)
    it = rd('itinerary-south.ts')
    R = [
     ("['칼레메그단과 구시가|Kalemegdan & old town', 1, 4, 9, 6, 2],", "['칼레메그단과 구시가|Kalemegdan & old town', 1, 4, 9, 6, 12, 2],"),
     ("  'novi-sad': { days: [['', 2, 4, 3, 1]]", "  'novi-sad': { days: [['', 2, 4, 7, 3, 1]]"),
     ("  nis: [1, 4, 3, 2, 5],", "  nis: [1, 4, 3, 2, 5, 6],"),
     ("['비미나치움|Viminacium', 5]] },", "['비미나치움|Viminacium', 5], ['투만 수도원|Tuman Monastery', 6]] },"),
    ]
    for a, b in R:
        assert it.count(a) == 1, a
        it = it.replace(a, b)
    wr('itinerary-south.ts', it)


if __name__ == '__main__':
    main()
