import json, time, urllib.request, os, sys
S=os.path.dirname(os.path.abspath(__file__))
d=json.load(open('/home/user/Formularz/mailing/niw-2026-listy-rezerwowe.json'))
krsy=sorted({e['krs'] for k in d for e in d[k] if e.get('krs')})
cp=os.path.join(S,'krs_cache.json')
cache=json.load(open(cp)) if os.path.exists(cp) else {}
def get(k):
    for rej in ('S','P'):
        try:
            with urllib.request.urlopen(f'https://api-krs.ms.gov.pl/api/krs/OdpisAktualny/{k}?rejestr={rej}&format=json',timeout=20) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code==404: continue
            raise
    return None
n=0
for k in krsy:
    if k in cache: continue
    try:
        j=get(k)
        if j is None: cache[k]={'brak':True}
        else:
            o=j['odpis']; d1=o['dane']['dzial1']
            sa=d1.get('siedzibaIAdres',{})
            s6=json.dumps(o['dane'].get('dzial6',{}),ensure_ascii=False).lower()
            cache[k]={'nazwa':d1.get('danePodmiotu',{}).get('nazwa'),'mail':sa.get('adresPocztyElektronicznej'),
              'rej':o['naglowekA'].get('dataRejestracjiWKRS'),'miasto':sa.get('adres',{}).get('miejscowosc'),
              'likw':('likwidac' in s6) or ('rozwiązan' in s6) or ('upadło' in s6),
              'wykreslenie':o['naglowekA'].get('dataWykreslenia') or None,'forma':d1.get('danePodmiotu',{}).get('formaPrawna')}
    except Exception as e:
        cache[k]={'blad':str(e)[:100]}
    n+=1
    if n%25==0: json.dump(cache,open(cp,'w'),ensure_ascii=False); print(n,len(krsy),flush=True)
    time.sleep(0.25)
json.dump(cache,open(cp,'w'),ensure_ascii=False); print('KONIEC',len(cache))
