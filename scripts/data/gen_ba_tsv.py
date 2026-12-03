import os
D=os.path.dirname(os.path.abspath(__file__))
exec(open(D+'/gen_si_tsv.py').read().split('TOWN=')[0])
K.update({'family':('가족 식당','Family restaurant'),'halal':('할랄 레스토랑','Halal restaurant')})
TOWN={'bihac':'Bihać','konjic':'Konjic','medjugorje':'Međugorje','stolac':'Stolac','tuzla':'Tuzla','livno':'Livno','cazin':'Cazin','fojnica':'Fojnica','bjelasnica':'Bjelašnica','jahorina':'Jahorina','foca':'Foča','prijedor':'Prijedor','doboj':'Doboj','bijeljina':'Bijeljina','brcko':'Brčko'}
out=[]
for l in open(D+'/ba_c26_rows.txt').read().strip().split('\n'):
  city,k,name,addr,kind,rc=l.split('|'); kk,ke=K[kind]; r,n=rc.split('/')
  a=(addr+', ' if addr else '')+TOWN[city]+', Bosnia and Herzegovina'
  out.append('\t'.join([city,k,name,a,f'{kk}. 구글 지도 평점 {r}(리뷰 {n}개).',f'{ke}. Rated {r} on Google Maps ({n} reviews).','']))
open(D+'/ba_c26_places_2026-12-03.tsv','w').write('\n'.join(out)+'\n'); print(len(out))
