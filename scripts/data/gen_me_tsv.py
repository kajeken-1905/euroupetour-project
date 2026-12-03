import os
D=os.path.dirname(os.path.abspath(__file__))
exec(open(D+'/gen_si_tsv.py').read().split('TOWN=')[0])
K.update({'family':('가족 식당','Family restaurant'),'fine':('고급 레스토랑','Fine-dining restaurant')})
TOWN={'niksic':'Nikšić','danilovgrad':'Danilovgrad','risan':'Risan','tivat':'Tivat','sveti-stefan':'Sveti Stefan','petrovac':'Petrovac na Moru','bar':'Bar','virpazar':'Virpazar','pluzine':'Plužine','pljevlja':'Pljevlja','kolasin':'Kolašin','bijelo-polje':'Bijelo Polje','berane':'Berane','rozaje':'Rožaje','plav':'Plav'}
out=[]
for l in open(D+'/me_c26_rows.txt').read().strip().split('\n'):
  city,k,name,addr,kind,rc=l.split('|'); kk,ke=K[kind]; r,n=rc.split('/')
  a=(addr+', ' if addr else '')+TOWN[city]+', Montenegro'
  out.append('\t'.join([city,k,name,a,f'{kk}. 구글 지도 평점 {r}(리뷰 {n}개).',f'{ke}. Rated {r} on Google Maps ({n} reviews).','']))
open(D+'/me_c26_places_2026-12-03.tsv','w').write('\n'.join(out)+'\n'); print(len(out))
