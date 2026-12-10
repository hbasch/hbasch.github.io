var Og=Object.create;var bu=Object.defineProperty;var Fg=Object.getOwnPropertyDescriptor;var Bg=Object.getOwnPropertyNames;var zg=Object.getPrototypeOf,kg=Object.prototype.hasOwnProperty;var Hg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Ir=(n,e)=>{for(var t in e)bu(n,t,{get:e[t],enumerable:!0})},Vg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Bg(e))!kg.call(n,r)&&r!==t&&bu(n,r,{get:()=>e[r],enumerable:!(i=Fg(e,r))||i.enumerable});return n};var jd=(n,e,t)=>(t=n!=null?Og(zg(n)):{},Vg(e||!n||!n.__esModule?bu(t,"default",{value:n,enumerable:!0}):t,n));var gf=Hg((XA,mf)=>{"use strict";var ie={};ie.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ie.localCName=ie.generateIdentifier();ie.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};ie.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};ie.getDescription=function(n){let e=ie.splitSections(n);return e&&e[0]};ie.getMediaSections=function(n){let e=ie.splitSections(n);return e.shift(),e};ie.matchPrefix=function(n,e){return ie.splitLines(n).filter(t=>t.indexOf(e)===0)};ie.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};ie.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};ie.parseIceOptions=function(n){return n.substring(14).split(" ")};ie.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ie.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};ie.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ie.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};ie.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[r,...s]=t[i].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};ie.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(r=>{n.parameters[r]!==void 0?i.push(r+"="+n.parameters[r]):i.push(r)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};ie.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ie.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};ie.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};ie.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ie.getMid=function(n){let e=ie.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};ie.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ie.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:ie.matchPrefix(n+e,"a=fingerprint:").map(ie.parseFingerprint)}};ie.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};ie.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ie.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?ie.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};ie.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ie.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};ie.getCryptoParameters=function(n,e){return ie.matchPrefix(n+e,"a=crypto:").map(ie.parseCryptoLine)};ie.getIceParameters=function(n,e){let t=ie.matchPrefix(n+e,"a=ice-ufrag:")[0],i=ie.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};ie.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};ie.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=ie.splitLines(n)[0].split(" ");e.profile=i[2];for(let s=3;s<i.length;s++){let a=i[s],o=ie.matchPrefix(n,"a=rtpmap:"+a+" ")[0];if(o){let c=ie.parseRtpMap(o),l=ie.matchPrefix(n,"a=fmtp:"+a+" ");switch(c.parameters=l.length?ie.parseFmtp(l[0]):{},c.rtcpFeedback=ie.matchPrefix(n,"a=rtcp-fb:"+a+" ").map(ie.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}ie.matchPrefix(n,"a=extmap:").forEach(s=>{e.headerExtensions.push(ie.parseExtmap(s))});let r=ie.matchPrefix(n,"a=rtcp-fb:* ").map(ie.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(a=>{s.rtcpFeedback.find(c=>c.type===a.type&&c.parameter===a.parameter)||s.rtcpFeedback.push(a)})}),e};ie.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=ie.writeRtpMap(r),t+=ie.writeFmtp(r),t+=ie.writeRtcpFb(r)});let i=0;return e.codecs.forEach(r=>{r.maxptime>i&&(i=r.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=ie.writeExtmap(r)}),t};ie.parseRtpEncodingParameters=function(n){let e=[],t=ie.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=ie.matchPrefix(n,"a=ssrc:").map(u=>ie.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),a=s.length>0&&s[0].ssrc,o,c=ie.matchPrefix(n,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===a&&(o=c[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let h={ssrc:a,codecPayloadType:parseInt(u.parameters.apt,10)};a&&o&&(h.rtx={ssrc:o}),e.push(h),i&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:a,mechanism:r?"red+ulpfec":"red"},e.push(h))}}),e.length===0&&a&&e.push({ssrc:a});let l=ie.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(u=>{u.maxBitrate=l})),e};ie.parseRtcpParameters=function(n){let e={},t=ie.matchPrefix(n,"a=ssrc:").map(s=>ie.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=ie.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let r=ie.matchPrefix(n,"a=rtcp-mux");return e.mux=r.length>0,e};ie.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};ie.parseMsid=function(n){let e,t=ie.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=ie.matchPrefix(n,"a=ssrc:").map(r=>ie.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};ie.parseSctpDescription=function(n){let e=ie.parseMLine(n),t=ie.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let r=ie.matchPrefix(n,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let s=ie.matchPrefix(n,"a=sctpmap:");if(s.length>0){let a=s[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:i}}};ie.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ie.generateSessionId=function(){return Math.random().toString().substr(2,22)};ie.writeSessionBoilerplate=function(n,e,t){let i,r=e!==void 0?e:2;return n?i=n:i=ie.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ie.getDirection=function(n,e){let t=ie.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?ie.getDirection(e):"sendrecv"};ie.getKind=function(n){return ie.splitLines(n)[0].split(" ")[0].substring(2)};ie.isRejected=function(n){return n.split(" ",2)[1]==="0"};ie.parseMLine=function(n){let t=ie.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ie.parseOLine=function(n){let t=ie.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ie.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=ie.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof mf=="object"&&(mf.exports=ie)});var Ep=0,Zu=1,Ap=2;var Oa=1,Cp=2,Is=3,bi=0,Ot=1,jt=2,Xi=0,Ls=1,Fr=2,Ku=3,ju=4,wp=5;var Br=100,Rp=101,Pp=102,Ip=103,Lp=104,Dp=200,Up=201,Np=202,Op=203,Qu=204,eh=205,Fp=206,Bp=207,zp=208,kp=209,Hp=210,Vp=211,Gp=212,Wp=213,qp=214,$o=0,Yo=1,Jo=2,Ms=3,Zo=4,Ko=5,jo=6,Qo=7,th=0,Xp=1,$p=2,Si=0,nh=1,ih=2,rh=3,sh=4,ah=5,oh=6,ch=7;var lh=300,zr=301,Ds=302,Ec=303,Ac=304,ec=1e3,mi=1001,tc=1002,Kt=1003,Yp=1004;var Fa=1005;var rn=1006,Cc=1007;var ri=1008;var Ln=1009,uh=1010,hh=1011,Us=1012,wc=1013,si=1014,qn=1015,Ht=1016,Rc=1017,Pc=1018,kr=1020,fh=35902,dh=35899,ph=1021,mh=1022,ai=1023,Hi=1026,$i=1027,Ic=1028,Lc=1029,pr=1030,Dc=1031;var Uc=1033,Ba=33776,za=33777,ka=33778,Ha=33779,Nc=35840,Oc=35841,Fc=35842,Bc=35843,zc=36196,kc=37492,Hc=37496,Vc=37488,Gc=37489,Va=37490,Wc=37491,qc=37808,Xc=37809,$c=37810,Yc=37811,Jc=37812,Zc=37813,Kc=37814,jc=37815,Qc=37816,el=37817,tl=37818,nl=37819,il=37820,rl=37821,sl=36492,al=36494,ol=36495,cl=36283,ll=36284,Ga=36285,ul=36286;var va=2300,nc=2301,qo=2302,Wu=2303,qu=2400,Xu=2401,$u=2402;var Jp=3200;var gh=0,Zp=1,Dn="",Zt="srgb",gi="srgb-linear",xa="linear",ht="srgb";var Xo=7680;var Kp=519,jp=512,Qp=513,em=514,vh=515,tm=516,nm=517,xh=518,_h=519,yh=35044;var bh="300 es",Wn=2e3,_a=2001;function Gg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function im(){let n=ya("canvas");return n.style.display="block",n}var Qd={},Ts=null;function ba(...n){let e="THREE."+n.shift();Ts?Ts("log",e,...n):console.log(e,...n)}function rm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=rm(n);let e="THREE."+n.shift();if(Ts)Ts("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ke(...n){n=rm(n);let e="THREE."+n.shift();if(Ts)Ts("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ga(...n){let e=n.join(" ");e in Qd||(Qd[e]=!0,ze(...n))}function sm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var am={[$o]:$o,[Jo]:jo,[Zo]:Zo,[Ms]:Ko,[Yo]:Yo,[jo]:Jo,[Qo]:Qo,[Ko]:Ms},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Su=Math.PI/180,ic=180/Math.PI;function Hr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function qg(n,e){return(n%e+e)%e}function Mu(n,e,t){return(1-t)*n+t*e}function om(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cm(n,e){if(e.constructor===Float32Array)return n;let t=hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function lm(n,e){if(e.constructor===Float32Array)return n;let t=hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],d=s[a+0],p=s[a+1],m=s[a+2],x=s[a+3];if(h!==x||c!==d||l!==p||u!==m){let g=c*d+l*p+u*m+h*x;g<0&&(d=-d,p=-p,m=-m,x=-x,g=-g);let f=1-o;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);f=Math.sin(f*v)/y,o=Math.sin(o*v)/y,c=c*f+d*o,l=l*f+p*o,u=u*f+m*o,h=h*f+x*o}else{c=c*f+d*o,l=l*f+p*o,u=u*f+m*o,h=h*f+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+u*h+c*p-l*d,e[t+1]=c*m+u*d+l*h-o*p,e[t+2]=l*m+u*p+o*d-c*h,e[t+3]=u*m-o*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),h=o(s/2),d=c(i/2),p=c(r/2),m=c(s/2);switch(a){case"XYZ":this._x=d*u*h+l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h-d*p*m;break;case"YXZ":this._x=d*u*h+l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h+d*p*m;break;case"ZXY":this._x=d*u*h-l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h-d*p*m;break;case"ZYX":this._x=d*u*h-l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h+d*p*m;break;case"YZX":this._x=d*u*h+l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h-d*p*m;break;case"XZY":this._x=d*u*h-l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h+d*p*m;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ep.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tu.copy(this).projectOnVector(e),this.sub(Tu)}reflect(e){return this.sub(Tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tu=new O,ep=new xi,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],m=i[8],x=r[0],g=r[3],f=r[6],v=r[1],y=r[4],b=r[7],E=r[2],A=r[5],_=r[8];return s[0]=a*x+o*v+c*E,s[3]=a*g+o*y+c*A,s[6]=a*f+o*b+c*_,s[1]=l*x+u*v+h*E,s[4]=l*g+u*y+h*A,s[7]=l*f+u*b+h*_,s[2]=d*x+p*v+m*E,s[5]=d*g+p*y+m*A,s[8]=d*f+p*b+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*s,p=l*s-a*c,m=t*h+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(r*l-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eu.makeScale(e,t)),this}rotate(e){return ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eu.makeRotation(-e)),this}translate(e,t){return ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eu=new Ge,tp=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),np=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xg(){let n={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ht&&(r.r=ki(r.r),r.g=ki(r.g),r.b=ki(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=Ss(r.r),r.g=Ss(r.g),r.b=Ss(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Dn?xa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gi]:{primaries:e,whitePoint:i,transfer:xa,toXYZ:tp,fromXYZ:np,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:tp,fromXYZ:np,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}var tt=Xg();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rs,rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rs===void 0&&(rs=ya("canvas")),rs.width=e.width,rs.height=e.height;let r=rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ki(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$g=0,Es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Au(r[a].image)):s.push(Au(r[a]))}else s=Au(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Au(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Yg=0,Cu=new O,sn=class n extends vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=mi,r=mi,s=rn,a=ri,o=ai,c=Ln,l=n.DEFAULT_ANISOTROPY,u=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Hr(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cu).x}get height(){return this.source.getSize(Cu).y}get depth(){return this.source.getSize(Cu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ec:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ec:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=lh;sn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],m=c[9],x=c[2],g=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(p+1)/2,E=(f+1)/2,A=(u+d)/4,_=(h+x)/4,T=(m+g)/4;return y>b&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=A/i,s=_/i):b>E?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=A/r,s=T/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=T/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends vi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new sn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wt=class extends sc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sa=class extends sn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends sn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,c,l,u,h,d,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,u,h,d,p,m,x,g)}set(e,t,i,r,s,a,o,c,l,u,h,d,p,m,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ss.setFromMatrixColumn(e,0).length(),s=1/ss.setFromMatrixColumn(e,1).length(),a=1/ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,p=a*h,m=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+m*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,m=l*u,x=l*h;t[0]=d+x*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,m=l*u,x=l*h;t[0]=d-x*o,t[4]=-a*h,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,p=a*h,m=o*u,x=o*h;t[0]=c*u,t[4]=m*l-p,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,m=o*c,x=o*l;t[0]=c*u,t[4]=x-d*h,t[8]=m*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*c,p=a*l,m=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=a*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jg,e,Zg)}lookAt(e,t,i){let r=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),tr.crossVectors(i,Cn),tr.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),tr.crossVectors(i,Cn)),tr.normalize(),bo.crossVectors(Cn,tr),r[0]=tr.x,r[4]=bo.x,r[8]=Cn.x,r[1]=tr.y,r[5]=bo.y,r[9]=Cn.y,r[2]=tr.z,r[6]=bo.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],m=i[2],x=i[6],g=i[10],f=i[14],v=i[3],y=i[7],b=i[11],E=i[15],A=r[0],_=r[4],T=r[8],R=r[12],w=r[1],P=r[5],N=r[9],X=r[13],L=r[2],$=r[6],J=r[10],V=r[14],re=r[3],q=r[7],te=r[11],ne=r[15];return s[0]=a*A+o*w+c*L+l*re,s[4]=a*_+o*P+c*$+l*q,s[8]=a*T+o*N+c*J+l*te,s[12]=a*R+o*X+c*V+l*ne,s[1]=u*A+h*w+d*L+p*re,s[5]=u*_+h*P+d*$+p*q,s[9]=u*T+h*N+d*J+p*te,s[13]=u*R+h*X+d*V+p*ne,s[2]=m*A+x*w+g*L+f*re,s[6]=m*_+x*P+g*$+f*q,s[10]=m*T+x*N+g*J+f*te,s[14]=m*R+x*X+g*V+f*ne,s[3]=v*A+y*w+b*L+E*re,s[7]=v*_+y*P+b*$+E*q,s[11]=v*T+y*N+b*J+E*te,s[15]=v*R+y*X+b*V+E*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],m=e[3],x=e[7],g=e[11],f=e[15],v=c*p-l*d,y=o*p-l*h,b=o*d-c*h,E=a*p-l*u,A=a*d-c*u,_=a*h-o*u;return t*(x*v-g*y+f*b)-i*(m*v-g*E+f*A)+r*(m*y-x*E+f*_)-s*(m*b-x*A+g*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(s*u-o*c)+r*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],m=e[12],x=e[13],g=e[14],f=e[15],v=t*o-i*a,y=t*c-r*a,b=t*l-s*a,E=i*c-r*o,A=i*l-s*o,_=r*l-s*c,T=u*x-h*m,R=u*g-d*m,w=u*f-p*m,P=h*g-d*x,N=h*f-p*x,X=d*f-p*g,L=v*X-y*N+b*P+E*w-A*R+_*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/L;return e[0]=(o*X-c*N+l*P)*$,e[1]=(r*N-i*X-s*P)*$,e[2]=(x*_-g*A+f*E)*$,e[3]=(d*A-h*_-p*E)*$,e[4]=(c*w-a*X-l*R)*$,e[5]=(t*X-r*w+s*R)*$,e[6]=(g*b-m*_-f*y)*$,e[7]=(u*_-d*b+p*y)*$,e[8]=(a*N-o*w+l*T)*$,e[9]=(i*w-t*N-s*T)*$,e[10]=(m*A-x*b+f*v)*$,e[11]=(h*b-u*A-p*v)*$,e[12]=(o*R-a*P-c*T)*$,e[13]=(t*P-i*R+r*T)*$,e[14]=(x*y-m*E-g*v)*$,e[15]=(u*E-h*y+d*v)*$,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,d=s*l,p=s*u,m=s*h,x=a*u,g=a*h,f=o*h,v=c*l,y=c*u,b=c*h,E=i.x,A=i.y,_=i.z;return r[0]=(1-(x+f))*E,r[1]=(p+b)*E,r[2]=(m-y)*E,r[3]=0,r[4]=(p-b)*A,r[5]=(1-(d+f))*A,r[6]=(g+v)*A,r[7]=0,r[8]=(m+y)*_,r[9]=(g-v)*_,r[10]=(1-(d+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ss.set(r[0],r[1],r[2]).length(),o=ss.set(r[4],r[5],r[6]).length(),c=ss.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Qn.copy(this);let l=1/a,u=1/o,h=1/c;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,r,s,a,o=Wn,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),m,x;if(c)m=s/(a-s),x=a*s/(a-s);else if(o===Wn)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===_a)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Wn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),m,x;if(c)m=1/(a-s),x=a/(a-s);else if(o===Wn)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===_a)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ss=new O,Qn=new mt,Jg=new O(0,0,0),Zg=new O(1,1,1),tr=new O,bo=new O,Cn=new O,ip=new mt,rp=new xi,ar=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ip.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ip,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rp.setFromEuler(this),this.setFromQuaternion(rp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ar.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kg=0,sp=new O,as=new xi,Ui=new mt,So=new O,oa=new O,jg=new O,Qg=new xi,ap=new O(1,0,0),op=new O(0,1,0),cp=new O(0,0,1),lp={type:"added"},ev={type:"removed"},os={type:"childadded",child:null},wu={type:"childremoved",child:null},Rn=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new ar,i=new xi,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new Ge}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(ap,e)}rotateY(e){return this.rotateOnAxis(op,e)}rotateZ(e){return this.rotateOnAxis(cp,e)}translateOnAxis(e,t){return sp.copy(e).applyQuaternion(this.quaternion),this.position.add(sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ap,e)}translateY(e){return this.translateOnAxis(op,e)}translateZ(e){return this.translateOnAxis(cp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?So.copy(e):So.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(oa,So,this.up):Ui.lookAt(So,oa,this.up),this.quaternion.setFromRotationMatrix(Ui),r&&(Ui.extractRotation(r.matrixWorld),as.setFromRotationMatrix(Ui),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lp),os.child=e,this.dispatchEvent(os),os.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ev),wu.child=e,this.dispatchEvent(wu),wu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lp),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,jg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,Qg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rn.DEFAULT_UP=new O(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pt=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tv={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),f=this._getHandJoint(l,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tv)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Ru(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=qg(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ru(a,s,e+1/3),this.g=Ru(a,s,e),this.b=Ru(a,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=um[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return tt.workingToColorSpace(ln.copy(this),e),Math.round(it(ln.r*255,0,255))*65536+Math.round(it(ln.g*255,0,255))*256+Math.round(it(ln.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(ln.copy(this),t);let i=ln.r,r=ln.g,s=ln.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Zt){tt.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,r=ln.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(Mo);let i=Mu(nr.h,Mo.h,t),r=Mu(nr.s,Mo.s,t),s=Mu(nr.l,Mo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Fe;Fe.NAMES=um;var Cs=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ar,this.environmentIntensity=1,this.environmentRotation=new ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new O,Ni=new O,Pu=new O,Oi=new O,cs=new O,ls=new O,up=new O,Iu=new O,Lu=new O,Du=new O,Uu=new yt,Nu=new yt,Ou=new yt,zi=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ei.subVectors(e,t),r.cross(ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ei.subVectors(r,t),Ni.subVectors(i,t),Pu.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Ni),c=ei.dot(Pu),l=Ni.dot(Ni),u=Ni.dot(Pu),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(l*c-o*u)*d,m=(a*u-o*c)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Oi.x),c.addScaledVector(a,Oi.y),c.addScaledVector(o,Oi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return Uu.setScalar(0),Nu.setScalar(0),Ou.setScalar(0),Uu.fromBufferAttribute(e,t),Nu.fromBufferAttribute(e,i),Ou.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Uu,s.x),a.addScaledVector(Nu,s.y),a.addScaledVector(Ou,s.z),a}static isFrontFacing(e,t,i,r){return ei.subVectors(i,t),Ni.subVectors(e,t),ei.cross(Ni).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ei.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;cs.subVectors(r,i),ls.subVectors(s,i),Iu.subVectors(e,i);let c=cs.dot(Iu),l=ls.dot(Iu);if(c<=0&&l<=0)return t.copy(i);Lu.subVectors(e,r);let u=cs.dot(Lu),h=ls.dot(Lu);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(cs,a);Du.subVectors(e,s);let p=cs.dot(Du),m=ls.dot(Du);if(m>=0&&p<=m)return t.copy(s);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(ls,o);let g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return up.subVectors(s,r),o=(h-u)/(h-u+(p-m)),t.copy(r).addScaledVector(up,o);let f=1/(g+x+d);return a=x*f,o=d*f,t.copy(i).addScaledVector(cs,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_i=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(s,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),Eo.subVectors(this.max,ca),us.subVectors(e.a,ca),hs.subVectors(e.b,ca),fs.subVectors(e.c,ca),ir.subVectors(hs,us),rr.subVectors(fs,hs),Lr.subVectors(us,fs);let t=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-Lr.z,Lr.y,ir.z,0,-ir.x,rr.z,0,-rr.x,Lr.z,0,-Lr.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-Lr.y,Lr.x,0];return!Fu(t,us,hs,fs,Eo)||(t=[1,0,0,0,1,0,0,0,1],!Fu(t,us,hs,fs,Eo))?!1:(Ao.crossVectors(ir,rr),t=[Ao.x,Ao.y,Ao.z],Fu(t,us,hs,fs,Eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new O,new O,new O,new O,new O,new O,new O,new O],ti=new O,To=new _i,us=new O,hs=new O,fs=new O,ir=new O,rr=new O,Lr=new O,ca=new O,Eo=new O,Ao=new O,Dr=new O;function Fu(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Dr.fromArray(n,s);let o=r.x*Math.abs(Dr.x)+r.y*Math.abs(Dr.y)+r.z*Math.abs(Dr.z),c=e.dot(Dr),l=t.dot(Dr),u=i.dot(Dr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Ut=new O,Co=new Re,nv=0,At=class extends vi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yh,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?hl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lm(e,this.array)}};var Ta=class extends At{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ea=class extends At{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var vt=class extends At{constructor(e,t,i){super(new Float32Array(e),t,i)}},iv=new _i,la=new O,Bu=new O,or=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):iv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(la,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(Bu)),this.expandByPoint(la.copy(e.center).sub(Bu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rv=0,Gn=new mt,zu=new Rn,ds=new O,wn=new _i,ua=new _i,Jt=new O,kt=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gg(e)?Ea:Ta)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,i){return Gn.makeTranslation(e,t,i),this.applyMatrix4(Gn),this}scale(e,t,i){return Gn.makeScale(e,t,i),this.applyMatrix4(Gn),this}lookAt(e){return zu.lookAt(e),zu.updateMatrix(),this.applyMatrix4(zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(wn.min,ua.min),wn.expandByPoint(Jt),Jt.addVectors(wn.max,ua.max),wn.expandByPoint(Jt)):(wn.expandByPoint(ua.min),wn.expandByPoint(ua.max))}wn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Jt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Jt.fromBufferAttribute(o,l),c&&(ds.fromBufferAttribute(e,l),Jt.add(ds)),r=Math.max(r,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new At(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new O,c[R]=new O;let u=new O,h=new O,d=new O,p=new Re,m=new Re,x=new Re,g=new O,f=new O;function v(R,w,P){l[R]=l[w]=l[P]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,P),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,w),x.fromBufferAttribute(s,P),h.sub(u),d.sub(u),m.sub(p),x.sub(p);let N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(N),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(N),o[R].add(g),o[w].add(g),o[P].add(g),c[R].add(f),c[w].add(f),c[P].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,w=y.length;R<w;++R){let P=y[R],N=P.start,X=P.count;for(let L=N,$=N+X;L<$;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new O,E=new O,A=new O,_=new O;function T(R){A.fromBufferAttribute(r,R),_.copy(A);let w=o[R];b.copy(w),b.sub(A.multiplyScalar(A.dot(w))).normalize(),E.crossVectors(_,w);let N=E.dot(c[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,N)}for(let R=0,w=i.count;R<w;++R)l[R]&&T(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new O,s=new O,a=new O,o=new O,c=new O,l=new O,u=new O,h=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),p=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let f=0;f<u;f++)d[m++]=l[p++]}return new At(d,u,h)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},oc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yh,this.updateRanges=[],this.version=0,this.uuid=Hr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function hp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Hr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var yn=new O,Aa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?hl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lm(e,this.data.array)}},ku=new O,sv=new O,av=new Ge,ni=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ku.subVectors(i,t).cross(sv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(ku),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||av.getNormalMatrix(e),r=this.coplanarPoint(ku).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ov=0,cr=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=Ls,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qu,this.blendDst=eh,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ii=class extends cr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ps,ha=new O,ms=new O,gs=new O,vs=new Re,fa=new Re,hm=new mt,wo=new O,da=new O,Ro=new O,fp=new Re,Hu=new Re,dp=new Re,yi=class extends Rn{constructor(e=new ii){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new oc(t,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Aa(i,3,0,!1)),ps.setAttribute("uv",new Aa(i,2,3,!1))}this.geometry=ps,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),hm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Po(wo.set(-.5,-.5,0),gs,a,ms,r,s),Po(da.set(.5,-.5,0),gs,a,ms,r,s),Po(Ro.set(.5,.5,0),gs,a,ms,r,s),fp.set(0,0),Hu.set(1,0),dp.set(1,1);let o=e.ray.intersectTriangle(wo,da,Ro,!1,ha);if(o===null&&(Po(da.set(-.5,.5,0),gs,a,ms,r,s),Hu.set(0,1),o=e.ray.intersectTriangle(wo,Ro,da,!1,ha),o===null))return;let c=e.ray.origin.distanceTo(ha);c<e.near||c>e.far||t.push({distance:c,point:ha.clone(),uv:zi.getInterpolation(ha,wo,da,Ro,fp,Hu,dp,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Po(n,e,t,i,r,s){vs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(fa.x=s*vs.x-r*vs.y,fa.y=r*vs.x+s*vs.y):fa.copy(vs),n.copy(e),n.x+=fa.x,n.y+=fa.y,n.applyMatrix4(hm)}var Bi=new O,Vu=new O,Io=new O,Lo=new O,cc=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Vu.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),Lo.copy(this.origin).sub(Vu);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Io),o=Lo.dot(this.direction),c=-Lo.dot(Io),l=Lo.lengthSq(),u=Math.abs(1-a*a),h,d,p,m;if(u>0)if(h=a*c-o,d=a*o-c,m=s*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,p=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Vu).addScaledVector(Io,d),p}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let i=Bi.dot(this.direction),r=Bi.dot(Bi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,p=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,f=i.x-a.x,v=i.y-a.y,y=i.z-a.z,b=Math.abs(c),E=Math.abs(l),A=Math.abs(u),_,T,R,w,P,N,X,L,$,J,V,re;if(b>=E&&b>=A?(R=c,N=h,$=m,re=f,c>=0?(_=l,T=u,w=d,P=p,X=x,L=g,J=v,V=y):(_=u,T=l,w=p,P=d,X=g,L=x,J=y,V=v)):E>=A?(R=l,N=d,$=x,re=v,l>=0?(_=u,T=c,w=p,P=h,X=g,L=m,J=y,V=f):(_=c,T=u,w=h,P=p,X=m,L=g,J=f,V=y)):(R=u,N=p,$=g,re=y,u>=0?(_=c,T=l,w=h,P=d,X=m,L=x,J=f,V=v):(_=l,T=c,w=d,P=h,X=x,L=m,J=v,V=f)),R===0)return null;let q=_/R,te=T/R,ne=1/R,Me=w-q*N,Ue=P-te*N,K=X-q*$,me=L-te*$,Se=J-q*re,Ie=V-te*re,ve=Se*me-Ie*K,Ve=Me*Ie-Ue*Se,Ct=K*Ue-me*Me;if(r){if(ve<0||Ve<0||Ct<0)return null}else if((ve<0||Ve<0||Ct<0)&&(ve>0||Ve>0||Ct>0))return null;let De=ve+Ve+Ct;if(De===0)return null;let st=ne*(ve*N+Ve*$+Ct*re);return(De>0?st<0:st>0)?null:this.at(st/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lr=class extends cr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pp=new mt,Ur=new cc,Do=new or,mp=new O,Uo=new O,No=new O,Oo=new O,Gu=new O,Fo=new O,gp=new O,Bo=new O,nt=class extends Rn{constructor(e=new kt,t=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Fo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],h=s[c];u!==0&&(Gu.fromBufferAttribute(h,e),a?Fo.addScaledVector(Gu,u):Fo.addScaledVector(Gu.sub(t),u))}t.add(Fo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),Ur.copy(e.ray).recast(e.near),!(Do.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(Do,mp)===null||Ur.origin.distanceToSquared(mp)>(e.far-e.near)**2))&&(pp.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(pp),!(i.boundingBox!==null&&Ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ur)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],f=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,E=y;b<E;b+=3){let A=o.getX(b),_=o.getX(b+1),T=o.getX(b+2);r=zo(this,f,e,i,l,u,h,A,_,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let v=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);r=zo(this,a,e,i,l,u,h,v,y,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],f=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,E=y;b<E;b+=3){let A=b,_=b+1,T=b+2;r=zo(this,f,e,i,l,u,h,A,_,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let v=g,y=g+1,b=g+2;r=zo(this,a,e,i,l,u,h,v,y,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function cv(n,e,t,i,r,s,a,o){let c;if(e.side===Ot?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===bi,o),c===null)return null;Bo.copy(o),Bo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Bo);return l<t.near||l>t.far?null:{distance:l,point:Bo.clone(),object:n}}function zo(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Uo),n.getVertexPosition(c,No),n.getVertexPosition(l,Oo);let u=cv(n,e,t,i,Uo,No,Oo,gp);if(u){let h=new O;zi.getBarycoord(gp,Uo,No,Oo,h),r&&(u.uv=zi.getInterpolatedAttribute(r,o,c,l,h,new Re)),s&&(u.uv1=zi.getInterpolatedAttribute(s,o,c,l,h,new Re)),a&&(u.normal=zi.getInterpolatedAttribute(a,o,c,l,h,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new O,materialIndex:0};zi.getNormal(Uo,No,Oo,d.normal),u.face=d,u.barycoord=h}return u}var Ca=class extends sn{constructor(e=null,t=1,i=1,r,s,a,o,c,l=Kt,u=Kt,h,d){super(null,a,o,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class extends At{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new mt,vp=new mt,ko=[],xp=new _i,lv=new mt,pa=new nt,ma=new or,wa=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,lv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xs),xp.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xs),ma.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(i),e.ray.intersectsSphere(ma)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,xs),vp.multiplyMatrices(i,xs),pa.matrixWorld=vp,pa.raycast(e,ko);for(let a=0,o=ko.length;a<o;a++){let c=ko[a];c.instanceId=s,c.object=this,t.push(c)}ko.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ca(new Float32Array(r*this.count),r,this.count,Ic,qn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nr=new or,uv=new Re(.5,.5),Ho=new O,Or=class{constructor(e=new ni,t=new ni,i=new ni,r=new ni,s=new ni,a=new ni){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wn,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],p=s[7],m=s[8],x=s[9],g=s[10],f=s[11],v=s[12],y=s[13],b=s[14],E=s[15];if(r[0].setComponents(l-a,p-u,f-m,E-v).normalize(),r[1].setComponents(l+a,p+u,f+m,E+v).normalize(),r[2].setComponents(l+o,p+h,f+x,E+y).normalize(),r[3].setComponents(l-o,p-h,f-x,E-y).normalize(),i)r[4].setComponents(c,d,g,b).normalize(),r[5].setComponents(l-c,p-d,f-g,E-b).normalize();else if(r[4].setComponents(l-c,p-d,f-g,E-b).normalize(),t===Wn)r[5].setComponents(l+c,p+d,f+g,E+b).normalize();else if(t===_a)r[5].setComponents(c,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=uv.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ho.x=r.normal.x>0?e.max.x:e.min.x,Ho.y=r.normal.y>0?e.max.y:e.min.y,Ho.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_p=new mt,lc=class n{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];_p.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Or),i[r].setFromProjectionMatrix(_p,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Or),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ra=class extends sn{constructor(e=[],t=zr,i,r,s,a,o,c,l,u){super(e,t,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vi=class extends sn{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends sn{constructor(e,t,i=si,r,s,a,o=Kt,c=Kt,l,u=Hi,h=1){if(u!==Hi&&u!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pa=class extends Gi{constructor(e,t=si,i=zr,r,s,a=Kt,o=Kt,c,l=Hi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ia=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ws=class n extends kt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,p=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2));function m(x,g,f,v,y,b,E,A,_,T,R){let w=b/_,P=E/T,N=b/2,X=E/2,L=A/2,$=_+1,J=T+1,V=0,re=0,q=new O;for(let te=0;te<J;te++){let ne=te*P-X;for(let Me=0;Me<$;Me++){let Ue=Me*w-N;q[x]=Ue*v,q[g]=ne*y,q[f]=L,l.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[f]=A>0?1:-1,u.push(q.x,q.y,q.z),h.push(Me/_),h.push(1-te/T),V+=1}}for(let te=0;te<T;te++)for(let ne=0;ne<_;ne++){let Me=d+ne+$*te,Ue=d+ne+$*(te+1),K=d+(ne+1)+$*(te+1),me=d+(ne+1)+$*te;c.push(Me,Ue,me),c.push(Ue,K,me),re+=6}o.addGroup(p,re,R),p+=re,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var La=class n extends kt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new O,u=new Re;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=i+h/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var uc=class n extends kt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),l(i),u(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new O,b=new O,E=new O;for(let A=0;A<t.length;A+=3)p(t[A+0],y),p(t[A+1],b),p(t[A+2],E),c(y,b,E,v)}function c(v,y,b,E){let A=E+1,_=[];for(let T=0;T<=A;T++){_[T]=[];let R=v.clone().lerp(b,T/A),w=y.clone().lerp(b,T/A),P=A-T;for(let N=0;N<=P;N++)N===0&&T===A?_[T][N]=R:_[T][N]=R.clone().lerp(w,N/P)}for(let T=0;T<A;T++)for(let R=0;R<2*(A-T)-1;R++){let w=Math.floor(R/2);R%2===0?(d(_[T][w+1]),d(_[T+1][w]),d(_[T][w])):(d(_[T][w+1]),d(_[T+1][w+1]),d(_[T+1][w]))}}function l(v){let y=new O;for(let b=0;b<s.length;b+=3)y.x=s[b+0],y.y=s[b+1],y.z=s[b+2],y.normalize().multiplyScalar(v),s[b+0]=y.x,s[b+1]=y.y,s[b+2]=y.z}function u(){let v=new O;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];let b=g(v)/2/Math.PI+.5,E=f(v)/Math.PI+.5;a.push(b,1-E)}m(),h()}function h(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],E=a[v+4],A=Math.max(y,b,E),_=Math.min(y,b,E);A>.9&&_<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function m(){let v=new O,y=new O,b=new O,E=new O,A=new Re,_=new Re,T=new Re;for(let R=0,w=0;R<s.length;R+=9,w+=6){v.set(s[R+0],s[R+1],s[R+2]),y.set(s[R+3],s[R+4],s[R+5]),b.set(s[R+6],s[R+7],s[R+8]),A.set(a[w+0],a[w+1]),_.set(a[w+2],a[w+3]),T.set(a[w+4],a[w+5]),E.copy(v).add(y).add(b).divideScalar(3);let P=g(E);x(A,w+0,v,P),x(_,w+2,y,P),x(T,w+4,b,P)}}function x(v,y,b,E){E<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Wi=class n extends uc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Nt=class n extends kt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,h=e/o,d=t/c,p=[],m=[],x=[],g=[];for(let f=0;f<u;f++){let v=f*d-a;for(let y=0;y<l;y++){let b=y*h-s;m.push(b,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){let y=v+l*f,b=v+l*(f+1),E=v+1+l*(f+1),A=v+1+l*f;p.push(y,b,A),p.push(b,E,A)}this.setIndex(p),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var qi=class n extends kt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new O,d=new O,p=[],m=[],x=[],g=[];for(let f=0;f<=i;f++){let v=[],y=f/i,b=a+y*o,E=e*Math.cos(b),A=Math.sqrt(e*e-E*E),_=0;f===0&&a===0?_=.5/t:f===i&&c===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let R=T/t,w=r+R*s;h.x=-A*Math.cos(w),h.y=E,h.z=A*Math.sin(w),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(R+_,1-y),v.push(l++)}u.push(v)}for(let f=0;f<i;f++)for(let v=0;v<t;v++){let y=u[f][v+1],b=u[f][v],E=u[f+1][v],A=u[f+1][v+1];(f!==0||a>0)&&p.push(y,b,A),(f!==i-1||c<Math.PI)&&p.push(b,E,A)}this.setIndex(p),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Vr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(yp(r))r.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(yp(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=Vr(n[t]);for(let r in i)e[r]=i[r]}return e}function yp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Gr={clone:Vr,merge:hn},fv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends cr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fv,this.fragmentShader=dv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=hv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hc=class extends Ke{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fc=class extends cr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends cr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _s(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Vo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ur=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends ur{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qu,endingEnd:qu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xu:s=e,o=2*t-i;break;case $u:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Xu:a=e,c=2*i-t;break;case $u:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),x=m*m,g=x*m,f=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-p)*g+(1.5+p)*x+.5*m,b=p*g-p*x;for(let E=0;E!==o;++E)s[E]=f*a[u+E]+v*a[l+E]+y*a[c+E]+b*a[h+E];return s}},mc=class extends ur{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[l+d]*h+a[c+d]*u;return s}},gc=class extends ur{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vc=class extends ur{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-t)/(r-t),x=1-m;for(let g=0;g!==o;++g)s[g]=a[l+g]*x+a[c+g]*m;return s}let d=o*2,p=e-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],f=p*d+m*2,v=h[f],y=h[f+1],b=e*d+m*2,E=u[b],A=u[b+1],_=mv(i,t,v,E,r);s[m]=fm(_,x,y,A,g)}return s}};function fm(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function pv(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function mv(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=fm(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let c=pv(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var In=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_s(t,this.TimeBufferType),this.values=_s(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_s(e.times,Array),values:_s(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Vo(e.settings)&&(i.settings={inTangents:_s(e.settings.inTangents,Array),outTangents:_s(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case nc:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth;break;case Wu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return Wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Vo(this.settings)&&(bp(this.settings.inTangents,e),bp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Vo(this.settings)&&(Sp(this.settings.inTangents,e),Sp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ke("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ke("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Wg(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===qo,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,d=h-i,p=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[p+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Vo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function bp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Sp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=nc;var hr=class extends In{constructor(e,t,i){super(e,t,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=va;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends In{constructor(e,t,i,r){super(e,t,i,r)}};xc.prototype.ValueTypeName="color";var _c=class extends In{constructor(e,t,i,r){super(e,t,i,r)}};_c.prototype.ValueTypeName="number";var yc=class extends ur{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)xi.slerpFlat(s,0,a,l-o,a,l,c);return s}},Da=class extends In{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends In{constructor(e,t,i){super(e,t,i)}};fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=va;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends In{constructor(e,t,i,r){super(e,t,i,r)}};bc.prototype.ValueTypeName="vector";var Sc=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],m=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dm=new Sc,Mc=class{constructor(e){this.manager=e!==void 0?e:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=new O,Wo=new xi,pi=new O,Ua=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Go,Wo,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Wo,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Go,Wo,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Wo,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},sr=new O,Mp=new Re,Tp=new Re,un=class extends Ua{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ic*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Su*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(Su*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,Mp,Tp),t.subVectors(Tp,Mp)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Su*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Rs=class extends Ua{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var dr=class extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ys=-90,bs=1,Ps=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new un(ys,bs,e,t);r.layers=this.layers,this.add(r);let s=new un(ys,bs,e,t);s.layers=this.layers,this.add(s);let a=new un(ys,bs,e,t);a.layers=this.layers,this.add(a);let o=new un(ys,bs,e,t);o.layers=this.layers,this.add(o);let c=new un(ys,bs,e,t);c.layers=this.layers,this.add(c);let l=new un(ys,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_a)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Tc=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Na=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=gv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function gv(){this._document.hidden===!1&&this.reset()}var Mh="\\[\\]\\.:\\/",vv=new RegExp("["+Mh+"]","g"),Th="[^"+Mh+"]",xv="[^"+Mh.replace("\\.","")+"]",_v=/((?:WC+[\/:])*)/.source.replace("WC",Th),yv=/(WCOD+)?/.source.replace("WCOD",xv),bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),Sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),Mv=new RegExp("^"+_v+yv+bv+Sv+"$"),Tv=["material","materials","bones","map"],Yu=class{constructor(e,t,i){let r=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vv,"")}static parseTrackName(e){let t=Mv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Tv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Yu;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c1=new Float32Array(1);var Ju=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};function Eh(n,e,t,i){let r=Ev(i);switch(t){case ph:return n*e;case Ic:return n*e/r.components*r.byteLength;case Lc:return n*e/r.components*r.byteLength;case pr:return n*e*2/r.components*r.byteLength;case Dc:return n*e*2/r.components*r.byteLength;case mh:return n*e*3/r.components*r.byteLength;case ai:return n*e*4/r.components*r.byteLength;case Uc:return n*e*4/r.components*r.byteLength;case Ba:case za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ka:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oc:case Bc:return Math.max(n,16)*Math.max(e,8)/4;case Nc:case Fc:return Math.max(n,8)*Math.max(e,8)/2;case zc:case kc:case Vc:case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hc:case Va:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sl:case al:case ol:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cl:case ll:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ga:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ev(n){switch(n){case Ln:case uh:return{byteLength:1,components:1};case Us:case hh:case Ht:return{byteLength:2,components:1};case Rc:case Pc:return{byteLength:2,components:4};case si:case wc:case qn:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Nm(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Cv(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){let m=h[d],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){let x=h[p];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rv=`#ifdef USE_ALPHAHASH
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
#endif`,Pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uv=`#ifdef USE_AOMAP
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
#endif`,Nv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ov=`#ifdef USE_BATCHING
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
#endif`,Fv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hv=`#ifdef USE_IRIDESCENCE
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
#endif`,Vv=`#ifdef USE_BUMPMAP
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
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kv=`#define PI 3.141592653589793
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
} // validated`,jv=`vec3 transformedNormal = objectNormal;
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
#endif`,Qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,px=`#ifdef USE_GRADIENTMAP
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
}`,mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_x=`#ifdef USE_ENVMAP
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
#endif`,yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ex=`uniform sampler2D dfgLUT;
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
}`,Ax=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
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
#endif`,Wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c_=`#ifdef USE_ROUGHNESSMAP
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
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f_=`float getShadowMask() {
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
}`,d_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,v_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,__=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w_=`uniform sampler2D t2D;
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform float backgroundBlurriness;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`#include <common>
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
}`,U_=`#if DEPTH_PACKING == 3200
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
}`,O_=`#define DISTANCE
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
}`,B_=`uniform sampler2D tEquirect;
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
}`,k_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,V_=`uniform vec3 diffuse;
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
}`,W_=`#define LAMBERT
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
}`,q_=`#define MATCAP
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
}`,X_=`#define MATCAP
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
}`,Y_=`#define NORMAL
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
}`,J_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,K_=`#define STANDARD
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
}`,j_=`#define STANDARD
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
}`,Q_=`#define TOON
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
}`,ey=`#define TOON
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
}`,ty=`uniform float size;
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#include <common>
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
}`,ry=`uniform vec3 color;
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
}`,sy=`uniform float rotation;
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
}`,ay=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:wv,alphahash_pars_fragment:Rv,alphamap_fragment:Pv,alphamap_pars_fragment:Iv,alphatest_fragment:Lv,alphatest_pars_fragment:Dv,aomap_fragment:Uv,aomap_pars_fragment:Nv,batching_pars_vertex:Ov,batching_vertex:Fv,begin_vertex:Bv,beginnormal_vertex:zv,bsdfs:kv,iridescence_fragment:Hv,bumpmap_pars_fragment:Vv,clipping_planes_fragment:Gv,clipping_planes_pars_fragment:Wv,clipping_planes_pars_vertex:qv,clipping_planes_vertex:Xv,color_fragment:$v,color_pars_fragment:Yv,color_pars_vertex:Jv,color_vertex:Zv,common:Kv,defaultnormal_vertex:jv,displacementmap_pars_vertex:Qv,displacementmap_vertex:ex,emissivemap_fragment:tx,emissivemap_pars_fragment:nx,colorspace_fragment:ix,colorspace_pars_fragment:rx,envmap_fragment:sx,envmap_common_pars_fragment:ax,envmap_pars_fragment:ox,envmap_pars_vertex:cx,envmap_physical_pars_fragment:_x,envmap_vertex:lx,fog_vertex:ux,fog_pars_vertex:hx,fog_fragment:fx,fog_pars_fragment:dx,gradientmap_pars_fragment:px,lightmap_pars_fragment:mx,lights_lambert_fragment:gx,lights_lambert_pars_fragment:vx,lights_pars_begin:xx,lights_toon_fragment:yx,lights_toon_pars_fragment:bx,lights_phong_fragment:Sx,lights_phong_pars_fragment:Mx,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ex,lights_fragment_begin:Ax,lights_fragment_maps:Cx,lights_fragment_end:wx,lightprobes_pars_fragment:Rx,logdepthbuf_fragment:Px,logdepthbuf_pars_fragment:Ix,logdepthbuf_pars_vertex:Lx,logdepthbuf_vertex:Dx,map_fragment:Ux,map_pars_fragment:Nx,map_particle_fragment:Ox,map_particle_pars_fragment:Fx,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:zx,morphinstance_vertex:kx,morphcolor_vertex:Hx,morphnormal_vertex:Vx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Wx,normal_fragment_begin:qx,normal_fragment_maps:Xx,normal_pars_fragment:$x,normal_pars_vertex:Yx,normal_vertex:Jx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Kx,clearcoat_normal_fragment_maps:jx,clearcoat_pars_fragment:Qx,iridescence_pars_fragment:e_,opaque_fragment:t_,packing:n_,premultiplied_alpha_fragment:i_,project_vertex:r_,dithering_fragment:s_,dithering_pars_fragment:a_,roughnessmap_fragment:o_,roughnessmap_pars_fragment:c_,shadowmap_pars_fragment:l_,shadowmap_pars_vertex:u_,shadowmap_vertex:h_,shadowmask_pars_fragment:f_,skinbase_vertex:d_,skinning_pars_vertex:p_,skinning_vertex:m_,skinnormal_vertex:g_,specularmap_fragment:v_,specularmap_pars_fragment:x_,tonemapping_fragment:__,tonemapping_pars_fragment:y_,transmission_fragment:b_,transmission_pars_fragment:S_,uv_pars_fragment:M_,uv_pars_vertex:T_,uv_vertex:E_,worldpos_vertex:A_,background_vert:C_,background_frag:w_,backgroundCube_vert:R_,backgroundCube_frag:P_,cube_vert:I_,cube_frag:L_,depth_vert:D_,depth_frag:U_,distance_vert:N_,distance_frag:O_,equirect_vert:F_,equirect_frag:B_,linedashed_vert:z_,linedashed_frag:k_,meshbasic_vert:H_,meshbasic_frag:V_,meshlambert_vert:G_,meshlambert_frag:W_,meshmatcap_vert:q_,meshmatcap_frag:X_,meshnormal_vert:$_,meshnormal_frag:Y_,meshphong_vert:J_,meshphong_frag:Z_,meshphysical_vert:K_,meshphysical_frag:j_,meshtoon_vert:Q_,meshtoon_frag:ey,points_vert:ty,points_frag:ny,shadow_vert:iy,shadow_frag:ry,sprite_vert:sy,sprite_frag:ay},_e={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ti={basic:{uniforms:hn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:hn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:hn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:hn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:hn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:hn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:hn([_e.points,_e.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:hn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:hn([_e.common,_e.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:hn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:hn([_e.sprite,_e.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:hn([_e.common,_e.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:hn([_e.lights,_e.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Ti.physical={uniforms:hn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var fl={r:0,b:0,g:0},oy=new mt,Om=new Ge;Om.set(-1,0,0,0,1,0,0,0,1);function cy(n,e,t,i,r,s){let a=new Fe(0),o=r===!0?0:1,c,l,u=null,h=0,d=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let b=v.backgroundBlurriness>0;y=e.get(y,b)}return y}function m(v){let y=!1,b=p(v);b===null?g(a,o):b&&b.isColor&&(g(b,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,y){let b=p(y);b&&b.isCubeTexture?(l===void 0&&(l=new nt(new ws(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Vr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(oy.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Om),l.material.toneMapped=tt.getTransfer(b.colorSpace)!==ht,(u!==b||h!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new nt(new Nt(2,2),new Ke({name:"BackgroundMaterial",uniforms:Vr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=tt.getTransfer(b.colorSpace)!==ht,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,y){v.getRGB(fl,Sh(n)),t.buffers.color.setClear(fl.r,fl.g,fl.b,y,s)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:x,dispose:f}}function ly(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(P,N,X,L,$){let J=!1,V=h(P,L,X,N);s!==V&&(s=V,l(s.object)),J=p(P,L,X,$),J&&m(P,L,X,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(P,N,X,L),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function h(P,N,X,L){let $=L.wireframe===!0,J=i[N.id];J===void 0&&(J={},i[N.id]=J);let V=P.isInstancedMesh===!0?P.id:0,re=J[V];re===void 0&&(re={},J[V]=re);let q=re[X.id];q===void 0&&(q={},re[X.id]=q);let te=q[$];return te===void 0&&(te=d(c()),q[$]=te),te}function d(P){let N=[],X=[],L=[];for(let $=0;$<t;$++)N[$]=0,X[$]=0,L[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:X,attributeDivisors:L,object:P,attributes:{},index:null}}function p(P,N,X,L){let $=s.attributes,J=N.attributes,V=0,re=X.getAttributes();for(let q in re)if(re[q].location>=0){let ne=$[q],Me=J[q];if(Me===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(Me=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(Me=P.instanceColor)),ne===void 0||ne.attribute!==Me||Me&&ne.data!==Me.data)return!0;V++}return s.attributesNum!==V||s.index!==L}function m(P,N,X,L){let $={},J=N.attributes,V=0,re=X.getAttributes();for(let q in re)if(re[q].location>=0){let ne=J[q];ne===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor));let Me={};Me.attribute=ne,ne&&ne.data&&(Me.data=ne.data),$[q]=Me,V++}s.attributes=$,s.attributesNum=V,s.index=L}function x(){let P=s.newAttributes;for(let N=0,X=P.length;N<X;N++)P[N]=0}function g(P){f(P,0)}function f(P,N){let X=s.newAttributes,L=s.enabledAttributes,$=s.attributeDivisors;X[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),$[P]!==N&&(n.vertexAttribDivisor(P,N),$[P]=N)}function v(){let P=s.newAttributes,N=s.enabledAttributes;for(let X=0,L=N.length;X<L;X++)N[X]!==P[X]&&(n.disableVertexAttribArray(X),N[X]=0)}function y(P,N,X,L,$,J,V){V===!0?n.vertexAttribIPointer(P,N,X,$,J):n.vertexAttribPointer(P,N,X,L,$,J)}function b(P,N,X,L){x();let $=L.attributes,J=X.getAttributes(),V=N.defaultAttributeValues;for(let re in J){let q=J[re];if(q.location>=0){let te=$[re];if(te===void 0&&(re==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),re==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),te!==void 0){let ne=te.normalized,Me=te.itemSize,Ue=e.get(te);if(Ue===void 0)continue;let K=Ue.buffer,me=Ue.type,Se=Ue.bytesPerElement,Ie=me===n.INT||me===n.UNSIGNED_INT||te.gpuType===wc;if(te.isInterleavedBufferAttribute){let ve=te.data,Ve=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Ct=te.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let De=0;De<q.locationSize;De++)f(q.location+De,ve.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let De=0;De<q.locationSize;De++)g(q.location+De);n.bindBuffer(n.ARRAY_BUFFER,K);for(let De=0;De<q.locationSize;De++)y(q.location+De,Me/q.locationSize,me,ne,Ve*Se,(Ct+Me/q.locationSize*De)*Se,Ie)}else{if(te.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)f(q.location+ve,te.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ve=0;ve<q.locationSize;ve++)y(q.location+ve,Me/q.locationSize,me,ne,Me*Se,Me/q.locationSize*ve*Se,Ie)}}else if(V!==void 0){let ne=V[re];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(q.location,ne);break;case 3:n.vertexAttrib3fv(q.location,ne);break;case 4:n.vertexAttrib4fv(q.location,ne);break;default:n.vertexAttrib1fv(q.location,ne)}}}}v()}function E(){R();for(let P in i){let N=i[P];for(let X in N){let L=N[X];for(let $ in L){let J=L[$];for(let V in J)u(J[V].object),delete J[V];delete L[$]}}delete i[P]}}function A(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let X in N){let L=N[X];for(let $ in L){let J=L[$];for(let V in J)u(J[V].object),delete J[V];delete L[$]}}delete i[P.id]}function _(P){for(let N in i){let X=i[N];for(let L in X){let $=X[L];if($[P.id]===void 0)continue;let J=$[P.id];for(let V in J)u(J[V].object),delete J[V];delete $[P.id]}}}function T(P){for(let N in i){let X=i[N],L=P.isInstancedMesh===!0?P.id:0,$=X[L];if($!==void 0){for(let J in $){let V=$[J];for(let re in V)u(V[re].object),delete V[re];delete $[J]}delete X[L],Object.keys(X).length===0&&delete i[N]}}}function R(){w(),a=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function uy(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function hy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==ai&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Ht&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Ln&&_!==qn&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(ze("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:E,samples:A}}function fy(n){let e=this,t=null,i=0,r=!1,s=!1,a=new ni,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,f=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let v=s?0:i,y=v*4,b=f.clippingState||null;c.value=b,b=u(m,d,y,p);for(let E=0;E!==y;++E)b[E]=t[E];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let f=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Xa=class extends wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ra(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ws(5,5,5),s=new Ke({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ot,blending:Xi});s.uniforms.tEquirect.value=t;let a=new nt(r,s),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=rn),new Ps(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},pm=256,dy=3,py=20,Fm=256,Bm=16,my=3,gy=new O,vy=new Fe,pl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new nt(new ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=gy}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(vy));let g=new Ps(i,r,u);return g.position.copy(o),g.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pm,om(e))}_fromTexture(e,t){e.mapping===zr||e.mapping===Ds?this._setSize(e.image.length===0?pm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=mm(e,!1,!1),i=Math.log2(e)-dy;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===zr||e.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=vm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xy(),this._integrationMaterial=_y());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Bm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-my)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Fm*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yy());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function mm(n,e,t){return new Xa(n,{minFilter:ri,generateMipmaps:e,type:Ht,colorSpace:gi,depthBuffer:t})}function $a(n,e,t){return new Ke({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:Ot,blending:Xi,depthTest:!1,depthWrite:!1})}function xy(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fm}u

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
	`)}function _y(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bm}},`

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
	`)}function yy(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${py}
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
	`)}function gm(){return $a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vm(){return $a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function by(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?a(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ec||p===Ac)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Xa(m.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Ec||p===Ac,x=p===zr||p===Ds;if(m||x){let g=t.get(d),f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new pl(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new pl(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,p){return p===Ec?d.mapping=zr:p===Ac&&(d.mapping=Ds),d}function c(d){let p=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&p++;return p===m}function l(d){let p=d.target;p.removeEventListener("dispose",l);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function Sy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ga("WebGLRenderer: "+i+" extension not supported."),r}}}function My(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);let x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function h(m){let x=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?Ea:Ta,b=new y(Math.ceil(v/3)*6,1),E=b.array;if(x!==null){let _=x.array;f=x.version;for(let T=0,R=0;T<v;T+=3){let w=_[T+0],P=_[T+1],N=_[T+2];E[R++]=w,E[R++]=P,E[R++]=P,E[R++]=N,E[R++]=N,E[R++]=w}}else{f=g.version;for(let _=0,T=0;_<v;_+=3){let R=_+0,w=_+1,P=_+2;E[T++]=R,E[T++]=w,E[T++]=w,E[T++]=P,E[T++]=P,E[T++]=R}}b.version=f;let A=s.get(m);A&&e.remove(A),s.set(m,b)}function d(m){let x=s.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&h(m)}else h(m);return s.get(m)}function p(){for(let m in r){let x=r[m].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:d,dispose:p}}function Ty(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,d){n.drawElements(i,d,s,h*a),t.update(d,i,1)}function l(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,h*a,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let x=0;for(let g=0;g<p;g++)x+=d[g];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ey(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ay(n,e,t){let i=new WeakMap,r=new yt;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*E*4*h),_=new Sa(A,b,E,h);_.type=qn,_.needsUpdate=!0;let T=y*4;for(let w=0;w<h;w++){let P=g[w],N=f[w],X=v[w],L=b*E*4*w;for(let $=0;$<P.count;$++){let J=$*T;p===!0&&(r.fromBufferAttribute(P,$),A[L+J+0]=r.x,A[L+J+1]=r.y,A[L+J+2]=r.z,A[L+J+3]=0),m===!0&&(r.fromBufferAttribute(N,$),A[L+J+4]=r.x,A[L+J+5]=r.y,A[L+J+6]=r.z,A[L+J+7]=0),x===!0&&(r.fromBufferAttribute(X,$),A[L+J+8]=r.x,A[L+J+9]=r.y,A[L+J+10]=r.z,A[L+J+11]=X.itemSize===4?r.w:1)}}d={count:h,texture:_,size:new Re(b,E)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Cy(n,e,t,i,r){let s=new WeakMap;function a(l){let u=r.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function o(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var wy={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ch]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};function Ry(n,e,t,i,r,s){let a=new wt(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new kt;u.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new vt([0,2,0,0,2,0],2));let h=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(u,h),p=new Rs(-1,1,1,-1,0,1),m=null,x=null,g=!1,f,v=null,y=[],b=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),c!==null&&c.setSize(E,A);for(let _=0;_<y.length;_++){let T=y[_];T.setSize&&T.setSize(E,A)}},this.setEffects=function(E){y=E,b=y.length>0&&y[0].isRenderPass===!0;let A=a.width,_=a.height;y.length>0&&o===null&&(o=new wt(A,_,{type:Ht,depthBuffer:!1,stencilBuffer:!1}),c=new wt(A,_,{type:Ht,depthBuffer:!1,stencilBuffer:!1}));let T=r===!0&&y.some(R=>R.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new Gi(A,_),s===!0&&(l.format=$i,l.type=kr)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let R=0;R<y.length;R++){let w=y[R];w.setSize&&w.setSize(A,_),T&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(E,A){if(g||E.toneMapping===Si&&y.length===0)return!1;if(v=A,A!==null){let _=A.width,T=A.height;(a.width!==_||a.height!==T)&&this.setSize(_,T)}return b===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=Si,!0},this.hasRenderPass=function(){return b},this.end=function(E,A){E.toneMapping=f,g=!0;let _=a,T=o;for(let R=0;R<y.length;R++){let w=y[R];w.enabled!==!1&&(w.render(E,T,_,A),w.needsSwap!==!1&&(_=T,T=T===o?c:o))}if(m!==E.outputColorSpace||x!==E.toneMapping){m=E.outputColorSpace,x=E.toneMapping,h.defines={},tt.getTransfer(m)===ht&&(h.defines.SRGB_TRANSFER="");let R=wy[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(v),E.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var zm=new sn,km=new Gi(1,1),Hm=new Pa(1),Vm=new Sa,Gm=new ac,Wm=new Ra,xm=[],_m=[],ym=new Float32Array(16),bm=new Float32Array(9),Sm=new Float32Array(4);function Os(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=xm[r];if(s===void 0&&(s=new Float32Array(r),xm[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gl(n,e){let t=_m[e];t===void 0&&(t=new Int32Array(e),_m[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Py(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function Uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;Sm.set(i),n.uniformMatrix2fv(this.addr,!1,Sm),Gt(t,i)}}function Ny(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;bm.set(i),n.uniformMatrix3fv(this.addr,!1,bm),Gt(t,i)}}function Oy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;ym.set(i),n.uniformMatrix4fv(this.addr,!1,ym),Gt(t,i)}}function Fy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function Hy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function vl(n){return n.version===0&&(n.compareFunction=_h,n.needsUpdate=!0),n}function qy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=vl(km):s=zm,t.setTexture2D(e||s,r)}function Xy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Gm,r)}function $y(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=vl(Hm):s=Wm,t.setTextureCube(e||s,r)}function Yy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Vm,r)}function Jy(n){switch(n){case 5126:return Py;case 35664:return Iy;case 35665:return Ly;case 35666:return Dy;case 35674:return Uy;case 35675:return Ny;case 35676:return Oy;case 5124:case 35670:return Fy;case 35667:case 35671:return By;case 35668:case 35672:return zy;case 35669:case 35673:return ky;case 5125:return Hy;case 36294:return Vy;case 36295:return Gy;case 36296:return Wy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Yy}}function Zy(n,e){n.uniform1fv(this.addr,e)}function Ky(n,e){let t=Os(e,this.size,2);n.uniform2fv(this.addr,t)}function jy(n,e){let t=Os(e,this.size,3);n.uniform3fv(this.addr,t)}function Qy(n,e){let t=Os(e,this.size,4);n.uniform4fv(this.addr,t)}function eb(n,e){let t=Os(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function tb(n,e){let t=Os(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function nb(n,e){let t=Os(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ib(n,e){n.uniform1iv(this.addr,e)}function rb(n,e){n.uniform2iv(this.addr,e)}function sb(n,e){n.uniform3iv(this.addr,e)}function ab(n,e){n.uniform4iv(this.addr,e)}function ob(n,e){n.uniform1uiv(this.addr,e)}function cb(n,e){n.uniform2uiv(this.addr,e)}function lb(n,e){n.uniform3uiv(this.addr,e)}function ub(n,e){n.uniform4uiv(this.addr,e)}function hb(n,e,t){let i=this.cache,r=e.length,s=gl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=vl(km):a=zm;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function fb(n,e,t){let i=this.cache,r=e.length,s=gl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Gm,s[a])}function db(n,e,t){let i=this.cache,r=e.length,s=gl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=vl(Hm):a=Wm;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function pb(n,e,t){let i=this.cache,r=e.length,s=gl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Vm,s[a])}function mb(n){switch(n){case 5126:return Zy;case 35664:return Ky;case 35665:return jy;case 35666:return Qy;case 35674:return eb;case 35675:return tb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return rb;case 35668:case 35672:return sb;case 35669:case 35673:return ab;case 5125:return ob;case 36294:return cb;case 36295:return lb;case 36296:return ub;case 35678:case 36198:case 36298:case 36306:case 35682:return hb;case 35679:case 36299:case 36307:return fb;case 35680:case 36300:case 36308:case 36293:return db;case 36289:case 36303:case 36311:case 36292:return pb}}var wh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jy(t.type)}},Rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mb(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function Mm(n,e){n.seq.push(e),n.map[e.id]=e}function gb(n,e,t){let i=n.name,r=i.length;for(Ah.lastIndex=0;;){let s=Ah.exec(i),a=Ah.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Mm(t,l===void 0?new wh(o,n,e):new Rh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Ph(o),Mm(t,h)),t=h}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);gb(o,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Tm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var vb=37297,xb=0;function _b(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Em=new Ge;function yb(n){tt._getMatrix(Em,tt.workingColorSpace,n);let e=`mat3( ${Em.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case xa:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Am(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+_b(n.getShaderSource(e),o)}else return s}function bb(n,e){let t=yb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sb={[nh]:"Linear",[ih]:"Reinhard",[rh]:"Cineon",[sh]:"ACESFilmic",[oh]:"AgX",[ch]:"Neutral",[ah]:"Custom"};function Mb(n,e){let t=Sb[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new O;function Tb(){tt.getLuminanceCoefficients(dl);let n=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function Ab(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function qa(n){return n!==""}function Cm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(n){return n.replace(wb,Rb)}function Rb(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ih(t)}var Pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rm(n){return n.replace(Pb,Ib)}function Ib(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Lb={[Oa]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function Db(n){return Lb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ub={[Ds]:"ENVMAP_MODE_REFRACTION"};function Nb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ub[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ob={[th]:"ENVMAP_BLENDING_MULTIPLY",[Xp]:"ENVMAP_BLENDING_MIX",[$p]:"ENVMAP_BLENDING_ADD"};function Fb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ob[n.combine]||"ENVMAP_BLENDING_NONE"}function Bb(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Db(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Nb(t),h=Fb(t),d=Eb(t),p=Ab(s),m=r.createProgram(),x,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(qa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(qa).join(`
`),g.length>0&&(g+=`
`)):(x=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),g=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Si?Mb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,bb("linearToOutputTexel",t.outputColorSpace),Tb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),a=Ih(a),a=Cm(a,t),a=wm(a,t),o=Ih(o),o=Cm(o,t),o=wm(o,t),a=Rm(a),o=Rm(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=f+x+a,y=f+g+o,b=Tm(r,r.VERTEX_SHADER,v),E=Tm(r,r.FRAGMENT_SHADER,y);r.attachShader(m,b),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function A(w){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(m)||"",N=r.getShaderInfoLog(b)||"",X=r.getShaderInfoLog(E)||"",L=P.trim(),$=N.trim(),J=X.trim(),V=!0,re=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,b,E);else{let q=Am(r,b,"vertex"),te=Am(r,E,"fragment");ke("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+q+`
`+te)}else L!==""?ze("WebGLProgram: Program Info Log:",L):($===""||J==="")&&(re=!1);re&&(w.diagnostics={runnable:V,programLog:L,vertexShader:{log:$,prefix:x},fragmentShader:{log:J,prefix:g}})}r.deleteShader(b),r.deleteShader(E),_=new Ns(r,m),T=Cb(r,m)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,vb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=E,this}var zb=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dh(e),t.set(e,i)),i}},Dh=class{constructor(e){this.id=zb++,this.code=e,this.usedTimes=0}};function kb(n){return n===pr||n===Va||n===Ga}function Hb(n,e,t,i,r,s){let a=new Ma,o=new Lh,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,T,R,w,P,N){let X=w.fog,L=P.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||$,J),re=d[_.type],q=i.precision;_.precision!==null&&(q=i.getMaxPrecision(_.precision),q!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let te=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ne=te!==void 0?te.length:0,Me=0;L.morphAttributes.position!==void 0&&(Me=1),L.morphAttributes.normal!==void 0&&(Me=2),L.morphAttributes.color!==void 0&&(Me=3);let Ue,K,me,Se;if(re){let xe=Ti[re];Ue=xe.vertexShader,K=xe.fragmentShader}else{Ue=_.vertexShader,K=_.fragmentShader;let xe=o.getVertexShaderStage(_),dt=o.getFragmentShaderStage(_);o.update(_,xe,dt),me=xe.id,Se=dt.id}let Ie=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ve=P.isInstancedMesh===!0,Ct=P.isBatchedMesh===!0,De=!!_.map,st=!!_.matcap,ut=!!V,je=ut&&V.isPMREMTexture===!0,tn=!!_.aoMap,Bt=!!_.lightMap,Mn=!!_.bumpMap&&_.wireframe===!1,Tt=!!_.normalMap,di=!!_.displacementMap,Xt=!!_.emissiveMap,zn=!!_.metalnessMap,kn=!!_.roughnessMap,Hn=_.anisotropy>0,U=_.clearcoat>0,Vn=_.diffuseRoughness>0,bt=_.dispersion>0,St=_.retroreflectivity>0,ge=_.iridescence>0,zt=_.sheen>0,Ne=_.transmission>0,We=Hn&&!!_.anisotropyMap,C=U&&!!_.clearcoatMap,S=U&&!!_.clearcoatNormalMap,B=U&&!!_.clearcoatRoughnessMap,se=Vn&&!!_.diffuseRoughnessMap,ee=ge&&!!_.iridescenceMap,ce=ge&&!!_.iridescenceThicknessMap,de=zt&&!!_.sheenColorMap,Z=zt&&!!_.sheenRoughnessMap,j=!!_.specularMap,ue=!!_.specularColorMap,I=!!_.specularIntensityMap,Q=Ne&&!!_.transmissionMap,Y=Ne&&!!_.thicknessMap,he=!!_.gradientMap,oe=!!_.alphaMap,le=_.alphaTest>0,Pe=!!_.alphaHash,$e=!!_.extensions,ae=Si;_.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Le=je?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Xe={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:Ue,fragmentShader:K,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:Se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Ct,batchingColor:Ct&&P._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&P.instanceColor!==null,instancingMorph:Ve&&P.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:De,matcap:st,envMap:ut,envMapMode:ut&&V.mapping,envMapPMREM:je,envMapMaxLod:je?Le.length-1:null,envMapSize:je?Le[0].width:null,aoMap:tn,lightMap:Bt,bumpMap:Mn,normalMap:Tt,displacementMap:di,emissiveMap:Xt,normalMapObjectSpace:Tt&&_.normalMapType===Zp,normalMapTangentSpace:Tt&&_.normalMapType===gh,packedNormalMap:Tt&&_.normalMapType===gh&&kb(_.normalMap.format),metalnessMap:zn,roughnessMap:kn,anisotropy:Hn,anisotropyMap:We,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:B,diffuseRoughness:Vn,diffuseRoughnessMap:se,dispersion:bt,retroreflection:St,iridescence:ge,iridescenceMap:ee,iridescenceThicknessMap:ce,sheen:zt,sheenColorMap:de,sheenRoughnessMap:Z,specularMap:j,specularColorMap:ue,specularIntensityMap:I,transmission:Ne,transmissionMap:Q,thicknessMap:Y,gradientMap:he,opaque:_.transparent===!1&&_.blending===Ls&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:le,alphaHash:Pe,combine:_.combine,mapUv:De&&p(_.map.channel),aoMapUv:tn&&p(_.aoMap.channel),lightMapUv:Bt&&p(_.lightMap.channel),bumpMapUv:Mn&&p(_.bumpMap.channel),normalMapUv:Tt&&p(_.normalMap.channel),displacementMapUv:di&&p(_.displacementMap.channel),emissiveMapUv:Xt&&p(_.emissiveMap.channel),metalnessMapUv:zn&&p(_.metalnessMap.channel),roughnessMapUv:kn&&p(_.roughnessMap.channel),anisotropyMapUv:We&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:de&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(_.sheenRoughnessMap.channel),specularMapUv:j&&p(_.specularMap.channel),specularColorMapUv:ue&&p(_.specularColorMap.channel),specularIntensityMapUv:I&&p(_.specularIntensityMap.channel),transmissionMapUv:Q&&p(_.transmissionMap.channel),thicknessMapUv:Y&&p(_.thicknessMap.channel),alphaMapUv:oe&&p(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Tt||Hn),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(De||oe),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Tt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Me,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:De&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===ht,decodeVideoTextureEmissive:Xt&&_.emissiveMap.isVideoTexture===!0&&tt.getTransfer(_.emissiveMap.colorSpace)===ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===jt,flipSided:_.side===Ot,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$e&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&_.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)T.push(R),T.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(T,_),f(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function f(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let T=d[_.type],R;if(T){let w=Ti[T];R=Gr.clone(w.uniforms)}else R=_.uniforms;return R}function y(_,T){let R=u.get(T);return R!==void 0?++R.usedTimes:(R=new Bb(n,T,_,r),l.push(R),u.set(T,R)),R}function b(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:E,programs:l,dispose:A}}function Vb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Gb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Im(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,x,g,f){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:f},n[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=m,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=f),e++,v}function c(d,p,m,x,g,f,v){v.reversedDepth===!0&&(g=-g);let y=o(d,p,m,x,g,f);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function l(d,p,m,x,g,f){let v=o(d,p,m,x,g,f);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,p){t.length>1&&t.sort(d||Gb),i.length>1&&i.sort(p||Im),r.length>1&&r.sort(p||Im)}function h(){for(let d=e,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function Wb(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Lm,n.set(i,[a])):r>=s.length?(a=new Lm,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function qb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Fe};break;case"SpotLight":t={position:new O,direction:new O,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function Xb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $b=0;function Yb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Jb(n){let e=new qb,t=Xb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let r=new O,s=new mt,a=new mt;function o(l){let u=0,h=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,m=0,x=0,g=0,f=0,v=0,y=0,b=0,E=0,A=0,_=0,T=0,R=0,w=0;l.sort(Yb);for(let N=0,X=l.length;N<X;N++){let L=l[N],$=L.color,J=L.intensity,V=L.distance,re=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===pr?re=L.shadow.map.texture:re=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=$.r*J,h+=$.g*J,d+=$.b*J;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],J);w++}else if(L.isSunLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[m]=ne,i.sunShadowMap[m]=re;let Me=te.getViewportCount();for(let Ue=0;Ue<Me;Ue++)i.sunShadowMatrix[x+Ue]=te.getMatrix(Ue),i.sunShadowCascade[x+Ue]=te._cascadeData[Ue];x+=Me,m++}i.sun[p]=q,p++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=re,i.directionalShadowMatrix[g]=L.shadow.matrix,E++}i.directional[g]=q,g++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy($).multiplyScalar(J),q.distance=V,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[v]=q;let te=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,te.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[v]=te.matrix,L.castShadow){let ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.spotShadow[v]=ne,i.spotShadowMap[v]=re,_++}v++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy($).multiplyScalar(J),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=q,y++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let te=L.shadow,ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,ne.shadowCameraNear=te.camera.near,ne.shadowCameraFar=te.camera.far,i.pointShadow[f]=ne,i.pointShadowMap[f]=re,i.pointShadowMatrix[f]=L.shadow.matrix,A++}i.point[f]=q,f++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(J),q.groundColor.copy(L.groundColor).multiplyScalar(J),i.hemi[b]=q,b++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let P=i.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==f||P.spotLength!==v||P.rectAreaLength!==y||P.hemiLength!==b||P.numSunShadows!==m||P.numDirectionalShadows!==E||P.numPointShadows!==A||P.numSpotShadows!==_||P.numSpotMaps!==T||P.numLightProbes!==w)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=f,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-R,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=w,P.sunLength=p,P.directionalLength=g,P.pointLength=f,P.spotLength=v,P.rectAreaLength=y,P.hemiLength=b,P.numSunShadows=m,P.numDirectionalShadows=E,P.numPointShadows=A,P.numSpotShadows=_,P.numSpotMaps=T,P.numLightProbes=w,i.version=$b++)}function c(l,u){let h=0,d=0,p=0,m=0,x=0,g=0,f=u.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){let b=l[v];if(b.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(f),h++}else if(b.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),d++}else if(b.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),m++}else if(b.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(f),a.identity(),s.copy(b.matrixWorld),s.premultiply(f),a.extractRotation(s),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(f),g++}}}return{setup:o,setupView:c,state:i}}function Dm(n){let e=new Jb(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Zb(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Dm(n),e.set(r,[o])):s>=a.length?(o=new Dm(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jb=`uniform sampler2D shadow_pass;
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
}`,Qb=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],eS=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Um=new mt,Wa=new O,Ch=new O;function tS(n,e,t){let i=new Or,r=new Re,s=new Re,a=new yt,o=new fc,c=new dc,l={},u=t.maxTextureSize,h={[bi]:Ot,[Ot]:bi,[jt]:jt},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Kb,fragmentShader:jb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new kt;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let f=this.type;this.render=function(A,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Cp&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oa);let R=n.getRenderTarget(),w=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Xi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let X=f!==this.type;X&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach($=>$.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,$=A.length;L<$;L++){let J=A[L],V=J.shadow;if(V===void 0){ze("WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let re=V.getFrameExtents();r.multiply(re),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,V.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||X===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Is){if(J.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new wt(r.x,r.y,{format:pr,type:Ht,minFilter:rn,magFilter:rn,generateMipmaps:!1}),V.map.texture.name=J.name+".shadowMap",V.map.depthTexture=new Gi(r.x,r.y,qn),V.map.depthTexture.name=J.name+".shadowMapDepth",V.map.depthTexture.format=Hi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Kt,V.map.depthTexture.magFilter=Kt}else J.isPointLight?(V.map=new Xa(r.x),V.map.depthTexture=new Pa(r.x,si)):(V.map=new wt(r.x,r.y),V.map.depthTexture=new Gi(r.x,r.y,si)),V.map.depthTexture.name=J.name+".shadowMap",V.map.depthTexture.format=Hi,this.type===Oa?(V.map.depthTexture.compareFunction=q?xh:vh,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Kt,V.map.depthTexture.magFilter=Kt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);let te=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();J.isPointLight!==!0&&V.updateMatrices(J,T);let ne=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let Me=0;Me<te;Me++){let Ue=V.getCamera(Me);if(J.isPointLight){let K=V.camera,me=V.matrix,Se=J.distance||K.far;Se!==K.far&&(K.far=Se,K.updateProjectionMatrix()),Wa.setFromMatrixPosition(J.matrixWorld),K.position.copy(Wa),Ch.copy(K.position),Ch.add(Qb[Me]),K.up.copy(eS[Me]),K.lookAt(Ch),K.updateMatrixWorld(),me.makeTranslation(-Wa.x,-Wa.y,-Wa.z),Um.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Um,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(V.map),n.clear());let K=V.getViewport(Me);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),N.viewport(a)}i=V.getFrustum(Me),b(_,T,Ue,J,ne,this.type)}V.isPointLightShadow!==!0&&this.type===Is&&v(V,T),V.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(R,w,P)};function v(A,_){let T=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new wt(r.x,r.y,{format:pr,type:Ht}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(_,null,T,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(_,null,T,p,x,null)}function y(A,_,T,R){let w=null,P=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)w=P;else if(w=T.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=w.uuid,X=_.uuid,L=l[N];L===void 0&&(L={},l[N]=L);let $=L[X];$===void 0&&($=w.clone(),L[X]=$,_.addEventListener("dispose",E)),w=$}if(w.visible=_.visible,w.wireframe=_.wireframe,R===Is?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:h[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=n.properties.get(w);N.light=T}return w}function b(A,_,T,R,w,P){if(A.visible===!1)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===Is)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let L=e.update(A),$=A.material;if(Array.isArray($)){let J=L.groups;for(let V=0,re=J.length;V<re;V++){let q=J[V],te=$[q.materialIndex];if(te&&te.visible){let ne=y(A,te,R,P);A.onBeforeShadow(n,A,_,T,L,ne,q),n.renderBufferDirect(T,null,L,ne,A,q),A.onAfterShadow(n,A,_,T,L,ne,q)}}}else if($.visible){let J=y(A,$,R,P);A.onBeforeShadow(n,A,_,T,L,J,null),n.renderBufferDirect(T,null,L,J,A,null),A.onAfterShadow(n,A,_,T,L,J,null)}}let X=A.children;for(let L=0,$=X.length;L<$;L++)b(X[L],_,T,R,w,P)}function E(A){A.target.removeEventListener("dispose",E);for(let T in l){let R=l[T],w=A.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function nS(n,e){function t(){let I=!1,Q=new yt,Y=null,he=new yt(0,0,0,0);return{setMask:function(oe){Y!==oe&&!I&&(n.colorMask(oe,oe,oe,oe),Y=oe)},setLocked:function(oe){I=oe},setClear:function(oe,le,Pe,$e,ae){ae===!0&&(oe*=$e,le*=$e,Pe*=$e),Q.set(oe,le,Pe,$e),he.equals(Q)===!1&&(n.clearColor(oe,le,Pe,$e),he.copy(Q))},reset:function(){I=!1,Y=null,he.set(-1,0,0,0)}}}function i(){let I=!1,Q=!1,Y=null,he=null,oe=null;return{setReversed:function(le){if(Q!==le){let Pe=e.get("EXT_clip_control");le?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),Q=le;let $e=oe;oe=null,this.setClear($e)}},getReversed:function(){return Q},setTest:function(le){le?ve(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(le){Y!==le&&!I&&(n.depthMask(le),Y=le)},setFunc:function(le){if(Q&&(le=am[le]),he!==le){switch(le){case $o:n.depthFunc(n.NEVER);break;case Yo:n.depthFunc(n.ALWAYS);break;case Jo:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case Zo:n.depthFunc(n.EQUAL);break;case Ko:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=le}},setLocked:function(le){I=le},setClear:function(le){oe!==le&&(oe=le,Q&&(le=1-le),n.clearDepth(le))},reset:function(){I=!1,Y=null,he=null,oe=null,Q=!1}}}function r(){let I=!1,Q=null,Y=null,he=null,oe=null,le=null,Pe=null,$e=null,ae=null;return{setTest:function(Le){I||(Le?ve(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Le){Q!==Le&&!I&&(n.stencilMask(Le),Q=Le)},setFunc:function(Le,Xe,xe){(Y!==Le||he!==Xe||oe!==xe)&&(n.stencilFunc(Le,Xe,xe),Y=Le,he=Xe,oe=xe)},setOp:function(Le,Xe,xe){(le!==Le||Pe!==Xe||$e!==xe)&&(n.stencilOp(Le,Xe,xe),le=Le,Pe=Xe,$e=xe)},setLocked:function(Le){I=Le},setClear:function(Le){ae!==Le&&(n.clearStencil(Le),ae=Le)},reset:function(){I=!1,Q=null,Y=null,he=null,oe=null,le=null,Pe=null,$e=null,ae=null}}}let s=new t,a=new i,o=new r,c={},l=new WeakMap,u={},h={},d={},p=new WeakMap,m=[],x=null,g=!1,f=null,v=null,y=null,b=null,E=null,A=null,_=null,T=new Fe(0,0,0),R=0,w=!1,P=null,N=null,X=null,L=null,$=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,re=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=re>=1):q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=re>=2);let te=null,ne={},Me=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),K=new yt().fromArray(Me),me=new yt().fromArray(Ue);function Se(I,Q,Y,he){let oe=new Uint8Array(4),le=n.createTexture();n.bindTexture(I,le),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<Y;Pe++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(Q+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return le}let Ie={};Ie[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(Ms),Mn(!1),Tt(Zu),ve(n.CULL_FACE),tn(Xi);function ve(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function Ve(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Ct(I,Q){return d[I]!==Q?(n.bindFramebuffer(I,Q),d[I]=Q,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Q),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function De(I,Q){let Y=m,he=!1;if(I){Y=p.get(Q),Y===void 0&&(Y=[],p.set(Q,Y));let oe=I.textures;if(Y.length!==oe.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Pe=oe.length;le<Pe;le++)Y[le]=n.COLOR_ATTACHMENT0+le;Y.length=oe.length,he=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,he=!0);he&&n.drawBuffers(Y)}function st(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let ut={[Br]:n.FUNC_ADD,[Rp]:n.FUNC_SUBTRACT,[Pp]:n.FUNC_REVERSE_SUBTRACT};ut[Ip]=n.MIN,ut[Lp]=n.MAX;let je={[Dp]:n.ZERO,[Up]:n.ONE,[Np]:n.SRC_COLOR,[Qu]:n.SRC_ALPHA,[Hp]:n.SRC_ALPHA_SATURATE,[zp]:n.DST_COLOR,[Fp]:n.DST_ALPHA,[Op]:n.ONE_MINUS_SRC_COLOR,[eh]:n.ONE_MINUS_SRC_ALPHA,[kp]:n.ONE_MINUS_DST_COLOR,[Bp]:n.ONE_MINUS_DST_ALPHA,[Vp]:n.CONSTANT_COLOR,[Gp]:n.ONE_MINUS_CONSTANT_COLOR,[Wp]:n.CONSTANT_ALPHA,[qp]:n.ONE_MINUS_CONSTANT_ALPHA};function tn(I,Q,Y,he,oe,le,Pe,$e,ae,Le){if(I===Xi){g===!0&&(Ve(n.BLEND),g=!1);return}if(g===!1&&(ve(n.BLEND),g=!0),I!==wp){if(I!==f||Le!==w){if((v!==Br||E!==Br)&&(n.blendEquation(n.FUNC_ADD),v=Br,E=Br),Le)switch(I){case Ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fr:n.blendFunc(n.ONE,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ju:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ke("WebGLState: Invalid blending: ",I);break}else switch(I){case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ku:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ju:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",I);break}y=null,b=null,A=null,_=null,T.set(0,0,0),R=0,f=I,w=Le}return}oe=oe||Q,le=le||Y,Pe=Pe||he,(Q!==v||oe!==E)&&(n.blendEquationSeparate(ut[Q],ut[oe]),v=Q,E=oe),(Y!==y||he!==b||le!==A||Pe!==_)&&(n.blendFuncSeparate(je[Y],je[he],je[le],je[Pe]),y=Y,b=he,A=le,_=Pe),($e.equals(T)===!1||ae!==R)&&(n.blendColor($e.r,$e.g,$e.b,ae),T.copy($e),R=ae),f=I,w=!1}function Bt(I,Q){I.side===jt?Ve(n.CULL_FACE):ve(n.CULL_FACE);let Y=I.side===Ot;Q&&(Y=!Y),Mn(Y),I.blending===Ls&&I.transparent===!1?tn(Xi):tn(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let he=I.stencilWrite;o.setTest(he),he&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Xt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mn(I){P!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),P=I)}function Tt(I){I!==Ep?(ve(n.CULL_FACE),I!==N&&(I===Zu?n.cullFace(n.BACK):I===Ap?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),N=I}function di(I){I!==X&&(V&&n.lineWidth(I),X=I)}function Xt(I,Q,Y){I?(ve(n.POLYGON_OFFSET_FILL),(L!==Q||$!==Y)&&(L=Q,$=Y,a.getReversed()&&(Q=-Q,Y=-Y),n.polygonOffset(Q,Y))):Ve(n.POLYGON_OFFSET_FILL)}function zn(I){I?ve(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function kn(I){I===void 0&&(I=n.TEXTURE0+J-1),te!==I&&(n.activeTexture(I),te=I)}function Hn(I,Q,Y){Y===void 0&&(te===null?Y=n.TEXTURE0+J-1:Y=te);let he=ne[Y];he===void 0&&(he={type:void 0,texture:void 0},ne[Y]=he),(he.type!==I||he.texture!==Q)&&(te!==Y&&(n.activeTexture(Y),te=Y),n.bindTexture(I,Q||Ie[I]),he.type=I,he.texture=Q)}function U(){let I=ne[te];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Vn(){try{n.compressedTexImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function bt(){try{n.compressedTexImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function St(){try{n.texSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function ge(){try{n.texSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function We(){try{n.texStorage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function C(){try{n.texStorage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function S(){try{n.texImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function B(){try{n.texImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function se(I){return h[I]!==void 0?h[I]:n.getParameter(I)}function ee(I,Q){h[I]!==Q&&(n.pixelStorei(I,Q),h[I]=Q)}function ce(I){K.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function de(I){me.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),me.copy(I))}function Z(I,Q){let Y=l.get(Q);Y===void 0&&(Y=new WeakMap,l.set(Q,Y));let he=Y.get(I);he===void 0&&(he=n.getUniformBlockIndex(Q,I.name),n.uniformBlockBinding(Q,he,he),Y.set(I,he))}function j(I,Q,Y){let oe=l.get(Q).get(I);c[oe]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,Y),c[oe]=Y)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},te=null,ne={},d={},c={},p=new WeakMap,m=[],x=null,g=!1,f=null,v=null,y=null,b=null,E=null,A=null,_=null,T=new Fe(0,0,0),R=0,w=!1,P=null,N=null,X=null,L=null,$=null,K.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ve,disable:Ve,bindFramebuffer:Ct,drawBuffers:De,useProgram:st,setBlending:tn,setMaterial:Bt,setFlipSided:Mn,setCullFace:Tt,setLineWidth:di,setPolygonOffset:Xt,setScissorTest:zn,activeTexture:kn,bindTexture:Hn,unbindTexture:U,compressedTexImage2D:Vn,compressedTexImage3D:bt,texImage2D:S,texImage3D:B,pixelStorei:ee,getParameter:se,updateUBOMapping:Z,uniformBlockBinding:j,texStorage2D:We,texStorage3D:C,texSubImage2D:St,texSubImage3D:ge,compressedTexSubImage2D:zt,compressedTexSubImage3D:Ne,scissor:ce,viewport:de,reset:ue}}function iS(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,u=new WeakMap,h=new Set,d,p=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,S){return g?new OffscreenCanvas(C,S):ya("canvas")}function v(C,S,B){let se=1,ee=We(C);if((ee.width>B||ee.height>B)&&(se=B/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(se*ee.width),de=Math.floor(se*ee.height);d===void 0&&(d=f(ce,de));let Z=S?f(ce,de):d;return Z.width=ce,Z.height=de,Z.getContext("2d").drawImage(C,0,0,ce,de),ze("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ce+"x"+de+")."),Z}else return"data"in C&&ze("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function y(C){return C.generateMipmaps}function b(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(C,S,B,se,ee,ce=!1){if(C!==null){if(n[C]!==void 0)return n[C];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;se&&(de=e.get("EXT_texture_norm16"),de||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8),B===n.UNSIGNED_SHORT&&de&&(Z=de.R16_EXT),B===n.SHORT&&de&&(Z=de.R16_SNORM_EXT)),S===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),S===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8),B===n.UNSIGNED_SHORT&&de&&(Z=de.RG16_EXT),B===n.SHORT&&de&&(Z=de.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&(B===n.UNSIGNED_SHORT&&de&&(Z=de.RGB16_EXT),B===n.SHORT&&de&&(Z=de.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),S===n.RGBA){let j=ce?xa:tt.getTransfer(ee);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=j===ht?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&de&&(Z=de.RGBA16_EXT),B===n.SHORT&&de&&(Z=de.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,S){let B;return C?S===null||S===si||S===kr?B=n.DEPTH24_STENCIL8:S===qn?B=n.DEPTH32F_STENCIL8:S===Us&&(B=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===si||S===kr?B=n.DEPTH_COMPONENT24:S===qn?B=n.DEPTH_COMPONENT32F:S===Us&&(B=n.DEPTH_COMPONENT16),B}function T(C,S){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Kt&&C.minFilter!==rn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function R(C){let S=new WeakRef(C);i.get(C).__ref=S,m.add(S),x.register(C,S,S)}function w(C){let S=i.get(C).__ref;S!==void 0&&(m.delete(S),x.unregister(S))}function P(C){X(C.target)}function N(C){L(C.target)}function X(C){C.removeEventListener("dispose",P),w(C),J(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function L(C){C.removeEventListener("dispose",N),w(C),re(C)}function $(){for(let C of m){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):X(S))}m.clear(),h.clear()}function J(C){let S=i.get(C);if(S.__webglInit===void 0)return;let B=C.source,se=p.get(B);if(se){let ee=se[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&V(C),Object.keys(se).length===0&&p.delete(B)}i.remove(C)}function V(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let B=C.source,se=p.get(B);delete se[S.__cacheKey],a.memory.textures--}function re(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&X(B),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let ce=0;ce<S.__webglFramebuffer[ee].length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[ee][ce]);else n.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[ee]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let se=C.textures;for(let ee=0,ce=se.length;ee<ce;ee++){let de=i.get(se[ee]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(se[ee])}i.remove(C)}let q=0;function te(){q=0}function ne(){return q}function Me(C){q=C}function Ue(){let C=q;return C>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,C}function K(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function me(C,S){let B=i.get(C);if(C.isVideoTexture&&zt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let se=C.image;if(se===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(B,C,S);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+S)}function Se(C,S){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Bt(B,C,S);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+S)}function Ie(C,S){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Bt(B,C,S);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+S)}function ve(C,S){let B=i.get(C);if(C.version>0&&B.__version!==C.version){Mn(B,C,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+S)}let Ve={[ec]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[tc]:n.MIRRORED_REPEAT},Ct={[Kt]:n.NEAREST,[Yp]:n.NEAREST_MIPMAP_NEAREST,[Fa]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[Cc]:n.LINEAR_MIPMAP_NEAREST,[ri]:n.LINEAR_MIPMAP_LINEAR},De={[jp]:n.NEVER,[_h]:n.ALWAYS,[Qp]:n.LESS,[vh]:n.LEQUAL,[em]:n.EQUAL,[xh]:n.GEQUAL,[tm]:n.GREATER,[nm]:n.NOTEQUAL};function st(C,S){if(S.type===qn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===rn||S.magFilter===Cc||S.magFilter===Fa||S.magFilter===ri||S.minFilter===rn||S.minFilter===Cc||S.minFilter===Fa||S.minFilter===ri)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ve[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ve[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ve[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ct[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ct[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,De[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Kt||S.minFilter!==Fa&&S.minFilter!==ri||S.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ut(C,S){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",P),R(S));let se=S.source,ee=p.get(se);ee===void 0&&(ee={},p.set(se,ee));let ce=K(S);if(ce!==C.__cacheKey){ee[ce]===void 0&&(ee[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[ce].usedTimes++;let de=ee[C.__cacheKey];de!==void 0&&(ee[C.__cacheKey].usedTimes--,de.usedTimes===0&&V(S)),C.__cacheKey=ce,C.__webglTexture=ee[ce].texture}return B}function je(C,S,B){return Math.floor(Math.floor(C/B)/S)}function tn(C,S,B,se){let ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,B,se,S.data);else{ce.sort((I,Q)=>I.start-Q.start);let de=0;for(let I=1;I<ce.length;I++){let Q=ce[de],Y=ce[I],he=Q.start+Q.count,oe=je(Y.start,S.width,4),le=je(Q.start,S.width,4);Y.start<=he+1&&oe===le&&je(Y.start+Y.count-1,S.width,4)===oe?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++de,ce[de]=Y)}ce.length=de+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let I=0,Q=ce.length;I<Q;I++){let Y=ce[I],he=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),le=he%S.width,Pe=Math.floor(he/S.width),$e=oe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,le,Pe,$e,ae,B,se,S.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Bt(C,S,B){let se=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=n.TEXTURE_3D);let ee=ut(C,S),ce=S.source;t.bindTexture(se,C.__webglTexture,n.TEXTURE0+B);let de=i.get(ce);if(ce.version!==de.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ae=tt.getPrimaries(tt.workingColorSpace),Le=S.colorSpace===Dn?null:tt.getPrimaries(S.colorSpace),Xe=S.colorSpace===Dn||ae===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let j=v(S.image,!1,r.maxTextureSize);j=Ne(S,j);let ue=s.convert(S.format,S.colorSpace),I=s.convert(S.type),Q=A(S.internalFormat,ue,I,S.normalized,S.colorSpace,S.isVideoTexture);st(se,S);let Y,he=S.mipmaps,oe=S.isVideoTexture!==!0,le=de.__version===void 0||ee===!0,Pe=ce.dataReady,$e=T(S,j);if(S.isDepthTexture)Q=_(S.format===$i,S.type),le&&(oe?t.texStorage2D(n.TEXTURE_2D,1,Q,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,Q,j.width,j.height,0,ue,I,null));else if(S.isDataTexture)if(he.length>0){oe&&le&&t.texStorage2D(n.TEXTURE_2D,$e,Q,he[0].width,he[0].height);for(let ae=0,Le=he.length;ae<Le;ae++)Y=he[ae],oe?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Y.width,Y.height,ue,I,Y.data):t.texImage2D(n.TEXTURE_2D,ae,Q,Y.width,Y.height,0,ue,I,Y.data);S.generateMipmaps=!1}else oe?(le&&t.texStorage2D(n.TEXTURE_2D,$e,Q,j.width,j.height),Pe&&tn(S,j,ue,I)):t.texImage2D(n.TEXTURE_2D,0,Q,j.width,j.height,0,ue,I,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,Q,he[0].width,he[0].height,j.depth);for(let ae=0,Le=he.length;ae<Le;ae++)if(Y=he[ae],S.format!==ai)if(ue!==null)if(oe){if(Pe)if(S.layerUpdates.size>0){let Xe=Eh(Y.width,Y.height,S.format,S.type);for(let xe of S.layerUpdates){let dt=Y.data.subarray(xe*Xe/Y.data.BYTES_PER_ELEMENT,(xe+1)*Xe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,xe,Y.width,Y.height,1,ue,dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,j.depth,ue,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Q,Y.width,Y.height,j.depth,0,Y.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,j.depth,ue,I,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Q,Y.width,Y.height,j.depth,0,ue,I,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{oe&&le&&t.texStorage2D(n.TEXTURE_2D,$e,Q,he[0].width,he[0].height);for(let ae=0,Le=he.length;ae<Le;ae++)Y=he[ae],S.format!==ai?ue!==null?oe?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Y.width,Y.height,ue,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Q,Y.width,Y.height,0,Y.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Y.width,Y.height,ue,I,Y.data):t.texImage2D(n.TEXTURE_2D,ae,Q,Y.width,Y.height,0,ue,I,Y.data)}else if(S.isDataArrayTexture)if(oe){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,Q,j.width,j.height,j.depth),Pe)if(S.layerUpdates.size>0){let ae=Eh(j.width,j.height,S.format,S.type);for(let Le of S.layerUpdates){let Xe=j.data.subarray(Le*ae/j.data.BYTES_PER_ELEMENT,(Le+1)*ae/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,j.width,j.height,1,ue,I,Xe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,I,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,j.width,j.height,j.depth,0,ue,I,j.data);else if(S.isData3DTexture)oe?(le&&t.texStorage3D(n.TEXTURE_3D,$e,Q,j.width,j.height,j.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,I,j.data)):t.texImage3D(n.TEXTURE_3D,0,Q,j.width,j.height,j.depth,0,ue,I,j.data);else if(S.isFramebufferTexture){if(le)if(oe)t.texStorage2D(n.TEXTURE_2D,$e,Q,j.width,j.height);else{let ae=j.width,Le=j.height;for(let Xe=0;Xe<$e;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,Q,ae,Le,0,ue,I,null),ae>>=1,Le>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),j.parentNode!==ae){ae.appendChild(j),h.add(S),ae.onpaint=Le=>{let Xe=Le.changedElements;for(let xe of h)Xe.includes(xe.image)&&(xe.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let Xe=n.RGBA,xe=n.RGBA,dt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,xe,dt,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(oe&&le){let ae=We(he[0]);t.texStorage2D(n.TEXTURE_2D,$e,Q,ae.width,ae.height)}for(let ae=0,Le=he.length;ae<Le;ae++)Y=he[ae],oe?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ue,I,Y):t.texImage2D(n.TEXTURE_2D,ae,Q,ue,I,Y);S.generateMipmaps=!1}else if(oe){if(le){let ae=We(j);t.texStorage2D(n.TEXTURE_2D,$e,Q,ae.width,ae.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,I,j)}else t.texImage2D(n.TEXTURE_2D,0,Q,ue,I,j);y(S)&&S.mipmapsAutoUpdate===!0&&b(se),de.__version=ce.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Mn(C,S,B){if(S.image.length!==6)return;let se=ut(C,S),ee=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let ce=i.get(ee);if(ee.version!==ce.__version||se===!0){t.activeTexture(n.TEXTURE0+B);let de=tt.getPrimaries(tt.workingColorSpace),Z=S.colorSpace===Dn?null:tt.getPrimaries(S.colorSpace),j=S.colorSpace===Dn||de===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ue=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,Q=[];for(let xe=0;xe<6;xe++)!ue&&!I?Q[xe]=v(S.image[xe],!0,r.maxCubemapSize):Q[xe]=I?S.image[xe].image:S.image[xe],Q[xe]=Ne(S,Q[xe]);let Y=Q[0],he=s.convert(S.format,S.colorSpace),oe=s.convert(S.type),le=A(S.internalFormat,he,oe,S.normalized,S.colorSpace),Pe=S.isVideoTexture!==!0,$e=ce.__version===void 0||se===!0,ae=ee.dataReady,Le=T(S,Y);st(n.TEXTURE_CUBE_MAP,S);let Xe;if(S.isDepthTexture){if(le=_(S.format===$i,S.type),$e)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,le,Y.width,Y.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,Y.width,Y.height,0,he,oe,null)}else if(ue){Pe&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,le,Y.width,Y.height);for(let xe=0;xe<6;xe++){Xe=Q[xe].mipmaps;for(let dt=0;dt<Xe.length;dt++){let $t=Xe[dt];S.format!==ai?he!==null?Pe?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt,0,0,$t.width,$t.height,he,$t.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt,le,$t.width,$t.height,0,$t.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt,0,0,$t.width,$t.height,he,oe,$t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt,le,$t.width,$t.height,0,he,oe,$t.data)}}}else{if(Xe=S.mipmaps,Pe&&$e){Xe.length>0&&Le++;let xe=We(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,le,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(I){Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Q[xe].width,Q[xe].height,he,oe,Q[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,Q[xe].width,Q[xe].height,0,he,oe,Q[xe].data);for(let dt=0;dt<Xe.length;dt++){let Qi=Xe[dt].image[xe].image;Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt+1,0,0,Qi.width,Qi.height,he,oe,Qi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt+1,le,Qi.width,Qi.height,0,he,oe,Qi.data)}}else{Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,he,oe,Q[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,he,oe,Q[xe]);for(let dt=0;dt<Xe.length;dt++){let $t=Xe[dt];Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt+1,0,0,he,oe,$t.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt+1,le,he,oe,$t.image[xe])}}}y(S)&&S.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ce.__version=ee.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Tt(C,S,B,se,ee,ce){let de=s.convert(B.format,B.colorSpace),Z=s.convert(B.type),j=A(B.internalFormat,de,Z,B.normalized,B.colorSpace),ue=i.get(S),I=i.get(B);if(I.__renderTarget=S,!ue.__hasExternalTextures){let Q=Math.max(1,S.width>>ce),Y=Math.max(1,S.height>>ce);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ce,j,Q,Y,S.depth,0,de,Z,null):t.texImage2D(ee,ce,j,Q,Y,0,de,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ge(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,I.__webglTexture,0,St(S)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,I.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function di(C,S,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let se=S.depthTexture,ee=se&&se.isDepthTexture?se.type:null,ce=_(S.stencilBuffer,ee),de=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(S),ce,S.width,S.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(S),ce,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ce,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,C)}else{let se=S.textures;for(let ee=0;ee<se.length;ee++){let ce=se[ee],de=s.convert(ce.format,ce.colorSpace),Z=s.convert(ce.type),j=A(ce.internalFormat,de,Z,ce.normalized,ce.colorSpace);ge(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(S),j,S.width,S.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(S),j,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,j,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xt(C,S,B){let se=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(S.depthTexture);ee.__renderTarget=S;let ce=se?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||ce.width!==S.width||ce.height!==S.height)&&(ce.width=S.width,ce.height=S.height,S.depthTexture.needsUpdate=!0),se?ve(S.depthTexture,0):me(S.depthTexture,0);let de=ee.__webglTexture,Z=St(S),j=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,ue=S.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Hi)ge(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,de,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,de,0);else if(S.depthTexture.format===$i)ge(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,de,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zn(C){let S=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),se){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=se}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let se=0;se<6;se++)Xt(S.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?Xt(S.__webglFramebuffer[0],C,0):Xt(S.__webglFramebuffer,C,0);else if(B){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=n.createRenderbuffer(),di(S.__webglDepthbuffer[se],C,!1);else{let ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ce)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),di(S.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function kn(C,S,B){let se=i.get(C);S!==void 0&&Tt(se.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&zn(C)}function Hn(C){let S=C.texture,B=i.get(C),se=i.get(S);C.addEventListener("dispose",N),R(C);let ee=C.textures,ce=C.isWebGLCubeRenderTarget===!0,de=ee.length>1;if(de||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=S.version,a.memory.textures++),ce){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let j=0;j<S.mipmaps.length;j++)B.__webglFramebuffer[Z][j]=n.createFramebuffer()}else B.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(S.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)B.__webglFramebuffer[Z]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(de)for(let Z=0,j=ee.length;Z<j;Z++){let ue=i.get(ee[Z]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ge(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){let j=ee[Z];B.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let ue=s.convert(j.format,j.colorSpace),I=s.convert(j.type),Q=A(j.internalFormat,ue,I,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),Y=St(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,Q,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),di(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),st(n.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)Tt(B.__webglFramebuffer[Z][j],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else Tt(B.__webglFramebuffer[Z],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(S)?b(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Z=0,j=ee.length;Z<j;Z++){let ue=ee[Z],I=i.get(ue),Q=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,I.__webglTexture),st(Q,ue),Tt(B.__webglFramebuffer,C,ue,n.COLOR_ATTACHMENT0+Z,Q,0),y(ue)&&b(Q)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),st(Z,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)Tt(B.__webglFramebuffer[j],C,S,n.COLOR_ATTACHMENT0,Z,j);else Tt(B.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,Z,0);y(S)?b(Z):S.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&zn(C)}function U(C){let S=C.textures;for(let B=0,se=S.length;B<se;B++){let ee=S[B];if(y(ee)&&ee.mipmapsAutoUpdate===!0){let ce=E(C),de=i.get(ee).__webglTexture;t.bindTexture(ce,de),b(ce),t.unbindTexture()}}}let Vn=[];function bt(C){if(C.samples>0){if(ge(C)===!1){let S=C.textures,B=C.width,se=C.height,ee=n.COLOR_BUFFER_BIT,ce=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(C),Z=S.length>1;if(Z)for(let ue=0;ue<S.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ue=0;ue<S.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let I=i.get(S[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,B,se,0,0,B,se,ee,n.NEAREST),c===!0&&(Vn.length=0,Vn.push(n.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Vn.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Vn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ue=0;ue<S.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let I=i.get(S[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function St(C){return Math.min(r.maxSamples,C.samples)}function ge(C){let S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function zt(C){let S=a.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function Ne(C,S){let B=C.colorSpace,se=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==gi&&B!==Dn&&(tt.getTransfer(B)===ht?(se!==ai||ee!==Ln)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",B)),S}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Ue,this.resetTextureUnits=te,this.getTextureUnits=ne,this.setTextureUnits=Me,this.setTexture2D=me,this.setTexture2DArray=Se,this.setTexture3D=Ie,this.setTextureCube=ve,this.rebindTextures=kn,this.setupRenderTarget=Hn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=zn,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=ge,this.dispose=$}function rS(n,e){function t(i,r=Dn){let s,a=tt.getTransfer(r);if(i===Ln)return n.UNSIGNED_BYTE;if(i===Rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uh)return n.BYTE;if(i===hh)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===wc)return n.INT;if(i===si)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Ht)return n.HALF_FLOAT;if(i===ph)return n.ALPHA;if(i===mh)return n.RGB;if(i===ai)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===Ic)return n.RED;if(i===Lc)return n.RED_INTEGER;if(i===pr)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Uc)return n.RGBA_INTEGER;if(i===Ba||i===za||i===ka||i===Ha)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===za)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Oc||i===Fc||i===Bc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Nc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===kc||i===Hc||i===Vc||i===Gc||i===Va||i===Wc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zc||i===kc)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Hc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vc)return s.COMPRESSED_R11_EAC;if(i===Gc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Va)return s.COMPRESSED_RG11_EAC;if(i===Wc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qc||i===Xc||i===$c||i===Yc||i===Jc||i===Zc||i===Kc||i===jc||i===Qc||i===el||i===tl||i===nl||i===il||i===rl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===il)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sl||i===al||i===ol)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===sl)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cl||i===ll||i===Ga||i===ul)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===cl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ga)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ul)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var sS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aS=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ke({vertexShader:sS,fragmentShader:aS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Nt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends vi{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new Uh,f={},v=t.getContextAttributes(),y=null,b=null,E=[],A=[],_=new Re,T=null,R=null,w=new un;w.viewport=new yt;let P=new un;P.viewport=new yt;let N=[w,P],X=new Tc,L=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let me=E[K];return me===void 0&&(me=new As,E[K]=me),me.getTargetRaySpace()},this.getControllerGrip=function(K){let me=E[K];return me===void 0&&(me=new As,E[K]=me),me.getGripSpace()},this.getHand=function(K){let me=E[K];return me===void 0&&(me=new As,E[K]=me),me.getHandSpace()};function J(K){let me=A.indexOf(K.inputSource);if(me===-1)return;let Se=E[me];Se!==void 0&&(Se.update(K.inputSource,K.frame,l||a),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",re);for(let K=0;K<E.length;K++){let me=A[K];me!==null&&(A[K]=null,E[K].disconnect(me))}L=null,$=null,g.reset();for(let K in f)delete f[K];if(e.setRenderTarget(y),p=null,d=null,h=null,r=null,b=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",V),r.addEventListener("inputsourceschange",re),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ie=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?$i:Hi,Ie=v.stencil?kr:si);let Ve={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ve),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new wt(d.textureWidth,d.textureHeight,{format:ai,type:Ln,depthTexture:new Gi(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new wt(p.framebufferWidth,p.framebufferHeight,{format:ai,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ue.setContext(r),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(K){for(let me=0;me<K.removed.length;me++){let Se=K.removed[me],Ie=A.indexOf(Se);Ie>=0&&(A[Ie]=null,E[Ie].disconnect(Se))}for(let me=0;me<K.added.length;me++){let Se=K.added[me],Ie=A.indexOf(Se);if(Ie===-1){for(let Ve=0;Ve<E.length;Ve++)if(Ve>=A.length){A.push(Se),Ie=Ve;break}else if(A[Ve]===null){A[Ve]=Se,Ie=Ve;break}if(Ie===-1)break}let ve=E[Ie];ve&&ve.connect(Se)}}function q(K,me){me===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(me.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let me=K.near,Se=K.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),X.near=P.near=w.near=me,X.far=P.far=w.far=Se,(L!==X.near||$!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),L=X.near,$=X.far),X.layers.mask=K.layers.mask|6,w.layers.mask=X.layers.mask&-5,P.layers.mask=X.layers.mask&-3;let Ie=K.parent,ve=X.cameras;q(X,Ie);for(let Ve=0;Ve<ve.length;Ve++)q(ve[Ve],Ie);X.projectionMatrix.copy(w.projectionMatrix),X.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),te(K,X,Ie)};function te(K,me,Se){Se===null?K.matrix.copy(me.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(me.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(me.projectionMatrix),K.projectionMatrixInverse.copy(me.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ic*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(K){return f[K]};let ne=null;function Me(K,me){if(u=me.getViewerPose(l||a),m=me,u!==null){let Se=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Ie=!1;Se.length!==X.cameras.length&&(X.cameras.length=0,Ie=!0);for(let De=0;De<Se.length;De++){let st=Se[De],ut=null;if(p!==null)ut=p.getViewport(st);else{let tn=h.getViewSubImage(d,st);ut=tn.viewport,De===0&&(e.setRenderTargetTextures(b,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(b))}let je=N[De];je===void 0&&(je=new un,je.layers.enable(De),je.viewport=new yt,N[De]=je),je.matrix.fromArray(st.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(st.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ut.x,ut.y,ut.width,ut.height),De===0&&(X.matrix.copy(je.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ie===!0&&X.cameras.push(je)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let De=h.getDepthInformation(Se[0]);De&&De.isValid&&De.texture&&g.init(De,r.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let De=0;De<Se.length;De++){let st=Se[De].camera;if(st){let ut=f[st];ut||(ut=new Ia,f[st]=ut);let je=h.getCameraImage(st);ut.sourceTexture=je}}}}for(let Se=0;Se<E.length;Se++){let Ie=A[Se],ve=E[Se];Ie!==null&&ve!==void 0&&ve.update(Ie,me,l||a)}ne&&ne(K,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),m=null}let Ue=new Nm;Ue.setAnimationLoop(Me),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}},oS=new mt,qm=new Ge;qm.set(-1,0,0,0,1,0,0,0,1);function cS(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Sh(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,v,y,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),h(g,f)):f.isMeshPhongMaterial?(s(g,f),u(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,b)):f.isMeshMatcapMaterial?(s(g,f),m(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),x(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,v,y):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ot&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ot&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let v=e.get(f),y=v.envMap,b=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(oS.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qm),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,v,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=y*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,v){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ot&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let v=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function lS(n,e,t,i){let r={},s={};function a(v,y){let b=y.program;i.uniformBlockBinding(v,b,r[v.id])}function o(v,y){let b=r[v.id];b===void 0&&(m(v),b=c(v),r[v.id]=b,v.addEventListener("dispose",g));let E=y.program;i.updateUBOMapping(v,E);let A=e.render.frame;s[v.id]!==A&&(l(v),s[v.id]=A)}function c(v){let y=n.createBuffer(),b=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function l(v){let y=r[v.id],b=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,_=b.length;A<_;A++){let T=b[A];if(Array.isArray(T))for(let R=0,w=T.length;R<w;R++)u(T[R],A,R,E);else u(T,A,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,b,E){if(d(v,y,b,E)===!0){let A=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let R=0;R<_.length;R++){let w=_[R],P=x(w,!0);h(w,v.__data,T),T+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function h(v,y,b){typeof v=="number"||typeof v=="boolean"?y[b]=v:v.isMatrix3?(y[b]=v.elements[0],y[b+1]=v.elements[1],y[b+2]=v.elements[2],y[b+3]=0,y[b+4]=v.elements[3],y[b+5]=v.elements[4],y[b+6]=v.elements[5],y[b+7]=0,y[b+8]=v.elements[6],y[b+9]=v.elements[7],y[b+10]=v.elements[8],y[b+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-b),b):v.toArray(y,b)}function d(v,y,b,E){let A=v.value,_=y+"_"+b;if(Array.isArray(A)){E[_]===void 0&&(E[_]=[]);let T=E[_],R=!1;for(let w=0;w<A.length;w++)p(A[w],T,w)===!0&&(R=!0);return R}return p(A,E,_)}function p(v,y,b){if(y[b]===void 0)return typeof v=="number"||typeof v=="boolean"?y[b]=v:ArrayBuffer.isView(v)?y[b]=v.slice():y[b]=v.clone(),!0;{let E=y[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return y[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let y=v.uniforms,b=0,E=16;for(let _=0,T=y.length;_<T;_++){let R=Array.isArray(y[_])?y[_]:[y[_]];for(let w=0,P=R.length;w<P;w++){let N=R[w],X=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(y[_])||Array.isArray(N.value),$=b;for(let V=0,re=X.length;V<re;V++){let q=X[V],te=x(q,L),ne=b%E,Me=ne%te.boundary,Ue=ne+Me;b+=Me,Ue!==0&&E-Ue<te.storage&&(b+=E-Ue),V===0&&($=b),b+=te.storage}let J=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new J((b-$)/Float32Array.BYTES_PER_ELEMENT),N.__offset=$}}let A=b%E;return A>0&&(b+=E-A),v.__size=b,v.__cache={},this}function x(v,y){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){let y=v.target;y.removeEventListener("dispose",g),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(let v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:f}}var uS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function hS(){return Mi===null&&(Mi=new Ca(uS,16,16,pr,Ht),Mi.name="DFG_LUT",Mi.minFilter=rn,Mi.magFilter=rn,Mi.wrapS=mi,Mi.wrapT=mi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var ml=class{constructor(e={}){let{canvas:t=im(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ln}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=p,g=new Set([Uc,Dc,Lc]),f=new Set([Ln,si,Us,kr,Rc,Pc]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},E=null,A=null,_=[],T=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,N=null,X=null,L=null,$=null;this._outputColorSpace=Zt;let J=0,V=0,re=null,q=-1,te=null,ne=new yt,Me=new yt,Ue=null,K=new Fe(0),me=0,Se=t.width,Ie=t.height,ve=1,Ve=null,Ct=null,De=new yt(0,0,Se,Ie),st=new yt(0,0,Se,Ie),ut=!1,je=new Or,tn=new lc,Bt=!1,Mn=!1,Tt=new mt,di=new O,Xt=new yt,zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kn=!1;function Hn(){return re===null?ve:1}let U=i;function Vn(M,D){return t.getContext(M,D)}let bt,St,ge,zt,Ne,We,C,S,B,se,ee,ce,de,Z,j,ue,I,Q,Y,he,oe,le,Pe;try{let M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){let D="webgl2";if(U=Vn(D,M),U===null)throw Vn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(M){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ke("WebGLRenderer: "+M.message),M}function $e(){bt=new Sy(U),bt.init(),oe=new rS(U,bt),St=new hy(U,bt,e,oe),ge=new nS(U,bt),St.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),X=U.createFramebuffer(),L=U.createFramebuffer(),$=U.createFramebuffer(),zt=new Ey(U),Ne=new Vb,We=new iS(U,bt,ge,Ne,St,oe,zt),C=new by(w),S=new Cv(U),le=new ly(U,S),B=new My(U,S,zt,le),se=new Cy(U,B,S,le,zt),Q=new Ay(U,St,We),j=new fy(Ne),ee=new Hb(w,C,bt,St,le,j),ce=new cS(w,Ne),de=new Wb,Z=new Zb(bt),I=new cy(w,C,ge,se,m,c),ue=new tS(w,se,St),Pe=new lS(U,zt,St,ge),Y=new uy(U,bt,zt),he=new Ty(U,bt,zt),zt.programs=ee.programs,w.capabilities=St,w.extensions=bt,w.properties=Ne,w.renderLists=de,w.shadowMap=ue,w.state=ge,w.info=zt}x!==Ln&&(R=new Ry(x,t.width,t.height,o,r,s));let ae=new Nh(w,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=bt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=bt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(M){M!==void 0&&(ve=M,this.setSize(Se,Ie,!1))},this.getSize=function(M){return M.set(Se,Ie)},this.setSize=function(M,D,H=!0){if(ae.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=M,Ie=D,t.width=Math.floor(M*ve),t.height=Math.floor(D*ve),H===!0&&(t.style.width=M+"px",t.style.height=D+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(Se*ve,Ie*ve).floor()},this.setDrawingBufferSize=function(M,D,H){Se=M,Ie=D,ve=H,t.width=Math.floor(M*H),t.height=Math.floor(D*H),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(x===Ln){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ne)},this.getViewport=function(M){return M.copy(De)},this.setViewport=function(M,D,H,F){M.isVector4?De.set(M.x,M.y,M.z,M.w):De.set(M,D,H,F),ge.viewport(ne.copy(De).multiplyScalar(Hn()).round())},this.getScissor=function(M){return M.copy(st)},this.setScissor=function(M,D,H,F){M.isVector4?st.set(M.x,M.y,M.z,M.w):st.set(M,D,H,F),ge.scissor(Me.copy(st).multiplyScalar(Hn()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(M){ge.setScissorTest(ut=M)},this.setOpaqueSort=function(M){Ve=M},this.setTransparentSort=function(M){Ct=M},this.getClearColor=function(M){return M.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,H=!0){let F=0;if(M){let z=!1;if(re!==null){let pe=re.texture.format;z=g.has(pe)}if(z){let pe=re.texture.type,Te=f.has(pe),fe=I.getClearColor(),ye=I.getClearAlpha(),we=fe.r,qe=fe.g,Qe=fe.b;Te?(v[0]=we,v[1]=qe,v[2]=Qe,v[3]=ye,U.clearBufferuiv(U.COLOR,0,v)):(y[0]=we,y[1]=qe,y[2]=Qe,y[3]=ye,U.clearBufferiv(U.COLOR,0,y))}else F|=U.COLOR_BUFFER_BIT}D&&(F|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(F|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&U.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),N=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),I.dispose(),de.dispose(),Z.dispose(),We.dispose(),Ne.dispose(),C.dispose(),se.dispose(),B.dispose(),le.dispose(),Pe.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Vd),ae.removeEventListener("sessionend",Gd),wr.stop()};function Le(M){M.preventDefault(),ba("WebGLRenderer: Context Lost."),P=!0}function Xe(){ba("WebGLRenderer: Context Restored."),P=!1;let M=zt.autoReset,D=ue.enabled,H=ue.autoUpdate,F=ue.needsUpdate,z=ue.type;$e(),zt.autoReset=M,ue.enabled=D,ue.autoUpdate=H,ue.needsUpdate=F,ue.type=z}function xe(M){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function dt(M){let D=M.target;D.removeEventListener("dispose",dt),$t(D)}function $t(M){Qi(M),Ne.remove(M)}function Qi(M){let D=Ne.get(M).programs;D!==void 0&&(D.forEach(function(H){ee.releaseProgram(H)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,H,F,z,pe){D===null&&(D=zn);let Te=z.isMesh&&z.matrixWorld.determinantAffine()<0,fe=Dg(M,D,H,F,z);ge.setMaterial(F,Te);let ye=H.index,we=1;if(F.wireframe===!0){if(ye=B.getWireframeAttribute(H),ye===void 0)return;we=2}let qe=H.drawRange,Qe=H.attributes.position,Ee=qe.start*we,et=(qe.start+qe.count)*we;pe!==null&&(Ee=Math.max(Ee,pe.start*we),et=Math.min(et,(pe.start+pe.count)*we)),ye!==null?(Ee=Math.max(Ee,0),et=Math.min(et,ye.count)):Qe!=null&&(Ee=Math.max(Ee,0),et=Math.min(et,Qe.count));let Dt=et-Ee;if(Dt<0||Dt===1/0)return;le.setup(z,F,fe,H,ye);let xt,gt=Y;if(ye!==null&&(xt=S.get(ye),gt=he,gt.setIndex(xt)),z.isMesh)F.wireframe===!0?(ge.setLineWidth(F.wireframeLinewidth*Hn()),gt.setMode(U.LINES)):gt.setMode(U.TRIANGLES);else if(z.isLine){let an=F.linewidth;an===void 0&&(an=1),ge.setLineWidth(an*Hn()),z.isLineSegments?gt.setMode(U.LINES):z.isLineLoop?gt.setMode(U.LINE_LOOP):gt.setMode(U.LINE_STRIP)}else z.isPoints?gt.setMode(U.POINTS):z.isSprite&&gt.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))gt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let an=z._multiDrawStarts,Ae=z._multiDrawCounts,_n=z._multiDrawCount,ct=ye?S.get(ye).bytesPerElement:1,Rr=Ne.get(F).currentProgram.getUniforms();for(let on=0;on<_n;on++)Rr.setValue(U,"_gl_DrawID",on),gt.render(an[on]/ct,Ae[on])}else if(z.isInstancedMesh)gt.renderInstances(Ee,Dt,z.count);else if(H.isInstancedBufferGeometry){let an=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ae=Math.min(H.instanceCount,an);gt.renderInstances(Ee,Dt,Ae)}else gt.render(Ee,Dt)};function Hd(M,D,H,F){N!==null&&M.isNodeMaterial&&N.setObject(F,M),Bt===!0&&j.setState(M,H,!1),M.transparent===!0&&M.side===jt&&M.forceSinglePass===!1?(M.side=Ot,M.needsUpdate=!0,aa(M,D,F),M.side=bi,M.needsUpdate=!0,aa(M,D,F),M.side=jt):aa(M,D,F)}this.compile=function(M,D,H=null){H===null&&(H=M),N!==null&&N.renderStart(M,D,H),A=Z.get(H),A.init(D),T.push(A),H.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),M!==H&&M.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights(),N!==null&&N.updateLights(A.state.lightsArray),Mn=this.localClippingEnabled,Bt=j.init(this.clippingPlanes,Mn),Bt===!0&&j.setGlobalState(this.clippingPlanes,D),N!==null&&ue.render(A.state.shadowsArray,H,D);let F=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let Te=0;Te<pe.length;Te++){let fe=pe[Te];Hd(fe,H,D,z),F.add(fe)}else Hd(pe,H,D,z),F.add(pe)}),A=T.pop(),N!==null&&N.renderEnd(),F},this.compileAsync=function(M,D,H=null){let F=this.compile(M,D,H);return new Promise(z=>{function pe(){if(F.forEach(function(Te){let ye=Ne.get(Te).currentProgram;(ye===void 0||ye.isReady())&&F.delete(Te)}),F.size===0){z(M);return}setTimeout(pe,10)}bt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let _u=null;function Ig(M){_u&&_u(M)}function Vd(){wr.stop()}function Gd(){wr.start()}let wr=new Nm;wr.setAnimationLoop(Ig),typeof self<"u"&&wr.setContext(self),this.setAnimationLoop=function(M){_u=M,ae.setAnimationLoop(M),M===null?wr.stop():wr.start()},ae.addEventListener("sessionstart",Vd),ae.addEventListener("sessionend",Gd),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(M,D);let H=ae.enabled===!0&&ae.isPresenting===!0,F=R!==null&&(re===null||H)&&R.begin(w,re);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),M.isScene===!0&&M.onBeforeRender(w,M,D,re),A=Z.get(M,T.length),A.init(D),A.state.textureUnits=We.getTextureUnits(),T.push(A),Tt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?tn.setFromArrayCamera(D):je.setFromProjectionMatrix(Tt,Wn,D.reversedDepth),Mn=this.localClippingEnabled,Bt=j.init(this.clippingPlanes,Mn),E=de.get(M,_.length),E.init(),_.push(E),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Te=w.xr.getDepthSensingMesh();Te!==null&&yu(Te,D,-1/0,w.sortObjects)}yu(M,D,0,w.sortObjects),E.finish(),N!==null&&N.updateLights(A.state.lightsArray),w.sortObjects===!0&&E.sort(Ve,Ct),kn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,kn&&I.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&j.beginShadows();let z=A.state.shadowsArray;if(ue.render(z,M,D),Bt===!0&&j.endShadows(),(F&&R.hasRenderPass())===!1){let Te=E.opaque,fe=E.transmissive;if(A.setupLights(),D.isArrayCamera){let ye=D.cameras;if(fe.length>0)for(let we=0,qe=ye.length;we<qe;we++){let Qe=ye[we];qd(Te,fe,M,Qe)}kn&&I.render(M);for(let we=0,qe=ye.length;we<qe;we++){let Qe=ye[we];Wd(E,M,Qe,Qe.viewport)}}else fe.length>0&&qd(Te,fe,M,D),kn&&I.render(M),Wd(E,M,D)}re!==null&&V===0&&(We.updateMultisampleRenderTarget(re),We.updateRenderTargetMipmap(re)),F&&R.end(w),M.isScene===!0&&M.onAfterRender(w,M,D),le.resetDefaultState(),q=-1,te=null,T.pop(),T.length>0?(A=T[T.length-1],We.setTextureUnits(A.state.textureUnits),Bt===!0&&j.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,N!==null&&N.renderEnd()};function yu(M,D,H,F){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){let Te=D.isArrayCamera?tn:je;if(!M.frustumCulled||M.intersectsFrustum(Te)){F&&Xt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Tt);let fe=se.update(M),ye=M.material;ye.visible&&E.push(M,fe,ye,H,Xt.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Te=D.isArrayCamera?tn:je;if(!M.frustumCulled||M.intersectsFrustum(Te)){let fe=se.update(M),ye=M.material;if(F&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Xt.copy(M.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Xt.copy(fe.boundingSphere.center)),Xt.applyMatrix4(M.matrixWorld).applyMatrix4(Tt)),Array.isArray(ye)){let we=fe.groups;for(let qe=0,Qe=we.length;qe<Qe;qe++){let Ee=we[qe],et=ye[Ee.materialIndex];et&&et.visible&&E.push(M,fe,et,H,Xt.z,Ee,D)}}else ye.visible&&E.push(M,fe,ye,H,Xt.z,null,D)}}}let pe=M.children;for(let Te=0,fe=pe.length;Te<fe;Te++)yu(pe[Te],D,H,F)}function Wd(M,D,H,F){let{opaque:z,transmissive:pe,transparent:Te}=M;A.setupLightsView(H),Bt===!0&&j.setGlobalState(w.clippingPlanes,H),F&&ge.viewport(ne.copy(F)),z.length>0&&_o(z,D,H),pe.length>0&&_o(pe,D,H),Te.length>0&&_o(Te,D,H),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function qd(M,D,H,F){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[F.id]===void 0){let Ee=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[F.id]=new wt(1,1,{generateMipmaps:!0,type:Ee?Ht:Ln,minFilter:ri,samples:Math.max(4,St.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let pe=A.state.transmissionRenderTarget[F.id],Te=F.viewport||ne;pe.setSize(Te.z*w.transmissionResolutionScale,Te.w*w.transmissionResolutionScale);let fe=w.getRenderTarget(),ye=w.getActiveCubeFace(),we=w.getActiveMipmapLevel();w.setRenderTarget(pe),w.getClearColor(K),me=w.getClearAlpha(),me<1&&w.setClearColor(16777215,.5),w.clear(),kn&&I.render(H);let qe=w.toneMapping;w.toneMapping=Si;let Qe=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),A.setupLightsView(F),Bt===!0&&j.setGlobalState(w.clippingPlanes,F),_o(M,H,F),We.updateMultisampleRenderTarget(pe),We.updateRenderTargetMipmap(pe),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let et=0,Dt=D.length;et<Dt;et++){let xt=D[et],{object:gt,geometry:an,material:Ae,group:_n}=xt;if(Ae.side===jt&&gt.layers.test(F.layers)){let ct=Ae.side;Ae.side=Ot,Ae.needsUpdate=!0,Xd(gt,H,F,an,Ae,_n),Ae.side=ct,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(We.updateMultisampleRenderTarget(pe),We.updateRenderTargetMipmap(pe))}w.setRenderTarget(fe,ye,we),w.setClearColor(K,me),Qe!==void 0&&(F.viewport=Qe),w.toneMapping=qe}function _o(M,D,H){let F=D.isScene===!0?D.overrideMaterial:null;for(let z=0,pe=M.length;z<pe;z++){let Te=M[z],{object:fe,geometry:ye,group:we}=Te,qe=Te.material;qe.allowOverride===!0&&F!==null&&(qe=F),fe.layers.test(H.layers)&&Xd(fe,D,H,ye,qe,we)}}function Xd(M,D,H,F,z,pe){N!==null&&z.isNodeMaterial&&N.setObject(M,z),M.onBeforeRender(w,D,H,F,z,pe),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(w,D,H,F,M,pe),z.transparent===!0&&z.side===jt&&z.forceSinglePass===!1?(z.side=Ot,z.needsUpdate=!0,w.renderBufferDirect(H,D,F,z,M,pe),z.side=bi,z.needsUpdate=!0,w.renderBufferDirect(H,D,F,z,M,pe),z.side=jt):w.renderBufferDirect(H,D,F,z,M,pe),M.onAfterRender(w,D,H,F,z,pe)}function $d(M){let D=0;for(let H of M)H.texture!==null&&D++;return D}function aa(M,D,H){D.isScene!==!0&&(D=zn);let F=Ne.get(M),z=A.state.lights,pe=A.state.shadowsArray,Te=z.state.version,fe=ee.getParameters(M,z.state,pe,D,H,A.state.lightProbeGridArray),ye=ee.getProgramCacheKey(fe),we=F.programs;F.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,F.fog=D.fog;let qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;F.envMap=C.get(M.envMap||F.environment,qe),F.envMapRotation=F.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,we===void 0&&(M.addEventListener("dispose",dt),we=new Map,F.programs=we,F.programVariants=new Map);let Qe=we.get(ye);if(Qe!==void 0){if(F.currentProgram===Qe&&F.lightsStateVersion===Te)return Jd(M,fe),Qe}else fe.uniforms=ee.getUniforms(M),N!==null&&M.isNodeMaterial&&N.build(M,H,fe),M.onBeforeCompile(fe,w),Qe=ee.acquireProgram(fe,ye),we.set(ye,Qe),F.uniforms=fe.uniforms;let Ee=F.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ee.clippingPlanes=j.uniform),Jd(M,fe),F.needsLights=Ng(M),F.lightsStateVersion=Te,F.needsLights&&(Ee.ambientLightColor.value=z.state.ambient,Ee.lightProbe.value=z.state.probe,Ee.sunLights.value=z.state.sun,Ee.sunLightShadows.value=z.state.sunShadow,Ee.directionalLights.value=z.state.directional,Ee.directionalLightShadows.value=z.state.directionalShadow,Ee.spotLights.value=z.state.spot,Ee.spotLightShadows.value=z.state.spotShadow,Ee.rectAreaLights.value=z.state.rectArea,Ee.ltc_1.value=z.state.rectAreaLTC1,Ee.ltc_2.value=z.state.rectAreaLTC2,Ee.pointLights.value=z.state.point,Ee.pointLightShadows.value=z.state.pointShadow,Ee.hemisphereLights.value=z.state.hemi,Ee.sunShadowMatrix.value=z.state.sunShadowMatrix,Ee.sunShadowCascade.value=z.state.sunShadowCascade,Ee.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ee.spotLightMatrix.value=z.state.spotLightMatrix,Ee.spotLightMap.value=z.state.spotLightMap,Ee.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=$d(A.state.lightProbeGridArray),F.currentProgram=Qe,F.uniformsList=null,Qe}function Lg(M,D,H,F,z){let pe=Ne.get(M),Te=pe.currentProgram.id+","+F+","+z,fe=pe.programVariants.get(Te);return fe===void 0?(fe=aa(M,D,H),pe.programVariants.set(Te,fe)):(pe.currentProgram=fe,pe.uniformsList=null,pe.outputColorSpace=F,pe.toneMapping=z),fe}function Yd(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Ns.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function Jd(M,D){let H=Ne.get(M);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Dg(M,D,H,F,z){D.isScene!==!0&&(D=zn),We.resetTextureUnits();let pe=D.fog,Te=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?D.environment:null,fe=re===null?w.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:tt.workingColorSpace,ye=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,we=C.get(F.envMap||Te,ye),qe=F.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Qe=!!H.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ee=!!H.morphAttributes.position,et=!!H.morphAttributes.normal,Dt=!!H.morphAttributes.color,xt=Si;F.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(xt=w.toneMapping);let gt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,an=gt!==void 0?gt.length:0,Ae=Ne.get(F),_n=A.state.lights;if(Bt===!0&&(Mn===!0||M!==te)){let Et=M===te&&F.id===q;j.setState(F,M,Et)}let ct=!1,Rr=!1;F.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==_n.state.version||z.isBatchedMesh&&Ae.batching===!1||!z.isBatchedMesh&&Ae.batching===!0||z.isBatchedMesh&&Ae.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ae.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ae.instancing===!1||!z.isInstancedMesh&&Ae.instancing===!0||z.isSkinnedMesh&&Ae.skinning===!1||!z.isSkinnedMesh&&Ae.skinning===!0||z.isInstancedMesh&&Ae.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ae.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ae.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ae.instancingMorph===!1&&z.morphTexture!==null||Ae.envMap!==we||F.fog===!0&&Ae.fog!==pe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==j.numPlanes||Ae.numIntersection!==j.numIntersection)||Ae.vertexAlphas!==qe||Ae.vertexTangents!==Qe||Ae.morphTargets!==Ee||Ae.morphNormals!==et||Ae.morphColors!==Dt||Ae.morphTargetsCount!==an||Ae.numLightProbeGrids!==$d(A.state.lightProbeGridArray)?ct=!0:(Ae.outputColorSpace!==fe||Ae.toneMapping!==xt)&&(Rr=!0):(ct=!0,Ae.__version=F.version);let on=Ae.currentProgram;(ct===!0||Rr===!0)&&(on=Rr===!0?Lg(F,D,z,fe,xt):aa(F,D,z),N&&F.isNodeMaterial&&N.onUpdateProgram(F,on,Ae));let yo=!1,er=!1,Pr=!1,rt=on.getUniforms(),nn=Ae.uniforms;if(ge.useProgram(on.program)&&(yo=!0,er=!0,Pr=!0),F.id!==q&&(q=F.id,er=!0),yo||te!==M){ge.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),rt.setValue(U,"projectionMatrix",M.projectionMatrix),rt.setValue(U,"viewMatrix",M.matrixWorldInverse);let Yt=rt.map.cameraPosition;Yt!==void 0&&Yt.setValue(U,di.setFromMatrixPosition(M.matrixWorld)),St.logarithmicDepthBuffer&&rt.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&rt.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),te!==M&&(te=M,er=!0,Pr=!0)}if(Ae.needsLights&&(_n.state.sunShadowMap.length>0&&rt.setValue(U,"sunShadowMap",_n.state.sunShadowMap,We),_n.state.directionalShadowMap.length>0&&rt.setValue(U,"directionalShadowMap",_n.state.directionalShadowMap,We),_n.state.spotShadowMap.length>0&&rt.setValue(U,"spotShadowMap",_n.state.spotShadowMap,We),_n.state.pointShadowMap.length>0&&rt.setValue(U,"pointShadowMap",_n.state.pointShadowMap,We)),z.isSkinnedMesh){rt.setOptional(U,z,"bindMatrix"),rt.setOptional(U,z,"bindMatrixInverse");let Et=z.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),rt.setValue(U,"boneTexture",Et.boneTexture,We))}z.isBatchedMesh&&(rt.setOptional(U,z,"batchingTexture"),rt.setValue(U,"batchingTexture",z._matricesTexture,We),rt.setOptional(U,z,"batchingIdTexture"),rt.setValue(U,"batchingIdTexture",z._indirectTexture,We),rt.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&rt.setValue(U,"batchingColorTexture",z._colorsTexture,We));let jn=H.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&Q.update(z,H,on),(er||Ae.receiveShadow!==z.receiveShadow)&&(Ae.receiveShadow=z.receiveShadow,rt.setValue(U,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&D.environment!==null&&(nn.envMapIntensity.value=D.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=hS()),er){if(rt.setValue(U,"toneMappingExposure",w.toneMappingExposure),Ae.needsLights&&Ug(nn,Pr),pe&&F.fog===!0&&ce.refreshFogUniforms(nn,pe),ce.refreshMaterialUniforms(nn,F,ve,Ie,A.state.transmissionRenderTarget[M.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Et=b,Yt=0;for(let Di of A.state.lightProbeGridArray)Di.texture!==null&&(Et.textures[Yt]=Di.texture,Et.min[Yt]=Di.boundingBox.min,Et.max[Yt]=Di.boundingBox.max,Et.resolution[Yt]=Di.resolution,Yt++);for(let Di in Et)Et[Di].length=Yt;nn.probesSH.value=Et.textures,nn.probesMin.value=Et.min,nn.probesMax.value=Et.max,nn.probesResolution.value=Et.resolution}Ns.upload(U,Yd(Ae),nn,We)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ns.upload(U,Yd(Ae),nn,We),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&rt.setValue(U,"center",z.center),rt.setValue(U,"modelViewMatrix",z.modelViewMatrix),rt.setValue(U,"normalMatrix",z.normalMatrix),rt.setValue(U,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let Et=F.uniformsGroups;for(let Yt=0,Di=Et.length;Yt<Di;Yt++){let Kd=Et[Yt];Pe.update(Kd,on),Pe.bind(Kd,on)}}return on}function Ug(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function Ng(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(M,D,H){let F=Ne.get(M);F.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Ne.get(M.texture).__webglTexture=D,Ne.get(M.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:H,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let H=Ne.get(M);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,H=0){re=M,J=D,V=H;let F=null,z=!1,pe=!1;if(M){let fe=Ne.get(M);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(U.FRAMEBUFFER,fe.__webglFramebuffer),ne.copy(M.viewport),Me.copy(M.scissor),Ue=M.scissorTest,ge.viewport(ne),ge.scissor(Me),ge.setScissorTest(Ue),q=-1;return}else if(fe.__webglFramebuffer===void 0)We.setupRenderTarget(M);else if(fe.__hasExternalTextures)We.rebindTextures(M,Ne.get(M.texture).__webglTexture,Ne.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let qe=M.depthTexture;if(fe.__boundDepthTexture!==qe){if(qe!==null&&Ne.has(qe)&&(M.width!==qe.image.width||M.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(M)}}let ye=M.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(pe=!0);let we=Ne.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(we[D])?F=we[D][H]:F=we[D],z=!0):M.samples>0&&We.useMultisampledRTT(M)===!1?F=Ne.get(M).__webglMultisampledFramebuffer:Array.isArray(we)?F=we[H]:F=we,ne.copy(M.viewport),Me.copy(M.scissor),Ue=M.scissorTest}else ne.copy(De).multiplyScalar(ve).floor(),Me.copy(st).multiplyScalar(ve).floor(),Ue=ut;if(H!==0&&(F=X),ge.bindFramebuffer(U.FRAMEBUFFER,F)&&ge.drawBuffers(M,F),ge.viewport(ne),ge.scissor(Me),ge.setScissorTest(Ue),z){let fe=Ne.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,fe.__webglTexture,H)}else if(pe){let fe=D;for(let ye=0;ye<M.textures.length;ye++){let we=Ne.get(M.textures[ye]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ye,we.__webglTexture,H,fe)}}else if(M!==null&&H!==0){let fe=Ne.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fe.__webglTexture,H)}q=-1};function Zd(M){let D=Ne.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=St.textureFormatReadable(M.format),D.__typeReadable=St.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,H,F,z,pe,Te,fe=0){if(!(M&&M.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te],Array.isArray(ye)&&(ye=ye[0])),ye){ge.bindFramebuffer(U.FRAMEBUFFER,ye);try{let we=M.textures[fe],qe=we.format,Qe=we.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let Ee=Zd(we);if(Ee.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-F&&H>=0&&H<=M.height-z&&U.readPixels(D,H,F,z,oe.convert(qe),oe.convert(Qe),pe)}finally{let we=re!==null?Ne.get(re).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(M,D,H,F,z,pe,Te,fe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te],Array.isArray(ye)&&(ye=ye[0])),ye)if(D>=0&&D<=M.width-F&&H>=0&&H<=M.height-z){ge.bindFramebuffer(U.FRAMEBUFFER,ye);let we=M.textures[fe],qe=we.format,Qe=we.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let Ee=Zd(we);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,et),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),U.readPixels(D,H,F,z,oe.convert(qe),oe.convert(Qe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Dt=re!==null?Ne.get(re).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,Dt);let xt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await sm(U,xt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,et),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(et),U.deleteSync(xt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,H=0){let F=Math.pow(2,-H),z=Math.floor(M.image.width*F),pe=Math.floor(M.image.height*F),Te=D!==null?D.x:0,fe=D!==null?D.y:0;We.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,H,0,0,Te,fe,z,pe),ge.unbindTexture()},this.copyTextureToTexture=function(M,D,H=null,F=null,z=0,pe=0){let Te,fe,ye,we,qe,Qe,Ee,et,Dt,xt=M.isCompressedTexture?M.mipmaps[pe]:M.image;if(H!==null)Te=H.max.x-H.min.x,fe=H.max.y-H.min.y,ye=H.isBox3?H.max.z-H.min.z:1,we=H.min.x,qe=H.min.y,Qe=H.isBox3?H.min.z:0;else{let rt=Math.pow(2,-z);Te=Math.floor(xt.width*rt),fe=Math.floor(xt.height*rt),M.isDataArrayTexture?ye=xt.depth:M.isData3DTexture?ye=Math.floor(xt.depth*rt):ye=1,we=0,qe=0,Qe=0}F!==null?(Ee=F.x,et=F.y,Dt=F.z):(Ee=0,et=0,Dt=0);let gt=oe.convert(D.format),an=oe.convert(D.type),Ae;D.isData3DTexture?(We.setTexture3D(D,0),Ae=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(We.setTexture2DArray(D,0),Ae=U.TEXTURE_2D_ARRAY):(We.setTexture2D(D,0),Ae=U.TEXTURE_2D),ge.activeTexture(U.TEXTURE0),ge.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ge.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ge.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let _n=ge.getParameter(U.UNPACK_ROW_LENGTH),ct=ge.getParameter(U.UNPACK_IMAGE_HEIGHT),Rr=ge.getParameter(U.UNPACK_SKIP_PIXELS),on=ge.getParameter(U.UNPACK_SKIP_ROWS),yo=ge.getParameter(U.UNPACK_SKIP_IMAGES);ge.pixelStorei(U.UNPACK_ROW_LENGTH,xt.width),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt.height),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,we),ge.pixelStorei(U.UNPACK_SKIP_ROWS,qe),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,Qe);let er=M.isDataArrayTexture||M.isData3DTexture,Pr=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let rt=Ne.get(M),nn=Ne.get(D),jn=Ne.get(rt.__renderTarget),Et=Ne.get(nn.__renderTarget);ge.bindFramebuffer(U.READ_FRAMEBUFFER,jn.__webglFramebuffer),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Yt=0;Yt<ye;Yt++)er&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.get(M).__webglTexture,z,Qe+Yt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.get(D).__webglTexture,pe,Dt+Yt)),U.blitFramebuffer(we,qe,we+Te,qe+fe,Ee,et,Ee+Te,et+fe,U.DEPTH_BUFFER_BIT,U.NEAREST);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Ne.has(M)){let rt=Ne.get(M),nn=Ne.get(D);ge.bindFramebuffer(U.READ_FRAMEBUFFER,L),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,$);for(let jn=0;jn<ye;jn++)er?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,rt.__webglTexture,z,Qe+jn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,rt.__webglTexture,z),Pr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nn.__webglTexture,pe,Dt+jn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nn.__webglTexture,pe),z!==0?U.blitFramebuffer(we,qe,we+Te,qe+fe,Ee,et,Ee+Te,et+fe,U.COLOR_BUFFER_BIT,U.NEAREST):Pr?U.copyTexSubImage3D(Ae,pe,Ee,et,Dt+jn,we,qe,Te,fe):U.copyTexSubImage2D(Ae,pe,Ee,et,we,qe,Te,fe);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Pr?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Ae,pe,Ee,et,Dt,Te,fe,ye,gt,an,xt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ae,pe,Ee,et,Dt,Te,fe,ye,gt,xt.data):U.texSubImage3D(Ae,pe,Ee,et,Dt,Te,fe,ye,gt,an,xt):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,Ee,et,Te,fe,gt,an,xt.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,Ee,et,xt.width,xt.height,gt,xt.data):U.texSubImage2D(U.TEXTURE_2D,pe,Ee,et,Te,fe,gt,an,xt);ge.pixelStorei(U.UNPACK_ROW_LENGTH,_n),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ct),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Rr),ge.pixelStorei(U.UNPACK_SKIP_ROWS,on),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,yo),pe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ae),ge.unbindTexture()},this.initRenderTarget=function(M){Ne.get(M).__webglFramebuffer===void 0&&We.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?We.setTextureCube(M,0):M.isData3DTexture?We.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?We.setTexture2DArray(M,0):We.setTexture2D(M,0),ge.unbindTexture()},this.resetState=function(){J=0,V=0,re=null,ge.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Oh=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return fS(e).buffer}};function fS(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function zh(n){return new Fh(n).unpack()}function kh(n){let e=new Bh,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Fh=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,r="",s,a;for(;i<e;)s=t[i],s<160?(a=s,i++):(s^192)<32?(a=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(a=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(a=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(a);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*a}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Bh=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),a=2**32,o=t<<31|i+1023<<20|s/a&1048575,c=s%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let a=t[s];if(e.hasOwnProperty(a)){this.pack(a);let o=this.pack(e[a]);if(o instanceof Promise)return o.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Oh,this._textEncoder=new TextEncoder}};var Ym=!0,Jm=!0;function Fs(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Ei(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Ya("Unable to polyfill events");return}let r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(o,c){if(o!==e)return s.apply(this,arguments);let l=u=>{let h=t(u);h&&(c.handleEvent?c.handleEvent(h):c(h))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),s.apply(this,[o,l])};let a=r.removeEventListener;r.removeEventListener=function(o,c){if(o!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(c))return a.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function Zm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Ym=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Km(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Jm=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Ya(){if(typeof window=="object"){if(Ym)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Bs(n,e){Jm&&console.warn(n+" is deprecated, please use "+e+" instead.")}function jm(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){let r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Fs(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Fs(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Fs(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=Fs(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function $m(n){return Object.prototype.toString.call(n)==="[object Object]"}function Vh(n){return $m(n)?Object.keys(n).reduce(function(e,t){let i=$m(n[t]),r=i?Vh(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function Hh(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Hh(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{Hh(n,n.get(r),t)})}))}function Gh(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&s.push(a)}),s.forEach(a=>{n.forEach(o=>{o.type===i&&o.trackId===a.id&&Hh(n,o,r)})}),r}var yl={};Ir(yl,{fixNegotiationNeeded:()=>Jh,shimAddTrackRemoveTrack:()=>Yh,shimAddTrackRemoveTrackWithNative:()=>e0,shimGetSendersWithDtmf:()=>Xh,shimGetUserMedia:()=>xl,shimMediaStream:()=>Wh,shimOnTrack:()=>qh,shimPeerConnection:()=>_l,shimSenderReceiverGetStats:()=>$h});var Qm=Ya;function xl(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let u=typeof o[l]=="object"?o[l]:{ideal:o[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let h=function(d,p){return d?d+p.charAt(0).toUpperCase()+p.slice(1):p==="deviceId"?"sourceId":p};if(u.ideal!==void 0){c.optional=c.optional||[];let d={};typeof u.ideal=="number"?(d[h("min",l)]=u.ideal,c.optional.push(d),d={},d[h("max",l)]=u.ideal,c.optional.push(d)):(d[h("",l)]=u.ideal,c.optional.push(d))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[h("",l)]=u.exact):["min","max"].forEach(d=>{u[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[h(d,l)]=u[d])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},r=function(o,c){if(e.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let l=function(u,h,d){h in u&&!(d in u)&&(u[d]=u[h],delete u[h])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete o.video.facingMode;let h;if(l.exact==="environment"||l.ideal==="environment"?h=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(h=["front"]),h)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(m=>m.kind==="videoinput");let p=d.find(m=>h.some(x=>m.label.toLowerCase().includes(x)));return!p&&d.length&&h.includes("back")&&(p=d[d.length-1]),p&&(o.video.deviceId=l.exact?{exact:p.deviceId}:{ideal:p.deviceId}),o.video=i(o.video),Qm("chrome: "+JSON.stringify(o)),c(o)})}o.video=i(o.video)}return Qm("chrome: "+JSON.stringify(o)),c(o)},s=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){r(o,u=>{t.webkitGetUserMedia(u,c,h=>{l&&l(s(h))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){let o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return r(c,l=>o(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(s(u))))}}}function Wh(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function qh(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):a={track:s.track};let o=new Event("track");o.track=s.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[r.stream],this.dispatchEvent(o)}),r.stream.getTracks().forEach(s=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===s.id):a={track:s};let o=new Event("track");o.track=s,o.receiver=a,o.transceiver={receiver:a},o.streams=[r.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ei(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Xh(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,c){let l=r.apply(this,arguments);return l||(l=e(this,o),this._senders.push(l)),l};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){s.apply(this,arguments);let c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(a=>{this._senders.push(e(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(a=>{let o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function $h(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});let r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=r.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>Gh(o,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let s=i.apply(this,[]);return s.forEach(a=>a._pc=this),s}),Ei(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(a=>Gh(a,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let r=arguments[0],s,a,o;return this.getSenders().forEach(c=>{c.track===r&&(s?o=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===r&&(a?o=!0:a=c),c.track===r)),o||s&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function e0(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(h=>h.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),r.apply(this,arguments)}}function Yh(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return e0(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(h=>this._reverseStreams[h.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(h=>{if(this.getSenders().find(p=>p.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let h=new n.MediaStream(u.getTracks());this._streams[u.id]=h,this._reverseStreams[h.id]=u,u=h}i.apply(this,[u])};let r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(x=>x===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[h.id];if(m)m.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new n.MediaStream([u]);this._streams[h.id]=x,this._reverseStreams[x.id]=h,this.addStream(x)}return this.getSenders().find(x=>x.track===u)};function s(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let p=l._reverseStreams[d],m=l._streams[p.id];h=h.replace(new RegExp(m.id,"g"),p.id)}),new RTCSessionDescription({type:u.type,sdp:h})}function a(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let p=l._reverseStreams[d],m=l._streams[p.id];h=h.replace(new RegExp(p.id,"g"),m.id)}),new RTCSessionDescription({type:u.type,sdp:h})}["createOffer","createAnswer"].forEach(function(l){let u=n.RTCPeerConnection.prototype[l],h={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[m=>{let x=s(this,m);d[0].apply(null,[x])},m=>{d[1]&&d[1].apply(null,m)},arguments[2]]):u.apply(this,arguments).then(m=>s(this,m))}};n.RTCPeerConnection.prototype[l]=h[l]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:s(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(p=>{this._streams[p].getTracks().find(x=>u.track===x)&&(d=this._streams[p])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function _l(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function Jh(n,e){e.version>102||Ei(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Ml={};Ir(Ml,{shimAddTransceiver:()=>nf,shimCreateAnswer:()=>af,shimCreateOffer:()=>sf,shimGetDisplayMedia:()=>t0,shimGetParameters:()=>rf,shimGetStats:()=>Kh,shimGetUserMedia:()=>bl,shimOnTrack:()=>Zh,shimPeerConnection:()=>Sl,shimRTCDataChannel:()=>tf,shimReceiverGetStats:()=>Qh,shimRemoveStream:()=>ef,shimSenderGetStats:()=>jh});function bl(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,a){Bs("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a.audio,"autoGainControl","mozAutoGainControl"),r(a.audio,"noiseSuppression","mozNoiseSuppression")),s(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let o=a.apply(this,arguments);return r(o,"mozAutoGainControl","autoGainControl"),r(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o,"autoGainControl","mozAutoGainControl"),r(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function t0(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Zh(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Sl(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function Kh(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[s,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(c=>{if(e.version<53&&!a)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,h)=>{c.set(h,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(a,o)}}function jh(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Qh(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),Ei(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function ef(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Bs("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function tf(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function nf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=t.apply(this,arguments);if(s){let{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=r,o.sendEncodings=r,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function rf(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function sf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function af(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Tl={};Ir(Tl,{shimAudioContext:()=>pf,shimCallbacksAPI:()=>lf,shimConstraints:()=>n0,shimCreateOfferLegacy:()=>df,shimGetUserMedia:()=>uf,shimLocalStreamsAPI:()=>of,shimRTCIceServerUrls:()=>hf,shimRemoteStreamsAPI:()=>cf,shimTrackEventTransceiver:()=>ff});function of(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function cf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);let a=new Event("addstream");a.stream=s,i.dispatchEvent(a)})}),e.apply(i,arguments)}}}function lf(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[h]);return u?(d.then(l,u),Promise.resolve()):d},e.createAnswer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],d=i.apply(this,[h]);return u?(d.then(l,u),Promise.resolve()):d};let o=function(c,l,u){let h=r.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h};e.setLocalDescription=o,o=function(c,l,u){let h=s.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.setRemoteDescription=o,o=function(c,l,u){let h=a.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.addIceCandidate=o}function uf(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(n0(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}.bind(e))}function n0(n){return n&&n.video!==void 0?Object.assign({},n,{video:Vh(n.video)}):n}function hf(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){let s=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(Bs("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,s.push(o)):s.push(i.iceServers[a])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function ff(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function df(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function pf(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var vf={};Ir(vf,{removeExtmapAllowMixed:()=>Cl,shimAddIceCandidateNullOrEmpty:()=>ja,shimConnectionState:()=>Al,shimMaxMessageSize:()=>Za,shimParameterlessSetLocalDescription:()=>Qa,shimRTCIceCandidate:()=>Ja,shimRTCIceCandidateRelayProtocol:()=>El,shimSendThrowTypeError:()=>Ka});var zs=jd(gf());function Ja(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let r=new e(i),s=zs.default.parseCandidate(i.candidate);for(let a in s)a in r||Object.defineProperty(r,a,{value:s[a]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Ei(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function El(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Ei(n,"icecandidate",e=>{if(e.candidate){let t=zs.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Za(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(o){if(!o||!o.sdp)return!1;let c=zs.default.splitSections(o.sdp);return c.shift(),c.some(l=>{let u=zs.default.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(o){let c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},r=function(o){let c=65536;return e.browser==="firefox"&&(e.version<57?o===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(o,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let u=zs.default.matchPrefix(o.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=r(c),u=s(arguments[0],c),h;l===0&&u===0?h=Number.POSITIVE_INFINITY:l===0||u===0?h=Math.max(l,u):h=Math.min(l,u);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return h}}),this._sctp=d}return a.apply(this,arguments)}}function Ka(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let a=r.send;r.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return a.apply(r,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let s=i.apply(this,arguments);return t(s,this),s},Ei(n,"datachannel",r=>(t(r.channel,r.target),r))}function Al(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let a=new Event("connectionstatechange",r);s.dispatchEvent(a)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Cl(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function ja(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Qa(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}var dS=jd(gf());function i0({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Ya,i=jm(n),r={browserDetails:i,commonShim:vf,extractVersion:Fs,disableLog:Zm,disableWarnings:Km,sdp:dS};switch(i.browser){case"chrome":if(!yl||!_l||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=yl,ja(n,i),Qa(n,i),xl(n,i),Wh(n,i),_l(n,i),qh(n,i),Yh(n,i),Xh(n,i),$h(n,i),Jh(n,i),Ja(n,i),El(n,i),Al(n,i),Za(n,i),Ka(n,i),Cl(n,i);break;case"firefox":if(!Ml||!Sl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=Ml,ja(n,i),Qa(n,i),bl(n,i),Sl(n,i),Kh(n,i),Zh(n,i),ef(n,i),jh(n,i),Qh(n,i),tf(n,i),nf(n,i),rf(n,i),sf(n,i),af(n,i),Ja(n,i),Al(n,i),Za(n,i),Ka(n,i);break;case"safari":if(!Tl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=Tl,ja(n,i),Qa(n,i),hf(n,i),df(n,i),lf(n,i),of(n,i),cf(n,i),ff(n,i),uf(n,i),pf(n,i),Ja(n,i),El(n,i),Za(n,i),Ka(n,i),Cl(n,i);break;default:t("Unsupported browser!");break}return r}var pS=i0({window:typeof window>"u"?void 0:window}),xf=pS;function qr(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var Rl=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU),s=0,a=0;for(;a<i;){let o=Math.min(i,a+this.chunkedMTU),c=e.slice(a,o),l={__peerData:this._dataCount,n:s,data:c,total:r};t.push(l),a=o,s++}return this._dataCount++,t}}};function mS(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.byteLength;return t}var _f=xf.default||xf,eo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return _f.browserDetails.browser}getVersion(){return _f.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=_f.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},gS=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),s0=()=>Math.random().toString(36).slice(2),r0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},yf=class extends Rl{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=r0,this.browser=eo.getBrowser(),this.browserVersion=eo.getVersion(),this.pack=kh,this.unpack=zh,this.supports=(function(){let t={browser:eo.isBrowserSupported(),webRTC:eo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(r0),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!eo.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=gS,this.randomToken=s0}},Tn=new yf,vS="PeerJS: ";var bf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[vS,...t];for(let r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Ce=new bf,wf={},xS=Object.prototype.hasOwnProperty,bn="~";function no(){}Object.create&&(no.prototype=Object.create(null),new no().__proto__||(bn=!1));function _S(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function a0(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new _S(t,i||n,r),a=bn?bn+e:e;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],s]:n._events[a].push(s):(n._events[a]=s,n._eventsCount++),n}function wl(n,e){--n._eventsCount===0?n._events=new no:delete n._events[e]}function dn(){this._events=new no,this._eventsCount=0}dn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)xS.call(t,i)&&e.push(bn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};dn.prototype.listeners=function(e){var t=bn?bn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,a=new Array(s);r<s;r++)a[r]=i[r].fn;return a};dn.prototype.listenerCount=function(e){var t=bn?bn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};dn.prototype.emit=function(e,t,i,r,s,a){var o=bn?bn+e:e;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,u,h;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,r),!0;case 5:return c.fn.call(c.context,t,i,r,s),!0;case 6:return c.fn.call(c.context,t,i,r,s,a),!0}for(h=1,u=new Array(l-1);h<l;h++)u[h-1]=arguments[h];c.fn.apply(c.context,u)}else{var d=c.length,p;for(h=0;h<d;h++)switch(c[h].once&&this.removeListener(e,c[h].fn,void 0,!0),l){case 1:c[h].fn.call(c[h].context);break;case 2:c[h].fn.call(c[h].context,t);break;case 3:c[h].fn.call(c[h].context,t,i);break;case 4:c[h].fn.call(c[h].context,t,i,r);break;default:if(!u)for(p=1,u=new Array(l-1);p<l;p++)u[p-1]=arguments[p];c[h].fn.apply(c[h].context,u)}}return!0};dn.prototype.on=function(e,t,i){return a0(this,e,t,i,!1)};dn.prototype.once=function(e,t,i){return a0(this,e,t,i,!0)};dn.prototype.removeListener=function(e,t,i,r){var s=bn?bn+e:e;if(!this._events[s])return this;if(!t)return wl(this,s),this;var a=this._events[s];if(a.fn)a.fn===t&&(!r||a.once)&&(!i||a.context===i)&&wl(this,s);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==t||r&&!a[o].once||i&&a[o].context!==i)&&c.push(a[o]);c.length?this._events[s]=c.length===1?c[0]:c:wl(this,s)}return this};dn.prototype.removeAllListeners=function(e){var t;return e?(t=bn?bn+e:e,this._events[t]&&wl(this,t)):(this._events=new no,this._eventsCount=0),this};dn.prototype.off=dn.prototype.removeListener;dn.prototype.addListener=dn.prototype.on;dn.prefixed=bn;dn.EventEmitter=dn;wf=dn;var Xr={};qr(Xr,"ConnectionType",()=>gr);qr(Xr,"PeerErrorType",()=>Ft);qr(Xr,"BaseConnectionErrorType",()=>Sf);qr(Xr,"DataConnectionErrorType",()=>Rf);qr(Xr,"SerializationType",()=>Nl);qr(Xr,"SocketEventType",()=>mr);qr(Xr,"ServerMessageType",()=>fn);var gr=(function(n){return n.Data="data",n.Media="media",n})({}),Ft=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Sf=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Rf=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Nl=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),mr=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),fn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),o0="1.5.5",Mf=class extends wf.EventEmitter{constructor(e,t,i,r,s,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?"wss://":"ws://";this._baseUrl=o+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+o0),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Ce.log("Server message received:",s)}catch{Ce.log("Invalid server message",r.data);return}this.emit(mr.Message,s)},this._socket.onclose=r=>{this._disconnected||(Ce.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(mr.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ce.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ce.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:fn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(mr.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Pl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===gr.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ce.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Ce.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Ce.log(`Received ICE candidates for ${t}:`,a.candidate),s.socket.send({type:fn.Candidate,payload:{candidate:a.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ce.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Sf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ce.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Sf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ce.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ce.log("Listening for data channel"),e.ondatachannel=a=>{Ce.log("Received data channel");let o=a.channel;s.getConnection(t,i)._initializeDataChannel(o)},Ce.log("Listening for remote stream"),e.ontrack=a=>{Ce.log("Received remote stream");let o=a.streams[0],c=s.getConnection(t,i);if(c.type===gr.Media){let l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){Ce.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Ce.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ce.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===gr.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:fn.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Ft.WebRTC,r),Ce.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(Ft.WebRTC,i),Ce.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Ce.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ce.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:fn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(Ft.WebRTC,r),Ce.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(Ft.WebRTC,i),Ce.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,r=this.connection.provider;Ce.log("Setting remote description",t);let s=this;try{await i.setRemoteDescription(t),Ce.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(a){r.emitError(Ft.WebRTC,a),Ce.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){Ce.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ce.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Ft.WebRTC,t),Ce.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ce.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ce.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ce.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Il=class extends wf.EventEmitter{emitError(e,t){Ce.error("Error:",t),this.emit("error",new Tf(`${e}`,t))}},Tf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Ll=class extends Il{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Dl=class n extends Ll{static#e=this.ID_PREFIX="mc_";get type(){return gr.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Tn.randomToken(),this._negotiator=new Pl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ce.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ce.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ce.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case fn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case fn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ce.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ce.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},Ef=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:a}=this._options,o=new URL(`${t}://${i}:${r}${s}${a}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",o0),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ce.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Tn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Tn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ce.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Ul=class n extends Ll{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return gr.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+s0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Pl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ce.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ce.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ce.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Rf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case fn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case fn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ce.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},io=class extends Ul{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Ul.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ce.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},to=class extends io{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Rl,this.serialization=Nl.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=zh(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let r=mS(i.data);this._handleDataMessage({data:r})}}_send(e,t){let i=kh(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ce.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},Af=class extends io{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Nl.None}},Cf=class extends io{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Tn.chunkedMTU){this.emitError(Rf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Nl.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var ro=class n extends Il{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Af,json:Cf,binary:to,"binary-utf8":to,default:to},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Tn.CLOUD_HOST,port:Tn.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Tn.randomToken(),config:Tn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Tn.CLOUD_HOST?this._options.secure=Tn.isSecure():this._options.host==Tn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ce.setLogFunction(this._options.logFunction),Ce.logLevel=this._options.debug||0,this._api=new Ef(t),this._socket=this._createServerConnection(),!Tn.supports.audioVideo&&!Tn.supports.data){this._delayedAbort(Ft.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Tn.validateId(i)){this._delayedAbort(Ft.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(Ft.ServerError,r))}_createServerConnection(){let e=new Mf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(mr.Message,t=>{this._handleMessage(t)}),e.on(mr.Error,t=>{this._abort(Ft.SocketError,t)}),e.on(mr.Disconnected,()=>{this.disconnected||(this.emitError(Ft.Network,"Lost connection to server."),this.disconnect())}),e.on(mr.Close,()=>{this.disconnected||this._abort(Ft.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,r=e.src;switch(t){case fn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case fn.Error:this._abort(Ft.ServerError,i.msg);break;case fn.IdTaken:this._abort(Ft.UnavailableID,`ID "${this.id}" is taken`);break;case fn.InvalidKey:this._abort(Ft.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case fn.Leave:Ce.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case fn.Expire:this.emitError(Ft.PeerUnavailable,`Could not connect to peer ${r}`);break;case fn.Offer:{let s=i.connectionId,a=this.getConnection(r,s);if(a&&(a.close(),Ce.warn(`Offer received for existing Connection ID:${s}`)),i.type===gr.Media){let c=new Dl(r,this,{connectionId:s,_payload:i,metadata:i.metadata});a=c,this._addConnection(r,a),this.emit("call",c)}else if(i.type===gr.Data){let c=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=c,this._addConnection(r,a),this.emit("connection",c)}else{Ce.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(s);for(let c of o)a.handleMessage(c);break}default:{if(!i){Ce.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=i.connectionId,a=this.getConnection(r,s);a&&a.peerConnection?a.handleMessage(e):s?this._storeMessage(s,e):Ce.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ce.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Ft.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ce.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Ft.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ce.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new Dl(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Ce.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ce.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ce.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ce.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ce.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ce.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Ft.ServerError,t))}};var Ff={};Ir(Ff,{INSTRUMENTS:()=>$n,Source:()=>Xn,carnet:()=>Nf,coder:()=>h0,contexte:()=>Hl,decoder:()=>Xl,direct:()=>Qt,effacer:()=>Gl,enregistres:()=>Lf,etouffer:()=>Df,initAudio:()=>kl,lieu:()=>Uf,niveau:()=>ql,orchestre:()=>Of,oreilles:()=>Vl,pas:()=>$r,sources:()=>Bl,volume:()=>TS,volumeAmbiance:()=>oo,volumeMusique:()=>Wl});var $n=[{cle:"canard",nom:"Canard",verbe:"fait coin-coin"},{cle:"cloche",nom:"Cloche de vache",verbe:"sonne sa cloche"},{cle:"klaxon",nom:"Klaxon",verbe:"klaxonne"},{cle:"hibou",nom:"Hibou",verbe:"hulule"},{cle:"ocarina",nom:"Ocarina",verbe:"joue de l'ocarina"},{cle:"sifflet",nom:"Sifflet",verbe:"siffle"}],xr,Ol=.6,Oe,Ai,ks,Pf,so,Fl=.5,ao={},Bl=new Set;function u0(n,e){let t=n.createBuffer(1,Math.ceil(e*44100),44100),i=t.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;return t}async function yS(n,e){let t=new OfflineAudioContext(1,Math.ceil(n*44100),44100);e({c:t,osc(o,c,l,u,h,{f1:d,att:p=.01,rel:m=.05,dest:x=t.destination,vib:g=0,vibF:f=6}={}){let v=t.createOscillator(),y=t.createGain();if(v.type=o,v.frequency.setValueAtTime(c,l),d&&v.frequency.exponentialRampToValueAtTime(d,l+u),g){let b=t.createOscillator(),E=t.createGain();b.frequency.value=f,E.gain.value=g,b.connect(E).connect(v.frequency),b.start(l),b.stop(l+u)}y.gain.setValueAtTime(0,l),y.gain.linearRampToValueAtTime(h,l+p),y.gain.setValueAtTime(h,Math.max(l+p,l+u-m)),y.gain.linearRampToValueAtTime(0,l+u),v.connect(y).connect(x),v.start(l),v.stop(l+u+.01)},frappe(o,c,l,u,h,d=t.destination){let p=t.createOscillator(),m=t.createGain();p.type=o,p.frequency.value=c,m.gain.setValueAtTime(h,l),m.gain.exponentialRampToValueAtTime(5e-4,l+u),p.connect(m).connect(d),p.start(l),p.stop(l+u)},bruit(o,c,l,u,h,d=1,p=t.destination,m=!0){let x=t.createBufferSource(),g=t.createGain(),f=t.createBiquadFilter();x.buffer=u0(t,c),f.type=u,f.frequency.value=h,f.Q.value=d,g.gain.setValueAtTime(l,o),m&&g.gain.exponentialRampToValueAtTime(5e-4,o+c),x.connect(f).connect(g).connect(p),x.start(o)},filtre(o,c,l=1,u=t.destination){let h=t.createBiquadFilter();return h.type=o,h.frequency.value=c,h.Q.value=l,h.connect(u),h}});let r=await t.startRendering(),s=r.getChannelData(0),a=0;for(let o of s)a=Math.max(a,Math.abs(o));if(a)for(let o=0;o<s.length;o++)s[o]*=.9/a;return r}var Lf=new Set,c0={manege:[.15,15.66],fontaine:[.15,7.66]},Rt=n=>440*2**((n-69)/12),bS=new Set(["canard","cloche","klaxon","hibou","ocarina","sifflet","manege","etang","clocher","fontaine","retrouve","fini"]),SS={canard:[.75,n=>{for(let[e,t]of[[0,.2],[.27,.36]]){let i=n.filtre("bandpass",1150,2.2),r=n.filtre("bandpass",2300,3);n.osc("sawtooth",300,e,t,1,{f1:215,dest:i}),n.osc("sawtooth",302,e,t,.6,{f1:213,dest:r}),n.bruit(e,t,.12,"bandpass",1800,1)}}],cloche:[1.5,n=>{for(let e of[0,.3,.6])n.frappe("square",562,e,.8,.5,n.filtre("bandpass",900,.7)),n.frappe("square",845,e,.6,.5,n.filtre("bandpass",1500,.7)),n.bruit(e,.03,.8,"highpass",2500)}],klaxon:[.9,n=>{let e=n.filtre("lowpass",2800,1);for(let[t,i]of[[0,.16],[.24,.5]])n.osc("sawtooth",392,t,i,.5,{dest:e}),n.osc("sawtooth",494,t,i,.5,{dest:e}),n.osc("square",196,t,i,.3,{dest:e})}],hibou:[1.5,n=>{for(let[e,t,i,r]of[[0,.22,560,600],[.4,.85,620,520]])n.osc("triangle",i,e,t,.8,{f1:r,att:.05,rel:.2,vib:12,vibF:9}),n.osc("sine",i*2,e,t,.25,{f1:r*2,att:.05,rel:.2}),n.bruit(e,t,.25,"bandpass",1400,1.5)}],ocarina:[1.2,n=>{for(let[e,t,i]of[[0,.26,74],[.3,.26,78],[.6,.55,81]])n.osc("sine",Rt(i),e,t,.7,{att:.04,rel:.12,vib:5,vibF:5}),n.osc("triangle",Rt(i)*2,e,t,.12,{att:.04,rel:.12}),n.bruit(e,t,.05,"bandpass",Rt(i)*2,2,void 0,!1)}],sifflet:[1.2,n=>{for(let[e,t]of[[0,.3],[.42,.65]]){for(let i of[622,784,932])n.osc("triangle",i,e,t,.3,{att:.05,rel:.15});n.bruit(e,t,.1,"bandpass",1600,1,void 0,!1)}}],manege:[14.4,n=>{let e=n.filtre("lowpass",3800),t=.3;[72,76,79,84,0,79,81,79,77,76,0,72,74,77,81,86,0,81,83,81,79,77,0,74,76,79,84,88,0,84,86,84,83,81,79,77,76,74,71,74,79,77,72,0,67,72,0,0].forEach((r,s)=>r&&["square","triangle"].forEach((a,o)=>n.osc(a,Rt(r+o*12),s*t,t*.9,o?.22:.16,{dest:e,att:.02,vib:4})));for(let r=0;r<16;r++){let s=[48,48,50,50,48,48,53,53,48,48,53,50,55,55,48,48][r];n.osc("triangle",Rt(s),r*3*t,t*.8,.4,{dest:e});for(let a of[1,2])for(let o of[12,16,19])n.osc("square",Rt(s+o),(r*3+a)*t,t*.45,.05,{dest:e})}}],etang:[7,n=>{for(let[e,t]of[[.1,1],[.55,1],[1.9,.8],[2.2,.8],[2.5,.8],[3.7,1.25],[4.6,1],[5,1],[5.9,.8]])for(let i=0;i<6;i++)n.osc("sawtooth",190*t,e+i*.035,.03,.6,{dest:n.filtre("bandpass",1250*t,3),att:.004,rel:.02});n.bruit(0,7,.02,"bandpass",900,.5,void 0,!1)}],clocher:[11,n=>{for(let e of[0,2.2,4.4])[[.5,5,.3],[1,4.5,.5],[1.19,3,.35],[1.5,2.5,.25],[2,2.5,.35],[2.74,1.3,.2],[4.1,.7,.12]].forEach(([t,i,r])=>n.frappe("sine",330*t,e,i,r))}],fontaine:[4,n=>{n.bruit(0,4,.3,"bandpass",1500,.4,void 0,!1);for(let e=0;e<60;e++){let t=Math.random()*3.8,i=600+Math.random()*1500;n.osc("sine",i,t,.06,.14,{f1:i*1.5})}}],retrouve:[1.1,n=>[72,76,79,84].forEach((e,t)=>{n.frappe("triangle",Rt(e),t*.09,.7,.4),n.frappe("sine",Rt(e)*2,t*.09,.4,.2)})],fini:[2.6,n=>[[0,60],[0,67],[.2,72],[.4,76],[.6,79],[.95,77],[1.15,79],[1.35,84],[1.35,76],[1.35,72]].forEach(([e,t])=>{n.osc("sawtooth",Rt(t),e,e>1.3?1.1:.22,.25,{dest:n.filtre("lowpass",2500),vib:5})})],pince:[.3,n=>{for(let e of[0,.11])n.bruit(e,.02,1,"bandpass",3100-e*6e3,3),n.frappe("square",1850-e*4e3,e,.05,.25)}],renifle:[1.5,n=>{for(let[e,t]of[[0,.22],[.32,.22],[.66,.6]])n.bruit(e,t,.7,"bandpass",640,4,void 0,!1);n.osc("sawtooth",92,.66,.7,.18,{f1:70,att:.2,rel:.3,dest:n.filtre("lowpass",500,4)})}],tampon:[1.4,n=>{n.frappe("sine",48,0,.9,1),n.bruit(0,.12,.9,"lowpass",900,.7);for(let e of[185,196,277])n.osc("sawtooth",e,.05,1.2,.14,{f1:e*.5,rel:.8,dest:n.filtre("lowpass",1300)})}],coeur:[.6,n=>{n.frappe("sine",58,0,.22,1),n.frappe("sine",50,.2,.3,.7)}],objet:[1.3,n=>{n.frappe("sine",1568,0,.9,.4),n.frappe("sine",2349,.12,.9,.3),n.frappe("triangle",784,0,.3,.15)}],prendre:[.35,n=>{n.osc("triangle",420,0,.12,.6,{f1:880}),n.bruit(0,.05,.4,"highpass",2500)}],poser:[.4,n=>{n.frappe("triangle",190,0,.25,.9),n.bruit(0,.06,.7,"lowpass",1400)}],marteau:[.5,n=>{n.frappe("square",1240,0,.3,.16),n.frappe("sine",2790,0,.35,.3),n.frappe("triangle",170,0,.14,.9),n.bruit(0,.02,.9,"highpass",2200)}],installe:[1.2,n=>{n.frappe("triangle",110,0,.5,1),n.bruit(0,.1,.6,"lowpass",1800),[60,67,72].forEach((e,t)=>n.osc("square",Rt(e),.18+t*.12,.5,.16,{att:.03,rel:.2,dest:n.filtre("lowpass",2200)}))}],manivelle:[.8,n=>{for(let e=0;e<5;e++)n.bruit(e*.13,.04,.6,"bandpass",1500+e*120,5);n.osc("sawtooth",55,0,.75,.5,{f1:82,att:.1,rel:.2,dest:n.filtre("lowpass",420)})}],bulle:[.7,n=>{n.osc("sine",260,0,.16,.8,{f1:1500});for(let e=0;e<5;e++)n.osc("sine",700+e*190,.15+e*.07,.08,.35,{f1:1300+e*260})}],bocalPose:[.5,n=>{n.frappe("sine",1320,0,.35,.5),n.frappe("sine",3310,0,.2,.25),n.osc("sine",520,.12,.1,.5,{f1:210})}],bocalOuvre:[.45,n=>{n.osc("sine",210,0,.07,.9,{f1:760}),n.bruit(.04,.2,.3,"highpass",3e3)}],oreilles:[1.3,n=>{n.osc("sine",300,0,1.2,.5,{f1:1200,att:.2,rel:.5,vib:40,vibF:7}),n.osc("sine",1210,0,1.2,.4,{f1:296,att:.2,rel:.5,vib:40,vibF:5})}],ranime:[1.4,n=>[60,64,67,72,76,84].forEach((e,t)=>{n.osc("triangle",Rt(e),t*.1,.6,.35,{att:.02,rel:.4})})],baleine:[7,n=>{let e=n.filtre("lowpass",900,2);for(let[t,i,r,s]of[[0,2.4,130,240],[2.2,1.9,260,160],[4.2,2.6,170,92]])n.osc("triangle",r,t,i,.6,{f1:s,att:.6,rel:.9,vib:6,vibF:4,dest:e}),n.osc("sine",r*2.01,t,i,.22,{f1:s*2,att:.6,rel:.9,vib:9,vibF:3})}],cabine:[3.4,n=>{let e=n.filtre("bandpass",1500,.8);for(let t of[0,1.8])for(let i=0;i<22;i++)n.frappe("sine",i%2?1170:1460,t+i*.05,.2,.35,e)}],source:[5,n=>{n.bruit(0,5,.12,"lowpass",260,1,void 0,!1);for(let e=0;e<46;e++){let t=Math.random()*4.7,i=160+Math.random()*420;n.osc("sine",i,t,.09+Math.random()*.12,.2,{f1:i*2.1})}}],...Object.fromEntries([0,1,2,3,4].flatMap(n=>[["herbe"+n,[.24,e=>{let t=e.filtre("lowpass",1500+n*160,.5);e.osc("sine",88+n*7,0,.09,.12,{f1:60,att:.02,rel:.06});for(let i=0;i<3;i++)vr(e,i*(.028+n*.004),.1+i*.02,.5-i*.12,700+n*130+i*260,.7,t)}]],["gravier"+n,[.26,e=>{let t=e.filtre("lowpass",2300,.5);vr(e,0,.13,.5,420+n*40,.7,t);for(let i=0;i<4+n%3;i++)vr(e,.015+Math.random()*.11,.035,.16+Math.random()*.16,1100+Math.random()*1e3,1.6,t)}]],["sable"+n,[.3,e=>{vr(e,0,.24,.6,340+n*55,.6,e.filtre("lowpass",900,.5)),vr(e,.05,.16,.25,800+n*90,.8,e.filtre("lowpass",1300,.5))}]],["eau"+n,[.34,e=>{vr(e,0,.26,.4,600+n*70,.6,e.filtre("lowpass",1500,.5)),e.osc("sine",330+n*45,.07,.11,.2,{f1:620+n*50,att:.03,rel:.05})}]],["pasC"+n,[.42,e=>{e.osc("sine",104-n*5,0,.2,.55,{f1:72,att:.018,rel:.14}),vr(e,0,.1,.35,360+n*45,.8,e.filtre("lowpass",800,.5)),vr(e,.12+n*.012,.15,.13,950+n*120,1.2,e.filtre("lowpass",1700,.5))}]]])),...Object.fromEntries([0,1,2,3,4,5,"T"].map(n=>["orch"+n,[16*.9,e=>MS(e,n)]]))};function vr(n,e,t,i,r,s,a){let o=n.c.createGain(),c=n.c.createBufferSource(),l=n.c.createBiquadFilter();c.buffer=u0(n.c,t),l.type="bandpass",l.frequency.value=r,l.Q.value=s,o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+t*.28),o.gain.exponentialRampToValueAtTime(5e-4,e+t),c.connect(l).connect(o).connect(a),c.start(e)}function MS(n,e){let i=[57,60,64],r=[62,65,69],s=[55,59,62],a=[60,64,67],o=[53,57,60],c=[56,59,64],l=[i,i,r,r,s,s,a,a,o,o,r,r,c,c,i,c],u=[[76,2],[77,1],[76,2],[72,1],[74,2],[77,1],[81,3],[79,2],[77,1],[74,2],[71,1],[76,2],[79,1],[84,3],[81,2],[79,1],[77,2],[81,1],[77,2],[74,1],[69,3],[71,2],[74,1],[80,2],[76,1],[81,1],[76,1],[72,1],[71,3]];if(e===0){let h=n.filtre("bandpass",620,.8),d=n.filtre("bandpass",1250,2.5);l.forEach((p,m)=>{let x=(m%2?p[2]-12:p[0])-12;for(let g of[h,d])n.osc("sawtooth",Rt(x)*1.02,m*3*.3,.3*.8,g===h?.8:.35,{f1:Rt(x),att:.012,rel:.12,dest:g})})}if(e===1&&l.forEach((h,d)=>[0,1,2,1,2,1].forEach((p,m)=>{let x=(d*3+m*.5)*.3,g=Rt(h[p]+12);n.frappe("sine",g,x,.55,.5),n.frappe("sine",g*2.76,x,.22,.14),n.frappe("triangle",g*2,x,.3,.12)})),e===2){let h=n.filtre("lowpass",1500,.8);l.forEach((d,p)=>[1,2].forEach(m=>d.forEach(x=>n.osc("sawtooth",Rt(x),(p*3+m)*.3,.3*.5,.2,{att:.015,rel:.06,dest:h}))))}if(e===3)for(let h=0;h<16;h+=2){let d=l[h],p=l[h+1];[d[0]+12,d[2]].forEach((m,x)=>{let g=x?p[2]:p[0]+12;for(let[f,v]of m===g?[[m,6]]:[[m,3]])n.osc("triangle",Rt(f),h*3*.3,v*.3,.4,{att:.16,rel:.25,vib:3,vibF:5});m!==g&&n.osc("triangle",Rt(g),(h+1)*3*.3,3*.3,.4,{att:.16,rel:.25,vib:3,vibF:5})})}if(e===4){let h=0;for(let[d,p]of u)h+p<=48&&(n.osc("sine",Rt(d),h*.3,p*.3*.94,.7,{att:.035,rel:.1,vib:5,vibF:5.5}),n.osc("triangle",Rt(d)*2,h*.3,p*.3*.94,.1,{att:.035,rel:.1}),n.bruit(h*.3,.06,.06,"bandpass",Rt(d)*2,2)),h+=p}if(e===5&&l.forEach((h,d)=>{d%2?[[2,0],[1,.5],[2,1],[0,1.5],[2,2]].forEach(([p,m])=>{let x=(d*3+m)*.3;n.osc("sine",Rt(h[p]+24),x,.3*.42,.5,{att:.02,rel:.06,vib:14,vibF:22}),n.bruit(x,.05,.05,"bandpass",4200,2)}):d%4===0&&n.osc("sine",Rt(h[2]+24),d*3*.3,.3*1.6,.35,{att:.05,rel:.2,vib:20,vibF:20})}),e==="T")for(let h=0;h<16;h++){n.frappe("sine",66,h*3*.3,.26,1),n.bruit(h*3*.3,.04,.35,"lowpass",900);for(let d of[1,2])n.bruit((h*3+d)*.3,.09,.28,"highpass",5200),n.frappe("triangle",210,(h*3+d)*.3,.06,.14);if(h%8===7)for(let d=0;d<6;d++)n.bruit((h*3+d*.5)*.3,.07,.2+d*.05,"bandpass",1900,.8)}}async function kl(){if(Oe)return await Oe.resume(),Oe;Oe=new(window.AudioContext||window.webkitAudioContext),Oe.resume();let n=Oe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,Ai=Oe.createGain(),Ai.gain.value=.9,Ai.connect(n).connect(Oe.destination),ks=Oe.createGain(),ks.gain.value=Fl,ks.connect(Ai),xr=Oe.createGain(),xr.gain.value=Ol,xr.connect(n),Pf=Oe.createConvolver();let e=Oe.createBuffer(2,Oe.sampleRate*1.6,Oe.sampleRate);for(let t=0;t<2;t++){let i=e.getChannelData(t);for(let r=0;r<i.length;r++)i[r]=(Math.random()*2-1)*(1-r/i.length)**4}return Pf.buffer=e,so=Oe.createGain(),so.gain.value=.22,so.connect(Pf).connect(Ai),await Promise.all(Object.entries(SS).map(async([t,[i,r]])=>{try{if(!bS.has(t))throw 0;let s=await fetch(`sons/${t}.mp3`);if(!s.ok)throw 0;ao[t]=await Oe.decodeAudioData(await s.arrayBuffer()),Lf.add(t)}catch{ao[t]=await yS(i,r)}})),Oe}var Hl=()=>Oe;function TS(n){Ai&&Ai.gain.setTargetAtTime(n,Oe.currentTime,.03)}var Xn=class{constructor(e,t,i,{ref:r=2,pente:s=1.15,gain:a=1,rev:o=1,portee:c=0}={}){this.portee=c,this.x=e,this.y=t,this.z=i,this.entree=Oe.createGain(),this.entree.gain.value=a,this.filtre=Oe.createBiquadFilter(),this.filtre.type="lowpass",this.filtre.frequency.value=18e3;let l=this.pan=Oe.createPanner();l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=r,l.rolloffFactor=s,this.prox=Oe.createGain(),this.prox.gain.value=c?0:1,this.entree.connect(this.prox).connect(this.filtre).connect(l).connect(c?ks:Ai),this.rev=Oe.createGain(),this.rev.gain.value=.5*o,c||l.connect(this.rev).connect(so),this.placer(e,i,t),Bl.add(this)}placer(e,t,i=this.y){this.x=e,this.y=i,this.z=t;let r=Oe.currentTime;for(let s of[this.pan,this.suiveur])s&&(s.positionX?(s.positionX.setTargetAtTime(e,r,.03),s.positionY.setTargetAtTime(i,r,.03),s.positionZ.setTargetAtTime(t,r,.03)):s.setPosition(e,i,t))}jouer(e,{vitesse:t=1,v:i=1,boucle:r=!1,quand:s=0}={}){let a=Oe.createBufferSource(),o=Oe.createGain();return a.buffer=typeof e=="string"?ao[e]:e,a.loop=r,a.playbackRate.value=t,o.gain.value=i,r&&Lf.has(e)&&c0[e]&&([a.loopStart,a.loopEnd]=c0[e]),a.connect(o).connect(this.entree),a.start(Oe.currentTime+s,r?.2+Math.random()*(a.buffer.duration-.6):0),this.son=a,a}couper(){try{this.son?.stop()}catch{}this.pan.disconnect(),this.entree.disconnect(),this.rev.disconnect(),Bl.delete(this)}};function Qt(n,e=1,t=!1,i=1){let r=Oe.createBufferSource(),s=Oe.createGain();return r.buffer=ao[n],r.loop=t,r.playbackRate.value=i,s.gain.value=e,r.connect(s).connect(Ai),r.start(),r}function Vl(n,e,t,i){let r=Oe.listener,s=Oe.currentTime,a=-Math.sin(i),o=-Math.cos(i);r.positionX?(r.positionX.setTargetAtTime(n,s,.015),r.positionY.setTargetAtTime(e,s,.015),r.positionZ.setTargetAtTime(t,s,.015),r.forwardX.setTargetAtTime(a,s,.015),r.forwardY.value=0,r.forwardZ.setTargetAtTime(o,s,.015),r.upX.value=0,r.upY.value=1,r.upZ.value=0):(r.setPosition(n,e,t),r.setOrientation(a,0,o,0,1,0))}function Df(n,e,t,i){let r=-Math.sin(t),s=-Math.cos(t);for(let a of Bl){let o=a.x-n,c=a.z-e,l=Math.hypot(o,c)||1,u=Math.max(0,-(o*r+c*s)/l),h=0;for(let p of i){if(!p.haut)continue;let m=((p.x-n)*o+(p.z-e)*c)/(l*l);m<=0||m>=1||Math.hypot(n+o*m-p.x,e+c*m-p.z)<p.r*.85&&Math.hypot(a.x-p.x,a.z-p.z)>p.r&&h++}if(a.portee){let p=Math.max(0,1-l/a.portee);a.prox.gain.setTargetAtTime(p*p*(3-2*p),Oe.currentTime,.15)}let d=17e3*(1-.72*u*Math.min(1,l/3))/(1+h*2.2)/(1+l/70);a.filtre.frequency.setTargetAtTime(Math.max(700,d),Oe.currentTime,.06)}}function oo(n){Fl=n,Oe&&ks.gain.setTargetAtTime(n,Oe.currentTime,.1)}function Gl(n=2.2){let e=Oe.currentTime,t=ks.gain;t.cancelScheduledValues(e),t.setTargetAtTime(Fl*.12,e,.08),t.setTargetAtTime(Fl,e+n,.6);let i=xr.gain;i.cancelScheduledValues(e),i.setTargetAtTime(Ol*.22,e,.08),i.setTargetAtTime(Ol,e+n,.5)}function Wl(n){Ol=n,Oe&&xr.gain.setTargetAtTime(n,Oe.currentTime,.1)}function ql(n){let e=Oe.createAnalyser(),t=new Float32Array(256);return e.fftSize=256,n.connect(e),()=>{e.getFloatTimeDomainData(t);let i=0;for(let r of t)i=Math.max(i,Math.abs(r));return i}}function Uf(n){Oe&&so.gain.setTargetAtTime(n==="abysse"?.5:.22,Oe.currentTime,.2)}var If=12e3,zl=255;function h0(n,e){let t=e/If,i=Math.floor(n.length/t),r=new Uint8Array(i),s=.05;for(let o of n)s=Math.max(s,Math.abs(o));for(let o=0;o<i;o++){let c=0,l=0;for(let u=Math.floor(o*t);u<(o+1)*t&&u<n.length;u++)c+=n[u],l++;c=c/(l||1)/s*.9,r[o]=Math.round((Math.sign(c)*Math.log(1+zl*Math.abs(c))/Math.log(1+zl)+1)*127.5)}let a="";for(let o=0;o<i;o+=8e3)a+=String.fromCharCode(...r.subarray(o,o+8e3));return btoa(a)}function Xl(n){let e=atob(n),t=e.length;if(!t||t>If*6)return null;let i=Oe.createBuffer(1,t,If),r=i.getChannelData(0);for(let s=0;s<t;s++){let a=e.charCodeAt(s)/127.5-1;r[s]=Math.sign(a)*((1+zl)**Math.abs(a)-1)/zl}return i}function Nf(n){let e=Oe.sampleRate,t=e*4,i=new Float32Array(t),r=0,s=Oe.createScriptProcessor(2048,1,1),a=Oe.createGain();return a.gain.value=0,n.connect(s),s.connect(a).connect(Ai),s.onaudioprocess=o=>{let c=o.inputBuffer.getChannelData(0);for(let l=0;l<c.length;l++)i[(r+l)%t]=c[l];r+=c.length},{prendre(o){let c=Math.min(Math.floor(o*e),r,t),l=new Float32Array(c);for(let u=0;u<c;u++)l[u]=i[(r-c+u+t*8)%t];return h0(l,e)},couper(){s.disconnect()}}}function Of(){let n=Oe.currentTime+.15,e=[],t=(s,a)=>{let o=Oe.createBufferSource(),c=Oe.createGain();o.buffer=ao[s],o.loop=!0,c.gain.value=0,o.connect(c).connect(a),o.start(n);let l=-1,u={g:c,regler(h,d=1){h!==l&&(l=h,c.gain.setTargetAtTime(h*d,Oe.currentTime,h?.5:.25))},couper(){try{o.stop()}catch{}c.disconnect()}};return e.push(u),u},i=[.62,.17,.34,.18,.19,.11],r=t("orchT",xr);return{partie(s,a){let o=xr,c=null;a&&(c=Oe.createPanner(),c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=5,c.rolloffFactor=1.1,c.connect(xr),o=c,a.suiveur=c,a.placer(a.x,a.z));let l=t("orch"+s,o);return{regler:u=>l.regler(u,i[s])}},tambour(s){r.regler(s,.36)},couper(){e.forEach(s=>s.couper())}}}var l0={};function $r(n){let e;do e=Math.floor(Math.random()*5);while(e===l0[n]);return l0[n]=e,n+e}var au={};Ir(au,{COMMUN:()=>en,DESSIN:()=>pn,FAIRE:()=>Ql,LUM:()=>tu,MOD:()=>wi,M_FEUILLE:()=>nu,M_HALO:()=>Jf,M_HERBE:()=>L0,M_OBJ:()=>R0,TAILLE:()=>Nn,TOUFFE:()=>Ys,U:()=>be,aube:()=>$f,banquet:()=>uM,bonhomme:()=>sM,bulle:()=>fM,cam:()=>Je,carteSol:()=>iu,chaise:()=>hM,construire:()=>tM,controleur:()=>oM,demarrer:()=>Qf,densite:()=>jf,dessiner:()=>Ks,guirlandes:()=>ru,halos:()=>Jr,lireModeles:()=>Yf,lueur:()=>Kf,main:()=>aM,nuee:()=>Yr,objet:()=>lM,palette:()=>fo,piece:()=>Be,qualite:()=>Mr,regler:()=>su,scene:()=>ft,taille:()=>Zs,teinteSimple:()=>dM,vignettes:()=>ed});var Hs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var oi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ES=new Rs(-1,1,1,-1,0,1),Bf=class extends kt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}},AS=new Bf,Vs=class{constructor(e){this._mesh=new nt(AS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ES)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Gs=class extends oi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ke?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gr.clone(e.uniforms),this.material=new Ke({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Vs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var co=class extends oi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},$l=class extends oi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Yl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Re);this._width=i.width,this._height=i.height,t=new wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ht}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gs(Hs),this.copyPass.material.blending=Xi,this.timer=new Na}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}co!==void 0&&(a instanceof co?i=!0:a instanceof $l&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jl=class extends oi{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Fe}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var f0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ws=class n extends oi{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new Fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new wt(s,a,{type:Ht,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new wt(s,a,{type:Ht,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new wt(s,a,{type:Ht,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=f0;this.highPassUniforms=Gr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ke({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Re(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gr.clone(Hs.uniforms),this.blendMaterial=new Ke({uniforms:this.copyUniforms,vertexShader:Hs.vertexShader,fragmentShader:Hs.fragmentShader,premultipliedAlpha:!0,blending:Fr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Fe,this._oldClearAlpha=1,this._basic=new lr,this._fsQuad=new Vs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Re(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let r=[],s=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;r.push((a*o+(a+1)*c)/l),s.push(l)}return new Ke({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ke({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ws.BlurDirectionX=new Re(1,0);Ws.BlurDirectionY=new Re(0,1);var Un=Uint8Array,qs=Uint16Array,CS=Int32Array,d0=new Un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),p0=new Un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),wS=new Un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),m0=function(n,e){for(var t=new qs(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new CS(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},g0=m0(d0,2),v0=g0.b,RS=g0.r;v0[28]=258,RS[258]=28;var x0=m0(p0,0),PS=x0.b,MC=x0.r,Hf=new qs(32768);for(lt=0;lt<32768;++lt)Yi=(lt&43690)>>1|(lt&21845)<<1,Yi=(Yi&52428)>>2|(Yi&13107)<<2,Yi=(Yi&61680)>>4|(Yi&3855)<<4,Hf[lt]=((Yi&65280)>>8|(Yi&255)<<8)>>1;var Yi,lt,lo=(function(n,e,t){for(var i=n.length,r=0,s=new qs(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new qs(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new qs(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],u=e-n[r],h=a[n[r]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)o[Hf[h]>>c]=l}else for(o=new qs(i),r=0;r<i;++r)n[r]&&(o[r]=Hf[a[n[r]-1]++]>>15-n[r]);return o}),uo=new Un(288);for(lt=0;lt<144;++lt)uo[lt]=8;var lt;for(lt=144;lt<256;++lt)uo[lt]=9;var lt;for(lt=256;lt<280;++lt)uo[lt]=7;var lt;for(lt=280;lt<288;++lt)uo[lt]=8;var lt,_0=new Un(32);for(lt=0;lt<32;++lt)_0[lt]=5;var lt;var IS=lo(uo,9,1);var LS=lo(_0,5,1),zf=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ci=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},kf=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},DS=function(n){return(n+7)/8|0},US=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Un(n.subarray(e,t))};var NS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],li=function(n,e,t){var i=new Error(e||NS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,li),!t)throw i;return i},OS=function(n,e,t,i){var r=n.length,s=i?i.length:0,a=r*8,o=!t,c=e.i,l=o||c!=2,u=e.f||0,h=e.p||0,d=e.b||0,p=e.l,m=e.d,x=e.m,g=e.n;if(!r||u&&!p)return o?new Un(0):t.subarray(0,e.b||0);o&&(t=new Un(r*3));var f=function(De){var st=t.length;if(De>st){var ut=new Un(Math.max(st*2,De));ut.set(t),t=ut}};do{if(!p){u=ci(n,h,1);var v=ci(n,h+1,3);if(h+=3,v)if(v==1)p=IS,m=LS,x=9,g=5;else if(v==2){var A=ci(n,h,31)+257,_=ci(n,h+10,15)+4,T=A+ci(n,h+5,31)+1;h+=14;for(var R=new Un(T),w=new Un(19),P=0;P<_;++P)w[wS[P]]=ci(n,h+P*3,7);h+=_*3;for(var N=zf(w),X=(1<<N)-1,L=lo(w,N,1),P=0;P<T;){var $=L[ci(n,h,X)];h+=$&15;var y=$>>4;if(y<16)R[P++]=y;else{var J=0,V=0;for(y==16?(V=3+ci(n,h,3),h+=2,J=R[P-1]):y==17?(V=3+ci(n,h,7),h+=3):y==18&&(V=11+ci(n,h,127),h+=7);V--;)R[P++]=J}}var re=R.subarray(0,A),q=R.subarray(A);x=zf(re),g=zf(q),p=lo(re,x,1),m=lo(q,g,1)}else li(1);else{var y=DS(h)+4,b=n[y-4]|n[y-3]<<8,E=y+b;if(E>r){c&&li(0);break}l&&f(d+b),t.set(n.subarray(y,Math.min(E,y+t.length-d)),d),e.b=d+=b,e.p=h=E*8,e.f=u;continue}if(h>a){c&&li(0);break}}l&&f(d+131072);for(var te=(1<<x)-1,ne=(1<<g)-1,Me=h;;Me=h){var J=p[kf(n,h)&te],Ue=J>>4;if(h+=J&15,h>a){c&&li(0);break}if(J||li(2),Ue<256)t[d++]=Ue;else if(Ue==256){Me=h,p=null;break}else{var K=Ue-254;if(Ue>264){var P=Ue-257,me=d0[P];K=ci(n,h,(1<<me)-1)+v0[P],h+=me}var Se=m[kf(n,h)&ne],Ie=Se>>4;Se||li(3),h+=Se&15;var q=PS[Ie];if(Ie>3){var me=p0[Ie];q+=kf(n,h)&(1<<me)-1,h+=me}if(h>a){c&&li(0);break}l&&f(d+131072);var ve=d+K;if(d<q){var Ve=s-q,Ct=Math.min(q,ve);for(Ve+d<0&&li(3);d<Ct;++d)t[d]=i[Ve+d]}for(;d<ve;++d)t[d]=t[d-q]}}e.l=p,e.p=Me,e.b=d,e.f=u,p&&(u=1,e.m=x,e.d=m,e.n=g)}while(!u&&(l||d<t.length));return d!=t.length&&o?US(t,0,d):t.subarray(0,d)};var FS=new Un(0);var BS=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&li(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},zS=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function y0(n,e){var t=BS(n),i=n.length-t-8,r=zS(n);return(i<0||r>i*1032)&&li(6,"invalid gzip data"),OS(n.subarray(t,-8),{i:2},e&&e.out||new Un(r),e&&e.dictionary)}var kS=typeof TextDecoder<"u"&&new TextDecoder,HS=0;try{kS.decode(FS,{stream:!0}),HS=1}catch{}function _r(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Vf={nom:"La Souffleuse",le:"de la Souffleuse",r:3.5,y:2},VS={nom:"\xC9tabli",le:"de l'\xE9tabli",r:1.5,y:1},Zl={foire:{nom:"La f\xEAte foraine",reperes:{machine:Vf,manege:{nom:"Man\xE8ge",le:"du man\xE8ge",r:5.2,y:3,son:{gain:.5,portee:26,boucle:!0}},roue:{nom:"Grande roue",le:"de la grande roue",r:2.9,y:6},etang:{nom:"\xC9tang",le:"de l'\xE9tang",r:5.5,mou:!0,y:.3,son:{gain:.4,portee:18,toutes:[11,20]}},clocher:{nom:"Clocher",le:"du clocher",r:2.5,haut:!0,y:9,son:{gain:.7,portee:75,toutes:[35,55]}},groupe:{nom:"Groupe \xE9lectrog\xE8ne",le:"du groupe \xE9lectrog\xE8ne",r:1.5,y:.8},chien:{nom:"Niche",le:"de la niche du chien",r:1.5,y:.6},radio:{nom:"Caravane",le:"de la caravane",r:2.7,haut:!0,y:1.5},carillon:{nom:"Arbre rose",le:"de l'arbre rose",r:.9,y:3},fontaine:{nom:"Fontaine",le:"de la fontaine",r:2.6,y:1,son:{gain:.3,portee:14,boucle:!0}}},decors:[["tente",26,2.75,!0],["stand",24,1.9,!0],["caisses",28,.95,!1],["ballot",26,1,!1],["banc",26,.8,!1],["arbre",290,.5,!1],["fleurs",120,.01,!1]],lampe:"lampe",bord:"cloture",allee:"une all\xE9e",herbe:"l'herbe"},abysse:{nom:"La f\xEAte engloutie",reperes:{machine:Vf,epave:{nom:"\xC9pave",le:"de l'\xE9pave",r:3.6,haut:!0,y:2},baleine:{nom:"Baleine",le:"du squelette de baleine",r:2.2,y:2,son:{gain:.55,portee:70,toutes:[40,65]}},cloche_plongee:{nom:"Cloche \xE0 plongeur",le:"de la cloche \xE0 plongeur",r:2.3,haut:!0,y:2},poulpe:{nom:"Pieuvre",le:"de la pieuvre",r:3.5,haut:!0,y:2},cabine:{nom:"Cabine",le:"de la cabine t\xE9l\xE9phonique",r:.9,y:1.5,son:{gain:.45,portee:30,toutes:[18,32]}},source:{nom:"Chemin\xE9es",le:"des chemin\xE9es chaudes",r:2.4,y:2,son:{gain:.35,portee:18,boucle:!0}},coquille:{nom:"Coquillage",le:"du grand coquillage",r:3.1,y:1},phare:{nom:"Phare",le:"du phare englouti",r:2.5,haut:!0,y:8},tramway:{nom:"Tramway",le:"du tramway",r:2.4,haut:!0,y:2}},decors:[["rocher",60,1.4,!0],["amphores",32,1.1,!1],["ancre",18,.7,!1],["corail",130,.8,!1],["algues",210,.5,!1],["etoiles",110,.01,!1]],lampe:"meduse",bord:"falaise",allee:"un chemin de sable",herbe:"les algues"}},GS={caisses:.95,ballot:.95,banc:.55,amphores:.7,corail:.8},b0={manege:"Les chevaux de bois tournaient au charbon. On disait toujours : encore un tour.",roue:"De l\xE0-haut, on voyait la montagne. Puis la fum\xE9e. Puis plus rien.",etang:"Les grenouilles ont pr\xE9venu les premi\xE8res. On a cru qu'elles chantaient.",clocher:"La cloche sonnait l'alerte tous les soirs. On s'y est habitu\xE9.",groupe:"Sur la plaque : \xAB Rien qu'une nuit de plus. \xBB On l'a chang\xE9e cent fois.",chien:"Le chien est parti avant tout le monde. Il avait senti.",radio:"Ici dormait le m\xE9canicien de la Souffleuse. Il disait : une machine, \xE7a se r\xE9pare \xE0 plusieurs.",carillon:"Un arbre a pouss\xE9 entre les man\xE8ges. Personne ne l'avait plant\xE9.",fontaine:"L'eau \xE9tait gratuite. Puis il a fallu un billet. Puis l'air aussi.",epave:"Un man\xE8ge en forme de bateau. Il r\xEAvait de la mer. La mer est venue.",baleine:"Elle est venue voir la f\xEAte. Elle n'a pas trouv\xE9 la sortie.",cloche_plongee:"Ici on vendait l'air au verre. Le grand verre co\xFBtait deux billets.",poulpe:"La pieuvre a repris la caisse. Elle ne rend pas la monnaie.",cabine:"Le t\xE9l\xE9phone sonne encore. Quelqu'un demande si tout va bien.",source:"Ici la mer bout un peu. On disait que c'\xE9tait normal.",coquille:"Colle ton oreille. On n'entend pas la mer, on entend la f\xEAte.",phare:"Il pr\xE9venait les bateaux du danger. Pour nous, personne n'a allum\xE9.",tramway:"Terminus. Le dernier passager a gard\xE9 la place de son ami."};function S0(n,e="foire"){let t=_r(n),i=Zl[e],r=Object.keys(i.reperes).slice(1);for(let y=r.length-1;y>0;y--){let b=Math.floor(t()*(y+1));[r[y],r[b]]=[r[b],r[y]]}let s=t()*6.28,a={cle:"machine",x:0,z:0,rot:t()*6.28,...Vf},o=[a],c=[];r.forEach((y,b)=>{let E=b<4,A=s+(E?b/4:(b-4)/5+.1)*Math.PI*2+(t()-.5)*.3,_=E?40+t()*9:82+t()*11,T=Math.cos(A)*_,R=Math.sin(A)*_,w={cle:y,x:T,z:R,rot:Math.atan2(-T,-R)+(t()-.5)*.5,...i.reperes[y]},P=E?a:o.slice(1,5).sort((N,X)=>Math.hypot(N.x-T,N.z-R)-Math.hypot(X.x-T,X.z-R))[0];c.push([P,w]),o.push(w)});let l=s+.125*Math.PI*2,u={cle:"etabli",x:Math.cos(l)*23,z:Math.sin(l)*23,rot:0,...VS};u.rot=Math.atan2(-u.x,-u.z),a.rot=Math.atan2(u.x,u.z)+.75,o.push(u),c.push([a,u]);let h=[Math.sin(a.rot),Math.cos(a.rot)],d=[],p=[...o,{x:h[0]*9,z:h[1]*9,r:6,mou:!0},{x:h[0]*18,z:h[1]*18,r:5,mou:!0}],m=o.find(y=>y.cle==="etang")||{x:0,z:999,r:1},x={graine:n,monde:e,reperes:o,decors:d,allees:c,centre:a,etabli:u,etang:m},g=(y,b,E,A=1.6)=>Math.hypot(y,b)<115-E-1&&p.every(_=>Math.hypot(_.x-y,_.z-b)>_.r+E+A),f=(y,b,E,A,_,T)=>{let R={type:y,x:b,z:E,r:A,haut:_,rot:T,teinte:t()};d.push(R),p.push(R)};for(let[y,b]of c){let E=b.x-y.x,A=b.z-y.z,_=Math.hypot(E,A);for(let[T,R]of Array.from({length:Math.max(1,Math.round(_/15))},(w,P,N=Math.max(1,Math.round(_/15)))=>[(P+.7)/(N+.4),P%2?-1:1])){let w=y.x+E*T-A/_*2.2*R,P=y.z+A*T+E/_*2.2*R;g(w,P,.3,.6)&&f(i.lampe,w,P,i.lampe==="lampe"?.25:.01,!1,t()*6.28)}}for(let[y,b,E,A]of i.decors)for(let _=0,T=0;_<b&&T<5e3;T++){let R=t()*6.28,w=(["arbre","algues"].includes(y)?Math.sqrt(.06+.94*t()**.75):Math.sqrt(t()))*115,P=Math.cos(R)*w,N=Math.sin(R)*w;(E<.1||!ho(x,P,N,1.4+E))&&g(P,N,Math.max(E,.4))&&(f(y,P,N,E,A,["tente","stand","banc"].includes(y)?Math.atan2(-P,-N)+(t()-.5):t()*6.28),_++)}let v=(y,b)=>Math.hypot(y-h[0]*10,b-h[1]*10)<8||Math.hypot(y-h[0]*18,b-h[1]*18)<6.5;x.panneaux=c.flatMap(([y,b])=>{let E=b.x-y.x,A=b.z-y.z,_=Math.hypot(E,A),T=(R,w,P,N=2.5)=>{let X=R.r+(R===a?5.5:4.5),L=R.x+E/_*X*P-A/_*N,$=R.z+A/_*X*P+E/_*N;return v(L,$)&&N>0?T(R,w,P,-2.5):{x:L,z:$,cache:v(L,$),nom:w.nom,rot:Math.atan2(-A*P,E*P)}};return[T(y,b,1),T(b,y,-1)]}).filter(y=>!y.cache);for(let y of p)y.h=GS[y.type]??0;return x.obstacles=p.filter(y=>!y.mou&&y.r>.05),x}var Ci=(n,e,t,i=1)=>n.obstacles.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+i)&&Math.hypot(n.etang.x-e,n.etang.z-t)>n.etang.r+1.5&&Math.hypot(e,t)<113;function Xs(n,e,t=40503,i=115*.6,r=106){let s=_r(n.graine^t),a=[];for(let o=0;o<e;o++){let c=null,l=-1;for(let u=0;u<260;u++){let h=s()*6.28,d=i+s()*(r-i),p=Math.cos(h)*d,m=Math.sin(h)*d;if(!Ci(n,p,m))continue;let x=a.length?Math.min(...a.map(g=>Math.hypot(g[0]-p,g[1]-m))):d;if(x>l&&(l=x,c=[p,m]),!a.length)break}a.push(c||[o*3+6,6])}return a}function ho(n,e,t,i=1.5){for(let[r,s]of n.allees){let a=s.x-r.x,o=s.z-r.z,c=a*a+o*o||1,l=Math.max(0,Math.min(1,((e-r.x)*a+(t-r.z)*o)/c));if(Math.hypot(e-r.x-a*l,t-r.z-o*l)<i)return!0}return!1}function Kl(n,e,t){let i=null,r=9;for(let s of n.reperes){let a=Math.hypot(s.x-e,s.z-t)-s.r;a<r&&(r=a,i=s)}return i}var br=n=>new Fe(n),M0=n=>{let e=br(n);return new O(e.r,e.g,e.b)},Sr=8,be={uT:{value:0},uVue:{value:12},uTrame:{value:5},uTrait:{value:1},uSol:{value:new O},uHaut:{value:br("#000")},uBas:{value:br("#000")},uChaud:{value:br("#000")},uEncre:{value:br("#000")},uOmbre:{value:br("#000")},uSC:{value:Array.from({length:5},()=>new O)},uFC:{value:Array.from({length:3},()=>new O)},uEau:{value:0},uL:{value:Array.from({length:Sr},()=>new yt(0,-50,0,1))},uLC:{value:Array.from({length:Sr},()=>new O)},uCarte:{value:null}},w0={foire:{sol:[-.62,.3,-.72],haut:"#33337a",bas:"#b48fc4",chaud:"#ff9a76",encre:"#1a1238",ombre:"#6a5fc0",sols:["#2f7a5c","#6db36a","#c9b24f","#8a5560","#d9a08a"],feuilles:["#e8542f","#ffb02e","#ff7fa6"],eau:0},abysse:{sol:[.3,.86,-.4],haut:"#0f5f74",bas:"#0c3350",chaud:"#4fd6b4",encre:"#071226",ombre:"#2f5f9c",sols:["#1f5f6e","#3f9a86","#7a6fb0","#a98a63","#e6cc94"],feuilles:["#bff5ea","#7de0d8","#f7b7d2"],eau:1}},WS={foire:["#3f8fd0","#ffe9bf","#ffd08a","#8f86d8"],abysse:["#37b6d6","#b9f0dc","#fff0a8","#5f9fd0"]},qS=new Fe;function $f(n,e){let t=w0[n],i=WS[n];[["uHaut","haut"],["uBas","bas"],["uChaud","chaud"],["uOmbre","ombre"]].forEach(([r,s],a)=>be[r].value.set(t[s]).lerp(qS.set(i[a]),e))}function fo(n){let e=w0[n];be.uSol.value.set(...e.sol).normalize();for(let[t,i]of[["uHaut","haut"],["uBas","bas"],["uChaud","chaud"],["uEncre","encre"],["uOmbre","ombre"]])be[t].value.set(e[i]);e.sols.forEach((t,i)=>be.uSC.value[i].copy(M0(t))),e.feuilles.forEach((t,i)=>be.uFC.value[i].copy(M0(t))),be.uEau.value=e.eau}fo("foire");var en=`
uniform float uT,uVue,uTrame,uEau; uniform vec3 uSol,uHaut,uBas,uChaud,uEncre,uOmbre; uniform vec3 uSC[5]; uniform vec3 uFC[3]; uniform vec4 uL[${Sr}]; uniform vec3 uLC[${Sr}];
float alea(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(alea(i),alea(i+vec2(1,0)),f.x),mix(alea(i+vec2(0,1)),alea(i+vec2(1,1)),f.x),f.y);}
float voile(vec3 p,float d){float n=bruit(p.xz*.16+uT*vec2(.11,.06))*.6+bruit(p.xz*.4-uT*vec2(.09,.13))*.4;float x=d/uVue;x*=1.+(n-.5)*.45*(1.-smoothstep(.6,1.,x));x+=.12*exp(-max(p.y,0.)*1.6)*smoothstep(.1,.5,x);x=clamp((x-.12)/.88,0.,1.);return x*x*(3.-2.*x)*.4+.6*x*x;}
vec3 lampes(vec3 p,vec3 n,float enr){vec3 s=vec3(0);for(int i=0;i<${Sr};i++){vec3 l=uL[i].xyz-p;float d=length(l);float a=max(0.,1.-d/uL[i].w);s+=uLC[i]*a*a*(enr+(1.-enr)*max(0.,dot(n,l/max(d,.01))));}return s;}
vec3 plat(vec3 b,vec3 p,float ao){vec3 s=lampes(p,vec3(0.,1.,0.),.4);return b*(mix(uOmbre,vec3(1.),smoothstep(.2,.7,ao))*.82+s);}`,pn=`
float trame(float v){vec2 p=mat2(.866,-.5,.5,.866)*gl_FragCoord.xy/uTrame;float r=length(fract(p)-.5)*1.36;return smoothstep(r-.17,r+.17,v*1.3-.15);}
float palier(float x,float n){x*=n;return (floor(x)+trame(fract(x)))/n;}
vec3 brume(vec3 d){float s=max(dot(d,uSol),0.);float y=palier(clamp((d.y+.12)/.85,0.,1.),4.);vec3 c=mix(uBas,uHaut,y);float g=palier(clamp(pow(s,2.6)*1.05,0.,1.),4.)*(1.-.5*uEau);c=mix(c,uChaud,g*.72);c=mix(c,uChaud*1.15+.22,smoothstep(.975,.978,s)*(1.-uEau));if(uEau>.5){vec2 a=normalize(d.xz+1e-4);float r=bruit(a*4.6+uT*.05)*bruit(a*11.-uT*.08+9.);c+=uChaud*trame(smoothstep(.22,.6,r)*smoothstep(-.2,.8,d.y))*.22;}return c;}
vec3 embrume(vec3 c,vec3 p,vec3 v,float d){return mix(c,brume(v),palier(voile(p,d),5.));}
vec3 eclaire(vec3 b,vec3 n,vec3 p,float ao){float l=(dot(n,uSol)*.5+.5)*.7+(n.y*.5+.5)*.3;l*=mix(.35,1.,ao);float m1=trame(smoothstep(.30,.50,l)),m2=smoothstep(.715,.73,l);vec3 c=b*mix(uOmbre,vec3(.94),m1);c=mix(c,b*1.1+uChaud*.12,m2);vec3 s=lampes(p,n,.3)*mix(ao,1.,.4);float i=max(s.r,max(s.g,s.b));if(i>.01){float q=min(palier(i,3.),1.25);c+=b*s/i*q*.85;}return c;}`,XS=`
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
vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,$S=en+pn+`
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
}`,T0=(n={})=>new Ke({uniforms:{...be,uTeinte:{value:br(n.teinte||"#ffffff")},uFant:n.fant||{value:0}},vertexShader:XS,fragmentShader:$S,defines:{...n.vent?{VENT:n.vent[0].toFixed(3),VENT_Y:n.vent[1].toFixed(2)}:{},...n.contour?{CONTOUR:1}:{}},side:n.contour?Ot:bi}),eu=(n={})=>({m:T0(n),c:T0({...n,contour:!0})}),po=eu(),YS=eu({vent:[.028,1.6]}),JS=eu({vent:[.14,.3]}),R0=po.m,$s=(n,e)=>{let t=new nt(n,e.m),i=new nt(n,e.c);return i.userData.contour=!0,t.add(i),t},wi={};function Yf(n){let e=n[0]===31&&n[1]===139?y0(n):n,t=new DataView(e.buffer,e.byteOffset),i=t.getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i))),s=4+i;for(let[a,o,c,l,u]of r){let h=new Float32Array(o*3),d=new Int8Array(o*3),p=new Int8Array(o*3),m=new Uint8Array(o*3),x=new Uint8Array(o*3),g=new Uint32Array(c);for(let v=0;v<o;v++,s+=18){for(let y=0;y<3;y++)h[v*3+y]=t.getInt16(s+y*2,!0)*l,d[v*3+y]=t.getInt8(s+6+y),p[v*3+y]=t.getInt8(s+9+y),m[v*3+y]=e[s+12+y];x[v*3]=e[s+15],x[v*3+1]=e[s+16],x[v*3+2]=e[s+17]*255}for(let v=0;v<c;v++,s+=4)g[v]=t.getUint32(s,!0);let f=new kt;f.setAttribute("position",new At(h,3)),f.setAttribute("normal",new At(d,3,!0)),f.setAttribute("aN",new At(p,3,!0)),f.setAttribute("aC",new At(m,3,!0)),f.setAttribute("aX",new At(x,3,!0)),f.setIndex(new At(g,1)),f.computeBoundingSphere(),wi[a]={g:f,amp:u}}}var Jf=new Ke({uniforms:be,transparent:!0,depthWrite:!1,blending:Fr,vertexShader:`attribute vec4 aO; attribute vec4 aK; uniform float uT,uVue; varying vec2 vU; varying vec3 vK;
  void main(){vU=position.xy*2.;vec4 m=modelViewMatrix*vec4(aO.xyz,1.);float d=length(m.xyz);float s=aO.w*(1.+d*.09);m.xyz*=1.-min(.12,.25/d);m.xy+=position.xy*s;float cl=.72+.28*sin(uT*2.6+aK.w*1.57);vK=pow(aK.rgb,vec3(2.2))*cl*(1.-smoothstep(.4,1.05,d/uVue))*smoothstep(.3,2.,d);gl_Position=projectionMatrix*m;}`,fragmentShader:en+pn+`varying vec2 vU; varying vec3 vK; void main(){float r=length(vU);float a=max(0.,1.-r);a=trame(a*a*1.05)*.34*step(r,.98)+smoothstep(.17,.14,r)*.35;gl_FragColor=vec4(vK*a,1.);
  #include <colorspace_fragment>
  }`}),E0=new Nt(1,1);function Jr(n){let e=new dr;e.index=E0.index,e.attributes.position=E0.attributes.position;let t=new Float32Array(n.length*4),i=new Float32Array(n.length*4);n.forEach((s,a)=>{t.set(s.slice(0,4),a*4);let o=new Fe().setStyle(s[4],gi);i.set([o.r,o.g,o.b,a%4],a*4)}),e.setAttribute("aO",new Pn(t,4)),e.setAttribute("aK",new Pn(i,4)),e.instanceCount=n.length;let r=new nt(e,Jf);return r.frustumCulled=!1,r.renderOrder=5,r}var qf={};function Be(n,e=po){let t=$s(wi[n].g,e===!0?YS:e),i=wi[n].amp;if(i.length){qf[n]||=Jr(i.map(([s,a,o,c,l])=>[s,a,o,c*8,l])).geometry;let r=new nt(qf[n],Jf);r.frustumCulled=!1,r.renderOrder=5,t.add(r)}return t}var tu={lampe:[[0,3.5,0,8.5,"#ffc46b",1.5,2.6]],manege:[[0,3.6,5.4,10,"#ffb36e",1.25,0],[4.6,3.6,-3,9,"#ff9ccb",.9,0],[-4.6,3.6,-3,9,"#ffc46b",.9,0]],roue:[[0,2.4,2.6,9,"#ff9a7a",1.1,0]],radio:[[-1.1,2.2,1.9,6.5,"#ffc877",1.2,2],[1.65,2.2,1.5,4,"#ffc877",.6,1.4]],clocher:[[0,7.4,2.8,9,"#ffd98a",.9,3.2]],carillon:[[0,2.4,1.6,8,"#ff9bd0",1.2,0]],groupe:[[.62,1.1,1.1,2.5,"#9be88a",.5,0]],tente:[[0,1.5,2.9,6,"#ffb86b",1,0]],stand:[[0,2.2,1.2,5.5,"#ffc46b",1.15,0]],fontaine:[[0,1.3,0,6,"#8fe0f0",.7,0]],epave:[[0,2.6,2,7,"#ff9bd0",.8,0]],cloche_plongee:[[0,2.2,2.6,7,"#7df3e0",1.1,2]],cabine:[[0,1.8,.2,6,"#ffd98a",1.2,2.4]],source:[[0,3.2,0,8,"#ff7a55",1.2,2.2],[1.3,2.2,-.5,5,"#ff7a55",.8,1.6]],coquille:[[0,1.4,.6,8,"#ff9bd0",1.4,3]],phare:[[1.4,9.9,0,14,"#c8ff7a",1.2,4],[0,3,3,7,"#c8ff7a",.7,0]],tramway:[[-2.3,2.4,1.6,6,"#7df3e0",1,0],[1.2,2.4,1.6,6,"#7df3e0",1,0],[3.6,1.3,0,6,"#7df3e0",.9,2.2]],meduse:[[0,2.7,0,8,"#ff9bd0",1.35,2.4]],machine:[[0,2.2,3.6,9,"#ffc46b",.8,0]],etabli:[[.3,2.4,.3,7,"#ffc46b",1.3,2]],banquet:[[-3,2.4,.6,8,"#ffc46b",1.2,0],[3,2.4,.6,8,"#ffc46b",1.2,0]],enseigne:[[-3,1.2,2.6,8,"#ffc46b",.6,0],[3,1.2,2.6,8,"#ffa3cf",.5,0]]},Ql={manege(n,e){let t=Be("manege_toit"),i=[];n.add(Be("manege_socle"),t);for(let r=0;r<8;r++){let s=r/8*6.283,a=Be("cheval"+r%3);a.position.set(Math.cos(s)*3.8,1.75,-Math.sin(s)*3.8),a.rotation.y=s,t.add(a),i.push(a)}e.push(r=>{t.rotation.y=r*.38,i.forEach((s,a)=>{s.position.y=1.75+Math.sin(r*1.9+a*1.6)*.3})})},roue(n,e){let t=Be("roue_jante"),i=[];t.position.y=7.2,n.add(Be("roue_socle"),t);for(let r=0;r<10;r++){let s=Be("nacelle"+r%3);n.add(s),i.push(s)}e.push(r=>{let s=r*.09;t.rotation.z=s,i.forEach((a,o)=>{let c=o/10*6.283+s;a.position.set(Math.cos(c)*6,7.2+Math.sin(c)*6,0),a.rotation.z=Math.sin(r*1.3+o)*.05})})},clocher(n,e){let t=Be("cloche_clocher");t.position.y=11.7,n.add(Be("clocher"),t),e.push(i=>{t.rotation.z=Math.sin(i*1.6)*.1})},chien(n,e){let t=Be("chien");t.position.set(.1,0,1.15),t.rotation.y=.35,n.add(Be("niche"),t),e.push(i=>{t.rotation.z=Math.sin(i*2)*.02,t.scale.y=1+Math.sin(i*3)*.015})},radio(n){n.add(Be("caravane"))},carillon(n){n.add(Be("grand_arbre",!0))},groupe(n,e){let t=Be("groupe");n.add(t),e.push(i=>{t.position.y=Math.sin(i*60)*.008})},fontaine(n,e){n.add(Be("fontaine")),A0(n,e,90,(t,i)=>{let r=i*2.4,s=i%3,a=s?.95+t*.5:t*.75;return[Math.cos(r)*a,s?2.15+t*.5-t*t*2.1:3.8+t*1.2-t*t*2.8,Math.sin(r)*a]})},etang(n){let e=new nt(new La(5.5,32).rotateX(-Math.PI/2),ZS);e.position.y=.07,n.add(e,Be("etang"))},tente(n,e,t){n.add(Be("tente"+Math.floor(t.teinte*3)))},stand(n,e,t){n.add(Be("stand"+Math.floor(t.teinte*3)))},machine(n,e,t,i){n.add(Be("machine"));let r=Be("machine_roue");r.position.set(0,3.25,1.5),r.scale.setScalar(.72),n.add(r);let s=[];for(let u=0;u<4;u++){let h=(-147+u*38)*Math.PI/180,d=new pt;d.position.set(Math.cos(h)*2.3,.64,-Math.sin(h)*2.3),d.rotation.y=Math.atan2(d.position.x,d.position.z),d.scale.setScalar(1.15),n.add(d),s.push(d)}let a=0,o=0,c=0,l=i.machine={p:0,marche:!1,poser(u,h){let d=s[u];!d||d.children.length||d.add(Be(h))}};e.push(u=>{let h=Math.min(.1,Math.max(0,u-c));c=u,a+=((l.marche?7:l.p*4)-a)*h*2,o+=a*h,r.rotation.z=o,n.position.y=a>.2?Math.sin(u*50)*.006*a:0})},etabli(n){n.add(Be("etabli"))},epave(n){n.add(Be("epave"))},baleine(n){n.add(Be("baleine"))},cloche_plongee(n){n.add(Be("cloche_plongee"))},tramway(n){n.add(Be("tramway"))},phare(n){n.add(Be("phare"))},cabine(n){n.add(Be("cabine"))},poulpe(n,e){let t=Be("poulpe");n.add(t),e.push(i=>{let r=Math.sin(i*.9)*.02;t.scale.set(1-r,1+r,1-r)})},coquille(n,e){let t=Be("perle");t.position.set(0,1.55,-.1),n.add(Be("coquille"),t),e.push(i=>{t.position.y=1.55+Math.sin(i*1.2)*.08})},source(n,e){n.add(Be("source")),A0(n,e,60,(t,i)=>[Math.cos(i*2.4)*.35*t+[0,1.3,-1.1,.5,-1.2][i%5],[3.2,2.2,1.7,1.3,2.4][i%5]+t*4.5,-[0,.5,.8,-1.3,-.9][i%5]+Math.sin(i*3.1+t*5)*.25])},corail(n,e,t){n.scale.setScalar(.8+t.teinte*7%1*.8),n.add(Be("corail"+Math.floor(t.teinte*3)))},algues(n,e,t){n.scale.setScalar(.8+t.teinte*7%1*.6),n.add(Be("algues",JS))},meduse(n,e,t){let i=Be("meduse"),r=t.teinte*9;n.add(i),e.push(s=>{let a=Math.sin(s*1.7+r);i.position.y=2.75+Math.sin(s*.7+r)*.3,i.scale.set(1+a*.07,1-a*.1,1+a*.07),i.rotation.y=s*.15})},arbre(n,e,t){n.scale.setScalar(.95+t.teinte*7%1*.5),n.add(Be("arbre"+Math.floor(t.teinte*3),!0))}};function A0(n,e,t,i){let r=new wa(new Wi(.055,1),KS,t),s=new mt;r.frustumCulled=!1,n.add(r),e.push(a=>{for(let o=0;o<t;o++){let c=(a*.7+o/t*7.13)%1;s.makeScale(1,1.3,1).setPosition(...i(c,o)),r.setMatrixAt(o,s)}r.instanceMatrix.needsUpdate=!0})}var P0="varying vec3 vP; void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",I0=`vec3 reflets(vec3 p,vec3 v,vec3 n){vec3 r=reflect(v,n);vec3 c=brume(normalize(vec3(r.x,abs(r.y),r.z)));for(int i=0;i<${Sr};i++){vec3 l=uL[i].xyz-p;float d=length(l);c+=uLC[i]*step(.5,pow(max(0.,dot(r,l/d)),70.)*2.)*max(0.,1.-d/(uL[i].w*1.8))*1.6;}return c;}`,Js=`gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,ZS=new Ke({uniforms:be,vertexShader:P0,fragmentShader:en+pn+I0+"varying vec3 vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 n=normalize(vec3(sin(q.x*3.+uT*1.2+sin(q.y*2.1))*.035,1.,cos(q.y*3.3-uT)*.035));float f=.25+.7*pow(1.-max(0.,-v.y),3.);vec3 c=mix(vec3(.05,.25,.36),reflets(vP,v,n),f);float o=bruit(q*1.3+uT*.25)-bruit(q*1.5-uT*.2);c=mix(c,vec3(.75,.9,1.),smoothstep(.035,.0,abs(o))*.5);c=embrume(c,vP,v,d);"+Js}),KS=new Ke({uniforms:be,vertexShader:"varying vec3 vP; void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:en+pn+"varying vec3 vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=embrume(vec3(.8,.96,1.),vP,v/d,d);"+Js}),Nn=242,jS=new Ke({uniforms:be,vertexShader:P0,fragmentShader:en+pn+I0+`varying vec3 vP; uniform sampler2D uCarte;
void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 m=texture2D(uCarte,q/${Nn.toFixed(1)}+.5).rgb;float n1=bruit(q*.35),n2=bruit(q*2.3),n3=bruit(q*7.);
vec3 he=mix(uSC[0],uSC[1],trame(smoothstep(.35,.7,n1*.7+n2*.3)));he=mix(he,uSC[2],trame(smoothstep(.68,.95,bruit(q*.8+9.)))*.7);he*=1.-.22*step(.80,n3)*(1.-smoothstep(3.,9.,d));
float bord=m.r+(n2-.5)*.22;float al=step(.5,bord);vec3 te=mix(uSC[3],uSC[4],trame(smoothstep(.25,.75,n1*.6+n2*.4)));
vec2 pa=q*1.55+vec2(n2,n1)*.35;vec2 id=floor(pa);vec2 ce=fract(pa)-.5;vec2 dc=vec2(alea(id)-.5,alea(id+7.)-.5)*.3;float r=length((ce+dc)*vec2(1.,1.15+alea(id+3.)*.4));float ra=.30+.12*alea(id+11.);float pr=1.-smoothstep(7.,13.,d);if(uEau<.5){te=mix(te,uSC[4]*(1.02+.2*alea(id+3.)),step(r,ra)*.9);te=mix(te,uEncre,smoothstep(.035,.02,abs(r-ra))*.55*pr);}else{float o=abs(fract(q.y*.9+n1*2.2+sin(q.x*.5)*.4)-.5);te=mix(te,uSC[3]*.8,smoothstep(.07,.04,o)*.6*pr);}
vec3 b=mix(he,te,al);b=mix(b,uEncre,smoothstep(.05,.03,abs(bord-.5))*.7*pr);
vec3 c=eclaire(b,vec3(0.,1.,0.),vP,m.g*m.g);c=mix(c,c*uOmbre*.9,1.-trame(smoothstep(.25,.75,m.g)));
if(uEau<.5){float fl=step(.66,bruit(q*.42+31.)+(n3-.5)*.04)*al*step(.8,m.g);vec3 nn=normalize(vec3(sin(q.x*9.+uT*1.3)*.012,1.,cos(q.y*8.-uT)*.012));c=mix(c,reflets(vP,v,nn),fl*(.4+.5*pow(1.-max(0.,-v.y),2.)));}
else{float k=abs(bruit(q*.9+uT*.22)-bruit(q*1.05-uT*.18+5.));c+=uChaud*smoothstep(.06,.02,k)*.28*m.g;}
c=embrume(c,vP,v,d);`+Js}),QS=new Ke({uniforms:be,side:Ot,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:en+pn+"varying vec3 vD; void main(){vec3 c=brume(normalize(vD));"+Js}),L0=new Ke({uniforms:{...be,uS:{value:24}},side:jt,vertexShader:en+`attribute vec4 aO; uniform sampler2D uCarte; uniform float uS; varying vec3 vC2,vP;
void main(){vec2 w=cameraPosition.xz+mod(aO.xy-cameraPosition.xz+uS*.5,uS)-uS*.5;vec3 m=texture2D(uCarte,w/${Nn.toFixed(1)}+.5).rgb;float n=bruit(w*.5);float h=(.24+.38*n*aO.w)*(1.-smoothstep(.2,.42,m.r))*smoothstep(.6,.85,m.g)*step(.30,bruit(w*.9+4.)+.25*aO.w)*(1.+uEau*.5);h*=smoothstep(uS*.5,uS*.38,length(w-cameraPosition.xz));if(h<.04)w+=vec2(0.,900.);float a=aO.z*6.283,c=cos(a),s=sin(a);vec3 p=position;p.xz=mat2(c,s,-s,c)*p.xz*(1.+n*.5);float k=p.y*p.y;p.y*=h;float vt=sin(uT*(1.5-.6*uEau)+w.x*.6+w.y*.3);p.x+=k*h*(.25+(.3+.5*uEau)*vt);p.z+=k*h*.25*cos(uT*1.2+w.y*.7);vec2 e=w+p.xz-cameraPosition.xz;p.xz+=normalize(e+.001)*k*.3*smoothstep(.9,.2,length(e));
vP=vec3(w.x+p.x,p.y,w.y+p.z);vec3 b=mix(uSC[0],uSC[1]*1.1,step(.45,aO.w));b=mix(b,uSC[2]*1.05,step(.86,aO.w));vC2=plat(mix(b*.55,b*1.12,step(.42,position.y)),vP,m.g);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:en+pn+"varying vec3 vC2,vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=embrume(vC2,vP,v/d,d);"+Js}),eM=new Ke({uniforms:be,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aO; uniform float uT,uVue; varying vec2 vU; varying float vA; varying vec3 vP;
void main(){vU=uv;float S=uVue*2.2;vec2 b=aO.xy*S+uT*vec2(.35,.2)*(.6+aO.w);vec2 w=cameraPosition.xz+mod(b-cameraPosition.xz+S*.5,S)-S*.5;vec3 c=vec3(w.x,.3+aO.z*1.7,w.y);float d=distance(c,cameraPosition);vA=smoothstep(1.6,4.5,d)*smoothstep(uVue*1.1,uVue*.6,d)*(.6+.4*aO.w);vec4 m=viewMatrix*vec4(c,1.);m.xy+=position.xy*vec2(5.5+aO.w*4.,1.5+aO.z*1.2);vP=c;gl_Position=projectionMatrix*m;}`,fragmentShader:en+pn+`varying vec2 vU; varying float vA; varying vec3 vP; void main(){vec2 q=vU-.5;float n=bruit(vU*vec2(5.,2.5)+vP.x*.3+uT*.1)*.65+bruit(vU*vec2(11.,5.)-uT*.08)*.35;float k=n*smoothstep(.5,.1,length(q));float a=trame(smoothstep(.18,.5,k)*vA*.62);if(a<.02)discard;vec3 v=normalize(vP-cameraPosition);gl_FragColor=vec4(mix(brume(v),vec3(1.),.16),a*.62);
#include <colorspace_fragment>
}`}),nu=new Ke({uniforms:be,side:jt,vertexShader:`attribute vec4 aO; uniform float uT,uEau; varying vec3 vP; varying float vK;
void main(){float S=18.;vec2 b=aO.xy*S+uT*vec2(.5,.3)*(1.-.7*uEau)+vec2(sin(uT*.9+aO.w*20.),cos(uT*.7+aO.w*30.))*.5;vec2 w=cameraPosition.xz+mod(b-cameraPosition.xz+S*.5,S)-S*.5;float y=mod(aO.z*7.-uT*(.28+.2*aO.w)*(1.-2.2*uEau),7.);float a=uT*(1.+aO.w)+aO.w*9.,c=cos(a),s=sin(a);vec3 p=position*(1.-.45*uEau);p.yz=mat2(c,s,-s,c)*p.yz;p.xy=mat2(c,-s,s,c)*p.xy;vP=vec3(w.x,y,w.y)+p;vK=aO.w;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:en+pn+"varying vec3 vP; varying float vK; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=vK<.35?uFC[0]:vK<.7?uFC[1]:uFC[2];c=embrume(c*1.02,vP,v/d,d);"+Js});function Yr(n,e,t,i){let r=new dr;r.index=n.index;for(let c in n.attributes)r.setAttribute(c,n.attributes[c]);let s=_r(t),a=new Float32Array(t*4);for(let c=0;c<t*4;c++)a[c]=s();if(i)for(let c=0;c<t;c++)a[c*4]*=i,a[c*4+1]*=i;r.setAttribute("aO",new Pn(a,4)),r.instanceCount=t;let o=new nt(r,e);return o.frustumCulled=!1,o}var Ys=(()=>{let n=[];for(let t=0;t<5;t++){let i=t*1.257,r=Math.cos(i)*.07,s=Math.sin(i)*.07,a=.022,o=i+1.3;n.push(r-Math.cos(o)*a,0,s-Math.sin(o)*a,r+Math.cos(o)*a,0,s+Math.sin(o)*a,r*2.4,.75+t%3*.16,s*2.4)}let e=new kt;return e.setAttribute("position",new vt(n,3)),e})();function iu(n){let e=document.createElement("canvas"),t=e.width=e.height=matchMedia("(pointer: coarse)").matches?2048:4096,i=e.getContext("2d"),r=t/Nn,s=o=>(o+Nn/2)*r;i.fillStyle="#00ff00",i.fillRect(0,0,t,t),i.globalCompositeOperation="lighter",i.strokeStyle=i.fillStyle="#ff0000",i.lineCap="round",i.lineWidth=3.3*r,i.beginPath();for(let[o,c]of n.allees)i.moveTo(s(o.x),s(o.z)),i.lineTo(s(c.x),s(c.z));for(let o of n.reperes){if(o.cle==="etang")continue;let c=(o.r+(o===n.centre?3:1.8))*r;i.moveTo(s(o.x)+c,s(o.z)),i.arc(s(o.x),s(o.z),c,0,7)}i.filter=`blur(${(.36*r).toFixed(1)}px)`,i.stroke(),i.fill(),i.filter="none",i.globalCompositeOperation="multiply";for(let o of[...n.reperes,...n.decors]){if(["fleurs","etoiles"].includes(o.type))continue;let c=["arbre","algues"].includes(o.type),l=c?1.7:o.type==="meduse"?1:o.r*1.12+.25,u=i.createRadialGradient(s(o.x),s(o.z),0,s(o.x),s(o.z),l*r*1.35),h=c||o.type==="meduse"?120:o.cle==="etang"?60:90;u.addColorStop(0,`rgb(255,${h},255)`),u.addColorStop(.62,`rgb(255,${h},255)`),u.addColorStop(1,"#fff"),i.fillStyle=u,i.beginPath(),i.arc(s(o.x),s(o.z),l*r*1.35,0,7),i.fill()}let a=new Vi(e);return a.flipY=!1,a.colorSpace=Dn,a.generateMipmaps=!1,a.minFilter=rn,a}function ru(n,e){let t=[...n.decors,...n.reperes].map(m=>({o:m,y:{lampe:3.75,tente:4.3,stand:3.1,manege:5.6,radio:3,clocher:8.6}[m.type||m.cle],n:0})).filter(m=>m.y),i=[];for(let m=0;m<t.length;m++)for(let x=m+1;x<t.length;x++){let g=t[m],f=t[x],v=Math.hypot(g.o.x-f.o.x,g.o.z-f.o.z);v>4&&v<13.5&&(g.o.type==="lampe"||f.o.type==="lampe")&&i.push([v,g,f])}i.sort((m,x)=>m[0]-x[0]);let r=[],s=[],a=[],o=[],c=["#ffd98a","#ff6a55","#7fc4ff","#9be88a","#ff9bd0"],l=new Wi(.085,1).attributes.position.array,u=0,h=(m,x,g)=>{for(let f=0;f<m.length;f+=3)r.push(m[f],m[f+1],m[f+2]),s.push(...x),a.push(255,g,0)};for(let[m,x,g]of i){if(x.n>2||g.n>2)continue;x.n++,g.n++;let f=Math.round(m/.62),v=y=>[x.o.x+(g.o.x-x.o.x)*y,x.y+(g.y-x.y)*y-Math.sin(Math.PI*y)*m*.09,x.o.z+(g.o.z-x.o.z)*y];for(let y=0;y<f;y++){let b=v(y/f),E=v((y+1)/f),A=.012;if(h([b[0],b[1]-A,b[2],E[0],E[1]-A,E[2],E[0],E[1]+A,E[2],b[0],b[1]-A,b[2],E[0],E[1]+A,E[2],b[0],b[1]+A,b[2],E[0],E[1]-A,E[2],b[0],b[1]-A,b[2],E[0],E[1]+A,E[2],E[0],E[1]+A,E[2],b[0],b[1]-A,b[2],b[0],b[1]+A,b[2]],[30,36,64],0),y&&e){let _=c[u++%5],T=new Fe().setStyle(_,gi),R=(E[0]-b[0])*.36,w=(E[2]-b[2])*.36;h([b[0]-R,b[1],b[2]-w,b[0]+R,b[1],b[2]+w,b[0],b[1]-.42,b[2],b[0]+R,b[1],b[2]+w,b[0]-R,b[1],b[2]-w,b[0],b[1]-.42,b[2]],[T.r*255,T.g*255,T.b*255],0)}else if(y){let _=c[u++%5],T=new Fe().setStyle(_,gi);h(Array.from(l,(R,w)=>R+[b[0],b[1]-.1,b[2]][w%3]),[T.r*255,T.g*255,T.b*255],240),o.push([b[0],b[1]-.1,b[2],.8,_])}}}if(!r.length)return new pt;let d=new kt;d.setAttribute("position",new vt(r,3)),d.setAttribute("aC",new At(new Uint8Array(s),3,!0)),d.setAttribute("aX",new At(new Uint8Array(a),3,!0)),d.computeVertexNormals(),d.setAttribute("aN",d.attributes.normal);let p=new nt(d,R0);return p.frustumCulled=!1,o.length&&p.add(Jr(o)),p}function tM(n,{cloture:e=!0}={}){let t=new pt,i=[],r=[],s={monde:t};fo(n.monde||"foire"),be.uCarte.value?.dispose(),be.uCarte.value=iu(n);let a=new nt(new qi(40,24,14),QS);a.frustumCulled=!1,a.renderOrder=-1,t.add(a,new nt(new Nt(Nn+90,Nn+90).rotateX(-Math.PI/2),jS)),n.monde!=="abysse"&&t.add(ru(n));for(let d of[...n.reperes,...n.decors]){let p=new pt,m=[],x=d.cle||d.type;p.position.set(d.x,0,d.z),p.rotation.y=d.rot,Ql[x]?Ql[x](p,m,d,s):p.add(Be(x)),t.add(p),i.push({g:p,la:m,x:d.x,z:d.z,r:d.r+({roue:6,baleine:7,epave:4,tramway:3,phare:2,machine:1}[x]||1.5)});let g=Math.cos(d.rot),f=Math.sin(d.rot),v=[];for(let[y,b,E,A,_,T,R]of tu[x]||[]){let w=br(_);r.push({p:new O(d.x+y*g+E*f,b,d.z-y*f+E*g),r:A,c:new O(w.r,w.g,w.b).multiplyScalar(T)}),R&&v.push([y,b,E,R,_])}v.length&&p.add(Jr(v))}for(let d of n.panneaux||[]){let p=Be("panneau"),m=iM(d.nom);m.position.set(.28,1.75,.135),p.add(m);let x=m.clone();x.rotation.y=Math.PI,x.position.z=-.135+0,p.position.set(d.x,0,d.z),p.rotation.y=d.rot,m.position.z=.128,t.add(p),i.push({g:p,la:[],x:d.x,z:d.z,r:1}),x.position.z=.03,p.add(x)}let o=[];if(s.planter=(d,p,m,x,g=0,f={})=>{let v=new pt;(Ql[d]||(E=>E.add(Be(d))))(v,[],{teinte:f.teinte??Math.random()},s);let y=v.scale.x*x;v.position.set(p,0,m),v.rotation.y=Math.random()*6.28,v.scale.setScalar(.001),t.add(v);let b={g:v,la:[],x:p,z:m,r:1.5};i.push(b),o.push({g:v,b:y,t:be.uT.value+g})},e){let d=n.monde==="abysse"?"falaise":"cloture",p=d==="falaise"?3.6:3.06,m=115+.5+(d==="falaise"?.6:0),x=Math.floor(2*Math.PI*m/p);for(let g=0;g<x;g++){let f=g/x*6.2832,v=Be(d);v.position.set(Math.cos(f)*m,0,Math.sin(f)*m),v.rotation.y=-f-Math.PI/2,d==="cloture"?v.scale.x=2*Math.PI*m/x/p:v.scale.y=.8+g*37%10*.06,t.add(v),i.push({g:v,la:[],x:v.position.x,z:v.position.z,r:1.6})}}if(n.monde==="abysse")for(let d=0;d<3;d++){let p=new pt,m=[];for(let x=0;x<7;x++){let g=Be("poisson");g.position.set(Math.sin(x*2.4)*.9,Math.cos(x*1.7)*.5,x*.45-1.4),g.scale.setScalar(.8+x%3*.2),p.add(g),m.push(g)}t.add(p),s.poissons=[...s.poissons||[],(x,g,f)=>{let v=x*(.16+d*.03)*(d%2?1:-1)+d*1.7,y=6.5+d*2.2;p.position.set(g+Math.cos(v)*y,1.8+d*.5+Math.sin(x*.5+d)*.4,f+Math.sin(v)*y),p.rotation.y=-v+(d%2?Math.PI:0),m.forEach((b,E)=>{b.rotation.y=Math.sin(x*9+E)*.22})}]}let c=Yr(Ys,L0,Mr==="beau"?9e3:3e3,24),l=Yr(new Nt(1,1),eM,Mr==="beau"?26:12),u=Yr(n.monde==="abysse"?new Wi(.07,1):new Nt(.14,.09),nu,80);l.renderOrder=6,t.add(c,l,u);let h=0;s.animer=(d,p,m)=>{be.uT.value=d;let x=be.uVue.value;for(let g=o.length-1;g>=0;g--){let f=o[g],v=(d-f.t)/1.1;if(v<0)continue;let y=v>=1?1:1-Math.pow(1-v,3)*Math.cos(v*9);f.g.scale.setScalar(Math.max(.001,f.b*y)),v>=1&&o.splice(g,1)}for(let g of i)if(g.g.visible=Math.hypot(g.x-p,g.z-m)-g.r<x*1.08,g.g.visible)for(let f of g.la)f(d);if(s.poissons?.forEach(g=>g(d,p,m)),d-h>.05||d<h){h=d;for(let g of r)g.d=Math.hypot(g.p.x-p,g.p.z-m);r.sort((g,f)=>g.d-nM(f));for(let g=0;g<Sr;g++){let f=r[g];if(!f){be.uLC.value[g].set(0,0,0);continue}be.uL.value[g].set(f.p.x,f.p.y,f.p.z,f.r);let v=r[Sr]?.d??99;be.uLC.value[g].copy(f.c).multiplyScalar(Math.max(0,Math.min(1,(v-f.d)/3)))}}},s.liberer=()=>t.traverse(d=>{d.geometry&&!jl.has(d.geometry)&&d.geometry.dispose()});for(let d of Object.values(wi))jl.add(d.g);for(let d of Object.values(qf))jl.add(d);return jl.add(Ys),s}var jl=new Set,nM=n=>n.d,Gf=new Map,Xf=(n,e)=>{let t=n+(e?"f":"");return Gf.has(t)||Gf.set(t,eu({teinte:n,fant:{value:e?1:0}})),Gf.get(t)},Zf=new Ke({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){vU=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; void main(){gl_FragColor=vec4(.03,.05,.10,.5*smoothstep(.5,.1,length(vU)));}"}),Wf=new Map;function iM(n){if(!Wf.has(n)){let t=document.createElement("canvas");t.width=384,t.height=112;let i=t.getContext("2d");i.font="50px Bungee, sans-serif",i.textAlign="center",i.lineJoin="round",i.lineWidth=12,i.strokeStyle="#2a1526",i.strokeText(n,192,74,350),i.fillStyle="#fff1dc",i.fillText(n,192,74,350);let r=new Vi(t);r.colorSpace=Zt,r.anisotropy=4,Wf.set(n,new lr({map:r,transparent:!0,alphaTest:.4,side:jt}))}return new nt(new Nt(1.42,.414),Wf.get(n))}function D0(n,e){let t=document.createElement("canvas");t.width=512,t.height=112;let i=t.getContext("2d");i.font="52px Bungee, sans-serif",i.textAlign="center";let r=Math.min(500,i.measureText(n).width+56);i.fillStyle="#16243b",i.beginPath(),i.roundRect(256-r/2,8,r,84,14),i.fill(),i.fillStyle=e,i.beginPath(),i.roundRect(256-r/2,78,r,18,[0,0,14,14]),i.fill(),i.fillStyle="#fff",i.fillText(n,256,64,470);let s=new Vi(t);return s.colorSpace=Zt,s}var rM=(n,e)=>n.traverse(t=>{t.material?.defines&&t.material.uniforms?.uFant&&t.userData.habit&&(t.material=t.userData.contour?e.c:e.m)});function sM(n,e,t,i){let r=new pt,s=new pt,a=Xf(n),o=m=>{let x=$s(wi[m].g,a);return x.userData.habit=x.children[0].userData.habit=!0,x};if(r.add(s),s.add(o("corps")),i){s.add(o("casque"));let m=new nt(cM,N0);m.scale.setScalar(1.06),m.position.y=1.83,s.add(m)}let c=[-1,1].map(m=>{let x=o("bras");return x.position.set(m*.36,1.1,0),x.rotation.z=m*.22,s.add(x),x}),l=[-1,1].map(m=>{let x=o("jambe");return x.position.set(m*.18,.46,0),r.add(x),x}),u=new nt(new Nt(1.5,1.5).rotateX(-Math.PI/2),Zf);u.position.y=.035,r.add(u);let h=new pt;h.position.set(0,.72,-.62),r.add(h);let d=new yi(new ii({map:D0(e,n),toneMapped:!1}));d.scale.set(1.75,.383,1),d.position.y=i?3.12:2.95,d.renderOrder=8,r.add(d);let p=r.userData={pas:0,cri:0,salut:0,inst:null,corps:s,etiq:d,porte:null};return p.instrument=m=>{p.inst&&c[1].remove(p.inst),p.inst=$s(wi["inst"+m].g,po),p.inst.position.set(0,-.72,-.08),c[1].add(p.inst)},p.instrument(t),p.fantome=m=>{rM(r,Xf(n,m)),u.visible=!m,p.f=m},p.porter=m=>{p.porte!==m&&(p.porte=m,h.clear(),m&&h.add(Be(m)),p.inst.visible=!m)},p.animer=(m,x,g)=>{let f=g===2,v=g===3;g&&(p.pas+=m*(f?12.5:v?4.5:8.5));let y=g&&!p.f?Math.sin(p.pas)*(f?.85:v?.4:.6):0;l[0].rotation.x=y,l[1].rotation.x=-y,p.cri=Math.max(0,p.cri-m),p.salut=Math.max(0,p.salut-m);let b=Math.min(1,p.cri*4),E=Math.min(1,p.salut*4),A=p.porte?1:0;c[0].rotation.x=A?1.25:-y*.8*(1-E),c[0].rotation.z=A?.25:-.22-E*(2.5+Math.sin(x*11)*.3),c[1].rotation.x=A?1.25:y*.6*(1-b)+(b?b*(1.95+Math.sin(x*24)*.07):.25),c[1].rotation.z=A?-.25:.22,p.inst&&(p.inst.rotation.x=.2-b*1.9),s.position.y=g?Math.abs(Math.sin(p.pas))*.07:0,s.rotation.x=f?-.14:v?-.28:g?-.05:b*.06,s.rotation.z=g?Math.sin(p.pas)*.035:Math.sin(x*1.3)*.012;let _=b?Math.sin(x*24)*.018:Math.sin(x*2.1)*.008;s.scale.set(1-_,1+_,1-_),r.children.forEach(T=>{p.f&&T!==d&&(T.position.y+=0)}),p.f&&(s.position.y=.25+Math.sin(x*1.8)*.12)},r}function aM(n,e){let t=new pt,i=$s(wi.bras.g,Xf(n)),r=new pt;i.rotation.x=1.75,i.position.set(0,0,.1),r.position.set(0,.16,-.5),t.add(i,r),t.scale.setScalar(.36);let s;return t.userData.tenir=a=>{a!==s&&(s=a,r.clear(),r.add(Be(a)),r.position.y=a.startsWith("inst")?.16:-.12)},t.userData.tenir("inst"+e),t.traverse(a=>{a.userData.contour&&a.scale.setScalar(1)}),t}function oM(n){let e=new pt,t=Be("ctl_corps"),i=Be(n==="abysse"?"ctl_tete2":"ctl_tete"),r=[-1,1].map(c=>{let l=Be("ctl_bras");return l.position.set(c*.46,2.22,0),l.rotation.z=c*.12,e.add(l),l}),s=Be("ctl_pince");r[1].add(s),i.position.set(0,2.62,0),e.add(t,i);let a=new nt(new Nt(2.2,2.2).rotateX(-Math.PI/2),Zf);a.position.y=.035,e.add(a);let o=e.userData={pas:0,frappe:0};return o.animer=(c,l,u)=>{let h=[1.1,2.6,3.4][u]??0;o.pas+=c*h,o.frappe=Math.max(0,o.frappe-c);let d=Math.sin(o.pas*2);e.position.y=.08+Math.abs(d)*.06,t.rotation.z=d*.03,t.rotation.x=u?-.12:-.03,i.rotation.y=u?Math.sin(l*5)*.12:Math.sin(l*.8)*.75,i.rotation.x=Math.sin(l*1.3)*.08,i.position.z=u?-.3:-.06,r[0].rotation.x=u?1.2+d*.15:d*.2;let p=o.frappe>0?Math.sin(o.frappe*9)*1.1:0;r[1].rotation.x=(u?1.45:.35)+d*.1+p},e}var U0=()=>{let n=Jr([[0,.55,0,1.5,"#ffd98a"]]);return n.renderOrder=4,n},Kf=U0,cM=new qi(.62,28,20);function lM(n){let e=new pt,t=Be(n),i=U0(),r=new nt(new Nt(1,1).rotateX(-Math.PI/2),Zf);r.position.y=.03,t.position.y=.12,e.add(t,r,i);let s=Math.random()*9;return e.userData.animer=(a,o)=>{r.visible=i.visible=!o,t.position.y=o?0:.16+Math.sin(a*2+s)*.05,t.rotation.y=o?.4:a*.5+s},e}function uM(){let n=new pt;return n.add(Be("banquet")),n.userData.animer=()=>{},n}function hM(n,e){let t=new pt,i=new yi(new ii({map:D0(n,e),toneMapped:!1}));return i.scale.set(1.75,.383,1),i.position.y=2.5,i.renderOrder=8,t.add(Be("chaise"),i),t}var N0=new Ke({uniforms:be,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vN,vP; uniform float uT; void main(){vec3 q=position*(1.+.04*sin(uT*3.+position.y*5.)+.03*sin(uT*2.3+position.x*6.));vec4 p=modelMatrix*vec4(q,1.);vP=p.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:en+pn+`varying vec3 vN,vP; void main(){vec3 n=normalize(vN),v=vP-cameraPosition;float d=length(v);v/=d;float f=1.-max(0.,-dot(n,v));float h=fract(f*1.3+n.y*.4+uT*.12)*3.;vec3 c=h<1.?vec3(1.,.45,.7):h<2.?vec3(.45,.9,1.):vec3(1.,.85,.35);float bo=step(.86,f);float re=step(.93,dot(n,normalize(vec3(-.5,.7,0.)-v*.6)));float a=max(max(bo,re),trame(smoothstep(.45,.95,f)*.8)*.75);a*=1.-smoothstep(.75,1.,d/uVue);gl_FragColor=vec4(mix(mix(c,uEncre,step(.955,f)),vec3(1.),re),a);
#include <colorspace_fragment>
}`});function fM(){let n=new nt(new qi(.62,28,20),N0),e=new pt;n.position.y=.95,e.add(n);let t=Math.random()*9;return e.userData.animer=i=>{n.position.y=.95+Math.sin(i*1.6+t)*.15,n.rotation.y=i*.4},e}var Mr="beau",ft=new Cs,Je=new un(70,1,.06,90);Je.rotation.order="YXZ";ft.add(Je);var Yn,yr,C0,O0=1;function jf(n){O0=n,Zs()}function Qf(n){Yn=new ml({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:matchMedia("(pointer: coarse)").matches}),Yn.info.autoReset=!0}function su(n){Mr=n,Zs()}function Zs(){let n=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio,Mr==="beau"?1.5:O0);Yn.setPixelRatio(t),Yn.setSize(n,e,!1),be.uTrame.value=4.6*t*Math.max(.85,Math.min(1.5,e/800)),Je.aspect=n/e,Je.updateProjectionMatrix(),yr?.dispose(),yr=null,Mr==="beau"&&(yr=new Yl(Yn,new wt(n*t,e*t,{type:Ht,samples:4})),yr.addPass(new Jl(ft,Je)),C0=new Ws(new Re(n/2,e/2),.2,.6,1),yr.addPass(C0),yr.addPass(new Gs({uniforms:{tDiffuse:{value:null},uT:be.uT,uPx:{value:new Re(1/n/t,1/e/t)}},vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse; uniform float uT; uniform vec2 uPx; varying vec2 vU; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5);} void main(){vec2 k=uPx*1.1;vec3 c=vec3(texture2D(tDiffuse,vU+k).r,texture2D(tDiffuse,vU).g,texture2D(tDiffuse,vU-k*.8).b);c=c/(1.+max(vec3(0.),c-.8)*.5);float g=dot(c,vec3(.2,.7,.1));c=mix(vec3(g),c,1.12);vec2 p=floor(gl_FragCoord.xy/1.5);c*=.965+.05*h(p)+.02*sin(gl_FragCoord.y*.35+h(vec2(p.x,1.))*2.);vec2 q=vU-.5;c*=1.-dot(q,q)*.34;gl_FragColor=vec4(max(c,0.),1.);
  #include <colorspace_fragment>
  }`})))}function Ks(){yr?yr.render():Yn.render(ft,Je)}function ed(n){let t=new wt(144,144,{samples:4}),i=new Cs,r=new un(26,1,.1,20),s=new Uint8Array(20736*4),a=[be.uVue.value,be.uTrame.value],o=be.uSol.value.clone(),c=be.uOmbre.value.clone();be.uVue.value=900,be.uTrame.value=3,be.uSol.value.set(-.4,.7,.6).normalize(),be.uOmbre.value.set("#9d93d8"),be.uLC.value.forEach(h=>h.set(0,0,0));let l={},u={inst0:2.5,inst1:.5,inst2:2.1,inst3:2.8,inst4:2.1,inst5:2};for(let h of n){let d=$s(wi[h].g,po),p=wi[h].g.boundingSphere;d.rotation.set(.15,u[h]??.35,0),i.add(d);let m=p.center.clone().applyEuler(d.rotation);r.position.set(m.x,m.y+p.radius*1.2,m.z+p.radius*4.5),r.lookAt(m),Yn.setRenderTarget(t),Yn.setClearColor(0,0),Yn.clear(),Yn.render(i,r),Yn.readRenderTargetPixels(t,0,0,144,144,s);let x=document.createElement("canvas");x.width=x.height=144;let g=x.getContext("2d"),f=g.createImageData(144,144);for(let v=0;v<144;v++)for(let y=0;y<144;y++){let b=((143-v)*144+y)*4,E=(v*144+y)*4;for(let A=0;A<3;A++)f.data[E+A]=255*Math.pow(s[b+A]/255,1/2.2);f.data[E+3]=s[b+3]}g.putImageData(f,0,0),l[h]=x.toDataURL(),i.remove(d)}return Yn.setRenderTarget(null),t.dispose(),be.uVue.value=a[0],be.uTrame.value=a[1],be.uSol.value.copy(o),be.uOmbre.value.copy(c),l}function dM(n,e){let t=n.toNonIndexed(),i=t.attributes.position.count,r=new Fe().setStyle(e,gi),s=new Uint8Array(i*3),a=new Uint8Array(i*3);for(let o=0;o<i;o++)s.set([r.r*255,r.g*255,r.b*255],o*3),a[o*3]=255;return t.setAttribute("aC",new At(s,3,!0)),t.setAttribute("aX",new At(a,3,!0)),t.setAttribute("aN",t.attributes.normal),$s(t,po)}var ad={};Ir(ad,{aube:()=>$f,banquet:()=>CM,bonhomme:()=>TM,bulle:()=>RM,chaise:()=>wM,charger:()=>id,commencer:()=>nd,construire:()=>MM,controleur:()=>EM,main:()=>PM,objet:()=>AM});var mo={},pM={},F0,mM=["#e4472f","#2e6fd0","#f0b429","#2c9a68","#9450b8","#ee7fa8"],gM=n=>Math.max(0,mM.indexOf(n)),B0=n=>{let e=new sn(n);return e.colorSpace=Dn,e.flipY=!1,e.generateMipmaps=!0,e.minFilter=ri,e.anisotropy=4,e.needsUpdate=!0,e},js={...be,uAtlas:{value:null},uAtlas2:{value:null}};async function z0(n){return pM[n]||=(async()=>{let[e,t]=await Promise.all([fetch(`papier_${n}.json`).then(i=>i.json()),fetch(`papier_${n}.webp`).then(i=>i.blob())]);return{f:e.c,img:await createImageBitmap(t)}})()}async function nd(n){let{f:e,img:t}=await z0("commun");Object.assign(mo,e),js.uAtlas.value=B0(t);let i={};for(let r of n)i[r]=IM(e[r].r,t);return i}async function id(n){if(F0===n)return;let e=await z0(n);for(let[t,i]of Object.entries(e.f))mo[t]={...i,r:[i.r[0]+2,...i.r.slice(1)]};js.uAtlas2.value?.dispose(),js.uAtlas2.value=B0(e.img),F0=n}var vM="uniform sampler2D uAtlas,uAtlas2; vec4 lire(vec2 u){return u.x>1.5?texture2D(uAtlas2,u-vec2(2.,0.)):texture2D(uAtlas,u);}",cu=`
float calque(vec3 p,float d){float f=voile(p,d);float s=f*5.;return (floor(s)+smoothstep(.35,.65,fract(s)))/5.;}
vec3 papier(vec3 d){float a=atan(d.x,d.z),y=d.y;vec3 c=uHaut*1.25;float b[4];b[0]=.62;b[1]=.40;b[2]=.22;b[3]=.07;for(int i=0;i<4;i++){float k=float(i);float l=b[i]+.035*sin(a*(5.+k*2.)+k*2.1)+.02*sin(a*(11.+k*3.)+k);vec3 q=brume(normalize(vec3(d.x,b[i]-.12,d.z)));q=mix(q,vec3(1.),.05*k);float o=smoothstep(l+.05,l,y);c=mix(c,c*.86,o*step(l,y));c=mix(c,q,step(y,l));c=mix(c,vec3(.97),step(y,l)*step(l-.006,y)*.75);}return c;}`,k0=`attribute vec4 aP; attribute vec4 aR; attribute vec3 aD; uniform float uT; varying vec2 vU; varying vec3 vP; varying float vH;
void main(){vec2 v=cameraPosition.xz-aP.xz;float a=aD.z>-9.?aD.z:atan(v.x,v.y)+sin(uT*.7+aP.x)*.03;float c=cos(a),s=sin(a);vec3 p=vec3(position.x*aD.x,(position.y+.5)*aD.y,0.);p.x+=sin(uT*1.3+aP.z*2.)*.006*p.y*p.y/(1.+p.y*.3);p=vec3(p.x*c,p.y+aP.y,-p.x*s)+vec3(aP.x,0.,aP.z);vP=p;vH=position.y+.5;vU=aR.xy+vec2((aP.w<0.?1.-uv.x:uv.x),1.-uv.y)*aR.zw;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,rd=en+pn+cu+vM+`varying vec2 vU; varying vec3 vP; varying float vH;
void main(){vec4 t=lire(vU);if(t.a<.5)discard;vec3 b=pow(t.rgb,vec3(2.2));vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec3 c=b*(vec3(.80,.82,.90)+uChaud*.22+lampes(vP,vec3(0.,1.,0.),1.)*.22)*(.82+.18*smoothstep(0.,.25,vH));c=mix(c,brume(v),calque(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,H0=new Ke({uniforms:js,side:jt,vertexShader:k0,fragmentShader:rd}),xM=new Ke({uniforms:js,side:jt,vertexShader:k0,fragmentShader:rd.replace("if(t.a<.5)discard;","if(t.a<.5||trame(.5)<.5)discard;t.rgb=mix(t.rgb,vec3(.85,.92,1.),.75);")}),_M="varying vec3 vP; void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",yM=new Ke({uniforms:be,vertexShader:_M,fragmentShader:en+pn+cu+`varying vec3 vP; uniform sampler2D uCarte;
void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 m=texture2D(uCarte,q/${Nn.toFixed(1)}+.5).rgb;vec3 mo=texture2D(uCarte,(q+vec2(.22,-.22))/${Nn.toFixed(1)}+.5).rgb;
float on=(bruit(q*1.1)-.5)*.22,fi=bruit(q*vec2(38.,9.))*.5+bruit(q*vec2(7.,31.))*.5;float e=m.r+on;vec3 ve=mix(uSC[0],uSC[1],step(.52,bruit(q*.33)));ve=mix(ve,uSC[2],step(.74,bruit(q*.27+20.)));
vec3 kr=uSC[3]*1.1;vec2 g=fract(q*1.5)-.5;kr=mix(kr,uSC[4],step(length(g+vec2(alea(floor(q*1.5))-.5)*.5),.2));
vec3 b=mix(ve*(1.-.25*smoothstep(.36,.5,mo.r+on)),kr,step(.5,e));b=mix(b,vec3(.92),step(.45,e)*step(e,.5));b*=.9+.16*fi;vec3 c=b*(vec3(.80,.82,.9)+uChaud*.2+lampes(vP,vec3(0.,1.,0.),1.)*.3)*mix(.55,1.,step(.72,m.g));c=mix(c,brume(v),calque(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),bM=new Ke({uniforms:be,side:Ot,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:en+pn+cu+`varying vec3 vD; void main(){vec3 d=normalize(vD);vec3 c=papier(d);c*=.96+.06*bruit(d.xy*160.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),SM=new Ke({uniforms:{...be,uS:{value:18}},side:jt,vertexShader:en+`attribute vec4 aO; uniform sampler2D uCarte; uniform float uS; varying vec3 vC; varying vec3 vP;
void main(){vec2 w=cameraPosition.xz+mod(aO.xy-cameraPosition.xz+uS*.5,uS)-uS*.5;vec3 m=texture2D(uCarte,w/${Nn.toFixed(1)}+.5).rgb;float h=.45*(1.-step(.16,m.r))*step(.7,m.g)*(.6+.6*aO.w);if(h<.05)w+=vec2(0.,900.);float a=aO.z*6.28,c=cos(a),s=sin(a);vec3 p=position*vec3(2.2,h,2.2);p.xz=mat2(c,s,-s,c)*p.xz;p.x+=.03*sin(uT*1.4+w.x)*position.y;vP=vec3(w.x,0.,w.y)+p;vC=mix(uSC[0]*.75,uSC[1]*1.1,aO.w);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:en+pn+cu+`varying vec3 vC,vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);gl_FragColor=vec4(mix(vC*1.0,brume(v/d),calque(vP,d)),1.);
#include <colorspace_fragment>
}`}),td=new Nt(1,1),ou=class{constructor(e){let t=this.g=new dr;t.index=td.index,t.attributes.position=td.attributes.position,t.attributes.uv=td.attributes.uv,this.P=new Pn(new Float32Array(e*4),4),this.R=new Pn(new Float32Array(e*4),4),this.D=new Pn(new Float32Array(e*3),3),t.setAttribute("aP",this.P),t.setAttribute("aR",this.R),t.setAttribute("aD",this.D),t.instanceCount=0,this.mesh=new nt(t,H0),this.mesh.frustumCulled=!1}ajouter(e,t,i,r,s=1,a=-99){let o=this.g.instanceCount++;return this.placer(o,t,i,r),this.changer(o,e,s,a),o}placer(e,t,i,r,s){this.P.setXYZW(e,t,i,r,s?-1:1),this.P.needsUpdate=!0}changer(e,t,i=1,r=-99){let s=mo[t];this.R.setXYZW(e,...s.r),this.D.setXYZ(e,s.w*i,s.h*i,r),this.R.needsUpdate=this.D.needsUpdate=!0}};function MM(n,{cloture:e=!0}={}){let t=new pt,i=new ou(1500),r=[],s=[],a=[],o=n.monde==="abysse",c={monde:t};fo(n.monde||"foire"),be.uCarte.value?.dispose(),be.uCarte.value=iu(n);let l=new nt(new qi(30,32,20),bM);l.frustumCulled=!1,l.renderOrder=-1,t.add(l,new nt(new Nt(Nn+60,Nn+60).rotateX(-Math.PI/2),yM),i.mesh,Yr(Ys,SM,800,18),Yr(o?new Wi(.07,1):new Nt(.14,.09),nu,36)),o||t.add(ru(n,!0));for(let m of[...n.reperes,...n.decors]){let x=m.cle||m.type,g=Math.floor((m.teinte||0)*3),f=["arbre","corail","algues"].includes(x)?.95+m.teinte*7%1*.5:1,v={tente:"tente"+g,stand:"stand"+g,arbre:"arbre"+g,manege:"manege_0",roue:"roue_0",fontaine:"fontaine_0",corail:"corail"+g,source:"source_0",machine:"machine_0"}[x]||x;if(x==="etang"){let _=mo.etang,T=new Nt(_.w,_.h).rotateX(-Math.PI/2),R=new nt(T,V0),w=T.attributes.uv;for(let P=0;P<4;P++)w.setXY(P,_.r[0]+w.getX(P)*_.r[2],_.r[1]+(1-w.getY(P))*_.r[3]);R.position.set(m.x,.05,m.z),t.add(R);for(let P=0;P<9;P++){let N=P*.698+.3;i.ajouter("roseaux",m.x+Math.cos(N)*5,0,m.z+Math.sin(N)*5,.8+P%3*.2)}continue}let y=i.ajouter(v,m.x,0,m.z,f),b={manege:4,roue:4,fontaine:3,source:3}[x];if(b&&r.push({i:y,cle:x,n:b,x:m.x,z:m.z,r:0}),x==="machine"){let _=0,T=0;c.machine={p:0,places:{},poser(R,w){if(this.places[R])return;let P=[-1.5,-.5,.5,1.5][R]*1.25;this.places[R]=1;let N=i.ajouter(w,0,0,0,1.15);this.suivre.push({j:N,a:P})},suivre:[],animer(R,w,P){let N=Math.atan2(w,P);for(let X of this.suivre)i.placer(X.j,Math.cos(N)*X.a+Math.sin(N)*2.4,.6,-Math.sin(N)*X.a+Math.cos(N)*2.4);this.p>0&&R-T>.12&&(T=R,_^=1,i.changer(y,"machine_"+_))}}}let E=Math.cos(m.rot),A=Math.sin(m.rot);for(let[_,T,R,w,P,N,X]of tu[x]||[]){let L=new Fe(P),$=[m.x+_*E+R*A,T,m.z-_*A+R*E];s.push({p:new O(...$),r:w,c:new O(L.r,L.g,L.b).multiplyScalar(N*1.5)}),X&&(x==="lampe"||x==="meduse")&&a.push([m.x,x==="lampe"?3.5:2.8,m.z,X,P])}}for(let m of n.panneaux||[]){let x=i.ajouter("panneau",m.x,0,m.z),g=new yi(new ii({map:sd(m.nom,"#7a4a35")}));g.scale.set(1.35,.3375,1),g.renderOrder=3,g.visible=!1,t.add(g),(c.fleches||=[]).push({i:x,t:g,q:m})}let u=[];if(c.planter=(m,x,g,f,v=0,y={})=>{if(i.g.instanceCount>1480)return;let b=Math.floor((y.teinte??Math.random())*3),E=["arbre","corail"].includes(m)?m+b:m;u.push({i:i.ajouter(E,x,0,g,.001),n:E,e:f,t:be.uT.value+v})},e){let m=115+.5,x=Math.ceil(2*Math.PI*m/(o?3.4:3.02));for(let g=0;g<x;g++){let f=g/x*6.2832;i.ajouter(o?"falaise":"cloture",Math.cos(f)*m,0,Math.sin(f)*m,1,-f-Math.PI/2)}}a.length&&t.add(Jr(a));let h=-1,d=0,p=o?Array.from({length:10},()=>i.ajouter("poisson",0,-9,0)):[];return Object.assign(c,{animer(m,x,g){be.uT.value=m,c.machine?.animer(m,x,g);for(let{i:f,t:v,q:y}of c.fleches||[]){let b=x-y.x,E=g-y.z,A=Math.hypot(b,E)||1;if(v.visible=A<Math.min(11,be.uVue.value*.8),A>25)continue;let _=(Math.cos(y.rot)*E+Math.sin(y.rot)*b)/A>=0?1:-1;i.placer(f,y.x,0,y.z,_<0),v.position.set(y.x+b/A*.12+E/A*.2*_,2.02,y.z+E/A*.12-b/A*.2*_)}for(let f=u.length-1;f>=0;f--){let v=u[f],y=(m-v.t)/1.1;y<0||(i.changer(v.i,v.n,v.e*(y>=1?1:Math.max(.001,1-Math.pow(1-y,3)*Math.cos(y*9)))),y>=1&&u.splice(f,1))}if(!(Math.abs(m-h)<.12)){if(h=m,d++,p.forEach((f,v)=>{let y=v<5?0:1,b=m*.2*(y?-1:1)+y*2+v%5*.11,E=5.5+y*2;i.placer(f,x+Math.cos(b)*E,1.7+y*.6+Math.sin(v*2.1)*.5,g+Math.sin(b)*E,!y)}),d%2)for(let f of r)Math.hypot(f.x-x,f.z-g)<24&&(f.r=(f.r+1)%f.n,i.changer(f.i,`${f.cle}_${f.r}`));for(let f of s)f.d=Math.hypot(f.p.x-x,f.p.z-g);s.sort((f,v)=>f.d-v.d);for(let f=0;f<8;f++){let v=s[f];if(!v){be.uLC.value[f].set(0,0,0);continue}be.uL.value[f].set(v.p.x,v.p.y,v.p.z,v.r),be.uLC.value[f].copy(v.c).multiplyScalar(Math.max(0,Math.min(1,((s[8]?.d??99)-v.d)/3)))}}},liberer(){t.traverse(m=>{m.geometry&&m.geometry!==Ys&&m.geometry.dispose()})}})}var V0=new Ke({uniforms:js,vertexShader:"varying vec2 vU; varying vec3 vP; varying float vH; void main(){vU=uv;vH=1.;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:rd});function sd(n,e){let t=document.createElement("canvas");t.width=384,t.height=96;let i=t.getContext("2d");i.font="42px Bungee, sans-serif",i.textAlign="center";let r=Math.min(376,i.measureText(n).width+44);i.fillStyle="#fff",i.fillRect(192-r/2,8,r,76),i.fillStyle=e,i.fillRect(192-r/2+6,14,r-12,64),i.fillStyle="#16243b",i.fillRect(192-r/2+6,14,r-12,56),i.fillStyle="#fff",i.fillText(n,192,57,350);let s=new Vi(t);return s.colorSpace=Zt,s}var Tr=class{constructor(e){this.g=new pt,this.K=new ou(e.length),e.forEach(t=>this.K.ajouter(t,0,0,0)),this.K.mesh.matrixAutoUpdate=!1,this.K.mesh.matrixWorldAutoUpdate=!1,this.g.add(this.K.mesh),this.w=new O}ou(){return this.K.mesh.matrixWorld.identity(),this.w.setFromMatrixPosition(this.g.matrixWorld)}angle(e){let t=Math.atan2(e.position.x-this.w.x,e.position.z-this.w.z)-this.g.rotation.y;return Math.atan2(Math.sin(t),Math.cos(t))}};function TM(n,e,t){let i=gM(n),r=new Tr([`perso${i}_face_0`,"inst"+t]),{g:s,K:a}=r,o=new yi(new ii({map:sd(e,n)}));o.scale.set(1.75,.4375,1),o.position.y=2.9,o.renderOrder=8,s.add(o);let c=s.userData={pas:0,cri:0,salut:0,i:t,etiq:o,porte:null,f:!1};return c.instrument=l=>{c.i=l},c.fantome=l=>{c.f=l,a.mesh.material=l?xM:H0},c.porter=l=>{c.porte=l},c.animer=(l,u,h,d)=>{c.cri=Math.max(0,c.cri-l),c.salut=Math.max(0,c.salut-l),h&&(c.pas+=l*(h===2?7:h===3?2.6:4.5));let p=r.ou(),m=s.parent?.scale.x??1,x=r.angle(d),g=Math.abs(x)>.8&&Math.abs(x)<2.35,f=g?"cote":Math.abs(x)<=.8?"dos":"face",v=c.cri>0&&!c.porte?2:c.salut>0?Math.floor(u*6)%2?2:0:h?Math.floor(c.pas)%2:0,y=g?x>0:h&&Math.floor(c.pas/2)%2>0,b=c.f?.25+Math.sin(u*1.8)*.12:h?Math.floor(c.pas)%2*.07:Math.floor(u*3+i)%2*.015;a.changer(0,`perso${i}_${f}_${v}`,m),a.placer(0,p.x,p.y+b,p.z,y);let E=Math.atan2(d.position.x-p.x,d.position.z-p.z),A=!!c.porte,_=c.cri>0&&!A,T=A?g?y?-.45:.45:0:(f==="dos"?1:f==="face"?-1:y?-.35:.35)*.5,R=f==="dos"?-.04:.04,w=_?1.45+Math.sin(u*22)*.05:.5;a.changer(1,A?c.porte:"inst"+c.i,_?1.15*m:A?m:.85*m),a.placer(1,p.x+(Math.cos(E)*T+Math.sin(E)*R)*m,p.y+(b+w)*m,p.z+(-Math.sin(E)*T+Math.cos(E)*R)*m)},s}function EM(n){let e=n==="abysse"?"ctlb":"ctla",t=new Tr([e+"_face_0"]),{g:i,K:r}=t,s=i.userData={pas:0,frappe:0};return s.animer=(a,o,c,l)=>{s.pas+=a*(c?4:1.6),s.frappe=Math.max(0,s.frappe-a);let u=t.ou(),h=t.angle(l),d=Math.abs(h)>.8&&Math.abs(h)<2.35,p=d?"cote":Math.abs(h)<=.8?"dos":"face",m=s.frappe>0?1:Math.floor(s.pas)%2;r.changer(0,`${e}_${p}_${c||s.frappe>0?1:0}`),r.placer(0,u.x,m*.08,u.z,d?h>0:!1)},i}function AM(n){let e=new Tr([n]),t=Math.random()*9,i=Kf();return e.g.add(i),e.g.userData.animer=(r,s)=>{i.visible=!s;let a=e.ou();e.K.placer(0,a.x,a.y+(s?0:.1+Math.floor(r*4+t)%2*.06),a.z)},e.g}function CM(){let n=new Tr(["banquet"]);return n.g.userData.animer=()=>{let e=n.ou();n.K.placer(0,e.x,e.y,e.z)},n.g}function wM(n,e){let t=new Tr(["chaise"]),i=new yi(new ii({map:sd(n,e)}));return i.scale.set(1.75,.4375,1),i.position.y=2.5,i.renderOrder=8,t.g.add(i),t.g.userData.animer=()=>{let r=t.ou();t.K.placer(0,r.x,r.y,r.z)},t.g}function RM(){let n=new Tr(["bulle"]),e=Math.random()*9;return n.g.userData.animer=t=>{let i=n.ou();n.K.placer(0,i.x,.35+Math.sin(Math.floor(t*7)/7*1.6+e)*.15,i.z)},n.g}function PM(n,e){let t=new pt,i;return t.userData.tenir=r=>{if(r===i)return;i=r,t.children.forEach(c=>c.geometry.dispose()),t.clear();let s=mo[r],a=new Nt(s.w,s.h),o=a.attributes.uv;for(let c=0;c<4;c++)o.setXY(c,s.r[0]+o.getX(c)*s.r[2],s.r[1]+(1-o.getY(c))*s.r[3]);t.add(new nt(a,V0))},t.userData.tenir("inst"+e),t.scale.setScalar(.3),t}function IM(n,e){let t=document.createElement("canvas"),i=n[2]*e.width,r=n[3]*e.height,s=t.width=t.height=Math.ceil(Math.max(i,r));return t.getContext("2d").drawImage(e,n[0]*e.width,n[1]*e.height,i,r,(s-i)/2,(s-r)/2,i,r),t.toDataURL()}var Zi={m_rouage:["o_engrenage","o_manivelle"],m_phare:["o_ampoule","o_bobine"],m_sifflet:["o_tuyau","o_soufflet"],m_chaudiere:["o_charbon","o_briquet"]},Pt={o_engrenage:"l'engrenage",o_manivelle:"la manivelle",o_ampoule:"l'ampoule",o_bobine:"la bobine",o_tuyau:"le tuyau",o_soufflet:"le soufflet",o_charbon:"la graine",o_briquet:"l'arrosoir",m_rouage:"le rouage",m_phare:"le phare",m_sifflet:"le sifflet",m_chaudiere:"le jardin",billet:"le billet"},Wt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Ji=(n,e)=>n+Math.random()*(e-n),Qs=n=>Object.keys(Zi).find(e=>Zi[e].every(t=>n.includes(t))),cd=n=>n.le.replace(/^de la /,"la ").replace(/^du /,"le ").replace(/^des /,"les ").replace(/^de l'/,"l'"),od=6.2,G0=3.6;function ld(n,e,t,i){if(!e||t.mort)return null;let r=e.objets.find(l=>l.q===t.id),s=Wt(t,n.etabli)<G0,a=Wt(t,n.centre)<od;if(r)return s&&r.t==="billet"?{a:"ranimer",o:r,x:`Partager ton souffle avec ${r.nom}`,tenir:!0}:s&&r.t[0]==="o"?{a:"etabli",o:r,x:`Poser ${Pt[r.t]} sur l'\xE9tabli`}:a&&r.t[0]==="m"?{a:"inserer",o:r,x:`Installer ${Pt[r.t]} dans la machine`}:{a:"lacher",o:r,x:`L\xE2cher ${r.t==="billet"?`le billet de ${r.nom}`:Pt[r.t]}`,faible:!0};if(s&&Qs(e.etabli))return{a:"assembler",x:`Assembler ${Pt[Qs(e.etabli)]}`,tenir:!0};if(a&&i==="machine"&&e.faits.length===e.besoin.length)return{a:"demarrer",x:"Tourner la manivelle ensemble",tenir:!0};let o=e.objets.filter(l=>!l.q&&Wt(l,t)<2.4).sort((l,u)=>Wt(l,t)-Wt(u,t))[0],c=!o&&n.reperes.find(l=>!["machine","etabli"].includes(l.cle)&&!e.reveils.includes(l.cle)&&Math.hypot(l.x-t.x,l.z-t.z)<l.r+3.2);return c?{a:"reveiller",l:c,x:`R\xE9veiller ${cd(c)}`,tenir:!0}:o?{a:"prendre",o,x:`Prendre ${o.t==="billet"?`le billet de ${o.nom}`:Pt[o.t]}`}:null}var lu=class{constructor({p:e,joueurs:t,opts:i,diffuser:r,prive:s,finir:a}){Object.assign(this,{p:e,joueurs:t,opts:i,diffuser:r,prive:s,finir:a});let o=_r(e.graine^20973),c=this.humains();this.s=0,this.n=1;let l=i.mode==="machine"?[0,2,3,3,3,4,4][c.length]:0,u=Object.keys(Zi).sort(()=>o()-.5).slice(0,l),h=e.reperes.filter(d=>!["machine","etabli"].includes(d.cle)).sort(()=>o()-.5);if(this.S={objets:u.flatMap(d=>Zi[d]).map((d,p)=>{let m=h[p%h.length],x=m.x,g=m.z;for(let f=0;f<60;f++){let v=o()*6.28,y=m.r+1.4+o()*2.6+f*.05;if(x=m.x+Math.cos(v)*y,g=m.z+Math.sin(v)*y,Ci(e,x,g,.6))break}return{i:this.n++,t:d,x:+x.toFixed(2),z:+g.toFixed(2),q:null}}),etabli:[],faits:[],reveils:[],besoin:u,bocaux:[],bulles:Xs(e,16,119,12,109).map(([d,p])=>({x:d,z:p,la:!0,t:0}))},this.trav={e:0,m:0},this.envoi={},this.voix=[],this.proch={voleur:Ji(30,50),oreilles:Ji(35,55),bernard:Ji(14,22),coup:0},i.controleur){let d=e.reperes.slice(1).sort((x,g)=>Math.min(...t.map(f=>Wt(f,g)))-Math.min(...t.map(f=>Wt(f,x))))[0],[p,m]=this.libre(d.x,d.z,d.r+2);this.c={x:p,z:m,cap:0,e:0,t:0,dort:60,but:null}}i.traitre&&c.length>=3&&(this.traitre=c[Math.floor(Math.random()*c.length)],s(this.traitre.id,{t:"role"})),this.publier()}humains(){return this.joueurs.filter(e=>!e.bot&&!e.bernard&&!e.parti)}vivants(){return this.humains().filter(e=>!e.mort)}libre(e,t,i){for(let r=0;r<80;r++){let s=Math.random()*6.28,a=i+r*.08,o=e+Math.cos(s)*a,c=t+Math.sin(s)*a;if(Ci(this.p,o,c,.8))return[o,c]}return[e,t+i]}publier(){let{objets:e,etabli:t,faits:i,reveils:r,besoin:s,bocaux:a,bulles:o}=this.S;this.diffuser({t:"objets",S:{objets:e,etabli:t,faits:i,reveils:r,besoin:s,bocaux:a.map(({son:c,...l})=>l),bulles:o.map(c=>c.la?[+c.x.toFixed(1),+c.z.toFixed(1)]:null)}})}bruit(e,t,i,r){let s=this.c;if(!s||s.dort>0||r&&(r.silence||0)>this.s)return;r&&(r.bruyant=this.s,i>=8&&Object.assign(r,{bx:e,bz:t,bt:this.s}));let a=Math.hypot(e-s.x,t-s.z);if(a>i||s.e===1&&a>Math.hypot(s.but.x-s.x,s.but.z-s.z)*1.4+2)return;let o=a*.1,c=Math.random()*6.28;s.but={x:e+Math.cos(c)*o,z:t+Math.sin(c)*o},s.e=1,s.t=this.s+18}bond(e){e.mort||this.bruit(e.x,e.z,8,e)}cri(e,t){e.mort||this.bruit(e.x,e.z,24,e)}agir(e,t){if(!t){e.tient=null;return}let i=this.S,r=ld(this.p,i,e,this.opts.mode);if(!r)return;let s=r.o;r.a==="prendre"&&(s.q=e.id,e.porte=s.t,this.diffuser({t:"geste",id:e.id,g:"prendre",o:s.t})),r.a==="lacher"&&this.poser(e),r.a==="etabli"&&(i.objets=i.objets.filter(a=>a!==s),i.etabli.push(s.t),e.porte=null,e.rapport=(e.rapport||0)+1,this.diffuser({t:"geste",id:e.id,g:"etabli",o:s.t}),Qs(i.etabli)&&(e.tient="e")),r.a==="inserer"&&(i.objets=i.objets.filter(a=>a!==s),i.faits.push(s.t),e.porte=null,e.rapport=(e.rapport||0)+1,this.diffuser({t:"geste",id:e.id,g:"inserer",o:s.t})),(r.a==="assembler"||r.a==="ranimer")&&(e.tient="e"),r.a==="demarrer"&&(e.tient="m"),r.a==="reveiller"&&(e.tient="r",e.lieu=r.l.cle),this.publier()}poser(e){let t=this.S.objets.find(i=>i.q===e.id);e.porte=null,t&&(t.q=null,t.x=+(e.x-Math.sin(e.cap)*.9).toFixed(2),t.z=+(e.z-Math.cos(e.cap)*.9).toFixed(2),Ci(this.p,t.x,t.z,.2)||([t.x,t.z]=[+e.x.toFixed(2),+e.z.toFixed(2)]))}parti(e){this.poser(e),this.S.objets=this.S.objets.filter(t=>!(t.t==="billet"&&t.de===e.id)),this.publier()}tuer(e){this.poser(e),e.mort=!0,e.tient=null,e.morts=(e.morts||0)+1,this.S.objets.push({i:this.n++,t:"billet",x:+e.x.toFixed(2),z:+e.z.toFixed(2),q:null,de:e.id,nom:e.nom}),this.diffuser({t:"mort",id:e.id}),this.publier()}bocal(e,t){e.mort||!(e.bocaux??=1)||(e.bocaux--,this.S.bocaux.push({i:this.n++,x:+e.x.toFixed(2),z:+e.z.toFixed(2),q:e.id,a:e.i,son:t,depuis:this.s}),this.publier())}ouvrir(e){this.S.bocaux=this.S.bocaux.filter(t=>t!==e),this.diffuser({t:"ouvre",x:e.x,z:e.z,son:e.son,a:e.a,q:e.q}),this.bruit(e.x,e.z,40),this.publier()}ouvrirLeMien(e){let t=this.S.bocaux.find(i=>i.q===e.id);t&&this.ouvrir(t)}faux(e){if(e!==this.traitre||e.mort||this.s<(e.faux||0))return;e.faux=this.s+6;let t=this.vivants().filter(r=>r!==e),i=t[Math.floor(Math.random()*t.length)];i&&(this.diffuser({t:"cri",id:i.id,de:[+e.x.toFixed(1),+e.z.toFixed(1)]}),this.bruit(e.x,e.z,34))}tic(e){this.s+=e;let t=this.s,i=this.S,r=this.humains(),s=this.vivants(),a=s.filter(f=>f!==this.traitre);for(let f of s)f.bouge===2?this.bruit(f.x,f.z,10,f):f.bouge===1&&this.bruit(f.x,f.z,3,f),f.parle&&this.bruit(f.x,f.z,8,f);let o=s.filter(f=>f.tient==="e"&&Wt(f,this.p.etabli)<G0),c=o.map(f=>i.objets.find(v=>v.q===f.id&&v.t==="billet")).find(Boolean),l=Qs(i.etabli);if(o.length&&(c||l)){if(this.trav.e+=e/(c?4:5)*(1+.6*(o.length-1)+.3*this.joueurs.filter(f=>f.bot&&f.suit&&Wt(f,this.p.etabli)<7).length),t>this.proch.coup){this.proch.coup=t+.62,this.diffuser({t:"coup"});for(let f of o)this.bruit(this.p.etabli.x,this.p.etabli.z,18,f)}if(this.trav.e>=1){if(this.trav.e=0,c){let f=this.joueurs.find(y=>y.id===c.de),v=this.joueurs.find(y=>y.id===c.q);i.objets=i.objets.filter(y=>y!==c),v.porte=null,f&&(f.mort=!1,f.troue=!1,f.grace=t+8,this.diffuser({t:"ranime",id:f.id,par:v.id}))}else i.etabli=i.etabli.filter(f=>!Zi[l].includes(f)),i.objets.push({i:this.n++,t:l,x:o[0].x,z:o[0].z,q:o[0].id}),o[0].porte=l,this.diffuser({t:"geste",id:o[0].id,g:"assemble",o:l});o.forEach(f=>{f.tient=null}),this.publier()}}else this.trav.e=Math.max(0,this.trav.e-e*.25);for(let f of s){if(f.tient!=="r"){f.souffle=0;continue}let v=this.p.reperes.find(y=>y.cle===f.lieu);if(!v||i.reveils.includes(v.cle)||Wt(f,v)>v.r+4){f.tient=null;continue}if(f.souffle=(f.souffle||0)+e/2,f.souffle>=1){f.tient=null,f.souffle=0,i.reveils.push(v.cle);let y=i.objets.filter(b=>!b.q&&b.t!=="billet"&&!b.vu).sort((b,E)=>Wt(b,v)-Wt(E,v))[0];y&&(y.vu=!0),this.diffuser({t:"reveil",id:f.id,cle:v.cle,i:y?.i??null}),this.publier()}}let u=s.filter(f=>f.tient==="m"&&Wt(f,this.p.centre)<od),h=this.joueurs.filter(f=>f.bot&&f.suit&&Wt(f,this.p.centre)<od+3),d=Math.max(1,s.length-(this.traitre?1:0)),p=u.length>=d&&u.length+h.length>=Math.min(2,s.length+this.joueurs.filter(f=>f.bot).length);if(u.length&&p){if(this.trav.m+=e/6,t>this.proch.coup&&(this.proch.coup=t+.8,this.diffuser({t:"coup",m:1}),this.bruit(0,0,30)),this.trav.m>=1)return this.finir({})}else this.trav.m=Math.max(0,this.trav.m-e*.3);let m=[Math.round(this.trav.e*40)/40,Math.round(this.trav.m*40)/40,u.length+h.length,Math.max(d,Math.min(2,s.length+this.joueurs.filter(f=>f.bot).length))],x=m.join();x!==this.envoi.t&&(this.envoi.t=x,this.diffuser({t:"travail",v:m})),i.bulles.forEach((f,v)=>{if(!f.la){if(t>f.t){let[_,T]=Xs(this.p,1,Math.floor(Math.random()*1e9),8,109)[0];Object.assign(f,{x:_,z:T,la:!0}),this.publier()}return}let y=s.find(_=>Wt(_,f)<1.3);if(!y)return;f.la=!1,f.t=t+40;let b=["oreilles","bocal","silence","eclaircie"][Math.floor(Math.random()*4)];b==="bocal"&&(y.bocaux=(y.bocaux??1)+1),y.troue&&Math.random()<.6&&(b="souffle"),b==="souffle"&&(y.troue=!1),b==="silence"&&(y.silence=t+15);let E=this.joueurs.filter(_=>_!==y&&!_.mort&&!_.parti&&!_.bernard),A=E[Math.floor(Math.random()*E.length)];this.diffuser({t:"bulle",id:y.id,e:b,a:A?.id,b:y.bocaux??1}),this.publier()});for(let f of[...i.bocaux])t>f.depuis+1.5&&s.some(v=>v.id!==f.q&&Wt(v,f)<3)&&this.ouvrir(f);if(this.opts.variante==="oreilles"&&t>this.proch.oreilles){this.proch.oreilles=t+Ji(50,75);let f=this.joueurs.filter(y=>!y.mort&&!y.parti&&!y.bernard),v=1+Math.floor(Math.random()*(f.length-1));f.length>1&&this.diffuser({t:"oreilles",a:Object.fromEntries(f.map((y,b)=>[y.id,f[(b+v)%f.length].id]))})}if(this.voix.length&&t>this.proch.voleur&&s.length){this.proch.voleur=t+Ji(35,60);let f=this.voix[Math.floor(Math.random()*this.voix.length)],v=s[Math.floor(Math.random()*s.length)],y=Math.random()*6.28,b=Ji(12,20);this.diffuser({t:"echo",x:+(v.x+Math.cos(y)*b).toFixed(1),z:+(v.z+Math.sin(y)*b).toFixed(1),s:f.s})}let g=this.joueurs.find(f=>f.bernard);if(g){if(s.some(f=>Wt(f,g)<15)){let[f,v]=Xs(this.p,1,Math.floor(Math.random()*1e9),10)[0];s.every(y=>Math.hypot(y.x-f,y.z-v)>18)&&Object.assign(g,{x:f,z:v,tx:f,tz:v})}t>this.proch.bernard&&(this.proch.bernard=t+Ji(26,46),this.diffuser({t:"cri",id:g.id,de:[+g.x.toFixed(1),+g.z.toFixed(1)]}))}if(this.c&&this.rode(e,a),r.length&&!this.humains().some(f=>!f.mort&&f!==this.traitre))return this.finir({perdu:!0})}rode(e,t){let i=this.c,r=this.s;if(i.dort>0){i.dort-=e;return}if(i.e===0&&(!i.but||Math.hypot(i.but.x-i.x,i.but.z-i.z)<1.5||r>i.t)){let a=t[Math.floor(Math.random()*t.length)],o=this.p.reperes[Math.floor(Math.random()*this.p.reperes.length)],c=a&&Math.random()<.25?{x:a.x+Ji(-26,26),z:a.z+Ji(-26,26)}:o;i.but={x:c.x,z:c.z};let l=Math.hypot(i.but.x,i.but.z);l>111&&(i.but.x*=111/l,i.but.z*=111/l),i.t=r+40}if(i.e===1&&(Math.hypot(i.but.x-i.x,i.but.z-i.z)<.7||r>i.t)&&(i.e=2,i.t=r+4),i.e===2&&(r>i.t?(i.e=0,i.but=null):i.cap+=Math.sin(r*1.7)*e*1.6),i.e<2&&i.but){let a=i.e===1?2.7:1.2,o=i.but.x-i.x,c=i.but.z-i.z,l=Math.hypot(o,c)||1,u=o/l,h=c/l;for(let m of this.p.obstacles){let x=i.x-m.x,g=i.z-m.z,f=Math.hypot(x,g)||1,v=m.r+.6;if(f<v+.5&&u*x+h*g<0){let y=i.contourne===m?i.sens:i.sens=-g*u+x*h>=0?1:-1;i.contourne=m,u=-g/f*y+x/f*.15,h=x/f*y+g/f*.15,Math.hypot(i.but.x-m.x,i.but.z-m.z)<v+.3&&(i.but.x=i.x,i.but.z=i.z)}}i.x+=u*a*e,i.z+=h*a*e;for(let m of this.p.obstacles){let x=i.x-m.x,g=i.z-m.z,f=Math.hypot(x,g)||1,v=m.r+.5;f<v&&(i.x=m.x+x/f*v,i.z=m.z+g/f*v)}let p=(Math.atan2(-u,-h)-i.cap)%6.2832;p>Math.PI&&(p-=6.2832),p<-Math.PI&&(p+=6.2832),i.cap+=p*Math.min(1,e*5)}let s=t.find(a=>Wt(a,i)<1.25&&(a.grace||0)<r&&(a.silence||0)<r&&(r-(a.bruyant??-9)<.6||i.e===1&&r-(a.bt??-99)<14&&Math.hypot(a.x-a.bx,a.z-a.bz)<1.5||a.bouge===3&&Wt(a,i)<.9));s&&(s.y||0)>.45?i.e!==2&&(i.e=2,i.but=null,i.t=r+4):s&&(i.e=2,i.but=null,i.t=r+4,s.troue?this.tuer(s):(s.troue=!0,s.grace=r+12,i.dort=9,this.diffuser({t:"troue",id:s.id})))}};var G=n=>document.querySelector(n),Kn=n=>[...document.querySelectorAll(n)],ji=new URLSearchParams(location.search),Ii=["#e4472f","#2e6fd0","#f0b429","#2c9a68","#9450b8","#ee7fa8"],eg={brouillard:13,puree:6,noir:6},xd=3.2,bd=6,Mt={lire(n,e){try{return localStorage.getItem("tesou_"+n)??e}catch{return e}},ecrire(n,e){try{localStorage.setItem("tesou_"+n,e)}catch{}}},at=n=>String(n).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),Zr=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`,Lt=matchMedia("(pointer: coarse)").matches,na=ji.get("decor")||Mt.lire("decor",Lt?"papier":"blender"),mn=na==="papier"?ad:au;document.body.classList.toggle("tactile",Lt);document.body.dataset.decor=na;var qt,It=!1,Jn="",Ze="",Fn=null,es=new Map,ot=[],He={mode:"machine",monde:"foire",vue:"brouillard",controleur:!0,variante:"aucune",voleur:!1,traitre:!1,merle:!1,aide:!1},W=null,ra={},ea=null,k={x:0,z:0,cap:0,tang:0,course:!1,discret:!1,bouge:!1,mort:!1,traitre:!1,porte:null,bocaux:1,y:0,vy:0},hu=-9e9,W0=0,vo=+Mt.lire("sens",1),tg="tesou-v5-";function ng(n){let e=ji.get("serveur"),t=e?{host:e.split(":")[0],port:+e.split(":")[1],path:"/",secure:!1}:{};return n?new ro(n,t):new ro(t)}var ig=n=>new Promise((e,t)=>{n.once("open",e),n.once("error",t)});function Sd(n){for(let e of es.values())e.open&&e.send(n)}function En(n){Sd(n),mu(n)}function xn(n){It?sg(Ze,n):Fn?.open&&Fn.send(n)}async function LM(){for(let n=0;n<4;n++){Jn=Array.from({length:4},()=>"ABCDEFGHJKLMNPRSTUVWXYZ"[Math.floor(Math.random()*23)]).join(""),qt=ng(tg+Jn);try{Ze=await ig(qt);break}catch(e){if(qt.destroy(),e.type!=="unavailable-id"||n===3)throw e}}It=!0,rg(),qt.on("connection",n=>{let e=()=>{if(!es.delete(n.peer))return;let t=ot.find(i=>i.id===n.peer);if(ot=ot.filter(i=>i.id!==n.peer),delete ra[n.peer],W){let i=W.joueurs.find(r=>r.id===n.peer);i&&(En({t:"parti",id:n.peer}),W?.regles?.parti(i))}else t&&En({t:"avis",x:`${t.nom} est parti`});Pi()};n.vu=performance.now()+15e3,n.fin=e,n.on("data",t=>{n.vu=performance.now(),sg(n.peer,t)}),n.on("close",e),n.on("error",e),n.on("open",()=>{ot.length>=bd?(n.send({t:"plein"}),setTimeout(()=>n.close(),300)):es.set(n.peer,n)})}),Md(Ze,Nd()),Pi()}async function DM(n){Jn=n.toUpperCase(),qt=ng(),Ze=await ig(qt),It=!1,rg(),await new Promise((e,t)=>{Fn=qt.connect(tg+Jn,{reliable:!0});let i=setTimeout(()=>t(new Error("delai")),25e3);Fn.on("open",()=>{clearTimeout(i),Fn.send({t:"salut",nom:Nd()}),e()}),Fn.on("data",mu),Fn.on("close",()=>{Fn&&(Fd(),is("L'h\xF4te est parti, la partie s'arr\xEAte."))}),qt.on("error",r=>{clearTimeout(i),t(r)})})}function rg(){qt.on("call",n=>{n.answer(),n.on("stream",e=>FM(n.peer,e)),n.on("close",()=>Ed(n.peer))}),qt.on("disconnected",()=>{qt.destroyed||setTimeout(()=>{try{qt.reconnect()}catch{}},1500)}),qt.on("error",n=>console.warn("r\xE9seau",n.type))}var ta=(n,e)=>Array.from({length:6},(t,i)=>i).find(t=>!e.some(i=>i[n]===t));function Md(n,e){ot.some(t=>t.id===n)||ot.push({id:n,nom:String(e).slice(0,14)||"Anonyme",c:ta("c",ot),i:ta("i",ot),pret:!1,micro:!1,tel:!1})}function Pi(){En({t:"salon",salon:ot,opts:He,enJeu:W&&!W.finie?{s:(performance.now()-W.debut)/1e3,n:W.joueurs.length}:null})}function sg(n,e){let t=ot.find(s=>s.id===n);if(e.t==="salut"&&(Md(n,e.nom),En({t:"avis",x:`${ot.at(-1).nom} est arriv\xE9`}),Pi()),e.t==="pong"){ra[n]=Math.max(1,Math.round(performance.now()-e.n));return}if(e.t==="instr"&&t){let s=ot.find(a=>a.i===e.i);s&&s!==t&&(s.i=t.i),t.i=e.i,Pi()}if(e.t==="etatJ"&&t){for(let s of["pret","micro","tel"])s in e&&(t[s]=!!e[s]);Pi()}if(!W||W.finie)return;let i=W.joueurs.find(s=>s.id===n);if(!i)return;e.t==="p"&&n!==Ze&&Object.assign(i,{tx:+e.x,tz:+e.z,tcap:+e.c,bouge:e.b,parle:!!e.v,y:+e.y||0}),e.t==="bond"&&W.regles.bond(i);let r=W.regles;if(e.t==="agir"&&r.agir(i,!!e.d),e.t==="faux"&&r.faux(i),e.t==="ouvrir"&&r.ouvrirLeMien(i),e.t==="bocal"&&r.bocal(i,typeof e.s=="string"&&e.s.length<8e4?e.s:null),e.t==="voix"&&He.voleur&&typeof e.s=="string"&&e.s.length<6e4&&(r.voix.push({id:n,s:e.s}),r.voix.length>18&&r.voix.shift()),e.t==="mot"&&En({t:"mot",id:n,k:e.k|0,l:e.l}),e.t==="cri"){En({t:"cri",id:n});let s=performance.now();if(i.mort)return;r.cri(i,pu(du(W)).find(o=>o.includes(i))?.length??1);let a=W.joueurs.filter(o=>o.bot&&!o.suit&&s-(o.rep||-9e9)>3e3).sort((o,c)=>Math.hypot(o.x-i.x,o.z-i.z)-Math.hypot(c.x-i.x,c.z-i.z))[0];if(a&&(a.rep=s,setTimeout(()=>W&&!a.suit&&En({t:"cri",id:a.id}),1100+Math.random()*900)),He.merle&&Math.random()<.4){let o=Math.random()*6.28,c=14+Math.random()*14;setTimeout(()=>W&&En({t:"merle",i:i.i,x:i.x+Math.cos(o)*c,z:i.z+Math.sin(o)*c}),2200+Math.random()*2500)}}}function ag(){let n=ot.map(t=>({...t}));n.length===1&&["Gis\xE8le","Momo","P\xE9pito"].forEach((t,i)=>n.push({id:"bot"+i,nom:t,c:ta("c",n),i:ta("i",n),bot:!0}));let e={...He};e.variante==="hasard"&&(e.variante=["aucune","oreilles","bernard","retard"][Math.floor(Math.random()*4)]),e.variante==="bernard"&&(n.length>=bd?e.variante="retard":n.splice(1+Math.floor(Math.random()*n.length),0,{id:"b"+Math.random().toString(36).slice(2,9),nom:"Bernard",c:ta("c",n),i:ta("i",n),bernard:!0})),ot.forEach(t=>{t.pret=!1}),En({t:"go",graine:+ji.get("graine")||Math.floor(Math.random()*1e9),joueurs:n,opts:e,variante:He.variante})}var UM=0;function NM(){if(!W||W.finie)return;if(!It){xn({t:"p",x:+k.x.toFixed(2),z:+k.z.toFixed(2),c:+k.cap.toFixed(2),b:cg(),v:_d(),y:+k.y.toFixed(2)});return}let n=W,e=n.regles,t=n.joueurs.filter(o=>!o.parti),i=du(n),r=(performance.now()-n.debut)/1e3,s=n.joueurs.find(o=>o.id===Ze);if(s.parle=_d(),e.tic(Math.min(.25,(performance.now()-(n.avant??performance.now()-80))/1e3)),n.avant=performance.now(),W!==n)return;let a=e.c;Sd({t:"etat",e:t.map(o=>[n.joueurs.indexOf(o),+o.x.toFixed(2),+o.z.toFixed(2),+o.cap.toFixed(2),o.bouge|0,+(o.y||0).toFixed(2)]),c:a&&[+a.x.toFixed(2),+a.z.toFixed(2),+a.cap.toFixed(2),a.dort>0?3:a.e]}),a&&(n.ctl.but=[a.x,a.z,a.cap,a.dort>0?3:a.e]),++UM%5===0&&(t.forEach(o=>!o.bernard&&n.traces[n.joueurs.indexOf(o)].push([+r.toFixed(1),+o.x.toFixed(1),+o.z.toFixed(1)])),a&&n.traceC.push([+r.toFixed(1),+a.x.toFixed(1),+a.z.toFixed(1)]));for(let o of i)if(o.bot&&!o.suit){let c=i.find(l=>(!l.bot||l.suit)&&Math.hypot(l.x-o.x,l.z-o.z)<xd);c?o.suit=c.id:performance.now()>(o.pro||=performance.now()+15e3+n.joueurs.indexOf(o)*16e3)&&(o.pro=performance.now()+5e4+Math.random()*15e3,o.rep=performance.now(),En({t:"cri",id:o.id}))}for(let o=0;o<i.length;o++)for(let c=o+1;c<i.length;c++){let l=i[o],u=i[c],h=Math.hypot(l.x-u.x,l.z-u.z),d=l.id+"|"+u.id;if(h<xd&&!n.contacts.has(d)){n.contacts.add(d);for(let p of[l,u])p.trouveA??=r;En({t:"contact",a:l.id,b:u.id})}if(!n.contacts.has(d)){let p=n.rates[d]||={d:1e9};h<p.d&&h<9?(p.d=h,p.s=r):h>p.d+8&&p.s!==void 0&&(n.rateListe.push({a:l.nom,b:u.nom,d:+p.d.toFixed(1),s:p.s}),n.rates[d]={d:1e9})}}He.mode!=="machine"&&i.length>1&&r>2&&pu(i).length===1&&og({})}var du=n=>n.joueurs.filter(e=>!e.parti&&!e.mort&&!e.bernard);function og({perdu:n=!1}){let e=W,t=(performance.now()-e.debut)/1e3;En({t:"gagne",perdu:n,s:t,traces:e.traces,traceC:e.traceC,rates:e.rateListe.sort((i,r)=>i.d-r.d).slice(0,3),cris:e.joueurs.map(i=>i.cris||0),trouve:e.joueurs.map(i=>i.trouveA??null),rapport:e.joueurs.map(i=>i.rapport||0),morts:e.joueurs.map(i=>i.morts||0),traitre:e.regles.traitre?.id??null}),Pi()}var cg=()=>k.bouge?k.discret?3:k.course?2:1:0,_d=()=>!!gn&&!hi&&(fu?.()??0)>.06;function pu(n){let e=[],t=new Set;for(let i of n){if(t.has(i))continue;let r=[i],s=[i];for(t.add(i);s.length;){let a=s.pop();for(let o of n)!t.has(o)&&Math.hypot(o.x-a.x,o.z-a.z)<xd&&(t.add(o),r.push(o),s.push(o))}e.push(r)}return e}setInterval(NM,80);setInterval(()=>{if(!It){Fn?.open&&Fn.send({t:"vie"});return}for(let n of[...es.values()])performance.now()-n.vu>12e3&&(n.close(),n.fin());es.size&&(Sd({t:"ping",n:performance.now()}),En({t:"pings",p:ra}))},2e3);addEventListener("pagehide",()=>qt?.destroy());var OM=[null,()=>"Je ne bouge plus, viens !",()=>"J'arrive vers toi",()=>"Continue de m'appeler",()=>"Attention, il est l\xE0 !"];function lg(){let n=k.mort&&W.S?.objets.find(r=>r.t==="billet"&&r.de===Ze),e=n?n.x:k.x,t=n?n.z:k.z,i=Kl(W.p,e,t);return i?i.cle:ho(W.p,e,t)?"*allee":"*herbe"}var ug=()=>Zl[W.monde].allee,hg=()=>Zl[W.monde].herbe,q0=n=>n==="*allee"?`Je suis sur ${ug()}`:n==="*herbe"?`Je suis dans ${hg()}`:`Je suis pr\xE8s ${W.p.reperes.find(e=>e.cle===n)?.le??"de quelque chose"}`,go=null;function mu(n){if(go&&!["go","ping","pings","salon","avis"].includes(n.t)&&!W?.regles){go.push(n);return}if(n.t==="ping"){Fn?.send({t:"pong",n:n.n});return}if(n.t==="pings"){ra=n.p,Eg();return}if(n.t==="plein"){Fn=null,Fd(),is("Ce salon est complet (6 joueurs).");return}if(n.t==="avis"&&(W?ui(at(n.x)):(ot.length>1||It)&&is(n.x)),n.t==="salon"&&(ot=n.salon,He=n.opts,ea=n.enJeu,!W&&!G("#fin.actif")&&sa("salon"),Od(),pg()),n.t==="go"){go=[n],zM(n).catch(t=>console.error(t)).finally(()=>{let t=go;go=null,t?.slice(1).forEach(mu)});return}if(!W)return;let e=W.joueurs.find(t=>t.id===n.id);if(n.t==="etat")for(let[t,i,r,s,a,o]of n.e){let c=W.joueurs[t];c&&c.id!==Ze&&Object.assign(c,{tx:i,tz:r,tcap:s,bouge:a,y:o}),n.c&&W.ctl&&(W.ctl.but=n.c)}if(n.t==="cri"&&e&&(n.de||(e.cris=(e.cris||0)+1),HM(e,n.de)),VM(n,e),n.t==="mot"&&e){let t=n.k===0?e.mort?q0(n.l).replace(/^Je suis/,"Mon billet est"):q0(n.l)+(e.porte?` avec ${Pt[e.porte]??"un objet"}`:""):OM[n.k]?.();t&&(ui(`${Ri(e)}<b>${at(e.nom)}</b> ${at(t)}`),e.mot=t,e.motA=performance.now(),Qr())}if(n.t==="merle"){let t=W.joueurs.find(r=>r.i===n.i);t&&t.id!==Ze&&Cr("cri",`<img src="${An["inst"+n.i]}" alt="">`,`${t.nom} t'appelle`);let i=new Xn(n.x,4,n.z,{ref:5,pente:.8});Gl(),i.jouer($n[n.i].cle,{vitesse:1.16}),setTimeout(()=>i.couper(),4e3)}if(n.t==="contact"){let t=W.joueurs.find(s=>s.id===n.a),i=W.joueurs.find(s=>s.id===n.b),r=t?.id===Ze?i:i.id===Ze?t:null;if(!t||!i)return;for(let s of[t,i])s.corps&&(s.corps.userData.salut=2.2);r&&(r.trouve=!0,Qt("retrouve",.4),Ar(`${r.nom}, te voil\xE0 !`,He.mode==="machine"?"":W.joueurs.length>2?"Restez ensemble et cherchez les autres":"")),ui(`${Ri(t)}${Ri(i)}<b>${at(t.nom)}</b> et <b>${at(i.nom)}</b> se sont trouv\xE9s`),Qr()}n.t==="parti"&&e&&(e.parti=!0,ui(`<b>${at(e.nom)}</b> a quitt\xE9 la partie`),e.corps&&ft.remove(e.corps),e.src?.couper(),Qr()),n.t==="gagne"&&!W.banquet&&(n.perdu?Cg(n):KM(n))}var gn=null,fu=null,fi=null,hi=!1,X0=0,Kr=new Map,ts=new Map;async function fg(){if(gn)gn.getTracks().forEach(n=>n.stop()),gn=fu=null,fi?.couper(),fi=null,Kr.forEach(n=>n.close()),Kr.clear();else try{Ad("play-and-record"),gn=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}}),hi=!1;{let n=Hl().createMediaStreamSource(gn);fu=ql(n),fi=Nf(n)}pg()}catch{is("Le navigateur refuse l'acc\xE8s au micro. Le jeu marche sans.")}xn({t:"etatJ",micro:!!gn}),Td()}function dg(){if(!gn)return fg();hi=!hi,gn.getAudioTracks().forEach(n=>{n.enabled=!hi}),xn({t:"etatJ",micro:!hi}),Td()}function Td(){for(let n of Kn(".micro"))n.setAttribute("aria-pressed",!!gn&&!hi),n.querySelector("span").textContent=gn?hi?"Micro coup\xE9":"Micro ouvert":n.id==="microJeu"?"Activer le micro":"Activer mon micro"}function pg(){for(let[n,e]of Kr)ot.some(t=>t.id===n)||(e.close(),Kr.delete(n));if(gn&&qt){for(let n of ot)if(n.id!==Ze&&!Kr.has(n.id)){let e=qt.call(n.id,gn);e&&Kr.set(n.id,e)}}}function FM(n,e){Ed(n);let t=new Audio;t.srcObject=e,t.muted=!0,t.play().catch(()=>{});let i=new Xn(k.x,1.6,k.z,{ref:2,pente:1.9,gain:1.5,rev:.5}),r=Hl().createMediaStreamSource(e);r.connect(i.entree),ts.set(n,{s:i,n:r,el:t,niv:ql(r)})}function Ed(n){let e=ts.get(n);e&&(e.n.disconnect(),e.s.couper(),e.el.srcObject=null,ts.delete(n))}function Ad(n){try{navigator.audioSession&&(navigator.audioSession.type=n)}catch{}}var Bn=null,jr=new Map,mg=!1;function BM(n){let e=n==="abysse",t={manege:"poulpe",roue:"phare",fontaine:"source",lampe:"meduse",tente:"rocher",stand:"corail",arbre:"algues",caisses:"amphores",ballot:"ancre",fleurs:"etoiles"},i=o=>e?t[o]??o:o,r=(o,c,l,u,h,d=.1)=>({type:i(o),x:c,z:l,r:u,rot:h,teinte:d}),s=[{cle:"enseigne",x:0,z:-3.4,r:1.2,rot:0},{cle:i("manege"),x:-13,z:-13,r:5.2,rot:.5},{cle:i("roue"),x:12.5,z:-17,r:2.9,rot:-.35},{cle:i("fontaine"),x:1,z:22,r:2.6,rot:0}],a=[r("lampe",-6.6,-1.2,.25,2.8),r("lampe",6.6,-1.2,.25,.3),r("tente",-10.5,-4,2.75,.9,.5),r("stand",10,-3.6,1.9,-.6,.5),r("arbre",-16,-2,.5,1,.1),r("arbre",16.5,-7,.5,2,.1),r("arbre",5.8,-9.5,.5,2,.9),r("arbre",-6,-10,.5,2,.45),r("caisses",5.2,-2.9,.95,.5),r("ballot",-5.2,-3,1,.4),r("fleurs",-3.4,-2.6,.01,0),r("fleurs",3.6,-2.4,.01,2),r("lampe",2.5,-13,.25,0)];return{monde:n,reperes:s,decors:a,allees:[[s[0],s[3]],[s[0],s[1]],[s[0],s[2]]],centre:s[0],etang:{x:0,z:99,r:1},obstacles:[]}}async function Cd(){if(W||!mg)return;let n=He.monde;Bn?.monde0!==n&&(mn.charger&&await mn.charger(n),!(W||He.monde!==n)&&(gg(),Bn=mn.construire(BM(n),{cloture:!1}),Bn.monde0=n,ft.add(Bn.monde),be.uVue.value=27,document.body.classList.remove("noir"),document.body.dataset.monde=n,wd(),gu()))}function gg(){Bn&&(ft.remove(Bn.monde),Bn.liberer(),Bn=null,jr.forEach(n=>ft.remove(n)),jr.clear(),Je.clearViewOffset())}function wd(){if(!Bn)return;let n=G("#salon.actif")?ot:[];for(let[e,t]of jr)n.some(i=>i.id===e&&i.c===t.c)||(ft.remove(t),jr.delete(e));n.forEach((e,t)=>{let i=jr.get(e.id);i||(i=mn.bonhomme(Ii[e.c],e.nom,e.i,He.monde==="abysse"),i.c=e.c,i.userData.salut=1.6,i.userData.etiq.scale.multiplyScalar(.8),i.userData.etiq.position.y=2.72,jr.set(e.id,i),ft.add(i)),i.i!==void 0&&i.i!==e.i&&(i.userData.cri=.9),i.i=e.i,i.userData.instrument(e.i),e.pret&&!i.pret&&(i.userData.salut=1.6),i.pret=e.pret;let r=n.length;i.position.set((t-(r-1)/2)*1.5,0,-.6+Math.abs(t-(r-1)/2)*.12),i.rotation.y=Math.PI+(t-(r-1)/2)*.1})}function gu(){if(!Bn)return;let n=innerWidth,e=innerHeight,t=G("#salon.actif"),i=G(t?"#salon .panneau":"#accueil .billet").getBoundingClientRect(),s=!t&&i.right<n*.62?{x:i.right,y:0,w:n-i.right,h:e}:{x:0,y:t?64:0,w:n,h:Math.max(140,i.top-(t?64:0))},a=Math.max(3,ot.length),o=t?{w:Math.max(a*1.55+.6,5),h:3.3,y:1.45,z:-.6}:{w:9.4,h:6.2,y:3.3,z:-3.4},c=Math.tan(Je.fov*Math.PI/360),l=Math.max(o.h/(2*c*s.h/e),o.w/(2*c*(n/e)*s.w/n));Je.position.set(0,t?1.7:2.1,o.z+l),Je.rotation.set(Math.atan2(o.y-Je.position.y,l),0,0),Je.setViewOffset(n,e,n/2-(s.x+s.w/2),e/2-(s.y+s.h/2),n,e),Bn.base={x:0,y:Je.position.y}}var Zn=null;async function zM(n){G("#regles").open&&G("#regles").close();let e=n.opts.monde;mn.charger&&await mn.charger(e),Rd(),gg(),He={...n.opts,variante:n.variante};let t=S0(n.graine,e),i=Xs(t,n.joueurs.length),r=mn.construire(t);ft.add(r.monde),Uf(e),document.body.dataset.monde=e;let s=n.joueurs.map((o,c)=>({...o,x:i[c][0],z:i[c][1],tx:i[c][0],tz:i[c][1],cap:0,tcap:0,bouge:0,bocaux:1}));W={p:t,w:r,joueurs:s,monde:e,variante:n.opts.variante,debut:performance.now(),contacts:new Set,traces:s.map(()=>[]),traceC:[],rates:{},rateListe:[],fonds:[],S:null,objets:new Map,bulles:[],trav:[0,0,0,0],ctl:null,oreilles:null,effet:null,petits:new Set};for(let o of s)o.id!==Ze&&(o.bernard||(o.corps=mn.bonhomme(Ii[o.c],o.nom,o.i,e==="abysse"),ft.add(o.corps),o.pieds=new Xn(o.x,.1,o.z,{ref:1.2,pente:2,gain:.45,rev:.3})),o.src=new Xn(o.x,1.4,o.z,{ref:5,pente:.8}));let a=s.find(o=>o.id===Ze);Object.assign(k,{x:a.x,z:a.z,cap:_r(n.graine+s.indexOf(a))()*6.28,tang:0,mort:!1,traitre:!1,discret:!1,porte:null,bocaux:1,y:0,vy:0});for(let o of t.reperes)if(o.son){let c=new Xn(o.x,o.y,o.z,{ref:3,pente:.9,gain:o.son.gain,portee:o.son.portee});o.son.boucle?c.jouer(o.cle,{boucle:!0}):c.proch=4+Math.random()*o.son.toutes[0],W.fonds.push({s:c,o})}if(He.controleur){let o=W.ctl={g:mn.controleur(e),but:null,x:999,z:999,cap:0,pas:0,s:new Xn(999,1.5,999,{ref:3.5,pente:1.3,rev:.7})};o.g.visible=!1,ft.add(o.g)}Zn=mn.main(Ii[a.c],a.i),Je.add(Zn),Je.clearViewOffset(),be.uVue.value=eg[He.vue],document.body.classList.toggle("noir",He.vue==="noir"),document.body.classList.remove("fantome","traitre","discret"),G("#maVignette").src=An["inst"+a.i],ia=!1,sa("jeu"),G("#journal").innerHTML="",G("#effet").hidden=!0,G("#clic").hidden=Lt,G("#machine").hidden=He.mode!=="machine",hu=-9e9,It&&(W.regles=new lu({p:t,joueurs:s,opts:{...He,variante:n.opts.variante},diffuser:En,prive:(o,c)=>o===Ze?mu(c):es.get(o)?.send(c),finir:og})),W.orch=Of();for(let o of s)o.bernard||(o.mus=W.orch.partie(o.i,o.id===Ze?null:o.src));G("#souvenir").classList.remove("la"),(ji.has("conte")||!ji.has("test")&&!Mt.lire("conte5_"+e,""))&&setTimeout(()=>W?.w===r&&!W.banquet&&JM(),60),i1(),Ar(He.mode==="machine"?"R\xE9parez la Souffleuse":"Retrouvez-vous tous",He.mode==="machine"?"Elle chassera la fum\xE9e. Ses pi\xE8ces sont perdues dedans.":"Appelle, \xE9coute la r\xE9ponse, marche vers le son"),He.controleur&&setTimeout(()=>W?.w===r&&!k.mort&&Ar("Le Contr\xF4leur est r\xE9veill\xE9","La fum\xE9e l'a rendu aveugle : il marche vers le bruit. Ne bouge plus, ou grimpe sur quelque chose."),59e3),document.body.classList.remove("troue")}function Rd(){W&&(ft.remove(W.w.monde),W.w.liberer(),Zn&&Je.remove(Zn),Zn=null,oo(+Mt.lire("amb4",0)),W.joueurs.forEach(n=>{n.corps&&ft.remove(n.corps),n.parti||n.src?.couper(),n.pieds?.couper()}),W.fonds.forEach(n=>n.s.couper()),W.objets.forEach(n=>ft.remove(n)),W.bulles.forEach(n=>n&&ft.remove(n)),W.ctl&&(ft.remove(W.ctl.g),W.ctl.s.couper()),W.petits.forEach(n=>n.couper()),W.orch?.couper(),W.banquet&&(ft.remove(W.banquet.table),W.banquet.chaise&&ft.remove(W.banquet.chaise)),document.body.classList.remove("fantome","traitre","discret"),W=null,document.body.classList.remove("conte"))}var kM=n=>n<8?"tout pr\xE8s":n<20?"proche":n<40?"assez loin":"loin";function On(n,e,t,i={},r=1.2){let s=W,a=new Xn(e,r,t,{ref:4,pente:.9,...i});s.petits.add(a);let o=a.jouer(n,{v:i.v??1,vitesse:i.vitesse??1});setTimeout(()=>{s.petits.delete(a)&&a.couper()},o.buffer.duration/(i.vitesse??1)*1e3+600)}function HM(n,e){let t=W,i=e?e[0]:n.x,r=e?e[1]:n.z;t.variante==="retard"&&n.id!==Ze?setTimeout(()=>W===t&&$0(n,i,r,!0),8e3):$0(n,i,r,!!e)}function $0(n,e,t,i){let r=$n[n.i].cle,s=vg(),a=Math.hypot(e-s.x,t-s.z),o=n.id===Ze;if(n.mort&&!o&&!k.mort&&a>12)return;Gl(),n.criA=performance.now(),n.mot=null;let c=n.mort?.3:1;o?Qt(r,.28*c):(i?On(r,e,t,{ref:5,pente:.8,v:c}):n.src.jouer(r,{v:c}),n.corps&&!i&&(n.corps.userData.cri=1),n.criD=kM(a)),o||Cr("cri",`<img src="${An["inst"+n.i]}" alt="">`,`${n.nom} t'appelle`);let l=G(`[data-ami="${CSS.escape(n.id)}"]`);l&&(l.classList.remove("crie"),l.offsetWidth,l.classList.add("crie")),Qr()}function vu(){if(!W||W.banquet||performance.now()-hu<1500)return;hu=performance.now(),xn({t:"cri"});let n=G("#cri");n.classList.remove("charge"),n.offsetWidth,n.classList.add("charge")}function vg(){let n=W.oreilles;if(n){if(performance.now()<n.fin){let e=W.joueurs.find(t=>t.id===n.id);if(e&&!e.parti)return e}W.oreilles=null}return k}function Er(n,e,t){W.effet={titre:n,texte:e,fin:performance.now()+t*1e3},xg()}function xg(){let n=W?.effet,e=n?Math.ceil((n.fin-performance.now())/1e3):0;G("#effet").hidden=e<=0,e>0&&(G("#effet").innerHTML=`<b>${at(n.titre)}</b><span>${at(n.texte)}</span><i>${e}</i>`)}var ud=n=>n.id===Ze?"Tu as":`<b>${at(n.nom)}</b> a`;function VM(n,e){let t=W,i=n.id===Ze,r=t.p.etabli;if(n.t==="objets"&&GM(n.S),n.t==="travail"&&(t.trav=n.v),n.t==="role"&&(k.traitre=!0,document.body.classList.add("traitre"),setTimeout(()=>W===t&&Ar("Tu es le tra\xEEtre","Le Contr\xF4leur te laisse tranquille. Fais composter tous les autres."),4200)),n.t==="geste"&&e&&(n.g==="prendre"?i?Qt("prendre",.3):On("prendre",e.x,e.z,{v:.7}):n.g==="inserer"?(On("installe",0,0,{ref:8}),ui(`${Ri(e)}<span>${ud(e)} install\xE9 ${at(Pt[n.o])}</span>`)):(On(n.g==="assemble"?"ranime":"poser",r.x,r.z,{ref:5}),ui(`${Ri(e)}<span>${ud(e)} ${n.g==="assemble"?"assembl\xE9":"rapport\xE9"} ${at(Pt[n.o])}</span>`))),n.t==="reveil"&&e){let s=t.p.reperes.find(u=>u.cle===n.cle),a=t.monde==="abysse",o=t.S.reveils.length+(t.S.reveils.includes(n.cle)?0:1),c=t.p.reperes.length-2;On("ranime",s.x,s.z,{ref:7});for(let u=0;u<14;u++){let h=u/14*6.28+Math.random()*.3,d=u%5===4,p=s.r+(d?5.5:1.8+Math.random()*2.4),m=s.x+Math.cos(h)*p,x=s.z+Math.sin(h)*p;(!d||Ci(t.p,m,x,1)&&!ho(t.p,m,x,2.5))&&t.w.planter(d?a?"algues":"arbre":a?u%2?"etoiles":"corail":"fleurs",m,x,d?.7:a&&u%2===0?.4:1,u*.12)}let l=t.S.objets.find(u=>u.i===n.i);l&&(t.indice={i:n.i,fin:performance.now()+45e3}),G("#souvenir").innerHTML=`<b>${at(s.nom)}<i>${o} sur ${c}</i></b><p>${at(b0[n.cle])}</p>${l?`<span>Et ${Li("dans la fum\xE9e qui s'\xE9carte")}, ${i?"tu aper\xE7ois":`${at(e.nom)} aper\xE7oit`} ${at(Pt[l.t])}. Suis la fl\xE8che.</span>`:""}`,G("#souvenir").classList.add("la"),clearTimeout(t.tSouv),t.tSouv=setTimeout(()=>G("#souvenir").classList.remove("la"),11e3),ui(`${Ri(e)}<span>${ud(e)} r\xE9veill\xE9 ${at(cd(s))}</span>`)}if(n.t==="coup"&&Cr("coup",`<img src="${An.m_rouage}" alt="">`,n.m?"La Souffleuse d\xE9marre":"On assemble \xE0 l'\xE9tabli"),n.t==="coup"&&(n.m?On("manivelle",0,0,{ref:8}):On("marteau",r.x,r.z,{ref:6})),n.t==="troue"&&e&&(t.ctl&&(t.ctl.g.userData.frappe=.35),e.troue=!0,i&&(document.body.classList.add("troue"),Qt("pince",.8),Ar("Un souffle en moins","Le Contr\xF4leur a trou\xE9 ton billet. Au deuxi\xE8me trou, tu pars en fum\xE9e. \xC9loigne-toi.")),ui(`${Ri(e)}<span>${i?"Ton billet est trou\xE9":`Le billet de <b>${at(e.nom)}</b> est trou\xE9`}</span>`)),n.t==="mort"&&e&&(e.mort=!0,e.porte=null,e.bocaux??=1,t.ctl&&(t.ctl.g.userData.frappe=.35),i?(k.mort=!0,k.discret=!1,document.body.classList.add("fantome"),Qt("tampon",.8),Ar("Tu pars en fum\xE9e",t.joueurs.filter(s=>!s.bot&&!s.bernard).length>1?"Tu vois plus loin et il t'ignore. Un ami peut porter ton billet \xE0 l'\xE9tabli et partager son souffle.":"")):(On("tampon",e.x,e.z,{ref:9}),e.corps?.userData.fantome(!0),Ar(`${e.nom} est parti en fum\xE9e`,"Son billet est par terre. Porte-le \xE0 l'\xE9tabli pour partager ton souffle.")),ui(`${Ri(e)}<span>${i?"Tu es parti en fum\xE9e":`<b>${at(e.nom)}</b> est parti en fum\xE9e`}</span>`),Qr()),n.t==="ranime"&&e&&(e.mort=!1,i?(k.mort=!1,k.x=r.x*.8,k.z=r.z*.8,document.body.classList.remove("fantome","troue")):(Object.assign(e,{x:r.x*.8,z:r.z*.8,tx:r.x*.8,tz:r.z*.8}),e.corps?.userData.fantome(!1)),On("ranime",r.x,r.z,{ref:8}),Ar(i?"Tu es revenu":`${e.nom} est de retour`,i?"Un ami a partag\xE9 son souffle avec toi":""),Qr()),n.t==="bulle"&&e&&(e.bocaux=n.b,On("bulle",e.x,e.z,{v:.8}),i)){k.bocaux=n.b,n.e==="souffle"&&(document.body.classList.remove("troue"),Er("Un bol d'air","Ton billet est r\xE9par\xE9",6));let s=t.joueurs.find(a=>a.id===n.a);n.e==="oreilles"&&s&&(t.oreilles={id:s.id,fin:performance.now()+2e4},Qt("oreilles",.3),Er("Oreilles \xE9chang\xE9es",`Tu entends depuis les oreilles de ${s.nom}`,20)),n.e==="bocal"&&Er("Un bocal de plus","Enferme un son dedans, il sortira plus tard",5),n.e==="silence"&&Er("Silence","Le Contr\xF4leur ne t'entend plus",15),n.e==="eclaircie"&&(t.clair=performance.now()+8e3,Er("\xC9claircie","Regarde vite autour de toi",8))}if(n.t==="oreilles"){let s=t.joueurs.find(a=>a.id===n.a[Ze]);s&&(t.oreilles={id:s.id,fin:performance.now()+2e4},Qt("oreilles",.3),Er("Oreilles \xE9chang\xE9es",`Tu entends depuis les oreilles de ${s.nom}`,20))}if(n.t==="ouvre"){Cr("bocal",`<img src="${An.bocal}" alt="">`,"Un bocal s'ouvre"),On("bocalOuvre",n.x,n.z);let s=n.son&&Xl(n.son);setTimeout(()=>W===t&&On(s||$n[n.a].cle,n.x,n.z,{ref:6,pente:.8,v:1.1}),260)}if(n.t==="echo"){Cr("echo","","Une voix vol\xE9e dans le brouillard");let s=Xl(n.s);s&&On(s,n.x,n.z,{ref:4,pente:.9,vitesse:.94})}}function GM(n){let e=W;e.S=n;let t=new Set,i=e.joueurs.find(s=>s.id===Ze),r=(s,a,o,c,l)=>{t.add(s);let u=e.objets.get(s);return u||(u=l?l():mn.objet(a),e.objets.set(s,u),ft.add(u)),u.position.set(o,u.userData.y0??0,c),u};for(let s of e.joueurs){let a=n.objets.find(o=>o.q===s.id);s.porte=a?.t??null,s.corps?.userData.porter(s.porte)}k.porte!==i.porte&&(k.porte=i.porte,Zn?.userData.tenir(k.porte??"inst"+i.i));for(let s of n.objets)s.q||(r("o"+s.i,s.t,s.x,s.z).userData.t=s.t);for(let s of n.bocaux)r("b"+s.i,"bocal",s.x,s.z);n.etabli.forEach((s,a)=>{let o=e.p.etabli.rot,c=-.35+a*.5-.1,l=r("e"+s,s,e.p.etabli.x+Math.cos(o)*c+Math.sin(o)*.15,e.p.etabli.z-Math.sin(o)*c+Math.cos(o)*.15);l.userData.pose=!0,l.userData.y0=1.03,l.position.y=1.03});for(let[s,a]of e.objets)t.has(s)||(ft.remove(a),e.objets.delete(s));n.faits.forEach((s,a)=>e.w.machine?.poser(a,s)),n.bulles.forEach((s,a)=>{let o=e.bulles[a];s?o||(e.bulles[a]=mn.bulle(),e.bulles[a].position.set(s[0],0,s[1]),ft.add(e.bulles[a])):(o&&ft.remove(o),e.bulles[a]=null)}),WM()}function WM(){let n=W?.S;if(!n||He.mode!=="machine")return;let e=i=>n.etabli.includes(i)?"la":n.objets.some(r=>r.t===i&&r.q)?"main":"",t=n.besoin.map(i=>{let r=n.faits.includes(i),s=n.objets.some(a=>a.t===i);return`<div class="${r?"fait":s?"pret":""}" title="${at(Pt[i])}">${r||s?`<img src="${An[i]}" alt="${at(Pt[i])}">`:Zi[i].map(a=>`<img class="${e(a)}" src="${An[a]}" alt="${at(Pt[a])}">`).join("<i>+</i>")}</div>`}).join("");G("#machine").innerHTML!==t&&(G("#machine").innerHTML=t)}var qM=["Trouver","Assembler","Installer","D\xE9marrer"];function XM(){let n=W,e=n.S,t=n.p;if(k.mort)return{t:"Tu es parti en fum\xE9e",s:`Un ami doit porter ton billet \xE0 l'\xE9tabli et partager son souffle. ${Lt?"Bouton Message":"Touche 1"} : lui dire o\xF9 il est.`,k:-1};if(He.mode!=="machine"||!e)return{t:"Retrouvez-vous tous",s:Lt?"Appelle, \xE9coute qui r\xE9pond, marche vers le son.":"Touche A pour appeler. \xC9coute qui r\xE9pond, marche vers le son.",k:-1};if(k.traitre)return{t:"Fais tuer les autres",s:"La Compagnie te paie. Attire le Contr\xF4leur vers eux. Si la Souffleuse repart, tu perds.",k:-1};let i=k.porte,r=Lt?"le bouton":"E",s=Qs(e.etabli);if(i==="billet")return{t:"Porte le billet \xE0 l'\xE9tabli",s:`Puis maintiens ${r} : tu partages ton souffle, il revient.`,k:-1,v:t.etabli};if(i?.[0]==="m")return{t:`Porte ${Pt[i]} \xE0 la Souffleuse`,s:`Elle est au centre. Appuie sur ${r} pour l'installer.`,k:2,v:t.centre};let a=n.indice&&performance.now()<n.indice.fin&&e.objets.find(u=>u.i===n.indice.i&&!u.q);if(i)return{t:`Porte ${Pt[i]} \xE0 l'\xE9tabli`,s:"C'est l\xE0 qu'on assemble les pi\xE8ces, deux par deux.",k:1,v:t.etabli};if(e.faits.length===e.besoin.length)return{t:"Tous \xE0 la Souffleuse !",s:`Seul, on n'a pas la force. Maintenez ${r} en m\xEAme temps.${n.joueurs.some(u=>u.bot)?" Trouve au moins un ami : appelle.":""}`,k:3,v:t.centre};if(s)return{t:`Assemble ${Pt[s]}`,s:`Les deux pi\xE8ces sont sur l'\xE9tabli. Maintiens ${r}.`,k:1,v:t.etabli};let o=e.objets.filter(u=>!u.q&&u.t!=="billet").map(u=>({x:u,d:Math.hypot(u.x-k.x,u.z-k.z)})).sort((u,h)=>u.d-h.d)[0];if(!o)return{t:"Aide tes amis",s:"Ils portent les derni\xE8res pi\xE8ces. Retrouve-les \xE0 l'\xE9tabli.",k:0,v:t.etabli};if(o.x.t[0]==="m")return{t:`Ramasse ${Pt[o.x.t]}`,s:"Il faut l'installer sur la Souffleuse.",k:2,v:o.x};if(a){let u=Kl(t,a.x,a.z);return{t:`Va chercher ${Pt[a.t]}`,s:`La fum\xE9e s'est \xE9cart\xE9e un instant${u?`, pr\xE8s ${u.le}`:""}.`,k:0,v:a}}let c=Kl(t,o.x.x,o.x.z),l=`${Pt[o.x.t]}${c?`, pr\xE8s ${c.le}`:""}`;return o.d<30?{t:`${Pt[o.x.t][0].toUpperCase()+Pt[o.x.t].slice(1)} est tout pr\xE8s`,s:"Suis la fl\xE8che. Les pi\xE8ces brillent dans l'herbe.",k:0,v:o.x}:{t:"Trouve une pi\xE8ce de la Souffleuse",s:`La plus proche : ${l}. Suis les panneaux, ou r\xE9veille un lieu pour avoir une fl\xE8che.`,k:0,c:o.d<45?["Chaud",2]:o.d<75?["Ti\xE8de",1]:["Froid",0]}}function $M(){let n=XM(),e=(r,s)=>{let a=G(r);a.textContent!==s&&(a.textContent=s)};e("#titre",Li(n.t)),e("#sous",Li(n.s)),G("#temp").hidden=!n.c,n.c&&(e("#temp",n.c[0]),G("#temp").dataset.n=n.c[1]);let t=G("#etapes");t.hidden=n.k<0,n.k>=0&&t.dataset.k!==String(n.k)&&(t.dataset.k=n.k,t.innerHTML=qM.map((r,s)=>`<li class="${s===n.k?"ici":""}">${s+1}. ${r}</li>`).join(""));let i=G("#fleche");if(i.hidden=!n.v,n.v){let r=n.v.x-k.x,s=n.v.z-k.z,a=Math.cos(k.cap),o=Math.sin(k.cap);i.querySelector("svg").style.transform=`rotate(${Math.atan2(r*a-s*o,-(r*o+s*a))}rad)`,e("#fleche b",`${Math.max(0,Math.round(Math.hypot(r,s)-(n.v.r||0)))} m`)}}var hd=new Map;function Cr(n,e,t,i){let r=G("#sons"),s=hd.get(n);s||(s={li:document.createElement("li")},hd.set(n,s),r.append(s.li));let a=`${e}<span>${at(t)}</span>`;s.h!==a&&(s.h=a,s.li.innerHTML=a),s.li.classList.toggle("rouge",!!i),clearTimeout(s.m),s.m=setTimeout(()=>{s.li.remove(),hd.delete(n)},3200)}var Y0=n=>{let e=W.ctl?.but;return!!e&&e[3]<3&&n.some(t=>Math.hypot(t.x-e[0],t.z-e[1])<(W.chut?30:25))};function _g(){let n=W;if(!n.orch)return;let e=du(n),t=n.banquet?[e]:pu(e),i=n.joueurs.find(c=>c.id===Ze),r=t.find(c=>c.includes(i)),s=e.length>1&&t.length===1;for(let c of n.joueurs){if(!c.mus)continue;let l=t.find(h=>h.includes(c)),u=l?.length??0;c.mus.regler(n.banquet?c.bernard||c.parti?0:1:u>1&&!Y0(l)?1:0)}let a=!n.banquet&&r?.length>1&&Y0(r);a&&!n.chut&&Cr("orch",'<i class="rond"></i>',"Chut ! L'orchestre se tait",!0),n.chut=a,n.orch.tambour(n.banquet||!a&&(r?.length??0)>=Math.min(3,e.length)&&r?.length>1?1:0);let o=r?.length??0;o!==n.nOrch&&(o>1&&o>(n.nOrch??0)&&!n.banquet&&Cr("orch",r.map(c=>`<img src="${An["inst"+c.i]}" alt="">`).join(""),s?"L'orchestre est au complet":`Vous jouez \xE0 ${o}`),n.nOrch=o)}var YM={foire:["Cette f\xEAte br\xFBlait du charbon, nuit et jour. Un soir, la fum\xE9e n'est plus repartie.","L'air est devenu rare. La Compagnie l'a mis en vente : un billet, deux souffles. Son Contr\xF4leur troue le billet de ceux qui font du bruit.","Au centre, une machine peut chasser la fum\xE9e : la Souffleuse. Elle n'a pas besoin de charbon. Il lui manque des pi\xE8ces, et des bras.","Seul, personne n'a assez de souffle. Retrouve les autres."],abysse:["Cette f\xEAte a tant fum\xE9 que la mer est mont\xE9e. L'eau a tout gard\xE9, m\xEAme les lumi\xE8res.","Ici, l'air est rare. La Compagnie l'a mis en vente : un billet, deux souffles. Son Contr\xF4leur troue le billet de ceux qui font du bruit.","Au centre, une machine peut \xE9claircir l'eau : la Souffleuse. Elle n'a pas besoin de charbon. Il lui manque des pi\xE8ces, et des bras.","Seul, personne n'a assez de souffle. Retrouve les autres."]};function JM(){let n=W,e=YM[n.monde];n.conte={t0:performance.now(),k:-1,l:[0,...n.ctl?[1]:[],...He.mode==="machine"?[2]:[],3].map(t=>[t,e[t]])},document.body.classList.add("conte"),G("#annonce").classList.remove("la"),G("#clic").hidden=!0,Mt.ecrire("conte5_"+n.monde,1)}function Pd(){let n=W;!n?.conte||performance.now()-n.conte.t0<500||(n.conte=null,document.body.classList.remove("conte"),Je.add(Zn),G("#clic").hidden=Lt||document.pointerLockElement===ns)}function uu(n,e,t){for(let i=0;i<24;i++){let r=i*2.4+.7,s=n+Math.cos(r)*t,a=e+Math.sin(r)*t;if(Ci(W.p,s,a,.7)&&Ci(W.p,(s+n)/2,(a+e)/2,.2))return[s,a]}return[n+t,e]}function ZM(n,e){let t=W,i=t.conte,r=t.p,s=Math.max(0,n-i.t0)/1e3,a=6.6,o=Math.floor(s/a);if(o>=i.l.length)return i.t0=-1e9,Pd();let c=s/a-o,[l,u]=i.l[o],h=(n-t.debut)/1e3,d=r.centre.rot,p=[Math.sin(d),Math.cos(d)];if(o!==i.k){if(i.k=o,Je.remove(Zn),G("#conteur p").textContent=u,G("#conteur").classList.remove("la"),G("#conteur").offsetWidth,G("#conteur").classList.add("la"),be.uVue.value=l===0?10:12,l===1){let f=r.decors.find(A=>["lampe","meduse"].includes(A.type)),[v,y]=uu(f.x,f.z,1.9),[b,E]=uu(v,y,4.6);i.o={x:v,z:y,cx:b,cz:E},t.ctl.g.position.set(v,0,y),t.ctl.g.rotation.y=Math.atan2(-(b-v),-(E-y)),t.ctl.g.visible=!0}if(l===2){let f=t.S?.objets.find(b=>b.t==="o_charbon"||b.t==="o_engrenage")??t.S?.objets[0]??r.etabli,[v,y]=uu(f.x,f.z,3.1);i.o={x:f.x,z:f.z,cx:v,cz:y}}if(l===3){let f=t.joueurs.find(b=>b.corps)??{x:k.x,z:k.z},[v,y]=uu(f.x,f.z,4.4);i.o={x:f.x,z:f.z,cx:v,cz:y},f.corps&&(f.corps.position.set(f.x,0,f.z),f.corps.rotation.y=Math.atan2(-(v-f.x),-(y-f.z))+.5,f.corps.visible=!0,f.corps.userData.etiq.material.opacity=0,i.j=f)}}let m=(f,v,y,b,E,A)=>{Je.position.set(f,v,y),Je.rotation.set(Math.atan2(E-v,Math.hypot(b-f,A-y)),Math.atan2(-(b-f),-(A-y)),0),Je.updateMatrixWorld()},x=i.o,g=f=>1-c*f;if(l===0){let f=15-c*3,v=-3+c*5;be.uVue.value=11+c*7,m(p[0]*f+p[1]*v,2,p[1]*f-p[0]*v,0,3.1,0)}else if(l===1)m(x.x+(x.cx-x.x)*g(.18),1.15,x.z+(x.cz-x.z)*g(.18),x.x,2.2,x.z),c>.55&&!i.troue&&(i.troue=1,t.ctl.g.userData.frappe=.35,Qt("pince",.25)),t.ctl.g.updateMatrixWorld(),t.ctl.g.userData.animer(e,h,0,Je);else if(l===2){m(x.x+(x.cx-x.x)*g(.25),1.2-c*.2,x.z+(x.cz-x.z)*g(.25),x.x,.45,x.z);for(let f of t.objets.values())f.visible=Math.hypot(f.position.x-x.x,f.position.z-x.z)<10,f.visible&&(f.updateMatrixWorld(),f.userData.animer(h))}else m(x.x+(x.cx-x.x)*(1+c*.5),1.6,x.z+(x.cz-x.z)*(1+c*.5),x.x,1.3,x.z),be.uVue.value=12-c*5,i.j&&(i.j.corps.updateMatrixWorld(),c>.3&&!i.cri&&(i.cri=1,i.j.corps.userData.cri=1.2,Qt($n[i.j.i].cle,.16)),i.j.corps.userData.animer(e,h,0,Je));t.w.animer(h,Je.position.x,Je.position.z),Ks()}var Li=n=>(W?.monde??He.monde)!=="abysse"?n:n.replace(/en fumée/g,"en bulles").replace("La fum\xE9e s'est \xE9cart\xE9e","L'eau s'est \xE9claircie").replace("dans la fum\xE9e qui s'\xE9carte","dans l'eau qui s'\xE9claircit").replace("La fum\xE9e s'en va","L'eau s'\xE9claircit").replace("Fum\xE9e chass\xE9e en","Eau \xE9claircie en").replace("Elle chassera la fum\xE9e.","Elle \xE9claircira l'eau.").replace("perdues dedans","au fond").replace("\xE9claircit la fum\xE9e","\xE9claircit l'eau").replace("La fum\xE9e l","L'eau trouble l").replace("souffler la fum\xE9e","remuer la vase");function KM(n){let e=W,t=e.p,i=t.centre.rot,r={x:Math.sin(i),z:Math.cos(i)},s={x:r.z,z:-r.x},a=e.joueurs.filter(h=>!h.parti),o=a.length,c=(h,d)=>[r.x*h+s.x*d,r.z*h+s.z*d];e.finie=!0,e.banquet={t0:performance.now(),a:i,pos:c,n:o,m:n},k.mort=!1,document.body.classList.remove("fantome","noir","discret","troue"),G("#danger").style.opacity=0,e.w.machine.marche=!0,e.w.machine.p=1,Je.remove(Zn),e.objets.forEach(h=>ft.remove(h)),e.bulles.forEach(h=>h&&ft.remove(h));let l=e.banquet.table=mn.banquet();if(l.position.set(...(h=>[h[0],0,h[1]])(c(8,0))),l.rotation.y=i,ft.add(l),a.forEach((h,d)=>{let[p,m]=c(6.75,(d-(o-1)/2)*1.42);if(!h.corps){if(h.bernard){let g=mn.chaise(h.nom,Ii[h.c]);g.position.set(p,0,m),g.rotation.y=i,ft.add(g),e.banquet.chaise=g;return}h.corps=mn.bonhomme(Ii[h.c],h.nom,h.i,e.monde==="abysse"),ft.add(h.corps)}let x=h.corps.userData;x.fantome(!!h.mort),x.porter(null),h.corps.visible=!0,h.corps.position.set(p,0,m),h.corps.rotation.y=i+Math.PI,x.etiq.material.opacity=1,x.salut=2.5}),e.ctl){let[h,d]=c(4.6,(o/2+.4)*1.42+.9);e.ctl.g.position.set(h,0,d),e.ctl.g.rotation.y=i+Math.PI-.5,e.ctl.g.visible=!0}let u=e.monde==="abysse";for(let h=0;h<44;h++){let d=h%2?1:-1,p=h%3===0,m=d*(p?8.5+Math.random()*9:6+Math.random()*9),x=p?-4+Math.random()*16:5+Math.random()*10,[g,f]=c(x,m);(!p||Ci(t,g,f,1))&&e.w.planter(p?u?h%2?"corail":"algues":"arbre":u?"etoiles":"fleurs",g,f,p?.95:1.1,1.5+h*.13)}e.w.machine.marche=!0,_g(),G("#titreB").textContent=He.mode==="machine"?Li("La fum\xE9e s'en va. \xC0 table !"):"Tous r\xE9unis. \xC0 table !",G("#sousB").textContent=e.joueurs.some(h=>h.bernard)?`Vous \xE9tiez ${o-1}. La chaise de Bernard est vide.`:e.ctl?"Le Contr\xF4leur range sa pince. Il n'y a plus d'air \xE0 compter.":"La machine tourne \xE0 la main, et \xE0 plusieurs.",sa("banquet")}function jM(n,e){let t=W,i=t.banquet,r=(n-i.t0)/1e3,s=(n-t.debut)/1e3,a=Math.tan(Je.fov*Math.PI/360),o=innerWidth/innerHeight,c=Math.max(3.6,i.n*.71+(o<.8?.7:1.9)),l=Math.max(c/(a*o),5.2)+Math.max(0,5-r)*.9,u=Math.sin(r*.18)*.9,[h,d]=i.pos(8+l,u);mn.aube(t.monde,Math.max(0,Math.min(.9,(r-1.2)/7))),be.uVue.value+=(Math.max(44,l*2.4)-be.uVue.value)*(1-Math.exp(-e*.45)),Je.position.set(h,2.3+l*.07,d),Je.rotation.set(-.02-.07+(o<.8?.03:.05),i.a+Math.atan2(u,l)*.9,0),Je.updateMatrixWorld(),t.joueurs.forEach((p,m)=>{if(!p.corps||p.parti)return;let x=p.corps.userData;(r/.9+m*.37)%4<1.6&&(x.cri=Math.max(x.cri,.3)),p.corps.updateMatrixWorld(),x.animer(e,s,0,Je),p.corps.position.y=.42+Math.abs(Math.sin(r*Math.PI/.9+m))*.09}),i.table.updateMatrixWorld(),i.table.userData.animer?.(s),i.chaise?.updateMatrixWorld(),i.chaise?.userData.animer?.(s),t.ctl&&(t.ctl.g.updateMatrixWorld(),t.ctl.g.userData.animer(e,s,0,Je),t.ctl.g.rotation.z=Math.sin(r*Math.PI/.9)*.05),t.w.animer(s,h,d),Ks()}var ia=!1,fd=0;function xo(n){!W||n===ia||(ia=n,xn({t:"agir",d:n}))}function Id(){if(!W||W.banquet||k.mort||fd)return;if(W.S?.bocaux.some(t=>t.q===Ze))return xn({t:"ouvrir"});if(k.bocaux<1)return Er("Plus de bocal","Marche dans une bulle pour en trouver",4);let n=W,e=t=>{k.bocaux--,Qt("bocalPose",.4),xn({t:"bocal",s:t}),ui("<span>Ton bocal est pos\xE9. Rappuie pour l'ouvrir \xE0 distance.</span>")};if(!fi||hi)return Qt($n[n.joueurs.find(t=>t.id===Ze).i].cle,.12),e(null);fd=1,Er("Parle dans le bocal","Ta voix restera dedans",3),setTimeout(()=>{fd=0,W===n&&!k.mort&&fi&&e(fi.prendre(3))},3e3)}function QM(n){if(!He.voleur||!fi||hi||n-X0<400)return;X0=n;let e=W;_d()&&(e.parole=(e.parole||0)+1),e.parole>=3&&n>(e.vole||0)&&(e.parole=0,e.vole=n+2e4,setTimeout(()=>W===e&&fi&&xn({t:"voix",s:fi.prendre(2.5)}),700))}function e1(){let n=W.joueurs.find(a=>a.id===Ze),e=ld(W.p,W.S,{...n,x:k.x,z:k.z,mort:k.mort},He.mode),t=G("#agir"),i=W.trav;if(t.hidden=!e,!e)return;e.a==="reveiller"?k.souf=ia?Math.min(1,(k.souf||0)+.035):0:k.souf=0;let r=e.a==="demarrer"?i[1]:e.a==="reveiller"?k.souf:e.tenir?i[0]:0,s=e.a==="demarrer"&&i[2]<i[3]&&ia?`Il manque des bras : ${i[2]} sur ${i[3]}`:e.x;t.dataset.x!==s&&(t.dataset.x=s,t.querySelector("span").textContent=s,t.querySelector("kbd").textContent=e.tenir?"Maintiens E":"E",t.classList.toggle("faible",!!e.faible)),t.style.setProperty("--p",`${r*100}%`)}function Ld(n){!W||performance.now()-W0<1200||(W0=performance.now(),xn({t:"mot",k:n,l:n===0?lg():void 0}),G("#mots").classList.remove("ouvert"))}var xu=new Set,vn=null,Ki=null;addEventListener("keydown",n=>{if(n.target.matches("input,select")||(xu.add(n.code),!W)||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.repeat))return;if(W.conte)return Pd();n.code==="Space"&&bg(),n.code==="KeyQ"&&vu(),n.code==="KeyE"&&xo(!0),n.code==="KeyB"&&Id(),(n.key==="n"||n.key==="N")&&Pg(),n.code==="KeyC"&&(k.discret=!k.discret),n.code==="KeyF"&&k.traitre&&xn({t:"faux"}),(n.code==="KeyM"||n.key==="m")&&dg();let e=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(n.code);e>=0&&Ld(e)});addEventListener("keyup",n=>{xu.delete(n.code),n.code==="KeyE"&&xo(!1)});addEventListener("blur",()=>{xu.clear(),xo(!1)});for(let[n,e]of[["pointerdown",!0],["pointerup",!1],["pointercancel",!1],["pointerleave",!1]])G("#agir").addEventListener(n,()=>xo(e));G("#agir").addEventListener("contextmenu",n=>n.preventDefault());G("#bocal").onclick=Id;G("#faux").onclick=()=>xn({t:"faux"});var ns=G("#vue"),Dd=n=>n.target.closest("#conteur,button,input,label,select,details,dialog,#clic a");G("#jeu").addEventListener("mousedown",n=>{if(!(!W||Lt||Dd(n)))if(document.pointerLockElement!==ns)try{ns.requestPointerLock()?.catch?.(()=>{})}catch{}else vu()});document.addEventListener("pointerlockchange",()=>{G("#clic").hidden=Lt||document.pointerLockElement===ns});document.addEventListener("mousemove",n=>{document.pointerLockElement===ns&&yg(n.movementX*.0022,n.movementY*.0022)});function yg(n,e){k.cap-=n*vo,k.tang=Math.max(-.9,Math.min(1.1,k.tang-e*vo))}G("#jeu").addEventListener("touchstart",n=>{if(!Dd(n)){for(let e of n.changedTouches)if(e.clientX<innerWidth/2&&!vn){vn={id:e.identifier,x0:e.clientX,y0:e.clientY,x:0,y:0};let t=G("#manche");t.style.left=e.clientX+"px",t.style.top=e.clientY+"px",t.classList.add("la")}else Ki||(Ki={id:e.identifier,x:e.clientX,y:e.clientY});n.preventDefault()}},{passive:!1});G("#jeu").addEventListener("touchmove",n=>{for(let e of n.changedTouches){if(vn?.id===e.identifier){let t=e.clientX-vn.x0,i=e.clientY-vn.y0,r=Math.hypot(t,i),s=Math.min(1,56/(r||1));vn.x=t*s/56,vn.y=i*s/56,vn.fond=r>74,G("#manche i").style.transform=`translate(${t*s}px,${i*s}px)`}Ki?.id===e.identifier&&(yg((e.clientX-Ki.x)*.0062,(e.clientY-Ki.y)*.004),Ki.x=e.clientX,Ki.y=e.clientY)}Dd(n)||n.preventDefault()},{passive:!1});for(let n of["touchend","touchcancel"])G("#jeu").addEventListener(n,e=>{for(let t of e.changedTouches)vn?.id===t.identifier&&(vn=null,G("#manche").classList.remove("la"),G("#manche i").style.transform=""),Ki?.id===t.identifier&&(Ki=null)});G("#cri").onclick=vu;G("#ouvrirMots").onclick=()=>G("#mots").classList.toggle("ouvert");Kn("[data-mot]").forEach(n=>{n.onclick=()=>Ld(+n.dataset.mot)});G("#pause").onclick=()=>{G("#clic").hidden=!G("#clic").hidden};G("#reprendre").onclick=()=>{if(Lt)G("#clic").hidden=!0;else try{ns.requestPointerLock()?.catch?.(()=>{G("#clic").hidden=!0})}catch{G("#clic").hidden=!0}};var dd=1.65,pd=performance.now(),md=0,J0=0,Z0=0,gd=0,vd=0;function bg(){!W||W.banquet||k.mort||k.y>Sg(k.x,k.z)+.02||(k.vy=5.7,k.haut0=k.y)}function Sg(n,e){let t=0;for(let i of W.p.obstacles)i.h&&k.y>=i.h-.22&&Math.hypot(n-i.x,e-i.z)<i.r+.12&&(t=Math.max(t,i.h));return t}function t1(n){if(k.mort){k.y=k.vy=0;return}let e=Sg(k.x,k.z);(k.vy>0||k.y>e)&&(k.vy-=15*n,k.y+=k.vy*n,k.vy<=0&&k.y<=e&&(k.y=e,k.vy=0,k.discret||(Qt($r(Ud(k.x,k.z)),.03),xn({t:"bond"}))))}function n1(n){let e=(...h)=>h.some(d=>xu.has(d))?1:0,t=e("KeyD")-e("KeyA"),i=e("KeyS","ArrowDown")-e("KeyW","ArrowUp");k.cap+=(e("ArrowLeft")-e("ArrowRight"))*2*n,vn&&(t=vn.x,i=vn.y);let r=Math.hypot(t,i);if(k.bouge=r>.15&&!ia,k.course=!!e("ShiftLeft","ShiftRight")||!!vn?.fond,k.course&&k.bouge&&(k.discret=!1),vn?k.discret=r<.6:Lt&&(k.discret=!1),!k.bouge)return;let s=W.p.etang,a=Math.hypot(k.x-s.x,k.z-s.z)<s.r,o=(k.mort?k.course?8:5.5:k.course?k.porte?5.4:6.6:k.discret?1.9:4)*(a&&!k.mort?.55:1)*(vn&&k.discret?1:Math.min(1,r))/r,c=Math.sin(k.cap),l=Math.cos(k.cap);k.x+=(t*l+i*c)*o*n,k.z+=(-t*c+i*l)*o*n;for(let h of W.p.obstacles){if(h.h&&k.y>=h.h-.22)continue;let d=k.x-h.x,p=k.z-h.z,m=Math.hypot(d,p),x=h.r+.4;m<x&&m>0&&(k.x=h.x+d/m*x,k.z=h.z+p/m*x)}let u=Math.hypot(k.x,k.z);u>115-.6&&(k.x*=(115-.6)/u,k.z*=(115-.6)/u),md+=o*r*n,md>1.8&&!k.mort&&(md=0,k.course&&Qt($r(Ud(k.x,k.z)),.022,!1,.9+Math.random()*.2))}function Ud(n,e){let t=W.p.etang;return Math.hypot(n-t.x,e-t.z)<t.r?"eau":W.monde==="abysse"?"sable":ho(W.p,n,e)?"gravier":"herbe"}function Mg(n){if(requestAnimationFrame(Mg),n-pd<(W?15:31))return;let e=n-pd,t=Math.min(.1,e/1e3);if(pd=n,!W){if(Bn&&!G("#fin.actif")){let u=n/1e3;Je.position.x=Math.sin(u*.25)*.35,Bn.animer(u,0,0),jr.forEach(h=>{h.updateMatrixWorld(),h.userData.animer(t,u,0,Je)}),Ks()}return}if(na!=="papier"&&Mr==="beau"&&!document.hidden&&!ji.has("test")&&(vd++,e>36&&gd++,vd>240&&(gd>150&&(su("leger"),Mt.ecrire("qualite","leger"),ui("Image all\xE9g\xE9e pour rester fluide")),vd=gd=0)),W.banquet){jM(n,t);return}if(W.conte){ZM(n,t);return}n1(t),t1(t);let i=(n-W.debut)/1e3,r=W,s=r.joueurs.find(u=>u.id===Ze);Object.assign(s,{x:k.x,z:k.z,cap:k.cap,bouge:cg(),mort:k.mort,y:k.y});let a=vg(),o=eg[He.vue]*(k.mort?2:n<(r.clair||0)?2.2:1)*(k.traitre?1.25:1)*(1+.12*(r.S?.faits.length??0))*(r.S?.reveils.some(u=>{let h=r.p.reperes.find(d=>d.cle===u);return Math.hypot(h.x-k.x,h.z-k.z)<h.r+22})?1.7:1)*(1+.5*Math.min(1.6,k.y));be.uVue.value+=(o-be.uVue.value)*(1-Math.exp(-t*2.5)),r.joueurs.forEach((u,h)=>{if(u.id===Ze||u.parti)return;if(u.bernard){u.x=u.tx,u.z=u.tz,u.src.placer(u.x,u.z);return}if(It&&u.bot&&u.suit){let f=r.joueurs.find(b=>b.id===u.suit),v=Math.hypot(f.x-u.x,f.z-u.z),y=1.6+h%3*.3;if(u.bouge=v>y+.2?2:0,u.bouge){let b=Math.min(1,t*5.8/v);u.tx=u.x+(f.x-u.x)*b,u.tz=u.z+(f.z-u.z)*b,u.x=u.tx,u.z=u.tz}u.tcap=Math.atan2(-(f.x-u.x),-(f.z-u.z))}let d=1-Math.exp(-t*12);u.x+=(u.tx-u.x)*d,u.z+=(u.tz-u.z)*d;let p=(u.tcap-u.cap)%6.2832;p>Math.PI&&(p-=6.2832),p<-Math.PI&&(p+=6.2832),u.cap+=p*d;let m=u.corps.userData,x=Math.hypot(u.x-k.x,u.z-k.z),g=Math.hypot(u.x-a.x,u.z-a.z);u.ys=(u.ys||0)+((u.y||0)-(u.ys||0))*Math.min(1,t*14),u.corps.position.set(u.x,u.ys,u.z),u.corps.rotation.y=u.cap,u.corps.visible=x<be.uVue.value&&x>.75,m.etiq.material.opacity=Math.max(0,Math.min(1,(be.uVue.value*.7-x)/2)),u.corps.visible&&(u.corps.updateMatrixWorld(),m.animer(t,i,u.bouge,Je)),u.bouge&&(u.foulee=(u.foulee||0)+t*(u.bouge===2?3.1:1.95),u.foulee>1&&(u.foulee=0,g<6&&u.bouge<3&&!u.mort&&u.pieds.jouer($r(Ud(u.x,u.z)),{v:u.bouge===2?.5:.28,vitesse:.94+Math.random()*.12}))),Math.abs(u.x-u.src.x)+Math.abs(u.z-u.src.z)>.01&&(u.src.placer(u.x,u.z),u.pieds.placer(u.x,u.z)),ts.get(u.id)?.s.placer(u.x,u.z)});for(let u of r.fonds)if(u.s.proch&&i>u.s.proch){let[h,d]=u.o.son.toutes;u.s.proch=i+h+Math.random()*(d-h),u.s.jouer(u.o.cle)}for(let u of r.objets.values()){let h=u.userData,d=Math.hypot(u.position.x-a.x,u.position.z-a.z);u.visible=Math.hypot(u.position.x-k.x,u.position.z-k.z)<be.uVue.value,u.visible&&h.animer(i,h.pose)}for(let u of r.bulles)u&&(u.visible=Math.hypot(u.position.x-k.x,u.position.z-k.z)<be.uVue.value,u.visible&&u.userData.animer(i));let c=r.ctl;if(c?.but){let[u,h,d,p]=c.but,m=c.x>900?1:1-Math.exp(-t*9),x=c.x;c.x+=(u-c.x)*m,c.z+=(h-c.z)*m;let g=(d-c.cap)%6.2832;g>Math.PI&&(g-=6.2832),g<-Math.PI&&(g+=6.2832),c.cap+=g*m;let f=Math.hypot(c.x-k.x,c.z-k.z),v=Math.hypot(c.x-a.x,c.z-a.z);c.g.position.set(c.x,0,c.z),c.g.rotation.y=c.cap,c.g.visible=f<be.uVue.value*1.05,c.g.visible&&(c.g.updateMatrixWorld(),c.g.userData.animer(t,i,p===1?1:0,Je,p)),c.s.placer(c.x,c.z),p<3&&i>c.pas&&(c.n=(c.n||0)+1,p===2?c.pas=i+.5:(c.pas=i+(p===1?.6:1.1),v<24&&(c.s.jouer($r("pasC"),{v:p===1?.5:.34,vitesse:.95+Math.random()*.1}),c.n%2===0&&c.s.jouer("pince",{v:.34,quand:.16}),Cr("ctl",'<i class="rond"></i>',`Contr\xF4leur ${v<8?"tout pr\xE8s":v<16?"proche":"au loin"}`,v<16)))),G("#danger").style.opacity=!k.mort&&!k.traitre&&p<3?Math.max(0,Math.min(1,(13-f)/9)).toFixed(2):0}r.w.machine&&(r.w.machine.p=r.trav[1]),QM(n),n-(r.act||0)>70&&(r.act=n,e1(),$M()),Vl(a.x,1.6,a.z,k.cap),n-J0>90&&(J0=n,Df(a.x,a.z,k.cap,r.p.obstacles));let l=k.bouge?Math.sin(n*(k.course?.016:.011)):0;if(dd+=((k.discret?1.2:k.mort?2:1.65)-dd)*Math.min(1,t*7),Je.position.set(k.x,dd+k.y+(k.mort?Math.sin(i*1.4)*.08:l*.035),k.z),Je.rotation.set(k.tang,k.cap,0),He.vue!=="noir"){let u=Math.max(0,1-(n-hu)/900),h=innerWidth<innerHeight?.06:Lt?.24:.46;Zn.position.set(h-u*.14,-.4+u*.14+Math.abs(l)*.012+Math.sin(i*1.5)*.004,-.72),Zn.rotation.set(u*.5+Math.sin(n*.03)*u*.1,.25,0),Zn.visible=!k.mort,r.w.animer(i,k.x,k.z),Ks()}n-Z0>400&&(Z0=n,Tg(i))}var Ri=n=>`<i class="jeton" style="--c:${Ii[n.c]}"></i>`;function i1(){G("#amis").innerHTML=W.joueurs.filter(n=>n.id!==Ze).map(n=>`<li data-ami="${at(n.id)}" style="--c:${Ii[n.c]}"><img src="${An["inst"+n.i]}" alt="${$n[n.i].nom}"><div><b>${at(n.nom)}</b><span></span></div></li>`).join(""),Tg(0)}function Qr(){if(W?.banquet||(W&&_g(),!W))return;let n=W.joueurs.filter(s=>!s.parti),e=pu(du(W)),t=performance.now();for(let s of W.joueurs){if(s.id===Ze)continue;let a=G(`[data-ami="${CSS.escape(s.id)}"]`);if(!a)continue;let o=e.find(d=>d.includes(s)),c=o?.filter(d=>d!==s)??[],l,u="";if(s.parti)l="parti",u="parti";else if(s.mort)l="en fum\xE9e, \xE0 ranimer",u="mort";else if(c.some(d=>d.id===Ze))l="avec toi",u="ici";else if(s.mot&&t-s.motA<9e3)l=s.mot;else if(s.criA&&t-s.criA<45e3){let d=Math.round((t-s.criA)/1e3);l=`${d<3?"t'appelle":`a appel\xE9 il y a ${d} s`}${He.aide?`, ${s.criD}`:""}`}else l=$n[s.i].nom;!u&&c.length&&!(s.mot&&t-s.motA<9e3)&&(l=`avec ${c.map(d=>d.nom).join(", ")}`),s.porte&&!u&&!(s.mot&&t-s.motA<9e3)&&(l=`porte ${Pt[s.porte]}`);let h=a.querySelector("span");l=Li(l),h.textContent!==l&&(h.textContent=l),a.classList.toggle("ici",u==="ici"),a.classList.toggle("parti",u==="parti"||u==="mort"),a.classList.toggle("parle",(ts.get(s.id)?.niv()??0)>.03)}let i=e.sort((s,a)=>a.length-s.length).map(s=>`<span class="${s.some(a=>a.id===Ze)?"moi":""}">${s.map(Ri).join("")}</span>`).join("");G("#groupes").innerHTML!==i&&(G("#groupes").innerHTML=i);let r=W.S;G("#compte").textContent=He.mode==="machine"&&r?`Pi\xE8ces pos\xE9es : ${r.faits.length} sur ${r.besoin.length}`:`${e[0]?.length>1?e[0].length:0} sur ${n.length} r\xE9unis`,G("#groupes").hidden=He.mode==="machine"}function Tg(n){if(!W)return;G("#chrono").textContent=Zr(n);let e=lg();G("#lieu").textContent=k.mort?W.monde==="abysse"?"En bulles":"En fum\xE9e":k.discret?"\xC0 pas de loup":e==="*allee"?`Sur ${ug()}`:e==="*herbe"?`Dans ${hg()}`:"Pr\xE8s "+W.p.reperes.find(i=>i.cle===e).le,G("#moiCarte").classList.toggle("parle",!hi&&(fu?.()??0)>.03),xg(),document.body.classList.toggle("discret",k.discret);let t=W.S?.bocaux.some(i=>i.q===Ze);G("#bocal").hidden=k.mort||!t&&k.bocaux<1,G("#bocal span").textContent=t?"Ouvrir mon bocal":`Bocal (${k.bocaux})`,Qr()}function ui(n){let e=document.createElement("li");e.innerHTML=Li(n);let t=G("#journal");for(t.append(e);t.children.length>4;)t.firstChild.remove();setTimeout(()=>e.classList.add("vieux"),7e3),setTimeout(()=>e.remove(),8e3)}function sa(n){Kn(".ecran").forEach(e=>e.classList.toggle("actif",e.id===n)),document.body.dataset.ecran=n,n!=="jeu"&&document.pointerLockElement&&document.exitPointerLock(),(n==="accueil"||n==="salon")&&(Cd(),wd(),gu())}var K0;function is(n){let e=G("#dire");e.textContent=n,e.hidden=!1,clearTimeout(K0),K0=setTimeout(()=>{e.hidden=!0},5e3)}var j0;function Ar(n,e=""){let t=G("#annonce");t.innerHTML=`${at(Li(n))}<small>${at(Li(e))}</small>`,t.classList.add("la"),clearTimeout(j0),j0=setTimeout(()=>t.classList.remove("la"),3800)}var Nd=()=>G("#nom").value.trim()||"Anonyme";function Eg(){for(let n of Kn("[data-ping]")){let e=ra[n.dataset.ping];n.textContent=e?`${e} ms`:"",n.classList.toggle("lent",e>180)}}function Od(){G("#code").textContent=Jn||"SOLO",G("#codeT").hidden=G("#copier").hidden=!Jn;let n=ot.find(r=>r.id===Ze),e=ot.filter((r,s)=>s&&r.pret).length;G("#joueurs").innerHTML=Array.from({length:bd},(r,s)=>{let a=ot[s];if(!a)return Jn?'<li class="vide">Place libre</li>':"";let o=[s===0&&Jn&&"h\xF4te",a.id===Ze&&"toi",a.micro&&"micro",a.tel&&"t\xE9l\xE9phone"].filter(Boolean).join(", ");return`<li style="--c:${Ii[a.c]}"><img src="${An["inst"+a.i]}" alt=""><div><b>${at(a.nom)}</b><span>${o||$n[a.i].nom}</span></div><em data-ping="${s?at(a.id):""}"></em>${s?`<strong class="${a.pret?"oui":""}">${a.pret?"Pr\xEAt":"Pas pr\xEAt"}</strong>`:""}</li>`}).join(""),Eg(),G("#instr").innerHTML=$n.map((r,s)=>{let a=ot.find(o=>o.i===s&&o.id!==Ze);return`<button data-i="${s}" aria-pressed="${n?.i===s}" ${a?`disabled title="Pris par ${at(a.nom)}"`:""}><img src="${An["inst"+s]}" alt=""><span>${r.nom}</span></button>`}).join("");for(let r of["mode","monde","vue"])Kn(`[data-${r==="monde"?"lieu":r}]`).forEach(s=>{s.setAttribute("aria-pressed",He[r]===s.dataset[r==="monde"?"lieu":r]),s.disabled=!It});G("#variante").value=He.variante,G("#variante").disabled=!It,G("#varianteT").textContent=r1[He.variante],G("#plus").open||=He.variante!=="aucune"||["voleur","traitre","aide","merle"].some(r=>He[r]);for(let r of Ag)G("#"+r).checked=He[r],G("#"+r).disabled=!It;G("#quiRegle").textContent=It?"":`R\xE9gl\xE9 par ${ot[0]?.nom??"l'h\xF4te"}`;let t=G("#go"),i=ot.length;t.textContent=It?i>1?`Se perdre \xE0 ${i}`:"Jouer seul":n?.pret?"Pr\xEAt !":"Je suis pr\xEAt",t.setAttribute("aria-pressed",!It&&!!n?.pret),t.disabled=!It&&!!ea,G("#attente").textContent=ea&&!W?`Partie en cours depuis ${Zr(ea.s)} \xE0 ${ea.n}. Tu joueras la prochaine.`:It?i>1?`${e} pr\xEAt${e>1?"s":""} sur ${i-1}`:Jn?"Envoie le lien \xE0 tes amis, ou entra\xEEne-toi avec trois personnages.":"Tu cherches trois personnages qui r\xE9pondent \xE0 tes appels.":`${ot[0]?.nom??"L'h\xF4te"} lance la partie.`,Cd(),wd(),gu()}var Ag=["controleur","voleur","traitre","aide","merle"],r1={aucune:"On s'entend normalement.",hasard:"Une variante tir\xE9e au sort, sans dire laquelle.",oreilles:"De temps en temps, chacun entend depuis les oreilles d'un autre.",bernard:"Un joueur de plus vous appelle. Personne ne l'a invit\xE9.",retard:"Les appels mettent 8 secondes \xE0 arriver."};function Cg(n){let e=W,t=e.joueurs,i=e.p,r=He.mode==="machine",s=t.find(f=>f.bernard),a=t.find(f=>f.id===n.traitre),o=!n.perdu||n.traitre===Ze,c=t.length-(s?1:0);n.perdu&&Qt("tampon",.4),sa("fin"),G("#fin").classList.toggle("perdu",!o),G("#temps").textContent=Zr(n.s),G("#finT").textContent=Li(n.perdu?"Partis en fum\xE9e apr\xE8s":r?"Fum\xE9e chass\xE9e en":"R\xE9unis en");let l=`${He.mode}_${He.vue}_${c}`,u=+Mt.lire("rec3_"+l,1e9),h=[];n.perdu||(h.push(n.s<u?u<1e9?`Record battu, avant c'\xE9tait ${Zr(u)}.`:"Premier temps avec ce r\xE9glage.":`Votre record : ${Zr(u)}.`),n.s<u&&Mt.ecrire("rec3_"+l,n.s)),e.S?.reveils.length&&h.push(`${e.S.reveils.length} lieu${e.S.reveils.length>1?"x":""} r\xE9veill\xE9${e.S.reveils.length>1?"s":""} sur ${i.reperes.length-2}.`),a&&h.push(`Le tra\xEEtre \xE9tait ${a.nom}${n.perdu?", et il a gagn\xE9":", et il a perdu"}.`),s&&h.push(`Vous \xE9tiez ${c}. Vous \xEAtes ${c+1}.`),G("#record").textContent=h.join(" ");let d=n.traces.map(f=>f.reduce((v,y,b)=>b?v+Math.hypot(y[1]-f[b-1][1],y[2]-f[b-1][2]):0,0)),p=t.map((f,v)=>v).filter(f=>!t[f].bot&&!t[f].bernard),m=f=>{let v=p.map(f),y=Math.max(...v);return p.length>1&&y>0&&v.filter(b=>b===y).length===1?p[v.indexOf(y)]:-1},x=[["March\xE9",f=>Math.round(d[f]),f=>`${Math.round(d[f])} m`],["Appels",f=>n.cris[f],f=>n.cris[f]],r?["Rapport\xE9",f=>n.rapport[f],f=>n.rapport[f]]:["Premier ami",f=>n.trouve[f]==null?0:1e6-n.trouve[f],f=>n.trouve[f]==null?"":Zr(n.trouve[f])],...e.ctl?[["En fum\xE9e",()=>0,f=>n.morts[f]||""]]:[]],g=x.map(f=>m(f[1]));G("#bilan").innerHTML=`<tr><th></th>${x.map(f=>`<th>${f[0]}</th>`).join("")}</tr>`+t.map((f,v)=>`<tr><td>${Ri(f)}<b>${at(f.nom)}</b></td>${x.map((y,b)=>`<td class="${g[b]===v?"top":""}">${f.bernard?b===1?n.cris[v]:"?":y[2](v)}</td>`).join("")}</tr>`).join(""),G("#rates").innerHTML=n.rates.map(f=>`<li>\xC0 ${Zr(f.s)}, <b>${at(f.a)}</b> et <b>${at(f.b)}</b> se sont crois\xE9s \xE0 ${String(f.d).replace(".",",")} m sans se trouver.</li>`).join(""),Rd(),G("#rejouer").hidden=!It,G("#retour").textContent=It?"Changer les r\xE9glages":"Revenir au salon",s1(i,t,n.traces,n.s,n.traceC)}var Q0=0;function s1(n,e,t,i,r=[]){let s=G("#carte"),a=s.getContext("2d"),o=s.width,c=o/2/117,l=p=>o/2+p*c,u=++Q0,h=performance.now(),d=p=>{if(u!==Q0||!G("#fin.actif"))return;let m=Math.min(1,(p-h)/6e3)*i,x=n.monde==="abysse",g=x?"#4b9a9c":"#7fae74";a.fillStyle=g,a.fillRect(0,0,o,o),a.strokeStyle="#dcc7a4",a.lineWidth=3*c,a.lineCap="round";for(let[v,y]of n.allees)a.beginPath(),a.moveTo(l(v.x),l(v.z)),a.lineTo(l(y.x),l(y.z)),a.stroke();let f={arbre:"#4c8450",tente:"#d8604a",stand:"#e0a458",lampe:"#f6dc8a",caisses:"#a9805c",ballot:"#e0bd62",banc:"#a9805c",corail:"#e8776a",algues:"#2c7a72",rocher:"#6f7f95",amphores:"#b5664a",meduse:"#f5b3d6"};for(let v of n.decors)f[v.type]&&(a.fillStyle=f[v.type],a.beginPath(),a.arc(l(v.x),l(v.z),(v.type==="arbre"?1.1:v.r)*c+1,0,7),a.fill());a.font='600 20px "Atkinson Hyperlegible", sans-serif',a.textAlign="center";for(let v of n.reperes)a.fillStyle=v.cle==="etang"?"#4d9fb0":"#16243b",a.beginPath(),a.arc(l(v.x),l(v.z),v.r*c,0,7),a.fill();{let v=r.filter(y=>y[0]<=m);if(v.length){a.setLineDash([3,9]),a.strokeStyle="#16243b",a.lineWidth=4,a.beginPath(),v.forEach((b,E)=>E?a.lineTo(l(b[1]),l(b[2])):a.moveTo(l(b[1]),l(b[2]))),a.stroke(),a.setLineDash([]);let y=v.at(-1);a.fillStyle="#16243b",a.beginPath(),a.arc(l(y[1]),l(y[2]),11,0,7),a.fill(),a.fillStyle="#fff",a.fillRect(l(y[1])-5,l(y[2])-2,10,4)}}e.forEach((v,y)=>{let b=t[y].filter(_=>_[0]<=m);if(!b.length)return;a.lineJoin="round";for(let[_,T]of[["#fff",9],[Ii[v.c],5]])a.strokeStyle=_,a.lineWidth=T,a.beginPath(),b.forEach((R,w)=>w?a.lineTo(l(R[1]),l(R[2])):a.moveTo(l(R[1]),l(R[2]))),a.stroke();let E=b.at(-1);a.fillStyle=Ii[v.c],a.strokeStyle="#fff",a.lineWidth=3,a.beginPath(),a.arc(l(E[1]),l(E[2]),10,0,7),a.fill(),a.stroke();let A=t[y][0];a.fillStyle="#fff",a.beginPath(),a.arc(l(A[1]),l(A[2]),6,0,7),a.fill()});for(let v of n.reperes){let y=Math.min(o-60,l(v.z)+v.r*c+21);a.lineWidth=5,a.strokeStyle=g,a.strokeText(v.nom,l(v.x),y),a.fillStyle="#16243b",a.fillText(v.nom,l(v.x),y)}m<i&&requestAnimationFrame(d)};requestAnimationFrame(d)}function Fd(){Rd();let n=qt;qt=null,Fn=null,es.clear(),ot=[],It=!1,ea=null,[...ts.keys()].forEach(Ed),Kr.clear(),gn&&(gn.getTracks().forEach(t=>t.stop()),gn=null,fi?.couper(),fi=null,Td()),n?.destroy();let e=new URL(location.href);e.searchParams.delete("salon"),ji.delete("salon"),history.replaceState(null,"",e),wg(),sa("accueil")}async function Bd(n,e){Mt.ecrire("nom",G("#nom").value.trim());let t=e.textContent;e.disabled=!0,e.textContent="Connexion...",Ad("playback");try{await kl(),oo(+Mt.lire("amb4",0)),Wl(+Mt.lire("mus",.6)),await a1,await n(),Mt.lire("vu5","")||Rg(),Lt&&xn({t:"etatJ",tel:!0})}catch(i){console.warn(i),qt?.destroy(),is(i.type==="peer-unavailable"?"Ce salon n'existe pas ou l'h\xF4te est parti.":"Connexion impossible. V\xE9rifie le r\xE9seau et r\xE9essaie.")}e.disabled=!1,e.textContent=t}function wg(){let n=ji.get("salon");G("#creer").hidden=G("#seul").hidden=G("#champCode").hidden=!!n,G("#codeSaisi").value=n||"",G("#rejoindre").textContent=n?`Rejoindre ${n.toUpperCase()}`:"Rejoindre",G("#rejoindre").classList.toggle("r",!!n)}function Rg(){let n=r=>`<img src="${An[r]}" alt="">`,e=Lt?"Le bouton blanc":"<kbd>E</kbd>",t=Lt?"le bouton":"<kbd>E</kbd>",i=He.mode==="machine";G("#texteRegles").innerHTML=Li(`<h2>L'histoire</h2><p class="hist">${He.monde==="abysse"?"Cette f\xEAte a tant fum\xE9 que la mer est mont\xE9e dessus.":"Cette f\xEAte br\xFBlait du charbon jour et nuit. Un soir, la fum\xE9e n'est plus repartie."} L'air est devenu rare, alors la Compagnie l'a vendu : <b>un billet, deux souffles</b>. Au centre du lieu dort la <b>Souffleuse</b>, une machine qui peut tout nettoyer. Elle ne marche pas au charbon mais \xE0 la main, et \xE0 plusieurs.</p>
<h2>${i?"Le but : r\xE9parer la Souffleuse":"Le but : se retrouver"}</h2>${i?`<ol><li>${n("o_engrenage")}<div><b>1. Trouver</b>Les pi\xE8ces brillent par terre, pr\xE8s des man\xE8ges. ${e} pour en ramasser une.</div></li><li>${n("m_rouage")}<div><b>2. Assembler</b>Pose-les sur l'\xE9tabli. Quand une paire est compl\xE8te, maintiens ${t}.</div></li><li>${n("m_phare")}<div><b>3. Installer</b>Porte l'objet \xE0 la Souffleuse. Chaque pi\xE8ce pos\xE9e \xE9claircit la fum\xE9e.</div></li><li>${n("m_chaudiere")}<div><b>4. D\xE9marrer</b>Tous ensemble, maintenez ${t}. Puis \xE0 table.</div></li></ol>`:"<p>Vous gagnez quand vous \xEAtes tous c\xF4te \xE0 c\xF4te.</p>"}
<div class="duo"><div><h2>Tes amis</h2><p>${Lt?"Le bouton rouge":"<kbd>A</kbd> ou clic"} fait jouer ton instrument : on entend de quel c\xF4t\xE9 tu es. C\xF4te \xE0 c\xF4te, vous jouez ensemble.</p><button class="b s p" data-son="ami">\xC9couter un ami</button></div><div><h2>Le Contr\xF4leur</h2><p>La Compagnie l'a laiss\xE9 l\xE0 pour \xE9conomiser l'air. La fum\xE9e l'a rendu aveugle : il suit le bruit. Ne bouge plus${Lt?"":", avance accroupi (<kbd>C</kbd>)"} ou grimpe sur une caisse. Deux trous dans ton billet et tu pars en fum\xE9e. Un ami peut partager son souffle \xE0 l'\xE9tabli.</p><button class="b s p" data-son="ctl">\xC9couter le Contr\xF4leur</button></div></div>
${i?`<p><b>Explore.</b> Pr\xE8s d'un man\xE8ge endormi, maintiens ${t} pour souffler la fum\xE9e : le lieu se r\xE9veille, refleurit, raconte un souvenir et montre une pi\xE8ce. ${Lt?"":"<kbd>Espace</kbd> pour sauter : "}${Lt?"En sautant ou en grimpant, on":"on"} voit plus loin de haut.</p>`:""}`),G("#regles").showModal(),G("#regles").scrollTop=0,Mt.ecrire("vu5",1),Kn("[data-son]").forEach(r=>{r.onclick=()=>{let s=r.dataset.son==="ami"?[["canard",.4,0]]:[["pasC",.35,0],["pasC",.35,600],["pince",.25,760],["pasC",.35,1200],["pasC",.35,1800],["pince",.25,1960]];for(let[a,o,c]of s)setTimeout(()=>Qt(a==="pasC"?$r(a):a,o),c)}})}G("#conteur").onclick=Pd;G("#saut").onclick=bg;G("#fermerRegles").onclick=()=>G("#regles").close();Kn(".voirRegles").forEach(n=>{n.onclick=Rg});G("#voirBilan").onclick=()=>{W?.banquet&&Cg(W.banquet.m)};var zd=+Mt.lire("mus",.6);function kd(n){n>0&&Mt.ecrire("musAvant",n),zd=n,Mt.ecrire("mus",n),Wl(n),G("#mus").value=n,Kn(".musique").forEach(e=>{e.setAttribute("aria-pressed",n>0),e.querySelector("span").textContent=n>0?"Musique : oui":"Musique : non"})}var Pg=()=>kd(zd>0?0:+Mt.lire("musAvant",.6)||.6);G("#mus").oninput=n=>kd(+n.target.value);Kn(".musique").forEach(n=>{n.onclick=Pg});kd(zd);G("#nom").value=Mt.lire("nom","");wg();document.body.dataset.ecran="accueil";G("#creer").onclick=n=>Bd(LM,n.currentTarget);G("#seul").onclick=n=>Bd(async()=>{It=!0,Ze="seul",Jn="",ot=[],Md(Ze,Nd()),Pi()},n.currentTarget);G("#formRejoindre").onsubmit=n=>{n.preventDefault();let e=G("#codeSaisi").value.trim();if(e.length!==4)return is("Le code fait 4 lettres.");Bd(()=>DM(e),G("#rejoindre"))};G("#instr").onclick=n=>{let e=n.target.closest("[data-i]");!e||e.disabled||(Qt($n[e.dataset.i].cle,.35),xn({t:"instr",i:+e.dataset.i}))};for(let n of["mode","monde","vue"]){let e=n==="monde"?"lieu":n;Kn(`[data-${e}]`).forEach(t=>{t.onclick=()=>{He[n]=t.dataset[e],Pi()}})}G("#variante").onchange=n=>{He.variante=n.target.value,Pi()};for(let n of Ag)G("#"+n).onchange=e=>{He[n]=e.target.checked,Pi()};G("#copier").onclick=async n=>{let e=new URL(location.href);e.searchParams.set("salon",Jn),e.searchParams.delete("decor");let t=n.currentTarget,i=t.textContent;if(Lt&&navigator.share){try{await navigator.share({title:"T'es o\xF9 ?",text:`Rejoins-moi dans le brouillard, salon ${Jn}`,url:e.href})}catch{}return}try{await navigator.clipboard.writeText(e),t.textContent="Lien copi\xE9"}catch{prompt("Copie ce lien :",e)}setTimeout(()=>{t.textContent=i},2e3)};Lt&&(G("#copier").textContent="Inviter");G("#micro").onclick=fg;G("#microJeu").onclick=dg;G("#go").onclick=()=>{It?ag():xn({t:"etatJ",pret:!ot.find(n=>n.id===Ze)?.pret})};G("#rejouer").onclick=ag;G("#retour").onclick=()=>{sa("salon"),Od()};Kn(".quitter").forEach(n=>{n.onclick=Fd});G("#sens").value=vo;G("#sens").oninput=n=>{vo=+n.target.value,Mt.ecrire("sens",vo)};G("#amb").value=Mt.lire("amb4",0);G("#amb").oninput=n=>{Mt.ecrire("amb4",n.target.value),oo(+n.target.value)};Kn("[data-decor]").forEach(n=>{n.setAttribute("aria-pressed",n.dataset.decor===na),n.tagName==="BUTTON"&&(n.onclick=()=>{Mt.ecrire("decor",n.dataset.decor),Mt.ecrire("qualite","beau");let e=new URL(location.href);e.searchParams.delete("decor"),location.href=e})});G("#test").onclick=async()=>{let n=G("#test"),e=n.textContent;Ad("playback"),await kl(),n.disabled=!0,Vl(0,1.6,0,0);for(let[t,i]of[[-4,"\xC0 gauche"],[4,"\xC0 droite"]]){n.textContent=i;let r=new Xn(t,1.6,-.5,{ref:3});r.jouer("canard"),await new Promise(s=>setTimeout(s,1300)),r.couper()}n.disabled=!1,n.textContent=e};addEventListener("resize",()=>{Zs(),gu()});var yd=[0,1,2,3,4,5].map(n=>"inst"+n).concat(Object.values(Zi).flat(),Object.keys(Zi),"billet","bocal"),An=Object.fromEntries(yd.map(n=>[n,"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="])),a1=(async()=>{Qf(ns),na==="papier"||Mt.lire("qualite")==="leger"?su("leger"):Zs(),na==="papier"?(jf(Math.min(devicePixelRatio,1.75)),An=await nd(yd),await id(He.monde)):(Yf(new Uint8Array(await(await fetch("modeles.bin.gz")).arrayBuffer())),An=ed(yd)),await document.fonts.ready,mg=!0,document.body.classList.add("charge"),!W&&document.body.dataset.ecran!=="fin"&&Cd(),ot.length&&Od()})().catch(n=>{console.error(n),is("Le d\xE9cor n'a pas pu se charger. Recharge la page.")});requestAnimationFrame(Mg);ji.has("test")&&(window.__jeu={moi:k,get partie(){return W},get salon(){return ot},get pings(){return ra},appeler:vu,envoyerMot:Ld,agir:xo,bocal:Id,A:Ff,R:au,voix:ts,demander:xn,get opts(){return He}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
