/* Ambiance sonore fabriquée en direct par le navigateur : aucun fichier audio. Coupée tant que le visiteur ne l'allume pas. */
export function creeSon(){
 let A,sortie,N,actif=false,g={},dernier=0,proch={blip:0,verre:0,oiseau:0,marteau:0,voix:0},etat={};
 const bruit=(s,f)=>{const b=A.createBuffer(1,A.sampleRate*s,A.sampleRate),d=b.getChannelData(0);f(d,A.sampleRate);return b};
 const boucle=(b,...n)=>{const q=A.createBufferSource();q.buffer=b;q.loop=true;let x=q;for(const k of n){x.connect(k);x=k}q.start(0,Math.random()*b.duration);return q};
 const filtre=(t,f,q=.7)=>{const b=A.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;return b},gain=v=>{const k=A.createGain();k.gain.value=v;return k};
 const vers=(p,v,t=.35)=>p.setTargetAtTime(v,A.currentTime,t);
 const cree=()=>{A=new(window.AudioContext||window.webkitAudioContext)();sortie=gain(0);const c=A.createDynamicsCompressor();c.threshold.value=-16;sortie.connect(c);c.connect(A.destination);
  N=bruit(5,d=>{let a=0,b=0,c_=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;a=.997*a+w*.03;b=.963*b+w*.11;c_=.57*c_+w*.35;d[i]=(a+b+c_)*.5}for(let i=0;i<2000;i++){const k=i/2000;d[i]=d[i]*k+d[d.length-2000+i]*(1-k)}});
  for(const k of['vent','cafe','cine','jeux','grillon','proche']){g[k]=gain(0);g[k].connect(sortie)}
  boucle(N,filtre('lowpass',380),g.vent);
  const v1=g.v1=gain(.5),v2=g.v2=gain(.3);boucle(N,filtre('bandpass',430,1.1),v1);boucle(N,filtre('bandpass',980,1.4),v2);v1.connect(g.cafe);v2.connect(g.cafe);
  // projecteur : la griffe qui tire le film, 18 fois par seconde, et le moteur
  boucle(bruit(1,(d,r)=>{for(let k=0;k<18;k++){const o=Math.floor(k*r/18);for(let i=0;i<r*.016;i++)d[o+i]+=(Math.random()*2-1)*Math.exp(-i/(r*.0028))*(k%2?.55:.8)}for(let i=0;i<d.length;i++)d[i]+=Math.sin(i/r*Math.PI*2*72)*.05}),filtre('bandpass',1700,.6),g.cine);
  // grillons
  boucle(bruit(2.4,(d,r)=>{for(const[f,t0,p,a]of[[4300,0,.52,.5],[4720,.21,.8,.3]])for(let t=t0;t<2.3;t+=p)for(let j=0;j<3;j++){const o=Math.floor((t+j*.045)*r);for(let i=0;i<r*.03&&o+i<d.length;i++)d[o+i]+=Math.sin(i/r*Math.PI*2*f)*Math.sin(Math.PI*i/(r*.03))*a}}),g.grillon)};
 const note=(f,d,v,type='sine',ou=g.proche,f2)=>{const t=A.currentTime,o=A.createOscillator(),k=gain(0);o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(v,t+.008);k.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(k);k.connect(ou);o.start(t);o.stop(t+d+.02)};
 const souffle=(d,v,f,type='bandpass',q=1,ou=g.proche)=>{const t=A.currentTime,s=A.createBufferSource(),k=gain(0),b=filtre(type,f,q);s.buffer=N;k.gain.setValueAtTime(v,t);k.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(k);k.connect(ou);s.start(t,Math.random()*4);s.stop(t+d+.02)};
 return{
  get actif(){return actif},
  bascule(){if(!A)cree();actif=!actif;if(actif)A.resume();vers(sortie.gain,actif?.9:0,.15);g.proche.gain.value=1;if(!actif)setTimeout(()=>{if(!actif)A.suspend()},700);return actif},
  /* e : proximités de 0 à 1 (cafe, cine, jeux, chantier), nuit, neige, dedans */
  maj(e){if(!actif)return;const t=performance.now();etat=e;if(t-dernier>120){dernier=t;const i=e.dedans;
    vers(g.vent.gain,i?.02:(e.neige?.24:.16)*(.75+.25*Math.sin(t/5200)),.6);vers(g.cafe.gain,i==='sabotage'?.62:i?0:e.cafe*.34);vers(g.cine.gain,i==='films'?.3:i?0:e.cine*.13);vers(g.jeux.gain,i?0:e.jeux*.5);vers(g.grillon.gain,i||!e.nuit||e.neige?0:.028);
    vers(g.v1.gain,.25+Math.random()*.6,.07);vers(g.v2.gain,.08+Math.random()*.42,.05)}
   if(t>proch.blip&&e.jeux>.05&&!e.dedans){const b=[262,330,392,523,659,784][Math.random()*6|0];note(b,.09,.09,'square',g.jeux);if(Math.random()<.5)setTimeout(()=>actif&&note(b*1.5,.12,.08,'square',g.jeux),95);proch.blip=t+260+Math.random()*1300}
   const c=e.dedans==='sabotage'?1:e.dedans?0:e.cafe;if(t>proch.verre&&c>.08){const f=2100+Math.random()*1500;note(f,.32,.035*c);note(f*1.52,.2,.018*c);proch.verre=t+900+Math.random()*3600}
   if(t>proch.oiseau&&!e.nuit&&!e.neige&&!e.dedans){const f=2600+Math.random()*1400;for(let i=0;i<3;i++)setTimeout(()=>actif&&note(f,.09,.022,'sine',g.proche,f*1.35),i*120);proch.oiseau=t+1800+Math.random()*4200}
   if(t>proch.marteau&&!e.nuit&&e.chantier>.12&&!e.dedans){for(let i=0;i<3;i++)setTimeout(()=>{if(actif){note(620,.1,.05*e.chantier,'triangle');souffle(.05,.14*e.chantier,1800)}},i*330);proch.marteau=t+4200+Math.random()*4000}},
  pas(neige){if(!actif)return;if(neige){souffle(.13,.2,1500+Math.random()*500,'bandpass',.8);setTimeout(()=>actif&&souffle(.08,.1,2600,'bandpass',1.2),45)}else souffle(.06,.2,420+Math.random()*160,'lowpass',1)},
  trouve(){if(actif)[523,659,784,1047].forEach((f,i)=>setTimeout(()=>note(f,.5,.12,'triangle'),i*85))},
  porte(){if(actif){souffle(.25,.16,300,'lowpass');note(1320,.7,.05);setTimeout(()=>note(1760,.8,.04),110)}},
  boum(){if(actif){souffle(1.1,.5,240,'lowpass',.5);setTimeout(()=>souffle(.8,.09,3800,'highpass',.5),160)}}}}
