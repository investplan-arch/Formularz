# Lektor frazami: każda fraza osobno, kilka ujęć, wybór najczytelniejszego (whisper medium), pauzy między frazami
import json, subprocess, wave, os, re, difflib, array, itertools
import numpy as np
from faster_whisper import WhisperModel
M='/home/user/sma/piper/pl_PL-bass-high.onnx'; TMP='/home/user/sma/piper/f'; os.makedirs(TMP,exist_ok=True)
OUT='/home/user/Formularz/rolki/public/audio/niw.wav'
SLOWA='/home/user/Formularz/rolki/scenariusze/niw-slowa.json'
# zdania -> frazy: (mówione, napisy, wzorzec do oceny)
Z=[
 [("Masz fundację,","Masz fundację","masz fundację"),
  ("albo stowarzyszenie?","albo stowarzyszenie?","albo stowarzyszenie")],
 [("Wniosek do Narodowego Instytutu Wolności,","Wniosek do Narodowego Instytutu Wolności","wniosek do narodowego instytutu wolności"),
  ("złożysz tylko do szesnastego grudnia,","złożysz tylko do 16 grudnia,","złożysz tylko do 16 grudnia"),
  ("do dwunastej.","do 12.00.","do dwunastej")],
 [("Daje od trzydziestu,","Daje od 30","daje od trzydziestu"),
  ("do pięćdziesięciu tysięcy złotych,","do 50 tys. zł","do pięćdziesięciu tysięcy złotych"),
  ("na rozwój organizacji.","na rozwój organizacji.","na rozwój organizacji")],
 [("Liczy się rejestracja,","Liczy się rejestracja","liczy się rejestracja"),
  ("przed pierwszym listopada,","przed 1 listopada","przed pierwszym listopada"),
  ("dwa tysiące dwadzieścia cztery.","2024.","2024"),
  ("Przychód nie ma znaczenia.","Przychód nie ma znaczenia.","przychód nie ma znaczenia")],
 [("Napisz hasło Niw,","Napisz hasło NIW","napisz hasło niw"),
  ("w wiadomości do Kapitałowni.","w wiadomości do Kapitałowni.","w wiadomości do kapitałowni")],
]
P_FRAZA=0.22; P_ZDANIE=0.45; START=0.15
wm=WhisperModel('medium',compute_type='int8')
def norm(t): return re.sub(r'[^0-9a-ząćęłńóśźż ]','',t.lower().replace('-',' ')).split()
def czytaj(p):
    w=wave.open(p); r=w.getframerate(); return r, array.array('h',w.readframes(w.getnframes()))
def przytnij(a,r,thr=400):
    s=next(k for k,v in enumerate(a) if abs(v)>thr); e=len(a)-next(k for k,v in enumerate(reversed(a)) if abs(v)>thr)
    a=a[max(0,s-int(0.03*r)):e+int(0.06*r)]
    n=int(0.015*r)  # łagodne wejście i wyjście, bez trzasków
    for k in range(min(n,len(a))): a[k]=int(a[k]*k/n); a[-1-k]=int(a[-1-k]*k/n)
    return a
def ocen(a,r,wz):
    x=np.array(a,dtype=np.float32)/32768; x=np.interp(np.arange(0,len(x),r/16000),np.arange(len(x)),x).astype(np.float32)
    x=np.concatenate([np.zeros(4000,np.float32),x,np.zeros(4000,np.float32)])
    txt=' '.join(s.text for s in wm.transcribe(x,language='pl',beam_size=5)[0])
    return difflib.SequenceMatcher(None,' '.join(norm(txt)),' '.join(norm(wz))).ratio(), txt
UST=[(1.08,0.5,0.5),(1.15,0.5,0.4),(1.08,0.667,0.8),(1.2,0.4,0.3)]
rate=None; out=array.array('h'); t=START; slowa=[]; raport=[]
for zi,zd in enumerate(Z):
    for fi,(mow,nap,wz) in enumerate(zd):
        best=None
        for ui,(ls,ns,nw) in enumerate(UST):
            for take in range(2):
                p=f'{TMP}/{zi}_{fi}_{ui}_{take}.wav'
                subprocess.run(['python3','-m','piper','-m',M,'-f',p,'--length-scale',str(ls),'--noise-scale',str(ns),'--noise-w-scale',str(nw)],input=mow.encode(),check=True,capture_output=True)
                r,a=czytaj(p); a=przytnij(a,r); sc,txt=ocen(a,r,wz)
                # przy remisie wolimy krótsze tempo bliższe naturalnemu
                if best is None or sc>best[0]+0.001: best=(sc,a,txt,(ls,ns,nw))
                if sc>=0.999: break
            if best[0]>=0.999: break
        sc,a,txt,u=best; rate=r
        if not out: out.extend([0]*int(START*r))
        dl=len(a)/r; toks=nap.split(); wagi=[len(x)+2 for x in toks]; c=t
        for x,wg in zip(toks,wagi):
            d=dl*wg/sum(wagi); slowa.append({'w':x,'s':round(c,2),'e':round(c+d,2)}); c+=d
        raport.append((round(sc,2),u,mow,txt.strip()))
        pauza=P_ZDANIE if fi==len(zd)-1 else P_FRAZA
        out.extend(a); out.extend([0]*int(pauza*r)); t+=dl+pauza
    print('zdanie',zi,'koniec',round(t-P_ZDANIE,2))
w=wave.open(OUT,'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(out.tobytes()); w.close()
json.dump(slowa,open(SLOWA,'w'),ensure_ascii=False)
for x in raport: print(x)
print('dlugosc',round(t,2))
