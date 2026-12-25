// De vrais enregistrements (sons.mp3, positions dans sons.json), et quelques bruits fabriqués ici.
let A,M,S,muet=false;
export function eveille(){if(!A){A=new (window.AudioContext||window.webkitAudioContext)();M=A.createGain();M.gain.value=muet?0:.9;const c=A.createDynamicsCompressor();M.connect(c);c.connect(A.destination);charge();}if(A.state==='suspended')A.resume();}
export function coupe(x){muet=x;if(A)M.gain.setTargetAtTime(x?0:.9,A.currentTime,.05);}
const buf={};function bruit(d=1){const k=d;if(!buf[k]){const b=A.createBuffer(1,A.sampleRate*d,A.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;buf[k]=b;}const s=A.createBufferSource();s.buffer=buf[k];return s;}
function env(g,t,a,d,v){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);}
function souffle(t,f,q,a,d,v,type='bandpass'){const s=bruit(),b=A.createBiquadFilter(),g=A.createGain();b.type=type;b.frequency.value=f;b.Q.value=q;s.connect(b);b.connect(g);g.connect(S);env(g,t,a,d,v);s.start(t,Math.random()*.4);s.stop(t+a+d+.05);return b;}
function note(t,f,d,v,type='sine',f2){const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);o.connect(g);g.connect(S);env(g,t,.002,d,v);o.start(t);o.stop(t+d+.05);}
function fond(){const s=bruit(2);s.loop=true;const b=A.createBiquadFilter(),g=A.createGain();b.type='lowpass';b.frequency.value=170;g.gain.value=.035;s.connect(b);b.connect(g);g.connect(M);s.start();}
let B=null,P=null;
async function charge(){try{const [p,b]=await Promise.all([fetch('sons.json').then(r=>r.json()),fetch('sons.mp3').then(r=>r.arrayBuffer())]);B=await A.decodeAudioData(b);
  // le mp3 ajoute un petit blanc au début : on le mesure
  const x=B.getChannelData(0),k=B.sampleRate;let i=0;while(i<k*.3&&Math.abs(x[i])<.01)i++;const d=Math.max(0,Math.min(.08,i/k)-.006);for(const n in p)p[n][0]+=d;P=p;lieu();}catch(e){P=null;}}
function vrai(n,v=1,vit=1,boucle=false,quand=0){const [o,d]=P[n],s=A.createBufferSource(),g=A.createGain();s.buffer=B;s.playbackRate.value=vit;g.gain.value=v;s.connect(g);g.connect(M);if(boucle){s.loop=true;s.loopStart=o;s.loopEnd=o+d;s.start(A.currentTime+quand,o);}else s.start(A.currentTime+quand,o,d);}
// l'atelier : une horloge, et de temps en temps les cloches de Notre-Dame, à trois cents mètres
function lieu(){let n=0,av=-1;const b=()=>{let k;do k=Math.random()*4|0;while(k===av);av=k;const v=.035*Math.max(0,1-n/220);if(P&&!muet&&A.state==='running'&&v>.002)vrai('horloge'+k,v*(.8+Math.random()*.3),n%2?1.05:.97);n++;if(v>.002)setTimeout(b,331);};setTimeout(b,1500);setTimeout(()=>{if(P&&!muet)vrai('cloches',.2);},25000);}
document.addEventListener('visibilitychange',()=>{if(A)document.hidden?A.suspend():A.resume();});
const V=(noms,g,secours)=>(v=1)=>{if(!A||muet)return;if(!P)return secours(v);const n=noms[Math.random()*noms.length|0];vrai(n,g*(typeof v==='number'?v:1),.93+Math.random()*.14);};
// chaque bruit a son propre volume, réglé d'après sa crête mesurée
const T=(f,k=1)=>(...a)=>{if(!A||muet)return;S=A.createGain();S.gain.value=k;S.connect(M);f(A.currentTime+.005,...a);};
export const son={
  ouvre:T(t=>{souffle(t,900,.7,.01,.09,.25);souffle(t+.03,2600,3,.001,.03,.5);note(t+.03,190,.05,.25,'triangle',120);},2.6),
  ferme:T(t=>{souffle(t,3100,3,.001,.028,.6);note(t,230,.05,.3,'triangle',130);souffle(t+.05,1700,2,.001,.05,.25);},2.8),
  tic:T((t,fort=0)=>{note(t,fort?1500:1150,.035,.16,'square',700);souffle(t,3800,4,.001,.02,.22);},4.5),
  chaise:T(t=>{for(let i=0;i<3;i++)note(t+i*.05+Math.random()*.02,150+Math.random()*90,.07,.05,'sawtooth',90);souffle(t,420,1.2,.03,.18,.12);},4.5),
  eau:T((t,v=.5)=>{const b=souffle(t,500+Math.random()*500,1.4,.09,.32,.10*v);b.frequency.linearRampToValueAtTime(900+Math.random()*700,t+.3);},11),
  goutte:T(t=>{note(t,700,.09,.10,'sine',1500);},6),
  lampe:T(t=>{note(t,90,.10,.22,'square',60);souffle(t,2400,2,.001,.03,.3);},3),
  papier:T((t,v=1)=>{souffle(t,2600,.8,.012,.10,.22*v);souffle(t+.05,4200,1,.008,.07,.12*v);},4.5),
  plume:T((t,v=1)=>{souffle(t,3300+Math.random()*1500,2.5,.008,.05,.10*v);},11),
  crayon:T((t,v=1)=>{souffle(t,1500+Math.random()*900,1.2,.01,.06,.13*v);},11),
  bois:T(t=>{souffle(t,240,1,.02,.30,.35);note(t+.22,95,.12,.3,'triangle',60);},1.1),
  metal:T(t=>{note(t,2100,.16,.07,'sine');note(t,3170,.12,.05,'sine');souffle(t,5200,4,.001,.03,.14);},6),
  coup:T(t=>{note(t,120,.12,.5,'triangle',52);souffle(t,520,.8,.002,.08,.35);},2.6),
  grave:T((t,d=3)=>{note(t,55,d,.28,'sine',41);note(t,110.7,d*.8,.06,'sine',82);},1.3),
};
son.papier=V(['papier0','papier1','papier2','fiche0','fiche1','fiche2','fiche3'],.62,son.papier);son.bois=V(['bois0','bois1','bois2'],.7,son.bois);son.metal=V(['metal0','metal1'],.55,son.metal);son.coup=V(['coup'],.9,son.coup);son.ouvre=V(['ouvre'],.75,son.ouvre);son.ferme=V(['ferme'],.8,son.ferme);
for(const [n,g] of [['tic',.5],['chaise',.7],['lampe',.7],['plume',.5],['crayon',.5],['goutte',.8]]){const s=son[n];son[n]=V([n],g,s);}
son.eau=V(['eau0','eau1'],.9,son.eau);son.grave=(f=>()=>{if(!A||muet)return;P?vrai('grave',.6):f();})(son.grave);
