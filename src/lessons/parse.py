# Разбирает уроки из lessons/*.txt, проверяет вычисления (строки K:) и собирает файл для загрузки в журнал.
import re, json, glob, sys, math, statistics as st
L={};bad=[]
# Японське слово 料理（りょうり） у картці: спереду лише ієрогліфи, читання стає першим у перекладі.
FURI=re.compile(r'([\u4e00-\u9fff々]+[\u3040-\u309f]*)（([\u3040-\u30ff]+)）')
def wd(f,l,x,y):
    x,y=x.strip(),y.strip()
    if FURI.search(x): return dict(f=FURI.sub(r'\1',x),b=FURI.sub(r'\2',x)+', '+y)
    return dict(f=x,b=y)
for f in sorted(glob.glob('lessons/*.txt')):
    cur=None
    for n,line in enumerate(open(f,encoding='utf8').read().split('\n'),1):
        if not line.strip(): continue
        if line[0]=='@': cur=L.setdefault(line[1:].strip(),dict(goal='',points=[],examples=[],tasks=[],mistakes=[],cards=[],v=2)); continue
        k,_,v=line.partition(': '); a,s,b=(x.strip() for x in v.partition(' | '))
        two=lambda:(bad.append(f'{f}:{n} нет « | »') if not s else None)
        if k=='G': cur['goal']=v
        elif k=='P': two(); cur['points'].append(dict(h=a,t=b))
        elif k=='E': two(); cur['examples'].append(dict(a=a,b=b))
        elif k in 'TS' : two(); cur['tasks'].append(dict(q=a,a=b,**({'d':2} if k=='S' else {})))
        elif k=='W': two(); cur['write']=dict(q=a,a=b)
        elif k=='X': two(); cur['text']=dict(t=a,tr=b)
        elif k=='Q': two(); cur.setdefault('quest',[]).append(dict(q=a,a=b))
        elif k=='Y': two(); cur.setdefault('speak',[]).append(dict(q=a,a=b))
        elif k in ('t','s','q'):
            # Коротко: питання | правильно | неправильно | неправильно #пункт ~ пояснення
            body,_,ex=v.partition(' ~ '); m=re.match(r'^(.*?)(?: #((?:[a-z]+\d+\.)?\d+))?$',body.strip()); z=[c.strip() for c in m[1].split(' | ')]
            if len(z)<3 or len(set(z[1:]))<len(z)-1 or '' in z or (k!='q')!=bool(m[2]): bad.append(f'{f}:{n} {line[:60]}'); continue
            t=dict(q=z[0],a=z[1]+('' if not ex else ('' if z[1][-1] in '.?!' else '.')+' '+ex.strip()),o=z[1:],**({'d':2} if k=='s' else {}))
            if m[2]: t['ref']=m[2]
            cur.setdefault('quest',[]).append(t) if k=='q' else cur['tasks'].append(t)
        elif k=='V':
            for c in v.split('; '):
                x,e,y=c.partition(' = ')
                if not e: bad.append(f'{f}:{n} слово {c}')
                cur.setdefault('voc',[]).append(wd(f,n,x,y))
        elif k=='M': cur['mistakes'].append(v)
        elif k=='C':
            for c in v.split('; '):
                x,e,y=c.partition(' = ')
                if not e: bad.append(f'{f}:{n} карточка {c}')
                cur['cards'].append(wd(f,n,x,y))
        elif k=='K':
            try: ok=eval(v)
            except Exception as e: ok=False; v+=f' ({e})'
            if not ok: bad.append(f'{f}:{n} НЕВЕРНО {v}')
        else: bad.append(f'{f}:{n} ? {line[:50]}')
# Полные темы по одному правилу: lessons/deep/*.txt, «@en4.3», затем D: абзац, E: пример | разбор, B: неверно | верно | почему, t: задание | верно | неверно… ~ пояснение
DEEP={}
for f in sorted(glob.glob('lessons/deep/*.txt')):
    cur=None
    for n,line in enumerate(open(f,encoding='utf8').read().split('\n'),1):
        if not line.strip(): continue
        if line[0]=='@':
            i,_,p=line[1:].strip().partition('.'); cur=dict(d=[],e=[],b=[],q=[]); DEEP[line[1:].strip()]=cur
            if i not in L or not 1<=int(p)<=len(L[i]['points']) or 'more' in L[i]['points'][int(p)-1]: bad.append(f'{f}:{n} нет правила или повтор {line}'); continue
            L[i]['points'][int(p)-1]['more']=cur; continue
        k,_,v=line.partition(': '); z=[c.strip() for c in v.split(' | ')]
        if k=='D': cur['d'].append(v)
        elif k=='E' and len(z)==2: cur['e'].append(z)
        elif k=='B' and len(z)==3: cur['b'].append(z)
        elif k=='t':
            body,_,ex=v.partition(' ~ '); z=[c.strip() for c in body.split(' | ')]
            if len(z)<3 or len(set(z[1:]))<len(z)-1 or '' in z: bad.append(f'{f}:{n} {line[:60]}'); continue
            cur['q'].append(dict(q=z[0],a=z[1]+('' if not ex else ('' if z[1][-1] in '.?!' else '.')+' '+ex.strip()),o=z[1:]))
        else: bad.append(f'{f}:{n} ? {line[:60]}')
for k,c in DEEP.items():
    if len(c['d'])<2 or len(c['e'])<3 or len(c['b'])<2 or len(c['q'])<5: bad.append(f'{k} неполная тема '+str({a:len(b) for a,b in c.items()}))
print('полных тем',len(DEEP),'правил всего',{l:sum(len(x['points']) for i,x in L.items() if i[:2]==l) for l in('en','pl')})
# Слова без повторов внутри языка
seen={}; dup=0
for i in sorted(L,key=lambda i:(i[:2],int(i[2:]))):
    x=L[i]
    for c in x['cards']: seen.setdefault((i[:2],c['f'].lower()),i)
    own={c['f'].lower() for c in x['cards']}; v=[]
    for c in x.get('voc',[]):
        k=(i[:2],c['f'].lower())
        if k in seen or c['f'].lower() in own: dup+=1; continue
        seen[k]=i; v.append(c)
    if v: x['voc']=v
print('повторов слов убрано',dup,'слов',{l:sum(a==l for a,_ in seen) for l in('en','pl','jp')},'уроки, где мало слов',[(i,len(x.get('voc',[]))) for i,x in L.items() if i[:2] in('en','pl','jp') and len(x.get('voc',[]))<21][:60])
for i,x in L.items():
    lang=i[:2]
    if not(x['goal'] and len(x['points'])>=3 and len(x['examples'])>=2 and len(x['tasks'])>=8 and len(x['mistakes'])>=2 and len(x['cards'])>=8 and x.get('write')): bad.append(f'{i} неполный: '+str({k:len(v) for k,v in x.items() if isinstance(v,(list,str))}))
    if lang not in('ec',) and not(x.get('text') and x.get('quest') and x.get('speak')): bad.append(f'{i} нет текста или вопросов')
# Варианты ответа: lessons/*.o, по строке на задание, затем на вопрос к тексту. Первый вариант верный, #n пункт правила, «-» самопроверка.
O={};cur=None
for f in sorted(glob.glob('lessons/*.o')):
    for l in open(f,encoding='utf8').read().split('\n'):
        if not l.strip(): continue
        if l[0]=='@': cur=O.setdefault(l[1:].strip(),[])
        else: cur.append(l)
for i,x in L.items():
    for t in x['tasks']:
        r=t.pop('ref',None)
        if r:
            k,_,n=r.rpartition('.')
            if (k or i) not in L or not 1<=int(n)<=len(L[k or i]['points']): bad.append(f'{i} пункт {r}: '+t['q'][:40]); continue
            t['p']=r if k and k!=i else int(n)
    if x['tasks'] and 'o' in x['tasks'][0] and i not in O: continue
    it=[(0,t) for t in x['tasks']]+[(1,t) for t in x.get('quest',[])]; a=O.get(i,[])
    if len(a)!=len(it): bad.append(f'{i} вариантов {len(a)}, заданий {len(it)}'); continue
    for l,(qu,t) in zip(a,it):
        if l=='-': continue
        m=re.match(r'^(.*?)(?: #((?:[a-z]+\d+\.)?\d+))?$',l); o=[z.strip() for z in m[1].split(' | ')]
        if len(o)<2 or len(set(o))<len(o) or '' in o: bad.append(f'{i} варианты: {l}')
        t['o']=o
        if qu: continue
        k,_,n=(m[2] or '').rpartition('.')
        if not n or not 1<=int(n)<=len(L[k or i]['points']): bad.append(f'{i} пункт: {l}'); continue
        t['p']=f'{k}.{n}' if k and k!=i else int(n)
print(len(L),'уроков',{k:sum(i.startswith(k) for i in L) for k in('ec','en','pl','jp')}); print('\n'.join(bad) or 'ошибок нет')
json.dump(dict(app='pl-jp-tracker-v1',data={},lessons=L),open('uroki.json','w',encoding='utf8'),ensure_ascii=False)
# Тот же набор для встраивания в страницу: по уроку на строку.
if not bad:
    j=lambda x: json.dumps(x,ensure_ascii=False,separators=(',',':'))
    s='const LESSONS = {\n'+',\n'.join(f'{k}:{j(v)}' for k,v in L.items())+'\n};\n'
    assert '//' not in s and '/*' not in s and '*/' not in s and '</script' not in s
    open('lessons.js','w',encoding='utf8').write(s); print(len(s.encode())//1024,'КБ')
# Вторая партия отдельным файлом: ec28+, en14+, pl15+, jp7+
FIRST=dict(ec=27,en=13,pl=14,jp=6)
new={i:x for i,x in L.items() if int(i[2:])>FIRST[i[:2]]}
if not bad:
    json.dump(dict(app='pl-jp-tracker-v1',data={},lessons=new),open('uroki-2.json','w',encoding='utf8'),ensure_ascii=False); print('uroki-2.json:',len(new))
