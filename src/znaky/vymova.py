# Вимова українськими літерами для японського тексту з читанням у дужках: 食（た）べます -> табемас
import re
from sudachipy import dictionary, tokenizer
TK=dictionary.Dictionary().create(); MODE=tokenizer.Tokenizer.SplitMode.C
B={}
for row,c in (('あいうえお',''),('かきくけこ','к'),('がぎぐげご','г'),('さしすせそ','с'),('ざじずぜぞ','дз'),('ただてと','т'),('なにぬねの','н'),('はひふへほ','х'),('ばびぶべぼ','б'),('ぱぴぷぺぽ','п'),('まみむめも','м'),('らりるれろ','р')):
    if len(row)==5:
        for k,v in zip(row,'аіуео'): B[k]=c+v
B.update(dict(た='та',ち='ті',つ='цу',て='те',と='то',だ='да',ぢ='дзі',づ='дзу',で='де',ど='до',ふ='фу',や='я',ゆ='ю',よ='йо',わ='ва',を='о',ん='н',ゔ='ву'))
SY=dict(ゃ='я',ゅ='ю',ょ='ьо'); SM=dict(ぁ='а',ぃ='і',ぅ='у',ぇ='е',ぉ='о')
TIME={'きょう','あした','きのう','いま','けさ','こんばん','ゆうべ','まいにち','らいしゅう','せんしゅう','ぜんぶ','たくさん','みんな','いつも','ときどき','はじめて','いちばん'}
WORDS=set()
FIX=((r'\b(до|суй|кін|ка|моку|ніті|гецу) йо:бі',r'\1йо:бі'),(r'\bка іся',r'кайся'),(r'\bха насі','ханасі'),(r'\bма до(?=но| |$)','мадо '),(r'\bто нарі','тонарі'),(r'\bка іма(с|сіта|сен|сьо:)\b',r'кайма\1'),(r'\bде мо(?=[, ]| $)','демо'),(r'\bда кара\b','дакара'),(r'\bсоре кара\b','сорекара'),(r'ку най\b','кунай'),(r'\bнан дес\b','нан дес'),(r' (та|да)рі\b',r'\1рі'),(r'\bно де\b','ноде'),('хіко:кіха','хіко:кі ва'),('сюку да і','сюкудай'),(r'\bйон да\b','йонда'),(r'  +',' '))
hira=lambda t:''.join(chr(ord(c)-96) if 'ァ'<=c<='ヴ' else c for c in t)
def word(k,verb=False):
    k=hira(k); o=''; i=0; dbl=False
    while i<len(k):
        c=k[i]; n=k[i+1] if i+1<len(k) else ''
        if c=='っ': dbl=True; i+=1; continue
        if c=='ー': o+=':' if o and o[-1] in 'аіуеоюя' else ''; i+=1; continue
        s=B.get(c)
        if s is None: o+=SM.get(c,SY.get(c,c)); i+=1; continue
        if n in SY and n:
            s=s[:-1]+SY[n]; i+=1
        elif n in SM and n:
            v=SM[n]
            s={'てぃ':'ті','でぃ':'ді','ふぁ':'фа','ふぃ':'фі','ふぇ':'фе','ふぉ':'фо','うぃ':'ві','うぇ':'ве','うぉ':'во','ちぇ':'че','しぇ':'ше','じぇ':'дже','つぁ':'ца','とぅ':'ту','どぅ':'ду','ゔぁ':'ва','ゔぃ':'ві','ゔぇ':'ве','ゔぉ':'во'}.get(c+n,s[:-1]+v); i+=1
        elif c in 'あいうえお' and o and o[-1] in 'аіуеоюя':
            p={'я':'а','ю':'у'}.get(o[-1],o[-1])
            if (p==s or (p,c)==('о','う') or (p,c)==('е','い')) and not (verb and i==len(k)-1) and c not in 'い'[:0]:
                s=':'
            elif c=='い' and p!='і': s='й'
        if dbl:
            s=(s[0] if s[:2]!='дз' else 'д')+s; dbl=False
        o+=s; i+=1
    if dbl: o+=''
    o=re.sub(r'н(?=[мпб])','м',o)
    return o
GRP=re.compile(r'([\u4e00-\u9fff々〆ヶ0-9０-９]+)[（(]([\u3040-\u30ffー]+)[)）]')
def tr(t):
    t=re.sub(r'[（(](?=[^\u3040-\u30ff])[^)）]*[)）]','',t)
    surf='';rd=[]
    p=0
    for m in list(GRP.finditer(t))+[None]:
        seg=t[p:m.start()] if m else t[p:]
        for c in seg: surf+=c; rd.append(c)
        if not m: break
        for j,c in enumerate(m[1]): surf+=c; rd.append(m[2] if j==0 else None)
        p=m.end()
    toks=[];pos=0
    for x in TK.tokenize(surf,MODE):
        a=pos; pos+=len(x.surface())
        if rd[a] is None if a<len(rd) else False:
            toks[-1][1]=pos; toks[-1][3]+=x.surface(); continue
        toks.append([a,pos,x.part_of_speech(),x.surface()])
    # склеювання хибних розрізів у суцільній кані
    J=[]; pre=False
    for z in toks:
        k=''.join(r for r in rd[z[0]:z[1]] if r); q=z[2]
        if not re.search(r'[\u3040-\u30ff]',k): J.append(z+[False]); pre=False; continue
        L=J[-1] if J else None; lk=''.join(r for r in rd[L[0]:L[1]] if r) if L else ''; lq=L[2] if L else ('',)
        g=pre or (L and re.search(r'[\u3040-\u30ff]',lk) and (k[0] in 'ゃゅょっャュョッー' or lk[-1] in 'っッ' or (lq[0]=='名詞' and q[0]=='名詞' and len(lk)<5 and len(k)<5 and not (lk in TIME or k in TIME)) or (lq[0]=='接頭辞')))
        pre=False
        if q[0]=='助詞' and k in('か','の') and L and lq[0]=='助詞' and lk in('は','を','が','も','で','に'): pre=True; g=False
        if g: L[1]=z[1]; L[2]=q if lq[0]=='接頭辞' else L[2]; continue
        J.append(z+[False])
    toks=[z[:4] for z in J]
    if t.strip('。') in WORDS and not ('の' in t[1:-1] and len(t)>4): toks=[[0,len(surf.rstrip('。')),('名詞',''),'']]+([[len(surf)-1,len(surf),('補助記号',),'。']] if surf.endswith('。') else [])
    out=''
    for a,b,ps,sf in toks:
        k=''.join(r for r in rd[a:b] if r); q=ps[0]
        if not re.search(r'[\u3040-\u30ff]',k) or k=='・':
            z={'。':'.','、':',','「':' «','」':'»','『':' «','』':'»','？':'?','！':'!','〜':'…','・':' ','…':'…','　':' ','：':':','（':'(','）':')','＋':'+','＝':'='}
            out+=''.join(z.get(c,c) for c in k); continue
        if q=='助詞' and k=='は': w='ва'
        elif q=='助詞' and k=='へ': w='е'
        elif k in('こんにちは','こんばんは'): w=word(k)[:-2]+'ва'
        elif k in('では','には','とは'): w=word(k[:-1])+(' ва' if q!='接続詞' else 'ва')
        else: w=word(k,'v' if q=='動詞' else ('adj' if q=='形容詞' else False))
        w=re.sub('десу$','дес',w); w=re.sub('масу$','мас',w)
        glue=(q=='助動詞' and not k.startswith(('です','でし','だ','じゃ','で'))) or (q=='助詞' and ps[1]=='接続助詞' and k in('て','で','ば','ちゃ','たり','だり')) or (q=='接尾辞') or (q=='動詞' and ps[1]=='非自立可能' and k in('ます',))
        out+=('' if glue or not out or out[-1] in ' «' else ' ')+w
    out=re.sub(r'\s+([.,?!:»])',r'\1',out); out=re.sub(r'([.,?!])(?=[^\s.,?!»])',r'\1 ',out)
    for a,b in FIX: out=re.sub(a,b,out)
    out=re.sub('мас та','масіта',out)
    return re.sub(r'\s+',' ',out).strip()
if __name__=='__main__':
    import sys
    for l in sys.stdin: print(tr(l.strip()),'|',l.strip()[:70])
