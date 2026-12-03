# Sprawdza sumy w tabelach budżetu we wnioskach .md: python3 narzedzia/sumy_budzetu.py plik.md [...]
import re,sys
def num(c):
    c=c.replace('*','').strip()
    if not re.fullmatch(r'[\d  ]+',c): return None
    return int(re.sub(r'\D','',c))
for path in sys.argv[1:]:
    lines=open(path).read().splitlines()
    print('==',path.split('/')[-1])
    tab=[]
    for i,l in enumerate(lines+['']):
        if l.startswith('|'):
            tab.append((i+1,[c for c in l.strip().strip('|').split('|')]))
            continue
        if tab:
            rows=[r for r in tab if not set(''.join(r[1]))<=set('-: ')]
            acc=None
            for ln,cells in rows[1:]:
                label=' '.join(cells).lower()
                vals=[num(c) for c in cells]
                if 'razem' in label or 'dotacja**' in label or 'ogółem' in label:
                    if acc:
                        for k,v in enumerate(vals):
                            if v is not None and k in acc and acc[k]!=v:
                                print(f'  L{ln} kol{k}: wpisane {v}, suma {acc[k]}')
                    acc=None
                else:
                    if acc is None: acc={}
                    for k,v in enumerate(vals):
                        if v is not None and k>0: acc[k]=acc.get(k,0)+v
            tab=[]
