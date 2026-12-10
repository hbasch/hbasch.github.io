# Prépare les sons ElevenLabs : coupe, débruite, refait les motifs, égalise, boucle sans raccord.
import subprocess, numpy as np, os
from scipy.signal import butter, sosfiltfilt
SR = 44100; B = 'son/brut/'; S = 'son/sons/'
def lire(n, hp=90, bruit=12):
    f = f'highpass=f={hp}' + (f',afftdn=nr={bruit}:nf=-45:tn=1' if bruit else '')
    g = np.abs(np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',B+n+'.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)).max()
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',B+n+'.mp3','-af',f'volume={0.7/g},'+f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
def couper(x, db=-34, av=.004, ap=.06):
    e = np.sqrt(np.convolve(x*x, np.ones(441)/441, 'same')); i = np.where(e > e.max()*10**(db/20))[0]; return x[max(0,i[0]-int(av*SR)):i[-1]+int(ap*SR)]
def fondu(x, a=.004, r=.05):
    x = x.copy(); na, nr = int(a*SR), min(len(x)//2,int(r*SR)); x[:na] *= np.linspace(0,1,na); x[-nr:] *= np.cos(np.linspace(0,np.pi/2,nr))**2; return x
def hauteur(x, k): return np.interp(np.arange(0, len(x)-1, k), np.arange(len(x)), x)
def poser(l, duree):
    y = np.zeros(int(duree*SR)); 
    for t, x, v in l: i = int(t*SR); n = min(len(x), len(y)-i); y[i:i+n] += x[:n]*v
    return fondu(y, .002, .04)
def ecrire(n, x, vise=.18, kb=96):
    s = np.sort(np.abs(x)); a = x[np.abs(x) > s[-1]*.03]; x = x*min(.89/s[-1], vise/np.sqrt((a*a).mean())); p = subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a',f'{kb}k',S+n+'.mp3'],input=x.astype(np.float32).tobytes()); print(n, round(len(x)/SR,2),'s', 'crête',round(float(np.abs(x).max()),2))
def fonda(x):
    n = len(x)//2; w = x[n-8192:n+8192]*np.hanning(16384); f = np.abs(np.fft.rfft(w)); return round(float(np.argmax(f)*SR/16384))
os.makedirs(S, exist_ok=True)
c = couper(lire('canard', 200)); ecrire('canard', poser([(0,fondu(c),.9),(.27,fondu(hauteur(c,.94)),1)], .27+len(c)/SR+.05))
c = fondu(couper(lire('cloche', 220, 20), -30), .002, .25); ecrire('cloche', poser([(0,c,.85),(.34,hauteur(c,1.0),1),(.68,hauteur(c,.985),.8)], .68+min(.9,len(c)/SR)))
c = fondu(couper(lire('klaxon', 150), -28)[:int(.42*SR)], .003, .12); ecrire('klaxon', poser([(0,fondu(c[:int(.17*SR)],.003,.05),.9),(.25,c,1)], .72))
c = couper(lire('hibou', 180), -30); print('hibou', fonda(c), 'Hz'); ecrire('hibou', poser([(0,fondu(c[:int(.26*SR)],.02,.1),.85),(.46,fondu(c,.02,.2),1)], .46+len(c)/SR))
c = couper(lire('ocarina', 250), -26); print('ocarina', fonda(c), 'Hz'); d = int(.24*SR); ecrire('ocarina', poser([(0,fondu(hauteur(c[:int(d*1.1)],1.0),.015,.07),.85),(.26,fondu(hauteur(c[:int(d*1.35)],1.26),.015,.07),.9),(.52,fondu(hauteur(c[:int(.75*SR)],1.498),.015,.18),1)], 1.08))
c = couper(lire('sifflet', 250), -26); print('sifflet', fonda(c), 'Hz'); k = .74; ecrire('sifflet', poser([(0,fondu(hauteur(c[:int(.2*SR)],k),.02,.09),.85),(.36,fondu(hauteur(c[:int(.5*SR)],k),.02,.2),1)], 1.1))
ecrire('etang', fondu(couper(lire('etang', 250, 18), -30), .02, .2)); ecrire('clocher', fondu(couper(lire('clocher', 70), -40), .002, 1.2), .16); ecrire('retrouve', fondu(couper(lire('retrouve', 120)), .002, .3)); ecrire('fini', fondu(couper(lire('fini', 90), -38), .004, .6), .15)
for n in ('herbe','gravier','eau'): ecrire(n, fondu(couper(lire(n, 90), -26)[:int(.38*SR)], .003, .12), .12, 80)
for n, hp in (('manege',110),('fontaine',250)): # boucle : 0,15 s de marge répétée de chaque côté
    x = lire(n, hp, 10); f = int(.4*SR); x = x[int(.03*SR):len(x)-int(.06*SR)]; t = np.linspace(0,np.pi/2,f); y = x[:-f].copy(); y[:f] = x[:f]*np.sin(t) + x[-f:]*np.cos(t); m = int(.15*SR); ecrire(n, np.concatenate([y[-m:], y, y[:m]]), .16 if n == 'manege' else .12, 96); print('  boucle', n, round(len(y)/SR, 4))
