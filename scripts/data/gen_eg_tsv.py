import os
D=os.path.dirname(os.path.abspath(__file__))
exec(open(D+'/gen_si_tsv.py').read().split('TOWN=')[0])
K.update({'egypt':('이집트 요리 레스토랑','Egyptian restaurant'),'seafood':('해산물 레스토랑','Seafood restaurant'),'koshari':('코샤리 식당','Koshari restaurant'),
 'lebanese':('레바논 요리 레스토랑','Lebanese restaurant'),'falafel':('팔라펠 식당','Falafel restaurant'),'indian':('인도 요리 레스토랑','Indian restaurant'),
 'nubian':('누비아 요리 레스토랑','Nubian restaurant'),'family':('가족 식당','Family restaurant')})
TOWN={'cairo':'Cairo','luxor':'Luxor','aswan':'Aswan','alexandria':'Alexandria','hurghada':'Hurghada','abu-simbel':'Abu Simbel','rashid':'Rashid','faiyum':'Faiyum','bahariya':'Bahariya Oasis','el-quseir':'El Quseir','marsa-alam':'Marsa Alam','el-alamein':'El Alamein','siwa':'Siwa','sharm-el-sheikh':'Sharm El Sheikh','dahab':'Dahab'}
out=[]
for l in open(D+'/eg_c26_rows.txt').read().strip().split('\n'):
  city,k,name,addr,kind,rc=l.split('|'); kk,ke=K[kind]; r,n=rc.split('/')
  a=(addr+', ' if addr else '')+TOWN[city]+', Egypt'
  out.append('\t'.join([city,k,name,a,f'{kk}. 구글 지도 평점 {r}(리뷰 {n}개).',f'{ke}. Rated {r} on Google Maps ({n} reviews).','']))
open(D+'/eg_c26_places_2026-12-03.tsv','w').write('\n'.join(out)+'\n'); print(len(out))
