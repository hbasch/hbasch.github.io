// Réseau : liaisons directes entre navigateurs (WebRTC). PeerJS, serveur public de rendez-vous, sert seulement à se trouver.
// Le joueur qui crée la partie fait le relais : chacun calcule sa propre voiture, lui calcule les fourgons sans conducteur.
export const VERSION=2;const PREFIX='feu-vert-'+VERSION+'-',ABC='ABCDEFGHJKLMNPQRSTUVWXYZ';
const local=/^(localhost|127\.)/.test(location.hostname),ps=local&&new URLSearchParams(location.search).get('ps');
export const cleanCode=s=>String(s||'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,4);
export const cleanName=s=>String(s||'').normalize('NFC').replace(/[^\p{L}\p{N} '-]/gu,'').trim().slice(0,12);
export const link=c=>location.origin+location.pathname.replace(/index\.html$/,'')+(ps?location.search:'')+'#'+c;
const newCode=()=>Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>ABC[n%ABC.length]).join('');
const lib=async()=>{if(!window.Peer)await import('./lib/peerjs.min.js');return window.Peer};
const opts=()=>ps?{host:'localhost',port:+ps,path:'/',secure:false}:{};
const ERR={'peer-unavailable':'Aucune partie avec ce code. Vérifie-le, et que la page de l\'hôte est toujours ouverte.',network:'Pas de réseau, ou serveur de rendez-vous injoignable.','server-error':'Le serveur de rendez-vous ne répond pas. Réessaie dans un instant.','browser-incompatible':'Ce navigateur ne permet pas le jeu en ligne.'};
export const why=e=>e?.type==='refus'?e.m:ERR[e?.type]||'La connexion n\'a pas abouti. Certains réseaux (entreprise, 4G) bloquent les liaisons directes : essayez sur le même wifi.';
const fast=(conn,on)=>{try{const d=conn.peerConnection.createDataChannel('vite',{negotiated:true,id:200,ordered:false,maxRetransmits:0});d.binaryType='arraybuffer';d.onmessage=e=>{if(e.data instanceof ArrayBuffer&&e.data.byteLength%4===0)on(new Float32Array(e.data))};return d}catch{return null}};
// canal rapide si possible, sinon par le canal fiable
const push=(L,a)=>{if(L.dc?.readyState==='open'){if(L.dc.bufferedAmount<60000)try{L.dc.send(a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength))}catch{}}else L.send({t:'s',a:Array.from(a,v=>Math.round(v*1000)/1000)})};
const arr=m=>Array.isArray(m.a)&&m.a.length<600?Float32Array.from(m.a,Number):new Float32Array(0);

export async function host({onJoin,onLeave,onMsg,onFast}){
 const Peer=await lib();let code,peer,n=0;
 for(;;){code=newCode();try{peer=await new Promise((ok,ko)=>{const p=new Peer(PREFIX+code,opts()),t=setTimeout(()=>{p.destroy();ko({type:'server-error'})},12000);p.on('open',()=>{clearTimeout(t);ok(p)});p.on('error',e=>{clearTimeout(t);p.destroy();ko(e)})});break}catch(e){if(e.type!=='unavailable-id'||++n>4)throw e}}
 const H={host:true,code,players:new Set(),closed:false};peer.on('error',()=>{});peer.on('disconnected',()=>{if(!H.closed)setTimeout(()=>!H.closed&&!peer.destroyed&&peer.reconnect(),1500)});
 peer.on('connection',conn=>{const P={conn,id:-1,seen:performance.now(),send:o=>{try{conn.open&&conn.send(o)}catch{}}};let hi=false;
  conn.on('open',()=>{P.dc=fast(conn,a=>{P.seen=performance.now();if(hi)onFast(P,a)})});
  conn.on('data',m=>{if(!m||typeof m!=='object')return;P.seen=performance.now();if(!hi){if(m.t!=='hello')return;if(m.v!==VERSION)return P.send({t:'non',m:'Recharge la page : vous n\'avez pas la même version.'});P.name=cleanName(m.name)||'Invité';const r=onJoin(P);if(r){P.send({t:'non',m:r});return setTimeout(()=>conn.close(),800)}hi=true;H.players.add(P);onMsg(P,{t:'la'});return}
   if(m.t==='s')onFast(P,arr(m));else if(m.t!=='p')onMsg(P,m)});
  const bye=()=>{if(H.players.delete(P))onLeave(P)};conn.on('close',bye);conn.on('error',bye);P.bye=bye});
 const iv=setInterval(()=>{H.all({t:'p',T:performance.now()/1000});for(const P of[...H.players])if(performance.now()-P.seen>15000){P.conn.close();P.bye()}},1500);
 H.all=(o,x)=>H.players.forEach(P=>P!==x&&P.send(o));H.fast=a=>H.players.forEach(P=>push(P,a));H.close=()=>{H.closed=true;clearInterval(iv);H.all({t:'fini'});setTimeout(()=>peer.destroy(),300)};return H}

export async function join(code,{name,onMsg,onFast,onLost}){const Peer=await lib();return new Promise((ok,ko)=>{
 const peer=new Peer(opts());let done=false,dead=false,iv,seen=performance.now();const C={send:()=>{},fast:a=>push(C,a),close:()=>{dead=true;clearInterval(iv);peer.destroy()}};
 const fail=e=>{if(done||dead)return;clearTimeout(to);C.close();ko(e)},to=setTimeout(()=>fail({type:'lent'}),20000),lost=()=>{if(!dead){C.close();onLost()}};
 peer.on('error',fail);peer.on('open',()=>{const conn=peer.connect(PREFIX+code,{reliable:true,serialization:'json'});C.send=o=>{try{conn.open&&conn.send(o)}catch{}};
  conn.on('open',()=>{C.dc=fast(conn,a=>{seen=performance.now();if(done)onFast(a)});C.send({t:'hello',v:VERSION,name})});
  conn.on('data',m=>{seen=performance.now();if(!m||typeof m!=='object')return;if(m.t==='non')return fail({type:'refus',m:cleanName(m.m)===m.m?m.m:String(m.m).slice(0,120)});if(!done){done=true;clearTimeout(to);ok(C);iv=setInterval(()=>{C.send({t:'p'});if(performance.now()-seen>15000)lost()},1500)}if(m.t==='s')onFast(arr(m));else onMsg(m)});
  conn.on('close',()=>done?lost():fail({type:'lent'}))})})}
