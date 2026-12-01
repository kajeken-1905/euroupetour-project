import os,re
D=os.path.dirname(os.path.abspath(__file__))
K={'steak':('스테이크 하우스','Steakhouse'),'asian':('아시아 요리 레스토랑','Asian restaurant'),'modern':('현대 요리 레스토랑','Modern cuisine restaurant'),'pizza':('피자 식당','Pizza restaurant'),'rest':('레스토랑','Restaurant'),'bakery':('빵집','Bakery'),'cake':('케이크 가게','Cake shop'),'cafe':('카페','Café'),'esp':('에스프레소 바','Espresso bar'),'roast':('직접 원두를 볶는 커피숍','Coffee roastery café'),'dessert':('디저트 가게','Dessert shop'),'coffee':('커피숍','Coffee shop'),'brewery':('직접 맥주를 빚는 양조장 식당','Brewpub restaurant'),'pastry':('과자점','Pastry shop'),'trdelnik':('트르들로(굴뚝빵) 가게','Trdelník (chimney cake) shop'),'pie':('파이 가게','Pie shop'),'fish':('생선 요리 레스토랑','Fish restaurant'),'hungarian':('헝가리 요리 레스토랑','Hungarian restaurant'),'easteu':('동유럽 요리 레스토랑','Eastern European restaurant'),'icecream':('아이스크림 가게','Ice-cream shop'),'italian':('이탈리아 요리 레스토랑','Italian restaurant'),'nepal':('네팔 요리 식당','Nepalese restaurant'),'american':('미국식 레스토랑','American restaurant'),'czech':('체코 요리 레스토랑','Czech restaurant'),'vietnamese':('베트남 요리 식당','Vietnamese restaurant'),'thai':('태국 요리 레스토랑','Thai restaurant'),'choc':('초콜릿 가게','Chocolate shop'),'bistro':('비스트로','Bistro'),'tearoom':('찻집','Tea room'),'burger':('햄버거 식당','Burger restaurant'),'lunch':('점심 식당','Lunch restaurant')}
TOWN={'trnava':'Trnava','piestany':'Piešťany','skalica':'Skalica','bojnice':'Bojnice','komarno':'Komárno','zilina':'Žilina','liptovsky-mikulas':'Liptovský Mikuláš','ruzomberok':'Ružomberok','oravsky-podzamok':'Oravský Podzámok','martin':'Martin','zvolen':'Zvolen','kremnica':'Kremnica','presov':'Prešov','kezmarok':'Kežmarok','stara-lubovna':'Stará Ľubovňa','roznava':'Rožňava'}
out=[]
for l in open(D+'/sk_c26_rows.txt').read().strip().split('\n'):
  city,k,name,addr,kind,rc=l.split('|')
  name=name.replace(' + ',' & '); kk,ke=K[kind]; r,n=rc.split('/')
  a=addr if TOWN[city] in addr and city=='oravsky-podzamok' else f'{addr}, {TOWN[city]}'
  out.append('\t'.join([city,k,name,a+', Slovakia',f'{kk}. 구글 지도 평점 {r}(리뷰 {n}개).',f'{ke}. Rated {r} on Google Maps ({n} reviews).','']))
open(D+'/sk_c26_places_2026-11-30.tsv','w').write('\n'.join(out)+'\n'); print(len(out))
