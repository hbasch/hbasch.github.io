function step(dt){const p=player,hunt=isVan();
 if(seq.cam>0&&!mp){seq.cam-=dt;seq.c1=max(0,seq.c1-dt/2.4);if(seq.cam<=0){camI=1;flash()}return}
 if(mp)lt=clock()-mp.t0;else lt+=dt;if(started)time+=dt;p.cool-=dt;
 let st=(key.R?1:0)-(key.L?1:0),th=key.U?1:0,br=key.D?1:0,hb=key.H;if(TAC){st=touch.x;th=touch.D||touch.H?0:1;br=touch.D;hb=touch.H}const gpd=navigator.getGamepads?.()[0];if(gpd){const a=gpd.axes[0]||0;if(abs(a)>.12)st=a;th=max(th,gpd.buttons[7]?.value||0);br=max(br,gpd.buttons[6]?.value||0);hb=hb||gpd.buttons[0]?.pressed}
 if(window.__auto){const v=hypot(p.vx,p.vz),t=P(p.sm+7+v*.32),d=aim(p,t.x,t.z),t2=P(p.sm+14+v*.8),bend=abs(aim(p,t2.x,t2.z));st=clamp(-d*3,-1,1);th=bend>.5&&v>18?0:1;br=bend>.6&&v>20?1:0;hb=0;p.as=v<2?(p.as||0)+dt:0;if(p.as>1)p.ar=.8;if((p.ar=(p.ar||0)-dt)>0){th=0;br=1;st=-st}}
 if(mp&&lt<(hunt?4.5:3.6))th=br=0;if(hunt){const e=mp.proie,d=e?hypot(e.x-p.x,e.z-p.z):0;p.boost=d>90?1.3:d>40?1.14:d>14?1.05:1;fuel=100}else p.boost=1;if(fuel<=0)th=0;drive(p,th,br,st,hb,dt);const v=hypot(p.vx,p.vz),S=situe(p,seq.open||hunt?RT.length:LAP),sm=p.sm=S.sm;p.q=p;
 if(started)fuel=max(0,fuel-(th*.72+.2)*dt);
 if(lt>3.6&&!p.green){p.green=1;setLight(true);if(p.z>LS_Z)tone(880,.25,.15)}if(!started&&(lt>3.6||(!mp&&p.z<LS_Z+6))){started=1;msg(hunt?'Attrape-le !':'Fonce !',0,1.2)}
 if(p.hit>4){const n=p.hit;noise(min(.7,n*.04),1400,.25);if(n>9)son('crash',min(.6,n*.03));sparks(p.x,p.y,p.z,min(14,n|0));shake=max(shake,min(1,n*.05));if(n>8)hurt((n-7)*.5)}
 if(p.land>7){son('impattosuolo',.6);shake=max(shake,.5);if(p.land>15)hurt((p.land-14)*.6);for(let i=0;i<8;i++)puff(p.x+R(),p.y+.2,p.z+R(),R(3),1,R(3),smoke,.8,2,.7)}p.land=0;
 if(!hunt){for(let i=CPA.length;--i>cp;)if(sm>=CPA[i].s&&S.ec<30&&(i<4||seq.open)){cp=i;break}suite(p,dt,sm);if(state!=='run')return}else seq.c1=0;
 for(const b of barrages)if(!b.v&&abs(b.position.x-p.x)<3.4&&abs(b.position.z-p.z)<3.4&&v>4){b.v=[p.vx*1.15+R(4),5+Math.random()*4,p.vz*1.15+R(4),R(6),R(6)];p.vx*=.95;p.vz*=.95;noise(.35,1800,.2);sparks(b.position.x,p.y,b.position.z,4)}
 if(mp)collide(p,hunt);vansStep(dt);
 if(!hunt)for(const i of items)if(i.on&&abs(i.x-p.x)<2.6&&abs(i.z-p.z)<2.6&&abs(i.y-p.y)<3.2){i.on=false;i.o.visible=false;if(i.k==='fuel'){fuel=min(100,fuel+22);son('Benz',.7)}else{hp=min(100,hp+30);son('Mecc',.7)}}
 const nearV=!hunt&&[...vans.filter(c=>!c.cache),...(mp?[...mp.cars.values()].filter(c=>c.van):[])].some(c=>c.hp>0&&hypot(c.x-p.x,c.z-p.z)<6);caught=started&&v<2.2&&nearV&&lt>7?caught+dt:max(0,caught-dt*2);if(caught>3)end(0,['Coincé','Ils t\'ont bloqué. Freine d\'un coup ou tourne à angle droit pour les envoyer dans le décor.']);
 if(hp<=0){hp=0;for(let i=0;i<24;i++)puff(p.x+R(),p.y+1,p.z+R(),R(4),4+R(2),R(4),i%3?dark:fire,1.2,3,1.6,.8);son('EXPLODE',.7);end(0,['Épave','Trop de chocs. Les clés vertes réparent la voiture.'])}
 if(fuel<=0&&v<1.5)end(0,['Panne sèche','Ramasse les jerricans jaunes le long du parcours.']);
 const sk=p.gr&&(p.slip>4.8||(hb&&v>7)||(br&&v>14));skids(sk);if(!hunt)TLh.color.setRGB(br?4.5:.75,br?.25:.04,br?.1:.02);if(sk&&Math.random()<.7)puff(p.x-sin(p.h)*1.3+R(.6),p.y+.15,p.z-cos(p.h)*1.3+R(.6),R(),.8,R(),smoke,.6,2,.8,.32);if(hp<35&&Math.random()<.35)puff(p.x+sin(p.h)*1.4,p.y+.9,p.z+cos(p.h)*1.4,R(),2,R(),dark,.35,1.4,.9,.4);
 if(p.zn===3&&v>8&&Math.random()<.5&&abs(p.x-703)<11)puff(p.x-sin(p.h)*1.4+R(.8),p.y+.2,p.z-cos(p.h)*1.4+R(.8),R(2),2.5,R(2),[.75,.85,.85],.35,.9,.6,.4,8);
 if(AC){const t=AC.currentTime,g=v<12?v/12:v<22?(v-12)/14+.25:v<35?(v-22)/18+.35:(v-35)/24+.4,f=52+g*105+(th?8:0);au.o.forEach(o=>o.frequency.setTargetAtTime(f*o.k*1.3,t,.05));au.lp.frequency.setTargetAtTime(350+th*700+v*20,t,.08);au.eg.gain.setTargetAtTime(fuel>0?.1+.07*th:.01,t,.08);au.sk.gain.setTargetAtTime(sk?.13:0,t,.05);au.wi.gain.setTargetAtTime(v*.002,t,.1)}}

