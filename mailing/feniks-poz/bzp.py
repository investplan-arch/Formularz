import json,re,time,urllib.request,urllib.parse,calendar,os,sys
OUT='bzp_org.json'; org=json.load(open(OUT)) if os.path.exists(OUT) else {}
TERMS=['Opieki Zdrowotnej','Przychodni','Ośrodek Zdrowia','Medyczn','ZOZ']
def get(url):
    for t in range(3):
        try: return json.load(urllib.request.urlopen(url,timeout=120))
        except Exception: time.sleep(5)
    return []
months=[(y,m) for y in (2026,2025,2024) for m in range(12,0,-1)]
for y,m in months:
    a=f'{y}-{m:02d}-01'; b=f'{y}-{m:02d}-{calendar.monthrange(y,m)[1]}'
    for term in TERMS:
        seen=set(); page=1
        while page<=30:
            q=urllib.parse.urlencode({'NoticeType':'ContractNotice','OrganizationName':term,'PublicationDateFrom':a,'PublicationDateTo':b,'PageSize':100,'PageNumber':page})
            d=get('https://ezamowienia.gov.pl/mo-board/api/v1/notice?'+q)
            nowe=[x for x in d if x['noticeNumber'] not in seen]
            if not nowe: break
            for x in nowe:
                seen.add(x['noticeNumber'])
                nip=re.sub(r'\D','',x.get('organizationNationalId') or '')
                h=x.get('htmlBody') or ''
                em=None
                i=h.find('poczty elektronicznej')
                if i>=0:
                    mm=re.search(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)+',re.sub(r'<[^>]+>',' ',h[i:i+600]))
                    em=mm.group(0).lower() if mm else None
                o=org.setdefault(nip,{'nazwa':x['organizationName'],'miasto':x.get('organizationCity'),'woj':x.get('organizationProvince'),'emails':{}})
                if em: o['emails'][em]=o['emails'].get(em,0)+1
            if len(d)<100: break
            page+=1
    json.dump(org,open(OUT,'w'),ensure_ascii=False)
    print(y,m,len(org),sum(1 for v in org.values() if v['emails']),flush=True)
