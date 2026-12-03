import os
D=os.path.dirname(os.path.abspath(__file__))
exec(open(D+'/gen_si_tsv.py').read().split('TOWN=')[0])
K.update({'moroccan':('모로코 요리 레스토랑','Moroccan restaurant'),'seafood':('해산물 레스토랑','Seafood restaurant'),'lebanese':('레바논 요리 레스토랑','Lebanese restaurant'),'vegetarian':('채식 레스토랑','Vegetarian restaurant'),'brunch':('브런치 카페','Brunch café'),
 'indian':('인도 요리 레스토랑','Indian restaurant')})
TOWN={'meknes':'Meknes','ifrane':'Ifrane','tetouan':'Tetouan','asilah':'Asilah','al-hoceima':'Al Hoceima','el-jadida':'El Jadida','ouarzazate':'Ouarzazate','tinghir':'Tinghir','agadir':'Agadir','taroudant':'Taroudant','marrakech':'Marrakech','fez':'Fez','rabat':'Rabat','casablanca':'Casablanca','tangier':'Tangier','chefchaouen':'Chefchaouen','essaouira':'Essaouira','merzouga':'Merzouga'}
out=[]
for l in open(D+'/ma_c26_rows.txt').read().strip().split('\n'):
  city,k,name,addr,kind,rc=l.split('|'); kk,ke=K[kind]; r,n=rc.split('/')
  a=(addr+', ' if addr else '')+TOWN[city]+', Morocco'
  out.append('\t'.join([city,k,name,a,f'{kk}. 구글 지도 평점 {r}(리뷰 {n}개).',f'{ke}. Rated {r} on Google Maps ({n} reviews).','']))
open(D+'/ma_c26_places_2026-12-03.tsv','w').write('\n'.join(out)+'\n'); print(len(out))
