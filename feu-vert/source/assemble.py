import time,re
S=open('base_v2.html').read();R=lambda f:open(f).read()
def entre(a,b):
    i=S.index(a);return S[i:S.index(b,i+len(a))]
class T(str):pass
def sub(t,*prs):
    for a,b in prs:
        assert t.count(a)>=1,a[:90];t=t.replace(a,b)
    return t
def ote(t,a,b,new=''):
    i=t.index(a);j=t.index(b,i);return t[:i]+new+t[j:]
tete=S[:S.index('/* ---------- Tracé')]
tete=sub(tete,('Tu pars en vacances. Au feu rouge, deux fourgons noirs s\'arrêtent derrière toi. Ils ne vont pas en vacances.','Tu attends au feu, un jour comme un autre. Un 4x4 noir s\'arrête derrière toi. Tu n\'as pas d\'arme, juste un demi-réservoir : trouve la sortie de la ville.'),
 ('Inspiré de FFX Runner (Officine Pixel). Ville, voitures et code originaux.','Remake libre de FFX Runner / On The Run : map, textures et sons d\'Officine Pixel, textures agrandies par le portage d\'ilianmilenov12-max. Voitures et moteur refaits. Le tout sous licence <a href="source/" style="color:#fff">GPL-3.0, sources ici</a>.'),
 ("grid-template-columns:auto 1fr;gap:4px 16px","grid-template-columns:auto 1fr;gap:4px 16px"))
tete=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="description" content="Remake libre de FFX Runner (On The Run) dans le navigateur : la map et le déroulé d\'origine, en solo ou à plusieurs.">',tete)
rendu=entre('/* ---------- Rendu','const MT={')
i=rendu.index('const cm=P(');rendu=rendu[:i]+'const SUN=new THREE.Vector3(-.62,.52,.42).normalize();\n'+rendu[rendu.index('\n',i)+1:]
i=rendu.index('const seaU=');rendu=rendu[:i]+rendu[rendu.index('/* Textures dessinées',i):]
i=rendu.index('const grainH=');rendu=rendu[:i]+'const mat=(o)=>SM({vertexColors:true,roughness:.92,envMapIntensity:.8,...o});\n'
rendu=re.sub(r"voitures\.bin\?v=\d+","voitures.bin?v=@V@",rendu)
rendu=sub(rendu,('/32767*2.7','/32767*4.5'),("'#dfcdb8'","'#d9cdbf'"),('maxFar:480','maxFar:420'))
mt="const MT={plain:mat({}),flat:mat({flatShading:true}),leaf:mat({roughness:.95,side:2,envMapIntensity:.5}),lamp:new THREE.MeshBasicMaterial({color:new THREE.Color(5,3.1,1.3),fog:false})};\n"
cons=entre('/* Constructeur','const chunk=')+entre('// Feuillage','const lamp=(ch')
fin=entre('for(const k in bk){','/* Tremplins')
veh=entre('/* ---------- Véhicules','function drive(')
veh=ote(veh,'const PLQ=','function car(',"const PLQ={rouge:[1.896,.42,-1.881,.44],fourgon:[2.551,.53,-2.471,.82],quatre:[2.222,.56,-2.192,.57],berline:[2.093,.42,-2.086,.47],break:[2.093,.42,-2.086,.47],puce:[1.733,.42,-1.726,.47]};let nciv=0;\n")
veh=sub(veh,("const van=kind==='van',k=van?'fourgon':","const quatre=kind==='van',gros=kind==='fourgon'||kind==='garevan',van=quatre||gros,k=quatre?'quatre':gros?'fourgon':"),("const wb=van?1.5:1.15","const wb=quatre?1.25:gros?1.5:1.15"),
 ("g.roof.position.set(0,2.23,-.98)","g.roof.position.set(0,quatre?2.03:2.23,quatre?-.7:-.98);g.roof.visible=false"),("if(kind==='van'){//","if(kind==='van'||kind==='fourgon'){//"),
 ("car('hero','#e23a24'),r:.95,m:1,max:47,acc:15.5","car('hero','#f5b80e'),r:.92,e:1.02,m:1,max:54,acc:17.5"))
i=veh.index('// bagages sur le toit');veh=veh[:i]+veh[veh.index('const head=',i):]
i=veh.index('const vans=[]');veh=veh[:i]+"""const vans=[],civs=[];const vanPool=['van','van','van','van','fourgon','fourgon'].map(k=>{const m=car(k,'#101216');m.userData.k=k;m.visible=false;return m});
"""+veh[veh.index('const mkV=',i):]
veh+= "monVan.roof.visible=true;\n"
apres=entre('function show(c,dt)','/* ---------- Bonus')
bonus=entre('/* ---------- Bonus','const item=(k,sm')+"""for(const[f,x,y,z]of MAP.bonus){const k=f?'fuel':'fix',g=ig[k].clone(),r=new THREE.Mesh(rgG,new THREE.MeshBasicMaterial({color:f?'#ffd257':'#7dffa8'})),g0=sol(x,z,y+1.5,3),Y=g0>-900&&abs(g0-y)<6?g0:y;r.rotation.x=PI/2;g.position.set(x,Y+1.05,z);const o=new THREE.Group();o.add(g);r.position.set(x,Y+.12,z);o.add(r);scene.add(o);items.push({k,o,g,x,y:Y,z,s2:RT[proche(x,z,LAP)[0]].s,on:true})}
"""
part=entre('/* ---------- Particules','/* ---------- Partie')
part+="""// sons d'origine
const SB={};let sonsOK=0;function sonsCharge(){if(sonsOK||!AC)return;sonsOK=1;for(const n of['CRASH3','crash','Treno','Benz','Mecc','gatewhine','SFXCamion','EXPLODE','impattosuolo'])fetch('sons/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b,d=>SB[n]=d,()=>{})).catch(()=>{})}
const son=(n,v=.5)=>{if(!AC||!SB[n])return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=SB[n];g.gain.value=v;s.connect(g).connect(au.m);s.start()};
"""
ctl=entre('const key={}','/* ---------- Multijoueur')
mpx=entre('/* ---------- Multijoueur','const aim=(c')
mpx=ote(mpx,'// circulation identique','const N=v','')
mpx=ote(mpx,'function civHit','// voitures des autres','')
mpx=sub(mpx,("?{r:1.08,m:1.7,max:46.5,acc:16.5,hero:0}:{r:.95,m:1,max:47,acc:15.5,hero:1}","?{r:1.02,e:1.25,m:1.6,max:53,acc:18.5,hero:0}:{r:.92,e:1.02,m:1,max:54,acc:17.5,hero:1}"),
 ("c.q=Q(c.x,c.z)||c.q;const g=s.gr&&c.q?ground(c.x,c.z,c.y,c.q):-50,ty=g>-40?g:s.y+s.vy*a;","c.sm=s.sm;c.q=c;const g=s.gr?sol(c.x,c.z,max(c.y,s.y)+.6):-1e3,ty=g>-900&&abs(g-s.y)<5?g:s.y+s.vy*a;if(!c.net){const T=c.tr??=[],l=T[T.length-1];if(!l||hypot(c.x-l.x,c.z-l.z)>2.5){T.push({x:c.x,z:c.z,y:c.y,h:c.h});c.tn=(c.tn||0)+1;if(T.length>260)T.shift()}}"),
 ("hp,(p.gr?1:0)]","hp,(p.gr?1:0)+2*Math.round(p.sm||0)]"),("gr:a[o+13]&1})","gr:a[o+13]&1,sm:floor(a[o+13]/2)})"),("s.hp,s.gr):o.push","s.hp,(s.gr?1:0)+2*(s.sm||0)):o.push"),
 ("for(const v of vans)o.push(","for(const v of vans)if(!v.cache)o.push("),("{net:1,r:1.08,m:1.7}","{net:1,r:1.04,e:1.3,m:1.7}"),
 ("if(state==='run'&&(mp.proie.q?.sm??0)-(player.q?.sm??0)>280)renfort()","if(state==='run'&&d>210)renfort()"),
 ("if(m.t==='civ'){onCiv(m);mp.link.all(m,P)}else if(m.t==='pont'&&mp.proie?.id===P.id){mp.pont=N(m.at)||clock();mp.link.all({t:'pont',at:mp.pont},P)}else if","if"),
 ("else if(m.t==='civ'&&mp.run)onCiv(m);else if(m.t==='pont')mp.pont=N(m.at);",""),
 ("Un joueur fuit en voiture rouge, les autres conduisent les fourgons.","Un joueur fuit en voiture jaune, les autres conduisent les 4x4 noirs."),("Tout le monde part en vacances en même temps, fourgons aux trousses. Le premier au péage gagne.","Tout le monde fuit en même temps, les 4x4 aux trousses. Le premier à franchir la dernière barrière gagne."),
 ("' est au péage'","' s\\'est échappé'"),("'péage en '","'échappé en '"),("'Péage franchi !'","'Échappé !'"),("'Premier au péage'","'Premier à la sortie'"),
 ("Tu pars en vacances. Au feu rouge, deux fourgons noirs s\\'arrêtent derrière toi.","Un 4x4 noir s\\'arrête derrière toi au feu. Trouve la sortie de la ville."),
 ("mp.nbVans=mp.mode==='convoi'?min(5,ids.length+1):max(0,4-ids.length);spawnT=mp.mode==='convoi'?1.5:3;","mp.nbVans=mp.mode==='convoi'?min(5,ids.length+1):max(0,4-ids.length);if(mp.host)for(let i=0;i<mp.nbVans;i++){const c=ajouteV(i%3===2?'fourgon':'van',i===1?'guet':'suit',dep(40,0));if(c)cacher(c,3+i*2.5)}"),
 ("last[0]=last[1]=null;flash();items.forEach(i=>{if(i.sm>s){","last[0]=last[1]=null;flash();items.forEach(i=>{if(i.s2>s){"))
mpx=ote(mpx,"const slot=id=>{","for(const id of ids){","""const slot=id=>{const o=mp.mode==='poursuite'?[g.proie,...ids.filter(i=>i!==g.proie)]:ids,k=o.indexOf(id);if(mp.mode==='poursuite'&&!k)return dep(0,0);const j=mp.mode==='poursuite'?k-1:k;return dep((mp.mode==='poursuite'?13:0)+floor(j/2)*8,j%2?-6:1)};
 const put=(c,id)=>{const p=slot(id);Object.assign(c,{x:p.x,y:p.y,z:p.z,h:p.h,vx:0,vz:0,vy:0,w:0});c.y=c.gp=sol(p.x,p.z,2,3);c.q=c;c.ri=0;c.sm=0;c.tr=[];c.tn=0};put(player,mp.id);camI=1;
 """)
mpx=ote(mpx,"else bagDef.forEach(","const tg=tag(","")
mpx=sub(mpx,(",'#1b1e25':mp.mode","\x00") if ",'#1b1e25':mp.mode" in mpx else ("mp.mode==='poursuite'?COL[0]:COL[l.col]);if(v)m.roof.material.color.set(COL[l.col]);","mp.mode==='poursuite'?COL[0]:COL[l.col]);if(v){m.roof.visible=true;m.roof.material.color.set(COL[l.col])}"),("{id,name:l.name","{id,e:v?1.25:1.02,name:l.name"),("r:v?1.08:.95,m:v?1.7:1","r:v?1.02:.92,m:v?1.6:1"),("COL=['#e23a24'","COL=['#f5b80e'"),("'#f0b429'","'#e23a24'"))
mpx=ote(mpx,"function renfort()","function mpEnd(","""function renfort(){const c=mp.proie;if(!c)return;if(!revient(player,c,20)){const T=c.tr;if(!T?.length)return;const q=T[max(0,T.length-14)];Object.assign(player,{x:q.x,z:q.z,y:q.y,h:q.h,vx:0,vz:0,vy:0,w:0,gp:q.y,gr:true})}hp=100;camI=1;last[0]=last[1]=null;msg('Renfort en route',0,1.4)}
function rattrape(t){const i=CPA[cp].i,s=CPA[cp].s;if(cp)pose(i);else{const p=dep(0,R(3));Object.assign(player,{x:p.x,z:p.z,h:p.h,vx:0,vz:0,vy:0,w:0,gr:true});player.y=player.gp=sol(p.x,p.z,2,3)}player.ri=i;player.sm=s;player.cool=2.5;seq.t2=false;seq.c2=0;hp=max(hp,75);fuel=max(fuel,75);caught=0;camI=1;last[0]=last[1]=null;flash();items.forEach(i=>{if(i.s2>s-20){i.on=true;i.o.visible=true}});if(t)msg(t+' : retour au point de passage',1,2)}
""")
mpx=mpx.replace("if(van)setBags(0);","")
aim=entre('const aim=(c','const choc=(c')
aim=re.sub(r"const want=hp>66.*?dropBag\(\)","",aim)
aim=sub(aim,('player.cool=.3','player.cool=.55'))
camx=S[S.index('/* ---------- Caméra, rétro'):]
camx=sub(camx,("const a=P(LS-10),t=","const a=dep(0,0),t="),(":P(LS-10):p",":dep(0,0):p") if ":P(LS-10):p" in camx else ("state==='title'?P(LS-10):p","state==='title'?dep(0,0):p"),
 ("const q=Q(tx,tz);if(q&&q.dep<.5){tx-=q.nx*(.5-q.dep);tz-=q.nz*(.5-q.dep)}","{const t=rayon(p.x,p.z,tx,tz,p.y+1.9);if(t<1){const k=max(.22,t-.12);tx=p.x+(tx-p.x)*k;tz=p.z+(tz-p.z)*k;ty+=(1-k)*.8}if(pousse(tx,tz,p.y+.9,.45,null)){tx+=ps.x;tz+=ps.z}const g=sol(tx,tz,p.y+1.5,2);if(g>-900)ty=max(ty,g+1.1)}"),
 ("function camera(dt){const p=player;","function camera(dt){const p=player;if(seq.cam>0||(state==='win'&&!mp)){const[a,b,f]=MAP.cams[seq.cam>0?'CameraPL1':'LastCamera'];cam.position.set(...a);cam.lookAt(...b);cam.fov=max(f,VW<VH?60:f)+(seq.cam>0?8:12);cam.updateProjectionMatrix();return}"),
 ("const paths=roads.map(r=>{const p=new Path2D();r.pts.forEach((a,i)=>i?p.lineTo(a.x,a.z):p.moveTo(a.x,a.z));return p});",""),
 ("$('fi').textContent=fines?'Amendes : '+fines+' €':'';","$('fi').textContent=isVan()?'':'Tour '+(seq.open?2:1)+' sur 2';"),
 ("g.lineWidth=16;g.strokeStyle='#ffffffd0';g.stroke(paths[0]);g.lineWidth=8;g.strokeStyle='#ff8f7f';for(let i=1;i<paths.length;i++)g.stroke(paths[i]);","g.fillStyle='#c9d2e4';g.fill(plan);{const i=player.ri|0,L=seq.open||isVan()?RT.length:LAP;g.lineWidth=7;g.lineJoin='round';g.strokeStyle='#ffcf33';g.beginPath();for(let k=i+1;k<min(L,i+75);k++)k===i+1?g.moveTo(RT[k].x,RT[k].z):g.lineTo(RT[k].x,RT[k].z);g.stroke()}"),
 ("for(const c of vans)if(c.hp>0){","for(const c of vans)if(c.hp>0&&!c.cache&&!c.guet){"),("g.scale(.95,.95)","g.scale(1.15,1.15)"),
 ("seaU.t.value=now;",""),("const q=Q(b.position.x,b.position.z),g=q?q.y+.2:-9;","const g=sol(b.position.x,b.position.z,b.position.y+1)+.2;"),
 ("player.q?.zone==='tunnel'&&player.q.sm>marks.tunnel+6&&player.q.sm<marks.corniche-22?1:0","player.zn===2&&!seq.cam&&player.gr&&state!=='win'?1:0"),
 ("sea.visible=!inT;",""),("drive(player,0,player.f>1?.25:0,0,0,dt/2)","drive(player,mp?0:.5,mp&&player.f>1?.25:0,0,0,dt/2)"),("for(const v of vans)if(started)show(v,dt);","for(const v of vans)if(started&&!v.cache)show(v,dt);"),
 ("sprites","sprites") if "sprites" in camx else ("state==='dead'&&player.y>-3","state==='dead'"),("lt=clock()-mp.t0;for(let i=0;i<4;i++)vansStep(dt/4)}","lt=clock()-mp.t0;for(let i=0;i<4;i++)vansStep(dt/4)}if(!mp){for(const v of vans)if(!v.cache&&!v.guet)drive(v,0,.6,0,0,dt)}"),
 ("P,Q,marks,mpp:()=>mp,vans,civs,roads,ML","P,RT,LAP,CPA,SPOTS,seq,sol,mpp:()=>mp,vans,items,ML"),("fines,bagN,cp,bang,retries","cp,retries,open:seq.open"))
camx=ote(camx," if(gate.v){"," for(let i=0;i<NP;i++)",""" baisse(0,seq.c1);baisse(2,seq.c2);for(const b of barrages)if(b.v){const v=b.v,q=b.position;v[1]-=20*dt;q.x+=v[0]*dt;q.y+=v[1]*dt;q.z+=v[2]*dt;const g=sol(q.x,q.z,q.y+1);if(q.y<=g){q.y=g;v[1]=abs(v[1])>3?-v[1]*.35:0;v[0]*=.8;v[2]*=.8;v[3]*=.6;v[4]*=.6;b.rotation.x+=(PI/2-b.rotation.x)*.12}else{b.rotation.x+=v[3]*dt;b.rotation.y+=v[4]*dt}}
 if(state==='win'&&!mp){seq.fin=min(1,(seq.fin||0)+dt/6);train.position.z=lerp(-358,70,seq.fin);seq.c2=1}
""")
camx=camx.replace("const mw=420","\nconst mw=420",1)
camx=sub(camx,("$('go').disabled=$('multi').disabled=false;$('go').textContent='Démarrer';","{let pr0=0;const ok=()=>{if(pr0)return;pr0=1;$('go').disabled=$('multi').disabled=false;$('go').textContent='Démarrer';window.__pret=1};pretF=ok;setTimeout(ok,25000)}"))
def pick(t): return t
js=tete+R('map.js')+rendu+mt+cons+R('monde.js')+fin+veh+R('phys.js')+apres+bonus+part+aim+R('jeu.js')+ctl+mpx+R('pas.js')+camx
js=js.replace("const rate=clamp(f/9","const rate=clamp(f/9")
v=str(int(time.time()));js=js.replace('@V@',v);js=re.sub(r"net\.js\?v=\d+","net.js?v="+v,js)
for bad in ('marks.','setBags','bagN','Q(c.','civs','roads','LS-','dropBag','bagDef','radars','gate.'):
    if bad in js: 
        for m in re.finditer(re.escape(bad),js): print('RESTE',bad,js[max(0,m.start()-60):m.start()+50].replace('\n','¶'))
open('../index.html','w').write(js);print(len(js))
