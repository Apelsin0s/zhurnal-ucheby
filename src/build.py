# Собирает один самостоятельный файл ucheba.html: стили, шрифты, данные и код внутри.
import re, base64, urllib.request
UA={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'}
get=lambda u: urllib.request.urlopen(urllib.request.Request(u,headers=UA)).read()
css=get('https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Golos+Text:wght@400..600&display=swap').decode()
css2=get('https://fonts.googleapis.com/css2?family=Dela+Gothic+One&display=swap&text='+urllib.request.quote('あ学言')).decode()
faces=[f for n,f in re.findall(r'/\* ([\w\[\]-]+) \*/\s*(@font-face \{.*?\})',css,re.S) if n in('latin','latin-ext','cyrillic')]
extra=re.findall(r'@font-face \{.*?\}',css2,re.S)
faces+=[f.replace('}',"  unicode-range: U+3042,U+5B66,U+8A00;\n}") for f in extra]
emb=lambda f: re.sub(r'url\((https:[^)]+)\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode(get(m[1])).decode()+')',f)
fonts='\n'.join(map(emb,faces))
h=open('index.html',encoding='utf8').read()
raw=h
h=re.sub(r'<link [^>]*(gstatic|googleapis)[^>]*>\n?','',h); h=re.sub(r'<meta name="claude:search"[^>]*>\n?','',h)
icon="data:image/svg+xml,"+urllib.request.quote("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path fill='#0a6a50' d='M0 0h16v16H0z'/><path fill='#7330a0' d='M16 0h16v16H16z'/><path fill='#d4213d' d='M0 16h16v16H0z'/><path fill='#1f3c96' d='M16 16h16v16H16z'/></svg>")
h=h.replace('</title>',f'</title>\n<link rel="icon" href="{icon}">\n<style>{fonts}\n.ask{{border:0;border-radius:14px;padding:24px;width:min(620px,calc(100vw - 32px));background:var(--bg);color:var(--ink)}}.ask::backdrop{{background:rgba(0,0,0,.55)}}.ask form{{display:grid;gap:16px}}</style>',1)
def slovnyk():
    # Словник: slovnyk/<мова>-N.txt, «# тема», далі слово|переклад|речення|переклад|речення|переклад. Японські ієрогліфи мають читання: 食(た)べます.
    import glob
    D={}; bad=[]
    for l in ('en','pl','jp'):
        T=[]; seen=set()
        for f in sorted(glob.glob(f'slovnyk/{l}-*.txt')):
            for n,line in enumerate(open(f,encoding='utf8').read().split('\n'),1):
                line=line.strip()
                if not line: continue
                if line[0]=='#': T.append([line[1:].strip(),[]]); continue
                z=line.split('|')
                if len(z) not in (6,8) or any(not c.strip() or c!=c.strip() for c in z): bad.append(f'{f}:{n} поля'); continue
                if re.search('[ыэёъЫЭЁЪ]',line): bad.append(f'{f}:{n} російська літера')
                if re.search('[а-яіїєґ]',''.join(z[2::2])+z[0],re.I): bad.append(f'{f}:{n} кирилиця в реченні')
                if l=='jp' and re.search(r'[\u4e00-\u9fff々]',re.sub(r'[\u4e00-\u9fff々]+\([\u3040-\u309f]+\)','',line)): bad.append(f'{f}:{n} ієрогліф без читання')
                if '//' in line or '<' in line: bad.append(f'{f}:{n} знаки')
                if z[0].lower() in seen: bad.append(f'{f}:{n} повтор {z[0]}')
                seen.add(z[0].lower()); T[-1][1].append(line)
        D[l]=T
    assert not bad,'\n'.join(bad[:40])
    print('словник',{l:sum(len(t[1]) for t in T) for l,T in D.items()},'тем',{l:len(T) for l,T in D.items()})
    return D
def varianty():
    # Інші правильні виправлення речень і завдання, які не можна вгадати: дивись varianty.txt.
    U=json_lessons(); D={}; bad=[]
    for n,x in enumerate(open('varianty.txt',encoding='utf8').read().split('\n'),1):
        if not x or x[0]=='#': continue
        r,*a=x.lstrip('-').split('|'); k,i=r.split(':'); i=int(i)
        try: b=U[k]['points'][i//100-1]['more']['b'][i%100]
        except Exception: bad.append(f'{n} немає завдання {r}'); continue
        if x[0]!='-' and (not a or any(not z or z.lower()==b[0].lower() or re.search('[а-яіїєґ]|//|<',z,re.I) for z in a)): bad.append(f'{n} {r}')
        if r in D: bad.append(f'{n} повтор {r}')
        D[r]=0 if x[0]=='-' else a
    assert not bad,'\n'.join(bad[:30])
    return D
def json_lessons():
    import json
    return json.load(open('uroki.json',encoding='utf8'))['lessons']
def sluh():
    # Аудіювання: sluh/<мова>.txt. «= рівень назва», далі речення|переклад і «? питання|правильна|хибна|хибна».
    D={}; bad=[]
    for l in ('en','pl','jp'):
        T=[]; names=set()
        for n,x in enumerate(open(f'sluh/{l}.txt',encoding='utf8').read().split('\n'),1):
            x=x.strip()
            if not x: continue
            if re.search('[ыэёъЫЭЁЪ]',x) or '//' in x or '<' in x: bad.append(f'{l}:{n} знаки')
            if x[0]=='=':
                m=re.match(r'= ([12]) (.+)$',x); T.append([int(m[1]),m[2],[],[]])
                if m[2]+m[1] in names: bad.append(f'{l}:{n} повтор назви')
                names.add(m[2]+m[1]); continue
            z=[c.strip() for c in x.lstrip('? ').split('|')]
            if x[0]=='?':
                T[-1][3].append(z)
                if len(z)!=4 or len(set(z))!=4 or not all(z): bad.append(f'{l}:{n} варіанти')
            else:
                T[-1][2].append('|'.join(z))
                if len(z)!=2 or not all(z) or re.search('[а-яіїєґ]',z[0],re.I): bad.append(f'{l}:{n} речення')
                if l=='jp' and re.search(r'[\u4e00-\u9fff々]',re.sub(r'[\u4e00-\u9fff々]+\([\u3040-\u309f]+\)','',z[0])): bad.append(f'{l}:{n} ієрогліф без читання')
        bad+=[f'{l} {t[1]}' for t in T if not t[2] or not t[3]]
        D[l]=T
    assert not bad,'\n'.join(bad[:40])
    print('аудіювання',{l:[sum(t[0]==k for t in T) for k in (1,2)] for l,T in D.items()})
    return D
def lessons_js():
    import json,zlib
    t=open('lessons.js',encoding='utf8').read(); d=json.loads(re.sub(r'^(\w+):(?=\{)',r'"\1":',t[t.index('{'):t.rindex('}')+1],flags=re.M).replace(',\n}','\n}'))
    assert d==json.load(open('uroki.json',encoding='utf8'))['lessons']
    rd=lambda f: json.load(open(f,encoding='utf8'))
    d={**d,'$':slovnyk(),'$l':sluh(),'$w':varianty(),'$z':rd('znaky.json'),'$v':rd('video.json'),'$r':rd('vymova.json')}
    r=json.dumps(d,ensure_ascii=False,separators=(',',':')).encode(); c=zlib.compressobj(9,zlib.DEFLATED,-15,9); z=c.compress(r)+c.flush()
    return open('zip.js',encoding='utf8').read().replace('ZLEN',str(len(r))).replace('ZDATA',base64.urlsafe_b64encode(z).decode())
def SRC(n):
    if n=='lessons.js': return lessons_js()
    t=open(n,encoding='utf8').read()
    if n=='app.js':
        # Окно микрофона: его страница лежит внутри журнала строкой.
        import json
        t=t.replace("'/*MICPAGE*/'",json.dumps(open('google/mic.html',encoding='utf8').read(),ensure_ascii=False).replace('</','<\\/').replace('<!DOCTYPE','<\\x21DOCTYPE'))
    return t
def js(m):
    t=SRC(m[1]); assert '</script' not in t and '<!--' not in t
    return '<script>\n'+t+'\n</script>'
h=re.sub(r'<script src="([\w.]+)"></script>',js,h)
open('ucheba.html','w',encoding='utf8').write(h); print(len(faces),'шрифтов,',len(h)//1024,'КБ')

# Версия для Google: код без встроенных шрифтов, «//» внутри скриптов экранированы (редактор Google принимает их за комментарий).
def gjs(m):
    t=SRC(m[1]); t='\n'.join(l for l in t.split('\n') if not l.lstrip().startswith('//')).replace('://',':\\/\\/')
    assert '//' not in t, [l for l in t.split('\n') if '//' in l][:3]
    return '<script>\n'+t+'\n</script>'
g=re.sub(r'<meta name="claude:search"[^>]*>\n?','',raw)
g=g.replace('</title>','</title>\n<style>.ask{border:0;border-radius:14px;padding:24px;width:min(620px,calc(100vw - 32px));background:var(--bg);color:var(--ink)}.ask::backdrop{background:rgba(0,0,0,.55)}.ask form{display:grid;gap:16px}</style>',1)
g=g.replace('<script src="app.js">','<script src="google/bridge.js"></script>\n<script src="app.js">')
g=re.sub(r'<script src="([\w./]+)"></script>',gjs,g)
open('google/index.html','w',encoding='utf8').write(g)
# Страница установки с кнопками «Скопировать».
import json
t=open('google/setup.html',encoding='utf8').read()
esc=lambda x: json.dumps(x,ensure_ascii=False).replace('</','<\\/').replace('<!--','<\\!--')
t=t.replace('/*CODE*/',esc(open('google/Code.gs',encoding='utf8').read())).replace('/*PAGE*/',esc(g))
open('ustanovka.html','w',encoding='utf8').write(t); print('Google:',len(g)//1024,'КБ, установка',len(t)//1024,'КБ')

# Папка site/ для открытого хранилища: отсюда журнал берёт обновления по кнопке. Новые партии уроков: файлы uroki-N.json с N больше PACK.
import os,glob,hashlib
app=open('app.js',encoding='utf8').read(); num=lambda k:int(re.search(r'const '+k+r' = (\d+);',app)[1])
os.makedirs('site',exist_ok=True); open('site/index.html','w',encoding='utf8').write(g)
packs=[]
for f in sorted(glob.glob('uroki-*.json'),key=lambda f:int(re.search(r'\d+',f)[0])):
    n=int(re.search(r'\d+',f)[0]); d=open(f,encoding='utf8').read()
    if n>num('PACK'): open('site/'+f,'w',encoding='utf8').write(d); packs.append(dict(n=n,f=f,c=len(json.loads(d)['lessons'])))
json.dump(dict(page=num('BUILD'),sha=hashlib.sha256(g.encode()).hexdigest(),packs=packs),open('site/versiya.json','w'))
print('site: версия',num('BUILD'),'партии',packs)
