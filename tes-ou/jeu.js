var mv=Object.create;var qu=Object.defineProperty;var gv=Object.getOwnPropertyDescriptor;var vv=Object.getOwnPropertyNames;var xv=Object.getPrototypeOf,_v=Object.prototype.hasOwnProperty;var yv=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Fr=(n,e)=>{for(var t in e)qu(n,t,{get:e[t],enumerable:!0})},bv=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of vv(e))!_v.call(n,r)&&r!==t&&qu(n,r,{get:()=>e[r],enumerable:!(i=gv(e,r))||i.enumerable});return n};var Mp=(n,e,t)=>(t=n!=null?mv(xv(n)):{},bv(e||!n||!n.__esModule?qu(t,"default",{value:n,enumerable:!0}):t,n));var kf=yv((PA,Bf)=>{"use strict";var re={};re.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};re.localCName=re.generateIdentifier();re.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};re.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};re.getDescription=function(n){let e=re.splitSections(n);return e&&e[0]};re.getMediaSections=function(n){let e=re.splitSections(n);return e.shift(),e};re.matchPrefix=function(n,e){return re.splitLines(n).filter(t=>t.indexOf(e)===0)};re.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};re.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};re.parseIceOptions=function(n){return n.substring(14).split(" ")};re.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};re.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};re.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};re.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};re.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[r,...s]=t[i].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};re.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(r=>{n.parameters[r]!==void 0?i.push(r+"="+n.parameters[r]):i.push(r)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};re.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};re.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};re.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};re.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};re.getMid=function(n){let e=re.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};re.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};re.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:re.matchPrefix(n+e,"a=fingerprint:").map(re.parseFingerprint)}};re.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};re.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};re.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?re.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};re.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};re.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};re.getCryptoParameters=function(n,e){return re.matchPrefix(n+e,"a=crypto:").map(re.parseCryptoLine)};re.getIceParameters=function(n,e){let t=re.matchPrefix(n+e,"a=ice-ufrag:")[0],i=re.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};re.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};re.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=re.splitLines(n)[0].split(" ");e.profile=i[2];for(let s=3;s<i.length;s++){let a=i[s],o=re.matchPrefix(n,"a=rtpmap:"+a+" ")[0];if(o){let c=re.parseRtpMap(o),l=re.matchPrefix(n,"a=fmtp:"+a+" ");switch(c.parameters=l.length?re.parseFmtp(l[0]):{},c.rtcpFeedback=re.matchPrefix(n,"a=rtcp-fb:"+a+" ").map(re.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}re.matchPrefix(n,"a=extmap:").forEach(s=>{e.headerExtensions.push(re.parseExtmap(s))});let r=re.matchPrefix(n,"a=rtcp-fb:* ").map(re.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(a=>{s.rtcpFeedback.find(c=>c.type===a.type&&c.parameter===a.parameter)||s.rtcpFeedback.push(a)})}),e};re.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=re.writeRtpMap(r),t+=re.writeFmtp(r),t+=re.writeRtcpFb(r)});let i=0;return e.codecs.forEach(r=>{r.maxptime>i&&(i=r.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=re.writeExtmap(r)}),t};re.parseRtpEncodingParameters=function(n){let e=[],t=re.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=re.matchPrefix(n,"a=ssrc:").map(h=>re.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),a=s.length>0&&s[0].ssrc,o,c=re.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===a&&(o=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:a,codecPayloadType:parseInt(h.parameters.apt,10)};a&&o&&(u.rtx={ssrc:o}),e.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:a,mechanism:r?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&a&&e.push({ssrc:a});let l=re.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};re.parseRtcpParameters=function(n){let e={},t=re.matchPrefix(n,"a=ssrc:").map(s=>re.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=re.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let r=re.matchPrefix(n,"a=rtcp-mux");return e.mux=r.length>0,e};re.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};re.parseMsid=function(n){let e,t=re.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=re.matchPrefix(n,"a=ssrc:").map(r=>re.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};re.parseSctpDescription=function(n){let e=re.parseMLine(n),t=re.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let r=re.matchPrefix(n,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let s=re.matchPrefix(n,"a=sctpmap:");if(s.length>0){let a=s[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:i}}};re.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};re.generateSessionId=function(){return Math.random().toString().substr(2,22)};re.writeSessionBoilerplate=function(n,e,t){let i,r=e!==void 0?e:2;return n?i=n:i=re.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};re.getDirection=function(n,e){let t=re.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?re.getDirection(e):"sendrecv"};re.getKind=function(n){return re.splitLines(n)[0].split(" ")[0].substring(2)};re.isRejected=function(n){return n.split(" ",2)[1]==="0"};re.parseMLine=function(n){let t=re.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};re.parseOLine=function(n){let t=re.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};re.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=re.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Bf=="object"&&(Bf.exports=re)});var Jp=0,yh=1,Zp=2;var Ja=1,Kp=2,Bs=3,Ri=0,Ht=1,rn=2,Zi=0,ks=1,Gr=2,bh=3,Mh=4,jp=5;var Wr=100,Qp=101,em=102,tm=103,nm=104,im=200,rm=201,sm=202,am=203,Sh=204,Th=205,om=206,cm=207,lm=208,um=209,hm=210,fm=211,dm=212,pm=213,mm=214,cc=0,lc=1,uc=2,Ps=3,hc=4,fc=5,dc=6,pc=7,Eh=0,gm=1,vm=2,Pi=0,wh=1,Ah=2,Ch=3,Rh=4,Ph=5,Ih=6,Lh=7;var Dh=300,qr=301,Hs=302,kc=303,Hc=304,mc=1e3,Si=1001,gc=1002,nn=1003,xm=1004;var Za=1005;var cn=1006,Vc=1007;var ui=1008;var zn=1009,Nh=1010,Uh=1011,Vs=1012,Gc=1013,hi=1014,An=1015,$t=1016,Wc=1017,qc=1018,$r=1020,Fh=35902,Oh=35899,zh=1021,Bh=1022,fi=1023,$i=1026,Ki=1027,Gs=1028,$c=1029,br=1030,Xc=1031;var Yc=1033,Ka=33776,ja=33777,Qa=33778,eo=33779,Jc=35840,Zc=35841,Kc=35842,jc=35843,Qc=36196,el=37492,tl=37496,nl=37488,il=37489,to=37490,rl=37491,sl=37808,al=37809,ol=37810,cl=37811,ll=37812,ul=37813,hl=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,vl=37820,xl=37821,_l=36492,yl=36494,bl=36495,Ml=36283,Sl=36284,no=36285,Tl=36286;var Pa=2300,vc=2301,ac=2302,ph=2303,mh=2400,gh=2401,vh=2402;var _m=3200;var kh=0,ym=1,Bn="",tn="srgb",Ti="srgb-linear",Ia="linear",dt="srgb";var oc=7680;var bm=519,Mm=512,Sm=513,Tm=514,Hh=515,Em=516,wm=517,Vh=518,Gh=519,Wh=35044;var qh="300 es",Zn=2e3,La=2001;function Mv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Sv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Am(){let n=Da("canvas");return n.style.display="block",n}var Sp={},Is=null;function Na(...n){let e="THREE."+n.shift();Is?Is("log",e,...n):console.log(e,...n)}function Cm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=Cm(n);let e="THREE."+n.shift();if(Is)Is("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ve(...n){n=Cm(n);let e="THREE."+n.shift();if(Is)Is("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ra(...n){let e=n.join(" ");e in Sp||(Sp[e]=!0,ke(...n))}function Rm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Pm={[cc]:cc,[uc]:dc,[hc]:hc,[Ps]:fc,[lc]:lc,[dc]:uc,[pc]:pc,[fc]:Ps},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $u=Math.PI/180,xc=180/Math.PI;function Xr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Tv(n,e){return(n%e+e)%e}function Xu(n,e,t){return(1-t)*n+t*e}function Im(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function El(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lm(n,e){if(e.constructor===Float32Array)return n;let t=El(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Dm(n,e){if(e.constructor===Float32Array)return n;let t=El(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],f=s[a+0],p=s[a+1],v=s[a+2],_=s[a+3];if(u!==_||c!==f||l!==p||h!==v){let m=c*f+l*p+h*v+u*_;m<0&&(f=-f,p=-p,v=-v,_=-_,m=-m);let d=1-o;if(m<.9995){let g=Math.acos(m),y=Math.sin(g);d=Math.sin(d*g)/y,o=Math.sin(o*g)/y,c=c*d+f*o,l=l*d+p*o,h=h*d+v*o,u=u*d+_*o}else{c=c*d+f*o,l=l*d+p*o,h=h*d+v*o,u=u*d+_*o;let g=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=g,l*=g,h*=g,u*=g}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[a],f=s[a+1],p=s[a+2],v=s[a+3];return e[t]=o*v+h*u+c*p-l*f,e[t+1]=c*v+h*f+l*u-o*p,e[t+2]=l*v+h*p+o*f-c*u,e[t+3]=h*v-o*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(s/2),f=c(i/2),p=c(r/2),v=c(s/2);switch(a){case"XYZ":this._x=f*h*u+l*p*v,this._y=l*p*u-f*h*v,this._z=l*h*v+f*p*u,this._w=l*h*u-f*p*v;break;case"YXZ":this._x=f*h*u+l*p*v,this._y=l*p*u-f*h*v,this._z=l*h*v-f*p*u,this._w=l*h*u+f*p*v;break;case"ZXY":this._x=f*h*u-l*p*v,this._y=l*p*u+f*h*v,this._z=l*h*v+f*p*u,this._w=l*h*u-f*p*v;break;case"ZYX":this._x=f*h*u-l*p*v,this._y=l*p*u+f*h*v,this._z=l*h*v-f*p*u,this._w=l*h*u+f*p*v;break;case"YZX":this._x=f*h*u+l*p*v,this._y=l*p*u+f*h*v,this._z=l*h*v-f*p*u,this._w=l*h*u-f*p*v;break;case"XZY":this._x=f*h*u-l*p*v,this._y=l*p*u-f*h*v,this._z=l*h*v+f*p*u,this._w=l*h*u+f*p*v;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yu.copy(this).projectOnVector(e),this.sub(Yu)}reflect(e){return this.sub(Yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yu=new B,Tp=new Kn,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],v=i[8],_=r[0],m=r[3],d=r[6],g=r[1],y=r[4],x=r[7],M=r[2],T=r[5],b=r[8];return s[0]=a*_+o*g+c*M,s[3]=a*m+o*y+c*T,s[6]=a*d+o*x+c*b,s[1]=l*_+h*g+u*M,s[4]=l*m+h*y+u*T,s[7]=l*d+h*x+u*b,s[2]=f*_+p*g+v*M,s[5]=f*m+p*y+v*T,s[8]=f*d+p*x+v*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*s,p=l*s-a*c,v=t*u+i*f+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=u*_,e[1]=(r*l-h*i)*_,e[2]=(o*i-r*a)*_,e[3]=f*_,e[4]=(h*t-r*c)*_,e[5]=(r*s-o*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ju.makeScale(e,t)),this}rotate(e){return Ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ju.makeRotation(-e)),this}translate(e,t){return Ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ju=new We,Ep=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wp=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ev(){let n={enabled:!0,workingColorSpace:Ti,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===dt&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(r.r=Rs(r.r),r.g=Rs(r.g),r.b=Rs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bn?Ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ti]:{primaries:e,whitePoint:i,transfer:Ia,toXYZ:Ep,fromXYZ:wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Ep,fromXYZ:wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var nt=Ev();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hs,_c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hs===void 0&&(hs=Da("canvas")),hs.width=e.width,hs.height=e.height;let r=hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=hs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=qi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qi(t[i]/255)*255):t[i]=qi(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wv=0,Ls=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Zu(r[a].image)):s.push(Zu(r[a]))}else s=Zu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Zu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Av=0,Ku=new B,ln=class n extends Ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Si,r=Si,s=cn,a=ui,o=fi,c=zn,l=n.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=Xr(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ku).x}get height(){return this.source.getSize(Ku).y}get depth(){return this.source.getSize(Ku).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mc:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mc:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Dh;ln.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],v=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(p+1)/2,M=(d+1)/2,T=(h+f)/4,b=(u+_)/4,S=(v+m)/4;return y>x&&y>M?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=T/i,s=b/i):x>M?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=T/r,s=S/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=b/s,r=S/s),this.set(i,r,s,t),this}let g=Math.sqrt((m-v)*(m-v)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(g)<.001&&(g=1),this.x=(m-v)/g,this.y=(u-_)/g,this.z=(f-h)/g,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends Ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new ln({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},It=class extends yc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ua=class extends ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,c,l,h,u,f,p,v,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,h,u,f,p,v,_,m)}set(e,t,i,r,s,a,o,c,l,h,u,f,p,v,_,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=v,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/fs.setFromMatrixColumn(e,0).length(),s=1/fs.setFromMatrixColumn(e,1).length(),a=1/fs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,p=a*u,v=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+v*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=v+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,v=l*h,_=l*u;t[0]=f+_*o,t[4]=v*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-v,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,v=l*h,_=l*u;t[0]=f-_*o,t[4]=-a*u,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,p=a*u,v=o*h,_=o*u;t[0]=c*h,t[4]=v*l-p,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=p*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,v=o*c,_=o*l;t[0]=c*h,t[4]=_-f*u,t[8]=v*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+v,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*c,p=a*l,v=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=a*h,t[9]=p*u-v,t[2]=v*u-p,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cv,e,Rv)}lookAt(e,t,i){let r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),cr.crossVectors(i,Dn),cr.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),cr.crossVectors(i,Dn)),cr.normalize(),Fo.crossVectors(Dn,cr),r[0]=cr.x,r[4]=Fo.x,r[8]=Dn.x,r[1]=cr.y,r[5]=Fo.y,r[9]=Dn.y,r[2]=cr.z,r[6]=Fo.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],v=i[2],_=i[6],m=i[10],d=i[14],g=i[3],y=i[7],x=i[11],M=i[15],T=r[0],b=r[4],S=r[8],L=r[12],P=r[1],D=r[5],A=r[9],U=r[13],R=r[2],F=r[6],V=r[10],k=r[14],j=r[3],H=r[7],J=r[11],Q=r[15];return s[0]=a*T+o*P+c*R+l*j,s[4]=a*b+o*D+c*F+l*H,s[8]=a*S+o*A+c*V+l*J,s[12]=a*L+o*U+c*k+l*Q,s[1]=h*T+u*P+f*R+p*j,s[5]=h*b+u*D+f*F+p*H,s[9]=h*S+u*A+f*V+p*J,s[13]=h*L+u*U+f*k+p*Q,s[2]=v*T+_*P+m*R+d*j,s[6]=v*b+_*D+m*F+d*H,s[10]=v*S+_*A+m*V+d*J,s[14]=v*L+_*U+m*k+d*Q,s[3]=g*T+y*P+x*R+M*j,s[7]=g*b+y*D+x*F+M*H,s[11]=g*S+y*A+x*V+M*J,s[15]=g*L+y*U+x*k+M*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],v=e[3],_=e[7],m=e[11],d=e[15],g=c*p-l*f,y=o*p-l*u,x=o*f-c*u,M=a*p-l*h,T=a*f-c*h,b=a*u-o*h;return t*(_*g-m*y+d*x)-i*(v*g-m*M+d*T)+r*(v*y-_*M+d*b)-s*(v*x-_*T+m*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(s*h-o*c)+r*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],v=e[12],_=e[13],m=e[14],d=e[15],g=t*o-i*a,y=t*c-r*a,x=t*l-s*a,M=i*c-r*o,T=i*l-s*o,b=r*l-s*c,S=h*_-u*v,L=h*m-f*v,P=h*d-p*v,D=u*m-f*_,A=u*d-p*_,U=f*d-p*m,R=g*U-y*A+x*D+M*P-T*L+b*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return e[0]=(o*U-c*A+l*D)*F,e[1]=(r*A-i*U-s*D)*F,e[2]=(_*b-m*T+d*M)*F,e[3]=(f*T-u*b-p*M)*F,e[4]=(c*P-a*U-l*L)*F,e[5]=(t*U-r*P+s*L)*F,e[6]=(m*x-v*b-d*y)*F,e[7]=(h*b-f*x+p*y)*F,e[8]=(a*A-o*P+l*S)*F,e[9]=(i*P-t*A-s*S)*F,e[10]=(v*T-_*x+d*g)*F,e[11]=(u*x-h*T-p*g)*F,e[12]=(o*L-a*D-c*S)*F,e[13]=(t*D-i*L+r*S)*F,e[14]=(_*y-v*M-m*g)*F,e[15]=(h*M-u*y+f*g)*F,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,f=s*l,p=s*h,v=s*u,_=a*h,m=a*u,d=o*u,g=c*l,y=c*h,x=c*u,M=i.x,T=i.y,b=i.z;return r[0]=(1-(_+d))*M,r[1]=(p+x)*M,r[2]=(v-y)*M,r[3]=0,r[4]=(p-x)*T,r[5]=(1-(f+d))*T,r[6]=(m+g)*T,r[7]=0,r[8]=(v+y)*b,r[9]=(m-g)*b,r[10]=(1-(f+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=fs.set(r[0],r[1],r[2]).length(),o=fs.set(r[4],r[5],r[6]).length(),c=fs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),si.copy(this);let l=1/a,h=1/o,u=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,r,s,a,o=Zn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r),v,_;if(c)v=s/(a-s),_=a*s/(a-s);else if(o===Zn)v=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===La)v=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Zn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r),v,_;if(c)v=1/(a-s),_=a/(a-s);else if(o===Zn)v=-2/(a-s),_=-(a+s)/(a-s);else if(o===La)v=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},fs=new B,si=new vt,Cv=new B(0,0,0),Rv=new B(1,1,1),cr=new B,Fo=new B,Dn=new B,Ap=new vt,Cp=new Kn,dr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ap,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cp.setFromEuler(this),this.setFromQuaternion(Cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pv=0,Rp=new B,ds=new Kn,Bi=new vt,Oo=new B,ya=new B,Iv=new B,Lv=new Kn,Pp=new B(1,0,0),Ip=new B(0,1,0),Lp=new B(0,0,1),Dp={type:"added"},Dv={type:"removed"},ps={type:"childadded",child:null},ju={type:"childremoved",child:null},Un=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new dr,i=new Kn,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new We}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(Pp,e)}rotateY(e){return this.rotateOnAxis(Ip,e)}rotateZ(e){return this.rotateOnAxis(Lp,e)}translateOnAxis(e,t){return Rp.copy(e).applyQuaternion(this.quaternion),this.position.add(Rp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pp,e)}translateY(e){return this.translateOnAxis(Ip,e)}translateZ(e){return this.translateOnAxis(Lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oo.copy(e):Oo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(ya,Oo,this.up):Bi.lookAt(Oo,ya,this.up),this.quaternion.setFromRotationMatrix(Bi),r&&(Bi.extractRotation(r.matrixWorld),ds.setFromRotationMatrix(Bi),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dp),ps.child=e,this.dispatchEvent(ps),ps.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dv),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dp),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,Iv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,Lv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Un.DEFAULT_UP=new B(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gt=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nv={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,v=.005;l.inputState.pinching&&f>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nv)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},zo={h:0,s:0,l:0};function Qu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=Tv(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Qu(a,s,e+1/3),this.g=Qu(a,s,e),this.b=Qu(a,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function i(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=Nm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return nt.workingToColorSpace(pn.copy(this),e),Math.round(rt(pn.r*255,0,255))*65536+Math.round(rt(pn.g*255,0,255))*256+Math.round(rt(pn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(pn.copy(this),t);let i=pn.r,r=pn.g,s=pn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=tn){nt.workingToColorSpace(pn.copy(this),e);let t=pn.r,i=pn.g,r=pn.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+t,lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(lr),e.getHSL(zo);let i=Xu(lr.h,zo.h,t),r=Xu(lr.s,zo.s,t),s=Xu(lr.l,zo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ze;ze.NAMES=Nm;var Ns=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new B,ki=new B,eh=new B,Hi=new B,ms=new B,gs=new B,Np=new B,th=new B,nh=new B,ih=new B,rh=new St,sh=new St,ah=new St,Wi=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ai.subVectors(e,t),r.cross(ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ai.subVectors(r,t),ki.subVectors(i,t),eh.subVectors(e,t);let a=ai.dot(ai),o=ai.dot(ki),c=ai.dot(eh),l=ki.dot(ki),h=ki.dot(eh),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(l*c-o*h)*f,v=(a*h-o*c)*f;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Hi.x),c.addScaledVector(a,Hi.y),c.addScaledVector(o,Hi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return rh.setScalar(0),sh.setScalar(0),ah.setScalar(0),rh.fromBufferAttribute(e,t),sh.fromBufferAttribute(e,i),ah.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rh,s.x),a.addScaledVector(sh,s.y),a.addScaledVector(ah,s.z),a}static isFrontFacing(e,t,i,r){return ai.subVectors(i,t),ki.subVectors(e,t),ai.cross(ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ai.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;ms.subVectors(r,i),gs.subVectors(s,i),th.subVectors(e,i);let c=ms.dot(th),l=gs.dot(th);if(c<=0&&l<=0)return t.copy(i);nh.subVectors(e,r);let h=ms.dot(nh),u=gs.dot(nh);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(ms,a);ih.subVectors(e,s);let p=ms.dot(ih),v=gs.dot(ih);if(v>=0&&p<=v)return t.copy(s);let _=p*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(i).addScaledVector(gs,o);let m=h*v-p*u;if(m<=0&&u-h>=0&&p-v>=0)return Np.subVectors(s,r),o=(u-h)/(u-h+(p-v)),t.copy(r).addScaledVector(Np,o);let d=1/(m+_+f);return a=_*d,o=f*d,t.copy(i).addScaledVector(ms,a).addScaledVector(gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(s,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),ko.subVectors(this.max,ba),vs.subVectors(e.a,ba),xs.subVectors(e.b,ba),_s.subVectors(e.c,ba),ur.subVectors(xs,vs),hr.subVectors(_s,xs),Or.subVectors(vs,_s);let t=[0,-ur.z,ur.y,0,-hr.z,hr.y,0,-Or.z,Or.y,ur.z,0,-ur.x,hr.z,0,-hr.x,Or.z,0,-Or.x,-ur.y,ur.x,0,-hr.y,hr.x,0,-Or.y,Or.x,0];return!oh(t,vs,xs,_s,ko)||(t=[1,0,0,0,1,0,0,0,1],!oh(t,vs,xs,_s,ko))?!1:(Ho.crossVectors(ur,hr),t=[Ho.x,Ho.y,Ho.z],oh(t,vs,xs,_s,ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new B,new B,new B,new B,new B,new B,new B,new B],oi=new B,Bo=new wi,vs=new B,xs=new B,_s=new B,ur=new B,hr=new B,Or=new B,ba=new B,ko=new B,Ho=new B,zr=new B;function oh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){zr.fromArray(n,s);let o=r.x*Math.abs(zr.x)+r.y*Math.abs(zr.y)+r.z*Math.abs(zr.z),c=e.dot(zr),l=t.dot(zr),h=i.dot(zr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var kt=new B,Vo=new Pe,Uv=0,Mt=class extends Ei{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wh,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?El(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dm(e,this.array)}};var Oa=class extends Mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var za=class extends Mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends Mt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fv=new wi,Ma=new B,ch=new B,pr=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Fv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ma,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(ch)),this.expandByPoint(Ma.copy(e.center).sub(ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ov=0,Jn=new vt,lh=new Un,ys=new B,Nn=new wi,Sa=new wi,en=new B,Ft=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mv(e)?za:Oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Nn.min,Sa.min),Nn.expandByPoint(en),en.addVectors(Nn.max,Sa.max),Nn.expandByPoint(en)):(Nn.expandByPoint(Sa.min),Nn.expandByPoint(Sa.max))}Nn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)en.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(en));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)en.fromBufferAttribute(o,l),c&&(ys.fromBufferAttribute(e,l),en.add(ys)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new B,c[L]=new B;let h=new B,u=new B,f=new B,p=new Pe,v=new Pe,_=new Pe,m=new B,d=new B;function g(L,P,D){l[L]=l[P]=l[D]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,P),f.fromBufferAttribute(i,D),p.fromBufferAttribute(s,L),v.fromBufferAttribute(s,P),_.fromBufferAttribute(s,D),u.sub(h),f.sub(h),v.sub(p),_.sub(p);let A=1/(v.x*_.y-_.x*v.y);isFinite(A)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-v.y).multiplyScalar(A),d.copy(f).multiplyScalar(v.x).addScaledVector(u,-_.x).multiplyScalar(A),o[L].add(m),o[P].add(m),o[D].add(m),c[L].add(d),c[P].add(d),c[D].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,P=y.length;L<P;++L){let D=y[L],A=D.start,U=D.count;for(let R=A,F=A+U;R<F;R+=3)g(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let x=new B,M=new B,T=new B,b=new B;function S(L){T.fromBufferAttribute(r,L),b.copy(T);let P=o[L];x.copy(P),x.sub(T.multiplyScalar(T.dot(P))).normalize(),M.crossVectors(b,P);let A=M.dot(c[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,A)}for(let L=0,P=i.count;L<P;++L)l[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new B,s=new B,a=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let f=0,p=e.count;f<p;f+=3){let v=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),p=0,v=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let d=0;d<h;d++)f[v++]=l[p++]}return new Mt(f,h,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wh,this.updateRanges=[],this.version=0,this.uuid=Xr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Up(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Up(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Up(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Xr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Sn=new B,Ba=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?El(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dm(e,this.data.array)}},uh=new B,zv=new B,Bv=new We,ci=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=uh.subVectors(i,t).cross(zv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(uh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Bv.getNormalMatrix(e),r=this.coplanarPoint(uh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kv=0,mr=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=ks,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=Th,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},li=class extends mr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bs,Ta=new B,Ms=new B,Ss=new B,Ts=new Pe,Ea=new Pe,Um=new vt,Go=new B,wa=new B,Wo=new B,Fp=new Pe,hh=new Pe,Op=new Pe,Ai=class extends Un{constructor(e=new li){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Mc(t,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new Ba(i,3,0,!1)),bs.setAttribute("uv",new Ba(i,2,3,!1))}this.geometry=bs,this.material=e,this.center=new Pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),Um.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-Ss.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;qo(Go.set(-.5,-.5,0),Ss,a,Ms,r,s),qo(wa.set(.5,-.5,0),Ss,a,Ms,r,s),qo(Wo.set(.5,.5,0),Ss,a,Ms,r,s),Fp.set(0,0),hh.set(1,0),Op.set(1,1);let o=e.ray.intersectTriangle(Go,wa,Wo,!1,Ta);if(o===null&&(qo(wa.set(-.5,.5,0),Ss,a,Ms,r,s),hh.set(0,1),o=e.ray.intersectTriangle(Go,Wo,wa,!1,Ta),o===null))return;let c=e.ray.origin.distanceTo(Ta);c<e.near||c>e.far||t.push({distance:c,point:Ta.clone(),uv:Wi.getInterpolation(Ta,Go,wa,Wo,Fp,hh,Op,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function qo(n,e,t,i,r,s){Ts.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Ea.x=s*Ts.x-r*Ts.y,Ea.y=r*Ts.x+s*Ts.y):Ea.copy(Ts),n.copy(e),n.x+=Ea.x,n.y+=Ea.y,n.applyMatrix4(Um)}var Gi=new B,fh=new B,$o=new B,Xo=new B,Sc=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){fh.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(fh);let s=e.distanceTo(t)*.5,a=-this.direction.dot($o),o=Xo.dot(this.direction),c=-Xo.dot($o),l=Xo.lengthSq(),h=Math.abs(1-a*a),u,f,p,v;if(h>0)if(u=a*c-o,f=a*o-c,v=s*h,u>=0)if(f>=-v)if(f<=v){let _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-v?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+l):f<=v?(u=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fh).addScaledVector($o,f),p}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let i=Gi.dot(this.direction),r=Gi.dot(Gi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,v=t.x-a.x,_=t.y-a.y,m=t.z-a.z,d=i.x-a.x,g=i.y-a.y,y=i.z-a.z,x=Math.abs(c),M=Math.abs(l),T=Math.abs(h),b,S,L,P,D,A,U,R,F,V,k,j;if(x>=M&&x>=T?(L=c,A=u,F=v,j=d,c>=0?(b=l,S=h,P=f,D=p,U=_,R=m,V=g,k=y):(b=h,S=l,P=p,D=f,U=m,R=_,V=y,k=g)):M>=T?(L=l,A=f,F=_,j=g,l>=0?(b=h,S=c,P=p,D=u,U=m,R=v,V=y,k=d):(b=c,S=h,P=u,D=p,U=v,R=m,V=d,k=y)):(L=h,A=p,F=m,j=y,h>=0?(b=c,S=l,P=u,D=f,U=v,R=_,V=d,k=g):(b=l,S=c,P=f,D=u,U=_,R=v,V=g,k=d)),L===0)return null;let H=b/L,J=S/L,Q=1/L,ve=P-H*A,Ee=D-J*A,K=U-H*F,fe=R-J*F,Se=V-H*j,Le=k-J*j,xe=Se*fe-Le*K,Ge=ve*Le-Ee*Se,Pt=K*Ee-fe*ve;if(r){if(xe<0||Ge<0||Pt<0)return null}else if((xe<0||Ge<0||Pt<0)&&(xe>0||Ge>0||Pt>0))return null;let Ue=xe+Ge+Pt;if(Ue===0)return null;let ot=Q*(xe*A+Ge*F+Pt*j);return(Ue>0?ot<0:ot>0)?null:this.at(ot/Ue,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gr=class extends mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zp=new vt,Br=new Sc,Yo=new pr,Bp=new B,Jo=new B,Zo=new B,Ko=new B,dh=new B,jo=new B,kp=new B,Qo=new B,st=class extends Un{constructor(e=new Ft,t=new gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){jo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(dh.fromBufferAttribute(u,e),a?jo.addScaledVector(dh,h):jo.addScaledVector(dh.sub(t),h))}t.add(jo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(s),Br.copy(e.ray).recast(e.near),!(Yo.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Yo,Bp)===null||Br.origin.distanceToSquared(Bp)>(e.far-e.near)**2))&&(zp.copy(s).invert(),Br.copy(e.ray).applyMatrix4(zp),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let m=f[v],d=a[m.materialIndex],g=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=g,M=y;x<M;x+=3){let T=o.getX(x),b=o.getX(x+1),S=o.getX(x+2);r=ec(this,d,e,i,l,h,u,T,b,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=v,d=_;m<d;m+=3){let g=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);r=ec(this,a,e,i,l,h,u,g,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let m=f[v],d=a[m.materialIndex],g=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=g,M=y;x<M;x+=3){let T=x,b=x+1,S=x+2;r=ec(this,d,e,i,l,h,u,T,b,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=v,d=_;m<d;m+=3){let g=m,y=m+1,x=m+2;r=ec(this,a,e,i,l,h,u,g,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Hv(n,e,t,i,r,s,a,o){let c;if(e.side===Ht?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Ri,o),c===null)return null;Qo.copy(o),Qo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Qo);return l<t.near||l>t.far?null:{distance:l,point:Qo.clone(),object:n}}function ec(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Jo),n.getVertexPosition(c,Zo),n.getVertexPosition(l,Ko);let h=Hv(n,e,t,i,Jo,Zo,Ko,kp);if(h){let u=new B;Wi.getBarycoord(kp,Jo,Zo,Ko,u),r&&(h.uv=Wi.getInterpolatedAttribute(r,o,c,l,u,new Pe)),s&&(h.uv1=Wi.getInterpolatedAttribute(s,o,c,l,u,new Pe)),a&&(h.normal=Wi.getInterpolatedAttribute(a,o,c,l,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new B,materialIndex:0};Wi.getNormal(Jo,Zo,Ko,f.normal),h.face=f,h.barycoord=u}return h}var Hr=class extends ln{constructor(e=null,t=1,i=1,r,s,a,o,c,l=nn,h=nn,u,f){super(null,a,o,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class extends Mt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new vt,Hp=new vt,tc=[],Vp=new wi,Vv=new vt,Aa=new st,Ca=new pr,ka=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Vv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),Vp.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Vp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),Ca.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(Ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),e.ray.intersectsSphere(Ca)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Es),Hp.multiplyMatrices(i,Es),Aa.matrixWorld=Hp,Aa.raycast(e,tc);for(let a=0,o=tc.length;a<o;a++){let c=tc[a];c.instanceId=s,c.object=this,t.push(c)}tc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(r*this.count),r,this.count,Gs,An));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kr=new pr,Gv=new Pe(.5,.5),nc=new B,Vr=class{constructor(e=new ci,t=new ci,i=new ci,r=new ci,s=new ci,a=new ci){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],p=s[7],v=s[8],_=s[9],m=s[10],d=s[11],g=s[12],y=s[13],x=s[14],M=s[15];if(r[0].setComponents(l-a,p-h,d-v,M-g).normalize(),r[1].setComponents(l+a,p+h,d+v,M+g).normalize(),r[2].setComponents(l+o,p+u,d+_,M+y).normalize(),r[3].setComponents(l-o,p-u,d-_,M-y).normalize(),i)r[4].setComponents(c,f,m,x).normalize(),r[5].setComponents(l-c,p-f,d-m,M-x).normalize();else if(r[4].setComponents(l-c,p-f,d-m,M-x).normalize(),t===Zn)r[5].setComponents(l+c,p+f,d+m,M+x).normalize();else if(t===La)r[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=Gv.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(nc.x=r.normal.x>0?e.max.x:e.min.x,nc.y=r.normal.y>0?e.max.y:e.min.y,nc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gp=new vt,Tc=class n{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Gp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Vr),i[r].setFromProjectionMatrix(Gp,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Vr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ha=class extends ln{constructor(e=[],t=qr,i,r,s,a,o,c,l,h){super(e,t,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xi=class extends ln{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends ln{constructor(e,t,i=hi,r,s,a,o=nn,c=nn,l,h=$i,u=1){if(h!==$i&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Va=class extends Yi{constructor(e,t=hi,i=qr,r,s,a=nn,o=nn,c,l=$i){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,s,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ga=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Us=class n extends Ft{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,p=0;v("z","y","x",-1,-1,i,t,e,a,s,0),v("z","y","x",1,-1,i,t,-e,a,s,1),v("x","z","y",1,1,e,i,t,r,a,2),v("x","z","y",1,-1,e,i,-t,r,a,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function v(_,m,d,g,y,x,M,T,b,S,L){let P=x/b,D=M/S,A=x/2,U=M/2,R=T/2,F=b+1,V=S+1,k=0,j=0,H=new B;for(let J=0;J<V;J++){let Q=J*D-U;for(let ve=0;ve<F;ve++){let Ee=ve*P-A;H[_]=Ee*g,H[m]=Q*y,H[d]=R,l.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[d]=T>0?1:-1,h.push(H.x,H.y,H.z),u.push(ve/b),u.push(1-J/S),k+=1}}for(let J=0;J<S;J++)for(let Q=0;Q<b;Q++){let ve=f+Q+F*J,Ee=f+Q+F*(J+1),K=f+(Q+1)+F*(J+1),fe=f+(Q+1)+F*J;c.push(ve,Ee,fe),c.push(Ee,K,fe),j+=6}o.addGroup(p,j,L),p+=j,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wa=class n extends Ft{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new B,h=new Pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=i+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fs=class n extends Ft{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],p=[],v=0,_=[],m=i/2,d=0;g(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(p,2));function g(){let x=new B,M=new B,T=0,b=(t-e)/i;for(let S=0;S<=s;S++){let L=[],P=S/s,D=P*(t-e)+e;for(let A=0;A<=r;A++){let U=A/r,R=U*c+o,F=Math.sin(R),V=Math.cos(R);M.x=D*F,M.y=-P*i+m,M.z=D*V,u.push(M.x,M.y,M.z),x.set(F,b,V).normalize(),f.push(x.x,x.y,x.z),p.push(U,1-P),L.push(v++)}_.push(L)}for(let S=0;S<r;S++)for(let L=0;L<s;L++){let P=_[L][S],D=_[L+1][S],A=_[L+1][S+1],U=_[L][S+1];(e>0||L!==0)&&(h.push(P,D,U),T+=3),(t>0||L!==s-1)&&(h.push(D,A,U),T+=3)}l.addGroup(d,T,0),d+=T}function y(x){let M=v,T=new Pe,b=new B,S=0,L=x===!0?e:t,P=x===!0?1:-1;for(let A=1;A<=r;A++)u.push(0,m*P,0),f.push(0,P,0),p.push(.5,.5),v++;let D=v;for(let A=0;A<=r;A++){let R=A/r*c+o,F=Math.cos(R),V=Math.sin(R);b.x=L*V,b.y=m*P,b.z=L*F,u.push(b.x,b.y,b.z),f.push(0,P,0),T.x=F*.5+.5,T.y=V*.5*P+.5,p.push(T.x,T.y),v++}for(let A=0;A<r;A++){let U=M+A,R=D+A;x===!0?h.push(R,R+1,U):h.push(R+1,R,U),S+=3}l.addGroup(d,S,x===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qa=class n extends Fs{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ec=class n extends Ft{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),l(i),h(),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(s.slice(),3)),this.setAttribute("uv",new pt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(g){let y=new B,x=new B,M=new B;for(let T=0;T<t.length;T+=3)p(t[T+0],y),p(t[T+1],x),p(t[T+2],M),c(y,x,M,g)}function c(g,y,x,M){let T=M+1,b=[];for(let S=0;S<=T;S++){b[S]=[];let L=g.clone().lerp(x,S/T),P=y.clone().lerp(x,S/T),D=T-S;for(let A=0;A<=D;A++)A===0&&S===T?b[S][A]=L:b[S][A]=L.clone().lerp(P,A/D)}for(let S=0;S<T;S++)for(let L=0;L<2*(T-S)-1;L++){let P=Math.floor(L/2);L%2===0?(f(b[S][P+1]),f(b[S+1][P]),f(b[S][P])):(f(b[S][P+1]),f(b[S+1][P+1]),f(b[S+1][P]))}}function l(g){let y=new B;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(g),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){let g=new B;for(let y=0;y<s.length;y+=3){g.x=s[y+0],g.y=s[y+1],g.z=s[y+2];let x=m(g)/2/Math.PI+.5,M=d(g)/Math.PI+.5;a.push(x,1-M)}v(),u()}function u(){for(let g=0;g<a.length;g+=6){let y=a[g+0],x=a[g+2],M=a[g+4],T=Math.max(y,x,M),b=Math.min(y,x,M);T>.9&&b<.1&&(y<.2&&(a[g+0]+=1),x<.2&&(a[g+2]+=1),M<.2&&(a[g+4]+=1))}}function f(g){s.push(g.x,g.y,g.z)}function p(g,y){let x=g*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function v(){let g=new B,y=new B,x=new B,M=new B,T=new Pe,b=new Pe,S=new Pe;for(let L=0,P=0;L<s.length;L+=9,P+=6){g.set(s[L+0],s[L+1],s[L+2]),y.set(s[L+3],s[L+4],s[L+5]),x.set(s[L+6],s[L+7],s[L+8]),T.set(a[P+0],a[P+1]),b.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),M.copy(g).add(y).add(x).divideScalar(3);let D=m(M);_(T,P+0,g,D),_(b,P+2,y,D),_(S,P+4,x,D)}}function _(g,y,x,M){M<0&&g.x===1&&(a[y]=g.x-1),x.x===0&&x.z===0&&(a[y]=M/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ji=class n extends Ec{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var qt=class n extends Ft{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,f=t/c,p=[],v=[],_=[],m=[];for(let d=0;d<h;d++){let g=d*f-a;for(let y=0;y<l;y++){let x=y*u-s;v.push(x,-g,0),_.push(0,0,1),m.push(y/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let g=0;g<o;g++){let y=g+l*d,x=g+l*(d+1),M=g+1+l*(d+1),T=g+1+l*d;p.push(y,x,T),p.push(x,M,T)}this.setIndex(p),this.setAttribute("position",new pt(v,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ci=class n extends Ft{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new B,f=new B,p=[],v=[],_=[],m=[];for(let d=0;d<=i;d++){let g=[],y=d/i,x=a+y*o,M=e*Math.cos(x),T=Math.sqrt(e*e-M*M),b=0;d===0&&a===0?b=.5/t:d===i&&c===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let L=S/t,P=r+L*s;u.x=-T*Math.cos(P),u.y=M,u.z=T*Math.sin(P),v.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(L+b,1-y),g.push(l++)}h.push(g)}for(let d=0;d<i;d++)for(let g=0;g<t;g++){let y=h[d][g+1],x=h[d][g],M=h[d+1][g],T=h[d+1][g+1];(d!==0||a>0)&&p.push(y,x,T),(d!==i-1||c<Math.PI)&&p.push(x,M,T)}this.setIndex(p),this.setAttribute("position",new pt(v,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Yr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Wp(r))r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Wp(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function gn(n){let e={};for(let t=0;t<n.length;t++){let i=Yr(n[t]);for(let r in i)e[r]=i[r]}return e}function Wp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $h(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Jr={clone:Yr,merge:gn},qv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qv,this.fragmentShader=$v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=Wv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new B().fromArray(r.value);break;case"v4":this.uniforms[i].value=new St().fromArray(r.value);break;case"m3":this.uniforms[i].value=new We().fromArray(r.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wc=class extends je{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ac=class extends mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cc=class extends mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ws(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ic(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var vr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rc=class extends vr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gh:s=e,o=2*t-i;break;case vh:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case gh:a=e,c=2*i-t;break;case vh:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(i-t)/(r-t),_=v*v,m=_*v,d=-f*m+2*f*_-f*v,g=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*v+1,y=(-1-p)*m+(1.5+p)*_+.5*v,x=p*m-p*_;for(let M=0;M!==o;++M)s[M]=d*a[h+M]+g*a[l+M]+y*a[c+M]+x*a[u+M];return s}},Pc=class extends vr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[l+f]*u+a[c+f]*h;return s}},Ic=class extends vr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Lc=class extends vr{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let v=(i-t)/(r-t),_=1-v;for(let m=0;m!==o;++m)s[m]=a[l+m]*_+a[c+m]*v;return s}let f=o*2,p=e-1;for(let v=0;v!==o;++v){let _=a[l+v],m=a[c+v],d=p*f+v*2,g=u[d],y=u[d+1],x=e*f+v*2,M=h[x],T=h[x+1],b=Yv(i,t,g,M,r);s[v]=Fm(b,_,y,T,m)}return s}};function Fm(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function Xv(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Yv(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=Fm(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let c=Xv(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var On=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ic(e.settings)&&(i.settings={inTangents:ws(e.settings.inTangents,Array),outTangents:ws(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case vc:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break;case ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return vc;case this.InterpolantFactoryMethodSmooth:return ac;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ic(this.settings)&&(qp(this.settings.inTangents,e),qp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ic(this.settings)&&($p(this.settings.inTangents,e),$p(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ve("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ve("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Sv(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ac,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*i,f=u-i,p=u+i;for(let v=0;v!==i;++v){let _=t[u+v];if(_!==t[f+v]||_!==t[p+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,ic(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function qp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function $p(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=vc;var xr=class extends On{constructor(e,t,i){super(e,t,i)}};xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=Pa;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends On{constructor(e,t,i,r){super(e,t,i,r)}};Dc.prototype.ValueTypeName="color";var Nc=class extends On{constructor(e,t,i,r){super(e,t,i,r)}};Nc.prototype.ValueTypeName="number";var Uc=class extends vr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Kn.slerpFlat(s,0,a,l-o,a,l,c);return s}},$a=class extends On{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends On{constructor(e,t,i){super(e,t,i)}};_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Pa;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends On{constructor(e,t,i,r){super(e,t,i,r)}};Fc.prototype.ValueTypeName="vector";var Oc=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],v=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Om=new Oc,zc=class{constructor(e){this.manager=e!==void 0?e:Om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var rc=new B,sc=new Kn,Mi=new B,Xa=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rc,sc,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,sc,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(rc,sc,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,sc,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fr=new B,Xp=new Pe,Yp=new Pe,mn=class extends Xa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($u*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xc*2*Math.atan(Math.tan($u*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,t){return this.getViewBounds(e,Xp,Yp),t.subVectors(Yp,Xp)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($u*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Os=class extends Xa{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var yr=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var As=-90,Cs=1,zs=class extends Un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn(As,Cs,e,t);r.layers=this.layers,this.add(r);let s=new mn(As,Cs,e,t);s.layers=this.layers,this.add(s);let a=new mn(As,Cs,e,t);a.layers=this.layers,this.add(a);let o=new mn(As,Cs,e,t);o.layers=this.layers,this.add(o);let c=new mn(As,Cs,e,t);c.layers=this.layers,this.add(c);let l=new mn(As,Cs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===La)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Bc=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ya=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Jv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Jv(){this._document.hidden===!1&&this.reset()}var Xh="\\[\\]\\.:\\/",Zv=new RegExp("["+Xh+"]","g"),Yh="[^"+Xh+"]",Kv="[^"+Xh.replace("\\.","")+"]",jv=/((?:WC+[\/:])*)/.source.replace("WC",Yh),Qv=/(WCOD+)?/.source.replace("WCOD",Kv),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),nx=new RegExp("^"+jv+Qv+ex+tx+"$"),ix=["material","materials","bones","map"],xh=class{constructor(e,t,i){let r=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zv,"")}static parseTrackName(e){let t=nx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ix.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=xh;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y1=new Float32Array(1);var _h=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};function Jh(n,e,t,i){let r=rx(i);switch(t){case zh:return n*e;case Gs:return n*e/r.components*r.byteLength;case $c:return n*e/r.components*r.byteLength;case br:return n*e*2/r.components*r.byteLength;case Xc:return n*e*2/r.components*r.byteLength;case Bh:return n*e*3/r.components*r.byteLength;case fi:return n*e*4/r.components*r.byteLength;case Yc:return n*e*4/r.components*r.byteLength;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qa:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zc:case jc:return Math.max(n,16)*Math.max(e,8)/4;case Jc:case Kc:return Math.max(n,8)*Math.max(e,8)/2;case Qc:case el:case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tl:case to:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _l:case yl:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ml:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case no:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rx(n){switch(n){case zn:case Nh:return{byteLength:1,components:1};case Vs:case Uh:case $t:return{byteLength:2,components:1};case Wc:case qc:return{byteLength:2,components:4};case hi:case Gc:case An:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function s0(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ax(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<u.length;p++){let v=u[f],_=u[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let _=u[p];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_x=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ix=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,jx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,r_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,s_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,a_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,g_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,__=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,S_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,E_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,P_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,F_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,W_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,q_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ey=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ty=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,dy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,py=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,my=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_y=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,by=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,My=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ty=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ey=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ay=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Py=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Iy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ly=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ny=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Uy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Oy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,By=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:ox,alphahash_pars_fragment:cx,alphamap_fragment:lx,alphamap_pars_fragment:ux,alphatest_fragment:hx,alphatest_pars_fragment:fx,aomap_fragment:dx,aomap_pars_fragment:px,batching_pars_vertex:mx,batching_vertex:gx,begin_vertex:vx,beginnormal_vertex:xx,bsdfs:_x,iridescence_fragment:yx,bumpmap_pars_fragment:bx,clipping_planes_fragment:Mx,clipping_planes_pars_fragment:Sx,clipping_planes_pars_vertex:Tx,clipping_planes_vertex:Ex,color_fragment:wx,color_pars_fragment:Ax,color_pars_vertex:Cx,color_vertex:Rx,common:Px,defaultnormal_vertex:Ix,displacementmap_pars_vertex:Lx,displacementmap_vertex:Dx,emissivemap_fragment:Nx,emissivemap_pars_fragment:Ux,colorspace_fragment:Fx,colorspace_pars_fragment:Ox,envmap_fragment:zx,envmap_common_pars_fragment:Bx,envmap_pars_fragment:kx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:jx,envmap_vertex:Vx,fog_vertex:Gx,fog_pars_vertex:Wx,fog_fragment:qx,fog_pars_fragment:$x,gradientmap_pars_fragment:Xx,lightmap_pars_fragment:Yx,lights_lambert_fragment:Jx,lights_lambert_pars_fragment:Zx,lights_pars_begin:Kx,lights_toon_fragment:Qx,lights_toon_pars_fragment:e_,lights_phong_fragment:t_,lights_phong_pars_fragment:n_,lights_physical_fragment:i_,lights_physical_pars_fragment:r_,lights_fragment_begin:s_,lights_fragment_maps:a_,lights_fragment_end:o_,lightprobes_pars_fragment:c_,logdepthbuf_fragment:l_,logdepthbuf_pars_fragment:u_,logdepthbuf_pars_vertex:h_,logdepthbuf_vertex:f_,map_fragment:d_,map_pars_fragment:p_,map_particle_fragment:m_,map_particle_pars_fragment:g_,metalnessmap_fragment:v_,metalnessmap_pars_fragment:x_,morphinstance_vertex:__,morphcolor_vertex:y_,morphnormal_vertex:b_,morphtarget_pars_vertex:M_,morphtarget_vertex:S_,normal_fragment_begin:T_,normal_fragment_maps:E_,normal_pars_fragment:w_,normal_pars_vertex:A_,normal_vertex:C_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:P_,clearcoat_normal_fragment_maps:I_,clearcoat_pars_fragment:L_,iridescence_pars_fragment:D_,opaque_fragment:N_,packing:U_,premultiplied_alpha_fragment:F_,project_vertex:O_,dithering_fragment:z_,dithering_pars_fragment:B_,roughnessmap_fragment:k_,roughnessmap_pars_fragment:H_,shadowmap_pars_fragment:V_,shadowmap_pars_vertex:G_,shadowmap_vertex:W_,shadowmask_pars_fragment:q_,skinbase_vertex:$_,skinning_pars_vertex:X_,skinning_vertex:Y_,skinnormal_vertex:J_,specularmap_fragment:Z_,specularmap_pars_fragment:K_,tonemapping_fragment:j_,tonemapping_pars_fragment:Q_,transmission_fragment:ey,transmission_pars_fragment:ty,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:ry,worldpos_vertex:sy,background_vert:ay,background_frag:oy,backgroundCube_vert:cy,backgroundCube_frag:ly,cube_vert:uy,cube_frag:hy,depth_vert:fy,depth_frag:dy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:vy,linedashed_vert:xy,linedashed_frag:_y,meshbasic_vert:yy,meshbasic_frag:by,meshlambert_vert:My,meshlambert_frag:Sy,meshmatcap_vert:Ty,meshmatcap_frag:Ey,meshnormal_vert:wy,meshnormal_frag:Ay,meshphong_vert:Cy,meshphong_frag:Ry,meshphysical_vert:Py,meshphysical_frag:Iy,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:Ny,points_frag:Uy,shadow_vert:Fy,shadow_frag:Oy,sprite_vert:zy,sprite_frag:By},ye={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Li={basic:{uniforms:gn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:gn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:gn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:gn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:gn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:gn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:gn([ye.points,ye.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:gn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:gn([ye.common,ye.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:gn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:gn([ye.sprite,ye.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:gn([ye.common,ye.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:gn([ye.lights,ye.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Li.physical={uniforms:gn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var wl={r:0,b:0,g:0},ky=new vt,a0=new We;a0.set(-1,0,0,0,1,0,0,0,1);function Hy(n,e,t,i,r,s){let a=new ze(0),o=r===!0?0:1,c,l,h=null,u=0,f=null;function p(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){let x=g.backgroundBlurriness>0;y=e.get(y,x)}return y}function v(g){let y=!1,x=p(g);x===null?m(a,o):x&&x.isColor&&(m(x,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(g,y){let x=p(y);x&&x.isCubeTexture?(l===void 0&&(l=new st(new Us(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Yr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ky.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(a0),l.material.toneMapped=nt.getTransfer(x.colorSpace)!==dt,(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new st(new qt(2,2),new je({name:"BackgroundMaterial",uniforms:Yr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function m(g,y){g.getRGB(wl,$h(n)),t.buffers.color.setClear(wl.r,wl.g,wl.b,y,s)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,y=1){a.set(g),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,m(a,o)},render:v,addToRenderList:_,dispose:d}}function Vy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(D,A,U,R,F){let V=!1,k=u(D,R,U,A);s!==k&&(s=k,l(s.object)),V=p(D,R,U,F),V&&v(D,R,U,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(D,A,U,R),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,A,U,R){let F=R.wireframe===!0,V=i[A.id];V===void 0&&(V={},i[A.id]=V);let k=D.isInstancedMesh===!0?D.id:0,j=V[k];j===void 0&&(j={},V[k]=j);let H=j[U.id];H===void 0&&(H={},j[U.id]=H);let J=H[F];return J===void 0&&(J=f(c()),H[F]=J),J}function f(D){let A=[],U=[],R=[];for(let F=0;F<t;F++)A[F]=0,U[F]=0,R[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:U,attributeDivisors:R,object:D,attributes:{},index:null}}function p(D,A,U,R){let F=s.attributes,V=A.attributes,k=0,j=U.getAttributes();for(let H in j)if(j[H].location>=0){let Q=F[H],ve=V[H];if(ve===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(ve=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(ve=D.instanceColor)),Q===void 0||Q.attribute!==ve||ve&&Q.data!==ve.data)return!0;k++}return s.attributesNum!==k||s.index!==R}function v(D,A,U,R){let F={},V=A.attributes,k=0,j=U.getAttributes();for(let H in j)if(j[H].location>=0){let Q=V[H];Q===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));let ve={};ve.attribute=Q,Q&&Q.data&&(ve.data=Q.data),F[H]=ve,k++}s.attributes=F,s.attributesNum=k,s.index=R}function _(){let D=s.newAttributes;for(let A=0,U=D.length;A<U;A++)D[A]=0}function m(D){d(D,0)}function d(D,A){let U=s.newAttributes,R=s.enabledAttributes,F=s.attributeDivisors;U[D]=1,R[D]===0&&(n.enableVertexAttribArray(D),R[D]=1),F[D]!==A&&(n.vertexAttribDivisor(D,A),F[D]=A)}function g(){let D=s.newAttributes,A=s.enabledAttributes;for(let U=0,R=A.length;U<R;U++)A[U]!==D[U]&&(n.disableVertexAttribArray(U),A[U]=0)}function y(D,A,U,R,F,V,k){k===!0?n.vertexAttribIPointer(D,A,U,F,V):n.vertexAttribPointer(D,A,U,R,F,V)}function x(D,A,U,R){_();let F=R.attributes,V=U.getAttributes(),k=A.defaultAttributeValues;for(let j in V){let H=V[j];if(H.location>=0){let J=F[j];if(J===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let Q=J.normalized,ve=J.itemSize,Ee=e.get(J);if(Ee===void 0)continue;let K=Ee.buffer,fe=Ee.type,Se=Ee.bytesPerElement,Le=fe===n.INT||fe===n.UNSIGNED_INT||J.gpuType===Gc;if(J.isInterleavedBufferAttribute){let xe=J.data,Ge=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Pt=J.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ue=0;Ue<H.locationSize;Ue++)d(H.location+Ue,xe.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ue=0;Ue<H.locationSize;Ue++)m(H.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ue=0;Ue<H.locationSize;Ue++)y(H.location+Ue,ve/H.locationSize,fe,Q,Ge*Se,(Pt+ve/H.locationSize*Ue)*Se,Le)}else{if(J.isInstancedBufferAttribute){for(let xe=0;xe<H.locationSize;xe++)d(H.location+xe,J.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xe=0;xe<H.locationSize;xe++)m(H.location+xe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let xe=0;xe<H.locationSize;xe++)y(H.location+xe,ve/H.locationSize,fe,Q,ve*Se,ve/H.locationSize*xe*Se,Le)}}else if(k!==void 0){let Q=k[j];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(H.location,Q);break;case 3:n.vertexAttrib3fv(H.location,Q);break;case 4:n.vertexAttrib4fv(H.location,Q);break;default:n.vertexAttrib1fv(H.location,Q)}}}}g()}function M(){L();for(let D in i){let A=i[D];for(let U in A){let R=A[U];for(let F in R){let V=R[F];for(let k in V)h(V[k].object),delete V[k];delete R[F]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let A=i[D.id];for(let U in A){let R=A[U];for(let F in R){let V=R[F];for(let k in V)h(V[k].object),delete V[k];delete R[F]}}delete i[D.id]}function b(D){for(let A in i){let U=i[A];for(let R in U){let F=U[R];if(F[D.id]===void 0)continue;let V=F[D.id];for(let k in V)h(V[k].object),delete V[k];delete F[D.id]}}}function S(D){for(let A in i){let U=i[A],R=D.isInstancedMesh===!0?D.id:0,F=U[R];if(F!==void 0){for(let V in F){let k=F[V];for(let j in k)h(k[j].object),delete k[j];delete F[V]}delete U[R],Object.keys(U).length===0&&delete i[A]}}}function L(){P(),a=!0,s!==r&&(s=r,l(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:g}}function Gy(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Wy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==fi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==zn&&b!==An&&!S&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:x,maxSamples:M,samples:T}}function qy(n){let e=this,t=null,i=0,r=!1,s=!1,a=new ci,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||r;return r=f,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let v=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!r||v===null||v.length===0||s&&!m)s?h(null):l();else{let g=s?0:i,y=g*4,x=d.clippingState||null;c.value=x,x=h(v,f,y,p);for(let M=0;M!==y;++M)x[M]=t[M];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,v){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,v!==!0||m===null){let d=p+_*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,x=p;y!==_;++y,x+=4)a.copy(u[y]).applyMatrix4(g,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var so=class extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ha(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Us(5,5,5),s=new je({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:Zi});s.uniforms.tEquirect.value=t;let a=new st(r,s),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=cn),new zs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},zm=256,$y=3,Xy=20,o0=256,c0=16,Yy=3,Jy=new B,Zy=new ze,Cl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zs(1,10,null),this._boxMesh=new st(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=Jy}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Zy));let m=new zs(i,r,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=v,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zm,Im(e))}_fromTexture(e,t){e.mapping===qr||e.mapping===Hs?this._setSize(e.image.length===0?zm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Bm(e,!1,!1),i=Math.log2(e)-$y;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qr||e.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=km()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ky(),this._integrationMaterial=jy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/c0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Yy)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(o0*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qy());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function Bm(n,e,t){return new so(n,{minFilter:ui,generateMipmaps:e,type:$t,colorSpace:Ti,depthBuffer:t})}function ao(n,e,t){return new je({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Ht,blending:Zi,depthTest:!1,depthWrite:!1})}function Ky(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jy(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qy(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function km(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hm(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function eb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?a(f):s(f)}function s(f){if(f&&f.isTexture){let p=f.mapping;if(p===kc||p===Hc)if(e.has(f)){let v=e.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let _=new so(v.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",l),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,v=p===kc||p===Hc,_=p===qr||p===Hs;if(v||_){let m=t.get(f),d=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new Cl(n)),m=v?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let g=f.image;return v&&g&&g.height>0||_&&g&&c(g)?(i===null&&(i=new Cl(n)),m=v?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===kc?f.mapping=qr:p===Hc&&(f.mapping=Hs),f}function c(f){let p=0,v=6;for(let _=0;_<v;_++)f[_]!==void 0&&p++;return p===v}function l(f){let p=f.target;p.removeEventListener("dispose",l);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function tb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ra("WebGLRenderer: "+i+" extension not supported."),r}}}function nb(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);let _=s.get(v);_&&(e.remove(_),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,_){return r[_.id]!==void 0||(_.addEventListener("dispose",o),r[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(v){let _=v.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function u(v){let _=v.index,m=v.attributes.position,d=0;if(m===void 0)return;let g=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?za:Oa,x=new y(Math.ceil(g/3)*6,1),M=x.array;if(_!==null){let b=_.array;d=_.version;for(let S=0,L=0;S<g;S+=3){let P=b[S+0],D=b[S+1],A=b[S+2];M[L++]=P,M[L++]=D,M[L++]=D,M[L++]=A,M[L++]=A,M[L++]=P}}else{d=m.version;for(let b=0,S=0;b<g;b+=3){let L=b+0,P=b+1,D=b+2;M[S++]=L,M[S++]=P,M[S++]=P,M[S++]=D,M[S++]=D,M[S++]=L}}x.version=d;let T=s.get(v);T&&e.remove(T),s.set(v,x)}function f(v){let _=s.get(v);if(_){let m=v.index;m!==null&&_.version<m.version&&u(v)}else u(v);return s.get(v)}function p(){for(let v in r){let _=r[v].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:p}}function ib(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,f){n.drawElements(i,f,s,u*a),t.update(f,i,1)}function l(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,u*a,p),t.update(f,i,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];t.update(_,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function rb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function sb(n,e,t){let i=new WeakMap,r=new St;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let L=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],y=0;p===!0&&(y=1),v===!0&&(y=2),_===!0&&(y=3);let x=o.attributes.position.count*y,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*M*4*u),b=new Ua(T,x,M,u);b.type=An,b.needsUpdate=!0;let S=y*4;for(let P=0;P<u;P++){let D=m[P],A=d[P],U=g[P],R=x*M*4*P;for(let F=0;F<D.count;F++){let V=F*S;p===!0&&(r.fromBufferAttribute(D,F),T[R+V+0]=r.x,T[R+V+1]=r.y,T[R+V+2]=r.z,T[R+V+3]=0),v===!0&&(r.fromBufferAttribute(A,F),T[R+V+4]=r.x,T[R+V+5]=r.y,T[R+V+6]=r.z,T[R+V+7]=0),_===!0&&(r.fromBufferAttribute(U,F),T[R+V+8]=r.x,T[R+V+9]=r.y,T[R+V+10]=r.z,T[R+V+11]=U.itemSize===4?r.w:1)}}f={count:u,texture:b,size:new Pe(x,M)},i.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function ab(n,e,t,i,r){let s=new WeakMap;function a(l){let h=r.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return f}function o(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ob={[wh]:"LINEAR_TONE_MAPPING",[Ah]:"REINHARD_TONE_MAPPING",[Ch]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function cb(n,e,t,i,r,s){let a=new It(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ft;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new st(h,u),p=new Os(-1,1,1,-1,0,1),v=null,_=null,m=!1,d,g=null,y=[],x=!1;this.setSize=function(M,T){a.setSize(M,T),o!==null&&o.setSize(M,T),c!==null&&c.setSize(M,T);for(let b=0;b<y.length;b++){let S=y[b];S.setSize&&S.setSize(M,T)}},this.setEffects=function(M){y=M,x=y.length>0&&y[0].isRenderPass===!0;let T=a.width,b=a.height;y.length>0&&o===null&&(o=new It(T,b,{type:$t,depthBuffer:!1,stencilBuffer:!1}),c=new It(T,b,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&y.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new Yi(T,b),s===!0&&(l.format=Ki,l.type=$r)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<y.length;L++){let P=y[L];P.setSize&&P.setSize(T,b),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(M,T){if(m||M.toneMapping===Pi&&y.length===0)return!1;if(g=T,T!==null){let b=T.width,S=T.height;(a.width!==b||a.height!==S)&&this.setSize(b,S)}return x===!1&&M.setRenderTarget(a),d=M.toneMapping,M.toneMapping=Pi,!0},this.hasRenderPass=function(){return x},this.end=function(M,T){M.toneMapping=d,m=!0;let b=a,S=o;for(let L=0;L<y.length;L++){let P=y[L];P.enabled!==!1&&(P.render(M,S,b,T),P.needsSwap!==!1&&(b=S,S=S===o?c:o))}if(v!==M.outputColorSpace||_!==M.toneMapping){v=M.outputColorSpace,_=M.toneMapping,u.defines={},nt.getTransfer(v)===dt&&(u.defines.SRGB_TRANSFER="");let L=ob[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(g),M.render(f,p),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var l0=new ln,u0=new Yi(1,1),h0=new Va(1),f0=new Ua,d0=new bc,p0=new Ha,Vm=[],Gm=[],Wm=new Float32Array(16),qm=new Float32Array(9),$m=new Float32Array(4);function qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Vm[r];if(s===void 0&&(s=new Float32Array(r),Vm[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pl(n,e){let t=Gm[e];t===void 0&&(t=new Int32Array(e),Gm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function db(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;$m.set(i),n.uniformMatrix2fv(this.addr,!1,$m),Yt(t,i)}}function pb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;qm.set(i),n.uniformMatrix3fv(this.addr,!1,qm),Yt(t,i)}}function mb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Wm.set(i),n.uniformMatrix4fv(this.addr,!1,Wm),Yt(t,i)}}function gb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function _b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function yb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function Mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function Sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function Il(n){return n.version===0&&(n.compareFunction=Gh,n.needsUpdate=!0),n}function Tb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Il(u0):s=l0,t.setTexture2D(e||s,r)}function Eb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||d0,r)}function wb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Il(h0):s=p0,t.setTextureCube(e||s,r)}function Ab(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||f0,r)}function Cb(n){switch(n){case 5126:return lb;case 35664:return ub;case 35665:return hb;case 35666:return fb;case 35674:return db;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return vb;case 35668:case 35672:return xb;case 35669:case 35673:return _b;case 5125:return yb;case 36294:return bb;case 36295:return Mb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return wb;case 36289:case 36303:case 36311:case 36292:return Ab}}function Rb(n,e){n.uniform1fv(this.addr,e)}function Pb(n,e){let t=qs(e,this.size,2);n.uniform2fv(this.addr,t)}function Ib(n,e){let t=qs(e,this.size,3);n.uniform3fv(this.addr,t)}function Lb(n,e){let t=qs(e,this.size,4);n.uniform4fv(this.addr,t)}function Db(n,e){let t=qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Nb(n,e){let t=qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ub(n,e){let t=qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fb(n,e){n.uniform1iv(this.addr,e)}function Ob(n,e){n.uniform2iv(this.addr,e)}function zb(n,e){n.uniform3iv(this.addr,e)}function Bb(n,e){n.uniform4iv(this.addr,e)}function kb(n,e){n.uniform1uiv(this.addr,e)}function Hb(n,e){n.uniform2uiv(this.addr,e)}function Vb(n,e){n.uniform3uiv(this.addr,e)}function Gb(n,e){n.uniform4uiv(this.addr,e)}function Wb(n,e,t){let i=this.cache,r=e.length,s=Pl(t,r);Xt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Il(u0):a=l0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function qb(n,e,t){let i=this.cache,r=e.length,s=Pl(t,r);Xt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||d0,s[a])}function $b(n,e,t){let i=this.cache,r=e.length,s=Pl(t,r);Xt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Il(h0):a=p0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Xb(n,e,t){let i=this.cache,r=e.length,s=Pl(t,r);Xt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||f0,s[a])}function Yb(n){switch(n){case 5126:return Rb;case 35664:return Pb;case 35665:return Ib;case 35666:return Lb;case 35674:return Db;case 35675:return Nb;case 35676:return Ub;case 5124:case 35670:return Fb;case 35667:case 35671:return Ob;case 35668:case 35672:return zb;case 35669:case 35673:return Bb;case 5125:return kb;case 36294:return Hb;case 36295:return Vb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return qb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Xb}}var jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cb(t.type)}},Qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yb(t.type)}},ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Zh=/(\w+)(\])?(\[|\.)?/g;function Xm(n,e){n.seq.push(e),n.map[e.id]=e}function Jb(n,e,t){let i=n.name,r=i.length;for(Zh.lastIndex=0;;){let s=Zh.exec(i),a=Zh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Xm(t,l===void 0?new jh(o,n,e):new Qh(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new ef(o),Xm(t,u)),t=u}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Jb(o,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Ym(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zb=37297,Kb=0;function jb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Jm=new We;function Qb(n){nt._getMatrix(Jm,nt.workingColorSpace,n);let e=`mat3( ${Jm.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+jb(n.getShaderSource(e),o)}else return s}function eM(n,e){let t=Qb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tM={[wh]:"Linear",[Ah]:"Reinhard",[Ch]:"Cineon",[Rh]:"ACESFilmic",[Ih]:"AgX",[Lh]:"Neutral",[Ph]:"Custom"};function nM(n,e){let t=tM[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Al=new B;function iM(){nt.getLuminanceCoefficients(Al);let n=Al.x.toFixed(4),e=Al.y.toFixed(4),t=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function sM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function aM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ro(n){return n!==""}function Km(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var oM=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(n){return n.replace(oM,cM)}function cM(n,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tf(t)}var lM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qm(n){return n.replace(lM,uM)}function uM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function e0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var hM={[Ja]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function fM(n){return hM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dM={[Hs]:"ENVMAP_MODE_REFRACTION"};function pM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mM={[Eh]:"ENVMAP_BLENDING_MULTIPLY",[gm]:"ENVMAP_BLENDING_MIX",[vm]:"ENVMAP_BLENDING_ADD"};function gM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":mM[n.combine]||"ENVMAP_BLENDING_NONE"}function vM(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=fM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pM(t),u=gM(t),f=rM(t),p=sM(s),v=r.createProgram(),_,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(_=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Pi?nM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,eM("linearToOutputTexel",t.outputColorSpace),iM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=tf(a),a=Km(a,t),a=jm(a,t),o=tf(o),o=Km(o,t),o=jm(o,t),a=Qm(a),o=Qm(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let g=d+_+a,y=d+m+o,x=Ym(r,r.VERTEX_SHADER,g),M=Ym(r,r.FRAGMENT_SHADER,y);r.attachShader(v,x),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(P){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(v)||"",A=r.getShaderInfoLog(x)||"",U=r.getShaderInfoLog(M)||"",R=D.trim(),F=A.trim(),V=U.trim(),k=!0,j=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,x,M);else{let H=Zm(r,x,"vertex"),J=Zm(r,M,"fragment");Ve("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+H+`
`+J)}else R!==""?ke("WebGLProgram: Program Info Log:",R):(F===""||V==="")&&(j=!1);j&&(P.diagnostics={runnable:k,programLog:R,vertexShader:{log:F,prefix:_},fragmentShader:{log:V,prefix:m}})}r.deleteShader(x),r.deleteShader(M),b=new Ws(r,v),S=aM(r,v)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(v,Zb)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=M,this}var xM=0,nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new rf(e),t.set(e,i)),i}},rf=class{constructor(e){this.id=xM++,this.code=e,this.usedTimes=0}};function _M(n){return n===br||n===to||n===no}function yM(n,e,t,i,r,s){let a=new Fa,o=new nf,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function v(b,S,L,P,D,A){let U=P.fog,R=D.geometry,F=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,k=e.get(b.envMap||F,V),j=f[b.type],H=i.precision;b.precision!==null&&(H=i.getMaxPrecision(b.precision),H!==b.precision&&ke("WebGLProgram.getParameters:",b.precision,"not supported, using",H,"instead."));let J=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Q=J!==void 0?J.length:0,ve=0;R.morphAttributes.position!==void 0&&(ve=1),R.morphAttributes.normal!==void 0&&(ve=2),R.morphAttributes.color!==void 0&&(ve=3);let Ee,K,fe,Se;if(j){let _e=Li[j];Ee=_e.vertexShader,K=_e.fragmentShader}else{Ee=b.vertexShader,K=b.fragmentShader;let _e=o.getVertexShaderStage(b),mt=o.getFragmentShaderStage(b);o.update(b,_e,mt),fe=_e.id,Se=mt.id}let Le=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Ge=D.isInstancedMesh===!0,Pt=D.isBatchedMesh===!0,Ue=!!b.map,ot=!!b.matcap,ft=!!k,Qe=ft&&k.isPMREMTexture===!0,an=!!b.aoMap,Gt=!!b.lightMap,wn=!!b.bumpMap&&b.wireframe===!1,Ct=!!b.normalMap,bi=!!b.displacementMap,Kt=!!b.emissiveMap,qn=!!b.metalnessMap,$n=!!b.roughnessMap,Xn=b.anisotropy>0,z=b.clearcoat>0,Yn=b.diffuseRoughness>0,Tt=b.dispersion>0,Et=b.retroreflectivity>0,ge=b.iridescence>0,Wt=b.sheen>0,Fe=b.transmission>0,qe=Xn&&!!b.anisotropyMap,I=z&&!!b.clearcoatMap,E=z&&!!b.clearcoatNormalMap,W=z&&!!b.clearcoatRoughnessMap,se=Yn&&!!b.diffuseRoughnessMap,ie=ge&&!!b.iridescenceMap,ce=ge&&!!b.iridescenceThicknessMap,pe=Wt&&!!b.sheenColorMap,ee=Wt&&!!b.sheenRoughnessMap,te=!!b.specularMap,ue=!!b.specularColorMap,N=!!b.specularIntensityMap,ne=Fe&&!!b.transmissionMap,Z=Fe&&!!b.thicknessMap,he=!!b.gradientMap,oe=!!b.alphaMap,le=b.alphaTest>0,Ie=!!b.alphaHash,Je=!!b.extensions,ae=Pi;b.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ae=n.toneMapping);let De=Qe?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ye={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:Ee,fragmentShader:K,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:H,batching:Pt,batchingColor:Pt&&D._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&D.instanceColor!==null,instancingMorph:Ge&&D.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ue,matcap:ot,envMap:ft,envMapMode:ft&&k.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?De.length-1:null,envMapSize:Qe?De[0].width:null,aoMap:an,lightMap:Gt,bumpMap:wn,normalMap:Ct,displacementMap:bi,emissiveMap:Kt,normalMapObjectSpace:Ct&&b.normalMapType===ym,normalMapTangentSpace:Ct&&b.normalMapType===kh,packedNormalMap:Ct&&b.normalMapType===kh&&_M(b.normalMap.format),metalnessMap:qn,roughnessMap:$n,anisotropy:Xn,anisotropyMap:qe,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Yn,diffuseRoughnessMap:se,dispersion:Tt,retroreflection:Et,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:ce,sheen:Wt,sheenColorMap:pe,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ue,specularIntensityMap:N,transmission:Fe,transmissionMap:ne,thicknessMap:Z,gradientMap:he,opaque:b.transparent===!1&&b.blending===ks&&b.alphaToCoverage===!1,alphaMap:oe,alphaTest:le,alphaHash:Ie,combine:b.combine,mapUv:Ue&&p(b.map.channel),aoMapUv:an&&p(b.aoMap.channel),lightMapUv:Gt&&p(b.lightMap.channel),bumpMapUv:wn&&p(b.bumpMap.channel),normalMapUv:Ct&&p(b.normalMap.channel),displacementMapUv:bi&&p(b.displacementMap.channel),emissiveMapUv:Kt&&p(b.emissiveMap.channel),metalnessMapUv:qn&&p(b.metalnessMap.channel),roughnessMapUv:$n&&p(b.roughnessMap.channel),anisotropyMapUv:qe&&p(b.anisotropyMap.channel),clearcoatMapUv:I&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(b.sheenRoughnessMap.channel),specularMapUv:te&&p(b.specularMap.channel),specularColorMapUv:ue&&p(b.specularColorMap.channel),specularIntensityMapUv:N&&p(b.specularIntensityMap.channel),transmissionMapUv:ne&&p(b.transmissionMap.channel),thicknessMapUv:Z&&p(b.thicknessMap.channel),alphaMapUv:oe&&p(b.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ct||Xn),vertexNormals:!!R.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(Ue||oe),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||R.attributes.normal===void 0&&Ct===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:A.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ue&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===dt,decodeVideoTextureEmissive:Kt&&b.emissiveMap.isVideoTexture===!0&&nt.getTransfer(b.emissiveMap.colorSpace)===dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===rn,flipSided:b.side===Ht,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Je&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&b.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function _(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(m(S,b),d(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function d(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function g(b){let S=f[b.type],L;if(S){let P=Li[S];L=Jr.clone(P.uniforms)}else L=b.uniforms;return L}function y(b,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new vM(n,S,b,r),l.push(L),h.set(S,L)),L}function x(b){if(--b.usedTimes===0){let S=l.indexOf(b);l[S]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function M(b){o.remove(b)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:g,acquireProgram:y,releaseProgram:x,releaseShaderCache:M,programs:l,dispose:T}}function bM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function MM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function t0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function n0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,v,_,m,d){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:p,material:v,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:d},n[e]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=v,g.materialVariant=a(f),g.groupOrder=_,g.renderOrder=f.renderOrder,g.z=m,g.group=d),e++,g}function c(f,p,v,_,m,d,g){g.reversedDepth===!0&&(m=-m);let y=o(f,p,v,_,m,d);v.transmission>0?i.push(y):v.transparent===!0?r.push(y):t.push(y)}function l(f,p,v,_,m,d){let g=o(f,p,v,_,m,d);v.transmission>0?i.unshift(g):v.transparent===!0?r.unshift(g):t.unshift(g)}function h(f,p){t.length>1&&t.sort(f||MM),i.length>1&&i.sort(p||t0),r.length>1&&r.sort(p||t0)}function u(){for(let f=e,p=n.length;f<p;f++){let v=n[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:u,sort:h}}function SM(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new n0,n.set(i,[a])):r>=s.length?(a=new n0,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function TM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new ze};break;case"SpotLight":t={position:new B,direction:new B,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function EM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var wM=0;function AM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function CM(n){let e=new TM,t=EM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let r=new B,s=new vt,a=new vt;function o(l){let h=0,u=0,f=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let p=0,v=0,_=0,m=0,d=0,g=0,y=0,x=0,M=0,T=0,b=0,S=0,L=0,P=0;l.sort(AM);for(let A=0,U=l.length;A<U;A++){let R=l[A],F=R.color,V=R.intensity,k=R.distance,j=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===br?j=R.shadow.map.texture:j=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*V,u+=F.g*V,f+=F.b*V;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],V);P++}else if(R.isSunLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,Q=t.get(R);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[v]=Q,i.sunShadowMap[v]=j;let ve=J.getViewportCount();for(let Ee=0;Ee<ve;Ee++)i.sunShadowMatrix[_+Ee]=J.getMatrix(Ee),i.sunShadowCascade[_+Ee]=J._cascadeData[Ee];_+=ve,v++}i.sun[p]=H,p++}else if(R.isDirectionalLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,Q=t.get(R);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=j,i.directionalShadowMatrix[m]=R.shadow.matrix,M++}i.directional[m]=H,m++}else if(R.isSpotLight){let H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(F).multiplyScalar(V),H.distance=k,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[g]=H;let J=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,J.updateMatrices(R),R.castShadow&&L++),i.spotLightMatrix[g]=J.matrix,R.castShadow){let Q=t.get(R);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,i.spotShadow[g]=Q,i.spotShadowMap[g]=j,b++}g++}else if(R.isRectAreaLight){let H=e.get(R);H.color.copy(F).multiplyScalar(V),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[y]=H,y++}else if(R.isPointLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let J=R.shadow,Q=t.get(R);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,Q.shadowCameraNear=J.camera.near,Q.shadowCameraFar=J.camera.far,i.pointShadow[d]=Q,i.pointShadowMap[d]=j,i.pointShadowMatrix[d]=R.shadow.matrix,T++}i.point[d]=H,d++}else if(R.isHemisphereLight){let H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(V),H.groundColor.copy(R.groundColor).multiplyScalar(V),i.hemi[x]=H,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let D=i.hash;(D.sunLength!==p||D.directionalLength!==m||D.pointLength!==d||D.spotLength!==g||D.rectAreaLength!==y||D.hemiLength!==x||D.numSunShadows!==v||D.numDirectionalShadows!==M||D.numPointShadows!==T||D.numSpotShadows!==b||D.numSpotMaps!==S||D.numLightProbes!==P)&&(i.sun.length=p,i.directional.length=m,i.spot.length=g,i.rectArea.length=y,i.point.length=d,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=P,D.sunLength=p,D.directionalLength=m,D.pointLength=d,D.spotLength=g,D.rectAreaLength=y,D.hemiLength=x,D.numSunShadows=v,D.numDirectionalShadows=M,D.numPointShadows=T,D.numSpotShadows=b,D.numSpotMaps=S,D.numLightProbes=P,i.version=wM++)}function c(l,h){let u=0,f=0,p=0,v=0,_=0,m=0,d=h.matrixWorldInverse;for(let g=0,y=l.length;g<y;g++){let x=l[g];if(x.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(d),u++}else if(x.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),f++}else if(x.isSpotLight){let M=i.spot[v];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),v++}else if(x.isRectAreaLight){let M=i.rectArea[_];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),a.identity(),s.copy(x.matrixWorld),s.premultiply(d),a.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(d),m++}}}return{setup:o,setupView:c,state:i}}function i0(n){let e=new CM(n),t=[],i=[],r=[];function s(u){h.camera=u,t.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):t.push(u)}function o(u){i.push(u)}function c(){e.setup(t),r.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function RM(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new i0(n),e.set(r,[o])):s>=a.length?(o=new i0(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var PM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,LM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],DM=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],r0=new vt,io=new B,Kh=new B;function NM(n,e,t){let i=new Vr,r=new Pe,s=new Pe,a=new St,o=new Ac,c=new Cc,l={},h=t.maxTextureSize,u={[Ri]:Ht,[Ht]:Ri,[rn]:rn},f=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:PM,fragmentShader:IM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new Ft;v.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new st(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ja;let d=this.type;this.render=function(T,b,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Kp&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ja);let L=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),A=n.state;A.setBlending(Zi),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let U=d!==this.type;U&&b.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(F=>F.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,F=T.length;R<F;R++){let V=T[R],k=V.shadow;if(k===void 0){ke("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let j=k.getFrameExtents();r.multiply(j),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/j.x),r.x=s.x*j.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/j.y),r.y=s.y*j.y,k.mapSize.y=s.y));let H=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Bs){if(V.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new It(r.x,r.y,{format:br,type:$t,minFilter:cn,magFilter:cn,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Yi(r.x,r.y,An),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=$i,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=nn,k.map.depthTexture.magFilter=nn}else V.isPointLight?(k.map=new so(r.x),k.map.depthTexture=new Va(r.x,hi)):(k.map=new It(r.x,r.y),k.map.depthTexture=new Yi(r.x,r.y,hi)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=$i,this.type===Ja?(k.map.depthTexture.compareFunction=H?Vh:Hh,k.map.depthTexture.minFilter=cn,k.map.depthTexture.magFilter=cn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=nn,k.map.depthTexture.magFilter=nn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,S);let Q=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let ve=0;ve<J;ve++){let Ee=k.getCamera(ve);if(V.isPointLight){let K=k.camera,fe=k.matrix,Se=V.distance||K.far;Se!==K.far&&(K.far=Se,K.updateProjectionMatrix()),io.setFromMatrixPosition(V.matrixWorld),K.position.copy(io),Kh.copy(K.position),Kh.add(LM[ve]),K.up.copy(DM[ve]),K.lookAt(Kh),K.updateMatrixWorld(),fe.makeTranslation(-io.x,-io.y,-io.z),r0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(r0,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(k.map),n.clear());let K=k.getViewport(ve);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),A.viewport(a)}i=k.getFrustum(ve),x(b,S,Ee,V,Q,this.type)}k.isPointLightShadow!==!0&&this.type===Bs&&g(k,S),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(L,P,D)};function g(T,b){let S=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new It(r.x,r.y,{format:br,type:$t}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(b,null,S,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(b,null,S,p,_,null)}function y(T,b,S,L){let P=null,D=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)P=D;else if(P=S.isPointLight===!0?c:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let A=P.uuid,U=b.uuid,R=l[A];R===void 0&&(R={},l[A]=R);let F=R[U];F===void 0&&(F=P.clone(),R[U]=F,b.addEventListener("dispose",M)),P=F}if(P.visible=b.visible,P.wireframe=b.wireframe,L===Bs?P.side=b.shadowSide!==null?b.shadowSide:b.side:P.side=b.shadowSide!==null?b.shadowSide:u[b.side],P.alphaMap=b.alphaMap,P.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,P.map=b.map,P.clipShadows=b.clipShadows,P.clippingPlanes=b.clippingPlanes,P.clipIntersection=b.clipIntersection,P.displacementMap=b.displacementMap,P.displacementScale=b.displacementScale,P.displacementBias=b.displacementBias,P.wireframeLinewidth=b.wireframeLinewidth,P.linewidth=b.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let A=n.properties.get(P);A.light=S}return P}function x(T,b,S,L,P,D){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Bs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let R=e.update(T),F=T.material;if(Array.isArray(F)){let V=R.groups;for(let k=0,j=V.length;k<j;k++){let H=V[k],J=F[H.materialIndex];if(J&&J.visible){let Q=y(T,J,L,D);T.onBeforeShadow(n,T,b,S,R,Q,H),n.renderBufferDirect(S,null,R,Q,T,H),T.onAfterShadow(n,T,b,S,R,Q,H)}}}else if(F.visible){let V=y(T,F,L,D);T.onBeforeShadow(n,T,b,S,R,V,null),n.renderBufferDirect(S,null,R,V,T,null),T.onAfterShadow(n,T,b,S,R,V,null)}}let U=T.children;for(let R=0,F=U.length;R<F;R++)x(U[R],b,S,L,P,D)}function M(T){T.target.removeEventListener("dispose",M);for(let S in l){let L=l[S],P=T.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function UM(n,e){function t(){let N=!1,ne=new St,Z=null,he=new St(0,0,0,0);return{setMask:function(oe){Z!==oe&&!N&&(n.colorMask(oe,oe,oe,oe),Z=oe)},setLocked:function(oe){N=oe},setClear:function(oe,le,Ie,Je,ae){ae===!0&&(oe*=Je,le*=Je,Ie*=Je),ne.set(oe,le,Ie,Je),he.equals(ne)===!1&&(n.clearColor(oe,le,Ie,Je),he.copy(ne))},reset:function(){N=!1,Z=null,he.set(-1,0,0,0)}}}function i(){let N=!1,ne=!1,Z=null,he=null,oe=null;return{setReversed:function(le){if(ne!==le){let Ie=e.get("EXT_clip_control");le?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ne=le;let Je=oe;oe=null,this.setClear(Je)}},getReversed:function(){return ne},setTest:function(le){le?xe(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(le){Z!==le&&!N&&(n.depthMask(le),Z=le)},setFunc:function(le){if(ne&&(le=Pm[le]),he!==le){switch(le){case cc:n.depthFunc(n.NEVER);break;case lc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case Ps:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case fc:n.depthFunc(n.GEQUAL);break;case dc:n.depthFunc(n.GREATER);break;case pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=le}},setLocked:function(le){N=le},setClear:function(le){oe!==le&&(oe=le,ne&&(le=1-le),n.clearDepth(le))},reset:function(){N=!1,Z=null,he=null,oe=null,ne=!1}}}function r(){let N=!1,ne=null,Z=null,he=null,oe=null,le=null,Ie=null,Je=null,ae=null;return{setTest:function(De){N||(De?xe(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(De){ne!==De&&!N&&(n.stencilMask(De),ne=De)},setFunc:function(De,Ye,_e){(Z!==De||he!==Ye||oe!==_e)&&(n.stencilFunc(De,Ye,_e),Z=De,he=Ye,oe=_e)},setOp:function(De,Ye,_e){(le!==De||Ie!==Ye||Je!==_e)&&(n.stencilOp(De,Ye,_e),le=De,Ie=Ye,Je=_e)},setLocked:function(De){N=De},setClear:function(De){ae!==De&&(n.clearStencil(De),ae=De)},reset:function(){N=!1,ne=null,Z=null,he=null,oe=null,le=null,Ie=null,Je=null,ae=null}}}let s=new t,a=new i,o=new r,c={},l=new WeakMap,h={},u={},f={},p=new WeakMap,v=[],_=null,m=!1,d=null,g=null,y=null,x=null,M=null,T=null,b=null,S=new ze(0,0,0),L=0,P=!1,D=null,A=null,U=null,R=null,F=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=j>=2);let J=null,Q={},ve=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),K=new St().fromArray(ve),fe=new St().fromArray(Ee);function Se(N,ne,Z,he){let oe=new Uint8Array(4),le=n.createTexture();n.bindTexture(N,le),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<Z;Ie++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(ne+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return le}let Le={};Le[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(n.DEPTH_TEST),a.setFunc(Ps),wn(!1),Ct(yh),xe(n.CULL_FACE),an(Zi);function xe(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ge(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Pt(N,ne){return f[N]!==ne?(n.bindFramebuffer(N,ne),f[N]=ne,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ne),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ue(N,ne){let Z=v,he=!1;if(N){Z=p.get(ne),Z===void 0&&(Z=[],p.set(ne,Z));let oe=N.textures;if(Z.length!==oe.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Ie=oe.length;le<Ie;le++)Z[le]=n.COLOR_ATTACHMENT0+le;Z.length=oe.length,he=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,he=!0);he&&n.drawBuffers(Z)}function ot(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let ft={[Wr]:n.FUNC_ADD,[Qp]:n.FUNC_SUBTRACT,[em]:n.FUNC_REVERSE_SUBTRACT};ft[tm]=n.MIN,ft[nm]=n.MAX;let Qe={[im]:n.ZERO,[rm]:n.ONE,[sm]:n.SRC_COLOR,[Sh]:n.SRC_ALPHA,[hm]:n.SRC_ALPHA_SATURATE,[lm]:n.DST_COLOR,[om]:n.DST_ALPHA,[am]:n.ONE_MINUS_SRC_COLOR,[Th]:n.ONE_MINUS_SRC_ALPHA,[um]:n.ONE_MINUS_DST_COLOR,[cm]:n.ONE_MINUS_DST_ALPHA,[fm]:n.CONSTANT_COLOR,[dm]:n.ONE_MINUS_CONSTANT_COLOR,[pm]:n.CONSTANT_ALPHA,[mm]:n.ONE_MINUS_CONSTANT_ALPHA};function an(N,ne,Z,he,oe,le,Ie,Je,ae,De){if(N===Zi){m===!0&&(Ge(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),N!==jp){if(N!==d||De!==P){if((g!==Wr||M!==Wr)&&(n.blendEquation(n.FUNC_ADD),g=Wr,M=Wr),De)switch(N){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gr:n.blendFunc(n.ONE,n.ONE);break;case bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ve("WebGLState: Invalid blending: ",N);break}else switch(N){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bh:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",N);break}y=null,x=null,T=null,b=null,S.set(0,0,0),L=0,d=N,P=De}return}oe=oe||ne,le=le||Z,Ie=Ie||he,(ne!==g||oe!==M)&&(n.blendEquationSeparate(ft[ne],ft[oe]),g=ne,M=oe),(Z!==y||he!==x||le!==T||Ie!==b)&&(n.blendFuncSeparate(Qe[Z],Qe[he],Qe[le],Qe[Ie]),y=Z,x=he,T=le,b=Ie),(Je.equals(S)===!1||ae!==L)&&(n.blendColor(Je.r,Je.g,Je.b,ae),S.copy(Je),L=ae),d=N,P=!1}function Gt(N,ne){N.side===rn?Ge(n.CULL_FACE):xe(n.CULL_FACE);let Z=N.side===Ht;ne&&(Z=!Z),wn(Z),N.blending===ks&&N.transparent===!1?an(Zi):an(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let he=N.stencilWrite;o.setTest(he),he&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function wn(N){D!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),D=N)}function Ct(N){N!==Jp?(xe(n.CULL_FACE),N!==A&&(N===yh?n.cullFace(n.BACK):N===Zp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),A=N}function bi(N){N!==U&&(k&&n.lineWidth(N),U=N)}function Kt(N,ne,Z){N?(xe(n.POLYGON_OFFSET_FILL),(R!==ne||F!==Z)&&(R=ne,F=Z,a.getReversed()&&(ne=-ne,Z=-Z),n.polygonOffset(ne,Z))):Ge(n.POLYGON_OFFSET_FILL)}function qn(N){N?xe(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function $n(N){N===void 0&&(N=n.TEXTURE0+V-1),J!==N&&(n.activeTexture(N),J=N)}function Xn(N,ne,Z){Z===void 0&&(J===null?Z=n.TEXTURE0+V-1:Z=J);let he=Q[Z];he===void 0&&(he={type:void 0,texture:void 0},Q[Z]=he),(he.type!==N||he.texture!==ne)&&(J!==Z&&(n.activeTexture(Z),J=Z),n.bindTexture(N,ne||Le[N]),he.type=N,he.texture=ne)}function z(){let N=Q[J];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Yn(){try{n.compressedTexImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Et(){try{n.texSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function ge(){try{n.texSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function qe(){try{n.texStorage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function I(){try{n.texStorage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function E(){try{n.texImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function W(){try{n.texImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function se(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function ie(N,ne){u[N]!==ne&&(n.pixelStorei(N,ne),u[N]=ne)}function ce(N){K.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function pe(N){fe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),fe.copy(N))}function ee(N,ne){let Z=l.get(ne);Z===void 0&&(Z=new WeakMap,l.set(ne,Z));let he=Z.get(N);he===void 0&&(he=n.getUniformBlockIndex(ne,N.name),n.uniformBlockBinding(ne,he,he),Z.set(N,he))}function te(N,ne,Z){let oe=l.get(ne).get(N);c[oe]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,Z),c[oe]=Z)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,Q={},f={},c={},p=new WeakMap,v=[],_=null,m=!1,d=null,g=null,y=null,x=null,M=null,T=null,b=null,S=new ze(0,0,0),L=0,P=!1,D=null,A=null,U=null,R=null,F=null,K.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:xe,disable:Ge,bindFramebuffer:Pt,drawBuffers:Ue,useProgram:ot,setBlending:an,setMaterial:Gt,setFlipSided:wn,setCullFace:Ct,setLineWidth:bi,setPolygonOffset:Kt,setScissorTest:qn,activeTexture:$n,bindTexture:Xn,unbindTexture:z,compressedTexImage2D:Yn,compressedTexImage3D:Tt,texImage2D:E,texImage3D:W,pixelStorei:ie,getParameter:se,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:qe,texStorage3D:I,texSubImage2D:Et,texSubImage3D:ge,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Fe,scissor:ce,viewport:pe,reset:ue}}function FM(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,h=new WeakMap,u=new Set,f,p=new WeakMap,v=new Set,_=new FinalizationRegistry(I=>v.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,E){return m?new OffscreenCanvas(I,E):Da("canvas")}function g(I,E,W){let se=1,ie=qe(I);if((ie.width>W||ie.height>W)&&(se=W/Math.max(ie.width,ie.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ce=Math.floor(se*ie.width),pe=Math.floor(se*ie.height);f===void 0&&(f=d(ce,pe));let ee=E?d(ce,pe):f;return ee.width=ce,ee.height=pe,ee.getContext("2d").drawImage(I,0,0,ce,pe),ke("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ce+"x"+pe+")."),ee}else return"data"in I&&ke("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function y(I){return I.generateMipmaps}function x(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(I,E,W,se,ie,ce=!1){if(I!==null){if(n[I]!==void 0)return n[I];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe;se&&(pe=e.get("EXT_texture_norm16"),pe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=E;if(E===n.RED&&(W===n.FLOAT&&(ee=n.R32F),W===n.HALF_FLOAT&&(ee=n.R16F),W===n.UNSIGNED_BYTE&&(ee=n.R8),W===n.UNSIGNED_SHORT&&pe&&(ee=pe.R16_EXT),W===n.SHORT&&pe&&(ee=pe.R16_SNORM_EXT)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.R8UI),W===n.UNSIGNED_SHORT&&(ee=n.R16UI),W===n.UNSIGNED_INT&&(ee=n.R32UI),W===n.BYTE&&(ee=n.R8I),W===n.SHORT&&(ee=n.R16I),W===n.INT&&(ee=n.R32I)),E===n.RG&&(W===n.FLOAT&&(ee=n.RG32F),W===n.HALF_FLOAT&&(ee=n.RG16F),W===n.UNSIGNED_BYTE&&(ee=n.RG8),W===n.UNSIGNED_SHORT&&pe&&(ee=pe.RG16_EXT),W===n.SHORT&&pe&&(ee=pe.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RG8UI),W===n.UNSIGNED_SHORT&&(ee=n.RG16UI),W===n.UNSIGNED_INT&&(ee=n.RG32UI),W===n.BYTE&&(ee=n.RG8I),W===n.SHORT&&(ee=n.RG16I),W===n.INT&&(ee=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),W===n.UNSIGNED_INT&&(ee=n.RGB32UI),W===n.BYTE&&(ee=n.RGB8I),W===n.SHORT&&(ee=n.RGB16I),W===n.INT&&(ee=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),W===n.UNSIGNED_INT&&(ee=n.RGBA32UI),W===n.BYTE&&(ee=n.RGBA8I),W===n.SHORT&&(ee=n.RGBA16I),W===n.INT&&(ee=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_SHORT&&pe&&(ee=pe.RGB16_EXT),W===n.SHORT&&pe&&(ee=pe.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),E===n.RGBA){let te=ce?Ia:nt.getTransfer(ie);W===n.FLOAT&&(ee=n.RGBA32F),W===n.HALF_FLOAT&&(ee=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ee=te===dt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&pe&&(ee=pe.RGBA16_EXT),W===n.SHORT&&pe&&(ee=pe.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function b(I,E){let W;return I?E===null||E===hi||E===$r?W=n.DEPTH24_STENCIL8:E===An?W=n.DEPTH32F_STENCIL8:E===Vs&&(W=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===hi||E===$r?W=n.DEPTH_COMPONENT24:E===An?W=n.DEPTH_COMPONENT32F:E===Vs&&(W=n.DEPTH_COMPONENT16),W}function S(I,E){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==nn&&I.minFilter!==cn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function L(I){let E=new WeakRef(I);i.get(I).__ref=E,v.add(E),_.register(I,E,E)}function P(I){let E=i.get(I).__ref;E!==void 0&&(v.delete(E),_.unregister(E))}function D(I){U(I.target)}function A(I){R(I.target)}function U(I){I.removeEventListener("dispose",D),P(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function R(I){I.removeEventListener("dispose",A),P(I),j(I)}function F(){for(let I of v){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?R(E):U(E))}v.clear(),u.clear()}function V(I){let E=i.get(I);if(E.__webglInit===void 0)return;let W=I.source,se=p.get(W);if(se){let ie=se[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&k(I),Object.keys(se).length===0&&p.delete(W)}i.remove(I)}function k(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let W=I.source,se=p.get(W);delete se[E.__cacheKey],a.memory.textures--}function j(I){let E=i.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&U(W),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let ce=0;ce<E.__webglFramebuffer[ie].length;ce++)n.deleteFramebuffer(E.__webglFramebuffer[ie][ce]);else n.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)n.deleteFramebuffer(E.__webglFramebuffer[ie]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let se=I.textures;for(let ie=0,ce=se.length;ie<ce;ie++){let pe=i.get(se[ie]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(se[ie])}i.remove(I)}let H=0;function J(){H=0}function Q(){return H}function ve(I){H=I}function Ee(){let I=H;return I>=r.maxTextures&&ke("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,I}function K(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function fe(I,E){let W=i.get(I);if(I.isVideoTexture&&Wt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let se=I.image;if(se===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function Se(I,E){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Gt(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function Le(I,E){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Gt(W,I,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function xe(I,E){let W=i.get(I);if(I.version>0&&W.__version!==I.version){wn(W,I,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let Ge={[mc]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},Pt={[nn]:n.NEAREST,[xm]:n.NEAREST_MIPMAP_NEAREST,[Za]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Vc]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},Ue={[Mm]:n.NEVER,[Gh]:n.ALWAYS,[Sm]:n.LESS,[Hh]:n.LEQUAL,[Tm]:n.EQUAL,[Vh]:n.GEQUAL,[Em]:n.GREATER,[wm]:n.NOTEQUAL};function ot(I,E){if(E.type===An&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===cn||E.magFilter===Vc||E.magFilter===Za||E.magFilter===ui||E.minFilter===cn||E.minFilter===Vc||E.minFilter===Za||E.minFilter===ui)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Ge[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ge[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ge[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Pt[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Pt[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ue[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===nn||E.minFilter!==Za&&E.minFilter!==ui||E.type===An&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ft(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",D),L(E));let se=E.source,ie=p.get(se);ie===void 0&&(ie={},p.set(se,ie));let ce=K(E);if(ce!==I.__cacheKey){ie[ce]===void 0&&(ie[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ie[ce].usedTimes++;let pe=ie[I.__cacheKey];pe!==void 0&&(ie[I.__cacheKey].usedTimes--,pe.usedTimes===0&&k(E)),I.__cacheKey=ce,I.__webglTexture=ie[ce].texture}return W}function Qe(I,E,W){return Math.floor(Math.floor(I/W)/E)}function an(I,E,W,se){let ce=I.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,se,E.data);else{ce.sort((N,ne)=>N.start-ne.start);let pe=0;for(let N=1;N<ce.length;N++){let ne=ce[pe],Z=ce[N],he=ne.start+ne.count,oe=Qe(Z.start,E.width,4),le=Qe(ne.start,E.width,4);Z.start<=he+1&&oe===le&&Qe(Z.start+Z.count-1,E.width,4)===oe?ne.count=Math.max(ne.count,Z.start+Z.count-ne.start):(++pe,ce[pe]=Z)}ce.length=pe+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let N=0,ne=ce.length;N<ne;N++){let Z=ce[N],he=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),le=he%E.width,Ie=Math.floor(he/E.width),Je=oe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,le,Ie,Je,ae,W,se,E.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Gt(I,E,W){let se=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=n.TEXTURE_3D);let ie=ft(I,E),ce=E.source;t.bindTexture(se,I.__webglTexture,n.TEXTURE0+W);let pe=i.get(ce);if(ce.version!==pe.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ae=nt.getPrimaries(nt.workingColorSpace),De=E.colorSpace===Bn?null:nt.getPrimaries(E.colorSpace),Ye=E.colorSpace===Bn||ae===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let te=g(E.image,!1,r.maxTextureSize);te=Fe(E,te);let ue=s.convert(E.format,E.colorSpace),N=s.convert(E.type),ne=T(E.internalFormat,ue,N,E.normalized,E.colorSpace,E.isVideoTexture);ot(se,E);let Z,he=E.mipmaps,oe=E.isVideoTexture!==!0,le=pe.__version===void 0||ie===!0,Ie=ce.dataReady,Je=S(E,te);if(E.isDepthTexture)ne=b(E.format===Ki,E.type),le&&(oe?t.texStorage2D(n.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,ue,N,null));else if(E.isDataTexture)if(he.length>0){oe&&le&&t.texStorage2D(n.TEXTURE_2D,Je,ne,he[0].width,he[0].height);for(let ae=0,De=he.length;ae<De;ae++)Z=he[ae],oe?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,ue,N,Z.data):t.texImage2D(n.TEXTURE_2D,ae,ne,Z.width,Z.height,0,ue,N,Z.data);E.generateMipmaps=!1}else oe?(le&&t.texStorage2D(n.TEXTURE_2D,Je,ne,te.width,te.height),Ie&&an(E,te,ue,N)):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,ue,N,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){oe&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,ne,he[0].width,he[0].height,te.depth);for(let ae=0,De=he.length;ae<De;ae++)if(Z=he[ae],E.format!==fi)if(ue!==null)if(oe){if(Ie)if(E.layerUpdates.size>0){let Ye=Jh(Z.width,Z.height,E.format,E.type);for(let _e of E.layerUpdates){let mt=Z.data.subarray(_e*Ye/Z.data.BYTES_PER_ELEMENT,(_e+1)*Ye/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,_e,Z.width,Z.height,1,ue,mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,te.depth,ue,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,ne,Z.width,Z.height,te.depth,0,Z.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,te.depth,ue,N,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,ne,Z.width,Z.height,te.depth,0,ue,N,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{oe&&le&&t.texStorage2D(n.TEXTURE_2D,Je,ne,he[0].width,he[0].height);for(let ae=0,De=he.length;ae<De;ae++)Z=he[ae],E.format!==fi?ue!==null?oe?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,ne,Z.width,Z.height,0,Z.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,ue,N,Z.data):t.texImage2D(n.TEXTURE_2D,ae,ne,Z.width,Z.height,0,ue,N,Z.data)}else if(E.isDataArrayTexture)if(oe){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,ne,te.width,te.height,te.depth),Ie)if(E.layerUpdates.size>0){let ae=Jh(te.width,te.height,E.format,E.type);for(let De of E.layerUpdates){let Ye=te.data.subarray(De*ae/te.data.BYTES_PER_ELEMENT,(De+1)*ae/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,te.width,te.height,1,ue,N,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ue,N,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,ue,N,te.data);else if(E.isData3DTexture)oe?(le&&t.texStorage3D(n.TEXTURE_3D,Je,ne,te.width,te.height,te.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ue,N,te.data)):t.texImage3D(n.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,ue,N,te.data);else if(E.isFramebufferTexture){if(le)if(oe)t.texStorage2D(n.TEXTURE_2D,Je,ne,te.width,te.height);else{let ae=te.width,De=te.height;for(let Ye=0;Ye<Je;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,ne,ae,De,0,ue,N,null),ae>>=1,De>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),te.parentNode!==ae){ae.appendChild(te),u.add(E),ae.onpaint=De=>{let Ye=De.changedElements;for(let _e of u)Ye.includes(_e.image)&&(_e.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{let Ye=n.RGBA,_e=n.RGBA,mt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,_e,mt,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(oe&&le){let ae=qe(he[0]);t.texStorage2D(n.TEXTURE_2D,Je,ne,ae.width,ae.height)}for(let ae=0,De=he.length;ae<De;ae++)Z=he[ae],oe?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ue,N,Z):t.texImage2D(n.TEXTURE_2D,ae,ne,ue,N,Z);E.generateMipmaps=!1}else if(oe){if(le){let ae=qe(te);t.texStorage2D(n.TEXTURE_2D,Je,ne,ae.width,ae.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,N,te)}else t.texImage2D(n.TEXTURE_2D,0,ne,ue,N,te);y(E)&&E.mipmapsAutoUpdate===!0&&x(se),pe.__version=ce.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function wn(I,E,W){if(E.image.length!==6)return;let se=ft(I,E),ie=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);let ce=i.get(ie);if(ie.version!==ce.__version||se===!0){t.activeTexture(n.TEXTURE0+W);let pe=nt.getPrimaries(nt.workingColorSpace),ee=E.colorSpace===Bn?null:nt.getPrimaries(E.colorSpace),te=E.colorSpace===Bn||pe===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ue=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,ne=[];for(let _e=0;_e<6;_e++)!ue&&!N?ne[_e]=g(E.image[_e],!0,r.maxCubemapSize):ne[_e]=N?E.image[_e].image:E.image[_e],ne[_e]=Fe(E,ne[_e]);let Z=ne[0],he=s.convert(E.format,E.colorSpace),oe=s.convert(E.type),le=T(E.internalFormat,he,oe,E.normalized,E.colorSpace),Ie=E.isVideoTexture!==!0,Je=ce.__version===void 0||se===!0,ae=ie.dataReady,De=S(E,Z);ot(n.TEXTURE_CUBE_MAP,E);let Ye;if(E.isDepthTexture){if(le=b(E.format===Ki,E.type),Je)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,le,Z.width,Z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,Z.width,Z.height,0,he,oe,null)}else if(ue){Ie&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,le,Z.width,Z.height);for(let _e=0;_e<6;_e++){Ye=ne[_e].mipmaps;for(let mt=0;mt<Ye.length;mt++){let jt=Ye[mt];E.format!==fi?he!==null?Ie?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt,0,0,jt.width,jt.height,he,jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt,le,jt.width,jt.height,0,jt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt,0,0,jt.width,jt.height,he,oe,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt,le,jt.width,jt.height,0,he,oe,jt.data)}}}else{if(Ye=E.mipmaps,Ie&&Je){Ye.length>0&&De++;let _e=qe(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,le,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(N){Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ne[_e].width,ne[_e].height,he,oe,ne[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,ne[_e].width,ne[_e].height,0,he,oe,ne[_e].data);for(let mt=0;mt<Ye.length;mt++){let ar=Ye[mt].image[_e].image;Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt+1,0,0,ar.width,ar.height,he,oe,ar.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt+1,le,ar.width,ar.height,0,he,oe,ar.data)}}else{Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,he,oe,ne[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,he,oe,ne[_e]);for(let mt=0;mt<Ye.length;mt++){let jt=Ye[mt];Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt+1,0,0,he,oe,jt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt+1,le,he,oe,jt.image[_e])}}}y(E)&&E.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),ce.__version=ie.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Ct(I,E,W,se,ie,ce){let pe=s.convert(W.format,W.colorSpace),ee=s.convert(W.type),te=T(W.internalFormat,pe,ee,W.normalized,W.colorSpace),ue=i.get(E),N=i.get(W);if(N.__renderTarget=E,!ue.__hasExternalTextures){let ne=Math.max(1,E.width>>ce),Z=Math.max(1,E.height>>ce);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ce,te,ne,Z,E.depth,0,pe,ee,null):t.texImage2D(ie,ce,te,ne,Z,0,pe,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ge(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ie,N.__webglTexture,0,Et(E)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ie,N.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function bi(I,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let se=E.depthTexture,ie=se&&se.isDepthTexture?se.type:null,ce=b(E.stencilBuffer,ie),pe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(E),ce,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(E),ce,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ce,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,I)}else{let se=E.textures;for(let ie=0;ie<se.length;ie++){let ce=se[ie],pe=s.convert(ce.format,ce.colorSpace),ee=s.convert(ce.type),te=T(ce.internalFormat,pe,ee,ce.normalized,ce.colorSpace);ge(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(E),te,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(E),te,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,te,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Kt(I,E,W){let se=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(E.depthTexture);ie.__renderTarget=E;let ce=se?E.depthTexture.image[0]:E.depthTexture.image;(!ie.__webglTexture||ce.width!==E.width||ce.height!==E.height)&&(ce.width=E.width,ce.height=E.height,E.depthTexture.needsUpdate=!0),se?xe(E.depthTexture,0):fe(E.depthTexture,0);let pe=ie.__webglTexture,ee=Et(E),te=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ue=E.depthTexture.format===Ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===$i)ge(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,te,pe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ue,te,pe,0);else if(E.depthTexture.format===Ki)ge(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,te,pe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ue,te,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qn(I){let E=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let se=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){let ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",ie)};se.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=se}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let se=0;se<6;se++)Kt(E.__webglFramebuffer[se],I,se);else I.texture.mipmaps.length>0?Kt(E.__webglFramebuffer[0],I,0):Kt(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=n.createRenderbuffer(),bi(E.__webglDepthbuffer[se],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ce)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),bi(E.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $n(I,E,W){let se=i.get(I);E!==void 0&&Ct(se.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&qn(I)}function Xn(I){let E=I.texture,W=i.get(I),se=i.get(E);I.addEventListener("dispose",A),L(I);let ie=I.textures,ce=I.isWebGLCubeRenderTarget===!0,pe=ie.length>1;if(pe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=E.version,a.memory.textures++),ce){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let te=0;te<E.mipmaps.length;te++)W.__webglFramebuffer[ee][te]=n.createFramebuffer()}else W.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<E.mipmaps.length;ee++)W.__webglFramebuffer[ee]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(pe)for(let ee=0,te=ie.length;ee<te;ee++){let ue=i.get(ie[ee]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ge(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let te=ie[ee];W.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);let ue=s.convert(te.format,te.colorSpace),N=s.convert(te.type),ne=T(te.internalFormat,ue,N,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),Z=Et(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,ne,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),bi(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),ot(n.TEXTURE_CUBE_MAP,E);for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)Ct(W.__webglFramebuffer[ee][te],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Ct(W.__webglFramebuffer[ee],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);y(E)?x(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let ee=0,te=ie.length;ee<te;ee++){let ue=ie[ee],N=i.get(ue),ne=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ne=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,N.__webglTexture),ot(ne,ue),Ct(W.__webglFramebuffer,I,ue,n.COLOR_ATTACHMENT0+ee,ne,0),y(ue)&&x(ne)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,se.__webglTexture),ot(ee,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)Ct(W.__webglFramebuffer[te],I,E,n.COLOR_ATTACHMENT0,ee,te);else Ct(W.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,ee,0);y(E)?x(ee):E.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&qn(I)}function z(I){let E=I.textures;for(let W=0,se=E.length;W<se;W++){let ie=E[W];if(y(ie)&&ie.mipmapsAutoUpdate===!0){let ce=M(I),pe=i.get(ie).__webglTexture;t.bindTexture(ce,pe),x(ce),t.unbindTexture()}}}let Yn=[];function Tt(I){if(I.samples>0){if(ge(I)===!1){let E=I.textures,W=I.width,se=I.height,ie=n.COLOR_BUFFER_BIT,ce=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(I),ee=E.length>1;if(ee)for(let ue=0;ue<E.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<E.length;ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let N=i.get(E[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,W,se,0,0,W,se,ie,n.NEAREST),c===!0&&(Yn.length=0,Yn.push(n.COLOR_ATTACHMENT0+ue),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Yn.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ue=0;ue<E.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let N=i.get(E[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Et(I){return Math.min(r.maxSamples,I.samples)}function ge(I){let E=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Fe(I,E){let W=I.colorSpace,se=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Ti&&W!==Bn&&(nt.getTransfer(W)===dt?(se!==fi||ie!==zn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",W)),E}function qe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=J,this.getTextureUnits=Q,this.setTextureUnits=ve,this.setTexture2D=fe,this.setTexture2DArray=Se,this.setTexture3D=Le,this.setTextureCube=xe,this.rebindTextures=$n,this.setupRenderTarget=Xn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=qn,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=ge,this.dispose=F}function OM(n,e){function t(i,r=Bn){let s,a=nt.getTransfer(r);if(i===zn)return n.UNSIGNED_BYTE;if(i===Wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nh)return n.BYTE;if(i===Uh)return n.SHORT;if(i===Vs)return n.UNSIGNED_SHORT;if(i===Gc)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===$t)return n.HALF_FLOAT;if(i===zh)return n.ALPHA;if(i===Bh)return n.RGB;if(i===fi)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===Gs)return n.RED;if(i===$c)return n.RED_INTEGER;if(i===br)return n.RG;if(i===Xc)return n.RG_INTEGER;if(i===Yc)return n.RGBA_INTEGER;if(i===Ka||i===ja||i===Qa||i===eo)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ka)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ka)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jc||i===Zc||i===Kc||i===jc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qc||i===el||i===tl||i===nl||i===il||i===to||i===rl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Qc||i===el)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===tl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===nl)return s.COMPRESSED_R11_EAC;if(i===il)return s.COMPRESSED_SIGNED_R11_EAC;if(i===to)return s.COMPRESSED_RG11_EAC;if(i===rl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sl||i===al||i===ol||i===cl||i===ll||i===ul||i===hl||i===fl||i===dl||i===pl||i===ml||i===gl||i===vl||i===xl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===sl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ll)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ul)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ml)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===yl||i===bl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===_l)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ml||i===Sl||i===no||i===Tl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ml)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===no)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var zM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new je({vertexShader:zM,fragmentShader:BM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},af=class extends Ei{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,v=null,_=typeof XRWebGLBinding<"u",m=new sf,d={},g=t.getContextAttributes(),y=null,x=null,M=[],T=[],b=new Pe,S=null,L=null,P=new mn;P.viewport=new St;let D=new mn;D.viewport=new St;let A=[P,D],U=new Bc,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let fe=M[K];return fe===void 0&&(fe=new Ds,M[K]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(K){let fe=M[K];return fe===void 0&&(fe=new Ds,M[K]=fe),fe.getGripSpace()},this.getHand=function(K){let fe=M[K];return fe===void 0&&(fe=new Ds,M[K]=fe),fe.getHandSpace()};function V(K){let fe=T.indexOf(K.inputSource);if(fe===-1)return;let Se=M[fe];Se!==void 0&&(Se.update(K.inputSource,K.frame,l||a),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",j);for(let K=0;K<M.length;K++){let fe=T[K];fe!==null&&(T[K]=null,M[K].disconnect(fe))}R=null,F=null,m.reset();for(let K in d)delete d[K];if(e.setRenderTarget(y),p=null,f=null,u=null,r=null,x=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),L!==null){let K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",k),r.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Le=null,xe=null;g.depth&&(xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=g.stencil?Ki:$i,Le=g.stencil?$r:hi);let Ge={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ge),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new It(f.textureWidth,f.textureHeight,{format:fi,type:zn,depthTexture:new Yi(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new It(p.framebufferWidth,p.framebufferHeight,{format:fi,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(K){for(let fe=0;fe<K.removed.length;fe++){let Se=K.removed[fe],Le=T.indexOf(Se);Le>=0&&(T[Le]=null,M[Le].disconnect(Se))}for(let fe=0;fe<K.added.length;fe++){let Se=K.added[fe],Le=T.indexOf(Se);if(Le===-1){for(let Ge=0;Ge<M.length;Ge++)if(Ge>=T.length){T.push(Se),Le=Ge;break}else if(T[Ge]===null){T[Ge]=Se,Le=Ge;break}if(Le===-1)break}let xe=M[Le];xe&&xe.connect(Se)}}function H(K,fe){fe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(fe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let fe=K.near,Se=K.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),U.near=D.near=P.near=fe,U.far=D.far=P.far=Se,(R!==U.near||F!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),R=U.near,F=U.far),U.layers.mask=K.layers.mask|6,P.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let Le=K.parent,xe=U.cameras;H(U,Le);for(let Ge=0;Ge<xe.length;Ge++)H(xe[Ge],Le);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),J(K,U,Le)};function J(K,fe,Se){Se===null?K.matrix.copy(fe.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(fe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=xc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(K){return d[K]};let Q=null;function ve(K,fe){if(h=fe.getViewerPose(l||a),v=fe,h!==null){let Se=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Le=!1;Se.length!==U.cameras.length&&(U.cameras.length=0,Le=!0);for(let Ue=0;Ue<Se.length;Ue++){let ot=Se[Ue],ft=null;if(p!==null)ft=p.getViewport(ot);else{let an=u.getViewSubImage(f,ot);ft=an.viewport,Ue===0&&(e.setRenderTargetTextures(x,an.colorTexture,an.depthStencilTexture),e.setRenderTarget(x))}let Qe=A[Ue];Qe===void 0&&(Qe=new mn,Qe.layers.enable(Ue),Qe.viewport=new St,A[Ue]=Qe),Qe.matrix.fromArray(ot.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(ot.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(ft.x,ft.y,ft.width,ft.height),Ue===0&&(U.matrix.copy(Qe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Le===!0&&U.cameras.push(Qe)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Ue=u.getDepthInformation(Se[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,r.renderState)}if(xe&&xe.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ue=0;Ue<Se.length;Ue++){let ot=Se[Ue].camera;if(ot){let ft=d[ot];ft||(ft=new Ga,d[ot]=ft);let Qe=u.getCameraImage(ot);ft.sourceTexture=Qe}}}}for(let Se=0;Se<M.length;Se++){let Le=T[Se],xe=M[Se];Le!==null&&xe!==void 0&&xe.update(Le,fe,l||a)}Q&&Q(K,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),v=null}let Ee=new s0;Ee.setAnimationLoop(ve),this.setAnimationLoop=function(K){Q=K},this.dispose=function(){}}},kM=new vt,m0=new We;m0.set(-1,0,0,0,1,0,0,0,1);function HM(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,$h(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,g,y,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(m,d):d.isMeshLambertMaterial?(s(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(s(m,d),v(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),_(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,g,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ht&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ht&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let g=e.get(d),y=g.envMap,x=g.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(kM.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(m0),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,g,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*g,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,g){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ht&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let g=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function VM(n,e,t,i){let r={},s={};function a(g,y){let x=y.program;i.uniformBlockBinding(g,x,r[g.id])}function o(g,y){let x=r[g.id];x===void 0&&(v(g),x=c(g),r[g.id]=x,g.addEventListener("dispose",m));let M=y.program;i.updateUBOMapping(g,M);let T=e.render.frame;s[g.id]!==T&&(l(g),s[g.id]=T)}function c(g){let y=n.createBuffer(),x=g.__size,M=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function l(g){let y=r[g.id],x=g.uniforms,M=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,b=x.length;T<b;T++){let S=x[T];if(Array.isArray(S))for(let L=0,P=S.length;L<P;L++)h(S[L],T,L,M);else h(S,T,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(g,y,x,M){if(f(g,y,x,M)===!0){let T=g.__offset,b=g.value;if(Array.isArray(b)){let S=0;for(let L=0;L<b.length;L++){let P=b[L],D=_(P,!0);u(P,g.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,g.__data)}}function u(g,y,x){typeof g=="number"||typeof g=="boolean"?y[x]=g:g.isMatrix3?(y[x]=g.elements[0],y[x+1]=g.elements[1],y[x+2]=g.elements[2],y[x+3]=0,y[x+4]=g.elements[3],y[x+5]=g.elements[4],y[x+6]=g.elements[5],y[x+7]=0,y[x+8]=g.elements[6],y[x+9]=g.elements[7],y[x+10]=g.elements[8],y[x+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-x),x):g.toArray(y,x)}function f(g,y,x,M){let T=g.value,b=y+"_"+x;if(Array.isArray(T)){M[b]===void 0&&(M[b]=[]);let S=M[b],L=!1;for(let P=0;P<T.length;P++)p(T[P],S,P)===!0&&(L=!0);return L}return p(T,M,b)}function p(g,y,x){if(y[x]===void 0)return typeof g=="number"||typeof g=="boolean"?y[x]=g:ArrayBuffer.isView(g)?y[x]=g.slice():y[x]=g.clone(),!0;{let M=y[x];if(typeof g=="number"||typeof g=="boolean"){if(M!==g)return y[x]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(M.equals(g)===!1)return M.copy(g),!0}}return!1}function v(g){let y=g.uniforms,x=0,M=16;for(let b=0,S=y.length;b<S;b++){let L=Array.isArray(y[b])?y[b]:[y[b]];for(let P=0,D=L.length;P<D;P++){let A=L[P],U=Array.isArray(A.value)?A.value:[A.value],R=Array.isArray(y[b])||Array.isArray(A.value),F=x;for(let k=0,j=U.length;k<j;k++){let H=U[k],J=_(H,R),Q=x%M,ve=Q%J.boundary,Ee=Q+ve;x+=ve,Ee!==0&&M-Ee<J.storage&&(x+=M-Ee),k===0&&(F=x),x+=J.storage}let V=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new V((x-F)/Float32Array.BYTES_PER_ELEMENT),A.__offset=F}}let T=x%M;return T>0&&(x+=M-T),g.__size=x,g.__cache={},this}function _(g,y){let x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=16,x.storage=48):g.isMatrix4?(x.boundary=16,x.storage=64):g.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(x.boundary=16,x.storage=g.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(g){let y=g.target;y.removeEventListener("dispose",m),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(let g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:a,update:o,dispose:d}}var GM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function WM(){return Ii===null&&(Ii=new Hr(GM,16,16,br,$t),Ii.name="DFG_LUT",Ii.minFilter=cn,Ii.magFilter=cn,Ii.wrapS=Si,Ii.wrapT=Si,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Rl=class{constructor(e={}){let{canvas:t=Am(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=zn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let _=p,m=new Set([Yc,Xc,$c]),d=new Set([zn,hi,Vs,$r,Wc,qc]),g=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,T=null,b=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,A=null,U=null,R=null,F=null;this._outputColorSpace=tn;let V=0,k=0,j=null,H=-1,J=null,Q=new St,ve=new St,Ee=null,K=new ze(0),fe=0,Se=t.width,Le=t.height,xe=1,Ge=null,Pt=null,Ue=new St(0,0,Se,Le),ot=new St(0,0,Se,Le),ft=!1,Qe=new Vr,an=new Tc,Gt=!1,wn=!1,Ct=new vt,bi=new B,Kt=new St,qn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$n=!1;function Xn(){return j===null?xe:1}let z=i;function Yn(w,O){return t.getContext(w,O)}let Tt,Et,ge,Wt,Fe,qe,I,E,W,se,ie,ce,pe,ee,te,ue,N,ne,Z,he,oe,le,Ie;try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",_e,!1),z===null){let O="webgl2";if(z=Yn(O,w),z===null)throw Yn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(w){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ve("WebGLRenderer: "+w.message),w}function Je(){Tt=new tb(z),Tt.init(),oe=new OM(z,Tt),Et=new Wy(z,Tt,e,oe),ge=new UM(z,Tt),Et.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),U=z.createFramebuffer(),R=z.createFramebuffer(),F=z.createFramebuffer(),Wt=new rb(z),Fe=new bM,qe=new FM(z,Tt,ge,Fe,Et,oe,Wt),I=new eb(P),E=new ax(z),le=new Vy(z,E),W=new nb(z,E,Wt,le),se=new ab(z,W,E,le,Wt),ne=new sb(z,Et,qe),te=new qy(Fe),ie=new yM(P,I,Tt,Et,le,te),ce=new HM(P,Fe),pe=new SM,ee=new RM(Tt),N=new Hy(P,I,ge,se,v,c),ue=new NM(P,se,Et),Ie=new VM(z,Wt,Et,ge),Z=new Gy(z,Tt,Wt),he=new ib(z,Tt,Wt),Wt.programs=ie.programs,P.capabilities=Et,P.extensions=Tt,P.properties=Fe,P.renderLists=pe,P.shadowMap=ue,P.state=ge,P.info=Wt}_!==zn&&(L=new cb(_,t.width,t.height,o,r,s));let ae=new af(P,z);this.xr=ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(w){w!==void 0&&(xe=w,this.setSize(Se,Le,!1))},this.getSize=function(w){return w.set(Se,Le)},this.setSize=function(w,O,X=!0){if(ae.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=w,Le=O,t.width=Math.floor(w*xe),t.height=Math.floor(O*xe),X===!0&&(t.style.width=w+"px",t.style.height=O+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Se*xe,Le*xe).floor()},this.setDrawingBufferSize=function(w,O,X){Se=w,Le=O,xe=X,t.width=Math.floor(w*X),t.height=Math.floor(O*X),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(_===zn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Q)},this.getViewport=function(w){return w.copy(Ue)},this.setViewport=function(w,O,X,G){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,O,X,G),ge.viewport(Q.copy(Ue).multiplyScalar(Xn()).round())},this.getScissor=function(w){return w.copy(ot)},this.setScissor=function(w,O,X,G){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,O,X,G),ge.scissor(ve.copy(ot).multiplyScalar(Xn()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(w){ge.setScissorTest(ft=w)},this.setOpaqueSort=function(w){Ge=w},this.setTransparentSort=function(w){Pt=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,X=!0){let G=0;if(w){let q=!1;if(j!==null){let me=j.texture.format;q=m.has(me)}if(q){let me=j.texture.type,Te=d.has(me),de=N.getClearColor(),be=N.getClearAlpha(),Re=de.r,$e=de.g,et=de.b;Te?(g[0]=Re,g[1]=$e,g[2]=et,g[3]=be,z.clearBufferuiv(z.COLOR,0,g)):(y[0]=Re,y[1]=$e,y[2]=et,y[3]=be,z.clearBufferiv(z.COLOR,0,y))}else G|=z.COLOR_BUFFER_BIT}O&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),A=w},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),N.dispose(),pe.dispose(),ee.dispose(),qe.dispose(),Fe.dispose(),I.dispose(),se.dispose(),W.dispose(),le.dispose(),Ie.dispose(),ie.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",fp),ae.removeEventListener("sessionend",dp),Dr.stop()};function De(w){w.preventDefault(),Na("WebGLRenderer: Context Lost."),D=!0}function Ye(){Na("WebGLRenderer: Context Restored."),D=!1;let w=Wt.autoReset,O=ue.enabled,X=ue.autoUpdate,G=ue.needsUpdate,q=ue.type;Je(),Wt.autoReset=w,ue.enabled=O,ue.autoUpdate=X,ue.needsUpdate=G,ue.type=q}function _e(w){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function mt(w){let O=w.target;O.removeEventListener("dispose",mt),jt(O)}function jt(w){ar(w),Fe.remove(w)}function ar(w){let O=Fe.get(w).programs;O!==void 0&&(O.forEach(function(X){ie.releaseProgram(X)}),w.isShaderMaterial&&ie.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,X,G,q,me){O===null&&(O=qn);let Te=q.isMesh&&q.matrixWorld.determinantAffine()<0,de=fv(w,O,X,G,q);ge.setMaterial(G,Te);let be=X.index,Re=1;if(G.wireframe===!0){if(be=W.getWireframeAttribute(X),be===void 0)return;Re=2}let $e=X.drawRange,et=X.attributes.position,we=$e.start*Re,tt=($e.start+$e.count)*Re;me!==null&&(we=Math.max(we,me.start*Re),tt=Math.min(tt,(me.start+me.count)*Re)),be!==null?(we=Math.max(we,0),tt=Math.min(tt,be.count)):et!=null&&(we=Math.max(we,0),tt=Math.min(tt,et.count));let Bt=tt-we;if(Bt<0||Bt===1/0)return;le.setup(q,G,de,X,be);let yt,xt=Z;if(be!==null&&(yt=E.get(be),xt=he,xt.setIndex(yt)),q.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*Xn()),xt.setMode(z.LINES)):xt.setMode(z.TRIANGLES);else if(q.isLine){let hn=G.linewidth;hn===void 0&&(hn=1),ge.setLineWidth(hn*Xn()),q.isLineSegments?xt.setMode(z.LINES):q.isLineLoop?xt.setMode(z.LINE_LOOP):xt.setMode(z.LINE_STRIP)}else q.isPoints?xt.setMode(z.POINTS):q.isSprite&&xt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let hn=q._multiDrawStarts,Ae=q._multiDrawCounts,Mn=q._multiDrawCount,ut=be?E.get(be).bytesPerElement:1,Nr=Fe.get(G).currentProgram.getUniforms();for(let fn=0;fn<Mn;fn++)Nr.setValue(z,"_gl_DrawID",fn),xt.render(hn[fn]/ut,Ae[fn])}else if(q.isInstancedMesh)xt.renderInstances(we,Bt,q.count);else if(X.isInstancedBufferGeometry){let hn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ae=Math.min(X.instanceCount,hn);xt.renderInstances(we,Bt,Ae)}else xt.render(we,Bt)};function hp(w,O,X,G){A!==null&&w.isNodeMaterial&&A.setObject(G,w),Gt===!0&&te.setState(w,X,!1),w.transparent===!0&&w.side===rn&&w.forceSinglePass===!1?(w.side=Ht,w.needsUpdate=!0,_a(w,O,G),w.side=Ri,w.needsUpdate=!0,_a(w,O,G),w.side=rn):_a(w,O,G)}this.compile=function(w,O,X=null){X===null&&(X=w),A!==null&&A.renderStart(w,O,X),T=ee.get(X),T.init(O),S.push(T),X.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),w!==X&&w.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),A!==null&&A.updateLights(T.state.lightsArray),wn=this.localClippingEnabled,Gt=te.init(this.clippingPlanes,wn),Gt===!0&&te.setGlobalState(this.clippingPlanes,O),A!==null&&ue.render(T.state.shadowsArray,X,O);let G=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let me=q.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let de=me[Te];hp(de,X,O,q),G.add(de)}else hp(me,X,O,q),G.add(me)}),T=S.pop(),A!==null&&A.renderEnd(),G},this.compileAsync=function(w,O,X=null){let G=this.compile(w,O,X);return new Promise(q=>{function me(){if(G.forEach(function(Te){let be=Fe.get(Te).currentProgram;(be===void 0||be.isReady())&&G.delete(Te)}),G.size===0){q(w);return}setTimeout(me,10)}Tt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Gu=null;function uv(w){Gu&&Gu(w)}function fp(){Dr.stop()}function dp(){Dr.start()}let Dr=new s0;Dr.setAnimationLoop(uv),typeof self<"u"&&Dr.setContext(self),this.setAnimationLoop=function(w){Gu=w,ae.setAnimationLoop(w),w===null?Dr.stop():Dr.start()},ae.addEventListener("sessionstart",fp),ae.addEventListener("sessionend",dp),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;A!==null&&A.renderStart(w,O);let X=ae.enabled===!0&&ae.isPresenting===!0,G=L!==null&&(j===null||X)&&L.begin(P,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,O,j),T=ee.get(w,S.length),T.init(O),T.state.textureUnits=qe.getTextureUnits(),S.push(T),Ct.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?an.setFromArrayCamera(O):Qe.setFromProjectionMatrix(Ct,Zn,O.reversedDepth),wn=this.localClippingEnabled,Gt=te.init(this.clippingPlanes,wn),M=pe.get(w,b.length),M.init(),b.push(M),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Te=P.xr.getDepthSensingMesh();Te!==null&&Wu(Te,O,-1/0,P.sortObjects)}Wu(w,O,0,P.sortObjects),M.finish(),A!==null&&A.updateLights(T.state.lightsArray),P.sortObjects===!0&&M.sort(Ge,Pt),$n=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,$n&&N.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&te.beginShadows();let q=T.state.shadowsArray;if(ue.render(q,w,O),Gt===!0&&te.endShadows(),(G&&L.hasRenderPass())===!1){let Te=M.opaque,de=M.transmissive;if(T.setupLights(),O.isArrayCamera){let be=O.cameras;if(de.length>0)for(let Re=0,$e=be.length;Re<$e;Re++){let et=be[Re];mp(Te,de,w,et)}$n&&N.render(w);for(let Re=0,$e=be.length;Re<$e;Re++){let et=be[Re];pp(M,w,et,et.viewport)}}else de.length>0&&mp(Te,de,w,O),$n&&N.render(w),pp(M,w,O)}j!==null&&k===0&&(qe.updateMultisampleRenderTarget(j),qe.updateRenderTargetMipmap(j)),G&&L.end(P),w.isScene===!0&&w.onAfterRender(P,w,O),le.resetDefaultState(),H=-1,J=null,S.pop(),S.length>0?(T=S[S.length-1],qe.setTextureUnits(T.state.textureUnits),Gt===!0&&te.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,A!==null&&A.renderEnd()};function Wu(w,O,X,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Te=O.isArrayCamera?an:Qe;if(!w.frustumCulled||w.intersectsFrustum(Te)){G&&Kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ct);let de=se.update(w),be=w.material;be.visible&&M.push(w,de,be,X,Kt.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Te=O.isArrayCamera?an:Qe;if(!w.frustumCulled||w.intersectsFrustum(Te)){let de=se.update(w),be=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Kt.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Kt.copy(de.boundingSphere.center)),Kt.applyMatrix4(w.matrixWorld).applyMatrix4(Ct)),Array.isArray(be)){let Re=de.groups;for(let $e=0,et=Re.length;$e<et;$e++){let we=Re[$e],tt=be[we.materialIndex];tt&&tt.visible&&M.push(w,de,tt,X,Kt.z,we,O)}}else be.visible&&M.push(w,de,be,X,Kt.z,null,O)}}}let me=w.children;for(let Te=0,de=me.length;Te<de;Te++)Wu(me[Te],O,X,G)}function pp(w,O,X,G){let{opaque:q,transmissive:me,transparent:Te}=w;T.setupLightsView(X),Gt===!0&&te.setGlobalState(P.clippingPlanes,X),G&&ge.viewport(Q.copy(G)),q.length>0&&No(q,O,X),me.length>0&&No(me,O,X),Te.length>0&&No(Te,O,X),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function mp(w,O,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let we=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new It(1,1,{generateMipmaps:!0,type:we?$t:zn,minFilter:ui,samples:Math.max(4,Et.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let me=T.state.transmissionRenderTarget[G.id],Te=G.viewport||Q;me.setSize(Te.z*P.transmissionResolutionScale,Te.w*P.transmissionResolutionScale);let de=P.getRenderTarget(),be=P.getActiveCubeFace(),Re=P.getActiveMipmapLevel();P.setRenderTarget(me),P.getClearColor(K),fe=P.getClearAlpha(),fe<1&&P.setClearColor(16777215,.5),P.clear(),$n&&N.render(X);let $e=P.toneMapping;P.toneMapping=Pi;let et=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),Gt===!0&&te.setGlobalState(P.clippingPlanes,G),No(w,X,G),qe.updateMultisampleRenderTarget(me),qe.updateRenderTargetMipmap(me),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let tt=0,Bt=O.length;tt<Bt;tt++){let yt=O[tt],{object:xt,geometry:hn,material:Ae,group:Mn}=yt;if(Ae.side===rn&&xt.layers.test(G.layers)){let ut=Ae.side;Ae.side=Ht,Ae.needsUpdate=!0,gp(xt,X,G,hn,Ae,Mn),Ae.side=ut,Ae.needsUpdate=!0,we=!0}}we===!0&&(qe.updateMultisampleRenderTarget(me),qe.updateRenderTargetMipmap(me))}P.setRenderTarget(de,be,Re),P.setClearColor(K,fe),et!==void 0&&(G.viewport=et),P.toneMapping=$e}function No(w,O,X){let G=O.isScene===!0?O.overrideMaterial:null;for(let q=0,me=w.length;q<me;q++){let Te=w[q],{object:de,geometry:be,group:Re}=Te,$e=Te.material;$e.allowOverride===!0&&G!==null&&($e=G),de.layers.test(X.layers)&&gp(de,O,X,be,$e,Re)}}function gp(w,O,X,G,q,me){A!==null&&q.isNodeMaterial&&A.setObject(w,q),w.onBeforeRender(P,O,X,G,q,me),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(P,O,X,G,w,me),q.transparent===!0&&q.side===rn&&q.forceSinglePass===!1?(q.side=Ht,q.needsUpdate=!0,P.renderBufferDirect(X,O,G,q,w,me),q.side=Ri,q.needsUpdate=!0,P.renderBufferDirect(X,O,G,q,w,me),q.side=rn):P.renderBufferDirect(X,O,G,q,w,me),w.onAfterRender(P,O,X,G,q,me)}function vp(w){let O=0;for(let X of w)X.texture!==null&&O++;return O}function _a(w,O,X){O.isScene!==!0&&(O=qn);let G=Fe.get(w),q=T.state.lights,me=T.state.shadowsArray,Te=q.state.version,de=ie.getParameters(w,q.state,me,O,X,T.state.lightProbeGridArray),be=ie.getProgramCacheKey(de),Re=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let $e=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=I.get(w.envMap||G.environment,$e),G.envMapRotation=G.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Re===void 0&&(w.addEventListener("dispose",mt),Re=new Map,G.programs=Re,G.programVariants=new Map);let et=Re.get(be);if(et!==void 0){if(G.currentProgram===et&&G.lightsStateVersion===Te)return _p(w,de),et}else de.uniforms=ie.getUniforms(w),A!==null&&w.isNodeMaterial&&A.build(w,X,de),w.onBeforeCompile(de,P),et=ie.acquireProgram(de,be),Re.set(be,et),G.uniforms=de.uniforms;let we=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(we.clippingPlanes=te.uniform),_p(w,de),G.needsLights=pv(w),G.lightsStateVersion=Te,G.needsLights&&(we.ambientLightColor.value=q.state.ambient,we.lightProbe.value=q.state.probe,we.sunLights.value=q.state.sun,we.sunLightShadows.value=q.state.sunShadow,we.directionalLights.value=q.state.directional,we.directionalLightShadows.value=q.state.directionalShadow,we.spotLights.value=q.state.spot,we.spotLightShadows.value=q.state.spotShadow,we.rectAreaLights.value=q.state.rectArea,we.ltc_1.value=q.state.rectAreaLTC1,we.ltc_2.value=q.state.rectAreaLTC2,we.pointLights.value=q.state.point,we.pointLightShadows.value=q.state.pointShadow,we.hemisphereLights.value=q.state.hemi,we.sunShadowMatrix.value=q.state.sunShadowMatrix,we.sunShadowCascade.value=q.state.sunShadowCascade,we.directionalShadowMatrix.value=q.state.directionalShadowMatrix,we.spotLightMatrix.value=q.state.spotLightMatrix,we.spotLightMap.value=q.state.spotLightMap,we.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=vp(T.state.lightProbeGridArray),G.currentProgram=et,G.uniformsList=null,et}function hv(w,O,X,G,q){let me=Fe.get(w),Te=me.currentProgram.id+","+G+","+q,de=me.programVariants.get(Te);return de===void 0?(de=_a(w,O,X),me.programVariants.set(Te,de)):(me.currentProgram=de,me.uniformsList=null,me.outputColorSpace=G,me.toneMapping=q),de}function xp(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Ws.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function _p(w,O){let X=Fe.get(w);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function fv(w,O,X,G,q){O.isScene!==!0&&(O=qn),qe.resetTextureUnits();let me=O.fog,Te=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,de=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:nt.workingColorSpace,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Re=I.get(G.envMap||Te,be),$e=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,et=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,Bt=!!X.morphAttributes.color,yt=Pi;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(yt=P.toneMapping);let xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,hn=xt!==void 0?xt.length:0,Ae=Fe.get(G),Mn=T.state.lights;if(Gt===!0&&(wn===!0||w!==J)){let Rt=w===J&&G.id===H;te.setState(G,w,Rt)}let ut=!1,Nr=!1;G.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Mn.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==Re||G.fog===!0&&Ae.fog!==me||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==te.numPlanes||Ae.numIntersection!==te.numIntersection)||Ae.vertexAlphas!==$e||Ae.vertexTangents!==et||Ae.morphTargets!==we||Ae.morphNormals!==tt||Ae.morphColors!==Bt||Ae.morphTargetsCount!==hn||Ae.numLightProbeGrids!==vp(T.state.lightProbeGridArray)?ut=!0:(Ae.outputColorSpace!==de||Ae.toneMapping!==yt)&&(Nr=!0):(ut=!0,Ae.__version=G.version);let fn=Ae.currentProgram;(ut===!0||Nr===!0)&&(fn=Nr===!0?hv(G,O,q,de,yt):_a(G,O,q),A&&G.isNodeMaterial&&A.onUpdateProgram(G,fn,Ae));let Uo=!1,or=!1,Ur=!1,at=fn.getUniforms(),on=Ae.uniforms;if(ge.useProgram(fn.program)&&(Uo=!0,or=!0,Ur=!0),G.id!==H&&(H=G.id,or=!0),Uo||J!==w){ge.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),at.setValue(z,"projectionMatrix",w.projectionMatrix),at.setValue(z,"viewMatrix",w.matrixWorldInverse);let Qt=at.map.cameraPosition;Qt!==void 0&&Qt.setValue(z,bi.setFromMatrixPosition(w.matrixWorld)),Et.logarithmicDepthBuffer&&at.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&at.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,or=!0,Ur=!0)}if(Ae.needsLights&&(Mn.state.sunShadowMap.length>0&&at.setValue(z,"sunShadowMap",Mn.state.sunShadowMap,qe),Mn.state.directionalShadowMap.length>0&&at.setValue(z,"directionalShadowMap",Mn.state.directionalShadowMap,qe),Mn.state.spotShadowMap.length>0&&at.setValue(z,"spotShadowMap",Mn.state.spotShadowMap,qe),Mn.state.pointShadowMap.length>0&&at.setValue(z,"pointShadowMap",Mn.state.pointShadowMap,qe)),q.isSkinnedMesh){at.setOptional(z,q,"bindMatrix"),at.setOptional(z,q,"bindMatrixInverse");let Rt=q.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),at.setValue(z,"boneTexture",Rt.boneTexture,qe))}q.isBatchedMesh&&(at.setOptional(z,q,"batchingTexture"),at.setValue(z,"batchingTexture",q._matricesTexture,qe),at.setOptional(z,q,"batchingIdTexture"),at.setValue(z,"batchingIdTexture",q._indirectTexture,qe),at.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&at.setValue(z,"batchingColorTexture",q._colorsTexture,qe));let ri=X.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&ne.update(q,X,fn),(or||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,at.setValue(z,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=WM()),or){if(at.setValue(z,"toneMappingExposure",P.toneMappingExposure),Ae.needsLights&&dv(on,Ur),me&&G.fog===!0&&ce.refreshFogUniforms(on,me),ce.refreshMaterialUniforms(on,G,xe,Le,T.state.transmissionRenderTarget[w.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Rt=x,Qt=0;for(let zi of T.state.lightProbeGridArray)zi.texture!==null&&(Rt.textures[Qt]=zi.texture,Rt.min[Qt]=zi.boundingBox.min,Rt.max[Qt]=zi.boundingBox.max,Rt.resolution[Qt]=zi.resolution,Qt++);for(let zi in Rt)Rt[zi].length=Qt;on.probesSH.value=Rt.textures,on.probesMin.value=Rt.min,on.probesMax.value=Rt.max,on.probesResolution.value=Rt.resolution}Ws.upload(z,xp(Ae),on,qe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ws.upload(z,xp(Ae),on,qe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&at.setValue(z,"center",q.center),at.setValue(z,"modelViewMatrix",q.modelViewMatrix),at.setValue(z,"normalMatrix",q.normalMatrix),at.setValue(z,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){let Rt=G.uniformsGroups;for(let Qt=0,zi=Rt.length;Qt<zi;Qt++){let bp=Rt[Qt];Ie.update(bp,fn),Ie.bind(bp,fn)}}return fn}function dv(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function pv(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,O,X){let G=Fe.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Fe.get(w.texture).__webglTexture=O,Fe.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let X=Fe.get(w);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,X=0){j=w,V=O,k=X;let G=null,q=!1,me=!1;if(w){let de=Fe.get(w);if(de.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(z.FRAMEBUFFER,de.__webglFramebuffer),Q.copy(w.viewport),ve.copy(w.scissor),Ee=w.scissorTest,ge.viewport(Q),ge.scissor(ve),ge.setScissorTest(Ee),H=-1;return}else if(de.__webglFramebuffer===void 0)qe.setupRenderTarget(w);else if(de.__hasExternalTextures)qe.rebindTextures(w,Fe.get(w.texture).__webglTexture,Fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let $e=w.depthTexture;if(de.__boundDepthTexture!==$e){if($e!==null&&Fe.has($e)&&(w.width!==$e.image.width||w.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(w)}}let be=w.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let Re=Fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Re[O])?G=Re[O][X]:G=Re[O],q=!0):w.samples>0&&qe.useMultisampledRTT(w)===!1?G=Fe.get(w).__webglMultisampledFramebuffer:Array.isArray(Re)?G=Re[X]:G=Re,Q.copy(w.viewport),ve.copy(w.scissor),Ee=w.scissorTest}else Q.copy(Ue).multiplyScalar(xe).floor(),ve.copy(ot).multiplyScalar(xe).floor(),Ee=ft;if(X!==0&&(G=U),ge.bindFramebuffer(z.FRAMEBUFFER,G)&&ge.drawBuffers(w,G),ge.viewport(Q),ge.scissor(ve),ge.setScissorTest(Ee),q){let de=Fe.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,de.__webglTexture,X)}else if(me){let de=O;for(let be=0;be<w.textures.length;be++){let Re=Fe.get(w.textures[be]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+be,Re.__webglTexture,X,de)}}else if(w!==null&&X!==0){let de=Fe.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,de.__webglTexture,X)}H=-1};function yp(w){let O=Fe.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Et.textureFormatReadable(w.format),O.__typeReadable=Et.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,X,G,q,me,Te,de=0){if(!(w&&w.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te],Array.isArray(be)&&(be=be[0])),be){ge.bindFramebuffer(z.FRAMEBUFFER,be);try{let Re=w.textures[de],$e=Re.format,et=Re.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+de);let we=yp(Re);if(we.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-G&&X>=0&&X<=w.height-q&&z.readPixels(O,X,G,q,oe.convert($e),oe.convert(et),me)}finally{let Re=j!==null?Fe.get(j).__webglFramebuffer:null;ge.bindFramebuffer(z.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,O,X,G,q,me,Te,de=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te],Array.isArray(be)&&(be=be[0])),be)if(O>=0&&O<=w.width-G&&X>=0&&X<=w.height-q){ge.bindFramebuffer(z.FRAMEBUFFER,be);let Re=w.textures[de],$e=Re.format,et=Re.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+de);let we=yp(Re);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,tt),z.bufferData(z.PIXEL_PACK_BUFFER,me.byteLength,z.STREAM_READ),z.readPixels(O,X,G,q,oe.convert($e),oe.convert(et),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Bt=j!==null?Fe.get(j).__webglFramebuffer:null;ge.bindFramebuffer(z.FRAMEBUFFER,Bt);let yt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Rm(z,yt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,tt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,me),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(tt),z.deleteSync(yt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,X=0){let G=Math.pow(2,-X),q=Math.floor(w.image.width*G),me=Math.floor(w.image.height*G),Te=O!==null?O.x:0,de=O!==null?O.y:0;qe.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,Te,de,q,me),ge.unbindTexture()},this.copyTextureToTexture=function(w,O,X=null,G=null,q=0,me=0){let Te,de,be,Re,$e,et,we,tt,Bt,yt=w.isCompressedTexture?w.mipmaps[me]:w.image;if(X!==null)Te=X.max.x-X.min.x,de=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,Re=X.min.x,$e=X.min.y,et=X.isBox3?X.min.z:0;else{let at=Math.pow(2,-q);Te=Math.floor(yt.width*at),de=Math.floor(yt.height*at),w.isDataArrayTexture?be=yt.depth:w.isData3DTexture?be=Math.floor(yt.depth*at):be=1,Re=0,$e=0,et=0}G!==null?(we=G.x,tt=G.y,Bt=G.z):(we=0,tt=0,Bt=0);let xt=oe.convert(O.format),hn=oe.convert(O.type),Ae;O.isData3DTexture?(qe.setTexture3D(O,0),Ae=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qe.setTexture2DArray(O,0),Ae=z.TEXTURE_2D_ARRAY):(qe.setTexture2D(O,0),Ae=z.TEXTURE_2D),ge.activeTexture(z.TEXTURE0),ge.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),ge.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ge.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Mn=ge.getParameter(z.UNPACK_ROW_LENGTH),ut=ge.getParameter(z.UNPACK_IMAGE_HEIGHT),Nr=ge.getParameter(z.UNPACK_SKIP_PIXELS),fn=ge.getParameter(z.UNPACK_SKIP_ROWS),Uo=ge.getParameter(z.UNPACK_SKIP_IMAGES);ge.pixelStorei(z.UNPACK_ROW_LENGTH,yt.width),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,yt.height),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,Re),ge.pixelStorei(z.UNPACK_SKIP_ROWS,$e),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,et);let or=w.isDataArrayTexture||w.isData3DTexture,Ur=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let at=Fe.get(w),on=Fe.get(O),ri=Fe.get(at.__renderTarget),Rt=Fe.get(on.__renderTarget);ge.bindFramebuffer(z.READ_FRAMEBUFFER,ri.__webglFramebuffer),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Qt=0;Qt<be;Qt++)or&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(w).__webglTexture,q,et+Qt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(O).__webglTexture,me,Bt+Qt)),z.blitFramebuffer(Re,$e,Re+Te,$e+de,we,tt,we+Te,tt+de,z.DEPTH_BUFFER_BIT,z.NEAREST);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Fe.has(w)){let at=Fe.get(w),on=Fe.get(O);ge.bindFramebuffer(z.READ_FRAMEBUFFER,R),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let ri=0;ri<be;ri++)or?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,at.__webglTexture,q,et+ri):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,at.__webglTexture,q),Ur?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,on.__webglTexture,me,Bt+ri):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,on.__webglTexture,me),q!==0?z.blitFramebuffer(Re,$e,Re+Te,$e+de,we,tt,we+Te,tt+de,z.COLOR_BUFFER_BIT,z.NEAREST):Ur?z.copyTexSubImage3D(Ae,me,we,tt,Bt+ri,Re,$e,Te,de):z.copyTexSubImage2D(Ae,me,we,tt,Re,$e,Te,de);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ur?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Ae,me,we,tt,Bt,Te,de,be,xt,hn,yt.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,me,we,tt,Bt,Te,de,be,xt,yt.data):z.texSubImage3D(Ae,me,we,tt,Bt,Te,de,be,xt,hn,yt):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,me,we,tt,Te,de,xt,hn,yt.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,me,we,tt,yt.width,yt.height,xt,yt.data):z.texSubImage2D(z.TEXTURE_2D,me,we,tt,Te,de,xt,hn,yt);ge.pixelStorei(z.UNPACK_ROW_LENGTH,Mn),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ut),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,Nr),ge.pixelStorei(z.UNPACK_SKIP_ROWS,fn),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,Uo),me===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Ae),ge.unbindTexture()},this.initRenderTarget=function(w){Fe.get(w).__webglFramebuffer===void 0&&qe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?qe.setTextureCube(w,0):w.isData3DTexture?qe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?qe.setTexture2DArray(w,0):qe.setTexture2D(w,0),ge.unbindTexture()},this.resetState=function(){V=0,k=0,j=null,ge.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var of=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return qM(e).buffer}};function qM(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function uf(n){return new cf(n).unpack()}function hf(n){let e=new lf,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var cf=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,r="",s,a;for(;i<e;)s=t[i],s<160?(a=s,i++):(s^192)<32?(a=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(a=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(a=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(a);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*a}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},lf=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),a=2**32,o=t<<31|i+1023<<20|s/a&1048575,c=s%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let a=t[s];if(e.hasOwnProperty(a)){this.pack(a);let o=this.pack(e[a]);if(o instanceof Promise)return o.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new of,this._textEncoder=new TextEncoder}};var x0=!0,_0=!0;function $s(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Di(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){oo("Unable to polyfill events");return}let r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(o,c){if(o!==e)return s.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),s.apply(this,[o,l])};let a=r.removeEventListener;r.removeEventListener=function(o,c){if(o!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(c))return a.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function y0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(x0=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function b0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(_0=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function oo(){if(typeof window=="object"){if(x0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Xs(n,e){_0&&console.warn(n+" is deprecated, please use "+e+" instead.")}function M0(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){let r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt($s(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt($s(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt($s(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=$s(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function v0(n){return Object.prototype.toString.call(n)==="[object Object]"}function df(n){return v0(n)?Object.keys(n).reduce(function(e,t){let i=v0(n[t]),r=i?df(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function ff(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?ff(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{ff(n,n.get(r),t)})}))}function pf(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&s.push(a)}),s.forEach(a=>{n.forEach(o=>{o.type===i&&o.trackId===a.id&&ff(n,o,r)})}),r}var Nl={};Fr(Nl,{fixNegotiationNeeded:()=>yf,shimAddTrackRemoveTrack:()=>_f,shimAddTrackRemoveTrackWithNative:()=>T0,shimGetSendersWithDtmf:()=>vf,shimGetUserMedia:()=>Ll,shimMediaStream:()=>mf,shimOnTrack:()=>gf,shimPeerConnection:()=>Dl,shimSenderReceiverGetStats:()=>xf});var S0=oo;function Ll(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof o[l]=="object"?o[l]:{ideal:o[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(f,p){return f?f+p.charAt(0).toUpperCase()+p.slice(1):p==="deviceId"?"sourceId":p};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",l)]=h.ideal,c.optional.push(f),f={},f[u("max",l)]=h.ideal,c.optional.push(f)):(f[u("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,l)]=h[f])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},r=function(o,c){if(e.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let l=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete o.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(v=>v.kind==="videoinput");let p=f.find(v=>u.some(_=>v.label.toLowerCase().includes(_)));return!p&&f.length&&u.includes("back")&&(p=f[f.length-1]),p&&(o.video.deviceId=l.exact?{exact:p.deviceId}:{ideal:p.deviceId}),o.video=i(o.video),S0("chrome: "+JSON.stringify(o)),c(o)})}o.video=i(o.video)}return S0("chrome: "+JSON.stringify(o)),c(o)},s=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){r(o,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(s(u))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){let o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return r(c,l=>o(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(s(h))))}}}function mf(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function gf(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):a={track:s.track};let o=new Event("track");o.track=s.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[r.stream],this.dispatchEvent(o)}),r.stream.getTracks().forEach(s=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===s.id):a={track:s};let o=new Event("track");o.track=s,o.receiver=a,o.transceiver={receiver:a},o.streams=[r.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Di(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function vf(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,c){let l=r.apply(this,arguments);return l||(l=e(this,o),this._senders.push(l)),l};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){s.apply(this,arguments);let c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(a=>{this._senders.push(e(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(a=>{let o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function xf(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});let r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=r.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>pf(o,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let s=i.apply(this,[]);return s.forEach(a=>a._pc=this),s}),Di(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(a=>pf(a,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let r=arguments[0],s,a,o;return this.getSenders().forEach(c=>{c.track===r&&(s?o=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===r&&(a?o=!0:a=c),c.track===r)),o||s&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function T0(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),r.apply(this,arguments)}}function _f(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return T0(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(p=>p.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new n.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}i.apply(this,[h])};let r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let v=this._streams[u.id];if(v)v.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let _=new n.MediaStream([h]);this._streams[u.id]=_,this._reverseStreams[_.id]=u,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function s(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let p=l._reverseStreams[f],v=l._streams[p.id];u=u.replace(new RegExp(v.id,"g"),p.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function a(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let p=l._reverseStreams[f],v=l._streams[p.id];u=u.replace(new RegExp(p.id,"g"),v.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=n.RTCPeerConnection.prototype[l],u={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[v=>{let _=s(this,v);f[0].apply(null,[_])},v=>{f[1]&&f[1].apply(null,v)},arguments[2]]):h.apply(this,arguments).then(v=>s(this,v))}};n.RTCPeerConnection.prototype[l]=u[l]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:s(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(p=>{this._streams[p].getTracks().find(_=>h.track===_)&&(f=this._streams[p])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Dl(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function yf(n,e){e.version>102||Di(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Ol={};Fr(Ol,{shimAddTransceiver:()=>Af,shimCreateAnswer:()=>Pf,shimCreateOffer:()=>Rf,shimGetDisplayMedia:()=>E0,shimGetParameters:()=>Cf,shimGetStats:()=>Mf,shimGetUserMedia:()=>Ul,shimOnTrack:()=>bf,shimPeerConnection:()=>Fl,shimRTCDataChannel:()=>wf,shimReceiverGetStats:()=>Tf,shimRemoveStream:()=>Ef,shimSenderGetStats:()=>Sf});function Ul(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,a){Xs("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a.audio,"autoGainControl","mozAutoGainControl"),r(a.audio,"noiseSuppression","mozNoiseSuppression")),s(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let o=a.apply(this,arguments);return r(o,"mozAutoGainControl","autoGainControl"),r(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o,"autoGainControl","mozAutoGainControl"),r(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function E0(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function bf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Fl(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function Mf(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[s,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(c=>{if(e.version<53&&!a)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(a,o)}}function Sf(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Tf(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),Di(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Ef(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Xs("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function wf(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Af(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=t.apply(this,arguments);if(s){let{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=r,o.sendEncodings=r,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function Cf(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function Rf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Pf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var zl={};Fr(zl,{shimAudioContext:()=>zf,shimCallbacksAPI:()=>Df,shimConstraints:()=>w0,shimCreateOfferLegacy:()=>Of,shimGetUserMedia:()=>Nf,shimLocalStreamsAPI:()=>If,shimRTCIceServerUrls:()=>Uf,shimRemoteStreamsAPI:()=>Lf,shimTrackEventTransceiver:()=>Ff});function If(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function Lf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);let a=new Event("addstream");a.stream=s,i.dispatchEvent(a)})}),e.apply(i,arguments)}}}function Df(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f};let o=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=o,o=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=o,o=function(c,l,h){let u=a.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=o}function Nf(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(w0(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}.bind(e))}function w0(n){return n&&n.video!==void 0?Object.assign({},n,{video:df(n.video)}):n}function Uf(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){let s=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(Xs("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,s.push(o)):s.push(i.iceServers[a])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Ff(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Of(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function zf(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Hf={};Fr(Hf,{removeExtmapAllowMixed:()=>Hl,shimAddIceCandidateNullOrEmpty:()=>ho,shimConnectionState:()=>kl,shimMaxMessageSize:()=>lo,shimParameterlessSetLocalDescription:()=>fo,shimRTCIceCandidate:()=>co,shimRTCIceCandidateRelayProtocol:()=>Bl,shimSendThrowTypeError:()=>uo});var Ys=Mp(kf());function co(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let r=new e(i),s=Ys.default.parseCandidate(i.candidate);for(let a in s)a in r||Object.defineProperty(r,a,{value:s[a]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Di(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Bl(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Di(n,"icecandidate",e=>{if(e.candidate){let t=Ys.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function lo(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(o){if(!o||!o.sdp)return!1;let c=Ys.default.splitSections(o.sdp);return c.shift(),c.some(l=>{let h=Ys.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(o){let c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},r=function(o){let c=65536;return e.browser==="firefox"&&(e.version<57?o===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(o,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=Ys.default.matchPrefix(o.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=r(c),h=s(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return a.apply(this,arguments)}}function uo(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let a=r.send;r.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return a.apply(r,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let s=i.apply(this,arguments);return t(s,this),s},Di(n,"datachannel",r=>(t(r.channel,r.target),r))}function kl(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let a=new Event("connectionstatechange",r);s.dispatchEvent(a)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Hl(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function ho(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function fo(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}var $M=Mp(kf());function A0({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=oo,i=M0(n),r={browserDetails:i,commonShim:Hf,extractVersion:$s,disableLog:y0,disableWarnings:b0,sdp:$M};switch(i.browser){case"chrome":if(!Nl||!Dl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=Nl,ho(n,i),fo(n,i),Ll(n,i),mf(n,i),Dl(n,i),gf(n,i),_f(n,i),vf(n,i),xf(n,i),yf(n,i),co(n,i),Bl(n,i),kl(n,i),lo(n,i),uo(n,i),Hl(n,i);break;case"firefox":if(!Ol||!Fl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=Ol,ho(n,i),fo(n,i),Ul(n,i),Fl(n,i),Mf(n,i),bf(n,i),Ef(n,i),Sf(n,i),Tf(n,i),wf(n,i),Af(n,i),Cf(n,i),Rf(n,i),Pf(n,i),co(n,i),kl(n,i),lo(n,i),uo(n,i);break;case"safari":if(!zl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=zl,ho(n,i),fo(n,i),Uf(n,i),Of(n,i),Df(n,i),If(n,i),Lf(n,i),Ff(n,i),Nf(n,i),zf(n,i),co(n,i),Bl(n,i),lo(n,i),uo(n,i),Hl(n,i);break;default:t("Unsupported browser!");break}return r}var XM=A0({window:typeof window>"u"?void 0:window}),Vf=XM;function Kr(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var Gl=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU),s=0,a=0;for(;a<i;){let o=Math.min(i,a+this.chunkedMTU),c=e.slice(a,o),l={__peerData:this._dataCount,n:s,data:c,total:r};t.push(l),a=o,s++}return this._dataCount++,t}}};function YM(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.byteLength;return t}var Gf=Vf.default||Vf,po=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Gf.browserDetails.browser}getVersion(){return Gf.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Gf.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},JM=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),R0=()=>Math.random().toString(36).slice(2),C0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Wf=class extends Gl{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=C0,this.browser=po.getBrowser(),this.browserVersion=po.getVersion(),this.pack=hf,this.unpack=uf,this.supports=(function(){let t={browser:po.isBrowserSupported(),webRTC:po.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(C0),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!po.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=JM,this.randomToken=R0}},Cn=new Wf,ZM="PeerJS: ";var qf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[ZM,...t];for(let r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Ce=new qf,jf={},KM=Object.prototype.hasOwnProperty,Tn="~";function go(){}Object.create&&(go.prototype=Object.create(null),new go().__proto__||(Tn=!1));function jM(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function P0(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new jM(t,i||n,r),a=Tn?Tn+e:e;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],s]:n._events[a].push(s):(n._events[a]=s,n._eventsCount++),n}function Vl(n,e){--n._eventsCount===0?n._events=new go:delete n._events[e]}function xn(){this._events=new go,this._eventsCount=0}xn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)KM.call(t,i)&&e.push(Tn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};xn.prototype.listeners=function(e){var t=Tn?Tn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,a=new Array(s);r<s;r++)a[r]=i[r].fn;return a};xn.prototype.listenerCount=function(e){var t=Tn?Tn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};xn.prototype.emit=function(e,t,i,r,s,a){var o=Tn?Tn+e:e;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,r),!0;case 5:return c.fn.call(c.context,t,i,r,s),!0;case 6:return c.fn.call(c.context,t,i,r,s,a),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var f=c.length,p;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,i);break;case 4:c[u].fn.call(c[u].context,t,i,r);break;default:if(!h)for(p=1,h=new Array(l-1);p<l;p++)h[p-1]=arguments[p];c[u].fn.apply(c[u].context,h)}}return!0};xn.prototype.on=function(e,t,i){return P0(this,e,t,i,!1)};xn.prototype.once=function(e,t,i){return P0(this,e,t,i,!0)};xn.prototype.removeListener=function(e,t,i,r){var s=Tn?Tn+e:e;if(!this._events[s])return this;if(!t)return Vl(this,s),this;var a=this._events[s];if(a.fn)a.fn===t&&(!r||a.once)&&(!i||a.context===i)&&Vl(this,s);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==t||r&&!a[o].once||i&&a[o].context!==i)&&c.push(a[o]);c.length?this._events[s]=c.length===1?c[0]:c:Vl(this,s)}return this};xn.prototype.removeAllListeners=function(e){var t;return e?(t=Tn?Tn+e:e,this._events[t]&&Vl(this,t)):(this._events=new go,this._eventsCount=0),this};xn.prototype.off=xn.prototype.removeListener;xn.prototype.addListener=xn.prototype.on;xn.prefixed=Tn;xn.EventEmitter=xn;jf=xn;var jr={};Kr(jr,"ConnectionType",()=>Sr);Kr(jr,"PeerErrorType",()=>Vt);Kr(jr,"BaseConnectionErrorType",()=>$f);Kr(jr,"DataConnectionErrorType",()=>Qf);Kr(jr,"SerializationType",()=>Jl);Kr(jr,"SocketEventType",()=>Mr);Kr(jr,"ServerMessageType",()=>vn);var Sr=(function(n){return n.Data="data",n.Media="media",n})({}),Vt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),$f=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Qf=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Jl=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Mr=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),vn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),I0="1.5.5",Xf=class extends jf.EventEmitter{constructor(e,t,i,r,s,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?"wss://":"ws://";this._baseUrl=o+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+I0),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Ce.log("Server message received:",s)}catch{Ce.log("Invalid server message",r.data);return}this.emit(Mr.Message,s)},this._socket.onclose=r=>{this._disconnected||(Ce.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Mr.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ce.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ce.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:vn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Mr.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Wl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Sr.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ce.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Ce.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Ce.log(`Received ICE candidates for ${t}:`,a.candidate),s.socket.send({type:vn.Candidate,payload:{candidate:a.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ce.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError($f.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ce.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError($f.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ce.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ce.log("Listening for data channel"),e.ondatachannel=a=>{Ce.log("Received data channel");let o=a.channel;s.getConnection(t,i)._initializeDataChannel(o)},Ce.log("Listening for remote stream"),e.ontrack=a=>{Ce.log("Received remote stream");let o=a.streams[0],c=s.getConnection(t,i);if(c.type===Sr.Media){let l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){Ce.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Ce.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ce.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Sr.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:vn.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Vt.WebRTC,r),Ce.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(Vt.WebRTC,i),Ce.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Ce.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ce.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:vn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(Vt.WebRTC,r),Ce.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(Vt.WebRTC,i),Ce.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,r=this.connection.provider;Ce.log("Setting remote description",t);let s=this;try{await i.setRemoteDescription(t),Ce.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(a){r.emitError(Vt.WebRTC,a),Ce.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){Ce.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ce.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Vt.WebRTC,t),Ce.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ce.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ce.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ce.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},ql=class extends jf.EventEmitter{emitError(e,t){Ce.error("Error:",t),this.emit("error",new Yf(`${e}`,t))}},Yf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},$l=class extends ql{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Xl=class n extends $l{static#e=this.ID_PREFIX="mc_";get type(){return Sr.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Cn.randomToken(),this._negotiator=new Wl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ce.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ce.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ce.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case vn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case vn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ce.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ce.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},Jf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:a}=this._options,o=new URL(`${t}://${i}:${r}${s}${a}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",I0),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ce.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Cn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Cn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ce.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Yl=class n extends $l{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Sr.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+R0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Wl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ce.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ce.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ce.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Qf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case vn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case vn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ce.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},vo=class extends Yl{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Yl.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ce.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},mo=class extends vo{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Gl,this.serialization=Jl.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=uf(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let r=YM(i.data);this._handleDataMessage({data:r})}}_send(e,t){let i=hf(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ce.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},Zf=class extends vo{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Jl.None}},Kf=class extends vo{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Cn.chunkedMTU){this.emitError(Qf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Jl.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var xo=class n extends ql{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Zf,json:Kf,binary:mo,"binary-utf8":mo,default:mo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Cn.CLOUD_HOST,port:Cn.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Cn.randomToken(),config:Cn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Cn.CLOUD_HOST?this._options.secure=Cn.isSecure():this._options.host==Cn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ce.setLogFunction(this._options.logFunction),Ce.logLevel=this._options.debug||0,this._api=new Jf(t),this._socket=this._createServerConnection(),!Cn.supports.audioVideo&&!Cn.supports.data){this._delayedAbort(Vt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Cn.validateId(i)){this._delayedAbort(Vt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(Vt.ServerError,r))}_createServerConnection(){let e=new Xf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Mr.Message,t=>{this._handleMessage(t)}),e.on(Mr.Error,t=>{this._abort(Vt.SocketError,t)}),e.on(Mr.Disconnected,()=>{this.disconnected||(this.emitError(Vt.Network,"Lost connection to server."),this.disconnect())}),e.on(Mr.Close,()=>{this.disconnected||this._abort(Vt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,r=e.src;switch(t){case vn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case vn.Error:this._abort(Vt.ServerError,i.msg);break;case vn.IdTaken:this._abort(Vt.UnavailableID,`ID "${this.id}" is taken`);break;case vn.InvalidKey:this._abort(Vt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case vn.Leave:Ce.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case vn.Expire:this.emitError(Vt.PeerUnavailable,`Could not connect to peer ${r}`);break;case vn.Offer:{let s=i.connectionId,a=this.getConnection(r,s);if(a&&(a.close(),Ce.warn(`Offer received for existing Connection ID:${s}`)),i.type===Sr.Media){let c=new Xl(r,this,{connectionId:s,_payload:i,metadata:i.metadata});a=c,this._addConnection(r,a),this.emit("call",c)}else if(i.type===Sr.Data){let c=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=c,this._addConnection(r,a),this.emit("connection",c)}else{Ce.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(s);for(let c of o)a.handleMessage(c);break}default:{if(!i){Ce.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=i.connectionId,a=this.getConnection(r,s);a&&a.peerConnection?a.handleMessage(e):s?this._storeMessage(s,e):Ce.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ce.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Vt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ce.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Vt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ce.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new Xl(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Ce.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ce.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ce.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ce.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ce.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ce.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Vt.ServerError,t))}};var od={};Fr(od,{INSTRUMENTS:()=>Qn,Source:()=>jn,carnet:()=>sd,coder:()=>U0,contexte:()=>tu,decoder:()=>au,direct:()=>Dt,effacer:()=>iu,enregistres:()=>nd,etouffer:()=>id,initAudio:()=>eu,lieu:()=>rd,niveau:()=>su,orchestre:()=>ad,oreilles:()=>nu,pas:()=>Qr,sources:()=>jl,volume:()=>iS,volumeAmbiance:()=>bo,volumeMusique:()=>ru});var Qn=[{cle:"canard",nom:"Canard",verbe:"fait coin-coin"},{cle:"cloche",nom:"Cloche de vache",verbe:"sonne sa cloche"},{cle:"klaxon",nom:"Klaxon",verbe:"klaxonne"},{cle:"hibou",nom:"Hibou",verbe:"hulule"},{cle:"ocarina",nom:"Ocarina",verbe:"joue de l'ocarina"},{cle:"sifflet",nom:"Sifflet",verbe:"siffle"}],Tr,Zl=.6,Oe,Ni,Js,ed,_o,Kl=.5,yo={},jl=new Set;function N0(n,e){let t=n.createBuffer(1,Math.ceil(e*44100),44100),i=t.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;return t}async function QM(n,e){let t=new OfflineAudioContext(1,Math.ceil(n*44100),44100);e({c:t,osc(o,c,l,h,u,{f1:f,att:p=.01,rel:v=.05,dest:_=t.destination,vib:m=0,vibF:d=6}={}){let g=t.createOscillator(),y=t.createGain();if(g.type=o,g.frequency.setValueAtTime(c,l),f&&g.frequency.exponentialRampToValueAtTime(f,l+h),m){let x=t.createOscillator(),M=t.createGain();x.frequency.value=d,M.gain.value=m,x.connect(M).connect(g.frequency),x.start(l),x.stop(l+h)}y.gain.setValueAtTime(0,l),y.gain.linearRampToValueAtTime(u,l+p),y.gain.setValueAtTime(u,Math.max(l+p,l+h-v)),y.gain.linearRampToValueAtTime(0,l+h),g.connect(y).connect(_),g.start(l),g.stop(l+h+.01)},frappe(o,c,l,h,u,f=t.destination){let p=t.createOscillator(),v=t.createGain();p.type=o,p.frequency.value=c,v.gain.setValueAtTime(u,l),v.gain.exponentialRampToValueAtTime(5e-4,l+h),p.connect(v).connect(f),p.start(l),p.stop(l+h)},bruit(o,c,l,h,u,f=1,p=t.destination,v=!0){let _=t.createBufferSource(),m=t.createGain(),d=t.createBiquadFilter();_.buffer=N0(t,c),d.type=h,d.frequency.value=u,d.Q.value=f,m.gain.setValueAtTime(l,o),v&&m.gain.exponentialRampToValueAtTime(5e-4,o+c),_.connect(d).connect(m).connect(p),_.start(o)},filtre(o,c,l=1,h=t.destination){let u=t.createBiquadFilter();return u.type=o,u.frequency.value=c,u.Q.value=l,u.connect(h),u}});let r=await t.startRendering(),s=r.getChannelData(0),a=0;for(let o of s)a=Math.max(a,Math.abs(o));if(a)for(let o=0;o<s.length;o++)s[o]*=.9/a;return r}var nd=new Set,L0={manege:[.15,15.66],fontaine:[.15,7.66]},Lt=n=>440*2**((n-69)/12),eS=new Set(["canard","cloche","klaxon","hibou","ocarina","sifflet","manege","etang","clocher","fontaine","retrouve","fini"]),tS={canard:[.75,n=>{for(let[e,t]of[[0,.2],[.27,.36]]){let i=n.filtre("bandpass",1150,2.2),r=n.filtre("bandpass",2300,3);n.osc("sawtooth",300,e,t,1,{f1:215,dest:i}),n.osc("sawtooth",302,e,t,.6,{f1:213,dest:r}),n.bruit(e,t,.12,"bandpass",1800,1)}}],cloche:[1.5,n=>{for(let e of[0,.3,.6])n.frappe("square",562,e,.8,.5,n.filtre("bandpass",900,.7)),n.frappe("square",845,e,.6,.5,n.filtre("bandpass",1500,.7)),n.bruit(e,.03,.8,"highpass",2500)}],klaxon:[.9,n=>{let e=n.filtre("lowpass",2800,1);for(let[t,i]of[[0,.16],[.24,.5]])n.osc("sawtooth",392,t,i,.5,{dest:e}),n.osc("sawtooth",494,t,i,.5,{dest:e}),n.osc("square",196,t,i,.3,{dest:e})}],hibou:[1.5,n=>{for(let[e,t,i,r]of[[0,.22,560,600],[.4,.85,620,520]])n.osc("triangle",i,e,t,.8,{f1:r,att:.05,rel:.2,vib:12,vibF:9}),n.osc("sine",i*2,e,t,.25,{f1:r*2,att:.05,rel:.2}),n.bruit(e,t,.25,"bandpass",1400,1.5)}],ocarina:[1.2,n=>{for(let[e,t,i]of[[0,.26,74],[.3,.26,78],[.6,.55,81]])n.osc("sine",Lt(i),e,t,.7,{att:.04,rel:.12,vib:5,vibF:5}),n.osc("triangle",Lt(i)*2,e,t,.12,{att:.04,rel:.12}),n.bruit(e,t,.05,"bandpass",Lt(i)*2,2,void 0,!1)}],sifflet:[1.2,n=>{for(let[e,t]of[[0,.3],[.42,.65]]){for(let i of[622,784,932])n.osc("triangle",i,e,t,.3,{att:.05,rel:.15});n.bruit(e,t,.1,"bandpass",1600,1,void 0,!1)}}],manege:[14.4,n=>{let e=n.filtre("lowpass",3800),t=.3;[72,76,79,84,0,79,81,79,77,76,0,72,74,77,81,86,0,81,83,81,79,77,0,74,76,79,84,88,0,84,86,84,83,81,79,77,76,74,71,74,79,77,72,0,67,72,0,0].forEach((r,s)=>r&&["square","triangle"].forEach((a,o)=>n.osc(a,Lt(r+o*12),s*t,t*.9,o?.22:.16,{dest:e,att:.02,vib:4})));for(let r=0;r<16;r++){let s=[48,48,50,50,48,48,53,53,48,48,53,50,55,55,48,48][r];n.osc("triangle",Lt(s),r*3*t,t*.8,.4,{dest:e});for(let a of[1,2])for(let o of[12,16,19])n.osc("square",Lt(s+o),(r*3+a)*t,t*.45,.05,{dest:e})}}],etang:[7,n=>{for(let[e,t]of[[.1,1],[.55,1],[1.9,.8],[2.2,.8],[2.5,.8],[3.7,1.25],[4.6,1],[5,1],[5.9,.8]])for(let i=0;i<6;i++)n.osc("sawtooth",190*t,e+i*.035,.03,.6,{dest:n.filtre("bandpass",1250*t,3),att:.004,rel:.02});n.bruit(0,7,.02,"bandpass",900,.5,void 0,!1)}],clocher:[11,n=>{for(let e of[0,2.2,4.4])[[.5,5,.3],[1,4.5,.5],[1.19,3,.35],[1.5,2.5,.25],[2,2.5,.35],[2.74,1.3,.2],[4.1,.7,.12]].forEach(([t,i,r])=>n.frappe("sine",330*t,e,i,r))}],fontaine:[4,n=>{n.bruit(0,4,.3,"bandpass",1500,.4,void 0,!1);for(let e=0;e<60;e++){let t=Math.random()*3.8,i=600+Math.random()*1500;n.osc("sine",i,t,.06,.14,{f1:i*1.5})}}],retrouve:[1.1,n=>[72,76,79,84].forEach((e,t)=>{n.frappe("triangle",Lt(e),t*.09,.7,.4),n.frappe("sine",Lt(e)*2,t*.09,.4,.2)})],fini:[2.6,n=>[[0,60],[0,67],[.2,72],[.4,76],[.6,79],[.95,77],[1.15,79],[1.35,84],[1.35,76],[1.35,72]].forEach(([e,t])=>{n.osc("sawtooth",Lt(t),e,e>1.3?1.1:.22,.25,{dest:n.filtre("lowpass",2500),vib:5})})],pince:[.3,n=>{for(let e of[0,.11])n.bruit(e,.02,1,"bandpass",3100-e*6e3,3),n.frappe("square",1850-e*4e3,e,.05,.25)}],renifle:[1.5,n=>{for(let[e,t]of[[0,.22],[.32,.22],[.66,.6]])n.bruit(e,t,.7,"bandpass",640,4,void 0,!1);n.osc("sawtooth",92,.66,.7,.18,{f1:70,att:.2,rel:.3,dest:n.filtre("lowpass",500,4)})}],tampon:[1.4,n=>{n.frappe("sine",48,0,.9,1),n.bruit(0,.12,.9,"lowpass",900,.7);for(let e of[185,196,277])n.osc("sawtooth",e,.05,1.2,.14,{f1:e*.5,rel:.8,dest:n.filtre("lowpass",1300)})}],coeur:[.6,n=>{n.frappe("sine",58,0,.22,1),n.frappe("sine",50,.2,.3,.7)}],objet:[1.3,n=>{n.frappe("sine",1568,0,.9,.4),n.frappe("sine",2349,.12,.9,.3),n.frappe("triangle",784,0,.3,.15)}],prendre:[.35,n=>{n.osc("triangle",420,0,.12,.6,{f1:880}),n.bruit(0,.05,.4,"highpass",2500)}],poser:[.4,n=>{n.frappe("triangle",190,0,.25,.9),n.bruit(0,.06,.7,"lowpass",1400)}],marteau:[.5,n=>{n.frappe("square",1240,0,.3,.16),n.frappe("sine",2790,0,.35,.3),n.frappe("triangle",170,0,.14,.9),n.bruit(0,.02,.9,"highpass",2200)}],installe:[1.2,n=>{n.frappe("triangle",110,0,.5,1),n.bruit(0,.1,.6,"lowpass",1800),[60,67,72].forEach((e,t)=>n.osc("square",Lt(e),.18+t*.12,.5,.16,{att:.03,rel:.2,dest:n.filtre("lowpass",2200)}))}],manivelle:[.8,n=>{for(let e=0;e<5;e++)n.bruit(e*.13,.04,.6,"bandpass",1500+e*120,5);n.osc("sawtooth",55,0,.75,.5,{f1:82,att:.1,rel:.2,dest:n.filtre("lowpass",420)})}],zip:[.3,n=>{let e=n.filtre("bandpass",1500,1.2);n.osc("sawtooth",210,0,.28,.4,{f1:225,att:.06,rel:.1,dest:e}),ji(n,0,.28,.5,2100,1.4,e)}],barreau:[.2,n=>{n.frappe("triangle",300,0,.12,.6),n.frappe("sine",620,0,.08,.25)}],bulle:[.7,n=>{n.osc("sine",260,0,.16,.8,{f1:1500});for(let e=0;e<5;e++)n.osc("sine",700+e*190,.15+e*.07,.08,.35,{f1:1300+e*260})}],bocalPose:[.5,n=>{n.frappe("sine",1320,0,.35,.5),n.frappe("sine",3310,0,.2,.25),n.osc("sine",520,.12,.1,.5,{f1:210})}],bocalOuvre:[.45,n=>{n.osc("sine",210,0,.07,.9,{f1:760}),n.bruit(.04,.2,.3,"highpass",3e3)}],oreilles:[1.3,n=>{n.osc("sine",300,0,1.2,.5,{f1:1200,att:.2,rel:.5,vib:40,vibF:7}),n.osc("sine",1210,0,1.2,.4,{f1:296,att:.2,rel:.5,vib:40,vibF:5})}],ranime:[1.4,n=>[60,64,67,72,76,84].forEach((e,t)=>{n.osc("triangle",Lt(e),t*.1,.6,.35,{att:.02,rel:.4})})],baleine:[7,n=>{let e=n.filtre("lowpass",900,2);for(let[t,i,r,s]of[[0,2.4,130,240],[2.2,1.9,260,160],[4.2,2.6,170,92]])n.osc("triangle",r,t,i,.6,{f1:s,att:.6,rel:.9,vib:6,vibF:4,dest:e}),n.osc("sine",r*2.01,t,i,.22,{f1:s*2,att:.6,rel:.9,vib:9,vibF:3})}],cabine:[3.4,n=>{let e=n.filtre("bandpass",1500,.8);for(let t of[0,1.8])for(let i=0;i<22;i++)n.frappe("sine",i%2?1170:1460,t+i*.05,.2,.35,e)}],source:[5,n=>{n.bruit(0,5,.12,"lowpass",260,1,void 0,!1);for(let e=0;e<46;e++){let t=Math.random()*4.7,i=160+Math.random()*420;n.osc("sine",i,t,.09+Math.random()*.12,.2,{f1:i*2.1})}}],...Object.fromEntries([0,1,2,3,4].flatMap(n=>[["herbe"+n,[.24,e=>{let t=e.filtre("lowpass",1500+n*160,.5);e.osc("sine",88+n*7,0,.09,.12,{f1:60,att:.02,rel:.06});for(let i=0;i<3;i++)ji(e,i*(.028+n*.004),.1+i*.02,.5-i*.12,700+n*130+i*260,.7,t)}]],["gravier"+n,[.26,e=>{let t=e.filtre("lowpass",2300,.5);ji(e,0,.13,.5,420+n*40,.7,t);for(let i=0;i<4+n%3;i++)ji(e,.015+Math.random()*.11,.035,.16+Math.random()*.16,1100+Math.random()*1e3,1.6,t)}]],["sable"+n,[.3,e=>{ji(e,0,.24,.6,340+n*55,.6,e.filtre("lowpass",900,.5)),ji(e,.05,.16,.25,800+n*90,.8,e.filtre("lowpass",1300,.5))}]],["eau"+n,[.34,e=>{ji(e,0,.26,.4,600+n*70,.6,e.filtre("lowpass",1500,.5)),e.osc("sine",330+n*45,.07,.11,.2,{f1:620+n*50,att:.03,rel:.05})}]],["pasC"+n,[.42,e=>{e.osc("sine",104-n*5,0,.2,.55,{f1:72,att:.018,rel:.14}),ji(e,0,.1,.35,360+n*45,.8,e.filtre("lowpass",800,.5)),ji(e,.12+n*.012,.15,.13,950+n*120,1.2,e.filtre("lowpass",1700,.5))}]]])),...Object.fromEntries([0,1,2,3,4,5,"T"].map(n=>["orch"+n,[16*.9,e=>nS(e,n)]]))};function ji(n,e,t,i,r,s,a){let o=n.c.createGain(),c=n.c.createBufferSource(),l=n.c.createBiquadFilter();c.buffer=N0(n.c,t),l.type="bandpass",l.frequency.value=r,l.Q.value=s,o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+t*.28),o.gain.exponentialRampToValueAtTime(5e-4,e+t),c.connect(l).connect(o).connect(a),c.start(e)}function nS(n,e){let i=[57,60,64],r=[62,65,69],s=[55,59,62],a=[60,64,67],o=[53,57,60],c=[56,59,64],l=[i,i,r,r,s,s,a,a,o,o,r,r,c,c,i,c],h=[[76,2],[77,1],[76,2],[72,1],[74,2],[77,1],[81,3],[79,2],[77,1],[74,2],[71,1],[76,2],[79,1],[84,3],[81,2],[79,1],[77,2],[81,1],[77,2],[74,1],[69,3],[71,2],[74,1],[80,2],[76,1],[81,1],[76,1],[72,1],[71,3]];if(e===0){let u=n.filtre("bandpass",620,.8),f=n.filtre("bandpass",1250,2.5);l.forEach((p,v)=>{let _=(v%2?p[2]-12:p[0])-12;for(let m of[u,f])n.osc("sawtooth",Lt(_)*1.02,v*3*.3,.3*.8,m===u?.8:.35,{f1:Lt(_),att:.012,rel:.12,dest:m})})}if(e===1&&l.forEach((u,f)=>[0,1,2,1,2,1].forEach((p,v)=>{let _=(f*3+v*.5)*.3,m=Lt(u[p]+12);n.frappe("sine",m,_,.55,.5),n.frappe("sine",m*2.76,_,.22,.14),n.frappe("triangle",m*2,_,.3,.12)})),e===2){let u=n.filtre("lowpass",1500,.8);l.forEach((f,p)=>[1,2].forEach(v=>f.forEach(_=>n.osc("sawtooth",Lt(_),(p*3+v)*.3,.3*.5,.2,{att:.015,rel:.06,dest:u}))))}if(e===3)for(let u=0;u<16;u+=2){let f=l[u],p=l[u+1];[f[0]+12,f[2]].forEach((v,_)=>{let m=_?p[2]:p[0]+12;for(let[d,g]of v===m?[[v,6]]:[[v,3]])n.osc("triangle",Lt(d),u*3*.3,g*.3,.4,{att:.16,rel:.25,vib:3,vibF:5});v!==m&&n.osc("triangle",Lt(m),(u+1)*3*.3,3*.3,.4,{att:.16,rel:.25,vib:3,vibF:5})})}if(e===4){let u=0;for(let[f,p]of h)u+p<=48&&(n.osc("sine",Lt(f),u*.3,p*.3*.94,.7,{att:.035,rel:.1,vib:5,vibF:5.5}),n.osc("triangle",Lt(f)*2,u*.3,p*.3*.94,.1,{att:.035,rel:.1}),n.bruit(u*.3,.06,.06,"bandpass",Lt(f)*2,2)),u+=p}if(e===5&&l.forEach((u,f)=>{f%2?[[2,0],[1,.5],[2,1],[0,1.5],[2,2]].forEach(([p,v])=>{let _=(f*3+v)*.3;n.osc("sine",Lt(u[p]+24),_,.3*.42,.5,{att:.02,rel:.06,vib:14,vibF:22}),n.bruit(_,.05,.05,"bandpass",4200,2)}):f%4===0&&n.osc("sine",Lt(u[2]+24),f*3*.3,.3*1.6,.35,{att:.05,rel:.2,vib:20,vibF:20})}),e==="T")for(let u=0;u<16;u++){n.frappe("sine",66,u*3*.3,.26,1),n.bruit(u*3*.3,.04,.35,"lowpass",900);for(let f of[1,2])n.bruit((u*3+f)*.3,.09,.28,"highpass",5200),n.frappe("triangle",210,(u*3+f)*.3,.06,.14);if(u%8===7)for(let f=0;f<6;f++)n.bruit((u*3+f*.5)*.3,.07,.2+f*.05,"bandpass",1900,.8)}}async function eu(){if(Oe)return await Oe.resume(),Oe;Oe=new(window.AudioContext||window.webkitAudioContext),Oe.resume();let n=Oe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,Ni=Oe.createGain(),Ni.gain.value=.9,Ni.connect(n).connect(Oe.destination),Js=Oe.createGain(),Js.gain.value=Kl,Js.connect(Ni),Tr=Oe.createGain(),Tr.gain.value=Zl,Tr.connect(n),ed=Oe.createConvolver();let e=Oe.createBuffer(2,Oe.sampleRate*1.6,Oe.sampleRate);for(let t=0;t<2;t++){let i=e.getChannelData(t);for(let r=0;r<i.length;r++)i[r]=(Math.random()*2-1)*(1-r/i.length)**4}return ed.buffer=e,_o=Oe.createGain(),_o.gain.value=.22,_o.connect(ed).connect(Ni),await Promise.all(Object.entries(tS).map(async([t,[i,r]])=>{try{if(!eS.has(t))throw 0;let s=await fetch(`sons/${t}.mp3`);if(!s.ok)throw 0;yo[t]=await Oe.decodeAudioData(await s.arrayBuffer()),nd.add(t)}catch{yo[t]=await QM(i,r)}})),Oe}var tu=()=>Oe;function iS(n){Ni&&Ni.gain.setTargetAtTime(n,Oe.currentTime,.03)}var jn=class{constructor(e,t,i,{ref:r=2,pente:s=1.15,gain:a=1,rev:o=1,portee:c=0}={}){this.portee=c,this.x=e,this.y=t,this.z=i,this.entree=Oe.createGain(),this.entree.gain.value=a,this.filtre=Oe.createBiquadFilter(),this.filtre.type="lowpass",this.filtre.frequency.value=18e3;let l=this.pan=Oe.createPanner();l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=r,l.rolloffFactor=s,this.prox=Oe.createGain(),this.prox.gain.value=c?0:1,this.entree.connect(this.prox).connect(this.filtre).connect(l).connect(c?Js:Ni),this.rev=Oe.createGain(),this.rev.gain.value=.5*o,c||l.connect(this.rev).connect(_o),this.placer(e,i,t),jl.add(this)}placer(e,t,i=this.y){this.x=e,this.y=i,this.z=t;let r=Oe.currentTime;for(let s of[this.pan,this.suiveur])s&&(s.positionX?(s.positionX.setTargetAtTime(e,r,.03),s.positionY.setTargetAtTime(i,r,.03),s.positionZ.setTargetAtTime(t,r,.03)):s.setPosition(e,i,t))}jouer(e,{vitesse:t=1,v:i=1,boucle:r=!1,quand:s=0}={}){let a=Oe.createBufferSource(),o=Oe.createGain();return a.buffer=typeof e=="string"?yo[e]:e,a.loop=r,a.playbackRate.value=t,o.gain.value=i,r&&nd.has(e)&&L0[e]&&([a.loopStart,a.loopEnd]=L0[e]),a.connect(o).connect(this.entree),a.start(Oe.currentTime+s,r?.2+Math.random()*(a.buffer.duration-.6):0),this.son=a,a}couper(){try{this.son?.stop()}catch{}this.pan.disconnect(),this.entree.disconnect(),this.rev.disconnect(),jl.delete(this)}};function Dt(n,e=1,t=!1,i=1){let r=Oe.createBufferSource(),s=Oe.createGain();return r.buffer=yo[n],r.loop=t,r.playbackRate.value=i,s.gain.value=e,r.connect(s).connect(Ni),r.start(),r}function nu(n,e,t,i){let r=Oe.listener,s=Oe.currentTime,a=-Math.sin(i),o=-Math.cos(i);r.positionX?(r.positionX.setTargetAtTime(n,s,.015),r.positionY.setTargetAtTime(e,s,.015),r.positionZ.setTargetAtTime(t,s,.015),r.forwardX.setTargetAtTime(a,s,.015),r.forwardY.value=0,r.forwardZ.setTargetAtTime(o,s,.015),r.upX.value=0,r.upY.value=1,r.upZ.value=0):(r.setPosition(n,e,t),r.setOrientation(a,0,o,0,1,0))}function id(n,e,t,i){let r=-Math.sin(t),s=-Math.cos(t);for(let a of jl){let o=a.x-n,c=a.z-e,l=Math.hypot(o,c)||1,h=Math.max(0,-(o*r+c*s)/l),u=0;for(let p of i){if(!p.haut)continue;let v=((p.x-n)*o+(p.z-e)*c)/(l*l);v<=0||v>=1||Math.hypot(n+o*v-p.x,e+c*v-p.z)<p.r*.85&&Math.hypot(a.x-p.x,a.z-p.z)>p.r&&u++}if(a.portee){let p=Math.max(0,1-l/a.portee);a.prox.gain.setTargetAtTime(p*p*(3-2*p),Oe.currentTime,.15)}let f=17e3*(1-.72*h*Math.min(1,l/3))/(1+u*2.2)/(1+l/70);a.filtre.frequency.setTargetAtTime(Math.max(700,f),Oe.currentTime,.06)}}function bo(n){Kl=n,Oe&&Js.gain.setTargetAtTime(n,Oe.currentTime,.1)}function iu(n=2.2){let e=Oe.currentTime,t=Js.gain;t.cancelScheduledValues(e),t.setTargetAtTime(Kl*.12,e,.08),t.setTargetAtTime(Kl,e+n,.6);let i=Tr.gain;i.cancelScheduledValues(e),i.setTargetAtTime(Zl*.22,e,.08),i.setTargetAtTime(Zl,e+n,.5)}function ru(n){Zl=n,Oe&&Tr.gain.setTargetAtTime(n,Oe.currentTime,.1)}function su(n){let e=Oe.createAnalyser(),t=new Float32Array(256);return e.fftSize=256,n.connect(e),()=>{e.getFloatTimeDomainData(t);let i=0;for(let r of t)i=Math.max(i,Math.abs(r));return i}}function rd(n){Oe&&_o.gain.setTargetAtTime(n==="abysse"?.5:.22,Oe.currentTime,.2)}var td=12e3,Ql=255;function U0(n,e){let t=e/td,i=Math.floor(n.length/t),r=new Uint8Array(i),s=.05;for(let o of n)s=Math.max(s,Math.abs(o));for(let o=0;o<i;o++){let c=0,l=0;for(let h=Math.floor(o*t);h<(o+1)*t&&h<n.length;h++)c+=n[h],l++;c=c/(l||1)/s*.9,r[o]=Math.round((Math.sign(c)*Math.log(1+Ql*Math.abs(c))/Math.log(1+Ql)+1)*127.5)}let a="";for(let o=0;o<i;o+=8e3)a+=String.fromCharCode(...r.subarray(o,o+8e3));return btoa(a)}function au(n){let e=atob(n),t=e.length;if(!t||t>td*6)return null;let i=Oe.createBuffer(1,t,td),r=i.getChannelData(0);for(let s=0;s<t;s++){let a=e.charCodeAt(s)/127.5-1;r[s]=Math.sign(a)*((1+Ql)**Math.abs(a)-1)/Ql}return i}function sd(n){let e=Oe.sampleRate,t=e*4,i=new Float32Array(t),r=0,s=Oe.createScriptProcessor(2048,1,1),a=Oe.createGain();return a.gain.value=0,n.connect(s),s.connect(a).connect(Ni),s.onaudioprocess=o=>{let c=o.inputBuffer.getChannelData(0);for(let l=0;l<c.length;l++)i[(r+l)%t]=c[l];r+=c.length},{prendre(o){let c=Math.min(Math.floor(o*e),r,t),l=new Float32Array(c);for(let h=0;h<c;h++)l[h]=i[(r-c+h+t*8)%t];return U0(l,e)},couper(){s.disconnect()}}}function ad(){let n=Oe.currentTime+.15,e=[],t=(s,a)=>{let o=Oe.createBufferSource(),c=Oe.createGain();o.buffer=yo[s],o.loop=!0,c.gain.value=0,o.connect(c).connect(a),o.start(n);let l=-1,h={g:c,regler(u,f=1){u!==l&&(l=u,c.gain.setTargetAtTime(u*f,Oe.currentTime,u?.5:.25))},couper(){try{o.stop()}catch{}c.disconnect()}};return e.push(h),h},i=[.62,.17,.34,.18,.19,.11],r=t("orchT",Tr);return{partie(s,a){let o=Tr,c=null;a&&(c=Oe.createPanner(),c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=5,c.rolloffFactor=1.1,c.connect(Tr),o=c,a.suiveur=c,a.placer(a.x,a.z));let l=t("orch"+s,o);return{regler:h=>l.regler(h,i[s])}},tambour(s){r.regler(s,.36)},couper(){e.forEach(s=>s.couper())}}}var D0={};function Qr(n){let e;do e=Math.floor(Math.random()*5);while(e===D0[n]);return D0[n]=e,n+e}var wu={};Fr(wu,{COMMUN:()=>sn,DESSIN:()=>_n,FAIRE:()=>du,LUM:()=>xu,MOD:()=>Ui,M_FEUILLE:()=>Mu,M_HALO:()=>Md,M_HERBE:()=>ug,M_OBJ:()=>cg,RELIEF:()=>Ro,SOL_V:()=>_u,TAILLE:()=>er,TOUFFE:()=>ra,U:()=>Me,aube:()=>yd,banquet:()=>XS,bonhomme:()=>VS,bulle:()=>JS,cam:()=>Ke,carteSol:()=>Su,chaise:()=>YS,construire:()=>zS,controleur:()=>WS,corde:()=>aa,demarrer:()=>Ad,densite:()=>wd,dessiner:()=>ca,echelle:()=>Ed,grille:()=>bu,guirlandes:()=>Tu,halos:()=>ts,lireModeles:()=>bd,lueur:()=>Td,main:()=>GS,nuee:()=>es,objet:()=>$S,palette:()=>Ao,piece:()=>Be,poserRelief:()=>yu,qualite:()=>Rr,regler:()=>Eu,scene:()=>it,taille:()=>oa,teinteSimple:()=>gu,vignettes:()=>Cd});var Zs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var di=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rS=new Os(-1,1,1,-1,0,1),cd=class extends Ft{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}},sS=new cd,Ks=class{constructor(e){this._mesh=new st(sS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var js=class extends di{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof je?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Jr.clone(e.uniforms),this.material=new je({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ks(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Mo=class extends di{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},ou=class extends di{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var cu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Pe);this._width=i.width,this._height=i.height,t=new It(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$t}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new js(Zs),this.copyPass.material.blending=Zi,this.timer=new Ya}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Mo!==void 0&&(a instanceof Mo?i=!0:a instanceof ou&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var lu=class extends di{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ze}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var F0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Qs=class n extends di{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new It(s,a,{type:$t,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new It(s,a,{type:$t,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new It(s,a,{type:$t,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}let o=F0;this.highPassUniforms=Jr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new je({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Jr.clone(Zs.uniforms),this.blendMaterial=new je({uniforms:this.copyUniforms,vertexShader:Zs.vertexShader,fragmentShader:Zs.fragmentShader,premultipliedAlpha:!0,blending:Gr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ze,this._oldClearAlpha=1,this._basic=new gr,this._fsQuad=new Ks(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Pe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let r=[],s=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;r.push((a*o+(a+1)*c)/l),s.push(l)}return new je({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new je({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Qs.BlurDirectionX=new Pe(1,0);Qs.BlurDirectionY=new Pe(0,1);var kn=Uint8Array,ea=Uint16Array,aS=Int32Array,O0=new kn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),z0=new kn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),oS=new kn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),B0=function(n,e){for(var t=new ea(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new aS(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},k0=B0(O0,2),H0=k0.b,cS=k0.r;H0[28]=258,cS[258]=28;var V0=B0(z0,0),lS=V0.b,oC=V0.r,hd=new ea(32768);for(ht=0;ht<32768;++ht)Qi=(ht&43690)>>1|(ht&21845)<<1,Qi=(Qi&52428)>>2|(Qi&13107)<<2,Qi=(Qi&61680)>>4|(Qi&3855)<<4,hd[ht]=((Qi&65280)>>8|(Qi&255)<<8)>>1;var Qi,ht,So=(function(n,e,t){for(var i=n.length,r=0,s=new ea(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new ea(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new ea(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],h=e-n[r],u=a[n[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[hd[u]>>c]=l}else for(o=new ea(i),r=0;r<i;++r)n[r]&&(o[r]=hd[a[n[r]-1]++]>>15-n[r]);return o}),To=new kn(288);for(ht=0;ht<144;++ht)To[ht]=8;var ht;for(ht=144;ht<256;++ht)To[ht]=9;var ht;for(ht=256;ht<280;++ht)To[ht]=7;var ht;for(ht=280;ht<288;++ht)To[ht]=8;var ht,G0=new kn(32);for(ht=0;ht<32;++ht)G0[ht]=5;var ht;var uS=So(To,9,1);var hS=So(G0,5,1),ld=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},pi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},ud=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},fS=function(n){return(n+7)/8|0},dS=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new kn(n.subarray(e,t))};var pS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],mi=function(n,e,t){var i=new Error(e||pS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,mi),!t)throw i;return i},mS=function(n,e,t,i){var r=n.length,s=i?i.length:0,a=r*8,o=!t,c=e.i,l=o||c!=2,h=e.f||0,u=e.p||0,f=e.b||0,p=e.l,v=e.d,_=e.m,m=e.n;if(!r||h&&!p)return o?new kn(0):t.subarray(0,e.b||0);o&&(t=new kn(r*3));var d=function(Ue){var ot=t.length;if(Ue>ot){var ft=new kn(Math.max(ot*2,Ue));ft.set(t),t=ft}};do{if(!p){h=pi(n,u,1);var g=pi(n,u+1,3);if(u+=3,g)if(g==1)p=uS,v=hS,_=9,m=5;else if(g==2){var T=pi(n,u,31)+257,b=pi(n,u+10,15)+4,S=T+pi(n,u+5,31)+1;u+=14;for(var L=new kn(S),P=new kn(19),D=0;D<b;++D)P[oS[D]]=pi(n,u+D*3,7);u+=b*3;for(var A=ld(P),U=(1<<A)-1,R=So(P,A,1),D=0;D<S;){var F=R[pi(n,u,U)];u+=F&15;var y=F>>4;if(y<16)L[D++]=y;else{var V=0,k=0;for(y==16?(k=3+pi(n,u,3),u+=2,V=L[D-1]):y==17?(k=3+pi(n,u,7),u+=3):y==18&&(k=11+pi(n,u,127),u+=7);k--;)L[D++]=V}}var j=L.subarray(0,T),H=L.subarray(T);_=ld(j),m=ld(H),p=So(j,_,1),v=So(H,m,1)}else mi(1);else{var y=fS(u)+4,x=n[y-4]|n[y-3]<<8,M=y+x;if(M>r){c&&mi(0);break}l&&d(f+x),t.set(n.subarray(y,Math.min(M,y+t.length-f)),f),e.b=f+=x,e.p=u=M*8,e.f=h;continue}if(u>a){c&&mi(0);break}}l&&d(f+131072);for(var J=(1<<_)-1,Q=(1<<m)-1,ve=u;;ve=u){var V=p[ud(n,u)&J],Ee=V>>4;if(u+=V&15,u>a){c&&mi(0);break}if(V||mi(2),Ee<256)t[f++]=Ee;else if(Ee==256){ve=u,p=null;break}else{var K=Ee-254;if(Ee>264){var D=Ee-257,fe=O0[D];K=pi(n,u,(1<<fe)-1)+H0[D],u+=fe}var Se=v[ud(n,u)&Q],Le=Se>>4;Se||mi(3),u+=Se&15;var H=lS[Le];if(Le>3){var fe=z0[Le];H+=ud(n,u)&(1<<fe)-1,u+=fe}if(u>a){c&&mi(0);break}l&&d(f+131072);var xe=f+K;if(f<H){var Ge=s-H,Pt=Math.min(H,xe);for(Ge+f<0&&mi(3);f<Pt;++f)t[f]=i[Ge+f]}for(;f<xe;++f)t[f]=t[f-H]}}e.l=p,e.p=ve,e.b=f,e.f=h,p&&(h=1,e.m=_,e.d=v,e.n=m)}while(!h&&(l||f<t.length));return f!=t.length&&o?dS(t,0,f):t.subarray(0,f)};var gS=new kn(0);var vS=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&mi(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},xS=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function W0(n,e){var t=vS(n),i=n.length-t-8,r=xS(n);return(i<0||r>i*1032)&&mi(6,"invalid gzip data"),mS(n.subarray(t,-8),{i:2},e&&e.out||new kn(r),e&&e.dictionary)}var _S=typeof TextDecoder<"u"&&new TextDecoder,yS=0;try{_S.decode(gS,{stream:!0}),yS=1}catch{}var Eo=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},En=Math.hypot,Hn=.5;function q0(n,e,t){let{reperes:i,allees:r,centre:s,etabli:a}=n,o=i.filter(A=>A!==s&&A!==a),c=(A,U,R)=>En(A,U)>R,l=r.map(([A,U])=>[A.x,A.z,U.x,U.z]),h=(A,U)=>Math.min(...l.map(([R,F,V,k])=>{let j=V-R,H=k-F,J=Math.max(0,Math.min(1,((A-R)*j+(U-F)*H)/(j*j+H*H||1)));return En(A-R-j*J,U-F-H*J)})),u=[e()*6,e()*6,e()*6,e()*6],f=[],p=[];for(let[A,U]of r.slice(4,7))f.push({x:U.x,z:U.z,r:U.r+7.5,h:3.6+e()*.8,rampe:Math.atan2(A.z-U.z,A.x-U.x),f:e()*6,lieu:U});let v=[3.4,2,4.2,3.2,2,3.8];for(let A=0,U=0;A<v.length&&U<1500;U++){let R=e()*6.28,F=30+Math.sqrt(e())*(t-46),V=Math.cos(R)*F,k=Math.sin(R)*F,j=5.5+e()*3.5;o.every(H=>En(H.x-V,H.z-k)>H.r+j+9)&&f.every(H=>En(H.x-V,H.z-k)>H.r+j+14)&&h(V,k)>j+3.5&&En(a.x-V,a.z-k)>j+10&&(f.push({x:V,z:k,r:j,h:v[A],rampe:null,f:e()*6}),A++)}let _=(A,U,R,F,V)=>{let k={x:A,z:U,ang:R,l:F,w:V,p:4.6,f:e()*6,c:Math.cos(R),s:Math.sin(R)};for(let j=-F/2;j<=F/2;j+=3){let H=A+k.c*j,J=U+k.s*j;if(!c(H,J,27)||En(H,J)>t-7||o.some(Q=>En(Q.x-H,Q.z-J)<Q.r+6.5)||f.some(Q=>En(Q.x-H,Q.z-J)<Q.r+(Q.rampe===null?5:16))||p.some(Q=>{let ve=(H-Q.x)*Q.c+(J-Q.z)*Q.s,Ee=-(H-Q.x)*Q.s+(J-Q.z)*Q.c;return Math.abs(ve)<Q.l/2+6&&Math.abs(Ee)<12}))return!1}return p.push(k),!0},m=r.slice(0,9).map(A=>[e(),A]).sort((A,U)=>A[0]-U[0]).map(A=>A[1]);for(let[A,U]of m){if(p.length>=3)break;for(let R=0;R<14;R++){let F=.42+e()*.2,V=Math.atan2(U.z-A.z,U.x-A.x);if(_(A.x+(U.x-A.x)*F,A.z+(U.z-A.z)*F,V+1.57+(e()-.5)*.5,30+e()*10,4+e()*.8)){p.at(-1).chemin=[A,U];break}}}for(let A=0;p.length<6&&A<500;A++){let U=e()*6.28,R=40+e()*(t-60);_(Math.cos(U)*R,Math.sin(U)*R,e()*3.14,28+e()*16,4+e()*1.2)}let d=(A,U)=>.75*Math.sin(A*.052+u[0])*Math.cos(U*.047+u[1])+.45*Math.sin(A*.11+U*.06+u[2])+.3*Math.sin(U*.13-A*.05+u[3]),g=[{o:s,r:24,v:0},{o:a,r:5,v:0},...o.map(A=>({o:A,r:A.r+2.5,v:d(A.x,A.z)}))],y=(A,U)=>{let R=d(A,U);for(let F of g){let V=En(A-F.o.x,U-F.o.z);V<F.r+8&&(R+=(F.v-R)*Eo(F.r+8,F.r,V))}R*=Eo(t+2,t-7,En(A,U));for(let F of f){let V=A-F.x,k=U-F.z,j=En(V,k);if(j>F.r*1.25+F.h*3.2+4)continue;let H=Math.atan2(k,V),J=F.r*(1+.1*Math.sin(3*H+F.f)+.05*Math.sin(7*H+F.f*2)),Q=Eo(J+.5,J-.5,j);if(F.rampe!==null){let ve=Math.cos(F.rampe),Ee=Math.sin(F.rampe),K=V*ve+k*Ee,fe=Math.abs(-V*Ee+k*ve),Se=F.h*2.9;K>0&&(Q=Math.max(Q,Math.max(0,Math.min(1,1-(K-F.r*.92)/Se))*Eo(3.6,2.7,fe)))}R+=F.h*Q}for(let F of p){let V=A-F.x,k=U-F.z,j=V*F.c+k*F.s,H=-V*F.s+k*F.c+.9*Math.sin(j*.3+F.f);Math.abs(j)>F.l/2||Math.abs(H)>F.w||(R-=F.p*Eo(F.w/2+.5,F.w/2-.5,Math.abs(H))*Math.min(1,(F.l/2-Math.abs(j))/8.5))}return R},x=Math.ceil(2*(t+6)/Hn)+1,M=new Float32Array(x*x),T=-(x-1)*Hn/2;for(let A=0;A<x;A++)for(let U=0;U<x;U++)M[A*x+U]=y(T+U*Hn,T+A*Hn);let b=(A,U)=>{let R=Math.max(0,Math.min(x-1.001,(A-T)/Hn)),F=Math.max(0,Math.min(x-1.001,(U-T)/Hn)),V=R|0,k=F|0,j=R-V,H=F-k,J=k*x+V;return(M[J]*(1-j)+M[J+1]*j)*(1-H)+(M[J+x]*(1-j)+M[J+x+1]*j)*H},S=(A,U,R=.8)=>{let F=b(A,U);return Math.max(Math.abs(b(A+R,U)-F),Math.abs(b(A-R,U)-F),Math.abs(b(A,U+R)-F),Math.abs(b(A,U-R)-F))/R},L=(A,U)=>f.some(R=>R.rampe===null&&En(A-R.x,U-R.z)<R.r*1.16+.6)?"falaise":p.some(R=>{let F=A-R.x,V=U-R.z;return Math.abs(F*R.c+V*R.s)<R.l/2&&Math.abs(-F*R.s+V*R.c)<R.w/2+1.6})?"ravin":null,P=[],D=(A,U,R,F)=>{let V=[A,b(A,U)+2.5,U],k=[R,b(R,F)+2.3,F];return fd(b,V,k)?{a:V,b:k}:null};for(let A of f){if(P.length>=6)break;if(A.rampe===null&&A.h<3)continue;let U=Math.atan2(-A.z,-A.x),R=null;for(let F of[0,.35,-.35,.7,-.7,1.1,-1.1]){let V=U+F,k=Math.cos(V),j=Math.sin(V),H=A.x+k*(A.r*.84-1),J=A.z+j*(A.r*.84-1);if(!(A.rampe!==null&&Math.cos(V-A.rampe)>.9)){for(let Q of A.rampe!==null?[58,48,38]:[40,32,26]){let ve=H+k*Q,Ee=J+j*Q;if(!(En(ve,Ee)>t-8||!c(ve,Ee,25)||L(ve,Ee)||S(ve,Ee)>.4||o.some(K=>En(K.x-ve,K.z-Ee)<K.r+3))&&(R=D(H,J,ve,Ee)))break}if(R)break}}R&&P.push(R)}return{N:x,O:T,G:M,H:b,pente:S,zone:L,plateaux:f,ravins:p,cables:P}}function fd(n,e,t){let i=Math.ceil(En(e[0]-t[0],e[2]-t[2])/1);for(let r=1;r<i;r++){let s=r/i;if(e[1]+(t[1]-e[1])*s-n(e[0]+(t[0]-e[0])*s,e[2]+(t[2]-e[2])*s)<1.15)return!1}return!0}function $0(n,e){let t=-Math.sin(e.cap),i=-Math.cos(e.cap),r=n(e.x,e.z),s=a=>[e.x+t*a,n(e.x+t*a,e.z+i*a),e.z+i*a];if(Math.abs((e.y??r)-r)>.6)return null;for(let a=.3;a<=2.2;a+=.15){let o=s(a),c=o[1]-r;if(c>.9){let l=s(a+1.3),h=l[1]-r;return h<1.2||h>5.4?null:{m:"mur",a:s(Math.max(.05,a-.75)),b:[o[0]+t*.75,l[1],o[2]+i*.75],x:"Dresser l'\xE9chelle"}}if(c<-.9){for(let u=a+1;u<=a+6.4;u+=.15){let f=s(u);if(Math.abs(f[1]-r)<1.1&&Math.abs(s(u+.5)[1]-f[1])<.5)return{m:"pont",a:s(a-.75),b:s(u+.45),x:"Poser l'\xE9chelle en pont"}}let l=s(a+1.3),h=r-l[1];return h>1.2&&h<5.4?{m:"mur",a:[o[0]+t*.75,l[1],o[2]+i*.75],b:s(a-.6),x:"Descendre l'\xE9chelle"}:null}}return null}var dd=34;var Nt=115;function Er(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var pd={nom:"La Souffleuse",le:"de la Souffleuse",r:3.5,y:2},bS={nom:"\xC9tabli",le:"de l'\xE9tabli",r:1.5,y:1},uu={foire:{nom:"La f\xEAte foraine",reperes:{machine:pd,manege:{nom:"Man\xE8ge",le:"du man\xE8ge",r:5.2,y:3,son:{gain:.5,portee:26,boucle:!0}},roue:{nom:"Grande roue",le:"de la grande roue",r:2.9,y:6},etang:{nom:"\xC9tang",le:"de l'\xE9tang",r:5.5,mou:!0,y:.3,son:{gain:.4,portee:18,toutes:[11,20]}},clocher:{nom:"Clocher",le:"du clocher",r:2.5,haut:!0,y:9,son:{gain:.7,portee:75,toutes:[35,55]}},groupe:{nom:"Groupe \xE9lectrog\xE8ne",le:"du groupe \xE9lectrog\xE8ne",r:1.5,y:.8},chien:{nom:"Niche",le:"de la niche du chien",r:1.5,y:.6},radio:{nom:"Caravane",le:"de la caravane",r:2.7,haut:!0,y:1.5},carillon:{nom:"Arbre rose",le:"de l'arbre rose",r:.9,y:3},fontaine:{nom:"Fontaine",le:"de la fontaine",r:2.6,y:1,son:{gain:.3,portee:14,boucle:!0}}},decors:[["tente",26,2.75,!0],["stand",24,1.9,!0],["caisses",28,.95,!1],["ballot",26,1,!1],["banc",26,.8,!1],["arbre",290,.5,!1],["fleurs",120,.01,!1]],lampe:"lampe",bord:"cloture",allee:"une all\xE9e",herbe:"l'herbe"},abysse:{nom:"La f\xEAte engloutie",reperes:{machine:pd,epave:{nom:"\xC9pave",le:"de l'\xE9pave",r:3.6,haut:!0,y:2},baleine:{nom:"Baleine",le:"du squelette de baleine",r:2.2,y:2,son:{gain:.55,portee:70,toutes:[40,65]}},cloche_plongee:{nom:"Cloche \xE0 plongeur",le:"de la cloche \xE0 plongeur",r:2.3,haut:!0,y:2},poulpe:{nom:"Pieuvre",le:"de la pieuvre",r:3.5,haut:!0,y:2},cabine:{nom:"Cabine",le:"de la cabine t\xE9l\xE9phonique",r:.9,y:1.5,son:{gain:.45,portee:30,toutes:[18,32]}},source:{nom:"Chemin\xE9es",le:"des chemin\xE9es chaudes",r:2.4,y:2,son:{gain:.35,portee:18,boucle:!0}},coquille:{nom:"Coquillage",le:"du grand coquillage",r:3.1,y:1},phare:{nom:"Phare",le:"du phare englouti",r:2.5,haut:!0,y:8},tramway:{nom:"Tramway",le:"du tramway",r:2.4,haut:!0,y:2}},decors:[["rocher",60,1.4,!0],["amphores",32,1.1,!1],["ancre",18,.7,!1],["corail",130,.8,!1],["algues",210,.5,!1],["etoiles",110,.01,!1]],lampe:"meduse",bord:"falaise",allee:"un chemin de sable",herbe:"les algues"}},MS={caisses:.95,ballot:.95,banc:.55,amphores:.7,corail:.8},X0={manege:"Les chevaux de bois tournaient au charbon. On disait toujours : encore un tour.",roue:"De l\xE0-haut, on voyait la montagne. Puis la fum\xE9e. Puis plus rien.",etang:"Les grenouilles ont pr\xE9venu les premi\xE8res. On a cru qu'elles chantaient.",clocher:"La cloche sonnait l'alerte tous les soirs. On s'y est habitu\xE9.",groupe:"Sur la plaque : \xAB Rien qu'une nuit de plus. \xBB On l'a chang\xE9e cent fois.",chien:"Le chien est parti avant tout le monde. Il avait senti.",radio:"Ici dormait le m\xE9canicien de la Souffleuse. Il disait : une machine, \xE7a se r\xE9pare \xE0 plusieurs.",carillon:"Un arbre a pouss\xE9 entre les man\xE8ges. Personne ne l'avait plant\xE9.",fontaine:"L'eau \xE9tait gratuite. Puis il a fallu un billet. Puis l'air aussi.",epave:"Un man\xE8ge en forme de bateau. Il r\xEAvait de la mer. La mer est venue.",baleine:"Elle est venue voir la f\xEAte. Elle n'a pas trouv\xE9 la sortie.",cloche_plongee:"Ici on vendait l'air au verre. Le grand verre co\xFBtait deux billets.",poulpe:"La pieuvre a repris la caisse. Elle ne rend pas la monnaie.",cabine:"Le t\xE9l\xE9phone sonne encore. Quelqu'un demande si tout va bien.",source:"Ici la mer bout un peu. On disait que c'\xE9tait normal.",coquille:"Colle ton oreille. On n'entend pas la mer, on entend la f\xEAte.",phare:"Il pr\xE9venait les bateaux du danger. Pour nous, personne n'a allum\xE9.",tramway:"Terminus. Le dernier passager a gard\xE9 la place de son ami."};function Y0(n,e="foire"){let t=Er(n),i=uu[e],r=Object.keys(i.reperes).slice(1);for(let y=r.length-1;y>0;y--){let x=Math.floor(t()*(y+1));[r[y],r[x]]=[r[x],r[y]]}let s=t()*6.28,a={cle:"machine",x:0,z:0,rot:t()*6.28,...pd},o=[a],c=[];r.forEach((y,x)=>{let M=x<4,T=s+(M?x/4:(x-4)/5+.1)*Math.PI*2+(t()-.5)*.3,b=M?40+t()*9:82+t()*11,S=Math.cos(T)*b,L=Math.sin(T)*b,P={cle:y,x:S,z:L,rot:Math.atan2(-S,-L)+(t()-.5)*.5,...i.reperes[y]},D=M?a:o.slice(1,5).sort((A,U)=>Math.hypot(A.x-S,A.z-L)-Math.hypot(U.x-S,U.z-L))[0];c.push([D,P]),o.push(P)});let l=s+.125*Math.PI*2,h={cle:"etabli",x:Math.cos(l)*23,z:Math.sin(l)*23,rot:0,...bS};h.rot=Math.atan2(-h.x,-h.z),a.rot=Math.atan2(h.x,h.z)+.75,o.push(h),c.push([a,h]);let u=[Math.sin(a.rot),Math.cos(a.rot)],f=[],p=[...o,{x:u[0]*9,z:u[1]*9,r:6,mou:!0},{x:u[0]*18,z:u[1]*18,r:5,mou:!0}],v=o.find(y=>y.cle==="etang")||{x:0,z:999,r:1},_={graine:n,monde:e,reperes:o,decors:f,allees:c,centre:a,etabli:h,etang:v};Object.assign(_,_.rel=q0(_,t,Nt));for(let y of o)y.y0=_.H(y.x,y.z);let m=(y,x,M,T=1.6)=>_.pente(y,x,Math.max(.8,Math.min(M,2)))<.42&&_.zone(y,x)!=="ravin"&&_.cables.every(b=>[b.a,b.b].every(S=>Math.hypot(S[0]-y,S[2]-x)>M+1.5))&&Math.hypot(y,x)<Nt-M-1&&p.every(b=>Math.hypot(b.x-y,b.z-x)>b.r+M+T),d=(y,x,M,T,b,S)=>{let L={type:y,x,z:M,r:T,haut:b,rot:S,teinte:t(),y0:_.H(x,M)};f.push(L),p.push(L)};for(let[y,x]of c){let M=x.x-y.x,T=x.z-y.z,b=Math.hypot(M,T);for(let[S,L]of Array.from({length:Math.max(1,Math.round(b/15))},(P,D,A=Math.max(1,Math.round(b/15)))=>[(D+.7)/(A+.4),D%2?-1:1])){let P=y.x+M*S-T/b*2.2*L,D=y.z+T*S+M/b*2.2*L;m(P,D,.3,.6)&&d(i.lampe,P,D,i.lampe==="lampe"?.25:.01,!1,t()*6.28)}}for(let[y,x,M,T]of i.decors)for(let b=0,S=0;b<x&&S<5e3;S++){let L=t()*6.28,P=(["arbre","algues"].includes(y)?Math.sqrt(.06+.94*t()**.75):Math.sqrt(t()))*Nt,D=Math.cos(L)*P,A=Math.sin(L)*P;(M<.1||!wo(_,D,A,1.4+M))&&m(D,A,Math.max(M,.4))&&(d(y,D,A,M,T,["tente","stand","banc"].includes(y)?Math.atan2(-D,-A)+(t()-.5):t()*6.28),b++)}let g=(y,x)=>Math.hypot(y-u[0]*10,x-u[1]*10)<8||Math.hypot(y-u[0]*18,x-u[1]*18)<6.5;_.panneaux=c.flatMap(([y,x])=>{let M=x.x-y.x,T=x.z-y.z,b=Math.hypot(M,T),S=(L,P,D,A=2.5)=>{let U=L.r+(L===a?5.5:4.5),R=L.x+M/b*U*D-T/b*A,F=L.z+T/b*U*D+M/b*A;return(g(R,F)||_.pente(R,F)>.5)&&A>0?S(L,P,D,-2.5):{x:R,z:F,y0:_.H(R,F),cache:g(R,F)||_.pente(R,F)>.6,nom:P.nom,rot:Math.atan2(-T*D,M*D)}};return[S(y,x,1),S(x,y,-1)]}).filter(y=>!y.cache);for(let y of _.cables)for(let x of[y.a,y.b])p.push({type:"poteau",x:x[0],z:x[2],r:.12,y0:_.H(x[0],x[2])});for(let y of p)y.h=MS[y.type]??0;return _.obstacles=p.filter(y=>!y.mou&&y.r>.05),_}var gi=(n,e,t,i=1)=>(!n.pente||n.pente(e,t)<.5)&&n.obstacles.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+i)&&Math.hypot(n.etang.x-e,n.etang.z-t)>n.etang.r+1.5&&Math.hypot(e,t)<Nt-2;function ta(n,e,t=40503,i=Nt*.6,r=Nt-9){let s=Er(n.graine^t),a=[];for(let o=0;o<e;o++){let c=null,l=-1;for(let h=0;h<260;h++){let u=s()*6.28,f=i+s()*(r-i),p=Math.cos(u)*f,v=Math.sin(u)*f;if(!gi(n,p,v)||n.zone?.(p,v))continue;let _=a.length?Math.min(...a.map(m=>Math.hypot(m[0]-p,m[1]-v))):f;if(_>l&&(l=_,c=[p,v]),!a.length)break}a.push(c||[o*3+6,6])}return a}function wo(n,e,t,i=1.5){for(let[r,s]of n.allees){let a=s.x-r.x,o=s.z-r.z,c=a*a+o*o||1,l=Math.max(0,Math.min(1,((e-r.x)*a+(t-r.z)*o)/c));if(Math.hypot(e-r.x-a*l,t-r.z-o*l)<i)return!0}return!1}function hu(n,e,t){let i=null,r=9;for(let s of n.reperes){let a=Math.hypot(s.x-e,s.z-t)-s.r;a<r&&(r=a,i=s)}return i}var J0=(n,e,t)=>n.reperes.filter(i=>i!==n.etabli).sort((i,r)=>Math.hypot(i.x-e,i.z-t)-Math.hypot(r.x-e,r.z-t))[0];var Z0=new URLSearchParams(location.search),K0={lire(){try{return localStorage.getItem("tesou_langue")}catch{return null}},ecrire(n){try{localStorage.setItem("tesou_langue",n)}catch{}}},na=Z0.get("lang")||K0.lire()||(/^fr/i.test(navigator.language||"fr")?"fr":"en");function j0(n){K0.ecrire(n);let e=new URL(location.href);e.searchParams.delete("lang"),location.href=e}var SS=[["La Souffleuse","de la Souffleuse","Blower"],["\xC9tabli","de l'\xE9tabli","workbench"],["Man\xE8ge","du man\xE8ge","carousel"],["Grande roue","de la grande roue","Ferris wheel"],["\xC9tang","de l'\xE9tang","pond"],["Clocher","du clocher","bell tower"],["Groupe \xE9lectrog\xE8ne","du groupe \xE9lectrog\xE8ne","generator"],["Niche","de la niche du chien","dog house"],["Caravane","de la caravane","caravan"],["Arbre rose","de l'arbre rose","pink tree"],["Fontaine","de la fontaine","fountain"],["\xC9pave","de l'\xE9pave","shipwreck"],["Baleine","du squelette de baleine","whale skeleton"],["Cloche \xE0 plongeur","de la cloche \xE0 plongeur","diving bell"],["Pieuvre","de la pieuvre","octopus"],["Cabine","de la cabine t\xE9l\xE9phonique","phone box"],["Chemin\xE9es","des chemin\xE9es chaudes","hot chimneys"],["Coquillage","du grand coquillage","giant shell"],["Phare","du phare englouti","sunken lighthouse"],["Tramway","du tramway","tram"]],Rn={"l'engrenage":"the gear","la manivelle":"the crank","l'ampoule":"the light bulb","la bobine":"the coil","le tuyau":"the pipe","le soufflet":"the bellows","la graine":"the seed","l'arrosoir":"the watering can","le rouage":"the gearwork","le phare":"the lamp","le sifflet":"the whistle","le jardin":"the garden","le billet":"the ticket","l'\xE9chelle":"the ladder","la corde":"the rope","un objet":"something","une all\xE9e":"a path","l'herbe":"the grass","un chemin de sable":"a sand path","les algues":"the seaweed",Canard:"Duck","Cloche de vache":"Cowbell",Klaxon:"Horn",Hibou:"Owl",Ocarina:"Ocarina",Sifflet:"Whistle",Trouver:"Find",Assembler:"Assemble",Installer:"Install",D\u00E9marrer:"Start",Froid:"Cold",Ti\u00E8de:"Warm",Chaud:"Hot",Br\u00FBlant:"Burning","La fum\xE9e a aval\xE9 la f\xEAte. Retrouvez-vous \xE0 l'oreille, r\xE9parez la machine qui la chassera, et pas un bruit quand le Contr\xF4leur passe.":"Smoke has swallowed the fairground. Find each other by ear, fix the machine that will blow it away, and not a sound when the Inspector walks by.","Ton nom":"Your name","Cr\xE9er un salon":"Create a room",Rejoindre:"Join","Jouer seul":"Play alone","Mets un casque.":"Wear headphones.","Sans lui, on ne sait pas d'o\xF9 vient un son.":"Without them, you can't tell where a sound comes from.",Tester:"Test","Coupez Discord.":"Mute Discord.","Ici la voix porte selon la distance.":"Here, voices fade with distance.","D\xE9cor 3D":"3D scenery","D\xE9cor papier":"Paper scenery",Salon:"Room","Copier le lien":"Copy link","Lien copi\xE9":"Link copied",Inviter:"Invite",Quitter:"Leave",Joueurs:"Players","Ton instrument":"Your instrument","La partie":"The game",But:"Goal",Lieu:"Place",Vue:"Sight",Variante:"Twist","R\xE9parer la Souffleuse":"Fix the Blower","Se retrouver":"Find each other","F\xEAte foraine":"Fairground","F\xEAte engloutie":"Sunken fair",Brouillard:"Fog",\u00C9pais:"Thick",Noir:"Dark",Aucune:"None","Au hasard":"Random","Oreilles \xE9chang\xE9es":"Swapped ears",Bernard:"Bernard","Son en retard":"Late sound",Options:"Options","Plus d'options":"More options","Contr\xF4leur.":"Inspector.","Il compte vos souffles et suit le bruit.":"He counts your breaths and follows noise.",Tra\u00EEtre:"Traitor","(3 joueurs ou plus). La Compagnie paie l'un de vous.":"(3 players or more). The Company pays one of you.","Voleur de voix.":"Voice thief.","Le brouillard r\xE9p\xE8te des bouts de ce que vous dites au micro. Rien n'est gard\xE9 apr\xE8s la partie.":"The fog repeats bits of what you say into the mic. Nothing is kept after the game.","Merle moqueur.":"Mockingbird.","Un oiseau imite vos appels.":"A bird copies your calls.","Aide.":"Help.","\xAB proche \xBB ou \xAB loin \xBB \xE0 chaque appel.":"\u201Cclose\u201D or \u201Cfar\u201D with every call.","On s'entend normalement.":"Hearing works normally.","Une variante tir\xE9e au sort, sans dire laquelle.":"A random twist, without telling you which.","De temps en temps, chacun entend depuis les oreilles d'un autre.":"Now and then, everyone hears through somebody else\u2019s ears.","Un joueur de plus vous appelle. Personne ne l'a invit\xE9.":"One more player keeps calling. Nobody invited him.","Les appels mettent 8 secondes \xE0 arriver.":"Calls take 8 seconds to arrive.","Activer mon micro":"Turn on my mic","Activer le micro":"Turn on mic","Micro ouvert":"Mic on","Micro coup\xE9":"Mic muted","Musique : oui":"Music: on","Musique : non":"Music: off","Les r\xE8gles":"Rules","Place libre":"Free spot",Pr\u00EAt:"Ready","Pas pr\xEAt":"Not ready","Pr\xEAt !":"Ready!","Je suis pr\xEAt":"I'm ready",h\u00F4te:"host",toi:"you",micro:"mic",t\u00E9l\u00E9phone:"phone","Envoie le lien \xE0 tes amis, ou entra\xEEne-toi avec trois personnages.":"Send the link to your friends, or practise with three characters.","Tu cherches trois personnages qui r\xE9pondent \xE0 tes appels.":"Three characters are out there and answer your calls.","Connexion...":"Connecting...","\xC0 gauche":"Left","\xC0 droite":"Right","Chargement du d\xE9cor...":"Loading...","Ce salon n'existe pas ou l'h\xF4te est parti.":"This room doesn't exist, or the host has left.","Connexion impossible. V\xE9rifie le r\xE9seau et r\xE9essaie.":"Couldn't connect. Check your network and try again.","Le code fait 4 lettres.":"The code has 4 letters.","Ce salon est complet (6 joueurs).":"This room is full (6 players).","L'h\xF4te est parti, la partie s'arr\xEAte.":"The host left, the game is over.","Le navigateur refuse l'acc\xE8s au micro. Le jeu marche sans.":"The browser blocked the mic. The game works without it.","Le d\xE9cor n'a pas pu se charger. Recharge la page.":"The scenery couldn't load. Reload the page.","Image all\xE9g\xE9e pour rester fluide":"Graphics lowered to stay smooth","Clique pour jouer":"Click to play",Pause:"Pause","marcher, la souris pour tourner la t\xEAte":"walk, move the mouse to look around","ou clic":"or click","appeler tes amis":"call your friends","sauter, grimper sur les caisses (on voit plus loin)":"jump, climb on crates (you see further)","prendre, poser une \xE9chelle, tendre une corde, s'accrocher ; maintenir pour assembler":"pick up, place a ladder, stretch a rope, grab on; hold to assemble","marcher accroupi, sans bruit":"crouch and walk silently","courir (bruyant)":"run (noisy)",\u00E0:"to","envoyer un message":"send a message","couper ou remettre la musique":"music on or off","Musique \xE0 plusieurs":"Group music","Bruits du d\xE9cor (man\xE8ge, fontaine...)":"Scenery sounds (carousel, fountain...)","Vitesse de rotation":"Look speed",Jouer:"Play","Quitter la partie":"Quit game","Pouce gauche pour marcher : un petit geste ne fait aucun bruit, pousse loin pour courir. Pouce droit pour tourner la t\xEAte.":"Left thumb to walk: a small push is silent, a long push runs. Right thumb to look around.",Espace:"Space",Maj:"Shift","Maintiens E":"Hold E",Appeler:"Call",Sauter:"Jump",Message:"Message","Imiter un ami":"Mimic a friend","Dire o\xF9 je suis":"Say where I am","Je ne bouge plus":"I stay put","J'arrive":"Coming","Continue d'appeler":"Keep calling","Il est l\xE0 !":"He is here!","Une touche pour passer":"Press a key to skip","Touche pour passer":"Tap to skip","J'ai compris":"Got it","Je ne bouge plus, viens !":"I'm staying put, come to me!","J'arrive vers toi":"I'm coming to you","Continue de m'appeler":"Keep calling me","Attention, il est l\xE0 !":"Watch out, he is here!","Je suis en haut d'une falaise":"I'm on top of a cliff","Je suis au fond d'un ravin":"I'm at the bottom of a ravine","de quelque chose":"something","Sur une falaise":"On a cliff","Dans un ravin":"In a ravine","En fum\xE9e":"Gone up in smoke","En bulles":"Turned to bubbles","\xC0 pas de loup":"Tiptoeing","Tu es parti en fum\xE9e":"You went up in smoke","Tu es parti en bulles":"You turned to bubbles","Un ami doit porter ton billet \xE0 l'\xE9tabli et partager son souffle. Touche 1 : lui dire o\xF9 il est.":"A friend must carry your ticket to the workbench and share their breath. Key 1: tell them where it is.","Un ami doit porter ton billet \xE0 l'\xE9tabli et partager son souffle. Bouton Message : lui dire o\xF9 il est.":"A friend must carry your ticket to the workbench and share their breath. Message button: tell them where it is.","Retrouvez-vous tous":"Find each other","Appelle, \xE9coute qui r\xE9pond, marche vers le son.":"Call, listen for an answer, walk towards the sound.","Touche A pour appeler. \xC9coute qui r\xE9pond, marche vers le son.":"Press Q (A on French keyboards) to call. Listen for an answer, walk towards the sound.","Fais tuer les autres":"Get the others caught","La Compagnie te paie. Attire le Contr\xF4leur vers eux. Si la Souffleuse repart, tu perds.":"The Company pays you. Lure the Inspector to them. If the Blower starts again, you lose.","Porte le billet \xE0 l'\xE9tabli":"Carry the ticket to the workbench","Puis maintiens E : tu partages ton souffle, il revient.":"Then hold E: you share your breath and they come back.","Puis maintiens le bouton : tu partages ton souffle, il revient.":"Then hold the button: you share your breath and they come back.","Elle est au centre. Appuie sur E pour l'installer.":"It is in the centre. Press E to install it.","Elle est au centre. Appuie sur le bouton pour l'installer.":"It is in the centre. Press the button to install it.","C'est l\xE0 qu'on assemble les pi\xE8ces, deux par deux.":"That is where parts are assembled, two by two.","Tous \xE0 la Souffleuse !":"Everyone to the Blower!","Seul, on n'a pas la force. Maintenez E en m\xEAme temps.":"Nobody is strong enough alone. Hold E together.","Seul, on n'a pas la force. Maintenez le bouton en m\xEAme temps.":"Nobody is strong enough alone. Hold the button together.","Seul, on n'a pas la force. Maintenez E en m\xEAme temps. Trouve au moins un ami : appelle.":"Nobody is strong enough alone. Hold E together. Find at least one friend: call.","Seul, on n'a pas la force. Maintenez le bouton en m\xEAme temps. Trouve au moins un ami : appelle.":"Nobody is strong enough alone. Hold the button together. Find at least one friend: call.","Les deux pi\xE8ces sont sur l'\xE9tabli. Maintiens E.":"Both parts are on the workbench. Hold E.","Les deux pi\xE8ces sont sur l'\xE9tabli. Maintiens le bouton.":"Both parts are on the workbench. Hold the button.","Aide tes amis":"Help your friends","Ils portent les derni\xE8res pi\xE8ces. Retrouve-les \xE0 l'\xE9tabli.":"They are carrying the last parts. Meet them at the workbench.","Il faut l'installer sur la Souffleuse.":"It must be installed on the Blower.","Trouve une pi\xE8ce de la Souffleuse":"Find a part of the Blower","Suis la fl\xE8che. Les pi\xE8ces brillent dans l'herbe.":"Follow the arrow. Parts glow in the grass.","En haut de la falaise. \xC9chelle, corde, ou monte sur un ami accroupi.":"On top of the cliff. Use a ladder, a rope, or climb on a crouching friend.","Au fond du ravin. On y descend par les bouts.":"At the bottom of the ravine. Walk down from either end.","Accroche-toi":"Hold on","Espace pour l\xE2cher. D'ici, on voit plus loin.":"Space to let go. You can see further from here.","Sauter pour l\xE2cher. D'ici, on voit plus loin.":"Jump to let go. You can see further from here.","Tu portes une \xE9chelle":"You are carrying a ladder","Face \xE0 un trou ou une falaise, E pour la poser. Tout le monde peut s'en servir.":"Facing a gap or a cliff, press E to place it. Everyone can use it.","Face \xE0 un trou ou une falaise, le bouton pour la poser. Tout le monde peut s'en servir.":"Facing a gap or a cliff, press the button to place it. Everyone can use it.","Tu portes une corde":"You are carrying a rope","Va de l'autre c\xF4t\xE9, puis E pour la tendre.":"Go to the other side, then press E to stretch it.","Va de l'autre c\xF4t\xE9, puis le bouton pour la tendre.":"Go to the other side, then press the button to stretch it.","E pour l'attacher en hauteur. Puis tends-la jusqu'en face.":"Press E to tie it somewhere high. Then stretch it across.","le bouton pour l'attacher en hauteur. Puis tends-la jusqu'en face.":"Press the button to tie it somewhere high. Then stretch it across.","Tourner la manivelle ensemble":"Turn the crank together","Attacher la corde ici":"Tie the rope here","D\xE9tacher la corde":"Untie the rope","La corde toucherait le sol. Prends de la hauteur.":"The rope would touch the ground. Get higher.","S'accrocher au c\xE2ble":"Grab the cable","Reprendre la corde":"Take the rope back","Reprendre l'\xE9chelle":"Take the ladder back","Poser l'\xE9chelle en pont":"Lay the ladder as a bridge","Dresser l'\xE9chelle":"Lean the ladder up","Descendre l'\xE9chelle":"Lower the ladder down","R\xE9parez la Souffleuse":"Fix the Blower","Elle chassera la fum\xE9e. Ses pi\xE8ces sont perdues dedans.":"It will blow the smoke away. Its parts are lost inside it.","Elle \xE9claircira l'eau. Ses pi\xE8ces sont perdues dedans.":"It will clear the water. Its parts are lost down there.","Elle \xE9claircira l'eau. Ses pi\xE8ces sont au fond.":"It will clear the water. Its parts lie at the bottom.","Appelle, \xE9coute la r\xE9ponse, marche vers le son":"Call, listen for the answer, walk towards the sound","Le Contr\xF4leur est r\xE9veill\xE9":"The Inspector is awake","La fum\xE9e l'a rendu aveugle : il marche vers le bruit. Ne bouge plus, ou grimpe sur quelque chose.":"The smoke made him blind: he walks towards noise. Freeze, or climb on something.","L'eau trouble l'a rendu aveugle : il marche vers le bruit. Ne bouge plus, ou grimpe sur quelque chose.":"The murky water made him blind: he walks towards noise. Freeze, or climb on something.","Restez ensemble et cherchez les autres":"Stay together and look for the others","Un souffle en moins":"One breath less","Le Contr\xF4leur a trou\xE9 ton billet. Au deuxi\xE8me trou, tu pars en fum\xE9e. \xC9loigne-toi.":"The Inspector punched your ticket. A second hole and you go up in smoke. Get away.","Le Contr\xF4leur a trou\xE9 ton billet. Au deuxi\xE8me trou, tu pars en bulles. \xC9loigne-toi.":"The Inspector punched your ticket. A second hole and you turn to bubbles. Get away.","Tu pars en fum\xE9e":"You go up in smoke","Tu pars en bulles":"You turn to bubbles","Tu vois plus loin et il t'ignore. Un ami peut porter ton billet \xE0 l'\xE9tabli et partager son souffle.":"You see further and he ignores you. A friend can carry your ticket to the workbench and share their breath.","Son billet est par terre. Porte-le \xE0 l'\xE9tabli pour partager ton souffle.":"Their ticket is on the ground. Carry it to the workbench to share your breath.","Tu es revenu":"You are back","Un ami a partag\xE9 son souffle avec toi":"A friend shared their breath with you","Tu es le tra\xEEtre":"You are the traitor","Le Contr\xF4leur te laisse tranquille. Fais composter tous les autres.":"The Inspector leaves you alone. Get everyone else punched.",Silence:"Silence","Le Contr\xF4leur ne t'entend plus":"The Inspector can't hear you",\u00C9claircie:"Clearing","On voit loin, et une pi\xE8ce se montre":"You see far, and a part shows itself","Grand souffle":"Big breath","Tu sautes deux fois et demie plus haut":"You jump much higher","Un bol d'air":"Fresh air","Ton billet est r\xE9par\xE9":"Your ticket is mended","On assemble \xE0 l'\xE9tabli":"Someone works at the bench","La Souffleuse d\xE9marre":"The Blower is starting","Une voix vol\xE9e dans le brouillard":"A stolen voice in the fog","L'orchestre est au complet":"The band is complete","Chut ! L'orchestre se tait":"Hush! The band goes quiet","Contr\xF4leur tout pr\xE8s":"Inspector right here","Contr\xF4leur proche":"Inspector close","Contr\xF4leur au loin":"Inspector far away","avec toi":"with you",parti:"left","en fum\xE9e, \xE0 ranimer":"in smoke, bring them back","en bulles, \xE0 ranimer":"in bubbles, bring them back","t'appelle":"is calling","La fum\xE9e s'en va. \xC0 table !":"The smoke clears. Dinner is served!","L'eau s'\xE9claircit. \xC0 table !":"The water clears. Dinner is served!","Tous r\xE9unis. \xC0 table !":"All together. Dinner is served!","Le Contr\xF4leur range sa pince. Il n'y a plus d'air \xE0 compter.":"The Inspector puts his punch away. There is no more air to count.","La machine tourne \xE0 la main, et \xE0 plusieurs.":"The machine runs by hand, and together.","Voir le bilan":"See results","Partis en fum\xE9e apr\xE8s":"Up in smoke after","Partis en bulles apr\xE8s":"Turned to bubbles after","Fum\xE9e chass\xE9e en":"Smoke cleared in","Eau \xE9claircie en":"Water cleared in","R\xE9unis en":"Together in","Premier temps avec ce r\xE9glage.":"First time with these settings.",March\u00E9:"Walked",Appels:"Calls",Rapport\u00E9:"Delivered","Premier ami":"First friend",Rejouer:"Play again","Changer les r\xE9glages":"Change settings","Revenir au salon":"Back to room","Cette f\xEAte br\xFBlait du charbon, nuit et jour. Un soir, la fum\xE9e n'est plus repartie.":"This fair burned coal, night and day. One evening, the smoke never left.","L'air est devenu rare. La Compagnie l'a mis en vente : un billet, deux souffles. Son Contr\xF4leur troue le billet de ceux qui font du bruit.":"Air became scarce. The Company put it up for sale: one ticket, two breaths. Its Inspector punches the ticket of anyone who makes noise.","Au centre, une machine peut chasser la fum\xE9e : la Souffleuse. Elle n'a pas besoin de charbon. Il lui manque des pi\xE8ces, et des bras.":"In the centre, one machine can blow the smoke away: the Blower. It needs no coal. It is missing parts, and hands.","Seul, personne n'a assez de souffle. Retrouve les autres.":"Alone, nobody has enough breath. Find the others.","Cette f\xEAte a tant fum\xE9 que la mer est mont\xE9e. L'eau a tout gard\xE9, m\xEAme les lumi\xE8res.":"This fair smoked so much that the sea rose. The water kept everything, even the lights.","Ici, l'air est rare. La Compagnie l'a mis en vente : un billet, deux souffles. Son Contr\xF4leur troue le billet de ceux qui font du bruit.":"Down here, air is scarce. The Company put it up for sale: one ticket, two breaths. Its Inspector punches the ticket of anyone who makes noise.","Au centre, une machine peut \xE9claircir l'eau : la Souffleuse. Elle n'a pas besoin de charbon. Il lui manque des pi\xE8ces, et des bras.":"In the centre, one machine can clear the water: the Blower. It needs no coal. It is missing parts, and hands.","Les chevaux de bois tournaient au charbon. On disait toujours : encore un tour.":"The wooden horses ran on coal. People always said: one more ride.","De l\xE0-haut, on voyait la montagne. Puis la fum\xE9e. Puis plus rien.":"From up there, you could see the mountain. Then the smoke. Then nothing.","Les grenouilles ont pr\xE9venu les premi\xE8res. On a cru qu'elles chantaient.":"The frogs were the first to warn us. We thought they were singing.","La cloche sonnait l'alerte tous les soirs. On s'y est habitu\xE9.":"The bell rang the alarm every night. We got used to it.","Sur la plaque : \xAB Rien qu'une nuit de plus. \xBB On l'a chang\xE9e cent fois.":"The sign says: \u201CJust one more night.\u201D It was replaced a hundred times.","Le chien est parti avant tout le monde. Il avait senti.":"The dog left before everyone else. He could smell it.","Ici dormait le m\xE9canicien de la Souffleuse. Il disait : une machine, \xE7a se r\xE9pare \xE0 plusieurs.":"The Blower\u2019s mechanic slept here. He used to say: a machine gets fixed together.","Un arbre a pouss\xE9 entre les man\xE8ges. Personne ne l'avait plant\xE9.":"A tree grew between the rides. Nobody had planted it.","L'eau \xE9tait gratuite. Puis il a fallu un billet. Puis l'air aussi.":"Water was free. Then it took a ticket. Then so did air.","Un man\xE8ge en forme de bateau. Il r\xEAvait de la mer. La mer est venue.":"A ride shaped like a boat. It dreamed of the sea. The sea came.","Elle est venue voir la f\xEAte. Elle n'a pas trouv\xE9 la sortie.":"She came to see the fair. She never found the way out.","Ici on vendait l'air au verre. Le grand verre co\xFBtait deux billets.":"Air was sold here by the glass. A large one cost two tickets.","La pieuvre a repris la caisse. Elle ne rend pas la monnaie.":"The octopus took over the till. She gives no change.","Le t\xE9l\xE9phone sonne encore. Quelqu'un demande si tout va bien.":"The phone still rings. Someone is asking if everything is all right.","Ici la mer bout un peu. On disait que c'\xE9tait normal.":"The sea simmers a little here. They said it was normal.","Colle ton oreille. On n'entend pas la mer, on entend la f\xEAte.":"Put your ear to it. You don\u2019t hear the sea, you hear the fair.","Il pr\xE9venait les bateaux du danger. Pour nous, personne n'a allum\xE9.":"It warned ships of danger. Nobody lit it for us.","Terminus. Le dernier passager a gard\xE9 la place de son ami.":"End of the line. The last passenger saved a seat for his friend.","L'histoire":"The story","Cette f\xEAte br\xFBlait du charbon jour et nuit. Un soir, la fum\xE9e n'est plus repartie. L'air est devenu rare, alors la Compagnie l'a vendu :":"This fair burned coal day and night. One evening, the smoke never left. Air became scarce, so the Company sold it:","Cette f\xEAte a tant fum\xE9 que la mer est mont\xE9e dessus. L'air est devenu rare, alors la Compagnie l'a vendu :":"This fair smoked so much that the sea rose over it. Air became scarce, so the Company sold it:","un billet, deux souffles":"one ticket, two breaths",". Au centre du lieu dort la":". In the centre sleeps the",Souffleuse:"Blower",", une machine qui peut tout nettoyer. Elle ne marche pas au charbon mais \xE0 la main, et \xE0 plusieurs.":", a machine that can clean it all. It does not run on coal but by hand, and together.","Le but : r\xE9parer la Souffleuse":"The goal: fix the Blower","Le but : se retrouver":"The goal: find each other","1. Trouver":"1. Find","Les pi\xE8ces brillent par terre, pr\xE8s des man\xE8ges.":"Parts glow on the ground, near the rides, on cliffs and in ravines.","pour en ramasser une.":"to pick one up.","Les pi\xE8ces brillent par terre, pr\xE8s des man\xE8ges. Le bouton blanc pour en ramasser une.":"Parts glow on the ground, near the rides, on cliffs and in ravines. White button to pick one up.","2. Assembler":"2. Assemble","Pose-les sur l'\xE9tabli. Quand une paire est compl\xE8te, maintiens":"Put them on the workbench. When a pair is complete, hold","Pose-les sur l'\xE9tabli. Quand une paire est compl\xE8te, maintiens le bouton.":"Put them on the workbench. When a pair is complete, hold the button.","3. Installer":"3. Install","Porte l'objet \xE0 la Souffleuse. Chaque pi\xE8ce pos\xE9e \xE9claircit la fum\xE9e.":"Carry the result to the Blower. Each installed piece thins the smoke.","Porte l'objet \xE0 la Souffleuse. Chaque pi\xE8ce pos\xE9e \xE9claircit l'eau.":"Carry the result to the Blower. Each installed piece clears the water.","4. D\xE9marrer":"4. Start","Tous ensemble, maintenez":"All together, hold",". Puis \xE0 table.":". Then dinner.","Tous ensemble, maintenez le bouton. Puis \xE0 table.":"All together, hold the button. Then dinner.","Vous gagnez quand vous \xEAtes tous c\xF4te \xE0 c\xF4te.":"You win when you are all side by side.","Tes amis":"Your friends",A:"Q","ou clic fait jouer ton instrument : on entend de quel c\xF4t\xE9 tu es. C\xF4te \xE0 c\xF4te, vous jouez ensemble.":"or click plays your instrument: others hear which side you are on. Side by side, you play together.","Le bouton rouge fait jouer ton instrument : on entend de quel c\xF4t\xE9 tu es. C\xF4te \xE0 c\xF4te, vous jouez ensemble.":"The red button plays your instrument: others hear which side you are on. Side by side, you play together.","\xC9couter un ami":"Hear a friend","Le Contr\xF4leur":"The Inspector","La Compagnie l'a laiss\xE9 l\xE0 pour \xE9conomiser l'air. La fum\xE9e l'a rendu aveugle : il suit le bruit. Ne bouge plus, avance accroupi (":"The Company left him here to save air. The smoke made him blind: he follows noise. Freeze, walk crouched (",") ou grimpe sur une caisse. Deux trous dans ton billet et tu pars en fum\xE9e. Un ami peut partager son souffle \xE0 l'\xE9tabli.":") or climb on a crate. Two holes in your ticket and you are gone. A friend can share their breath at the workbench.","\xC9couter le Contr\xF4leur":"Hear the Inspector",\u00C9chelles:"Ladders","Face \xE0 un trou, elle fait un pont. Contre une falaise, on la dresse. Marche dedans pour grimper.":"Over a gap it makes a bridge. Against a cliff it stands up. Walk into it to climb.",Cordes:"Ropes","Attache-la en haut, d\xE9roule, tends-la en face : tout le monde peut s'y accrocher (":"Tie it up high, unroll it, stretch it across: anyone can grab on (","). Des c\xE2bles rouges sont d\xE9j\xE0 l\xE0.":"). Some red cables are already there.","Attache-la en haut, d\xE9roule, tends-la en face : tout le monde peut s'y accrocher (le bouton). Des c\xE2bles rouges sont d\xE9j\xE0 l\xE0.":"Tie it up high, unroll it, stretch it across: anyone can grab on (the button). Some red cables are already there.","Et sans mat\xE9riel : un ami s'accroupit, tu lui montes sur la t\xEAte.":"No gear? A friend crouches and you climb on their head.","Explore.":"Explore.","Pr\xE8s d'un man\xE8ge endormi, maintiens":"Near a sleeping ride, hold","pour souffler la fum\xE9e : le lieu se r\xE9veille, refleurit, raconte un souvenir et montre une pi\xE8ce.":"to blow the smoke off: the place wakes up, blooms, tells a memory and reveals a part.","pour remuer la vase : le lieu se r\xE9veille, refleurit, raconte un souvenir et montre une pi\xE8ce.":"to stir the silt: the place wakes up, blooms, tells a memory and reveals a part.","pour sauter : on voit plus loin de haut.":"to jump: you see further from up high."};Rn["La Compagnie l'a laiss\xE9 l\xE0 pour \xE9conomiser l'air. L'eau trouble l'a rendu aveugle : il suit le bruit. Ne bouge plus, avance accroupi ("]="The Company left him here to save air. The murky water made him blind: he follows noise. Freeze, walk crouched (";Rn[") ou grimpe sur une caisse. Deux trous dans ton billet et tu pars en bulles. Un ami peut partager son souffle \xE0 l'\xE9tabli."]=") or climb on a crate. Two holes in your ticket and you are gone. A friend can share their breath at the workbench.";for(let n of["La fum\xE9e","L'eau trouble"])for(let e of["fum\xE9e","bulles"])Rn[`La Compagnie l'a laiss\xE9 l\xE0 pour \xE9conomiser l'air. ${n} l'a rendu aveugle : il suit le bruit. Ne bouge plus ou grimpe sur une caisse. Deux trous dans ton billet et tu pars en ${e}. Un ami peut partager son souffle \xE0 l'\xE9tabli.`]="The Company left him here to save air. He went blind and follows noise. Freeze, or climb on a crate. Two holes in your ticket and you are gone. A friend can share their breath at the workbench.";for(let n of["souffler la fum\xE9e","remuer la vase"])Rn[`Pr\xE8s d'un man\xE8ge endormi, maintiens le bouton pour ${n} : le lieu se r\xE9veille, refleurit, raconte un souvenir et montre une pi\xE8ce. En sautant ou en grimpant, on voit plus loin de haut.`]="Near a sleeping ride, hold the button to wake it up: it blooms, tells a memory and reveals a part. Jump or climb: you see further from up high.";for(let[n,e,t]of SS){let i=e.replace(/^de la /,"la ").replace(/^du /,"le ").replace(/^des /,"les ").replace(/^de l'/,"l'");Rn[n]=t[0].toUpperCase()+t.slice(1),Rn[e]="the "+t,Rn[i]||(Rn[i]="the "+t)}var TS=n=>n[0].toUpperCase()+n.slice(1),_t=n=>Rn[n]??Rn[n[0].toLowerCase()+n.slice(1)]??n,ES=[[/^(.+), te voilà !$/,n=>`${n}, there you are!`],[/^(.+) est parti en (fumée|bulles)$/,(n,e)=>e==="bulles"?`${n} turned to bubbles`:`${n} went up in smoke`],[/^est parti en (fumée|bulles)$/,n=>n==="bulles"?"turned to bubbles":"went up in smoke"],[/^(.+) est de retour$/,n=>`${n} is back`],[/^(.+) t'appelle$/,n=>`${n} is calling`],[/^(.+) est arrivé$/,n=>`${n} joined`],[/^(.+) est parti$/,n=>`${n} left`],[/^a quitté la partie$/,()=>"left the game"],[/^Porte (.+) à l'établi$/,n=>`Carry ${_t(n)} to the workbench`],[/^Porte (.+) à la Souffleuse$/,n=>`Carry ${_t(n)} to the Blower`],[/^Assembler? (.+)$/,n=>`Assemble ${_t(n)}`],[/^Ramasse (.+)$/,n=>`Pick up ${_t(n)}`],[/^Va chercher (.+)$/,n=>`Go get ${_t(n)}`],[/^(.+) est tout près$/,n=>`${TS(_t(n))} is right here`],[/^(?:La fumée s'est écartée|L'eau s'est éclaircie) un instant(?:, près (.+))?\.$/,n=>`It cleared for a moment${n?`, near ${_t(n)}`:""}.`],[/^La plus proche : (.+?)(, en haut d'une falaise|, au fond d'un ravin)?(?:, près (.+?)|, vers (.+?))?\. Suis les panneaux, ou réveille un lieu\.$/,(n,e,t,i)=>`Closest: ${_t(n)}${e?e.includes("falaise")?", on top of a cliff":", in a ravine":""}${t?`, near ${_t(t)}`:i?`, towards ${_t(i)}`:""}. Follow the signs, or wake a place up.`],[/^Prendre le billet de (.+)$/,n=>`Pick up ${n}'s ticket`],[/^Lâcher le billet de (.+)$/,n=>`Drop ${n}'s ticket`],[/^Prendre (.+)$/,n=>`Pick up ${_t(n)}`],[/^Lâcher (.+)$/,n=>`Drop ${_t(n)}`],[/^Poser (.+) sur l'établi$/,n=>`Put ${_t(n)} on the workbench`],[/^Installer (.+) dans la machine$/,n=>`Install ${_t(n)}`],[/^Partager ton souffle avec (.+)$/,n=>`Share your breath with ${n}`],[/^Réveiller (.+)$/,n=>`Wake up ${_t(n)}`],[/^Corde trop courte : (\d+) m sur (\d+)$/,(n,e)=>`Rope too short: ${n} m of ${e}`],[/^Tendre la corde \((\d+) m\)$/,n=>`Stretch the rope (${n} m)`],[/^Il manque des bras : (\d+) sur (\d+)$/,(n,e)=>`More hands needed: ${n} of ${e}`],[/^(Tu as|a) (installé|assemblé|rapporté|posé|réveillé) (.+)$/,(n,e,t)=>`${n==="a"?"":"You "}${{install\u00E9:"installed",assembl\u00E9:"assembled",rapport\u00E9:"delivered",pos\u00E9:"placed",r\u00E9veill\u00E9:"woke up"}[e]} ${_t(t)}`],[/^et$/,()=>"and"],[/^se sont trouvés$/,()=>"found each other"],[/^Ton billet est troué$/,()=>"Your ticket is punched"],[/^Le billet de$/,()=>"The ticket of"],[/^est troué$/,()=>"is punched"],[/^(Je suis|Mon billet est) près (.+?)(?: avec (.+))?$/,(n,e,t)=>`${n==="Je suis"?"I'm":"My ticket is"} near ${_t(e)}${t?` with ${_t(t)}`:""}`],[/^(Je suis|Mon billet est) (sur|dans) (.+?)(?: avec (.+))?$/,(n,e,t,i)=>`${n==="Je suis"?"I'm":"My ticket is"} ${e==="sur"?"on":"in"} ${_t(t)}${i?` with ${_t(i)}`:""}`],[/^(Je suis|Mon billet est) (en haut d'une falaise|au fond d'un ravin)(?: avec (.+))?$/,(n,e,t)=>`${n==="Je suis"?"I'm":"My ticket is"} ${e.includes("falaise")?"on top of a cliff":"at the bottom of a ravine"}${t?` with ${_t(t)}`:""}`],[/^Près (.+)$/,n=>`Near ${_t(n)}`],[/^Sur (.+)$/,n=>`On ${_t(n)}`],[/^Dans (.+)$/,n=>`In ${_t(n)}`],[/^avec (.+)$/,n=>`with ${n}`],[/^porte (.+)$/,n=>`carrying ${_t(n)}`],[/^a appelé il y a (\d+) s(?:, (.+))?$/,(n,e)=>`called ${n} s ago${e?`, ${{"tout pr\xE8s":"right here",proche:"close","assez loin":"fairly far",loin:"far"}[e]}`:""}`],[/^t'appelle, (.+)$/,n=>`is calling, ${{"tout pr\xE8s":"right here",proche:"close","assez loin":"fairly far",loin:"far"}[n]}`],[/^Vous jouez à (\d+)$/,n=>`${n} of you are playing`],[/^Tu entends depuis les oreilles de (.+)$/,n=>`You hear through ${n}'s ears`],[/^Tu aperçois (.+)\. Suis la flèche\.$/,n=>`You catch sight of ${_t(n)}. Follow the arrow.`],[/^(.+) aperçoit (.+)\. Suis la flèche\.$/,(n,e)=>`${n} catches sight of ${_t(e)}. Follow the arrow.`],[/^Pièces posées : (\d+) sur (\d+)$/,(n,e)=>`Parts installed: ${n} of ${e}`],[/^(\d+) sur (\d+) réunis$/,(n,e)=>`${n} of ${e} together`],[/^Se perdre à (\d+)$/,n=>`Get lost, all ${n}`],[/^Réglé par (.+)$/,n=>`Set by ${n==="l'h\xF4te"?"the host":n}`],[/^(.+) lance la partie\.$/,n=>`${n==="L'h\xF4te"?"The host":n} starts the game.`],[/^(\d+) prêts? sur (\d+)$/,(n,e)=>`${n} of ${e} ready`],[/^Partie en cours depuis (.+) à (\d+)\. Tu joueras la prochaine\.$/,(n,e)=>`Game running for ${n} with ${e} players. You'll join the next one.`],[/^Rejoindre (.+)$/,n=>`Join ${n}`],[/^En (\d+:\d+)$/,n=>`In ${n}`],[/^Vous étiez (\d+)\. La chaise de Bernard est vide\.$/,n=>`There were ${n} of you. Bernard's chair is empty.`],[/^Vous étiez (\d+)\. Vous êtes (\d+)\.$/,(n,e)=>`You were ${n}. Now you are ${e}.`],[/^Record battu, avant c'était (.+)\.$/,n=>`New record, it used to be ${n}.`],[/^Votre record : (.+)\.$/,n=>`Your record: ${n}.`],[/^(\d+) lieux? réveillés? sur (\d+)\.$/,(n,e)=>`${n} of ${e} places woken up.`],[/^Le traître était (.+?), et il a (gagné|perdu)\.$/,(n,e)=>`The traitor was ${n}, and ${e==="gagn\xE9"?"won":"lost"}.`],[/^À (\d+:\d+),$/,n=>`At ${n},`],[/^se sont croisés à ([\d,]+) m sans se trouver\.$/,n=>`passed within ${n.replace(",",".")} m without finding each other.`]],Q0=new Set;Z0.has("test")&&(window.__manque=Q0);function Ne(n){if(na==="fr"||!n||typeof n!="string")return n;let e=n.replace(/\s+/g," ").trim();if(!e)return n;let t=n.match(/^\s*/)[0],i=n.match(/\s*$/)[0];if(Rn[e]!==void 0)return t+Rn[e]+i;for(let[r,s]of ES){let a=e.match(r);if(a)return t+s(...a.slice(1))+i}return/[a-zà-ÿ]{3}/i.test(e)&&Q0.add(e),n}var eg=n=>{let e=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),t=[];for(;e.nextNode();)t.push(e.currentNode);for(let i of t)!["STYLE","SCRIPT"].includes(i.parentNode.nodeName)&&!i.parentNode.closest?.("[data-sic],h1")&&(i.nodeValue=Ne(i.nodeValue))};Ne.html=n=>{if(na==="fr")return n;let e=document.createElement("template");return e.innerHTML=n,eg(e.content),e.innerHTML};function tg(){if(document.documentElement.lang=na,na!=="fr"){eg(document.body);for(let n of document.querySelectorAll("[aria-label],[placeholder]"))for(let e of["aria-label","placeholder"])n.hasAttribute(e)&&Rn[n.getAttribute(e)]&&n.setAttribute(e,Rn[n.getAttribute(e)]);for(let n of document.querySelectorAll("#clic kbd")){let e={Z:"W",Q:"A",A:"Q"}[n.textContent];n.dataset.clv&&e&&(n.textContent=e)}}}var Ar=n=>new ze(n),ng=n=>{let e=Ar(n);return new B(e.r,e.g,e.b)},Cr=8,Me={uT:{value:0},uVue:{value:12},uTrame:{value:5},uTrait:{value:1},uSol:{value:new B},uHaut:{value:Ar("#000")},uBas:{value:Ar("#000")},uChaud:{value:Ar("#000")},uEncre:{value:Ar("#000")},uOmbre:{value:Ar("#000")},uSC:{value:Array.from({length:5},()=>new B)},uFC:{value:Array.from({length:3},()=>new B)},uEau:{value:0},uL:{value:Array.from({length:Cr},()=>new St(0,-50,0,1))},uLC:{value:Array.from({length:Cr},()=>new B)},uCarte:{value:null},uRelief:{value:null},uN:{value:2},uO:{value:-1}},og={foire:{sol:[-.62,.3,-.72],haut:"#33337a",bas:"#b48fc4",chaud:"#ff9a76",encre:"#1a1238",ombre:"#6a5fc0",sols:["#2f7a5c","#6db36a","#c9b24f","#8a5560","#d9a08a"],feuilles:["#e8542f","#ffb02e","#ff7fa6"],eau:0},abysse:{sol:[.3,.86,-.4],haut:"#0f5f74",bas:"#0c3350",chaud:"#4fd6b4",encre:"#071226",ombre:"#2f5f9c",sols:["#1f5f6e","#3f9a86","#7a6fb0","#a98a63","#e6cc94"],feuilles:["#bff5ea","#7de0d8","#f7b7d2"],eau:1}},wS={foire:["#3f8fd0","#ffe9bf","#ffd08a","#8f86d8"],abysse:["#37b6d6","#b9f0dc","#fff0a8","#5f9fd0"]},AS=new ze;function yd(n,e){let t=og[n],i=wS[n];[["uHaut","haut"],["uBas","bas"],["uChaud","chaud"],["uOmbre","ombre"]].forEach(([r,s],a)=>Me[r].value.set(t[s]).lerp(AS.set(i[a]),e))}function Ao(n){let e=og[n];Me.uSol.value.set(...e.sol).normalize();for(let[t,i]of[["uHaut","haut"],["uBas","bas"],["uChaud","chaud"],["uEncre","encre"],["uOmbre","ombre"]])Me[t].value.set(e[i]);e.sols.forEach((t,i)=>Me.uSC.value[i].copy(ng(t))),e.feuilles.forEach((t,i)=>Me.uFC.value[i].copy(ng(t))),Me.uEau.value=e.eau}Ao("foire");var sn=`
uniform float uT,uVue,uTrame,uEau; uniform vec3 uSol,uHaut,uBas,uChaud,uEncre,uOmbre; uniform vec3 uSC[5]; uniform vec3 uFC[3]; uniform vec4 uL[${Cr}]; uniform vec3 uLC[${Cr}];
float alea(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(alea(i),alea(i+vec2(1,0)),f.x),mix(alea(i+vec2(0,1)),alea(i+vec2(1,1)),f.x),f.y);}
float voile(vec3 p,float d){float n=bruit(p.xz*.16+uT*vec2(.11,.06))*.6+bruit(p.xz*.4-uT*vec2(.09,.13))*.4;float x=d/uVue;x*=1.+(n-.5)*.45*(1.-smoothstep(.6,1.,x));x+=.12*exp(-max(p.y-cameraPosition.y+1.65,0.)*1.6)*smoothstep(.1,.5,x);x=clamp((x-.12)/.88,0.,1.);return x*x*(3.-2.*x)*.4+.6*x*x;}
vec3 lampes(vec3 p,vec3 n,float enr){vec3 s=vec3(0);for(int i=0;i<${Cr};i++){vec3 l=uL[i].xyz-p;float d=length(l);float a=max(0.,1.-d/uL[i].w);s+=uLC[i]*a*a*(enr+(1.-enr)*max(0.,dot(n,l/max(d,.01))));}return s;}
vec3 plat(vec3 b,vec3 p,float ao){vec3 s=lampes(p,vec3(0.,1.,0.),.4);return b*(mix(uOmbre,vec3(1.),smoothstep(.2,.7,ao))*.82+s);}`,_n=`
float trame(float v){vec2 p=mat2(.866,-.5,.5,.866)*gl_FragCoord.xy/uTrame;float r=length(fract(p)-.5)*1.36;return smoothstep(r-.17,r+.17,v*1.3-.15);}
float palier(float x,float n){x*=n;return (floor(x)+trame(fract(x)))/n;}
vec3 brume(vec3 d){float s=max(dot(d,uSol),0.);float y=palier(clamp((d.y+.12)/.85,0.,1.),4.);vec3 c=mix(uBas,uHaut,y);float g=palier(clamp(pow(s,2.6)*1.05,0.,1.),4.)*(1.-.5*uEau);c=mix(c,uChaud,g*.72);c=mix(c,uChaud*1.15+.22,smoothstep(.975,.978,s)*(1.-uEau));if(uEau>.5){vec2 a=normalize(d.xz+1e-4);float r=bruit(a*4.6+uT*.05)*bruit(a*11.-uT*.08+9.);c+=uChaud*trame(smoothstep(.22,.6,r)*smoothstep(-.2,.8,d.y))*.22;}return c;}
vec3 embrume(vec3 c,vec3 p,vec3 v,float d){return mix(c,brume(v),palier(voile(p,d),5.));}
vec3 eclaire(vec3 b,vec3 n,vec3 p,float ao){float l=(dot(n,uSol)*.5+.5)*.7+(n.y*.5+.5)*.3;l*=mix(.35,1.,ao);float m1=trame(smoothstep(.30,.50,l)),m2=smoothstep(.715,.73,l);vec3 c=b*mix(uOmbre,vec3(.94),m1);c=mix(c,b*1.1+uChaud*.12,m2);vec3 s=lampes(p,n,.3)*mix(ao,1.,.4);float i=max(s.r,max(s.g,s.b));if(i>.01){float q=min(palier(i,3.),1.25);c+=b*s/i*q*.85;}return c;}`,CS=`
attribute vec3 aC,aX,aN; varying vec3 vC,vN,vP,vX; uniform float uT,uTrait;
float al(vec3 p){return fract(sin(dot(floor(p*3.),vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vC=pow(aC,vec3(2.2));vX=aX;vec4 p=modelMatrix*vec4(position,1.);
#ifdef VENT
float k=max(0.,position.y-VENT_Y);p.xz+=vec2(sin(uT*1.1+p.x*.4+position.y*.6),cos(uT*.9+p.z*.4+position.y*.5))*VENT*k;
#endif
vN=mat3(modelMatrix)*normal;
#ifdef CONTOUR
float d=distance(p.xyz,cameraPosition);p.xyz+=normalize(mat3(modelMatrix)*aN)*clamp(d*.0030,.003,.05)*uTrait*(.65+.7*al(position));
#endif
vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,RS=sn+_n+`
uniform vec3 uTeinte; uniform float uFant; varying vec3 vC,vN,vP,vX;
void main(){if(uFant>.5&&trame(.5)<.5)discard;vec3 n=normalize(vN),v=vP-cameraPosition;float d=length(v);v/=d;vec3 b=mix(vC,vC*uTeinte,step(.002,vX.z));b=mix(b,vec3(.75,.85,1.),uFant*.75);
#ifdef CONTOUR
vec3 c=mix(uEncre,b*.25,.22);
#else
vec3 c=eclaire(b,n,vP,vX.x);c=mix(c,c*.6+brume(v)*.5+.06,smoothstep(.70,.74,1.-max(0.,-dot(n,v)))*.35*vX.x);c=mix(c,b*1.35+.1,vX.y);
#endif
c=embrume(c,vP,v,d);
#ifndef CONTOUR
c=mix(c,b*1.5+.08,vX.y*(1.-smoothstep(.5,1.05,d/uVue)));
#endif
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,ig=(n={})=>new je({uniforms:{...Me,uTeinte:{value:Ar(n.teinte||"#ffffff")},uFant:n.fant||{value:0}},vertexShader:CS,fragmentShader:RS,defines:{...n.vent?{VENT:n.vent[0].toFixed(3),VENT_Y:n.vent[1].toFixed(2)}:{},...n.contour?{CONTOUR:1}:{}},side:n.contour?Ht:Ri}),vu=(n={})=>({m:ig(n),c:ig({...n,contour:!0})}),Co=vu(),PS=vu({vent:[.028,1.6]}),IS=vu({vent:[.14,.3]}),cg=Co.m,ia=(n,e)=>{let t=new st(n,e.m),i=new st(n,e.c);return i.userData.contour=!0,t.add(i),t},Ui={};function bd(n){let e=n[0]===31&&n[1]===139?W0(n):n,t=new DataView(e.buffer,e.byteOffset),i=t.getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i))),s=4+i;for(let[a,o,c,l,h]of r){let u=new Float32Array(o*3),f=new Int8Array(o*3),p=new Int8Array(o*3),v=new Uint8Array(o*3),_=new Uint8Array(o*3),m=new Uint32Array(c);for(let g=0;g<o;g++,s+=18){for(let y=0;y<3;y++)u[g*3+y]=t.getInt16(s+y*2,!0)*l,f[g*3+y]=t.getInt8(s+6+y),p[g*3+y]=t.getInt8(s+9+y),v[g*3+y]=e[s+12+y];_[g*3]=e[s+15],_[g*3+1]=e[s+16],_[g*3+2]=e[s+17]*255}for(let g=0;g<c;g++,s+=4)m[g]=t.getUint32(s,!0);let d=new Ft;d.setAttribute("position",new Mt(u,3)),d.setAttribute("normal",new Mt(f,3,!0)),d.setAttribute("aN",new Mt(p,3,!0)),d.setAttribute("aC",new Mt(v,3,!0)),d.setAttribute("aX",new Mt(_,3,!0)),d.setIndex(new Mt(m,1)),d.computeBoundingSphere(),Ui[a]={g:d,amp:h}}}var Md=new je({uniforms:Me,transparent:!0,depthWrite:!1,blending:Gr,vertexShader:`attribute vec4 aO; attribute vec4 aK; uniform float uT,uVue; varying vec2 vU; varying vec3 vK;
  void main(){vU=position.xy*2.;vec4 m=modelViewMatrix*vec4(aO.xyz,1.);float d=length(m.xyz);float s=aO.w*(1.+d*.09);m.xyz*=1.-min(.12,.25/d);m.xy+=position.xy*s;float cl=.72+.28*sin(uT*2.6+aK.w*1.57);vK=pow(aK.rgb,vec3(2.2))*cl*(1.-smoothstep(.4,1.05,d/uVue))*smoothstep(.3,2.,d);gl_Position=projectionMatrix*m;}`,fragmentShader:sn+_n+`varying vec2 vU; varying vec3 vK; void main(){float r=length(vU);float a=max(0.,1.-r);a=trame(a*a*1.05)*.34*step(r,.98)+smoothstep(.17,.14,r)*.35;gl_FragColor=vec4(vK*a,1.);
  #include <colorspace_fragment>
  }`}),rg=new qt(1,1);function ts(n){let e=new yr;e.index=rg.index,e.attributes.position=rg.attributes.position;let t=new Float32Array(n.length*4),i=new Float32Array(n.length*4);n.forEach((s,a)=>{t.set(s.slice(0,4),a*4);let o=new ze().setStyle(s[4],Ti);i.set([o.r,o.g,o.b,a%4],a*4)}),e.setAttribute("aO",new Fn(t,4)),e.setAttribute("aK",new Fn(i,4)),e.instanceCount=n.length;let r=new st(e,Md);return r.frustumCulled=!1,r.renderOrder=5,r}var vd={};function Be(n,e=Co){let t=ia(Ui[n].g,e===!0?PS:e),i=Ui[n].amp;if(i.length){vd[n]||=ts(i.map(([s,a,o,c,l])=>[s,a,o,c*8,l])).geometry;let r=new st(vd[n],Md);r.frustumCulled=!1,r.renderOrder=5,t.add(r)}return t}var xu={lampe:[[0,3.5,0,8.5,"#ffc46b",1.5,2.6]],manege:[[0,3.6,5.4,10,"#ffb36e",1.25,0],[4.6,3.6,-3,9,"#ff9ccb",.9,0],[-4.6,3.6,-3,9,"#ffc46b",.9,0]],roue:[[0,2.4,2.6,9,"#ff9a7a",1.1,0]],radio:[[-1.1,2.2,1.9,6.5,"#ffc877",1.2,2],[1.65,2.2,1.5,4,"#ffc877",.6,1.4]],clocher:[[0,7.4,2.8,9,"#ffd98a",.9,3.2]],carillon:[[0,2.4,1.6,8,"#ff9bd0",1.2,0]],groupe:[[.62,1.1,1.1,2.5,"#9be88a",.5,0]],tente:[[0,1.5,2.9,6,"#ffb86b",1,0]],stand:[[0,2.2,1.2,5.5,"#ffc46b",1.15,0]],fontaine:[[0,1.3,0,6,"#8fe0f0",.7,0]],epave:[[0,2.6,2,7,"#ff9bd0",.8,0]],cloche_plongee:[[0,2.2,2.6,7,"#7df3e0",1.1,2]],cabine:[[0,1.8,.2,6,"#ffd98a",1.2,2.4]],source:[[0,3.2,0,8,"#ff7a55",1.2,2.2],[1.3,2.2,-.5,5,"#ff7a55",.8,1.6]],coquille:[[0,1.4,.6,8,"#ff9bd0",1.4,3]],phare:[[1.4,9.9,0,14,"#c8ff7a",1.2,4],[0,3,3,7,"#c8ff7a",.7,0]],tramway:[[-2.3,2.4,1.6,6,"#7df3e0",1,0],[1.2,2.4,1.6,6,"#7df3e0",1,0],[3.6,1.3,0,6,"#7df3e0",.9,2.2]],meduse:[[0,2.7,0,8,"#ff9bd0",1.35,2.4]],machine:[[0,2.2,3.6,9,"#ffc46b",.8,0]],etabli:[[.3,2.4,.3,7,"#ffc46b",1.3,2]],banquet:[[-3,2.4,.6,8,"#ffc46b",1.2,0],[3,2.4,.6,8,"#ffc46b",1.2,0]],enseigne:[[-3,1.2,2.6,8,"#ffc46b",.6,0],[3,1.2,2.6,8,"#ffa3cf",.5,0]]},du={manege(n,e){let t=Be("manege_toit"),i=[];n.add(Be("manege_socle"),t);for(let r=0;r<8;r++){let s=r/8*6.283,a=Be("cheval"+r%3);a.position.set(Math.cos(s)*3.8,1.75,-Math.sin(s)*3.8),a.rotation.y=s,t.add(a),i.push(a)}e.push(r=>{t.rotation.y=r*.38,i.forEach((s,a)=>{s.position.y=1.75+Math.sin(r*1.9+a*1.6)*.3})})},roue(n,e){let t=Be("roue_jante"),i=[];t.position.y=7.2,n.add(Be("roue_socle"),t);for(let r=0;r<10;r++){let s=Be("nacelle"+r%3);n.add(s),i.push(s)}e.push(r=>{let s=r*.09;t.rotation.z=s,i.forEach((a,o)=>{let c=o/10*6.283+s;a.position.set(Math.cos(c)*6,7.2+Math.sin(c)*6,0),a.rotation.z=Math.sin(r*1.3+o)*.05})})},clocher(n,e){let t=Be("cloche_clocher");t.position.y=11.7,n.add(Be("clocher"),t),e.push(i=>{t.rotation.z=Math.sin(i*1.6)*.1})},chien(n,e){let t=Be("chien");t.position.set(.1,0,1.15),t.rotation.y=.35,n.add(Be("niche"),t),e.push(i=>{t.rotation.z=Math.sin(i*2)*.02,t.scale.y=1+Math.sin(i*3)*.015})},radio(n){n.add(Be("caravane"))},carillon(n){n.add(Be("grand_arbre",!0))},groupe(n,e){let t=Be("groupe");n.add(t),e.push(i=>{t.position.y=Math.sin(i*60)*.008})},fontaine(n,e){n.add(Be("fontaine")),sg(n,e,90,(t,i)=>{let r=i*2.4,s=i%3,a=s?.95+t*.5:t*.75;return[Math.cos(r)*a,s?2.15+t*.5-t*t*2.1:3.8+t*1.2-t*t*2.8,Math.sin(r)*a]})},etang(n){let e=new st(new Wa(5.5,32).rotateX(-Math.PI/2),DS);e.position.y=.07,n.add(e,Be("etang"))},tente(n,e,t){n.add(Be("tente"+Math.floor(t.teinte*3)))},stand(n,e,t){n.add(Be("stand"+Math.floor(t.teinte*3)))},machine(n,e,t,i){n.add(Be("machine"));let r=Be("machine_roue");r.position.set(0,3.25,1.5),r.scale.setScalar(.72),n.add(r);let s=[];for(let h=0;h<4;h++){let u=(-147+h*38)*Math.PI/180,f=new gt;f.position.set(Math.cos(u)*2.3,.64,-Math.sin(u)*2.3),f.rotation.y=Math.atan2(f.position.x,f.position.z),f.scale.setScalar(1.15),n.add(f),s.push(f)}let a=0,o=0,c=0,l=i.machine={p:0,marche:!1,poser(h,u){let f=s[h];!f||f.children.length||f.add(Be(u))}};e.push(h=>{let u=Math.min(.1,Math.max(0,h-c));c=h,a+=((l.marche?7:l.p*4)-a)*u*2,o+=a*u,r.rotation.z=o,n.position.y=a>.2?Math.sin(h*50)*.006*a:0})},etabli(n){n.add(Be("etabli"))},epave(n){n.add(Be("epave"))},baleine(n){n.add(Be("baleine"))},cloche_plongee(n){n.add(Be("cloche_plongee"))},tramway(n){n.add(Be("tramway"))},phare(n){n.add(Be("phare"))},cabine(n){n.add(Be("cabine"))},poulpe(n,e){let t=Be("poulpe");n.add(t),e.push(i=>{let r=Math.sin(i*.9)*.02;t.scale.set(1-r,1+r,1-r)})},coquille(n,e){let t=Be("perle");t.position.set(0,1.55,-.1),n.add(Be("coquille"),t),e.push(i=>{t.position.y=1.55+Math.sin(i*1.2)*.08})},source(n,e){n.add(Be("source")),sg(n,e,60,(t,i)=>[Math.cos(i*2.4)*.35*t+[0,1.3,-1.1,.5,-1.2][i%5],[3.2,2.2,1.7,1.3,2.4][i%5]+t*4.5,-[0,.5,.8,-1.3,-.9][i%5]+Math.sin(i*3.1+t*5)*.25])},corail(n,e,t){n.scale.setScalar(.8+t.teinte*7%1*.8),n.add(Be("corail"+Math.floor(t.teinte*3)))},algues(n,e,t){n.scale.setScalar(.8+t.teinte*7%1*.6),n.add(Be("algues",IS))},meduse(n,e,t){let i=Be("meduse"),r=t.teinte*9;n.add(i),e.push(s=>{let a=Math.sin(s*1.7+r);i.position.y=2.75+Math.sin(s*.7+r)*.3,i.scale.set(1+a*.07,1-a*.1,1+a*.07),i.rotation.y=s*.15})},arbre(n,e,t){n.scale.setScalar(.95+t.teinte*7%1*.5),n.add(Be("arbre"+Math.floor(t.teinte*3),!0))}};function sg(n,e,t,i){let r=new ka(new Ji(.055,1),NS,t),s=new vt;r.frustumCulled=!1,n.add(r),e.push(a=>{for(let o=0;o<t;o++){let c=(a*.7+o/t*7.13)%1;s.makeScale(1,1.3,1).setPosition(...i(c,o)),r.setMatrixAt(o,s)}r.instanceMatrix.needsUpdate=!0})}var LS="varying vec3 vP; void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",lg=`vec3 reflets(vec3 p,vec3 v,vec3 n){vec3 r=reflect(v,n);vec3 c=brume(normalize(vec3(r.x,abs(r.y),r.z)));for(int i=0;i<${Cr};i++){vec3 l=uL[i].xyz-p;float d=length(l);c+=uLC[i]*step(.5,pow(max(0.,dot(r,l/d)),70.)*2.)*max(0.,1.-d/(uL[i].w*1.8))*1.6;}return c;}`,sa=`gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,DS=new je({uniforms:Me,vertexShader:LS,fragmentShader:sn+_n+lg+"varying vec3 vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 n=normalize(vec3(sin(q.x*3.+uT*1.2+sin(q.y*2.1))*.035,1.,cos(q.y*3.3-uT)*.035));float f=.25+.7*pow(1.-max(0.,-v.y),3.);vec3 c=mix(vec3(.05,.25,.36),reflets(vP,v,n),f);float o=bruit(q*1.3+uT*.25)-bruit(q*1.5-uT*.2);c=mix(c,vec3(.75,.9,1.),smoothstep(.035,.0,abs(o))*.5);c=embrume(c,vP,v,d);"+sa}),NS=new je({uniforms:Me,vertexShader:"varying vec3 vP; void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:sn+_n+"varying vec3 vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=embrume(vec3(.8,.96,1.),vP,v/d,d);"+sa}),er=2*(Nt+6),Ro=`uniform sampler2D uRelief; uniform float uN,uO; float hc(ivec2 i){return texelFetch(uRelief,clamp(i,ivec2(0),ivec2(int(uN)-1)),0).r;} float haut(vec2 w){vec2 q=(w-uO)/${Hn.toFixed(2)};ivec2 i=ivec2(floor(q));vec2 f=fract(q);return mix(mix(hc(i),hc(i+ivec2(1,0)),f.x),mix(hc(i+ivec2(0,1)),hc(i+ivec2(1,1)),f.x),f.y);}`,_u=Ro+`varying vec3 vP,vN; void main(){vec2 w=position.xz+floor(cameraPosition.xz/${Hn.toFixed(2)}+.5)*${Hn.toFixed(2)};vP=vec3(w.x,haut(w),w.y);const float e=${Hn.toFixed(2)};vN=vec3(haut(w-vec2(e,0.))-haut(w+vec2(e,0.)),2.*e,haut(w-vec2(0.,e))-haut(w+vec2(0.,e)));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;function yu(n){Me.uRelief.value?.dispose();let e=n.N??2,t=new Hr(n.G??new Float32Array(4),e,e,Gs,An);t.needsUpdate=!0,Me.uRelief.value=t,Me.uN.value=e,Me.uO.value=n.O??-1}function bu(n,e){let t=new st(new qt(e*Hn,e*Hn,e,e).rotateX(-Math.PI/2),n);return t.frustumCulled=!1,t}var US=new je({uniforms:Me,vertexShader:_u,fragmentShader:sn+_n+lg+`varying vec3 vP,vN; uniform sampler2D uCarte;
void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 m=texture2D(uCarte,q/${er.toFixed(1)}+.5).rgb;float n1=bruit(q*.35),n2=bruit(q*2.3),n3=bruit(q*7.);
vec3 he=mix(uSC[0],uSC[1],trame(smoothstep(.35,.7,n1*.7+n2*.3)));he=mix(he,uSC[2],trame(smoothstep(.68,.95,bruit(q*.8+9.)))*.7);he*=1.-.22*step(.80,n3)*(1.-smoothstep(3.,9.,d));
float bord=m.r+(n2-.5)*.22;float al=step(.5,bord);vec3 te=mix(uSC[3],uSC[4],trame(smoothstep(.25,.75,n1*.6+n2*.4)));
vec2 pa=q*1.55+vec2(n2,n1)*.35;vec2 id=floor(pa);vec2 ce=fract(pa)-.5;vec2 dc=vec2(alea(id)-.5,alea(id+7.)-.5)*.3;float r=length((ce+dc)*vec2(1.,1.15+alea(id+3.)*.4));float ra=.30+.12*alea(id+11.);float pr=1.-smoothstep(7.,13.,d);if(uEau<.5){te=mix(te,uSC[4]*(1.02+.2*alea(id+3.)),step(r,ra)*.9);te=mix(te,uEncre,smoothstep(.035,.02,abs(r-ra))*.55*pr);}else{float o=abs(fract(q.y*.9+n1*2.2+sin(q.x*.5)*.4)-.5);te=mix(te,uSC[3]*.8,smoothstep(.07,.04,o)*.6*pr);}
vec3 b=mix(he,te,al);b=mix(b,uEncre,smoothstep(.05,.03,abs(bord-.5))*.7*pr);
vec3 no=normalize(vN);float rai=(1.-no.y)*2.1+(n2-.5)*.22;float cr=step(.5,rai);float ba=vP.y*1.5+n1*2.2+bruit(vec2(q.x+q.y,vP.y*2.)*1.3)*.5;vec3 ro=mix(uSC[3],uOmbre*.8,.42)*(mod(floor(ba),2.)<.5?1.12:.86);ro=mix(ro,uEncre,smoothstep(.09,.04,abs(fract(ba)-.5)-.41)*0.+smoothstep(.07,.03,min(fract(ba),1.-fract(ba)))*.5*pr);ro=mix(ro,uEncre,step(.93,bruit(vec2(atan(no.x,no.z)*9.+q.x*.8,vP.y*.7)))*.4);b=mix(b,ro,cr);b=mix(b,uEncre,smoothstep(.07,.035,abs(rai-.5))*.75*pr);al*=1.-cr;
float creux=.45+.55*smoothstep(-5.,-.8,vP.y);vec3 c=eclaire(b,no,vP,m.g*m.g*creux);c=mix(c,c*uOmbre*.9,1.-trame(smoothstep(.25,.75,m.g)));
if(uEau<.5){float fl=step(.66,bruit(q*.42+31.)+(n3-.5)*.04)*al*step(.8,m.g)*step(.985,no.y);vec3 nn=normalize(vec3(sin(q.x*9.+uT*1.3)*.012,1.,cos(q.y*8.-uT)*.012));c=mix(c,reflets(vP,v,nn),fl*(.4+.5*pow(1.-max(0.,-v.y),2.)));}
else{float k=abs(bruit(q*.9+uT*.22)-bruit(q*1.05-uT*.18+5.));c+=uChaud*smoothstep(.06,.02,k)*.28*m.g;}
c=embrume(c,vP,v,d);c=mix(c,uOmbre*.16+c*.3,(1.-smoothstep(-4.2,-.6,vP.y))*.62);`+sa}),FS=new je({uniforms:Me,side:Ht,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:sn+_n+"varying vec3 vD; void main(){vec3 c=brume(normalize(vD));"+sa}),ug=new je({uniforms:{...Me,uS:{value:24}},side:rn,vertexShader:sn+Ro+`attribute vec4 aO; uniform sampler2D uCarte; uniform float uS; varying vec3 vC2,vP;
void main(){vec2 w=cameraPosition.xz+mod(aO.xy-cameraPosition.xz+uS*.5,uS)-uS*.5;vec3 m=texture2D(uCarte,w/${er.toFixed(1)}+.5).rgb;float n=bruit(w*.5);float h=(.24+.38*n*aO.w)*(1.-smoothstep(.2,.42,m.r))*smoothstep(.6,.85,m.g)*step(.30,bruit(w*.9+4.)+.25*aO.w)*(1.+uEau*.5);h*=smoothstep(uS*.5,uS*.38,length(w-cameraPosition.xz));float hy=haut(w);if(abs(haut(w+vec2(.45,0.))-hy)+abs(haut(w+vec2(0.,.45))-hy)>.38)h=0.;if(h<.04)w+=vec2(0.,900.);float a=aO.z*6.283,c=cos(a),s=sin(a);vec3 p=position;p.xz=mat2(c,s,-s,c)*p.xz*(1.+n*.5);float k=p.y*p.y;p.y*=h;float vt=sin(uT*(1.5-.6*uEau)+w.x*.6+w.y*.3);p.x+=k*h*(.25+(.3+.5*uEau)*vt);p.z+=k*h*.25*cos(uT*1.2+w.y*.7);vec2 e=w+p.xz-cameraPosition.xz;p.xz+=normalize(e+.001)*k*.3*smoothstep(.9,.2,length(e));
vP=vec3(w.x+p.x,hy+p.y,w.y+p.z);vec3 b=mix(uSC[0],uSC[1]*1.1,step(.45,aO.w));b=mix(b,uSC[2]*1.05,step(.86,aO.w));vC2=plat(mix(b*.55,b*1.12,step(.42,position.y)),vP,m.g);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:sn+_n+"varying vec3 vC2,vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=embrume(vC2,vP,v/d,d);"+sa}),OS=new je({uniforms:Me,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aO; uniform float uT,uVue; varying vec2 vU; varying float vA; varying vec3 vP;
void main(){vU=uv;float S=uVue*2.2;vec2 b=aO.xy*S+uT*vec2(.35,.2)*(.6+aO.w);vec2 w=cameraPosition.xz+mod(b-cameraPosition.xz+S*.5,S)-S*.5;vec3 c=vec3(w.x,.3+aO.z*1.7+cameraPosition.y-1.65,w.y);float d=distance(c,cameraPosition);vA=smoothstep(1.6,4.5,d)*smoothstep(uVue*1.1,uVue*.6,d)*(.6+.4*aO.w);vec4 m=viewMatrix*vec4(c,1.);m.xy+=position.xy*vec2(5.5+aO.w*4.,1.5+aO.z*1.2);vP=c;gl_Position=projectionMatrix*m;}`,fragmentShader:sn+_n+`varying vec2 vU; varying float vA; varying vec3 vP; void main(){vec2 q=vU-.5;float n=bruit(vU*vec2(5.,2.5)+vP.x*.3+uT*.1)*.65+bruit(vU*vec2(11.,5.)-uT*.08)*.35;float k=n*smoothstep(.5,.1,length(q));float a=trame(smoothstep(.18,.5,k)*vA*.62);if(a<.02)discard;vec3 v=normalize(vP-cameraPosition);gl_FragColor=vec4(mix(brume(v),vec3(1.),.16),a*.62);
#include <colorspace_fragment>
}`}),Mu=new je({uniforms:Me,side:rn,vertexShader:`attribute vec4 aO; uniform float uT,uEau; varying vec3 vP; varying float vK;
void main(){float S=18.;vec2 b=aO.xy*S+uT*vec2(.5,.3)*(1.-.7*uEau)+vec2(sin(uT*.9+aO.w*20.),cos(uT*.7+aO.w*30.))*.5;vec2 w=cameraPosition.xz+mod(b-cameraPosition.xz+S*.5,S)-S*.5;float y=mod(aO.z*7.-uT*(.28+.2*aO.w)*(1.-2.2*uEau),7.);float a=uT*(1.+aO.w)+aO.w*9.,c=cos(a),s=sin(a);vec3 p=position*(1.-.45*uEau);p.yz=mat2(c,s,-s,c)*p.yz;p.xy=mat2(c,-s,s,c)*p.xy;vP=vec3(w.x,y+cameraPosition.y-1.65,w.y)+p;vK=aO.w;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:sn+_n+"varying vec3 vP; varying float vK; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=vK<.35?uFC[0]:vK<.7?uFC[1]:uFC[2];c=embrume(c*1.02,vP,v/d,d);"+sa});function es(n,e,t,i){let r=new yr;r.index=n.index;for(let c in n.attributes)r.setAttribute(c,n.attributes[c]);let s=Er(t),a=new Float32Array(t*4);for(let c=0;c<t*4;c++)a[c]=s();if(i)for(let c=0;c<t;c++)a[c*4]*=i,a[c*4+1]*=i;r.setAttribute("aO",new Fn(a,4)),r.instanceCount=t;let o=new st(r,e);return o.frustumCulled=!1,o}var ra=(()=>{let n=[];for(let t=0;t<5;t++){let i=t*1.257,r=Math.cos(i)*.07,s=Math.sin(i)*.07,a=.022,o=i+1.3;n.push(r-Math.cos(o)*a,0,s-Math.sin(o)*a,r+Math.cos(o)*a,0,s+Math.sin(o)*a,r*2.4,.75+t%3*.16,s*2.4)}let e=new Ft;return e.setAttribute("position",new pt(n,3)),e})();function Su(n){let e=document.createElement("canvas"),t=e.width=e.height=matchMedia("(pointer: coarse)").matches?2048:4096,i=e.getContext("2d"),r=t/er,s=o=>(o+er/2)*r;i.fillStyle="#00ff00",i.fillRect(0,0,t,t),i.globalCompositeOperation="lighter",i.strokeStyle=i.fillStyle="#ff0000",i.lineCap="round",i.lineWidth=3.3*r,i.beginPath();for(let[o,c]of n.allees)i.moveTo(s(o.x),s(o.z)),i.lineTo(s(c.x),s(c.z));for(let o of n.reperes){if(o.cle==="etang")continue;let c=(o.r+(o===n.centre?3:1.8))*r;i.moveTo(s(o.x)+c,s(o.z)),i.arc(s(o.x),s(o.z),c,0,7)}i.filter=`blur(${(.36*r).toFixed(1)}px)`,i.stroke(),i.fill(),i.filter="none",i.globalCompositeOperation="multiply";for(let o of[...n.reperes,...n.decors]){if(["fleurs","etoiles"].includes(o.type))continue;let c=["arbre","algues"].includes(o.type),l=c?1.7:o.type==="meduse"?1:o.r*1.12+.25,h=i.createRadialGradient(s(o.x),s(o.z),0,s(o.x),s(o.z),l*r*1.35),u=c||o.type==="meduse"?120:o.cle==="etang"?60:90;h.addColorStop(0,`rgb(255,${u},255)`),h.addColorStop(.62,`rgb(255,${u},255)`),h.addColorStop(1,"#fff"),i.fillStyle=h,i.beginPath(),i.arc(s(o.x),s(o.z),l*r*1.35,0,7),i.fill()}let a=new Xi(e);return a.flipY=!1,a.colorSpace=Bn,a.generateMipmaps=!1,a.minFilter=cn,a}function Tu(n,e){let t=[...n.decors,...n.reperes].map(v=>({o:v,y:(v.y0||0)+{lampe:3.75,tente:4.3,stand:3.1,manege:5.6,radio:3,clocher:8.6}[v.type||v.cle],n:0})).map(v=>({...v,y:Number.isFinite(v.y)?v.y:-99})).filter(v=>v.y>-90),i=[];for(let v=0;v<t.length;v++)for(let _=v+1;_<t.length;_++){let m=t[v],d=t[_],g=Math.hypot(m.o.x-d.o.x,m.o.z-d.o.z);g>4&&g<13.5&&(m.o.type==="lampe"||d.o.type==="lampe")&&i.push([g,m,d])}i.sort((v,_)=>v[0]-_[0]);let r=[],s=[],a=[],o=[],c=["#ffd98a","#ff6a55","#7fc4ff","#9be88a","#ff9bd0"],l=new Ji(.085,1).attributes.position.array,h=0,u=(v,_,m)=>{for(let d=0;d<v.length;d+=3)r.push(v[d],v[d+1],v[d+2]),s.push(..._),a.push(255,m,0)};for(let[v,_,m]of i){if(_.n>2||m.n>2)continue;_.n++,m.n++;let d=Math.round(v/.62),g=y=>[_.o.x+(m.o.x-_.o.x)*y,_.y+(m.y-_.y)*y-Math.sin(Math.PI*y)*v*.09,_.o.z+(m.o.z-_.o.z)*y];for(let y=0;y<d;y++){let x=g(y/d),M=g((y+1)/d),T=.012;if(u([x[0],x[1]-T,x[2],M[0],M[1]-T,M[2],M[0],M[1]+T,M[2],x[0],x[1]-T,x[2],M[0],M[1]+T,M[2],x[0],x[1]+T,x[2],M[0],M[1]-T,M[2],x[0],x[1]-T,x[2],M[0],M[1]+T,M[2],M[0],M[1]+T,M[2],x[0],x[1]-T,x[2],x[0],x[1]+T,x[2]],[30,36,64],0),y&&e){let b=c[h++%5],S=new ze().setStyle(b,Ti),L=(M[0]-x[0])*.36,P=(M[2]-x[2])*.36;u([x[0]-L,x[1],x[2]-P,x[0]+L,x[1],x[2]+P,x[0],x[1]-.42,x[2],x[0]+L,x[1],x[2]+P,x[0]-L,x[1],x[2]-P,x[0],x[1]-.42,x[2]],[S.r*255,S.g*255,S.b*255],0)}else if(y){let b=c[h++%5],S=new ze().setStyle(b,Ti);u(Array.from(l,(L,P)=>L+[x[0],x[1]-.1,x[2]][P%3]),[S.r*255,S.g*255,S.b*255],240),o.push([x[0],x[1]-.1,x[2],.8,b])}}}if(!r.length)return new gt;let f=new Ft;f.setAttribute("position",new pt(r,3)),f.setAttribute("aC",new Mt(new Uint8Array(s),3,!0)),f.setAttribute("aX",new Mt(new Uint8Array(a),3,!0)),f.computeVertexNormals(),f.setAttribute("aN",f.attributes.normal);let p=new st(f,cg);return p.frustumCulled=!1,o.length&&p.add(ts(o)),p}function zS(n,{cloture:e=!0}={}){let t=new gt,i=[],r=[],s={monde:t};Ao(n.monde||"foire"),Me.uCarte.value?.dispose(),Me.uCarte.value=Su(n),yu(n);let a=n.H??(()=>0),o=new st(new Ci(40,24,14),FS);o.frustumCulled=!1,o.renderOrder=-1,t.add(o,bu(US,196)),n.monde!=="abysse"&&t.add(Tu(n));for(let p of[...n.reperes,...n.decors]){let v=new gt,_=[],m=p.cle||p.type;v.position.set(p.x,p.y0||0,p.z),v.rotation.y=p.rot,du[m]?du[m](v,_,p,s):v.add(Be(m)),t.add(v),i.push({g:v,la:_,x:p.x,z:p.z,r:p.r+({roue:6,baleine:7,epave:4,tramway:3,phare:2,machine:1}[m]||1.5)});let d=Math.cos(p.rot),g=Math.sin(p.rot),y=[];for(let[x,M,T,b,S,L,P]of xu[m]||[]){let D=Ar(S);r.push({p:new B(p.x+x*d+T*g,M+(p.y0||0),p.z-x*g+T*d),r:b,c:new B(D.r,D.g,D.b).multiplyScalar(L)}),P&&y.push([x,M,T,P,S])}y.length&&v.add(ts(y))}for(let p of n.panneaux||[]){let v=Be("panneau"),_=kS(p.nom);_.position.set(.28,1.75,.135),v.add(_);let m=_.clone();m.rotation.y=Math.PI,m.position.z=-.135+0,v.position.set(p.x,p.y0||0,p.z),v.rotation.y=p.rot,_.position.z=.128,t.add(v),i.push({g:v,la:[],x:p.x,z:p.z,r:1}),m.position.z=.03,v.add(m)}for(let p of n.cables||[]){let v=aa(p.a,p.b,"#e0402f");t.add(v)}let c=[];if(s.planter=(p,v,_,m,d=0,g={})=>{let y=new gt;(du[p]||(T=>T.add(Be(p))))(y,[],{teinte:g.teinte??Math.random()},s);let x=y.scale.x*m;y.position.set(v,a(v,_),_),y.rotation.y=Math.random()*6.28,y.scale.setScalar(.001),t.add(y);let M={g:y,la:[],x:v,z:_,r:1.5};i.push(M),c.push({g:y,b:x,t:Me.uT.value+d})},e){let p=n.monde==="abysse"?"falaise":"cloture",v=p==="falaise"?3.6:3.06,_=Nt+.5+(p==="falaise"?.6:0),m=Math.floor(2*Math.PI*_/v);for(let d=0;d<m;d++){let g=d/m*6.2832,y=Be(p);y.position.set(Math.cos(g)*_,0,Math.sin(g)*_),y.rotation.y=-g-Math.PI/2,y.position.y=a(y.position.x,y.position.z)-.05,p==="cloture"?y.scale.x=2*Math.PI*_/m/v:y.scale.y=.8+d*37%10*.06,t.add(y),i.push({g:y,la:[],x:y.position.x,z:y.position.z,r:1.6})}}if(n.monde==="abysse")for(let p=0;p<3;p++){let v=new gt,_=[];for(let m=0;m<7;m++){let d=Be("poisson");d.position.set(Math.sin(m*2.4)*.9,Math.cos(m*1.7)*.5,m*.45-1.4),d.scale.setScalar(.8+m%3*.2),v.add(d),_.push(d)}t.add(v),s.poissons=[...s.poissons||[],(m,d,g)=>{let y=m*(.16+p*.03)*(p%2?1:-1)+p*1.7,x=6.5+p*2.2;v.position.set(d+Math.cos(y)*x,a(d,g)+1.8+p*.5+Math.sin(m*.5+p)*.4,g+Math.sin(y)*x),v.rotation.y=-y+(p%2?Math.PI:0),_.forEach((M,T)=>{M.rotation.y=Math.sin(m*9+T)*.22})}]}let l=es(ra,ug,Rr==="beau"?9e3:3e3,24),h=es(new qt(1,1),OS,Rr==="beau"?26:12),u=es(n.monde==="abysse"?new Ji(.07,1):new qt(.14,.09),Mu,80);h.renderOrder=6,t.add(l,h,u);let f=0;s.animer=(p,v,_)=>{Me.uT.value=p;let m=Me.uVue.value;for(let d=c.length-1;d>=0;d--){let g=c[d],y=(p-g.t)/1.1;if(y<0)continue;let x=y>=1?1:1-Math.pow(1-y,3)*Math.cos(y*9);g.g.scale.setScalar(Math.max(.001,g.b*x)),y>=1&&c.splice(d,1)}for(let d of i)if(d.g.visible=Math.hypot(d.x-v,d.z-_)-d.r<m*1.08,d.g.visible)for(let g of d.la)g(p);if(s.poissons?.forEach(d=>d(p,v,_)),p-f>.05||p<f){f=p;for(let d of r)d.d=Math.hypot(d.p.x-v,d.p.z-_);r.sort((d,g)=>d.d-BS(g));for(let d=0;d<Cr;d++){let g=r[d];if(!g){Me.uLC.value[d].set(0,0,0);continue}Me.uL.value[d].set(g.p.x,g.p.y,g.p.z,g.r);let y=r[Cr]?.d??99;Me.uLC.value[d].copy(g.c).multiplyScalar(Math.max(0,Math.min(1,(y-g.d)/3)))}}},s.liberer=()=>t.traverse(p=>{p.geometry&&!fu.has(p.geometry)&&p.geometry.dispose()});for(let p of Object.values(Ui))fu.add(p.g);for(let p of Object.values(vd))fu.add(p);return fu.add(ra),s}var fu=new Set,BS=n=>n.d,md=new Map,xd=(n,e)=>{let t=n+(e?"f":"");return md.has(t)||md.set(t,vu({teinte:n,fant:{value:e?1:0}})),md.get(t)},Sd=new je({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){vU=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; void main(){gl_FragColor=vec4(.03,.05,.10,.5*smoothstep(.5,.1,length(vU)));}"}),gd=new Map;function kS(n){let e=Ne(n);if(!gd.has(e)){let i=document.createElement("canvas");i.width=384,i.height=112;let r=i.getContext("2d");r.font="50px Bungee, sans-serif",r.textAlign="center",r.lineJoin="round",r.lineWidth=12,r.strokeStyle="#2a1526",r.strokeText(e,192,74,350),r.fillStyle="#fff1dc",r.fillText(e,192,74,350);let s=new Xi(i);s.colorSpace=tn,s.anisotropy=4,gd.set(e,new gr({map:s,transparent:!0,alphaTest:.4,side:rn}))}return new st(new qt(1.42,.414),gd.get(e))}function hg(n,e){let t=document.createElement("canvas");t.width=512,t.height=112;let i=t.getContext("2d");i.font="52px Bungee, sans-serif",i.textAlign="center";let r=Math.min(500,i.measureText(n).width+56);i.fillStyle="#16243b",i.beginPath(),i.roundRect(256-r/2,8,r,84,14),i.fill(),i.fillStyle=e,i.beginPath(),i.roundRect(256-r/2,78,r,18,[0,0,14,14]),i.fill(),i.fillStyle="#fff",i.fillText(n,256,64,470);let s=new Xi(t);return s.colorSpace=tn,s}var HS=(n,e)=>n.traverse(t=>{t.material?.defines&&t.material.uniforms?.uFant&&t.userData.habit&&(t.material=t.userData.contour?e.c:e.m)});function VS(n,e,t,i){let r=new gt,s=new gt,a=xd(n),o=v=>{let _=ia(Ui[v].g,a);return _.userData.habit=_.children[0].userData.habit=!0,_};if(r.add(s),s.add(o("corps")),i){s.add(o("casque"));let v=new st(qS,dg);v.scale.setScalar(1.06),v.position.y=1.83,s.add(v)}let c=[-1,1].map(v=>{let _=o("bras");return _.position.set(v*.36,1.1,0),_.rotation.z=v*.22,s.add(_),_}),l=[-1,1].map(v=>{let _=o("jambe");return _.position.set(v*.18,.46,0),r.add(_),_}),h=new st(new qt(1.5,1.5).rotateX(-Math.PI/2),Sd);h.position.y=.035,r.add(h);let u=new gt;u.position.set(0,.72,-.62),r.add(u);let f=new Ai(new li({map:hg(e,n),toneMapped:!1}));f.scale.set(1.75,.383,1),f.position.y=i?3.12:2.95,f.renderOrder=8,r.add(f);let p=r.userData={pas:0,cri:0,salut:0,inst:null,corps:s,etiq:f,porte:null};return p.instrument=v=>{p.inst&&c[1].remove(p.inst),p.inst=ia(Ui["inst"+v].g,Co),p.inst.position.set(0,-.72,-.08),c[1].add(p.inst)},p.instrument(t),p.fantome=v=>{HS(r,xd(n,v)),h.visible=!v,p.f=v},p.porter=v=>{p.porte!==v&&(p.porte=v,u.clear(),v&&u.add(Be(v)),p.inst.visible=!v)},p.animer=(v,_,m)=>{let d=m===2,g=m===3;m&&(p.pas+=v*(d?12.5:g?4.5:8.5));let y=m&&!p.f?Math.sin(p.pas)*(d?.85:g?.4:.6):0;l[0].rotation.x=y,l[1].rotation.x=-y,p.cri=Math.max(0,p.cri-v),p.salut=Math.max(0,p.salut-v);let x=Math.min(1,p.cri*4),M=Math.min(1,p.salut*4),T=p.porte?1:0;c[0].rotation.x=T?1.25:-y*.8*(1-M),c[0].rotation.z=T?.25:-.22-M*(2.5+Math.sin(_*11)*.3),c[1].rotation.x=T?1.25:y*.6*(1-x)+(x?x*(1.95+Math.sin(_*24)*.07):.25),c[1].rotation.z=T?-.25:.22,p.inst&&(p.inst.rotation.x=.2-x*1.9),s.position.y=m?Math.abs(Math.sin(p.pas))*.07:0,s.rotation.x=d?-.14:g?-.28:m?-.05:x*.06,s.rotation.z=m?Math.sin(p.pas)*.035:Math.sin(_*1.3)*.012;let b=x?Math.sin(_*24)*.018:Math.sin(_*2.1)*.008;s.scale.set(1-b,1+b,1-b),r.children.forEach(S=>{p.f&&S!==f&&(S.position.y+=0)}),p.f&&(s.position.y=.25+Math.sin(_*1.8)*.12)},r}function GS(n,e){let t=new gt,i=ia(Ui.bras.g,xd(n)),r=new gt;i.rotation.x=1.75,i.position.set(0,0,.1),r.position.set(0,.16,-.5),t.add(i,r),t.scale.setScalar(.36);let s;return t.userData.tenir=a=>{a!==s&&(s=a,r.clear(),r.add(Be(a)),r.position.y=a.startsWith("inst")?.16:-.12)},t.userData.tenir("inst"+e),t.traverse(a=>{a.userData.contour&&a.scale.setScalar(1)}),t}function WS(n){let e=new gt,t=Be("ctl_corps"),i=Be(n==="abysse"?"ctl_tete2":"ctl_tete"),r=[-1,1].map(c=>{let l=Be("ctl_bras");return l.position.set(c*.46,2.22,0),l.rotation.z=c*.12,e.add(l),l}),s=Be("ctl_pince");r[1].add(s),i.position.set(0,2.62,0),e.add(t,i);let a=new st(new qt(2.2,2.2).rotateX(-Math.PI/2),Sd);a.position.y=.035,e.add(a);let o=e.userData={pas:0,frappe:0};return o.animer=(c,l,h)=>{let u=[1.1,2.6,3.4][h]??0;o.pas+=c*u,o.frappe=Math.max(0,o.frappe-c);let f=Math.sin(o.pas*2);e.position.y=.08+Math.abs(f)*.06,t.rotation.z=f*.03,t.rotation.x=h?-.12:-.03,i.rotation.y=h?Math.sin(l*5)*.12:Math.sin(l*.8)*.75,i.rotation.x=Math.sin(l*1.3)*.08,i.position.z=h?-.3:-.06,r[0].rotation.x=h?1.2+f*.15:f*.2;let p=o.frappe>0?Math.sin(o.frappe*9)*1.1:0;r[1].rotation.x=(h?1.45:.35)+f*.1+p},e}var fg=()=>{let n=ts([[0,.55,0,1.5,"#ffd98a"]]);return n.renderOrder=4,n},Td=fg,qS=new Ci(.62,28,20);function $S(n){let e=new gt,t=Be(n),i=fg(),r=new st(new qt(1,1).rotateX(-Math.PI/2),Sd);r.position.y=.03,t.position.y=.12,e.add(t,r,i);let s=Math.random()*9;return e.userData.animer=(a,o)=>{r.visible=i.visible=!o,t.position.y=o?0:.16+Math.sin(a*2+s)*.05,t.rotation.y=o?.4:a*.5+s},e}var _d=n=>{let e=n.map(o=>o.index?o.toNonIndexed():o),t=e.reduce((o,c)=>o+c.attributes.position.count,0),i=new Float32Array(t*3),r=new Float32Array(t*3),s=0;for(let o of e)i.set(o.attributes.position.array,s),r.set(o.attributes.normal.array,s),s+=o.attributes.position.array.length;let a=new Ft;return a.setAttribute("position",new Mt(i,3)),a.setAttribute("normal",new Mt(r,3)),a},pu=n=>new B(...n),mu=(n,e,t,i=7)=>{let r=e.clone().sub(n),s=new Fs(t,t,r.length(),i,1);return s.applyQuaternion(new Kn().setFromUnitVectors(new B(0,1,0),r.normalize())),s.translate((n.x+e.x)/2,(n.y+e.y)/2,(n.z+e.z)/2),s};function Ed(n,e){let t=pu(n),i=pu(e),r=i.clone().sub(t),s=r.length();r.normalize();let a=new B(-r.z,0,r.x);a.length()<.01&&a.set(1,0,0),a.normalize().multiplyScalar(.34);let o=new B(0,.06,0),c=i.clone().addScaledVector(r,.35),l=[];t.add(o),c.add(o);for(let u of[-1,1])l.push(mu(t.clone().addScaledVector(a,u),c.clone().addScaledVector(a,u),.055));for(let u=.25;u<s+.2;u+=.42){let f=t.clone().addScaledVector(r,u);l.push(mu(f.clone().add(a),f.clone().sub(a),.038,6))}let h=gu(_d(l),"#e0a468");return h.frustumCulled=!1,h}function aa(n,e,t="#ffc53a"){let i=pu(n),r=pu(e),s=new gt,a=[];for(let f of[i,r]){a.push(mu(new B(f.x,f.y-2.6,f.z),new B(f.x,f.y+.22,f.z),.1,8));let p=new Ci(.17,10,8);p.translate(f.x,f.y+.22,f.z),a.push(p)}let o=gu(_d(a),"#7a4a35"),c=[mu(i,r,.04,6)],l=r.clone().sub(i),h=Math.round(l.length()/4);for(let f=1;f<h;f++){let p=i.clone().addScaledVector(l,f/h),v=new qa(.14,.34,3);v.rotateX(Math.PI),v.translate(p.x,p.y-.2,p.z),c.push(v)}let u=gu(_d(c),t);return o.frustumCulled=u.frustumCulled=!1,s.add(o,u),s}function XS(){let n=new gt;return n.add(Be("banquet")),n.userData.animer=()=>{},n}function YS(n,e){let t=new gt,i=new Ai(new li({map:hg(n,e),toneMapped:!1}));return i.scale.set(1.75,.383,1),i.position.y=2.5,i.renderOrder=8,t.add(Be("chaise"),i),t}var dg=new je({uniforms:Me,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vN,vP; uniform float uT; void main(){vec3 q=position*(1.+.04*sin(uT*3.+position.y*5.)+.03*sin(uT*2.3+position.x*6.));vec4 p=modelMatrix*vec4(q,1.);vP=p.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:sn+_n+`varying vec3 vN,vP; void main(){vec3 n=normalize(vN),v=vP-cameraPosition;float d=length(v);v/=d;float f=1.-max(0.,-dot(n,v));float h=fract(f*1.3+n.y*.4+uT*.12)*3.;vec3 c=h<1.?vec3(1.,.45,.7):h<2.?vec3(.45,.9,1.):vec3(1.,.85,.35);float bo=step(.86,f);float re=step(.93,dot(n,normalize(vec3(-.5,.7,0.)-v*.6)));float a=max(max(bo,re),trame(smoothstep(.45,.95,f)*.8)*.75);a*=1.-smoothstep(.75,1.,d/uVue);gl_FragColor=vec4(mix(mix(c,uEncre,step(.955,f)),vec3(1.),re),a);
#include <colorspace_fragment>
}`});function JS(){let n=new st(new Ci(.62,28,20),dg),e=new gt;n.position.y=.95,e.add(n);let t=Math.random()*9;return e.userData.animer=i=>{n.position.y=.95+Math.sin(i*1.6+t)*.15,n.rotation.y=i*.4},e}var Rr="beau",it=new Ns,Ke=new mn(70,1,.06,90);Ke.rotation.order="YXZ";it.add(Ke);var ei,wr,ag,pg=1;function wd(n){pg=n,oa()}function Ad(n){ei=new Rl({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:matchMedia("(pointer: coarse)").matches}),ei.info.autoReset=!0}function Eu(n){Rr=n,oa()}function oa(){let n=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio,Rr==="beau"?1.5:pg);ei.setPixelRatio(t),ei.setSize(n,e,!1),Me.uTrame.value=4.6*t*Math.max(.85,Math.min(1.5,e/800)),Ke.aspect=n/e,Ke.updateProjectionMatrix(),wr?.dispose(),wr=null,Rr==="beau"&&(wr=new cu(ei,new It(n*t,e*t,{type:$t,samples:4})),wr.addPass(new lu(it,Ke)),ag=new Qs(new Pe(n/2,e/2),.2,.6,1),wr.addPass(ag),wr.addPass(new js({uniforms:{tDiffuse:{value:null},uT:Me.uT,uPx:{value:new Pe(1/n/t,1/e/t)}},vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse; uniform float uT; uniform vec2 uPx; varying vec2 vU; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5);} void main(){vec2 k=uPx*1.1;vec3 c=vec3(texture2D(tDiffuse,vU+k).r,texture2D(tDiffuse,vU).g,texture2D(tDiffuse,vU-k*.8).b);c=c/(1.+max(vec3(0.),c-.8)*.5);float g=dot(c,vec3(.2,.7,.1));c=mix(vec3(g),c,1.12);vec2 p=floor(gl_FragCoord.xy/1.5);c*=.965+.05*h(p)+.02*sin(gl_FragCoord.y*.35+h(vec2(p.x,1.))*2.);vec2 q=vU-.5;c*=1.-dot(q,q)*.34;gl_FragColor=vec4(max(c,0.),1.);
  #include <colorspace_fragment>
  }`})))}function ca(){wr?wr.render():ei.render(it,Ke)}function Cd(n){let t=new It(144,144,{samples:4}),i=new Ns,r=new mn(26,1,.1,20),s=new Uint8Array(20736*4),a=[Me.uVue.value,Me.uTrame.value],o=Me.uSol.value.clone(),c=Me.uOmbre.value.clone();Me.uVue.value=900,Me.uTrame.value=3,Me.uSol.value.set(-.4,.7,.6).normalize(),Me.uOmbre.value.set("#9d93d8"),Me.uLC.value.forEach(u=>u.set(0,0,0));let l={},h={inst0:2.5,inst1:.5,inst2:2.1,inst3:2.8,inst4:2.1,inst5:2};for(let u of n){let f=ia(Ui[u].g,Co),p=Ui[u].g.boundingSphere;f.rotation.set(.15,h[u]??.35,0),i.add(f);let v=p.center.clone().applyEuler(f.rotation);r.position.set(v.x,v.y+p.radius*1.2,v.z+p.radius*4.5),r.lookAt(v),ei.setRenderTarget(t),ei.setClearColor(0,0),ei.clear(),ei.render(i,r),ei.readRenderTargetPixels(t,0,0,144,144,s);let _=document.createElement("canvas");_.width=_.height=144;let m=_.getContext("2d"),d=m.createImageData(144,144);for(let g=0;g<144;g++)for(let y=0;y<144;y++){let x=((143-g)*144+y)*4,M=(g*144+y)*4;for(let T=0;T<3;T++)d.data[M+T]=255*Math.pow(s[x+T]/255,1/2.2);d.data[M+3]=s[x+3]}m.putImageData(d,0,0),l[u]=_.toDataURL(),i.remove(f)}return ei.setRenderTarget(null),t.dispose(),Me.uVue.value=a[0],Me.uTrame.value=a[1],Me.uSol.value.copy(o),Me.uOmbre.value.copy(c),l}function gu(n,e){let t=n.index?n.toNonIndexed():n,i=t.attributes.position.count,r=new ze().setStyle(e,Ti),s=new Uint8Array(i*3),a=new Uint8Array(i*3);for(let o=0;o<i;o++)s.set([r.r*255,r.g*255,r.b*255],o*3),a[o*3]=255;return t.setAttribute("aC",new Mt(s,3,!0)),t.setAttribute("aX",new Mt(a,3,!0)),t.setAttribute("aN",t.attributes.normal),ia(t,Co)}var Nd={};Fr(Nd,{aube:()=>yd,banquet:()=>c1,bonhomme:()=>s1,bulle:()=>u1,chaise:()=>l1,charger:()=>Id,commencer:()=>Pd,construire:()=>r1,controleur:()=>a1,corde:()=>aa,echelle:()=>Ed,main:()=>h1,objet:()=>o1});var Po={},ZS={},mg,KS=["#e4472f","#2e6fd0","#f0b429","#2c9a68","#9450b8","#ee7fa8"],jS=n=>Math.max(0,KS.indexOf(n)),gg=n=>{let e=new ln(n);return e.colorSpace=Bn,e.flipY=!1,e.generateMipmaps=!0,e.minFilter=ui,e.anisotropy=4,e.needsUpdate=!0,e},la={...Me,uAtlas:{value:null},uAtlas2:{value:null}};async function vg(n){return ZS[n]||=(async()=>{let[e,t]=await Promise.all([fetch(`papier_${n}.json`).then(i=>i.json()),fetch(`papier_${n}.webp`).then(i=>i.blob())]);return{f:e.c,img:await createImageBitmap(t)}})()}async function Pd(n){let{f:e,img:t}=await vg("commun");Object.assign(Po,e),la.uAtlas.value=gg(t);let i={};for(let r of n)i[r]=f1(e[r].r,t);return i}async function Id(n){if(mg===n)return;let e=await vg(n);for(let[t,i]of Object.entries(e.f))Po[t]={...i,r:[i.r[0]+2,...i.r.slice(1)]};la.uAtlas2.value?.dispose(),la.uAtlas2.value=gg(e.img),mg=n}var QS="uniform sampler2D uAtlas,uAtlas2; vec4 lire(vec2 u){return u.x>1.5?texture2D(uAtlas2,u-vec2(2.,0.)):texture2D(uAtlas,u);}",Cu=`
float calque(vec3 p,float d){float f=voile(p,d);float s=f*5.;return (floor(s)+smoothstep(.35,.65,fract(s)))/5.;}
vec3 papier(vec3 d){float a=atan(d.x,d.z),y=d.y;vec3 c=uHaut*1.25;float b[4];b[0]=.62;b[1]=.40;b[2]=.22;b[3]=.07;for(int i=0;i<4;i++){float k=float(i);float l=b[i]+.035*sin(a*(5.+k*2.)+k*2.1)+.02*sin(a*(11.+k*3.)+k);vec3 q=brume(normalize(vec3(d.x,b[i]-.12,d.z)));q=mix(q,vec3(1.),.05*k);float o=smoothstep(l+.05,l,y);c=mix(c,c*.86,o*step(l,y));c=mix(c,q,step(y,l));c=mix(c,vec3(.97),step(y,l)*step(l-.006,y)*.75);}return c;}`,xg=`attribute vec4 aP; attribute vec4 aR; attribute vec3 aD; uniform float uT; varying vec2 vU; varying vec3 vP; varying float vH;
void main(){vec2 v=cameraPosition.xz-aP.xz;float a=aD.z>-9.?aD.z:atan(v.x,v.y)+sin(uT*.7+aP.x)*.03;float c=cos(a),s=sin(a);vec3 p=vec3(position.x*aD.x,(position.y+.5)*aD.y,0.);p.x+=sin(uT*1.3+aP.z*2.)*.006*p.y*p.y/(1.+p.y*.3);p=vec3(p.x*c,p.y+aP.y,-p.x*s)+vec3(aP.x,0.,aP.z);vP=p;vH=position.y+.5;vU=aR.xy+vec2((aP.w<0.?1.-uv.x:uv.x),1.-uv.y)*aR.zw;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Ld=sn+_n+Cu+QS+`varying vec2 vU; varying vec3 vP; varying float vH;
void main(){vec4 t=lire(vU);if(t.a<.5)discard;vec3 b=pow(t.rgb,vec3(2.2));vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec3 c=b*(vec3(.80,.82,.90)+uChaud*.22+lampes(vP,vec3(0.,1.,0.),1.)*.22)*(.82+.18*smoothstep(0.,.25,vH));c=mix(c,brume(v),calque(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,_g=new je({uniforms:la,side:rn,vertexShader:xg,fragmentShader:Ld}),e1=new je({uniforms:la,side:rn,vertexShader:xg,fragmentShader:Ld.replace("if(t.a<.5)discard;","if(t.a<.5||trame(.5)<.5)discard;t.rgb=mix(t.rgb,vec3(.85,.92,1.),.75);")});var t1=new je({uniforms:Me,vertexShader:_u,fragmentShader:sn+_n+Cu+`varying vec3 vP,vN; uniform sampler2D uCarte;
void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 m=texture2D(uCarte,q/${er.toFixed(1)}+.5).rgb;vec3 mo=texture2D(uCarte,(q+vec2(.22,-.22))/${er.toFixed(1)}+.5).rgb;
float on=(bruit(q*1.1)-.5)*.22,fi=bruit(q*vec2(38.,9.))*.5+bruit(q*vec2(7.,31.))*.5;float e=m.r+on;vec3 ve=mix(uSC[0],uSC[1],step(.52,bruit(q*.33)));ve=mix(ve,uSC[2],step(.74,bruit(q*.27+20.)));
vec3 kr=uSC[3]*1.1;vec2 g=fract(q*1.5)-.5;kr=mix(kr,uSC[4],step(length(g+vec2(alea(floor(q*1.5))-.5)*.5),.2));
vec3 b=mix(ve*(1.-.25*smoothstep(.36,.5,mo.r+on)),kr,step(.5,e));b=mix(b,vec3(.92),step(.45,e)*step(e,.5));vec3 no=normalize(vN);float rai=(1.-no.y)*2.1+on*.5;float ba=vP.y*1.3+bruit(q*.35)*2.2;vec3 ro=mix(uSC[3],uOmbre*.8,.42)*(mod(floor(ba),2.)<.5?1.15:.85);ro=mix(ro,vec3(.9),smoothstep(.05,.02,min(fract(ba),1.-fract(ba)))*.5);b=mix(b,ro,step(.5,rai));b=mix(b,vec3(.95),smoothstep(.08,.05,abs(rai-.5)));b*=.45+.55*smoothstep(-5.,-.8,vP.y);b*=.9+.16*fi;vec3 c=b*(.84+.16*step(.0,dot(no,uSol)))*(vec3(.80,.82,.9)+uChaud*.2+lampes(vP,vec3(0.,1.,0.),1.)*.3)*mix(.55,1.,step(.72,m.g));c=mix(c,brume(v),calque(vP,d));c=mix(c,uOmbre*.16+c*.3,(1.-smoothstep(-4.2,-.6,vP.y))*.55);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),n1=new je({uniforms:Me,side:Ht,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:sn+_n+Cu+`varying vec3 vD; void main(){vec3 d=normalize(vD);vec3 c=papier(d);c*=.96+.06*bruit(d.xy*160.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),i1=new je({uniforms:{...Me,uS:{value:18}},side:rn,vertexShader:sn+Ro+`attribute vec4 aO; uniform sampler2D uCarte; uniform float uS; varying vec3 vC; varying vec3 vP;
void main(){vec2 w=cameraPosition.xz+mod(aO.xy-cameraPosition.xz+uS*.5,uS)-uS*.5;vec3 m=texture2D(uCarte,w/${er.toFixed(1)}+.5).rgb;float h=.45*(1.-step(.16,m.r))*step(.7,m.g)*(.6+.6*aO.w);float hy=haut(w);if(abs(haut(w+vec2(.45,0.))-hy)+abs(haut(w+vec2(0.,.45))-hy)>.38)h=0.;if(h<.05)w+=vec2(0.,900.);float a=aO.z*6.28,c=cos(a),s=sin(a);vec3 p=position*vec3(2.2,h,2.2);p.xz=mat2(c,s,-s,c)*p.xz;p.x+=.03*sin(uT*1.4+w.x)*position.y;vP=vec3(w.x,hy,w.y)+p;vC=mix(uSC[0]*.75,uSC[1]*1.1,aO.w);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:sn+_n+Cu+`varying vec3 vC,vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);gl_FragColor=vec4(mix(vC*1.0,brume(v/d),calque(vP,d)),1.);
#include <colorspace_fragment>
}`}),Rd=new qt(1,1),Au=class{constructor(e){let t=this.g=new yr;t.index=Rd.index,t.attributes.position=Rd.attributes.position,t.attributes.uv=Rd.attributes.uv,this.P=new Fn(new Float32Array(e*4),4),this.R=new Fn(new Float32Array(e*4),4),this.D=new Fn(new Float32Array(e*3),3),t.setAttribute("aP",this.P),t.setAttribute("aR",this.R),t.setAttribute("aD",this.D),t.instanceCount=0,this.mesh=new st(t,_g),this.mesh.frustumCulled=!1}ajouter(e,t,i,r,s=1,a=-99){let o=this.g.instanceCount++;return this.placer(o,t,i,r),this.changer(o,e,s,a),o}placer(e,t,i,r,s){this.P.setXYZW(e,t,i,r,s?-1:1),this.P.needsUpdate=!0}changer(e,t,i=1,r=-99){let s=Po[t];this.R.setXYZW(e,...s.r),this.D.setXYZ(e,s.w*i,s.h*i,r),this.R.needsUpdate=this.D.needsUpdate=!0}};function r1(n,{cloture:e=!0}={}){let t=new gt,i=new Au(1500),r=[],s=[],a=[],o=n.monde==="abysse",c={monde:t};Ao(n.monde||"foire"),Me.uCarte.value?.dispose(),Me.uCarte.value=Su(n),yu(n);let l=n.H??(()=>0),h=new st(new Ci(30,32,20),n1);h.frustumCulled=!1,h.renderOrder=-1,t.add(h,bu(t1,150),i.mesh,es(ra,i1,800,18),es(o?new Ji(.07,1):new qt(.14,.09),Mu,36)),o||t.add(Tu(n,!0));for(let _ of[...n.reperes,...n.decors]){let m=_.cle||_.type,d=Math.floor((_.teinte||0)*3),g=["arbre","corail","algues"].includes(m)?.95+_.teinte*7%1*.5:1,y={tente:"tente"+d,stand:"stand"+d,arbre:"arbre"+d,manege:"manege_0",roue:"roue_0",fontaine:"fontaine_0",corail:"corail"+d,source:"source_0",machine:"machine_0"}[m]||m;if(m==="etang"){let S=Po.etang,L=new qt(S.w,S.h).rotateX(-Math.PI/2),P=new st(L,yg),D=L.attributes.uv;for(let A=0;A<4;A++)D.setXY(A,S.r[0]+D.getX(A)*S.r[2],S.r[1]+(1-D.getY(A))*S.r[3]);P.position.set(_.x,.05+(_.y0||0),_.z),t.add(P);for(let A=0;A<9;A++){let U=A*.698+.3;i.ajouter("roseaux",_.x+Math.cos(U)*5,_.y0||0,_.z+Math.sin(U)*5,.8+A%3*.2)}continue}let x=i.ajouter(y,_.x,_.y0||0,_.z,g),M={manege:4,roue:4,fontaine:3,source:3}[m];if(M&&r.push({i:x,cle:m,n:M,x:_.x,z:_.z,r:0}),m==="machine"){let S=0,L=0;c.machine={p:0,places:{},poser(P,D){if(this.places[P])return;let A=[-1.5,-.5,.5,1.5][P]*1.25;this.places[P]=1;let U=i.ajouter(D,0,0,0,1.15);this.suivre.push({j:U,a:A})},suivre:[],animer(P,D,A){let U=Math.atan2(D,A);for(let R of this.suivre)i.placer(R.j,Math.cos(U)*R.a+Math.sin(U)*2.4,.6,-Math.sin(U)*R.a+Math.cos(U)*2.4);this.p>0&&P-L>.12&&(L=P,S^=1,i.changer(x,"machine_"+S))}}}let T=Math.cos(_.rot),b=Math.sin(_.rot);for(let[S,L,P,D,A,U,R]of xu[m]||[]){let F=new ze(A),V=[_.x+S*T+P*b,L+(_.y0||0),_.z-S*b+P*T];s.push({p:new B(...V),r:D,c:new B(F.r,F.g,F.b).multiplyScalar(U*1.5)}),R&&(m==="lampe"||m==="meduse")&&a.push([_.x,(_.y0||0)+(m==="lampe"?3.5:2.8),_.z,R,A])}}for(let _ of n.panneaux||[]){let m=i.ajouter("panneau",_.x,_.y0||0,_.z),d=new Ai(new li({map:Dd(Ne(_.nom),"#7a4a35")}));d.scale.set(1.35,.3375,1),d.renderOrder=3,d.visible=!1,t.add(d),(c.fleches||=[]).push({i:m,t:d,q:_})}for(let _ of n.cables||[])t.add(aa(_.a,_.b,"#e0402f"));let u=[];if(c.planter=(_,m,d,g,y=0,x={})=>{if(i.g.instanceCount>1480)return;let M=Math.floor((x.teinte??Math.random())*3),T=["arbre","corail"].includes(_)?_+M:_;u.push({i:i.ajouter(T,m,l(m,d),d,.001),n:T,e:g,t:Me.uT.value+y})},e){let _=Nt+.5,m=Math.ceil(2*Math.PI*_/(o?3.4:3.02));for(let d=0;d<m;d++){let g=d/m*6.2832;i.ajouter(o?"falaise":"cloture",Math.cos(g)*_,l(Math.cos(g)*_,Math.sin(g)*_),Math.sin(g)*_,1,-g-Math.PI/2)}}a.length&&t.add(ts(a));let f=-1,p=0,v=o?Array.from({length:10},()=>i.ajouter("poisson",0,-9,0)):[];return Object.assign(c,{animer(_,m,d){Me.uT.value=_,c.machine?.animer(_,m,d);for(let{i:g,t:y,q:x}of c.fleches||[]){let M=m-x.x,T=d-x.z,b=Math.hypot(M,T)||1;if(y.visible=b<Math.min(11,Me.uVue.value*.8),b>25)continue;let S=(Math.cos(x.rot)*T+Math.sin(x.rot)*M)/b>=0?1:-1;i.placer(g,x.x,x.y0||0,x.z,S<0),y.position.set(x.x+M/b*.12+T/b*.2*S,2.02+(x.y0||0),x.z+T/b*.12-M/b*.2*S)}for(let g=u.length-1;g>=0;g--){let y=u[g],x=(_-y.t)/1.1;x<0||(i.changer(y.i,y.n,y.e*(x>=1?1:Math.max(.001,1-Math.pow(1-x,3)*Math.cos(x*9)))),x>=1&&u.splice(g,1))}if(!(Math.abs(_-f)<.12)){if(f=_,p++,v.forEach((g,y)=>{let x=y<5?0:1,M=_*.2*(x?-1:1)+x*2+y%5*.11,T=5.5+x*2;i.placer(g,m+Math.cos(M)*T,l(m,d)+1.7+x*.6+Math.sin(y*2.1)*.5,d+Math.sin(M)*T,!x)}),p%2)for(let g of r)Math.hypot(g.x-m,g.z-d)<24&&(g.r=(g.r+1)%g.n,i.changer(g.i,`${g.cle}_${g.r}`));for(let g of s)g.d=Math.hypot(g.p.x-m,g.p.z-d);s.sort((g,y)=>g.d-y.d);for(let g=0;g<8;g++){let y=s[g];if(!y){Me.uLC.value[g].set(0,0,0);continue}Me.uL.value[g].set(y.p.x,y.p.y,y.p.z,y.r),Me.uLC.value[g].copy(y.c).multiplyScalar(Math.max(0,Math.min(1,((s[8]?.d??99)-y.d)/3)))}}},liberer(){t.traverse(_=>{_.geometry&&_.geometry!==ra&&_.geometry.dispose()})}})}var yg=new je({uniforms:la,vertexShader:"varying vec2 vU; varying vec3 vP; varying float vH; void main(){vU=uv;vH=1.;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:Ld});function Dd(n,e){let t=document.createElement("canvas");t.width=384,t.height=96;let i=t.getContext("2d");i.font="42px Bungee, sans-serif",i.textAlign="center";let r=Math.min(376,i.measureText(n).width+44);i.fillStyle="#fff",i.fillRect(192-r/2,8,r,76),i.fillStyle=e,i.fillRect(192-r/2+6,14,r-12,64),i.fillStyle="#16243b",i.fillRect(192-r/2+6,14,r-12,56),i.fillStyle="#fff",i.fillText(n,192,57,350);let s=new Xi(t);return s.colorSpace=tn,s}var Pr=class{constructor(e){this.g=new gt,this.K=new Au(e.length),e.forEach(t=>this.K.ajouter(t,0,0,0)),this.K.mesh.matrixAutoUpdate=!1,this.K.mesh.matrixWorldAutoUpdate=!1,this.g.add(this.K.mesh),this.w=new B}ou(){return this.K.mesh.matrixWorld.identity(),this.w.setFromMatrixPosition(this.g.matrixWorld)}angle(e){let t=Math.atan2(e.position.x-this.w.x,e.position.z-this.w.z)-this.g.rotation.y;return Math.atan2(Math.sin(t),Math.cos(t))}};function s1(n,e,t){let i=jS(n),r=new Pr([`perso${i}_face_0`,"inst"+t]),{g:s,K:a}=r,o=new Ai(new li({map:Dd(e,n)}));o.scale.set(1.75,.4375,1),o.position.y=2.9,o.renderOrder=8,s.add(o);let c=s.userData={pas:0,cri:0,salut:0,i:t,etiq:o,porte:null,f:!1};return c.instrument=l=>{c.i=l},c.fantome=l=>{c.f=l,a.mesh.material=l?e1:_g},c.porter=l=>{c.porte=l},c.animer=(l,h,u,f)=>{c.cri=Math.max(0,c.cri-l),c.salut=Math.max(0,c.salut-l),u&&(c.pas+=l*(u===2?7:u===3?2.6:4.5));let p=r.ou(),v=s.parent?.scale.x??1,_=r.angle(f),m=Math.abs(_)>.8&&Math.abs(_)<2.35,d=m?"cote":Math.abs(_)<=.8?"dos":"face",g=c.cri>0&&!c.porte?2:c.salut>0?Math.floor(h*6)%2?2:0:u?Math.floor(c.pas)%2:0,y=m?_>0:u&&Math.floor(c.pas/2)%2>0,x=c.f?.25+Math.sin(h*1.8)*.12:u?Math.floor(c.pas)%2*.07:Math.floor(h*3+i)%2*.015;a.changer(0,`perso${i}_${d}_${g}`,v),a.placer(0,p.x,p.y+x,p.z,y);let M=Math.atan2(f.position.x-p.x,f.position.z-p.z),T=!!c.porte,b=c.cri>0&&!T,S=T?m?y?-.45:.45:0:(d==="dos"?1:d==="face"?-1:y?-.35:.35)*.5,L=d==="dos"?-.04:.04,P=b?1.45+Math.sin(h*22)*.05:.5;a.changer(1,T?c.porte:"inst"+c.i,b?1.15*v:T?v:.85*v),a.placer(1,p.x+(Math.cos(M)*S+Math.sin(M)*L)*v,p.y+(x+P)*v,p.z+(-Math.sin(M)*S+Math.cos(M)*L)*v)},s}function a1(n){let e=n==="abysse"?"ctlb":"ctla",t=new Pr([e+"_face_0"]),{g:i,K:r}=t,s=i.userData={pas:0,frappe:0};return s.animer=(a,o,c,l)=>{s.pas+=a*(c?4:1.6),s.frappe=Math.max(0,s.frappe-a);let h=t.ou(),u=t.angle(l),f=Math.abs(u)>.8&&Math.abs(u)<2.35,p=f?"cote":Math.abs(u)<=.8?"dos":"face",v=s.frappe>0?1:Math.floor(s.pas)%2;r.changer(0,`${e}_${p}_${c||s.frappe>0?1:0}`),r.placer(0,h.x,h.y+v*.08,h.z,f?u>0:!1)},i}function o1(n){let e=new Pr([n]),t=Math.random()*9,i=Td();return e.g.add(i),e.g.userData.animer=(r,s)=>{i.visible=!s;let a=e.ou();e.K.placer(0,a.x,a.y+(s?0:.1+Math.floor(r*4+t)%2*.06),a.z)},e.g}function c1(){let n=new Pr(["banquet"]);return n.g.userData.animer=()=>{let e=n.ou();n.K.placer(0,e.x,e.y,e.z)},n.g}function l1(n,e){let t=new Pr(["chaise"]),i=new Ai(new li({map:Dd(n,e)}));return i.scale.set(1.75,.4375,1),i.position.y=2.5,i.renderOrder=8,t.g.add(i),t.g.userData.animer=()=>{let r=t.ou();t.K.placer(0,r.x,r.y,r.z)},t.g}function u1(){let n=new Pr(["bulle"]),e=Math.random()*9;return n.g.userData.animer=t=>{let i=n.ou();n.K.placer(0,i.x,i.y+.35+Math.sin(Math.floor(t*7)/7*1.6+e)*.15,i.z)},n.g}function h1(n,e){let t=new gt,i;return t.userData.tenir=r=>{if(r===i)return;i=r,t.children.forEach(c=>c.geometry.dispose()),t.clear();let s=Po[r],a=new qt(s.w,s.h),o=a.attributes.uv;for(let c=0;c<4;c++)o.setXY(c,s.r[0]+o.getX(c)*s.r[2],s.r[1]+(1-o.getY(c))*s.r[3]);t.add(new st(a,yg))},t.userData.tenir("inst"+e),t.scale.setScalar(.3),t}function f1(n,e){let t=document.createElement("canvas"),i=n[2]*e.width,r=n[3]*e.height,s=t.width=t.height=Math.ceil(Math.max(i,r));return t.getContext("2d").drawImage(e,n[0]*e.width,n[1]*e.height,i,r,(s-i)/2,(s-r)/2,i,r),t.toDataURL()}var Io=n=>/^[om]_/.test(n.t),nr={m_rouage:["o_engrenage","o_manivelle"],m_phare:["o_ampoule","o_bobine"],m_sifflet:["o_tuyau","o_soufflet"],m_chaudiere:["o_charbon","o_briquet"]},wt={o_engrenage:"l'engrenage",o_manivelle:"la manivelle",o_ampoule:"l'ampoule",o_bobine:"la bobine",o_tuyau:"le tuyau",o_soufflet:"le soufflet",o_charbon:"la graine",o_briquet:"l'arrosoir",m_rouage:"le rouage",m_phare:"le phare",m_sifflet:"le sifflet",m_chaudiere:"le jardin",billet:"le billet",echelle:"l'\xE9chelle",corde:"la corde"},Ot=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),tr=(n,e)=>n+Math.random()*(e-n),ua=n=>Object.keys(nr).find(e=>nr[e].every(t=>n.includes(t))),Pu=n=>n.le.replace(/^de la /,"la ").replace(/^du /,"le ").replace(/^des /,"les ").replace(/^de l'/,"l'"),Ud=6.2,bg=3.6;function Iu(n,e,t,i){if(!e||t.mort)return null;let r=n.H(t.x,t.z),s=t.y??r,a=(_,m)=>Ot(_,t)<m&&Math.abs((_.y??n.H(_.x,_.z))-s)<1.7,o=_=>Math.hypot(_[0]-t.x,_[2]-t.z),c=e.objets.find(_=>_.q===t.id),l=Ot(t,n.etabli)<bg,h=Ot(t,n.centre)<Ud;if(c){if(l&&c.t==="billet")return{a:"ranimer",o:c,x:`Partager ton souffle avec ${c.nom}`,tenir:!0};if(l&&c.t.startsWith("o_"))return{a:"etabli",o:c,x:`Poser ${wt[c.t]} sur l'\xE9tabli`};if(h&&c.t.startsWith("m_"))return{a:"inserer",o:c,x:`Installer ${wt[c.t]} dans la machine`};if(c.t==="echelle"){let _=$0(n.H,t);if(_)return{a:"echelle",o:c,q:_,x:_.x}}if(c.t==="corde"){if(!c.anc)return s-r>.5?null:{a:"ancrer",o:c,x:"Attacher la corde ici"};let _=c.anc,m=[t.x,s+2.3,t.z],d=Math.hypot(_[0]-m[0],_[1]-m[1],_[2]-m[2]);return d<4?{a:"detacher",o:c,x:"D\xE9tacher la corde",faible:!0}:d>dd?{a:"non",x:`Corde trop courte : ${Math.round(d)} m sur ${dd}`,faible:!0}:fd(n.H,_,m)?{a:"tendre",o:c,b:m,x:`Tendre la corde (${Math.round(d)} m)`}:{a:"non",x:"La corde toucherait le sol. Prends de la hauteur.",faible:!0}}return{a:"lacher",o:c,x:`L\xE2cher ${c.t==="billet"?`le billet de ${c.nom}`:wt[c.t]}`,faible:!0}}if(l&&ua(e.etabli))return{a:"assembler",x:`Assembler ${wt[ua(e.etabli)]}`,tenir:!0};if(h&&i==="machine"&&e.faits.length===e.besoin.length)return{a:"demarrer",x:"Tourner la manivelle ensemble",tenir:!0};let u=[...n.cables,...e.struct.filter(_=>_.m==="corde")].find(_=>[_.a,_.b].some(m=>o(m)<1.9&&Math.abs(m[1]-2.3-s)<1.8));if(u)return u.i&&t.bas?{a:"demonter",s:u,x:"Reprendre la corde"}:{a:"accrocher",c:u,x:"S'accrocher au c\xE2ble"};let f=e.objets.filter(_=>!_.q&&a(_,2.4)).sort((_,m)=>Ot(_,t)-Ot(m,t))[0],p=!f&&n.reperes.find(_=>!["machine","etabli"].includes(_.cle)&&!e.reveils.includes(_.cle)&&Math.hypot(_.x-t.x,_.z-t.z)<_.r+3.2);if(p)return{a:"reveiller",l:p,x:`R\xE9veiller ${Pu(p)}`,tenir:!0};let v=!f&&e.struct.find(_=>_.m!=="corde"&&[_.a,_.b].some(m=>o(m)<1.7&&Math.abs(m[1]-s)<1.2));return v?{a:"demonter",s:v,x:"Reprendre l'\xE9chelle",faible:!0}:f?{a:"prendre",o:f,x:`Prendre ${f.t==="billet"?`le billet de ${f.nom}`:wt[f.t]}`}:null}var Ru=class{constructor({p:e,joueurs:t,opts:i,diffuser:r,prive:s,finir:a}){Object.assign(this,{p:e,joueurs:t,opts:i,diffuser:r,prive:s,finir:a});let o=Er(e.graine^20973),c=this.humains();this.s=0,this.n=1;let l=i.mode==="machine"?[0,2,3,3,3,4,4][c.length]:0,h=Object.keys(nr).sort(()=>o()-.5).slice(0,l),u=e.reperes.filter(x=>!["machine","etabli"].includes(x.cle)).sort(()=>o()-.5),f=[],p=(x,M,T,b)=>f.push({i:this.n++,t:x,x:+M.toFixed(2),z:+T.toFixed(2),q:null,...b?{ou:b}:{}}),v=(x,M,T)=>{for(let b=0;b<90;b++){let S=o()*6.28,L=M+o()*(T-M)+b*.03,P=x.x+Math.cos(S)*L,D=x.z+Math.sin(S)*L;if(gi(e,P,D,.6)&&!e.zone(P,D)&&e.cables.every(A=>Math.hypot(A.a[0]-P,A.a[2]-D)>3&&Math.hypot(A.b[0]-P,A.b[2]-D)>3))return[P,D]}return[x.x+M,x.z]},_=e.plateaux.filter(x=>x.rampe===null).sort(()=>o()-.5),m=e.ravins.slice().sort(()=>o()-.5),d=0,g=0,y=0;h.flatMap(x=>nr[x]).map(x=>[o(),x]).sort((x,M)=>x[0]-M[0]).forEach(([,x],M)=>{if(M%3===0&&_[d]){let T=_[d++];for(let b=0;b<40;b++){let S=o()*6.28,L=o()*T.r*.6,P=T.x+Math.cos(S)*L,D=T.z+Math.sin(S)*L;if(gi(e,P,D,.7)&&e.cables.every(A=>Math.hypot(A.a[0]-P,A.a[2]-D)>2.4))return p(x,P,D,"falaise")}return p(x,T.x,T.z,"falaise")}if(M%3===1&&m[g]){let T=m[g++],b=(o()-.5)*T.l*.35,S=-.9*Math.sin(b*.3+T.f);return p(x,T.x+T.c*b-T.s*S,T.z+T.s*b+T.c*S,"ravin")}p(x,...v(u[y++%u.length],u[(y-1)%u.length].r+1.6,u[(y-1)%u.length].r+4.2))});for(let x of["echelle","echelle","corde"])p(x,...v(e.etabli,4.2,6.5));for(let x of e.ravins)if(x.chemin){let[M,T]=x.chemin,b=Math.hypot(T.x-M.x,T.z-M.z),S=-7.5;p("echelle",...v({x:x.x+(T.x-M.x)/b*S,z:x.z+(T.z-M.z)/b*S},.2,2))}if(p("corde",...v(u[y%u.length],u[y%u.length].r+2,u[y%u.length].r+4)),p("corde",...v(u[(y+1)%u.length],u[(y+1)%u.length].r+2,u[(y+1)%u.length].r+4)),this.S={objets:f,struct:[],etabli:[],faits:[],reveils:[],besoin:h,bocaux:[],bulles:ta(e,26,119,12,Nt-6).map(([x,M])=>({x,z:M,la:!0,t:0}))},this.trav={e:0,m:0},this.envoi={},this.voix=[],this.proch={voleur:tr(30,50),oreilles:tr(35,55),bernard:tr(14,22),coup:0},i.controleur){let x=e.reperes.slice(1).sort((b,S)=>Math.min(...t.map(L=>Ot(L,S)))-Math.min(...t.map(L=>Ot(L,b))))[0],[M,T]=this.libre(x.x,x.z,x.r+2);this.c={x:M,z:T,cap:0,e:0,t:0,dort:60,but:null}}i.traitre&&c.length>=3&&(this.traitre=c[Math.floor(Math.random()*c.length)],s(this.traitre.id,{t:"role"})),this.publier()}humains(){return this.joueurs.filter(e=>!e.bot&&!e.bernard&&!e.parti)}vivants(){return this.humains().filter(e=>!e.mort)}libre(e,t,i){for(let r=0;r<80;r++){let s=Math.random()*6.28,a=i+r*.08,o=e+Math.cos(s)*a,c=t+Math.sin(s)*a;if(gi(this.p,o,c,.8))return[o,c]}return[e,t+i]}publier(){let{objets:e,struct:t,etabli:i,faits:r,reveils:s,besoin:a,bocaux:o,bulles:c}=this.S;this.diffuser({t:"objets",S:{objets:e,struct:t,etabli:i,faits:r,reveils:s,besoin:a,bocaux:o.map(({son:l,...h})=>h),bulles:c.map(l=>l.la?[+l.x.toFixed(1),+l.z.toFixed(1)]:null)}})}bruit(e,t,i,r){let s=this.c;if(!s||s.dort>0||r&&(r.silence||0)>this.s)return;r&&(r.bruyant=this.s,i>=8&&Object.assign(r,{bx:e,bz:t,bt:this.s}));let a=Math.hypot(e-s.x,t-s.z);if(a>i||s.e===1&&a>Math.hypot(s.but.x-s.x,s.but.z-s.z)*1.4+2)return;let o=a*.1,c=Math.random()*6.28;s.but={x:e+Math.cos(c)*o,z:t+Math.sin(c)*o},s.e=1,s.t=this.s+18}bond(e){e.mort||this.bruit(e.x,e.z,8,e)}cri(e,t){e.mort||this.bruit(e.x,e.z,24,e)}agir(e,t){if(!t){e.tient=null;return}let i=this.S,r=Iu(this.p,i,e,this.opts.mode);if(!r)return;let s=r.o;if(r.a==="prendre"&&(s.q=e.id,e.porte=s.t,this.diffuser({t:"geste",id:e.id,g:"prendre",o:s.t})),r.a==="lacher"&&this.poser(e),r.a==="echelle"&&(i.objets=i.objets.filter(a=>a!==s),e.porte=null,i.struct.push({i:this.n++,m:r.q.m,a:r.q.a.map(a=>+a.toFixed(2)),b:r.q.b.map(a=>+a.toFixed(2))}),this.diffuser({t:"geste",id:e.id,g:"pose",o:"echelle"}),this.bruit(e.x,e.z,10,e)),r.a==="ancrer"&&(s.anc=[e.x,(e.y??this.p.H(e.x,e.z))+2.3,e.z].map(a=>+a.toFixed(2)),this.diffuser({t:"geste",id:e.id,g:"pose",o:"corde"})),r.a==="detacher"&&delete s.anc,r.a==="tendre"&&(i.objets=i.objets.filter(a=>a!==s),e.porte=null,i.struct.push({i:this.n++,m:"corde",a:s.anc,b:r.b.map(a=>+a.toFixed(2))}),this.diffuser({t:"geste",id:e.id,g:"pose",o:"corde"})),r.a==="demonter"){i.struct=i.struct.filter(o=>o!==r.s);let a=r.s.m==="corde"?"corde":"echelle";i.objets.push({i:this.n++,t:a,x:e.x,z:e.z,q:e.id}),e.porte=a,this.diffuser({t:"geste",id:e.id,g:"prendre",o:a})}r.a==="etabli"&&(i.objets=i.objets.filter(a=>a!==s),i.etabli.push(s.t),e.porte=null,e.rapport=(e.rapport||0)+1,this.diffuser({t:"geste",id:e.id,g:"etabli",o:s.t}),ua(i.etabli)&&(e.tient="e")),r.a==="inserer"&&(i.objets=i.objets.filter(a=>a!==s),i.faits.push(s.t),e.porte=null,e.rapport=(e.rapport||0)+1,this.diffuser({t:"geste",id:e.id,g:"inserer",o:s.t})),(r.a==="assembler"||r.a==="ranimer")&&(e.tient="e"),r.a==="demarrer"&&(e.tient="m"),r.a==="reveiller"&&(e.tient="r",e.lieu=r.l.cle),this.publier()}poser(e){let t=this.S.objets.find(i=>i.q===e.id);e.porte=null,t&&(t.q=null,delete t.anc,delete t.ou,t.x=+(e.x-Math.sin(e.cap)*.9).toFixed(2),t.z=+(e.z-Math.cos(e.cap)*.9).toFixed(2),(!gi(this.p,t.x,t.z,.2)||Math.abs(this.p.H(t.x,t.z)-this.p.H(e.x,e.z))>.8)&&([t.x,t.z]=[+e.x.toFixed(2),+e.z.toFixed(2)]))}parti(e){this.poser(e),this.S.objets=this.S.objets.filter(t=>!(t.t==="billet"&&t.de===e.id)),this.publier()}tuer(e){this.poser(e),e.mort=!0,e.tient=null,e.morts=(e.morts||0)+1,this.S.objets.push({i:this.n++,t:"billet",x:+e.x.toFixed(2),z:+e.z.toFixed(2),q:null,de:e.id,nom:e.nom}),this.diffuser({t:"mort",id:e.id}),this.publier()}bocal(e,t){e.mort||!(e.bocaux??=1)||(e.bocaux--,this.S.bocaux.push({i:this.n++,x:+e.x.toFixed(2),z:+e.z.toFixed(2),q:e.id,a:e.i,son:t,depuis:this.s}),this.publier())}ouvrir(e){this.S.bocaux=this.S.bocaux.filter(t=>t!==e),this.diffuser({t:"ouvre",x:e.x,z:e.z,son:e.son,a:e.a,q:e.q}),this.bruit(e.x,e.z,40),this.publier()}ouvrirLeMien(e){let t=this.S.bocaux.find(i=>i.q===e.id);t&&this.ouvrir(t)}faux(e){if(e!==this.traitre||e.mort||this.s<(e.faux||0))return;e.faux=this.s+6;let t=this.vivants().filter(r=>r!==e),i=t[Math.floor(Math.random()*t.length)];i&&(this.diffuser({t:"cri",id:i.id,de:[+e.x.toFixed(1),+e.z.toFixed(1)]}),this.bruit(e.x,e.z,34))}tic(e){this.s+=e;let t=this.s,i=this.S,r=this.humains(),s=this.vivants(),a=s.filter(d=>d!==this.traitre);for(let d of s)d.bouge===2?this.bruit(d.x,d.z,10,d):d.bouge===1&&this.bruit(d.x,d.z,3,d),d.parle&&this.bruit(d.x,d.z,8,d);let o=s.filter(d=>d.tient==="e"&&Ot(d,this.p.etabli)<bg),c=o.map(d=>i.objets.find(g=>g.q===d.id&&g.t==="billet")).find(Boolean),l=ua(i.etabli);if(o.length&&(c||l)){if(this.trav.e+=e/(c?4:5)*(1+.6*(o.length-1)+.3*this.joueurs.filter(d=>d.bot&&d.suit&&Ot(d,this.p.etabli)<7).length),t>this.proch.coup){this.proch.coup=t+.62,this.diffuser({t:"coup"});for(let d of o)this.bruit(this.p.etabli.x,this.p.etabli.z,18,d)}if(this.trav.e>=1){if(this.trav.e=0,c){let d=this.joueurs.find(y=>y.id===c.de),g=this.joueurs.find(y=>y.id===c.q);i.objets=i.objets.filter(y=>y!==c),g.porte=null,d&&(d.mort=!1,d.troue=!1,d.grace=t+8,this.diffuser({t:"ranime",id:d.id,par:g.id}))}else i.etabli=i.etabli.filter(d=>!nr[l].includes(d)),i.objets.push({i:this.n++,t:l,x:o[0].x,z:o[0].z,q:o[0].id}),o[0].porte=l,this.diffuser({t:"geste",id:o[0].id,g:"assemble",o:l});o.forEach(d=>{d.tient=null}),this.publier()}}else this.trav.e=Math.max(0,this.trav.e-e*.25);for(let d of s){if(d.tient!=="r"){d.souffle=0;continue}let g=this.p.reperes.find(y=>y.cle===d.lieu);if(!g||i.reveils.includes(g.cle)||Ot(d,g)>g.r+4){d.tient=null;continue}if(d.souffle=(d.souffle||0)+e/2,d.souffle>=1){d.tient=null,d.souffle=0,i.reveils.push(g.cle);let y=i.objets.filter(x=>!x.q&&Io(x)&&!x.vu).sort((x,M)=>Ot(x,g)-Ot(M,g))[0];y&&(y.vu=!0),this.diffuser({t:"reveil",id:d.id,cle:g.cle,i:y?.i??null}),this.publier()}}let h=s.filter(d=>d.tient==="m"&&Ot(d,this.p.centre)<Ud),u=this.joueurs.filter(d=>d.bot&&d.suit&&Ot(d,this.p.centre)<Ud+3),f=Math.max(1,s.length-(this.traitre?1:0)),p=h.length>=f&&h.length+u.length>=Math.min(2,s.length+this.joueurs.filter(d=>d.bot).length);if(h.length&&p){if(this.trav.m+=e/6,t>this.proch.coup&&(this.proch.coup=t+.8,this.diffuser({t:"coup",m:1}),this.bruit(0,0,30)),this.trav.m>=1)return this.finir({})}else this.trav.m=Math.max(0,this.trav.m-e*.3);let v=[Math.round(this.trav.e*40)/40,Math.round(this.trav.m*40)/40,h.length+u.length,Math.max(f,Math.min(2,s.length+this.joueurs.filter(d=>d.bot).length))],_=v.join();_!==this.envoi.t&&(this.envoi.t=_,this.diffuser({t:"travail",v})),i.bulles.forEach((d,g)=>{if(!d.la){if(t>d.t){let[b,S]=ta(this.p,1,Math.floor(Math.random()*1e9),8,Nt-6)[0];Object.assign(d,{x:b,z:S,la:!0}),this.publier()}return}let y=s.find(b=>Ot(b,d)<1.4&&Math.abs((b.y??0)-this.p.H(d.x,d.z))<2);if(!y)return;d.la=!1,d.t=t+28;let x=["eclaircie","eclaircie","eclaircie","ressort","ressort","silence","oreilles"][Math.floor(Math.random()*7)];y.troue&&Math.random()<.6&&(x="souffle"),x==="souffle"&&(y.troue=!1),x==="silence"&&(y.silence=t+15);let M=this.joueurs.filter(b=>b!==y&&!b.mort&&!b.parti&&!b.bernard),T=M[Math.floor(Math.random()*M.length)];this.diffuser({t:"bulle",id:y.id,e:x,a:T?.id,b:y.bocaux??1,i:i.objets.filter(b=>!b.q&&Io(b)).sort((b,S)=>Ot(b,y)-Ot(S,y))[0]?.i}),this.publier()});for(let d of[...i.bocaux])t>d.depuis+1.5&&s.some(g=>g.id!==d.q&&Ot(g,d)<3)&&this.ouvrir(d);if(this.opts.variante==="oreilles"&&t>this.proch.oreilles){this.proch.oreilles=t+tr(50,75);let d=this.joueurs.filter(y=>!y.mort&&!y.parti&&!y.bernard),g=1+Math.floor(Math.random()*(d.length-1));d.length>1&&this.diffuser({t:"oreilles",a:Object.fromEntries(d.map((y,x)=>[y.id,d[(x+g)%d.length].id]))})}if(this.voix.length&&t>this.proch.voleur&&s.length){this.proch.voleur=t+tr(35,60);let d=this.voix[Math.floor(Math.random()*this.voix.length)],g=s[Math.floor(Math.random()*s.length)],y=Math.random()*6.28,x=tr(12,20);this.diffuser({t:"echo",x:+(g.x+Math.cos(y)*x).toFixed(1),z:+(g.z+Math.sin(y)*x).toFixed(1),s:d.s})}let m=this.joueurs.find(d=>d.bernard);if(m){if(s.some(d=>Ot(d,m)<15)){let[d,g]=ta(this.p,1,Math.floor(Math.random()*1e9),10)[0];s.every(y=>Math.hypot(y.x-d,y.z-g)>18)&&Object.assign(m,{x:d,z:g,tx:d,tz:g})}t>this.proch.bernard&&(this.proch.bernard=t+tr(26,46),this.diffuser({t:"cri",id:m.id,de:[+m.x.toFixed(1),+m.z.toFixed(1)]}))}if(this.c&&this.rode(e,a),r.length&&!this.humains().some(d=>!d.mort&&d!==this.traitre))return this.finir({perdu:!0})}rode(e,t){let i=this.c,r=this.s;if(i.dort>0){i.dort-=e;return}if(i.e===0&&(!i.but||Math.hypot(i.but.x-i.x,i.but.z-i.z)<1.5||r>i.t)){let a=t[Math.floor(Math.random()*t.length)],o=this.p.reperes[Math.floor(Math.random()*this.p.reperes.length)],c=a&&Math.random()<.25?{x:a.x+tr(-26,26),z:a.z+tr(-26,26)}:o;i.but={x:c.x,z:c.z};let l=Math.hypot(i.but.x,i.but.z);l>Nt-4&&(i.but.x*=(Nt-4)/l,i.but.z*=(Nt-4)/l),i.t=r+40}if(i.e===1&&(Math.hypot(i.but.x-i.x,i.but.z-i.z)<.7||r>i.t)&&(i.e=2,i.t=r+4),i.e===2&&(r>i.t?(i.e=0,i.but=null):i.cap+=Math.sin(r*1.7)*e*1.6),i.e<2&&i.but){let a=i.e===1?2.7:1.2,o=i.but.x-i.x,c=i.but.z-i.z,l=Math.hypot(o,c)||1,h=o/l,u=c/l;for(let d of this.p.obstacles){let g=i.x-d.x,y=i.z-d.z,x=Math.hypot(g,y)||1,M=d.r+.6;if(x<M+.5&&h*g+u*y<0){let T=i.contourne===d?i.sens:i.sens=-y*h+g*u>=0?1:-1;i.contourne=d,h=-y/x*T+g/x*.15,u=g/x*T+y/x*.15,Math.hypot(i.but.x-d.x,i.but.z-d.z)<M+.3&&(i.but.x=i.x,i.but.z=i.z)}}let f=this.p.H,p=(d,g)=>f(i.x+d,i.z+g)-f(i.x,i.z),v=Math.max(.35,a*e);if(p(h*v,u*v)>.2+v*.9){i.e===1&&(i.e=2,i.t=r+4),i.but=null;return}i.x+=h*a*e,i.z+=u*a*e;for(let d of this.p.obstacles){let g=i.x-d.x,y=i.z-d.z,x=Math.hypot(g,y)||1,M=d.r+.5;x<M&&(i.x=d.x+g/x*M,i.z=d.z+y/x*M)}let m=(Math.atan2(-h,-u)-i.cap)%6.2832;m>Math.PI&&(m-=6.2832),m<-Math.PI&&(m+=6.2832),i.cap+=m*Math.min(1,e*5)}let s=t.find(a=>Ot(a,i)<1.25&&Math.abs((a.y??this.p.H(a.x,a.z))-this.p.H(i.x,i.z))<2.2&&(a.grace||0)<r&&(a.silence||0)<r&&(r-(a.bruyant??-9)<.6||i.e===1&&r-(a.bt??-99)<14&&Math.hypot(a.x-a.bx,a.z-a.bz)<1.5||a.bouge===3&&Ot(a,i)<.9));s&&(s.y??0)-this.p.H(i.x,i.z)>.45?i.e!==2&&(i.e=2,i.but=null,i.t=r+4):s&&(i.e=2,i.but=null,i.t=r+4,s.troue?this.tuer(s):(s.troue=!0,s.grace=r+12,i.dort=9,this.diffuser({t:"troue",id:s.id})))}};var Y=n=>document.querySelector(n),Wn=n=>[...document.querySelectorAll(n)],sr=new URLSearchParams(location.search),Oi=["#e4472f","#2e6fd0","#f0b429","#2c9a68","#9450b8","#ee7fa8"],Dg={brouillard:13,puree:6,noir:6},Vd=3.2,qd=6,At={lire(n,e){try{return localStorage.getItem("tesou_"+n)??e}catch{return e}},ecrire(n,e){try{localStorage.setItem("tesou_"+n,e)}catch{}}},ct=n=>String(n).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),ns=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`,Ut=matchMedia("(pointer: coarse)").matches,pa=sr.get("decor")||At.lire("decor",Ut?"papier":"blender"),Jt=pa==="papier"?Nd:wu;document.body.classList.toggle("tactile",Ut);document.body.dataset.decor=pa;var Zt,zt=!1,ni="",Xe="",Vn=null,as=new Map,lt=[],He={mode:"machine",monde:"foire",vue:"brouillard",controleur:!0,variante:"aucune",voleur:!1,traitre:!1,merle:!1,aide:!1},$=null,ga={},ha=null,C={x:0,z:0,cap:0,tang:0,course:!1,discret:!1,bouge:!1,mort:!1,traitre:!1,porte:null,bocaux:1,y:0,vy:0,rail:null,ressort:0},Uu=-9e9,Mg=0,Do=+At.lire("sens",1),Ng="tesou-v6-";function Ug(n){let e=sr.get("serveur"),t=e?{host:e.split(":")[0],port:+e.split(":")[1],path:"/",secure:!1}:{};return n?new xo(n,t):new xo(t)}var Fg=n=>new Promise((e,t)=>{n.once("open",e),n.once("error",t)});function $d(n){for(let e of as.values())e.open&&e.send(n)}function In(n){$d(n),Bu(n)}function bn(n){zt?zg(Xe,n):Vn?.open&&Vn.send(n)}async function d1(){for(let n=0;n<4;n++){ni=Array.from({length:4},()=>"ABCDEFGHJKLMNPRSTUVWXYZ"[Math.floor(Math.random()*23)]).join(""),Zt=Ug(Ng+ni);try{Xe=await Fg(Zt);break}catch(e){if(Zt.destroy(),e.type!=="unavailable-id"||n===3)throw e}}zt=!0,Og(),Zt.on("connection",n=>{let e=()=>{if(!as.delete(n.peer))return;let t=lt.find(i=>i.id===n.peer);if(lt=lt.filter(i=>i.id!==n.peer),delete ga[n.peer],$){let i=$.joueurs.find(r=>r.id===n.peer);i&&(In({t:"parti",id:n.peer}),$?.regles?.parti(i))}else t&&In({t:"avis",x:`${t.nom} est parti`});Fi()};n.vu=performance.now()+15e3,n.fin=e,n.on("data",t=>{n.vu=performance.now(),zg(n.peer,t)}),n.on("close",e),n.on("error",e),n.on("open",()=>{lt.length>=qd?(n.send({t:"plein"}),setTimeout(()=>n.close(),300)):as.set(n.peer,n)})}),Xd(Xe,sp()),Fi()}async function p1(n){ni=n.toUpperCase(),Zt=Ug(),Xe=await Fg(Zt),zt=!1,Og(),await new Promise((e,t)=>{Vn=Zt.connect(Ng+ni,{reliable:!0});let i=setTimeout(()=>t(new Error("delai")),25e3);Vn.on("open",()=>{clearTimeout(i),Vn.send({t:"salut",nom:sp()}),e()}),Vn.on("data",Bu),Vn.on("close",()=>{Vn&&(op(),us("L'h\xF4te est parti, la partie s'arr\xEAte."))}),Zt.on("error",r=>{clearTimeout(i),t(r)})})}function Og(){Zt.on("call",n=>{n.answer(),n.on("stream",e=>x1(n.peer,e)),n.on("close",()=>Jd(n.peer))}),Zt.on("disconnected",()=>{Zt.destroyed||setTimeout(()=>{try{Zt.reconnect()}catch{}},1500)}),Zt.on("error",n=>console.warn("r\xE9seau",n.type))}var fa=(n,e)=>Array.from({length:6},(t,i)=>i).find(t=>!e.some(i=>i[n]===t));function Xd(n,e){lt.some(t=>t.id===n)||lt.push({id:n,nom:String(e).slice(0,14)||"Anonyme",c:fa("c",lt),i:fa("i",lt),pret:!1,micro:!1,tel:!1})}function Fi(){In({t:"salon",salon:lt,opts:He,enJeu:$&&!$.finie?{s:(performance.now()-$.debut)/1e3,n:$.joueurs.length}:null})}function zg(n,e){let t=lt.find(s=>s.id===n);if(e.t==="salut"&&(Xd(n,e.nom),In({t:"avis",x:`${lt.at(-1).nom} est arriv\xE9`}),Fi()),e.t==="pong"){ga[n]=Math.max(1,Math.round(performance.now()-e.n));return}if(e.t==="instr"&&t){let s=lt.find(a=>a.i===e.i);s&&s!==t&&(s.i=t.i),t.i=e.i,Fi()}if(e.t==="etatJ"&&t){for(let s of["pret","micro","tel"])s in e&&(t[s]=!!e[s]);Fi()}if(!$||$.finie)return;let i=$.joueurs.find(s=>s.id===n);if(!i)return;e.t==="p"&&n!==Xe&&Object.assign(i,{tx:+e.x,tz:+e.z,tcap:+e.c,bouge:e.b,parle:!!e.v,y:+e.y||0,bas:!!e.d}),e.t==="bond"&&$.regles.bond(i);let r=$.regles;if(e.t==="agir"&&r.agir(i,!!e.d),e.t==="faux"&&r.faux(i),e.t==="ouvrir"&&r.ouvrirLeMien(i),e.t==="bocal"&&r.bocal(i,typeof e.s=="string"&&e.s.length<8e4?e.s:null),e.t==="voix"&&He.voleur&&typeof e.s=="string"&&e.s.length<6e4&&(r.voix.push({id:n,s:e.s}),r.voix.length>18&&r.voix.shift()),e.t==="mot"&&In({t:"mot",id:n,k:e.k|0,l:e.l}),e.t==="cri"){In({t:"cri",id:n});let s=performance.now();if(i.mort)return;r.cri(i,zu(Ou($)).find(o=>o.includes(i))?.length??1);let a=$.joueurs.filter(o=>o.bot&&!o.suit&&s-(o.rep||-9e9)>3e3).sort((o,c)=>Math.hypot(o.x-i.x,o.z-i.z)-Math.hypot(c.x-i.x,c.z-i.z))[0];if(a&&(a.rep=s,setTimeout(()=>$&&!a.suit&&In({t:"cri",id:a.id}),1100+Math.random()*900)),He.merle&&Math.random()<.4){let o=Math.random()*6.28,c=14+Math.random()*14;setTimeout(()=>$&&In({t:"merle",i:i.i,x:i.x+Math.cos(o)*c,z:i.z+Math.sin(o)*c}),2200+Math.random()*2500)}}}function Bg(){let n=lt.map(t=>({...t}));n.length===1&&["Gis\xE8le","Momo","P\xE9pito"].forEach((t,i)=>n.push({id:"bot"+i,nom:t,c:fa("c",n),i:fa("i",n),bot:!0}));let e={...He};e.variante==="hasard"&&(e.variante=["aucune","oreilles","bernard","retard"][Math.floor(Math.random()*4)]),e.variante==="bernard"&&(n.length>=qd?e.variante="retard":n.splice(1+Math.floor(Math.random()*n.length),0,{id:"b"+Math.random().toString(36).slice(2,9),nom:"Bernard",c:fa("c",n),i:fa("i",n),bernard:!0})),lt.forEach(t=>{t.pret=!1}),In({t:"go",graine:+sr.get("graine")||Math.floor(Math.random()*1e9),joueurs:n,opts:e,variante:He.variante})}var m1=0;function g1(){if(!$||$.finie)return;if(!zt){bn({t:"p",x:+C.x.toFixed(2),z:+C.z.toFixed(2),c:+C.cap.toFixed(2),b:Hg(),v:Gd(),y:+C.y.toFixed(2),d:C.discret&&!C.mort?1:0});return}let n=$,e=n.regles,t=n.joueurs.filter(o=>!o.parti),i=Ou(n),r=(performance.now()-n.debut)/1e3,s=n.joueurs.find(o=>o.id===Xe);if(s.parle=Gd(),e.tic(Math.min(.25,(performance.now()-(n.avant??performance.now()-80))/1e3)),n.avant=performance.now(),$!==n)return;let a=e.c;$d({t:"etat",e:t.map(o=>[n.joueurs.indexOf(o),+o.x.toFixed(2),+o.z.toFixed(2),+o.cap.toFixed(2),o.bouge|0,+(o.y||0).toFixed(2),o.bas?1:0]),c:a&&[+a.x.toFixed(2),+a.z.toFixed(2),+a.cap.toFixed(2),a.dort>0?3:a.e]}),a&&(n.ctl.but=[a.x,a.z,a.cap,a.dort>0?3:a.e]),++m1%5===0&&(t.forEach(o=>!o.bernard&&n.traces[n.joueurs.indexOf(o)].push([+r.toFixed(1),+o.x.toFixed(1),+o.z.toFixed(1)])),a&&n.traceC.push([+r.toFixed(1),+a.x.toFixed(1),+a.z.toFixed(1)]));for(let o of i)if(o.bot&&!o.suit){let c=i.find(l=>(!l.bot||l.suit)&&Math.hypot(l.x-o.x,l.z-o.z)<Vd);c?o.suit=c.id:performance.now()>(o.pro||=performance.now()+15e3+n.joueurs.indexOf(o)*16e3)&&(o.pro=performance.now()+5e4+Math.random()*15e3,o.rep=performance.now(),In({t:"cri",id:o.id}))}for(let o=0;o<i.length;o++)for(let c=o+1;c<i.length;c++){let l=i[o],h=i[c],u=Math.hypot(l.x-h.x,l.z-h.z),f=l.id+"|"+h.id;if(u<Vd&&!n.contacts.has(f)){n.contacts.add(f);for(let p of[l,h])p.trouveA??=r;In({t:"contact",a:l.id,b:h.id})}if(!n.contacts.has(f)){let p=n.rates[f]||={d:1e9};u<p.d&&u<9?(p.d=u,p.s=r):u>p.d+8&&p.s!==void 0&&(n.rateListe.push({a:l.nom,b:h.nom,d:+p.d.toFixed(1),s:p.s}),n.rates[f]={d:1e9})}}He.mode!=="machine"&&i.length>1&&r>2&&zu(i).length===1&&kg({})}var Ou=n=>n.joueurs.filter(e=>!e.parti&&!e.mort&&!e.bernard);function kg({perdu:n=!1}){let e=$,t=(performance.now()-e.debut)/1e3;In({t:"gagne",perdu:n,s:t,traces:e.traces,traceC:e.traceC,rates:e.rateListe.sort((i,r)=>i.d-r.d).slice(0,3),cris:e.joueurs.map(i=>i.cris||0),trouve:e.joueurs.map(i=>i.trouveA??null),rapport:e.joueurs.map(i=>i.rapport||0),morts:e.joueurs.map(i=>i.morts||0),traitre:e.regles.traitre?.id??null}),Fi()}var Hg=()=>C.bouge?C.discret?3:C.course?2:1:0,Gd=()=>!!yn&&!xi&&(Fu?.()??0)>.06;function zu(n){let e=[],t=new Set;for(let i of n){if(t.has(i))continue;let r=[i],s=[i];for(t.add(i);s.length;){let a=s.pop();for(let o of n)!t.has(o)&&Math.hypot(o.x-a.x,o.z-a.z)<Vd&&(t.add(o),r.push(o),s.push(o))}e.push(r)}return e}setInterval(g1,80);setInterval(()=>{if(!zt){Vn?.open&&Vn.send({t:"vie"});return}for(let n of[...as.values()])performance.now()-n.vu>12e3&&(n.close(),n.fin());as.size&&($d({t:"ping",n:performance.now()}),In({t:"pings",p:ga}))},2e3);addEventListener("pagehide",()=>Zt?.destroy());var v1=[null,()=>"Je ne bouge plus, viens !",()=>"J'arrive vers toi",()=>"Continue de m'appeler",()=>"Attention, il est l\xE0 !"],Sg={falaise:"Je suis en haut d'une falaise",ravin:"Je suis au fond d'un ravin"};function Vg(){let n=C.mort&&$.S?.objets.find(s=>s.t==="billet"&&s.de===Xe),e=n?n.x:C.x,t=n?n.z:C.z,i=hu($.p,e,t),r=$.p.zone(e,t);return!i&&r?r:i?i.cle:wo($.p,e,t)?"*allee":"*herbe"}var Gg=()=>uu[$.monde].allee,Wg=()=>uu[$.monde].herbe,Tg=n=>Sg[n]?Sg[n]:n==="*allee"?`Je suis sur ${Gg()}`:n==="*herbe"?`Je suis dans ${Wg()}`:`Je suis pr\xE8s ${$.p.reperes.find(e=>e.cle===n)?.le??"de quelque chose"}`,Lo=null;function Bu(n){if(Lo&&!["go","ping","pings","salon","avis"].includes(n.t)&&!$?.regles){Lo.push(n);return}if(n.t==="ping"){Vn?.send({t:"pong",n:n.n});return}if(n.t==="pings"){ga=n.p,rv();return}if(n.t==="plein"){Vn=null,op(),us("Ce salon est complet (6 joueurs).");return}if(n.t==="avis"&&($?ti(ct(n.x)):(lt.length>1||zt)&&us(n.x)),n.t==="salon"&&(lt=n.salon,He=n.opts,ha=n.enJeu,!$&&!Y("#fin.actif")&&xa("salon"),ap(),Xg()),n.t==="go"){Lo=[n],y1(n).catch(t=>console.error(t)).finally(()=>{let t=Lo;Lo=null,t?.slice(1).forEach(Bu)});return}if(!$)return;let e=$.joueurs.find(t=>t.id===n.id);if(n.t==="etat")for(let[t,i,r,s,a,o,c]of n.e){let l=$.joueurs[t];l&&l.id!==Xe&&Object.assign(l,{tx:i,tz:r,tcap:s,bouge:a,y:o,bas:!!c}),n.c&&$.ctl&&($.ctl.but=n.c)}if(n.t==="cri"&&e&&(n.de||(e.cris=(e.cris||0)+1),M1(e,n.de)),S1(n,e),n.t==="mot"&&e){let t=n.k===0?e.mort?Tg(n.l).replace(/^Je suis/,"Mon billet est"):Tg(n.l)+(e.porte?` avec ${wt[e.porte]??"un objet"}`:""):v1[n.k]?.();t&&(ti(`${vi(e)}<b>${ct(e.nom)}</b> ${ct(t)}`),e.mot=t,e.motA=performance.now(),ss())}if(n.t==="merle"){let t=$.joueurs.find(r=>r.i===n.i);t&&t.id!==Xe&&Lr("cri",`<img src="${Ln["inst"+n.i]}" alt="">`,`${t.nom} t'appelle`);let i=new jn(n.x,4,n.z,{ref:5,pente:.8});iu(),i.jouer(Qn[n.i].cle,{vitesse:1.16}),setTimeout(()=>i.couper(),4e3)}if(n.t==="contact"){let t=$.joueurs.find(s=>s.id===n.a),i=$.joueurs.find(s=>s.id===n.b),r=t?.id===Xe?i:i.id===Xe?t:null;if(!t||!i)return;for(let s of[t,i])s.corps&&(s.corps.userData.salut=2.2);r&&(r.trouve=!0,Dt("retrouve",.4),Ir(`${r.nom}, te voil\xE0 !`,He.mode==="machine"?"":$.joueurs.length>2?"Restez ensemble et cherchez les autres":"")),ti(`${vi(t)}${vi(i)}<b>${ct(t.nom)}</b> et <b>${ct(i.nom)}</b> se sont trouv\xE9s`),ss()}n.t==="parti"&&e&&(e.parti=!0,ti(`<b>${ct(e.nom)}</b> a quitt\xE9 la partie`),e.corps&&it.remove(e.corps),e.src?.couper(),ss()),n.t==="gagne"&&!$.banquet&&(n.perdu?av(n):L1(n))}var yn=null,Fu=null,_i=null,xi=!1,Eg=0,is=new Map,os=new Map;async function qg(){if(yn)yn.getTracks().forEach(n=>n.stop()),yn=Fu=null,_i?.couper(),_i=null,is.forEach(n=>n.close()),is.clear();else try{Zd("play-and-record"),yn=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}}),xi=!1;{let n=tu().createMediaStreamSource(yn);Fu=su(n),_i=sd(n)}Xg()}catch{us("Le navigateur refuse l'acc\xE8s au micro. Le jeu marche sans.")}bn({t:"etatJ",micro:!!yn}),Yd()}function $g(){if(!yn)return qg();xi=!xi,yn.getAudioTracks().forEach(n=>{n.enabled=!xi}),bn({t:"etatJ",micro:!xi}),Yd()}function Yd(){for(let n of Wn(".micro"))n.setAttribute("aria-pressed",!!yn&&!xi),n.querySelector("span").textContent=Ne(yn?xi?"Micro coup\xE9":"Micro ouvert":n.id==="microJeu"?"Activer le micro":"Activer mon micro")}function Xg(){for(let[n,e]of is)lt.some(t=>t.id===n)||(e.close(),is.delete(n));if(yn&&Zt){for(let n of lt)if(n.id!==Xe&&!is.has(n.id)){let e=Zt.call(n.id,yn);e&&is.set(n.id,e)}}}function x1(n,e){Jd(n);let t=new Audio;t.srcObject=e,t.muted=!0,t.play().catch(()=>{});let i=new jn(C.x,1.6,C.z,{ref:2,pente:1.9,gain:1.5,rev:.5}),r=tu().createMediaStreamSource(e);r.connect(i.entree),os.set(n,{s:i,n:r,el:t,niv:su(r)})}function Jd(n){let e=os.get(n);e&&(e.n.disconnect(),e.s.couper(),e.el.srcObject=null,os.delete(n))}function Zd(n){try{navigator.audioSession&&(navigator.audioSession.type=n)}catch{}}var Gn=null,rs=new Map,Yg=!1;function _1(n){let e=n==="abysse",t={manege:"poulpe",roue:"phare",fontaine:"source",lampe:"meduse",tente:"rocher",stand:"corail",arbre:"algues",caisses:"amphores",ballot:"ancre",fleurs:"etoiles"},i=o=>e?t[o]??o:o,r=(o,c,l,h,u,f=.1)=>({type:i(o),x:c,z:l,r:h,rot:u,teinte:f}),s=[{cle:"enseigne",x:0,z:-3.4,r:1.2,rot:0},{cle:i("manege"),x:-13,z:-13,r:5.2,rot:.5},{cle:i("roue"),x:12.5,z:-17,r:2.9,rot:-.35},{cle:i("fontaine"),x:1,z:22,r:2.6,rot:0}],a=[r("lampe",-6.6,-1.2,.25,2.8),r("lampe",6.6,-1.2,.25,.3),r("tente",-10.5,-4,2.75,.9,.5),r("stand",10,-3.6,1.9,-.6,.5),r("arbre",-16,-2,.5,1,.1),r("arbre",16.5,-7,.5,2,.1),r("arbre",5.8,-9.5,.5,2,.9),r("arbre",-6,-10,.5,2,.45),r("caisses",5.2,-2.9,.95,.5),r("ballot",-5.2,-3,1,.4),r("fleurs",-3.4,-2.6,.01,0),r("fleurs",3.6,-2.4,.01,2),r("lampe",2.5,-13,.25,0)];return{monde:n,reperes:s,decors:a,allees:[[s[0],s[3]],[s[0],s[1]],[s[0],s[2]]],centre:s[0],etang:{x:0,z:99,r:1},obstacles:[]}}async function Kd(){if($||!Yg)return;let n=He.monde;Gn?.monde0!==n&&(Jt.charger&&await Jt.charger(n),!($||He.monde!==n)&&(Jg(),Gn=Jt.construire(_1(n),{cloture:!1}),Gn.monde0=n,it.add(Gn.monde),Me.uVue.value=27,document.body.classList.remove("noir"),document.body.dataset.monde=n,jd(),ku()))}function Jg(){Gn&&(it.remove(Gn.monde),Gn.liberer(),Gn=null,rs.forEach(n=>it.remove(n)),rs.clear(),Ke.clearViewOffset())}function jd(){if(!Gn)return;let n=Y("#salon.actif")?lt:[];for(let[e,t]of rs)n.some(i=>i.id===e&&i.c===t.c)||(it.remove(t),rs.delete(e));n.forEach((e,t)=>{let i=rs.get(e.id);i||(i=Jt.bonhomme(Oi[e.c],e.nom,e.i,He.monde==="abysse"),i.c=e.c,i.userData.salut=1.6,i.userData.etiq.scale.multiplyScalar(.8),i.userData.etiq.position.y=2.72,rs.set(e.id,i),it.add(i)),i.i!==void 0&&i.i!==e.i&&(i.userData.cri=.9),i.i=e.i,i.userData.instrument(e.i),e.pret&&!i.pret&&(i.userData.salut=1.6),i.pret=e.pret;let r=n.length;i.position.set((t-(r-1)/2)*1.5,0,-.6+Math.abs(t-(r-1)/2)*.12),i.rotation.y=Math.PI+(t-(r-1)/2)*.1})}function ku(){if(!Gn)return;let n=innerWidth,e=innerHeight,t=Y("#salon.actif"),i=Y(t?"#salon .panneau":"#accueil .billet").getBoundingClientRect(),s=!t&&i.right<n*.62?{x:i.right,y:0,w:n-i.right,h:e}:{x:0,y:t?64:0,w:n,h:Math.max(140,i.top-(t?64:0))},a=Math.max(3,lt.length),o=t?{w:Math.max(a*1.55+.6,5),h:3.3,y:1.45,z:-.6}:{w:9.4,h:6.2,y:3.3,z:-3.4},c=Math.tan(Ke.fov*Math.PI/360),l=Math.max(o.h/(2*c*s.h/e),o.w/(2*c*(n/e)*s.w/n));Ke.position.set(0,t?1.7:2.1,o.z+l),Ke.rotation.set(Math.atan2(o.y-Ke.position.y,l),0,0),Ke.setViewOffset(n,e,n/2-(s.x+s.w/2),e/2-(s.y+s.h/2),n,e),Gn.base={x:0,y:Ke.position.y}}var ii=null;async function y1(n){Y("#regles").open&&Y("#regles").close();let e=n.opts.monde;Jt.charger&&await Jt.charger(e),Qd(),Jg(),He={...n.opts,variante:n.variante};let t=Y0(n.graine,e),i=ta(t,n.joueurs.length),r=Jt.construire(t);it.add(r.monde),rd(e),document.body.dataset.monde=e;let s=n.joueurs.map((o,c)=>({...o,x:i[c][0],z:i[c][1],tx:i[c][0],tz:i[c][1],cap:0,tcap:0,bouge:0,bocaux:1,y:t.H(i[c][0],i[c][1]),ys:t.H(i[c][0],i[c][1])}));$={p:t,w:r,joueurs:s,monde:e,variante:n.opts.variante,debut:performance.now(),contacts:new Set,traces:s.map(()=>[]),traceC:[],rates:{},rateListe:[],fonds:[],S:null,objets:new Map,struct:new Map,bulles:[],trav:[0,0,0,0],ctl:null,oreilles:null,effet:null,petits:new Set};for(let o of s)o.id!==Xe&&(o.bernard||(o.corps=Jt.bonhomme(Oi[o.c],o.nom,o.i,e==="abysse"),it.add(o.corps),o.pieds=new jn(o.x,.1,o.z,{ref:1.2,pente:2,gain:.45,rev:.3})),o.src=new jn(o.x,1.4,o.z,{ref:5,pente:.8}));let a=s.find(o=>o.id===Xe);Object.assign(C,{x:a.x,z:a.z,cap:Er(n.graine+s.indexOf(a))()*6.28,tang:0,mort:!1,traitre:!1,discret:!1,porte:null,bocaux:1,y:a.y,vy:0,rail:null,ressort:0}),Nu=a.y;for(let o of t.reperes)if(o.son){let c=new jn(o.x,o.y,o.z,{ref:3,pente:.9,gain:o.son.gain,portee:o.son.portee});o.son.boucle?c.jouer(o.cle,{boucle:!0}):c.proch=4+Math.random()*o.son.toutes[0],$.fonds.push({s:c,o})}if(He.controleur){let o=$.ctl={g:Jt.controleur(e),but:null,x:999,z:999,cap:0,pas:0,s:new jn(999,1.5,999,{ref:3.5,pente:1.3,rev:.7})};o.g.visible=!1,it.add(o.g)}ii=Jt.main(Oi[a.c],a.i),Ke.add(ii),Ke.clearViewOffset(),Me.uVue.value=Dg[He.vue],document.body.classList.toggle("noir",He.vue==="noir"),document.body.classList.remove("fantome","traitre","discret"),Y("#maVignette").src=Ln["inst"+a.i],cs=!1,xa("jeu"),Y("#journal").innerHTML="",Y("#effet").hidden=!0,Y("#clic").hidden=Ut,Y("#machine").hidden=He.mode!=="machine",Uu=-9e9,zt&&($.regles=new Ru({p:t,joueurs:s,opts:{...He,variante:n.opts.variante},diffuser:In,prive:(o,c)=>o===Xe?Bu(c):as.get(o)?.send(c),finir:kg})),$.orch=ad();for(let o of s)o.bernard||(o.mus=$.orch.partie(o.i,o.id===Xe?null:o.src));Y("#souvenir").classList.remove("la"),(sr.has("conte")||!sr.has("test")&&!At.lire("conte5_"+e,""))&&setTimeout(()=>$?.w===r&&!$.banquet&&P1(),60),G1(),Ir(He.mode==="machine"?"R\xE9parez la Souffleuse":"Retrouvez-vous tous",He.mode==="machine"?"Elle chassera la fum\xE9e. Ses pi\xE8ces sont perdues dedans.":"Appelle, \xE9coute la r\xE9ponse, marche vers le son"),He.controleur&&setTimeout(()=>$?.w===r&&!C.mort&&Ir("Le Contr\xF4leur est r\xE9veill\xE9","La fum\xE9e l'a rendu aveugle : il marche vers le bruit. Ne bouge plus, ou grimpe sur quelque chose."),59e3),document.body.classList.remove("troue")}function Qd(){$&&(it.remove($.w.monde),$.w.liberer(),ii&&Ke.remove(ii),ii=null,bo(+At.lire("amb4",0)),$.joueurs.forEach(n=>{n.corps&&it.remove(n.corps),n.parti||n.src?.couper(),n.pieds?.couper()}),$.fonds.forEach(n=>n.s.couper()),$.objets.forEach(n=>it.remove(n)),$.struct.forEach(n=>it.remove(n)),$.fil&&it.remove($.fil),$.bulles.forEach(n=>n&&it.remove(n)),$.ctl&&(it.remove($.ctl.g),$.ctl.s.couper()),$.petits.forEach(n=>n.couper()),$.orch?.couper(),$.banquet&&(it.remove($.banquet.table),$.banquet.chaise&&it.remove($.banquet.chaise)),document.body.classList.remove("fantome","traitre","discret"),$=null,document.body.classList.remove("conte"))}var b1=n=>n<8?"tout pr\xE8s":n<20?"proche":n<40?"assez loin":"loin";function Pn(n,e,t,i={},r=1.2){let s=$,a=new jn(e,r,t,{ref:4,pente:.9,...i});s.petits.add(a);let o=a.jouer(n,{v:i.v??1,vitesse:i.vitesse??1});setTimeout(()=>{s.petits.delete(a)&&a.couper()},o.buffer.duration/(i.vitesse??1)*1e3+600)}function M1(n,e){let t=$,i=e?e[0]:n.x,r=e?e[1]:n.z;t.variante==="retard"&&n.id!==Xe?setTimeout(()=>$===t&&wg(n,i,r,!0),8e3):wg(n,i,r,!!e)}function wg(n,e,t,i){let r=Qn[n.i].cle,s=Zg(),a=Math.hypot(e-s.x,t-s.z),o=n.id===Xe;if(n.mort&&!o&&!C.mort&&a>12)return;iu(),n.criA=performance.now(),n.mot=null;let c=n.mort?.3:1;o?Dt(r,.28*c):(i?Pn(r,e,t,{ref:5,pente:.8,v:c}):n.src.jouer(r,{v:c}),n.corps&&!i&&(n.corps.userData.cri=1),n.criD=b1(a)),o||Lr("cri",`<img src="${Ln["inst"+n.i]}" alt="">`,`${n.nom} t'appelle`);let l=Y(`[data-ami="${CSS.escape(n.id)}"]`);l&&(l.classList.remove("crie"),l.offsetWidth,l.classList.add("crie")),ss()}function Hu(){if(!$||$.banquet||performance.now()-Uu<1500)return;Uu=performance.now(),bn({t:"cri"});let n=Y("#cri");n.classList.remove("charge"),n.offsetWidth,n.classList.add("charge")}function Zg(){let n=$.oreilles;if(n){if(performance.now()<n.fin){let e=$.joueurs.find(t=>t.id===n.id);if(e&&!e.parti)return e}$.oreilles=null}return C}function ir(n,e,t){$.effet={titre:n,texte:e,fin:performance.now()+t*1e3},Kg()}function Kg(){let n=$?.effet,e=n?Math.ceil((n.fin-performance.now())/1e3):0;Y("#effet").hidden=e<=0,e>0&&(Y("#effet").innerHTML=`<b>${ct(Ne(n.titre))}</b><span>${ct(Ne(n.texte))}</span><i>${e}</i>`)}var Lu=n=>n.id===Xe?"Tu as":`<b>${ct(n.nom)}</b> a`;function S1(n,e){let t=$,i=n.id===Xe,r=t.p.etabli;if(n.t==="objets"&&T1(n.S),n.t==="travail"&&(t.trav=n.v),n.t==="role"&&(C.traitre=!0,document.body.classList.add("traitre"),setTimeout(()=>$===t&&Ir("Tu es le tra\xEEtre","Le Contr\xF4leur te laisse tranquille. Fais composter tous les autres."),4200)),n.t==="geste"&&e&&(n.g==="prendre"?i?Dt("prendre",.3):Pn("prendre",e.x,e.z,{v:.7}):n.g==="pose"?(Pn("poser",e.x,e.z,{ref:4}),ti(`${vi(e)}<span>${Lu(e)} pos\xE9 ${ct(wt[n.o])}</span>`)):n.g==="inserer"?(Pn("installe",0,0,{ref:8}),ti(`${vi(e)}<span>${Lu(e)} install\xE9 ${ct(wt[n.o])}</span>`)):(Pn(n.g==="assemble"?"ranime":"poser",r.x,r.z,{ref:5}),ti(`${vi(e)}<span>${Lu(e)} ${n.g==="assemble"?"assembl\xE9":"rapport\xE9"} ${ct(wt[n.o])}</span>`))),n.t==="reveil"&&e){let s=t.p.reperes.find(h=>h.cle===n.cle),a=t.monde==="abysse",o=t.S.reveils.length+(t.S.reveils.includes(n.cle)?0:1),c=t.p.reperes.length-2;Pn("ranime",s.x,s.z,{ref:7});for(let h=0;h<14;h++){let u=h/14*6.28+Math.random()*.3,f=h%5===4,p=s.r+(f?5.5:1.8+Math.random()*2.4),v=s.x+Math.cos(u)*p,_=s.z+Math.sin(u)*p;(!f||gi(t.p,v,_,1)&&!wo(t.p,v,_,2.5))&&t.w.planter(f?a?"algues":"arbre":a?h%2?"etoiles":"corail":"fleurs",v,_,f?.7:a&&h%2===0?.4:1,h*.12)}let l=t.S.objets.find(h=>h.i===n.i);l&&(t.indice={i:n.i,fin:performance.now()+45e3}),Y("#souvenir").innerHTML=`<b>${ct(Ne(s.nom))}<i>${o}/${c}</i></b><p>${ct(Ne(X0[n.cle]))}</p>${l?`<span>${ct(Ne(i?`Tu aper\xE7ois ${wt[l.t]}. Suis la fl\xE8che.`:`${e.nom} aper\xE7oit ${wt[l.t]}. Suis la fl\xE8che.`))}</span>`:""}`,Y("#souvenir").classList.add("la"),clearTimeout(t.tSouv),t.tSouv=setTimeout(()=>Y("#souvenir").classList.remove("la"),11e3),ti(`${vi(e)}<span>${Lu(e)} r\xE9veill\xE9 ${ct(Pu(s))}</span>`)}if(n.t==="coup"&&Lr("coup",`<img src="${Ln.m_rouage}" alt="">`,n.m?"La Souffleuse d\xE9marre":"On assemble \xE0 l'\xE9tabli"),n.t==="coup"&&(n.m?Pn("manivelle",0,0,{ref:8}):Pn("marteau",r.x,r.z,{ref:6})),n.t==="troue"&&e&&(t.ctl&&(t.ctl.g.userData.frappe=.35),e.troue=!0,i&&(document.body.classList.add("troue"),Dt("pince",.8),Ir("Un souffle en moins","Le Contr\xF4leur a trou\xE9 ton billet. Au deuxi\xE8me trou, tu pars en fum\xE9e. \xC9loigne-toi.")),ti(`${vi(e)}<span>${i?"Ton billet est trou\xE9":`Le billet de <b>${ct(e.nom)}</b> est trou\xE9`}</span>`)),n.t==="mort"&&e&&(e.mort=!0,e.porte=null,e.bocaux??=1,t.ctl&&(t.ctl.g.userData.frappe=.35),i?(C.mort=!0,C.discret=!1,document.body.classList.add("fantome"),Dt("tampon",.8),Ir("Tu pars en fum\xE9e",t.joueurs.filter(s=>!s.bot&&!s.bernard).length>1?"Tu vois plus loin et il t'ignore. Un ami peut porter ton billet \xE0 l'\xE9tabli et partager son souffle.":"")):(Pn("tampon",e.x,e.z,{ref:9}),e.corps?.userData.fantome(!0),Ir(`${e.nom} est parti en fum\xE9e`,"Son billet est par terre. Porte-le \xE0 l'\xE9tabli pour partager ton souffle.")),ti(`${vi(e)}<span>${i?"Tu es parti en fum\xE9e":`<b>${ct(e.nom)}</b> est parti en fum\xE9e`}</span>`),ss()),n.t==="ranime"&&e&&(e.mort=!1,i?(C.mort=!1,C.x=r.x*.8,C.z=r.z*.8,document.body.classList.remove("fantome","troue")):(Object.assign(e,{x:r.x*.8,z:r.z*.8,tx:r.x*.8,tz:r.z*.8}),e.corps?.userData.fantome(!1)),Pn("ranime",r.x,r.z,{ref:8}),Ir(i?"Tu es revenu":`${e.nom} est de retour`,i?"Un ami a partag\xE9 son souffle avec toi":""),ss()),n.t==="bulle"&&e&&(e.bocaux=n.b,Pn("bulle",e.x,e.z,{v:.8}),i)){C.bocaux=n.b,n.e==="souffle"&&(document.body.classList.remove("troue"),ir("Un bol d'air","Ton billet est r\xE9par\xE9",6));let s=t.joueurs.find(a=>a.id===n.a);n.e==="oreilles"&&s&&(t.oreilles={id:s.id,fin:performance.now()+2e4},Dt("oreilles",.3),ir("Oreilles \xE9chang\xE9es",`Tu entends depuis les oreilles de ${s.nom}`,20)),n.e==="bocal"&&ir("Un bocal de plus","Enferme un son dedans, il sortira plus tard",5),n.e==="silence"&&ir("Silence","Le Contr\xF4leur ne t'entend plus",15),n.e==="eclaircie"&&(t.clair=performance.now()+16e3,n.i&&(t.indice={i:n.i,fin:performance.now()+2e4}),ir("\xC9claircie","On voit loin, et une pi\xE8ce se montre",16)),n.e==="ressort"&&(C.ressort=performance.now()+25e3,ir("Grand souffle","Tu sautes deux fois et demie plus haut",25))}if(n.t==="oreilles"){let s=t.joueurs.find(a=>a.id===n.a[Xe]);s&&(t.oreilles={id:s.id,fin:performance.now()+2e4},Dt("oreilles",.3),ir("Oreilles \xE9chang\xE9es",`Tu entends depuis les oreilles de ${s.nom}`,20))}if(n.t==="ouvre"){Lr("bocal",`<img src="${Ln.bocal}" alt="">`,"Un bocal s'ouvre"),Pn("bocalOuvre",n.x,n.z);let s=n.son&&au(n.son);setTimeout(()=>$===t&&Pn(s||Qn[n.a].cle,n.x,n.z,{ref:6,pente:.8,v:1.1}),260)}if(n.t==="echo"){Lr("echo","","Une voix vol\xE9e dans le brouillard");let s=au(n.s);s&&Pn(s,n.x,n.z,{ref:4,pente:.9,vitesse:.94})}}function T1(n){let e=$;e.S=n;let t=new Set,i=e.joueurs.find(a=>a.id===Xe),r=(a,o,c,l,h)=>{t.add(a);let u=e.objets.get(a);return u||(u=h?h():Jt.objet(o),e.objets.set(a,u),it.add(u)),u.position.set(c,u.userData.y0??e.p.H(c,l),l),u};for(let a of e.joueurs){let o=n.objets.find(c=>c.q===a.id);a.porte=o?.t??null,a.corps?.userData.porter(a.porte)}C.porte!==i.porte&&(C.porte=i.porte,ii?.userData.tenir(C.porte??"inst"+i.i));for(let a of n.objets)a.q||(r("o"+a.i,a.t,a.x,a.z).userData.t=a.t);for(let a of n.bocaux)r("b"+a.i,"bocal",a.x,a.z);n.etabli.forEach((a,o)=>{let c=e.p.etabli.rot,l=-.35+o*.5-.1,h=r("e"+a,a,e.p.etabli.x+Math.cos(c)*l+Math.sin(c)*.15,e.p.etabli.z-Math.sin(c)*l+Math.cos(c)*.15);h.userData.pose=!0,h.userData.y0=1.03,h.position.y=1.03});for(let[a,o]of e.objets)t.has(a)||(it.remove(o),e.objets.delete(a));n.faits.forEach((a,o)=>e.w.machine?.poser(o,a));let s=new Set(n.struct.map(a=>a.i));for(let a of n.struct)if(!e.struct.has(a.i)){let o=a.m==="corde"?Jt.corde(a.a,a.b):Jt.echelle(a.a,a.b);e.struct.set(a.i,o),it.add(o)}for(let[a,o]of e.struct)s.has(a)||(it.remove(o),e.struct.delete(a),C.rail&&(C.rail=null));n.bulles.forEach((a,o)=>{let c=e.bulles[o];a?c||(e.bulles[o]=Jt.bulle(),e.bulles[o].position.set(a[0],e.p.H(a[0],a[1]),a[1]),it.add(e.bulles[o])):(c&&it.remove(c),e.bulles[o]=null)}),E1()}function E1(){let n=$?.S;if(!n||He.mode!=="machine")return;let e=i=>n.etabli.includes(i)?"la":n.objets.some(r=>r.t===i&&r.q)?"main":"",t=n.besoin.map(i=>{let r=n.faits.includes(i),s=n.objets.some(a=>a.t===i);return`<div class="${r?"fait":s?"pret":""}" title="${ct(wt[i])}">${r||s?`<img src="${Ln[i]}" alt="${ct(wt[i])}">`:nr[i].map(a=>`<img class="${e(a)}" src="${Ln[a]}" alt="${ct(wt[a])}">`).join("<i>+</i>")}</div>`}).join("");Y("#machine").innerHTML!==t&&(Y("#machine").innerHTML=t)}var w1=["Trouver","Assembler","Installer","D\xE9marrer"];function A1(){let n=$,e=n.S,t=n.p;if(C.mort)return{t:"Tu es parti en fum\xE9e",s:`Un ami doit porter ton billet \xE0 l'\xE9tabli et partager son souffle. ${Ut?"Bouton Message":"Touche 1"} : lui dire o\xF9 il est.`,k:-1};if(He.mode!=="machine"||!e)return{t:"Retrouvez-vous tous",s:Ut?"Appelle, \xE9coute qui r\xE9pond, marche vers le son.":"Touche A pour appeler. \xC9coute qui r\xE9pond, marche vers le son.",k:-1};if(C.traitre)return{t:"Fais tuer les autres",s:"La Compagnie te paie. Attire le Contr\xF4leur vers eux. Si la Souffleuse repart, tu perds.",k:-1};let i=C.porte,r=Ut?"le bouton":"E",s=ua(e.etabli);if(i==="billet")return{t:"Porte le billet \xE0 l'\xE9tabli",s:`Puis maintiens ${r} : tu partages ton souffle, il revient.`,k:-1,v:t.etabli};if(i?.startsWith("m_"))return{t:`Porte ${wt[i]} \xE0 la Souffleuse`,s:`Elle est au centre. Appuie sur ${r} pour l'installer.`,k:2,v:t.centre};let a=n.indice&&performance.now()<n.indice.fin&&e.objets.find(u=>u.i===n.indice.i&&!u.q);if(C.rail?.t==="corde")return{t:"Accroche-toi",s:`${Ut?"Sauter":"Espace"} pour l\xE2cher. D'ici, on voit plus loin.`,k:0};if(i==="echelle")return{t:"Tu portes une \xE9chelle",s:`Face \xE0 un trou ou une falaise, ${r} pour la poser. Tout le monde peut s'en servir.`,k:0};if(i==="corde")return{t:"Tu portes une corde",s:e.objets.find(u=>u.q===Xe)?.anc?`Va de l'autre c\xF4t\xE9, puis ${r} pour la tendre.`:`${r} pour l'attacher en hauteur. Puis tends-la jusqu'en face.`,k:0};if(i)return{t:`Porte ${wt[i]} \xE0 l'\xE9tabli`,s:"C'est l\xE0 qu'on assemble les pi\xE8ces, deux par deux.",k:1,v:t.etabli};if(e.faits.length===e.besoin.length)return{t:"Tous \xE0 la Souffleuse !",s:`Seul, on n'a pas la force. Maintenez ${r} en m\xEAme temps.${n.joueurs.some(u=>u.bot)?" Trouve au moins un ami : appelle.":""}`,k:3,v:t.centre};if(s)return{t:`Assemble ${wt[s]}`,s:`Les deux pi\xE8ces sont sur l'\xE9tabli. Maintiens ${r}.`,k:1,v:t.etabli};let o=e.objets.filter(u=>!u.q&&Io(u)).map(u=>({x:u,d:Math.hypot(u.x-C.x,u.z-C.z)})).sort((u,f)=>u.d-f.d)[0];if(!o)return{t:"Aide tes amis",s:"Ils portent les derni\xE8res pi\xE8ces. Retrouve-les \xE0 l'\xE9tabli.",k:0,v:t.etabli};if(o.x.t.startsWith("m_"))return{t:`Ramasse ${wt[o.x.t]}`,s:"Il faut l'installer sur la Souffleuse.",k:2,v:o.x};if(a){let u=hu(t,a.x,a.z);return{t:`Va chercher ${wt[a.t]}`,s:`La fum\xE9e s'est \xE9cart\xE9e un instant${u?`, pr\xE8s ${u.le}`:""}.`,k:0,v:a}}let c=hu(t,o.x.x,o.x.z),l={falaise:", en haut d'une falaise",ravin:", au fond d'un ravin"}[o.x.ou]??"",h=`${wt[o.x.t]}${l}${c?`, pr\xE8s ${c.le}`:l?`, vers ${Pu(J0(t,o.x.x,o.x.z))}`:""}`;return o.d<30?{t:`${wt[o.x.t][0].toUpperCase()+wt[o.x.t].slice(1)} est tout pr\xE8s`,s:o.x.ou==="falaise"?"En haut de la falaise. \xC9chelle, corde, ou monte sur un ami accroupi.":o.x.ou==="ravin"?"Au fond du ravin. On y descend par les bouts.":"Suis la fl\xE8che. Les pi\xE8ces brillent dans l'herbe.",k:0,v:o.x}:{t:"Trouve une pi\xE8ce de la Souffleuse",s:`La plus proche : ${h}. Suis les panneaux, ou r\xE9veille un lieu.`,k:0,c:o.d<45?["Chaud",2]:o.d<75?["Ti\xE8de",1]:["Froid",0]}}function C1(){let n=A1(),e=(r,s)=>{let a=Y(r);a.textContent!==s&&(a.textContent=s)};e("#titre",Ne(yi(n.t))),e("#sous",Ne(yi(n.s))),Y("#temp").hidden=!n.c,n.c&&(e("#temp",Ne(n.c[0])),Y("#temp").dataset.n=n.c[1]);let t=Y("#etapes");t.hidden=n.k<0,n.k>=0&&t.dataset.k!==String(n.k)&&(t.dataset.k=n.k,t.innerHTML=w1.map((r,s)=>`<li class="${s===n.k?"ici":""}">${s+1}. ${Ne(r)}</li>`).join(""));let i=Y("#fleche");if(i.hidden=!n.v,n.v){let r=n.v.x-C.x,s=n.v.z-C.z,a=Math.cos(C.cap),o=Math.sin(C.cap);i.querySelector("svg").style.transform=`rotate(${Math.atan2(r*a-s*o,-(r*o+s*a))}rad)`,e("#fleche b",`${Math.max(0,Math.round(Math.hypot(r,s)-(n.v.r||0)))} m`)}}var Fd=new Map;function Lr(n,e,t,i){let r=Y("#sons"),s=Fd.get(n);s||(s={li:document.createElement("li")},Fd.set(n,s),r.append(s.li));let a=`${e}<span>${ct(Ne(t))}</span>`;s.h!==a&&(s.h=a,s.li.innerHTML=a),s.li.classList.toggle("rouge",!!i),clearTimeout(s.m),s.m=setTimeout(()=>{s.li.remove(),Fd.delete(n)},3200)}var Ag=n=>{let e=$.ctl?.but;return!!e&&e[3]<3&&n.some(t=>Math.hypot(t.x-e[0],t.z-e[1])<($.chut?30:25))};function jg(){let n=$;if(!n.orch)return;let e=Ou(n),t=n.banquet?[e]:zu(e),i=n.joueurs.find(c=>c.id===Xe),r=t.find(c=>c.includes(i)),s=e.length>1&&t.length===1;for(let c of n.joueurs){if(!c.mus)continue;let l=t.find(u=>u.includes(c)),h=l?.length??0;c.mus.regler(n.banquet?c.bernard||c.parti?0:1:h>1&&!Ag(l)?1:0)}let a=!n.banquet&&r?.length>1&&Ag(r);a&&!n.chut&&Lr("orch",'<i class="rond"></i>',"Chut ! L'orchestre se tait",!0),n.chut=a,n.orch.tambour(n.banquet||!a&&(r?.length??0)>=Math.min(3,e.length)&&r?.length>1?1:0);let o=r?.length??0;o!==n.nOrch&&(o>1&&o>(n.nOrch??0)&&!n.banquet&&Lr("orch",r.map(c=>`<img src="${Ln["inst"+c.i]}" alt="">`).join(""),s?"L'orchestre est au complet":`Vous jouez \xE0 ${o}`),n.nOrch=o)}var R1={foire:["Cette f\xEAte br\xFBlait du charbon, nuit et jour. Un soir, la fum\xE9e n'est plus repartie.","L'air est devenu rare. La Compagnie l'a mis en vente : un billet, deux souffles. Son Contr\xF4leur troue le billet de ceux qui font du bruit.","Au centre, une machine peut chasser la fum\xE9e : la Souffleuse. Elle n'a pas besoin de charbon. Il lui manque des pi\xE8ces, et des bras.","Seul, personne n'a assez de souffle. Retrouve les autres."],abysse:["Cette f\xEAte a tant fum\xE9 que la mer est mont\xE9e. L'eau a tout gard\xE9, m\xEAme les lumi\xE8res.","Ici, l'air est rare. La Compagnie l'a mis en vente : un billet, deux souffles. Son Contr\xF4leur troue le billet de ceux qui font du bruit.","Au centre, une machine peut \xE9claircir l'eau : la Souffleuse. Elle n'a pas besoin de charbon. Il lui manque des pi\xE8ces, et des bras.","Seul, personne n'a assez de souffle. Retrouve les autres."]};function P1(){let n=$,e=R1[n.monde];n.conte={t0:performance.now(),k:-1,l:[0,...n.ctl?[1]:[],...He.mode==="machine"?[2]:[],3].map(t=>[t,e[t]])},document.body.classList.add("conte"),Y("#annonce").classList.remove("la"),Y("#clic").hidden=!0,At.ecrire("conte5_"+n.monde,1)}function ep(){let n=$;!n?.conte||performance.now()-n.conte.t0<500||(n.conte=null,document.body.classList.remove("conte"),Ke.add(ii),Y("#clic").hidden=Ut||document.pointerLockElement===ls)}function Du(n,e,t){for(let i=0;i<24;i++){let r=i*2.4+.7,s=n+Math.cos(r)*t,a=e+Math.sin(r)*t;if(Math.abs($.p.H(s,a)-$.p.H(n,e))<.9&&gi($.p,s,a,.7)&&gi($.p,(s+n)/2,(a+e)/2,.2))return[s,a]}return[n+t,e]}function I1(n,e){let t=$,i=t.conte,r=t.p,s=Math.max(0,n-i.t0)/1e3,a=6.6,o=Math.floor(s/a);if(o>=i.l.length)return i.t0=-1e9,ep();let c=s/a-o,[l,h]=i.l[o],u=(n-t.debut)/1e3,f=r.centre.rot,p=[Math.sin(f),Math.cos(f)];if(o!==i.k){if(i.k=o,Ke.remove(ii),Y("#conteur p").textContent=Ne(h),Y("#conteur").classList.remove("la"),Y("#conteur").offsetWidth,Y("#conteur").classList.add("la"),Me.uVue.value=l===0?10:12,l===1){let g=r.decors.find(b=>["lampe","meduse"].includes(b.type)),[y,x]=Du(g.x,g.z,1.9),[M,T]=Du(y,x,4.6);i.o={x:y,z:x,cx:M,cz:T},t.ctl.g.position.set(y,r.H(y,x),x),t.ctl.g.rotation.y=Math.atan2(-(M-y),-(T-x)),t.ctl.g.visible=!0}if(l===2){let g=t.S?.objets.find(M=>Io(M)&&!M.ou)??t.S?.objets[0]??r.etabli,[y,x]=Du(g.x,g.z,3.1);i.o={x:g.x,z:g.z,cx:y,cz:x}}if(l===3){let g=t.joueurs.find(M=>M.corps)??{x:C.x,z:C.z},[y,x]=Du(g.x,g.z,4.4);i.o={x:g.x,z:g.z,cx:y,cz:x},g.corps&&(g.corps.position.set(g.x,r.H(g.x,g.z),g.z),g.corps.rotation.y=Math.atan2(-(y-g.x),-(x-g.z))+.5,g.corps.visible=!0,g.corps.userData.etiq.material.opacity=0,i.j=g)}}let v=r.H,_=(g,y,x,M,T,b)=>{y+=v(g,x),T+=v(M,b),Ke.position.set(g,y,x),Ke.rotation.set(Math.atan2(T-y,Math.hypot(M-g,b-x)),Math.atan2(-(M-g),-(b-x)),0),Ke.updateMatrixWorld()},m=i.o,d=g=>1-c*g;if(l===0){let g=15-c*3,y=-3+c*5;Me.uVue.value=11+c*7,_(p[0]*g+p[1]*y,2,p[1]*g-p[0]*y,0,3.1,0)}else if(l===1)_(m.x+(m.cx-m.x)*d(.18),1.15,m.z+(m.cz-m.z)*d(.18),m.x,2.2,m.z),c>.55&&!i.troue&&(i.troue=1,t.ctl.g.userData.frappe=.35,Dt("pince",.25)),t.ctl.g.updateMatrixWorld(),t.ctl.g.userData.animer(e,u,0,Ke);else if(l===2){_(m.x+(m.cx-m.x)*d(.25),1.2-c*.2,m.z+(m.cz-m.z)*d(.25),m.x,.45,m.z);for(let g of t.objets.values())g.visible=Math.hypot(g.position.x-m.x,g.position.z-m.z)<10,g.visible&&(g.updateMatrixWorld(),g.userData.animer(u))}else _(m.x+(m.cx-m.x)*(1+c*.5),1.6,m.z+(m.cz-m.z)*(1+c*.5),m.x,1.3,m.z),Me.uVue.value=12-c*5,i.j&&(i.j.corps.updateMatrixWorld(),c>.3&&!i.cri&&(i.cri=1,i.j.corps.userData.cri=1.2,Dt(Qn[i.j.i].cle,.16)),i.j.corps.userData.animer(e,u,0,Ke));t.w.animer(u,Ke.position.x,Ke.position.z),ca()}var yi=n=>($?.monde??He.monde)!=="abysse"?n:n.replace(/en fumée/g,"en bulles").replace("La fum\xE9e s'est \xE9cart\xE9e","L'eau s'est \xE9claircie").replace("dans la fum\xE9e qui s'\xE9carte","dans l'eau qui s'\xE9claircit").replace("La fum\xE9e s'en va","L'eau s'\xE9claircit").replace("Fum\xE9e chass\xE9e en","Eau \xE9claircie en").replace("Elle chassera la fum\xE9e.","Elle \xE9claircira l'eau.").replace("perdues dedans","au fond").replace("\xE9claircit la fum\xE9e","\xE9claircit l'eau").replace("La fum\xE9e l","L'eau trouble l").replace("souffler la fum\xE9e","remuer la vase");function L1(n){let e=$,t=e.p,i=t.centre.rot,r={x:Math.sin(i),z:Math.cos(i)},s={x:r.z,z:-r.x},a=e.joueurs.filter(u=>!u.parti),o=a.length,c=(u,f)=>[r.x*u+s.x*f,r.z*u+s.z*f];e.finie=!0,e.banquet={t0:performance.now(),a:i,pos:c,n:o,m:n},C.mort=!1,document.body.classList.remove("fantome","noir","discret","troue"),Y("#danger").style.opacity=0,e.w.machine.marche=!0,e.w.machine.p=1,Ke.remove(ii),e.objets.forEach(u=>it.remove(u)),e.bulles.forEach(u=>u&&it.remove(u));let l=e.banquet.table=Jt.banquet();if(l.position.set(...(u=>[u[0],0,u[1]])(c(8,0))),C.rail=null,e.struct.forEach((u,f)=>{let p=e.S.struct.find(v=>v.i===f);p&&Math.hypot(p.a[0],p.a[2])<26&&(u.visible=!1)}),l.rotation.y=i,it.add(l),a.forEach((u,f)=>{let[p,v]=c(6.75,(f-(o-1)/2)*1.42);if(!u.corps){if(u.bernard){let m=Jt.chaise(u.nom,Oi[u.c]);m.position.set(p,0,v),m.rotation.y=i,it.add(m),e.banquet.chaise=m;return}u.corps=Jt.bonhomme(Oi[u.c],u.nom,u.i,e.monde==="abysse"),it.add(u.corps)}let _=u.corps.userData;_.fantome(!!u.mort),_.porter(null),u.corps.visible=!0,u.corps.position.set(p,0,v),u.corps.rotation.y=i+Math.PI,_.etiq.material.opacity=1,_.salut=2.5}),e.ctl){let[u,f]=c(4.6,(o/2+.4)*1.42+.9);e.ctl.g.position.set(u,0,f),e.ctl.g.rotation.y=i+Math.PI-.5,e.ctl.g.visible=!0}let h=e.monde==="abysse";for(let u=0;u<44;u++){let f=u%2?1:-1,p=u%3===0,v=f*(p?8.5+Math.random()*9:6+Math.random()*9),_=p?-4+Math.random()*16:5+Math.random()*10,[m,d]=c(_,v);(!p||gi(t,m,d,1))&&e.w.planter(p?h?u%2?"corail":"algues":"arbre":h?"etoiles":"fleurs",m,d,p?.95:1.1,1.5+u*.13)}e.w.machine.marche=!0,jg(),Y("#titreB").textContent=Ne(He.mode==="machine"?yi("La fum\xE9e s'en va. \xC0 table !"):"Tous r\xE9unis. \xC0 table !"),Y("#sousB").textContent=Ne(e.joueurs.some(u=>u.bernard)?`Vous \xE9tiez ${o-1}. La chaise de Bernard est vide.`:e.ctl?"Le Contr\xF4leur range sa pince. Il n'y a plus d'air \xE0 compter.":"La machine tourne \xE0 la main, et \xE0 plusieurs."),xa("banquet")}function D1(n,e){let t=$,i=t.banquet,r=(n-i.t0)/1e3,s=(n-t.debut)/1e3,a=Math.tan(Ke.fov*Math.PI/360),o=innerWidth/innerHeight,c=Math.max(3.6,i.n*.71+(o<.8?.7:1.9)),l=Math.max(c/(a*o),5.2)+Math.max(0,5-r)*.9,h=Math.sin(r*.18)*.9,[u,f]=i.pos(8+l,h);Jt.aube(t.monde,Math.max(0,Math.min(.9,(r-1.2)/7))),Me.uVue.value+=(Math.max(44,l*2.4)-Me.uVue.value)*(1-Math.exp(-e*.45)),Ke.position.set(u,2.3+l*.07,f),Ke.rotation.set(-.02-.07+(o<.8?.03:.05),i.a+Math.atan2(h,l)*.9,0),Ke.updateMatrixWorld(),t.joueurs.forEach((p,v)=>{if(!p.corps||p.parti)return;let _=p.corps.userData;(r/.9+v*.37)%4<1.6&&(_.cri=Math.max(_.cri,.3)),p.corps.updateMatrixWorld(),_.animer(e,s,0,Ke),p.corps.position.y=.42+Math.abs(Math.sin(r*Math.PI/.9+v))*.09}),i.table.updateMatrixWorld(),i.table.userData.animer?.(s),i.chaise?.updateMatrixWorld(),i.chaise?.userData.animer?.(s),t.ctl&&(t.ctl.g.updateMatrixWorld(),t.ctl.g.userData.animer(e,s,0,Ke),t.ctl.g.rotation.z=Math.sin(r*Math.PI/.9)*.05),t.w.animer(s,u,f),ca()}var cs=!1,Od=0;function va(n){if(!(!$||n===cs||n&&C.rail)){if(n){let e=Iu($.p,$.S,Qg(),He.mode);if(e?.a==="accrocher")return tv(e.c)}cs=n,bn({t:"agir",d:n})}}function N1(){if(!$||$.banquet||C.mort||Od)return;if($.S?.bocaux.some(t=>t.q===Xe))return bn({t:"ouvrir"});if(C.bocaux<1)return ir("Plus de bocal","Marche dans une bulle pour en trouver",4);let n=$,e=t=>{C.bocaux--,Dt("bocalPose",.4),bn({t:"bocal",s:t}),ti("<span>Ton bocal est pos\xE9. Rappuie pour l'ouvrir \xE0 distance.</span>")};if(!_i||xi)return Dt(Qn[n.joueurs.find(t=>t.id===Xe).i].cle,.12),e(null);Od=1,ir("Parle dans le bocal","Ta voix restera dedans",3),setTimeout(()=>{Od=0,$===n&&!C.mort&&_i&&e(_i.prendre(3))},3e3)}function U1(n){if(!He.voleur||!_i||xi||n-Eg<400)return;Eg=n;let e=$;Gd()&&(e.parole=(e.parole||0)+1),e.parole>=3&&n>(e.vole||0)&&(e.parole=0,e.vole=n+2e4,setTimeout(()=>$===e&&_i&&bn({t:"voix",s:_i.prendre(2.5)}),700))}var Qg=()=>({id:Xe,x:C.x,z:C.z,y:C.y,cap:C.cap,mort:C.mort,bas:C.discret});function F1(){let n=C.rail?null:Iu($.p,$.S,Qg(),He.mode),e=Y("#agir"),t=$.trav;if(e.hidden=!n,!n)return;n.a==="reveiller"?C.souf=cs?Math.min(1,(C.souf||0)+.035):0:C.souf=0;let i=n.a==="demarrer"?t[1]:n.a==="reveiller"?C.souf:n.tenir?t[0]:0,r=n.a==="demarrer"&&t[2]<t[3]&&cs?`Il manque des bras : ${t[2]} sur ${t[3]}`:n.x;e.dataset.x!==r&&(e.dataset.x=r,e.querySelector("span").textContent=Ne(r),e.querySelector("kbd").textContent=n.tenir?Ne("Maintiens E"):"E",e.classList.toggle("faible",!!n.faible)),e.style.setProperty("--p",`${i*100}%`)}function tp(n){!$||performance.now()-Mg<1200||(Mg=performance.now(),bn({t:"mot",k:n,l:n===0?Vg():void 0}),Y("#mots").classList.remove("ouvert"))}var Vu=new Set,un=null,rr=null;addEventListener("keydown",n=>{if(n.target.matches("input,select")||(Vu.add(n.code),!$)||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.repeat))return;if($.conte)return ep();n.code==="Space"&&ip(),n.code==="KeyQ"&&Hu(),n.code==="KeyE"&&va(!0),(n.key==="n"||n.key==="N")&&lv(),n.code==="KeyC"&&(C.discret=!C.discret),n.code==="KeyF"&&C.traitre&&bn({t:"faux"}),(n.code==="KeyM"||n.key==="m")&&$g();let e=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(n.code);e>=0&&tp(e)});addEventListener("keyup",n=>{Vu.delete(n.code),n.code==="KeyE"&&va(!1)});addEventListener("blur",()=>{Vu.clear(),va(!1)});for(let[n,e]of[["pointerdown",!0],["pointerup",!1],["pointercancel",!1],["pointerleave",!1]])Y("#agir").addEventListener(n,()=>va(e));Y("#agir").addEventListener("contextmenu",n=>n.preventDefault());Y("#faux").onclick=()=>bn({t:"faux"});var ls=Y("#vue"),np=n=>n.target.closest("#conteur,button,input,label,select,details,dialog,#clic a");Y("#jeu").addEventListener("mousedown",n=>{if(!(!$||Ut||np(n)))if(document.pointerLockElement!==ls)try{ls.requestPointerLock()?.catch?.(()=>{})}catch{}else Hu()});document.addEventListener("pointerlockchange",()=>{Y("#clic").hidden=Ut||document.pointerLockElement===ls});document.addEventListener("mousemove",n=>{document.pointerLockElement===ls&&ev(n.movementX*.0022,n.movementY*.0022)});function ev(n,e){C.cap-=n*Do,C.tang=Math.max(-.9,Math.min(1.1,C.tang-e*Do))}Y("#jeu").addEventListener("touchstart",n=>{if(!np(n)){for(let e of n.changedTouches)if(e.clientX<innerWidth/2&&!un){un={id:e.identifier,x0:e.clientX,y0:e.clientY,x:0,y:0};let t=Y("#manche");t.style.left=e.clientX+"px",t.style.top=e.clientY+"px",t.classList.add("la")}else rr||(rr={id:e.identifier,x:e.clientX,y:e.clientY});n.preventDefault()}},{passive:!1});Y("#jeu").addEventListener("touchmove",n=>{for(let e of n.changedTouches){if(un?.id===e.identifier){let t=e.clientX-un.x0,i=e.clientY-un.y0,r=Math.hypot(t,i),s=Math.min(1,56/(r||1));un.x=t*s/56,un.y=i*s/56,un.fond=r>74,Y("#manche i").style.transform=`translate(${t*s}px,${i*s}px)`}rr?.id===e.identifier&&(ev((e.clientX-rr.x)*.0062,(e.clientY-rr.y)*.004),rr.x=e.clientX,rr.y=e.clientY)}np(n)||n.preventDefault()},{passive:!1});for(let n of["touchend","touchcancel"])Y("#jeu").addEventListener(n,e=>{for(let t of e.changedTouches)un?.id===t.identifier&&(un=null,Y("#manche").classList.remove("la"),Y("#manche i").style.transform=""),rr?.id===t.identifier&&(rr=null)});Y("#cri").onclick=Hu;Y("#ouvrirMots").onclick=()=>Y("#mots").classList.toggle("ouvert");Wn("[data-mot]").forEach(n=>{n.onclick=()=>tp(+n.dataset.mot)});Y("#pause").onclick=()=>{Y("#clic").hidden=!Y("#clic").hidden};Y("#reprendre").onclick=()=>{if(Ut)Y("#clic").hidden=!0;else try{ls.requestPointerLock()?.catch?.(()=>{Y("#clic").hidden=!0})}catch{Y("#clic").hidden=!0}};var zd=1.65,Bd=performance.now(),da=0,Cg=0,Rg=0,kd=0,Hd=0,Nu=0;function ip(){if(!(!$||$.banquet||C.mort)){if(C.rail){C.rail=null,C.vy=3;return}C.y>ma(C.x,C.z)+.04||(C.vy=performance.now()<C.ressort?9.6:5.7,C.y+=.05,performance.now()<C.ressort&&Dt("bulle",.25,!1,.8))}}function ma(n,e){let t=$,i=t.p.H(n,e);if(C.mort)return i;for(let r of t.p.obstacles)if(r.h){let s=r.y0+r.h;s>i&&C.y>=s-.22&&Math.hypot(n-r.x,e-r.z)<r.r+.12&&(i=s)}for(let r of t.S?.struct??[])if(r.m==="pont"){let s=r.b[0]-r.a[0],a=r.b[2]-r.a[2],o=s*s+a*a,c=((n-r.a[0])*s+(e-r.a[2])*a)/o;if(c<-.04||c>1.04||Math.hypot(n-r.a[0]-s*c,e-r.a[2]-a*c)>.62)continue;let l=r.a[1]+(r.b[1]-r.a[1])*Math.max(0,Math.min(1,c))+.1;l>i&&C.y>=l-.6&&(i=l)}for(let r of t.joueurs)if(r.id!==Xe&&r.bas&&!r.mort&&!r.parti){let s=(r.y??0)+1.25;s>i&&C.y>=s-.3&&Math.hypot(n-r.x,e-r.z)<.55&&(i=s)}return i}function O1(n){if(C.rail||C.mort||C.vy!==0)return;let e=$.p.H,t=.3,i=(e(C.x+t,C.z)-e(C.x-t,C.z))/(2*t),r=(e(C.x,C.z+t)-e(C.x,C.z-t))/(2*t),s=Math.hypot(i,r);if(s<1.25||C.y>e(C.x,C.z)+.06)return;let a=2.6*n;C.x-=i/s*a,C.z-=r/s*a,C.y=Math.min(C.y,ma(C.x,C.z)+.02)}function z1(n){if(O1(n),C.rail)return;let e=ma(C.x,C.z);if(C.mort){C.y=e,C.vy=0;return}if(C.vy>0||C.y>e+(C.vy===0?.42:.001)){let t=C.y;if(C.vy-=15*n,C.y+=C.vy*n,C.chute=Math.max(C.chute??-99,t),C.vy<=0&&C.y<=e){let i=(C.chute??e)-e;C.y=e,C.vy=0,C.chute=-99,(!C.discret||i>1.6)&&(Dt(Qr(rp(C.x,C.z)),i>2?.09:.03),bn({t:"bond"})),i>2&&(C.sonne=performance.now()+Math.min(900,i*170))}}else C.y=e,C.vy=0}function tv(n){let e=Math.hypot(n.a[0]-C.x,n.a[2]-C.z)<Math.hypot(n.b[0]-C.x,n.b[2]-C.z),t=e?n.a:n.b,i=e?n.b:n.a;C.rail={t:"corde",a:t,b:i,u:0,l:Math.hypot(t[0]-i[0],t[1]-i[1],t[2]-i[2]),v:2},C.discret=!1,Dt("prendre",.25),B1()}function B1(){cs=!0,va(!1)}function k1(n,e,t,i,r){let s=C.rail,a=[s.b[0]-s.a[0],s.b[1]-s.a[1],s.b[2]-s.a[2]],o=f=>[s.a[0]+a[0]*f,s.a[1]+a[1]*f,s.a[2]+a[2]*f];if(s.t==="corde"){let f=-a[1]/s.l,p=Math.max(3.2,Math.min(15,6.5+f*70));s.v+=(p-s.v)*Math.min(1,n*1.6),s.u+=s.v*n/s.l,C.bouge=!0,C.course=!0,performance.now()>(s.son||0)&&(s.son=performance.now()+240,Dt("zip",.05+s.v*.004,!1,.6+s.v*.06));let v=o(Math.min(1,s.u));if(C.x=v[0],C.z=v[2],C.y=v[1]-2.25,s.u>=1){let _=Math.hypot(a[0],a[2])||1;C.x+=a[0]/_*.6,C.z+=a[2]/_*.6,C.rail=null,C.vy=0,C.y=Math.max(C.y,$.p.H(C.x,C.z))}return}let c=e*r+t*i,l=-e*i+t*r,h=Math.hypot(a[0],a[2])||1,u=(c*a[0]+l*a[2])/h;if(C.bouge=Math.abs(u)>.15,s.u+=u*(C.course?3:2.2)*n/s.l,da+=Math.abs(u)*n*2.4,da>1&&(da=0,Dt("barreau",.07,!1,.9+Math.random()*.2)),s.u>=1)C.x=s.b[0]+a[0]/h*.45,C.z=s.b[2]+a[2]/h*.45,C.y=Math.max(s.b[1],$.p.H(C.x,C.z)),C.rail=null,C.vy=0;else if(s.u<=0)C.x=s.a[0]-a[0]/h*.4,C.z=s.a[2]-a[2]/h*.4,C.y=$.p.H(C.x,C.z),C.rail=null,C.vy=0;else{let f=o(s.u);C.x=f[0],C.z=f[2],C.y=f[1]}}function H1(n,e){for(let t of $.S?.struct??[]){if(t.m!=="mur")continue;let i=t.b[0]-t.a[0],r=t.b[2]-t.a[2],s=Math.hypot(i,r)||1,a=(n*i+e*r)/s,o=Math.hypot(i,t.b[1]-t.a[1],r);if(a>.5&&Math.hypot(t.a[0]-C.x,t.a[2]-C.z)<.95&&Math.abs(t.a[1]-C.y)<.8)return C.rail={t:"mur",a:t.a,b:t.b,u:.01,l:o},!0;if(a<-.5&&Math.hypot(t.b[0]-C.x,t.b[2]-C.z)<.9&&Math.abs(t.b[1]-C.y)<.8)return C.rail={t:"mur",a:t.a,b:t.b,u:.99,l:o},!0}return!1}function V1(n){let e=(...g)=>g.some(y=>Vu.has(y))?1:0,t=e("KeyD")-e("KeyA"),i=e("KeyS","ArrowDown")-e("KeyW","ArrowUp");C.cap+=(e("ArrowLeft")-e("ArrowRight"))*2*n,un&&(t=un.x,i=un.y);let r=Math.hypot(t,i),s=Math.sin(C.cap),a=Math.cos(C.cap);if(C.rail)return C.course=!!e("ShiftLeft","ShiftRight")||!!un?.fond,k1(n,r>1?t/r:t,r>1?i/r:i,s,a);if(C.bouge=r>.15&&!cs,C.course=!!e("ShiftLeft","ShiftRight")||!!un?.fond,C.course&&C.bouge&&(C.discret=!1),un?C.discret=r<.6:Ut&&!C.accroupi&&(C.discret=!1),!C.bouge)return;let o=$.p.etang,c=Math.hypot(C.x-o.x,C.z-o.z)<o.r,l=C.porte==="echelle",h=(C.mort?C.course?8:5.5:C.course?l?5:C.porte?5.6:6.6:C.discret?1.9:4)*(c&&!C.mort?.55:1)*(performance.now()<(C.sonne||0)?.35:1)*(un&&C.discret?1:Math.min(1,r))/r,u=t*a+i*s,f=-t*s+i*a;if(!C.mort&&H1(u/r,f/r))return;let p=$.p.H,v=h*r*n,_=Math.max(1,Math.ceil(v/.14)),m=(g,y)=>{if(C.mort)return!0;let x=Math.hypot(g-C.x,y-C.z),M=ma(g,y);return M-C.y<=(M>p(g,y)+.03?.34:.015+x*1.05)};for(let g=0;g<_;g++){let y=u*h*n/_,x=f*h*n/_;if(m(C.x+y,C.z+x))C.x+=y,C.z+=x;else if(m(C.x+y,C.z))C.x+=y;else if(m(C.x,C.z+x))C.z+=x;else break;if(C.vy===0){let M=ma(C.x,C.z);(M>C.y||C.y-M<.3)&&(C.y=M)}}for(let g of $.p.obstacles){if(C.mort||g.h&&C.y>=g.y0+g.h-.22)continue;let y=C.x-g.x,x=C.z-g.z,M=Math.hypot(y,x),T=g.r+.4;if(M<T&&M>0){let b=g.x+y/M*T,S=g.z+x/M*T;C.x=b,C.z=S,p(b,S)>C.y&&C.vy===0&&(C.y=p(b,S))}}let d=Math.hypot(C.x,C.z);d>Nt-.6&&(C.x*=(Nt-.6)/d,C.z*=(Nt-.6)/d),da+=v,da>1.8&&!C.mort&&(da=0,C.course&&Dt(Qr(rp(C.x,C.z)),.022,!1,.9+Math.random()*.2))}function rp(n,e){let t=$.p.etang;return Math.hypot(n-t.x,e-t.z)<t.r?"eau":$.monde==="abysse"?"sable":wo($.p,n,e)?"gravier":"herbe"}function nv(n){if(requestAnimationFrame(nv),n-Bd<($?15:31))return;let e=n-Bd,t=Math.min(.1,e/1e3);if(Bd=n,!$){if(Gn&&!Y("#fin.actif")){let u=n/1e3;Ke.position.x=Math.sin(u*.25)*.35,Gn.animer(u,0,0),rs.forEach(f=>{f.updateMatrixWorld(),f.userData.animer(t,u,0,Ke)}),ca()}return}if(pa!=="papier"&&Rr==="beau"&&!document.hidden&&!sr.has("test")&&(Hd++,e>36&&kd++,Hd>240&&(kd>150&&(Eu("leger"),At.ecrire("qualite","leger"),ti("Image all\xE9g\xE9e pour rester fluide")),Hd=kd=0)),$.banquet){D1(n,t);return}if($.conte){I1(n,t);return}V1(t),z1(t);let i=(n-$.debut)/1e3,r=$,s=r.joueurs.find(u=>u.id===Xe);Object.assign(s,{x:C.x,z:C.z,cap:C.cap,bouge:Hg(),mort:C.mort,y:C.y,bas:C.discret&&!C.mort});let a=Zg(),o=Dg[He.vue]*(C.mort?2:n<(r.clair||0)?2.8:1)*(C.traitre?1.25:1)*(1+.12*(r.S?.faits.length??0))*(r.S?.reveils.some(u=>{let f=r.p.reperes.find(p=>p.cle===u);return Math.hypot(f.x-C.x,f.z-C.z)<f.r+22})?1.7:1)*(C.rail?.t==="corde"?1.9:1+.16*Math.max(0,Math.min(5,C.y-.6))+.45*Math.max(0,Math.min(1.3,C.y-r.p.H(C.x,C.z))));Me.uVue.value+=(o-Me.uVue.value)*(1-Math.exp(-t*2.5)),r.joueurs.forEach((u,f)=>{if(u.id===Xe||u.parti)return;if(u.bernard){u.x=u.tx,u.z=u.tz,u.src.placer(u.x,u.z);return}if(zt&&u.bot&&u.suit){let g=r.joueurs.find(M=>M.id===u.suit),y=Math.hypot(g.x-u.x,g.z-u.z),x=1.6+f%3*.3;if(u.bouge=y>x+.2?2:0,u.bouge){let M=Math.min(1,t*5.8/y);u.tx=u.x+(g.x-u.x)*M,u.tz=u.z+(g.z-u.z)*M,u.x=u.tx,u.z=u.tz}u.tcap=Math.atan2(-(g.x-u.x),-(g.z-u.z)),u.y=r.p.H(u.x,u.z)}let p=1-Math.exp(-t*12);u.x+=(u.tx-u.x)*p,u.z+=(u.tz-u.z)*p;let v=(u.tcap-u.cap)%6.2832;v>Math.PI&&(v-=6.2832),v<-Math.PI&&(v+=6.2832),u.cap+=v*p;let _=u.corps.userData,m=Math.hypot(u.x-C.x,u.z-C.z),d=Math.hypot(u.x-a.x,u.z-a.z);u.bot&&(u.y=r.p.H(u.x,u.z)),u.ys=(u.ys??u.y)+(u.y-(u.ys??u.y))*Math.min(1,t*14),u.corps.position.set(u.x,u.ys,u.z),u.corps.rotation.y=u.cap,u.corps.visible=m<Me.uVue.value&&m>.75,_.etiq.material.opacity=Math.max(0,Math.min(1,(Me.uVue.value*.7-m)/2)),u.corps.visible&&(u.corps.updateMatrixWorld(),_.animer(t,i,u.bouge,Ke)),u.bouge&&(u.foulee=(u.foulee||0)+t*(u.bouge===2?3.1:1.95),u.foulee>1&&(u.foulee=0,d<6&&u.bouge<3&&!u.mort&&u.pieds.jouer(Qr(rp(u.x,u.z)),{v:u.bouge===2?.5:.28,vitesse:.94+Math.random()*.12}))),Math.abs(u.x-u.src.x)+Math.abs(u.z-u.src.z)>.01&&(u.src.placer(u.x,u.z),u.pieds.placer(u.x,u.z)),os.get(u.id)?.s.placer(u.x,u.z)});for(let u of r.fonds)if(u.s.proch&&i>u.s.proch){let[f,p]=u.o.son.toutes;u.s.proch=i+f+Math.random()*(p-f),u.s.jouer(u.o.cle)}for(let u of r.objets.values()){let f=u.userData,p=Math.hypot(u.position.x-a.x,u.position.z-a.z);u.visible=Math.hypot(u.position.x-C.x,u.position.z-C.z)<Me.uVue.value,u.visible&&f.animer(i,f.pose)}let c=r.S?.objets.find(u=>u.q===Xe);r.fil&&(it.remove(r.fil),r.fil=null),c?.anc&&n-(r.tFil||0)>0&&(r.fil=Jt.corde(c.anc,[C.x-Math.sin(C.cap)*.5,C.y+1.25,C.z-Math.cos(C.cap)*.5]),r.fil.children[0].visible=!1,it.add(r.fil));for(let u of r.bulles)u&&(u.visible=Math.hypot(u.position.x-C.x,u.position.z-C.z)<Me.uVue.value,u.visible&&u.userData.animer(i));let l=r.ctl;if(l?.but){let[u,f,p,v]=l.but,_=l.x>900?1:1-Math.exp(-t*9),m=l.x;l.x+=(u-l.x)*_,l.z+=(f-l.z)*_;let d=(p-l.cap)%6.2832;d>Math.PI&&(d-=6.2832),d<-Math.PI&&(d+=6.2832),l.cap+=d*_;let g=Math.hypot(l.x-C.x,l.z-C.z),y=Math.hypot(l.x-a.x,l.z-a.z);l.ys=(l.ys??0)+(r.p.H(l.x,l.z)-(l.ys??0))*Math.min(1,t*10),l.g.position.set(l.x,l.ys,l.z),l.g.rotation.y=l.cap,l.g.visible=g<Me.uVue.value*1.05,l.g.visible&&(l.g.updateMatrixWorld(),l.g.userData.animer(t,i,v===1?1:0,Ke,v)),l.s.placer(l.x,l.z),v<3&&i>l.pas&&(l.n=(l.n||0)+1,v===2?l.pas=i+.5:(l.pas=i+(v===1?.6:1.1),y<24&&(l.s.jouer(Qr("pasC"),{v:v===1?.5:.34,vitesse:.95+Math.random()*.1}),l.n%2===0&&l.s.jouer("pince",{v:.34,quand:.16}),Lr("ctl",'<i class="rond"></i>',`Contr\xF4leur ${y<8?"tout pr\xE8s":y<16?"proche":"au loin"}`,y<16)))),Y("#danger").style.opacity=!C.mort&&!C.traitre&&v<3?Math.max(0,Math.min(1,(13-g)/9)).toFixed(2):0}r.w.machine&&(r.w.machine.p=r.trav[1]),U1(n),n-(r.act||0)>70&&(r.act=n,F1(),C1()),nu(a.x,1.6,a.z,C.cap),n-Cg>90&&(Cg=n,id(a.x,a.z,C.cap,r.p.obstacles));let h=C.bouge?Math.sin(n*(C.course?.016:.011)):0;if(zd+=((C.discret?1.2:C.mort?2:1.65)-zd)*Math.min(1,t*7),Nu+=(C.y-Nu)*(C.rail||C.vy!==0?1:1-Math.exp(-t*16)),Ke.position.set(C.x,zd+Nu+(C.mort?Math.sin(i*1.4)*.08:h*.035),C.z),Ke.rotation.set(C.tang,C.cap,0),He.vue!=="noir"){let u=Math.max(0,1-(n-Uu)/900),f=innerWidth<innerHeight?.06:Ut?.24:.46;ii.position.set(f-u*.14,-.4+u*.14+Math.abs(h)*.012+Math.sin(i*1.5)*.004,-.72),ii.rotation.set(u*.5+Math.sin(n*.03)*u*.1,.25,0),ii.visible=!C.mort,r.w.animer(i,C.x,C.z),ca()}n-Rg>400&&(Rg=n,iv(i))}var vi=n=>`<i class="jeton" style="--c:${Oi[n.c]}"></i>`;function G1(){Y("#amis").innerHTML=$.joueurs.filter(n=>n.id!==Xe).map(n=>`<li data-ami="${ct(n.id)}" style="--c:${Oi[n.c]}"><img src="${Ln["inst"+n.i]}" alt="${Qn[n.i].nom}"><div><b>${ct(n.nom)}</b><span></span></div></li>`).join(""),iv(0)}function ss(){if($?.banquet||($&&jg(),!$))return;let n=$.joueurs.filter(s=>!s.parti),e=zu(Ou($)),t=performance.now();for(let s of $.joueurs){if(s.id===Xe)continue;let a=Y(`[data-ami="${CSS.escape(s.id)}"]`);if(!a)continue;let o=e.find(f=>f.includes(s)),c=o?.filter(f=>f!==s)??[],l,h="";if(s.parti)l="parti",h="parti";else if(s.mort)l="en fum\xE9e, \xE0 ranimer",h="mort";else if(c.some(f=>f.id===Xe))l="avec toi",h="ici";else if(s.mot&&t-s.motA<9e3)l=s.mot;else if(s.criA&&t-s.criA<45e3){let f=Math.round((t-s.criA)/1e3);l=`${f<3?"t'appelle":`a appel\xE9 il y a ${f} s`}${He.aide?`, ${s.criD}`:""}`}else l=Qn[s.i].nom;!h&&c.length&&!(s.mot&&t-s.motA<9e3)&&(l=`avec ${c.map(f=>f.nom).join(", ")}`),s.porte&&!h&&!(s.mot&&t-s.motA<9e3)&&(l=`porte ${wt[s.porte]}`);let u=a.querySelector("span");l=Ne(yi(l)),u.textContent!==l&&(u.textContent=l),a.classList.toggle("ici",h==="ici"),a.classList.toggle("parti",h==="parti"||h==="mort"),a.classList.toggle("parle",(os.get(s.id)?.niv()??0)>.03)}let i=e.sort((s,a)=>a.length-s.length).map(s=>`<span class="${s.some(a=>a.id===Xe)?"moi":""}">${s.map(vi).join("")}</span>`).join("");Y("#groupes").innerHTML!==i&&(Y("#groupes").innerHTML=i);let r=$.S;Y("#compte").textContent=Ne(He.mode==="machine"&&r?`Pi\xE8ces pos\xE9es : ${r.faits.length} sur ${r.besoin.length}`:`${e[0]?.length>1?e[0].length:0} sur ${n.length} r\xE9unis`),Y("#groupes").hidden=He.mode==="machine"}function iv(n){if(!$)return;Y("#chrono").textContent=ns(n);let e=Vg();Y("#lieu").textContent=Ne(C.mort?$.monde==="abysse"?"En bulles":"En fum\xE9e":C.discret?"\xC0 pas de loup":e==="*allee"?`Sur ${Gg()}`:e==="*herbe"?`Dans ${Wg()}`:e==="falaise"?"Sur une falaise":e==="ravin"?"Dans un ravin":"Pr\xE8s "+$.p.reperes.find(i=>i.cle===e).le),Y("#moiCarte").classList.toggle("parle",!xi&&(Fu?.()??0)>.03),Kg(),document.body.classList.toggle("discret",C.discret);let t=$.S?.bocaux.some(i=>i.q===Xe);ss()}function ti(n){let e=document.createElement("li");e.innerHTML=Ne.html(yi(n));let t=Y("#journal");for(t.append(e);t.children.length>4;)t.firstChild.remove();setTimeout(()=>e.classList.add("vieux"),7e3),setTimeout(()=>e.remove(),8e3)}function xa(n){Wn(".ecran").forEach(e=>e.classList.toggle("actif",e.id===n)),document.body.dataset.ecran=n,n!=="jeu"&&document.pointerLockElement&&document.exitPointerLock(),(n==="accueil"||n==="salon")&&(Kd(),jd(),ku())}var Pg;function us(n){let e=Y("#dire");e.textContent=Ne(n),e.hidden=!1,clearTimeout(Pg),Pg=setTimeout(()=>{e.hidden=!0},5e3)}var Ig;function Ir(n,e=""){let t=Y("#annonce");t.innerHTML=`${ct(Ne(yi(n)))}<small>${ct(Ne(yi(e)))}</small>`,t.classList.add("la"),clearTimeout(Ig),Ig=setTimeout(()=>t.classList.remove("la"),3800)}var sp=()=>Y("#nom").value.trim()||"Anonyme";function rv(){for(let n of Wn("[data-ping]")){let e=ga[n.dataset.ping];n.textContent=e?`${e} ms`:"",n.classList.toggle("lent",e>180)}}function ap(){Y("#code").textContent=ni||"SOLO",Y("#codeT").hidden=Y("#copier").hidden=!ni;let n=lt.find(r=>r.id===Xe),e=lt.filter((r,s)=>s&&r.pret).length;Y("#joueurs").innerHTML=Array.from({length:qd},(r,s)=>{let a=lt[s];if(!a)return ni?`<li class="vide">${Ne("Place libre")}</li>`:"";let o=[s===0&&ni&&"h\xF4te",a.id===Xe&&"toi",a.micro&&"micro",a.tel&&"t\xE9l\xE9phone"].filter(Boolean).map(c=>Ne(c)).join(", ");return`<li style="--c:${Oi[a.c]}"><img src="${Ln["inst"+a.i]}" alt=""><div><b>${ct(a.nom)}</b><span>${o||Ne(Qn[a.i].nom)}</span></div><em data-ping="${s?ct(a.id):""}"></em>${s?`<strong class="${a.pret?"oui":""}">${Ne(a.pret?"Pr\xEAt":"Pas pr\xEAt")}</strong>`:""}</li>`}).join(""),rv(),Y("#instr").innerHTML=Qn.map((r,s)=>{let a=lt.find(o=>o.i===s&&o.id!==Xe);return`<button data-i="${s}" aria-pressed="${n?.i===s}" ${a?`disabled title="Pris par ${ct(a.nom)}"`:""}><img src="${Ln["inst"+s]}" alt=""><span>${Ne(r.nom)}</span></button>`}).join("");for(let r of["mode","monde","vue"])Wn(`[data-${r==="monde"?"lieu":r}]`).forEach(s=>{s.setAttribute("aria-pressed",He[r]===s.dataset[r==="monde"?"lieu":r]),s.disabled=!zt});Y("#variante").value=He.variante,Y("#variante").disabled=!zt,Y("#varianteT").textContent=Ne(W1[He.variante]),Y("#plus").open||=He.variante!=="aucune"||["voleur","traitre","aide","merle"].some(r=>He[r]);for(let r of sv)Y("#"+r).checked=He[r],Y("#"+r).disabled=!zt;Y("#quiRegle").textContent=zt?"":Ne(`R\xE9gl\xE9 par ${lt[0]?.nom??"l'h\xF4te"}`);let t=Y("#go"),i=lt.length;t.textContent=Ne(zt?i>1?`Se perdre \xE0 ${i}`:"Jouer seul":n?.pret?"Pr\xEAt !":"Je suis pr\xEAt"),t.setAttribute("aria-pressed",!zt&&!!n?.pret),t.disabled=!zt&&!!ha,Y("#attente").textContent=Ne(ha&&!$?`Partie en cours depuis ${ns(ha.s)} \xE0 ${ha.n}. Tu joueras la prochaine.`:zt?i>1?`${e} pr\xEAt${e>1?"s":""} sur ${i-1}`:ni?"Envoie le lien \xE0 tes amis, ou entra\xEEne-toi avec trois personnages.":"Tu cherches trois personnages qui r\xE9pondent \xE0 tes appels.":`${lt[0]?.nom??"L'h\xF4te"} lance la partie.`),Kd(),jd(),ku()}var sv=["controleur","voleur","traitre","aide","merle"],W1={aucune:"On s'entend normalement.",hasard:"Une variante tir\xE9e au sort, sans dire laquelle.",oreilles:"De temps en temps, chacun entend depuis les oreilles d'un autre.",bernard:"Un joueur de plus vous appelle. Personne ne l'a invit\xE9.",retard:"Les appels mettent 8 secondes \xE0 arriver."};function av(n){let e=$,t=e.joueurs,i=e.p,r=He.mode==="machine",s=t.find(d=>d.bernard),a=t.find(d=>d.id===n.traitre),o=!n.perdu||n.traitre===Xe,c=t.length-(s?1:0);n.perdu&&Dt("tampon",.4),xa("fin"),Y("#fin").classList.toggle("perdu",!o),Y("#temps").textContent=ns(n.s),Y("#finT").textContent=Ne(yi(n.perdu?"Partis en fum\xE9e apr\xE8s":r?"Fum\xE9e chass\xE9e en":"R\xE9unis en"));let l=`${He.mode}_${He.vue}_${c}`,h=+At.lire("rec3_"+l,1e9),u=[];n.perdu||(u.push(n.s<h?h<1e9?`Record battu, avant c'\xE9tait ${ns(h)}.`:"Premier temps avec ce r\xE9glage.":`Votre record : ${ns(h)}.`),n.s<h&&At.ecrire("rec3_"+l,n.s)),e.S?.reveils.length&&u.push(`${e.S.reveils.length} lieu${e.S.reveils.length>1?"x":""} r\xE9veill\xE9${e.S.reveils.length>1?"s":""} sur ${i.reperes.length-2}.`),a&&u.push(`Le tra\xEEtre \xE9tait ${a.nom}${n.perdu?", et il a gagn\xE9":", et il a perdu"}.`),s&&u.push(`Vous \xE9tiez ${c}. Vous \xEAtes ${c+1}.`),Y("#record").textContent=u.map(d=>Ne(yi(d))).join(" ");let f=n.traces.map(d=>d.reduce((g,y,x)=>x?g+Math.hypot(y[1]-d[x-1][1],y[2]-d[x-1][2]):0,0)),p=t.map((d,g)=>g).filter(d=>!t[d].bot&&!t[d].bernard),v=d=>{let g=p.map(d),y=Math.max(...g);return p.length>1&&y>0&&g.filter(x=>x===y).length===1?p[g.indexOf(y)]:-1},_=[["March\xE9",d=>Math.round(f[d]),d=>`${Math.round(f[d])} m`],["Appels",d=>n.cris[d],d=>n.cris[d]],r?["Rapport\xE9",d=>n.rapport[d],d=>n.rapport[d]]:["Premier ami",d=>n.trouve[d]==null?0:1e6-n.trouve[d],d=>n.trouve[d]==null?"":ns(n.trouve[d])],...e.ctl?[["En fum\xE9e",()=>0,d=>n.morts[d]||""]]:[]],m=_.map(d=>v(d[1]));Y("#bilan").innerHTML=`<tr><th></th>${_.map(d=>`<th>${Ne(yi(d[0]))}</th>`).join("")}</tr>`+t.map((d,g)=>`<tr><td>${vi(d)}<b>${ct(d.nom)}</b></td>${_.map((y,x)=>`<td class="${m[x]===g?"top":""}">${d.bernard?x===1?n.cris[g]:"?":y[2](g)}</td>`).join("")}</tr>`).join(""),Y("#rates").innerHTML=n.rates.map(d=>Ne.html(`<li>\xC0 ${ns(d.s)}, <b>${ct(d.a)}</b> et <b>${ct(d.b)}</b> se sont crois\xE9s \xE0 ${String(d.d).replace(".",",")} m sans se trouver.</li>`)).join(""),Qd(),Y("#rejouer").hidden=!zt,Y("#retour").textContent=Ne(zt?"Changer les r\xE9glages":"Revenir au salon"),q1(i,t,n.traces,n.s,n.traceC)}var Lg=0;function q1(n,e,t,i,r=[]){let s=Y("#carte"),a=s.getContext("2d"),o=s.width,c=o/2/(Nt+2),l=p=>o/2+p*c,h=++Lg,u=performance.now(),f=p=>{if(h!==Lg||!Y("#fin.actif"))return;let v=Math.min(1,(p-u)/6e3)*i,_=n.monde==="abysse",m=_?"#4b9a9c":"#7fae74";a.fillStyle=m,a.fillRect(0,0,o,o);for(let g=0;g<o;g+=5)for(let y=0;y<o;y+=5){let x=n.H((g-o/2)/c,(y-o/2)/c);x>1.7?(a.fillStyle=_?"#8fc7b8":"#b7c98a",a.fillRect(g,y,5,5)):x<-1.6&&(a.fillStyle=_?"#225f70":"#4c6b5a",a.fillRect(g,y,5,5))}a.strokeStyle="#dcc7a4",a.lineWidth=3*c,a.lineCap="round";for(let[g,y]of n.allees)a.beginPath(),a.moveTo(l(g.x),l(g.z)),a.lineTo(l(y.x),l(y.z)),a.stroke();let d={arbre:"#4c8450",tente:"#d8604a",stand:"#e0a458",lampe:"#f6dc8a",caisses:"#a9805c",ballot:"#e0bd62",banc:"#a9805c",corail:"#e8776a",algues:"#2c7a72",rocher:"#6f7f95",amphores:"#b5664a",meduse:"#f5b3d6"};for(let g of n.decors)d[g.type]&&(a.fillStyle=d[g.type],a.beginPath(),a.arc(l(g.x),l(g.z),(g.type==="arbre"?1.1:g.r)*c+1,0,7),a.fill());a.font='600 20px "Atkinson Hyperlegible", sans-serif',a.textAlign="center";for(let g of n.reperes)a.fillStyle=g.cle==="etang"?"#4d9fb0":"#16243b",a.beginPath(),a.arc(l(g.x),l(g.z),g.r*c,0,7),a.fill();a.strokeStyle="#c93a26",a.lineWidth=2;for(let g of n.cables)a.beginPath(),a.moveTo(l(g.a[0]),l(g.a[2])),a.lineTo(l(g.b[0]),l(g.b[2])),a.stroke();{let g=r.filter(y=>y[0]<=v);if(g.length){a.setLineDash([3,9]),a.strokeStyle="#16243b",a.lineWidth=4,a.beginPath(),g.forEach((x,M)=>M?a.lineTo(l(x[1]),l(x[2])):a.moveTo(l(x[1]),l(x[2]))),a.stroke(),a.setLineDash([]);let y=g.at(-1);a.fillStyle="#16243b",a.beginPath(),a.arc(l(y[1]),l(y[2]),11,0,7),a.fill(),a.fillStyle="#fff",a.fillRect(l(y[1])-5,l(y[2])-2,10,4)}}e.forEach((g,y)=>{let x=t[y].filter(b=>b[0]<=v);if(!x.length)return;a.lineJoin="round";for(let[b,S]of[["#fff",9],[Oi[g.c],5]])a.strokeStyle=b,a.lineWidth=S,a.beginPath(),x.forEach((L,P)=>P?a.lineTo(l(L[1]),l(L[2])):a.moveTo(l(L[1]),l(L[2]))),a.stroke();let M=x.at(-1);a.fillStyle=Oi[g.c],a.strokeStyle="#fff",a.lineWidth=3,a.beginPath(),a.arc(l(M[1]),l(M[2]),10,0,7),a.fill(),a.stroke();let T=t[y][0];a.fillStyle="#fff",a.beginPath(),a.arc(l(T[1]),l(T[2]),6,0,7),a.fill()});for(let g of n.reperes){let y=Math.min(o-60,l(g.z)+g.r*c+21);a.lineWidth=5,a.strokeStyle=m,a.strokeText(Ne(g.nom),l(g.x),y),a.fillStyle="#16243b",a.fillText(Ne(g.nom),l(g.x),y)}v<i&&requestAnimationFrame(f)};requestAnimationFrame(f)}function op(){Qd();let n=Zt;Zt=null,Vn=null,as.clear(),lt=[],zt=!1,ha=null,[...os.keys()].forEach(Jd),is.clear(),yn&&(yn.getTracks().forEach(t=>t.stop()),yn=null,_i?.couper(),_i=null,Yd()),n?.destroy();let e=new URL(location.href);e.searchParams.delete("salon"),sr.delete("salon"),history.replaceState(null,"",e),ov(),xa("accueil")}async function cp(n,e){At.ecrire("nom",Y("#nom").value.trim());let t=e.textContent;e.disabled=!0,e.textContent=Ne("Connexion..."),Zd("playback");try{await eu(),bo(+At.lire("amb4",0)),ru(+At.lire("mus",.6)),await $1,await n(),At.lire("vu6","")||cv(),Ut&&bn({t:"etatJ",tel:!0})}catch(i){console.warn(i),Zt?.destroy(),us(i.type==="peer-unavailable"?"Ce salon n'existe pas ou l'h\xF4te est parti.":"Connexion impossible. V\xE9rifie le r\xE9seau et r\xE9essaie.")}e.disabled=!1,e.textContent=t}function ov(){let n=sr.get("salon");Y("#creer").hidden=Y("#seul").hidden=Y("#champCode").hidden=!!n,Y("#codeSaisi").value=n||"",Y("#rejoindre").textContent=Ne(n?`Rejoindre ${n.toUpperCase()}`:"Rejoindre"),Y("#rejoindre").classList.toggle("r",!!n)}function cv(){let n=r=>`<img src="${Ln[r]}" alt="">`,e=Ut?"Le bouton blanc":"<kbd>E</kbd>",t=Ut?"le bouton":"<kbd>E</kbd>",i=He.mode==="machine";Y("#texteRegles").innerHTML=Ne.html(yi(`<h2>L'histoire</h2><p class="hist">${He.monde==="abysse"?"Cette f\xEAte a tant fum\xE9 que la mer est mont\xE9e dessus.":"Cette f\xEAte br\xFBlait du charbon jour et nuit. Un soir, la fum\xE9e n'est plus repartie."} L'air est devenu rare, alors la Compagnie l'a vendu : <b>un billet, deux souffles</b>. Au centre du lieu dort la <b>Souffleuse</b>, une machine qui peut tout nettoyer. Elle ne marche pas au charbon mais \xE0 la main, et \xE0 plusieurs.</p>
<h2>${i?"Le but : r\xE9parer la Souffleuse":"Le but : se retrouver"}</h2>${i?`<ol><li>${n("o_engrenage")}<div><b>1. Trouver</b>Les pi\xE8ces brillent par terre, pr\xE8s des man\xE8ges. ${e} pour en ramasser une.</div></li><li>${n("m_rouage")}<div><b>2. Assembler</b>Pose-les sur l'\xE9tabli. Quand une paire est compl\xE8te, maintiens ${t}.</div></li><li>${n("m_phare")}<div><b>3. Installer</b>Porte l'objet \xE0 la Souffleuse. Chaque pi\xE8ce pos\xE9e \xE9claircit la fum\xE9e.</div></li><li>${n("m_chaudiere")}<div><b>4. D\xE9marrer</b>Tous ensemble, maintenez ${t}. Puis \xE0 table.</div></li></ol>`:"<p>Vous gagnez quand vous \xEAtes tous c\xF4te \xE0 c\xF4te.</p>"}
<div class="duo"><div><h2>Tes amis</h2><p>${Ut?"Le bouton rouge":"<kbd>A</kbd> ou clic"} fait jouer ton instrument : on entend de quel c\xF4t\xE9 tu es. C\xF4te \xE0 c\xF4te, vous jouez ensemble.</p><button class="b s p" data-son="ami">\xC9couter un ami</button></div><div><h2>Le Contr\xF4leur</h2><p>La Compagnie l'a laiss\xE9 l\xE0 pour \xE9conomiser l'air. La fum\xE9e l'a rendu aveugle : il suit le bruit. Ne bouge plus${Ut?"":", avance accroupi (<kbd>C</kbd>)"} ou grimpe sur une caisse. Deux trous dans ton billet et tu pars en fum\xE9e. Un ami peut partager son souffle \xE0 l'\xE9tabli.</p><button class="b s p" data-son="ctl">\xC9couter le Contr\xF4leur</button></div></div>
<div class="duo"><div><h2>${n("echelle")} \xC9chelles</h2><p>Face \xE0 un trou, elle fait un pont. Contre une falaise, on la dresse. Marche dedans pour grimper.</p></div><div><h2>${n("corde")} Cordes</h2><p>Attache-la en haut, d\xE9roule, tends-la en face : tout le monde peut s'y accrocher (${t}). Des c\xE2bles rouges sont d\xE9j\xE0 l\xE0.</p></div></div>
<p>Et sans mat\xE9riel : un ami s'accroupit, tu lui montes sur la t\xEAte.</p>
${i?`<p><b>Explore.</b> Pr\xE8s d'un man\xE8ge endormi, maintiens ${t} pour souffler la fum\xE9e : le lieu se r\xE9veille, refleurit, raconte un souvenir et montre une pi\xE8ce. ${Ut?"":"<kbd>Espace</kbd> pour sauter : "}${Ut?"En sautant ou en grimpant, on":"on"} voit plus loin de haut.</p>`:""}`)),Y("#regles").showModal(),Y("#fermerRegles").focus(),Y("#regles").scrollTop=0,At.ecrire("vu6",1),Wn("[data-son]").forEach(r=>{r.onclick=()=>{let s=r.dataset.son==="ami"?[["canard",.4,0]]:[["pasC",.35,0],["pasC",.35,600],["pince",.25,760],["pasC",.35,1200],["pasC",.35,1800],["pince",.25,1960]];for(let[a,o,c]of s)setTimeout(()=>Dt(a==="pasC"?Qr(a):a,o),c)}})}Y("#conteur").onclick=ep;Y("#saut").onclick=ip;Y("#fermerRegles").onclick=()=>Y("#regles").close();Wn(".voirRegles").forEach(n=>{n.onclick=cv});Y("#voirBilan").onclick=()=>{$?.banquet&&av($.banquet.m)};var lp=+At.lire("mus",.6);function up(n){n>0&&At.ecrire("musAvant",n),lp=n,At.ecrire("mus",n),ru(n),Y("#mus").value=n,Wn(".musique").forEach(e=>{e.setAttribute("aria-pressed",n>0),e.querySelector("span").textContent=Ne(n>0?"Musique : oui":"Musique : non")})}var lv=()=>up(lp>0?0:+At.lire("musAvant",.6)||.6);Y("#mus").oninput=n=>up(+n.target.value);Wn(".musique").forEach(n=>{n.onclick=lv});up(lp);tg();Wn("[data-langue]").forEach(n=>{n.setAttribute("aria-pressed",n.dataset.langue===na),n.onclick=()=>j0(n.dataset.langue)});Y("#nom").value=At.lire("nom","");ov();document.body.dataset.ecran="accueil";Y("#creer").onclick=n=>cp(d1,n.currentTarget);Y("#seul").onclick=n=>cp(async()=>{zt=!0,Xe="seul",ni="",lt=[],Xd(Xe,sp()),Fi()},n.currentTarget);Y("#formRejoindre").onsubmit=n=>{n.preventDefault();let e=Y("#codeSaisi").value.trim();if(e.length!==4)return us("Le code fait 4 lettres.");cp(()=>p1(e),Y("#rejoindre"))};Y("#instr").onclick=n=>{let e=n.target.closest("[data-i]");!e||e.disabled||(Dt(Qn[e.dataset.i].cle,.35),bn({t:"instr",i:+e.dataset.i}))};for(let n of["mode","monde","vue"]){let e=n==="monde"?"lieu":n;Wn(`[data-${e}]`).forEach(t=>{t.onclick=()=>{He[n]=t.dataset[e],Fi()}})}Y("#variante").onchange=n=>{He.variante=n.target.value,Fi()};for(let n of sv)Y("#"+n).onchange=e=>{He[n]=e.target.checked,Fi()};Y("#copier").onclick=async n=>{let e=new URL(location.href);e.searchParams.set("salon",ni),e.searchParams.delete("decor");let t=n.currentTarget,i=t.textContent;if(Ut&&navigator.share){try{await navigator.share({title:"T'es o\xF9 ?",text:`Rejoins-moi dans le brouillard, salon ${ni}`,url:e.href})}catch{}return}try{await navigator.clipboard.writeText(e),t.textContent=Ne("Lien copi\xE9")}catch{prompt("Copie ce lien :",e)}setTimeout(()=>{t.textContent=i},2e3)};Ut&&(Y("#copier").textContent=Ne("Inviter"));Y("#micro").onclick=qg;Y("#microJeu").onclick=$g;Y("#go").onclick=()=>{zt?Bg():bn({t:"etatJ",pret:!lt.find(n=>n.id===Xe)?.pret})};Y("#rejouer").onclick=Bg;Y("#retour").onclick=()=>{xa("salon"),ap()};Wn(".quitter").forEach(n=>{n.onclick=op});Y("#sens").value=Do;Y("#sens").oninput=n=>{Do=+n.target.value,At.ecrire("sens",Do)};Y("#amb").value=At.lire("amb4",0);Y("#amb").oninput=n=>{At.ecrire("amb4",n.target.value),bo(+n.target.value)};Wn("[data-decor]").forEach(n=>{n.setAttribute("aria-pressed",n.dataset.decor===pa),n.tagName==="BUTTON"&&(n.onclick=()=>{At.ecrire("decor",n.dataset.decor),At.ecrire("qualite","beau");let e=new URL(location.href);e.searchParams.delete("decor"),location.href=e})});Y("#test").onclick=async()=>{let n=Y("#test"),e=n.textContent;Zd("playback"),await eu(),n.disabled=!0,nu(0,1.6,0,0);for(let[t,i]of[[-4,"\xC0 gauche"],[4,"\xC0 droite"]]){n.textContent=Ne(i);let r=new jn(t,1.6,-.5,{ref:3});r.jouer("canard"),await new Promise(s=>setTimeout(s,1300)),r.couper()}n.disabled=!1,n.textContent=e};addEventListener("resize",()=>{oa(),ku()});var Wd=[0,1,2,3,4,5].map(n=>"inst"+n).concat(Object.values(nr).flat(),Object.keys(nr),"billet","bocal","echelle","corde"),Ln=Object.fromEntries(Wd.map(n=>[n,"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="])),$1=(async()=>{Ad(ls),pa==="papier"||At.lire("qualite")==="leger"?Eu("leger"):oa(),pa==="papier"?(wd(Math.min(devicePixelRatio,1.75)),Ln=await Pd(Wd),await Id(He.monde)):(bd(new Uint8Array(await(await fetch("modeles.bin.gz")).arrayBuffer())),Ln=Cd(Wd)),await document.fonts.ready,Yg=!0,document.body.classList.add("charge"),!$&&document.body.dataset.ecran!=="fin"&&Kd(),lt.length&&ap()})().catch(n=>{console.error(n),us("Le d\xE9cor n'a pas pu se charger. Recharge la page.")});requestAnimationFrame(nv);sr.has("test")&&(window.__jeu={moi:C,get partie(){return $},get salon(){return lt},get pings(){return ga},appeler:Hu,envoyerMot:tp,agir:va,bocal:N1,A:od,R:wu,voix:os,demander:bn,get opts(){return He},accrocher:tv,sauter:ip,solA:ma,L:Ne});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
