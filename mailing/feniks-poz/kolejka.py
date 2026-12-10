import json,re,sys
org=json.load(open('bzp_org.json'))
w=json.load(open('wnioski.json'))
tak={r['nip'] for r in w if r['sek']=='poz' or r.get('zak')=='TAK'}
odrz=json.load(open('/home/user/Formularz/mailing/feniks-poz-2027-odrzuceni.json'))['placowki']
odrz_nip={r['nip']:r for r in odrz}
bl=json.load(open('/home/user/Formularz/mailing/feniks-poz-2027-wariant-b.json'))['adresy']
wyslane={x['email'].lower() for x in bl}|{r['email'].lower() for r in odrz if r.get('wyslano') and r.get('email')}
b_nip={x['nip'] for x in bl}
NIE=re.compile(r'PSYCHIATR|ONKOLOG|UNIWERSYTE|KLINICZN|INSTYTUT|WOJEWÓDZKI SZPITAL|SPECJALISTYCZN|REHABILIT|DZIECIĘC|GRUŹLIC|PULMONOLOG|STACJA|POGOTOW|RATOWNICT|UZDROWISK|SANATOR|HOSPICJ|STOMATOL|OPIEKUŃCZO|LECZNIC.*UZALE|KARDIOLOG|ORTOPED|MEDYCYNY PRACY|SŁUŻBY|KRWIODAWSTW|DIAGNOSTYK|SAMORZĄD|URZĄD|GMINA|POWIAT|AKADEMIA|POLITECHNIKA|SZKOŁA|UNIWERSYTET|POMOCY SPOŁECZNEJ|WSPR|DZIECI|KSZTAŁCENIA|WOJEWÓDZKI|WOJEWÓDZKA|ZDROWIA PSYCHICZNEGO|UZALEŻ|PIELĘGNACYJNO',re.I)
TAK_=re.compile(r'OPIEKI ZDROWOTNEJ|PRZYCHODNI|OŚRODEK ZDROWIA|ZOZ|ZAKŁAD OPIEKI|SZPITAL POWIATOW|CENTRUM MEDYCZN|SZPITAL',re.I)
IMIENNY=re.compile(r'^[a-ząćęłńóśźż]+[._][a-ząćęłńóśźż]+@|^[a-z]{1,2}[a-z]{4,}@(?!.*(zoz|szpital|spzoz))',re.I)
OGOLNE=re.compile(r'^(zp|dzp|zam|przetarg|sekretariat|poczta|biuro|kancelaria|zamowien|administracja|dyrekcja|dyrektor|sekr|info|kontakt|rejestracja|szpital|spzoz|zoz|gzoz|mpz|dzial|zaopatrzen|dz|zamow|zampub|zamowienia|sz|office|ogolny|centrala)',re.I)
A=[];B=[]
for nip,o in org.items():
    n=o['nazwa']
    if nip in b_nip or (nip in tak and nip not in odrz_nip): continue
    if NIE.search(n) or not TAK_.search(n): continue
    em=[e.lower() for e,c in sorted(o['emails'].items(),key=lambda x:-x[1]) if OGOLNE.match(e)]
    em=[e for e in em if e not in wyslane]
    if not em: continue
    if any(x in em[0] for x in ('bielanski','onkologia','cmkp','coms.pl')): continue
    e=em[0]
    if nip in odrz_nip:
        r=odrz_nip[nip]
        if r.get('wyslano'): continue
        A.append({'nip':nip,'nazwa':r['nazwa'],'email':e,'odrzucony_w':r['odrzucony_w'],'powod':r['powod']})
    else:
        B.append({'nip':nip,'nazwa':n,'email':e,'woj':o.get('woj')})
json.dump({'A':A,'B':B},open('kolejka_nowa.json','w'),ensure_ascii=False,indent=1)
print(len(A),len(B))
for x in A: print('A',x)
for x in B[:200]: print('B',x['email'],'|',x['nazwa'][:70])
