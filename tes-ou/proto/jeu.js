var Uv=Object.create;var Ku=Object.defineProperty;var Fv=Object.getOwnPropertyDescriptor;var Ov=Object.getOwnPropertyNames;var zv=Object.getPrototypeOf,Bv=Object.prototype.hasOwnProperty;var kv=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Xr=(n,e)=>{for(var t in e)Ku(n,t,{get:e[t],enumerable:!0})},Hv=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Ov(e))!Bv.call(n,r)&&r!==t&&Ku(n,r,{get:()=>e[r],enumerable:!(i=Fv(e,r))||i.enumerable});return n};var Dp=(n,e,t)=>(t=n!=null?Uv(zv(n)):{},Hv(e||!n||!n.__esModule?Ku(t,"default",{value:n,enumerable:!0}):t,n));var Xf=kv((r2,$f)=>{"use strict";var ue={};ue.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ue.localCName=ue.generateIdentifier();ue.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};ue.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};ue.getDescription=function(n){let e=ue.splitSections(n);return e&&e[0]};ue.getMediaSections=function(n){let e=ue.splitSections(n);return e.shift(),e};ue.matchPrefix=function(n,e){return ue.splitLines(n).filter(t=>t.indexOf(e)===0)};ue.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};ue.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};ue.parseIceOptions=function(n){return n.substring(14).split(" ")};ue.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ue.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};ue.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ue.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};ue.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[r,...s]=t[i].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};ue.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(r=>{n.parameters[r]!==void 0?i.push(r+"="+n.parameters[r]):i.push(r)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};ue.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ue.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};ue.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};ue.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ue.getMid=function(n){let e=ue.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};ue.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ue.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:ue.matchPrefix(n+e,"a=fingerprint:").map(ue.parseFingerprint)}};ue.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};ue.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ue.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?ue.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};ue.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ue.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};ue.getCryptoParameters=function(n,e){return ue.matchPrefix(n+e,"a=crypto:").map(ue.parseCryptoLine)};ue.getIceParameters=function(n,e){let t=ue.matchPrefix(n+e,"a=ice-ufrag:")[0],i=ue.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};ue.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};ue.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=ue.splitLines(n)[0].split(" ");e.profile=i[2];for(let s=3;s<i.length;s++){let a=i[s],o=ue.matchPrefix(n,"a=rtpmap:"+a+" ")[0];if(o){let l=ue.parseRtpMap(o),c=ue.matchPrefix(n,"a=fmtp:"+a+" ");switch(l.parameters=c.length?ue.parseFmtp(c[0]):{},l.rtcpFeedback=ue.matchPrefix(n,"a=rtcp-fb:"+a+" ").map(ue.parseRtcpFb),e.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(l.name.toUpperCase());break;default:break}}}ue.matchPrefix(n,"a=extmap:").forEach(s=>{e.headerExtensions.push(ue.parseExtmap(s))});let r=ue.matchPrefix(n,"a=rtcp-fb:* ").map(ue.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(a=>{s.rtcpFeedback.find(l=>l.type===a.type&&l.parameter===a.parameter)||s.rtcpFeedback.push(a)})}),e};ue.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=ue.writeRtpMap(r),t+=ue.writeFmtp(r),t+=ue.writeRtcpFb(r)});let i=0;return e.codecs.forEach(r=>{r.maxptime>i&&(i=r.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=ue.writeExtmap(r)}),t};ue.parseRtpEncodingParameters=function(n){let e=[],t=ue.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=ue.matchPrefix(n,"a=ssrc:").map(f=>ue.parseSsrcMedia(f)).filter(f=>f.attribute==="cname"),a=s.length>0&&s[0].ssrc,o,l=ue.matchPrefix(n,"a=ssrc-group:FID").map(f=>f.substring(17).split(" ").map(u=>parseInt(u,10)));l.length>0&&l[0].length>1&&l[0][0]===a&&(o=l[0][1]),t.codecs.forEach(f=>{if(f.name.toUpperCase()==="RTX"&&f.parameters.apt){let h={ssrc:a,codecPayloadType:parseInt(f.parameters.apt,10)};a&&o&&(h.rtx={ssrc:o}),e.push(h),i&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:a,mechanism:r?"red+ulpfec":"red"},e.push(h))}}),e.length===0&&a&&e.push({ssrc:a});let c=ue.matchPrefix(n,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,e.forEach(f=>{f.maxBitrate=c})),e};ue.parseRtcpParameters=function(n){let e={},t=ue.matchPrefix(n,"a=ssrc:").map(s=>ue.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=ue.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let r=ue.matchPrefix(n,"a=rtcp-mux");return e.mux=r.length>0,e};ue.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};ue.parseMsid=function(n){let e,t=ue.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=ue.matchPrefix(n,"a=ssrc:").map(r=>ue.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};ue.parseSctpDescription=function(n){let e=ue.parseMLine(n),t=ue.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let r=ue.matchPrefix(n,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let s=ue.matchPrefix(n,"a=sctpmap:");if(s.length>0){let a=s[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:i}}};ue.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ue.generateSessionId=function(){return Math.random().toString().substr(2,22)};ue.writeSessionBoilerplate=function(n,e,t){let i,r=e!==void 0?e:2;return n?i=n:i=ue.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ue.getDirection=function(n,e){let t=ue.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?ue.getDirection(e):"sendrecv"};ue.getKind=function(n){return ue.splitLines(n)[0].split(" ")[0].substring(2)};ue.isRejected=function(n){return n.split(" ",2)[1]==="0"};ue.parseMLine=function(n){let t=ue.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ue.parseOLine=function(n){let t=ue.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ue.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=ue.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof $f=="object"&&($f.exports=ue)});var am=0,wh=1,om=2;var ja=1,lm=2,Js=3,Ui=0,kt=1,$t=2,sr=0,Zs=1,Cr=2,Ah=3,Ch=4,cm=5;var es=100,um=101,hm=102,fm=103,dm=104,pm=200,mm=201,gm=202,vm=203,Rh=204,Ph=205,xm=206,ym=207,_m=208,bm=209,Mm=210,Sm=211,Tm=212,Em=213,wm=214,gl=0,vl=1,xl=2,Hs=3,yl=4,_l=5,bl=6,Ml=7,Ih=0,Am=1,Cm=2,Fi=0,Lh=1,Dh=2,Nh=3,Uh=4,Fh=5,Oh=6,zh=7;var Bh=300,ts=301,Ks=302,Yl=303,Jl=304,Sl=1e3,Pi=1001,Tl=1002,nn=1003,Rm=1004;var Qa=1005;var ln=1006,Zl=1007;var mi=1008;var kn=1009,kh=1010,Hh=1011,js=1012,Kl=1013,gi=1014,Rn=1015,Xt=1016,jl=1017,Ql=1018,ns=1020,Gh=35902,Vh=35899,Wh=1021,qh=1022,vi=1023,tr=1026,ar=1027,ec=1028,tc=1029,Oi=1030,nc=1031;var ic=1033,eo=33776,to=33777,no=33778,io=33779,rc=35840,sc=35841,ac=35842,oc=35843,lc=36196,cc=37492,uc=37496,hc=37488,fc=37489,ro=37490,dc=37491,pc=37808,mc=37809,gc=37810,vc=37811,xc=37812,yc=37813,_c=37814,bc=37815,Mc=37816,Sc=37817,Tc=37818,Ec=37819,wc=37820,Ac=37821,Cc=36492,Rc=36494,Pc=36495,Ic=36283,Lc=36284,so=36285,Dc=36286;var Da=2300,El=2301,pl=2302,_h=2303,bh=2400,Mh=2401,Sh=2402;var Pm=3200;var $h=0,Im=1,Hn="",tn="srgb",Ii="srgb-linear",Na="linear",gt="srgb";var ml=7680;var Lm=519,Dm=512,Nm=513,Um=514,Xh=515,Fm=516,Om=517,Yh=518,Jh=519,Zh=35044;var Kh="300 es",ei=2e3,Ua=2001;function Gv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zm(){let n=Fa("canvas");return n.style.display="block",n}var Np={},Gs=null;function Oa(...n){let e="THREE."+n.shift();Gs?Gs("log",e,...n):console.log(e,...n)}function Bm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=Bm(n);let e="THREE."+n.shift();if(Gs)Gs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=Bm(n);let e="THREE."+n.shift();if(Gs)Gs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function La(...n){let e=n.join(" ");e in Np||(Np[e]=!0,qe(...n))}function km(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Hm={[gl]:gl,[xl]:bl,[yl]:yl,[Hs]:_l,[vl]:vl,[bl]:xl,[Ml]:Ml,[_l]:Hs},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ju=Math.PI/180,wl=180/Math.PI;function is(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function Wv(n,e){return(n%e+e)%e}function Qu(n,e,t){return(1-t)*n+t*e}function Gm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Nc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vm(n,e){if(e.constructor===Float32Array)return n;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Wm(n,e){if(e.constructor===Float32Array)return n;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3],u=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(h!==x||l!==u||c!==p||f!==g){let m=l*u+c*p+f*g+h*x;m<0&&(u=-u,p=-p,g=-g,x=-x,m=-m);let d=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);d=Math.sin(d*v)/b,o=Math.sin(o*v)/b,l=l*d+u*o,c=c*d+p*o,f=f*d+g*o,h=h*d+x*o}else{l=l*d+u*o,c=c*d+p*o,f=f*d+g*o,h=h*d+x*o;let v=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=v,c*=v,f*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+f*h+l*p-c*u,e[t+1]=l*g+f*u+c*h-o*p,e[t+2]=c*g+f*p+o*u-l*h,e[t+3]=f*g-o*h-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),h=o(s/2),u=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*f*h+c*p*g,this._y=c*p*h-u*f*g,this._z=c*f*g+u*p*h,this._w=c*f*h-u*p*g;break;case"YXZ":this._x=u*f*h+c*p*g,this._y=c*p*h-u*f*g,this._z=c*f*g-u*p*h,this._w=c*f*h+u*p*g;break;case"ZXY":this._x=u*f*h-c*p*g,this._y=c*p*h+u*f*g,this._z=c*f*g+u*p*h,this._w=c*f*h-u*p*g;break;case"ZYX":this._x=u*f*h-c*p*g,this._y=c*p*h+u*f*g,this._z=c*f*g-u*p*h,this._w=c*f*h+u*p*g;break;case"YZX":this._x=u*f*h+c*p*g,this._y=c*p*h+u*f*g,this._z=c*f*g-u*p*h,this._w=c*f*h-u*p*g;break;case"XZY":this._x=u*f*h-c*p*g,this._y=c*p*h-u*f*g,this._z=c*f*g+u*p*h,this._w=c*f*h+u*p*g;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],h=t[10],u=i+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Up.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Up.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),f=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*f,this.y=i+l*f+o*c-s*h,this.z=r+l*h+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new F,Up=new ti,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],p=i[5],g=i[8],x=r[0],m=r[3],d=r[6],v=r[1],b=r[4],y=r[7],S=r[2],M=r[5],_=r[8];return s[0]=a*x+o*v+l*S,s[3]=a*m+o*b+l*M,s[6]=a*d+o*y+l*_,s[1]=c*x+f*v+h*S,s[4]=c*m+f*b+h*M,s[7]=c*d+f*y+h*_,s[2]=u*x+p*v+g*S,s[5]=u*m+p*b+g*M,s[8]=u*d+p*y+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=f*a-o*c,u=o*l-f*s,p=c*s-a*l,g=t*h+i*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-f*i)*x,e[2]=(o*i-r*a)*x,e[3]=u*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return La("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(e,t)),this}rotate(e){return La("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-e)),this}translate(e,t){return La("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},th=new Je,Fp=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Op=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qv(){let n={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===gt&&(r.r=er(r.r),r.g=er(r.g),r.b=er(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(r.r=ks(r.r),r.g=ks(r.g),r.b=ks(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hn?Na:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ii]:{primaries:e,whitePoint:i,transfer:Na,toXYZ:Fp,fromXYZ:Op,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:Fp,fromXYZ:Op,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var ct=qv();function er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ms,Al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ms===void 0&&(Ms=Fa("canvas")),Ms.width=e.width,Ms.height=e.height;let r=Ms.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ms}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=er(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(er(t[i]/255)*255):t[i]=er(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$v=0,Vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(nh(r[a].image)):s.push(nh(r[a]))}else s=nh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function nh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Xv=0,ih=new F,cn=class n extends Li{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pi,r=Pi,s=ln,a=mi,o=vi,l=kn,c=n.DEFAULT_ANISOTROPY,f=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=is(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sl:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sl:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Bh;cn.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(p+1)/2,S=(d+1)/2,M=(f+u)/4,_=(h+x)/4,E=(g+m)/4;return b>y&&b>S?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=M/i,s=_/i):y>S?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=M/r,s=E/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=_/s,r=E/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(u-f)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends Li{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new cn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends Cl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},za=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,c,f,h,u,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,f,h,u,p,g,x,m)}set(e,t,i,r,s,a,o,l,c,f,h,u,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Ss.setFromMatrixColumn(e,0).length(),s=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=a*f,p=a*h,g=o*f,x=o*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*h,g=c*f,x=c*h;t[0]=u+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*h,g=c*f,x=c*h;t[0]=u-x*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*h,g=o*f,x=o*h;t[0]=l*f,t[4]=g*c-p,t[8]=u*c+x,t[1]=l*h,t[5]=x*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*f,t[4]=x-u*h,t[8]=g*h+p,t[1]=h,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*h+g,t[10]=u-x*h}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=u*h+x,t[5]=a*f,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*f,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yv,e,Jv)}lookAt(e,t,i){let r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),gr.crossVectors(i,Dn),gr.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),gr.crossVectors(i,Dn)),gr.normalize(),Wo.crossVectors(Dn,gr),r[0]=gr.x,r[4]=Wo.x,r[8]=Dn.x,r[1]=gr.y,r[5]=Wo.y,r[9]=Dn.y,r[2]=gr.z,r[6]=Wo.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],b=i[7],y=i[11],S=i[15],M=r[0],_=r[4],E=r[8],R=r[12],C=r[1],L=r[5],N=r[9],B=r[13],I=r[2],V=r[6],X=r[10],W=r[14],oe=r[3],Z=r[7],re=r[11],ae=r[15];return s[0]=a*M+o*C+l*I+c*oe,s[4]=a*_+o*L+l*V+c*Z,s[8]=a*E+o*N+l*X+c*re,s[12]=a*R+o*B+l*W+c*ae,s[1]=f*M+h*C+u*I+p*oe,s[5]=f*_+h*L+u*V+p*Z,s[9]=f*E+h*N+u*X+p*re,s[13]=f*R+h*B+u*W+p*ae,s[2]=g*M+x*C+m*I+d*oe,s[6]=g*_+x*L+m*V+d*Z,s[10]=g*E+x*N+m*X+d*re,s[14]=g*R+x*B+m*W+d*ae,s[3]=v*M+b*C+y*I+S*oe,s[7]=v*_+b*L+y*V+S*Z,s[11]=v*E+b*N+y*X+S*re,s[15]=v*R+b*B+y*W+S*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15],v=l*p-c*u,b=o*p-c*h,y=o*u-l*h,S=a*p-c*f,M=a*u-l*f,_=a*h-o*f;return t*(x*v-m*b+d*y)-i*(g*v-m*S+d*M)+r*(g*b-x*S+d*_)-s*(g*y-x*M+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(s*f-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=t*o-i*a,b=t*l-r*a,y=t*c-s*a,S=i*l-r*o,M=i*c-s*o,_=r*c-s*l,E=f*x-h*g,R=f*m-u*g,C=f*d-p*g,L=h*m-u*x,N=h*d-p*x,B=u*d-p*m,I=v*B-b*N+y*L+S*C-M*R+_*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return e[0]=(o*B-l*N+c*L)*V,e[1]=(r*N-i*B-s*L)*V,e[2]=(x*_-m*M+d*S)*V,e[3]=(u*M-h*_-p*S)*V,e[4]=(l*C-a*B-c*R)*V,e[5]=(t*B-r*C+s*R)*V,e[6]=(m*y-g*_-d*b)*V,e[7]=(f*_-u*y+p*b)*V,e[8]=(a*N-o*C+c*E)*V,e[9]=(i*C-t*N-s*E)*V,e[10]=(g*M-x*y+d*v)*V,e[11]=(h*y-f*M-p*v)*V,e[12]=(o*R-a*L-l*E)*V,e[13]=(t*L-i*R+r*E)*V,e[14]=(x*b-g*S-m*v)*V,e[15]=(f*S-h*b+u*v)*V,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,h=o+o,u=s*c,p=s*f,g=s*h,x=a*f,m=a*h,d=o*h,v=l*c,b=l*f,y=l*h,S=i.x,M=i.y,_=i.z;return r[0]=(1-(x+d))*S,r[1]=(p+y)*S,r[2]=(g-b)*S,r[3]=0,r[4]=(p-y)*M,r[5]=(1-(u+d))*M,r[6]=(m+v)*M,r[7]=0,r[8]=(g+b)*_,r[9]=(m-v)*_,r[10]=(1-(u+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Ss.set(r[0],r[1],r[2]).length(),o=Ss.set(r[4],r[5],r[6]).length(),l=Ss.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ci.copy(this);let c=1/a,f=1/o,h=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=f,ci.elements[5]*=f,ci.elements[6]*=f,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=ei,l=!1){let c=this.elements,f=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===ei)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Ua)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ei,l=!1){let c=this.elements,f=2/(t-e),h=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===ei)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Ua)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ss=new F,ci=new yt,Yv=new F(0,0,0),Jv=new F(1,1,1),gr=new F,Wo=new F,Dn=new F,zp=new yt,Bp=new ti,br=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],h=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bp.setFromEuler(this),this.setFromQuaternion(Bp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};br.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zv=0,kp=new F,Ts=new ti,Yi=new yt,qo=new F,Sa=new F,Kv=new F,jv=new ti,Hp=new F(1,0,0),Gp=new F(0,1,0),Vp=new F(0,0,1),Wp={type:"added"},Qv={type:"removed"},Es={type:"childadded",child:null},rh={type:"childremoved",child:null},Un=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new br,i=new ti,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new Je}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(Hp,e)}rotateY(e){return this.rotateOnAxis(Gp,e)}rotateZ(e){return this.rotateOnAxis(Vp,e)}translateOnAxis(e,t){return kp.copy(e).applyQuaternion(this.quaternion),this.position.add(kp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hp,e)}translateY(e){return this.translateOnAxis(Gp,e)}translateZ(e){return this.translateOnAxis(Vp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qo.copy(e):qo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Sa,qo,this.up):Yi.lookAt(qo,Sa,this.up),this.quaternion.setFromRotationMatrix(Yi),r&&(Yi.extractRotation(r.matrixWorld),Ts.setFromRotationMatrix(Yi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wp),Es.child=e,this.dispatchEvent(Es),Es.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qv),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wp),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,Kv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,jv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),h=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Un.DEFAULT_UP=new F(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rt=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},ex={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ex)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},$o={h:0,s:0,l:0};function sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=Wv(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=sh(a,s,e+1/3),this.g=sh(a,s,e),this.b=sh(a,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function i(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=qm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return ct.workingToColorSpace(gn.copy(this),e),Math.round(ut(gn.r*255,0,255))*65536+Math.round(ut(gn.g*255,0,255))*256+Math.round(ut(gn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(gn.copy(this),t);let i=gn.r,r=gn.g,s=gn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=tn){ct.workingToColorSpace(gn.copy(this),e);let t=gn.r,i=gn.g,r=gn.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL($o);let i=Qu(vr.h,$o.h,t),r=Qu(vr.s,$o.s,t),s=Qu(vr.l,$o.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Ge;Ge.NAMES=qm;var qs=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new F,Ji=new F,ah=new F,Zi=new F,ws=new F,As=new F,qp=new F,oh=new F,lh=new F,ch=new F,uh=new Et,hh=new Et,fh=new Et,Qi=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ui.subVectors(e,t),r.cross(ui);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ui.subVectors(r,t),Ji.subVectors(i,t),ah.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Ji),l=ui.dot(ah),c=Ji.dot(Ji),f=Ji.dot(ah),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,p=(c*l-o*f)*u,g=(a*f-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return uh.setScalar(0),hh.setScalar(0),fh.setScalar(0),uh.fromBufferAttribute(e,t),hh.fromBufferAttribute(e,i),fh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(uh,s.x),a.addScaledVector(hh,s.y),a.addScaledVector(fh,s.z),a}static isFrontFacing(e,t,i,r){return ui.subVectors(i,t),Ji.subVectors(e,t),ui.cross(Ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),ui.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;ws.subVectors(r,i),As.subVectors(s,i),oh.subVectors(e,i);let l=ws.dot(oh),c=As.dot(oh);if(l<=0&&c<=0)return t.copy(i);lh.subVectors(e,r);let f=ws.dot(lh),h=As.dot(lh);if(f>=0&&h<=f)return t.copy(r);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(ws,a);ch.subVectors(e,s);let p=ws.dot(ch),g=As.dot(ch);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(As,o);let m=f*g-p*h;if(m<=0&&h-f>=0&&p-g>=0)return qp.subVectors(s,r),o=(h-f)/(h-f+(p-g)),t.copy(r).addScaledVector(qp,o);let d=1/(m+x+u);return a=x*d,o=u*d,t.copy(i).addScaledVector(ws,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Di=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(s,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xo.copy(i.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ta),Yo.subVectors(this.max,Ta),Cs.subVectors(e.a,Ta),Rs.subVectors(e.b,Ta),Ps.subVectors(e.c,Ta),xr.subVectors(Rs,Cs),yr.subVectors(Ps,Rs),Yr.subVectors(Cs,Ps);let t=[0,-xr.z,xr.y,0,-yr.z,yr.y,0,-Yr.z,Yr.y,xr.z,0,-xr.x,yr.z,0,-yr.x,Yr.z,0,-Yr.x,-xr.y,xr.x,0,-yr.y,yr.x,0,-Yr.y,Yr.x,0];return!dh(t,Cs,Rs,Ps,Yo)||(t=[1,0,0,0,1,0,0,0,1],!dh(t,Cs,Rs,Ps,Yo))?!1:(Jo.crossVectors(xr,yr),t=[Jo.x,Jo.y,Jo.z],dh(t,Cs,Rs,Ps,Yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new F,new F,new F,new F,new F,new F,new F,new F],hi=new F,Xo=new Di,Cs=new F,Rs=new F,Ps=new F,xr=new F,yr=new F,Yr=new F,Ta=new F,Yo=new F,Jo=new F,Jr=new F;function dh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Jr.fromArray(n,s);let o=r.x*Math.abs(Jr.x)+r.y*Math.abs(Jr.y)+r.z*Math.abs(Jr.z),l=e.dot(Jr),c=t.dot(Jr),f=i.dot(Jr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Bt=new F,Zo=new Ne,tx=0,Ct=class extends Li{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zh,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?Nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zo.fromBufferAttribute(this,t),Zo.applyMatrix3(e),this.setXY(t,Zo.x,Zo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wm(e,this.array)}};var ka=class extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ha=class extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ft=class extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}},nx=new Di,Ea=new F,ph=new F,Mr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):nx.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ea,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(ph)),this.expandByPoint(Ea.copy(e.center).sub(ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ix=0,Qn=new yt,mh=new Un,Is=new F,Nn=new Di,wa=new Di,en=new F,Ut=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gv(e)?Ha:ka)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];wa.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Nn.min,wa.min),Nn.expandByPoint(en),en.addVectors(Nn.max,wa.max),Nn.expandByPoint(en)):(Nn.expandByPoint(wa.min),Nn.expandByPoint(wa.max))}Nn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)en.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(en));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)en.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(e,c),en.add(Is)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ct(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new F,l[R]=new F;let f=new F,h=new F,u=new F,p=new Ne,g=new Ne,x=new Ne,m=new F,d=new F;function v(R,C,L){c[R]=c[C]=c[L]=1,f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,L),p.fromBufferAttribute(s,R),g.fromBufferAttribute(s,C),x.fromBufferAttribute(s,L),h.sub(f),u.sub(f),g.sub(p),x.sub(p);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(N),d.copy(u).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(N),o[R].add(m),o[C].add(m),o[L].add(m),l[R].add(d),l[C].add(d),l[L].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,C=b.length;R<C;++R){let L=b[R],N=L.start,B=L.count;for(let I=N,V=N+B;I<V;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new F,S=new F,M=new F,_=new F;function E(R){M.fromBufferAttribute(r,R),_.copy(M);let C=o[R];y.copy(C),y.sub(M.multiplyScalar(M.dot(C))).normalize(),S.crossVectors(_,C);let N=S.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,N)}for(let R=0,C=i.count;R<C;++R)c[R]&&E(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,f=new F,h=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*f;for(let d=0;d<f;d++)u[g++]=c[p++]}return new Ct(u,f,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let p=c[h];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],h=s[c];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$p(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$p(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function $p(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=is()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var wn=new F,Ga=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Nc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wm(e,this.data.array)}},gh=new F,rx=new F,sx=new Je,fi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=gh.subVectors(i,t).cross(rx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(gh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sx.getNormalMatrix(e),r=this.coplanarPoint(gh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ax=0,Sr=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Zs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ph,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},di=class extends Sr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ls,Aa=new F,Ds=new F,Ns=new F,Us=new Ne,Ca=new Ne,$m=new yt,Ko=new F,Ra=new F,jo=new F,Xp=new Ne,vh=new Ne,Yp=new Ne,Ni=class extends Un{constructor(e=new di){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pl(t,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new Ga(i,3,0,!1)),Ls.setAttribute("uv",new Ga(i,2,3,!1))}this.geometry=Ls,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),$m.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ns.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Qo(Ko.set(-.5,-.5,0),Ns,a,Ds,r,s),Qo(Ra.set(.5,-.5,0),Ns,a,Ds,r,s),Qo(jo.set(.5,.5,0),Ns,a,Ds,r,s),Xp.set(0,0),vh.set(1,0),Yp.set(1,1);let o=e.ray.intersectTriangle(Ko,Ra,jo,!1,Aa);if(o===null&&(Qo(Ra.set(-.5,.5,0),Ns,a,Ds,r,s),vh.set(0,1),o=e.ray.intersectTriangle(Ko,jo,Ra,!1,Aa),o===null))return;let l=e.ray.origin.distanceTo(Aa);l<e.near||l>e.far||t.push({distance:l,point:Aa.clone(),uv:Qi.getInterpolation(Aa,Ko,Ra,jo,Xp,vh,Yp,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Qo(n,e,t,i,r,s){Us.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Ca.x=s*Us.x-r*Us.y,Ca.y=r*Us.x+s*Us.y):Ca.copy(Us),n.copy(e),n.x+=Ca.x,n.y+=Ca.y,n.applyMatrix4($m)}var ji=new F,xh=new F,el=new F,tl=new F,Il=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){xh.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),tl.copy(this.origin).sub(xh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(el),o=tl.dot(this.direction),l=-tl.dot(el),c=tl.lengthSq(),f=Math.abs(1-a*a),h,u,p,g;if(f>0)if(h=a*l-o,u=a*o-l,g=s*f,h>=0)if(u>=-g)if(u<=g){let x=1/f;h*=x,u*=x,p=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*s+o)),u=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(h=Math.max(0,-(a*s+o)),u=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c);else u=a>0?-s:s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(xh).addScaledVector(el,u),p}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);let i=ji.dot(this.direction),r=ji.dot(ji)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,d=i.x-a.x,v=i.y-a.y,b=i.z-a.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(f),_,E,R,C,L,N,B,I,V,X,W,oe;if(y>=S&&y>=M?(R=l,N=h,V=g,oe=d,l>=0?(_=c,E=f,C=u,L=p,B=x,I=m,X=v,W=b):(_=f,E=c,C=p,L=u,B=m,I=x,X=b,W=v)):S>=M?(R=c,N=u,V=x,oe=v,c>=0?(_=f,E=l,C=p,L=h,B=m,I=g,X=b,W=d):(_=l,E=f,C=h,L=p,B=g,I=m,X=d,W=b)):(R=f,N=p,V=m,oe=b,f>=0?(_=l,E=c,C=h,L=u,B=g,I=x,X=d,W=v):(_=c,E=l,C=u,L=h,B=x,I=g,X=v,W=d)),R===0)return null;let Z=_/R,re=E/R,ae=1/R,$=C-Z*N,ne=L-re*N,k=B-Z*V,Q=I-re*V,le=X-Z*oe,ce=W-re*oe,se=le*Q-ce*k,Te=$*ce-ne*le,Fe=k*ne-Q*$;if(r){if(se<0||Te<0||Fe<0)return null}else if((se<0||Te<0||Fe<0)&&(se>0||Te>0||Fe>0))return null;let fe=se+Te+Fe;if(fe===0)return null;let Ye=ae*(se*N+Te*V+Fe*oe);return(fe>0?Ye<0:Ye>0)?null:this.at(Ye/fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends Sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jp=new yt,Zr=new Il,nl=new Mr,Zp=new F,il=new F,rl=new F,sl=new F,yh=new F,al=new F,Kp=new F,ol=new F,nt=class extends Un{constructor(e=new Ut,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){al.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=o[l],h=s[l];f!==0&&(yh.fromBufferAttribute(h,e),a?al.addScaledVector(yh,f):al.addScaledVector(yh.sub(t),f))}t.add(al)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(s),Zr.copy(e.ray).recast(e.near),!(nl.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(nl,Zp)===null||Zr.origin.distanceToSquared(Zp)>(e.far-e.near)**2))&&(Jp.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(Jp),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,S=b;y<S;y+=3){let M=o.getX(y),_=o.getX(y+1),E=o.getX(y+2);r=ll(this,d,e,i,c,f,h,M,_,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);r=ll(this,a,e,i,c,f,h,v,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,S=b;y<S;y+=3){let M=y,_=y+1,E=y+2;r=ll(this,d,e,i,c,f,h,M,_,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=m,b=m+1,y=m+2;r=ll(this,a,e,i,c,f,h,v,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function ox(n,e,t,i,r,s,a,o){let l;if(e.side===kt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ui,o),l===null)return null;ol.copy(o),ol.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:n}}function ll(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,il),n.getVertexPosition(l,rl),n.getVertexPosition(c,sl);let f=ox(n,e,t,i,il,rl,sl,Kp);if(f){let h=new F;Qi.getBarycoord(Kp,il,rl,sl,h),r&&(f.uv=Qi.getInterpolatedAttribute(r,o,l,c,h,new Ne)),s&&(f.uv1=Qi.getInterpolatedAttribute(s,o,l,c,h,new Ne)),a&&(f.normal=Qi.getInterpolatedAttribute(a,o,l,c,h,new F),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Qi.getNormal(il,rl,sl,u.normal),f.face=u,f.barycoord=h}return f}var jr=class extends cn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=nn,f=nn,h,u){super(null,a,o,l,c,f,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class extends Ct{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new yt,jp=new yt,cl=[],Qp=new Di,lx=new yt,Pa=new nt,Ia=new Mr,Va=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,lx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fs),Qp.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Qp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fs),Ia.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),e.ray.intersectsSphere(Ia)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fs),jp.multiplyMatrices(i,Fs),Pa.matrixWorld=jp,Pa.raycast(e,cl);for(let a=0,o=cl.length;a<o;a++){let l=cl[a];l.instanceId=s,l.object=this,t.push(l)}cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new jr(new Float32Array(r*this.count),r,this.count,ec,Rn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Kr=new Mr,cx=new Ne(.5,.5),ul=new F,Qr=class{constructor(e=new fi,t=new fi,i=new fi,r=new fi,s=new fi,a=new fi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],h=s[5],u=s[6],p=s[7],g=s[8],x=s[9],m=s[10],d=s[11],v=s[12],b=s[13],y=s[14],S=s[15];if(r[0].setComponents(c-a,p-f,d-g,S-v).normalize(),r[1].setComponents(c+a,p+f,d+g,S+v).normalize(),r[2].setComponents(c+o,p+h,d+x,S+b).normalize(),r[3].setComponents(c-o,p-h,d-x,S-b).normalize(),i)r[4].setComponents(l,u,m,y).normalize(),r[5].setComponents(c-l,p-u,d-m,S-y).normalize();else if(r[4].setComponents(c-l,p-u,d-m,S-y).normalize(),t===ei)r[5].setComponents(c+l,p+u,d+m,S+y).normalize();else if(t===Ua)r[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){Kr.center.set(0,0,0);let t=cx.distanceTo(e.center);return Kr.radius=.7071067811865476+t,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ul.x=r.normal.x>0?e.max.x:e.min.x,ul.y=r.normal.y>0?e.max.y:e.min.y,ul.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},em=new yt,Ll=class n{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];em.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Qr),i[r].setFromProjectionMatrix(em,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Qr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Wa=class extends cn{constructor(e=[],t=ts,i,r,s,a,o,l,c,f){super(e,t,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nr=class extends cn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ir=class extends cn{constructor(e,t,i=gi,r,s,a,o=nn,l=nn,c,f=tr,h=1){if(f!==tr&&f!==ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qa=class extends ir{constructor(e,t=gi,i=ts,r,s,a=nn,o=nn,l,c=tr){let f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$a=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pi=class n extends Ut{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(h,2));function g(x,m,d,v,b,y,S,M,_,E,R){let C=y/_,L=S/E,N=y/2,B=S/2,I=M/2,V=_+1,X=E+1,W=0,oe=0,Z=new F;for(let re=0;re<X;re++){let ae=re*L-B;for(let $=0;$<V;$++){let ne=$*C-N;Z[x]=ne*v,Z[m]=ae*b,Z[d]=I,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[d]=M>0?1:-1,f.push(Z.x,Z.y,Z.z),h.push($/_),h.push(1-re/E),W+=1}}for(let re=0;re<E;re++)for(let ae=0;ae<_;ae++){let $=u+ae+V*re,ne=u+ae+V*(re+1),k=u+(ae+1)+V*(re+1),Q=u+(ae+1)+V*re;l.push($,ne,Q),l.push(ne,k,Q),oe+=6}o.addGroup(p,oe,R),p+=oe,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xa=class n extends Ut{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new F,f=new Ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let p=i+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ni=class n extends Ut{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let f=[],h=[],u=[],p=[],g=0,x=[],m=i/2,d=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(p,2));function v(){let y=new F,S=new F,M=0,_=(t-e)/i;for(let E=0;E<=s;E++){let R=[],C=E/s,L=C*(t-e)+e;for(let N=0;N<=r;N++){let B=N/r,I=B*l+o,V=Math.sin(I),X=Math.cos(I);S.x=L*V,S.y=-C*i+m,S.z=L*X,h.push(S.x,S.y,S.z),y.set(V,_,X).normalize(),u.push(y.x,y.y,y.z),p.push(B,1-C),R.push(g++)}x.push(R)}for(let E=0;E<r;E++)for(let R=0;R<s;R++){let C=x[R][E],L=x[R+1][E],N=x[R+1][E+1],B=x[R][E+1];(e>0||R!==0)&&(f.push(C,L,B),M+=3),(t>0||R!==s-1)&&(f.push(L,N,B),M+=3)}c.addGroup(d,M,0),d+=M}function b(y){let S=g,M=new Ne,_=new F,E=0,R=y===!0?e:t,C=y===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,m*C,0),u.push(0,C,0),p.push(.5,.5),g++;let L=g;for(let N=0;N<=r;N++){let I=N/r*l+o,V=Math.cos(I),X=Math.sin(I);_.x=R*X,_.y=m*C,_.z=R*V,h.push(_.x,_.y,_.z),u.push(0,C,0),M.x=V*.5+.5,M.y=X*.5*C+.5,p.push(M.x,M.y),g++}for(let N=0;N<r;N++){let B=S+N,I=L+N;y===!0?f.push(I,I+1,B):f.push(I+1,I,B),E+=3}c.addGroup(d,E,y===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$s=class n extends ni{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Dl=class n extends Ut{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),c(i),f(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new F,y=new F,S=new F;for(let M=0;M<t.length;M+=3)p(t[M+0],b),p(t[M+1],y),p(t[M+2],S),l(b,y,S,v)}function l(v,b,y,S){let M=S+1,_=[];for(let E=0;E<=M;E++){_[E]=[];let R=v.clone().lerp(y,E/M),C=b.clone().lerp(y,E/M),L=M-E;for(let N=0;N<=L;N++)N===0&&E===M?_[E][N]=R:_[E][N]=R.clone().lerp(C,N/L)}for(let E=0;E<M;E++)for(let R=0;R<2*(M-E)-1;R++){let C=Math.floor(R/2);R%2===0?(u(_[E][C+1]),u(_[E+1][C]),u(_[E][C])):(u(_[E][C+1]),u(_[E+1][C+1]),u(_[E+1][C]))}}function c(v){let b=new F;for(let y=0;y<s.length;y+=3)b.x=s[y+0],b.y=s[y+1],b.z=s[y+2],b.normalize().multiplyScalar(v),s[y+0]=b.x,s[y+1]=b.y,s[y+2]=b.z}function f(){let v=new F;for(let b=0;b<s.length;b+=3){v.x=s[b+0],v.y=s[b+1],v.z=s[b+2];let y=m(v)/2/Math.PI+.5,S=d(v)/Math.PI+.5;a.push(y,1-S)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){let b=a[v+0],y=a[v+2],S=a[v+4],M=Math.max(b,y,S),_=Math.min(b,y,S);M>.9&&_<.1&&(b<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function p(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){let v=new F,b=new F,y=new F,S=new F,M=new Ne,_=new Ne,E=new Ne;for(let R=0,C=0;R<s.length;R+=9,C+=6){v.set(s[R+0],s[R+1],s[R+2]),b.set(s[R+3],s[R+4],s[R+5]),y.set(s[R+6],s[R+7],s[R+8]),M.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),E.set(a[C+4],a[C+5]),S.copy(v).add(b).add(y).divideScalar(3);let L=m(S);x(M,C+0,v,L),x(_,C+2,b,L),x(E,C+4,y,L)}}function x(v,b,y,S){S<0&&v.x===1&&(a[b]=v.x-1),y.x===0&&y.z===0&&(a[b]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var rr=class n extends Dl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var qt=class n extends Ut{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,h=e/o,u=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<f;d++){let v=d*u-a;for(let b=0;b<c;b++){let y=b*h-s;g.push(y,-v,0),x.push(0,0,1),m.push(b/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let b=v+c*d,y=v+c*(d+1),S=v+1+c*(d+1),M=v+1+c*d;p.push(b,y,M),p.push(y,S,M)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ya=class n extends Ut{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],f=[],h=e,u=(t-e)/r,p=new F,g=new Ne;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let d=s+m/i*a;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,f.push(g.x,g.y)}h+=u}for(let x=0;x<r;x++){let m=x*(i+1);for(let d=0;d<i;d++){let v=d+m,b=v,y=v+i+1,S=v+i+2,M=v+1;o.push(b,y,M),o.push(y,S,M)}}this.setIndex(o),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var zn=class n extends Ut{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new F,u=new F,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],b=d/i,y=a+b*o,S=e*Math.cos(y),M=Math.sqrt(e*e-S*S),_=0;d===0&&a===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let R=E/t,C=r+R*s;h.x=-M*Math.cos(C),h.y=S,h.z=M*Math.sin(C),g.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),m.push(R+_,1-b),v.push(c++)}f.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){let b=f[d][v+1],y=f[d][v],S=f[d+1][v],M=f[d+1][v+1];(d!==0||a>0)&&p.push(b,y,M),(d!==i-1||l<Math.PI)&&p.push(y,S,M)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function rs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(tm(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(tm(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function xn(n){let e={};for(let t=0;t<n.length;t++){let i=rs(n[t]);for(let r in i)e[r]=i[r]}return e}function tm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ux(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var ss={clone:rs,merge:xn},hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,at=class extends Sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hx,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=ux(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nl=class extends at{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ul=class extends Sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fl=class extends Sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Os(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function hl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Tr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ol=class extends Tr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mh:s=e,o=2*t-i;break;case Sh:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mh:a=e,l=2*i-t;break;case Sh:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,d=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let S=0;S!==o;++S)s[S]=d*a[f+S]+v*a[c+S]+b*a[l+S]+y*a[h+S];return s}},zl=class extends Tr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(r-t),h=1-f;for(let u=0;u!==o;++u)s[u]=a[c+u]*h+a[l+u]*f;return s}},Bl=class extends Tr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},kl=class extends Tr{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let g=(i-t)/(r-t),x=1-g;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*g;return s}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],d=p*u+g*2,v=h[d],b=h[d+1],y=e*u+g*2,S=f[y],M=f[y+1],_=px(i,t,v,S,r);s[g]=Xm(_,x,b,M,m)}return s}};function Xm(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function dx(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function px(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=Xm(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=dx(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Bn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),hl(e.settings)&&(i.settings={inTangents:Os(e.settings.inTangents,Array),outTangents:Os(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new kl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case El:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break;case _h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;hl(this.settings)&&(nm(this.settings.inTangents,e),nm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;hl(this.settings)&&(im(this.settings.inTangents,e),im(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Vv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===pl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,p=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[u+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,hl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function nm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function im(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=El;var Er=class extends Bn{constructor(e,t,i){super(e,t,i)}};Er.prototype.ValueTypeName="bool";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=Da;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Bn{constructor(e,t,i,r){super(e,t,i,r)}};Hl.prototype.ValueTypeName="color";var Gl=class extends Bn{constructor(e,t,i,r){super(e,t,i,r)}};Gl.prototype.ValueTypeName="number";var Vl=class extends Tr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)ti.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ja=class extends Bn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends Bn{constructor(e,t,i){super(e,t,i)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Da;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Bn{constructor(e,t,i,r){super(e,t,i,r)}};Wl.prototype.ValueTypeName="vector";var ql=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ym=new ql,$l=class{constructor(e){this.manager=e!==void 0?e:Ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var fl=new F,dl=new ti,Ri=new F,Za=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fl,dl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(fl,dl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_r=new F,rm=new Ne,sm=new Ne,vn=class extends Za{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ju*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wl*2*Math.atan(Math.tan(ju*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,rm,sm),t.subVectors(sm,rm)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ju*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xs=class extends Za{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ar=class extends Ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var zs=-90,Bs=1,Ys=class extends Un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn(zs,Bs,e,t);r.layers=this.layers,this.add(r);let s=new vn(zs,Bs,e,t);s.layers=this.layers,this.add(s);let a=new vn(zs,Bs,e,t);a.layers=this.layers,this.add(a);let o=new vn(zs,Bs,e,t);o.layers=this.layers,this.add(o);let l=new vn(zs,Bs,e,t);l.layers=this.layers,this.add(l);let c=new vn(zs,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(h,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Xl=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ka=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=mx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function mx(){this._document.hidden===!1&&this.reset()}var Qh="\\[\\]\\.:\\/",gx=new RegExp("["+Qh+"]","g"),ef="[^"+Qh+"]",vx="[^"+Qh.replace("\\.","")+"]",xx=/((?:WC+[\/:])*)/.source.replace("WC",ef),yx=/(WCOD+)?/.source.replace("WCOD",vx),_x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ef),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ef),Mx=new RegExp("^"+xx+yx+_x+bx+"$"),Sx=["material","materials","bones","map"],Th=class{constructor(e,t,i){let r=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gx,"")}static parseTrackName(e){let t=Mx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Sx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Th;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ST=new Float32Array(1);var Eh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};function tf(n,e,t,i){let r=Tx(i);switch(t){case Wh:return n*e;case ec:return n*e/r.components*r.byteLength;case tc:return n*e/r.components*r.byteLength;case Oi:return n*e*2/r.components*r.byteLength;case nc:return n*e*2/r.components*r.byteLength;case qh:return n*e*3/r.components*r.byteLength;case vi:return n*e*4/r.components*r.byteLength;case ic:return n*e*4/r.components*r.byteLength;case eo:case to:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:case oc:return Math.max(n,16)*Math.max(e,8)/4;case rc:case ac:return Math.max(n,8)*Math.max(e,8)/2;case lc:case cc:case hc:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uc:case ro:case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Rc:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ic:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case so:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tx(n){switch(n){case kn:case kh:return{byteLength:1,components:1};case js:case Hh:case Xt:return{byteLength:2,components:1};case jl:case Ql:return{byteLength:2,components:4};case gi:case Kl:case Rn:return{byteLength:4,components:1};case Gh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function g0(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function wx(n){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let f=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,f);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){let g=h[u],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,h[u]=x)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cx=`#ifdef USE_ALPHAHASH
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
#endif`,Rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dx=`#ifdef USE_AOMAP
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
#endif`,Nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ux=`#ifdef USE_BATCHING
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
#endif`,Fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kx=`#ifdef USE_IRIDESCENCE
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
#endif`,Hx=`#ifdef USE_BUMPMAP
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zx=`#define PI 3.141592653589793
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
} // validated`,Kx=`vec3 transformedNormal = objectNormal;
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
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ey=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ny="gl_FragColor = linearToOutputTexel( gl_FragColor );",iy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ry=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dy=`#ifdef USE_GRADIENTMAP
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
}`,py=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,my=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xy=`#ifdef USE_ENVMAP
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
#endif`,yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,by=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sy=`PhysicalMaterial material;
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
#endif`,Ty=`uniform sampler2D dfgLUT;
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
}`,Ey=`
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
#endif`,wy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fy=`#if defined( USE_POINTS_UV )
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
#endif`,Oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,By=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ky=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gy=`#ifdef USE_MORPHTARGETS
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
#endif`,Vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jy=`#ifdef USE_NORMALMAP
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
#endif`,Zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h_=`float getShadowMask() {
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
}`,f_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,p_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,__=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform float backgroundBlurriness;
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`#include <common>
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
}`,D_=`#if DEPTH_PACKING == 3200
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
}`,N_=`#define DISTANCE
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
}`,U_=`#define DISTANCE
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#define LAMBERT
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
}`,V_=`#define LAMBERT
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
}`,W_=`#define MATCAP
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
}`,q_=`#define MATCAP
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
}`,$_=`#define NORMAL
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
}`,X_=`#define NORMAL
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
}`,Y_=`#define PHONG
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
}`,J_=`#define PHONG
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
}`,Z_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,j_=`#define TOON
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
}`,Q_=`#define TOON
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
}`,eb=`uniform float size;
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
}`,tb=`uniform vec3 diffuse;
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
}`,nb=`#include <common>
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
}`,ib=`uniform vec3 color;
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
}`,rb=`uniform float rotation;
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
}`,sb=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Ax,alphahash_pars_fragment:Cx,alphamap_fragment:Rx,alphamap_pars_fragment:Px,alphatest_fragment:Ix,alphatest_pars_fragment:Lx,aomap_fragment:Dx,aomap_pars_fragment:Nx,batching_pars_vertex:Ux,batching_vertex:Fx,begin_vertex:Ox,beginnormal_vertex:zx,bsdfs:Bx,iridescence_fragment:kx,bumpmap_pars_fragment:Hx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Vx,clipping_planes_pars_vertex:Wx,clipping_planes_vertex:qx,color_fragment:$x,color_pars_fragment:Xx,color_pars_vertex:Yx,color_vertex:Jx,common:Zx,defaultnormal_vertex:Kx,displacementmap_pars_vertex:jx,displacementmap_vertex:Qx,emissivemap_fragment:ey,emissivemap_pars_fragment:ty,colorspace_fragment:ny,colorspace_pars_fragment:iy,envmap_fragment:ry,envmap_common_pars_fragment:sy,envmap_pars_fragment:ay,envmap_pars_vertex:oy,envmap_physical_pars_fragment:xy,envmap_vertex:ly,fog_vertex:cy,fog_pars_vertex:uy,fog_fragment:hy,fog_pars_fragment:fy,gradientmap_pars_fragment:dy,lightmap_pars_fragment:py,lights_lambert_fragment:my,lights_lambert_pars_fragment:gy,lights_pars_begin:vy,lights_toon_fragment:yy,lights_toon_pars_fragment:_y,lights_phong_fragment:by,lights_phong_pars_fragment:My,lights_physical_fragment:Sy,lights_physical_pars_fragment:Ty,lights_fragment_begin:Ey,lights_fragment_maps:wy,lights_fragment_end:Ay,lightprobes_pars_fragment:Cy,logdepthbuf_fragment:Ry,logdepthbuf_pars_fragment:Py,logdepthbuf_pars_vertex:Iy,logdepthbuf_vertex:Ly,map_fragment:Dy,map_pars_fragment:Ny,map_particle_fragment:Uy,map_particle_pars_fragment:Fy,metalnessmap_fragment:Oy,metalnessmap_pars_fragment:zy,morphinstance_vertex:By,morphcolor_vertex:ky,morphnormal_vertex:Hy,morphtarget_pars_vertex:Gy,morphtarget_vertex:Vy,normal_fragment_begin:Wy,normal_fragment_maps:qy,normal_pars_fragment:$y,normal_pars_vertex:Xy,normal_vertex:Yy,normalmap_pars_fragment:Jy,clearcoat_normal_fragment_begin:Zy,clearcoat_normal_fragment_maps:Ky,clearcoat_pars_fragment:jy,iridescence_pars_fragment:Qy,opaque_fragment:e_,packing:t_,premultiplied_alpha_fragment:n_,project_vertex:i_,dithering_fragment:r_,dithering_pars_fragment:s_,roughnessmap_fragment:a_,roughnessmap_pars_fragment:o_,shadowmap_pars_fragment:l_,shadowmap_pars_vertex:c_,shadowmap_vertex:u_,shadowmask_pars_fragment:h_,skinbase_vertex:f_,skinning_pars_vertex:d_,skinning_vertex:p_,skinnormal_vertex:m_,specularmap_fragment:g_,specularmap_pars_fragment:v_,tonemapping_fragment:x_,tonemapping_pars_fragment:y_,transmission_fragment:__,transmission_pars_fragment:b_,uv_pars_fragment:M_,uv_pars_vertex:S_,uv_vertex:T_,worldpos_vertex:E_,background_vert:w_,background_frag:A_,backgroundCube_vert:C_,backgroundCube_frag:R_,cube_vert:P_,cube_frag:I_,depth_vert:L_,depth_frag:D_,distance_vert:N_,distance_frag:U_,equirect_vert:F_,equirect_frag:O_,linedashed_vert:z_,linedashed_frag:B_,meshbasic_vert:k_,meshbasic_frag:H_,meshlambert_vert:G_,meshlambert_frag:V_,meshmatcap_vert:W_,meshmatcap_frag:q_,meshnormal_vert:$_,meshnormal_frag:X_,meshphong_vert:Y_,meshphong_frag:J_,meshphysical_vert:Z_,meshphysical_frag:K_,meshtoon_vert:j_,meshtoon_frag:Q_,points_vert:eb,points_frag:tb,shadow_vert:nb,shadow_frag:ib,sprite_vert:rb,sprite_frag:sb},we={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Bi={basic:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:xn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:xn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ge(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:xn([we.points,we.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:xn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:xn([we.common,we.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:xn([we.sprite,we.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:xn([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:xn([we.lights,we.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Bi.physical={uniforms:xn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Uc={r:0,b:0,g:0},ab=new yt,v0=new Je;v0.set(-1,0,0,0,1,0,0,0,1);function ob(n,e,t,i,r,s){let a=new Ge(0),o=r===!0?0:1,l,c,f=null,h=0,u=null;function p(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function g(v){let b=!1,y=p(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,b){let y=p(b);y&&y.isCubeTexture?(c===void 0&&(c=new nt(new pi(1,1,1),new at({name:"BackgroundCubeMaterial",uniforms:rs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ab.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(v0),c.material.toneMapped=ct.getTransfer(y.colorSpace)!==gt,(f!==y||h!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,h=y.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new nt(new qt(2,2),new at({name:"BackgroundMaterial",uniforms:rs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ct.getTransfer(y.colorSpace)!==gt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,h=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(Uc,jh(n)),t.buffers.color.setClear(Uc.r,Uc.g,Uc.b,b,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:x,dispose:d}}function lb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(L,N,B,I,V){let X=!1,W=h(L,I,B,N);s!==W&&(s=W,c(s.object)),X=p(L,I,B,V),X&&g(L,I,B,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(L,N,B,I),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function f(L){return n.deleteVertexArray(L)}function h(L,N,B,I){let V=I.wireframe===!0,X=i[N.id];X===void 0&&(X={},i[N.id]=X);let W=L.isInstancedMesh===!0?L.id:0,oe=X[W];oe===void 0&&(oe={},X[W]=oe);let Z=oe[B.id];Z===void 0&&(Z={},oe[B.id]=Z);let re=Z[V];return re===void 0&&(re=u(l()),Z[V]=re),re}function u(L){let N=[],B=[],I=[];for(let V=0;V<t;V++)N[V]=0,B[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:I,object:L,attributes:{},index:null}}function p(L,N,B,I){let V=s.attributes,X=N.attributes,W=0,oe=B.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let ae=V[Z],$=X[Z];if($===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),ae===void 0||ae.attribute!==$||$&&ae.data!==$.data)return!0;W++}return s.attributesNum!==W||s.index!==I}function g(L,N,B,I){let V={},X=N.attributes,W=0,oe=B.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let ae=X[Z];ae===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor));let $={};$.attribute=ae,ae&&ae.data&&($.data=ae.data),V[Z]=$,W++}s.attributes=V,s.attributesNum=W,s.index=I}function x(){let L=s.newAttributes;for(let N=0,B=L.length;N<B;N++)L[N]=0}function m(L){d(L,0)}function d(L,N){let B=s.newAttributes,I=s.enabledAttributes,V=s.attributeDivisors;B[L]=1,I[L]===0&&(n.enableVertexAttribArray(L),I[L]=1),V[L]!==N&&(n.vertexAttribDivisor(L,N),V[L]=N)}function v(){let L=s.newAttributes,N=s.enabledAttributes;for(let B=0,I=N.length;B<I;B++)N[B]!==L[B]&&(n.disableVertexAttribArray(B),N[B]=0)}function b(L,N,B,I,V,X,W){W===!0?n.vertexAttribIPointer(L,N,B,V,X):n.vertexAttribPointer(L,N,B,I,V,X)}function y(L,N,B,I){x();let V=I.attributes,X=B.getAttributes(),W=N.defaultAttributeValues;for(let oe in X){let Z=X[oe];if(Z.location>=0){let re=V[oe];if(re===void 0&&(oe==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),oe==="instanceColor"&&L.instanceColor&&(re=L.instanceColor)),re!==void 0){let ae=re.normalized,$=re.itemSize,ne=e.get(re);if(ne===void 0)continue;let k=ne.buffer,Q=ne.type,le=ne.bytesPerElement,ce=Q===n.INT||Q===n.UNSIGNED_INT||re.gpuType===Kl;if(re.isInterleavedBufferAttribute){let se=re.data,Te=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Fe=re.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let fe=0;fe<Z.locationSize;fe++)d(Z.location+fe,se.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let fe=0;fe<Z.locationSize;fe++)m(Z.location+fe);n.bindBuffer(n.ARRAY_BUFFER,k);for(let fe=0;fe<Z.locationSize;fe++)b(Z.location+fe,$/Z.locationSize,Q,ae,Te*le,(Fe+$/Z.locationSize*fe)*le,ce)}else{if(re.isInstancedBufferAttribute){for(let se=0;se<Z.locationSize;se++)d(Z.location+se,re.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let se=0;se<Z.locationSize;se++)m(Z.location+se);n.bindBuffer(n.ARRAY_BUFFER,k);for(let se=0;se<Z.locationSize;se++)b(Z.location+se,$/Z.locationSize,Q,ae,$*le,$/Z.locationSize*se*le,ce)}}else if(W!==void 0){let ae=W[oe];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(Z.location,ae);break;case 3:n.vertexAttrib3fv(Z.location,ae);break;case 4:n.vertexAttrib4fv(Z.location,ae);break;default:n.vertexAttrib1fv(Z.location,ae)}}}}v()}function S(){R();for(let L in i){let N=i[L];for(let B in N){let I=N[B];for(let V in I){let X=I[V];for(let W in X)f(X[W].object),delete X[W];delete I[V]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let B in N){let I=N[B];for(let V in I){let X=I[V];for(let W in X)f(X[W].object),delete X[W];delete I[V]}}delete i[L.id]}function _(L){for(let N in i){let B=i[N];for(let I in B){let V=B[I];if(V[L.id]===void 0)continue;let X=V[L.id];for(let W in X)f(X[W].object),delete X[W];delete V[L.id]}}}function E(L){for(let N in i){let B=i[N],I=L.isInstancedMesh===!0?L.id:0,V=B[I];if(V!==void 0){for(let X in V){let W=V[X];for(let oe in W)f(W[oe].object),delete W[oe];delete V[X]}delete B[I],Object.keys(B).length===0&&delete i[N]}}}function R(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function cb(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function ub(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==vi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===Xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==kn&&_!==Rn&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(qe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:S,samples:M}}function hb(n){let e=this,t=null,i=0,r=!1,s=!1,a=new fi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||i!==0||r;return r=u,i=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?f(null):c();else{let v=s?0:i,b=v*4,y=d.clippingState||null;l.value=y,y=f(g,u,b,p);for(let S=0;S!==b;++S)y[S]=t[S];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,y=p;b!==x;++b,y+=4)a.copy(h[b]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var lo=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Wa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pi(5,5,5),s=new at({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kt,blending:sr});s.uniforms.tEquirect.value=t;let a=new nt(r,s),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=ln),new Ys(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Jm=256,fb=3,db=20,x0=256,y0=16,pb=3,mb=new F,gb=new Ge,Oc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new nt(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=mb}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(gb));let m=new Ys(i,r,f);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jm,Gm(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===Ks?this._setSize(e.image.length===0?Jm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Zm(e,!1,!1),i=Math.log2(e)-fb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ts||e.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=jm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Km()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vb(),this._integrationMaterial=xb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/y0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-pb)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(x0*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yb());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function Zm(n,e,t){return new lo(n,{minFilter:mi,generateMipmaps:e,type:Xt,colorSpace:Ii,depthBuffer:t})}function co(n,e,t){return new at({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:kt,blending:sr,depthTest:!1,depthWrite:!1})}function vb(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${x0}u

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
	`)}function xb(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:y0}},`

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
	`)}function yb(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${db}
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
	`)}function Km(){return co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jm(){return co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _b(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===Yl||p===Jl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new lo(g.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Yl||p===Jl,x=p===ts||p===Ks;if(g||x){let m=t.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new Oc(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Oc(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function o(u,p){return p===Yl?u.mapping=ts:p===Jl&&(u.mapping=Ks),u}function l(u){let p=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function bb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&La("WebGLRenderer: "+i+" extension not supported."),r}}}function Mb(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function f(g){let x=g.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function h(g){let x=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?Ha:ka,y=new b(Math.ceil(v/3)*6,1),S=y.array;if(x!==null){let _=x.array;d=x.version;for(let E=0,R=0;E<v;E+=3){let C=_[E+0],L=_[E+1],N=_[E+2];S[R++]=C,S[R++]=L,S[R++]=L,S[R++]=N,S[R++]=N,S[R++]=C}}else{d=m.version;for(let _=0,E=0;_<v;_+=3){let R=_+0,C=_+1,L=_+2;S[E++]=R,S[E++]=C,S[E++]=C,S[E++]=L,S[E++]=L,S[E++]=R}}y.version=d;let M=s.get(g);M&&e.remove(M),s.set(g,y)}function u(g){let x=s.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&h(g)}else h(g);return s.get(g)}function p(){for(let g in r){let x=r[g].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function Sb(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,u){n.drawElements(i,u,s,h*a),t.update(u,i,1)}function c(h,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,h*a,p),t.update(u,i,p))}function f(h,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,h,0,p);let x=0;for(let m=0;m<p;m++)x+=u[m];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Tb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Eb(n,e,t){let i=new WeakMap,r=new Et;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==h){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*h),_=new za(M,y,S,h);_.type=Rn,_.needsUpdate=!0;let E=b*4;for(let C=0;C<h;C++){let L=m[C],N=d[C],B=v[C],I=y*S*4*C;for(let V=0;V<L.count;V++){let X=V*E;p===!0&&(r.fromBufferAttribute(L,V),M[I+X+0]=r.x,M[I+X+1]=r.y,M[I+X+2]=r.z,M[I+X+3]=0),g===!0&&(r.fromBufferAttribute(N,V),M[I+X+4]=r.x,M[I+X+5]=r.y,M[I+X+6]=r.z,M[I+X+7]=0),x===!0&&(r.fromBufferAttribute(B,V),M[I+X+8]=r.x,M[I+X+9]=r.y,M[I+X+10]=r.z,M[I+X+11]=B.itemSize===4?r.w:1)}}u={count:h,texture:_,size:new Ne(y,S)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function wb(n,e,t,i,r){let s=new WeakMap;function a(c){let f=r.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return u}function o(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Ab={[Lh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[Uh]:"ACES_FILMIC_TONE_MAPPING",[Oh]:"AGX_TONE_MAPPING",[zh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function Cb(n,e,t,i,r,s){let a=new Nt(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ut;f.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ft([0,2,0,0,2,0],2));let h=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new nt(f,h),p=new Xs(-1,1,1,-1,0,1),g=null,x=null,m=!1,d,v=null,b=[],y=!1;this.setSize=function(S,M){a.setSize(S,M),o!==null&&o.setSize(S,M),l!==null&&l.setSize(S,M);for(let _=0;_<b.length;_++){let E=b[_];E.setSize&&E.setSize(S,M)}},this.setEffects=function(S){b=S,y=b.length>0&&b[0].isRenderPass===!0;let M=a.width,_=a.height;b.length>0&&o===null&&(o=new Nt(M,_,{type:Xt,depthBuffer:!1,stencilBuffer:!1}),l=new Nt(M,_,{type:Xt,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&b.some(R=>R.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ir(M,_),s===!0&&(c.format=ar,c.type=ns)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let R=0;R<b.length;R++){let C=b[R];C.setSize&&C.setSize(M,_),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,M){if(m||S.toneMapping===Fi&&b.length===0)return!1;if(v=M,M!==null){let _=M.width,E=M.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return y===!1&&S.setRenderTarget(a),d=S.toneMapping,S.toneMapping=Fi,!0},this.hasRenderPass=function(){return y},this.end=function(S,M){S.toneMapping=d,m=!0;let _=a,E=o;for(let R=0;R<b.length;R++){let C=b[R];C.enabled!==!1&&(C.render(S,E,_,M),C.needsSwap!==!1&&(_=E,E=E===o?l:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,h.defines={},ct.getTransfer(g)===gt&&(h.defines.SRGB_TRANSFER="");let R=Ab[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(v),S.render(u,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}var _0=new cn,b0=new ir(1,1),M0=new qa(1),S0=new za,T0=new Rl,E0=new Wa,Qm=[],e0=[],t0=new Float32Array(16),n0=new Float32Array(9),i0=new Float32Array(4);function ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Qm[r];if(s===void 0&&(s=new Float32Array(r),Qm[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bc(n,e){let t=e0[e];t===void 0&&(t=new Int32Array(e),e0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Rb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function Ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function Lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function Db(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Yt(t,i))return;i0.set(i),n.uniformMatrix2fv(this.addr,!1,i0),Jt(t,i)}}function Nb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Yt(t,i))return;n0.set(i),n.uniformMatrix3fv(this.addr,!1,n0),Jt(t,i)}}function Ub(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Yt(t,i))return;t0.set(i),n.uniformMatrix4fv(this.addr,!1,t0),Jt(t,i)}}function Fb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function zb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function Bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function kb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function Gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function Vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function kc(n){return n.version===0&&(n.compareFunction=Jh,n.needsUpdate=!0),n}function Wb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=kc(b0):s=_0,t.setTexture2D(e||s,r)}function qb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||T0,r)}function $b(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=kc(M0):s=E0,t.setTextureCube(e||s,r)}function Xb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||S0,r)}function Yb(n){switch(n){case 5126:return Rb;case 35664:return Pb;case 35665:return Ib;case 35666:return Lb;case 35674:return Db;case 35675:return Nb;case 35676:return Ub;case 5124:case 35670:return Fb;case 35667:case 35671:return Ob;case 35668:case 35672:return zb;case 35669:case 35673:return Bb;case 5125:return kb;case 36294:return Hb;case 36295:return Gb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return qb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Xb}}function Jb(n,e){n.uniform1fv(this.addr,e)}function Zb(n,e){let t=ea(e,this.size,2);n.uniform2fv(this.addr,t)}function Kb(n,e){let t=ea(e,this.size,3);n.uniform3fv(this.addr,t)}function jb(n,e){let t=ea(e,this.size,4);n.uniform4fv(this.addr,t)}function Qb(n,e){let t=ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function eM(n,e){let t=ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tM(n,e){let t=ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nM(n,e){n.uniform1iv(this.addr,e)}function iM(n,e){n.uniform2iv(this.addr,e)}function rM(n,e){n.uniform3iv(this.addr,e)}function sM(n,e){n.uniform4iv(this.addr,e)}function aM(n,e){n.uniform1uiv(this.addr,e)}function oM(n,e){n.uniform2uiv(this.addr,e)}function lM(n,e){n.uniform3uiv(this.addr,e)}function cM(n,e){n.uniform4uiv(this.addr,e)}function uM(n,e,t){let i=this.cache,r=e.length,s=Bc(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=kc(b0):a=_0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function hM(n,e,t){let i=this.cache,r=e.length,s=Bc(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||T0,s[a])}function fM(n,e,t){let i=this.cache,r=e.length,s=Bc(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=kc(M0):a=E0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function dM(n,e,t){let i=this.cache,r=e.length,s=Bc(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||S0,s[a])}function pM(n){switch(n){case 5126:return Jb;case 35664:return Zb;case 35665:return Kb;case 35666:return jb;case 35674:return Qb;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return rM;case 35669:case 35673:return sM;case 5125:return aM;case 36294:return oM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return dM}}var sf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yb(t.type)}},af=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pM(t.type)}},of=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},nf=/(\w+)(\])?(\[|\.)?/g;function r0(n,e){n.seq.push(e),n.map[e.id]=e}function mM(n,e,t){let i=n.name,r=i.length;for(nf.lastIndex=0;;){let s=nf.exec(i),a=nf.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){r0(t,c===void 0?new sf(o,n,e):new af(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new of(o),r0(t,h)),t=h}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);mM(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function s0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var gM=37297,vM=0;function xM(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var a0=new Je;function yM(n){ct._getMatrix(a0,ct.workingColorSpace,n);let e=`mat3( ${a0.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Na:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function o0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+xM(n.getShaderSource(e),o)}else return s}function _M(n,e){let t=yM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bM={[Lh]:"Linear",[Dh]:"Reinhard",[Nh]:"Cineon",[Uh]:"ACESFilmic",[Oh]:"AgX",[zh]:"Neutral",[Fh]:"Custom"};function MM(n,e){let t=bM[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fc=new F;function SM(){ct.getLuminanceCoefficients(Fc);let n=Fc.x.toFixed(4),e=Fc.y.toFixed(4),t=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function EM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function oo(n){return n!==""}function l0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function c0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var AM=/^[ \t]*#include +<([\w\d./]+)>/gm;function lf(n){return n.replace(AM,CM)}function CM(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lf(t)}var RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(n){return n.replace(RM,PM)}function PM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function h0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var IM={[ja]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function LM(n){return IM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var DM={[Ks]:"ENVMAP_MODE_REFRACTION"};function NM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":DM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var UM={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[Am]:"ENVMAP_BLENDING_MIX",[Cm]:"ENVMAP_BLENDING_ADD"};function FM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":UM[n.combine]||"ENVMAP_BLENDING_NONE"}function OM(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=LM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=NM(t),h=FM(t),u=TM(t),p=EM(s),g=r.createProgram(),x,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(oo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(oo).join(`
`),m.length>0&&(m+=`
`)):(x=[h0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),m=[h0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?it.tonemapping_pars_fragment:"",t.toneMapping!==Fi?MM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,_M("linearToOutputTexel",t.outputColorSpace),SM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),a=lf(a),a=l0(a,t),a=c0(a,t),o=lf(o),o=l0(o,t),o=c0(o,t),a=u0(a),o=u0(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=d+x+a,b=d+m+o,y=s0(r,r.VERTEX_SHADER,v),S=s0(r,r.FRAGMENT_SHADER,b);r.attachShader(g,y),r.attachShader(g,S),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function M(C){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(g)||"",N=r.getShaderInfoLog(y)||"",B=r.getShaderInfoLog(S)||"",I=L.trim(),V=N.trim(),X=B.trim(),W=!0,oe=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,y,S);else{let Z=o0(r,y,"vertex"),re=o0(r,S,"fragment");$e("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+Z+`
`+re)}else I!==""?qe("WebGLProgram: Program Info Log:",I):(V===""||X==="")&&(oe=!1);oe&&(C.diagnostics={runnable:W,programLog:I,vertexShader:{log:V,prefix:x},fragmentShader:{log:X,prefix:m}})}r.deleteShader(y),r.deleteShader(S),_=new Qs(r,g),E=wM(r,g)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(g,gM)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=S,this}var zM=0,cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uf(e),t.set(e,i)),i}},uf=class{constructor(e){this.id=zM++,this.code=e,this.usedTimes=0}};function BM(n){return n===Oi||n===ro||n===so}function kM(n,e,t,i,r,s){let a=new Ba,o=new cf,l=new Set,c=[],f=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,E,R,C,L,N){let B=C.fog,I=L.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=e.get(_.envMap||V,X),oe=u[_.type],Z=i.precision;_.precision!==null&&(Z=i.getMaxPrecision(_.precision),Z!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));let re=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ae=re!==void 0?re.length:0,$=0;I.morphAttributes.position!==void 0&&($=1),I.morphAttributes.normal!==void 0&&($=2),I.morphAttributes.color!==void 0&&($=3);let ne,k,Q,le;if(oe){let Ee=Bi[oe];ne=Ee.vertexShader,k=Ee.fragmentShader}else{ne=_.vertexShader,k=_.fragmentShader;let Ee=o.getVertexShaderStage(_),vt=o.getFragmentShaderStage(_);o.update(_,Ee,vt),Q=Ee.id,le=vt.id}let ce=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),Te=L.isInstancedMesh===!0,Fe=L.isBatchedMesh===!0,fe=!!_.map,Ye=!!_.matcap,ze=!!W,Qe=ze&&W.isPMREMTexture===!0,wt=!!_.aoMap,Rt=!!_.lightMap,fn=!!_.bumpMap&&_.wireframe===!1,St=!!_.normalMap,Ci=!!_.displacementMap,Kt=!!_.emissiveMap,Jn=!!_.metalnessMap,Zn=!!_.roughnessMap,Kn=_.anisotropy>0,z=_.clearcoat>0,jn=_.diffuseRoughness>0,Pt=_.dispersion>0,It=_.retroreflectivity>0,Se=_.iridescence>0,Wt=_.sheen>0,ke=_.transmission>0,Ke=Kn&&!!_.anisotropyMap,P=z&&!!_.clearcoatMap,w=z&&!!_.clearcoatNormalMap,G=z&&!!_.clearcoatRoughnessMap,he=jn&&!!_.diffuseRoughnessMap,ie=Se&&!!_.iridescenceMap,ge=Se&&!!_.iridescenceThicknessMap,be=Wt&&!!_.sheenColorMap,j=Wt&&!!_.sheenRoughnessMap,ee=!!_.specularMap,xe=!!_.specularColorMap,D=!!_.specularIntensityMap,te=ke&&!!_.transmissionMap,K=ke&&!!_.thicknessMap,ye=!!_.gradientMap,pe=!!_.alphaMap,ve=_.alphaTest>0,Oe=!!_.alphaHash,tt=!!_.extensions,de=Fi;_.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(de=n.toneMapping);let Be=Qe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,et={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:ne,fragmentShader:k,defines:_.defines,customVertexShaderID:Q,customFragmentShaderID:le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:Fe,batchingColor:Fe&&L._colorsTexture!==null,instancing:Te,instancingColor:Te&&L.instanceColor!==null,instancingMorph:Te&&L.morphTexture!==null,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:fe,matcap:Ye,envMap:ze,envMapMode:ze&&W.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Be.length-1:null,envMapSize:Qe?Be[0].width:null,aoMap:wt,lightMap:Rt,bumpMap:fn,normalMap:St,displacementMap:Ci,emissiveMap:Kt,normalMapObjectSpace:St&&_.normalMapType===Im,normalMapTangentSpace:St&&_.normalMapType===$h,packedNormalMap:St&&_.normalMapType===$h&&BM(_.normalMap.format),metalnessMap:Jn,roughnessMap:Zn,anisotropy:Kn,anisotropyMap:Ke,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:jn,diffuseRoughnessMap:he,dispersion:Pt,retroreflection:It,iridescence:Se,iridescenceMap:ie,iridescenceThicknessMap:ge,sheen:Wt,sheenColorMap:be,sheenRoughnessMap:j,specularMap:ee,specularColorMap:xe,specularIntensityMap:D,transmission:ke,transmissionMap:te,thicknessMap:K,gradientMap:ye,opaque:_.transparent===!1&&_.blending===Zs&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:ve,alphaHash:Oe,combine:_.combine,mapUv:fe&&p(_.map.channel),aoMapUv:wt&&p(_.aoMap.channel),lightMapUv:Rt&&p(_.lightMap.channel),bumpMapUv:fn&&p(_.bumpMap.channel),normalMapUv:St&&p(_.normalMap.channel),displacementMapUv:Ci&&p(_.displacementMap.channel),emissiveMapUv:Kt&&p(_.emissiveMap.channel),metalnessMapUv:Jn&&p(_.metalnessMap.channel),roughnessMapUv:Zn&&p(_.roughnessMap.channel),anisotropyMapUv:Ke&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(_.sheenRoughnessMap.channel),specularMapUv:ee&&p(_.specularMap.channel),specularColorMapUv:xe&&p(_.specularColorMap.channel),specularIntensityMapUv:D&&p(_.specularIntensityMap.channel),transmissionMapUv:te&&p(_.transmissionMap.channel),thicknessMapUv:K&&p(_.thicknessMap.channel),alphaMapUv:pe&&p(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(St||Kn),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(fe||pe),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&St===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:$,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:fe&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===gt,decodeVideoTextureEmissive:Kt&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===gt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$t,flipSided:_.side===kt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:tt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&_.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)E.push(R),E.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(E,_),d(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function d(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let E=u[_.type],R;if(E){let C=Bi[E];R=ss.clone(C.uniforms)}else R=_.uniforms;return R}function b(_,E){let R=f.get(E);return R!==void 0?++R.usedTimes:(R=new OM(n,E,_,r),c.push(R),f.set(E,R)),R}function y(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:M}}function HM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function GM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function f0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function d0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,x,m,d){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:d},n[e]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=g,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=d),e++,v}function l(u,p,g,x,m,d,v){v.reversedDepth===!0&&(m=-m);let b=o(u,p,g,x,m,d);g.transmission>0?i.push(b):g.transparent===!0?r.push(b):t.push(b)}function c(u,p,g,x,m,d){let v=o(u,p,g,x,m,d);g.transmission>0?i.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function f(u,p){t.length>1&&t.sort(u||GM),i.length>1&&i.sort(p||f0),r.length>1&&r.sort(p||f0)}function h(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:f}}function VM(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new d0,n.set(i,[a])):r>=s.length?(a=new d0,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function WM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ge};break;case"SpotLight":t={position:new F,direction:new F,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function qM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $M=0;function XM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function YM(n){let e=new WM,t=qM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let r=new F,s=new yt,a=new yt;function o(c){let f=0,h=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,v=0,b=0,y=0,S=0,M=0,_=0,E=0,R=0,C=0;c.sort(XM);for(let N=0,B=c.length;N<B;N++){let I=c[N],V=I.color,X=I.intensity,W=I.distance,oe=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Oi?oe=I.shadow.map.texture:oe=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=V.r*X,h+=V.g*X,u+=V.b*X;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(I.sh.coefficients[Z],X);C++}else if(I.isSunLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let re=I.shadow,ae=t.get(I);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[g]=ae,i.sunShadowMap[g]=oe;let $=re.getViewportCount();for(let ne=0;ne<$;ne++)i.sunShadowMatrix[x+ne]=re.getMatrix(ne),i.sunShadowCascade[x+ne]=re._cascadeData[ne];x+=$,g++}i.sun[p]=Z,p++}else if(I.isDirectionalLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let re=I.shadow,ae=t.get(I);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize=re.mapSize,i.directionalShadow[m]=ae,i.directionalShadowMap[m]=oe,i.directionalShadowMatrix[m]=I.shadow.matrix,S++}i.directional[m]=Z,m++}else if(I.isSpotLight){let Z=e.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(V).multiplyScalar(X),Z.distance=W,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,i.spot[v]=Z;let re=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,re.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[v]=re.matrix,I.castShadow){let ae=t.get(I);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize=re.mapSize,i.spotShadow[v]=ae,i.spotShadowMap[v]=oe,_++}v++}else if(I.isRectAreaLight){let Z=e.get(I);Z.color.copy(V).multiplyScalar(X),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=Z,b++}else if(I.isPointLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let re=I.shadow,ae=t.get(I);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize=re.mapSize,ae.shadowCameraNear=re.camera.near,ae.shadowCameraFar=re.camera.far,i.pointShadow[d]=ae,i.pointShadowMap[d]=oe,i.pointShadowMatrix[d]=I.shadow.matrix,M++}i.point[d]=Z,d++}else if(I.isHemisphereLight){let Z=e.get(I);Z.skyColor.copy(I.color).multiplyScalar(X),Z.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[y]=Z,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let L=i.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==d||L.spotLength!==v||L.rectAreaLength!==b||L.hemiLength!==y||L.numSunShadows!==g||L.numDirectionalShadows!==S||L.numPointShadows!==M||L.numSpotShadows!==_||L.numSpotMaps!==E||L.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=m,i.spot.length=v,i.rectArea.length=b,i.point.length=d,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-R,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,L.sunLength=p,L.directionalLength=m,L.pointLength=d,L.spotLength=v,L.rectAreaLength=b,L.hemiLength=y,L.numSunShadows=g,L.numDirectionalShadows=S,L.numPointShadows=M,L.numSpotShadows=_,L.numSpotMaps=E,L.numLightProbes=C,i.version=$M++)}function l(c,f){let h=0,u=0,p=0,g=0,x=0,m=0,d=f.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let S=i.sun[h];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(d),h++}else if(y.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),u++}else if(y.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),g++}else if(y.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(d),a.identity(),s.copy(y.matrixWorld),s.premultiply(d),a.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:i}}function p0(n){let e=new YM(n),t=[],i=[],r=[];function s(h){f.camera=h,t.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),r.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(t,h)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function JM(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new p0(n),e.set(r,[o])):s>=a.length?(o=new p0(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KM=`uniform sampler2D shadow_pass;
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
}`,jM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],QM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],m0=new yt,ao=new F,rf=new F;function eS(n,e,t){let i=new Qr,r=new Ne,s=new Ne,a=new Et,o=new Ul,l=new Fl,c={},f=t.maxTextureSize,h={[Ui]:kt,[kt]:Ui,[$t]:$t},u=new at({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:ZM,fragmentShader:KM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let d=this.type;this.render=function(M,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===lm&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ja);let R=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),N=n.state;N.setBlending(sr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=d!==this.type;B&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=M.length;I<V;I++){let X=M[I],W=X.shadow;if(W===void 0){qe("WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let oe=W.getFrameExtents();r.multiply(oe),s.copy(W.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/oe.x),r.x=s.x*oe.x,W.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/oe.y),r.y=s.y*oe.y,W.mapSize.y=s.y));let Z=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Z,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Js){if(X.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Nt(r.x,r.y,{format:Oi,type:Xt,minFilter:ln,magFilter:ln,generateMipmaps:!1}),W.map.texture.name=X.name+".shadowMap",W.map.depthTexture=new ir(r.x,r.y,Rn),W.map.depthTexture.name=X.name+".shadowMapDepth",W.map.depthTexture.format=tr,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn}else X.isPointLight?(W.map=new lo(r.x),W.map.depthTexture=new qa(r.x,gi)):(W.map=new Nt(r.x,r.y),W.map.depthTexture=new ir(r.x,r.y,gi)),W.map.depthTexture.name=X.name+".shadowMap",W.map.depthTexture.format=tr,this.type===ja?(W.map.depthTexture.compareFunction=Z?Yh:Xh,W.map.depthTexture.minFilter=ln,W.map.depthTexture.magFilter=ln):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);let re=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();X.isPointLight!==!0&&W.updateMatrices(X,E);let ae=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let $=0;$<re;$++){let ne=W.getCamera($);if(X.isPointLight){let k=W.camera,Q=W.matrix,le=X.distance||k.far;le!==k.far&&(k.far=le,k.updateProjectionMatrix()),ao.setFromMatrixPosition(X.matrixWorld),k.position.copy(ao),rf.copy(k.position),rf.add(jM[$]),k.up.copy(QM[$]),k.lookAt(rf),k.updateMatrixWorld(),Q.makeTranslation(-ao.x,-ao.y,-ao.z),m0.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),W._frustum.setFromProjectionMatrix(m0,k.coordinateSystem,k.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,$),n.clear();else{$===0&&(n.setRenderTarget(W.map),n.clear());let k=W.getViewport($);a.set(s.x*k.x,s.y*k.y,s.x*k.z,s.y*k.w),N.viewport(a)}i=W.getFrustum($),y(_,E,ne,X,ae,this.type)}W.isPointLightShadow!==!0&&this.type===Js&&v(W,E),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(R,C,L)};function v(M,_){let E=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Nt(r.x,r.y,{format:Oi,type:Xt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(_,null,E,u,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(_,null,E,p,x,null)}function b(M,_,E,R){let C=null,L=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)C=L;else if(C=E.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=C.uuid,B=_.uuid,I=c[N];I===void 0&&(I={},c[N]=I);let V=I[B];V===void 0&&(V=C.clone(),I[B]=V,_.addEventListener("dispose",S)),C=V}if(C.visible=_.visible,C.wireframe=_.wireframe,R===Js?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:h[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=n.properties.get(C);N.light=E}return C}function y(M,_,E,R,C,L){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Js)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let I=e.update(M),V=M.material;if(Array.isArray(V)){let X=I.groups;for(let W=0,oe=X.length;W<oe;W++){let Z=X[W],re=V[Z.materialIndex];if(re&&re.visible){let ae=b(M,re,R,L);M.onBeforeShadow(n,M,_,E,I,ae,Z),n.renderBufferDirect(E,null,I,ae,M,Z),M.onAfterShadow(n,M,_,E,I,ae,Z)}}}else if(V.visible){let X=b(M,V,R,L);M.onBeforeShadow(n,M,_,E,I,X,null),n.renderBufferDirect(E,null,I,X,M,null),M.onAfterShadow(n,M,_,E,I,X,null)}}let B=M.children;for(let I=0,V=B.length;I<V;I++)y(B[I],_,E,R,C,L)}function S(M){M.target.removeEventListener("dispose",S);for(let E in c){let R=c[E],C=M.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function tS(n,e){function t(){let D=!1,te=new Et,K=null,ye=new Et(0,0,0,0);return{setMask:function(pe){K!==pe&&!D&&(n.colorMask(pe,pe,pe,pe),K=pe)},setLocked:function(pe){D=pe},setClear:function(pe,ve,Oe,tt,de){de===!0&&(pe*=tt,ve*=tt,Oe*=tt),te.set(pe,ve,Oe,tt),ye.equals(te)===!1&&(n.clearColor(pe,ve,Oe,tt),ye.copy(te))},reset:function(){D=!1,K=null,ye.set(-1,0,0,0)}}}function i(){let D=!1,te=!1,K=null,ye=null,pe=null;return{setReversed:function(ve){if(te!==ve){let Oe=e.get("EXT_clip_control");ve?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),te=ve;let tt=pe;pe=null,this.setClear(tt)}},getReversed:function(){return te},setTest:function(ve){ve?se(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(ve){K!==ve&&!D&&(n.depthMask(ve),K=ve)},setFunc:function(ve){if(te&&(ve=Hm[ve]),ye!==ve){switch(ve){case gl:n.depthFunc(n.NEVER);break;case vl:n.depthFunc(n.ALWAYS);break;case xl:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case _l:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case Ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=ve}},setLocked:function(ve){D=ve},setClear:function(ve){pe!==ve&&(pe=ve,te&&(ve=1-ve),n.clearDepth(ve))},reset:function(){D=!1,K=null,ye=null,pe=null,te=!1}}}function r(){let D=!1,te=null,K=null,ye=null,pe=null,ve=null,Oe=null,tt=null,de=null;return{setTest:function(Be){D||(Be?se(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(Be){te!==Be&&!D&&(n.stencilMask(Be),te=Be)},setFunc:function(Be,et,Ee){(K!==Be||ye!==et||pe!==Ee)&&(n.stencilFunc(Be,et,Ee),K=Be,ye=et,pe=Ee)},setOp:function(Be,et,Ee){(ve!==Be||Oe!==et||tt!==Ee)&&(n.stencilOp(Be,et,Ee),ve=Be,Oe=et,tt=Ee)},setLocked:function(Be){D=Be},setClear:function(Be){de!==Be&&(n.clearStencil(Be),de=Be)},reset:function(){D=!1,te=null,K=null,ye=null,pe=null,ve=null,Oe=null,tt=null,de=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,f={},h={},u={},p=new WeakMap,g=[],x=null,m=!1,d=null,v=null,b=null,y=null,S=null,M=null,_=null,E=new Ge(0,0,0),R=0,C=!1,L=null,N=null,B=null,I=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,oe=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=oe>=1):Z.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=oe>=2);let re=null,ae={},$=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),k=new Et().fromArray($),Q=new Et().fromArray(ne);function le(D,te,K,ye){let pe=new Uint8Array(4),ve=n.createTexture();n.bindTexture(D,ve),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<K;Oe++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(te+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return ve}let ce={};ce[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(Hs),fn(!1),St(wh),se(n.CULL_FACE),wt(sr);function se(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function Te(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function Fe(D,te){return u[D]!==te?(n.bindFramebuffer(D,te),u[D]=te,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=te),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=te),!0):!1}function fe(D,te){let K=g,ye=!1;if(D){K=p.get(te),K===void 0&&(K=[],p.set(te,K));let pe=D.textures;if(K.length!==pe.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,Oe=pe.length;ve<Oe;ve++)K[ve]=n.COLOR_ATTACHMENT0+ve;K.length=pe.length,ye=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ye=!0);ye&&n.drawBuffers(K)}function Ye(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let ze={[es]:n.FUNC_ADD,[um]:n.FUNC_SUBTRACT,[hm]:n.FUNC_REVERSE_SUBTRACT};ze[fm]=n.MIN,ze[dm]=n.MAX;let Qe={[pm]:n.ZERO,[mm]:n.ONE,[gm]:n.SRC_COLOR,[Rh]:n.SRC_ALPHA,[Mm]:n.SRC_ALPHA_SATURATE,[_m]:n.DST_COLOR,[xm]:n.DST_ALPHA,[vm]:n.ONE_MINUS_SRC_COLOR,[Ph]:n.ONE_MINUS_SRC_ALPHA,[bm]:n.ONE_MINUS_DST_COLOR,[ym]:n.ONE_MINUS_DST_ALPHA,[Sm]:n.CONSTANT_COLOR,[Tm]:n.ONE_MINUS_CONSTANT_COLOR,[Em]:n.CONSTANT_ALPHA,[wm]:n.ONE_MINUS_CONSTANT_ALPHA};function wt(D,te,K,ye,pe,ve,Oe,tt,de,Be){if(D===sr){m===!0&&(Te(n.BLEND),m=!1);return}if(m===!1&&(se(n.BLEND),m=!0),D!==cm){if(D!==d||Be!==C){if((v!==es||S!==es)&&(n.blendEquation(n.FUNC_ADD),v=es,S=es),Be)switch(D){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cr:n.blendFunc(n.ONE,n.ONE);break;case Ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",D);break}else switch(D){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ah:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",D);break}b=null,y=null,M=null,_=null,E.set(0,0,0),R=0,d=D,C=Be}return}pe=pe||te,ve=ve||K,Oe=Oe||ye,(te!==v||pe!==S)&&(n.blendEquationSeparate(ze[te],ze[pe]),v=te,S=pe),(K!==b||ye!==y||ve!==M||Oe!==_)&&(n.blendFuncSeparate(Qe[K],Qe[ye],Qe[ve],Qe[Oe]),b=K,y=ye,M=ve,_=Oe),(tt.equals(E)===!1||de!==R)&&(n.blendColor(tt.r,tt.g,tt.b,de),E.copy(tt),R=de),d=D,C=!1}function Rt(D,te){D.side===$t?Te(n.CULL_FACE):se(n.CULL_FACE);let K=D.side===kt;te&&(K=!K),fn(K),D.blending===Zs&&D.transparent===!1?wt(sr):wt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let ye=D.stencilWrite;o.setTest(ye),ye&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Kt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function fn(D){L!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),L=D)}function St(D){D!==am?(se(n.CULL_FACE),D!==N&&(D===wh?n.cullFace(n.BACK):D===om?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),N=D}function Ci(D){D!==B&&(W&&n.lineWidth(D),B=D)}function Kt(D,te,K){D?(se(n.POLYGON_OFFSET_FILL),(I!==te||V!==K)&&(I=te,V=K,a.getReversed()&&(te=-te,K=-K),n.polygonOffset(te,K))):Te(n.POLYGON_OFFSET_FILL)}function Jn(D){D?se(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function Zn(D){D===void 0&&(D=n.TEXTURE0+X-1),re!==D&&(n.activeTexture(D),re=D)}function Kn(D,te,K){K===void 0&&(re===null?K=n.TEXTURE0+X-1:K=re);let ye=ae[K];ye===void 0&&(ye={type:void 0,texture:void 0},ae[K]=ye),(ye.type!==D||ye.texture!==te)&&(re!==K&&(n.activeTexture(K),re=K),n.bindTexture(D,te||ce[D]),ye.type=D,ye.texture=te)}function z(){let D=ae[re];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function jn(){try{n.compressedTexImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function Pt(){try{n.compressedTexImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function It(){try{n.texSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function Se(){try{n.texSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function Ke(){try{n.texStorage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function P(){try{n.texStorage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function w(){try{n.texImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function G(){try{n.texImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function he(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function ie(D,te){h[D]!==te&&(n.pixelStorei(D,te),h[D]=te)}function ge(D){k.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),k.copy(D))}function be(D){Q.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Q.copy(D))}function j(D,te){let K=c.get(te);K===void 0&&(K=new WeakMap,c.set(te,K));let ye=K.get(D);ye===void 0&&(ye=n.getUniformBlockIndex(te,D.name),n.uniformBlockBinding(te,ye,ye),K.set(D,ye))}function ee(D,te,K){let pe=c.get(te).get(D);l[pe]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,K),l[pe]=K)}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},h={},re=null,ae={},u={},l={},p=new WeakMap,g=[],x=null,m=!1,d=null,v=null,b=null,y=null,S=null,M=null,_=null,E=new Ge(0,0,0),R=0,C=!1,L=null,N=null,B=null,I=null,V=null,k.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:se,disable:Te,bindFramebuffer:Fe,drawBuffers:fe,useProgram:Ye,setBlending:wt,setMaterial:Rt,setFlipSided:fn,setCullFace:St,setLineWidth:Ci,setPolygonOffset:Kt,setScissorTest:Jn,activeTexture:Zn,bindTexture:Kn,unbindTexture:z,compressedTexImage2D:jn,compressedTexImage3D:Pt,texImage2D:w,texImage3D:G,pixelStorei:ie,getParameter:he,updateUBOMapping:j,uniformBlockBinding:ee,texStorage2D:Ke,texStorage3D:P,texSubImage2D:It,texSubImage3D:Se,compressedTexSubImage2D:Wt,compressedTexSubImage3D:ke,scissor:ge,viewport:be,reset:xe}}function nS(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,f=new WeakMap,h=new Set,u,p=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,w){return m?new OffscreenCanvas(P,w):Fa("canvas")}function v(P,w,G){let he=1,ie=Ke(P);if((ie.width>G||ie.height>G)&&(he=G/Math.max(ie.width,ie.height)),he<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ge=Math.floor(he*ie.width),be=Math.floor(he*ie.height);u===void 0&&(u=d(ge,be));let j=w?d(ge,be):u;return j.width=ge,j.height=be,j.getContext("2d").drawImage(P,0,0,ge,be),qe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ge+"x"+be+")."),j}else return"data"in P&&qe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function b(P){return P.generateMipmaps}function y(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,w,G,he,ie,ge=!1){if(P!==null){if(n[P]!==void 0)return n[P];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let be;he&&(be=e.get("EXT_texture_norm16"),be||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===n.RED&&(G===n.FLOAT&&(j=n.R32F),G===n.HALF_FLOAT&&(j=n.R16F),G===n.UNSIGNED_BYTE&&(j=n.R8),G===n.UNSIGNED_SHORT&&be&&(j=be.R16_EXT),G===n.SHORT&&be&&(j=be.R16_SNORM_EXT)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.R8UI),G===n.UNSIGNED_SHORT&&(j=n.R16UI),G===n.UNSIGNED_INT&&(j=n.R32UI),G===n.BYTE&&(j=n.R8I),G===n.SHORT&&(j=n.R16I),G===n.INT&&(j=n.R32I)),w===n.RG&&(G===n.FLOAT&&(j=n.RG32F),G===n.HALF_FLOAT&&(j=n.RG16F),G===n.UNSIGNED_BYTE&&(j=n.RG8),G===n.UNSIGNED_SHORT&&be&&(j=be.RG16_EXT),G===n.SHORT&&be&&(j=be.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RG8UI),G===n.UNSIGNED_SHORT&&(j=n.RG16UI),G===n.UNSIGNED_INT&&(j=n.RG32UI),G===n.BYTE&&(j=n.RG8I),G===n.SHORT&&(j=n.RG16I),G===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGB8UI),G===n.UNSIGNED_SHORT&&(j=n.RGB16UI),G===n.UNSIGNED_INT&&(j=n.RGB32UI),G===n.BYTE&&(j=n.RGB8I),G===n.SHORT&&(j=n.RGB16I),G===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),G===n.UNSIGNED_INT&&(j=n.RGBA32UI),G===n.BYTE&&(j=n.RGBA8I),G===n.SHORT&&(j=n.RGBA16I),G===n.INT&&(j=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_SHORT&&be&&(j=be.RGB16_EXT),G===n.SHORT&&be&&(j=be.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),w===n.RGBA){let ee=ge?Na:ct.getTransfer(ie);G===n.FLOAT&&(j=n.RGBA32F),G===n.HALF_FLOAT&&(j=n.RGBA16F),G===n.UNSIGNED_BYTE&&(j=ee===gt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&be&&(j=be.RGBA16_EXT),G===n.SHORT&&be&&(j=be.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(P,w){let G;return P?w===null||w===gi||w===ns?G=n.DEPTH24_STENCIL8:w===Rn?G=n.DEPTH32F_STENCIL8:w===js&&(G=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===gi||w===ns?G=n.DEPTH_COMPONENT24:w===Rn?G=n.DEPTH_COMPONENT32F:w===js&&(G=n.DEPTH_COMPONENT16),G}function E(P,w){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==ln?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function R(P){let w=new WeakRef(P);i.get(P).__ref=w,g.add(w),x.register(P,w,w)}function C(P){let w=i.get(P).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function L(P){B(P.target)}function N(P){I(P.target)}function B(P){P.removeEventListener("dispose",L),C(P),X(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&h.delete(P)}function I(P){P.removeEventListener("dispose",N),C(P),oe(P)}function V(){for(let P of g){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):B(w))}g.clear(),h.clear()}function X(P){let w=i.get(P);if(w.__webglInit===void 0)return;let G=P.source,he=p.get(G);if(he){let ie=he[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&W(P),Object.keys(he).length===0&&p.delete(G)}i.remove(P)}function W(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let G=P.source,he=p.get(G);delete he[w.__cacheKey],a.memory.textures--}function oe(P){let w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&B(G),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let ge=0;ge<w.__webglFramebuffer[ie].length;ge++)n.deleteFramebuffer(w.__webglFramebuffer[ie][ge]);else n.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[ie]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let he=P.textures;for(let ie=0,ge=he.length;ie<ge;ie++){let be=i.get(he[ie]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),a.memory.textures--),i.remove(he[ie])}i.remove(P)}let Z=0;function re(){Z=0}function ae(){return Z}function $(P){Z=P}function ne(){let P=Z;return P>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,P}function k(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function Q(P,w){let G=i.get(P);if(P.isVideoTexture&&Wt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let he=P.image;if(he===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(G,P,w);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function le(P,w){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Rt(G,P,w);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function ce(P,w){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Rt(G,P,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function se(P,w){let G=i.get(P);if(P.version>0&&G.__version!==P.version){fn(G,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}let Te={[Sl]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Tl]:n.MIRRORED_REPEAT},Fe={[nn]:n.NEAREST,[Rm]:n.NEAREST_MIPMAP_NEAREST,[Qa]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[Zl]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},fe={[Dm]:n.NEVER,[Jh]:n.ALWAYS,[Nm]:n.LESS,[Xh]:n.LEQUAL,[Um]:n.EQUAL,[Yh]:n.GEQUAL,[Fm]:n.GREATER,[Om]:n.NOTEQUAL};function Ye(P,w){if(w.type===Rn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ln||w.magFilter===Zl||w.magFilter===Qa||w.magFilter===mi||w.minFilter===ln||w.minFilter===Zl||w.minFilter===Qa||w.minFilter===mi)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Te[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Te[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Te[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Fe[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Fe[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,fe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===nn||w.minFilter!==Qa&&w.minFilter!==mi||w.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ze(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L),R(w));let he=w.source,ie=p.get(he);ie===void 0&&(ie={},p.set(he,ie));let ge=k(w);if(ge!==P.__cacheKey){ie[ge]===void 0&&(ie[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ie[ge].usedTimes++;let be=ie[P.__cacheKey];be!==void 0&&(ie[P.__cacheKey].usedTimes--,be.usedTimes===0&&W(w)),P.__cacheKey=ge,P.__webglTexture=ie[ge].texture}return G}function Qe(P,w,G){return Math.floor(Math.floor(P/G)/w)}function wt(P,w,G,he){let ge=P.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,he,w.data);else{ge.sort((D,te)=>D.start-te.start);let be=0;for(let D=1;D<ge.length;D++){let te=ge[be],K=ge[D],ye=te.start+te.count,pe=Qe(K.start,w.width,4),ve=Qe(te.start,w.width,4);K.start<=ye+1&&pe===ve&&Qe(K.start+K.count-1,w.width,4)===pe?te.count=Math.max(te.count,K.start+K.count-te.start):(++be,ge[be]=K)}ge.length=be+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let D=0,te=ge.length;D<te;D++){let K=ge[D],ye=Math.floor(K.start/4),pe=Math.ceil(K.count/4),ve=ye%w.width,Oe=Math.floor(ye/w.width),tt=pe,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,ve,Oe,tt,de,G,he,w.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function Rt(P,w,G){let he=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=n.TEXTURE_3D);let ie=ze(P,w),ge=w.source;t.bindTexture(he,P.__webglTexture,n.TEXTURE0+G);let be=i.get(ge);if(ge.version!==be.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let de=ct.getPrimaries(ct.workingColorSpace),Be=w.colorSpace===Hn?null:ct.getPrimaries(w.colorSpace),et=w.colorSpace===Hn||de===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ee=v(w.image,!1,r.maxTextureSize);ee=ke(w,ee);let xe=s.convert(w.format,w.colorSpace),D=s.convert(w.type),te=M(w.internalFormat,xe,D,w.normalized,w.colorSpace,w.isVideoTexture);Ye(he,w);let K,ye=w.mipmaps,pe=w.isVideoTexture!==!0,ve=be.__version===void 0||ie===!0,Oe=ge.dataReady,tt=E(w,ee);if(w.isDepthTexture)te=_(w.format===ar,w.type),ve&&(pe?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,xe,D,null));else if(w.isDataTexture)if(ye.length>0){pe&&ve&&t.texStorage2D(n.TEXTURE_2D,tt,te,ye[0].width,ye[0].height);for(let de=0,Be=ye.length;de<Be;de++)K=ye[de],pe?Oe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,K.width,K.height,xe,D,K.data):t.texImage2D(n.TEXTURE_2D,de,te,K.width,K.height,0,xe,D,K.data);w.generateMipmaps=!1}else pe?(ve&&t.texStorage2D(n.TEXTURE_2D,tt,te,ee.width,ee.height),Oe&&wt(w,ee,xe,D)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,xe,D,ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){pe&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,te,ye[0].width,ye[0].height,ee.depth);for(let de=0,Be=ye.length;de<Be;de++)if(K=ye[de],w.format!==vi)if(xe!==null)if(pe){if(Oe)if(w.layerUpdates.size>0){let et=tf(K.width,K.height,w.format,w.type);for(let Ee of w.layerUpdates){let vt=K.data.subarray(Ee*et/K.data.BYTES_PER_ELEMENT,(Ee+1)*et/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ee,K.width,K.height,1,xe,vt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,K.width,K.height,ee.depth,xe,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,te,K.width,K.height,ee.depth,0,K.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,K.width,K.height,ee.depth,xe,D,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,te,K.width,K.height,ee.depth,0,xe,D,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{pe&&ve&&t.texStorage2D(n.TEXTURE_2D,tt,te,ye[0].width,ye[0].height);for(let de=0,Be=ye.length;de<Be;de++)K=ye[de],w.format!==vi?xe!==null?pe?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,K.width,K.height,xe,K.data):t.compressedTexImage2D(n.TEXTURE_2D,de,te,K.width,K.height,0,K.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Oe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,K.width,K.height,xe,D,K.data):t.texImage2D(n.TEXTURE_2D,de,te,K.width,K.height,0,xe,D,K.data)}else if(w.isDataArrayTexture)if(pe){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,te,ee.width,ee.height,ee.depth),Oe)if(w.layerUpdates.size>0){let de=tf(ee.width,ee.height,w.format,w.type);for(let Be of w.layerUpdates){let et=ee.data.subarray(Be*de/ee.data.BYTES_PER_ELEMENT,(Be+1)*de/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Be,ee.width,ee.height,1,xe,D,et)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,D,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,xe,D,ee.data);else if(w.isData3DTexture)pe?(ve&&t.texStorage3D(n.TEXTURE_3D,tt,te,ee.width,ee.height,ee.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,D,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,xe,D,ee.data);else if(w.isFramebufferTexture){if(ve)if(pe)t.texStorage2D(n.TEXTURE_2D,tt,te,ee.width,ee.height);else{let de=ee.width,Be=ee.height;for(let et=0;et<tt;et++)t.texImage2D(n.TEXTURE_2D,et,te,de,Be,0,xe,D,null),de>>=1,Be>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let de=n.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),ee.parentNode!==de){de.appendChild(ee),h.add(w),de.onpaint=Be=>{let et=Be.changedElements;for(let Ee of h)et.includes(Ee.image)&&(Ee.needsUpdate=!0)},de.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let et=n.RGBA,Ee=n.RGBA,vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,et,Ee,vt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ye.length>0){if(pe&&ve){let de=Ke(ye[0]);t.texStorage2D(n.TEXTURE_2D,tt,te,de.width,de.height)}for(let de=0,Be=ye.length;de<Be;de++)K=ye[de],pe?Oe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,xe,D,K):t.texImage2D(n.TEXTURE_2D,de,te,xe,D,K);w.generateMipmaps=!1}else if(pe){if(ve){let de=Ke(ee);t.texStorage2D(n.TEXTURE_2D,tt,te,de.width,de.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,D,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,xe,D,ee);b(w)&&w.mipmapsAutoUpdate===!0&&y(he),be.__version=ge.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function fn(P,w,G){if(w.image.length!==6)return;let he=ze(P,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let ge=i.get(ie);if(ie.version!==ge.__version||he===!0){t.activeTexture(n.TEXTURE0+G);let be=ct.getPrimaries(ct.workingColorSpace),j=w.colorSpace===Hn?null:ct.getPrimaries(w.colorSpace),ee=w.colorSpace===Hn||be===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let xe=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,te=[];for(let Ee=0;Ee<6;Ee++)!xe&&!D?te[Ee]=v(w.image[Ee],!0,r.maxCubemapSize):te[Ee]=D?w.image[Ee].image:w.image[Ee],te[Ee]=ke(w,te[Ee]);let K=te[0],ye=s.convert(w.format,w.colorSpace),pe=s.convert(w.type),ve=M(w.internalFormat,ye,pe,w.normalized,w.colorSpace),Oe=w.isVideoTexture!==!0,tt=ge.__version===void 0||he===!0,de=ie.dataReady,Be=E(w,K);Ye(n.TEXTURE_CUBE_MAP,w);let et;if(w.isDepthTexture){if(ve=_(w.format===ar,w.type),tt)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,K.width,K.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,K.width,K.height,0,ye,pe,null)}else if(xe){Oe&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ve,K.width,K.height);for(let Ee=0;Ee<6;Ee++){et=te[Ee].mipmaps;for(let vt=0;vt<et.length;vt++){let jt=et[vt];w.format!==vi?ye!==null?Oe?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,0,0,jt.width,jt.height,ye,jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,ve,jt.width,jt.height,0,jt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,0,0,jt.width,jt.height,ye,pe,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,ve,jt.width,jt.height,0,ye,pe,jt.data)}}}else{if(et=w.mipmaps,Oe&&tt){et.length>0&&Be++;let Ee=Ke(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ve,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(D){Oe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,te[Ee].width,te[Ee].height,ye,pe,te[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,te[Ee].width,te[Ee].height,0,ye,pe,te[Ee].data);for(let vt=0;vt<et.length;vt++){let pr=et[vt].image[Ee].image;Oe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,0,0,pr.width,pr.height,ye,pe,pr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,ve,pr.width,pr.height,0,ye,pe,pr.data)}}else{Oe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ye,pe,te[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,ye,pe,te[Ee]);for(let vt=0;vt<et.length;vt++){let jt=et[vt];Oe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,0,0,ye,pe,jt.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,ve,ye,pe,jt.image[Ee])}}}b(w)&&w.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ge.__version=ie.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function St(P,w,G,he,ie,ge){let be=s.convert(G.format,G.colorSpace),j=s.convert(G.type),ee=M(G.internalFormat,be,j,G.normalized,G.colorSpace),xe=i.get(w),D=i.get(G);if(D.__renderTarget=w,!xe.__hasExternalTextures){let te=Math.max(1,w.width>>ge),K=Math.max(1,w.height>>ge);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ge,ee,te,K,w.depth,0,be,j,null):t.texImage2D(ie,ge,ee,te,K,0,be,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Se(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ie,D.__webglTexture,0,It(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ie,D.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ci(P,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let he=w.depthTexture,ie=he&&he.isDepthTexture?he.type:null,ge=_(w.stencilBuffer,ie),be=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(w),ge,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(w),ge,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ge,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,P)}else{let he=w.textures;for(let ie=0;ie<he.length;ie++){let ge=he[ie],be=s.convert(ge.format,ge.colorSpace),j=s.convert(ge.type),ee=M(ge.internalFormat,be,j,ge.normalized,ge.colorSpace);Se(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(w),ee,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(w),ee,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ee,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Kt(P,w,G){let he=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(w.depthTexture);ie.__renderTarget=w;let ge=he?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||ge.width!==w.width||ge.height!==w.height)&&(ge.width=w.width,ge.height=w.height,w.depthTexture.needsUpdate=!0),he?se(w.depthTexture,0):Q(w.depthTexture,0);let be=ie.__webglTexture,j=It(w),ee=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,xe=w.depthTexture.format===ar?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===tr)Se(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ee,be,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ee,be,0);else if(w.depthTexture.format===ar)Se(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ee,be,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ee,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jn(P){let w=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let he=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",ie)};he.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=he}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let he=0;he<6;he++)Kt(w.__webglFramebuffer[he],P,he);else P.texture.mipmaps.length>0?Kt(w.__webglFramebuffer[0],P,0):Kt(w.__webglFramebuffer,P,0);else if(G){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=n.createRenderbuffer(),Ci(w.__webglDepthbuffer[he],P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ge)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Ci(w.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Zn(P,w,G){let he=i.get(P);w!==void 0&&St(he.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Jn(P)}function Kn(P){let w=P.texture,G=i.get(P),he=i.get(w);P.addEventListener("dispose",N),R(P);let ie=P.textures,ge=P.isWebGLCubeRenderTarget===!0,be=ie.length>1;if(be||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=w.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let ee=0;ee<w.mipmaps.length;ee++)G.__webglFramebuffer[j][ee]=n.createFramebuffer()}else G.__webglFramebuffer[j]=n.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[j]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(be)for(let j=0,ee=ie.length;j<ee;j++){let xe=i.get(ie[j]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Se(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<ie.length;j++){let ee=ie[j];G.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let xe=s.convert(ee.format,ee.colorSpace),D=s.convert(ee.type),te=M(ee.internalFormat,xe,D,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),K=It(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,te,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,G.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ci(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)St(G.__webglFramebuffer[j][ee],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else St(G.__webglFramebuffer[j],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(w)?y(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(be){for(let j=0,ee=ie.length;j<ee;j++){let xe=ie[j],D=i.get(xe),te=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,D.__webglTexture),Ye(te,xe),St(G.__webglFramebuffer,P,xe,n.COLOR_ATTACHMENT0+j,te,0),b(xe)&&y(te)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,he.__webglTexture),Ye(j,w),w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)St(G.__webglFramebuffer[ee],P,w,n.COLOR_ATTACHMENT0,j,ee);else St(G.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,j,0);b(w)?y(j):w.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Jn(P)}function z(P){let w=P.textures;for(let G=0,he=w.length;G<he;G++){let ie=w[G];if(b(ie)&&ie.mipmapsAutoUpdate===!0){let ge=S(P),be=i.get(ie).__webglTexture;t.bindTexture(ge,be),y(ge),t.unbindTexture()}}}let jn=[];function Pt(P){if(P.samples>0){if(Se(P)===!1){let w=P.textures,G=P.width,he=P.height,ie=n.COLOR_BUFFER_BIT,ge=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(P),j=w.length>1;if(j)for(let xe=0;xe<w.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let xe=0;xe<w.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let D=i.get(w[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,G,he,0,0,G,he,ie,n.NEAREST),l===!0&&(jn.length=0,jn.push(n.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&jn.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let xe=0;xe<w.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let D=i.get(w[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function It(P){return Math.min(r.maxSamples,P.samples)}function Se(P){let w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Wt(P){let w=a.render.frame;f.get(P)!==w&&(f.set(P,w),P.update())}function ke(P,w){let G=P.colorSpace,he=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ii&&G!==Hn&&(ct.getTransfer(G)===gt?(he!==vi||ie!==kn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",G)),w}function Ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=re,this.getTextureUnits=ae,this.setTextureUnits=$,this.setTexture2D=Q,this.setTexture2DArray=le,this.setTexture3D=ce,this.setTextureCube=se,this.rebindTextures=Zn,this.setupRenderTarget=Kn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Jn,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Se,this.dispose=V}function iS(n,e){function t(i,r=Hn){let s,a=ct.getTransfer(r);if(i===kn)return n.UNSIGNED_BYTE;if(i===jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kh)return n.BYTE;if(i===Hh)return n.SHORT;if(i===js)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===Xt)return n.HALF_FLOAT;if(i===Wh)return n.ALPHA;if(i===qh)return n.RGB;if(i===vi)return n.RGBA;if(i===tr)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===ec)return n.RED;if(i===tc)return n.RED_INTEGER;if(i===Oi)return n.RG;if(i===nc)return n.RG_INTEGER;if(i===ic)return n.RGBA_INTEGER;if(i===eo||i===to||i===no||i===io)if(a===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===to)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rc||i===sc||i===ac||i===oc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===rc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ac)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lc||i===cc||i===uc||i===hc||i===fc||i===ro||i===dc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===lc||i===cc)return a===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===uc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===hc)return s.COMPRESSED_R11_EAC;if(i===fc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ro)return s.COMPRESSED_RG11_EAC;if(i===dc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pc||i===mc||i===gc||i===vc||i===xc||i===yc||i===_c||i===bc||i===Mc||i===Sc||i===Tc||i===Ec||i===wc||i===Ac)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===pc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_c)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ec)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wc)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ac)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cc||i===Rc||i===Pc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Cc)return a===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ic||i===Lc||i===so||i===Dc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ic)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===so)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var rS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sS=`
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

}`,hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new at({vertexShader:rS,fragmentShader:sS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ff=class extends Li{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new hf,d={},v=t.getContextAttributes(),b=null,y=null,S=[],M=[],_=new Ne,E=null,R=null,C=new vn;C.viewport=new Et;let L=new vn;L.viewport=new Et;let N=[C,L],B=new Xl,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=S[k];return Q===void 0&&(Q=new Ws,S[k]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=S[k];return Q===void 0&&(Q=new Ws,S[k]=Q),Q.getGripSpace()},this.getHand=function(k){let Q=S[k];return Q===void 0&&(Q=new Ws,S[k]=Q),Q.getHandSpace()};function X(k){let Q=M.indexOf(k.inputSource);if(Q===-1)return;let le=S[Q];le!==void 0&&(le.update(k.inputSource,k.frame,c||a),le.dispatchEvent({type:k.type,data:k.inputSource}))}function W(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",oe);for(let k=0;k<S.length;k++){let Q=M[k];Q!==null&&(M[k]=null,S[k].disconnect(Q))}I=null,V=null,m.reset();for(let k in d)delete d[k];if(e.setRenderTarget(b),p=null,u=null,h=null,r=null,y=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),R!==null){let k=R.camera;k.fov=R.fov,k.zoom=R.zoom,k.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",W),r.addEventListener("inputsourceschange",oe),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ce=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?ar:tr,ce=v.stencil?ns:gi);let Te={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Te),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Nt(u.textureWidth,u.textureHeight,{format:vi,type:kn,depthTexture:new ir(u.textureWidth,u.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Nt(p.framebufferWidth,p.framebufferHeight,{format:vi,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(k){for(let Q=0;Q<k.removed.length;Q++){let le=k.removed[Q],ce=M.indexOf(le);ce>=0&&(M[ce]=null,S[ce].disconnect(le))}for(let Q=0;Q<k.added.length;Q++){let le=k.added[Q],ce=M.indexOf(le);if(ce===-1){for(let Te=0;Te<S.length;Te++)if(Te>=M.length){M.push(le),ce=Te;break}else if(M[Te]===null){M[Te]=le,ce=Te;break}if(ce===-1)break}let se=S[ce];se&&se.connect(le)}}function Z(k,Q){Q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let Q=k.near,le=k.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(le=m.depthFar)),B.near=L.near=C.near=Q,B.far=L.far=C.far=le,(I!==B.near||V!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,V=B.far),B.layers.mask=k.layers.mask|6,C.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let ce=k.parent,se=B.cameras;Z(B,ce);for(let Te=0;Te<se.length;Te++)Z(se[Te],ce);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&k.isPerspectiveCamera&&(R={camera:k,fov:k.fov,zoom:k.zoom}),re(k,B,ce)};function re(k,Q,le){le===null?k.matrix.copy(Q.matrixWorld):(k.matrix.copy(le.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=wl*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(k){return d[k]};let ae=null;function $(k,Q){if(f=Q.getViewerPose(c||a),g=Q,f!==null){let le=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ce=!1;le.length!==B.cameras.length&&(B.cameras.length=0,ce=!0);for(let fe=0;fe<le.length;fe++){let Ye=le[fe],ze=null;if(p!==null)ze=p.getViewport(Ye);else{let wt=h.getViewSubImage(u,Ye);ze=wt.viewport,fe===0&&(e.setRenderTargetTextures(y,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(y))}let Qe=N[fe];Qe===void 0&&(Qe=new vn,Qe.layers.enable(fe),Qe.viewport=new Et,N[fe]=Qe),Qe.matrix.fromArray(Ye.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(Ye.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(ze.x,ze.y,ze.width,ze.height),fe===0&&(B.matrix.copy(Qe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ce===!0&&B.cameras.push(Qe)}let se=r.enabledFeatures;if(se&&se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let fe=h.getDepthInformation(le[0]);fe&&fe.isValid&&fe.texture&&m.init(fe,r.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let fe=0;fe<le.length;fe++){let Ye=le[fe].camera;if(Ye){let ze=d[Ye];ze||(ze=new $a,d[Ye]=ze);let Qe=h.getCameraImage(Ye);ze.sourceTexture=Qe}}}}for(let le=0;le<S.length;le++){let ce=M[le],se=S[le];ce!==null&&se!==void 0&&se.update(ce,Q,c||a)}ae&&ae(k,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let ne=new g0;ne.setAnimationLoop($),this.setAnimationLoop=function(k){ae=k},this.dispose=function(){}}},aS=new yt,w0=new Je;w0.set(-1,0,0,0,1,0,0,0,1);function oS(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,jh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,v,b,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(m,d):d.isMeshLambertMaterial?(s(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),f(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,v,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===kt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===kt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(aS.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(w0),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===kt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function lS(n,e,t,i){let r={},s={};function a(v,b){let y=b.program;i.uniformBlockBinding(v,y,r[v.id])}function o(v,b){let y=r[v.id];y===void 0&&(g(v),y=l(v),r[v.id]=y,v.addEventListener("dispose",m));let S=b.program;i.updateUBOMapping(v,S);let M=e.render.frame;s[v.id]!==M&&(c(v),s[v.id]=M)}function l(v){let b=n.createBuffer(),y=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){let b=r[v.id],y=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,_=y.length;M<_;M++){let E=y[M];if(Array.isArray(E))for(let R=0,C=E.length;R<C;R++)f(E[R],M,R,S);else f(E,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,b,y,S){if(u(v,b,y,S)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let R=0;R<_.length;R++){let C=_[R],L=x(C,!0);h(C,v.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function h(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function u(v,b,y,S){let M=v.value,_=b+"_"+y;if(Array.isArray(M)){S[_]===void 0&&(S[_]=[]);let E=S[_],R=!1;for(let C=0;C<M.length;C++)p(M[C],E,C)===!0&&(R=!0);return R}return p(M,S,_)}function p(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let S=b[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function g(v){let b=v.uniforms,y=0,S=16;for(let _=0,E=b.length;_<E;_++){let R=Array.isArray(b[_])?b[_]:[b[_]];for(let C=0,L=R.length;C<L;C++){let N=R[C],B=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(b[_])||Array.isArray(N.value),V=y;for(let W=0,oe=B.length;W<oe;W++){let Z=B[W],re=x(Z,I),ae=y%S,$=ae%re.boundary,ne=ae+$;y+=$,ne!==0&&S-ne<re.storage&&(y+=S-ne),W===0&&(V=y),y+=re.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((y-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let M=y%S;return M>0&&(y+=S-M),v.__size=y,v.__cache={},this}function x(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let b=v.target;b.removeEventListener("dispose",m),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function d(){for(let v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:d}}var cS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function uS(){return zi===null&&(zi=new jr(cS,16,16,Oi,Xt),zi.name="DFG_LUT",zi.minFilter=ln,zi.magFilter=ln,zi.wrapS=Pi,zi.wrapT=Pi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var zc=class{constructor(e={}){let{canvas:t=zm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=kn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=p,m=new Set([ic,nc,tc]),d=new Set([kn,gi,js,ns,jl,Ql]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,M=null,_=[],E=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,N=null,B=null,I=null,V=null;this._outputColorSpace=tn;let X=0,W=0,oe=null,Z=-1,re=null,ae=new Et,$=new Et,ne=null,k=new Ge(0),Q=0,le=t.width,ce=t.height,se=1,Te=null,Fe=null,fe=new Et(0,0,le,ce),Ye=new Et(0,0,le,ce),ze=!1,Qe=new Qr,wt=new Ll,Rt=!1,fn=!1,St=new yt,Ci=new F,Kt=new Et,Jn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zn=!1;function Kn(){return oe===null?se:1}let z=i;function jn(A,U){return t.getContext(A,U)}let Pt,It,Se,Wt,ke,Ke,P,w,G,he,ie,ge,be,j,ee,xe,D,te,K,ye,pe,ve,Oe;try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),z===null){let U="webgl2";if(z=jn(U,A),z===null)throw jn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(A){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),$e("WebGLRenderer: "+A.message),A}function tt(){Pt=new bb(z),Pt.init(),pe=new iS(z,Pt),It=new ub(z,Pt,e,pe),Se=new tS(z,Pt),It.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),B=z.createFramebuffer(),I=z.createFramebuffer(),V=z.createFramebuffer(),Wt=new Tb(z),ke=new HM,Ke=new nS(z,Pt,Se,ke,It,pe,Wt),P=new _b(C),w=new wx(z),ve=new lb(z,w),G=new Mb(z,w,Wt,ve),he=new wb(z,G,w,ve,Wt),te=new Eb(z,It,Ke),ee=new hb(ke),ie=new kM(C,P,Pt,It,ve,ee),ge=new oS(C,ke),be=new VM,j=new JM(Pt),D=new ob(C,P,Se,he,g,l),xe=new eS(C,he,It),Oe=new lS(z,Wt,It,Se),K=new cb(z,Pt,Wt),ye=new Sb(z,Pt,Wt),Wt.programs=ie.programs,C.capabilities=It,C.extensions=Pt,C.properties=ke,C.renderLists=be,C.shadowMap=xe,C.state=Se,C.info=Wt}x!==kn&&(R=new Cb(x,t.width,t.height,o,r,s));let de=new ff(C,z);this.xr=de,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(A){A!==void 0&&(se=A,this.setSize(le,ce,!1))},this.getSize=function(A){return A.set(le,ce)},this.setSize=function(A,U,J=!0){if(de.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}le=A,ce=U,t.width=Math.floor(A*se),t.height=Math.floor(U*se),J===!0&&(t.style.width=A+"px",t.style.height=U+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(le*se,ce*se).floor()},this.setDrawingBufferSize=function(A,U,J){le=A,ce=U,se=J,t.width=Math.floor(A*J),t.height=Math.floor(U*J),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===kn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ae)},this.getViewport=function(A){return A.copy(fe)},this.setViewport=function(A,U,J,H){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,U,J,H),Se.viewport(ae.copy(fe).multiplyScalar(Kn()).round())},this.getScissor=function(A){return A.copy(Ye)},this.setScissor=function(A,U,J,H){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,U,J,H),Se.scissor($.copy(Ye).multiplyScalar(Kn()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(A){Se.setScissorTest(ze=A)},this.setOpaqueSort=function(A){Te=A},this.setTransparentSort=function(A){Fe=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,J=!0){let H=0;if(A){let q=!1;if(oe!==null){let Me=oe.texture.format;q=m.has(Me)}if(q){let Me=oe.texture.type,Ce=d.has(Me),_e=D.getClearColor(),Ae=D.getClearAlpha(),De=_e.r,je=_e.g,ot=_e.b;Ce?(v[0]=De,v[1]=je,v[2]=ot,v[3]=Ae,z.clearBufferuiv(z.COLOR,0,v)):(b[0]=De,b[1]=je,b[2]=ot,b[3]=Ae,z.clearBufferiv(z.COLOR,0,b))}else H|=z.COLOR_BUFFER_BIT}U&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),D.dispose(),be.dispose(),j.dispose(),Ke.dispose(),ke.dispose(),P.dispose(),he.dispose(),G.dispose(),ve.dispose(),Oe.dispose(),ie.dispose(),de.dispose(),de.removeEventListener("sessionstart",Sp),de.removeEventListener("sessionend",Tp),Wr.stop()};function Be(A){A.preventDefault(),Oa("WebGLRenderer: Context Lost."),L=!0}function et(){Oa("WebGLRenderer: Context Restored."),L=!1;let A=Wt.autoReset,U=xe.enabled,J=xe.autoUpdate,H=xe.needsUpdate,q=xe.type;tt(),Wt.autoReset=A,xe.enabled=U,xe.autoUpdate=J,xe.needsUpdate=H,xe.type=q}function Ee(A){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function vt(A){let U=A.target;U.removeEventListener("dispose",vt),jt(U)}function jt(A){pr(A),ke.remove(A)}function pr(A){let U=ke.get(A).programs;U!==void 0&&(U.forEach(function(J){ie.releaseProgram(J)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,J,H,q,Me){U===null&&(U=Jn);let Ce=q.isMesh&&q.matrixWorld.determinantAffine()<0,_e=Lv(A,U,J,H,q);Se.setMaterial(H,Ce);let Ae=J.index,De=1;if(H.wireframe===!0){if(Ae=G.getWireframeAttribute(J),Ae===void 0)return;De=2}let je=J.drawRange,ot=J.attributes.position,Re=je.start*De,lt=(je.start+je.count)*De;Me!==null&&(Re=Math.max(Re,Me.start*De),lt=Math.min(lt,(Me.start+Me.count)*De)),Ae!==null?(Re=Math.max(Re,0),lt=Math.min(lt,Ae.count)):ot!=null&&(Re=Math.max(Re,0),lt=Math.min(lt,ot.count));let zt=lt-Re;if(zt<0||zt===1/0)return;ve.setup(q,H,_e,J,Ae);let Tt,_t=K;if(Ae!==null&&(Tt=w.get(Ae),_t=ye,_t.setIndex(Tt)),q.isMesh)H.wireframe===!0?(Se.setLineWidth(H.wireframeLinewidth*Kn()),_t.setMode(z.LINES)):_t.setMode(z.TRIANGLES);else if(q.isLine){let dn=H.linewidth;dn===void 0&&(dn=1),Se.setLineWidth(dn*Kn()),q.isLineSegments?_t.setMode(z.LINES):q.isLineLoop?_t.setMode(z.LINE_LOOP):_t.setMode(z.LINE_STRIP)}else q.isPoints?_t.setMode(z.POINTS):q.isSprite&&_t.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))_t.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let dn=q._multiDrawStarts,Pe=q._multiDrawCounts,En=q._multiDrawCount,pt=Ae?w.get(Ae).bytesPerElement:1,qr=ke.get(H).currentProgram.getUniforms();for(let pn=0;pn<En;pn++)qr.setValue(z,"_gl_DrawID",pn),_t.render(dn[pn]/pt,Pe[pn])}else if(q.isInstancedMesh)_t.renderInstances(Re,zt,q.count);else if(J.isInstancedBufferGeometry){let dn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pe=Math.min(J.instanceCount,dn);_t.renderInstances(Re,zt,Pe)}else _t.render(Re,zt)};function Mp(A,U,J,H){N!==null&&A.isNodeMaterial&&N.setObject(H,A),Rt===!0&&ee.setState(A,J,!1),A.transparent===!0&&A.side===$t&&A.forceSinglePass===!1?(A.side=kt,A.needsUpdate=!0,Ma(A,U,H),A.side=Ui,A.needsUpdate=!0,Ma(A,U,H),A.side=$t):Ma(A,U,H)}this.compile=function(A,U,J=null){J===null&&(J=A),N!==null&&N.renderStart(A,U,J),M=j.get(J),M.init(U),E.push(M),J.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),A!==J&&A.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),fn=this.localClippingEnabled,Rt=ee.init(this.clippingPlanes,fn),Rt===!0&&ee.setGlobalState(this.clippingPlanes,U),N!==null&&xe.render(M.state.shadowsArray,J,U);let H=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Me=q.material;if(Me)if(Array.isArray(Me))for(let Ce=0;Ce<Me.length;Ce++){let _e=Me[Ce];Mp(_e,J,U,q),H.add(_e)}else Mp(Me,J,U,q),H.add(Me)}),M=E.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(A,U,J=null){let H=this.compile(A,U,J);return new Promise(q=>{function Me(){if(H.forEach(function(Ce){let Ae=ke.get(Ce).currentProgram;(Ae===void 0||Ae.isReady())&&H.delete(Ce)}),H.size===0){q(A);return}setTimeout(Me,10)}Pt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Ju=null;function Pv(A){Ju&&Ju(A)}function Sp(){Wr.stop()}function Tp(){Wr.start()}let Wr=new g0;Wr.setAnimationLoop(Pv),typeof self<"u"&&Wr.setContext(self),this.setAnimationLoop=function(A){Ju=A,de.setAnimationLoop(A),A===null?Wr.stop():Wr.start()},de.addEventListener("sessionstart",Sp),de.addEventListener("sessionend",Tp),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(A,U);let J=de.enabled===!0&&de.isPresenting===!0,H=R!==null&&(oe===null||J)&&R.begin(C,oe);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(U),U=de.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,U,oe),M=j.get(A,E.length),M.init(U),M.state.textureUnits=Ke.getTextureUnits(),E.push(M),St.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?wt.setFromArrayCamera(U):Qe.setFromProjectionMatrix(St,ei,U.reversedDepth),fn=this.localClippingEnabled,Rt=ee.init(this.clippingPlanes,fn),S=be.get(A,_.length),S.init(),_.push(S),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ce=C.xr.getDepthSensingMesh();Ce!==null&&Zu(Ce,U,-1/0,C.sortObjects)}Zu(A,U,0,C.sortObjects),S.finish(),N!==null&&N.updateLights(M.state.lightsArray),C.sortObjects===!0&&S.sort(Te,Fe),Zn=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Zn&&D.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&ee.beginShadows();let q=M.state.shadowsArray;if(xe.render(q,A,U),Rt===!0&&ee.endShadows(),(H&&R.hasRenderPass())===!1){let Ce=S.opaque,_e=S.transmissive;if(M.setupLights(),U.isArrayCamera){let Ae=U.cameras;if(_e.length>0)for(let De=0,je=Ae.length;De<je;De++){let ot=Ae[De];wp(Ce,_e,A,ot)}Zn&&D.render(A);for(let De=0,je=Ae.length;De<je;De++){let ot=Ae[De];Ep(S,A,ot,ot.viewport)}}else _e.length>0&&wp(Ce,_e,A,U),Zn&&D.render(A),Ep(S,A,U)}oe!==null&&W===0&&(Ke.updateMultisampleRenderTarget(oe),Ke.updateRenderTargetMipmap(oe)),H&&R.end(C),A.isScene===!0&&A.onAfterRender(C,A,U),ve.resetDefaultState(),Z=-1,re=null,E.pop(),E.length>0?(M=E[E.length-1],Ke.setTextureUnits(M.state.textureUnits),Rt===!0&&ee.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,N!==null&&N.renderEnd()};function Zu(A,U,J,H){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Ce=U.isArrayCamera?wt:Qe;if(!A.frustumCulled||A.intersectsFrustum(Ce)){H&&Kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(St);let _e=he.update(A),Ae=A.material;Ae.visible&&S.push(A,_e,Ae,J,Kt.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Ce=U.isArrayCamera?wt:Qe;if(!A.frustumCulled||A.intersectsFrustum(Ce)){let _e=he.update(A),Ae=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Kt.copy(A.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Kt.copy(_e.boundingSphere.center)),Kt.applyMatrix4(A.matrixWorld).applyMatrix4(St)),Array.isArray(Ae)){let De=_e.groups;for(let je=0,ot=De.length;je<ot;je++){let Re=De[je],lt=Ae[Re.materialIndex];lt&&lt.visible&&S.push(A,_e,lt,J,Kt.z,Re,U)}}else Ae.visible&&S.push(A,_e,Ae,J,Kt.z,null,U)}}}let Me=A.children;for(let Ce=0,_e=Me.length;Ce<_e;Ce++)Zu(Me[Ce],U,J,H)}function Ep(A,U,J,H){let{opaque:q,transmissive:Me,transparent:Ce}=A;M.setupLightsView(J),Rt===!0&&ee.setGlobalState(C.clippingPlanes,J),H&&Se.viewport(ae.copy(H)),q.length>0&&Go(q,U,J),Me.length>0&&Go(Me,U,J),Ce.length>0&&Go(Ce,U,J),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function wp(A,U,J,H){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Re=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Nt(1,1,{generateMipmaps:!0,type:Re?Xt:kn,minFilter:mi,samples:Math.max(4,It.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Me=M.state.transmissionRenderTarget[H.id],Ce=H.viewport||ae;Me.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);let _e=C.getRenderTarget(),Ae=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor(k),Q=C.getClearAlpha(),Q<1&&C.setClearColor(16777215,.5),C.clear(),Zn&&D.render(J);let je=C.toneMapping;C.toneMapping=Fi;let ot=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),Rt===!0&&ee.setGlobalState(C.clippingPlanes,H),Go(A,J,H),Ke.updateMultisampleRenderTarget(Me),Ke.updateRenderTargetMipmap(Me),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let lt=0,zt=U.length;lt<zt;lt++){let Tt=U[lt],{object:_t,geometry:dn,material:Pe,group:En}=Tt;if(Pe.side===$t&&_t.layers.test(H.layers)){let pt=Pe.side;Pe.side=kt,Pe.needsUpdate=!0,Ap(_t,J,H,dn,Pe,En),Pe.side=pt,Pe.needsUpdate=!0,Re=!0}}Re===!0&&(Ke.updateMultisampleRenderTarget(Me),Ke.updateRenderTargetMipmap(Me))}C.setRenderTarget(_e,Ae,De),C.setClearColor(k,Q),ot!==void 0&&(H.viewport=ot),C.toneMapping=je}function Go(A,U,J){let H=U.isScene===!0?U.overrideMaterial:null;for(let q=0,Me=A.length;q<Me;q++){let Ce=A[q],{object:_e,geometry:Ae,group:De}=Ce,je=Ce.material;je.allowOverride===!0&&H!==null&&(je=H),_e.layers.test(J.layers)&&Ap(_e,U,J,Ae,je,De)}}function Ap(A,U,J,H,q,Me){N!==null&&q.isNodeMaterial&&N.setObject(A,q),A.onBeforeRender(C,U,J,H,q,Me),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(C,U,J,H,A,Me),q.transparent===!0&&q.side===$t&&q.forceSinglePass===!1?(q.side=kt,q.needsUpdate=!0,C.renderBufferDirect(J,U,H,q,A,Me),q.side=Ui,q.needsUpdate=!0,C.renderBufferDirect(J,U,H,q,A,Me),q.side=$t):C.renderBufferDirect(J,U,H,q,A,Me),A.onAfterRender(C,U,J,H,q,Me)}function Cp(A){let U=0;for(let J of A)J.texture!==null&&U++;return U}function Ma(A,U,J){U.isScene!==!0&&(U=Jn);let H=ke.get(A),q=M.state.lights,Me=M.state.shadowsArray,Ce=q.state.version,_e=ie.getParameters(A,q.state,Me,U,J,M.state.lightProbeGridArray),Ae=ie.getProgramCacheKey(_e),De=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=P.get(A.envMap||H.environment,je),H.envMapRotation=H.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",vt),De=new Map,H.programs=De,H.programVariants=new Map);let ot=De.get(Ae);if(ot!==void 0){if(H.currentProgram===ot&&H.lightsStateVersion===Ce)return Pp(A,_e),ot}else _e.uniforms=ie.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,J,_e),A.onBeforeCompile(_e,C),ot=ie.acquireProgram(_e,Ae),De.set(Ae,ot),H.uniforms=_e.uniforms;let Re=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=ee.uniform),Pp(A,_e),H.needsLights=Nv(A),H.lightsStateVersion=Ce,H.needsLights&&(Re.ambientLightColor.value=q.state.ambient,Re.lightProbe.value=q.state.probe,Re.sunLights.value=q.state.sun,Re.sunLightShadows.value=q.state.sunShadow,Re.directionalLights.value=q.state.directional,Re.directionalLightShadows.value=q.state.directionalShadow,Re.spotLights.value=q.state.spot,Re.spotLightShadows.value=q.state.spotShadow,Re.rectAreaLights.value=q.state.rectArea,Re.ltc_1.value=q.state.rectAreaLTC1,Re.ltc_2.value=q.state.rectAreaLTC2,Re.pointLights.value=q.state.point,Re.pointLightShadows.value=q.state.pointShadow,Re.hemisphereLights.value=q.state.hemi,Re.sunShadowMatrix.value=q.state.sunShadowMatrix,Re.sunShadowCascade.value=q.state.sunShadowCascade,Re.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Re.spotLightMatrix.value=q.state.spotLightMatrix,Re.spotLightMap.value=q.state.spotLightMap,Re.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=Cp(M.state.lightProbeGridArray),H.currentProgram=ot,H.uniformsList=null,ot}function Iv(A,U,J,H,q){let Me=ke.get(A),Ce=Me.currentProgram.id+","+H+","+q,_e=Me.programVariants.get(Ce);return _e===void 0?(_e=Ma(A,U,J),Me.programVariants.set(Ce,_e)):(Me.currentProgram=_e,Me.uniformsList=null,Me.outputColorSpace=H,Me.toneMapping=q),_e}function Rp(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Qs.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Pp(A,U){let J=ke.get(A);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function Lv(A,U,J,H,q){U.isScene!==!0&&(U=Jn),Ke.resetTextureUnits();let Me=U.fog,Ce=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,_e=oe===null?C.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ct.workingColorSpace,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,De=P.get(H.envMap||Ce,Ae),je=H.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ot=!!J.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Re=!!J.morphAttributes.position,lt=!!J.morphAttributes.normal,zt=!!J.morphAttributes.color,Tt=Fi;H.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Tt=C.toneMapping);let _t=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,dn=_t!==void 0?_t.length:0,Pe=ke.get(H),En=M.state.lights;if(Rt===!0&&(fn===!0||A!==re)){let Lt=A===re&&H.id===Z;ee.setState(H,A,Lt)}let pt=!1,qr=!1;H.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==En.state.version||q.isBatchedMesh&&Pe.batching===!1||!q.isBatchedMesh&&Pe.batching===!0||q.isBatchedMesh&&Pe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Pe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Pe.instancing===!1||!q.isInstancedMesh&&Pe.instancing===!0||q.isSkinnedMesh&&Pe.skinning===!1||!q.isSkinnedMesh&&Pe.skinning===!0||q.isInstancedMesh&&Pe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Pe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Pe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Pe.instancingMorph===!1&&q.morphTexture!==null||Pe.envMap!==De||H.fog===!0&&Pe.fog!==Me||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==je||Pe.vertexTangents!==ot||Pe.morphTargets!==Re||Pe.morphNormals!==lt||Pe.morphColors!==zt||Pe.morphTargetsCount!==dn||Pe.numLightProbeGrids!==Cp(M.state.lightProbeGridArray)?pt=!0:(Pe.outputColorSpace!==_e||Pe.toneMapping!==Tt)&&(qr=!0):(pt=!0,Pe.__version=H.version);let pn=Pe.currentProgram;(pt===!0||qr===!0)&&(pn=qr===!0?Iv(H,U,q,_e,Tt):Ma(H,U,q),N&&H.isNodeMaterial&&N.onUpdateProgram(H,pn,Pe));let Vo=!1,mr=!1,$r=!1,ht=pn.getUniforms(),on=Pe.uniforms;if(Se.useProgram(pn.program)&&(Vo=!0,mr=!0,$r=!0),H.id!==Z&&(Z=H.id,mr=!0),Vo||re!==A){Se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ht.setValue(z,"projectionMatrix",A.projectionMatrix),ht.setValue(z,"viewMatrix",A.matrixWorldInverse);let Qt=ht.map.cameraPosition;Qt!==void 0&&Qt.setValue(z,Ci.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&ht.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ht.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),re!==A&&(re=A,mr=!0,$r=!0)}if(Pe.needsLights&&(En.state.sunShadowMap.length>0&&ht.setValue(z,"sunShadowMap",En.state.sunShadowMap,Ke),En.state.directionalShadowMap.length>0&&ht.setValue(z,"directionalShadowMap",En.state.directionalShadowMap,Ke),En.state.spotShadowMap.length>0&&ht.setValue(z,"spotShadowMap",En.state.spotShadowMap,Ke),En.state.pointShadowMap.length>0&&ht.setValue(z,"pointShadowMap",En.state.pointShadowMap,Ke)),q.isSkinnedMesh){ht.setOptional(z,q,"bindMatrix"),ht.setOptional(z,q,"bindMatrixInverse");let Lt=q.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ht.setValue(z,"boneTexture",Lt.boneTexture,Ke))}q.isBatchedMesh&&(ht.setOptional(z,q,"batchingTexture"),ht.setValue(z,"batchingTexture",q._matricesTexture,Ke),ht.setOptional(z,q,"batchingIdTexture"),ht.setValue(z,"batchingIdTexture",q._indirectTexture,Ke),ht.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&ht.setValue(z,"batchingColorTexture",q._colorsTexture,Ke));let li=J.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&te.update(q,J,pn),(mr||Pe.receiveShadow!==q.receiveShadow)&&(Pe.receiveShadow=q.receiveShadow,ht.setValue(z,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(on.envMapIntensity.value=U.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=uS()),mr){if(ht.setValue(z,"toneMappingExposure",C.toneMappingExposure),Pe.needsLights&&Dv(on,$r),Me&&H.fog===!0&&ge.refreshFogUniforms(on,Me),ge.refreshMaterialUniforms(on,H,se,ce,M.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Lt=y,Qt=0;for(let Xi of M.state.lightProbeGridArray)Xi.texture!==null&&(Lt.textures[Qt]=Xi.texture,Lt.min[Qt]=Xi.boundingBox.min,Lt.max[Qt]=Xi.boundingBox.max,Lt.resolution[Qt]=Xi.resolution,Qt++);for(let Xi in Lt)Lt[Xi].length=Qt;on.probesSH.value=Lt.textures,on.probesMin.value=Lt.min,on.probesMax.value=Lt.max,on.probesResolution.value=Lt.resolution}Qs.upload(z,Rp(Pe),on,Ke)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Qs.upload(z,Rp(Pe),on,Ke),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ht.setValue(z,"center",q.center),ht.setValue(z,"modelViewMatrix",q.modelViewMatrix),ht.setValue(z,"normalMatrix",q.normalMatrix),ht.setValue(z,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let Lt=H.uniformsGroups;for(let Qt=0,Xi=Lt.length;Qt<Xi;Qt++){let Lp=Lt[Qt];Oe.update(Lp,pn),Oe.bind(Lp,pn)}}return pn}function Dv(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Nv(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(A,U,J){let H=ke.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ke.get(A.texture).__webglTexture=U,ke.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:J,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let J=ke.get(A);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,J=0){oe=A,X=U,W=J;let H=null,q=!1,Me=!1;if(A){let _e=ke.get(A);if(_e.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(z.FRAMEBUFFER,_e.__webglFramebuffer),ae.copy(A.viewport),$.copy(A.scissor),ne=A.scissorTest,Se.viewport(ae),Se.scissor($),Se.setScissorTest(ne),Z=-1;return}else if(_e.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(_e.__hasExternalTextures)Ke.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let je=A.depthTexture;if(_e.__boundDepthTexture!==je){if(je!==null&&ke.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}let Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Me=!0);let De=ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[U])?H=De[U][J]:H=De[U],q=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?H=ke.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?H=De[J]:H=De,ae.copy(A.viewport),$.copy(A.scissor),ne=A.scissorTest}else ae.copy(fe).multiplyScalar(se).floor(),$.copy(Ye).multiplyScalar(se).floor(),ne=ze;if(J!==0&&(H=B),Se.bindFramebuffer(z.FRAMEBUFFER,H)&&Se.drawBuffers(A,H),Se.viewport(ae),Se.scissor($),Se.setScissorTest(ne),q){let _e=ke.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,J)}else if(Me){let _e=U;for(let Ae=0;Ae<A.textures.length;Ae++){let De=ke.get(A.textures[Ae]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ae,De.__webglTexture,J,_e)}}else if(A!==null&&J!==0){let _e=ke.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,J)}Z=-1};function Ip(A){let U=ke.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=It.textureFormatReadable(A.format),U.__typeReadable=It.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,J,H,q,Me,Ce,_e=0){if(!(A&&A.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){Se.bindFramebuffer(z.FRAMEBUFFER,Ae);try{let De=A.textures[_e],je=De.format,ot=De.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);let Re=Ip(De);if(Re.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-H&&J>=0&&J<=A.height-q&&z.readPixels(U,J,H,q,pe.convert(je),pe.convert(ot),Me)}finally{let De=oe!==null?ke.get(oe).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,U,J,H,q,Me,Ce,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(U>=0&&U<=A.width-H&&J>=0&&J<=A.height-q){Se.bindFramebuffer(z.FRAMEBUFFER,Ae);let De=A.textures[_e],je=De.format,ot=De.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);let Re=Ip(De);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.bufferData(z.PIXEL_PACK_BUFFER,Me.byteLength,z.STREAM_READ),z.readPixels(U,J,H,q,pe.convert(je),pe.convert(ot),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let zt=oe!==null?ke.get(oe).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,zt);let Tt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await km(z,Tt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Me),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(lt),z.deleteSync(Tt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,J=0){let H=Math.pow(2,-J),q=Math.floor(A.image.width*H),Me=Math.floor(A.image.height*H),Ce=U!==null?U.x:0,_e=U!==null?U.y:0;Ke.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ce,_e,q,Me),Se.unbindTexture()},this.copyTextureToTexture=function(A,U,J=null,H=null,q=0,Me=0){let Ce,_e,Ae,De,je,ot,Re,lt,zt,Tt=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(J!==null)Ce=J.max.x-J.min.x,_e=J.max.y-J.min.y,Ae=J.isBox3?J.max.z-J.min.z:1,De=J.min.x,je=J.min.y,ot=J.isBox3?J.min.z:0;else{let ht=Math.pow(2,-q);Ce=Math.floor(Tt.width*ht),_e=Math.floor(Tt.height*ht),A.isDataArrayTexture?Ae=Tt.depth:A.isData3DTexture?Ae=Math.floor(Tt.depth*ht):Ae=1,De=0,je=0,ot=0}H!==null?(Re=H.x,lt=H.y,zt=H.z):(Re=0,lt=0,zt=0);let _t=pe.convert(U.format),dn=pe.convert(U.type),Pe;U.isData3DTexture?(Ke.setTexture3D(U,0),Pe=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ke.setTexture2DArray(U,0),Pe=z.TEXTURE_2D_ARRAY):(Ke.setTexture2D(U,0),Pe=z.TEXTURE_2D),Se.activeTexture(z.TEXTURE0),Se.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),Se.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Se.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let En=Se.getParameter(z.UNPACK_ROW_LENGTH),pt=Se.getParameter(z.UNPACK_IMAGE_HEIGHT),qr=Se.getParameter(z.UNPACK_SKIP_PIXELS),pn=Se.getParameter(z.UNPACK_SKIP_ROWS),Vo=Se.getParameter(z.UNPACK_SKIP_IMAGES);Se.pixelStorei(z.UNPACK_ROW_LENGTH,Tt.width),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Tt.height),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,De),Se.pixelStorei(z.UNPACK_SKIP_ROWS,je),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,ot);let mr=A.isDataArrayTexture||A.isData3DTexture,$r=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let ht=ke.get(A),on=ke.get(U),li=ke.get(ht.__renderTarget),Lt=ke.get(on.__renderTarget);Se.bindFramebuffer(z.READ_FRAMEBUFFER,li.__webglFramebuffer),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Qt=0;Qt<Ae;Qt++)mr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(A).__webglTexture,q,ot+Qt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(U).__webglTexture,Me,zt+Qt)),z.blitFramebuffer(De,je,De+Ce,je+_e,Re,lt,Re+Ce,lt+_e,z.DEPTH_BUFFER_BIT,z.NEAREST);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||ke.has(A)){let ht=ke.get(A),on=ke.get(U);Se.bindFramebuffer(z.READ_FRAMEBUFFER,I),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let li=0;li<Ae;li++)mr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.__webglTexture,q,ot+li):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ht.__webglTexture,q),$r?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,on.__webglTexture,Me,zt+li):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,on.__webglTexture,Me),q!==0?z.blitFramebuffer(De,je,De+Ce,je+_e,Re,lt,Re+Ce,lt+_e,z.COLOR_BUFFER_BIT,z.NEAREST):$r?z.copyTexSubImage3D(Pe,Me,Re,lt,zt+li,De,je,Ce,_e):z.copyTexSubImage2D(Pe,Me,Re,lt,De,je,Ce,_e);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else $r?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Pe,Me,Re,lt,zt,Ce,_e,Ae,_t,dn,Tt.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(Pe,Me,Re,lt,zt,Ce,_e,Ae,_t,Tt.data):z.texSubImage3D(Pe,Me,Re,lt,zt,Ce,_e,Ae,_t,dn,Tt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Me,Re,lt,Ce,_e,_t,dn,Tt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Me,Re,lt,Tt.width,Tt.height,_t,Tt.data):z.texSubImage2D(z.TEXTURE_2D,Me,Re,lt,Ce,_e,_t,dn,Tt);Se.pixelStorei(z.UNPACK_ROW_LENGTH,En),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pt),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,qr),Se.pixelStorei(z.UNPACK_SKIP_ROWS,pn),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,Vo),Me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(Pe),Se.unbindTexture()},this.initRenderTarget=function(A){ke.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),Se.unbindTexture()},this.resetState=function(){X=0,W=0,oe=null,Se.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var pf=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return hS(e).buffer}};function hS(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function vf(n){return new mf(n).unpack()}function xf(n){let e=new gf,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var mf=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,r="",s,a;for(;i<e;)s=t[i],s<160?(a=s,i++):(s^192)<32?(a=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(a=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(a=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(a);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*a}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},gf=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),a=2**32,o=t<<31|i+1023<<20|s/a&1048575,l=s%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(l)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let a=t[s];if(e.hasOwnProperty(a)){this.pack(a);let o=this.pack(e[a]);if(o instanceof Promise)return o.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new pf,this._textEncoder=new TextEncoder}};var C0=!0,R0=!0;function ta(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function ki(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){uo("Unable to polyfill events");return}let r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(o,l){if(o!==e)return s.apply(this,arguments);let c=f=>{let h=t(f);h&&(l.handleEvent?l.handleEvent(h):l(h))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),s.apply(this,[o,c])};let a=r.removeEventListener;r.removeEventListener=function(o,l){if(o!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(l))return a.apply(this,arguments);let c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,c])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function P0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(C0=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function I0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(R0=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function uo(){if(typeof window=="object"){if(C0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function na(n,e){R0&&console.warn(n+" is deprecated, please use "+e+" instead.")}function L0(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){let r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(ta(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(ta(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(ta(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=ta(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function A0(n){return Object.prototype.toString.call(n)==="[object Object]"}function _f(n){return A0(n)?Object.keys(n).reduce(function(e,t){let i=A0(n[t]),r=i?_f(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function yf(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?yf(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{yf(n,n.get(r),t)})}))}function bf(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&s.push(a)}),s.forEach(a=>{n.forEach(o=>{o.type===i&&o.trackId===a.id&&yf(n,o,r)})}),r}var Vc={};Xr(Vc,{fixNegotiationNeeded:()=>Af,shimAddTrackRemoveTrack:()=>wf,shimAddTrackRemoveTrackWithNative:()=>N0,shimGetSendersWithDtmf:()=>Tf,shimGetUserMedia:()=>Hc,shimMediaStream:()=>Mf,shimOnTrack:()=>Sf,shimPeerConnection:()=>Gc,shimSenderReceiverGetStats:()=>Ef});var D0=uo;function Hc(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let l={};return Object.keys(o).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let f=typeof o[c]=="object"?o[c]:{ideal:o[c]};f.exact!==void 0&&typeof f.exact=="number"&&(f.min=f.max=f.exact);let h=function(u,p){return u?u+p.charAt(0).toUpperCase()+p.slice(1):p==="deviceId"?"sourceId":p};if(f.ideal!==void 0){l.optional=l.optional||[];let u={};typeof f.ideal=="number"?(u[h("min",c)]=f.ideal,l.optional.push(u),u={},u[h("max",c)]=f.ideal,l.optional.push(u)):(u[h("",c)]=f.ideal,l.optional.push(u))}f.exact!==void 0&&typeof f.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[h("",c)]=f.exact):["min","max"].forEach(u=>{f[u]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[h(u,c)]=f[u])})}),o.advanced&&(l.optional=(l.optional||[]).concat(o.advanced)),l},r=function(o,l){if(e.version>=61)return l(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let c=function(f,h,u){h in f&&!(u in f)&&(f[u]=f[h],delete f[h])};o=JSON.parse(JSON.stringify(o)),c(o.audio,"autoGainControl","googAutoGainControl"),c(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let c=o.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let f=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!f)){delete o.video.facingMode;let h;if(c.exact==="environment"||c.ideal==="environment"?h=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(h=["front"]),h)return t.mediaDevices.enumerateDevices().then(u=>{u=u.filter(g=>g.kind==="videoinput");let p=u.find(g=>h.some(x=>g.label.toLowerCase().includes(x)));return!p&&u.length&&h.includes("back")&&(p=u[u.length-1]),p&&(o.video.deviceId=c.exact?{exact:p.deviceId}:{ideal:p.deviceId}),o.video=i(o.video),D0("chrome: "+JSON.stringify(o)),l(o)})}o.video=i(o.video)}return D0("chrome: "+JSON.stringify(o)),l(o)},s=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,l,c){r(o,f=>{t.webkitGetUserMedia(f,l,h=>{c&&c(s(h))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){let o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return r(l,c=>o(c).then(f=>{if(c.audio&&!f.getAudioTracks().length||c.video&&!f.getVideoTracks().length)throw f.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return f},f=>Promise.reject(s(f))))}}}function Mf(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Sf(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(l=>l.track&&l.track.id===s.track.id):a={track:s.track};let o=new Event("track");o.track=s.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[r.stream],this.dispatchEvent(o)}),r.stream.getTracks().forEach(s=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(l=>l.track&&l.track.id===s.id):a={track:s};let o=new Event("track");o.track=s,o.receiver=a,o.transceiver={receiver:a},o.streams=[r.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else ki(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Tf(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,l){let c=r.apply(this,arguments);return c||(c=e(this,o),this._senders.push(c)),c};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){s.apply(this,arguments);let l=this._senders.indexOf(o);l!==-1&&this._senders.splice(l,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(a=>{this._senders.push(e(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(a=>{let o=this._senders.find(l=>l.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Ef(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});let r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=r.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>bf(o,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let s=i.apply(this,[]);return s.forEach(a=>a._pc=this),s}),ki(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(a=>bf(a,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let r=arguments[0],s,a,o;return this.getSenders().forEach(l=>{l.track===r&&(s?o=!0:s=l)}),this.getReceivers().forEach(l=>(l.track===r&&(a?o=!0:a=l),l.track===r)),o||s&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function N0(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(l)===-1&&this._shimmedLocalStreams[o.id].push(l):this._shimmedLocalStreams[o.id]=[o,l],l};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(c=>{if(this.getSenders().find(h=>h.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();t.apply(this,arguments);let l=this.getSenders().filter(c=>o.indexOf(c)===-1);this._shimmedLocalStreams[a.id]=[a].concat(l)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let l=this._shimmedLocalStreams[o].indexOf(a);l!==-1&&this._shimmedLocalStreams[o].splice(l,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),r.apply(this,arguments)}}function wf(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return N0(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let f=t.apply(this);return this._reverseStreams=this._reverseStreams||{},f.map(h=>this._reverseStreams[h.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(f){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},f.getTracks().forEach(h=>{if(this.getSenders().find(p=>p.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[f.id]){let h=new n.MediaStream(f.getTracks());this._streams[f.id]=h,this._reverseStreams[h.id]=f,f=h}i.apply(this,[f])};let r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(f){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[f.id]||f]),delete this._reverseStreams[this._streams[f.id]?this._streams[f.id].id:f.id],delete this._streams[f.id]},n.RTCPeerConnection.prototype.addTrack=function(f,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(x=>x===f))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===f))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[h.id];if(g)g.addTrack(f),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new n.MediaStream([f]);this._streams[h.id]=x,this._reverseStreams[x.id]=h,this.addStream(x)}return this.getSenders().find(x=>x.track===f)};function s(c,f){let h=f.sdp;return Object.keys(c._reverseStreams||[]).forEach(u=>{let p=c._reverseStreams[u],g=c._streams[p.id];h=h.replace(new RegExp(g.id,"g"),p.id)}),new RTCSessionDescription({type:f.type,sdp:h})}function a(c,f){let h=f.sdp;return Object.keys(c._reverseStreams||[]).forEach(u=>{let p=c._reverseStreams[u],g=c._streams[p.id];h=h.replace(new RegExp(p.id,"g"),g.id)}),new RTCSessionDescription({type:f.type,sdp:h})}["createOffer","createAnswer"].forEach(function(c){let f=n.RTCPeerConnection.prototype[c],h={[c](){let u=arguments;return arguments.length&&typeof arguments[0]=="function"?f.apply(this,[g=>{let x=s(this,g);u[0].apply(null,[x])},g=>{u[1]&&u[1].apply(null,g)},arguments[2]]):f.apply(this,arguments).then(g=>s(this,g))}};n.RTCPeerConnection.prototype[c]=h[c]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:s(this,c)}}),n.RTCPeerConnection.prototype.removeTrack=function(f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!f._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(f._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(p=>{this._streams[p].getTracks().find(x=>f.track===x)&&(u=this._streams[p])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(f.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Gc(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function Af(n,e){e.version>102||ki(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var $c={};Xr($c,{shimAddTransceiver:()=>Nf,shimCreateAnswer:()=>Of,shimCreateOffer:()=>Ff,shimGetDisplayMedia:()=>U0,shimGetParameters:()=>Uf,shimGetStats:()=>Rf,shimGetUserMedia:()=>Wc,shimOnTrack:()=>Cf,shimPeerConnection:()=>qc,shimRTCDataChannel:()=>Df,shimReceiverGetStats:()=>If,shimRemoveStream:()=>Lf,shimSenderGetStats:()=>Pf});function Wc(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,a){na("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(a,o,l){o in a&&!(l in a)&&(a[l]=a[o],delete a[o])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a.audio,"autoGainControl","mozAutoGainControl"),r(a.audio,"noiseSuppression","mozNoiseSuppression")),s(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let o=a.apply(this,arguments);return r(o,"mozAutoGainControl","autoGainControl"),r(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o,"autoGainControl","mozAutoGainControl"),r(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function U0(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Cf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function qc(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function Rf(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[s,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(l=>{if(e.version<53&&!a)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((f,h)=>{l.set(h,Object.assign({},f,{type:t[f.type]||f.type}))})}return l}).then(a,o)}}function Pf(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function If(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),ki(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Lf(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){na("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Df(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Nf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=t.apply(this,arguments);if(s){let{sender:o}=a,l=o.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=r,o.sendEncodings=r,this.setParametersPromises.push(o.setParameters(l).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function Uf(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function Ff(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Of(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Xc={};Xr(Xc,{shimAudioContext:()=>qf,shimCallbacksAPI:()=>kf,shimConstraints:()=>F0,shimCreateOfferLegacy:()=>Wf,shimGetUserMedia:()=>Hf,shimLocalStreamsAPI:()=>zf,shimRTCIceServerUrls:()=>Gf,shimRemoteStreamsAPI:()=>Bf,shimTrackEventTransceiver:()=>Vf});function zf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function Bf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);let a=new Event("addstream");a.stream=s,i.dispatchEvent(a)})}),e.apply(i,arguments)}}}function kf(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(c,f){let h=arguments.length>=2?arguments[2]:arguments[0],u=t.apply(this,[h]);return f?(u.then(c,f),Promise.resolve()):u},e.createAnswer=function(c,f){let h=arguments.length>=2?arguments[2]:arguments[0],u=i.apply(this,[h]);return f?(u.then(c,f),Promise.resolve()):u};let o=function(l,c,f){let h=r.apply(this,[l]);return f?(h.then(c,f),Promise.resolve()):h};e.setLocalDescription=o,o=function(l,c,f){let h=s.apply(this,[l]);return f?(h.then(c,f),Promise.resolve()):h},e.setRemoteDescription=o,o=function(l,c,f){let h=a.apply(this,[l]);return f?(h.then(c,f),Promise.resolve()):h},e.addIceCandidate=o}function Hf(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(F0(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}.bind(e))}function F0(n){return n&&n.video!==void 0?Object.assign({},n,{video:_f(n.video)}):n}function Gf(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){let s=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(na("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,s.push(o)):s.push(i.iceServers[a])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Vf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Wf(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function qf(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Yf={};Xr(Yf,{removeExtmapAllowMixed:()=>Zc,shimAddIceCandidateNullOrEmpty:()=>mo,shimConnectionState:()=>Jc,shimMaxMessageSize:()=>fo,shimParameterlessSetLocalDescription:()=>go,shimRTCIceCandidate:()=>ho,shimRTCIceCandidateRelayProtocol:()=>Yc,shimSendThrowTypeError:()=>po});var ia=Dp(Xf());function ho(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let r=new e(i),s=ia.default.parseCandidate(i.candidate);for(let a in s)a in r||Object.defineProperty(r,a,{value:s[a]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,ki(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Yc(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||ki(n,"icecandidate",e=>{if(e.candidate){let t=ia.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function fo(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(o){if(!o||!o.sdp)return!1;let l=ia.default.splitSections(o.sdp);return l.shift(),l.some(c=>{let f=ia.default.parseMLine(c);return f&&f.kind==="application"&&f.protocol.indexOf("SCTP")!==-1})},i=function(o){let l=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},r=function(o){let l=65536;return e.browser==="firefox"&&(e.version<57?o===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},s=function(o,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let f=ia.default.matchPrefix(o.sdp,"a=max-message-size:");return f.length>0?c=parseInt(f[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let l=i(arguments[0]),c=r(l),f=s(arguments[0],l),h;c===0&&f===0?h=Number.POSITIVE_INFINITY:c===0||f===0?h=Math.max(c,f):h=Math.min(c,f);let u={};Object.defineProperty(u,"maxMessageSize",{get(){return h}}),this._sctp=u}return a.apply(this,arguments)}}function po(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let a=r.send;r.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(r.readyState==="open"&&s.sctp&&c>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return a.apply(r,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let s=i.apply(this,arguments);return t(s,this),s},ki(n,"datachannel",r=>(t(r.channel,r.target),r))}function Jc(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let a=new Event("connectionstatechange",r);s.dispatchEvent(a)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Zc(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function mo(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function go(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}var fS=Dp(Xf());function O0({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=uo,i=L0(n),r={browserDetails:i,commonShim:Yf,extractVersion:ta,disableLog:P0,disableWarnings:I0,sdp:fS};switch(i.browser){case"chrome":if(!Vc||!Gc||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=Vc,mo(n,i),go(n,i),Hc(n,i),Mf(n,i),Gc(n,i),Sf(n,i),wf(n,i),Tf(n,i),Ef(n,i),Af(n,i),ho(n,i),Yc(n,i),Jc(n,i),fo(n,i),po(n,i),Zc(n,i);break;case"firefox":if(!$c||!qc||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=$c,mo(n,i),go(n,i),Wc(n,i),qc(n,i),Rf(n,i),Cf(n,i),Lf(n,i),Pf(n,i),If(n,i),Df(n,i),Nf(n,i),Uf(n,i),Ff(n,i),Of(n,i),ho(n,i),Jc(n,i),fo(n,i),po(n,i);break;case"safari":if(!Xc||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=Xc,mo(n,i),go(n,i),Gf(n,i),Wf(n,i),kf(n,i),zf(n,i),Bf(n,i),Vf(n,i),Hf(n,i),qf(n,i),ho(n,i),Yc(n,i),fo(n,i),po(n,i),Zc(n,i);break;default:t("Unsupported browser!");break}return r}var dS=O0({window:typeof window>"u"?void 0:window}),Jf=dS;function os(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var jc=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU),s=0,a=0;for(;a<i;){let o=Math.min(i,a+this.chunkedMTU),l=e.slice(a,o),c={__peerData:this._dataCount,n:s,data:l,total:r};t.push(c),a=o,s++}return this._dataCount++,t}}};function pS(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.byteLength;return t}var Zf=Jf.default||Jf,vo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Zf.browserDetails.browser}getVersion(){return Zf.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Zf.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},mS=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),B0=()=>Math.random().toString(36).slice(2),z0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Kf=class extends jc{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=z0,this.browser=vo.getBrowser(),this.browserVersion=vo.getVersion(),this.pack=xf,this.unpack=vf,this.supports=(function(){let t={browser:vo.isBrowserSupported(),webRTC:vo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(z0),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!vo.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=mS,this.randomToken=B0}},Pn=new Kf,gS="PeerJS: ";var jf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[gS,...t];for(let r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Ie=new jf,sd={},vS=Object.prototype.hasOwnProperty,An="~";function yo(){}Object.create&&(yo.prototype=Object.create(null),new yo().__proto__||(An=!1));function xS(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function k0(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new xS(t,i||n,r),a=An?An+e:e;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],s]:n._events[a].push(s):(n._events[a]=s,n._eventsCount++),n}function Kc(n,e){--n._eventsCount===0?n._events=new yo:delete n._events[e]}function _n(){this._events=new yo,this._eventsCount=0}_n.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)vS.call(t,i)&&e.push(An?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};_n.prototype.listeners=function(e){var t=An?An+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,a=new Array(s);r<s;r++)a[r]=i[r].fn;return a};_n.prototype.listenerCount=function(e){var t=An?An+e:e,i=this._events[t];return i?i.fn?1:i.length:0};_n.prototype.emit=function(e,t,i,r,s,a){var o=An?An+e:e;if(!this._events[o])return!1;var l=this._events[o],c=arguments.length,f,h;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,i),!0;case 4:return l.fn.call(l.context,t,i,r),!0;case 5:return l.fn.call(l.context,t,i,r,s),!0;case 6:return l.fn.call(l.context,t,i,r,s,a),!0}for(h=1,f=new Array(c-1);h<c;h++)f[h-1]=arguments[h];l.fn.apply(l.context,f)}else{var u=l.length,p;for(h=0;h<u;h++)switch(l[h].once&&this.removeListener(e,l[h].fn,void 0,!0),c){case 1:l[h].fn.call(l[h].context);break;case 2:l[h].fn.call(l[h].context,t);break;case 3:l[h].fn.call(l[h].context,t,i);break;case 4:l[h].fn.call(l[h].context,t,i,r);break;default:if(!f)for(p=1,f=new Array(c-1);p<c;p++)f[p-1]=arguments[p];l[h].fn.apply(l[h].context,f)}}return!0};_n.prototype.on=function(e,t,i){return k0(this,e,t,i,!1)};_n.prototype.once=function(e,t,i){return k0(this,e,t,i,!0)};_n.prototype.removeListener=function(e,t,i,r){var s=An?An+e:e;if(!this._events[s])return this;if(!t)return Kc(this,s),this;var a=this._events[s];if(a.fn)a.fn===t&&(!r||a.once)&&(!i||a.context===i)&&Kc(this,s);else{for(var o=0,l=[],c=a.length;o<c;o++)(a[o].fn!==t||r&&!a[o].once||i&&a[o].context!==i)&&l.push(a[o]);l.length?this._events[s]=l.length===1?l[0]:l:Kc(this,s)}return this};_n.prototype.removeAllListeners=function(e){var t;return e?(t=An?An+e:e,this._events[t]&&Kc(this,t)):(this._events=new yo,this._eventsCount=0),this};_n.prototype.off=_n.prototype.removeListener;_n.prototype.addListener=_n.prototype.on;_n.prefixed=An;_n.EventEmitter=_n;sd=_n;var ls={};os(ls,"ConnectionType",()=>Pr);os(ls,"PeerErrorType",()=>Ht);os(ls,"BaseConnectionErrorType",()=>Qf);os(ls,"DataConnectionErrorType",()=>ad);os(ls,"SerializationType",()=>ru);os(ls,"SocketEventType",()=>Rr);os(ls,"ServerMessageType",()=>yn);var Pr=(function(n){return n.Data="data",n.Media="media",n})({}),Ht=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Qf=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),ad=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),ru=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Rr=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),yn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),H0="1.5.5",ed=class extends sd.EventEmitter{constructor(e,t,i,r,s,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?"wss://":"ws://";this._baseUrl=o+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+H0),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Ie.log("Server message received:",s)}catch{Ie.log("Invalid server message",r.data);return}this.emit(Rr.Message,s)},this._socket.onclose=r=>{this._disconnected||(Ie.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Rr.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ie.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ie.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:yn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Rr.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Qc=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Pr.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ie.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Ie.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Ie.log(`Received ICE candidates for ${t}:`,a.candidate),s.socket.send({type:yn.Candidate,payload:{candidate:a.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ie.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Qf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ie.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Qf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ie.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ie.log("Listening for data channel"),e.ondatachannel=a=>{Ie.log("Received data channel");let o=a.channel;s.getConnection(t,i)._initializeDataChannel(o)},Ie.log("Listening for remote stream"),e.ontrack=a=>{Ie.log("Received remote stream");let o=a.streams[0],l=s.getConnection(t,i);if(l.type===Pr.Media){let c=l;this._addStreamToMediaConnection(o,c)}}}cleanup(){Ie.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Ie.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ie.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Pr.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:yn.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Ht.WebRTC,r),Ie.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(Ht.WebRTC,i),Ie.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Ie.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ie.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:yn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(Ht.WebRTC,r),Ie.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(Ht.WebRTC,i),Ie.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,r=this.connection.provider;Ie.log("Setting remote description",t);let s=this;try{await i.setRemoteDescription(t),Ie.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(a){r.emitError(Ht.WebRTC,a),Ie.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){Ie.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ie.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Ht.WebRTC,t),Ie.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ie.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ie.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ie.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},eu=class extends sd.EventEmitter{emitError(e,t){Ie.error("Error:",t),this.emit("error",new td(`${e}`,t))}},td=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},tu=class extends eu{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},nu=class n extends tu{static#e=this.ID_PREFIX="mc_";get type(){return Pr.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Pn.randomToken(),this._negotiator=new Qc(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ie.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ie.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ie.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case yn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case yn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ie.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ie.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},nd=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:a}=this._options,o=new URL(`${t}://${i}:${r}${s}${a}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",H0),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ie.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Pn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Pn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ie.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},iu=class n extends tu{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Pr.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+B0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Qc(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ie.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ie.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ie.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(ad.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case yn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case yn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ie.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},_o=class extends iu{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>iu.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ie.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},xo=class extends _o{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new jc,this.serialization=ru.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=vf(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let r=pS(i.data);this._handleDataMessage({data:r})}}_send(e,t){let i=xf(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ie.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},id=class extends _o{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=ru.None}},rd=class extends _o{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Pn.chunkedMTU){this.emitError(ad.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=ru.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var bo=class n extends eu{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:id,json:rd,binary:xo,"binary-utf8":xo,default:xo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Pn.CLOUD_HOST,port:Pn.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Pn.randomToken(),config:Pn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Pn.CLOUD_HOST?this._options.secure=Pn.isSecure():this._options.host==Pn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ie.setLogFunction(this._options.logFunction),Ie.logLevel=this._options.debug||0,this._api=new nd(t),this._socket=this._createServerConnection(),!Pn.supports.audioVideo&&!Pn.supports.data){this._delayedAbort(Ht.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Pn.validateId(i)){this._delayedAbort(Ht.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(Ht.ServerError,r))}_createServerConnection(){let e=new ed(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Rr.Message,t=>{this._handleMessage(t)}),e.on(Rr.Error,t=>{this._abort(Ht.SocketError,t)}),e.on(Rr.Disconnected,()=>{this.disconnected||(this.emitError(Ht.Network,"Lost connection to server."),this.disconnect())}),e.on(Rr.Close,()=>{this.disconnected||this._abort(Ht.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,r=e.src;switch(t){case yn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case yn.Error:this._abort(Ht.ServerError,i.msg);break;case yn.IdTaken:this._abort(Ht.UnavailableID,`ID "${this.id}" is taken`);break;case yn.InvalidKey:this._abort(Ht.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case yn.Leave:Ie.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case yn.Expire:this.emitError(Ht.PeerUnavailable,`Could not connect to peer ${r}`);break;case yn.Offer:{let s=i.connectionId,a=this.getConnection(r,s);if(a&&(a.close(),Ie.warn(`Offer received for existing Connection ID:${s}`)),i.type===Pr.Media){let l=new nu(r,this,{connectionId:s,_payload:i,metadata:i.metadata});a=l,this._addConnection(r,a),this.emit("call",l)}else if(i.type===Pr.Data){let l=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=l,this._addConnection(r,a),this.emit("connection",l)}else{Ie.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(s);for(let l of o)a.handleMessage(l);break}default:{if(!i){Ie.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=i.connectionId,a=this.getConnection(r,s);a&&a.peerConnection?a.handleMessage(e):s?this._storeMessage(s,e):Ie.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ie.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Ht.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ie.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Ht.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ie.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new nu(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Ie.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ie.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ie.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ie.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ie.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ie.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Ht.ServerError,t))}};var pd={};Xr(pd,{INSTRUMENTS:()=>ri,Source:()=>ii,carnet:()=>fd,coder:()=>q0,contexte:()=>uu,decoder:()=>mu,direct:()=>Ot,effacer:()=>fu,enregistres:()=>cd,etouffer:()=>ud,initAudio:()=>cu,lieu:()=>hd,niveau:()=>pu,orchestre:()=>dd,oreilles:()=>hu,pas:()=>Lr,sources:()=>ou,volume:()=>SS,volumeAmbiance:()=>To,volumeMusique:()=>du});var ri=[{cle:"canard",nom:"Canard",verbe:"fait coin-coin"},{cle:"cloche",nom:"Cloche de vache",verbe:"sonne sa cloche"},{cle:"klaxon",nom:"Klaxon",verbe:"klaxonne"},{cle:"hibou",nom:"Hibou",verbe:"hulule"},{cle:"ocarina",nom:"Ocarina",verbe:"joue de l'ocarina"},{cle:"sifflet",nom:"Sifflet",verbe:"siffle"}],Ir,su=.6,He,Hi,ra,od,Mo,au=.5,So={},ou=new Set;function W0(n,e){let t=n.createBuffer(1,Math.ceil(e*44100),44100),i=t.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;return t}async function yS(n,e){let t=new OfflineAudioContext(1,Math.ceil(n*44100),44100);e({c:t,osc(o,l,c,f,h,{f1:u,att:p=.01,rel:g=.05,dest:x=t.destination,vib:m=0,vibF:d=6}={}){let v=t.createOscillator(),b=t.createGain();if(v.type=o,v.frequency.setValueAtTime(l,c),u&&v.frequency.exponentialRampToValueAtTime(u,c+f),m){let y=t.createOscillator(),S=t.createGain();y.frequency.value=d,S.gain.value=m,y.connect(S).connect(v.frequency),y.start(c),y.stop(c+f)}b.gain.setValueAtTime(0,c),b.gain.linearRampToValueAtTime(h,c+p),b.gain.setValueAtTime(h,Math.max(c+p,c+f-g)),b.gain.linearRampToValueAtTime(0,c+f),v.connect(b).connect(x),v.start(c),v.stop(c+f+.01)},frappe(o,l,c,f,h,u=t.destination){let p=t.createOscillator(),g=t.createGain();p.type=o,p.frequency.value=l,g.gain.setValueAtTime(h,c),g.gain.exponentialRampToValueAtTime(5e-4,c+f),p.connect(g).connect(u),p.start(c),p.stop(c+f)},bruit(o,l,c,f,h,u=1,p=t.destination,g=!0){let x=t.createBufferSource(),m=t.createGain(),d=t.createBiquadFilter();x.buffer=W0(t,l),d.type=f,d.frequency.value=h,d.Q.value=u,m.gain.setValueAtTime(c,o),g&&m.gain.exponentialRampToValueAtTime(5e-4,o+l),x.connect(d).connect(m).connect(p),x.start(o)},filtre(o,l,c=1,f=t.destination){let h=t.createBiquadFilter();return h.type=o,h.frequency.value=l,h.Q.value=c,h.connect(f),h}});let r=await t.startRendering(),s=r.getChannelData(0),a=0;for(let o of s)a=Math.max(a,Math.abs(o));if(a)for(let o=0;o<s.length;o++)s[o]*=.9/a;return r}var cd=new Set,G0={manege:[.15,15.66],fontaine:[.15,7.66]},Ft=n=>440*2**((n-69)/12),_S=new Set(["canard","cloche","klaxon","hibou","ocarina","sifflet","manege","etang","clocher","fontaine","retrouve","fini"]),bS={canard:[.75,n=>{for(let[e,t]of[[0,.2],[.27,.36]]){let i=n.filtre("bandpass",1150,2.2),r=n.filtre("bandpass",2300,3);n.osc("sawtooth",300,e,t,1,{f1:215,dest:i}),n.osc("sawtooth",302,e,t,.6,{f1:213,dest:r}),n.bruit(e,t,.12,"bandpass",1800,1)}}],cloche:[1.5,n=>{for(let e of[0,.3,.6])n.frappe("square",562,e,.8,.5,n.filtre("bandpass",900,.7)),n.frappe("square",845,e,.6,.5,n.filtre("bandpass",1500,.7)),n.bruit(e,.03,.8,"highpass",2500)}],klaxon:[.9,n=>{let e=n.filtre("lowpass",2800,1);for(let[t,i]of[[0,.16],[.24,.5]])n.osc("sawtooth",392,t,i,.5,{dest:e}),n.osc("sawtooth",494,t,i,.5,{dest:e}),n.osc("square",196,t,i,.3,{dest:e})}],hibou:[1.5,n=>{for(let[e,t,i,r]of[[0,.22,560,600],[.4,.85,620,520]])n.osc("triangle",i,e,t,.8,{f1:r,att:.05,rel:.2,vib:12,vibF:9}),n.osc("sine",i*2,e,t,.25,{f1:r*2,att:.05,rel:.2}),n.bruit(e,t,.25,"bandpass",1400,1.5)}],ocarina:[1.2,n=>{for(let[e,t,i]of[[0,.26,74],[.3,.26,78],[.6,.55,81]])n.osc("sine",Ft(i),e,t,.7,{att:.04,rel:.12,vib:5,vibF:5}),n.osc("triangle",Ft(i)*2,e,t,.12,{att:.04,rel:.12}),n.bruit(e,t,.05,"bandpass",Ft(i)*2,2,void 0,!1)}],sifflet:[1.2,n=>{for(let[e,t]of[[0,.3],[.42,.65]]){for(let i of[622,784,932])n.osc("triangle",i,e,t,.3,{att:.05,rel:.15});n.bruit(e,t,.1,"bandpass",1600,1,void 0,!1)}}],manege:[14.4,n=>{let e=n.filtre("lowpass",3800),t=.3;[72,76,79,84,0,79,81,79,77,76,0,72,74,77,81,86,0,81,83,81,79,77,0,74,76,79,84,88,0,84,86,84,83,81,79,77,76,74,71,74,79,77,72,0,67,72,0,0].forEach((r,s)=>r&&["square","triangle"].forEach((a,o)=>n.osc(a,Ft(r+o*12),s*t,t*.9,o?.22:.16,{dest:e,att:.02,vib:4})));for(let r=0;r<16;r++){let s=[48,48,50,50,48,48,53,53,48,48,53,50,55,55,48,48][r];n.osc("triangle",Ft(s),r*3*t,t*.8,.4,{dest:e});for(let a of[1,2])for(let o of[12,16,19])n.osc("square",Ft(s+o),(r*3+a)*t,t*.45,.05,{dest:e})}}],etang:[7,n=>{for(let[e,t]of[[.1,1],[.55,1],[1.9,.8],[2.2,.8],[2.5,.8],[3.7,1.25],[4.6,1],[5,1],[5.9,.8]])for(let i=0;i<6;i++)n.osc("sawtooth",190*t,e+i*.035,.03,.6,{dest:n.filtre("bandpass",1250*t,3),att:.004,rel:.02});n.bruit(0,7,.02,"bandpass",900,.5,void 0,!1)}],clocher:[11,n=>{for(let e of[0,2.2,4.4])[[.5,5,.3],[1,4.5,.5],[1.19,3,.35],[1.5,2.5,.25],[2,2.5,.35],[2.74,1.3,.2],[4.1,.7,.12]].forEach(([t,i,r])=>n.frappe("sine",330*t,e,i,r))}],fontaine:[4,n=>{n.bruit(0,4,.3,"bandpass",1500,.4,void 0,!1);for(let e=0;e<60;e++){let t=Math.random()*3.8,i=600+Math.random()*1500;n.osc("sine",i,t,.06,.14,{f1:i*1.5})}}],retrouve:[1.1,n=>[72,76,79,84].forEach((e,t)=>{n.frappe("triangle",Ft(e),t*.09,.7,.4),n.frappe("sine",Ft(e)*2,t*.09,.4,.2)})],fini:[2.6,n=>[[0,60],[0,67],[.2,72],[.4,76],[.6,79],[.95,77],[1.15,79],[1.35,84],[1.35,76],[1.35,72]].forEach(([e,t])=>{n.osc("sawtooth",Ft(t),e,e>1.3?1.1:.22,.25,{dest:n.filtre("lowpass",2500),vib:5})})],pince:[.3,n=>{for(let e of[0,.11])n.bruit(e,.02,1,"bandpass",3100-e*6e3,3),n.frappe("square",1850-e*4e3,e,.05,.25)}],renifle:[1.5,n=>{for(let[e,t]of[[0,.22],[.32,.22],[.66,.6]])n.bruit(e,t,.7,"bandpass",640,4,void 0,!1);n.osc("sawtooth",92,.66,.7,.18,{f1:70,att:.2,rel:.3,dest:n.filtre("lowpass",500,4)})}],tampon:[1.4,n=>{n.frappe("sine",48,0,.9,1),n.bruit(0,.12,.9,"lowpass",900,.7);for(let e of[185,196,277])n.osc("sawtooth",e,.05,1.2,.14,{f1:e*.5,rel:.8,dest:n.filtre("lowpass",1300)})}],coeur:[.6,n=>{n.frappe("sine",58,0,.22,1),n.frappe("sine",50,.2,.3,.7)}],objet:[1.3,n=>{n.frappe("sine",1568,0,.9,.4),n.frappe("sine",2349,.12,.9,.3),n.frappe("triangle",784,0,.3,.15)}],prendre:[.35,n=>{n.osc("triangle",420,0,.12,.6,{f1:880}),n.bruit(0,.05,.4,"highpass",2500)}],poser:[.4,n=>{n.frappe("triangle",190,0,.25,.9),n.bruit(0,.06,.7,"lowpass",1400)}],marteau:[.5,n=>{n.frappe("square",1240,0,.3,.16),n.frappe("sine",2790,0,.35,.3),n.frappe("triangle",170,0,.14,.9),n.bruit(0,.02,.9,"highpass",2200)}],installe:[1.2,n=>{n.frappe("triangle",110,0,.5,1),n.bruit(0,.1,.6,"lowpass",1800),[60,67,72].forEach((e,t)=>n.osc("square",Ft(e),.18+t*.12,.5,.16,{att:.03,rel:.2,dest:n.filtre("lowpass",2200)}))}],manivelle:[.8,n=>{for(let e=0;e<5;e++)n.bruit(e*.13,.04,.6,"bandpass",1500+e*120,5);n.osc("sawtooth",55,0,.75,.5,{f1:82,att:.1,rel:.2,dest:n.filtre("lowpass",420)})}],zip:[.3,n=>{let e=n.filtre("bandpass",1500,1.2);n.osc("sawtooth",210,0,.28,.4,{f1:225,att:.06,rel:.1,dest:e}),or(n,0,.28,.5,2100,1.4,e)}],barreau:[.2,n=>{n.frappe("triangle",300,0,.12,.6),n.frappe("sine",620,0,.08,.25)}],bulle:[.7,n=>{n.osc("sine",260,0,.16,.8,{f1:1500});for(let e=0;e<5;e++)n.osc("sine",700+e*190,.15+e*.07,.08,.35,{f1:1300+e*260})}],bocalPose:[.5,n=>{n.frappe("sine",1320,0,.35,.5),n.frappe("sine",3310,0,.2,.25),n.osc("sine",520,.12,.1,.5,{f1:210})}],bocalOuvre:[.45,n=>{n.osc("sine",210,0,.07,.9,{f1:760}),n.bruit(.04,.2,.3,"highpass",3e3)}],oreilles:[1.3,n=>{n.osc("sine",300,0,1.2,.5,{f1:1200,att:.2,rel:.5,vib:40,vibF:7}),n.osc("sine",1210,0,1.2,.4,{f1:296,att:.2,rel:.5,vib:40,vibF:5})}],ranime:[1.4,n=>[60,64,67,72,76,84].forEach((e,t)=>{n.osc("triangle",Ft(e),t*.1,.6,.35,{att:.02,rel:.4})})],baleine:[7,n=>{let e=n.filtre("lowpass",900,2);for(let[t,i,r,s]of[[0,2.4,130,240],[2.2,1.9,260,160],[4.2,2.6,170,92]])n.osc("triangle",r,t,i,.6,{f1:s,att:.6,rel:.9,vib:6,vibF:4,dest:e}),n.osc("sine",r*2.01,t,i,.22,{f1:s*2,att:.6,rel:.9,vib:9,vibF:3})}],cabine:[3.4,n=>{let e=n.filtre("bandpass",1500,.8);for(let t of[0,1.8])for(let i=0;i<22;i++)n.frappe("sine",i%2?1170:1460,t+i*.05,.2,.35,e)}],source:[5,n=>{n.bruit(0,5,.12,"lowpass",260,1,void 0,!1);for(let e=0;e<46;e++){let t=Math.random()*4.7,i=160+Math.random()*420;n.osc("sine",i,t,.09+Math.random()*.12,.2,{f1:i*2.1})}}],...Object.fromEntries([0,1,2,3,4].flatMap(n=>[["herbe"+n,[.24,e=>{let t=e.filtre("lowpass",1500+n*160,.5);e.osc("sine",88+n*7,0,.09,.12,{f1:60,att:.02,rel:.06});for(let i=0;i<3;i++)or(e,i*(.028+n*.004),.1+i*.02,.5-i*.12,700+n*130+i*260,.7,t)}]],["gravier"+n,[.26,e=>{let t=e.filtre("lowpass",2300,.5);or(e,0,.13,.5,420+n*40,.7,t);for(let i=0;i<4+n%3;i++)or(e,.015+Math.random()*.11,.035,.16+Math.random()*.16,1100+Math.random()*1e3,1.6,t)}]],["sable"+n,[.3,e=>{or(e,0,.24,.6,340+n*55,.6,e.filtre("lowpass",900,.5)),or(e,.05,.16,.25,800+n*90,.8,e.filtre("lowpass",1300,.5))}]],["eau"+n,[.34,e=>{or(e,0,.26,.4,600+n*70,.6,e.filtre("lowpass",1500,.5)),e.osc("sine",330+n*45,.07,.11,.2,{f1:620+n*50,att:.03,rel:.05})}]],["pasC"+n,[.42,e=>{e.osc("sine",104-n*5,0,.2,.55,{f1:72,att:.018,rel:.14}),or(e,0,.1,.35,360+n*45,.8,e.filtre("lowpass",800,.5)),or(e,.12+n*.012,.15,.13,950+n*120,1.2,e.filtre("lowpass",1700,.5))}]]])),...Object.fromEntries([0,1,2,3,4,5,"T"].map(n=>["orch"+n,[16*.9,e=>MS(e,n)]]))};function or(n,e,t,i,r,s,a){let o=n.c.createGain(),l=n.c.createBufferSource(),c=n.c.createBiquadFilter();l.buffer=W0(n.c,t),c.type="bandpass",c.frequency.value=r,c.Q.value=s,o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+t*.28),o.gain.exponentialRampToValueAtTime(5e-4,e+t),l.connect(c).connect(o).connect(a),l.start(e)}function MS(n,e){let i=[57,60,64],r=[62,65,69],s=[55,59,62],a=[60,64,67],o=[53,57,60],l=[56,59,64],c=[i,i,r,r,s,s,a,a,o,o,r,r,l,l,i,l],f=[[76,2],[77,1],[76,2],[72,1],[74,2],[77,1],[81,3],[79,2],[77,1],[74,2],[71,1],[76,2],[79,1],[84,3],[81,2],[79,1],[77,2],[81,1],[77,2],[74,1],[69,3],[71,2],[74,1],[80,2],[76,1],[81,1],[76,1],[72,1],[71,3]];if(e===0){let h=n.filtre("bandpass",620,.8),u=n.filtre("bandpass",1250,2.5);c.forEach((p,g)=>{let x=(g%2?p[2]-12:p[0])-12;for(let m of[h,u])n.osc("sawtooth",Ft(x)*1.02,g*3*.3,.3*.8,m===h?.8:.35,{f1:Ft(x),att:.012,rel:.12,dest:m})})}if(e===1&&c.forEach((h,u)=>[0,1,2,1,2,1].forEach((p,g)=>{let x=(u*3+g*.5)*.3,m=Ft(h[p]+12);n.frappe("sine",m,x,.55,.5),n.frappe("sine",m*2.76,x,.22,.14),n.frappe("triangle",m*2,x,.3,.12)})),e===2){let h=n.filtre("lowpass",1500,.8);c.forEach((u,p)=>[1,2].forEach(g=>u.forEach(x=>n.osc("sawtooth",Ft(x),(p*3+g)*.3,.3*.5,.2,{att:.015,rel:.06,dest:h}))))}if(e===3)for(let h=0;h<16;h+=2){let u=c[h],p=c[h+1];[u[0]+12,u[2]].forEach((g,x)=>{let m=x?p[2]:p[0]+12;for(let[d,v]of g===m?[[g,6]]:[[g,3]])n.osc("triangle",Ft(d),h*3*.3,v*.3,.4,{att:.16,rel:.25,vib:3,vibF:5});g!==m&&n.osc("triangle",Ft(m),(h+1)*3*.3,3*.3,.4,{att:.16,rel:.25,vib:3,vibF:5})})}if(e===4){let h=0;for(let[u,p]of f)h+p<=48&&(n.osc("sine",Ft(u),h*.3,p*.3*.94,.7,{att:.035,rel:.1,vib:5,vibF:5.5}),n.osc("triangle",Ft(u)*2,h*.3,p*.3*.94,.1,{att:.035,rel:.1}),n.bruit(h*.3,.06,.06,"bandpass",Ft(u)*2,2)),h+=p}if(e===5&&c.forEach((h,u)=>{u%2?[[2,0],[1,.5],[2,1],[0,1.5],[2,2]].forEach(([p,g])=>{let x=(u*3+g)*.3;n.osc("sine",Ft(h[p]+24),x,.3*.42,.5,{att:.02,rel:.06,vib:14,vibF:22}),n.bruit(x,.05,.05,"bandpass",4200,2)}):u%4===0&&n.osc("sine",Ft(h[2]+24),u*3*.3,.3*1.6,.35,{att:.05,rel:.2,vib:20,vibF:20})}),e==="T")for(let h=0;h<16;h++){n.frappe("sine",66,h*3*.3,.26,1),n.bruit(h*3*.3,.04,.35,"lowpass",900);for(let u of[1,2])n.bruit((h*3+u)*.3,.09,.28,"highpass",5200),n.frappe("triangle",210,(h*3+u)*.3,.06,.14);if(h%8===7)for(let u=0;u<6;u++)n.bruit((h*3+u*.5)*.3,.07,.2+u*.05,"bandpass",1900,.8)}}async function cu(){if(He)return await He.resume(),He;He=new(window.AudioContext||window.webkitAudioContext),He.resume();let n=He.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,Hi=He.createGain(),Hi.gain.value=.9,Hi.connect(n).connect(He.destination),ra=He.createGain(),ra.gain.value=au,ra.connect(Hi),Ir=He.createGain(),Ir.gain.value=su,Ir.connect(n),od=He.createConvolver();let e=He.createBuffer(2,He.sampleRate*1.6,He.sampleRate);for(let t=0;t<2;t++){let i=e.getChannelData(t);for(let r=0;r<i.length;r++)i[r]=(Math.random()*2-1)*(1-r/i.length)**4}return od.buffer=e,Mo=He.createGain(),Mo.gain.value=.22,Mo.connect(od).connect(Hi),await Promise.all(Object.entries(bS).map(async([t,[i,r]])=>{try{if(!_S.has(t))throw 0;let s=await fetch(`sons/${t}.mp3`);if(!s.ok)throw 0;So[t]=await He.decodeAudioData(await s.arrayBuffer()),cd.add(t)}catch{So[t]=await yS(i,r)}})),He}var uu=()=>He;function SS(n){Hi&&Hi.gain.setTargetAtTime(n,He.currentTime,.03)}var ii=class{constructor(e,t,i,{ref:r=2,pente:s=1.15,gain:a=1,rev:o=1,portee:l=0}={}){this.portee=l,this.x=e,this.y=t,this.z=i,this.entree=He.createGain(),this.entree.gain.value=a,this.filtre=He.createBiquadFilter(),this.filtre.type="lowpass",this.filtre.frequency.value=18e3;let c=this.pan=He.createPanner();c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=r,c.rolloffFactor=s,this.prox=He.createGain(),this.prox.gain.value=l?0:1,this.entree.connect(this.prox).connect(this.filtre).connect(c).connect(l?ra:Hi),this.rev=He.createGain(),this.rev.gain.value=.5*o,l||c.connect(this.rev).connect(Mo),this.placer(e,i,t),ou.add(this)}placer(e,t,i=this.y){this.x=e,this.y=i,this.z=t;let r=He.currentTime;for(let s of[this.pan,this.suiveur])s&&(s.positionX?(s.positionX.setTargetAtTime(e,r,.03),s.positionY.setTargetAtTime(i,r,.03),s.positionZ.setTargetAtTime(t,r,.03)):s.setPosition(e,i,t))}jouer(e,{vitesse:t=1,v:i=1,boucle:r=!1,quand:s=0}={}){let a=He.createBufferSource(),o=He.createGain();return a.buffer=typeof e=="string"?So[e]:e,a.loop=r,a.playbackRate.value=t,o.gain.value=i,r&&cd.has(e)&&G0[e]&&([a.loopStart,a.loopEnd]=G0[e]),a.connect(o).connect(this.entree),a.start(He.currentTime+s,r?.2+Math.random()*(a.buffer.duration-.6):0),this.son=a,a}couper(){try{this.son?.stop()}catch{}this.pan.disconnect(),this.entree.disconnect(),this.rev.disconnect(),ou.delete(this)}};function Ot(n,e=1,t=!1,i=1){let r=He.createBufferSource(),s=He.createGain();return r.buffer=So[n],r.loop=t,r.playbackRate.value=i,s.gain.value=e,r.connect(s).connect(Hi),r.start(),r}function hu(n,e,t,i){let r=He.listener,s=He.currentTime,a=-Math.sin(i),o=-Math.cos(i);r.positionX?(r.positionX.setTargetAtTime(n,s,.015),r.positionY.setTargetAtTime(e,s,.015),r.positionZ.setTargetAtTime(t,s,.015),r.forwardX.setTargetAtTime(a,s,.015),r.forwardY.value=0,r.forwardZ.setTargetAtTime(o,s,.015),r.upX.value=0,r.upY.value=1,r.upZ.value=0):(r.setPosition(n,e,t),r.setOrientation(a,0,o,0,1,0))}function ud(n,e,t,i){let r=-Math.sin(t),s=-Math.cos(t);for(let a of ou){let o=a.x-n,l=a.z-e,c=Math.hypot(o,l)||1,f=Math.max(0,-(o*r+l*s)/c),h=0;for(let p of i){if(!p.haut)continue;let g=((p.x-n)*o+(p.z-e)*l)/(c*c);g<=0||g>=1||Math.hypot(n+o*g-p.x,e+l*g-p.z)<p.r*.85&&Math.hypot(a.x-p.x,a.z-p.z)>p.r&&h++}if(a.portee){let p=Math.max(0,1-c/a.portee);a.prox.gain.setTargetAtTime(p*p*(3-2*p),He.currentTime,.15)}let u=17e3*(1-.72*f*Math.min(1,c/3))/(1+h*2.2)/(1+c/70);a.filtre.frequency.setTargetAtTime(Math.max(700,u),He.currentTime,.06)}}function To(n){au=n,He&&ra.gain.setTargetAtTime(n,He.currentTime,.1)}function fu(n=2.2){let e=He.currentTime,t=ra.gain;t.cancelScheduledValues(e),t.setTargetAtTime(au*.12,e,.08),t.setTargetAtTime(au,e+n,.6);let i=Ir.gain;i.cancelScheduledValues(e),i.setTargetAtTime(su*.22,e,.08),i.setTargetAtTime(su,e+n,.5)}function du(n){su=n,He&&Ir.gain.setTargetAtTime(n,He.currentTime,.1)}function pu(n){let e=He.createAnalyser(),t=new Float32Array(256);return e.fftSize=256,n.connect(e),()=>{e.getFloatTimeDomainData(t);let i=0;for(let r of t)i=Math.max(i,Math.abs(r));return i}}function hd(n){He&&Mo.gain.setTargetAtTime(n==="abysse"?.5:.22,He.currentTime,.2)}var ld=12e3,lu=255;function q0(n,e){let t=e/ld,i=Math.floor(n.length/t),r=new Uint8Array(i),s=.05;for(let o of n)s=Math.max(s,Math.abs(o));for(let o=0;o<i;o++){let l=0,c=0;for(let f=Math.floor(o*t);f<(o+1)*t&&f<n.length;f++)l+=n[f],c++;l=l/(c||1)/s*.9,r[o]=Math.round((Math.sign(l)*Math.log(1+lu*Math.abs(l))/Math.log(1+lu)+1)*127.5)}let a="";for(let o=0;o<i;o+=8e3)a+=String.fromCharCode(...r.subarray(o,o+8e3));return btoa(a)}function mu(n){let e=atob(n),t=e.length;if(!t||t>ld*6)return null;let i=He.createBuffer(1,t,ld),r=i.getChannelData(0);for(let s=0;s<t;s++){let a=e.charCodeAt(s)/127.5-1;r[s]=Math.sign(a)*((1+lu)**Math.abs(a)-1)/lu}return i}function fd(n){let e=He.sampleRate,t=e*4,i=new Float32Array(t),r=0,s=He.createScriptProcessor(2048,1,1),a=He.createGain();return a.gain.value=0,n.connect(s),s.connect(a).connect(Hi),s.onaudioprocess=o=>{let l=o.inputBuffer.getChannelData(0);for(let c=0;c<l.length;c++)i[(r+c)%t]=l[c];r+=l.length},{prendre(o){let l=Math.min(Math.floor(o*e),r,t),c=new Float32Array(l);for(let f=0;f<l;f++)c[f]=i[(r-l+f+t*8)%t];return q0(c,e)},couper(){s.disconnect()}}}function dd(){let n=He.currentTime+.15,e=[],t=(s,a)=>{let o=He.createBufferSource(),l=He.createGain();o.buffer=So[s],o.loop=!0,l.gain.value=0,o.connect(l).connect(a),o.start(n);let c=-1,f={g:l,regler(h,u=1){h!==c&&(c=h,l.gain.setTargetAtTime(h*u,He.currentTime,h?.5:.25))},couper(){try{o.stop()}catch{}l.disconnect()}};return e.push(f),f},i=[.62,.17,.34,.18,.19,.11],r=t("orchT",Ir);return{partie(s,a){let o=Ir,l=null;a&&(l=He.createPanner(),l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=5,l.rolloffFactor=1.1,l.connect(Ir),o=l,a.suiveur=l,a.placer(a.x,a.z));let c=t("orch"+s,o);return{regler:f=>c.regler(f,i[s])}},tambour(s){r.regler(s,.36)},couper(){e.forEach(s=>s.couper())}}}var V0={};function Lr(n){let e;do e=Math.floor(Math.random()*5);while(e===V0[n]);return V0[n]=e,n+e}var Lo={};Xr(Lo,{COMMUN:()=>rn,DESSIN:()=>Sn,FAIRE:()=>Su,LUM:()=>Eu,MOD:()=>Vi,M_FEUILLE:()=>Cu,M_HALO:()=>wd,M_HERBE:()=>Mg,M_OBJ:()=>_g,RELIEF:()=>Io,SOL_V:()=>wu,TAILLE:()=>hr,TOUFFE:()=>da,U:()=>me,aube:()=>Td,banquet:()=>f1,bonhomme:()=>o1,bulle:()=>p1,cam:()=>Ze,carteSol:()=>Ru,chaise:()=>d1,cible:()=>Ud,construire:()=>i1,controleur:()=>c1,corde:()=>ma,demarrer:()=>Od,densite:()=>Fd,dessiner:()=>hs,echelle:()=>Ld,grappin:()=>Nd,grille:()=>fa,guirlandes:()=>Pu,halos:()=>us,lanterne:()=>Iu,levier:()=>Cd,lireModeles:()=>Ed,lueur:()=>Id,main:()=>l1,nuee:()=>cs,objet:()=>h1,palette:()=>Ro,piece:()=>Ve,pont:()=>Dd,poserRelief:()=>Au,qualite:()=>Br,rails:()=>Pd,regler:()=>Lu,scene:()=>Xe,taille:()=>ga,teinteSimple:()=>un,vignettes:()=>zd,wagonnet:()=>Rd});var sa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var xi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},TS=new Xs(-1,1,1,-1,0,1),md=class extends Ut{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}},ES=new md,aa=class{constructor(e){this._mesh=new nt(ES,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,TS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var oa=class extends xi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof at?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ss.clone(e.uniforms),this.material=new at({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new aa(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Eo=class extends xi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},gu=class extends xi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var vu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ne);this._width=i.width,this._height=i.height,t=new Nt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oa(sa),this.copyPass.material.blending=sr,this.timer=new Ka}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Eo!==void 0&&(a instanceof Eo?i=!0:a instanceof gu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xu=class extends xi{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var $0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var la=class n extends xi{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Nt(s,a,{type:Xt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let h=new Nt(s,a,{type:Xt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let u=new Nt(s,a,{type:Xt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),a=Math.round(a/2)}let o=$0;this.highPassUniforms=ss.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new at({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Ne(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ss.clone(sa.uniforms),this.blendMaterial=new at({uniforms:this.copyUniforms,vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader,premultipliedAlpha:!0,blending:Cr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new Fn,this._fsQuad=new aa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ne(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let r=[],s=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new at({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new at({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};la.BlurDirectionX=new Ne(1,0);la.BlurDirectionY=new Ne(0,1);var Gn=Uint8Array,ca=Uint16Array,wS=Int32Array,X0=new Gn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Y0=new Gn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),AS=new Gn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),J0=function(n,e){for(var t=new ca(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new wS(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Z0=J0(X0,2),K0=Z0.b,CS=Z0.r;K0[28]=258,CS[258]=28;var j0=J0(Y0,0),RS=j0.b,U2=j0.r,xd=new ca(32768);for(mt=0;mt<32768;++mt)lr=(mt&43690)>>1|(mt&21845)<<1,lr=(lr&52428)>>2|(lr&13107)<<2,lr=(lr&61680)>>4|(lr&3855)<<4,xd[mt]=((lr&65280)>>8|(lr&255)<<8)>>1;var lr,mt,wo=(function(n,e,t){for(var i=n.length,r=0,s=new ca(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new ca(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new ca(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],f=e-n[r],h=a[n[r]-1]++<<f,u=h|(1<<f)-1;h<=u;++h)o[xd[h]>>l]=c}else for(o=new ca(i),r=0;r<i;++r)n[r]&&(o[r]=xd[a[n[r]-1]++]>>15-n[r]);return o}),Ao=new Gn(288);for(mt=0;mt<144;++mt)Ao[mt]=8;var mt;for(mt=144;mt<256;++mt)Ao[mt]=9;var mt;for(mt=256;mt<280;++mt)Ao[mt]=7;var mt;for(mt=280;mt<288;++mt)Ao[mt]=8;var mt,Q0=new Gn(32);for(mt=0;mt<32;++mt)Q0[mt]=5;var mt;var PS=wo(Ao,9,1);var IS=wo(Q0,5,1),gd=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},yi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},vd=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},LS=function(n){return(n+7)/8|0},DS=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Gn(n.subarray(e,t))};var NS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],_i=function(n,e,t){var i=new Error(e||NS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,_i),!t)throw i;return i},US=function(n,e,t,i){var r=n.length,s=i?i.length:0,a=r*8,o=!t,l=e.i,c=o||l!=2,f=e.f||0,h=e.p||0,u=e.b||0,p=e.l,g=e.d,x=e.m,m=e.n;if(!r||f&&!p)return o?new Gn(0):t.subarray(0,e.b||0);o&&(t=new Gn(r*3));var d=function(fe){var Ye=t.length;if(fe>Ye){var ze=new Gn(Math.max(Ye*2,fe));ze.set(t),t=ze}};do{if(!p){f=yi(n,h,1);var v=yi(n,h+1,3);if(h+=3,v)if(v==1)p=PS,g=IS,x=9,m=5;else if(v==2){var M=yi(n,h,31)+257,_=yi(n,h+10,15)+4,E=M+yi(n,h+5,31)+1;h+=14;for(var R=new Gn(E),C=new Gn(19),L=0;L<_;++L)C[AS[L]]=yi(n,h+L*3,7);h+=_*3;for(var N=gd(C),B=(1<<N)-1,I=wo(C,N,1),L=0;L<E;){var V=I[yi(n,h,B)];h+=V&15;var b=V>>4;if(b<16)R[L++]=b;else{var X=0,W=0;for(b==16?(W=3+yi(n,h,3),h+=2,X=R[L-1]):b==17?(W=3+yi(n,h,7),h+=3):b==18&&(W=11+yi(n,h,127),h+=7);W--;)R[L++]=X}}var oe=R.subarray(0,M),Z=R.subarray(M);x=gd(oe),m=gd(Z),p=wo(oe,x,1),g=wo(Z,m,1)}else _i(1);else{var b=LS(h)+4,y=n[b-4]|n[b-3]<<8,S=b+y;if(S>r){l&&_i(0);break}c&&d(u+y),t.set(n.subarray(b,Math.min(S,b+t.length-u)),u),e.b=u+=y,e.p=h=S*8,e.f=f;continue}if(h>a){l&&_i(0);break}}c&&d(u+131072);for(var re=(1<<x)-1,ae=(1<<m)-1,$=h;;$=h){var X=p[vd(n,h)&re],ne=X>>4;if(h+=X&15,h>a){l&&_i(0);break}if(X||_i(2),ne<256)t[u++]=ne;else if(ne==256){$=h,p=null;break}else{var k=ne-254;if(ne>264){var L=ne-257,Q=X0[L];k=yi(n,h,(1<<Q)-1)+K0[L],h+=Q}var le=g[vd(n,h)&ae],ce=le>>4;le||_i(3),h+=le&15;var Z=RS[ce];if(ce>3){var Q=Y0[ce];Z+=vd(n,h)&(1<<Q)-1,h+=Q}if(h>a){l&&_i(0);break}c&&d(u+131072);var se=u+k;if(u<Z){var Te=s-Z,Fe=Math.min(Z,se);for(Te+u<0&&_i(3);u<Fe;++u)t[u]=i[Te+u]}for(;u<se;++u)t[u]=t[u-Z]}}e.l=p,e.p=$,e.b=u,e.f=f,p&&(f=1,e.m=x,e.d=g,e.n=m)}while(!f&&(c||u<t.length));return u!=t.length&&o?DS(t,0,u):t.subarray(0,u)};var FS=new Gn(0);var OS=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&_i(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},zS=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function eg(n,e){var t=OS(n),i=n.length-t-8,r=zS(n);return(i<0||r>i*1032)&&_i(6,"invalid gzip data"),US(n.subarray(t,-8),{i:2},e&&e.out||new Gn(r),e&&e.dictionary)}var BS=typeof TextDecoder<"u"&&new TextDecoder,kS=0;try{BS.decode(FS,{stream:!0}),kS=1}catch{}var Dr=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},bi=Math.hypot,Vn=.5,HS=30,Gi=24,yu=(n,e)=>{let t=(n-e)%6.2832;return t>Math.PI&&(t-=6.2832),t<-Math.PI&&(t+=6.2832),t};function tg(n,e,t){let{quartiers:i,reperes:r,centre:s}=n,a=r.filter($=>$!==s),o=Array.from({length:10},()=>e()*6.28),l=i.findIndex($=>$.type==="wagon"),c=i.map(($,ne)=>({k:ne,a:$.a+Math.PI/4,etroit:56+e()*24,wagon:null}));l>=0&&(c[l].etroit=null,c[l].wagon=62+e()*10);let f=($,ne)=>[$+1.3*Math.sin(ne*.11+o[4])+.6*Math.sin(ne*.27+$*.1+o[5]),ne+1.3*Math.sin($*.1+o[6])+.6*Math.sin($*.25-ne*.08+o[7])],h=($,ne)=>{let[k,Q]=f($,ne),le=bi(k,Q),ce=Math.atan2(Q,k),se=15+1.5*Math.sin(3*ce+o[0]);for(let Fe of i)Fe.type!=="wagon"&&(se-=(se-7.5)*Dr(11,3.5,Math.abs(yu(ce,Fe.ab))*Gi));let Te=Math.abs(le-(Gi+se/2))-se/2;if(le>Gi+3)for(let Fe of c){let fe=yu(ce,Fe.a);if(Math.abs(fe)>1.2)continue;let Ye=Math.abs(le*Math.sin(fe)),ze=14+2.5*Math.sin(le*.07+o[1]+Fe.a);Fe.etroit&&(ze-=(ze-9)*Dr(10,3,Math.abs(le-Fe.etroit))),Fe.wagon&&(ze=Math.max(ze,17.5*Dr(16,8,Math.abs(le-Fe.wagon)))),Te=Math.min(Te,Ye-ze/2)}return Te},u=($,ne)=>{let k=bi($,ne),Q=Math.atan2(ne,$),le=0,ce=0;for(let se of i){let Te=Math.exp(-((yu(Q,se.a)/.4)**2));le+=se.v*Te,ce+=Te}return le/ce*Dr(Gi+1,Gi+12,k)},p=($,ne)=>{if(bi($,ne)<Gi+6)return-1;let k=Math.atan2(ne,$),Q=0,le=9;return i.forEach((ce,se)=>{let Te=Math.abs(yu(k,ce.a));Te<le&&(le=Te,Q=se)}),Q},g=($,ne)=>.5*Math.sin($*.052+o[0])*Math.cos(ne*.047+o[1])+.3*Math.sin($*.11+ne*.06+o[2])+.2*Math.sin(ne*.13-$*.05+o[3]),x=[],m=$=>$.loin,d=$=>$.pres;i.forEach(($,ne)=>{for(let[k,Q]of[[0,4.4+e()*1.2],[1,3+e()],[2,2.4]].map(([le,ce])=>[le,ce]))for(let le=0;le<600;le++){let ce=k===0?m($):d($),se=e()*6.28,Te=k===0?ce.r+7+e()*6:9+e()*22,Fe=(k===2?($.pres.x+$.loin.x)/2:ce.x)+Math.cos(se)*Te,fe=(k===2?($.pres.z+$.loin.z)/2:ce.z)+Math.sin(se)*Te,Ye=k===0?4.2+e()*1.2:3.6+e()*2;if(!(p(Fe,fe)!==ne||h(Fe,fe)<Ye+3.5||bi(Fe,fe)>t-Ye-5||a.some(ze=>bi(ze.x-Fe,ze.z-fe)<ze.r+Ye+4)||x.some(ze=>bi(ze.x-Fe,ze.z-fe)<ze.r+Ye+5)||n.allees.some(([ze,Qe])=>{let wt=Qe.x-ze.x,Rt=Qe.z-ze.z,fn=wt*wt+Rt*Rt,St=Math.max(0,Math.min(1,((Fe-ze.x)*wt+(fe-ze.z)*Rt)/fn));return bi(Fe-ze.x-wt*St,fe-ze.z-Rt*St)<Ye+2.5}))){x.push({x:Fe,z:fe,r:Ye,h:Q,q:ne,piece:k===0,f:e()*6});break}}});let v=[{o:s,r:20},...a.map($=>({o:$,r:$.r+2}))],b=($,ne)=>{let k=u($,ne),Q=k+g($,ne)*Dr(Gi-6,Gi+6,bi($,ne));for(let ce of v){let se=bi($-ce.o.x,ne-ce.o.z);se<ce.r+7&&(Q+=(k-Q)*Dr(ce.r+7,ce.r,se))}let le=Q;for(let ce of x){let se=$-ce.x,Te=ne-ce.z,Fe=bi(se,Te);if(Fe>ce.r*1.3+1)continue;let fe=Math.atan2(Te,se);Q+=ce.h*Dr(1,0,Fe-ce.r*(1+.1*Math.sin(3*fe+ce.f)+.05*Math.sin(7*fe+ce.f*2))+.5)}return Q-=HS*Dr(.75,-.75,h($,ne)),[Q,le]},y=Math.ceil(2*(t+6)/Vn)+1,S=new Float32Array(y*y),M=new Float32Array(y*y),_=-(y-1)*Vn/2;for(let $=0;$<y;$++)for(let ne=0;ne<y;ne++){let k=b(_+ne*Vn,_+$*Vn);S[$*y+ne]=k[0],M[$*y+ne]=k[1]}let E=$=>(ne,k)=>{let Q=Math.max(0,Math.min(y-1.001,(ne-_)/Vn)),le=Math.max(0,Math.min(y-1.001,(k-_)/Vn)),ce=Q|0,se=le|0,Te=Q-ce,Fe=le-se,fe=se*y+ce;return($[fe]*(1-Te)+$[fe+1]*Te)*(1-Fe)+($[fe+y]*(1-Te)+$[fe+y+1]*Te)*Fe},R=E(S),C=E(M),L=($,ne)=>R($,ne)<C($,ne)-1.4,N=($,ne)=>Math.max(R($,ne),C($,ne)-.15),B=($,ne,k=2)=>{for(let Q=0;Q<8;Q++)if(L($+Math.cos(Q*.785)*k,ne+Math.sin(Q*.785)*k))return!0;return L($,ne)},I=($,ne,k=.8)=>{let Q=R($,ne);return Math.max(Math.abs(R($+k,ne)-Q),Math.abs(R($-k,ne)-Q),Math.abs(R($,ne+k)-Q),Math.abs(R($,ne-k)-Q))/k},V=($,ne)=>x.some(k=>bi($-k.x,ne-k.z)<k.r*1.16+.6),X=($,ne)=>V($,ne)?"falaise":B($,ne,2.2)?"vide":null,W=($,ne,k,Q,le,ce)=>{let se=null,Te=null;for(let fe=le;fe<=ce;fe+=.1){let Ye=L($+k*fe,ne+Q*fe);if(Ye&&!se&&(se=fe),!Ye&&se){Te=fe;break}}if(!se||!Te)return null;let Fe=fe=>[$+k*fe,R($+k*fe,ne+Q*fe),ne+Q*fe];return[Fe(se-.55),Fe(Te+.55)]},oe=[],Z=[],re=[];i.forEach(($,ne)=>{if($.type==="wagon")return;let k=Math.cos($.ab),Q=Math.sin($.ab),le=W(0,0,k,Q,Gi-6,Gi+30);if(!le)return;let[ce,se]=le,Te=oe.length;if(oe.push({m:"pont",l:1.1,a:ce,b:se,type:$.type,q:ne}),Z.push({x:(ce[0]+se[0])/2,z:(ce[2]+se[2])/2,dir:[k,Q],rives:[ce,se],type:$.type==="levis"?"pont":$.type,q:ne}),$.type==="levis")for(let[Fe,fe,Ye]of[[0,ce,-1],[1,se,1]])for(let ze of[-3.4,3.4]){let Qe=fe[0]+k*Ye*1.6-Q*ze,wt=fe[2]+Q*Ye*1.6+k*ze;re.push({x:Qe,z:wt,y:R(Qe,wt),pont:Te,cote:Fe})}});let ae=null;if(l>=0){let $=c[l],ne=Math.cos($.a)*$.wagon,k=Math.sin($.a)*$.wagon,Q=-Math.sin($.a),le=Math.cos($.a),ce=W(ne-Q*14,k-le*14,Q,le,0,28);if(ce){let[se,Te]=ce,Fe=[se[0]-Q*1.2,0,se[2]-le*1.2],fe=[Te[0]+Q*1.2,0,Te[2]+le*1.2];Fe[1]=R(Fe[0],Fe[2]),fe[1]=R(fe[0],fe[2]),ae={a:Fe,b:fe,n:[Q,le]}}}return{N:y,O:_,G:S,D:M,H:R,HC:N,dessus:C,vide:L,bord:B,pente:I,zone:X,plateaux:x,ilots:[],ilotDe:()=>null,quartierDe:p,passages:Z,ponts:oe,poses:[],cables:[],leviers:re,wagon:ae,fentes:c}}function ng(n,e){let t=-Math.sin(e.cap),i=-Math.cos(e.cap),r=n(e.x,e.z),s=a=>[e.x+t*a,n(e.x+t*a,e.z+i*a),e.z+i*a];if(Math.abs((e.y??r)-r)>.6)return null;for(let a=.3;a<=2.2;a+=.15){let o=s(a),l=o[1]-r;if(l>.9){let c=s(a+1.3),f=c[1]-r;return f<1.2||f>8?null:{m:"mur",a:s(Math.max(.05,a-.75)),b:[o[0]+t*.75,c[1],o[2]+i*.75],x:"Dresser l'\xE9chelle"}}if(l<-.9){for(let h=a+1;h<=a+11.5;h+=.15){let u=s(h);if(Math.abs(u[1]-r)<2.4&&Math.abs(s(h+.5)[1]-u[1])<.5)return{m:"pont",a:s(a-.75),b:s(h+.45),x:"Poser l'\xE9chelle en pont"}}let c=s(a+1.3),f=r-c[1];return f>1.2&&f<8?{m:"mur",a:[o[0]+t*.75,c[1],o[2]+i*.75],b:s(a-.6),x:"Descendre l'\xE9chelle"}:null}}return null}var bn=115;function Nr(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var yd={nom:"La Souffleuse",le:"de la Souffleuse",r:3.5,y:2};var _u={foire:{nom:"La f\xEAte foraine",reperes:{machine:yd,manege:{nom:"Man\xE8ge",le:"du man\xE8ge",r:5.2,y:3,son:{gain:.5,portee:26,boucle:!0}},roue:{nom:"Grande roue",le:"de la grande roue",r:2.9,y:6},etang:{nom:"\xC9tang",le:"de l'\xE9tang",r:5.5,mou:!0,y:.3,son:{gain:.4,portee:18,toutes:[11,20]}},clocher:{nom:"Clocher",le:"du clocher",r:2.5,haut:!0,y:9,son:{gain:.7,portee:75,toutes:[35,55]}},groupe:{nom:"Groupe \xE9lectrog\xE8ne",le:"du groupe \xE9lectrog\xE8ne",r:1.5,y:.8},chien:{nom:"Niche",le:"de la niche du chien",r:1.5,y:.6},radio:{nom:"Caravane",le:"de la caravane",r:2.7,haut:!0,y:1.5},carillon:{nom:"Arbre rose",le:"de l'arbre rose",r:.9,y:3},fontaine:{nom:"Fontaine",le:"de la fontaine",r:2.6,y:1,son:{gain:.3,portee:14,boucle:!0}}},decors:[["tente",26,2.75,!0],["stand",24,1.9,!0],["caisses",28,.95,!1],["ballot",26,1,!1],["banc",26,.8,!1],["arbre",250,.5,!1],["fleurs",120,.01,!1]],lampe:"lampe",bord:"cloture",allee:"une all\xE9e",herbe:"l'herbe"},abysse:{nom:"La f\xEAte engloutie",reperes:{machine:yd,epave:{nom:"\xC9pave",le:"de l'\xE9pave",r:3.6,haut:!0,y:2},baleine:{nom:"Baleine",le:"du squelette de baleine",r:2.2,y:2,son:{gain:.55,portee:70,toutes:[40,65]}},cloche_plongee:{nom:"Cloche \xE0 plongeur",le:"de la cloche \xE0 plongeur",r:2.3,haut:!0,y:2},poulpe:{nom:"Pieuvre",le:"de la pieuvre",r:3.5,haut:!0,y:2},cabine:{nom:"Cabine",le:"de la cabine t\xE9l\xE9phonique",r:.9,y:1.5,son:{gain:.45,portee:30,toutes:[18,32]}},source:{nom:"Chemin\xE9es",le:"des chemin\xE9es chaudes",r:2.4,y:2,son:{gain:.35,portee:18,boucle:!0}},coquille:{nom:"Coquillage",le:"du grand coquillage",r:3.1,y:1},phare:{nom:"Phare",le:"du phare englouti",r:2.5,haut:!0,y:8},tramway:{nom:"Tramway",le:"du tramway",r:2.4,haut:!0,y:2}},decors:[["rocher",60,1.4,!0],["amphores",32,1.1,!1],["ancre",18,.7,!1],["corail",130,.8,!1],["algues",180,.5,!1],["etoiles",110,.01,!1]],lampe:"meduse",bord:"falaise",allee:"un chemin de sable",herbe:"les algues"}},GS={caisses:.95,ballot:.95,banc:.55,amphores:.7,corail:.8},ig={manege:"Les chevaux de bois tournaient au charbon. On disait toujours : encore un tour.",roue:"De l\xE0-haut, on voyait la montagne. Puis la fum\xE9e. Puis plus rien.",etang:"Les grenouilles ont pr\xE9venu les premi\xE8res. On a cru qu'elles chantaient.",clocher:"La cloche sonnait l'alerte tous les soirs. On s'y est habitu\xE9.",groupe:"Sur la plaque : \xAB Rien qu'une nuit de plus. \xBB On l'a chang\xE9e cent fois.",chien:"Le chien est parti avant tout le monde. Il avait senti.",radio:"Ici dormait le m\xE9canicien de la Souffleuse. Il disait : une machine, \xE7a se r\xE9pare \xE0 plusieurs.",carillon:"Un arbre a pouss\xE9 entre les man\xE8ges. Personne ne l'avait plant\xE9.",fontaine:"L'eau \xE9tait gratuite. Puis il a fallu un billet. Puis l'air aussi.",epave:"Un man\xE8ge en forme de bateau. Il r\xEAvait de la mer. La mer est venue.",baleine:"Elle est venue voir la f\xEAte. Elle n'a pas trouv\xE9 la sortie.",cloche_plongee:"Ici on vendait l'air au verre. Le grand verre co\xFBtait deux billets.",poulpe:"La pieuvre a repris la caisse. Elle ne rend pas la monnaie.",cabine:"Le t\xE9l\xE9phone sonne encore. Quelqu'un demande si tout va bien.",source:"Ici la mer bout un peu. On disait que c'\xE9tait normal.",coquille:"Colle ton oreille. On n'entend pas la mer, on entend la f\xEAte.",phare:"Il pr\xE9venait les bateaux du danger. Pour nous, personne n'a allum\xE9.",tramway:"Terminus. Le dernier passager a gard\xE9 la place de son ami."};function rg(n,e="foire"){e="foire";let t=Nr(n),i=_u[e],r=Object.keys(i.reperes).slice(1).filter(S=>S!=="etang");for(let S=r.length-1;S>0;S--){let M=Math.floor(t()*(S+1));[r[S],r[M]]=[r[M],r[S]]}let s=["pont","fragile","levis","wagon"];for(let S=3;S>0;S--){let M=Math.floor(t()*(S+1));[s[S],s[M]]=[s[M],s[S]]}let a=t()*6.28,o={cle:"machine",x:0,z:0,rot:0,...yd},l=[o],c=[],f=[-1.3,.9,-.4,1.8].sort(()=>t()-.5),h=s.map((S,M)=>{let _=a+M*Math.PI/2,E=_+(t()-.5)*.12,R=(N,B,I)=>{let V=Math.cos(B)*I,X=Math.sin(B)*I;return{cle:N,x:V,z:X,q:M,rot:Math.atan2(-V,-X)+(t()-.5)*.5,...i.reperes[N]}},C=R(r[2*M],E,46+t()*4),L=R(r[2*M+1],_+(M%2?.3:-.3),84+t()*8);return l.push(C,L),S!=="wagon"&&c.push([o,C]),c.push([C,L]),{k:M,a:_,ab:E,type:S,v:f[M],pres:C,loin:L}});o.rot=a+Math.PI/4+Math.PI;let u={cle:"etabli",x:9999,z:9999,r:0,nom:"",le:""},p=[Math.sin(o.rot),Math.cos(o.rot)],g=[],x=[...l,{x:-p[0]*6.5,z:-p[1]*6.5,r:1.6,mou:!0},{x:p[0]*9,z:p[1]*9,r:6,mou:!0},{x:p[0]*18,z:p[1]*18,r:5,mou:!0}],m=l.find(S=>S.cle==="etang")||{x:0,z:999,r:1},d={graine:n,monde:e,reperes:l,decors:g,allees:c,centre:o,etabli:u,etang:m,quartiers:h,cloche:{x:-p[0]*6.5,z:-p[1]*6.5}};Object.assign(d,d.rel=tg(d,t,bn));for(let S of l)S.y0=d.H(S.x,S.z);let v=(S,M,_,E=1.6)=>d.pente(S,M,Math.max(.8,Math.min(_,2)))<.42&&!d.bord(S,M,Math.max(1.3,_+.7))&&d.ponts.every(R=>[R.a,R.b].every(C=>Math.hypot(C[0]-S,C[2]-M)>_+1.8))&&d.leviers.every(R=>Math.hypot(R.x-S,R.z-M)>_+1.6)&&(!d.wagon||[d.wagon.a,d.wagon.b].every(R=>Math.hypot(R[0]-S,R[2]-M)>_+3))&&d.plateaux.every(R=>!R.piece||Math.hypot(R.x-S,R.z-M)>R.r*1.2+_+1.5)&&Math.hypot(S,M)<bn-_-1&&x.every(R=>Math.hypot(R.x-S,R.z-M)>R.r+_+E),b=(S,M,_,E,R,C)=>{let L={type:S,x:M,z:_,r:E,haut:R,rot:C,teinte:t(),y0:d.H(M,_)};g.push(L),x.push(L)};for(let[S,M]of c){let _=M.x-S.x,E=M.z-S.z,R=Math.hypot(_,E);for(let[C,L]of Array.from({length:Math.max(1,Math.round(R/15))},(N,B,I=Math.max(1,Math.round(R/15)))=>[(B+.7)/(I+.4),B%2?-1:1])){let N=S.x+_*C-E/R*2.2*L,B=S.z+E*C+_/R*2.2*L;v(N,B,.3,.6)&&b(i.lampe,N,B,i.lampe==="lampe"?.25:.01,!1,t()*6.28)}}for(let[S,M,_,E]of i.decors)for(let R=0,C=0;R<M&&C<5e3;C++){let L=t()*6.28,N=(["arbre","algues"].includes(S)?Math.sqrt(.06+.94*t()**.75):Math.sqrt(t()))*bn,B=Math.cos(L)*N,I=Math.sin(L)*N;(_<.1||!Co(d,B,I,1.4+_))&&v(B,I,Math.max(_,.4))&&(b(S,B,I,_,E,["tente","stand","banc"].includes(S)?Math.atan2(-B,-I)+(t()-.5):t()*6.28),R++)}let y=(S,M)=>Math.hypot(S-p[0]*10,M-p[1]*10)<8||Math.hypot(S-p[0]*18,M-p[1]*18)<6.5;d.panneaux=c.flatMap(([S,M])=>{let _=M.x-S.x,E=M.z-S.z,R=Math.hypot(_,E),C=(L,N,B,I=2.5)=>{let V=L.r+(L===o?5.5:4.5),X=L.x+_/R*V*B-E/R*I,W=L.z+E/R*V*B+_/R*I;return(y(X,W)||d.pente(X,W)>.5||d.bord(X,W,1))&&I>0?C(L,N,B,-2.5):{x:X,z:W,y0:d.H(X,W),cache:y(X,W)||d.pente(X,W)>.6||d.bord(X,W,.8),nom:N.nom,rot:Math.atan2(-E*B,_*B)}};return[C(S,M,1),C(M,S,-1)]}).filter(S=>!S.cache);for(let S of d.cables)for(let M of[S.a,S.b])x.push({type:"poteau",x:M[0],z:M[2],r:.12,y0:d.H(M[0],M[2])});for(let S of x)S.h=GS[S.type]??0;return d.obstacles=x.filter(S=>!S.mou&&S.r>.05),d}var Mi=(n,e,t,i=1)=>(!n.pente||n.pente(e,t)<.5&&!n.bord(e,t,1.2))&&n.obstacles.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+i)&&Math.hypot(n.etang.x-e,n.etang.z-t)>n.etang.r+1.5&&Math.hypot(e,t)<bn-2;function sg(n,e,t=40503,i=bn*.6,r=bn-9){let s=Nr(n.graine^t),a=[];if(t===40503&&n.quartiers){let o=[0,1,2,3].sort(()=>s()-.5);for(let l=0;l<e;l++){let c=n.quartiers[o[l%4]],f=null,h=-1;for(let u=0;u<300;u++){let p=c.a+(s()-.5)*.7,g=56+s()*40,x=Math.cos(p)*g,m=Math.sin(p)*g;if(!Mi(n,x,m)||n.zone?.(x,m)||n.quartierDe(x,m)!==c.k)continue;let d=a.length?Math.min(...a.map(v=>Math.hypot(v[0]-x,v[1]-m))):50;if(d>h&&(h=d,f=[x,m]),d>14&&u>40)break}a.push(f||[Math.cos(c.a)*70,Math.sin(c.a)*70])}return a}for(let o=0;o<e;o++){let l=null,c=-1;for(let f=0;f<260;f++){let h=s()*6.28,u=i+s()*(r-i),p=Math.cos(h)*u,g=Math.sin(h)*u;if(!Mi(n,p,g)||n.zone?.(p,g))continue;let x=a.length?Math.min(...a.map(m=>Math.hypot(m[0]-p,m[1]-g))):u;if(x>c&&(c=x,l=[p,g]),!a.length)break}a.push(l||[o*3+6,6])}return a}function Co(n,e,t,i=1.5){for(let[r,s]of n.allees){let a=s.x-r.x,o=s.z-r.z,l=a*a+o*o||1,c=Math.max(0,Math.min(1,((e-r.x)*a+(t-r.z)*o)/l));if(Math.hypot(e-r.x-a*c,t-r.z-o*c)<i)return!0}return!1}function ag(n,e,t){let i=null,r=9;for(let s of n.reperes){let a=Math.hypot(s.x-e,s.z-t)-s.r;a<r&&(r=a,i=s)}return i}var og=new URLSearchParams(location.search),lg={lire(){try{return localStorage.getItem("tesou_langue")}catch{return null}},ecrire(n){try{localStorage.setItem("tesou_langue",n)}catch{}}},ua=og.get("lang")||lg.lire()||(/^fr/i.test(navigator.language||"fr")?"fr":"en");function cg(n){lg.ecrire(n);let e=new URL(location.href);e.searchParams.delete("lang"),location.href=e}var VS=[["La Souffleuse","de la Souffleuse","Blower"],["\xC9tabli","de l'\xE9tabli","workbench"],["Man\xE8ge","du man\xE8ge","carousel"],["Grande roue","de la grande roue","Ferris wheel"],["\xC9tang","de l'\xE9tang","pond"],["Clocher","du clocher","bell tower"],["Groupe \xE9lectrog\xE8ne","du groupe \xE9lectrog\xE8ne","generator"],["Niche","de la niche du chien","dog house"],["Caravane","de la caravane","caravan"],["Arbre rose","de l'arbre rose","pink tree"],["Fontaine","de la fontaine","fountain"],["\xC9pave","de l'\xE9pave","shipwreck"],["Baleine","du squelette de baleine","whale skeleton"],["Cloche \xE0 plongeur","de la cloche \xE0 plongeur","diving bell"],["Pieuvre","de la pieuvre","octopus"],["Cabine","de la cabine t\xE9l\xE9phonique","phone box"],["Chemin\xE9es","des chemin\xE9es chaudes","hot chimneys"],["Coquillage","du grand coquillage","giant shell"],["Phare","du phare englouti","sunken lighthouse"],["Tramway","du tramway","tram"]],Mn={"l'engrenage":"the gear","la manivelle":"the crank","l'ampoule":"the light bulb","la bobine":"the coil","le tuyau":"the pipe","le soufflet":"the bellows","la graine":"the seed","l'arrosoir":"the watering can","le rouage":"the gearwork","le phare":"the lamp","le sifflet":"the whistle","le jardin":"the garden","le billet":"the ticket","l'\xE9chelle":"the ladder","la corde":"the rope","un objet":"something","une all\xE9e":"a path","l'herbe":"the grass","un chemin de sable":"a sand path","les algues":"the seaweed",Canard:"Duck","Cloche de vache":"Cowbell",Klaxon:"Horn",Hibou:"Owl",Ocarina:"Ocarina",Sifflet:"Whistle",Trouver:"Find",Assembler:"Assemble",Installer:"Install",D\u00E9marrer:"Start",Froid:"Cold",Ti\u00E8de:"Warm",Chaud:"Hot",Br\u00FBlant:"Burning","La fum\xE9e a aval\xE9 la f\xEAte. Retrouvez-vous \xE0 l'oreille, r\xE9parez la machine qui la chassera, et pas un bruit quand le Contr\xF4leur passe.":"Smoke has swallowed the fairground. Find each other by ear, fix the machine that will blow it away, and not a sound when the Inspector walks by.","Ton nom":"Your name","Cr\xE9er un salon":"Create a room",Rejoindre:"Join","Jouer seul":"Play alone","Mets un casque.":"Wear headphones.","Sans lui, on ne sait pas d'o\xF9 vient un son.":"Without them, you can't tell where a sound comes from.",Tester:"Test","Coupez Discord.":"Mute Discord.","Ici la voix porte selon la distance.":"Here, voices fade with distance.","D\xE9cor 3D":"3D scenery","D\xE9cor papier":"Paper scenery",Salon:"Room","Copier le lien":"Copy link","Lien copi\xE9":"Link copied",Inviter:"Invite",Quitter:"Leave",Joueurs:"Players","Ton instrument":"Your instrument","La partie":"The game",But:"Goal",Lieu:"Place",Vue:"Sight",Variante:"Twist","R\xE9parer la Souffleuse":"Fix the Blower","Se retrouver":"Find each other","F\xEAte foraine":"Fairground","F\xEAte engloutie":"Sunken fair",Brouillard:"Fog",\u00C9pais:"Thick",Noir:"Dark",Aucune:"None","Au hasard":"Random","Oreilles \xE9chang\xE9es":"Swapped ears",Bernard:"Bernard","Son en retard":"Late sound",Options:"Options","Plus d'options":"More options","Contr\xF4leur.":"Inspector.","Il compte vos souffles et suit le bruit.":"He counts your breaths and follows noise.",Tra\u00EEtre:"Traitor","(3 joueurs ou plus). La Compagnie paie l'un de vous.":"(3 players or more). The Company pays one of you.","Voleur de voix.":"Voice thief.","Le brouillard r\xE9p\xE8te des bouts de ce que vous dites au micro. Rien n'est gard\xE9 apr\xE8s la partie.":"The fog repeats bits of what you say into the mic. Nothing is kept after the game.","Merle moqueur.":"Mockingbird.","Un oiseau imite vos appels.":"A bird copies your calls.","Aide.":"Help.","\xAB proche \xBB ou \xAB loin \xBB \xE0 chaque appel.":"\u201Cclose\u201D or \u201Cfar\u201D with every call.","On s'entend normalement.":"Hearing works normally.","Une variante tir\xE9e au sort, sans dire laquelle.":"A random twist, without telling you which.","De temps en temps, chacun entend depuis les oreilles d'un autre.":"Now and then, everyone hears through somebody else\u2019s ears.","Un joueur de plus vous appelle. Personne ne l'a invit\xE9.":"One more player keeps calling. Nobody invited him.","Les appels mettent 8 secondes \xE0 arriver.":"Calls take 8 seconds to arrive.","Activer mon micro":"Turn on my mic","Activer le micro":"Turn on mic","Micro ouvert":"Mic on","Micro coup\xE9":"Mic muted","Musique : oui":"Music: on","Musique : non":"Music: off","Les r\xE8gles":"Rules","Place libre":"Free spot",Pr\u00EAt:"Ready","Pas pr\xEAt":"Not ready","Pr\xEAt !":"Ready!","Je suis pr\xEAt":"I'm ready",h\u00F4te:"host",toi:"you",micro:"mic",t\u00E9l\u00E9phone:"phone","Envoie le lien \xE0 tes amis, ou entra\xEEne-toi avec trois personnages.":"Send the link to your friends, or practise with three characters.","Tu cherches trois personnages qui r\xE9pondent \xE0 tes appels.":"Three characters are out there and answer your calls.","Connexion...":"Connecting...","\xC0 gauche":"Left","\xC0 droite":"Right","Chargement du d\xE9cor...":"Loading...","Ce salon n'existe pas ou l'h\xF4te est parti.":"This room doesn't exist, or the host has left.","Connexion impossible. V\xE9rifie le r\xE9seau et r\xE9essaie.":"Couldn't connect. Check your network and try again.","Le code fait 4 lettres.":"The code has 4 letters.","Ce salon est complet (6 joueurs).":"This room is full (6 players).","L'h\xF4te est parti, la partie s'arr\xEAte.":"The host left, the game is over.","Le navigateur refuse l'acc\xE8s au micro. Le jeu marche sans.":"The browser blocked the mic. The game works without it.","Le d\xE9cor n'a pas pu se charger. Recharge la page.":"The scenery couldn't load. Reload the page.","Image all\xE9g\xE9e pour rester fluide":"Graphics lowered to stay smooth","Clique pour jouer":"Click to play",Pause:"Pause","marcher, la souris pour tourner la t\xEAte":"walk, move the mouse to look around","ou clic":"or click","appeler tes amis":"call your friends","sauter, grimper sur les caisses (on voit plus loin)":"jump, climb on crates (you see further)","prendre, poser une \xE9chelle, tendre une corde, s'accrocher ; maintenir pour assembler":"pick up, place a ladder, stretch a rope, grab on; hold to assemble","marcher accroupi, sans bruit":"crouch and walk silently","courir (bruyant)":"run (noisy)",\u00E0:"to","envoyer un message":"send a message","couper ou remettre la musique":"music on or off","Musique \xE0 plusieurs":"Group music","Bruits du d\xE9cor (man\xE8ge, fontaine...)":"Scenery sounds (carousel, fountain...)","Vitesse de rotation":"Look speed",Jouer:"Play","Quitter la partie":"Quit game","Pouce gauche pour marcher : un petit geste ne fait aucun bruit, pousse loin pour courir. Pouce droit pour tourner la t\xEAte.":"Left thumb to walk: a small push is silent, a long push runs. Right thumb to look around.",Espace:"Space",Maj:"Shift","Maintiens E":"Hold E",Appeler:"Call",Sauter:"Jump",Message:"Message","Imiter un ami":"Mimic a friend","Dire o\xF9 je suis":"Say where I am","Je ne bouge plus":"I stay put","J'arrive":"Coming","Continue d'appeler":"Keep calling","Il est l\xE0 !":"He is here!","Une touche pour passer":"Press a key to skip","Touche pour passer":"Tap to skip","J'ai compris":"Got it","Je ne bouge plus, viens !":"I'm staying put, come to me!","J'arrive vers toi":"I'm coming to you","Continue de m'appeler":"Keep calling me","Attention, il est l\xE0 !":"Watch out, he is here!","Je suis en haut d'une falaise":"I'm on top of a cliff","Je suis au fond d'un ravin":"I'm at the bottom of a ravine","de quelque chose":"something","Sur une falaise":"On a cliff","Dans un ravin":"In a ravine","En fum\xE9e":"Gone up in smoke","En bulles":"Turned to bubbles","\xC0 pas de loup":"Tiptoeing","Tu es parti en fum\xE9e":"You went up in smoke","Tu es parti en bulles":"You turned to bubbles","Un ami doit porter ton billet \xE0 l'\xE9tabli et partager son souffle. Touche 1 : lui dire o\xF9 il est.":"A friend must carry your ticket to the workbench and share their breath. Key 1: tell them where it is.","Un ami doit porter ton billet \xE0 l'\xE9tabli et partager son souffle. Bouton Message : lui dire o\xF9 il est.":"A friend must carry your ticket to the workbench and share their breath. Message button: tell them where it is.","Retrouvez-vous tous":"Find each other","Appelle, \xE9coute qui r\xE9pond, marche vers le son.":"Call, listen for an answer, walk towards the sound.","Touche A pour appeler. \xC9coute qui r\xE9pond, marche vers le son.":"Press Q (A on French keyboards) to call. Listen for an answer, walk towards the sound.","Fais tuer les autres":"Get the others caught","La Compagnie te paie. Attire le Contr\xF4leur vers eux. Si la Souffleuse repart, tu perds.":"The Company pays you. Lure the Inspector to them. If the Blower starts again, you lose.","Porte le billet \xE0 l'\xE9tabli":"Carry the ticket to the workbench","Puis maintiens E : tu partages ton souffle, il revient.":"Then hold E: you share your breath and they come back.","Puis maintiens le bouton : tu partages ton souffle, il revient.":"Then hold the button: you share your breath and they come back.","Elle est au centre. Appuie sur E pour l'installer.":"It is in the centre. Press E to install it.","Elle est au centre. Appuie sur le bouton pour l'installer.":"It is in the centre. Press the button to install it.","C'est l\xE0 qu'on assemble les pi\xE8ces, deux par deux.":"That is where parts are assembled, two by two.","Tous \xE0 la Souffleuse !":"Everyone to the Blower!","Seul, on n'a pas la force. Maintenez E en m\xEAme temps.":"Nobody is strong enough alone. Hold E together.","Seul, on n'a pas la force. Maintenez le bouton en m\xEAme temps.":"Nobody is strong enough alone. Hold the button together.","Seul, on n'a pas la force. Maintenez E en m\xEAme temps. Trouve au moins un ami : appelle.":"Nobody is strong enough alone. Hold E together. Find at least one friend: call.","Seul, on n'a pas la force. Maintenez le bouton en m\xEAme temps. Trouve au moins un ami : appelle.":"Nobody is strong enough alone. Hold the button together. Find at least one friend: call.","Les deux pi\xE8ces sont sur l'\xE9tabli. Maintiens E.":"Both parts are on the workbench. Hold E.","Les deux pi\xE8ces sont sur l'\xE9tabli. Maintiens le bouton.":"Both parts are on the workbench. Hold the button.","Aide tes amis":"Help your friends","Ils portent les derni\xE8res pi\xE8ces. Retrouve-les \xE0 l'\xE9tabli.":"They are carrying the last parts. Meet them at the workbench.","Il faut l'installer sur la Souffleuse.":"It must be installed on the Blower.","Trouve une pi\xE8ce de la Souffleuse":"Find a part of the Blower","Suis la fl\xE8che. Les pi\xE8ces brillent dans l'herbe.":"Follow the arrow. Parts glow in the grass.","En haut de la falaise. \xC9chelle, corde, ou monte sur un ami accroupi.":"On top of the cliff. Use a ladder, a rope, or climb on a crouching friend.","Au fond du ravin. On y descend par les bouts.":"At the bottom of the ravine. Walk down from either end.","Accroche-toi":"Hold on","Espace pour l\xE2cher. D'ici, on voit plus loin.":"Space to let go. You can see further from here.","Sauter pour l\xE2cher. D'ici, on voit plus loin.":"Jump to let go. You can see further from here.","Tu portes une \xE9chelle":"You are carrying a ladder","Face \xE0 un trou ou une falaise, E pour la poser. Tout le monde peut s'en servir.":"Facing a gap or a cliff, press E to place it. Everyone can use it.","Face \xE0 un trou ou une falaise, le bouton pour la poser. Tout le monde peut s'en servir.":"Facing a gap or a cliff, press the button to place it. Everyone can use it.","Tu portes une corde":"You are carrying a rope","Va de l'autre c\xF4t\xE9, puis E pour la tendre.":"Go to the other side, then press E to stretch it.","Va de l'autre c\xF4t\xE9, puis le bouton pour la tendre.":"Go to the other side, then press the button to stretch it.","E pour l'attacher en hauteur. Puis tends-la jusqu'en face.":"Press E to tie it somewhere high. Then stretch it across.","le bouton pour l'attacher en hauteur. Puis tends-la jusqu'en face.":"Press the button to tie it somewhere high. Then stretch it across.","Tourner la manivelle ensemble":"Turn the crank together","Attacher la corde ici":"Tie the rope here","D\xE9tacher la corde":"Untie the rope","La corde toucherait le sol. Prends de la hauteur.":"The rope would touch the ground. Get higher.","S'accrocher au c\xE2ble":"Grab the cable","Reprendre la corde":"Take the rope back","Reprendre l'\xE9chelle":"Take the ladder back","Poser l'\xE9chelle en pont":"Lay the ladder as a bridge","Dresser l'\xE9chelle":"Lean the ladder up","Descendre l'\xE9chelle":"Lower the ladder down","R\xE9parez la Souffleuse":"Fix the Blower","Elle chassera la fum\xE9e. Ses pi\xE8ces sont perdues dedans.":"It will blow the smoke away. Its parts are lost inside it.","Elle \xE9claircira l'eau. Ses pi\xE8ces sont perdues dedans.":"It will clear the water. Its parts are lost down there.","Elle \xE9claircira l'eau. Ses pi\xE8ces sont au fond.":"It will clear the water. Its parts lie at the bottom.","Appelle, \xE9coute la r\xE9ponse, marche vers le son":"Call, listen for the answer, walk towards the sound","Le Contr\xF4leur est r\xE9veill\xE9":"The Inspector is awake","La fum\xE9e l'a rendu aveugle : il marche vers le bruit. Ne bouge plus, ou grimpe sur quelque chose.":"The smoke made him blind: he walks towards noise. Freeze, or climb on something.","L'eau trouble l'a rendu aveugle : il marche vers le bruit. Ne bouge plus, ou grimpe sur quelque chose.":"The murky water made him blind: he walks towards noise. Freeze, or climb on something.","Restez ensemble et cherchez les autres":"Stay together and look for the others","Un souffle en moins":"One breath less","Le Contr\xF4leur a trou\xE9 ton billet. Au deuxi\xE8me trou, tu pars en fum\xE9e. \xC9loigne-toi.":"The Inspector punched your ticket. A second hole and you go up in smoke. Get away.","Le Contr\xF4leur a trou\xE9 ton billet. Au deuxi\xE8me trou, tu pars en bulles. \xC9loigne-toi.":"The Inspector punched your ticket. A second hole and you turn to bubbles. Get away.","Tu pars en fum\xE9e":"You go up in smoke","Tu pars en bulles":"You turn to bubbles","Tu vois plus loin et il t'ignore. Un ami peut porter ton billet \xE0 l'\xE9tabli et partager son souffle.":"You see further and he ignores you. A friend can carry your ticket to the workbench and share their breath.","Son billet est par terre. Porte-le \xE0 l'\xE9tabli pour partager ton souffle.":"Their ticket is on the ground. Carry it to the workbench to share your breath.","Tu es revenu":"You are back","Un ami a partag\xE9 son souffle avec toi":"A friend shared their breath with you","Tu es le tra\xEEtre":"You are the traitor","Le Contr\xF4leur te laisse tranquille. Fais composter tous les autres.":"The Inspector leaves you alone. Get everyone else punched.",Silence:"Silence","Le Contr\xF4leur ne t'entend plus":"The Inspector can't hear you",\u00C9claircie:"Clearing","On voit loin, et une pi\xE8ce se montre":"You see far, and a part shows itself","Grand souffle":"Big breath","Tu sautes deux fois et demie plus haut":"You jump much higher","Un bol d'air":"Fresh air","Ton billet est r\xE9par\xE9":"Your ticket is mended","On assemble \xE0 l'\xE9tabli":"Someone works at the bench","La Souffleuse d\xE9marre":"The Blower is starting","Une voix vol\xE9e dans le brouillard":"A stolen voice in the fog","L'orchestre est au complet":"The band is complete","Chut ! L'orchestre se tait":"Hush! The band goes quiet","Contr\xF4leur tout pr\xE8s":"Inspector right here","Contr\xF4leur proche":"Inspector close","Contr\xF4leur au loin":"Inspector far away","avec toi":"with you",parti:"left","en fum\xE9e, \xE0 ranimer":"in smoke, bring them back","en bulles, \xE0 ranimer":"in bubbles, bring them back","t'appelle":"is calling","La fum\xE9e s'en va. \xC0 table !":"The smoke clears. Dinner is served!","L'eau s'\xE9claircit. \xC0 table !":"The water clears. Dinner is served!","Tous r\xE9unis. \xC0 table !":"All together. Dinner is served!","Le Contr\xF4leur range sa pince. Il n'y a plus d'air \xE0 compter.":"The Inspector puts his punch away. There is no more air to count.","La machine tourne \xE0 la main, et \xE0 plusieurs.":"The machine runs by hand, and together.","Voir le bilan":"See results","Partis en fum\xE9e apr\xE8s":"Up in smoke after","Partis en bulles apr\xE8s":"Turned to bubbles after","Fum\xE9e chass\xE9e en":"Smoke cleared in","Eau \xE9claircie en":"Water cleared in","R\xE9unis en":"Together in","Premier temps avec ce r\xE9glage.":"First time with these settings.",March\u00E9:"Walked",Appels:"Calls",Rapport\u00E9:"Delivered","Premier ami":"First friend",Rejouer:"Play again","Changer les r\xE9glages":"Change settings","Revenir au salon":"Back to room","Cette f\xEAte br\xFBlait du charbon, nuit et jour. Un soir, la fum\xE9e n'est plus repartie.":"This fair burned coal, night and day. One evening, the smoke never left.","L'air est devenu rare. La Compagnie l'a mis en vente : un billet, deux souffles. Son Contr\xF4leur troue le billet de ceux qui font du bruit.":"Air became scarce. The Company put it up for sale: one ticket, two breaths. Its Inspector punches the ticket of anyone who makes noise.","Au centre, une machine peut chasser la fum\xE9e : la Souffleuse. Elle n'a pas besoin de charbon. Il lui manque des pi\xE8ces, et des bras.":"In the centre, one machine can blow the smoke away: the Blower. It needs no coal. It is missing parts, and hands.","Seul, personne n'a assez de souffle. Retrouve les autres.":"Alone, nobody has enough breath. Find the others.","Cette f\xEAte a tant fum\xE9 que la mer est mont\xE9e. L'eau a tout gard\xE9, m\xEAme les lumi\xE8res.":"This fair smoked so much that the sea rose. The water kept everything, even the lights.","Ici, l'air est rare. La Compagnie l'a mis en vente : un billet, deux souffles. Son Contr\xF4leur troue le billet de ceux qui font du bruit.":"Down here, air is scarce. The Company put it up for sale: one ticket, two breaths. Its Inspector punches the ticket of anyone who makes noise.","Au centre, une machine peut \xE9claircir l'eau : la Souffleuse. Elle n'a pas besoin de charbon. Il lui manque des pi\xE8ces, et des bras.":"In the centre, one machine can clear the water: the Blower. It needs no coal. It is missing parts, and hands.","Les chevaux de bois tournaient au charbon. On disait toujours : encore un tour.":"The wooden horses ran on coal. People always said: one more ride.","De l\xE0-haut, on voyait la montagne. Puis la fum\xE9e. Puis plus rien.":"From up there, you could see the mountain. Then the smoke. Then nothing.","Les grenouilles ont pr\xE9venu les premi\xE8res. On a cru qu'elles chantaient.":"The frogs were the first to warn us. We thought they were singing.","La cloche sonnait l'alerte tous les soirs. On s'y est habitu\xE9.":"The bell rang the alarm every night. We got used to it.","Sur la plaque : \xAB Rien qu'une nuit de plus. \xBB On l'a chang\xE9e cent fois.":"The sign says: \u201CJust one more night.\u201D It was replaced a hundred times.","Le chien est parti avant tout le monde. Il avait senti.":"The dog left before everyone else. He could smell it.","Ici dormait le m\xE9canicien de la Souffleuse. Il disait : une machine, \xE7a se r\xE9pare \xE0 plusieurs.":"The Blower\u2019s mechanic slept here. He used to say: a machine gets fixed together.","Un arbre a pouss\xE9 entre les man\xE8ges. Personne ne l'avait plant\xE9.":"A tree grew between the rides. Nobody had planted it.","L'eau \xE9tait gratuite. Puis il a fallu un billet. Puis l'air aussi.":"Water was free. Then it took a ticket. Then so did air.","Un man\xE8ge en forme de bateau. Il r\xEAvait de la mer. La mer est venue.":"A ride shaped like a boat. It dreamed of the sea. The sea came.","Elle est venue voir la f\xEAte. Elle n'a pas trouv\xE9 la sortie.":"She came to see the fair. She never found the way out.","Ici on vendait l'air au verre. Le grand verre co\xFBtait deux billets.":"Air was sold here by the glass. A large one cost two tickets.","La pieuvre a repris la caisse. Elle ne rend pas la monnaie.":"The octopus took over the till. She gives no change.","Le t\xE9l\xE9phone sonne encore. Quelqu'un demande si tout va bien.":"The phone still rings. Someone is asking if everything is all right.","Ici la mer bout un peu. On disait que c'\xE9tait normal.":"The sea simmers a little here. They said it was normal.","Colle ton oreille. On n'entend pas la mer, on entend la f\xEAte.":"Put your ear to it. You don\u2019t hear the sea, you hear the fair.","Il pr\xE9venait les bateaux du danger. Pour nous, personne n'a allum\xE9.":"It warned ships of danger. Nobody lit it for us.","Terminus. Le dernier passager a gard\xE9 la place de son ami.":"End of the line. The last passenger saved a seat for his friend.","L'histoire":"The story","Cette f\xEAte br\xFBlait du charbon jour et nuit. Un soir, la fum\xE9e n'est plus repartie. L'air est devenu rare, alors la Compagnie l'a vendu :":"This fair burned coal day and night. One evening, the smoke never left. Air became scarce, so the Company sold it:","Cette f\xEAte a tant fum\xE9 que la mer est mont\xE9e dessus. L'air est devenu rare, alors la Compagnie l'a vendu :":"This fair smoked so much that the sea rose over it. Air became scarce, so the Company sold it:","un billet, deux souffles":"one ticket, two breaths",". Au centre du lieu dort la":". In the centre sleeps the",Souffleuse:"Blower",", une machine qui peut tout nettoyer. Elle ne marche pas au charbon mais \xE0 la main, et \xE0 plusieurs.":", a machine that can clean it all. It does not run on coal but by hand, and together.","Le but : r\xE9parer la Souffleuse":"The goal: fix the Blower","Le but : se retrouver":"The goal: find each other","1. Trouver":"1. Find","Les pi\xE8ces brillent par terre, pr\xE8s des man\xE8ges.":"Parts glow on the ground, near the rides, on cliffs and in ravines.","pour en ramasser une.":"to pick one up.","Les pi\xE8ces brillent par terre, pr\xE8s des man\xE8ges. Le bouton blanc pour en ramasser une.":"Parts glow on the ground, near the rides, on cliffs and in ravines. White button to pick one up.","2. Assembler":"2. Assemble","Pose-les sur l'\xE9tabli. Quand une paire est compl\xE8te, maintiens":"Put them on the workbench. When a pair is complete, hold","Pose-les sur l'\xE9tabli. Quand une paire est compl\xE8te, maintiens le bouton.":"Put them on the workbench. When a pair is complete, hold the button.","3. Installer":"3. Install","Porte l'objet \xE0 la Souffleuse. Chaque pi\xE8ce pos\xE9e \xE9claircit la fum\xE9e.":"Carry the result to the Blower. Each installed piece thins the smoke.","Porte l'objet \xE0 la Souffleuse. Chaque pi\xE8ce pos\xE9e \xE9claircit l'eau.":"Carry the result to the Blower. Each installed piece clears the water.","4. D\xE9marrer":"4. Start","Tous ensemble, maintenez":"All together, hold",". Puis \xE0 table.":". Then dinner.","Tous ensemble, maintenez le bouton. Puis \xE0 table.":"All together, hold the button. Then dinner.","Vous gagnez quand vous \xEAtes tous c\xF4te \xE0 c\xF4te.":"You win when you are all side by side.","Tes amis":"Your friends",A:"Q","ou clic fait jouer ton instrument : on entend de quel c\xF4t\xE9 tu es. C\xF4te \xE0 c\xF4te, vous jouez ensemble.":"or click plays your instrument: others hear which side you are on. Side by side, you play together.","Le bouton rouge fait jouer ton instrument : on entend de quel c\xF4t\xE9 tu es. C\xF4te \xE0 c\xF4te, vous jouez ensemble.":"The red button plays your instrument: others hear which side you are on. Side by side, you play together.","\xC9couter un ami":"Hear a friend","Le Contr\xF4leur":"The Inspector","La Compagnie l'a laiss\xE9 l\xE0 pour \xE9conomiser l'air. La fum\xE9e l'a rendu aveugle : il suit le bruit. Ne bouge plus, avance accroupi (":"The Company left him here to save air. The smoke made him blind: he follows noise. Freeze, walk crouched (",") ou grimpe sur une caisse. Deux trous dans ton billet et tu pars en fum\xE9e. Un ami peut partager son souffle \xE0 l'\xE9tabli.":") or climb on a crate. Two holes in your ticket and you are gone. A friend can share their breath at the workbench.","\xC9couter le Contr\xF4leur":"Hear the Inspector",\u00C9chelles:"Ladders","Face \xE0 un trou, elle fait un pont. Contre une falaise, on la dresse. Marche dedans pour grimper.":"Over a gap it makes a bridge. Against a cliff it stands up. Walk into it to climb.",Cordes:"Ropes","Attache-la en haut, d\xE9roule, tends-la en face : tout le monde peut s'y accrocher (":"Tie it up high, unroll it, stretch it across: anyone can grab on (","). Des c\xE2bles rouges sont d\xE9j\xE0 l\xE0.":"). Some red cables are already there.","Attache-la en haut, d\xE9roule, tends-la en face : tout le monde peut s'y accrocher (le bouton). Des c\xE2bles rouges sont d\xE9j\xE0 l\xE0.":"Tie it up high, unroll it, stretch it across: anyone can grab on (the button). Some red cables are already there.","Et sans mat\xE9riel : un ami s'accroupit, tu lui montes sur la t\xEAte.":"No gear? A friend crouches and you climb on their head.","Explore.":"Explore.","Pr\xE8s d'un man\xE8ge endormi, maintiens":"Near a sleeping ride, hold","pour souffler la fum\xE9e : le lieu se r\xE9veille, refleurit, raconte un souvenir et montre une pi\xE8ce.":"to blow the smoke off: the place wakes up, blooms, tells a memory and reveals a part.","pour remuer la vase : le lieu se r\xE9veille, refleurit, raconte un souvenir et montre une pi\xE8ce.":"to stir the silt: the place wakes up, blooms, tells a memory and reveals a part.","pour sauter : on voit plus loin de haut.":"to jump: you see further from up high."};Mn["La Compagnie l'a laiss\xE9 l\xE0 pour \xE9conomiser l'air. L'eau trouble l'a rendu aveugle : il suit le bruit. Ne bouge plus, avance accroupi ("]="The Company left him here to save air. The murky water made him blind: he follows noise. Freeze, walk crouched (";Mn[") ou grimpe sur une caisse. Deux trous dans ton billet et tu pars en bulles. Un ami peut partager son souffle \xE0 l'\xE9tabli."]=") or climb on a crate. Two holes in your ticket and you are gone. A friend can share their breath at the workbench.";for(let n of["La fum\xE9e","L'eau trouble"])for(let e of["fum\xE9e","bulles"])Mn[`La Compagnie l'a laiss\xE9 l\xE0 pour \xE9conomiser l'air. ${n} l'a rendu aveugle : il suit le bruit. Ne bouge plus ou grimpe sur une caisse. Deux trous dans ton billet et tu pars en ${e}. Un ami peut partager son souffle \xE0 l'\xE9tabli.`]="The Company left him here to save air. He went blind and follows noise. Freeze, or climb on a crate. Two holes in your ticket and you are gone. A friend can share their breath at the workbench.";for(let n of["souffler la fum\xE9e","remuer la vase"])Mn[`Pr\xE8s d'un man\xE8ge endormi, maintiens le bouton pour ${n} : le lieu se r\xE9veille, refleurit, raconte un souvenir et montre une pi\xE8ce. En sautant ou en grimpant, on voit plus loin de haut.`]="Near a sleeping ride, hold the button to wake it up: it blooms, tells a memory and reveals a part. Jump or climb: you see further from up high.";Object.assign(Mn,{"Face au vide, E pour la lancer de l'autre c\xF4t\xE9. Elle reste pour tout le monde.":"Facing the void, press E to throw it across. It stays for everyone.","Face au vide, le bouton pour la lancer de l'autre c\xF4t\xE9. Elle reste pour tout le monde.":"Facing the void, press the button to throw it across. It stays for everyone.","Elle fait 12 m. Face au vide ou \xE0 un rocher, E pour la poser. Tout le monde peut s'en servir.":"It is 12 m long. Facing the void or a rock, press E to place it. Everyone can use it.","Elle fait 12 m. Face au vide ou \xE0 un rocher, le bouton pour la poser. Tout le monde peut s'en servir.":"It is 12 m long. Facing the void or a rock, press the button to place it. Everyone can use it.","Elles font 12 m. Face au vide, pose-la en pont. Contre un rocher, dresse-la. Marche dedans pour grimper.":"They are 12 m long. Facing the void, lay it as a bridge. Against a rock, stand it up. Walk into it to climb.","Face au vide, lance-la de l'autre c\xF4t\xE9 (":"Facing the void, throw it across (",") : elle reste tendue pour tout le monde. Accroche-toi, puis avance. Si tu l\xE2ches au-dessus du vide, tu tombes.":"): it stays up for everyone. Grab it, then move forward. If you let go over the void, you fall.","Face au vide, lance-la de l'autre c\xF4t\xE9 (le bouton) : elle reste tendue pour tout le monde. Accroche-toi, puis avance. Si tu l\xE2ches au-dessus du vide, tu tombes.":"Facing the void, throw it across (the button): it stays up for everyone. Grab it, then move forward. If you let go over the void, you fall.","Les Contr\xF4leurs":"The Inspectors","Deux ou trois. Chacun est aveugle et marche vers le bruit, m\xEAme au-dessus du vide. Ne bouge plus, marche doucement ou grimpe. La premi\xE8re fois, il troue ton billet. La deuxi\xE8me, tu meurs.":"Two or three. Each one is blind and walks towards noise, even over the void. Freeze, walk slowly or climb. The first time, he punches your ticket. The second time, you die."});Object.assign(Mn,{"Il faut retrouver ses pi\xE8ces. Attention o\xF9 tu marches : la fum\xE9e cache des gouffres.":"Find its parts. Watch your step: the smoke hides deep gorges.","Il faut retrouver ses pi\xE8ces. Attention o\xF9 tu marches : l'eau trouble cache des gouffres.":"Find its parts. Watch your step: the murky water hides deep gorges.","Il est aveugle et marche vers le bruit, m\xEAme au-dessus du vide. Ne bouge plus, ou grimpe.":"He is blind and walks towards noise, even over the void. Freeze, or climb.","Il t'a attrap\xE9":"He caught you","Ton billet est trou\xE9. La prochaine fois, tu meurs. \xC9loigne-toi.":"Your ticket is punched. Next time, you die. Get away.","Tu es tomb\xE9":"You fell","Tu remontes, pour cette fois. La prochaine chute te tue.":"You climb back up, this time. The next fall kills you.","Tu es tomb\xE9. Tu es mort.":"You fell. You are dead.","Tu es mort":"You are dead","Tu es tomb\xE9 dans le vide":"You fell into the void","Un ami peut te ranimer : il doit porter ton billet \xE0 l'\xE9tabli.":"A friend can revive you: they must carry your ticket to the workbench.","Un ami peut te ranimer : il doit porter ton billet \xE0 l'\xE9tabli. Touche 1 : lui dire o\xF9 il est.":"A friend can revive you: they must carry your ticket to the workbench. Key 1: tell them where it is.","Un ami peut te ranimer : il doit porter ton billet \xE0 l'\xE9tabli. Bouton Message : lui dire o\xF9 il est.":"A friend can revive you: they must carry your ticket to the workbench. Message button: tell them where it is.","Son billet est rest\xE9 au bord. Porte-le \xE0 l'\xE9tabli pour le ranimer.":"Their ticket stayed at the edge. Carry it to the workbench to revive them.","Son billet est par terre. Porte-le \xE0 l'\xE9tabli pour le ranimer.":"Their ticket is on the ground. Carry it to the workbench to revive them.","Un ami t'a ranim\xE9":"A friend revived you","Attire le Contr\xF4leur vers eux, ou regarde-les tomber. Si la Souffleuse repart, tu perds.":"Lure the Inspector towards them, or watch them fall. If the Blower starts, you lose.","Puis maintiens E : ton ami revient.":"Then hold E: your friend comes back.","Puis maintiens le bouton : ton ami revient.":"Then hold the button: your friend comes back.","Avance le long de la corde":"Move along the rope","Avance et recule normalement. Espace : l\xE2cher, et tomber.":"Walk forward and back as usual. Space: let go, and fall.","Pousse le manche vers l'avant. Sauter : l\xE2cher, et tomber.":"Push the stick forward. Jump: let go, and fall.","Face au vide ou \xE0 un rocher, E pour la poser. Tout le monde peut s'en servir.":"Facing the void or a rock, press E to place it. Everyone can use it.","Face au vide ou \xE0 un rocher, le bouton pour la poser. Tout le monde peut s'en servir.":"Facing the void or a rock, press the button to place it. Everyone can use it.","En haut du rocher. Grappin, \xE9chelle, ou monte sur un ami accroupi.":"On top of the rock. Grapple, ladder, or climb on a crouching friend.","De l'autre c\xF4t\xE9 du vide. Grappin, \xE9chelle ou corde.":"Across the void. Grapple, ladder or rope.","Je suis en haut d'un rocher":"I'm on top of a rock","Je suis au bord du vide":"I'm at the edge of the void","En haut d'un rocher":"On top of a rock","Au bord du vide":"At the edge of the void","Attention, le vide":"Careful, the void","Rien \xE0 accrocher par l\xE0":"Nothing to grab there","La Souffleuse repart !":"The Blower is running again!","L'air redevient clair.":"The air clears up.","L'eau redevient claire.":"The water clears up.","\xC0 table !":"Dinner is served!","M\xEAme le Contr\xF4leur est invit\xE9.":"Even the Inspector is invited.","Vous \xEAtes tous l\xE0.":"You are all here.","mort, \xE0 ranimer":"dead, to revive",Mort:"Dead",Morts:"Deaths","Perdus apr\xE8s":"Lost after","Cette machine s'appelle la Souffleuse. R\xE9par\xE9e, elle chasse la fum\xE9e. Il lui manque des pi\xE8ces.":"This machine is called the Blower. Once fixed, it blows the smoke away. Some parts are missing.","Cette machine s'appelle la Souffleuse. R\xE9par\xE9e, elle rend l'eau claire. Il lui manque des pi\xE8ces.":"This machine is called the Blower. Once fixed, it clears the water. Some parts are missing.","Lui, c'est le Contr\xF4leur. Il est aveugle et marche vers le bruit. S'il t'attrape deux fois, tu meurs.":"This is the Inspector. He is blind and walks towards noise. If he catches you twice, you die.","Ici, c'\xE9tait une f\xEAte foraine. Elle marchait au charbon, et la fum\xE9e a tout recouvert.":"This used to be a funfair. It ran on coal, and the smoke covered everything.","Ici, c'\xE9tait une f\xEAte foraine. Elle a br\xFBl\xE9 tant de charbon que la mer est mont\xE9e dessus.":"This used to be a funfair. It burned so much coal that the sea rose over it.","Trouve tes amis. Trouvez les pi\xE8ces. R\xE9parez la Souffleuse ensemble.":"Find your friends. Find the parts. Fix the Blower together.","Trouve tes amis. Vous gagnez quand vous \xEAtes tous ensemble.":"Find your friends. You win when you are all together.","Pour le charbon, on a creus\xE9 des gouffres. La fum\xE9e les cache. Si tu tombes, tu meurs.":"To get coal, people dug gorges. The smoke hides them. If you fall, you die.","Pour le charbon, on a creus\xE9 des gouffres. L'eau trouble les cache. Si tu tombes, tu meurs.":"To get coal, people dug gorges. The murky water hides them. If you fall, you die.","Cette f\xEAte foraine marchait au charbon, et la fum\xE9e a tout recouvert. Au centre, une machine peut chasser la fum\xE9e : la":"This funfair ran on coal, and the smoke covered everything. In the middle, a machine can blow the smoke away: the","Cette f\xEAte foraine marchait au charbon, et la mer est mont\xE9e dessus. Au centre, une machine peut rendre l'eau claire : la":"This funfair ran on coal, and the sea rose over it. In the middle, a machine can clear the water: the",". Elle est en panne. R\xE9parez-la et l'air redeviendra clair.":". It is broken. Fix it and the air will clear up.",". Elle est en panne. R\xE9parez-la et l'eau redeviendra claire.":". It is broken. Fix it and the water will clear up.",". Elle est en panne. Retrouvez-vous avant de vous perdre.":". It is broken. Find each other before you get lost.","Les pi\xE8ces brillent par terre, en haut des rochers ou de l'autre c\xF4t\xE9 du vide.":"Parts glow on the ground, on top of rocks or across the void.","Les pi\xE8ces brillent par terre, en haut des rochers ou de l'autre c\xF4t\xE9 du vide. Le bouton blanc pour en prendre une.":"Parts glow on the ground, on top of rocks or across the void. Press the white button to take one.","pour en prendre une.":"to take one.","Porte l'objet \xE0 la Souffleuse. \xC0 chaque pi\xE8ce pos\xE9e, on voit plus loin.":"Carry the object to the Blower. With each part installed, you see further.","Tous ensemble, maintenez":"All together, hold","Tous ensemble, maintenez le bouton.":"All together, hold the button.","Les gouffres":"The gorges","La fum\xE9e les cache.":"The smoke hides them.","L'eau trouble les cache.":"The murky water hides them.","Si tu tombes, tu meurs.":"If you fall, you die.","Regarde o\xF9 tu marches. En marchant doucement, tu ne peux pas tomber.":"Watch your step. When walking slowly, you cannot fall.","Regarde o\xF9 tu marches. Accroupi (":"Watch your step. Crouched (","), tu ne peux pas tomber.":"), you cannot fall.","Le grappin":"The grapple",Grappin:"Grapple","Le bouton Grappin : vise l'autre bord, un arbre ou le haut d'un rocher, jusqu'\xE0 10 m. Le cercle jaune montre o\xF9 il s'accroche.":"Grapple button: aim at the other edge, a tree or the top of a rock, up to 10 m away. The yellow circle shows where it grabs.","ou clic droit : vise l'autre bord, un arbre ou le haut d'un rocher, jusqu'\xE0 10 m. Le cercle jaune montre o\xF9 il s'accroche.":"or right click: aim at the other edge, a tree or the top of a rock, up to 10 m away. The yellow circle shows where it grabs.","Face au vide, elle fait un pont. Contre un rocher, on la dresse. Marche dedans pour grimper.":"Facing the void, it makes a bridge. Against a rock, it stands up. Walk into it to climb.","Accroche-toi (":"Grab it (","), puis avance. Si tu l\xE2ches au-dessus du vide, tu tombes. Tu peux aussi tendre la tienne entre deux bords.":"), then move forward. If you let go over the void, you fall. You can also stretch your own between two edges.","Accroche-toi (le bouton), puis avance. Si tu l\xE2ches au-dessus du vide, tu tombes. Tu peux aussi tendre la tienne entre deux bords.":"Grab it (the button), then move forward. If you let go over the void, you fall. You can also stretch your own between two edges.","ou clic fait jouer ton instrument : on entend de quel c\xF4t\xE9 tu es. Si tu meurs, un ami peut porter ton billet \xE0 l'\xE9tabli et te ranimer.":"or click plays your instrument: others hear which side you are on. If you die, a friend can carry your ticket to the workbench and revive you.","Le bouton rouge fait jouer ton instrument : on entend de quel c\xF4t\xE9 tu es. Si tu meurs, un ami peut porter ton billet \xE0 l'\xE9tabli et te ranimer.":"The red button plays your instrument: others hear which side you are on. If you die, a friend can carry your ticket to the workbench and revive you.","Il est aveugle et marche vers le bruit, m\xEAme au-dessus du vide. Ne bouge plus, marche doucement ou grimpe. La premi\xE8re fois, il troue ton billet. La deuxi\xE8me, tu meurs.":"He is blind and walks towards noise, even over the void. Freeze, walk slowly or climb. The first time, he punches your ticket. The second time, you die.","Perdu ?":"Lost?","Pr\xE8s d'un man\xE8ge endormi, maintiens":"Near a sleeping ride, hold",": le lieu se r\xE9veille et te montre une pi\xE8ce.":": the place wakes up and shows you a part.","Pr\xE8s d'un man\xE8ge endormi, maintiens le bouton : le lieu se r\xE9veille et te montre une pi\xE8ce.":"Near a sleeping ride, hold the button: the place wakes up and shows you a part.","Il est aveugle et suit le bruit.":"He is blind and follows noise.","(3 joueurs ou plus). L'un de vous joue contre les autres.":"(3 players or more). One of you plays against the others.","grappin : vise un bord, un arbre ou un rocher":"grapple: aim at an edge, a tree or a rock","ou clic droit":"or right click","marcher accroupi : sans bruit, et sans tomber":"walk crouched: no noise, no falling"});for(let[n,e,t]of VS){let i=e.replace(/^de la /,"la ").replace(/^du /,"le ").replace(/^des /,"les ").replace(/^de l'/,"l'");Mn[n]=t[0].toUpperCase()+t.slice(1),Mn[e]="the "+t,Mn[i]||(Mn[i]="the "+t)}var WS=n=>n[0].toUpperCase()+n.slice(1),bt=n=>Mn[n]??Mn[n[0].toLowerCase()+n.slice(1)]??n,qS=[[/^(.+), te voilà !$/,n=>`${n}, there you are!`],[/^(.+) est parti en (fumée|bulles)$/,(n,e)=>e==="bulles"?`${n} turned to bubbles`:`${n} went up in smoke`],[/^est parti en (fumée|bulles)$/,n=>n==="bulles"?"turned to bubbles":"went up in smoke"],[/^(.+) est de retour$/,n=>`${n} is back`],[/^(.+) t'appelle$/,n=>`${n} is calling`],[/^(.+) est arrivé$/,n=>`${n} joined`],[/^(.+) est parti$/,n=>`${n} left`],[/^a quitté la partie$/,()=>"left the game"],[/^Porte (.+) à l'établi$/,n=>`Carry ${bt(n)} to the workbench`],[/^Porte (.+) à la Souffleuse$/,n=>`Carry ${bt(n)} to the Blower`],[/^Assembler? (.+)$/,n=>`Assemble ${bt(n)}`],[/^Ramasse (.+)$/,n=>`Pick up ${bt(n)}`],[/^Va chercher (.+)$/,n=>`Go get ${bt(n)}`],[/^(.+) est tout près$/,n=>`${WS(bt(n))} is right here`],[/^(?:La fumée s'est écartée|L'eau s'est éclaircie) un instant(?:, près (.+))?\.$/,n=>`It cleared for a moment${n?`, near ${bt(n)}`:""}.`],[/^La plus proche : (.+?)(, en haut d'un rocher|, de l'autre côté du vide)?(?:, près (.+?)|, vers (.+?))?\. Suis les panneaux, ou réveille un lieu\.$/,(n,e,t,i)=>`Closest: ${bt(n)}${e?e.includes("rocher")?", on top of a rock":", across the void":""}${t?`, near ${bt(t)}`:i?`, towards ${bt(i)}`:""}. Follow the signs, or wake a place up.`],[/^Prendre le billet de (.+)$/,n=>`Pick up ${n}'s ticket`],[/^Lâcher le billet de (.+)$/,n=>`Drop ${n}'s ticket`],[/^Prendre (.+)$/,n=>`Pick up ${bt(n)}`],[/^Lâcher (.+)$/,n=>`Drop ${bt(n)}`],[/^Poser (.+) sur l'établi$/,n=>`Put ${bt(n)} on the workbench`],[/^Installer (.+) dans la machine$/,n=>`Install ${bt(n)}`],[/^Partager ton souffle avec (.+)$/,n=>`Share your breath with ${n}`],[/^Réveiller (.+)$/,n=>`Wake up ${bt(n)}`],[/^Corde trop courte : (\d+) m sur (\d+)$/,(n,e)=>`Rope too short: ${n} m of ${e}`],[/^Tendre la corde \((\d+) m\)$/,n=>`Stretch the rope (${n} m)`],[/^Il manque des bras : (\d+) sur (\d+)$/,(n,e)=>`More hands needed: ${n} of ${e}`],[/^(Tu as|a) (installé|assemblé|rapporté|posé|réveillé) (.+)$/,(n,e,t)=>`${n==="a"?"":"You "}${{install\u00E9:"installed",assembl\u00E9:"assembled",rapport\u00E9:"delivered",pos\u00E9:"placed",r\u00E9veill\u00E9:"woke up"}[e]} ${bt(t)}`],[/^et$/,()=>"and"],[/^se sont trouvés$/,()=>"found each other"],[/^Ton billet est troué$/,()=>"Your ticket is punched"],[/^Le billet de$/,()=>"The ticket of"],[/^est troué$/,()=>"is punched"],[/^(Je suis|Mon billet est) près (.+?)(?: avec (.+))?$/,(n,e,t)=>`${n==="Je suis"?"I'm":"My ticket is"} near ${bt(e)}${t?` with ${bt(t)}`:""}`],[/^(Je suis|Mon billet est) (sur|dans) (.+?)(?: avec (.+))?$/,(n,e,t,i)=>`${n==="Je suis"?"I'm":"My ticket is"} ${e==="sur"?"on":"in"} ${bt(t)}${i?` with ${bt(i)}`:""}`],[/^(Je suis|Mon billet est) (en haut d'un rocher|au bord du vide)(?: avec (.+))?$/,(n,e,t)=>`${n==="Je suis"?"I'm":"My ticket is"} ${e.includes("rocher")?"on top of a rock":"at the edge of the void"}${t?` with ${bt(t)}`:""}`],[/^Près (.+)$/,n=>`Near ${bt(n)}`],[/^Sur (.+)$/,n=>`On ${bt(n)}`],[/^Dans (.+)$/,n=>`In ${bt(n)}`],[/^avec (.+)$/,n=>`with ${n}`],[/^porte (.+)$/,n=>`carrying ${bt(n)}`],[/^a appelé il y a (\d+) s(?:, (.+))?$/,(n,e)=>`called ${n} s ago${e?`, ${{"tout pr\xE8s":"right here",proche:"close","assez loin":"fairly far",loin:"far"}[e]}`:""}`],[/^t'appelle, (.+)$/,n=>`is calling, ${{"tout pr\xE8s":"right here",proche:"close","assez loin":"fairly far",loin:"far"}[n]}`],[/^(.+) est (mort|tombé dans le vide)$/,(n,e)=>`${n} ${e==="mort"?"is dead":"fell into the void"}`],[/^est (mort|tombé dans le vide)$/,n=>n==="mort"?"is dead":"fell into the void"],[/^Ranimer (.+)$/,n=>`Revive ${n}`],[/^Lancer la corde de l'autre côté \((\d+) m\)$/,n=>`Throw the rope across (${n} m)`],[/^Vous jouez à (\d+)$/,n=>`${n} of you are playing`],[/^Tu entends depuis les oreilles de (.+)$/,n=>`You hear through ${n}'s ears`],[/^Tu aperçois (.+)\. Suis la flèche\.$/,n=>`You catch sight of ${bt(n)}. Follow the arrow.`],[/^(.+) aperçoit (.+)\. Suis la flèche\.$/,(n,e)=>`${n} catches sight of ${bt(e)}. Follow the arrow.`],[/^Pièces posées : (\d+) sur (\d+)$/,(n,e)=>`Parts installed: ${n} of ${e}`],[/^(\d+) sur (\d+) réunis$/,(n,e)=>`${n} of ${e} together`],[/^Se perdre à (\d+)$/,n=>`Get lost, all ${n}`],[/^Réglé par (.+)$/,n=>`Set by ${n==="l'h\xF4te"?"the host":n}`],[/^(.+) lance la partie\.$/,n=>`${n==="L'h\xF4te"?"The host":n} starts the game.`],[/^(\d+) prêts? sur (\d+)$/,(n,e)=>`${n} of ${e} ready`],[/^Partie en cours depuis (.+) à (\d+)\. Tu joueras la prochaine\.$/,(n,e)=>`Game running for ${n} with ${e} players. You'll join the next one.`],[/^Rejoindre (.+)$/,n=>`Join ${n}`],[/^En (\d+:\d+)$/,n=>`In ${n}`],[/^Vous étiez (\d+)\. La chaise de Bernard est vide\.$/,n=>`There were ${n} of you. Bernard's chair is empty.`],[/^Vous étiez (\d+)\. Vous êtes (\d+)\.$/,(n,e)=>`You were ${n}. Now you are ${e}.`],[/^Record battu, avant c'était (.+)\.$/,n=>`New record, it used to be ${n}.`],[/^Votre record : (.+)\.$/,n=>`Your record: ${n}.`],[/^(\d+) lieux? réveillés? sur (\d+)\.$/,(n,e)=>`${n} of ${e} places woken up.`],[/^Le traître était (.+?), et il a (gagné|perdu)\.$/,(n,e)=>`The traitor was ${n}, and ${e==="gagn\xE9"?"won":"lost"}.`],[/^À (\d+:\d+),$/,n=>`At ${n},`],[/^se sont croisés à ([\d,]+) m sans se trouver\.$/,n=>`passed within ${n.replace(",",".")} m without finding each other.`]],ug=new Set;og.has("test")&&(window.__manque=ug);function Le(n){if(ua==="fr"||!n||typeof n!="string")return n;let e=n.replace(/\s+/g," ").trim();if(!e)return n;let t=n.match(/^\s*/)[0],i=n.match(/\s*$/)[0];if(Mn[e]!==void 0)return t+Mn[e]+i;for(let[r,s]of qS){let a=e.match(r);if(a)return t+s(...a.slice(1))+i}return/[a-zà-ÿ]{3}/i.test(e)&&ug.add(e),n}var hg=n=>{let e=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),t=[];for(;e.nextNode();)t.push(e.currentNode);for(let i of t)!["STYLE","SCRIPT"].includes(i.parentNode.nodeName)&&!i.parentNode.closest?.("[data-sic],h1")&&(i.nodeValue=Le(i.nodeValue))};Le.html=n=>{if(ua==="fr")return n;let e=document.createElement("template");return e.innerHTML=n,hg(e.content),e.innerHTML};function fg(){if(document.documentElement.lang=ua,ua!=="fr"){hg(document.body);for(let n of document.querySelectorAll("[aria-label],[placeholder]"))for(let e of["aria-label","placeholder"])n.hasAttribute(e)&&Mn[n.getAttribute(e)]&&n.setAttribute(e,Mn[n.getAttribute(e)]);for(let n of document.querySelectorAll("#clic kbd")){let e={Z:"W",Q:"A",A:"Q"}[n.textContent];n.dataset.clv&&e&&(n.textContent=e)}}}var Fr=n=>new Ge(n),dg=n=>{let e=Fr(n);return new F(e.r,e.g,e.b)},Or=8,me={uT:{value:0},uVue:{value:12},uTrame:{value:5},uTrait:{value:1},uSol:{value:new F},uHaut:{value:Fr("#000")},uBas:{value:Fr("#000")},uChaud:{value:Fr("#000")},uEncre:{value:Fr("#000")},uOmbre:{value:Fr("#000")},uSC:{value:Array.from({length:5},()=>new F)},uFC:{value:Array.from({length:3},()=>new F)},uEau:{value:0},uL:{value:Array.from({length:Or},()=>new Et(0,-50,0,1))},uLC:{value:Array.from({length:Or},()=>new F)},uCarte:{value:null},uRelief:{value:null},uN:{value:2},uO:{value:-1},uMer:{value:0},uOnde:{value:[0,1,2,3].map(()=>new Et(0,0,-99,0))}},yg={foire:{sol:[-.62,.3,-.72],haut:"#33337a",bas:"#b48fc4",chaud:"#ff9a76",encre:"#1a1238",ombre:"#6a5fc0",sols:["#2f7a5c","#6db36a","#c9b24f","#8a5560","#d9a08a"],feuilles:["#e8542f","#ffb02e","#ff7fa6"],eau:0},abysse:{sol:[.3,.86,-.4],haut:"#0f5f74",bas:"#0c3350",chaud:"#4fd6b4",encre:"#071226",ombre:"#2f5f9c",sols:["#1f5f6e","#3f9a86","#7a6fb0","#a98a63","#e6cc94"],feuilles:["#bff5ea","#7de0d8","#f7b7d2"],eau:1}},$S={foire:["#3f8fd0","#ffe9bf","#ffd08a","#8f86d8"],abysse:["#37b6d6","#b9f0dc","#fff0a8","#5f9fd0"]},XS=new Ge;function Td(n,e){let t=yg[n],i=$S[n];[["uHaut","haut"],["uBas","bas"],["uChaud","chaud"],["uOmbre","ombre"]].forEach(([r,s],a)=>me[r].value.set(t[s]).lerp(XS.set(i[a]),e))}function Ro(n){let e=yg[n];me.uSol.value.set(...e.sol).normalize();for(let[t,i]of[["uHaut","haut"],["uBas","bas"],["uChaud","chaud"],["uEncre","encre"],["uOmbre","ombre"]])me[t].value.set(e[i]);e.sols.forEach((t,i)=>me.uSC.value[i].copy(dg(t))),e.feuilles.forEach((t,i)=>me.uFC.value[i].copy(dg(t))),me.uEau.value=e.eau}Ro("foire");var rn=`
uniform vec4 uOnde[4]; uniform float uT,uVue,uTrame,uEau,uMer; uniform vec3 uSol,uHaut,uBas,uChaud,uEncre,uOmbre; uniform vec3 uSC[5]; uniform vec3 uFC[3]; uniform vec4 uL[${Or}]; uniform vec3 uLC[${Or}];
float alea(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(alea(i),alea(i+vec2(1,0)),f.x),mix(alea(i+vec2(0,1)),alea(i+vec2(1,1)),f.x),f.y);}
float onde(vec3 p){float l=0.;for(int i=0;i<4;i++){vec4 o=uOnde[i];float a=uT-o.z;if(a<0.||a>4.)continue;float r=distance(p.xz,o.xy),f=a*16.;l=max(l,smoothstep(f+2.,f-4.,r)*smoothstep(4.,2.,a)*smoothstep(34.,24.,r)*o.w);}return l;}
float anneau(vec3 p){float l=0.;for(int i=0;i<4;i++){vec4 o=uOnde[i];float a=uT-o.z;if(a<0.||a>2.4)continue;float r=distance(p.xz,o.xy);l=max(l,smoothstep(1.8,0.,abs(r-a*16.))*(1.-a/2.4)*smoothstep(34.,20.,r)*o.w);}return l;}
float voile(vec3 p,float d){d/=1.+onde(p)*2.4;float n=bruit(p.xz*.16+uT*vec2(.11,.06))*.6+bruit(p.xz*.4-uT*vec2(.09,.13))*.4;float x=d/uVue;x*=1.+(n-.5)*.45*(1.-smoothstep(.6,1.,x));x+=.12*exp(-max(p.y-cameraPosition.y+1.65,0.)*1.6)*smoothstep(.1,.5,x);x=clamp((x-.12)/.88,0.,1.);return x*x*(3.-2.*x)*.4+.6*x*x;}
vec3 lampes(vec3 p,vec3 n,float enr){vec3 s=vec3(0);for(int i=0;i<${Or};i++){vec3 l=uL[i].xyz-p;float d=length(l);float a=max(0.,1.-d/uL[i].w);s+=uLC[i]*a*a*(enr+(1.-enr)*max(0.,dot(n,l/max(d,.01))));}return s;}
vec3 plat(vec3 b,vec3 p,float ao){vec3 s=lampes(p,vec3(0.,1.,0.),.4);return b*(mix(uOmbre,vec3(1.),smoothstep(.2,.7,ao))*.82+s);}`,Sn=`
float trame(float v){vec2 p=mat2(.866,-.5,.5,.866)*gl_FragCoord.xy/uTrame;float r=length(fract(p)-.5)*1.36;return smoothstep(r-.17,r+.17,v*1.3-.15);}
float palier(float x,float n){x*=n;return (floor(x)+trame(fract(x)))/n;}
vec3 brume(vec3 d){float s=max(dot(d,uSol),0.);float y=palier(clamp((d.y+.12)/.85,0.,1.),4.);vec3 c=mix(uBas,uHaut,y);float g=palier(clamp(pow(s,2.6)*1.05,0.,1.),4.)*(1.-.5*uEau);c=mix(c,uChaud,g*.72);c=mix(c,uChaud*1.15+.22,smoothstep(.975,.978,s)*(1.-uEau));if(uEau>.5){vec2 a=normalize(d.xz+1e-4);float r=bruit(a*4.6+uT*.05)*bruit(a*11.-uT*.08+9.);c+=uChaud*trame(smoothstep(.22,.6,r)*smoothstep(-.2,.8,d.y))*.22;}return c;}
// La mer de fum\xE9e au fond des gouffres : les parois s'y enfoncent, et sa surface moutonne \xE0 sa vraie distance
vec3 enfume(vec3 c,vec3 p,vec3 v,float f,inout float d){
float e=smoothstep(25.5,27.,f);if(e>0.){float o=bruit(p.xz*.8+uT*.3)-bruit(p.xz*.9-uT*.24);vec3 w=mix(vec3(.05,.36,.62),uHaut,.3);w=mix(w,vec3(.85,.97,1.),smoothstep(.06,.025,abs(o))*.6);c=mix(c,w,e);}
float n0=bruit(p.xz*.22+uT*vec2(.16,.07));float k=palier(smoothstep(0.,1.,(f-2.2-uMer+(n0-.5)*3.6)/6.4),5.);if(k<=0.)return c;
float y=p.y+f-5.6-uMer,r=min(d,(cameraPosition.y-y)/max(.02,-v.y));vec2 s=cameraPosition.xz+v.xz*r;vec2 t1=uT*vec2(.22,.1);float n=bruit(s*.28+t1)*.55+bruit(s*.7-t1*1.4)*.3+bruit(s*1.7+t1)*.15;
vec3 cl=mix(uBas,vec3(1.),.42-.3*uEau),so=mix(uBas*.62,uOmbre,.3);vec3 m=mix(so,cl,palier(smoothstep(.28,.74,n),4.));m=mix(m,uChaud,trame(smoothstep(.62,.8,n)*.8)*.4);m=mix(m,uEncre,smoothstep(.022,.006,abs(n-.5))*.28*(1.-smoothstep(6.,20.,r)));
d=mix(d,max(1.,r*.62),k);return mix(c,m,k);}
vec3 embrume(vec3 c,vec3 p,vec3 v,float d){c=mix(c,vec3(1.,.93,.7),anneau(p));return mix(c,brume(v),palier(voile(p,d),5.));}
vec3 eclaire(vec3 b,vec3 n,vec3 p,float ao){float l=(dot(n,uSol)*.5+.5)*.7+(n.y*.5+.5)*.3;l*=mix(.35,1.,ao);float m1=trame(smoothstep(.30,.50,l)),m2=smoothstep(.715,.73,l);vec3 c=b*mix(uOmbre,vec3(.94),m1);c=mix(c,b*1.1+uChaud*.12,m2);vec3 s=lampes(p,n,.3)*mix(ao,1.,.4);float i=max(s.r,max(s.g,s.b));if(i>.01){float q=min(palier(i,3.),1.25);c+=b*s/i*q*.85;}return c;}`,YS=`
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
vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,JS=rn+Sn+`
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
}`,pg=(n={})=>new at({uniforms:{...me,uTeinte:{value:Fr(n.teinte||"#ffffff")},uFant:n.fant||{value:0}},vertexShader:YS,fragmentShader:JS,defines:{...n.vent?{VENT:n.vent[0].toFixed(3),VENT_Y:n.vent[1].toFixed(2)}:{},...n.contour?{CONTOUR:1}:{}},side:n.contour?kt:Ui}),Tu=(n={})=>({m:pg(n),c:pg({...n,contour:!0})}),Po=Tu(),ZS=Tu({vent:[.028,1.6]}),KS=Tu({vent:[.14,.3]}),_g=Po.m,ha=(n,e)=>{let t=new nt(n,e.m),i=new nt(n,e.c);return i.userData.contour=!0,t.add(i),t},Vi={};function Ed(n){let e=n[0]===31&&n[1]===139?eg(n):n,t=new DataView(e.buffer,e.byteOffset),i=t.getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i))),s=4+i;for(let[a,o,l,c,f]of r){let h=new Float32Array(o*3),u=new Int8Array(o*3),p=new Int8Array(o*3),g=new Uint8Array(o*3),x=new Uint8Array(o*3),m=new Uint32Array(l);for(let v=0;v<o;v++,s+=18){for(let b=0;b<3;b++)h[v*3+b]=t.getInt16(s+b*2,!0)*c,u[v*3+b]=t.getInt8(s+6+b),p[v*3+b]=t.getInt8(s+9+b),g[v*3+b]=e[s+12+b];x[v*3]=e[s+15],x[v*3+1]=e[s+16],x[v*3+2]=e[s+17]*255}for(let v=0;v<l;v++,s+=4)m[v]=t.getUint32(s,!0);let d=new Ut;d.setAttribute("position",new Ct(h,3)),d.setAttribute("normal",new Ct(u,3,!0)),d.setAttribute("aN",new Ct(p,3,!0)),d.setAttribute("aC",new Ct(g,3,!0)),d.setAttribute("aX",new Ct(x,3,!0)),d.setIndex(new Ct(m,1)),d.computeBoundingSphere(),Vi[a]={g:d,amp:f}}}var wd=new at({uniforms:me,transparent:!0,depthWrite:!1,blending:Cr,vertexShader:`attribute vec4 aO; attribute vec4 aK; uniform float uT,uVue,uMer; varying vec2 vU; varying vec3 vK;
  void main(){vU=position.xy*2.;vec4 m=modelViewMatrix*vec4(aO.xyz,1.);float d=length(m.xyz);float s=aO.w*(1.+d*.09);m.xyz*=1.-min(.12,.25/d);m.xy+=position.xy*s;float cl=.72+.28*sin(uT*2.6+aK.w*1.57);vK=pow(aK.rgb,vec3(2.2))*cl*(1.-smoothstep(.4,1.05,d/uVue))*smoothstep(.3,2.,d)*mix(1.,mix(.5,.16,smoothstep(12.,50.,d)),smoothstep(8.,40.,uMer));gl_Position=projectionMatrix*m;}`,fragmentShader:rn+Sn+`varying vec2 vU; varying vec3 vK; void main(){float r=length(vU);float a=max(0.,1.-r);a=trame(a*a*1.05)*.34*step(r,.98)+smoothstep(.17,.14,r)*.35;gl_FragColor=vec4(vK*a,1.);
  #include <colorspace_fragment>
  }`}),mg=new qt(1,1);function us(n){let e=new Ar;e.index=mg.index,e.attributes.position=mg.attributes.position;let t=new Float32Array(n.length*4),i=new Float32Array(n.length*4);n.forEach((s,a)=>{t.set(s.slice(0,4),a*4);let o=new Ge().setStyle(s[4],Ii);i.set([o.r,o.g,o.b,a%4],a*4)}),e.setAttribute("aO",new On(t,4)),e.setAttribute("aK",new On(i,4)),e.instanceCount=n.length;let r=new nt(e,wd);return r.frustumCulled=!1,r.renderOrder=5,r}var Md={};function Ve(n,e=Po){let t=ha(Vi[n].g,e===!0?ZS:e),i=Vi[n].amp;if(i.length){Md[n]||=us(i.map(([s,a,o,l,c])=>[s,a,o,l*8,c])).geometry;let r=new nt(Md[n],wd);r.frustumCulled=!1,r.renderOrder=5,t.add(r)}return t}var Eu={lampe:[[0,3.5,0,8.5,"#ffc46b",1.5,2.6]],manege:[[0,3.6,5.4,10,"#ffb36e",1.25,0],[4.6,3.6,-3,9,"#ff9ccb",.9,0],[-4.6,3.6,-3,9,"#ffc46b",.9,0]],roue:[[0,2.4,2.6,9,"#ff9a7a",1.1,0]],radio:[[-1.1,2.2,1.9,6.5,"#ffc877",1.2,2],[1.65,2.2,1.5,4,"#ffc877",.6,1.4]],clocher:[[0,7.4,2.8,9,"#ffd98a",.9,3.2]],carillon:[[0,2.4,1.6,8,"#ff9bd0",1.2,0]],groupe:[[.62,1.1,1.1,2.5,"#9be88a",.5,0]],tente:[[0,1.5,2.9,6,"#ffb86b",1,0]],stand:[[0,2.2,1.2,5.5,"#ffc46b",1.15,0]],fontaine:[[0,1.3,0,6,"#8fe0f0",.7,0]],epave:[[0,2.6,2,7,"#ff9bd0",.8,0]],cloche_plongee:[[0,2.2,2.6,7,"#7df3e0",1.1,2]],cabine:[[0,1.8,.2,6,"#ffd98a",1.2,2.4]],source:[[0,3.2,0,8,"#ff7a55",1.2,2.2],[1.3,2.2,-.5,5,"#ff7a55",.8,1.6]],coquille:[[0,1.4,.6,8,"#ff9bd0",1.4,3]],phare:[[1.4,9.9,0,14,"#c8ff7a",1.2,4],[0,3,3,7,"#c8ff7a",.7,0]],tramway:[[-2.3,2.4,1.6,6,"#7df3e0",1,0],[1.2,2.4,1.6,6,"#7df3e0",1,0],[3.6,1.3,0,6,"#7df3e0",.9,2.2]],meduse:[[0,2.7,0,8,"#ff9bd0",1.35,2.4]],machine:[[0,2.2,3.6,9,"#ffc46b",.8,0]],etabli:[[.3,2.4,.3,7,"#ffc46b",1.3,2]],banquet:[[-3,2.4,.6,8,"#ffc46b",1.2,0],[3,2.4,.6,8,"#ffc46b",1.2,0]],enseigne:[[-3,1.2,2.6,8,"#ffc46b",.6,0],[3,1.2,2.6,8,"#ffa3cf",.5,0]]},Su={manege(n,e){let t=Ve("manege_toit"),i=[];n.add(Ve("manege_socle"),t);for(let r=0;r<8;r++){let s=r/8*6.283,a=Ve("cheval"+r%3);a.position.set(Math.cos(s)*3.8,1.75,-Math.sin(s)*3.8),a.rotation.y=s,t.add(a),i.push(a)}e.push(r=>{t.rotation.y=r*.38,i.forEach((s,a)=>{s.position.y=1.75+Math.sin(r*1.9+a*1.6)*.3})})},roue(n,e){let t=Ve("roue_jante"),i=[];t.position.y=7.2,n.add(Ve("roue_socle"),t);for(let r=0;r<10;r++){let s=Ve("nacelle"+r%3);n.add(s),i.push(s)}e.push(r=>{let s=r*.09;t.rotation.z=s,i.forEach((a,o)=>{let l=o/10*6.283+s;a.position.set(Math.cos(l)*6,7.2+Math.sin(l)*6,0),a.rotation.z=Math.sin(r*1.3+o)*.05})})},clocher(n,e){let t=Ve("cloche_clocher");t.position.y=11.7,n.add(Ve("clocher"),t),e.push(i=>{t.rotation.z=Math.sin(i*1.6)*.1})},chien(n,e){let t=Ve("chien");t.position.set(.1,0,1.15),t.rotation.y=.35,n.add(Ve("niche"),t),e.push(i=>{t.rotation.z=Math.sin(i*2)*.02,t.scale.y=1+Math.sin(i*3)*.015})},radio(n){n.add(Ve("caravane"))},carillon(n){n.add(Ve("grand_arbre",!0))},groupe(n,e){let t=Ve("groupe");n.add(t),e.push(i=>{t.position.y=Math.sin(i*60)*.008})},fontaine(n,e){n.add(Ve("fontaine")),gg(n,e,90,(t,i)=>{let r=i*2.4,s=i%3,a=s?.95+t*.5:t*.75;return[Math.cos(r)*a,s?2.15+t*.5-t*t*2.1:3.8+t*1.2-t*t*2.8,Math.sin(r)*a]})},etang(n){let e=new nt(new Xa(5.5,32).rotateX(-Math.PI/2),QS);e.position.y=.07,n.add(e,Ve("etang"))},tente(n,e,t){n.add(Ve("tente"+Math.floor(t.teinte*3)))},stand(n,e,t){n.add(Ve("stand"+Math.floor(t.teinte*3)))},machine(n,e,t,i){n.add(Ve("machine"));let r=Ve("machine_roue");r.position.set(0,3.25,1.5),r.scale.setScalar(.72),n.add(r);let s=[];for(let f=0;f<4;f++){let h=(-147+f*38)*Math.PI/180,u=new rt;u.position.set(Math.cos(h)*2.3,.64,-Math.sin(h)*2.3),u.rotation.y=Math.atan2(u.position.x,u.position.z),u.scale.setScalar(1.15),n.add(u),s.push(u)}let a=0,o=0,l=0,c=i.machine={p:0,marche:!1,poser(f,h){let u=s[f];!u||u.children.length||u.add(Ve(h))}};e.push(f=>{let h=Math.min(.1,Math.max(0,f-l));l=f,a+=((c.marche?7:c.p*4)-a)*h*2,o+=a*h,r.rotation.z=o,n.position.y=a>.2?Math.sin(f*50)*.006*a:0})},etabli(n){n.add(Ve("etabli"))},epave(n){n.add(Ve("epave"))},baleine(n){n.add(Ve("baleine"))},cloche_plongee(n){n.add(Ve("cloche_plongee"))},tramway(n){n.add(Ve("tramway"))},phare(n){n.add(Ve("phare"))},cabine(n){n.add(Ve("cabine"))},poulpe(n,e){let t=Ve("poulpe");n.add(t),e.push(i=>{let r=Math.sin(i*.9)*.02;t.scale.set(1-r,1+r,1-r)})},coquille(n,e){let t=Ve("perle");t.position.set(0,1.55,-.1),n.add(Ve("coquille"),t),e.push(i=>{t.position.y=1.55+Math.sin(i*1.2)*.08})},source(n,e){n.add(Ve("source")),gg(n,e,60,(t,i)=>[Math.cos(i*2.4)*.35*t+[0,1.3,-1.1,.5,-1.2][i%5],[3.2,2.2,1.7,1.3,2.4][i%5]+t*4.5,-[0,.5,.8,-1.3,-.9][i%5]+Math.sin(i*3.1+t*5)*.25])},corail(n,e,t){n.scale.setScalar(.8+t.teinte*7%1*.8),n.add(Ve("corail"+Math.floor(t.teinte*3)))},algues(n,e,t){n.scale.setScalar(.8+t.teinte*7%1*.6),n.add(Ve("algues",KS))},meduse(n,e,t){let i=Ve("meduse"),r=t.teinte*9;n.add(i),e.push(s=>{let a=Math.sin(s*1.7+r);i.position.y=2.75+Math.sin(s*.7+r)*.3,i.scale.set(1+a*.07,1-a*.1,1+a*.07),i.rotation.y=s*.15})},arbre(n,e,t){n.scale.setScalar(.95+t.teinte*7%1*.5),n.add(Ve("arbre"+Math.floor(t.teinte*3),!0))}};function gg(n,e,t,i){let r=new Va(new rr(.055,1),e1,t),s=new yt;r.frustumCulled=!1,n.add(r),e.push(a=>{for(let o=0;o<t;o++){let l=(a*.7+o/t*7.13)%1;s.makeScale(1,1.3,1).setPosition(...i(l,o)),r.setMatrixAt(o,s)}r.instanceMatrix.needsUpdate=!0})}var jS="varying vec3 vP; void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",bg=`vec3 reflets(vec3 p,vec3 v,vec3 n){vec3 r=reflect(v,n);vec3 c=brume(normalize(vec3(r.x,abs(r.y),r.z)));for(int i=0;i<${Or};i++){vec3 l=uL[i].xyz-p;float d=length(l);c+=uLC[i]*step(.5,pow(max(0.,dot(r,l/d)),70.)*2.)*max(0.,1.-d/(uL[i].w*1.8))*1.6;}return c;}`,pa=`gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,QS=new at({uniforms:me,vertexShader:jS,fragmentShader:rn+Sn+bg+"varying vec3 vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 n=normalize(vec3(sin(q.x*3.+uT*1.2+sin(q.y*2.1))*.035,1.,cos(q.y*3.3-uT)*.035));float f=.25+.7*pow(1.-max(0.,-v.y),3.);vec3 c=mix(vec3(.05,.25,.36),reflets(vP,v,n),f);float o=bruit(q*1.3+uT*.25)-bruit(q*1.5-uT*.2);c=mix(c,vec3(.75,.9,1.),smoothstep(.035,.0,abs(o))*.5);c=embrume(c,vP,v,d);"+pa}),e1=new at({uniforms:me,vertexShader:"varying vec3 vP; void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:rn+Sn+"varying vec3 vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=embrume(vec3(.8,.96,1.),vP,v/d,d);"+pa}),hr=2*(bn+6),Io=`uniform sampler2D uRelief; uniform float uN,uO; float hc(ivec2 i){return texelFetch(uRelief,clamp(i,ivec2(0),ivec2(int(uN)-1)),0).r;} vec2 hd(ivec2 i){return texelFetch(uRelief,clamp(i,ivec2(0),ivec2(int(uN)-1)),0).rg;} vec2 haut2(vec2 w){vec2 q=(w-uO)/${Vn.toFixed(2)};ivec2 i=ivec2(floor(q));vec2 f=fract(q);return mix(mix(hd(i),hd(i+ivec2(1,0)),f.x),mix(hd(i+ivec2(0,1)),hd(i+ivec2(1,1)),f.x),f.y);} float haut(vec2 w){vec2 q=(w-uO)/${Vn.toFixed(2)};ivec2 i=ivec2(floor(q));vec2 f=fract(q);return mix(mix(hc(i),hc(i+ivec2(1,0)),f.x),mix(hc(i+ivec2(0,1)),hc(i+ivec2(1,1)),f.x),f.y);}`,wu=Io+`varying vec3 vP,vN; varying float vF; void main(){vec2 w=position.xz+floor(cameraPosition.xz/${Vn.toFixed(2)}+.5)*${Vn.toFixed(2)};vec2 h2=haut2(w);vF=h2.y-h2.x;vP=vec3(w.x,h2.x,w.y);const float e=${Vn.toFixed(2)};vN=vec3(haut(w-vec2(e,0.))-haut(w+vec2(e,0.)),2.*e,haut(w-vec2(0.,e))-haut(w+vec2(0.,e)));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;function Au(n){me.uRelief.value?.dispose();let e=n.N??2,t=new Float32Array(e*e*2);if(n.G)for(let r=0;r<e*e;r++)t[r*2]=n.G[r],t[r*2+1]=n.D[r];let i=new jr(t,e,e,Oi,Rn);i.needsUpdate=!0,me.uRelief.value=i,me.uN.value=e,me.uO.value=n.O??-1}function fa(n,e,t=Vn){let i=new nt(new qt(e*t,e*t,e,e).rotateX(-Math.PI/2),n);return i.frustumCulled=!1,i}var vg=new at({uniforms:me,vertexShader:wu,fragmentShader:rn+Sn+bg+`varying vec3 vP,vN; varying float vF; uniform sampler2D uCarte;
void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 m=texture2D(uCarte,q/${hr.toFixed(1)}+.5).rgb;float n1=bruit(q*.35),n2=bruit(q*2.3),n3=bruit(q*7.);
vec3 he=mix(uSC[0],uSC[1],trame(smoothstep(.35,.7,n1*.7+n2*.3)));he=mix(he,uSC[2],trame(smoothstep(.68,.95,bruit(q*.8+9.)))*.7);he*=1.-.22*step(.80,n3)*(1.-smoothstep(3.,9.,d));
float bord=m.r+(n2-.5)*.22;float al=step(.5,bord);vec3 te=mix(uSC[3],uSC[4],trame(smoothstep(.25,.75,n1*.6+n2*.4)));
vec2 pa=q*1.55+vec2(n2,n1)*.35;vec2 id=floor(pa);vec2 ce=fract(pa)-.5;vec2 dc=vec2(alea(id)-.5,alea(id+7.)-.5)*.3;float r=length((ce+dc)*vec2(1.,1.15+alea(id+3.)*.4));float ra=.30+.12*alea(id+11.);float pr=1.-smoothstep(7.,13.,d);if(uEau<.5){te=mix(te,uSC[4]*(1.02+.2*alea(id+3.)),step(r,ra)*.9);te=mix(te,uEncre,smoothstep(.035,.02,abs(r-ra))*.55*pr);}else{float o=abs(fract(q.y*.9+n1*2.2+sin(q.x*.5)*.4)-.5);te=mix(te,uSC[3]*.8,smoothstep(.07,.04,o)*.6*pr);}
vec3 b=mix(he,te,al);b=mix(b,uEncre,smoothstep(.05,.03,abs(bord-.5))*.7*pr);
vec3 no=normalize(vN);float rai=(1.-no.y)*2.1+(n2-.5)*.22;float cr=step(.5,rai);float ba=vP.y*1.5+n1*2.2+bruit(vec2(q.x+q.y,vP.y*2.)*1.3)*.5;vec3 ro=mix(uSC[3],uOmbre*.8,.42)*(mod(floor(ba),2.)<.5?1.12:.86);ro=mix(ro,uEncre,smoothstep(.09,.04,abs(fract(ba)-.5)-.41)*0.+smoothstep(.07,.03,min(fract(ba),1.-fract(ba)))*.5*pr);ro=mix(ro,uEncre,step(.93,bruit(vec2(atan(no.x,no.z)*9.+q.x*.8,vP.y*.7)))*.4);b=mix(b,ro,cr);b=mix(b,uEncre,smoothstep(.07,.035,abs(rai-.5))*.75*pr);al*=1.-cr;
float creux=.3+.7*smoothstep(7.,.3,vF);vec3 c=eclaire(b,no,vP,m.g*m.g*creux);c=mix(c,c*uOmbre*.9,1.-trame(smoothstep(.25,.75,m.g)));
if(uEau<.5){float fl=step(.66,bruit(q*.42+31.)+(n3-.5)*.04)*al*step(.8,m.g)*step(.985,no.y);vec3 nn=normalize(vec3(sin(q.x*9.+uT*1.3)*.012,1.,cos(q.y*8.-uT)*.012));c=mix(c,reflets(vP,v,nn),fl*(.4+.5*pow(1.-max(0.,-v.y),2.)));}
else{float k=abs(bruit(q*.9+uT*.22)-bruit(q*1.05-uT*.18+5.));c+=uChaud*smoothstep(.06,.02,k)*.28*m.g;}
c=enfume(c,vP,v,vF,d);c=embrume(c,vP,v,d);`+pa}),t1=new at({uniforms:me,side:kt,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:rn+Sn+"varying vec3 vD; void main(){vec3 c=brume(normalize(vD));"+pa}),Mg=new at({uniforms:{...me,uS:{value:24}},side:$t,vertexShader:rn+Io+`attribute vec4 aO; uniform sampler2D uCarte; uniform float uS; varying vec3 vC2,vP;
void main(){vec2 w=cameraPosition.xz+mod(aO.xy-cameraPosition.xz+uS*.5,uS)-uS*.5;vec3 m=texture2D(uCarte,w/${hr.toFixed(1)}+.5).rgb;float n=bruit(w*.5);float h=(.24+.38*n*aO.w)*(1.-smoothstep(.2,.42,m.r))*smoothstep(.6,.85,m.g)*step(.30,bruit(w*.9+4.)+.25*aO.w)*(1.+uEau*.5);h*=smoothstep(uS*.5,uS*.38,length(w-cameraPosition.xz));vec2 h2=haut2(w);float hy=h2.x;if(h2.y-h2.x>.5||abs(haut(w+vec2(.45,0.))-hy)+abs(haut(w+vec2(0.,.45))-hy)>.38)h=0.;if(h<.04)w+=vec2(0.,900.);float a=aO.z*6.283,c=cos(a),s=sin(a);vec3 p=position;p.xz=mat2(c,s,-s,c)*p.xz*(1.+n*.5);float k=p.y*p.y;p.y*=h;float vt=sin(uT*(1.5-.6*uEau)+w.x*.6+w.y*.3);p.x+=k*h*(.25+(.3+.5*uEau)*vt);p.z+=k*h*.25*cos(uT*1.2+w.y*.7);vec2 e=w+p.xz-cameraPosition.xz;p.xz+=normalize(e+.001)*k*.3*smoothstep(.9,.2,length(e));
vP=vec3(w.x+p.x,hy+p.y,w.y+p.z);vec3 b=mix(uSC[0],uSC[1]*1.1,step(.45,aO.w));b=mix(b,uSC[2]*1.05,step(.86,aO.w));vC2=plat(mix(b*.55,b*1.12,step(.42,position.y)),vP,m.g);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:rn+Sn+"varying vec3 vC2,vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=embrume(vC2,vP,v/d,d);"+pa}),n1=new at({uniforms:me,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aO; uniform float uT,uVue; varying vec2 vU; varying float vA; varying vec3 vP;
void main(){vU=uv;float S=uVue*2.2;vec2 b=aO.xy*S+uT*vec2(.35,.2)*(.6+aO.w);vec2 w=cameraPosition.xz+mod(b-cameraPosition.xz+S*.5,S)-S*.5;vec3 c=vec3(w.x,.3+aO.z*1.7+cameraPosition.y-1.65,w.y);float d=distance(c,cameraPosition);vA=smoothstep(1.6,4.5,d)*smoothstep(uVue*1.1,uVue*.6,d)*(.6+.4*aO.w);vec4 m=viewMatrix*vec4(c,1.);m.xy+=position.xy*vec2(5.5+aO.w*4.,1.5+aO.z*1.2);vP=c;gl_Position=projectionMatrix*m;}`,fragmentShader:rn+Sn+`varying vec2 vU; varying float vA; varying vec3 vP; void main(){vec2 q=vU-.5;float n=bruit(vU*vec2(5.,2.5)+vP.x*.3+uT*.1)*.65+bruit(vU*vec2(11.,5.)-uT*.08)*.35;float k=n*smoothstep(.5,.1,length(q));float a=trame(smoothstep(.18,.5,k)*vA*.62);if(a<.02)discard;vec3 v=normalize(vP-cameraPosition);gl_FragColor=vec4(mix(brume(v),vec3(1.),.16),a*.62);
#include <colorspace_fragment>
}`}),Cu=new at({uniforms:me,side:$t,vertexShader:`attribute vec4 aO; uniform float uT,uEau; varying vec3 vP; varying float vK;
void main(){float S=18.;vec2 b=aO.xy*S+uT*vec2(.5,.3)*(1.-.7*uEau)+vec2(sin(uT*.9+aO.w*20.),cos(uT*.7+aO.w*30.))*.5;vec2 w=cameraPosition.xz+mod(b-cameraPosition.xz+S*.5,S)-S*.5;float y=mod(aO.z*7.-uT*(.28+.2*aO.w)*(1.-2.2*uEau),7.);float a=uT*(1.+aO.w)+aO.w*9.,c=cos(a),s=sin(a);vec3 p=position*(1.-.45*uEau);p.yz=mat2(c,s,-s,c)*p.yz;p.xy=mat2(c,-s,s,c)*p.xy;vP=vec3(w.x,y+cameraPosition.y-1.65,w.y)+p;vK=aO.w;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:rn+Sn+"varying vec3 vP; varying float vK; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=vK<.35?uFC[0]:vK<.7?uFC[1]:uFC[2];c=embrume(c*1.02,vP,v/d,d);"+pa});function cs(n,e,t,i){let r=new Ar;r.index=n.index;for(let l in n.attributes)r.setAttribute(l,n.attributes[l]);let s=Nr(t),a=new Float32Array(t*4);for(let l=0;l<t*4;l++)a[l]=s();if(i)for(let l=0;l<t;l++)a[l*4]*=i,a[l*4+1]*=i;r.setAttribute("aO",new On(a,4)),r.instanceCount=t;let o=new nt(r,e);return o.frustumCulled=!1,o}var da=(()=>{let n=[];for(let t=0;t<5;t++){let i=t*1.257,r=Math.cos(i)*.07,s=Math.sin(i)*.07,a=.022,o=i+1.3;n.push(r-Math.cos(o)*a,0,s-Math.sin(o)*a,r+Math.cos(o)*a,0,s+Math.sin(o)*a,r*2.4,.75+t%3*.16,s*2.4)}let e=new Ut;return e.setAttribute("position",new ft(n,3)),e})();function Ru(n){let e=document.createElement("canvas"),t=e.width=e.height=matchMedia("(pointer: coarse)").matches?2048:4096,i=e.getContext("2d"),r=t/hr,s=o=>(o+hr/2)*r;i.fillStyle="#00ff00",i.fillRect(0,0,t,t),i.globalCompositeOperation="lighter",i.strokeStyle=i.fillStyle="#ff0000",i.lineCap="round",i.lineWidth=3.3*r,i.beginPath();for(let[o,l]of n.allees)i.moveTo(s(o.x),s(o.z)),i.lineTo(s(l.x),s(l.z));for(let o of n.reperes){if(o.cle==="etang")continue;let l=(o.r+(o===n.centre?3:1.8))*r;i.moveTo(s(o.x)+l,s(o.z)),i.arc(s(o.x),s(o.z),l,0,7)}i.filter=`blur(${(.36*r).toFixed(1)}px)`,i.stroke(),i.fill(),i.filter="none",i.globalCompositeOperation="multiply";for(let o of[...n.reperes,...n.decors]){if(["fleurs","etoiles"].includes(o.type))continue;let l=["arbre","algues"].includes(o.type),c=l?1.7:o.type==="meduse"?1:o.r*1.12+.25,f=i.createRadialGradient(s(o.x),s(o.z),0,s(o.x),s(o.z),c*r*1.35),h=l||o.type==="meduse"?120:o.cle==="etang"?60:90;f.addColorStop(0,`rgb(255,${h},255)`),f.addColorStop(.62,`rgb(255,${h},255)`),f.addColorStop(1,"#fff"),i.fillStyle=f,i.beginPath(),i.arc(s(o.x),s(o.z),c*r*1.35,0,7),i.fill()}let a=new nr(e);return a.flipY=!1,a.colorSpace=Hn,a.generateMipmaps=!1,a.minFilter=ln,a}function Pu(n,e){let t=[...n.decors,...n.reperes].map(g=>({o:g,y:(g.y0||0)+{lampe:3.75,tente:4.3,stand:3.1,manege:5.6,radio:3,clocher:8.6}[g.type||g.cle],n:0})).map(g=>({...g,y:Number.isFinite(g.y)?g.y:-99})).filter(g=>g.y>-90),i=[];for(let g=0;g<t.length;g++)for(let x=g+1;x<t.length;x++){let m=t[g],d=t[x],v=Math.hypot(m.o.x-d.o.x,m.o.z-d.o.z);v>4&&v<13.5&&(m.o.type==="lampe"||d.o.type==="lampe")&&i.push([v,m,d])}i.sort((g,x)=>g[0]-x[0]);let r=[],s=[],a=[],o=[],l=["#ffd98a","#ff6a55","#7fc4ff","#9be88a","#ff9bd0"],c=new rr(.085,1).attributes.position.array,f=0,h=(g,x,m)=>{for(let d=0;d<g.length;d+=3)r.push(g[d],g[d+1],g[d+2]),s.push(...x),a.push(255,m,0)};for(let[g,x,m]of i){if(x.n>2||m.n>2)continue;x.n++,m.n++;let d=Math.round(g/.62),v=b=>[x.o.x+(m.o.x-x.o.x)*b,x.y+(m.y-x.y)*b-Math.sin(Math.PI*b)*g*.09,x.o.z+(m.o.z-x.o.z)*b];for(let b=0;b<d;b++){let y=v(b/d),S=v((b+1)/d),M=.012;if(h([y[0],y[1]-M,y[2],S[0],S[1]-M,S[2],S[0],S[1]+M,S[2],y[0],y[1]-M,y[2],S[0],S[1]+M,S[2],y[0],y[1]+M,y[2],S[0],S[1]-M,S[2],y[0],y[1]-M,y[2],S[0],S[1]+M,S[2],S[0],S[1]+M,S[2],y[0],y[1]-M,y[2],y[0],y[1]+M,y[2]],[30,36,64],0),b&&e){let _=l[f++%5],E=new Ge().setStyle(_,Ii),R=(S[0]-y[0])*.36,C=(S[2]-y[2])*.36;h([y[0]-R,y[1],y[2]-C,y[0]+R,y[1],y[2]+C,y[0],y[1]-.42,y[2],y[0]+R,y[1],y[2]+C,y[0]-R,y[1],y[2]-C,y[0],y[1]-.42,y[2]],[E.r*255,E.g*255,E.b*255],0)}else if(b){let _=l[f++%5],E=new Ge().setStyle(_,Ii);h(Array.from(c,(R,C)=>R+[y[0],y[1]-.1,y[2]][C%3]),[E.r*255,E.g*255,E.b*255],240),o.push([y[0],y[1]-.1,y[2],.8,_])}}}if(!r.length)return new rt;let u=new Ut;u.setAttribute("position",new ft(r,3)),u.setAttribute("aC",new Ct(new Uint8Array(s),3,!0)),u.setAttribute("aX",new Ct(new Uint8Array(a),3,!0)),u.computeVertexNormals(),u.setAttribute("aN",u.attributes.normal);let p=new nt(u,_g);return p.frustumCulled=!1,o.length&&p.add(us(o)),p}function i1(n,{cloture:e=!0}={}){let t=new rt,i=[],r=[],s={monde:t};Ro(n.monde||"foire"),me.uCarte.value?.dispose(),me.uCarte.value=Ru(n),Au(n);let a=n.HC??n.H??(()=>0),o=new nt(new zn(40,24,14),t1);o.frustumCulled=!1,o.renderOrder=-1;let l=fa(vg,196),c=fa(vg,300,.8);c.visible=!1,t.add(o,l,c),s.clair=()=>{l.visible=!1,c.visible=!0},n.monde!=="abysse"&&t.add(Pu(n));for(let x of[...n.reperes,...n.decors]){let m=new rt,d=[],v=x.cle||x.type;m.position.set(x.x,x.y0||0,x.z),m.rotation.y=x.rot,Su[v]?Su[v](m,d,x,s):m.add(Ve(v)),t.add(m),i.push({g:m,la:d,x:x.x,z:x.z,r:x.r+({roue:6,baleine:7,epave:4,tramway:3,phare:2,machine:1}[v]||1.5)});let b=Math.cos(x.rot),y=Math.sin(x.rot),S=[];for(let[M,_,E,R,C,L,N]of Eu[v]||[]){let B=Fr(C);r.push({p:new F(x.x+M*b+E*y,_+(x.y0||0),x.z-M*y+E*b),r:R,c:new F(B.r,B.g,B.b).multiplyScalar(L)}),N&&S.push([M,_,E,N,C])}S.length&&m.add(us(S))}for(let x of n.panneaux||[]){let m=Ve("panneau"),d=s1(x.nom);d.position.set(.28,1.75,.135),m.add(d);let v=d.clone();v.rotation.y=Math.PI,v.position.z=-.135+0,m.position.set(x.x,x.y0||0,x.z),m.rotation.y=x.rot,d.position.z=.128,t.add(m),i.push({g:m,la:[],x:x.x,z:x.z,r:1}),v.position.z=.03,m.add(v)}for(let x of n.cables||[])t.add(ma(x.a,x.b,"#e0402f"));let f=[];if(s.planter=(x,m,d,v,b=0,y={})=>{let S=new rt;(Su[x]||(E=>E.add(Ve(x))))(S,[],{teinte:y.teinte??Math.random()},s);let M=S.scale.x*v;S.position.set(m,a(m,d),d),S.rotation.y=Math.random()*6.28,S.scale.setScalar(.001),t.add(S);let _={g:S,la:[],x:m,z:d,r:1.5};i.push(_),f.push({g:S,b:M,t:me.uT.value+b})},e){let x=n.monde==="abysse"?"falaise":"cloture",m=x==="falaise"?3.6:3.06,d=bn+.5+(x==="falaise"?.6:0),v=Math.floor(2*Math.PI*d/m);for(let b=0;b<v;b++){let y=b/v*6.2832,S=Ve(x);S.position.set(Math.cos(y)*d,0,Math.sin(y)*d),S.rotation.y=-y-Math.PI/2,S.position.y=a(S.position.x,S.position.z)-.05,x==="cloture"?S.scale.x=2*Math.PI*d/v/m:S.scale.y=.8+b*37%10*.06,t.add(S),i.push({g:S,la:[],x:S.position.x,z:S.position.z,r:1.6})}}if(n.monde==="abysse")for(let x=0;x<3;x++){let m=new rt,d=[];for(let v=0;v<7;v++){let b=Ve("poisson");b.position.set(Math.sin(v*2.4)*.9,Math.cos(v*1.7)*.5,v*.45-1.4),b.scale.setScalar(.8+v%3*.2),m.add(b),d.push(b)}t.add(m),s.poissons=[...s.poissons||[],(v,b,y)=>{let S=v*(.16+x*.03)*(x%2?1:-1)+x*1.7,M=6.5+x*2.2;m.position.set(b+Math.cos(S)*M,a(b,y)+1.8+x*.5+Math.sin(v*.5+x)*.4,y+Math.sin(S)*M),m.rotation.y=-S+(x%2?Math.PI:0),d.forEach((_,E)=>{_.rotation.y=Math.sin(v*9+E)*.22})}]}let h=cs(da,Mg,Br==="beau"?9e3:3e3,24),u=cs(new qt(1,1),n1,Br==="beau"?26:12),p=cs(n.monde==="abysse"?new rr(.07,1):new qt(.14,.09),Cu,80);u.renderOrder=6,t.add(h,u,p);let g=0;s.animer=(x,m,d)=>{me.uT.value=x;let v=me.uVue.value;for(let b=f.length-1;b>=0;b--){let y=f[b],S=(x-y.t)/1.1;if(S<0)continue;let M=S>=1?1:1-Math.pow(1-S,3)*Math.cos(S*9);y.g.scale.setScalar(Math.max(.001,y.b*M)),S>=1&&f.splice(b,1)}for(let b of i)if(b.g.visible=Math.hypot(b.x-m,b.z-d)-b.r<v*1.08,b.g.visible)for(let y of b.la)y(x);if(s.poissons?.forEach(b=>b(x,m,d)),x-g>.05||x<g){g=x;for(let b of r)b.d=Math.hypot(b.p.x-m,b.p.z-d);r.sort((b,y)=>b.d-r1(y));for(let b=0;b<Or;b++){let y=r[b];if(!y){me.uLC.value[b].set(0,0,0);continue}me.uL.value[b].set(y.p.x,y.p.y,y.p.z,y.r);let S=r[Or]?.d??99;me.uLC.value[b].copy(y.c).multiplyScalar(Math.max(0,Math.min(1,(S-y.d)/3)))}}},s.liberer=()=>t.traverse(x=>{x.geometry&&!bu.has(x.geometry)&&x.geometry.dispose()});for(let x of Object.values(Vi))bu.add(x.g);for(let x of Object.values(Md))bu.add(x);return bu.add(da),s}var bu=new Set,r1=n=>n.d,_d=new Map,Sd=(n,e)=>{let t=n+(e?"f":"");return _d.has(t)||_d.set(t,Tu({teinte:n,fant:{value:e?1:0}})),_d.get(t)},Ad=new at({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){vU=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; void main(){gl_FragColor=vec4(.03,.05,.10,.5*smoothstep(.5,.1,length(vU)));}"}),bd=new Map;function s1(n){let e=Le(n);if(!bd.has(e)){let i=document.createElement("canvas");i.width=384,i.height=112;let r=i.getContext("2d");r.font="50px Bungee, sans-serif",r.textAlign="center",r.lineJoin="round",r.lineWidth=12,r.strokeStyle="#2a1526",r.strokeText(e,192,74,350),r.fillStyle="#fff1dc",r.fillText(e,192,74,350);let s=new nr(i);s.colorSpace=tn,s.anisotropy=4,bd.set(e,new Fn({map:s,transparent:!0,alphaTest:.4,side:$t}))}return new nt(new qt(1.42,.414),bd.get(e))}function Sg(n,e){let t=document.createElement("canvas");t.width=512,t.height=112;let i=t.getContext("2d");i.font="52px Bungee, sans-serif",i.textAlign="center";let r=Math.min(500,i.measureText(n).width+56);i.fillStyle="#16243b",i.beginPath(),i.roundRect(256-r/2,8,r,84,14),i.fill(),i.fillStyle=e,i.beginPath(),i.roundRect(256-r/2,78,r,18,[0,0,14,14]),i.fill(),i.fillStyle="#fff",i.fillText(n,256,64,470);let s=new nr(t);return s.colorSpace=tn,s}var a1=(n,e)=>n.traverse(t=>{t.material?.defines&&t.material.uniforms?.uFant&&t.userData.habit&&(t.material=t.userData.contour?e.c:e.m)});function o1(n,e,t,i){let r=new rt,s=new rt,a=Sd(n),o=g=>{let x=ha(Vi[g].g,a);return x.userData.habit=x.children[0].userData.habit=!0,x};if(r.add(s),s.add(o("corps")),i){s.add(o("casque"));let g=new nt(u1,Eg);g.scale.setScalar(1.06),g.position.y=1.83,s.add(g)}let l=[-1,1].map(g=>{let x=o("bras");return x.position.set(g*.36,1.1,0),x.rotation.z=g*.22,s.add(x),x}),c=[-1,1].map(g=>{let x=o("jambe");return x.position.set(g*.18,.46,0),r.add(x),x}),f=new nt(new qt(1.5,1.5).rotateX(-Math.PI/2),Ad);f.position.y=.035,r.add(f);let h=new rt;h.position.set(0,.72,-.62),r.add(h);let u=new Ni(new di({map:Sg(e,n),toneMapped:!1}));u.scale.set(1.75,.383,1),u.position.y=i?3.12:2.95,u.renderOrder=8,r.add(u);let p=r.userData={pas:0,cri:0,salut:0,inst:null,corps:s,etiq:u,porte:null};return p.instrument=g=>{p.inst&&l[1].remove(p.inst),p.inst=ha(Vi["inst"+g].g,Po),p.inst.position.set(0,-.72,-.08),l[1].add(p.inst)},p.instrument(t),p.fantome=g=>{a1(r,Sd(n,g)),f.visible=!g,p.f=g},p.porter=g=>{p.porte!==g&&(p.porte=g,h.clear(),g&&h.add(Ve(g)),p.inst.visible=!g)},p.animer=(g,x,m)=>{let d=m===2,v=m===3;m&&(p.pas+=g*(d?12.5:v?4.5:8.5));let b=m&&!p.f?Math.sin(p.pas)*(d?.85:v?.4:.6):0;c[0].rotation.x=b,c[1].rotation.x=-b,p.cri=Math.max(0,p.cri-g),p.salut=Math.max(0,p.salut-g);let y=Math.min(1,p.cri*4),S=Math.min(1,p.salut*4),M=p.porte?1:0;l[0].rotation.x=M?1.25:-b*.8*(1-S),l[0].rotation.z=M?.25:-.22-S*(2.5+Math.sin(x*11)*.3),l[1].rotation.x=M?1.25:b*.6*(1-y)+(y?y*(1.95+Math.sin(x*24)*.07):.25),l[1].rotation.z=M?-.25:.22,p.inst&&(p.inst.rotation.x=.2-y*1.9),s.position.y=m?Math.abs(Math.sin(p.pas))*.07:0,s.rotation.x=d?-.14:v?-.28:m?-.05:y*.06,s.rotation.z=m?Math.sin(p.pas)*.035:Math.sin(x*1.3)*.012;let _=y?Math.sin(x*24)*.018:Math.sin(x*2.1)*.008;s.scale.set(1-_,1+_,1-_),r.children.forEach(E=>{p.f&&E!==u&&(E.position.y+=0)}),p.f&&(s.position.y=.25+Math.sin(x*1.8)*.12)},r}function l1(n,e){let t=new rt,i=ha(Vi.bras.g,Sd(n)),r=new rt;i.rotation.x=1.75,i.position.set(0,0,.1),r.position.set(0,.16,-.5),t.add(i,r),t.scale.setScalar(.36);let s;return t.userData.tenir=a=>{a!==s&&(s=a,r.clear(),r.add(Ve(a)),r.position.y=a.startsWith("inst")?.16:-.12)},t.userData.tenir("inst"+e),t.traverse(a=>{a.userData.contour&&a.scale.setScalar(1)}),t}var Mu=["#4be07a","#ffa21f","#ff2f24","#8a8f99"];function Iu(n,e,t,i,r){let s=new Fn({color:Mu[3]}),a=new Fn({color:Mu[3],transparent:!0,opacity:.35,depthWrite:!1,blending:Cr}),o=new nt(new zn(.17,12,8),s),l=new nt(new zn(.75,14,10),a),c=new nt(new ni(.012,.012,.5,4),new Fn({color:"#222"}));o.position.set(i,t,r),l.position.copy(o.position),c.position.set(i,t+.33,r),l.renderOrder=5,n.add(o,l,c),e.lanterne=f=>{let h=Mu[f]??Mu[3];e.lc!==h&&(e.lc=h,s.color.set(h),a.color.set(h))},e.halo=l}function Cd(){let n=new rt,e=un(new ni(.12,.16,1.1,8).translate(0,.55,0),"#7a4a35"),t=new rt,i=un(new ni(.05,.05,1,6).translate(0,.5,0),"#2b2340"),r=new nt(new zn(.15,10,8).translate(0,1,0),new Fn({color:"#e0402f"}));return t.add(i,r),t.position.y=1.05,n.add(e,t),n.userData.tirer=(s,a)=>{t.rotation.x=-.8+s*1.6,r.material.color.set(a?"#555":s>.5?"#4be07a":"#e0402f")},n.children.forEach(s=>{s.frustumCulled=!1}),n}function Rd(){let n=new rt,e=un(new pi(1.5,.7,2.1).translate(0,.75,0),"#5d4a3a"),t=un(new pi(1.62,.12,2.22).translate(0,1.12,0),"#c98f5a"),i=[];for(let a of[-.7,.7])for(let o of[-.7,.7])i.push(new ni(.26,.26,.12,12).rotateZ(Math.PI/2).translate(a,.28,o));let r=un(ur(i),"#2b2340"),s=un(new ni(.05,.05,1.5,6).rotateZ(Math.PI/2).translate(0,1.15,1.4),"#ffc53a");return n.add(e,t,r,s),n.children.forEach(a=>{a.frustumCulled=!1}),n}function Pd(n,e){let t=zr(n),i=zr(e),r=i.clone().sub(t),s=r.length();r.normalize();let a=new F(-r.z,0,r.x).normalize(),o=[];for(let f of[-.55,.55])o.push(cr(t.clone().addScaledVector(a,f).add(new F(0,.08,0)),i.clone().addScaledVector(a,f).add(new F(0,.08,0)),.05,5));let l=[];for(let f=0;f<s;f+=.7){let h=t.clone().addScaledVector(r,f),u=new pi(1.5,.06,.18);u.rotateY(Math.atan2(r.x,r.z)),u.translate(h.x,h.y,h.z),l.push(u)}let c=new rt;return c.add(un(ur(o),"#6b6f7a"),un(ur(l),"#7a4a35")),c.children.forEach(f=>{f.frustumCulled=!1}),c}function c1(n){let e=new rt,t=Ve("ctl_corps"),i=Ve(n==="abysse"?"ctl_tete2":"ctl_tete"),r=[-1,1].map(l=>{let c=Ve("ctl_bras");return c.position.set(l*.46,2.22,0),c.rotation.z=l*.12,e.add(c),c}),s=Ve("ctl_pince");r[1].add(s),i.position.set(0,2.62,0),e.add(t,i);let a=new nt(new qt(2.2,2.2).rotateX(-Math.PI/2),Ad);a.position.y=.035,e.add(a);let o=e.userData={pas:0,frappe:0};return Iu(e,o,1.65,.55,-.35),o.animer=(l,c,f)=>{let h=[1.1,2.6,3.4][f]??0;o.pas+=l*h,o.frappe=Math.max(0,o.frappe-l);let u=Math.sin(o.pas*2);e.position.y=.08+Math.abs(u)*.06,t.rotation.z=u*.03,t.rotation.x=f?-.12:-.03,i.rotation.y=f?Math.sin(c*5)*.12:Math.sin(c*.8)*.75,i.rotation.x=Math.sin(c*1.3)*.08,i.position.z=f?-.3:-.06,r[0].rotation.x=f?1.2+u*.15:u*.2;let p=o.frappe>0?Math.sin(o.frappe*9)*1.1:0;r[1].rotation.x=(f?1.45:.35)+u*.1+p},e}var Tg=()=>{let n=us([[0,.55,0,1.5,"#ffd98a"]]);return n.renderOrder=4,n},Id=Tg,u1=new zn(.62,28,20);function h1(n){let e=new rt,t=Ve(n),i=Tg(),r=new nt(new qt(1,1).rotateX(-Math.PI/2),Ad);r.position.y=.03,t.position.y=.12,e.add(t,r,i);let s=Math.random()*9;return e.userData.animer=(a,o)=>{r.visible=i.visible=!o,t.position.y=o?0:.16+Math.sin(a*2+s)*.05,t.rotation.y=o?.4:a*.5+s},e}var ur=n=>{let e=n.map(o=>o.index?o.toNonIndexed():o),t=e.reduce((o,l)=>o+l.attributes.position.count,0),i=new Float32Array(t*3),r=new Float32Array(t*3),s=0;for(let o of e)i.set(o.attributes.position.array,s),r.set(o.attributes.normal.array,s),s+=o.attributes.position.array.length;let a=new Ut;return a.setAttribute("position",new Ct(i,3)),a.setAttribute("normal",new Ct(r,3)),a},zr=n=>new F(...n),cr=(n,e,t,i=7)=>{let r=e.clone().sub(n),s=new ni(t,t,r.length(),i,1);return s.applyQuaternion(new ti().setFromUnitVectors(new F(0,1,0),r.normalize())),s.translate((n.x+e.x)/2,(n.y+e.y)/2,(n.z+e.z)/2),s};function Ld(n,e){let t=zr(n),i=zr(e),r=i.clone().sub(t),s=r.length();r.normalize();let a=new F(-r.z,0,r.x);a.length()<.01&&a.set(1,0,0),a.normalize().multiplyScalar(.34);let o=new F(0,.06,0),l=i.clone().addScaledVector(r,.35),c=[];t.add(o),l.add(o);for(let h of[-1,1])c.push(cr(t.clone().addScaledVector(a,h),l.clone().addScaledVector(a,h),.055));for(let h=.25;h<s+.2;h+=.42){let u=t.clone().addScaledVector(r,h);c.push(cr(u.clone().add(a),u.clone().sub(a),.038,6))}let f=un(ur(c),"#e0a468");return f.frustumCulled=!1,f}function Dd(n,e,t=1.1,i=0,r=!1){let s=zr(n),a=zr(e),o=a.clone().sub(s),l=o.length(),c=[];o.normalize();let f=new F(-o.z,0,o.x).normalize(),h=Math.atan2(o.x,o.z);for(let m=-.2,d=0;m<l+.3;m+=.46,d++){if(i&&m>.5&&m<l-.5&&(d*7919+13)%17/17<i)continue;let v=new pi(t*2+d*7%3*.12,.09,.37);v.rotateY(h+(d*5%3-1)*.035);let b=s.clone().addScaledVector(o,m);v.translate(b.x,b.y+.05,b.z),c.push(v)}let u=un(ur(c),"#c98f5a"),p=[],g=[];for(let m of[-1,1]){let d=(v,b)=>s.clone().addScaledVector(o,l*v).addScaledVector(f,m*t).add(new F(0,b-Math.sin(Math.PI*v)*.25,0));for(let v of[0,1])g.push(cr(d(v,-.7),d(v,1.15),.09,8));p.push(cr(d(0,.02),d(1,.02),.05,6));for(let v=0;v<8;v++)p.push(cr(d(v/8,1),d((v+1)/8,1),.035,5)),v&&p.push(cr(d(v/8,.25),d(v/8,1),.02,5))}let x=new rt;return x.add(u,un(ur(g),"#7a4a35"),un(ur(p),r?"#e0402f":"#f1d9a6")),x.children.forEach(m=>{m.frustumCulled=!1}),x}function Nd(){let n=new rt,e=new ni(.022,.022,1,6).rotateX(Math.PI/2).translate(0,0,.5),t=un(e,"#2b2340"),i=new $s(.11,.3,4).rotateX(Math.PI/2),r=un(i,"#ffc53a");return t.frustumCulled=r.frustumCulled=!1,n.add(t,r),n.userData.tendre=(s,a)=>{n.position.set(...s),t.lookAt(...a),t.scale.z=Math.max(.01,Math.hypot(a[0]-s[0],a[1]-s[1],a[2]-s[2])),r.position.set(a[0]-s[0],a[1]-s[1],a[2]-s[2]),r.quaternion.copy(t.quaternion)},n}function Ud(){let n=new nt(new Ya(.3,.4,28),new Fn({color:"#ffd23a",side:$t,depthTest:!1,transparent:!0}));return n.renderOrder=9,n.frustumCulled=!1,n}function ma(n,e,t="#ffc53a"){let i=zr(n),r=zr(e),s=new rt,a=[];for(let u of[i,r]){a.push(cr(new F(u.x,u.y-2.6,u.z),new F(u.x,u.y+.22,u.z),.1,8));let p=new zn(.17,10,8);p.translate(u.x,u.y+.22,u.z),a.push(p)}let o=un(ur(a),"#7a4a35"),l=[cr(i,r,.04,6)],c=r.clone().sub(i),f=Math.round(c.length()/4);for(let u=1;u<f;u++){let p=i.clone().addScaledVector(c,u/f),g=new $s(.14,.34,3);g.rotateX(Math.PI),g.translate(p.x,p.y-.2,p.z),l.push(g)}let h=un(ur(l),t);return o.frustumCulled=h.frustumCulled=!1,s.add(o,h),s}function f1(){let n=new rt;return n.add(Ve("banquet")),n.userData.animer=()=>{},n}function d1(n,e){let t=new rt,i=new Ni(new di({map:Sg(n,e),toneMapped:!1}));return i.scale.set(1.75,.383,1),i.position.y=2.5,i.renderOrder=8,t.add(Ve("chaise"),i),t}var Eg=new at({uniforms:me,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vN,vP; uniform float uT; void main(){vec3 q=position*(1.+.04*sin(uT*3.+position.y*5.)+.03*sin(uT*2.3+position.x*6.));vec4 p=modelMatrix*vec4(q,1.);vP=p.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:rn+Sn+`varying vec3 vN,vP; void main(){vec3 n=normalize(vN),v=vP-cameraPosition;float d=length(v);v/=d;float f=1.-max(0.,-dot(n,v));float h=fract(f*1.3+n.y*.4+uT*.12)*3.;vec3 c=h<1.?vec3(1.,.45,.7):h<2.?vec3(.45,.9,1.):vec3(1.,.85,.35);float bo=step(.86,f);float re=step(.93,dot(n,normalize(vec3(-.5,.7,0.)-v*.6)));float a=max(max(bo,re),trame(smoothstep(.45,.95,f)*.8)*.75);a*=1.-smoothstep(.75,1.,d/uVue);gl_FragColor=vec4(mix(mix(c,uEncre,step(.955,f)),vec3(1.),re),a);
#include <colorspace_fragment>
}`});function p1(){let n=new nt(new zn(.62,28,20),Eg),e=new rt;n.position.y=.95,e.add(n);let t=Math.random()*9;return e.userData.animer=i=>{n.position.y=.95+Math.sin(i*1.6+t)*.15,n.rotation.y=i*.4},e}var Br="beau",Xe=new qs,Ze=new vn(70,1,.07,260);Ze.rotation.order="YXZ";Xe.add(Ze);var si,Ur,xg,wg=1;function Fd(n){wg=n,ga()}function Od(n){si=new zc({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:matchMedia("(pointer: coarse)").matches}),si.info.autoReset=!0}function Lu(n){Br=n,ga()}function ga(){let n=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio,Br==="beau"?1.5:wg);si.setPixelRatio(t),si.setSize(n,e,!1),me.uTrame.value=4.6*t*Math.max(.85,Math.min(1.5,e/800)),Ze.aspect=n/e,Ze.updateProjectionMatrix(),Ur?.dispose(),Ur=null,Br==="beau"&&(Ur=new vu(si,new Nt(n*t,e*t,{type:Xt,samples:4})),Ur.addPass(new xu(Xe,Ze)),xg=new la(new Ne(n/2,e/2),.2,.6,1),Ur.addPass(xg),Ur.addPass(new oa({uniforms:{tDiffuse:{value:null},uT:me.uT,uPx:{value:new Ne(1/n/t,1/e/t)}},vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse; uniform float uT; uniform vec2 uPx; varying vec2 vU; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5);} void main(){vec2 k=uPx*1.1;vec3 c=vec3(texture2D(tDiffuse,vU+k).r,texture2D(tDiffuse,vU).g,texture2D(tDiffuse,vU-k*.8).b);c=c/(1.+max(vec3(0.),c-.8)*.5);float g=dot(c,vec3(.2,.7,.1));c=mix(vec3(g),c,1.12);vec2 p=floor(gl_FragCoord.xy/1.5);c*=.965+.05*h(p)+.02*sin(gl_FragCoord.y*.35+h(vec2(p.x,1.))*2.);vec2 q=vU-.5;c*=1.-dot(q,q)*.34;gl_FragColor=vec4(max(c,0.),1.);
  #include <colorspace_fragment>
  }`})))}function hs(){Ur?Ur.render():si.render(Xe,Ze)}function zd(n){let t=new Nt(144,144,{samples:4}),i=new qs,r=new vn(26,1,.1,20),s=new Uint8Array(20736*4),a=[me.uVue.value,me.uTrame.value],o=me.uSol.value.clone(),l=me.uOmbre.value.clone();me.uVue.value=900,me.uTrame.value=3,me.uSol.value.set(-.4,.7,.6).normalize(),me.uOmbre.value.set("#9d93d8"),me.uLC.value.forEach(h=>h.set(0,0,0));let c={},f={inst0:2.5,inst1:.5,inst2:2.1,inst3:2.8,inst4:2.1,inst5:2};for(let h of n){let u=ha(Vi[h].g,Po),p=Vi[h].g.boundingSphere;u.rotation.set(.15,f[h]??.35,0),i.add(u);let g=p.center.clone().applyEuler(u.rotation);r.position.set(g.x,g.y+p.radius*1.2,g.z+p.radius*4.5),r.lookAt(g),si.setRenderTarget(t),si.setClearColor(0,0),si.clear(),si.render(i,r),si.readRenderTargetPixels(t,0,0,144,144,s);let x=document.createElement("canvas");x.width=x.height=144;let m=x.getContext("2d"),d=m.createImageData(144,144);for(let v=0;v<144;v++)for(let b=0;b<144;b++){let y=((143-v)*144+b)*4,S=(v*144+b)*4;for(let M=0;M<3;M++)d.data[S+M]=255*Math.pow(s[y+M]/255,1/2.2);d.data[S+3]=s[y+3]}m.putImageData(d,0,0),c[h]=x.toDataURL(),i.remove(u)}return si.setRenderTarget(null),t.dispose(),me.uVue.value=a[0],me.uTrame.value=a[1],me.uSol.value.copy(o),me.uOmbre.value.copy(l),c}function un(n,e){let t=n.index?n.toNonIndexed():n,i=t.attributes.position.count,r=new Ge().setStyle(e,Ii),s=new Uint8Array(i*3),a=new Uint8Array(i*3);for(let o=0;o<i;o++)s.set([r.r*255,r.g*255,r.b*255],o*3),a[o*3]=255;return t.setAttribute("aC",new Ct(s,3,!0)),t.setAttribute("aX",new Ct(a,3,!0)),t.setAttribute("aN",t.attributes.normal),ha(t,Po)}var Wd={};Xr(Wd,{aube:()=>Td,banquet:()=>w1,bonhomme:()=>S1,bulle:()=>C1,chaise:()=>A1,charger:()=>Hd,cible:()=>Ud,commencer:()=>kd,construire:()=>M1,controleur:()=>T1,corde:()=>ma,echelle:()=>Ld,grappin:()=>Nd,levier:()=>Cd,main:()=>R1,objet:()=>E1,pont:()=>Dd,rails:()=>Pd,wagonnet:()=>Rd});var Do={},m1={},Ag,g1=["#e4472f","#2e6fd0","#f0b429","#2c9a68","#9450b8","#ee7fa8"],v1=n=>Math.max(0,g1.indexOf(n)),Rg=n=>{let e=new cn(n);return e.colorSpace=Hn,e.flipY=!1,e.generateMipmaps=!0,e.minFilter=mi,e.anisotropy=4,e.needsUpdate=!0,e},va={...me,uAtlas:{value:null},uAtlas2:{value:null}};async function Pg(n){return m1[n]||=(async()=>{let[e,t]=await Promise.all([fetch(`papier_${n}.json`).then(i=>i.json()),fetch(`papier_${n}.webp`).then(i=>i.blob())]);return{f:e.c,img:await createImageBitmap(t)}})()}async function kd(n){let{f:e,img:t}=await Pg("commun");Object.assign(Do,e),va.uAtlas.value=Rg(t);let i={};for(let r of n)i[r]=P1(e[r].r,t);return i}async function Hd(n){if(Ag===n)return;let e=await Pg(n);for(let[t,i]of Object.entries(e.f))Do[t]={...i,r:[i.r[0]+2,...i.r.slice(1)]};va.uAtlas2.value?.dispose(),va.uAtlas2.value=Rg(e.img),Ag=n}var x1="uniform sampler2D uAtlas,uAtlas2; vec4 lire(vec2 u){return u.x>1.5?texture2D(uAtlas2,u-vec2(2.,0.)):texture2D(uAtlas,u);}",Nu=`
float calque(vec3 p,float d){float f=voile(p,d);float s=f*5.;return (floor(s)+smoothstep(.35,.65,fract(s)))/5.;}
vec3 papier(vec3 d){float a=atan(d.x,d.z),y=d.y;vec3 c=uHaut*1.25;float b[4];b[0]=.62;b[1]=.40;b[2]=.22;b[3]=.07;for(int i=0;i<4;i++){float k=float(i);float l=b[i]+.035*sin(a*(5.+k*2.)+k*2.1)+.02*sin(a*(11.+k*3.)+k);vec3 q=brume(normalize(vec3(d.x,b[i]-.12,d.z)));q=mix(q,vec3(1.),.05*k);float o=smoothstep(l+.05,l,y);c=mix(c,c*.86,o*step(l,y));c=mix(c,q,step(y,l));c=mix(c,vec3(.97),step(y,l)*step(l-.006,y)*.75);}return c;}`,Ig=`attribute vec4 aP; attribute vec4 aR; attribute vec3 aD; uniform float uT; varying vec2 vU; varying vec3 vP; varying float vH;
void main(){vec2 v=cameraPosition.xz-aP.xz;float a=aD.z>-9.?aD.z:atan(v.x,v.y)+sin(uT*.7+aP.x)*.03;float c=cos(a),s=sin(a);vec3 p=vec3(position.x*aD.x,(position.y+.5)*aD.y,0.);p.x+=sin(uT*1.3+aP.z*2.)*.006*p.y*p.y/(1.+p.y*.3);p=vec3(p.x*c,p.y+aP.y,-p.x*s)+vec3(aP.x,0.,aP.z);vP=p;vH=position.y+.5;vU=aR.xy+vec2((aP.w<0.?1.-uv.x:uv.x),1.-uv.y)*aR.zw;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Gd=rn+Sn+Nu+x1+`varying vec2 vU; varying vec3 vP; varying float vH;
void main(){vec4 t=lire(vU);if(t.a<.5)discard;vec3 b=pow(t.rgb,vec3(2.2));vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec3 c=b*(vec3(.80,.82,.90)+uChaud*.22+lampes(vP,vec3(0.,1.,0.),1.)*.22)*(.82+.18*smoothstep(0.,.25,vH));c=mix(c,brume(v),calque(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,Lg=new at({uniforms:va,side:$t,vertexShader:Ig,fragmentShader:Gd}),y1=new at({uniforms:va,side:$t,vertexShader:Ig,fragmentShader:Gd.replace("if(t.a<.5)discard;","if(t.a<.5||trame(.5)<.5)discard;t.rgb=mix(t.rgb,vec3(.85,.92,1.),.75);")});var Cg=new at({uniforms:me,vertexShader:wu,fragmentShader:rn+Sn+Nu+`varying vec3 vP,vN; varying float vF; uniform sampler2D uCarte;
void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 m=texture2D(uCarte,q/${hr.toFixed(1)}+.5).rgb;vec3 mo=texture2D(uCarte,(q+vec2(.22,-.22))/${hr.toFixed(1)}+.5).rgb;
float on=(bruit(q*1.1)-.5)*.22,fi=bruit(q*vec2(38.,9.))*.5+bruit(q*vec2(7.,31.))*.5;float e=m.r+on;vec3 ve=mix(uSC[0],uSC[1],step(.52,bruit(q*.33)));ve=mix(ve,uSC[2],step(.74,bruit(q*.27+20.)));
vec3 kr=uSC[3]*1.1;vec2 g=fract(q*1.5)-.5;kr=mix(kr,uSC[4],step(length(g+vec2(alea(floor(q*1.5))-.5)*.5),.2));
vec3 b=mix(ve*(1.-.25*smoothstep(.36,.5,mo.r+on)),kr,step(.5,e));b=mix(b,vec3(.92),step(.45,e)*step(e,.5));vec3 no=normalize(vN);float rai=(1.-no.y)*2.1+on*.5;float ba=vP.y*1.3+bruit(q*.35)*2.2;vec3 ro=mix(uSC[3],uOmbre*.8,.42)*(mod(floor(ba),2.)<.5?1.15:.85);ro=mix(ro,vec3(.9),smoothstep(.05,.02,min(fract(ba),1.-fract(ba)))*.5);b=mix(b,ro,step(.5,rai));b=mix(b,vec3(.95),smoothstep(.08,.05,abs(rai-.5)));b*=.6+.4*smoothstep(9.,1.,vF);b*=.9+.16*fi;vec3 c=b*(.84+.16*step(.0,dot(no,uSol)))*(vec3(.80,.82,.9)+uChaud*.2+lampes(vP,vec3(0.,1.,0.),1.)*.3)*mix(.55,1.,step(.72,m.g));c=enfume(c,vP,v,vF,d);c=mix(c,brume(v),calque(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),_1=new at({uniforms:me,side:kt,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:rn+Sn+Nu+`varying vec3 vD; void main(){vec3 d=normalize(vD);vec3 c=papier(d);c*=.96+.06*bruit(d.xy*160.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),b1=new at({uniforms:{...me,uS:{value:18}},side:$t,vertexShader:rn+Io+`attribute vec4 aO; uniform sampler2D uCarte; uniform float uS; varying vec3 vC; varying vec3 vP;
void main(){vec2 w=cameraPosition.xz+mod(aO.xy-cameraPosition.xz+uS*.5,uS)-uS*.5;vec3 m=texture2D(uCarte,w/${hr.toFixed(1)}+.5).rgb;float h=.45*(1.-step(.16,m.r))*step(.7,m.g)*(.6+.6*aO.w);vec2 h2=haut2(w);float hy=h2.x;if(h2.y-h2.x>.5||abs(haut(w+vec2(.45,0.))-hy)+abs(haut(w+vec2(0.,.45))-hy)>.38)h=0.;if(h<.05)w+=vec2(0.,900.);float a=aO.z*6.28,c=cos(a),s=sin(a);vec3 p=position*vec3(2.2,h,2.2);p.xz=mat2(c,s,-s,c)*p.xz;p.x+=.03*sin(uT*1.4+w.x)*position.y;vP=vec3(w.x,hy,w.y)+p;vC=mix(uSC[0]*.75,uSC[1]*1.1,aO.w);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:rn+Sn+Nu+`varying vec3 vC,vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);gl_FragColor=vec4(mix(vC*1.0,brume(v/d),calque(vP,d)),1.);
#include <colorspace_fragment>
}`}),Bd=new qt(1,1),Du=class{constructor(e){let t=this.g=new Ar;t.index=Bd.index,t.attributes.position=Bd.attributes.position,t.attributes.uv=Bd.attributes.uv,this.P=new On(new Float32Array(e*4),4),this.R=new On(new Float32Array(e*4),4),this.D=new On(new Float32Array(e*3),3),t.setAttribute("aP",this.P),t.setAttribute("aR",this.R),t.setAttribute("aD",this.D),t.instanceCount=0,this.mesh=new nt(t,Lg),this.mesh.frustumCulled=!1}ajouter(e,t,i,r,s=1,a=-99){let o=this.g.instanceCount++;return this.placer(o,t,i,r),this.changer(o,e,s,a),o}placer(e,t,i,r,s){this.P.setXYZW(e,t,i,r,s?-1:1),this.P.needsUpdate=!0}changer(e,t,i=1,r=-99){let s=Do[t];this.R.setXYZW(e,...s.r),this.D.setXYZ(e,s.w*i,s.h*i,r),this.R.needsUpdate=this.D.needsUpdate=!0}};function M1(n,{cloture:e=!0}={}){let t=new rt,i=new Du(1500),r=[],s=[],a=[],o=n.monde==="abysse",l={monde:t};Ro(n.monde||"foire"),me.uCarte.value?.dispose(),me.uCarte.value=Ru(n),Au(n);let c=n.HC??n.H??(()=>0),f=new nt(new zn(30,32,20),_1);f.frustumCulled=!1,f.renderOrder=-1;let h=fa(Cg,150),u=fa(Cg,200,1.2);u.visible=!1,l.clair=()=>{h.visible=!1,u.visible=!0},t.add(f,h,u,i.mesh,cs(da,b1,800,18),cs(o?new rr(.07,1):new qt(.14,.09),Cu,36)),o||t.add(Pu(n,!0));for(let d of[...n.reperes,...n.decors]){let v=d.cle||d.type,b=Math.floor((d.teinte||0)*3),y=["arbre","corail","algues"].includes(v)?.95+d.teinte*7%1*.5:1,S={tente:"tente"+b,stand:"stand"+b,arbre:"arbre"+b,manege:"manege_0",roue:"roue_0",fontaine:"fontaine_0",corail:"corail"+b,source:"source_0",machine:"machine_0"}[v]||v;if(v==="etang"){let C=Do.etang,L=new qt(C.w,C.h).rotateX(-Math.PI/2),N=new nt(L,Dg),B=L.attributes.uv;for(let I=0;I<4;I++)B.setXY(I,C.r[0]+B.getX(I)*C.r[2],C.r[1]+(1-B.getY(I))*C.r[3]);N.position.set(d.x,.05+(d.y0||0),d.z),t.add(N);for(let I=0;I<9;I++){let V=I*.698+.3;i.ajouter("roseaux",d.x+Math.cos(V)*5,d.y0||0,d.z+Math.sin(V)*5,.8+I%3*.2)}continue}let M=i.ajouter(S,d.x,d.y0||0,d.z,y),_={manege:4,roue:4,fontaine:3,source:3}[v];if(_&&r.push({i:M,cle:v,n:_,x:d.x,z:d.z,r:0}),v==="machine"){let C=0,L=0;l.machine={p:0,places:{},poser(N,B){if(this.places[N])return;let I=[-1.5,-.5,.5,1.5][N]*1.25;this.places[N]=1;let V=i.ajouter(B,0,0,0,1.15);this.suivre.push({j:V,a:I})},suivre:[],animer(N,B,I){let V=Math.atan2(B,I);for(let X of this.suivre)i.placer(X.j,Math.cos(V)*X.a+Math.sin(V)*2.4,.6,-Math.sin(V)*X.a+Math.cos(V)*2.4);this.p>0&&N-L>.12&&(L=N,C^=1,i.changer(M,"machine_"+C))}}}let E=Math.cos(d.rot),R=Math.sin(d.rot);for(let[C,L,N,B,I,V,X]of Eu[v]||[]){let W=new Ge(I),oe=[d.x+C*E+N*R,L+(d.y0||0),d.z-C*R+N*E];s.push({p:new F(...oe),r:B,c:new F(W.r,W.g,W.b).multiplyScalar(V*1.5)}),X&&(v==="lampe"||v==="meduse")&&a.push([d.x,(d.y0||0)+(v==="lampe"?3.5:2.8),d.z,X,I])}}for(let d of n.panneaux||[]){let v=i.ajouter("panneau",d.x,d.y0||0,d.z),b=new Ni(new di({map:Vd(Le(d.nom),"#7a4a35")}));b.scale.set(1.35,.3375,1),b.renderOrder=3,b.visible=!1,t.add(b),(l.fleches||=[]).push({i:v,t:b,q:d})}for(let d of n.cables||[])t.add(ma(d.a,d.b,"#e0402f"));let p=[];if(l.planter=(d,v,b,y,S=0,M={})=>{if(i.g.instanceCount>1480)return;let _=Math.floor((M.teinte??Math.random())*3),E=["arbre","corail"].includes(d)?d+_:d;p.push({i:i.ajouter(E,v,c(v,b),b,.001),n:E,e:y,t:me.uT.value+S})},e){let d=bn+.5,v=Math.ceil(2*Math.PI*d/(o?3.4:3.02));for(let b=0;b<v;b++){let y=b/v*6.2832;i.ajouter(o?"falaise":"cloture",Math.cos(y)*d,c(Math.cos(y)*d,Math.sin(y)*d),Math.sin(y)*d,1,-y-Math.PI/2)}}a.length&&t.add(us(a));let g=-1,x=0,m=o?Array.from({length:10},()=>i.ajouter("poisson",0,-9,0)):[];return Object.assign(l,{animer(d,v,b){me.uT.value=d,l.machine?.animer(d,v,b);for(let{i:y,t:S,q:M}of l.fleches||[]){let _=v-M.x,E=b-M.z,R=Math.hypot(_,E)||1;if(S.visible=R<Math.min(11,me.uVue.value*.8),R>25)continue;let C=(Math.cos(M.rot)*E+Math.sin(M.rot)*_)/R>=0?1:-1;i.placer(y,M.x,M.y0||0,M.z,C<0),S.position.set(M.x+_/R*.12+E/R*.2*C,2.02+(M.y0||0),M.z+E/R*.12-_/R*.2*C)}for(let y=p.length-1;y>=0;y--){let S=p[y],M=(d-S.t)/1.1;M<0||(i.changer(S.i,S.n,S.e*(M>=1?1:Math.max(.001,1-Math.pow(1-M,3)*Math.cos(M*9)))),M>=1&&p.splice(y,1))}if(!(Math.abs(d-g)<.12)){if(g=d,x++,m.forEach((y,S)=>{let M=S<5?0:1,_=d*.2*(M?-1:1)+M*2+S%5*.11,E=5.5+M*2;i.placer(y,v+Math.cos(_)*E,c(v,b)+1.7+M*.6+Math.sin(S*2.1)*.5,b+Math.sin(_)*E,!M)}),x%2)for(let y of r)Math.hypot(y.x-v,y.z-b)<24&&(y.r=(y.r+1)%y.n,i.changer(y.i,`${y.cle}_${y.r}`));for(let y of s)y.d=Math.hypot(y.p.x-v,y.p.z-b);s.sort((y,S)=>y.d-S.d);for(let y=0;y<8;y++){let S=s[y];if(!S){me.uLC.value[y].set(0,0,0);continue}me.uL.value[y].set(S.p.x,S.p.y,S.p.z,S.r),me.uLC.value[y].copy(S.c).multiplyScalar(Math.max(0,Math.min(1,((s[8]?.d??99)-S.d)/3)))}}},liberer(){t.traverse(d=>{d.geometry&&d.geometry!==da&&d.geometry.dispose()})}})}var Dg=new at({uniforms:va,vertexShader:"varying vec2 vU; varying vec3 vP; varying float vH; void main(){vU=uv;vH=1.;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:Gd});function Vd(n,e){let t=document.createElement("canvas");t.width=384,t.height=96;let i=t.getContext("2d");i.font="42px Bungee, sans-serif",i.textAlign="center";let r=Math.min(376,i.measureText(n).width+44);i.fillStyle="#fff",i.fillRect(192-r/2,8,r,76),i.fillStyle=e,i.fillRect(192-r/2+6,14,r-12,64),i.fillStyle="#16243b",i.fillRect(192-r/2+6,14,r-12,56),i.fillStyle="#fff",i.fillText(n,192,57,350);let s=new nr(t);return s.colorSpace=tn,s}var kr=class{constructor(e){this.g=new rt,this.K=new Du(e.length),e.forEach(t=>this.K.ajouter(t,0,0,0)),this.K.mesh.matrixAutoUpdate=!1,this.K.mesh.matrixWorldAutoUpdate=!1,this.g.add(this.K.mesh),this.w=new F}ou(){return this.K.mesh.matrixWorld.identity(),this.w.setFromMatrixPosition(this.g.matrixWorld)}angle(e){let t=Math.atan2(e.position.x-this.w.x,e.position.z-this.w.z)-this.g.rotation.y;return Math.atan2(Math.sin(t),Math.cos(t))}};function S1(n,e,t){let i=v1(n),r=new kr([`perso${i}_face_0`,"inst"+t]),{g:s,K:a}=r,o=new Ni(new di({map:Vd(e,n)}));o.scale.set(1.75,.4375,1),o.position.y=2.9,o.renderOrder=8,s.add(o);let l=s.userData={pas:0,cri:0,salut:0,i:t,etiq:o,porte:null,f:!1};return l.instrument=c=>{l.i=c},l.fantome=c=>{l.f=c,a.mesh.material=c?y1:Lg},l.porter=c=>{l.porte=c},l.animer=(c,f,h,u)=>{l.cri=Math.max(0,l.cri-c),l.salut=Math.max(0,l.salut-c),h&&(l.pas+=c*(h===2?7:h===3?2.6:4.5));let p=r.ou(),g=s.parent?.scale.x??1,x=r.angle(u),m=Math.abs(x)>.8&&Math.abs(x)<2.35,d=m?"cote":Math.abs(x)<=.8?"dos":"face",v=l.cri>0&&!l.porte?2:l.salut>0?Math.floor(f*6)%2?2:0:h?Math.floor(l.pas)%2:0,b=m?x>0:h&&Math.floor(l.pas/2)%2>0,y=l.f?.25+Math.sin(f*1.8)*.12:h?Math.floor(l.pas)%2*.07:Math.floor(f*3+i)%2*.015;a.changer(0,`perso${i}_${d}_${v}`,g),a.placer(0,p.x,p.y+y,p.z,b);let S=Math.atan2(u.position.x-p.x,u.position.z-p.z),M=!!l.porte,_=l.cri>0&&!M,E=M?m?b?-.45:.45:0:(d==="dos"?1:d==="face"?-1:b?-.35:.35)*.5,R=d==="dos"?-.04:.04,C=_?1.45+Math.sin(f*22)*.05:.5;a.changer(1,M?l.porte:"inst"+l.i,_?1.15*g:M?g:.85*g),a.placer(1,p.x+(Math.cos(S)*E+Math.sin(S)*R)*g,p.y+(y+C)*g,p.z+(-Math.sin(S)*E+Math.cos(S)*R)*g)},s}function T1(n){let e=n==="abysse"?"ctlb":"ctla",t=new kr([e+"_face_0"]),{g:i,K:r}=t,s=i.userData={pas:0,frappe:0};return Iu(i,s,1.7,.55,0),s.animer=(a,o,l,c)=>{s.pas+=a*(l?4:1.6),s.frappe=Math.max(0,s.frappe-a);let f=t.ou(),h=t.angle(c),u=Math.abs(h)>.8&&Math.abs(h)<2.35,p=u?"cote":Math.abs(h)<=.8?"dos":"face",g=s.frappe>0?1:Math.floor(s.pas)%2;r.changer(0,`${e}_${p}_${l||s.frappe>0?1:0}`),r.placer(0,f.x,f.y+g*.08,f.z,u?h>0:!1)},i}function E1(n){let e=new kr([n]),t=Math.random()*9,i=Id();return e.g.add(i),e.g.userData.animer=(r,s)=>{i.visible=!s;let a=e.ou();e.K.placer(0,a.x,a.y+(s?0:.1+Math.floor(r*4+t)%2*.06),a.z)},e.g}function w1(){let n=new kr(["banquet"]);return n.g.userData.animer=()=>{let e=n.ou();n.K.placer(0,e.x,e.y,e.z)},n.g}function A1(n,e){let t=new kr(["chaise"]),i=new Ni(new di({map:Vd(n,e)}));return i.scale.set(1.75,.4375,1),i.position.y=2.5,i.renderOrder=8,t.g.add(i),t.g.userData.animer=()=>{let r=t.ou();t.K.placer(0,r.x,r.y,r.z)},t.g}function C1(){let n=new kr(["bulle"]),e=Math.random()*9;return n.g.userData.animer=t=>{let i=n.ou();n.K.placer(0,i.x,i.y+.35+Math.sin(Math.floor(t*7)/7*1.6+e)*.15,i.z)},n.g}function R1(n,e){let t=new rt,i;return t.userData.tenir=r=>{if(r===i)return;i=r,t.children.forEach(l=>l.geometry.dispose()),t.clear();let s=Do[r],a=new qt(s.w,s.h),o=a.attributes.uv;for(let l=0;l<4;l++)o.setXY(l,s.r[0]+o.getX(l)*s.r[2],s.r[1]+(1-o.getY(l))*s.r[3]);t.add(new nt(a,Dg))},t.userData.tenir("inst"+e),t.scale.setScalar(.3),t}function P1(n,e){let t=document.createElement("canvas"),i=n[2]*e.width,r=n[3]*e.height,s=t.width=t.height=Math.ceil(Math.max(i,r));return t.getContext("2d").drawImage(e,n[0]*e.width,n[1]*e.height,i,r,(s-i)/2,(s-r)/2,i,r),t.toDataURL()}var I1=n=>/^m_/.test(n.t),Uo={m_rouage:[],m_phare:[],m_sifflet:[],m_chaudiere:[]},Cn={m_rouage:"le rouage",m_phare:"le phare",m_sifflet:"le sifflet",m_chaudiere:"la chaudi\xE8re",billet:"le billet",echelle:"l'\xE9chelle"},xt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Ng=(n,e)=>n+Math.random()*(e-n);var Ug=n=>n.le.replace(/^de la /,"la ").replace(/^du /,"le ").replace(/^des /,"les ").replace(/^de l'/,"l'"),No=6.2;var Fu=5,Fo=4,Fg=["Oh\xE9 ! Y'a quelqu'un ?","Je suis l\xE0 ! Par ici !","Ah, te voil\xE0 ! On reste ensemble ?","Attention, il arrive ! Chut !","J'ai trouv\xE9 une pi\xE8ce !","Attends, je t'aide !","\xC7a craque ! Vite !","Je tiens le levier ! Vas-y !","Je ne peux pas passer ! Attends-moi !","Je te ram\xE8ne !"];function Oo(n,e){let t=n.wagon.a,i=n.wagon.b;return[t[0]+(i[0]-t[0])*e,t[1]+(i[1]-t[1])*e,t[2]+(i[2]-t[2])*e]}function Og(n,e,t,i){let r=n.ponts[e],s=r.b[0]-r.a[0],a=r.b[2]-r.a[2],o=s*s+a*a,l=((t-r.a[0])*s+(i-r.a[2])*a)/o;return l<.08||l>.92?!1:Math.hypot(t-r.a[0]-s*l,i-r.a[2]-a*l)<1.5}var Ou=(n,e)=>n.ponts[e].vie>0&&n.ponts[e].bas;function L1(n,e,t,i){if(!n.vide(t,i))return!0;for(let r=0;r<n.ponts.length;r++)if(Ou(e,r)&&Og(n,r,t,i))return!0;for(let r of e.struct)if(r.m==="pont"){let s=r.b[0]-r.a[0],a=r.b[2]-r.a[2],o=s*s+a*a,l=((t-r.a[0])*s+(i-r.a[2])*a)/o;if(l>0&&l<1&&Math.hypot(t-r.a[0]-s*l,i-r.a[2]-a*l)<.7)return!0}return!1}function zu(n,e,t,i,r=[]){if(!e||t.mort)return null;let s=n.H(t.x,t.z),a=t.y??s,o=(d,v)=>xt(d,t)<v&&Math.abs((d.y??n.H(d.x,d.z))-a)<1.7,l=d=>Math.hypot(d[0]-t.x,d[2]-t.z),c=e.objets.find(d=>d.q===t.id),f=xt(t,n.centre)<No,h=e.wagon;if(h&&h.siege===t.id)return h.v===0?{a:"descendre",x:"Descendre du wagonnet"}:null;if(c){if(f&&c.t==="billet")return{a:"ranimer",o:c,x:`Ranimer ${c.nom}`,tenir:!0};if(f&&I1(c))return{a:"inserer",o:c,x:`Installer ${Cn[c.t]} dans la Souffleuse`};if(c.t==="echelle"){let d=ng(n.H,t);if(d)return{a:"echelle",o:c,q:d,x:d.x}}return n.vide(t.x,t.z)?null:{a:"lacher",o:c,x:`L\xE2cher ${c.t==="billet"?`le billet de ${c.nom}`:Cn[c.t]}`,faible:!0}}if(f&&i==="machine"&&e.faits.length===e.besoin.length)return{a:"demarrer",x:"D\xE9marrer la Souffleuse ensemble",tenir:!0};if(e.cloche&&!e.vote&&xt(t,n.cloche)<2.2)return e.clocheA>0?{a:"non",x:"La cloche se repose",faible:!0}:{a:"cloche",x:"Sonner la cloche : on vote",tenir:!0};let u=n.leviers.findIndex(d=>Math.hypot(d.x-t.x,d.z-t.z)<1.8);if(u>=0)return e.leviers[u].bloque?{a:"non",x:"Le levier est coinc\xE9",faible:!0}:t.tr?{a:"bloquer",l:u,x:"Coincer le levier en douce",tenir:!0}:{a:"levier",l:u,x:"Tenir le levier",tenir:!0};if(h){let d=h.u<.5?n.wagon.a:n.wagon.b,v=h.u<.5?n.wagon.b:n.wagon.a,b=h.v===0;if(b&&l(d)<2.8)return h.siege?{a:"pousser",x:"Pousser le wagonnet",tenir:!0}:{a:"monter",x:"Monter dans le wagonnet"};if(b&&!h.siege&&l(v)<2.8)return{a:"rappeler",x:"Tirer le wagonnet vers toi",tenir:!0}}let p=d=>r.find(v=>v.id===d.q),g=e.objets.find(d=>d.t==="echelle"&&d.q&&d.q!==t.id&&!d.aide&&p(d)&&xt(p(d),t)<3.4);if(g)return{a:"aider",o:g,x:"Porter l'autre bout"};if(t.tr){let d=n.ponts.findIndex((v,b)=>e.ponts[b].vie>1&&v.type!=="levis"&&[v.a,v.b].some(y=>l(y)<2));if(d>=0)return{a:"scier",i:d,x:"Scier le pont en douce",tenir:!0}}let x=e.objets.filter(d=>!d.q&&o(d,d.t==="echelle"?3:2.4)).sort((d,v)=>xt(d,t)-xt(v,t))[0],m=!x&&e.struct.find(d=>[d.a,d.b].some(v=>l(v)<1.7&&Math.abs(v[1]-a)<1.2));return m?{a:"demonter",s:m,x:"Reprendre l'\xE9chelle",faible:!0}:x?{a:"prendre",o:x,x:`Prendre ${x.t==="billet"?`le billet de ${x.nom}`:Cn[x.t]}`}:null}var Uu=class{constructor({p:e,joueurs:t,opts:i,diffuser:r,prive:s,finir:a}){Object.assign(this,{p:e,joueurs:t,opts:i,diffuser:r,prive:s,finir:a});let o=Nr(e.graine^20973),l=this.humains();this.s=0,this.n=1;let c=i.mode==="machine"?Object.keys(Uo).slice(0,i.court?3:4):[],f=[],h=(g,x,m,d)=>f.push({i:this.n++,t:g,x:+x.toFixed(2),z:+m.toFixed(2),q:null,...d?{ou:d}:{}}),u=(g,x,m)=>{for(let d=0;d<120;d++){let v=o()*6.28,b=x+o()*(m-x)+d*.03,y=g.x+Math.cos(v)*b,S=g.z+Math.sin(v)*b;if(Mi(e,y,S,.6)&&!e.zone(y,S))return[y,S]}return[g.x+x,g.z]};e.quartiers.slice().sort(()=>o()-.5).slice(0,c.length).forEach((g,x)=>{let m=e.plateaux.find(d=>d.q===g.k&&d.piece);m?h(c[x],m.x+(o()-.5),m.z+(o()-.5),"falaise"):h(c[x],...u(g.loin,g.loin.r+2,g.loin.r+5))});for(let g of e.quartiers)h("echelle",...u(g.pres,g.pres.r+3,g.pres.r+9));for(let g=0;g<2;g++)h("echelle",...u(e.centre,9,15));this.S={objets:f,struct:[],etabli:[],faits:[],reveils:[],besoin:c,bocaux:[],bulles:[],ponts:e.ponts.map(g=>({vie:g.type==="fragile"?Fu:99,bas:g.type!=="levis"})),leviers:e.leviers.map(()=>({bloque:0})),wagon:e.wagon?{u:0,v:0,siege:null}:null,vote:null,cloche:!1,clocheA:0},this.trav={e:0,m:0},this.envoi={},this.basJusqua=e.ponts.map(()=>0),this.surP=e.ponts.map(()=>new Set),this.pousse=0,this.wagBruit=0;let p=[{x:0,z:0},...e.reperes.slice(1).map(g=>({x:g.x,z:g.z})),...e.ponts.flatMap(g=>[g.a,g.b].map(x=>({x:x[0],z:x[2]})))];if(e.wagon&&p.push(...[e.wagon.a,e.wagon.b].map(g=>({x:g[0],z:g[2]}))),this.nds=p,this.nPont=1+e.reperes.length-1,this.lien=p.map((g,x)=>p.map((m,d)=>d!==x&&xt(g,m)<80&&this.libreSeg(g,m,!0))),this.cs=[],i.controleur){let g=l.length>=3?3:2,x=p.slice(1).sort((m,d)=>Math.min(...t.map(v=>xt(v,d)))-Math.min(...t.map(v=>xt(v,m))));for(let m=0;m<g;m++){let d=x[m*2%x.length],[v,b]=this.libre(d.x,d.z,2);this.cs.push({k:m,x:v,z:b,cap:0,e:3,t:0,dort:35+m*30,chemin:[],cible:null})}}i.traitre&&l.length>=3&&(this.traitre=l[Math.floor(Math.random()*l.length)],s(this.traitre.id,{t:"role"}),this.S.cloche=!0);for(let g of this.joueurs.filter(x=>x.bot))Object.assign(g,{px:g.x,pz:g.z,proch:Ng(4,12),dit:0});this.publier()}get c(){return this.cs[0]}humains(){return this.joueurs.filter(e=>!e.bot&&!e.bernard&&!e.parti)}vivants(){return this.humains().filter(e=>!e.mort)}libre(e,t,i){for(let r=0;r<80;r++){let s=Math.random()*6.28,a=i+r*.08,o=e+Math.cos(s)*a,l=t+Math.sin(s)*a;if(Mi(this.p,o,l,.8))return[o,l]}return[e,t+i]}marche(e,t){return L1(this.p,this.S,e,t)}libreSeg(e,t,i){let r=xt(e,t),s=Math.ceil(r/1.2);for(let a=1;a<s;a++){let o=e.x+(t.x-e.x)*a/s,l=e.z+(t.z-e.z)*a/s;if(i?this.p.vide(o,l):!this.marche(o,l))return!1}return!0}chemin(e,t){if(this.libreSeg(e,t))return[t];let i=this.nds.length,r=Array(i).fill(1e9),s=Array(i).fill(-1),a=Array(i).fill(!1),o=h=>{let u=[];for(let g=0;g<i;g++)this.lien[h][g]&&u.push(g);let p=h-this.nPont;if(p>=0&&p<this.p.ponts.length*2){let g=p>>1;Ou(this.S,g)&&u.push(this.nPont+(p^1))}return u};for(let h=0;h<i;h++)xt(e,this.nds[h])<60&&this.libreSeg(e,this.nds[h])&&(r[h]=xt(e,this.nds[h]));for(;;){let h=-1;for(let u=0;u<i;u++)!a[u]&&r[u]<1e9&&(h<0||r[u]<r[h])&&(h=u);if(h<0)break;a[h]=!0;for(let u of o(h)){let p=r[h]+xt(this.nds[h],this.nds[u]);p<r[u]&&(r[u]=p,s[u]=h)}}let l=-1,c=1e9;for(let h=0;h<i;h++)if(r[h]<1e9&&xt(this.nds[h],t)<60&&this.libreSeg(this.nds[h],t)){let u=r[h]+xt(this.nds[h],t);u<c&&(c=u,l=h)}if(l<0)return null;let f=[t];for(let h=l;h>=0;h=s[h])f.unshift({x:this.nds[h].x,z:this.nds[h].z});return f}publier(){let{objets:e,struct:t,faits:i,besoin:r,ponts:s,leviers:a,wagon:o,vote:l,cloche:c,clocheA:f}=this.S;this.diffuser({t:"objets",S:{objets:e,struct:t,faits:i,besoin:r,ponts:s,leviers:a,wagon:o,vote:l,cloche:c,clocheA:f,etabli:[],reveils:[],bocaux:[],bulles:[]}})}dire(e,t){this.s<(e.dit||0)||(e.dit=this.s+6,this.diffuser({t:"dit",id:e.id,k:t}))}bruit(e,t,i,r){if(r){if((r.silence||0)>this.s)return;r.bruyant=this.s}for(let s of this.cs){if(s.e===3)continue;let a=Math.hypot(e-s.x,t-s.z);if(!(a>i)){if(s.e===2){(!s.cible||a<xt(s,s.cible))&&(s.cible={x:e,z:t},s.chemin=this.chemin(s,s.cible)??[]);continue}if(s.e===1&&s.cible){s.e=2,s.cible={x:e,z:t},s.chemin=this.chemin(s,s.cible)??[];continue}s.e=1,s.t=this.s+2.2,s.cible={x:e,z:t},s.chemin=[]}}}chute(e,t,i){e.mort||this.s<(e.graceC||0)||(e.sur=Number.isFinite(t)&&Number.isFinite(i)&&!this.p.vide(t,i)?[t,i]:this.libre(e.x,e.z,3),e.graceC=this.s+1.5,e.x=e.sur[0],e.z=e.sur[1],e.y=this.p.H(e.x,e.z),e===this.traitre?(e.grace=this.s+5,this.diffuser({t:"repeche",id:e.id,x:e.x,z:e.z})):this.tuer(e,!0))}bond(e){e.mort||this.bruit(e.x,e.z,8,e)}cri(e){e.mort||this.bruit(e.x,e.z,26,e)}voter(e,t){let i=this.S.vote;!i||e.mort||(i.votes[e.id]=t,this.publier())}lacheAide(e){for(let t of this.S.objets)t.aide===e.id&&(t.aide=null);this.publier()}agir(e,t){if(!t){e.tient=null;return}let i=this.S,r=zu(this.p,i,{...e,tr:e===this.traitre},this.opts.mode,this.joueurs);if(!r)return;let s=r.o;r.a==="prendre"&&(s.q=e.id,e.porte=s.t,this.diffuser({t:"geste",id:e.id,g:"prendre",o:s.t})),r.a==="lacher"&&this.poser(e),r.a==="echelle"&&(i.objets=i.objets.filter(a=>a!==s),e.porte=null,i.struct.push({i:this.n++,m:r.q.m,a:r.q.a.map(a=>+a.toFixed(2)),b:r.q.b.map(a=>+a.toFixed(2))}),this.diffuser({t:"geste",id:e.id,g:"pose",o:"echelle"}),this.bruit(e.x,e.z,10,e)),r.a==="demonter"&&(i.struct=i.struct.filter(a=>a!==r.s),i.objets.push({i:this.n++,t:"echelle",x:e.x,z:e.z,q:e.id}),e.porte="echelle",this.diffuser({t:"geste",id:e.id,g:"prendre",o:"echelle"})),r.a==="inserer"&&(i.objets=i.objets.filter(a=>a!==s),i.faits.push(s.t),e.porte=null,e.rapport=(e.rapport||0)+1,this.diffuser({t:"geste",id:e.id,g:"inserer",o:s.t})),r.a==="aider"&&(s.aide=e.id,this.diffuser({t:"geste",id:e.id,g:"aide",o:s.q})),r.a==="monter"&&i.wagon&&(i.wagon.siege=e.id),r.a==="descendre"&&i.wagon&&(i.wagon.siege=null),(r.a==="levier"||r.a==="bloquer")&&(e.tient="l"+r.l,e.lev=0),r.a==="scier"&&(e.tient="s"+r.i,e.lev=0),r.a==="ranimer"&&(e.tient="e"),r.a==="demarrer"&&(e.tient="m"),r.a==="pousser"&&(e.tient="p"),r.a==="rappeler"&&(e.tient="r"),r.a==="cloche"&&(e.tient="c",e.lev=0),this.publier()}poser(e){let t=this.S.objets.find(i=>i.q===e.id);if(e.porte=null,t&&(t.q=null,t.aide=null,delete t.ou,t.x=+(e.x-Math.sin(e.cap||0)*.9).toFixed(2),t.z=+(e.z-Math.cos(e.cap||0)*.9).toFixed(2),(!Mi(this.p,t.x,t.z,.2)||Math.abs(this.p.H(t.x,t.z)-this.p.H(e.x,e.z))>.8||this.p.vide(t.x,t.z))&&([t.x,t.z]=[+e.x.toFixed(2),+e.z.toFixed(2)]),this.p.vide(t.x,t.z))){let[i,r]=e.sur??this.libre(e.x,e.z,2);t.x=+i.toFixed(2),t.z=+r.toFixed(2)}for(let i of this.S.objets)i.aide===e.id&&(i.aide=null)}parti(e){this.poser(e),this.S.objets=this.S.objets.filter(t=>!(t.t==="billet"&&t.de===e.id)),this.S.wagon?.siege===e.id&&(this.S.wagon.siege=null),this.publier()}tuer(e,t,i){if(this.poser(e),e.mort=!0,e.tient=null,e.morts=(e.morts||0)+1,this.S.wagon?.siege===e.id&&(this.S.wagon.siege=null),!i){let[r,s]=this.p.vide(e.x,e.z)?e.sur??this.libre(e.x,e.z,2):[e.x,e.z];this.S.objets.push({i:this.n++,t:"billet",x:+r.toFixed(2),z:+s.toFixed(2),q:null,de:e.id,nom:e.nom})}this.diffuser({t:"mort",id:e.id,chute:!!t}),this.publier()}bocal(){}ouvrirLeMien(){}faux(e){if(e!==this.traitre||e.mort||this.s<(e.faux||0))return;e.faux=this.s+6;let t=this.vivants().filter(r=>r!==e),i=t[Math.floor(Math.random()*t.length)];i&&(this.diffuser({t:"cri",id:i.id,de:[+e.x.toFixed(1),+e.z.toFixed(1)]}),this.bruit(e.x,e.z,34))}ranimer(e,t){e.mort=!1,e.grace=this.s+8;let[i,r]=this.libre(0,0,5);e.x=i,e.z=r,this.diffuser({t:"ranime",id:e.id,par:t.id,x:i,z:r})}tic(e){this.s+=e;let t=this.s,i=this.S,r=this.p,s=this.humains(),a=this.vivants(),o=a.filter(M=>M!==this.traitre),l=this.joueurs.filter(M=>M.bot),c=[...a,...l],f=!1;for(let M of a)M.bouge===2?this.bruit(M.x,M.z,10,M):M.bouge===1&&this.bruit(M.x,M.z,3,M),M.parle&&this.bruit(M.x,M.z,8,M);let h=c.filter(M=>M.tient==="e"&&xt(M,r.centre)<No),u=h.map(M=>i.objets.find(_=>_.q===M.id&&_.t==="billet")).find(Boolean);if(u){if(this.trav.e+=e/3,this.trav.e>=1){this.trav.e=0;let M=this.joueurs.find(E=>E.id===u.de),_=this.joueurs.find(E=>E.id===u.q);i.objets=i.objets.filter(E=>E!==u),_&&(_.porte=null,_.tient=null),M&&this.ranimer(M,_),f=!0}}else this.trav.e=Math.max(0,this.trav.e-e*.4);let p=a.filter(M=>M.tient==="m"&&xt(M,r.centre)<No),g=l.filter(M=>M.tient==="m"),x=Math.max(1,a.length-(this.traitre?1:0)),m=p.length>=x&&p.length+g.length>=Math.min(2,a.length+l.length);if(p.length&&m){if(this.trav.m+=e/5,t>(this.proch??0)&&(this.proch=t+.8,this.diffuser({t:"coup",m:1}),this.bruit(0,0,30)),this.trav.m>=1)return this.finir({})}else this.trav.m=Math.max(0,this.trav.m-e*.3);let d=M=>c.some(_=>_.tient==="l"+M&&Math.hypot(r.leviers[M].x-_.x,r.leviers[M].z-_.z)<2.2);r.ponts.forEach((M,_)=>{if(M.type!=="levis")return;let E=r.leviers.map((L,N)=>[L,N]).filter(([L])=>L.pont===_);[0,1].some(L=>{let N=E.filter(([B])=>B.cote===L);return N.length===2&&N.every(([,B])=>d(B)&&!i.leviers[B].bloque)})&&(this.basJusqua[_]=t+22);let C=t<this.basJusqua[_];C!==i.ponts[_].bas&&(i.ponts[_].bas=C,this.diffuser({t:"levis",i:_,bas:C}),f=!0)});for(let M of c){if(!M.tient||!"lsc".includes(M.tient[0]))continue;M.lev=(M.lev||0)+e;let _=+M.tient.slice(1);M.tient[0]==="l"&&M===this.traitre&&M.lev>3&&!i.leviers[_].bloque&&(i.leviers[_].bloque=t+45,M.tient=null,f=!0),M.tient[0]==="s"&&M.lev>3&&M===this.traitre&&(i.ponts[_].vie=1,i.ponts[_].scie=!0,M.tient=null,f=!0),M.tient==="c"&&M.lev>1&&!i.vote&&(i.vote={fin:+(t+25).toFixed(1),votes:{},par:M.id},M.tient=null,this.diffuser({t:"vote",par:M.nom}),f=!0)}i.leviers.forEach(M=>{M.bloque&&t>M.bloque&&(M.bloque=0,f=!0)}),i.clocheA>0&&(i.clocheA=Math.max(0,i.clocheA-e),i.clocheA||(f=!0)),i.vote&&(t>i.vote.fin||a.every(M=>M.id in i.vote.votes))&&(this.depouiller(),f=!0);let v=[...c.map(M=>({id:M.id,x:M.x,z:M.z,poids:1})),...this.cs.map(M=>({id:"c"+M.k,x:M.x,z:M.z,poids:2}))];r.ponts.forEach((M,_)=>{let E=i.ponts[_];if(E.vie<=0||!E.bas)return;let R=new Set;for(let C of v)Og(r,_,C.x,C.z)&&(R.add(C.id),!this.surP[_].has(C.id)&&M.type==="fragile"&&(E.vie-=C.poids,f=!0,E.vie===1&&this.diffuser({t:"craque",i:_}),E.vie<=0&&(E.vie=0,this.diffuser({t:"casse",i:_}))));this.surP[_]=R});let b=i.wagon;if(b){let M=Math.hypot(r.wagon.b[0]-r.wagon.a[0],r.wagon.b[2]-r.wagon.a[2]),_=b.u<.5?r.wagon.a:r.wagon.b,E=b.u<.5?r.wagon.b:r.wagon.a,R=(C,L)=>Math.hypot(C.x-L[0],C.z-L[2])<3;if(b.v===0){let C=c.filter(N=>N.tient==="p"&&R(N,_)&&N.id!==b.siege);b.siege&&C.length?(this.pousse+=e,this.pousse>1.1&&(b.v=(b.u<.5?1:-1)*6,this.pousse=0,C.forEach(N=>{N.tient=null}),this.diffuser({t:"wagon",d:1}),f=!0)):this.pousse=0;let L=!b.siege&&c.find(N=>N.tient==="r"&&R(N,E));L&&(b.u+=(b.u<.5?1:-1)*2.2/M*e,b.u=Math.max(0,Math.min(1,b.u)),this.wagEnvoi(),(b.u<=.001||b.u>=.999)&&(b.u=Math.round(b.u),L.tient=null,f=!0))}else{if(b.u+=b.v/M*e,this.wagEnvoi(),t>this.wagBruit){this.wagBruit=t+1;let[C,,L]=D1(r,b.u);this.bruit(C,L,32)}(b.u<=0||b.u>=1)&&(b.u=b.u<=0?0:1,b.v=0,this.diffuser({t:"wagon",d:0}),f=!0)}}this.botsTic(e,a,l);for(let M of this.cs)this.rode(M,e,o);let y=[Math.round(this.trav.e*40)/40,Math.round(this.trav.m*40)/40,p.length+g.length,Math.max(x,Math.min(2,a.length+l.length))],S=y.join();if(S!==this.envoi.t&&(this.envoi.t=S,this.diffuser({t:"travail",v:y})),f&&this.publier(),s.length&&!l.length&&!this.humains().some(M=>!M.mort&&M!==this.traitre))return this.finir({perdu:!0})}wagEnvoi(){if(this.s<(this.wagE||0))return;this.wagE=this.s+.09;let e=this.S.wagon;this.diffuser({t:"wag",u:+e.u.toFixed(4),v:e.v,siege:e.siege})}depouiller(){let e=this.S,t=e.vote,i={};for(let c of Object.values(t.votes))c&&c!=="personne"&&(i[c]=(i[c]||0)+1);let r=Object.keys(t.votes).length,[s,a]=Object.entries(i).sort((c,f)=>f[1]-c[1])[0]??[];if(e.vote=null,e.clocheA=90,!s||a*2<=r)return this.diffuser({t:"verdict",id:null});let o=this.joueurs.find(c=>c.id===s);if(!o)return;let l=o===this.traitre;if(this.tuer(o,!1,!0),o.exclu=!0,!l&&e.faits.length){let c=e.faits.pop(),f=this.p.quartiers[Math.floor(Math.random()*4)],h=this.p.plateaux.find(u=>u.q===f.k&&u.piece)??f.loin;e.objets.push({i:this.n++,t:c,x:+h.x.toFixed(2),z:+h.z.toFixed(2),q:null,ou:"falaise"})}this.diffuser({t:"verdict",id:s,traitre:l}),l&&(this.traitre=null,e.cloche=!1)}botsTic(e,t,i){let r=this.s,s=this.S,a=this.p;for(let o of i){let l=null,c=4.2;if(o.tient=o.tient==="m"||o.tient==="e"?o.tient:null,!o.suit){let h=t.find(u=>xt(u,o)<Fo);h?(o.suit=h.id,this.dire(o,2)):r>o.proch&&(o.proch=r+Ng(15,24),this.diffuser({t:"cri",id:o.id}),this.dire(o,Math.random()<.5?0:1))}let f=o.suit&&this.joueurs.find(h=>h.id===o.suit);if(f&&!f.parti){let h=s.objets.find(m=>m.t==="billet"&&(m.q===o.id||!m.q&&m.de===f.id)),u=s.objets.find(m=>m.q===o.id),p=f.tient?.[0]==="l"&&a.leviers[+f.tient.slice(1)],g=s.wagon,x=s.objets.find(m=>m.t==="echelle"&&m.q===f.id);if(h)h.q!==o.id?(l=h,xt(o,h)<1.5&&(h.q=o.id,this.dire(o,9),this.publier())):(l={x:0,z:0},xt(o,a.centre)<No-1&&(o.tient="e")),c=5.5;else if(u&&u.t!=="billet")this.poser(o),this.publier();else if(p){let m=+f.tient.slice(1),d=a.leviers.findIndex((v,b)=>b!==m&&v.pont===p.pont&&v.cote===p.cote);d>=0&&(l=a.leviers[d],Math.hypot(l.x-o.x,l.z-o.z)<1.4&&(o.tient="l"+d,this.dire(o,7)))}else if(g&&g.siege===f.id&&g.v===0){let m=g.u<.5?a.wagon.a:a.wagon.b,d=a.wagon.n,v=g.u<.5?-1:1;l={x:m[0]+d[0]*v*1.4,z:m[2]+d[1]*v*1.4},xt(o,l)<1.2&&(o.tient="p",this.dire(o,5))}else if(x&&!x.aide)x.aide=o.id,this.dire(o,5),this.publier();else if(x&&x.aide===o.id)l={x:f.x+Math.sin(f.cap||0)*3.4,z:f.z+Math.cos(f.cap||0)*3.4},c=7;else{let m=xt(o,f);m>2.2+o.i%3*.3&&(l={x:f.x,z:f.z}),c=m>9?6:4.2,f.tient==="m"&&xt(o,a.centre)<No+2&&(o.tient="m")}this.cs.some(m=>m.e===2&&xt(m,o)<22)&&this.dire(o,3)}if(l&&xt(l,o)>.4){(!o.ch||r>o.chA||xt(o.chBut,l)>3)&&(o.chA=r+1.5,o.chBut={x:l.x,z:l.z},o.ch=this.chemin({x:o.px,z:o.pz},l),!o.ch&&f&&xt(o,f)>6&&this.dire(o,8));let h=o.ch?.[0];if(h){let u=h.x-o.px,p=h.z-o.pz,g=Math.hypot(u,p);if(g<.6)o.ch.shift();else{let x=Math.min(g,c*e);o.px+=u/g*x,o.pz+=p/g*x,o.tcap=Math.atan2(-u,-p)}o.bouge=2}else o.bouge=0}else o.bouge=0;if(o.tx=o.px,o.tz=o.pz,this.p.vide(o.px,o.pz)&&!this.marche(o.px,o.pz)){let[h,u]=this.libre(o.px,o.pz,1);o.px=h,o.pz=u}}}rode(e,t,i){let r=this.s;if(e.e===3){e.dort-=t,e.dort<=0&&(e.e=0,e.chemin=[]);return}if(e.e===1&&(r>e.t?e.cible?(e.e=2,e.chemin=this.chemin(e,e.cible)??[],e.chemin.length||(e.e=0,e.cible=null)):e.e=0:e.cap+=Math.sin(r*1.7)*t*1.2),e.e===0&&!e.chemin.length){let a=this.nds.slice(this.nPont).concat(this.nds.slice(1,this.nPont)),o=a[Math.floor(Math.random()*a.length)];e.chemin=this.chemin(e,o)??[]}if(e.e===2&&!e.chemin.length&&(e.e=1,e.t=r+3,e.cible=null),e.e!==1&&e.chemin.length){let a=e.chemin[0],o=e.e===2?3.3:1.5,l=a.x-e.x,c=a.z-e.z,f=Math.hypot(l,c)||1,h=l/f,u=c/f;if(f<.7)e.chemin.shift();else{for(let d of this.p.obstacles){let v=e.x-d.x,b=e.z-d.z,y=Math.hypot(v,b)||1,S=d.r+.6;if(y<S+.5&&h*v+u*b<0){let M=e.contourne===d?e.sens:e.sens=-b*h+v*u>=0?1:-1;e.contourne=d,h=-b/y*M+v/y*.15,u=v/y*M+b/y*.15}}let p=e.x+h*o*t,g=e.z+u*o*t;this.marche(p,g)?(e.x=p,e.z=g):e.chemin=this.chemin(e,e.chemin.at(-1))??[];for(let d of this.p.obstacles){let v=e.x-d.x,b=e.z-d.z,y=Math.hypot(v,b)||1,S=d.r+.5;y<S&&(e.x=d.x+v/y*S,e.z=d.z+b/y*S)}let m=(Math.atan2(-h,-u)-e.cap)%6.2832;m>Math.PI&&(m-=6.2832),m<-Math.PI&&(m+=6.2832),e.cap+=m*Math.min(1,t*5)}}let s=i.find(a=>xt(a,e)<1.15&&Math.abs((a.y??this.p.H(a.x,a.z))-this.p.H(e.x,e.z))<2&&(a.grace||0)<r);s&&(this.tuer(s),e.e=1,e.t=r+4,e.cible=null,e.chemin=[])}},D1=Oo;var Y=n=>document.querySelector(n),Ln=n=>[...document.querySelectorAll(n)],Vr=new URLSearchParams(location.search),Ai=["#e4472f","#2e6fd0","#f0b429","#2c9a68","#9450b8","#ee7fa8"],Zg={brouillard:10,puree:6,noir:5},ep=6,Dt={lire(n,e){try{return localStorage.getItem("tesou_"+n)??e}catch{return e}},ecrire(n,e){try{localStorage.setItem("tesou_"+n,e)}catch{}}},st=n=>String(n).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),fs=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`,an=matchMedia("(pointer: coarse)").matches,gs=Vr.get("decor")||Dt.lire("decor",an?"papier":"blender"),Mt=gs==="papier"?Wd:Lo;document.body.classList.toggle("tactile",an);document.body.dataset.decor=gs;var Zt,Gt=!1,ai="",Ue="",qn=null,vs=new Map,dt=[],We={mode:"machine",monde:"foire",vue:"brouillard",controleur:!0,variante:"aucune",voleur:!1,traitre:!1,merle:!1,aide:!1},O=null,_a={},xa=null,T={x:0,z:0,cap:0,tang:0,course:!1,discret:!1,bouge:!1,mort:!1,traitre:!1,porte:null,bocaux:1,y:0,vy:0,rail:null,ressort:0,sur:null,tombe:!1,grapA:0},Hu=-9e9,zg=0,ko=+Dt.lire("sens",1),Kg="tesou-v8-";function jg(n){let e=Vr.get("serveur"),t=e?{host:e.split(":")[0],port:+e.split(":")[1],path:"/",secure:!1}:{};return n?new bo(n,t):new bo(t)}var Qg=n=>new Promise((e,t)=>{n.once("open",e),n.once("error",t)});function tp(n){for(let e of vs.values())e.open&&e.send(n)}function Xn(n){tp(n),qu(n)}function Vt(n){Gt?tv(Ue,n):qn?.open&&qn.send(n)}async function N1(){for(let n=0;n<4;n++){ai=Array.from({length:4},()=>"ABCDEFGHJKLMNPRSTUVWXYZ"[Math.floor(Math.random()*23)]).join(""),Zt=jg(Kg+ai);try{Ue=await Qg(Zt);break}catch(e){if(Zt.destroy(),e.type!=="unavailable-id"||n===3)throw e}}Gt=!0,ev(),Zt.on("connection",n=>{let e=()=>{if(!vs.delete(n.peer))return;let t=dt.find(i=>i.id===n.peer);if(dt=dt.filter(i=>i.id!==n.peer),delete _a[n.peer],O){let i=O.joueurs.find(r=>r.id===n.peer);i&&(Xn({t:"parti",id:n.peer}),O?.regles?.parti(i))}else t&&Xn({t:"avis",x:`${t.nom} est parti`});Wi()};n.vu=performance.now()+15e3,n.fin=e,n.on("data",t=>{n.vu=performance.now(),tv(n.peer,t)}),n.on("close",e),n.on("error",e),n.on("open",()=>{dt.length>=ep?(n.send({t:"plein"}),setTimeout(()=>n.close(),300)):vs.set(n.peer,n)})}),np(Ue,gp()),Wi()}async function U1(n){ai=n.toUpperCase(),Zt=jg(),Ue=await Qg(Zt),Gt=!1,ev(),await new Promise((e,t)=>{qn=Zt.connect(Kg+ai,{reliable:!0});let i=setTimeout(()=>t(new Error("delai")),25e3);qn.on("open",()=>{clearTimeout(i),qn.send({t:"salut",nom:gp()}),e()}),qn.on("data",qu),qn.on("close",()=>{qn&&(xp(),_s("L'h\xF4te est parti, la partie s'arr\xEAte."))}),Zt.on("error",r=>{clearTimeout(i),t(r)})})}function ev(){Zt.on("call",n=>{n.answer(),n.on("stream",e=>B1(n.peer,e)),n.on("close",()=>rp(n.peer))}),Zt.on("disconnected",()=>{Zt.destroyed||setTimeout(()=>{try{Zt.reconnect()}catch{}},1500)}),Zt.on("error",n=>console.warn("r\xE9seau",n.type))}var ya=(n,e)=>Array.from({length:6},(t,i)=>i).find(t=>!e.some(i=>i[n]===t));function np(n,e){dt.some(t=>t.id===n)||dt.push({id:n,nom:String(e).slice(0,14)||"Anonyme",c:ya("c",dt),i:ya("i",dt),pret:!1,micro:!1,tel:!1})}function Wi(){Xn({t:"salon",salon:dt,opts:We,enJeu:O&&!O.finie?{s:(performance.now()-O.debut)/1e3,n:O.joueurs.length}:null})}function tv(n,e){let t=dt.find(s=>s.id===n);if(e.t==="salut"&&(np(n,e.nom),Xn({t:"avis",x:`${dt.at(-1).nom} est arriv\xE9`}),Wi()),e.t==="pong"){_a[n]=Math.max(1,Math.round(performance.now()-e.n));return}if(e.t==="instr"&&t){let s=dt.find(a=>a.i===e.i);s&&s!==t&&(s.i=t.i),t.i=e.i,Wi()}if(e.t==="etatJ"&&t){for(let s of["pret","micro","tel"])s in e&&(t[s]=!!e[s]);Wi()}if(!O||O.finie)return;let i=O.joueurs.find(s=>s.id===n);if(!i)return;e.t==="p"&&n!==Ue&&Object.assign(i,{tx:+e.x,tz:+e.z,tcap:+e.c,bouge:e.b,parle:!!e.v,y:+e.y||0,bas:!!e.d}),e.t==="bond"&&O.regles.bond(i),e.t==="chute"&&O.regles.chute(i,+e.x,+e.z),e.t==="voter"&&O.regles.voter(i,String(e.c)),e.t==="lacheAide"&&O.regles.lacheAide(i);let r=O.regles;if(e.t==="agir"&&r.agir(i,!!e.d),e.t==="faux"&&r.faux(i),e.t==="ouvrir"&&r.ouvrirLeMien(i),e.t==="bocal"&&r.bocal(i,typeof e.s=="string"&&e.s.length<8e4?e.s:null),e.t==="voix"&&We.voleur&&typeof e.s=="string"&&e.s.length<6e4&&(r.voix.push({id:n,s:e.s}),r.voix.length>18&&r.voix.shift()),e.t==="mot"&&Xn({t:"mot",id:n,k:e.k|0,l:e.l}),e.t==="cri"){Xn({t:"cri",id:n});let s=performance.now();if(i.mort)return;r.cri(i,Wu(Vu(O)).find(o=>o.includes(i))?.length??1);let a=O.joueurs.filter(o=>o.bot&&!o.suit&&s-(o.rep||-9e9)>3e3).sort((o,l)=>Math.hypot(o.x-i.x,o.z-i.z)-Math.hypot(l.x-i.x,l.z-i.z))[0];if(a&&(a.rep=s,setTimeout(()=>{O&&!a.suit&&(Xn({t:"cri",id:a.id}),O.regles?.dire(a,1))},1100+Math.random()*900)),We.merle&&Math.random()<.4){let o=Math.random()*6.28,l=14+Math.random()*14;setTimeout(()=>O&&Xn({t:"merle",i:i.i,x:i.x+Math.cos(o)*l,z:i.z+Math.sin(o)*l}),2200+Math.random()*2500)}}}function nv(){let n=dt.map(t=>({...t}));n.length===1&&["Gis\xE8le","Momo","P\xE9pito"].forEach((t,i)=>n.push({id:"bot"+i,nom:t,c:ya("c",n),i:ya("i",n),bot:!0}));let e={...We};e.variante==="hasard"&&(e.variante=["aucune","oreilles","bernard","retard"][Math.floor(Math.random()*4)]),e.variante==="bernard"&&(n.length>=ep?e.variante="retard":n.splice(1+Math.floor(Math.random()*n.length),0,{id:"b"+Math.random().toString(36).slice(2,9),nom:"Bernard",c:ya("c",n),i:ya("i",n),bernard:!0})),dt.forEach(t=>{t.pret=!1}),Xn({t:"go",graine:+Vr.get("graine")||Math.floor(Math.random()*1e9),joueurs:n,opts:e,variante:We.variante})}var F1=0;function O1(){if(!O||O.finie)return;if(!Gt){Vt({t:"p",x:+T.x.toFixed(2),z:+T.z.toFixed(2),c:+T.cap.toFixed(2),b:rv(),v:jd(),y:+T.y.toFixed(2),d:T.discret&&!T.mort?1:0});return}let n=O,e=n.regles,t=n.joueurs.filter(l=>!l.parti),i=Vu(n),r=(performance.now()-n.debut)/1e3,s=n.joueurs.find(l=>l.id===Ue);if(s.parle=jd(),e.tic(Math.min(.25,(performance.now()-(n.avant??performance.now()-80))/1e3)),n.avant=performance.now(),O!==n)return;let a=e.c,o=e.cs.map(l=>[+l.x.toFixed(2),+l.z.toFixed(2),+l.cap.toFixed(2),l.e]);tp({t:"etat",e:t.map(l=>[n.joueurs.indexOf(l),+l.x.toFixed(2),+l.z.toFixed(2),+l.cap.toFixed(2),l.bouge|0,+(l.y||0).toFixed(2),l.bas?1:0]),cs:o}),o.forEach((l,c)=>{cp(c).but=l}),++F1%5===0&&(t.forEach(l=>!l.bernard&&n.traces[n.joueurs.indexOf(l)].push([+r.toFixed(1),+l.x.toFixed(1),+l.z.toFixed(1)])),a&&n.traceC.push([+r.toFixed(1),+a.x.toFixed(1),+a.z.toFixed(1)]));for(let l=0;l<i.length;l++)for(let c=l+1;c<i.length;c++){let f=i[l],h=i[c],u=Math.hypot(f.x-h.x,f.z-h.z),p=f.id+"|"+h.id;if(u<Fo&&!n.contacts.has(p)){n.contacts.add(p);for(let g of[f,h])g.trouveA??=r;Xn({t:"contact",a:f.id,b:h.id})}if(!n.contacts.has(p)){let g=n.rates[p]||={d:1e9};u<g.d&&u<9?(g.d=u,g.s=r):u>g.d+8&&g.s!==void 0&&(n.rateListe.push({a:f.nom,b:h.nom,d:+g.d.toFixed(1),s:g.s}),n.rates[p]={d:1e9})}}We.mode!=="machine"&&i.length>1&&r>2&&Wu(i).length===1&&iv({})}var Vu=n=>n.joueurs.filter(e=>!e.parti&&!e.mort&&!e.bernard);function iv({perdu:n=!1}){let e=O,t=(performance.now()-e.debut)/1e3;Xn({t:"gagne",perdu:n,s:t,traces:e.traces,traceC:e.traceC,rates:e.rateListe.sort((i,r)=>i.d-r.d).slice(0,3),cris:e.joueurs.map(i=>i.cris||0),trouve:e.joueurs.map(i=>i.trouveA??null),rapport:e.joueurs.map(i=>i.rapport||0),morts:e.joueurs.map(i=>i.morts||0),traitre:e.regles.traitre?.id??null}),Wi()}var rv=()=>T.bouge?T.discret?3:T.course?2:1:0,jd=()=>!!Tn&&!Ei&&(Gu?.()??0)>.06;function Wu(n){let e=[],t=new Set;for(let i of n){if(t.has(i))continue;let r=[i],s=[i];for(t.add(i);s.length;){let a=s.pop();for(let o of n)!t.has(o)&&Math.hypot(o.x-a.x,o.z-a.z)<Fo&&(t.add(o),r.push(o),s.push(o))}e.push(r)}return e}setInterval(O1,80);setInterval(()=>{if(!Gt){qn?.open&&qn.send({t:"vie"});return}for(let n of[...vs.values()])performance.now()-n.vu>12e3&&(n.close(),n.fin());vs.size&&(tp({t:"ping",n:performance.now()}),Xn({t:"pings",p:_a}))},2e3);addEventListener("pagehide",()=>Zt?.destroy());var z1=[null,()=>"Je ne bouge plus, viens !",()=>"J'arrive vers toi",()=>"Continue de m'appeler",()=>"Attention, il est l\xE0 !"],Bg={falaise:"Je suis en haut d'un rocher",vide:"Je suis au bord du vide"};function sv(){let n=T.mort&&O.S?.objets.find(s=>s.t==="billet"&&s.de===Ue),e=n?n.x:T.x,t=n?n.z:T.z,i=ag(O.p,e,t),r=O.p.zone(e,t);return!i&&r?r:i?i.cle:Co(O.p,e,t)?"*allee":"*herbe"}var av=()=>_u[O.monde].allee,ov=()=>_u[O.monde].herbe,kg=n=>Bg[n]?Bg[n]:n==="*allee"?`Je suis sur ${av()}`:n==="*herbe"?`Je suis dans ${ov()}`:`Je suis pr\xE8s ${O.p.reperes.find(e=>e.cle===n)?.le??"de quelque chose"}`,zo=null;function qu(n){if(zo&&!["go","ping","pings","salon","avis"].includes(n.t)&&!O?.regles){zo.push(n);return}if(n.t==="ping"){qn?.send({t:"pong",n:n.n});return}if(n.t==="pings"){_a=n.p,Tv();return}if(n.t==="plein"){qn=null,xp(),_s("Ce salon est complet (6 joueurs).");return}if(n.t==="avis"&&(O?Wn(st(n.x)):(dt.length>1||Gt)&&_s(n.x)),n.t==="salon"&&(dt=n.salon,We=n.opts,xa=n.enJeu,!O&&!Y("#fin.actif")&&bs("salon"),vp(),uv()),n.t==="go"){zo=[n],H1(n).catch(t=>console.error(t)).finally(()=>{let t=zo;zo=null,t?.slice(1).forEach(qu)});return}if(!O)return;let e=O.joueurs.find(t=>t.id===n.id);if(n.t==="etat")for(let[t,i,r,s,a,o,l]of n.e){let c=O.joueurs[t];c&&c.id!==Ue&&Object.assign(c,{tx:i,tz:r,tcap:s,bouge:a,y:o,bas:!!l})}if(n.t==="etat"&&n.cs&&n.cs.forEach((t,i)=>{cp(i).but=t}),n.t==="cri"&&e&&(n.de||(e.cris=(e.cris||0)+1),G1(e,n.de)),Y1(n,e),n.t==="mot"&&e){let t=n.k===0?e.mort?kg(n.l).replace(/^Je suis/,"Mon billet est"):kg(n.l)+(e.porte?` avec ${Cn[e.porte]??"un objet"}`:""):z1[n.k]?.();t&&(Wn(`${Ti(e)}<b>${st(e.nom)}</b> ${st(t)}`),e.mot=t,e.motA=performance.now(),ms())}if(n.t==="merle"){let t=O.joueurs.find(r=>r.i===n.i);t&&t.id!==Ue&&$n("cri",`<img src="${In["inst"+n.i]}" alt="">`,`${t.nom} t'appelle`);let i=new ii(n.x,4,n.z,{ref:5,pente:.8});fu(),i.jouer(ri[n.i].cle,{vitesse:1.16}),setTimeout(()=>i.couper(),4e3)}if(n.t==="contact"){let t=O.joueurs.find(s=>s.id===n.a),i=O.joueurs.find(s=>s.id===n.b),r=t?.id===Ue?i:i.id===Ue?t:null;if(!t||!i)return;for(let s of[t,i])s.corps&&(s.corps.userData.salut=2.2);r&&(r.trouve=!0,Ot("retrouve",.4),Si(`${r.nom}, te voil\xE0 !`,We.mode==="machine"?"":O.joueurs.length>2?"Restez ensemble et cherchez les autres":"")),Wn(`${Ti(t)}${Ti(i)}<b>${st(t.nom)}</b> et <b>${st(i.nom)}</b> se sont trouv\xE9s`),ms()}n.t==="parti"&&e&&(e.parti=!0,Wn(`<b>${st(e.nom)}</b> a quitt\xE9 la partie`),e.corps&&Xe.remove(e.corps),e.src?.couper(),ms()),n.t==="gagne"&&!O.banquet&&(n.perdu?wv(n):rT(n))}var Tn=null,Gu=null,wi=null,Ei=!1,Hg=0,ds=new Map,xs=new Map;async function lv(){if(Tn)Tn.getTracks().forEach(n=>n.stop()),Tn=Gu=null,wi?.couper(),wi=null,ds.forEach(n=>n.close()),ds.clear();else try{sp("play-and-record"),Tn=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}}),Ei=!1;{let n=uu().createMediaStreamSource(Tn);Gu=pu(n),wi=fd(n)}uv()}catch{_s("Le navigateur refuse l'acc\xE8s au micro. Le jeu marche sans.")}Vt({t:"etatJ",micro:!!Tn}),ip()}function cv(){if(!Tn)return lv();Ei=!Ei,Tn.getAudioTracks().forEach(n=>{n.enabled=!Ei}),Vt({t:"etatJ",micro:!Ei}),ip()}function ip(){for(let n of Ln(".micro"))n.setAttribute("aria-pressed",!!Tn&&!Ei),n.querySelector("span").textContent=Le(Tn?Ei?"Micro coup\xE9":"Micro ouvert":n.id==="microJeu"?"Activer le micro":"Activer mon micro")}function uv(){for(let[n,e]of ds)dt.some(t=>t.id===n)||(e.close(),ds.delete(n));if(Tn&&Zt){for(let n of dt)if(n.id!==Ue&&!ds.has(n.id)){let e=Zt.call(n.id,Tn);e&&ds.set(n.id,e)}}}function B1(n,e){rp(n);let t=new Audio;t.srcObject=e,t.muted=!0,t.play().catch(()=>{});let i=new ii(T.x,1.6,T.z,{ref:2,pente:1.9,gain:1.5,rev:.5}),r=uu().createMediaStreamSource(e);r.connect(i.entree),xs.set(n,{s:i,n:r,el:t,niv:pu(r)})}function rp(n){let e=xs.get(n);e&&(e.n.disconnect(),e.s.couper(),e.el.srcObject=null,xs.delete(n))}function sp(n){try{navigator.audioSession&&(navigator.audioSession.type=n)}catch{}}var Yn=null,ps=new Map,hv=!1;function k1(n){let e=n==="abysse",t={manege:"poulpe",roue:"phare",fontaine:"source",lampe:"meduse",tente:"rocher",stand:"corail",arbre:"algues",caisses:"amphores",ballot:"ancre",fleurs:"etoiles"},i=o=>e?t[o]??o:o,r=(o,l,c,f,h,u=.1)=>({type:i(o),x:l,z:c,r:f,rot:h,teinte:u}),s=[{cle:"enseigne",x:0,z:-3.4,r:1.2,rot:0},{cle:i("manege"),x:-13,z:-13,r:5.2,rot:.5},{cle:i("roue"),x:12.5,z:-17,r:2.9,rot:-.35},{cle:i("fontaine"),x:1,z:22,r:2.6,rot:0}],a=[r("lampe",-6.6,-1.2,.25,2.8),r("lampe",6.6,-1.2,.25,.3),r("tente",-10.5,-4,2.75,.9,.5),r("stand",10,-3.6,1.9,-.6,.5),r("arbre",-16,-2,.5,1,.1),r("arbre",16.5,-7,.5,2,.1),r("arbre",5.8,-9.5,.5,2,.9),r("arbre",-6,-10,.5,2,.45),r("caisses",5.2,-2.9,.95,.5),r("ballot",-5.2,-3,1,.4),r("fleurs",-3.4,-2.6,.01,0),r("fleurs",3.6,-2.4,.01,2),r("lampe",2.5,-13,.25,0)];return{monde:n,reperes:s,decors:a,allees:[[s[0],s[3]],[s[0],s[1]],[s[0],s[2]]],centre:s[0],etang:{x:0,z:99,r:1},obstacles:[]}}async function ap(){if(O||!hv)return;let n=We.monde;Yn?.monde0!==n&&(Mt.charger&&await Mt.charger(n),!(O||We.monde!==n)&&(fv(),Yn=Mt.construire(k1(n),{cloture:!1}),Yn.monde0=n,Xe.add(Yn.monde),me.uVue.value=27,me.uMer.value=0,document.body.classList.remove("noir"),document.body.dataset.monde=n,op(),$u()))}function fv(){Yn&&(Xe.remove(Yn.monde),Yn.liberer(),Yn=null,ps.forEach(n=>Xe.remove(n)),ps.clear(),Ze.clearViewOffset())}function op(){if(!Yn)return;let n=Y("#salon.actif")?dt:[];for(let[e,t]of ps)n.some(i=>i.id===e&&i.c===t.c)||(Xe.remove(t),ps.delete(e));n.forEach((e,t)=>{let i=ps.get(e.id);i||(i=Mt.bonhomme(Ai[e.c],e.nom,e.i,We.monde==="abysse"),i.c=e.c,i.userData.salut=1.6,i.userData.etiq.scale.multiplyScalar(.8),i.userData.etiq.position.y=2.72,ps.set(e.id,i),Xe.add(i)),i.i!==void 0&&i.i!==e.i&&(i.userData.cri=.9),i.i=e.i,i.userData.instrument(e.i),e.pret&&!i.pret&&(i.userData.salut=1.6),i.pret=e.pret;let r=n.length;i.position.set((t-(r-1)/2)*1.5,0,-.6+Math.abs(t-(r-1)/2)*.12),i.rotation.y=Math.PI+(t-(r-1)/2)*.1})}function $u(){if(!Yn)return;let n=innerWidth,e=innerHeight,t=Y("#salon.actif"),i=Y(t?"#salon .panneau":"#accueil .billet").getBoundingClientRect(),s=!t&&i.right<n*.62?{x:i.right,y:0,w:n-i.right,h:e}:{x:0,y:t?64:0,w:n,h:Math.max(140,i.top-(t?64:0))},a=Math.max(3,dt.length),o=t?{w:Math.max(a*1.55+.6,5),h:3.3,y:1.45,z:-.6}:{w:9.4,h:6.2,y:3.3,z:-3.4},l=Math.tan(Ze.fov*Math.PI/360),c=Math.max(o.h/(2*l*s.h/e),o.w/(2*l*(n/e)*s.w/n));Ze.position.set(0,t?1.7:2.1,o.z+c),Ze.rotation.set(Math.atan2(o.y-Ze.position.y,c),0,0),Ze.setViewOffset(n,e,n/2-(s.x+s.w/2),e/2-(s.y+s.h/2),n,e),Yn.base={x:0,y:Ze.position.y}}var oi=null;async function H1(n){Y("#regles").open&&Y("#regles").close();let e="foire";n.opts.monde="foire",Mt.charger&&await Mt.charger(e),lp(),fv(),We={...n.opts,variante:n.variante};let t=rg(n.graine,e),i=sg(t,n.joueurs.length),r=Mt.construire(t);Xe.add(r.monde),hd(e),document.body.dataset.monde=e;let s=n.joueurs.map((o,l)=>({...o,x:i[l][0],z:i[l][1],tx:i[l][0],tz:i[l][1],cap:0,tcap:0,bouge:0,bocaux:1,y:t.H(i[l][0],i[l][1]),ys:t.H(i[l][0],i[l][1])}));O={p:t,w:r,joueurs:s,monde:e,variante:n.opts.variante,debut:performance.now(),contacts:new Set,traces:s.map(()=>[]),traceC:[],rates:{},rateListe:[],fonds:[],S:null,objets:new Map,struct:new Map,bulles:[],cables:[],trav:[0,0,0,0],ctl:null,oreilles:null,effet:null,petits:new Set};for(let o of s)o.id!==Ue&&(o.bernard||(o.corps=Mt.bonhomme(Ai[o.c],o.nom,o.i,e==="abysse"),Xe.add(o.corps),o.pieds=new ii(o.x,.1,o.z,{ref:1.2,pente:2,gain:.45,rev:.3})),o.src=new ii(o.x,1.4,o.z,{ref:5,pente:.8}));let a=s.find(o=>o.id===Ue);Object.assign(T,{x:a.x,z:a.z,cap:Nr(n.graine+s.indexOf(a))()*6.28,tang:0,mort:!1,traitre:!1,discret:!1,porte:null,bocaux:1,y:a.y,vy:0,rail:null,ressort:0,sur:[a.x,a.z],tombe:!1,grapA:0}),Bo=a.y;for(let o of t.reperes)if(o.son){let l=new ii(o.x,o.y,o.z,{ref:3,pente:.9,gain:o.son.gain,portee:o.son.portee});o.son.boucle?l.jouer(o.cle,{boucle:!0}):l.proch=4+Math.random()*o.son.toutes[0],O.fonds.push({s:l,o})}O.ctls=[],We.controleur&&(O.ctl=cp(0)),document.body.classList.toggle("solo",s.filter(o=>!o.bot&&!o.bernard).length<2),oi=Mt.main(Ai[a.c],a.i),Ze.add(oi),Ze.clearViewOffset(),me.uVue.value=Zg[We.vue],me.uMer.value=0,O.cible=Mt.cible(),O.cible.visible=!1,Xe.add(O.cible),document.body.classList.toggle("noir",We.vue==="noir"),document.body.classList.remove("fantome","traitre","discret"),Y("#maVignette").src=In["inst"+a.i],Gr=!1,bs("jeu"),Y("#journal").innerHTML="",Y("#effet").hidden=!0,Y("#clic").hidden=an,Y("#machine").hidden=We.mode!=="machine",Hu=-9e9,Gt&&(O.regles=new Uu({p:t,joueurs:s,opts:{...We,variante:n.opts.variante},diffuser:Xn,prive:(o,l)=>o===Ue?qu(l):vs.get(o)?.send(l),finir:iv})),O.orch=dd();for(let o of s)o.bernard||(o.mus=O.orch.partie(o.i,o.id===Ue?null:o.src));Y("#souvenir").classList.remove("la"),Vr.has("conte")&&setTimeout(()=>O?.w===r&&!O.banquet&&nT(),60),xT(),Si("Trouve tes amis",an?"Bouton rouge : appeler. Ton appel \xE9claire la fum\xE9e, mais le Contr\xF4leur l'entend.":"A ou clic : appeler. Ton appel \xE9claire la fum\xE9e, mais le Contr\xF4leur l'entend."),J1(),We.controleur&&setTimeout(()=>O?.w===r&&!T.mort&&Si("Les Contr\xF4leurs se r\xE9veillent","Lanterne verte : il fait sa ronde. Orange : il \xE9coute. Rouge : il fonce. S'il te touche, tu meurs."),35e3),document.body.classList.remove("troue")}function lp(){if(O){Xe.remove(O.w.monde),O.w.liberer(),oi&&Ze.remove(oi),oi=null,To(+Dt.lire("amb4",0)),O.joueurs.forEach(n=>{n.corps&&Xe.remove(n.corps),n.parti||n.src?.couper(),n.pieds?.couper()}),O.fonds.forEach(n=>n.s.couper()),O.objets.forEach(n=>Xe.remove(n)),O.struct.forEach(n=>Xe.remove(n)),O.fil&&Xe.remove(O.fil),O.cables.forEach(n=>Xe.remove(n.g)),O.cible&&Xe.remove(O.cible),O.bulles.forEach(n=>n&&Xe.remove(n)),(O.ctls||[]).forEach(n=>{Xe.remove(n.g),n.s.couper()}),O.petits.forEach(n=>n.couper());for(let n of[...O.pontsG||[],...O.levG||[],O.railsG,O.wagG,...O.petitsG||[],...O.echG?.values()??[]])n?.isObject3D&&Xe.remove(n);Y("#bulles").innerHTML="",Y("#vote").hidden=!0,O.orch?.couper(),O.banquet&&(Xe.remove(O.banquet.table),O.banquet.chaise&&Xe.remove(O.banquet.chaise)),document.body.classList.remove("fantome","traitre","discret"),O=null,document.body.classList.remove("conte")}}var dv=n=>n<8?"tout pr\xE8s":n<20?"proche":n<40?"assez loin":"loin";function sn(n,e,t,i={},r=1.2){let s=O,a=new ii(e,r,t,{ref:4,pente:.9,...i});s.petits.add(a);let o=a.jouer(n,{v:i.v??1,vitesse:i.vitesse??1});setTimeout(()=>{s.petits.delete(a)&&a.couper()},o.buffer.duration/(i.vitesse??1)*1e3+600)}function G1(n,e){let t=O,i=e?e[0]:n.x,r=e?e[1]:n.z;t.variante==="retard"&&n.id!==Ue?setTimeout(()=>O===t&&Gg(n,i,r,!0),8e3):Gg(n,i,r,!!e)}function Gg(n,e,t,i){W1(e,t,n.mort?.4:1);let r=ri[n.i].cle,s=pv(),a=Math.hypot(e-s.x,t-s.z),o=n.id===Ue;if(n.mort&&!o&&!T.mort&&a>12)return;fu(),n.criA=performance.now(),n.mot=null;let l=n.mort?.3:1;o?Ot(r,.28*l):(i?sn(r,e,t,{ref:5,pente:.8,v:l}):n.src.jouer(r,{v:l}),n.corps&&!i&&(n.corps.userData.cri=1),n.criD=dv(a)),o||$n("cri",`<img src="${In["inst"+n.i]}" alt="">`,`${n.nom} t'appelle`);let c=Y(`[data-ami="${CSS.escape(n.id)}"]`);c&&(c.classList.remove("crie"),c.offsetWidth,c.classList.add("crie")),ms()}function Xu(){if(!O||O.banquet||performance.now()-Hu<1500)return;Hu=performance.now(),Vt({t:"cri"});let n=Y("#cri");n.classList.remove("charge"),n.offsetWidth,n.classList.add("charge")}var V1=0;function W1(n,e,t=1){if(!O)return;me.uOnde.value[V1++%4].set(n,e,me.uT.value,t)}function q1(n,e){let t=O,i=t.p,r=t.S;if(!r||!t.pontsG)return;if(t.pontsG.forEach((a,o)=>{if(!a?.isObject3D)return;let l=r.ponts[o].bas?0:1.35;a.ang+=(l-a.ang)*Math.min(1,n*1.6),a.quaternion.setFromAxisAngle(a.axe,a.ang),a.visible=Math.hypot(a.position.x-T.x,a.position.z-T.z)<70}),t.levG.forEach((a,o)=>{let l=t.joueurs.some(c=>!c.mort&&Math.hypot(i.leviers[o].x-c.x,i.leviers[o].z-c.z)<1.9&&(c.id===Ue?Gr:c.bouge===0&&(c.bot||c.tient)));a.userData.tirer(l?1:0,!!r.leviers[o].bloque)}),t.wagG){let a=t.wag;a.v&&(a.u=Math.max(0,Math.min(1,a.u+a.v/Math.hypot(i.wagon.b[0]-i.wagon.a[0],i.wagon.b[2]-i.wagon.a[2])*n)));let[o,l,c]=Oo(i,a.u);t.wagG.position.set(o,l,c),t.wagG.rotation.y=Math.atan2(i.wagon.n[0],i.wagon.n[1])}let s=new Set;for(let a of r.objets){if(a.t!=="echelle"||!a.q)continue;let o=t.joueurs.find(y=>y.id===a.q);if(!o)continue;s.add(a.i);let l=t.echG.get(a.i);l||(l=new rt,l.add(Mt.echelle([-2.7,0,0],[2.7,0,0])),l.rotation.order="YZX",Xe.add(l),t.echG.set(a.i,l));let c=o.id===Ue?T.x:o.x,f=o.id===Ue?T.z:o.z,h=(o.id===Ue?T.y:o.ys??o.y??0)+1.05,u=o.id===Ue?T.cap:o.cap,p=a.aide&&t.joueurs.find(y=>y.id===a.aide),g=[c,h,f],x=p?[p.id===Ue?T.x:p.x,(p.id===Ue?T.y:p.ys??p.y??0)+1.05,p.id===Ue?T.z:p.z]:[c+Math.sin(u)*5,i.H(c+Math.sin(u)*5,f+Math.cos(u)*5)+.1,f+Math.cos(u)*5],m=x[0]-g[0],d=x[2]-g[2],v=x[1]-g[1],b=Math.hypot(m,d)||1;l.position.set((g[0]+x[0])/2,(g[1]+x[1])/2,(g[2]+x[2])/2),l.rotation.y=-Math.atan2(d,m),l.rotation.z=Math.atan2(v,b),l.visible=o.id!==Ue||!!p}for(let[a,o]of t.echG)s.has(a)||(Xe.remove(o),t.echG.delete(a));for(let a of Ln("#bulles [data-id]")){let o=t.joueurs.find(m=>m.id===a.dataset.id);if(!o)continue;let l=new F(o.x,(o.ys??o.y??0)+2.3,o.z).project(Ze),c=l.z>1,f=innerWidth,h=innerHeight,u=(l.x*.5+.5)*f,p=(-l.y*.5+.5)*h;c&&(u=f-u,p=h-60);let g=Math.max(90,Math.min(f-90,u)),x=Math.max(70,Math.min(h-150,p));a.style.transform=`translate(${g}px,${x}px) translate(-50%,-100%)`,a.classList.toggle("bord",g!==u||x!==p||c)}}function $1(n,e){let t=O,i=Math.hypot(n.x-T.x,n.z-T.z),r=Y("#bulles"),s=r.querySelector(`[data-id="${CSS.escape(n.id)}"]`);s||(s=document.createElement("div"),s.dataset.id=n.id,r.append(s)),s.style.setProperty("--c",Ai[n.c]),s.innerHTML=`<b>${st(n.nom)}</b> ${st(Le(Fg[e]))}<i>${i<12?"":Le(dv(i))}</i>`,s.classList.remove("va"),s.offsetWidth,s.classList.add("va"),clearTimeout(s.tm),s.tm=setTimeout(()=>s.remove(),4200)}function X1(n){let e=n.vote,t=Y("#vote");if(t.hidden=!e||T.mort,!e)return;let i=e.votes[Ue],r=O.joueurs.filter(s=>!s.bot&&!s.mort&&!s.parti&&!s.bernard);t.innerHTML=`<h2>${st(Le("Qui est le tra\xEEtre ?"))}</h2><p>${st(Le("Clique sur un nom. Il faut la majorit\xE9."))}</p><div>${[...r.map(s=>[s.id,s.id===Ue?`${s.nom} (${Le("toi")})`:s.nom]),["personne",Le("Personne")]].map(([s,a])=>`<button class="b ${i===s?"r":"s"}" data-vote="${st(s)}">${st(a)} <i>${Object.values(e.votes).filter(o=>o===s).length||""}</i></button>`).join("")}</div>`,document.pointerLockElement&&document.exitPointerLock(),t.querySelectorAll("[data-vote]").forEach(s=>{s.onclick=()=>Vt({t:"voter",c:s.dataset.vote})})}function pv(){let n=O.oreilles;if(n){if(performance.now()<n.fin){let e=O.joueurs.find(t=>t.id===n.id);if(e&&!e.parti)return e}O.oreilles=null}return T}function fr(n,e,t){O.effet={titre:n,texte:e,fin:performance.now()+t*1e3},mv()}function mv(){let n=O?.effet,e=n?Math.ceil((n.fin-performance.now())/1e3):0;Y("#effet").hidden=e<=0,e>0&&(Y("#effet").innerHTML=`<b>${st(Le(n.titre))}</b><span>${st(Le(n.texte))}</span><i>${e}</i>`)}var Bu=n=>n.id===Ue?"Tu as":`<b>${st(n.nom)}</b> a`;function Y1(n,e){let t=O,i=n.id===Ue,r=t.p.etabli;if(n.t==="objets"&&Z1(n.S),n.t==="travail"&&(t.trav=n.v),n.t==="role"&&(T.traitre=!0,document.body.classList.add("traitre"),setTimeout(()=>O===t&&Si("Tu es le tra\xEEtre","Le Contr\xF4leur te laisse tranquille. Fais composter tous les autres."),4200)),n.t==="geste"&&e&&(n.g==="prendre"?i?Ot("prendre",.3):sn("prendre",e.x,e.z,{v:.7}):n.g==="pose"?(sn("poser",e.x,e.z,{ref:4}),Wn(`${Ti(e)}<span>${Bu(e)} pos\xE9 ${st(Cn[n.o])}</span>`)):n.g==="inserer"?(sn("installe",0,0,{ref:8}),Wn(`${Ti(e)}<span>${Bu(e)} install\xE9 ${st(Cn[n.o])}</span>`)):(sn(n.g==="assemble"?"ranime":"poser",r.x,r.z,{ref:5}),Wn(`${Ti(e)}<span>${Bu(e)} ${n.g==="assemble"?"assembl\xE9":"rapport\xE9"} ${st(Cn[n.o])}</span>`))),n.t==="reveil"&&e){let s=t.p.reperes.find(f=>f.cle===n.cle),a=t.monde==="abysse",o=t.S.reveils.length+(t.S.reveils.includes(n.cle)?0:1),l=t.p.reperes.length-2;sn("ranime",s.x,s.z,{ref:7});for(let f=0;f<14;f++){let h=f/14*6.28+Math.random()*.3,u=f%5===4,p=s.r+(u?5.5:1.8+Math.random()*2.4),g=s.x+Math.cos(h)*p,x=s.z+Math.sin(h)*p;(!u||Mi(t.p,g,x,1)&&!Co(t.p,g,x,2.5))&&t.w.planter(u?a?"algues":"arbre":a?f%2?"etoiles":"corail":"fleurs",g,x,u?.7:a&&f%2===0?.4:1,f*.12)}let c=t.S.objets.find(f=>f.i===n.i);c&&(t.indice={i:n.i,fin:performance.now()+45e3}),Y("#souvenir").innerHTML=`<b>${st(Le(s.nom))}<i>${o}/${l}</i></b><p>${st(Le(ig[n.cle]))}</p>${c?`<span>${st(Le(i?`Tu aper\xE7ois ${Cn[c.t]}. Suis la fl\xE8che.`:`${e.nom} aper\xE7oit ${Cn[c.t]}. Suis la fl\xE8che.`))}</span>`:""}`,Y("#souvenir").classList.add("la"),clearTimeout(t.tSouv),t.tSouv=setTimeout(()=>Y("#souvenir").classList.remove("la"),11e3),Wn(`${Ti(e)}<span>${Bu(e)} r\xE9veill\xE9 ${st(Ug(s))}</span>`)}if(n.t==="coup"&&$n("coup",`<img src="${In.m_rouage}" alt="">`,n.m?"La Souffleuse d\xE9marre":"On assemble \xE0 l'\xE9tabli"),n.t==="coup"&&(n.m?sn("manivelle",0,0,{ref:8}):sn("marteau",r.x,r.z,{ref:6})),n.t==="troue"&&e){let s=t.ctls[n.c??0];s&&(s.g.userData.frappe=.35),e.troue=!0,i&&(document.body.classList.add("troue"),Ot("pince",.8),Si("Il t'a attrap\xE9","Ton billet est trou\xE9. La prochaine fois, tu meurs. \xC9loigne-toi.")),Wn(`${Ti(e)}<span>${i?"Ton billet est trou\xE9":`Le billet de <b>${st(e.nom)}</b> est trou\xE9`}</span>`)}if(n.t==="repeche"&&e&&(e.x=e.tx=n.x,e.z=e.tz=n.z,e.ys=e.y=t.p.H(n.x,n.z),i&&(ku(n.x,n.z),T.fige=performance.now()+900,Ot("tampon",.5),T.traitre||(document.body.classList.add("troue"),Si("Tu es tomb\xE9","Tu remontes, pour cette fois. La prochaine chute te tue.")))),n.t==="dit"&&e&&$1(e,n.k),n.t==="wag"&&(t.wag={u:n.u,v:n.v,siege:n.siege}),n.t==="wagon"&&t.wagG){let[s,,a]=Oo(t.p,t.wag?.u??0);sn(n.d?"tampon":"barreau",s,a,{ref:8,v:1}),n.d&&$n("wagon",'<i class="rond"></i>',"Le wagonnet roule",!0)}if(n.t==="levis"){let s=t.p.ponts[n.i];sn("barreau",s.a[0],s.a[2],{ref:8}),Math.hypot(s.a[0]-T.x,s.a[2]-T.z)<40&&$n("levis",'<i class="rond"></i>',n.bas?"Le pont-levis descend":"Le pont-levis remonte",!n.bas)}if(n.t==="craque"){let s=t.p.ponts[n.i];sn("barreau",(s.a[0]+s.b[0])/2,(s.a[2]+s.b[2])/2,{ref:6,v:1}),$n("pont",'<i class="rond"></i>',"Le pont craque : un dernier passage",!0)}if(n.t==="casse"){let s=t.p.ponts[n.i];sn("tampon",(s.a[0]+s.b[0])/2,(s.a[2]+s.b[2])/2,{ref:10,v:1}),Wn("Un pont s'est effondr\xE9")}if(n.t==="vote"&&Si("On vote !",`${n.par} a sonn\xE9 la cloche. Qui est le tra\xEEtre ?`),n.t==="verdict"){let s=t.joueurs.find(a=>a.id===n.id);Si(s?n.traitre?`${s.nom} \xE9tait le tra\xEEtre !`:`${s.nom} \xE9tait innocent`:"Personne n'est exclu",s?n.traitre?"Bien vu. Finissez la Souffleuse.":"La Souffleuse perd une pi\xE8ce. Elle est retourn\xE9e dans un quartier.":"Pas de majorit\xE9.")}if(n.t==="mort"&&e){e.mort=!0,e.porte=null,e.bocaux??=1;let s=t.ctls.slice().sort((a,o)=>Math.hypot(a.x-e.x,a.z-e.z)-Math.hypot(o.x-e.x,o.z-e.z))[0];s&&!n.chute&&(s.g.userData.frappe=.35),i?(n.chute&&ku(...T.sur??[T.x,T.z]),T.mort=!0,T.discret=!1,document.body.classList.add("fantome"),Ot("tampon",.8),Si(n.chute?"Tu es tomb\xE9. Tu es mort.":"Tu es mort",t.joueurs.filter(a=>!a.bot&&!a.bernard).length>1?"Un ami peut te ranimer : il doit porter ton billet \xE0 l'\xE9tabli.":"")):(sn("tampon",e.x,e.z,{ref:9}),e.corps?.userData.fantome(!0),Si(n.chute?`${e.nom} est tomb\xE9 dans le vide`:`${e.nom} est mort`,n.chute?"Son billet est rest\xE9 au bord. Porte-le \xE0 l'\xE9tabli pour le ranimer.":"Son billet est par terre. Porte-le \xE0 l'\xE9tabli pour le ranimer.")),Wn(`${Ti(e)}<span>${i?n.chute?"Tu es tomb\xE9 dans le vide":"Tu es mort":`<b>${st(e.nom)}</b> ${n.chute?"est tomb\xE9 dans le vide":"est mort"}`}</span>`),ms()}if(n.t==="ranime"&&e&&(e.mort=!1,i?(T.mort=!1,ku(n.x,n.z),document.body.classList.remove("fantome","troue")):(Object.assign(e,{x:n.x,z:n.z,tx:n.x,tz:n.z}),e.corps?.userData.fantome(!1)),sn("ranime",n.x,n.z,{ref:8}),Si(i?"Tu es revenu":`${e.nom} est de retour`,i?"Un ami t'a ranim\xE9":""),ms()),n.t==="bulle"&&e&&(e.bocaux=n.b,sn("bulle",e.x,e.z,{v:.8}),i)){T.bocaux=n.b,n.e==="souffle"&&(document.body.classList.remove("troue"),fr("Un bol d'air","Ton billet est r\xE9par\xE9",6));let s=t.joueurs.find(a=>a.id===n.a);n.e==="oreilles"&&s&&(t.oreilles={id:s.id,fin:performance.now()+2e4},Ot("oreilles",.3),fr("Oreilles \xE9chang\xE9es",`Tu entends depuis les oreilles de ${s.nom}`,20)),n.e==="bocal"&&fr("Un bocal de plus","Enferme un son dedans, il sortira plus tard",5),n.e==="silence"&&fr("Silence","Le Contr\xF4leur ne t'entend plus",15),n.e==="eclaircie"&&(t.clair=performance.now()+16e3,n.i&&(t.indice={i:n.i,fin:performance.now()+2e4}),fr("\xC9claircie","On voit loin, et une pi\xE8ce se montre",16)),n.e==="ressort"&&(T.ressort=performance.now()+25e3,fr("Grand souffle","Tu sautes deux fois et demie plus haut",25))}if(n.t==="oreilles"){let s=t.joueurs.find(a=>a.id===n.a[Ue]);s&&(t.oreilles={id:s.id,fin:performance.now()+2e4},Ot("oreilles",.3),fr("Oreilles \xE9chang\xE9es",`Tu entends depuis les oreilles de ${s.nom}`,20))}if(n.t==="ouvre"){$n("bocal",`<img src="${In.bocal}" alt="">`,"Un bocal s'ouvre"),sn("bocalOuvre",n.x,n.z);let s=n.son&&mu(n.son);setTimeout(()=>O===t&&sn(s||ri[n.a].cle,n.x,n.z,{ref:6,pente:.8,v:1.1}),260)}if(n.t==="echo"){$n("echo","","Une voix vol\xE9e dans le brouillard");let s=mu(n.s);s&&sn(s,n.x,n.z,{ref:4,pente:.9,vitesse:.94})}}function cp(n){let e=O;for(;e.ctls.length<=n;){let t={g:Mt.controleur(e.monde),but:null,x:999,z:999,cap:0,pas:0,s:new ii(999,1.5,999,{ref:3.5,pente:1.3,rev:.7})};t.g.visible=!1,Xe.add(t.g),e.ctls.push(t)}return e.ctls[n]}function J1(){let n=O,e=n.p;n.pontsG=e.ponts.map(()=>null),n.levG=e.leviers.map(t=>{let i=Mt.levier();return i.position.set(t.x,t.y,t.z),i.rotation.y=Math.atan2(-t.x,-t.z),Xe.add(i),i}),n.echG=new Map,n.wag={u:0,v:0,siege:null},e.wagon&&(n.railsG=Mt.rails(e.wagon.a,e.wagon.b),Xe.add(n.railsG),n.wagG=Mt.wagonnet(),Xe.add(n.wagG)),n.S&&gv(n.S)}function gv(n){let e=O,t=e.p;if(!e.pontsG)return;t.ponts.forEach((s,a)=>{let o=n.ponts[a],l=`${o.vie}|${!!o.scie}`;if(e.pontsG[a]?.cle===l)return;if(e.pontsG[a]&&Xe.remove(e.pontsG[a]),o.vie<=0){e.pontsG[a]={cle:l};return}let c=s.a,f=new rt,h=Mt.pont([0,0,0],[s.b[0]-c[0],s.b[1]-c[1],s.b[2]-c[2]],s.l,s.type==="fragile"?(Fu-o.vie)/Fu*.75:0,!!o.scie);f.add(h),f.position.set(...c),f.cle=l,f.ang=o.bas?0:1.35;let u=[s.b[0]-c[0],s.b[2]-c[2]],p=Math.hypot(...u);f.axe=new F(-u[1]/p,0,u[0]/p),Xe.add(f),e.pontsG[a]=f}),n.leviers.forEach((s,a)=>e.levG[a]?.userData.tirer(0,!!s.bloque)),n.wagon&&!e.wag.v&&(e.wag={...e.wag,...n.wagon});let i=n.wagon;if(i&&(i.siege===Ue&&T.rail?.t!=="wagon"&&(T.rail={t:"wagon"},T.vy=0),i.siege!==Ue&&T.rail?.t==="wagon")){T.rail=null;let s=e.wag.u<.5?t.wagon.a:t.wagon.b,a=e.wag.u<.5?-1:1;ku(s[0]+t.wagon.n[0]*a*2,s[2]+t.wagon.n[1]*a*2)}let r=n.objets.find(s=>s.t==="echelle"&&s.aide===Ue);r&&T.rail?.t!=="aide"&&(T.rail={t:"aide",o:r.i}),!r&&T.rail?.t==="aide"&&(T.rail=null),X1(n)}function Z1(n){let e=O;e.S=n;let t=new Set,i=e.joueurs.find(a=>a.id===Ue),r=(a,o,l,c,f)=>{t.add(a);let h=e.objets.get(a);return h||(h=f?f():Mt.objet(o),e.objets.set(a,h),Xe.add(h)),h.position.set(l,h.userData.y0??e.p.H(l,c),c),h};for(let a of e.joueurs){let o=n.objets.find(l=>l.q===a.id);a.porte=o?.t??null,a.corps?.userData.porter(a.porte)}T.porte!==i.porte&&(T.porte=i.porte,oi?.userData.tenir(T.porte??"inst"+i.i));for(let a of n.objets)if(!a.q){let o=r("o"+a.i,a.t,a.x,a.z,a.t==="echelle"?()=>{let l=Mt.echelle([-2.7,.1,0],[2.7,.1,0]);return l.rotation.y=a.i*1.7,l.userData.animer=()=>{},l}:null);o.userData.t=a.t}for(let a of n.bocaux)r("b"+a.i,"bocal",a.x,a.z);n.etabli.forEach((a,o)=>{let l=e.p.etabli.rot,c=-.35+o*.5-.1,f=r("e"+a,a,e.p.etabli.x+Math.cos(l)*c+Math.sin(l)*.15,e.p.etabli.z-Math.sin(l)*c+Math.cos(l)*.15);f.userData.pose=!0,f.userData.y0=1.03,f.position.y=1.03});for(let[a,o]of e.objets)t.has(a)||(Xe.remove(o),e.objets.delete(a));n.faits.forEach((a,o)=>e.w.machine?.poser(o,a));let s=new Set(n.struct.map(a=>a.i));for(let a of n.struct)if(!e.struct.has(a.i)){let o=a.m==="corde"?Mt.corde(a.a,a.b):Mt.echelle(a.a,a.b);e.struct.set(a.i,o),Xe.add(o)}for(let[a,o]of e.struct)s.has(a)||(Xe.remove(o),e.struct.delete(a),T.rail&&(T.rail=null));gv(n),n.bulles.forEach((a,o)=>{let l=e.bulles[o];a?l||(e.bulles[o]=Mt.bulle(),e.bulles[o].position.set(a[0],e.p.H(a[0],a[1]),a[1]),Xe.add(e.bulles[o])):(l&&Xe.remove(l),e.bulles[o]=null)}),K1()}function K1(){let n=O?.S;if(!n||We.mode!=="machine")return;let e=i=>n.etabli.includes(i)?"la":n.objets.some(r=>r.t===i&&r.q)?"main":"",t=n.besoin.map(i=>{let r=n.faits.includes(i),s=n.objets.some(a=>a.t===i);return`<div class="${r?"fait":s?"pret":""}" title="${st(Cn[i])}">${r||s?`<img src="${In[i]}" alt="${st(Cn[i])}">`:Uo[i].map(a=>`<img class="${e(a)}" src="${In[a]}" alt="${st(Cn[a])}">`).join("<i>+</i>")}</div>`}).join("");Y("#machine").innerHTML!==t&&(Y("#machine").innerHTML=t)}var j1=[];function Q1(){let n=O,e=n.S,t=n.p,i=an?"le bouton":"E",r=an?"le bouton rouge":"A";if(T.mort)return{t:"Tu es mort",s:"Un ami peut rapporter ton billet \xE0 la Souffleuse pour te ranimer.",k:-1};if(!e)return{t:"Trouve tes amis",s:"",k:-1};if(n.joueurs.some(o=>o.id!==Ue&&!o.mort&&!o.parti&&Math.hypot(o.x-T.x,o.z-T.z)<Fo)&&(T.trouve=!0),We.mode!=="machine")return{t:"Retrouvez-vous tous",s:`Appuie sur ${r} et \xE9coute qui r\xE9pond.`,k:-1};if(T.traitre)return{t:"Tu es le tra\xEEtre",s:"Scie un pont, coince un levier, attire le Contr\xF4leur. Si la Souffleuse repart, tu perds.",k:-1};if(T.rail?.t==="wagon")return{t:"Dans le wagonnet",s:n.wag?.v?"Accroche-toi !":`Quelqu'un doit te pousser. ${i} pour descendre.`,k:-1};if(T.rail?.t==="aide")return{t:"Tu portes l'autre bout",s:`Suis ton ami. ${i} pour l\xE2cher.`,k:-1};let s=T.porte;if(s==="billet")return{t:"Porte le billet \xE0 la Souffleuse",s:`Au centre. Puis maintiens ${i} : ton ami revient.`,k:-1,v:t.centre};if(s?.startsWith("m_"))return{t:`Porte ${Cn[s]} \xE0 la Souffleuse`,s:`Au centre. ${i} pour l'installer.`,k:-1,v:t.centre};if(s==="echelle")return e.objets.some(o=>o.q===Ue&&o.aide)?{t:"Vous portez une \xE9chelle \xE0 deux",s:`Face au vide ou \xE0 un rocher, ${i} pour la poser.`,k:-1}:{t:"Seul, tu tra\xEEnes l'\xE9chelle",s:`Un ami peut porter l'autre bout. Face au vide ou \xE0 un rocher, ${i} pour la poser.`,k:-1};if(e.faits.length===e.besoin.length)return{t:"Tous \xE0 la Souffleuse !",s:`Maintenez ${i} ensemble pour la d\xE9marrer.`,k:-1,v:t.centre};if(!T.trouve)return{t:"Trouve tes amis",s:`Appuie sur ${r} et \xE9coute qui r\xE9pond. Ton appel \xE9claire la fum\xE9e.`,k:-1};let a=e.besoin.length-e.faits.length;return{t:`Encore ${a} pi\xE8ce${a>1?"s":""} \xE0 rapporter`,s:"Une par quartier, en haut d'un rocher. Appelle : l'onde fait briller ce qu'elle touche.",k:-1}}function eT(){let n=Q1(),e=(r,s)=>{let a=Y(r);a.textContent!==s&&(a.textContent=s)};e("#titre",Le(qi(n.t))),e("#sous",Le(qi(n.s))),Y("#temp").hidden=!n.c,n.c&&(e("#temp",Le(n.c[0])),Y("#temp").dataset.n=n.c[1]);let t=Y("#etapes");t.hidden=n.k<0,n.k>=0&&t.dataset.k!==String(n.k)&&(t.dataset.k=n.k,t.innerHTML=j1.map((r,s)=>`<li class="${s===n.k?"ici":""}">${s+1}. ${Le(r)}</li>`).join(""));let i=Y("#fleche");if(i.hidden=!n.v,n.v){let r=n.v.x-T.x,s=n.v.z-T.z,a=Math.cos(T.cap),o=Math.sin(T.cap);i.querySelector("svg").style.transform=`rotate(${Math.atan2(r*a-s*o,-(r*o+s*a))}rad)`,e("#fleche b",`${Math.max(0,Math.round(Math.hypot(r,s)-(n.v.r||0)))} m`)}}var qd=new Map;function $n(n,e,t,i){let r=Y("#sons"),s=qd.get(n);s||(s={li:document.createElement("li")},qd.set(n,s),r.append(s.li));let a=`${e}<span>${st(Le(t))}</span>`;s.h!==a&&(s.h=a,s.li.innerHTML=a),s.li.classList.toggle("rouge",!!i),clearTimeout(s.m),s.m=setTimeout(()=>{s.li.remove(),qd.delete(n)},3200)}var Vg=n=>(O.ctls||[]).some(({but:e})=>!!e&&e[3]===2&&n.some(t=>Math.hypot(t.x-e[0],t.z-e[1])<(O.chut?30:25)));function up(){let n=O;if(!n.orch)return;let e=Vu(n),t=n.banquet?[e]:Wu(e),i=n.joueurs.find(l=>l.id===Ue),r=t.find(l=>l.includes(i)),s=e.length>1&&t.length===1;for(let l of n.joueurs){if(!l.mus)continue;let c=t.find(h=>h.includes(l)),f=c?.length??0;l.mus.regler(n.banquet?l.bernard||l.parti?0:1:f>1&&!Vg(c)?1:0)}let a=!n.banquet&&r?.length>1&&Vg(r);a&&!n.chut&&$n("orch",'<i class="rond"></i>',"Chut ! L'orchestre se tait",!0),n.chut=a,n.orch.tambour(n.banquet||!a&&(r?.length??0)>=Math.min(3,e.length)&&r?.length>1?1:0);let o=r?.length??0;o!==n.nOrch&&(o>1&&o>(n.nOrch??0)&&!n.banquet&&$n("orch",r.map(l=>`<img src="${In["inst"+l.i]}" alt="">`).join(""),s?"L'orchestre est au complet":`Vous jouez \xE0 ${o}`),n.nOrch=o)}var tT={foire:["Cette machine s'appelle la Souffleuse. R\xE9par\xE9e, elle chasse la fum\xE9e. Il lui manque des pi\xE8ces.","Lui, c'est le Contr\xF4leur. Il est aveugle et marche vers le bruit. S'il t'attrape deux fois, tu meurs.","Ici, c'\xE9tait une f\xEAte foraine. Elle marchait au charbon, et la fum\xE9e a tout recouvert.","Trouve tes amis. Trouvez les pi\xE8ces. R\xE9parez la Souffleuse ensemble.","Pour le charbon, on a creus\xE9 des gouffres. La fum\xE9e les cache. Si tu tombes, tu meurs.","Trouve tes amis. Vous gagnez quand vous \xEAtes tous ensemble."],abysse:["Cette machine s'appelle la Souffleuse. R\xE9par\xE9e, elle rend l'eau claire. Il lui manque des pi\xE8ces.","Lui, c'est le Contr\xF4leur. Il est aveugle et marche vers le bruit. S'il t'attrape deux fois, tu meurs.","Ici, c'\xE9tait une f\xEAte foraine. Elle a br\xFBl\xE9 tant de charbon que la mer est mont\xE9e dessus.","Trouve tes amis. Trouvez les pi\xE8ces. R\xE9parez la Souffleuse ensemble.","Pour le charbon, on a creus\xE9 des gouffres. L'eau trouble les cache. Si tu tombes, tu meurs.","Trouve tes amis. Vous gagnez quand vous \xEAtes tous ensemble."]};function nT(){let n=O,e=tT[n.monde];n.conte={t0:performance.now(),k:-1,l:[2,4,...We.mode==="machine"?[0]:[],...n.ctl?[1]:[],3].map(t=>[t,e[t===3&&We.mode!=="machine"?5:t]])},document.body.classList.add("conte"),Y("#annonce").classList.remove("la"),Y("#clic").hidden=!0,Dt.ecrire("conte7_"+n.monde,1)}function hp(){let n=O;!n?.conte||performance.now()-n.conte.t0<500||(n.conte=null,me.uMer.value=0,document.body.classList.remove("conte"),Ze.add(oi),Y("#clic").hidden=an||document.pointerLockElement===ys)}function $d(n,e,t){for(let i=0;i<24;i++){let r=i*2.4+.7,s=n+Math.cos(r)*t,a=e+Math.sin(r)*t;if(Math.abs(O.p.H(s,a)-O.p.H(n,e))<.9&&Mi(O.p,s,a,.7)&&Mi(O.p,(s+n)/2,(a+e)/2,.2))return[s,a]}return[n+t,e]}function iT(n,e){let t=O,i=t.conte,r=t.p,s=Math.max(0,n-i.t0)/1e3,a=6,o=Math.floor(s/a);if(o>=i.l.length)return i.t0=-1e9,hp();let l=s/a-o,[c,f]=i.l[o],h=(n-t.debut)/1e3,u=r.centre.rot,p=[Math.sin(u),Math.cos(u)];if(o!==i.k){if(i.k=o,Ze.remove(oi),Y("#conteur p").textContent=Le(f),Y("#conteur").classList.remove("la"),Y("#conteur").offsetWidth,Y("#conteur").classList.add("la"),me.uVue.value=c===0?10:12,me.uMer.value=0,c===1){let v=r.decors.find(_=>["lampe","meduse"].includes(_.type)),[b,y]=$d(v.x,v.z,1.9),[S,M]=$d(b,y,4.6);i.o={x:b,z:y,cx:S,cz:M},t.ctl.g.position.set(b,r.H(b,y),y),t.ctl.g.rotation.y=Math.atan2(-(S-b),-(M-y)),t.ctl.g.visible=!0,t.ctls.slice(1).forEach(_=>{_.g.visible=!1})}if(c===2){let v=["manege","roue","carillon","epave","phare","baleine"].map(S=>r.reperes.find(M=>M.cle===S)).find(Boolean)??r.reperes[2],b=r.allees.find(([,S])=>S===v)?.[0]??r.centre,y=Math.hypot(b.x-v.x,b.z-v.z)||1;i.o={x:v.x,z:v.z,dx:(b.x-v.x)/y,dz:(b.z-v.z)/y,r:v.r}}if(c===4){let v=r.passages.find(y=>y.rives&&y.type==="pont")??r.passages.find(y=>y.rives),b=v.rives[0];i.o={x:b[0],z:b[2],dx:v.dir[0],dz:v.dir[1],w:Math.hypot(v.rives[1][0]-b[0],v.rives[1][2]-b[2])}}if(c===3){let v=t.joueurs.find(S=>S.corps)??{x:T.x,z:T.z},[b,y]=$d(v.x,v.z,4.4);i.o={x:v.x,z:v.z,cx:b,cz:y},v.corps&&(v.corps.position.set(v.x,r.H(v.x,v.z),v.z),v.corps.rotation.y=Math.atan2(-(b-v.x),-(y-v.z))+.5,v.corps.visible=!0,v.corps.userData.etiq.material.opacity=0,i.j=v)}}let g=r.H,x=(v,b,y,S,M,_)=>{b+=r.HC(v,y),M+=r.HC(S,_),Ze.position.set(v,b,y),Ze.rotation.set(Math.atan2(M-b,Math.hypot(S-v,_-y)),Math.atan2(-(S-v),-(_-y)),0),Ze.updateMatrixWorld()},m=i.o,d=v=>1-l*v;if(c===0){let v=15-l*3,b=-3+l*5;me.uVue.value=11+l*7,x(p[0]*v+p[1]*b,2,p[1]*v-p[0]*b,0,3.1,0)}else if(c===1)x(m.x+(m.cx-m.x)*d(.18),1.15,m.z+(m.cz-m.z)*d(.18),m.x,2.2,m.z),l>.55&&!i.troue&&(i.troue=1,t.ctl.g.userData.frappe=.35,Ot("pince",.25)),t.ctl.g.updateMatrixWorld(),t.ctl.g.userData.animer(e,h,0,Ze);else if(c===2){let v=m.r+9-l*2.5,b=-2+l*4;me.uVue.value=22-l*8,x(m.x+m.dx*v-m.dz*b,2,m.z+m.dz*v+m.dx*b,m.x,2.6,m.z)}else if(c===4){let v=-1.9+l*1.2,b=2.8;me.uVue.value=34-l*12,me.uMer.value=30*Math.max(0,1-Math.max(0,l-.18)*1.7)**2,x(m.x+m.dx*v-m.dz*b,2.1,m.z+m.dz*v+m.dx*b,m.x+m.dx*(m.w*.5)-m.dz*1.2,-4.5+l*1.5,m.z+m.dz*(m.w*.5)+m.dx*1.2)}else x(m.x+(m.cx-m.x)*(1+l*.5),1.6,m.z+(m.cz-m.z)*(1+l*.5),m.x,1.3,m.z),me.uVue.value=12-l*5,i.j&&(i.j.corps.updateMatrixWorld(),l>.3&&!i.cri&&(i.cri=1,i.j.corps.userData.cri=1.2,Ot(ri[i.j.i].cle,.16)),i.j.corps.userData.animer(e,h,0,Ze));t.w.animer(h,Ze.position.x,Ze.position.z),hs()}var qi=n=>(O?.monde??We.monde)!=="abysse"?n:n.replace(/en fumée/g,"en bulles").replace("la fum\xE9e cache","l'eau trouble cache").replace("La fum\xE9e les cache","L'eau trouble les cache").replace("L'air redevient clair","L'eau redevient claire").replace("l'air redeviendra clair","l'eau redeviendra claire").replace("peut chasser la fum\xE9e","peut rendre l'eau claire").replace("et la fum\xE9e a tout recouvert","et la mer est mont\xE9e dessus").replace("La fum\xE9e s'est \xE9cart\xE9e","L'eau s'est \xE9claircie").replace("dans la fum\xE9e qui s'\xE9carte","dans l'eau qui s'\xE9claircit").replace("La fum\xE9e s'en va","L'eau s'\xE9claircit").replace("Fum\xE9e chass\xE9e en","Eau \xE9claircie en").replace("Elle chassera la fum\xE9e.","Elle \xE9claircira l'eau.").replace("perdues dedans","au fond").replace("\xE9claircit la fum\xE9e","\xE9claircit l'eau").replace("La fum\xE9e l","L'eau trouble l").replace("souffler la fum\xE9e","remuer la vase");function rT(n){let e=O,t=e.p,i=t.centre.rot,r={x:Math.sin(i),z:Math.cos(i)},s={x:r.z,z:-r.x},a=e.joueurs.filter(h=>!h.parti),o=a.length,l=(h,u)=>[r.x*h+s.x*u,r.z*h+s.z*u];e.finie=!0,e.banquet={t0:performance.now()+(We.mode==="machine"?10500:0),env:We.mode==="machine"?performance.now():0,a:i,pos:l,n:o,m:n},e.cible&&(e.cible.visible=!1),T.mort=!1,document.body.classList.remove("fantome","noir","discret","troue"),Y("#danger").style.opacity=0,e.w.machine.marche=!0,e.w.machine.p=1,Ze.remove(oi),e.objets.forEach(h=>Xe.remove(h)),e.bulles.forEach(h=>h&&Xe.remove(h));let c=e.banquet.table=Mt.banquet();if(c.position.set(...(h=>[h[0],0,h[1]])(l(8,0))),T.rail=null,e.struct.forEach((h,u)=>{let p=e.S.struct.find(g=>g.i===u);p&&Math.hypot(p.a[0],p.a[2])<26&&(h.visible=!1)}),c.rotation.y=i,Xe.add(c),a.forEach((h,u)=>{let[p,g]=l(6.75,(u-(o-1)/2)*1.42);if(!h.corps){if(h.bernard){let m=Mt.chaise(h.nom,Ai[h.c]);m.position.set(p,0,g),m.rotation.y=i,Xe.add(m),e.banquet.chaise=m;return}h.corps=Mt.bonhomme(Ai[h.c],h.nom,h.i,e.monde==="abysse"),Xe.add(h.corps)}let x=h.corps.userData;x.fantome(!!h.mort),x.porter(null),h.corps.visible=!0,h.corps.position.set(p,0,g),h.corps.rotation.y=i+Math.PI,x.etiq.material.opacity=1,x.salut=2.5}),e.ctl){let[h,u]=l(4.6,(o/2+.4)*1.42+.9);e.ctl.g.position.set(h,0,u),e.ctl.g.rotation.y=i+Math.PI-.5,e.ctl.g.visible=!0}let f=e.monde==="abysse";for(let h=0;h<44;h++){let u=h%2?1:-1,p=h%3===0,g=u*(p?8.5+Math.random()*9:6+Math.random()*9),x=p?-4+Math.random()*16:5+Math.random()*10,[m,d]=l(x,g);(!p||Mi(t,m,d,1))&&e.w.planter(p?f?h%2?"corail":"algues":"arbre":f?"etoiles":"fleurs",m,d,p?.95:1.1,1.5+h*.13)}e.w.machine.marche=!0,e.banquet.env?(e.w.clair(),Y("#banquet").classList.add("envol"),Y("#titreB").textContent=Le("La Souffleuse repart\xA0!"),Y("#sousB").textContent=Le(qi("L'air redevient clair.")),bs("banquet"),up(),setTimeout(()=>O===e&&Wg(e,o),10500)):Wg(e,o)}function Wg(n,e){Y("#banquet").classList.remove("envol"),up(),Y("#titreB").textContent=Le("\xC0 table !"),Y("#sousB").textContent=Le(n.joueurs.some(t=>t.bernard)?`Vous \xE9tiez ${e-1}. La chaise de Bernard est vide.`:n.ctl?"M\xEAme le Contr\xF4leur est invit\xE9.":"Vous \xEAtes tous l\xE0."),bs("banquet")}function sT(n,e){if(n<O.banquet.t0)return aT(n,e);let t=O,i=t.banquet,r=(n-i.t0)/1e3,s=(n-t.debut)/1e3,a=Math.tan(Ze.fov*Math.PI/360),o=innerWidth/innerHeight,l=Math.max(3.6,i.n*.71+(o<.8?.7:1.9)),c=Math.max(l/(a*o),5.2)+Math.max(0,5-r)*.9,f=Math.sin(r*.18)*.9,[h,u]=i.pos(8+c,f);Mt.aube(t.monde,i.env?.9:Math.max(0,Math.min(.9,(r-1.2)/7))),me.uVue.value+=((i.env?120:Math.max(44,c*2.4))-me.uVue.value)*(1-Math.exp(-e*.45)),Ze.position.set(h,2.3+c*.07,u),Ze.rotation.set(-.02-.07+(o<.8?.03:.05),i.a+Math.atan2(f,c)*.9,0),Ze.updateMatrixWorld(),t.joueurs.forEach((p,g)=>{if(!p.corps||p.parti)return;let x=p.corps.userData;(r/.9+g*.37)%4<1.6&&(x.cri=Math.max(x.cri,.3)),p.corps.updateMatrixWorld(),x.animer(e,s,0,Ze),p.corps.position.y=.42+Math.abs(Math.sin(r*Math.PI/.9+g))*.09}),i.table.updateMatrixWorld(),i.table.userData.animer?.(s),i.chaise?.updateMatrixWorld(),i.chaise?.userData.animer?.(s),t.ctl&&(t.ctl.g.updateMatrixWorld(),t.ctl.g.userData.animer(e,s,0,Ze),t.ctl.g.rotation.z=Math.sin(r*Math.PI/.9)*.05),t.w.animer(s,h,u),hs()}function aT(n,e){let t=O,i=t.banquet,r=Math.min(1,(n-i.env)/1e4),s=(n-t.debut)/1e3,a=r*r*(3-2*r),o=Math.max(0,Math.min(1,(r-.12)/.6)),l=o*o*(3-2*o),c=9+34*a,f=i.a+.5-1.5*a,h=Math.sin(f)*c,u=Math.cos(f)*c,p=2.4+27*a;me.uVue.value=13+122*l*l,me.uMer.value=46*l,Mt.aube(t.monde,.9*l),Ze.position.set(h,p,u),Ze.rotation.set(Math.atan2(3-p-3*a,c)*(1-.18*a),f,0),Ze.updateMatrixWorld(),t.joueurs.forEach(g=>{g.corps&&!g.parti&&(g.corps.updateMatrixWorld(),g.corps.userData.animer(e,s,0,Ze))}),i.table.updateMatrixWorld(),i.table.userData.animer?.(s),i.chaise?.updateMatrixWorld(),i.chaise?.userData.animer?.(s),t.ctl&&(t.ctl.g.updateMatrixWorld(),t.ctl.g.userData.animer(e,s,0,Ze)),t.w.animer(s,h,u),hs()}var Gr=!1,Xd=0;function ba(n){if(!(!O||n===Gr)){if(n&&T.rail?.t==="aide")return T.rail=null,Vt({t:"lacheAide"});if(!(n&&T.rail&&T.rail.t!=="wagon")){if(n){let e=zu(O.p,O.S,vv(),We.mode,O.joueurs);if(!e||e.a==="non")return}Gr=n,Vt({t:"agir",d:n})}}}function oT(){if(!O||O.banquet||T.mort||Xd)return;if(O.S?.bocaux.some(t=>t.q===Ue))return Vt({t:"ouvrir"});if(T.bocaux<1)return fr("Plus de bocal","Marche dans une bulle pour en trouver",4);let n=O,e=t=>{T.bocaux--,Ot("bocalPose",.4),Vt({t:"bocal",s:t}),Wn("<span>Ton bocal est pos\xE9. Rappuie pour l'ouvrir \xE0 distance.</span>")};if(!wi||Ei)return Ot(ri[n.joueurs.find(t=>t.id===Ue).i].cle,.12),e(null);Xd=1,fr("Parle dans le bocal","Ta voix restera dedans",3),setTimeout(()=>{Xd=0,O===n&&!T.mort&&wi&&e(wi.prendre(3))},3e3)}function lT(n){if(!We.voleur||!wi||Ei||n-Hg<400)return;Hg=n;let e=O;jd()&&(e.parole=(e.parole||0)+1),e.parole>=3&&n>(e.vole||0)&&(e.parole=0,e.vole=n+2e4,setTimeout(()=>O===e&&wi&&Vt({t:"voix",s:wi.prendre(2.5)}),700))}var vv=()=>({id:Ue,x:T.x,z:T.z,y:T.y,cap:T.cap,mort:T.mort,bas:T.discret,tr:T.traitre});function cT(){let n=T.rail&&T.rail.t!=="wagon"?null:zu(O.p,O.S,vv(),We.mode,O.joueurs),e=Y("#agir"),t=O.trav;if(e.hidden=!n,!n)return;n.a==="reveiller"?T.souf=Gr?Math.min(1,(T.souf||0)+.035):0:T.souf=0;let i=n.a==="demarrer"?t[1]:n.a==="ranimer"?t[0]:0,r=n.a==="demarrer"&&t[2]<t[3]&&Gr?`Il manque des bras : ${t[2]} sur ${t[3]}`:n.x;e.dataset.x!==r&&(e.dataset.x=r,e.querySelector("span").textContent=Le(r),e.querySelector("kbd").textContent=n.tenir?Le("Maintiens E"):"E",e.classList.toggle("faible",!!n.faible)),e.style.setProperty("--p",`${i*100}%`)}function fp(n){!O||performance.now()-zg<1200||(zg=performance.now(),Vt({t:"mot",k:n,l:n===0?sv():void 0}),Y("#mots").classList.remove("ouvert"))}var Ho=new Set,hn=null,dr=null;addEventListener("keydown",n=>{if(n.target.matches("input,select")||(Ho.add(n.code),!O)||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.repeat))return;if(O.conte)return hp();n.code==="Space"&&pp(),n.code==="KeyQ"&&Xu(),n.code==="KeyE"&&ba(!0),(n.key==="n"||n.key==="N")&&Rv(),n.code==="KeyC"&&(T.discret=!T.discret),n.code==="KeyF"&&T.traitre&&Vt({t:"faux"}),(n.code==="KeyM"||n.key==="m")&&cv();let e=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(n.code);e>=0&&fp(e)});addEventListener("keyup",n=>{Ho.delete(n.code),n.code==="KeyE"&&ba(!1)});addEventListener("blur",()=>{Ho.clear(),ba(!1)});for(let[n,e]of[["pointerdown",!0],["pointerup",!1],["pointercancel",!1],["pointerleave",!1]])Y("#agir").addEventListener(n,()=>ba(e));Y("#agir").addEventListener("contextmenu",n=>n.preventDefault());Y("#faux").onclick=()=>Vt({t:"faux"});var ys=Y("#vue"),dp=n=>n.target.closest("#conteur,button,input,label,select,details,dialog,#clic a");Y("#jeu").addEventListener("contextmenu",n=>n.preventDefault());Y("#jeu").addEventListener("mousedown",n=>{if(!(!O||an||dp(n))&&n.button!==2&&!n.button)if(document.pointerLockElement!==ys)try{ys.requestPointerLock()?.catch?.(()=>{})}catch{}else Xu()});document.addEventListener("pointerlockchange",()=>{Y("#clic").hidden=an||document.pointerLockElement===ys});document.addEventListener("mousemove",n=>{document.pointerLockElement===ys&&xv(n.movementX*.0022,n.movementY*.0022)});function xv(n,e){T.cap-=n*ko,T.tang=Math.max(-.9,Math.min(1.1,T.tang-e*ko))}Y("#jeu").addEventListener("touchstart",n=>{if(!dp(n)){for(let e of n.changedTouches)if(e.clientX<innerWidth/2&&!hn){hn={id:e.identifier,x0:e.clientX,y0:e.clientY,x:0,y:0};let t=Y("#manche");t.style.left=e.clientX+"px",t.style.top=e.clientY+"px",t.classList.add("la")}else dr||(dr={id:e.identifier,x:e.clientX,y:e.clientY});n.preventDefault()}},{passive:!1});Y("#jeu").addEventListener("touchmove",n=>{for(let e of n.changedTouches){if(hn?.id===e.identifier){let t=e.clientX-hn.x0,i=e.clientY-hn.y0,r=Math.hypot(t,i),s=Math.min(1,56/(r||1));hn.x=t*s/56,hn.y=i*s/56,hn.fond=r>74,Y("#manche i").style.transform=`translate(${t*s}px,${i*s}px)`}dr?.id===e.identifier&&(xv((e.clientX-dr.x)*.0062,(e.clientY-dr.y)*.004),dr.x=e.clientX,dr.y=e.clientY)}dp(n)||n.preventDefault()},{passive:!1});for(let n of["touchend","touchcancel"])Y("#jeu").addEventListener(n,e=>{for(let t of e.changedTouches)hn?.id===t.identifier&&(hn=null,Y("#manche").classList.remove("la"),Y("#manche i").style.transform=""),dr?.id===t.identifier&&(dr=null)});Y("#cri").onclick=Xu;Y("#ouvrirMots").onclick=()=>Y("#mots").classList.toggle("ouvert");Ln("[data-mot]").forEach(n=>{n.onclick=()=>fp(+n.dataset.mot)});Y("#pause").onclick=()=>{Y("#clic").hidden=!Y("#clic").hidden};Y("#reprendre").onclick=()=>{if(an)Y("#clic").hidden=!0;else try{ys.requestPointerLock()?.catch?.(()=>{Y("#clic").hidden=!0})}catch{Y("#clic").hidden=!0}};var Yd=1.65,Jd=performance.now(),Hr=0,qg=0,$g=0,Zd=0,Kd=0,Bo=0;function pp(){if(!(!O||O.banquet||T.mort)&&T.rail?.t!=="wagon"){if(T.rail?.t==="aide"){T.rail=null,Vt({t:"lacheAide"});return}if(T.rail){T.rail=null,T.vy=3;return}T.y>$i(T.x,T.z)+.04||(T.vy=performance.now()<T.ressort?9.6:5.7,T.y+=.05,performance.now()<T.ressort&&Ot("bulle",.25,!1,.8))}}function $i(n,e){let t=O,i=t.p.H(n,e);if(T.mort)return t.p.HC(n,e);for(let r of t.p.obstacles)if(r.h){let s=r.y0+r.h;s>i&&T.y>=s-.22&&Math.hypot(n-r.x,e-r.z)<r.r+.12&&(i=s)}for(let r of[...t.p.ponts.filter((s,a)=>t.S&&Ou(t.S,a)),...t.S?.struct??[]])if(r.m==="pont"){let s=r.b[0]-r.a[0],a=r.b[2]-r.a[2],o=s*s+a*a,l=((n-r.a[0])*s+(e-r.a[2])*a)/o;if(l<-.04||l>1.04||Math.hypot(n-r.a[0]-s*l,e-r.a[2]-a*l)>(r.l??.62))continue;let c=r.a[1]+(r.b[1]-r.a[1])*Math.max(0,Math.min(1,l))+.1;c>i&&T.y>=c-.6&&(i=c)}for(let r of t.joueurs)if(r.id!==Ue&&r.bas&&!r.mort&&!r.parti){let s=(r.y??0)+1.25;s>i&&T.y>=s-.3&&Math.hypot(n-r.x,e-r.z)<.55&&(i=s)}return i}var mp=(n,e)=>{let t=O.p;return t.H(n,e)<t.dessus(n,e)-.35&&$i(n,e)<t.dessus(n,e)-.35};function ku(n,e){let t=O.p.H(n,e);Object.assign(T,{x:n,z:e,y:t,vy:0,rail:null,tombe:!1,chute:-99}),Bo=t}function uT(){if(T.mort)return;let n=O.p;!T.rail&&T.vy===0&&!n.bord(T.x,T.z,.7)&&(T.sur=[T.x,T.z]),!T.rail&&!T.tombe&&T.y<n.dessus(T.x,T.z)-9?(T.tombe=performance.now(),Vt({t:"chute",x:T.sur?.[0],z:T.sur?.[1]})):T.tombe&&performance.now()-T.tombe>2500&&(T.tombe=!1)}function hT(n){if(T.rail||T.mort||T.vy!==0||T.discret&&O.p.bord(T.x,T.z,1.2))return;let e=O.p.H,t=.3,i=(e(T.x+t,T.z)-e(T.x-t,T.z))/(2*t),r=(e(T.x,T.z+t)-e(T.x,T.z-t))/(2*t),s=Math.hypot(i,r);if(s<1.25||T.y>e(T.x,T.z)+.06)return;let a=2.6*n;T.x-=i/s*a,T.z-=r/s*a,T.y=Math.min(T.y,$i(T.x,T.z)+.02)}function yv(n){if(hT(n),uT(),T.rail)return;let e=$i(T.x,T.z);if(T.mort){T.y=e,T.vy=0;return}if(T.vy>0||T.y>e+(T.vy===0?.42:.001)){let t=T.y;if(T.vy-=15*n,T.y+=T.vy*n,T.chute=Math.max(T.chute??-99,t),T.vy<=0&&T.y<=e){let i=(T.chute??e)-e;T.y=e,T.vy=0,T.chute=-99,(!T.discret||i>1.6)&&(Ot(Lr(Yu(T.x,T.z)),i>2?.09:.03),Vt({t:"bond"})),i>2&&(T.sonne=performance.now()+Math.min(900,i*170))}}else T.y=e,T.vy=0}function fT(n){let e=Math.hypot(n.a[0]-T.x,n.a[2]-T.z)<Math.hypot(n.b[0]-T.x,n.b[2]-T.z),t=e?n.a:n.b,i=e?n.b:n.a,r=Math.hypot(t[0]-i[0],t[1]-i[1],t[2]-i[2]);T.rail={t:"corde",a:t,b:i,u:.3/r,l:r,v:0},T.discret=!1,T.vy=0,mT()}function dT(){}function _v(){}function pT(n){let e=O;e.cables=e.cables.filter(t=>{let i=(n-t.t0)/1e3;if(t.rail?T.rail!==t.rail:i>1.1)return Xe.remove(t.g),!1;let r=t.de(),s=Math.min(1,i/.16);return t.g.userData.tendre(r,r.map((a,o)=>a+(t.b[o]-a)*s)),!0})}function mT(){Gr=!0,ba(!1)}function gT(n,e,t,i,r){if(T.rail.t==="wagon"){let u=O,[p,g,x]=Oo(u.p,u.wag?.u??0);T.x=p,T.z=x,T.y=g+.75,T.bouge=!1;return}if(T.rail.t==="aide"){let u=O,p=u.S?.objets.find(v=>v.i===T.rail.o),g=p&&u.joueurs.find(v=>v.id===p.q);if(!g){T.rail=null;return}let x=g.x+Math.sin(g.cap)*3.4,m=g.z+Math.cos(g.cap)*3.4,d=1-Math.exp(-n*6);($i(x,m)>u.p.dessus(x,m)-1||u.p.vide(T.x,T.z))&&(T.x+=(x-T.x)*d,T.z+=(m-T.z)*d),T.y=$i(T.x,T.z),T.cap=Math.atan2(-(g.x-T.x),-(g.z-T.z)),T.bouge=g.bouge>0;return}let s=T.rail,a=[s.b[0]-s.a[0],s.b[1]-s.a[1],s.b[2]-s.a[2]],o=u=>[s.a[0]+a[0]*u,s.a[1]+a[1]*u,s.a[2]+a[2]*u];if(s.t==="grappin"){if(s.att-=n,s.att>0)return;T.bouge=T.course=!0,s.u=Math.min(1,s.u+13*n/s.l);let u=o(s.u),p=1-(1-s.u)**2;T.x=u[0],T.z=u[2],T.y=Math.max(s.a[1]+a[1]*p+Math.sin(Math.PI*s.u)*1.2,O.p.H(u[0],u[2])),s.u>=1&&(T.rail=null,T.vy=0,T.y=Math.max(s.b[1],O.p.H(T.x,T.z)),T.chute=-99,Ot(Lr(Yu(T.x,T.z)),.05));return}if(s.t==="corde"){let u=Math.hypot(a[0],a[2])||1,p=(-i*a[0]-r*a[2])/u,g=Math.abs(p)<.12?s.sens??1:Math.sign(p);s.sens=g;let x=-t*g,m=a[1]/s.l*Math.sign(x||1),d=x*(T.course?5:3.4)*(1-Math.max(-.5,Math.min(.5,m*1.6)));s.v+=(d-s.v)*Math.min(1,n*7),s.u+=s.v*n/s.l,T.bouge=Math.abs(x)>.15,Hr+=Math.abs(s.v)*n;let v=o(Math.max(0,Math.min(1,s.u)));if(T.x=v[0],T.z=v[2],T.y=v[1]-2.25+Math.sin(Hr*3)*.035,s.u>=1||s.u<=0){let b=s.u>=1?1:-1;T.x+=a[0]/u*.6*b,T.z+=a[2]/u*.6*b,O.p.vide(T.x,T.z)&&(T.x=v[0],T.z=v[2]),T.rail=null,T.vy=0,T.chute=-99,T.y=Math.max(T.y,O.p.H(T.x,T.z))}return}let l=e*r+t*i,c=-e*i+t*r,f=Math.hypot(a[0],a[2])||1,h=(l*a[0]+c*a[2])/f;if(T.bouge=Math.abs(h)>.15,s.u+=h*(T.course?3:2.2)*n/s.l,Hr+=Math.abs(h)*n*2.4,Hr>1&&(Hr=0,Ot("barreau",.07,!1,.9+Math.random()*.2)),s.u>=1)T.x=s.b[0]+a[0]/f*.45,T.z=s.b[2]+a[2]/f*.45,T.y=Math.max(s.b[1],O.p.H(T.x,T.z)),T.rail=null,T.vy=0;else if(s.u<=0)T.x=s.a[0]-a[0]/f*.4,T.z=s.a[2]-a[2]/f*.4,T.y=O.p.H(T.x,T.z),T.rail=null,T.vy=0;else{let u=o(s.u);T.x=u[0],T.z=u[2],T.y=u[1]}}function vT(n,e){for(let t of O.S?.struct??[]){if(t.m!=="mur")continue;let i=t.b[0]-t.a[0],r=t.b[2]-t.a[2],s=Math.hypot(i,r)||1,a=(n*i+e*r)/s,o=Math.hypot(i,t.b[1]-t.a[1],r);if(a>.5&&Math.hypot(t.a[0]-T.x,t.a[2]-T.z)<.95&&Math.abs(t.a[1]-T.y)<.8)return T.rail={t:"mur",a:t.a,b:t.b,u:.01,l:o},!0;if(a<-.5&&Math.hypot(t.b[0]-T.x,t.b[2]-T.z)<.9&&Math.abs(t.b[1]-T.y)<.8)return T.rail={t:"mur",a:t.a,b:t.b,u:.99,l:o},!0}return!1}function bv(n){let e=(...b)=>b.some(y=>Ho.has(y))?1:0,t=e("KeyD")-e("KeyA"),i=e("KeyS","ArrowDown")-e("KeyW","ArrowUp");T.cap+=(e("ArrowLeft")-e("ArrowRight"))*2*n,hn&&(t=hn.x,i=hn.y);let r=Math.hypot(t,i),s=Math.sin(T.cap),a=Math.cos(T.cap);if(T.rail)return T.course=!!e("ShiftLeft","ShiftRight")||!!hn?.fond,gT(n,r>1?t/r:t,r>1?i/r:i,s,a);if(T.bouge=r>.15&&!Gr&&performance.now()>(T.fige||0),T.course=!!e("ShiftLeft","ShiftRight")||!!hn?.fond,T.course&&T.bouge&&(T.discret=!1),hn?T.discret=r<.6:an&&!T.accroupi&&(T.discret=!1),!T.bouge)return;let o=O.p.etang,l=Math.hypot(T.x-o.x,T.z-o.z)<o.r,c=T.porte==="echelle",f=c&&O.S?.objets.some(b=>b.q===Ue&&b.aide),h=(c&&!f&&!T.mort?.42:1)*(T.mort?T.course?8:5.5:T.course?c?5:T.porte?5.6:6.6:T.discret?1.9:4)*(l&&!T.mort?.55:1)*(performance.now()<(T.sonne||0)?.35:1)*(hn&&T.discret?1:Math.min(1,r))/r,u=t*a+i*s,p=-t*s+i*a;if(!T.mort&&vT(u/r,p/r))return;let g=O.p.H,x=h*r*n,m=Math.max(1,Math.ceil(x/.14)),d=(b,y)=>{if(T.mort)return!0;if(T.discret&&T.vy===0&&mp(b,y)&&$i(b,y)<T.y-.005)return!1;let S=Math.hypot(b-T.x,y-T.z),M=$i(b,y);return M-T.y<=(M>g(b,y)+.03?.34:.015+S*1.05)};for(let b=0;b<m;b++){let y=u*h*n/m,S=p*h*n/m;if(d(T.x+y,T.z+S))T.x+=y,T.z+=S;else if(d(T.x+y,T.z))T.x+=y;else if(d(T.x,T.z+S))T.z+=S;else break;if(T.vy===0){let M=$i(T.x,T.z);(M>T.y||T.y-M<.3)&&(T.y=M)}}for(let b of O.p.obstacles){if(T.mort||b.h&&T.y>=b.y0+b.h-.22)continue;let y=T.x-b.x,S=T.z-b.z,M=Math.hypot(y,S),_=b.r+.4;if(M<_&&M>0){let E=b.x+y/M*_,R=b.z+S/M*_;T.x=E,T.z=R,g(E,R)>T.y&&T.vy===0&&(T.y=g(E,R))}}let v=Math.hypot(T.x,T.z);v>bn-.6&&(T.x*=(bn-.6)/v,T.z*=(bn-.6)/v),Hr+=x,Hr>1.8&&!T.mort&&(Hr=0,T.course&&Ot(Lr(Yu(T.x,T.z)),.022,!1,.9+Math.random()*.2))}function Yu(n,e){let t=O.p.etang;return Math.hypot(n-t.x,e-t.z)<t.r?"eau":O.monde==="abysse"?"sable":Co(O.p,n,e)?"gravier":"herbe"}function Mv(n){if(requestAnimationFrame(Mv),n-Jd<(O?15:31))return;let e=n-Jd,t=Math.min(.1,e/1e3);if(Jd=n,!O){if(Yn&&!Y("#fin.actif")){let u=n/1e3;Ze.position.x=Math.sin(u*.25)*.35,Yn.animer(u,0,0),ps.forEach(p=>{p.updateMatrixWorld(),p.userData.animer(t,u,0,Ze)}),hs()}return}if(gs!=="papier"&&Br==="beau"&&!document.hidden&&!Vr.has("test")&&(Kd++,e>36&&Zd++,Kd>240&&(Zd>150&&(Lu("leger"),Dt.ecrire("qualite","leger"),Wn("Image all\xE9g\xE9e pour rester fluide")),Kd=Zd=0)),O.banquet){sT(n,t);return}if(O.conte){iT(n,t);return}bv(t),yv(t);let i=(n-O.debut)/1e3,r=O,s=r.joueurs.find(u=>u.id===Ue);Object.assign(s,{x:T.x,z:T.z,cap:T.cap,bouge:rv(),mort:T.mort,y:T.y,bas:T.discret&&!T.mort});let a=pv(),o=Zg[We.vue]*(T.mort?2:n<(r.clair||0)?2.8:1)*(T.traitre?1.25:1)*(1+.22*(r.S?.faits.length??0))*(r.S?.reveils.some(u=>{let p=r.p.reperes.find(g=>g.cle===u);return Math.hypot(p.x-T.x,p.z-T.z)<p.r+22})?1.7:1)*(T.rail?.t==="corde"?1.9:1+.16*Math.max(0,Math.min(5,T.y-.6))+.45*Math.max(0,Math.min(1.3,T.y-r.p.H(T.x,T.z)))),l=T.mort?0:r.p.dessus(T.x,T.z)-T.y;l>1.5?me.uVue.value+=(Math.max(3,9-l)-me.uVue.value)*(1-Math.exp(-t*9)):me.uVue.value+=(o-me.uVue.value)*(1-Math.exp(-t*2.5)),me.uMer.value+=((r.S?.faits.length??0)*.9+(n<(r.clair||0)?5:0)-me.uMer.value)*(1-Math.exp(-t*1.2)),pT(n),r.joueurs.forEach((u,p)=>{if(u.id===Ue||u.parti)return;if(u.bernard){u.x=u.tx,u.z=u.tz,u.src.placer(u.x,u.z);return}let g=1-Math.exp(-t*12);u.x+=(u.tx-u.x)*g,u.z+=(u.tz-u.z)*g;let x=(u.tcap-u.cap)%6.2832;x>Math.PI&&(x-=6.2832),x<-Math.PI&&(x+=6.2832),u.cap+=x*g;let m=u.corps.userData,d=Math.hypot(u.x-T.x,u.z-T.z),v=Math.hypot(u.x-a.x,u.z-a.z);u.bot&&(u.y=Math.max(r.p.H(u.x,u.z),r.p.vide(u.x,u.z)?r.p.dessus(u.x,u.z):-99)),u.ys=(u.ys??u.y)+(u.y-(u.ys??u.y))*Math.min(1,t*14),u.corps.position.set(u.x,u.ys,u.z),u.corps.rotation.y=u.cap,u.corps.visible=d<me.uVue.value&&d>.75,m.etiq.material.opacity=Math.max(0,Math.min(1,(me.uVue.value*.7-d)/2)),u.corps.visible&&(u.corps.updateMatrixWorld(),m.animer(t,i,u.bouge,Ze)),u.bouge&&(u.foulee=(u.foulee||0)+t*(u.bouge===2?3.1:1.95),u.foulee>1&&(u.foulee=0,v<6&&u.bouge<3&&!u.mort&&u.pieds.jouer(Lr(Yu(u.x,u.z)),{v:u.bouge===2?.5:.28,vitesse:.94+Math.random()*.12}))),Math.abs(u.x-u.src.x)+Math.abs(u.z-u.src.z)>.01&&(u.src.placer(u.x,u.z),u.pieds.placer(u.x,u.z)),xs.get(u.id)?.s.placer(u.x,u.z)});for(let u of r.fonds)if(u.s.proch&&i>u.s.proch){let[p,g]=u.o.son.toutes;u.s.proch=i+p+Math.random()*(g-p),u.s.jouer(u.o.cle)}for(let u of r.objets.values()){let p=u.userData,g=Math.hypot(u.position.x-a.x,u.position.z-a.z);u.visible=Math.hypot(u.position.x-T.x,u.position.z-T.z)<me.uVue.value*3.2,u.visible&&p.animer(i,p.pose)}let c=r.S?.objets.find(u=>u.q===Ue);r.fil&&(Xe.remove(r.fil),r.fil=null),c?.anc&&n-(r.tFil||0)>0&&(r.fil=Mt.corde(c.anc,[T.x-Math.sin(T.cap)*.5,T.y+1.25,T.z-Math.cos(T.cap)*.5]),r.fil.children[0].visible=!1,Xe.add(r.fil));for(let u of r.bulles)u&&(u.visible=Math.hypot(u.position.x-T.x,u.position.z-T.z)<me.uVue.value,u.visible&&u.userData.animer(i));q1(t,i);let f=0;for(let u of r.ctls)if(u.but){let[p,g,x,m]=u.but,d=u.x>900?1:1-Math.exp(-t*9),v=u.x;u.x+=(p-u.x)*d,u.z+=(g-u.z)*d;let b=(x-u.cap)%6.2832;b>Math.PI&&(b-=6.2832),b<-Math.PI&&(b+=6.2832),u.cap+=b*d;let y=Math.hypot(u.x-T.x,u.z-T.z),S=Math.hypot(u.x-a.x,u.z-a.z);u.ys=(u.ys??0)+(Math.max(r.p.H(u.x,u.z),r.p.vide(u.x,u.z)?r.p.dessus(u.x,u.z):-99)-(u.ys??0))*Math.min(1,t*10),u.g.position.set(u.x,u.ys,u.z),u.g.rotation.y=u.cap,u.g.visible=y<55,u.g.userData.lanterne?.(m),u.g.userData.halo&&u.g.userData.halo.scale.setScalar(1+Math.min(4,y/9)),u.g.visible&&(u.g.updateMatrixWorld(),u.g.userData.animer(t,i,m===2?2:m===1?3:0,Ze,m),gs!=="papier"&&(u.g.position.y+=u.ys,u.g.updateMatrixWorld())),u.s.placer(u.x,u.z),m<3&&i>u.pas&&(u.n=(u.n||0)+1,m===1?(u.pas=i+.8,S<26&&$n("ctl",'<i class="rond"></i>',"Le Contr\xF4leur \xE9coute",!0)):(u.pas=i+(m===2?.36:1.1),S<26&&(u.s.jouer(Lr("pasC"),{v:m===1?.5:.34,vitesse:.95+Math.random()*.1}),u.n%2===0&&u.s.jouer("pince",{v:.34,quand:.16}),$n("ctl",'<i class="rond"></i>',m===2?"Le Contr\xF4leur fonce !":`Contr\xF4leur ${S<8?"tout pr\xE8s":S<16?"proche":"au loin"}`,S<16||m===2)))),f=Math.max(f,!T.mort&&!T.traitre&&m<3?Math.max(0,Math.min(1,(13-y)/9)):0)}if(Y("#danger").style.opacity=f.toFixed(2),r.w.machine&&(r.w.machine.p=r.trav[1]),lT(n),n-(r.act||0)>70&&(r.act=n,cT(),eT(),!T.mort&&!T.rail&&T.vy===0&&We.vue!=="noir")){let u=-Math.sin(T.cap),p=-Math.cos(T.cap);[.7,1.4,2.1].some(g=>mp(T.x+u*g,T.z+p*g)&&r.p.vide(T.x+u*g,T.z+p*g))&&$n("vide",'<i class="rond"></i>',"Attention, le vide",!0)}hu(a.x,1.6,a.z,T.cap),n-qg>90&&(qg=n,ud(a.x,a.z,T.cap,r.p.obstacles));let h=T.bouge?Math.sin(n*(T.course?.016:.011)):0;if(Yd+=((T.discret?1.2:T.mort?2:1.65)-Yd)*Math.min(1,t*7),Bo+=(T.y-Bo)*(T.rail||T.vy!==0?1:1-Math.exp(-t*16)),Ze.position.set(T.x,Yd+Bo+(T.mort?Math.sin(i*1.4)*.08:h*.035),T.z),Ze.rotation.set(T.tang,T.cap,0),We.vue!=="noir"){let u=Math.max(0,1-(n-Hu)/900),p=innerWidth<innerHeight?.06:an?.24:.46;oi.position.set(p-u*.14,-.4+u*.14+Math.abs(h)*.012+Math.sin(i*1.5)*.004,-.72),oi.rotation.set(u*.5+Math.sin(n*.03)*u*.1,.25,0),oi.visible=!T.mort,r.w.animer(i,T.x,T.z),hs()}n-$g>400&&($g=n,Sv(i))}var Ti=n=>`<i class="jeton" style="--c:${Ai[n.c]}"></i>`;function xT(){Y("#amis").innerHTML=O.joueurs.filter(n=>n.id!==Ue).map(n=>`<li data-ami="${st(n.id)}" style="--c:${Ai[n.c]}"><img src="${In["inst"+n.i]}" alt="${ri[n.i].nom}"><div><b>${st(n.nom)}</b><span></span></div></li>`).join(""),Sv(0)}function ms(){if(O?.banquet||(O&&up(),!O))return;let n=O.joueurs.filter(s=>!s.parti),e=Wu(Vu(O)),t=performance.now();for(let s of O.joueurs){if(s.id===Ue)continue;let a=Y(`[data-ami="${CSS.escape(s.id)}"]`);if(!a)continue;let o=e.find(u=>u.includes(s)),l=o?.filter(u=>u!==s)??[],c,f="";if(s.parti)c="parti",f="parti";else if(s.mort)c="mort, \xE0 ranimer",f="mort";else if(l.some(u=>u.id===Ue))c="avec toi",f="ici";else if(s.mot&&t-s.motA<9e3)c=s.mot;else if(s.criA&&t-s.criA<45e3){let u=Math.round((t-s.criA)/1e3);c=`${u<3?"t'appelle":`a appel\xE9 il y a ${u} s`}${We.aide?`, ${s.criD}`:""}`}else c=ri[s.i].nom;!f&&l.length&&!(s.mot&&t-s.motA<9e3)&&(c=`avec ${l.map(u=>u.nom).join(", ")}`),s.porte&&!f&&!(s.mot&&t-s.motA<9e3)&&(c=`porte ${Cn[s.porte]}`);let h=a.querySelector("span");c=Le(qi(c)),h.textContent!==c&&(h.textContent=c),a.classList.toggle("ici",f==="ici"),a.classList.toggle("parti",f==="parti"||f==="mort"),a.classList.toggle("parle",(xs.get(s.id)?.niv()??0)>.03)}let i=e.sort((s,a)=>a.length-s.length).map(s=>`<span class="${s.some(a=>a.id===Ue)?"moi":""}">${s.map(Ti).join("")}</span>`).join("");Y("#groupes").innerHTML!==i&&(Y("#groupes").innerHTML=i);let r=O.S;Y("#compte").textContent=Le(We.mode==="machine"&&r?`Pi\xE8ces pos\xE9es : ${r.faits.length} sur ${r.besoin.length}`:`${e[0]?.length>1?e[0].length:0} sur ${n.length} r\xE9unis`),Y("#groupes").hidden=We.mode==="machine"}function Sv(n){if(!O)return;Y("#chrono").textContent=fs(n);let e=sv();Y("#lieu").textContent=Le(T.mort?"Mort":T.discret?"\xC0 pas de loup":e==="*allee"?`Sur ${av()}`:e==="*herbe"?`Dans ${ov()}`:e==="falaise"?"En haut d'un rocher":e==="vide"?"Au bord du vide":"Pr\xE8s "+O.p.reperes.find(i=>i.cle===e).le),Y("#moiCarte").classList.toggle("parle",!Ei&&(Gu?.()??0)>.03),mv(),document.body.classList.toggle("discret",T.discret);let t=O.S?.bocaux.some(i=>i.q===Ue);ms()}function Wn(n){let e=document.createElement("li");e.innerHTML=Le.html(qi(n));let t=Y("#journal");for(t.append(e);t.children.length>4;)t.firstChild.remove();setTimeout(()=>e.classList.add("vieux"),7e3),setTimeout(()=>e.remove(),8e3)}function bs(n){Ln(".ecran").forEach(e=>e.classList.toggle("actif",e.id===n)),document.body.dataset.ecran=n,n!=="jeu"&&document.pointerLockElement&&document.exitPointerLock(),(n==="accueil"||n==="salon")&&(ap(),op(),$u())}var Xg;function _s(n){let e=Y("#dire");e.textContent=Le(n),e.hidden=!1,clearTimeout(Xg),Xg=setTimeout(()=>{e.hidden=!0},5e3)}var Yg;function Si(n,e=""){let t=Y("#annonce");t.innerHTML=`${st(Le(qi(n)))}<small>${st(Le(qi(e)))}</small>`,t.classList.add("la"),clearTimeout(Yg),Yg=setTimeout(()=>t.classList.remove("la"),3800)}var gp=()=>Y("#nom").value.trim()||"Anonyme";function Tv(){for(let n of Ln("[data-ping]")){let e=_a[n.dataset.ping];n.textContent=e?`${e} ms`:"",n.classList.toggle("lent",e>180)}}function vp(){Y("#code").textContent=ai||"SOLO",Y("#codeT").hidden=Y("#copier").hidden=!ai;let n=dt.find(r=>r.id===Ue),e=dt.filter((r,s)=>s&&r.pret).length;Y("#joueurs").innerHTML=Array.from({length:ep},(r,s)=>{let a=dt[s];if(!a)return ai?`<li class="vide">${Le("Place libre")}</li>`:"";let o=[s===0&&ai&&"h\xF4te",a.id===Ue&&"toi",a.micro&&"micro",a.tel&&"t\xE9l\xE9phone"].filter(Boolean).map(l=>Le(l)).join(", ");return`<li style="--c:${Ai[a.c]}"><img src="${In["inst"+a.i]}" alt=""><div><b>${st(a.nom)}</b><span>${o||Le(ri[a.i].nom)}</span></div><em data-ping="${s?st(a.id):""}"></em>${s?`<strong class="${a.pret?"oui":""}">${Le(a.pret?"Pr\xEAt":"Pas pr\xEAt")}</strong>`:""}</li>`}).join(""),Tv(),Y("#instr").innerHTML=ri.map((r,s)=>{let a=dt.find(o=>o.i===s&&o.id!==Ue);return`<button data-i="${s}" aria-pressed="${n?.i===s}" ${a?`disabled title="Pris par ${st(a.nom)}"`:""}><img src="${In["inst"+s]}" alt=""><span>${Le(r.nom)}</span></button>`}).join("");for(let r of["mode","monde","vue"])Ln(`[data-${r==="monde"?"lieu":r}]`).forEach(s=>{s.setAttribute("aria-pressed",We[r]===s.dataset[r==="monde"?"lieu":r]),s.disabled=!Gt});Y("#variante").value=We.variante,Y("#variante").disabled=!Gt,Y("#varianteT").textContent=Le(yT[We.variante]),Y("#plus").open||=We.variante!=="aucune"||["voleur","traitre","aide","merle"].some(r=>We[r]);for(let r of Ev)Y("#"+r).checked=We[r],Y("#"+r).disabled=!Gt;Y("#quiRegle").textContent=Gt?"":Le(`R\xE9gl\xE9 par ${dt[0]?.nom??"l'h\xF4te"}`);let t=Y("#go"),i=dt.length;t.textContent=Le(Gt?i>1?`Se perdre \xE0 ${i}`:"Jouer seul":n?.pret?"Pr\xEAt !":"Je suis pr\xEAt"),t.setAttribute("aria-pressed",!Gt&&!!n?.pret),t.disabled=!Gt&&!!xa,Y("#attente").textContent=Le(xa&&!O?`Partie en cours depuis ${fs(xa.s)} \xE0 ${xa.n}. Tu joueras la prochaine.`:Gt?i>1?`${e} pr\xEAt${e>1?"s":""} sur ${i-1}`:ai?"Envoie le lien \xE0 tes amis, ou entra\xEEne-toi avec trois personnages.":"Tu cherches trois personnages qui r\xE9pondent \xE0 tes appels.":`${dt[0]?.nom??"L'h\xF4te"} lance la partie.`),ap(),op(),$u()}var Ev=["controleur","voleur","traitre","aide","merle"],yT={aucune:"On s'entend normalement.",hasard:"Une variante tir\xE9e au sort, sans dire laquelle.",oreilles:"De temps en temps, chacun entend depuis les oreilles d'un autre.",bernard:"Un joueur de plus vous appelle. Personne ne l'a invit\xE9.",retard:"Les appels mettent 8 secondes \xE0 arriver."};function wv(n){let e=O,t=e.joueurs,i=e.p,r=We.mode==="machine",s=t.find(d=>d.bernard),a=t.find(d=>d.id===n.traitre),o=!n.perdu||n.traitre===Ue,l=t.length-(s?1:0);n.perdu&&Ot("tampon",.4),bs("fin"),Y("#fin").classList.toggle("perdu",!o),Y("#temps").textContent=fs(n.s),Y("#finT").textContent=Le(qi(n.perdu?"Perdus apr\xE8s":r?"Fum\xE9e chass\xE9e en":"R\xE9unis en"));let c=`${We.mode}_${We.vue}_${l}`,f=+Dt.lire("rec3_"+c,1e9),h=[];n.perdu||(h.push(n.s<f?f<1e9?`Record battu, avant c'\xE9tait ${fs(f)}.`:"Premier temps avec ce r\xE9glage.":`Votre record : ${fs(f)}.`),n.s<f&&Dt.ecrire("rec3_"+c,n.s)),e.S?.reveils.length&&h.push(`${e.S.reveils.length} lieu${e.S.reveils.length>1?"x":""} r\xE9veill\xE9${e.S.reveils.length>1?"s":""} sur ${i.reperes.length-2}.`),a&&h.push(`Le tra\xEEtre \xE9tait ${a.nom}${n.perdu?", et il a gagn\xE9":", et il a perdu"}.`),s&&h.push(`Vous \xE9tiez ${l}. Vous \xEAtes ${l+1}.`),Y("#record").textContent=h.map(d=>Le(qi(d))).join(" ");let u=n.traces.map(d=>d.reduce((v,b,y)=>y?v+Math.hypot(b[1]-d[y-1][1],b[2]-d[y-1][2]):0,0)),p=t.map((d,v)=>v).filter(d=>!t[d].bot&&!t[d].bernard),g=d=>{let v=p.map(d),b=Math.max(...v);return p.length>1&&b>0&&v.filter(y=>y===b).length===1?p[v.indexOf(b)]:-1},x=[["March\xE9",d=>Math.round(u[d]),d=>`${Math.round(u[d])} m`],["Appels",d=>n.cris[d],d=>n.cris[d]],r?["Rapport\xE9",d=>n.rapport[d],d=>n.rapport[d]]:["Premier ami",d=>n.trouve[d]==null?0:1e6-n.trouve[d],d=>n.trouve[d]==null?"":fs(n.trouve[d])],...e.ctl?[["Morts",()=>0,d=>n.morts[d]||""]]:[]],m=x.map(d=>g(d[1]));Y("#bilan").innerHTML=`<tr><th></th>${x.map(d=>`<th>${Le(qi(d[0]))}</th>`).join("")}</tr>`+t.map((d,v)=>`<tr><td>${Ti(d)}<b>${st(d.nom)}</b></td>${x.map((b,y)=>`<td class="${m[y]===v?"top":""}">${d.bernard?y===1?n.cris[v]:"?":b[2](v)}</td>`).join("")}</tr>`).join(""),Y("#rates").innerHTML=n.rates.map(d=>Le.html(`<li>\xC0 ${fs(d.s)}, <b>${st(d.a)}</b> et <b>${st(d.b)}</b> se sont crois\xE9s \xE0 ${String(d.d).replace(".",",")} m sans se trouver.</li>`)).join(""),lp(),Y("#rejouer").hidden=!Gt,Y("#retour").textContent=Le(Gt?"Changer les r\xE9glages":"Revenir au salon"),_T(i,t,n.traces,n.s,n.traceC)}var Jg=0;function _T(n,e,t,i,r=[]){let s=Y("#carte"),a=s.getContext("2d"),o=s.width,l=o/2/(bn+2),c=p=>o/2+p*l,f=++Jg,h=performance.now(),u=p=>{if(f!==Jg||!Y("#fin.actif"))return;let g=Math.min(1,(p-h)/6e3)*i,x=n.monde==="abysse",m=x?"#4b9a9c":"#7fae74";a.fillStyle=m,a.fillRect(0,0,o,o);for(let v=0;v<o;v+=5)for(let b=0;b<o;b+=5){let y=n.H((v-o/2)/l,(b-o/2)/l);n.vide((v-o/2)/l,(b-o/2)/l)?(a.fillStyle=x?"#123a4a":"#3b3355",a.fillRect(v,b,5,5)):y>3.4&&(a.fillStyle=x?"#8fc7b8":"#b7c98a",a.fillRect(v,b,5,5))}a.strokeStyle="#dcc7a4",a.lineWidth=3*l,a.lineCap="round";for(let[v,b]of n.allees)a.beginPath(),a.moveTo(c(v.x),c(v.z)),a.lineTo(c(b.x),c(b.z)),a.stroke();let d={arbre:"#4c8450",tente:"#d8604a",stand:"#e0a458",lampe:"#f6dc8a",caisses:"#a9805c",ballot:"#e0bd62",banc:"#a9805c",corail:"#e8776a",algues:"#2c7a72",rocher:"#6f7f95",amphores:"#b5664a",meduse:"#f5b3d6"};for(let v of n.decors)d[v.type]&&(a.fillStyle=d[v.type],a.beginPath(),a.arc(c(v.x),c(v.z),(v.type==="arbre"?1.1:v.r)*l+1,0,7),a.fill());a.font='600 20px "Atkinson Hyperlegible", sans-serif',a.textAlign="center";for(let v of n.reperes)a.fillStyle=v.cle==="etang"?"#4d9fb0":"#16243b",a.beginPath(),a.arc(c(v.x),c(v.z),v.r*l,0,7),a.fill();a.strokeStyle="#f1d9a6",a.lineWidth=7;for(let v of n.ponts)a.beginPath(),a.moveTo(c(v.a[0]),c(v.a[2])),a.lineTo(c(v.b[0]),c(v.b[2])),a.stroke();a.strokeStyle="#c93a26",a.lineWidth=2;for(let v of n.cables)a.beginPath(),a.moveTo(c(v.a[0]),c(v.a[2])),a.lineTo(c(v.b[0]),c(v.b[2])),a.stroke();{let v=r.filter(b=>b[0]<=g);if(v.length){a.setLineDash([3,9]),a.strokeStyle="#16243b",a.lineWidth=4,a.beginPath(),v.forEach((y,S)=>S?a.lineTo(c(y[1]),c(y[2])):a.moveTo(c(y[1]),c(y[2]))),a.stroke(),a.setLineDash([]);let b=v.at(-1);a.fillStyle="#16243b",a.beginPath(),a.arc(c(b[1]),c(b[2]),11,0,7),a.fill(),a.fillStyle="#fff",a.fillRect(c(b[1])-5,c(b[2])-2,10,4)}}e.forEach((v,b)=>{let y=t[b].filter(_=>_[0]<=g);if(!y.length)return;a.lineJoin="round";for(let[_,E]of[["#fff",9],[Ai[v.c],5]])a.strokeStyle=_,a.lineWidth=E,a.beginPath(),y.forEach((R,C)=>C?a.lineTo(c(R[1]),c(R[2])):a.moveTo(c(R[1]),c(R[2]))),a.stroke();let S=y.at(-1);a.fillStyle=Ai[v.c],a.strokeStyle="#fff",a.lineWidth=3,a.beginPath(),a.arc(c(S[1]),c(S[2]),10,0,7),a.fill(),a.stroke();let M=t[b][0];a.fillStyle="#fff",a.beginPath(),a.arc(c(M[1]),c(M[2]),6,0,7),a.fill()});for(let v of n.reperes){let b=Math.min(o-60,c(v.z)+v.r*l+21);a.lineWidth=5,a.strokeStyle=m,a.strokeText(Le(v.nom),c(v.x),b),a.fillStyle="#16243b",a.fillText(Le(v.nom),c(v.x),b)}g<i&&requestAnimationFrame(u)};requestAnimationFrame(u)}function xp(){lp();let n=Zt;Zt=null,qn=null,vs.clear(),dt=[],Gt=!1,xa=null,[...xs.keys()].forEach(rp),ds.clear(),Tn&&(Tn.getTracks().forEach(t=>t.stop()),Tn=null,wi?.couper(),wi=null,ip()),n?.destroy();let e=new URL(location.href);e.searchParams.delete("salon"),Vr.delete("salon"),history.replaceState(null,"",e),Av(),bs("accueil")}async function yp(n,e){Dt.ecrire("nom",Y("#nom").value.trim());let t=e.textContent;e.disabled=!0,e.textContent=Le("Connexion..."),sp("playback");try{await cu(),To(+Dt.lire("amb4",0)),du(+Dt.lire("mus",.6)),await bT,await n(),Dt.lire("vu7","")||Cv(),an&&Vt({t:"etatJ",tel:!0})}catch(i){console.warn(i),Zt?.destroy(),_s(i.type==="peer-unavailable"?"Ce salon n'existe pas ou l'h\xF4te est parti.":"Connexion impossible. V\xE9rifie le r\xE9seau et r\xE9essaie.")}e.disabled=!1,e.textContent=t}function Av(){let n=Vr.get("salon");Y("#creer").hidden=Y("#seul").hidden=Y("#champCode").hidden=!!n,Y("#codeSaisi").value=n||"",Y("#rejoindre").textContent=Le(n?`Rejoindre ${n.toUpperCase()}`:"Rejoindre"),Y("#rejoindre").classList.toggle("r",!!n)}function Cv(){let n=r=>`<img src="${In[r]}" alt="">`,e=an?"Le bouton blanc":"<kbd>E</kbd>",t=an?"le bouton":"<kbd>E</kbd>",i=We.mode==="machine";Y("#texteRegles").innerHTML=Le.html(`<h2>Le but</h2><p class="hist">Vous \xEAtes perdus dans la fum\xE9e, chacun dans un quartier. Retrouvez-vous, rapportez les pi\xE8ces \xE0 la <b>Souffleuse</b> au centre, et d\xE9marrez-la ensemble.</p>
<ol><li>${n("inst0")}<div><b>Appelle</b>${an?"Le bouton rouge":"<kbd>A</kbd> ou clic"} : ton appel \xE9claire la fum\xE9e autour de toi et tes amis t'entendent. Le Contr\xF4leur aussi.</div></li><li>${n("m_rouage")}<div><b>Le Contr\xF4leur</b>Lanterne verte : il fait sa ronde. Orange : il \xE9coute, fige-toi. Rouge : il fonce. S'il te touche, tu meurs.</div></li><li>${n("m_phare")}<div><b>Les pi\xE8ces</b>Une par quartier, en haut d'un rocher. ${e} pour la prendre, puis rapporte-la au centre. Ne tombe pas dans les gouffres.</div></li></ol>
<div class="duo"><div><h2>Pour passer les gouffres</h2><p><b>Ponts</b> : certains craquent, une planche tombe \xE0 chaque passage. <b>Pont-levis</b> : deux leviers \xE0 tenir en m\xEAme temps. <b>Wagonnet</b> : un ami monte, l'autre pousse. <b>\xC9chelles</b> : seul tu la tra\xEEnes, \xE0 deux vous courez.</p></div><div><h2>Si tu meurs</h2><p>Ton billet tombe par terre. Un ami le rapporte \xE0 la Souffleuse et te ranime.${We.traitre?" <b>Tra\xEEtre</b> : l'un de vous sabote. La cloche \xE0 c\xF4t\xE9 de la Souffleuse lance un vote.":""}</p><button class="b s p" data-son="ami">\xC9couter un ami</button> <button class="b s p" data-son="ctl">\xC9couter le Contr\xF4leur</button></div></div>`),Y("#regles").showModal(),Y("#fermerRegles").focus(),Y("#regles").scrollTop=0,Dt.ecrire("vu7",1),Ln("[data-son]").forEach(r=>{r.onclick=()=>{let s=r.dataset.son==="ami"?[["canard",.4,0]]:[["pasC",.35,0],["pasC",.35,600],["pince",.25,760],["pasC",.35,1200],["pasC",.35,1800],["pince",.25,1960]];for(let[a,o,l]of s)setTimeout(()=>Ot(a==="pasC"?Lr(a):a,o),l)}})}Y("#conteur").onclick=hp;Y("#saut").onclick=pp;Y("#grap").onclick=_v;Y("#fermerRegles").onclick=()=>Y("#regles").close();Ln(".voirRegles").forEach(n=>{n.onclick=Cv});Y("#voirBilan").onclick=()=>{O?.banquet&&wv(O.banquet.m)};var _p=+Dt.lire("mus",.6);function bp(n){n>0&&Dt.ecrire("musAvant",n),_p=n,Dt.ecrire("mus",n),du(n),Y("#mus").value=n,Ln(".musique").forEach(e=>{e.setAttribute("aria-pressed",n>0),e.querySelector("span").textContent=Le(n>0?"Musique : oui":"Musique : non")})}var Rv=()=>bp(_p>0?0:+Dt.lire("musAvant",.6)||.6);Y("#mus").oninput=n=>bp(+n.target.value);Ln(".musique").forEach(n=>{n.onclick=Rv});bp(_p);fg();Ln("[data-langue]").forEach(n=>{n.setAttribute("aria-pressed",n.dataset.langue===ua),n.onclick=()=>cg(n.dataset.langue)});Y("#nom").value=Dt.lire("nom","");Av();document.body.dataset.ecran="accueil";Y("#creer").onclick=n=>yp(N1,n.currentTarget);Y("#seul").onclick=n=>yp(async()=>{Gt=!0,Ue="seul",ai="",dt=[],np(Ue,gp()),Wi()},n.currentTarget);Y("#formRejoindre").onsubmit=n=>{n.preventDefault();let e=Y("#codeSaisi").value.trim();if(e.length!==4)return _s("Le code fait 4 lettres.");yp(()=>U1(e),Y("#rejoindre"))};Y("#instr").onclick=n=>{let e=n.target.closest("[data-i]");!e||e.disabled||(Ot(ri[e.dataset.i].cle,.35),Vt({t:"instr",i:+e.dataset.i}))};for(let n of["mode","monde","vue"]){let e=n==="monde"?"lieu":n;Ln(`[data-${e}]`).forEach(t=>{t.onclick=()=>{We[n]=t.dataset[e],Wi()}})}Y("#variante").onchange=n=>{We.variante=n.target.value,Wi()};for(let n of Ev)Y("#"+n).onchange=e=>{We[n]=e.target.checked,Wi()};Y("#copier").onclick=async n=>{let e=new URL(location.href);e.searchParams.set("salon",ai),e.searchParams.delete("decor");let t=n.currentTarget,i=t.textContent;if(an&&navigator.share){try{await navigator.share({title:"T'es o\xF9 ?",text:`Rejoins-moi dans le brouillard, salon ${ai}`,url:e.href})}catch{}return}try{await navigator.clipboard.writeText(e),t.textContent=Le("Lien copi\xE9")}catch{prompt("Copie ce lien :",e)}setTimeout(()=>{t.textContent=i},2e3)};an&&(Y("#copier").textContent=Le("Inviter"));Y("#micro").onclick=lv;Y("#microJeu").onclick=cv;Y("#go").onclick=()=>{Gt?nv():Vt({t:"etatJ",pret:!dt.find(n=>n.id===Ue)?.pret})};Y("#rejouer").onclick=nv;Y("#retour").onclick=()=>{bs("salon"),vp()};Ln(".quitter").forEach(n=>{n.onclick=xp});Y("#sens").value=ko;Y("#sens").oninput=n=>{ko=+n.target.value,Dt.ecrire("sens",ko)};Y("#amb").value=Dt.lire("amb4",0);Y("#amb").oninput=n=>{Dt.ecrire("amb4",n.target.value),To(+n.target.value)};Ln("[data-decor]").forEach(n=>{n.setAttribute("aria-pressed",n.dataset.decor===gs),n.tagName==="BUTTON"&&(n.onclick=()=>{Dt.ecrire("decor",n.dataset.decor),Dt.ecrire("qualite","beau");let e=new URL(location.href);e.searchParams.delete("decor"),location.href=e})});Y("#test").onclick=async()=>{let n=Y("#test"),e=n.textContent;sp("playback"),await cu(),n.disabled=!0,hu(0,1.6,0,0);for(let[t,i]of[[-4,"\xC0 gauche"],[4,"\xC0 droite"]]){n.textContent=Le(i);let r=new ii(t,1.6,-.5,{ref:3});r.jouer("canard"),await new Promise(s=>setTimeout(s,1300)),r.couper()}n.disabled=!1,n.textContent=e};addEventListener("resize",()=>{ga(),$u()});var Qd=[0,1,2,3,4,5].map(n=>"inst"+n).concat(Object.values(Uo).flat(),Object.keys(Uo),"billet","bocal","echelle","corde"),In=Object.fromEntries(Qd.map(n=>[n,"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="])),bT=(async()=>{Od(ys),gs==="papier"||Dt.lire("qualite")==="leger"?Lu("leger"):ga(),gs==="papier"?(Fd(Math.min(devicePixelRatio,1.75)),In=await kd(Qd),await Hd(We.monde)):(Ed(new Uint8Array(await(await fetch("modeles.bin.gz")).arrayBuffer())),In=zd(Qd)),await document.fonts.ready,hv=!0,document.body.classList.add("charge"),!O&&document.body.dataset.ecran!=="fin"&&ap(),dt.length&&vp()})().catch(n=>{console.error(n),_s("Le d\xE9cor n'a pas pu se charger. Recharge la page.")});requestAnimationFrame(Mv);Vr.has("test")&&(window.__jeu={moi:T,get partie(){return O},get salon(){return dt},get pings(){return _a},appeler:Xu,envoyerMot:fp,agir:ba,bocal:oT,A:pd,R:Lo,voix:xs,demander:Vt,get opts(){return We},accrocher:fT,sauter:pp,solA:$i,L:Le,simuler(n){for(let e=0;e<n*60;e++)bv(1/60),yv(1/60)},lancerGrappin:_v,surVide:mp,touches:Ho,viser:dT});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
