# Збирає дані про знаки: риски (KanjiVG, CC BY-SA 3.0), значення, підказки, відео, слова з ними. Результат: znaky.json, відео до правил: video.json
import re,json,glob,sys,os
sys.path.insert(0,os.path.dirname(__file__)); import vymova
H=os.path.dirname(os.path.abspath(__file__))+'/'; R=H+'../'
S=os.environ.get('KVG',H)  # тека з kvg/kanjivg-master; без неї риски беруться з готового znaky.json
OLD=json.load(open(R+'znaky.json')) if os.path.exists(R+'znaky.json') else {}
ok=json.load(open(H+'vok.json')); zv=json.load(open(H+'zvid.json')); L=json.load(open(R+'uroki.json'))['lessons']
good=lambda i:i and ok.get(i,[0])[0]==1
num=lambda s:(lambda v:v[1:] if v.startswith('0.') else '-'+v[2:] if v.startswith('-0.') else v)(('%.1f'%float(s)).rstrip('0').rstrip('.') or '0')
def path(d):
    o=''
    for c,a in re.findall(r'([A-Za-z])([^A-Za-z]*)',d):
        z=[num(x) for x in re.findall(r'-?\d*\.?\d+(?:e-?\d+)?',a)]; z=['0' if x in('-0','') else x for x in z]
        o+=c+''.join(x if n==0 or x[0]=='-' else ' '+x for n,x in enumerate(z))
    return o
def strokes(c):
    if not os.path.isdir(S+'kvg'): return OLD[c]['s']
    f=S+'kvg/kanjivg-master/kanji/%05x.svg'%ord(c); t=open(f,encoding='utf8').read()
    return '|'.join(path(d) for d in re.findall(r'<path [^>]*\sd="([^"]+)"',t))
# слова: зі словника і з уроків, найкоротші перші
FU=re.compile(r'([\u4e00-\u9fff々]+)\(([\u3040-\u30ff]+)\)')
W=[]
for f in sorted(glob.glob(R+'slovnyk/jp-*.txt'),key=lambda f:int(re.search(r'-(\d+)',f)[1])):
    for l in open(f,encoding='utf8'):
        if '|' in l: a,b=l.split('|')[:2]; W.append((a.strip(),b.strip()))
for i in sorted((k for k in L if k[:2]=='jp'),key=lambda k:(int(k[2:])<172,int(k[2:]))):
    for c in L[i]['cards']+L[i].get('voc',[]):
        m=re.match(r'^([\u3040-\u30ff]+)(?: / [^,]*)?, (.+)$',c['b'])
        if re.search('[\u4e00-\u9fff]',c['f']) and m: W.append((c['f']+'\t'+m[1],m[2]))
        elif not re.search('[\u4e00-\u9fff]',c['f']) and len(c['f'])>1: W.append((c['f'],c['b']))
W=[x for x in W if '\t' in x[0] and len(x[0].split('\t')[0])==1]+W
seen=set();WW=[]
for a,b in W:
    if '\t' in a: w,r=a.split('\t')
    else: w=FU.sub(r'\1',a); r=FU.sub(r'\2',a)
    if w in seen or re.search(r'[^\u3040-\u30ff\u4e00-\u9fff々]',w): continue
    seen.add(w); WW.append((w,r,b))
KN={c['f'] for i in ('jp1','jp173','jp174','jp175','jp2','jp176','jp177','jp3','jp178','jp4','jp179') for c in L[i]['cards']+L[i].get('voc',[])}
def words(c):
    z=[x for x in WW if c in x[0]]
    k='\u4e00'<=c<='\u9fff'
    z.sort(key=lambda x:(x[0]!=c,len(x[0])>4)) if k else z.sort(key=lambda x:(bool(re.search('[\u4e00-\u9fff]',x[0])),x[0] not in KN,not x[0].startswith(c),len(x[0])>4))
    out=[];rr=set()
    if k: 
        for x in z:          # спершу різні читання
            if len(out)<3: out.append(x)
    else: out=z[:3]
    return [[w,'' if w==r else r,b,vymova.tr(r)] for w,r,b in out]
vymova.WORDS|={r for _,r,_ in WW}|{w for w,_,_ in WW}
D={};nov=[]
for l in open(H+'znaky.txt',encoding='utf8').read().split('\n'):
    if not l or l[0]=='#': continue
    c,m,h=l.split('|'); v=zv.get(c,{})
    hv=next((i for i in v.get('h',[]) if good(i)),'')
    ex=[[i,t] for i,t in ((v.get('u'),'u'),(v.get('n'),'e'),((v.get('m') or [None])[0],'e')) if good(i)][:2]
    if not hv: nov.append(c)
    D[c]=dict(s=strokes(c),m=m,h=h,v=hv,**({'x':ex} if ex else {}),w=words(c))
for c in 'がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ':
    base=chr(ord(c)-(2 if c in 'ぱぴぷぺぽ' else 1)); p=c in 'ぱぴぷぺぽ'; v=zv.get(c,{})
    D[c]=dict(s=strokes(c),m=vymova.word(c),h=f'Це знайомий {base} «{D[base]["m"]}», до якого додали '+('маленький кружечок.' if p else 'дві маленькі риски.'),v=next((i for i in v.get('h',[]) if good(i)),''),w=words(c))
for c,m,h in (('ゃ','я','Маленьке や. Стоїть після знака на «і» і зливається з ним: き + ゃ = きゃ «кя».'),('ゅ','ю','Маленьке ゆ. し + ゅ = しゅ «сю».'),('ょ','ьо','Маленьке よ. ち + ょ = ちょ «тьо».'),('っ','пауза','Маленьке つ. Саме не звучить: затримай наступний приголосний.')):
    D[c]=dict(s=strokes(c),m=m,h=h,v=next((i for i in zv.get(c,{}).get('h',[]) if good(i)),''),w=words(c))
json.dump(D,open(R+'znaky.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
V={}
for l in open(H+'video.txt',encoding='utf8').read().split('\n'):
    if not l or l[0]=='#': continue
    k,i,g,t=l.split(' ',3); assert i in ok and good(i),l; n,_,p=k.partition('.'); assert n in L and int(p)<=len(L[n]['points']),l
    V.setdefault(k,[]).append([i,g,t,round(int(ok[i][3] or 0)/60) or 1])
json.dump(V,open(R+'video.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
# вимова: слова й речення уроків A1, увесь словник
T={}
def add(k,s=None):
    x=vymova.tr(s or k)
    if x and re.search('[а-яіїєґ]',x) and not re.search(r'[\u3040-\u30ff\u4e00-\u9fff]',x): T[k]=x
A1=['jp%d'%n for n in list(range(1,40))+list(range(172,182))]
for i in A1:
    x=L[i]
    for e in x['examples']: add(e['a'])
    for s in re.split(r'(?<=[.!?。])(?!」)\s*|(?<=[.!?。]」)\s*',x['text']['t']):
        if s.strip(): add(s.strip())
for i in (k for k in L if k[:2]=='jp'):
    for c in L[i]['cards']+L[i].get('voc',[]):
        if len(c['f'])<2: continue
        m=re.match(r'^([\u3040-\u30ff]+)(?: / [^,]*)?, ',c['b'])
        if not re.search('[\u4e00-\u9fff]',c['f']): add(c['f'])
        elif m: vymova.WORDS.add(m[1]); add(c['f'],m[1])
for f in glob.glob(R+'slovnyk/jp-*.txt'):
    for l in open(f,encoding='utf8'):
        z=l.strip().split('|')
        if len(z)>2: vymova.WORDS.add(FU.sub(r'\2',z[0])); add(z[0],FU.sub(r'\2',z[0])); [add(s) for s in z[2::2]]
for l in open(R+'sluh/jp.txt',encoding='utf8'):
    if l[0] not in '=?\n': add(l.split('|')[0].strip())
json.dump(T,open(R+'vymova.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print('знаків',len(D),'без відео руки',nov,'без слів',[c for c in D if not D[c]['w']],'відео до правил',sum(map(len,V.values())),'уроків з відео',len({k.split('.')[0] for k in V}),'без відео',[i for i in L if i[:2]=='jp' and not any(k.split('.')[0]==i for k in V)],'вимов',len(T),[os.path.getsize(R+f)//1024 for f in('znaky.json','video.json','vymova.json')])
