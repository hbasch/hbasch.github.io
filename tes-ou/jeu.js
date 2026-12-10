var Eg=Object.create;var vu=Object.defineProperty;var Ag=Object.getOwnPropertyDescriptor;var Cg=Object.getOwnPropertyNames;var wg=Object.getPrototypeOf,Rg=Object.prototype.hasOwnProperty;var Pg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Ar=(n,e)=>{for(var t in e)vu(n,t,{get:e[t],enumerable:!0})},Ig=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Cg(e))!Rg.call(n,r)&&r!==t&&vu(n,r,{get:()=>e[r],enumerable:!(i=Ag(e,r))||i.enumerable});return n};var Gd=(n,e,t)=>(t=n!=null?Eg(wg(n)):{},Ig(e||!n||!n.__esModule?vu(t,"default",{value:n,enumerable:!0}):t,n));var ff=Pg((wA,hf)=>{"use strict";var ie={};ie.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ie.localCName=ie.generateIdentifier();ie.splitLines=function(n){return n.trim().split(`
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
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=ie.writeExtmap(r)}),t};ie.parseRtpEncodingParameters=function(n){let e=[],t=ie.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=ie.matchPrefix(n,"a=ssrc:").map(u=>ie.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),a=s.length>0&&s[0].ssrc,o,c=ie.matchPrefix(n,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===a&&(o=c[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let h={ssrc:a,codecPayloadType:parseInt(u.parameters.apt,10)};a&&o&&(h.rtx={ssrc:o}),e.push(h),i&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:a,mechanism:r?"red+ulpfec":"red"},e.push(h))}}),e.length===0&&a&&e.push({ssrc:a});let l=ie.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(u=>{u.maxBitrate=l})),e};ie.parseRtcpParameters=function(n){let e={},t=ie.matchPrefix(n,"a=ssrc:").map(s=>ie.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=ie.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let r=ie.matchPrefix(n,"a=rtcp-mux");return e.mux=r.length>0,e};ie.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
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
`};ie.getDirection=function(n,e){let t=ie.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?ie.getDirection(e):"sendrecv"};ie.getKind=function(n){return ie.splitLines(n)[0].split(" ")[0].substring(2)};ie.isRejected=function(n){return n.split(" ",2)[1]==="0"};ie.parseMLine=function(n){let t=ie.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ie.parseOLine=function(n){let t=ie.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ie.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=ie.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof hf=="object"&&(hf.exports=ie)});var gp=0,qu=1,vp=2;var La=1,xp=2,Cs=3,xi=0,Dt=1,nn=2,Vi=0,ws=1,Lr=2,$u=3,Yu=4,_p=5;var Dr=100,yp=101,bp=102,Sp=103,Mp=104,Tp=200,Ep=201,Ap=202,Cp=203,Ju=204,Zu=205,wp=206,Rp=207,Pp=208,Ip=209,Lp=210,Dp=211,Np=212,Up=213,Fp=214,Xo=0,qo=1,$o=2,xs=3,Yo=4,Jo=5,Zo=6,Ko=7,Ku=0,Op=1,Bp=2,_i=0,ju=1,Qu=2,eh=3,th=4,nh=5,ih=6,rh=7;var sh=300,Nr=301,Rs=302,Mc=303,Tc=304,jo=1e3,fi=1001,Qo=1002,$t=1003,zp=1004;var Da=1005;var en=1006,Ec=1007;var ti=1008;var Ln=1009,ah=1010,oh=1011,Ps=1012,Ac=1013,ni=1014,Wn=1015,zt=1016,Cc=1017,wc=1018,Ur=1020,ch=35902,lh=35899,uh=1021,hh=1022,ii=1023,Oi=1026,Gi=1027,Rc=1028,Pc=1029,ur=1030,Ic=1031;var Lc=1033,Na=33776,Ua=33777,Fa=33778,Oa=33779,Dc=35840,Nc=35841,Uc=35842,Fc=35843,Oc=36196,Bc=37492,zc=37496,kc=37488,Hc=37489,Ba=37490,Vc=37491,Gc=37808,Wc=37809,Xc=37810,qc=37811,$c=37812,Yc=37813,Jc=37814,Zc=37815,Kc=37816,jc=37817,Qc=37818,el=37819,tl=37820,nl=37821,il=36492,rl=36494,sl=36495,al=36283,ol=36284,za=36285,cl=36286;var da=2300,ec=2301,Go=2302,ku=2303,Hu=2400,Vu=2401,Gu=2402;var kp=3200;var fh=0,Hp=1,Dn="",Qt="srgb",di="srgb-linear",pa="linear",ut="srgb";var Wo=7680;var Vp=519,Gp=512,Wp=513,Xp=514,dh=515,qp=516,$p=517,ph=518,mh=519,gh=35044;var vh="300 es",Gn=2e3,ma=2001;function Lg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yp(){let n=ga("canvas");return n.style.display="block",n}var Wd={},_s=null;function va(...n){let e="THREE."+n.shift();_s?_s("log",e,...n):console.log(e,...n)}function Jp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=Jp(n);let e="THREE."+n.shift();if(_s)_s("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=Jp(n);let e="THREE."+n.shift();if(_s)_s("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function fa(...n){let e=n.join(" ");e in Wd||(Wd[e]=!0,Oe(...n))}function Zp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Kp={[Xo]:Xo,[$o]:Zo,[Yo]:Yo,[xs]:Jo,[qo]:qo,[Zo]:$o,[Ko]:Ko,[Jo]:xs},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xu=Math.PI/180,tc=180/Math.PI;function Fr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Ng(n,e){return(n%e+e)%e}function _u(n,e,t){return(1-t)*n+t*e}function jp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ll(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qp(n,e){if(e.constructor===Float32Array)return n;let t=ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function em(n,e){if(e.constructor===Float32Array)return n;let t=ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],f=s[a+0],p=s[a+1],m=s[a+2],x=s[a+3];if(h!==x||c!==f||l!==p||u!==m){let g=c*f+l*p+u*m+h*x;g<0&&(f=-f,p=-p,m=-m,x=-x,g=-g);let d=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);d=Math.sin(d*v)/b,o=Math.sin(o*v)/b,c=c*d+f*o,l=l*d+p*o,u=u*d+m*o,h=h*d+x*o}else{c=c*d+f*o,l=l*d+p*o,u=u*d+m*o,h=h*d+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[a],f=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+u*h+c*p-l*f,e[t+1]=c*m+u*f+l*h-o*p,e[t+2]=l*m+u*p+o*f-c*h,e[t+3]=u*m-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),h=o(s/2),f=c(i/2),p=c(r/2),m=c(s/2);switch(a){case"XYZ":this._x=f*u*h+l*p*m,this._y=l*p*h-f*u*m,this._z=l*u*m+f*p*h,this._w=l*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+l*p*m,this._y=l*p*h-f*u*m,this._z=l*u*m-f*p*h,this._w=l*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-l*p*m,this._y=l*p*h+f*u*m,this._z=l*u*m+f*p*h,this._w=l*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-l*p*m,this._y=l*p*h+f*u*m,this._z=l*u*m-f*p*h,this._w=l*u*h+f*p*m;break;case"YZX":this._x=f*u*h+l*p*m,this._y=l*p*h+f*u*m,this._z=l*u*m-f*p*h,this._w=l*u*h-f*p*m;break;case"XZY":this._x=f*u*h-l*p*m,this._y=l*p*h-f*u*m,this._z=l*u*m+f*p*h,this._w=l*u*h+f*p*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yu.copy(this).projectOnVector(e),this.sub(yu)}reflect(e){return this.sub(yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yu=new U,Xd=new mi,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],p=i[5],m=i[8],x=r[0],g=r[3],d=r[6],v=r[1],b=r[4],y=r[7],A=r[2],E=r[5],_=r[8];return s[0]=a*x+o*v+c*A,s[3]=a*g+o*b+c*E,s[6]=a*d+o*y+c*_,s[1]=l*x+u*v+h*A,s[4]=l*g+u*b+h*E,s[7]=l*d+u*y+h*_,s[2]=f*x+p*v+m*A,s[5]=f*g+p*b+m*E,s[8]=f*d+p*y+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*s,p=l*s-a*c,m=t*h+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(r*l-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=f*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return fa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bu.makeScale(e,t)),this}rotate(e){return fa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bu.makeRotation(-e)),this}translate(e,t){return fa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bu=new Ve,qd=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ug(){let n={enabled:!0,workingColorSpace:di,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ut&&(r.r=Fi(r.r),r.g=Fi(r.g),r.b=Fi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(r.r=vs(r.r),r.g=vs(r.g),r.b=vs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Dn?pa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[di]:{primaries:e,whitePoint:i,transfer:pa,toXYZ:qd,fromXYZ:$d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:qd,fromXYZ:$d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var et=Ug();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qr,nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qr===void 0&&(Qr=ga("canvas")),Qr.width=e.width,Qr.height=e.height;let r=Qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ga("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Fi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fg=0,ys=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Su(r[a].image)):s.push(Su(r[a]))}else s=Su(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Og=0,Mu=new U,tn=class n extends pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=fi,r=fi,s=en,a=ti,o=ii,c=Ln,l=n.DEFAULT_ANISOTROPY,u=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Fr(),this.name="",this.source=new ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mu).x}get height(){return this.source.getSize(Mu).y}get depth(){return this.source.getSize(Mu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jo:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jo:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=sh;tn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],m=c[9],x=c[2],g=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(p+1)/2,A=(d+1)/2,E=(u+f)/4,_=(h+x)/4,T=(m+g)/4;return b>y&&b>A?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=E/i,s=_/i):y>A?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=T/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=_/s,r=T/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends pi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new tn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ys(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ct=class extends ic{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xa=class extends tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,c,l,u,h,f,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,u,h,f,p,m,x,g)}set(e,t,i,r,s,a,o,c,l,u,h,f,p,m,x,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/es.setFromMatrixColumn(e,0).length(),s=1/es.setFromMatrixColumn(e,1).length(),a=1/es.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*u,p=a*h,m=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+m*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,m=l*u,x=l*h;t[0]=f+x*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,m=l*u,x=l*h;t[0]=f-x*o,t[4]=-a*h,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,p=a*h,m=o*u,x=o*h;t[0]=c*u,t[4]=m*l-p,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,m=o*c,x=o*l;t[0]=c*u,t[4]=x-f*h,t[8]=m*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*c,p=a*l,m=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=a*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bg,e,zg)}lookAt(e,t,i){let r=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ki.crossVectors(i,Cn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ki.crossVectors(i,Cn)),Ki.normalize(),_o.crossVectors(Cn,Ki),r[0]=Ki.x,r[4]=_o.x,r[8]=Cn.x,r[1]=Ki.y,r[5]=_o.y,r[9]=Cn.y,r[2]=Ki.z,r[6]=_o.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],p=i[13],m=i[2],x=i[6],g=i[10],d=i[14],v=i[3],b=i[7],y=i[11],A=i[15],E=r[0],_=r[4],T=r[8],P=r[12],w=r[1],I=r[5],O=r[9],X=r[13],D=r[2],G=r[6],$=r[10],H=r[14],re=r[3],V=r[7],te=r[11],ne=r[15];return s[0]=a*E+o*w+c*D+l*re,s[4]=a*_+o*I+c*G+l*V,s[8]=a*T+o*O+c*$+l*te,s[12]=a*P+o*X+c*H+l*ne,s[1]=u*E+h*w+f*D+p*re,s[5]=u*_+h*I+f*G+p*V,s[9]=u*T+h*O+f*$+p*te,s[13]=u*P+h*X+f*H+p*ne,s[2]=m*E+x*w+g*D+d*re,s[6]=m*_+x*I+g*G+d*V,s[10]=m*T+x*O+g*$+d*te,s[14]=m*P+x*X+g*H+d*ne,s[3]=v*E+b*w+y*D+A*re,s[7]=v*_+b*I+y*G+A*V,s[11]=v*T+b*O+y*$+A*te,s[15]=v*P+b*X+y*H+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],m=e[3],x=e[7],g=e[11],d=e[15],v=c*p-l*f,b=o*p-l*h,y=o*f-c*h,A=a*p-l*u,E=a*f-c*u,_=a*h-o*u;return t*(x*v-g*b+d*y)-i*(m*v-g*A+d*E)+r*(m*b-x*A+d*_)-s*(m*y-x*E+g*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(s*u-o*c)+r*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],m=e[12],x=e[13],g=e[14],d=e[15],v=t*o-i*a,b=t*c-r*a,y=t*l-s*a,A=i*c-r*o,E=i*l-s*o,_=r*l-s*c,T=u*x-h*m,P=u*g-f*m,w=u*d-p*m,I=h*g-f*x,O=h*d-p*x,X=f*d-p*g,D=v*X-b*O+y*I+A*w-E*P+_*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return e[0]=(o*X-c*O+l*I)*G,e[1]=(r*O-i*X-s*I)*G,e[2]=(x*_-g*E+d*A)*G,e[3]=(f*E-h*_-p*A)*G,e[4]=(c*w-a*X-l*P)*G,e[5]=(t*X-r*w+s*P)*G,e[6]=(g*y-m*_-d*b)*G,e[7]=(u*_-f*y+p*b)*G,e[8]=(a*O-o*w+l*T)*G,e[9]=(i*w-t*O-s*T)*G,e[10]=(m*E-x*y+d*v)*G,e[11]=(h*y-u*E-p*v)*G,e[12]=(o*P-a*I-c*T)*G,e[13]=(t*I-i*P+r*T)*G,e[14]=(x*b-m*A-g*v)*G,e[15]=(u*A-h*b+f*v)*G,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,f=s*l,p=s*u,m=s*h,x=a*u,g=a*h,d=o*h,v=c*l,b=c*u,y=c*h,A=i.x,E=i.y,_=i.z;return r[0]=(1-(x+d))*A,r[1]=(p+y)*A,r[2]=(m-b)*A,r[3]=0,r[4]=(p-y)*E,r[5]=(1-(f+d))*E,r[6]=(g+v)*E,r[7]=0,r[8]=(m+b)*_,r[9]=(g-v)*_,r[10]=(1-(f+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=es.set(r[0],r[1],r[2]).length(),o=es.set(r[4],r[5],r[6]).length(),c=es.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Kn.copy(this);let l=1/a,u=1/o,h=1/c;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,t.setFromRotationMatrix(Kn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,r,s,a,o=Gn,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r),m,x;if(c)m=s/(a-s),x=a*s/(a-s);else if(o===Gn)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===ma)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Gn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r),m,x;if(c)m=1/(a-s),x=a/(a-s);else if(o===Gn)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===ma)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},es=new U,Kn=new dt,Bg=new U(0,0,0),zg=new U(1,1,1),Ki=new U,_o=new U,Cn=new U,Yd=new dt,Jd=new mi,nr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nr.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kg=0,Zd=new U,ts=new mi,Pi=new dt,yo=new U,ia=new U,Hg=new U,Vg=new mi,Kd=new U(1,0,0),jd=new U(0,1,0),Qd=new U(0,0,1),ep={type:"added"},Gg={type:"removed"},ns={type:"childadded",child:null},Tu={type:"childremoved",child:null},Rn=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new nr,i=new mi,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ve}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(Qd,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(Qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yo.copy(e):yo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(ia,yo,this.up):Pi.lookAt(yo,ia,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),ts.setFromRotationMatrix(Pi),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ep),ns.child=e,this.dispatchEvent(ns),ns.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),Tu.child=e,this.dispatchEvent(Tu),Tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ep),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,Hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,Vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rn.DEFAULT_UP=new U(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mt=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wg={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),d=this._getHandJoint(l,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;l.inputState.pinching&&f>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},bo={h:0,s:0,l:0};function Eu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=Ng(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Eu(a,s,e+1/3),this.g=Eu(a,s,e),this.b=Eu(a,s,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=Qt){function i(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=tm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return et.workingToColorSpace(on.copy(this),e),Math.round(tt(on.r*255,0,255))*65536+Math.round(tt(on.g*255,0,255))*256+Math.round(tt(on.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(on.copy(this),t);let i=on.r,r=on.g,s=on.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Qt){et.workingToColorSpace(on.copy(this),e);let t=on.r,i=on.g,r=on.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(bo);let i=_u(ji.h,bo.h,t),r=_u(ji.s,bo.s,t),s=_u(ji.l,bo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Be;Be.NAMES=tm;var Ss=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nr,this.environmentIntensity=1,this.environmentRotation=new nr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new U,Ii=new U,Au=new U,Li=new U,is=new U,rs=new U,tp=new U,Cu=new U,wu=new U,Ru=new U,Pu=new yt,Iu=new yt,Lu=new yt,Ui=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),jn.subVectors(e,t),r.cross(jn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){jn.subVectors(r,t),Ii.subVectors(i,t),Au.subVectors(e,t);let a=jn.dot(jn),o=jn.dot(Ii),c=jn.dot(Au),l=Ii.dot(Ii),u=Ii.dot(Au),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(l*c-o*u)*f,m=(a*u-o*c)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Li.x),c.addScaledVector(a,Li.y),c.addScaledVector(o,Li.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return Pu.setScalar(0),Iu.setScalar(0),Lu.setScalar(0),Pu.fromBufferAttribute(e,t),Iu.fromBufferAttribute(e,i),Lu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Pu,s.x),a.addScaledVector(Iu,s.y),a.addScaledVector(Lu,s.z),a}static isFrontFacing(e,t,i,r){return jn.subVectors(i,t),Ii.subVectors(e,t),jn.cross(Ii).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),jn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;is.subVectors(r,i),rs.subVectors(s,i),Cu.subVectors(e,i);let c=is.dot(Cu),l=rs.dot(Cu);if(c<=0&&l<=0)return t.copy(i);wu.subVectors(e,r);let u=is.dot(wu),h=rs.dot(wu);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(is,a);Ru.subVectors(e,s);let p=is.dot(Ru),m=rs.dot(Ru);if(m>=0&&p<=m)return t.copy(s);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(rs,o);let g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return tp.subVectors(s,r),o=(h-u)/(h-u+(p-m)),t.copy(r).addScaledVector(tp,o);let d=1/(g+x+f);return a=x*d,o=f*d,t.copy(i).addScaledVector(is,a).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(s,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),So.copy(i.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),Mo.subVectors(this.max,ra),ss.subVectors(e.a,ra),as.subVectors(e.b,ra),os.subVectors(e.c,ra),Qi.subVectors(as,ss),er.subVectors(os,as),Cr.subVectors(ss,os);let t=[0,-Qi.z,Qi.y,0,-er.z,er.y,0,-Cr.z,Cr.y,Qi.z,0,-Qi.x,er.z,0,-er.x,Cr.z,0,-Cr.x,-Qi.y,Qi.x,0,-er.y,er.x,0,-Cr.y,Cr.x,0];return!Du(t,ss,as,os,Mo)||(t=[1,0,0,0,1,0,0,0,1],!Du(t,ss,as,os,Mo))?!1:(To.crossVectors(Qi,er),t=[To.x,To.y,To.z],Du(t,ss,as,os,Mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,So=new gi,ss=new U,as=new U,os=new U,Qi=new U,er=new U,Cr=new U,ra=new U,Mo=new U,To=new U,wr=new U;function Du(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){wr.fromArray(n,s);let o=r.x*Math.abs(wr.x)+r.y*Math.abs(wr.y)+r.z*Math.abs(wr.z),c=e.dot(wr),l=t.dot(wr),u=i.dot(wr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Lt=new U,Eo=new Re,Xg=0,Et=class extends pi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gh,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?ll(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix3(e),this.setXY(t,Eo.x,Eo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):em(e,this.array)}};var ya=class extends Et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ba=class extends Et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends Et{constructor(e,t,i){super(new Float32Array(e),t,i)}},qg=new gi,sa=new U,Nu=new U,ir=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(sa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(Nu)),this.expandByPoint(sa.copy(e.center).sub(Nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$g=0,Vn=new dt,Uu=new Rn,cs=new U,wn=new gi,aa=new gi,qt=new U,Ot=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lg(e)?ba:ya)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return Uu.lookAt(e),Uu.updateMatrix(),this.applyMatrix4(Uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(wn.min,aa.min),wn.expandByPoint(qt),qt.addVectors(wn.max,aa.max),wn.expandByPoint(qt)):(wn.expandByPoint(aa.min),wn.expandByPoint(aa.max))}wn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(qt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)qt.fromBufferAttribute(o,l),c&&(cs.fromBufferAttribute(e,l),qt.add(cs)),r=Math.max(r,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Et(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new U,c[P]=new U;let u=new U,h=new U,f=new U,p=new Re,m=new Re,x=new Re,g=new U,d=new U;function v(P,w,I){l[P]=l[w]=l[I]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,I),p.fromBufferAttribute(s,P),m.fromBufferAttribute(s,w),x.fromBufferAttribute(s,I),h.sub(u),f.sub(u),m.sub(p),x.sub(p);let O=1/(m.x*x.y-x.x*m.y);isFinite(O)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(O),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(O),o[P].add(g),o[w].add(g),o[I].add(g),c[P].add(d),c[w].add(d),c[I].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,w=b.length;P<w;++P){let I=b[P],O=I.start,X=I.count;for(let D=O,G=O+X;D<G;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new U,A=new U,E=new U,_=new U;function T(P){E.fromBufferAttribute(r,P),_.copy(E);let w=o[P];y.copy(w),y.sub(E.multiplyScalar(E.dot(w))).normalize(),A.crossVectors(_,w);let O=A.dot(c[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,O)}for(let P=0,w=i.count;P<w;++P)l[P]&&T(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new U,s=new U,a=new U,o=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),p=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let d=0;d<u;d++)f[m++]=l[p++]}return new Et(f,u,h)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=Fr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=np(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=np(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function np(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Fr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var vn=new U,Sa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?ll(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):em(e,this.data.array)}},Fu=new U,Yg=new U,Jg=new Ve,ei=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Fu.subVectors(i,t).cross(Yg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Fu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Jg.getNormalMatrix(e),r=this.coplanarPoint(Fu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zg=0,rr=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=ws,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ju,this.blendDst=Zu,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vi=class extends rr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ls,oa=new U,us=new U,hs=new U,fs=new Re,ca=new Re,nm=new dt,Ao=new U,la=new U,Co=new U,ip=new Re,Ou=new Re,rp=new Re,Bi=class extends Rn{constructor(e=new vi){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sc(t,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new Sa(i,3,0,!1)),ls.setAttribute("uv",new Sa(i,2,3,!1))}this.geometry=ls,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),nm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-hs.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;wo(Ao.set(-.5,-.5,0),hs,a,us,r,s),wo(la.set(.5,-.5,0),hs,a,us,r,s),wo(Co.set(.5,.5,0),hs,a,us,r,s),ip.set(0,0),Ou.set(1,0),rp.set(1,1);let o=e.ray.intersectTriangle(Ao,la,Co,!1,oa);if(o===null&&(wo(la.set(-.5,.5,0),hs,a,us,r,s),Ou.set(0,1),o=e.ray.intersectTriangle(Ao,Co,la,!1,oa),o===null))return;let c=e.ray.origin.distanceTo(oa);c<e.near||c>e.far||t.push({distance:c,point:oa.clone(),uv:Ui.getInterpolation(oa,Ao,la,Co,ip,Ou,rp,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function wo(n,e,t,i,r,s){fs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ca.x=s*fs.x-r*fs.y,ca.y=r*fs.x+s*fs.y):ca.copy(fs),n.copy(e),n.x+=ca.x,n.y+=ca.y,n.applyMatrix4(nm)}var Ni=new U,Bu=new U,Ro=new U,Po=new U,ac=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Bu.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),Po.copy(this.origin).sub(Bu);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ro),o=Po.dot(this.direction),c=-Po.dot(Ro),l=Po.lengthSq(),u=Math.abs(1-a*a),h,f,p,m;if(u>0)if(h=a*c-o,f=a*o-c,m=s*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Bu).addScaledVector(Ro,f),p}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let i=Ni.dot(this.direction),r=Ni.dot(Ni)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,d=i.x-a.x,v=i.y-a.y,b=i.z-a.z,y=Math.abs(c),A=Math.abs(l),E=Math.abs(u),_,T,P,w,I,O,X,D,G,$,H,re;if(y>=A&&y>=E?(P=c,O=h,G=m,re=d,c>=0?(_=l,T=u,w=f,I=p,X=x,D=g,$=v,H=b):(_=u,T=l,w=p,I=f,X=g,D=x,$=b,H=v)):A>=E?(P=l,O=f,G=x,re=v,l>=0?(_=u,T=c,w=p,I=h,X=g,D=m,$=b,H=d):(_=c,T=u,w=h,I=p,X=m,D=g,$=d,H=b)):(P=u,O=p,G=g,re=b,u>=0?(_=c,T=l,w=h,I=f,X=m,D=x,$=d,H=v):(_=l,T=c,w=f,I=h,X=x,D=m,$=v,H=d)),P===0)return null;let V=_/P,te=T/P,ne=1/P,Se=w-V*O,Ne=I-te*O,Z=X-V*G,me=D-te*G,be=$-V*re,Ie=H-te*re,ve=be*me-Ie*Z,He=Se*Ie-Ne*be,At=Z*Ne-me*Se;if(r){if(ve<0||He<0||At<0)return null}else if((ve<0||He<0||At<0)&&(ve>0||He>0||At>0))return null;let De=ve+He+At;if(De===0)return null;let rt=ne*(ve*O+He*G+At*re);return(De>0?rt<0:rt>0)?null:this.at(rt/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ms=class extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sp=new dt,Rr=new ac,Io=new ir,ap=new U,Lo=new U,Do=new U,No=new U,zu=new U,Uo=new U,op=new U,Fo=new U,nt=class extends Rn{constructor(e=new Ot,t=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Uo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],h=s[c];u!==0&&(zu.fromBufferAttribute(h,e),a?Uo.addScaledVector(zu,u):Uo.addScaledVector(zu.sub(t),u))}t.add(Uo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Rr.copy(e.ray).recast(e.near),!(Io.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(Io,ap)===null||Rr.origin.distanceToSquared(ap)>(e.far-e.near)**2))&&(sp.copy(s).invert(),Rr.copy(e.ray).applyMatrix4(sp),!(i.boundingBox!==null&&Rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],d=a[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,A=b;y<A;y+=3){let E=o.getX(y),_=o.getX(y+1),T=o.getX(y+2);r=Oo(this,d,e,i,l,u,h,E,_,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let v=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);r=Oo(this,a,e,i,l,u,h,v,b,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],d=a[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,A=b;y<A;y+=3){let E=y,_=y+1,T=y+2;r=Oo(this,d,e,i,l,u,h,E,_,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let v=g,b=g+1,y=g+2;r=Oo(this,a,e,i,l,u,h,v,b,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Kg(n,e,t,i,r,s,a,o){let c;if(e.side===Dt?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===xi,o),c===null)return null;Fo.copy(o),Fo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Fo);return l<t.near||l>t.far?null:{distance:l,point:Fo.clone(),object:n}}function Oo(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Lo),n.getVertexPosition(c,Do),n.getVertexPosition(l,No);let u=Kg(n,e,t,i,Lo,Do,No,op);if(u){let h=new U;Ui.getBarycoord(op,Lo,Do,No,h),r&&(u.uv=Ui.getInterpolatedAttribute(r,o,c,l,h,new Re)),s&&(u.uv1=Ui.getInterpolatedAttribute(s,o,c,l,h,new Re)),a&&(u.normal=Ui.getInterpolatedAttribute(a,o,c,l,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};Ui.getNormal(Lo,Do,No,f.normal),u.face=f,u.barycoord=h}return u}var Ma=class extends tn{constructor(e=null,t=1,i=1,r,s,a,o,c,l=$t,u=$t,h,f){super(null,a,o,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class extends Et{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new dt,cp=new dt,Bo=[],lp=new gi,jg=new dt,ua=new nt,ha=new ir,Ta=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,jg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ds),lp.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(lp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ds),ha.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(i),e.ray.intersectsSphere(ha)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ds),cp.multiplyMatrices(i,ds),ua.matrixWorld=cp,ua.raycast(e,Bo);for(let a=0,o=Bo.length;a<o;a++){let c=Bo[a];c.instanceId=s,c.object=this,t.push(c)}Bo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ma(new Float32Array(r*this.count),r,this.count,Rc,Wn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pr=new ir,Qg=new Re(.5,.5),zo=new U,Ir=class{constructor(e=new ei,t=new ei,i=new ei,r=new ei,s=new ei,a=new ei){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gn,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],p=s[7],m=s[8],x=s[9],g=s[10],d=s[11],v=s[12],b=s[13],y=s[14],A=s[15];if(r[0].setComponents(l-a,p-u,d-m,A-v).normalize(),r[1].setComponents(l+a,p+u,d+m,A+v).normalize(),r[2].setComponents(l+o,p+h,d+x,A+b).normalize(),r[3].setComponents(l-o,p-h,d-x,A-b).normalize(),i)r[4].setComponents(c,f,g,y).normalize(),r[5].setComponents(l-c,p-f,d-g,A-y).normalize();else if(r[4].setComponents(l-c,p-f,d-g,A-y).normalize(),t===Gn)r[5].setComponents(l+c,p+f,d+g,A+y).normalize();else if(t===ma)r[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);let t=Qg.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(zo.x=r.normal.x>0?e.max.x:e.min.x,zo.y=r.normal.y>0?e.max.y:e.min.y,zo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},up=new dt,oc=class n{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];up.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ir),i[r].setFromProjectionMatrix(up,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ir),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ea=class extends tn{constructor(e=[],t=Nr,i,r,s,a,o,c,l,u){super(e,t,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sr=class extends tn{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends tn{constructor(e,t,i=ni,r,s,a,o=$t,c=$t,l,u=Oi,h=1){if(u!==Oi&&u!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Aa=class extends zi{constructor(e,t=ni,i=Nr,r,s,a=$t,o=$t,c,l=Oi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ca=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ts=class n extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,p=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function m(x,g,d,v,b,y,A,E,_,T,P){let w=y/_,I=A/T,O=y/2,X=A/2,D=E/2,G=_+1,$=T+1,H=0,re=0,V=new U;for(let te=0;te<$;te++){let ne=te*I-X;for(let Se=0;Se<G;Se++){let Ne=Se*w-O;V[x]=Ne*v,V[g]=ne*b,V[d]=D,l.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[d]=E>0?1:-1,u.push(V.x,V.y,V.z),h.push(Se/_),h.push(1-te/T),H+=1}}for(let te=0;te<T;te++)for(let ne=0;ne<_;ne++){let Se=f+ne+G*te,Ne=f+ne+G*(te+1),Z=f+(ne+1)+G*(te+1),me=f+(ne+1)+G*te;c.push(Se,Ne,me),c.push(Ne,Z,me),re+=6}o.addGroup(p,re,P),p+=re,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wa=class n extends Ot{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new U,u=new Re;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=i+h/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var cc=class n extends Ot{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),l(i),u(),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(s.slice(),3)),this.setAttribute("uv",new gt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new U,y=new U,A=new U;for(let E=0;E<t.length;E+=3)p(t[E+0],b),p(t[E+1],y),p(t[E+2],A),c(b,y,A,v)}function c(v,b,y,A){let E=A+1,_=[];for(let T=0;T<=E;T++){_[T]=[];let P=v.clone().lerp(y,T/E),w=b.clone().lerp(y,T/E),I=E-T;for(let O=0;O<=I;O++)O===0&&T===E?_[T][O]=P:_[T][O]=P.clone().lerp(w,O/I)}for(let T=0;T<E;T++)for(let P=0;P<2*(E-T)-1;P++){let w=Math.floor(P/2);P%2===0?(f(_[T][w+1]),f(_[T+1][w]),f(_[T][w])):(f(_[T][w+1]),f(_[T+1][w+1]),f(_[T+1][w]))}}function l(v){let b=new U;for(let y=0;y<s.length;y+=3)b.x=s[y+0],b.y=s[y+1],b.z=s[y+2],b.normalize().multiplyScalar(v),s[y+0]=b.x,s[y+1]=b.y,s[y+2]=b.z}function u(){let v=new U;for(let b=0;b<s.length;b+=3){v.x=s[b+0],v.y=s[b+1],v.z=s[b+2];let y=g(v)/2/Math.PI+.5,A=d(v)/Math.PI+.5;a.push(y,1-A)}m(),h()}function h(){for(let v=0;v<a.length;v+=6){let b=a[v+0],y=a[v+2],A=a[v+4],E=Math.max(b,y,A),_=Math.min(b,y,A);E>.9&&_<.1&&(b<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function p(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function m(){let v=new U,b=new U,y=new U,A=new U,E=new Re,_=new Re,T=new Re;for(let P=0,w=0;P<s.length;P+=9,w+=6){v.set(s[P+0],s[P+1],s[P+2]),b.set(s[P+3],s[P+4],s[P+5]),y.set(s[P+6],s[P+7],s[P+8]),E.set(a[w+0],a[w+1]),_.set(a[w+2],a[w+3]),T.set(a[w+4],a[w+5]),A.copy(v).add(b).add(y).divideScalar(3);let I=g(A);x(E,w+0,v,I),x(_,w+2,b,I),x(T,w+4,y,I)}}function x(v,b,y,A){A<0&&v.x===1&&(a[b]=v.x-1),y.x===0&&y.z===0&&(a[b]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ki=class n extends cc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Bt=class n extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,h=e/o,f=t/c,p=[],m=[],x=[],g=[];for(let d=0;d<u;d++){let v=d*f-a;for(let b=0;b<l;b++){let y=b*h-s;m.push(y,-v,0),x.push(0,0,1),g.push(b/o),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<o;v++){let b=v+l*d,y=v+l*(d+1),A=v+1+l*(d+1),E=v+1+l*d;p.push(b,y,E),p.push(y,A,E)}this.setIndex(p),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hi=class n extends Ot{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new U,f=new U,p=[],m=[],x=[],g=[];for(let d=0;d<=i;d++){let v=[],b=d/i,y=a+b*o,A=e*Math.cos(y),E=Math.sqrt(e*e-A*A),_=0;d===0&&a===0?_=.5/t:d===i&&c===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let P=T/t,w=r+P*s;h.x=-E*Math.cos(w),h.y=A,h.z=E*Math.sin(w),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(P+_,1-b),v.push(l++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){let b=u[d][v+1],y=u[d][v],A=u[d+1][v],E=u[d+1][v+1];(d!==0||a>0)&&p.push(b,y,E),(d!==i-1||c<Math.PI)&&p.push(y,A,E)}this.setIndex(p),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Or(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(hp(r))r.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(hp(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=Or(n[t]);for(let r in i)e[r]=i[r]}return e}function hp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ev(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Br={clone:Or,merge:ln},tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tv,this.fragmentShader=nv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=ev(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(r.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lc=class extends Ze{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var uc=class extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hc=class extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ko(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ar=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fc=class extends ar{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vu:s=e,o=2*t-i;break;case Gu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Vu:a=e,c=2*i-t;break;case Gu:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),x=m*m,g=x*m,d=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-p)*g+(1.5+p)*x+.5*m,y=p*g-p*x;for(let A=0;A!==o;++A)s[A]=d*a[u+A]+v*a[l+A]+b*a[c+A]+y*a[h+A];return s}},dc=class extends ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[l+f]*h+a[c+f]*u;return s}},pc=class extends ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mc=class extends ar{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-t)/(r-t),x=1-m;for(let g=0;g!==o;++g)s[g]=a[l+g]*x+a[c+g]*m;return s}let f=o*2,p=e-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],d=p*f+m*2,v=h[d],b=h[d+1],y=e*f+m*2,A=u[y],E=u[y+1],_=rv(i,t,v,A,r);s[m]=im(_,x,b,E,g)}return s}};function im(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function iv(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function rv(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=im(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let c=iv(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var In=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ko(e.settings)&&(i.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case da:t=this.InterpolantFactoryMethodDiscrete;break;case ec:t=this.InterpolantFactoryMethodLinear;break;case Go:t=this.InterpolantFactoryMethodSmooth;break;case ku:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return ku}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ko(this.settings)&&(fp(this.settings.inTangents,e),fp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ko(this.settings)&&(dp(this.settings.inTangents,e),dp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Dg(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Go,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,f=h-i,p=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[p+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,ko(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function fp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function dp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=ec;var or=class extends In{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=da;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends In{constructor(e,t,i,r){super(e,t,i,r)}};gc.prototype.ValueTypeName="color";var vc=class extends In{constructor(e,t,i,r){super(e,t,i,r)}};vc.prototype.ValueTypeName="number";var xc=class extends ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)mi.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ra=class extends In{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends In{constructor(e,t,i){super(e,t,i)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=da;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends In{constructor(e,t,i,r){super(e,t,i,r)}};_c.prototype.ValueTypeName="vector";var yc=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],m=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rm=new yc,bc=class{constructor(e){this.manager=e!==void 0?e:rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=new U,Vo=new mi,hi=new U,Pa=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ho,Vo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Vo,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ho,Vo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Vo,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tr=new U,pp=new Re,mp=new Re,cn=class extends Pa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,t){return this.getViewBounds(e,pp,mp),t.subVectors(mp,pp)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Es=class extends Pa{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var lr=class extends Ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ms=-90,gs=1,As=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cn(ms,gs,e,t);r.layers=this.layers,this.add(r);let s=new cn(ms,gs,e,t);s.layers=this.layers,this.add(s);let a=new cn(ms,gs,e,t);a.layers=this.layers,this.add(a);let o=new cn(ms,gs,e,t);o.layers=this.layers,this.add(o);let c=new cn(ms,gs,e,t);c.layers=this.layers,this.add(c);let l=new cn(ms,gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Sc=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ia=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=sv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function sv(){this._document.hidden===!1&&this.reset()}var _h="\\[\\]\\.:\\/",av=new RegExp("["+_h+"]","g"),yh="[^"+_h+"]",ov="[^"+_h.replace("\\.","")+"]",cv=/((?:WC+[\/:])*)/.source.replace("WC",yh),lv=/(WCOD+)?/.source.replace("WCOD",ov),uv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),fv=new RegExp("^"+cv+lv+uv+hv+"$"),dv=["material","materials","bones","map"],Wu=class{constructor(e,t,i){let r=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(av,"")}static parseTrackName(e){let t=fv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);dv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Wu;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);var Xu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};function bh(n,e,t,i){let r=pv(i);switch(t){case uh:return n*e;case Rc:return n*e/r.components*r.byteLength;case Pc:return n*e/r.components*r.byteLength;case ur:return n*e*2/r.components*r.byteLength;case Ic:return n*e*2/r.components*r.byteLength;case hh:return n*e*3/r.components*r.byteLength;case ii:return n*e*4/r.components*r.byteLength;case Lc:return n*e*4/r.components*r.byteLength;case Na:case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nc:case Fc:return Math.max(n,16)*Math.max(e,8)/4;case Dc:case Uc:return Math.max(n,8)*Math.max(e,8)/2;case Oc:case Bc:case kc:case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zc:case Ba:case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case il:case rl:case sl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case al:case ol:return Math.ceil(n/4)*Math.ceil(e/4)*8;case za:case cl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pv(n){switch(n){case Ln:case ah:return{byteLength:1,components:1};case Ps:case oh:case zt:return{byteLength:2,components:1};case Cc:case wc:return{byteLength:2,components:4};case ni:case Ac:case Wn:return{byteLength:4,components:1};case ch:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Am(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function gv(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){let m=h[f],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){let x=h[p];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var vv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xv=`#ifdef USE_ALPHAHASH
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
#endif`,_v=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mv=`#ifdef USE_AOMAP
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
#endif`,Tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ev=`#ifdef USE_BATCHING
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
#endif`,Av=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pv=`#ifdef USE_IRIDESCENCE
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
#endif`,Iv=`#ifdef USE_BUMPMAP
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
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kv=`#define PI 3.141592653589793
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
} // validated`,Hv=`vec3 transformedNormal = objectNormal;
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
#endif`,Vv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qv="gl_FragColor = linearToOutputTexel( gl_FragColor );",$v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ix=`#ifdef USE_GRADIENTMAP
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
}`,rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cx=`#ifdef USE_ENVMAP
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
#endif`,lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dx=`PhysicalMaterial material;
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
#endif`,px=`uniform sampler2D dfgLUT;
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
}`,mx=`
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ax=`#if defined( USE_POINTS_UV )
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
#endif`,Cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`#ifdef USE_MORPHTARGETS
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
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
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
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v_=`uniform sampler2D t2D;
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform float backgroundBlurriness;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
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
}`,M_=`#if DEPTH_PACKING == 3200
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
}`,T_=`#define DISTANCE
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
}`,E_=`#define DISTANCE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,R_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,L_=`#define LAMBERT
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,O_=`#define NORMAL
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
}`,B_=`#define PHONG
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
}`,z_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,H_=`#define STANDARD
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
}`,V_=`#define TOON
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
}`,G_=`#define TOON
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
}`,W_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,$_=`uniform vec3 color;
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
}`,Y_=`uniform float rotation;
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
}`,J_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:vv,alphahash_pars_fragment:xv,alphamap_fragment:_v,alphamap_pars_fragment:yv,alphatest_fragment:bv,alphatest_pars_fragment:Sv,aomap_fragment:Mv,aomap_pars_fragment:Tv,batching_pars_vertex:Ev,batching_vertex:Av,begin_vertex:Cv,beginnormal_vertex:wv,bsdfs:Rv,iridescence_fragment:Pv,bumpmap_pars_fragment:Iv,clipping_planes_fragment:Lv,clipping_planes_pars_fragment:Dv,clipping_planes_pars_vertex:Nv,clipping_planes_vertex:Uv,color_fragment:Fv,color_pars_fragment:Ov,color_pars_vertex:Bv,color_vertex:zv,common:kv,defaultnormal_vertex:Hv,displacementmap_pars_vertex:Vv,displacementmap_vertex:Gv,emissivemap_fragment:Wv,emissivemap_pars_fragment:Xv,colorspace_fragment:qv,colorspace_pars_fragment:$v,envmap_fragment:Yv,envmap_common_pars_fragment:Jv,envmap_pars_fragment:Zv,envmap_pars_vertex:Kv,envmap_physical_pars_fragment:cx,envmap_vertex:jv,fog_vertex:Qv,fog_pars_vertex:ex,fog_fragment:tx,fog_pars_fragment:nx,gradientmap_pars_fragment:ix,lightmap_pars_fragment:rx,lights_lambert_fragment:sx,lights_lambert_pars_fragment:ax,lights_pars_begin:ox,lights_toon_fragment:lx,lights_toon_pars_fragment:ux,lights_phong_fragment:hx,lights_phong_pars_fragment:fx,lights_physical_fragment:dx,lights_physical_pars_fragment:px,lights_fragment_begin:mx,lights_fragment_maps:gx,lights_fragment_end:vx,lightprobes_pars_fragment:xx,logdepthbuf_fragment:_x,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:bx,logdepthbuf_vertex:Sx,map_fragment:Mx,map_pars_fragment:Tx,map_particle_fragment:Ex,map_particle_pars_fragment:Ax,metalnessmap_fragment:Cx,metalnessmap_pars_fragment:wx,morphinstance_vertex:Rx,morphcolor_vertex:Px,morphnormal_vertex:Ix,morphtarget_pars_vertex:Lx,morphtarget_vertex:Dx,normal_fragment_begin:Nx,normal_fragment_maps:Ux,normal_pars_fragment:Fx,normal_pars_vertex:Ox,normal_vertex:Bx,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:Hx,clearcoat_pars_fragment:Vx,iridescence_pars_fragment:Gx,opaque_fragment:Wx,packing:Xx,premultiplied_alpha_fragment:qx,project_vertex:$x,dithering_fragment:Yx,dithering_pars_fragment:Jx,roughnessmap_fragment:Zx,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:jx,shadowmap_pars_vertex:Qx,shadowmap_vertex:e_,shadowmask_pars_fragment:t_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:r_,skinnormal_vertex:s_,specularmap_fragment:a_,specularmap_pars_fragment:o_,tonemapping_fragment:c_,tonemapping_pars_fragment:l_,transmission_fragment:u_,transmission_pars_fragment:h_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:v_,backgroundCube_vert:x_,backgroundCube_frag:__,cube_vert:y_,cube_frag:b_,depth_vert:S_,depth_frag:M_,distance_vert:T_,distance_frag:E_,equirect_vert:A_,equirect_frag:C_,linedashed_vert:w_,linedashed_frag:R_,meshbasic_vert:P_,meshbasic_frag:I_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:F_,meshnormal_frag:O_,meshphong_vert:B_,meshphong_frag:z_,meshphysical_vert:k_,meshphysical_frag:H_,meshtoon_vert:V_,meshtoon_frag:G_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:$_,sprite_vert:Y_,sprite_frag:J_},_e={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},bi={basic:{uniforms:ln([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:ln([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:ln([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:ln([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:ln([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:ln([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:ln([_e.points,_e.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:ln([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:ln([_e.common,_e.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:ln([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:ln([_e.sprite,_e.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:ln([_e.common,_e.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:ln([_e.lights,_e.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};bi.physical={uniforms:ln([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var ul={r:0,b:0,g:0},Z_=new dt,Cm=new Ve;Cm.set(-1,0,0,0,1,0,0,0,1);function K_(n,e,t,i,r,s){let a=new Be(0),o=r===!0?0:1,c,l,u=null,h=0,f=null;function p(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function m(v){let b=!1,y=p(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),b=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,b){let y=p(b);y&&y.isCubeTexture?(l===void 0&&(l=new nt(new Ts(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Or(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cm),l.material.toneMapped=et.getTransfer(y.colorSpace)!==ut,(u!==y||h!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new nt(new Bt(2,2),new Ze({name:"BackgroundMaterial",uniforms:Or(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=et.getTransfer(y.colorSpace)!==ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,b){v.getRGB(ul,xh(n)),t.buffers.color.setClear(ul.r,ul.g,ul.b,b,s)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:x,dispose:d}}function j_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(I,O,X,D,G){let $=!1,H=h(I,D,X,O);s!==H&&(s=H,l(s.object)),$=p(I,D,X,G),$&&m(I,D,X,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(I,O,X,D),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,O,X,D){let G=D.wireframe===!0,$=i[O.id];$===void 0&&($={},i[O.id]=$);let H=I.isInstancedMesh===!0?I.id:0,re=$[H];re===void 0&&(re={},$[H]=re);let V=re[X.id];V===void 0&&(V={},re[X.id]=V);let te=V[G];return te===void 0&&(te=f(c()),V[G]=te),te}function f(I){let O=[],X=[],D=[];for(let G=0;G<t;G++)O[G]=0,X[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:D,object:I,attributes:{},index:null}}function p(I,O,X,D){let G=s.attributes,$=O.attributes,H=0,re=X.getAttributes();for(let V in re)if(re[V].location>=0){let ne=G[V],Se=$[V];if(Se===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(Se=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(Se=I.instanceColor)),ne===void 0||ne.attribute!==Se||Se&&ne.data!==Se.data)return!0;H++}return s.attributesNum!==H||s.index!==D}function m(I,O,X,D){let G={},$=O.attributes,H=0,re=X.getAttributes();for(let V in re)if(re[V].location>=0){let ne=$[V];ne===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor));let Se={};Se.attribute=ne,ne&&ne.data&&(Se.data=ne.data),G[V]=Se,H++}s.attributes=G,s.attributesNum=H,s.index=D}function x(){let I=s.newAttributes;for(let O=0,X=I.length;O<X;O++)I[O]=0}function g(I){d(I,0)}function d(I,O){let X=s.newAttributes,D=s.enabledAttributes,G=s.attributeDivisors;X[I]=1,D[I]===0&&(n.enableVertexAttribArray(I),D[I]=1),G[I]!==O&&(n.vertexAttribDivisor(I,O),G[I]=O)}function v(){let I=s.newAttributes,O=s.enabledAttributes;for(let X=0,D=O.length;X<D;X++)O[X]!==I[X]&&(n.disableVertexAttribArray(X),O[X]=0)}function b(I,O,X,D,G,$,H){H===!0?n.vertexAttribIPointer(I,O,X,G,$):n.vertexAttribPointer(I,O,X,D,G,$)}function y(I,O,X,D){x();let G=D.attributes,$=X.getAttributes(),H=O.defaultAttributeValues;for(let re in $){let V=$[re];if(V.location>=0){let te=G[re];if(te===void 0&&(re==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),re==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),te!==void 0){let ne=te.normalized,Se=te.itemSize,Ne=e.get(te);if(Ne===void 0)continue;let Z=Ne.buffer,me=Ne.type,be=Ne.bytesPerElement,Ie=me===n.INT||me===n.UNSIGNED_INT||te.gpuType===Ac;if(te.isInterleavedBufferAttribute){let ve=te.data,He=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,At=te.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let De=0;De<V.locationSize;De++)d(V.location+De,ve.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let De=0;De<V.locationSize;De++)g(V.location+De);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let De=0;De<V.locationSize;De++)b(V.location+De,Se/V.locationSize,me,ne,He*be,(At+Se/V.locationSize*De)*be,Ie)}else{if(te.isInstancedBufferAttribute){for(let ve=0;ve<V.locationSize;ve++)d(V.location+ve,te.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<V.locationSize;ve++)g(V.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ve=0;ve<V.locationSize;ve++)b(V.location+ve,Se/V.locationSize,me,ne,Se*be,Se/V.locationSize*ve*be,Ie)}}else if(H!==void 0){let ne=H[re];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(V.location,ne);break;case 3:n.vertexAttrib3fv(V.location,ne);break;case 4:n.vertexAttrib4fv(V.location,ne);break;default:n.vertexAttrib1fv(V.location,ne)}}}}v()}function A(){P();for(let I in i){let O=i[I];for(let X in O){let D=O[X];for(let G in D){let $=D[G];for(let H in $)u($[H].object),delete $[H];delete D[G]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let O=i[I.id];for(let X in O){let D=O[X];for(let G in D){let $=D[G];for(let H in $)u($[H].object),delete $[H];delete D[G]}}delete i[I.id]}function _(I){for(let O in i){let X=i[O];for(let D in X){let G=X[D];if(G[I.id]===void 0)continue;let $=G[I.id];for(let H in $)u($[H].object),delete $[H];delete G[I.id]}}}function T(I){for(let O in i){let X=i[O],D=I.isInstancedMesh===!0?I.id:0,G=X[D];if(G!==void 0){for(let $ in G){let H=G[$];for(let re in H)u(H[re].object),delete H[re];delete G[$]}delete X[D],Object.keys(X).length===0&&delete i[O]}}}function P(){w(),a=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Q_(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let p=0;p<u;p++)f+=l[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function ey(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==ii&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Ln&&_!==Wn&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Oe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:A,samples:E}}function ty(n){let e=this,t=null,i=0,r=!1,s=!1,a=new ei,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,d=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let v=s?0:i,b=v*4,y=d.clippingState||null;c.value=y,y=u(m,f,b,p);for(let A=0;A!==b;++A)y[A]=t[A];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let d=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let b=0,y=p;b!==x;++b,y+=4)a.copy(h[b]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Va=class extends Ct{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ea(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ts(5,5,5),s=new Ze({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:Vi});s.uniforms.tEquirect.value=t;let a=new nt(r,s),o=t.minFilter;return t.minFilter===ti&&(t.minFilter=en),new As(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},sm=256,ny=3,iy=20,wm=256,Rm=16,ry=3,sy=new U,ay=new Be,fl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new As(1,10,null),this._boxMesh=new nt(new Ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=sy}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(ay));let g=new As(i,r,u);return g.position.copy(o),g.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sm,jp(e))}_fromTexture(e,t){e.mapping===Nr||e.mapping===Rs?this._setSize(e.image.length===0?sm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=am(e,!1,!1),i=Math.log2(e)-ny;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=am(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Nr||e.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=cm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=om()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oy(),this._integrationMaterial=cy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Rm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-ry)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(wm*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ly());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function am(n,e,t){return new Va(n,{minFilter:ti,generateMipmaps:e,type:zt,colorSpace:di,depthBuffer:t})}function Ga(n,e,t){return new Ze({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:Dt,blending:Vi,depthTest:!1,depthWrite:!1})}function oy(){return Ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wm}u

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
	`)}function cy(){return Ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rm}},`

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
	`)}function ly(){return Ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iy}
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
	`)}function om(){return Ga("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cm(){return Ga("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uy(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?a(f):s(f)}function s(f){if(f&&f.isTexture){let p=f.mapping;if(p===Mc||p===Tc)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Va(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===Mc||p===Tc,x=p===Nr||p===Rs;if(m||x){let g=t.get(f),d=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new fl(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return m&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new fl(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,p){return p===Mc?f.mapping=Nr:p===Tc&&(f.mapping=Rs),f}function c(f){let p=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&p++;return p===m}function l(f){let p=f.target;p.removeEventListener("dispose",l);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function hy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&fa("WebGLRenderer: "+i+" extension not supported."),r}}}function fy(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);let x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function h(m){let x=m.index,g=m.attributes.position,d=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,b=g.count>=65535?ba:ya,y=new b(Math.ceil(v/3)*6,1),A=y.array;if(x!==null){let _=x.array;d=x.version;for(let T=0,P=0;T<v;T+=3){let w=_[T+0],I=_[T+1],O=_[T+2];A[P++]=w,A[P++]=I,A[P++]=I,A[P++]=O,A[P++]=O,A[P++]=w}}else{d=g.version;for(let _=0,T=0;_<v;_+=3){let P=_+0,w=_+1,I=_+2;A[T++]=P,A[T++]=w,A[T++]=w,A[T++]=I,A[T++]=I,A[T++]=P}}y.version=d;let E=s.get(m);E&&e.remove(E),s.set(m,y)}function f(m){let x=s.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&h(m)}else h(m);return s.get(m)}function p(){for(let m in r){let x=r[m].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function dy(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,s,h*a),t.update(f,i,1)}function l(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*a,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function py(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function my(n,e,t){let i=new WeakMap,r=new yt;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let P=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;p===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*A*4*h),_=new xa(E,y,A,h);_.type=Wn,_.needsUpdate=!0;let T=b*4;for(let w=0;w<h;w++){let I=g[w],O=d[w],X=v[w],D=y*A*4*w;for(let G=0;G<I.count;G++){let $=G*T;p===!0&&(r.fromBufferAttribute(I,G),E[D+$+0]=r.x,E[D+$+1]=r.y,E[D+$+2]=r.z,E[D+$+3]=0),m===!0&&(r.fromBufferAttribute(O,G),E[D+$+4]=r.x,E[D+$+5]=r.y,E[D+$+6]=r.z,E[D+$+7]=0),x===!0&&(r.fromBufferAttribute(X,G),E[D+$+8]=r.x,E[D+$+9]=r.y,E[D+$+10]=r.z,E[D+$+11]=X.itemSize===4?r.w:1)}}f={count:h,texture:_,size:new Re(y,A)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function gy(n,e,t,i,r){let s=new WeakMap;function a(l){let u=r.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function o(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var vy={[ju]:"LINEAR_TONE_MAPPING",[Qu]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[th]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function xy(n,e,t,i,r,s){let a=new Ct(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Ot;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let h=new lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nt(u,h),p=new Es(-1,1,1,-1,0,1),m=null,x=null,g=!1,d,v=null,b=[],y=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),c!==null&&c.setSize(A,E);for(let _=0;_<b.length;_++){let T=b[_];T.setSize&&T.setSize(A,E)}},this.setEffects=function(A){b=A,y=b.length>0&&b[0].isRenderPass===!0;let E=a.width,_=a.height;b.length>0&&o===null&&(o=new Ct(E,_,{type:zt,depthBuffer:!1,stencilBuffer:!1}),c=new Ct(E,_,{type:zt,depthBuffer:!1,stencilBuffer:!1}));let T=r===!0&&b.some(P=>P.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new zi(E,_),s===!0&&(l.format=Gi,l.type=Ur)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let P=0;P<b.length;P++){let w=b[P];w.setSize&&w.setSize(E,_),T&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(A,E){if(g||A.toneMapping===_i&&b.length===0)return!1;if(v=E,E!==null){let _=E.width,T=E.height;(a.width!==_||a.height!==T)&&this.setSize(_,T)}return y===!1&&A.setRenderTarget(a),d=A.toneMapping,A.toneMapping=_i,!0},this.hasRenderPass=function(){return y},this.end=function(A,E){A.toneMapping=d,g=!0;let _=a,T=o;for(let P=0;P<b.length;P++){let w=b[P];w.enabled!==!1&&(w.render(A,T,_,E),w.needsSwap!==!1&&(_=T,T=T===o?c:o))}if(m!==A.outputColorSpace||x!==A.toneMapping){m=A.outputColorSpace,x=A.toneMapping,h.defines={},et.getTransfer(m)===ut&&(h.defines.SRGB_TRANSFER="");let P=vy[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(v),A.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Pm=new tn,Im=new zi(1,1),Lm=new Aa(1),Dm=new xa,Nm=new rc,Um=new Ea,lm=[],um=[],hm=new Float32Array(16),fm=new Float32Array(9),dm=new Float32Array(4);function Ls(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=lm[r];if(s===void 0&&(s=new Float32Array(r),lm[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pl(n,e){let t=um[e];t===void 0&&(t=new Int32Array(e),um[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _y(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function by(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function Sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function My(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,i))return;dm.set(i),n.uniformMatrix2fv(this.addr,!1,dm),Ht(t,i)}}function Ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,i))return;fm.set(i),n.uniformMatrix3fv(this.addr,!1,fm),Ht(t,i)}}function Ey(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,i))return;hm.set(i),n.uniformMatrix4fv(this.addr,!1,hm),Ht(t,i)}}function Ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function Py(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function ml(n){return n.version===0&&(n.compareFunction=mh,n.needsUpdate=!0),n}function Ny(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=ml(Im):s=Pm,t.setTexture2D(e||s,r)}function Uy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Nm,r)}function Fy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ml(Lm):s=Um,t.setTextureCube(e||s,r)}function Oy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Dm,r)}function By(n){switch(n){case 5126:return _y;case 35664:return yy;case 35665:return by;case 35666:return Sy;case 35674:return My;case 35675:return Ty;case 35676:return Ey;case 5124:case 35670:return Ay;case 35667:case 35671:return Cy;case 35668:case 35672:return wy;case 35669:case 35673:return Ry;case 5125:return Py;case 36294:return Iy;case 36295:return Ly;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Oy}}function zy(n,e){n.uniform1fv(this.addr,e)}function ky(n,e){let t=Ls(e,this.size,2);n.uniform2fv(this.addr,t)}function Hy(n,e){let t=Ls(e,this.size,3);n.uniform3fv(this.addr,t)}function Vy(n,e){let t=Ls(e,this.size,4);n.uniform4fv(this.addr,t)}function Gy(n,e){let t=Ls(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wy(n,e){let t=Ls(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xy(n,e){let t=Ls(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qy(n,e){n.uniform1iv(this.addr,e)}function $y(n,e){n.uniform2iv(this.addr,e)}function Yy(n,e){n.uniform3iv(this.addr,e)}function Jy(n,e){n.uniform4iv(this.addr,e)}function Zy(n,e){n.uniform1uiv(this.addr,e)}function Ky(n,e){n.uniform2uiv(this.addr,e)}function jy(n,e){n.uniform3uiv(this.addr,e)}function Qy(n,e){n.uniform4uiv(this.addr,e)}function eb(n,e,t){let i=this.cache,r=e.length,s=pl(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=ml(Im):a=Pm;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function tb(n,e,t){let i=this.cache,r=e.length,s=pl(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Nm,s[a])}function nb(n,e,t){let i=this.cache,r=e.length,s=pl(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ml(Lm):a=Um;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function ib(n,e,t){let i=this.cache,r=e.length,s=pl(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Dm,s[a])}function rb(n){switch(n){case 5126:return zy;case 35664:return ky;case 35665:return Hy;case 35666:return Vy;case 35674:return Gy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return $y;case 35668:case 35672:return Yy;case 35669:case 35673:return Jy;case 5125:return Zy;case 36294:return Ky;case 36295:return jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}var Th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=By(t.type)}},Eh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rb(t.type)}},Ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function pm(n,e){n.seq.push(e),n.map[e.id]=e}function sb(n,e,t){let i=n.name,r=i.length;for(Sh.lastIndex=0;;){let s=Sh.exec(i),a=Sh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){pm(t,l===void 0?new Th(o,n,e):new Eh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Ah(o),pm(t,h)),t=h}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);sb(o,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function mm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ab=37297,ob=0;function cb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var gm=new Ve;function lb(n){et._getMatrix(gm,et.workingColorSpace,n);let e=`mat3( ${gm.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case pa:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+cb(n.getShaderSource(e),o)}else return s}function ub(n,e){let t=lb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hb={[ju]:"Linear",[Qu]:"Reinhard",[eh]:"Cineon",[th]:"ACESFilmic",[ih]:"AgX",[rh]:"Neutral",[nh]:"Custom"};function fb(n,e){let t=hb[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hl=new U;function db(){et.getLuminanceCoefficients(hl);let n=hl.x.toFixed(4),e=hl.y.toFixed(4),t=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function mb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ha(n){return n!==""}function xm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _m(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(n){return n.replace(vb,xb)}function xb(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ch(t)}var _b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ym(n){return n.replace(_b,yb)}function yb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function bm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var bb={[La]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function Sb(n){return bb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mb={[Rs]:"ENVMAP_MODE_REFRACTION"};function Tb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Mb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Eb={[Ku]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};function Ab(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Eb[n.combine]||"ENVMAP_BLENDING_NONE"}function Cb(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Sb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Tb(t),h=Ab(t),f=pb(t),p=mb(s),m=r.createProgram(),x,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ha).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ha).join(`
`),g.length>0&&(g+=`
`)):(x=[bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),g=[bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?Ye.tonemapping_pars_fragment:"",t.toneMapping!==_i?fb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,ub("linearToOutputTexel",t.outputColorSpace),db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ha).join(`
`)),a=Ch(a),a=xm(a,t),a=_m(a,t),o=Ch(o),o=xm(o,t),o=_m(o,t),a=ym(a),o=ym(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=d+x+a,b=d+g+o,y=mm(r,r.VERTEX_SHADER,v),A=mm(r,r.FRAGMENT_SHADER,b);r.attachShader(m,y),r.attachShader(m,A),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(w){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(m)||"",O=r.getShaderInfoLog(y)||"",X=r.getShaderInfoLog(A)||"",D=I.trim(),G=O.trim(),$=X.trim(),H=!0,re=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,A);else{let V=vm(r,y,"vertex"),te=vm(r,A,"fragment");ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+V+`
`+te)}else D!==""?Oe("WebGLProgram: Program Info Log:",D):(G===""||$==="")&&(re=!1);re&&(w.diagnostics={runnable:H,programLog:D,vertexShader:{log:G,prefix:x},fragmentShader:{log:$,prefix:g}})}r.deleteShader(y),r.deleteShader(A),_=new Is(r,m),T=gb(r,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,ab)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ob++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=A,this}var wb=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rh(e),t.set(e,i)),i}},Rh=class{constructor(e){this.id=wb++,this.code=e,this.usedTimes=0}};function Rb(n){return n===ur||n===Ba||n===za}function Pb(n,e,t,i,r,s){let a=new _a,o=new wh,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,T,P,w,I,O){let X=w.fog,D=I.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||G,$),re=f[_.type],V=i.precision;_.precision!==null&&(V=i.getMaxPrecision(_.precision),V!==_.precision&&Oe("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let te=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=te!==void 0?te.length:0,Se=0;D.morphAttributes.position!==void 0&&(Se=1),D.morphAttributes.normal!==void 0&&(Se=2),D.morphAttributes.color!==void 0&&(Se=3);let Ne,Z,me,be;if(re){let xe=bi[re];Ne=xe.vertexShader,Z=xe.fragmentShader}else{Ne=_.vertexShader,Z=_.fragmentShader;let xe=o.getVertexShaderStage(_),ft=o.getFragmentShaderStage(_);o.update(_,xe,ft),me=xe.id,be=ft.id}let Ie=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),He=I.isInstancedMesh===!0,At=I.isBatchedMesh===!0,De=!!_.map,rt=!!_.matcap,lt=!!H,Ke=lt&&H.isPMREMTexture===!0,Kt=!!_.aoMap,Ut=!!_.lightMap,Mn=!!_.bumpMap&&_.wireframe===!1,Mt=!!_.normalMap,ui=!!_.displacementMap,Gt=!!_.emissiveMap,Bn=!!_.metalnessMap,zn=!!_.roughnessMap,kn=_.anisotropy>0,N=_.clearcoat>0,Hn=_.diffuseRoughness>0,bt=_.dispersion>0,St=_.retroreflectivity>0,ge=_.iridescence>0,Ft=_.sheen>0,Ue=_.transmission>0,Ge=kn&&!!_.anisotropyMap,C=N&&!!_.clearcoatMap,S=N&&!!_.clearcoatNormalMap,B=N&&!!_.clearcoatRoughnessMap,se=Hn&&!!_.diffuseRoughnessMap,ee=ge&&!!_.iridescenceMap,ce=ge&&!!_.iridescenceThicknessMap,de=Ft&&!!_.sheenColorMap,Y=Ft&&!!_.sheenRoughnessMap,K=!!_.specularMap,ue=!!_.specularColorMap,R=!!_.specularIntensityMap,j=Ue&&!!_.transmissionMap,W=Ue&&!!_.thicknessMap,he=!!_.gradientMap,oe=!!_.alphaMap,le=_.alphaTest>0,Pe=!!_.alphaHash,$e=!!_.extensions,ae=_i;_.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Le=Ke?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,qe={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:Ne,fragmentShader:Z,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:be,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:At,batchingColor:At&&I._colorsTexture!==null,instancing:He,instancingColor:He&&I.instanceColor!==null,instancingMorph:He&&I.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:De,matcap:rt,envMap:lt,envMapMode:lt&&H.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?Le.length-1:null,envMapSize:Ke?Le[0].width:null,aoMap:Kt,lightMap:Ut,bumpMap:Mn,normalMap:Mt,displacementMap:ui,emissiveMap:Gt,normalMapObjectSpace:Mt&&_.normalMapType===Hp,normalMapTangentSpace:Mt&&_.normalMapType===fh,packedNormalMap:Mt&&_.normalMapType===fh&&Rb(_.normalMap.format),metalnessMap:Bn,roughnessMap:zn,anisotropy:kn,anisotropyMap:Ge,clearcoat:N,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:B,diffuseRoughness:Hn,diffuseRoughnessMap:se,dispersion:bt,retroreflection:St,iridescence:ge,iridescenceMap:ee,iridescenceThicknessMap:ce,sheen:Ft,sheenColorMap:de,sheenRoughnessMap:Y,specularMap:K,specularColorMap:ue,specularIntensityMap:R,transmission:Ue,transmissionMap:j,thicknessMap:W,gradientMap:he,opaque:_.transparent===!1&&_.blending===ws&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:le,alphaHash:Pe,combine:_.combine,mapUv:De&&p(_.map.channel),aoMapUv:Kt&&p(_.aoMap.channel),lightMapUv:Ut&&p(_.lightMap.channel),bumpMapUv:Mn&&p(_.bumpMap.channel),normalMapUv:Mt&&p(_.normalMap.channel),displacementMapUv:ui&&p(_.displacementMap.channel),emissiveMapUv:Gt&&p(_.emissiveMap.channel),metalnessMapUv:Bn&&p(_.metalnessMap.channel),roughnessMapUv:zn&&p(_.roughnessMap.channel),anisotropyMapUv:Ge&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:de&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(_.sheenRoughnessMap.channel),specularMapUv:K&&p(_.specularMap.channel),specularColorMapUv:ue&&p(_.specularColorMap.channel),specularIntensityMapUv:R&&p(_.specularIntensityMap.channel),transmissionMapUv:j&&p(_.transmissionMap.channel),thicknessMapUv:W&&p(_.thicknessMap.channel),alphaMapUv:oe&&p(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Mt||kn),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(De||oe),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Se,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:O.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:De&&_.map.isVideoTexture===!0&&et.getTransfer(_.map.colorSpace)===ut,decodeVideoTextureEmissive:Gt&&_.emissiveMap.isVideoTexture===!0&&et.getTransfer(_.emissiveMap.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===Dt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$e&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&_.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)T.push(P),T.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(T,_),d(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function d(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let T=f[_.type],P;if(T){let w=bi[T];P=Br.clone(w.uniforms)}else P=_.uniforms;return P}function b(_,T){let P=u.get(T);return P!==void 0?++P.usedTimes:(P=new Cb(n,T,_,r),l.push(P),u.set(T,P)),P}function y(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:A,programs:l,dispose:E}}function Ib(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Lb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Sm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,x,g,d){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:d},n[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=m,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=d),e++,v}function c(f,p,m,x,g,d,v){v.reversedDepth===!0&&(g=-g);let b=o(f,p,m,x,g,d);m.transmission>0?i.push(b):m.transparent===!0?r.push(b):t.push(b)}function l(f,p,m,x,g,d){let v=o(f,p,m,x,g,d);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(f,p){t.length>1&&t.sort(f||Lb),i.length>1&&i.sort(p||Sm),r.length>1&&r.sort(p||Sm)}function h(){for(let f=e,p=n.length;f<p;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function Db(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Mm,n.set(i,[a])):r>=s.length?(a=new Mm,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Nb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Be};break;case"SpotLight":t={position:new U,direction:new U,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Ub(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Fb=0;function Ob(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Bb(n){let e=new Nb,t=Ub(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let r=new U,s=new dt,a=new dt;function o(l){let u=0,h=0,f=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,m=0,x=0,g=0,d=0,v=0,b=0,y=0,A=0,E=0,_=0,T=0,P=0,w=0;l.sort(Ob);for(let O=0,X=l.length;O<X;O++){let D=l[O],G=D.color,$=D.intensity,H=D.distance,re=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ur?re=D.shadow.map.texture:re=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=G.r*$,h+=G.g*$,f+=G.b*$;else if(D.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(D.sh.coefficients[V],$);w++}else if(D.isSunLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,ne=t.get(D);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[m]=ne,i.sunShadowMap[m]=re;let Se=te.getViewportCount();for(let Ne=0;Ne<Se;Ne++)i.sunShadowMatrix[x+Ne]=te.getMatrix(Ne),i.sunShadowCascade[x+Ne]=te._cascadeData[Ne];x+=Se,m++}i.sun[p]=V,p++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,ne=t.get(D);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=re,i.directionalShadowMatrix[g]=D.shadow.matrix,A++}i.directional[g]=V,g++}else if(D.isSpotLight){let V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(G).multiplyScalar($),V.distance=H,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[v]=V;let te=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,te.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[v]=te.matrix,D.castShadow){let ne=t.get(D);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.spotShadow[v]=ne,i.spotShadowMap[v]=re,_++}v++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(G).multiplyScalar($),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=V,b++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let te=D.shadow,ne=t.get(D);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,ne.shadowCameraNear=te.camera.near,ne.shadowCameraFar=te.camera.far,i.pointShadow[d]=ne,i.pointShadowMap[d]=re,i.pointShadowMatrix[d]=D.shadow.matrix,E++}i.point[d]=V,d++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar($),V.groundColor.copy(D.groundColor).multiplyScalar($),i.hemi[y]=V,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let I=i.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==d||I.spotLength!==v||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==A||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==w)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=b,i.point.length=d,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=w,I.sunLength=p,I.directionalLength=g,I.pointLength=d,I.spotLength=v,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=A,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=w,i.version=Fb++)}function c(l,u){let h=0,f=0,p=0,m=0,x=0,g=0,d=u.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){let y=l[v];if(y.isSunLight){let A=i.sun[h];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(d),h++}else if(y.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),f++}else if(y.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),m++}else if(y.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(d),a.identity(),s.copy(y.matrixWorld),s.premultiply(d),a.extractRotation(s),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(d),g++}}}return{setup:o,setupView:c,state:i}}function Tm(n){let e=new Bb(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function zb(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Tm(n),e.set(r,[o])):s>=a.length?(o=new Tm(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hb=`uniform sampler2D shadow_pass;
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
}`,Vb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Gb=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Em=new dt,ka=new U,Mh=new U;function Wb(n,e,t){let i=new Ir,r=new Re,s=new Re,a=new yt,o=new uc,c=new hc,l={},u=t.maxTextureSize,h={[xi]:Dt,[Dt]:xi,[nn]:nn},f=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:kb,fragmentShader:Hb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ot;m.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=La;let d=this.type;this.render=function(E,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===xp&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=La);let P=n.getRenderTarget(),w=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Vi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=d!==this.type;X&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=E.length;D<G;D++){let $=E[D],H=$.shadow;if(H===void 0){Oe("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let re=H.getFrameExtents();r.multiply(re),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,H.mapSize.y=s.y));let V=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||X===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Cs){if($.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ct(r.x,r.y,{format:ur,type:zt,minFilter:en,magFilter:en,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new zi(r.x,r.y,Wn),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=Oi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=$t,H.map.depthTexture.magFilter=$t}else $.isPointLight?(H.map=new Va(r.x),H.map.depthTexture=new Aa(r.x,ni)):(H.map=new Ct(r.x,r.y),H.map.depthTexture=new zi(r.x,r.y,ni)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=Oi,this.type===La?(H.map.depthTexture.compareFunction=V?ph:dh,H.map.depthTexture.minFilter=en,H.map.depthTexture.magFilter=en):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=$t,H.map.depthTexture.magFilter=$t);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let te=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,T);let ne=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let Se=0;Se<te;Se++){let Ne=H.getCamera(Se);if($.isPointLight){let Z=H.camera,me=H.matrix,be=$.distance||Z.far;be!==Z.far&&(Z.far=be,Z.updateProjectionMatrix()),ka.setFromMatrixPosition($.matrixWorld),Z.position.copy(ka),Mh.copy(Z.position),Mh.add(Vb[Se]),Z.up.copy(Gb[Se]),Z.lookAt(Mh),Z.updateMatrixWorld(),me.makeTranslation(-ka.x,-ka.y,-ka.z),Em.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Em,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(H.map),n.clear());let Z=H.getViewport(Se);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),O.viewport(a)}i=H.getFrustum(Se),y(_,T,Ne,$,ne,this.type)}H.isPointLightShadow!==!0&&this.type===Cs&&v(H,T),H.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(P,w,I)};function v(E,_){let T=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ct(r.x,r.y,{format:ur,type:zt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,T,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,T,p,x,null)}function b(E,_,T,P){let w=null,I=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)w=I;else if(w=T.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=w.uuid,X=_.uuid,D=l[O];D===void 0&&(D={},l[O]=D);let G=D[X];G===void 0&&(G=w.clone(),D[X]=G,_.addEventListener("dispose",A)),w=G}if(w.visible=_.visible,w.wireframe=_.wireframe,P===Cs?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:h[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=n.properties.get(w);O.light=T}return w}function y(E,_,T,P,w,I){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Cs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let D=e.update(E),G=E.material;if(Array.isArray(G)){let $=D.groups;for(let H=0,re=$.length;H<re;H++){let V=$[H],te=G[V.materialIndex];if(te&&te.visible){let ne=b(E,te,P,I);E.onBeforeShadow(n,E,_,T,D,ne,V),n.renderBufferDirect(T,null,D,ne,E,V),E.onAfterShadow(n,E,_,T,D,ne,V)}}}else if(G.visible){let $=b(E,G,P,I);E.onBeforeShadow(n,E,_,T,D,$,null),n.renderBufferDirect(T,null,D,$,E,null),E.onAfterShadow(n,E,_,T,D,$,null)}}let X=E.children;for(let D=0,G=X.length;D<G;D++)y(X[D],_,T,P,w,I)}function A(E){E.target.removeEventListener("dispose",A);for(let T in l){let P=l[T],w=E.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function Xb(n,e){function t(){let R=!1,j=new yt,W=null,he=new yt(0,0,0,0);return{setMask:function(oe){W!==oe&&!R&&(n.colorMask(oe,oe,oe,oe),W=oe)},setLocked:function(oe){R=oe},setClear:function(oe,le,Pe,$e,ae){ae===!0&&(oe*=$e,le*=$e,Pe*=$e),j.set(oe,le,Pe,$e),he.equals(j)===!1&&(n.clearColor(oe,le,Pe,$e),he.copy(j))},reset:function(){R=!1,W=null,he.set(-1,0,0,0)}}}function i(){let R=!1,j=!1,W=null,he=null,oe=null;return{setReversed:function(le){if(j!==le){let Pe=e.get("EXT_clip_control");le?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),j=le;let $e=oe;oe=null,this.setClear($e)}},getReversed:function(){return j},setTest:function(le){le?ve(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(le){W!==le&&!R&&(n.depthMask(le),W=le)},setFunc:function(le){if(j&&(le=Kp[le]),he!==le){switch(le){case Xo:n.depthFunc(n.NEVER);break;case qo:n.depthFunc(n.ALWAYS);break;case $o:n.depthFunc(n.LESS);break;case xs:n.depthFunc(n.LEQUAL);break;case Yo:n.depthFunc(n.EQUAL);break;case Jo:n.depthFunc(n.GEQUAL);break;case Zo:n.depthFunc(n.GREATER);break;case Ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=le}},setLocked:function(le){R=le},setClear:function(le){oe!==le&&(oe=le,j&&(le=1-le),n.clearDepth(le))},reset:function(){R=!1,W=null,he=null,oe=null,j=!1}}}function r(){let R=!1,j=null,W=null,he=null,oe=null,le=null,Pe=null,$e=null,ae=null;return{setTest:function(Le){R||(Le?ve(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Le){j!==Le&&!R&&(n.stencilMask(Le),j=Le)},setFunc:function(Le,qe,xe){(W!==Le||he!==qe||oe!==xe)&&(n.stencilFunc(Le,qe,xe),W=Le,he=qe,oe=xe)},setOp:function(Le,qe,xe){(le!==Le||Pe!==qe||$e!==xe)&&(n.stencilOp(Le,qe,xe),le=Le,Pe=qe,$e=xe)},setLocked:function(Le){R=Le},setClear:function(Le){ae!==Le&&(n.clearStencil(Le),ae=Le)},reset:function(){R=!1,j=null,W=null,he=null,oe=null,le=null,Pe=null,$e=null,ae=null}}}let s=new t,a=new i,o=new r,c={},l=new WeakMap,u={},h={},f={},p=new WeakMap,m=[],x=null,g=!1,d=null,v=null,b=null,y=null,A=null,E=null,_=null,T=new Be(0,0,0),P=0,w=!1,I=null,O=null,X=null,D=null,G=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,re=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=re>=1):V.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=re>=2);let te=null,ne={},Se=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),Z=new yt().fromArray(Se),me=new yt().fromArray(Ne);function be(R,j,W,he){let oe=new Uint8Array(4),le=n.createTexture();n.bindTexture(R,le),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<W;Pe++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(j+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return le}let Ie={};Ie[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(xs),Mn(!1),Mt(qu),ve(n.CULL_FACE),Kt(Vi);function ve(R){u[R]!==!0&&(n.enable(R),u[R]=!0)}function He(R){u[R]!==!1&&(n.disable(R),u[R]=!1)}function At(R,j){return f[R]!==j?(n.bindFramebuffer(R,j),f[R]=j,R===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=j),R===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=j),!0):!1}function De(R,j){let W=m,he=!1;if(R){W=p.get(j),W===void 0&&(W=[],p.set(j,W));let oe=R.textures;if(W.length!==oe.length||W[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Pe=oe.length;le<Pe;le++)W[le]=n.COLOR_ATTACHMENT0+le;W.length=oe.length,he=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,he=!0);he&&n.drawBuffers(W)}function rt(R){return x!==R?(n.useProgram(R),x=R,!0):!1}let lt={[Dr]:n.FUNC_ADD,[yp]:n.FUNC_SUBTRACT,[bp]:n.FUNC_REVERSE_SUBTRACT};lt[Sp]=n.MIN,lt[Mp]=n.MAX;let Ke={[Tp]:n.ZERO,[Ep]:n.ONE,[Ap]:n.SRC_COLOR,[Ju]:n.SRC_ALPHA,[Lp]:n.SRC_ALPHA_SATURATE,[Pp]:n.DST_COLOR,[wp]:n.DST_ALPHA,[Cp]:n.ONE_MINUS_SRC_COLOR,[Zu]:n.ONE_MINUS_SRC_ALPHA,[Ip]:n.ONE_MINUS_DST_COLOR,[Rp]:n.ONE_MINUS_DST_ALPHA,[Dp]:n.CONSTANT_COLOR,[Np]:n.ONE_MINUS_CONSTANT_COLOR,[Up]:n.CONSTANT_ALPHA,[Fp]:n.ONE_MINUS_CONSTANT_ALPHA};function Kt(R,j,W,he,oe,le,Pe,$e,ae,Le){if(R===Vi){g===!0&&(He(n.BLEND),g=!1);return}if(g===!1&&(ve(n.BLEND),g=!0),R!==_p){if(R!==d||Le!==w){if((v!==Dr||A!==Dr)&&(n.blendEquation(n.FUNC_ADD),v=Dr,A=Dr),Le)switch(R){case ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lr:n.blendFunc(n.ONE,n.ONE);break;case $u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",R);break}else switch(R){case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $u:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",R);break}b=null,y=null,E=null,_=null,T.set(0,0,0),P=0,d=R,w=Le}return}oe=oe||j,le=le||W,Pe=Pe||he,(j!==v||oe!==A)&&(n.blendEquationSeparate(lt[j],lt[oe]),v=j,A=oe),(W!==b||he!==y||le!==E||Pe!==_)&&(n.blendFuncSeparate(Ke[W],Ke[he],Ke[le],Ke[Pe]),b=W,y=he,E=le,_=Pe),($e.equals(T)===!1||ae!==P)&&(n.blendColor($e.r,$e.g,$e.b,ae),T.copy($e),P=ae),d=R,w=!1}function Ut(R,j){R.side===nn?He(n.CULL_FACE):ve(n.CULL_FACE);let W=R.side===Dt;j&&(W=!W),Mn(W),R.blending===ws&&R.transparent===!1?Kt(Vi):Kt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),s.setMask(R.colorWrite);let he=R.stencilWrite;o.setTest(he),he&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Gt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mn(R){I!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),I=R)}function Mt(R){R!==gp?(ve(n.CULL_FACE),R!==O&&(R===qu?n.cullFace(n.BACK):R===vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),O=R}function ui(R){R!==X&&(H&&n.lineWidth(R),X=R)}function Gt(R,j,W){R?(ve(n.POLYGON_OFFSET_FILL),(D!==j||G!==W)&&(D=j,G=W,a.getReversed()&&(j=-j,W=-W),n.polygonOffset(j,W))):He(n.POLYGON_OFFSET_FILL)}function Bn(R){R?ve(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function zn(R){R===void 0&&(R=n.TEXTURE0+$-1),te!==R&&(n.activeTexture(R),te=R)}function kn(R,j,W){W===void 0&&(te===null?W=n.TEXTURE0+$-1:W=te);let he=ne[W];he===void 0&&(he={type:void 0,texture:void 0},ne[W]=he),(he.type!==R||he.texture!==j)&&(te!==W&&(n.activeTexture(W),te=W),n.bindTexture(R,j||Ie[R]),he.type=R,he.texture=j)}function N(){let R=ne[te];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Hn(){try{n.compressedTexImage2D(...arguments)}catch(R){ze("WebGLState:",R)}}function bt(){try{n.compressedTexImage3D(...arguments)}catch(R){ze("WebGLState:",R)}}function St(){try{n.texSubImage2D(...arguments)}catch(R){ze("WebGLState:",R)}}function ge(){try{n.texSubImage3D(...arguments)}catch(R){ze("WebGLState:",R)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(R){ze("WebGLState:",R)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(R){ze("WebGLState:",R)}}function Ge(){try{n.texStorage2D(...arguments)}catch(R){ze("WebGLState:",R)}}function C(){try{n.texStorage3D(...arguments)}catch(R){ze("WebGLState:",R)}}function S(){try{n.texImage2D(...arguments)}catch(R){ze("WebGLState:",R)}}function B(){try{n.texImage3D(...arguments)}catch(R){ze("WebGLState:",R)}}function se(R){return h[R]!==void 0?h[R]:n.getParameter(R)}function ee(R,j){h[R]!==j&&(n.pixelStorei(R,j),h[R]=j)}function ce(R){Z.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),Z.copy(R))}function de(R){me.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),me.copy(R))}function Y(R,j){let W=l.get(j);W===void 0&&(W=new WeakMap,l.set(j,W));let he=W.get(R);he===void 0&&(he=n.getUniformBlockIndex(j,R.name),n.uniformBlockBinding(j,he,he),W.set(R,he))}function K(R,j,W){let oe=l.get(j).get(R);c[oe]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,W),c[oe]=W)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},te=null,ne={},f={},c={},p=new WeakMap,m=[],x=null,g=!1,d=null,v=null,b=null,y=null,A=null,E=null,_=null,T=new Be(0,0,0),P=0,w=!1,I=null,O=null,X=null,D=null,G=null,Z.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ve,disable:He,bindFramebuffer:At,drawBuffers:De,useProgram:rt,setBlending:Kt,setMaterial:Ut,setFlipSided:Mn,setCullFace:Mt,setLineWidth:ui,setPolygonOffset:Gt,setScissorTest:Bn,activeTexture:zn,bindTexture:kn,unbindTexture:N,compressedTexImage2D:Hn,compressedTexImage3D:bt,texImage2D:S,texImage3D:B,pixelStorei:ee,getParameter:se,updateUBOMapping:Y,uniformBlockBinding:K,texStorage2D:Ge,texStorage3D:C,texSubImage2D:St,texSubImage3D:ge,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ue,scissor:ce,viewport:de,reset:ue}}function qb(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,u=new WeakMap,h=new Set,f,p=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,S){return g?new OffscreenCanvas(C,S):ga("canvas")}function v(C,S,B){let se=1,ee=Ge(C);if((ee.width>B||ee.height>B)&&(se=B/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(se*ee.width),de=Math.floor(se*ee.height);f===void 0&&(f=d(ce,de));let Y=S?d(ce,de):f;return Y.width=ce,Y.height=de,Y.getContext("2d").drawImage(C,0,0,ce,de),Oe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ce+"x"+de+")."),Y}else return"data"in C&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function b(C){return C.generateMipmaps}function y(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(C,S,B,se,ee,ce=!1){if(C!==null){if(n[C]!==void 0)return n[C];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;se&&(de=e.get("EXT_texture_norm16"),de||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=S;if(S===n.RED&&(B===n.FLOAT&&(Y=n.R32F),B===n.HALF_FLOAT&&(Y=n.R16F),B===n.UNSIGNED_BYTE&&(Y=n.R8),B===n.UNSIGNED_SHORT&&de&&(Y=de.R16_EXT),B===n.SHORT&&de&&(Y=de.R16_SNORM_EXT)),S===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.R8UI),B===n.UNSIGNED_SHORT&&(Y=n.R16UI),B===n.UNSIGNED_INT&&(Y=n.R32UI),B===n.BYTE&&(Y=n.R8I),B===n.SHORT&&(Y=n.R16I),B===n.INT&&(Y=n.R32I)),S===n.RG&&(B===n.FLOAT&&(Y=n.RG32F),B===n.HALF_FLOAT&&(Y=n.RG16F),B===n.UNSIGNED_BYTE&&(Y=n.RG8),B===n.UNSIGNED_SHORT&&de&&(Y=de.RG16_EXT),B===n.SHORT&&de&&(Y=de.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RG8UI),B===n.UNSIGNED_SHORT&&(Y=n.RG16UI),B===n.UNSIGNED_INT&&(Y=n.RG32UI),B===n.BYTE&&(Y=n.RG8I),B===n.SHORT&&(Y=n.RG16I),B===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),B===n.UNSIGNED_INT&&(Y=n.RGB32UI),B===n.BYTE&&(Y=n.RGB8I),B===n.SHORT&&(Y=n.RGB16I),B===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),B===n.UNSIGNED_INT&&(Y=n.RGBA32UI),B===n.BYTE&&(Y=n.RGBA8I),B===n.SHORT&&(Y=n.RGBA16I),B===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&(B===n.UNSIGNED_SHORT&&de&&(Y=de.RGB16_EXT),B===n.SHORT&&de&&(Y=de.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),S===n.RGBA){let K=ce?pa:et.getTransfer(ee);B===n.FLOAT&&(Y=n.RGBA32F),B===n.HALF_FLOAT&&(Y=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Y=K===ut?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&de&&(Y=de.RGBA16_EXT),B===n.SHORT&&de&&(Y=de.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(C,S){let B;return C?S===null||S===ni||S===Ur?B=n.DEPTH24_STENCIL8:S===Wn?B=n.DEPTH32F_STENCIL8:S===Ps&&(B=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ni||S===Ur?B=n.DEPTH_COMPONENT24:S===Wn?B=n.DEPTH_COMPONENT32F:S===Ps&&(B=n.DEPTH_COMPONENT16),B}function T(C,S){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==$t&&C.minFilter!==en?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function P(C){let S=new WeakRef(C);i.get(C).__ref=S,m.add(S),x.register(C,S,S)}function w(C){let S=i.get(C).__ref;S!==void 0&&(m.delete(S),x.unregister(S))}function I(C){X(C.target)}function O(C){D(C.target)}function X(C){C.removeEventListener("dispose",I),w(C),$(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function D(C){C.removeEventListener("dispose",O),w(C),re(C)}function G(){for(let C of m){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):X(S))}m.clear(),h.clear()}function $(C){let S=i.get(C);if(S.__webglInit===void 0)return;let B=C.source,se=p.get(B);if(se){let ee=se[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&H(C),Object.keys(se).length===0&&p.delete(B)}i.remove(C)}function H(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let B=C.source,se=p.get(B);delete se[S.__cacheKey],a.memory.textures--}function re(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&X(B),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let ce=0;ce<S.__webglFramebuffer[ee].length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[ee][ce]);else n.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[ee]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let se=C.textures;for(let ee=0,ce=se.length;ee<ce;ee++){let de=i.get(se[ee]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(se[ee])}i.remove(C)}let V=0;function te(){V=0}function ne(){return V}function Se(C){V=C}function Ne(){let C=V;return C>=r.maxTextures&&Oe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,C}function Z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function me(C,S){let B=i.get(C);if(C.isVideoTexture&&Ft(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let se=C.image;if(se===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(B,C,S);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+S)}function be(C,S){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Ut(B,C,S);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+S)}function Ie(C,S){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Ut(B,C,S);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+S)}function ve(C,S){let B=i.get(C);if(C.version>0&&B.__version!==C.version){Mn(B,C,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+S)}let He={[jo]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[Qo]:n.MIRRORED_REPEAT},At={[$t]:n.NEAREST,[zp]:n.NEAREST_MIPMAP_NEAREST,[Da]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Ec]:n.LINEAR_MIPMAP_NEAREST,[ti]:n.LINEAR_MIPMAP_LINEAR},De={[Gp]:n.NEVER,[mh]:n.ALWAYS,[Wp]:n.LESS,[dh]:n.LEQUAL,[Xp]:n.EQUAL,[ph]:n.GEQUAL,[qp]:n.GREATER,[$p]:n.NOTEQUAL};function rt(C,S){if(S.type===Wn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===en||S.magFilter===Ec||S.magFilter===Da||S.magFilter===ti||S.minFilter===en||S.minFilter===Ec||S.minFilter===Da||S.minFilter===ti)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,He[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,He[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,He[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,At[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,At[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,De[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$t||S.minFilter!==Da&&S.minFilter!==ti||S.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function lt(C,S){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",I),P(S));let se=S.source,ee=p.get(se);ee===void 0&&(ee={},p.set(se,ee));let ce=Z(S);if(ce!==C.__cacheKey){ee[ce]===void 0&&(ee[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[ce].usedTimes++;let de=ee[C.__cacheKey];de!==void 0&&(ee[C.__cacheKey].usedTimes--,de.usedTimes===0&&H(S)),C.__cacheKey=ce,C.__webglTexture=ee[ce].texture}return B}function Ke(C,S,B){return Math.floor(Math.floor(C/B)/S)}function Kt(C,S,B,se){let ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,B,se,S.data);else{ce.sort((R,j)=>R.start-j.start);let de=0;for(let R=1;R<ce.length;R++){let j=ce[de],W=ce[R],he=j.start+j.count,oe=Ke(W.start,S.width,4),le=Ke(j.start,S.width,4);W.start<=he+1&&oe===le&&Ke(W.start+W.count-1,S.width,4)===oe?j.count=Math.max(j.count,W.start+W.count-j.start):(++de,ce[de]=W)}ce.length=de+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let R=0,j=ce.length;R<j;R++){let W=ce[R],he=Math.floor(W.start/4),oe=Math.ceil(W.count/4),le=he%S.width,Pe=Math.floor(he/S.width),$e=oe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,le,Pe,$e,ae,B,se,S.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Ut(C,S,B){let se=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=n.TEXTURE_3D);let ee=lt(C,S),ce=S.source;t.bindTexture(se,C.__webglTexture,n.TEXTURE0+B);let de=i.get(ce);if(ce.version!==de.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ae=et.getPrimaries(et.workingColorSpace),Le=S.colorSpace===Dn?null:et.getPrimaries(S.colorSpace),qe=S.colorSpace===Dn||ae===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let K=v(S.image,!1,r.maxTextureSize);K=Ue(S,K);let ue=s.convert(S.format,S.colorSpace),R=s.convert(S.type),j=E(S.internalFormat,ue,R,S.normalized,S.colorSpace,S.isVideoTexture);rt(se,S);let W,he=S.mipmaps,oe=S.isVideoTexture!==!0,le=de.__version===void 0||ee===!0,Pe=ce.dataReady,$e=T(S,K);if(S.isDepthTexture)j=_(S.format===Gi,S.type),le&&(oe?t.texStorage2D(n.TEXTURE_2D,1,j,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ue,R,null));else if(S.isDataTexture)if(he.length>0){oe&&le&&t.texStorage2D(n.TEXTURE_2D,$e,j,he[0].width,he[0].height);for(let ae=0,Le=he.length;ae<Le;ae++)W=he[ae],oe?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,W.width,W.height,ue,R,W.data):t.texImage2D(n.TEXTURE_2D,ae,j,W.width,W.height,0,ue,R,W.data);S.generateMipmaps=!1}else oe?(le&&t.texStorage2D(n.TEXTURE_2D,$e,j,K.width,K.height),Pe&&Kt(S,K,ue,R)):t.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ue,R,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,j,he[0].width,he[0].height,K.depth);for(let ae=0,Le=he.length;ae<Le;ae++)if(W=he[ae],S.format!==ii)if(ue!==null)if(oe){if(Pe)if(S.layerUpdates.size>0){let qe=bh(W.width,W.height,S.format,S.type);for(let xe of S.layerUpdates){let ft=W.data.subarray(xe*qe/W.data.BYTES_PER_ELEMENT,(xe+1)*qe/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,xe,W.width,W.height,1,ue,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,W.width,W.height,K.depth,ue,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,j,W.width,W.height,K.depth,0,W.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,W.width,W.height,K.depth,ue,R,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,j,W.width,W.height,K.depth,0,ue,R,W.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{oe&&le&&t.texStorage2D(n.TEXTURE_2D,$e,j,he[0].width,he[0].height);for(let ae=0,Le=he.length;ae<Le;ae++)W=he[ae],S.format!==ii?ue!==null?oe?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,W.width,W.height,ue,W.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,j,W.width,W.height,0,W.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,W.width,W.height,ue,R,W.data):t.texImage2D(n.TEXTURE_2D,ae,j,W.width,W.height,0,ue,R,W.data)}else if(S.isDataArrayTexture)if(oe){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,j,K.width,K.height,K.depth),Pe)if(S.layerUpdates.size>0){let ae=bh(K.width,K.height,S.format,S.type);for(let Le of S.layerUpdates){let qe=K.data.subarray(Le*ae/K.data.BYTES_PER_ELEMENT,(Le+1)*ae/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,K.width,K.height,1,ue,R,qe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ue,R,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,ue,R,K.data);else if(S.isData3DTexture)oe?(le&&t.texStorage3D(n.TEXTURE_3D,$e,j,K.width,K.height,K.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ue,R,K.data)):t.texImage3D(n.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,ue,R,K.data);else if(S.isFramebufferTexture){if(le)if(oe)t.texStorage2D(n.TEXTURE_2D,$e,j,K.width,K.height);else{let ae=K.width,Le=K.height;for(let qe=0;qe<$e;qe++)t.texImage2D(n.TEXTURE_2D,qe,j,ae,Le,0,ue,R,null),ae>>=1,Le>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),K.parentNode!==ae){ae.appendChild(K),h.add(S),ae.onpaint=Le=>{let qe=Le.changedElements;for(let xe of h)qe.includes(xe.image)&&(xe.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let qe=n.RGBA,xe=n.RGBA,ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,qe,xe,ft,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(oe&&le){let ae=Ge(he[0]);t.texStorage2D(n.TEXTURE_2D,$e,j,ae.width,ae.height)}for(let ae=0,Le=he.length;ae<Le;ae++)W=he[ae],oe?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ue,R,W):t.texImage2D(n.TEXTURE_2D,ae,j,ue,R,W);S.generateMipmaps=!1}else if(oe){if(le){let ae=Ge(K);t.texStorage2D(n.TEXTURE_2D,$e,j,ae.width,ae.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,R,K)}else t.texImage2D(n.TEXTURE_2D,0,j,ue,R,K);b(S)&&S.mipmapsAutoUpdate===!0&&y(se),de.__version=ce.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Mn(C,S,B){if(S.image.length!==6)return;let se=lt(C,S),ee=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let ce=i.get(ee);if(ee.version!==ce.__version||se===!0){t.activeTexture(n.TEXTURE0+B);let de=et.getPrimaries(et.workingColorSpace),Y=S.colorSpace===Dn?null:et.getPrimaries(S.colorSpace),K=S.colorSpace===Dn||de===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ue=S.isCompressedTexture||S.image[0].isCompressedTexture,R=S.image[0]&&S.image[0].isDataTexture,j=[];for(let xe=0;xe<6;xe++)!ue&&!R?j[xe]=v(S.image[xe],!0,r.maxCubemapSize):j[xe]=R?S.image[xe].image:S.image[xe],j[xe]=Ue(S,j[xe]);let W=j[0],he=s.convert(S.format,S.colorSpace),oe=s.convert(S.type),le=E(S.internalFormat,he,oe,S.normalized,S.colorSpace),Pe=S.isVideoTexture!==!0,$e=ce.__version===void 0||se===!0,ae=ee.dataReady,Le=T(S,W);rt(n.TEXTURE_CUBE_MAP,S);let qe;if(S.isDepthTexture){if(le=_(S.format===Gi,S.type),$e)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,le,W.width,W.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,W.width,W.height,0,he,oe,null)}else if(ue){Pe&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,le,W.width,W.height);for(let xe=0;xe<6;xe++){qe=j[xe].mipmaps;for(let ft=0;ft<qe.length;ft++){let Wt=qe[ft];S.format!==ii?he!==null?Pe?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft,0,0,Wt.width,Wt.height,he,Wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft,le,Wt.width,Wt.height,0,Wt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft,0,0,Wt.width,Wt.height,he,oe,Wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft,le,Wt.width,Wt.height,0,he,oe,Wt.data)}}}else{if(qe=S.mipmaps,Pe&&$e){qe.length>0&&Le++;let xe=Ge(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,le,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(R){Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,j[xe].width,j[xe].height,he,oe,j[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,j[xe].width,j[xe].height,0,he,oe,j[xe].data);for(let ft=0;ft<qe.length;ft++){let Ji=qe[ft].image[xe].image;Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft+1,0,0,Ji.width,Ji.height,he,oe,Ji.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft+1,le,Ji.width,Ji.height,0,he,oe,Ji.data)}}else{Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,he,oe,j[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,he,oe,j[xe]);for(let ft=0;ft<qe.length;ft++){let Wt=qe[ft];Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft+1,0,0,he,oe,Wt.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft+1,le,he,oe,Wt.image[xe])}}}b(S)&&S.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ce.__version=ee.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Mt(C,S,B,se,ee,ce){let de=s.convert(B.format,B.colorSpace),Y=s.convert(B.type),K=E(B.internalFormat,de,Y,B.normalized,B.colorSpace),ue=i.get(S),R=i.get(B);if(R.__renderTarget=S,!ue.__hasExternalTextures){let j=Math.max(1,S.width>>ce),W=Math.max(1,S.height>>ce);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ce,K,j,W,S.depth,0,de,Y,null):t.texImage2D(ee,ce,K,j,W,0,de,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ge(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,R.__webglTexture,0,St(S)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,R.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ui(C,S,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let se=S.depthTexture,ee=se&&se.isDepthTexture?se.type:null,ce=_(S.stencilBuffer,ee),de=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(S),ce,S.width,S.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(S),ce,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ce,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,C)}else{let se=S.textures;for(let ee=0;ee<se.length;ee++){let ce=se[ee],de=s.convert(ce.format,ce.colorSpace),Y=s.convert(ce.type),K=E(ce.internalFormat,de,Y,ce.normalized,ce.colorSpace);ge(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(S),K,S.width,S.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(S),K,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,K,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(C,S,B){let se=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(S.depthTexture);ee.__renderTarget=S;let ce=se?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||ce.width!==S.width||ce.height!==S.height)&&(ce.width=S.width,ce.height=S.height,S.depthTexture.needsUpdate=!0),se?ve(S.depthTexture,0):me(S.depthTexture,0);let de=ee.__webglTexture,Y=St(S),K=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,ue=S.depthTexture.format===Gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Oi)ge(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,K,de,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ue,K,de,0);else if(S.depthTexture.format===Gi)ge(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,K,de,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ue,K,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bn(C){let S=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),se){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=se}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let se=0;se<6;se++)Gt(S.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?Gt(S.__webglFramebuffer[0],C,0):Gt(S.__webglFramebuffer,C,0);else if(B){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=n.createRenderbuffer(),ui(S.__webglDepthbuffer[se],C,!1);else{let ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ce)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ui(S.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function zn(C,S,B){let se=i.get(C);S!==void 0&&Mt(se.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Bn(C)}function kn(C){let S=C.texture,B=i.get(C),se=i.get(S);C.addEventListener("dispose",O),P(C);let ee=C.textures,ce=C.isWebGLCubeRenderTarget===!0,de=ee.length>1;if(de||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=S.version,a.memory.textures++),ce){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let K=0;K<S.mipmaps.length;K++)B.__webglFramebuffer[Y][K]=n.createFramebuffer()}else B.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(S.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<S.mipmaps.length;Y++)B.__webglFramebuffer[Y]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(de)for(let Y=0,K=ee.length;Y<K;Y++){let ue=i.get(ee[Y]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ge(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<ee.length;Y++){let K=ee[Y];B.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let ue=s.convert(K.format,K.colorSpace),R=s.convert(K.type),j=E(K.internalFormat,ue,R,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),W=St(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,j,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ui(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),rt(n.TEXTURE_CUBE_MAP,S);for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Mt(B.__webglFramebuffer[Y][K],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else Mt(B.__webglFramebuffer[Y],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(S)?y(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Y=0,K=ee.length;Y<K;Y++){let ue=ee[Y],R=i.get(ue),j=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,R.__webglTexture),rt(j,ue),Mt(B.__webglFramebuffer,C,ue,n.COLOR_ATTACHMENT0+Y,j,0),b(ue)&&y(j)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,se.__webglTexture),rt(Y,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Mt(B.__webglFramebuffer[K],C,S,n.COLOR_ATTACHMENT0,Y,K);else Mt(B.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,Y,0);b(S)?y(Y):S.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Bn(C)}function N(C){let S=C.textures;for(let B=0,se=S.length;B<se;B++){let ee=S[B];if(b(ee)&&ee.mipmapsAutoUpdate===!0){let ce=A(C),de=i.get(ee).__webglTexture;t.bindTexture(ce,de),y(ce),t.unbindTexture()}}}let Hn=[];function bt(C){if(C.samples>0){if(ge(C)===!1){let S=C.textures,B=C.width,se=C.height,ee=n.COLOR_BUFFER_BIT,ce=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(C),Y=S.length>1;if(Y)for(let ue=0;ue<S.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ue=0;ue<S.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let R=i.get(S[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,B,se,0,0,B,se,ee,n.NEAREST),c===!0&&(Hn.length=0,Hn.push(n.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Hn.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Hn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let ue=0;ue<S.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let R=i.get(S[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,R,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function St(C){return Math.min(r.maxSamples,C.samples)}function ge(C){let S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ft(C){let S=a.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function Ue(C,S){let B=C.colorSpace,se=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==di&&B!==Dn&&(et.getTransfer(B)===ut?(se!==ii||ee!==Ln)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",B)),S}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Ne,this.resetTextureUnits=te,this.getTextureUnits=ne,this.setTextureUnits=Se,this.setTexture2D=me,this.setTexture2DArray=be,this.setTexture3D=Ie,this.setTextureCube=ve,this.rebindTextures=zn,this.setupRenderTarget=kn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Bn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ge,this.dispose=G}function $b(n,e){function t(i,r=Dn){let s,a=et.getTransfer(r);if(i===Ln)return n.UNSIGNED_BYTE;if(i===Cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ah)return n.BYTE;if(i===oh)return n.SHORT;if(i===Ps)return n.UNSIGNED_SHORT;if(i===Ac)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===zt)return n.HALF_FLOAT;if(i===uh)return n.ALPHA;if(i===hh)return n.RGB;if(i===ii)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===Gi)return n.DEPTH_STENCIL;if(i===Rc)return n.RED;if(i===Pc)return n.RED_INTEGER;if(i===ur)return n.RG;if(i===Ic)return n.RG_INTEGER;if(i===Lc)return n.RGBA_INTEGER;if(i===Na||i===Ua||i===Fa||i===Oa)if(a===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Na)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Na)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dc||i===Nc||i===Uc||i===Fc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Dc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oc||i===Bc||i===zc||i===kc||i===Hc||i===Ba||i===Vc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Oc||i===Bc)return a===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===zc)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===kc)return s.COMPRESSED_R11_EAC;if(i===Hc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ba)return s.COMPRESSED_RG11_EAC;if(i===Vc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gc||i===Wc||i===Xc||i===qc||i===$c||i===Yc||i===Jc||i===Zc||i===Kc||i===jc||i===Qc||i===el||i===tl||i===nl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gc)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wc)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yc)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jc)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zc)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kc)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qc)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===el)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===il||i===rl||i===sl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===il)return a===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===al||i===ol||i===za||i===cl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===al)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ol)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jb=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ze({vertexShader:Yb,fragmentShader:Jb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends pi{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new Ph,d={},v=t.getContextAttributes(),b=null,y=null,A=[],E=[],_=new Re,T=null,P=null,w=new cn;w.viewport=new yt;let I=new cn;I.viewport=new yt;let O=[w,I],X=new Sc,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=A[Z];return me===void 0&&(me=new bs,A[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=A[Z];return me===void 0&&(me=new bs,A[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=A[Z];return me===void 0&&(me=new bs,A[Z]=me),me.getHandSpace()};function $(Z){let me=E.indexOf(Z.inputSource);if(me===-1)return;let be=A[me];be!==void 0&&(be.update(Z.inputSource,Z.frame,l||a),be.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",re);for(let Z=0;Z<A.length;Z++){let me=E[Z];me!==null&&(E[Z]=null,A[Z].disconnect(me))}D=null,G=null,g.reset();for(let Z in d)delete d[Z];if(e.setRenderTarget(b),p=null,f=null,h=null,r=null,y=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",H),r.addEventListener("inputsourceschange",re),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ie=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?Gi:Oi,Ie=v.stencil?Ur:ni);let He={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(He),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ct(f.textureWidth,f.textureHeight,{format:ii,type:Ln,depthTexture:new zi(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,be),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ct(p.framebufferWidth,p.framebufferHeight,{format:ii,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ne.setContext(r),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(Z){for(let me=0;me<Z.removed.length;me++){let be=Z.removed[me],Ie=E.indexOf(be);Ie>=0&&(E[Ie]=null,A[Ie].disconnect(be))}for(let me=0;me<Z.added.length;me++){let be=Z.added[me],Ie=E.indexOf(be);if(Ie===-1){for(let He=0;He<A.length;He++)if(He>=E.length){E.push(be),Ie=He;break}else if(E[He]===null){E[He]=be,Ie=He;break}if(Ie===-1)break}let ve=A[Ie];ve&&ve.connect(be)}}function V(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let me=Z.near,be=Z.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(be=g.depthFar)),X.near=I.near=w.near=me,X.far=I.far=w.far=be,(D!==X.near||G!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,G=X.far),X.layers.mask=Z.layers.mask|6,w.layers.mask=X.layers.mask&-5,I.layers.mask=X.layers.mask&-3;let Ie=Z.parent,ve=X.cameras;V(X,Ie);for(let He=0;He<ve.length;He++)V(ve[He],Ie);X.projectionMatrix.copy(w.projectionMatrix),X.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),te(Z,X,Ie)};function te(Z,me,be){be===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=tc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(Z){return d[Z]};let ne=null;function Se(Z,me){if(u=me.getViewerPose(l||a),m=me,u!==null){let be=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ie=!1;be.length!==X.cameras.length&&(X.cameras.length=0,Ie=!0);for(let De=0;De<be.length;De++){let rt=be[De],lt=null;if(p!==null)lt=p.getViewport(rt);else{let Kt=h.getViewSubImage(f,rt);lt=Kt.viewport,De===0&&(e.setRenderTargetTextures(y,Kt.colorTexture,Kt.depthStencilTexture),e.setRenderTarget(y))}let Ke=O[De];Ke===void 0&&(Ke=new cn,Ke.layers.enable(De),Ke.viewport=new yt,O[De]=Ke),Ke.matrix.fromArray(rt.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(rt.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(lt.x,lt.y,lt.width,lt.height),De===0&&(X.matrix.copy(Ke.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ie===!0&&X.cameras.push(Ke)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let De=h.getDepthInformation(be[0]);De&&De.isValid&&De.texture&&g.init(De,r.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let De=0;De<be.length;De++){let rt=be[De].camera;if(rt){let lt=d[rt];lt||(lt=new Ca,d[rt]=lt);let Ke=h.getCameraImage(rt);lt.sourceTexture=Ke}}}}for(let be=0;be<A.length;be++){let Ie=E[be],ve=A[be];Ie!==null&&ve!==void 0&&ve.update(Ie,me,l||a)}ne&&ne(Z,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),m=null}let Ne=new Am;Ne.setAnimationLoop(Se),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}},Zb=new dt,Fm=new Ve;Fm.set(-1,0,0,0,1,0,0,0,1);function Kb(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,xh(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,v,b,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(g,d):d.isMeshLambertMaterial?(s(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(g,d),h(g,d)):d.isMeshPhongMaterial?(s(g,d),u(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),x(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?c(g,d,v,b):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Dt&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Dt&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let v=e.get(d),b=v.envMap,y=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Fm),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,v,b){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=b*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dt&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let v=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jb(n,e,t,i){let r={},s={};function a(v,b){let y=b.program;i.uniformBlockBinding(v,y,r[v.id])}function o(v,b){let y=r[v.id];y===void 0&&(m(v),y=c(v),r[v.id]=y,v.addEventListener("dispose",g));let A=b.program;i.updateUBOMapping(v,A);let E=e.render.frame;s[v.id]!==E&&(l(v),s[v.id]=E)}function c(v){let b=n.createBuffer(),y=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(v){let b=r[v.id],y=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,_=y.length;E<_;E++){let T=y[E];if(Array.isArray(T))for(let P=0,w=T.length;P<w;P++)u(T[P],E,P,A);else u(T,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,b,y,A){if(f(v,b,y,A)===!0){let E=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let P=0;P<_.length;P++){let w=_[P],I=x(w,!0);h(w,v.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function h(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function f(v,b,y,A){let E=v.value,_=b+"_"+y;if(Array.isArray(E)){A[_]===void 0&&(A[_]=[]);let T=A[_],P=!1;for(let w=0;w<E.length;w++)p(E[w],T,w)===!0&&(P=!0);return P}return p(E,A,_)}function p(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let A=b[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){let b=v.uniforms,y=0,A=16;for(let _=0,T=b.length;_<T;_++){let P=Array.isArray(b[_])?b[_]:[b[_]];for(let w=0,I=P.length;w<I;w++){let O=P[w],X=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(b[_])||Array.isArray(O.value),G=y;for(let H=0,re=X.length;H<re;H++){let V=X[H],te=x(V,D),ne=y%A,Se=ne%te.boundary,Ne=ne+Se;y+=Se,Ne!==0&&A-Ne<te.storage&&(y+=A-Ne),H===0&&(G=y),y+=te.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((y-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let E=y%A;return E>0&&(y+=A-E),v.__size=y,v.__cache={},this}function x(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let b=v.target;b.removeEventListener("dispose",g),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function d(){for(let v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:d}}var Qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function eS(){return yi===null&&(yi=new Ma(Qb,16,16,ur,zt),yi.name="DFG_LUT",yi.minFilter=en,yi.magFilter=en,yi.wrapS=fi,yi.wrapT=fi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var dl=class{constructor(e={}){let{canvas:t=Yp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Ln}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=p,g=new Set([Lc,Ic,Pc]),d=new Set([Ln,ni,Ps,Ur,Cc,wc]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,E=null,_=[],T=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,O=null,X=null,D=null,G=null;this._outputColorSpace=Qt;let $=0,H=0,re=null,V=-1,te=null,ne=new yt,Se=new yt,Ne=null,Z=new Be(0),me=0,be=t.width,Ie=t.height,ve=1,He=null,At=null,De=new yt(0,0,be,Ie),rt=new yt(0,0,be,Ie),lt=!1,Ke=new Ir,Kt=new oc,Ut=!1,Mn=!1,Mt=new dt,ui=new U,Gt=new yt,Bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zn=!1;function kn(){return re===null?ve:1}let N=i;function Hn(M,L){return t.getContext(M,L)}let bt,St,ge,Ft,Ue,Ge,C,S,B,se,ee,ce,de,Y,K,ue,R,j,W,he,oe,le,Pe;try{let M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),N===null){let L="webgl2";if(N=Hn(L,M),N===null)throw Hn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(M){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ze("WebGLRenderer: "+M.message),M}function $e(){bt=new hy(N),bt.init(),oe=new $b(N,bt),St=new ey(N,bt,e,oe),ge=new Xb(N,bt),St.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),X=N.createFramebuffer(),D=N.createFramebuffer(),G=N.createFramebuffer(),Ft=new py(N),Ue=new Ib,Ge=new qb(N,bt,ge,Ue,St,oe,Ft),C=new uy(w),S=new gv(N),le=new j_(N,S),B=new fy(N,S,Ft,le),se=new gy(N,B,S,le,Ft),j=new my(N,St,Ge),K=new ty(Ue),ee=new Pb(w,C,bt,St,le,K),ce=new Kb(w,Ue),de=new Db,Y=new zb(bt),R=new K_(w,C,ge,se,m,c),ue=new Wb(w,se,St),Pe=new jb(N,Ft,St,ge),W=new Q_(N,bt,Ft),he=new dy(N,bt,Ft),Ft.programs=ee.programs,w.capabilities=St,w.extensions=bt,w.properties=Ue,w.renderLists=de,w.shadowMap=ue,w.state=ge,w.info=Ft}x!==Ln&&(P=new xy(x,t.width,t.height,o,r,s));let ae=new Ih(w,N);this.xr=ae,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=bt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=bt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(M){M!==void 0&&(ve=M,this.setSize(be,Ie,!1))},this.getSize=function(M){return M.set(be,Ie)},this.setSize=function(M,L,k=!0){if(ae.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=M,Ie=L,t.width=Math.floor(M*ve),t.height=Math.floor(L*ve),k===!0&&(t.style.width=M+"px",t.style.height=L+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(be*ve,Ie*ve).floor()},this.setDrawingBufferSize=function(M,L,k){be=M,Ie=L,ve=k,t.width=Math.floor(M*k),t.height=Math.floor(L*k),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(x===Ln){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ne)},this.getViewport=function(M){return M.copy(De)},this.setViewport=function(M,L,k,F){M.isVector4?De.set(M.x,M.y,M.z,M.w):De.set(M,L,k,F),ge.viewport(ne.copy(De).multiplyScalar(kn()).round())},this.getScissor=function(M){return M.copy(rt)},this.setScissor=function(M,L,k,F){M.isVector4?rt.set(M.x,M.y,M.z,M.w):rt.set(M,L,k,F),ge.scissor(Se.copy(rt).multiplyScalar(kn()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(M){ge.setScissorTest(lt=M)},this.setOpaqueSort=function(M){He=M},this.setTransparentSort=function(M){At=M},this.getClearColor=function(M){return M.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,k=!0){let F=0;if(M){let z=!1;if(re!==null){let pe=re.texture.format;z=g.has(pe)}if(z){let pe=re.texture.type,Me=d.has(pe),fe=R.getClearColor(),ye=R.getClearAlpha(),we=fe.r,Xe=fe.g,je=fe.b;Me?(v[0]=we,v[1]=Xe,v[2]=je,v[3]=ye,N.clearBufferuiv(N.COLOR,0,v)):(b[0]=we,b[1]=Xe,b[2]=je,b[3]=ye,N.clearBufferiv(N.COLOR,0,b))}else F|=N.COLOR_BUFFER_BIT}L&&(F|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(F|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&N.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),R.dispose(),de.dispose(),Y.dispose(),Ge.dispose(),Ue.dispose(),C.dispose(),se.dispose(),B.dispose(),le.dispose(),Pe.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Dd),ae.removeEventListener("sessionend",Nd),Mr.stop()};function Le(M){M.preventDefault(),va("WebGLRenderer: Context Lost."),I=!0}function qe(){va("WebGLRenderer: Context Restored."),I=!1;let M=Ft.autoReset,L=ue.enabled,k=ue.autoUpdate,F=ue.needsUpdate,z=ue.type;$e(),Ft.autoReset=M,ue.enabled=L,ue.autoUpdate=k,ue.needsUpdate=F,ue.type=z}function xe(M){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ft(M){let L=M.target;L.removeEventListener("dispose",ft),Wt(L)}function Wt(M){Ji(M),Ue.remove(M)}function Ji(M){let L=Ue.get(M).programs;L!==void 0&&(L.forEach(function(k){ee.releaseProgram(k)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,k,F,z,pe){L===null&&(L=Bn);let Me=z.isMesh&&z.matrixWorld.determinantAffine()<0,fe=Sg(M,L,k,F,z);ge.setMaterial(F,Me);let ye=k.index,we=1;if(F.wireframe===!0){if(ye=B.getWireframeAttribute(k),ye===void 0)return;we=2}let Xe=k.drawRange,je=k.attributes.position,Te=Xe.start*we,Qe=(Xe.start+Xe.count)*we;pe!==null&&(Te=Math.max(Te,pe.start*we),Qe=Math.min(Qe,(pe.start+pe.count)*we)),ye!==null?(Te=Math.max(Te,0),Qe=Math.min(Qe,ye.count)):je!=null&&(Te=Math.max(Te,0),Qe=Math.min(Qe,je.count));let It=Qe-Te;if(It<0||It===1/0)return;le.setup(z,F,fe,k,ye);let xt,pt=W;if(ye!==null&&(xt=S.get(ye),pt=he,pt.setIndex(xt)),z.isMesh)F.wireframe===!0?(ge.setLineWidth(F.wireframeLinewidth*kn()),pt.setMode(N.LINES)):pt.setMode(N.TRIANGLES);else if(z.isLine){let rn=F.linewidth;rn===void 0&&(rn=1),ge.setLineWidth(rn*kn()),z.isLineSegments?pt.setMode(N.LINES):z.isLineLoop?pt.setMode(N.LINE_LOOP):pt.setMode(N.LINE_STRIP)}else z.isPoints?pt.setMode(N.POINTS):z.isSprite&&pt.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))pt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let rn=z._multiDrawStarts,Ee=z._multiDrawCounts,gn=z._multiDrawCount,at=ye?S.get(ye).bytesPerElement:1,Tr=Ue.get(F).currentProgram.getUniforms();for(let sn=0;sn<gn;sn++)Tr.setValue(N,"_gl_DrawID",sn),pt.render(rn[sn]/at,Ee[sn])}else if(z.isInstancedMesh)pt.renderInstances(Te,It,z.count);else if(k.isInstancedBufferGeometry){let rn=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ee=Math.min(k.instanceCount,rn);pt.renderInstances(Te,It,Ee)}else pt.render(Te,It)};function Ld(M,L,k,F){O!==null&&M.isNodeMaterial&&O.setObject(F,M),Ut===!0&&K.setState(M,k,!1),M.transparent===!0&&M.side===nn&&M.forceSinglePass===!1?(M.side=Dt,M.needsUpdate=!0,na(M,L,F),M.side=xi,M.needsUpdate=!0,na(M,L,F),M.side=nn):na(M,L,F)}this.compile=function(M,L,k=null){k===null&&(k=M),O!==null&&O.renderStart(M,L,k),E=Y.get(k),E.init(L),T.push(E),k.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),M!==k&&M.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),Mn=this.localClippingEnabled,Ut=K.init(this.clippingPlanes,Mn),Ut===!0&&K.setGlobalState(this.clippingPlanes,L),O!==null&&ue.render(E.state.shadowsArray,k,L);let F=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){let fe=pe[Me];Ld(fe,k,L,z),F.add(fe)}else Ld(pe,k,L,z),F.add(pe)}),E=T.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(M,L,k=null){let F=this.compile(M,L,k);return new Promise(z=>{function pe(){if(F.forEach(function(Me){let ye=Ue.get(Me).currentProgram;(ye===void 0||ye.isReady())&&F.delete(Me)}),F.size===0){z(M);return}setTimeout(pe,10)}bt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let mu=null;function yg(M){mu&&mu(M)}function Dd(){Mr.stop()}function Nd(){Mr.start()}let Mr=new Am;Mr.setAnimationLoop(yg),typeof self<"u"&&Mr.setContext(self),this.setAnimationLoop=function(M){mu=M,ae.setAnimationLoop(M),M===null?Mr.stop():Mr.start()},ae.addEventListener("sessionstart",Dd),ae.addEventListener("sessionend",Nd),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(M,L);let k=ae.enabled===!0&&ae.isPresenting===!0,F=P!==null&&(re===null||k)&&P.begin(w,re);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(L),L=ae.getCamera()),M.isScene===!0&&M.onBeforeRender(w,M,L,re),E=Y.get(M,T.length),E.init(L),E.state.textureUnits=Ge.getTextureUnits(),T.push(E),Mt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Kt.setFromArrayCamera(L):Ke.setFromProjectionMatrix(Mt,Gn,L.reversedDepth),Mn=this.localClippingEnabled,Ut=K.init(this.clippingPlanes,Mn),A=de.get(M,_.length),A.init(),_.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Me=w.xr.getDepthSensingMesh();Me!==null&&gu(Me,L,-1/0,w.sortObjects)}gu(M,L,0,w.sortObjects),A.finish(),O!==null&&O.updateLights(E.state.lightsArray),w.sortObjects===!0&&A.sort(He,At),zn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,zn&&R.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&K.beginShadows();let z=E.state.shadowsArray;if(ue.render(z,M,L),Ut===!0&&K.endShadows(),(F&&P.hasRenderPass())===!1){let Me=A.opaque,fe=A.transmissive;if(E.setupLights(),L.isArrayCamera){let ye=L.cameras;if(fe.length>0)for(let we=0,Xe=ye.length;we<Xe;we++){let je=ye[we];Fd(Me,fe,M,je)}zn&&R.render(M);for(let we=0,Xe=ye.length;we<Xe;we++){let je=ye[we];Ud(A,M,je,je.viewport)}}else fe.length>0&&Fd(Me,fe,M,L),zn&&R.render(M),Ud(A,M,L)}re!==null&&H===0&&(Ge.updateMultisampleRenderTarget(re),Ge.updateRenderTargetMipmap(re)),F&&P.end(w),M.isScene===!0&&M.onAfterRender(w,M,L),le.resetDefaultState(),V=-1,te=null,T.pop(),T.length>0?(E=T[T.length-1],Ge.setTextureUnits(E.state.textureUnits),Ut===!0&&K.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,O!==null&&O.renderEnd()};function gu(M,L,k,F){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Me=L.isArrayCamera?Kt:Ke;if(!M.frustumCulled||M.intersectsFrustum(Me)){F&&Gt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Mt);let fe=se.update(M),ye=M.material;ye.visible&&A.push(M,fe,ye,k,Gt.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Me=L.isArrayCamera?Kt:Ke;if(!M.frustumCulled||M.intersectsFrustum(Me)){let fe=se.update(M),ye=M.material;if(F&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Gt.copy(M.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Gt.copy(fe.boundingSphere.center)),Gt.applyMatrix4(M.matrixWorld).applyMatrix4(Mt)),Array.isArray(ye)){let we=fe.groups;for(let Xe=0,je=we.length;Xe<je;Xe++){let Te=we[Xe],Qe=ye[Te.materialIndex];Qe&&Qe.visible&&A.push(M,fe,Qe,k,Gt.z,Te,L)}}else ye.visible&&A.push(M,fe,ye,k,Gt.z,null,L)}}}let pe=M.children;for(let Me=0,fe=pe.length;Me<fe;Me++)gu(pe[Me],L,k,F)}function Ud(M,L,k,F){let{opaque:z,transmissive:pe,transparent:Me}=M;E.setupLightsView(k),Ut===!0&&K.setGlobalState(w.clippingPlanes,k),F&&ge.viewport(ne.copy(F)),z.length>0&&vo(z,L,k),pe.length>0&&vo(pe,L,k),Me.length>0&&vo(Me,L,k),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Fd(M,L,k,F){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[F.id]===void 0){let Te=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[F.id]=new Ct(1,1,{generateMipmaps:!0,type:Te?zt:Ln,minFilter:ti,samples:Math.max(4,St.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let pe=E.state.transmissionRenderTarget[F.id],Me=F.viewport||ne;pe.setSize(Me.z*w.transmissionResolutionScale,Me.w*w.transmissionResolutionScale);let fe=w.getRenderTarget(),ye=w.getActiveCubeFace(),we=w.getActiveMipmapLevel();w.setRenderTarget(pe),w.getClearColor(Z),me=w.getClearAlpha(),me<1&&w.setClearColor(16777215,.5),w.clear(),zn&&R.render(k);let Xe=w.toneMapping;w.toneMapping=_i;let je=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),E.setupLightsView(F),Ut===!0&&K.setGlobalState(w.clippingPlanes,F),vo(M,k,F),Ge.updateMultisampleRenderTarget(pe),Ge.updateRenderTargetMipmap(pe),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Qe=0,It=L.length;Qe<It;Qe++){let xt=L[Qe],{object:pt,geometry:rn,material:Ee,group:gn}=xt;if(Ee.side===nn&&pt.layers.test(F.layers)){let at=Ee.side;Ee.side=Dt,Ee.needsUpdate=!0,Od(pt,k,F,rn,Ee,gn),Ee.side=at,Ee.needsUpdate=!0,Te=!0}}Te===!0&&(Ge.updateMultisampleRenderTarget(pe),Ge.updateRenderTargetMipmap(pe))}w.setRenderTarget(fe,ye,we),w.setClearColor(Z,me),je!==void 0&&(F.viewport=je),w.toneMapping=Xe}function vo(M,L,k){let F=L.isScene===!0?L.overrideMaterial:null;for(let z=0,pe=M.length;z<pe;z++){let Me=M[z],{object:fe,geometry:ye,group:we}=Me,Xe=Me.material;Xe.allowOverride===!0&&F!==null&&(Xe=F),fe.layers.test(k.layers)&&Od(fe,L,k,ye,Xe,we)}}function Od(M,L,k,F,z,pe){O!==null&&z.isNodeMaterial&&O.setObject(M,z),M.onBeforeRender(w,L,k,F,z,pe),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(w,L,k,F,M,pe),z.transparent===!0&&z.side===nn&&z.forceSinglePass===!1?(z.side=Dt,z.needsUpdate=!0,w.renderBufferDirect(k,L,F,z,M,pe),z.side=xi,z.needsUpdate=!0,w.renderBufferDirect(k,L,F,z,M,pe),z.side=nn):w.renderBufferDirect(k,L,F,z,M,pe),M.onAfterRender(w,L,k,F,z,pe)}function Bd(M){let L=0;for(let k of M)k.texture!==null&&L++;return L}function na(M,L,k){L.isScene!==!0&&(L=Bn);let F=Ue.get(M),z=E.state.lights,pe=E.state.shadowsArray,Me=z.state.version,fe=ee.getParameters(M,z.state,pe,L,k,E.state.lightProbeGridArray),ye=ee.getProgramCacheKey(fe),we=F.programs;F.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;let Xe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;F.envMap=C.get(M.envMap||F.environment,Xe),F.envMapRotation=F.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,we===void 0&&(M.addEventListener("dispose",ft),we=new Map,F.programs=we,F.programVariants=new Map);let je=we.get(ye);if(je!==void 0){if(F.currentProgram===je&&F.lightsStateVersion===Me)return kd(M,fe),je}else fe.uniforms=ee.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,k,fe),M.onBeforeCompile(fe,w),je=ee.acquireProgram(fe,ye),we.set(ye,je),F.uniforms=fe.uniforms;let Te=F.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Te.clippingPlanes=K.uniform),kd(M,fe),F.needsLights=Tg(M),F.lightsStateVersion=Me,F.needsLights&&(Te.ambientLightColor.value=z.state.ambient,Te.lightProbe.value=z.state.probe,Te.sunLights.value=z.state.sun,Te.sunLightShadows.value=z.state.sunShadow,Te.directionalLights.value=z.state.directional,Te.directionalLightShadows.value=z.state.directionalShadow,Te.spotLights.value=z.state.spot,Te.spotLightShadows.value=z.state.spotShadow,Te.rectAreaLights.value=z.state.rectArea,Te.ltc_1.value=z.state.rectAreaLTC1,Te.ltc_2.value=z.state.rectAreaLTC2,Te.pointLights.value=z.state.point,Te.pointLightShadows.value=z.state.pointShadow,Te.hemisphereLights.value=z.state.hemi,Te.sunShadowMatrix.value=z.state.sunShadowMatrix,Te.sunShadowCascade.value=z.state.sunShadowCascade,Te.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Te.spotLightMatrix.value=z.state.spotLightMatrix,Te.spotLightMap.value=z.state.spotLightMap,Te.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=Bd(E.state.lightProbeGridArray),F.currentProgram=je,F.uniformsList=null,je}function bg(M,L,k,F,z){let pe=Ue.get(M),Me=pe.currentProgram.id+","+F+","+z,fe=pe.programVariants.get(Me);return fe===void 0?(fe=na(M,L,k),pe.programVariants.set(Me,fe)):(pe.currentProgram=fe,pe.uniformsList=null,pe.outputColorSpace=F,pe.toneMapping=z),fe}function zd(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=Is.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function kd(M,L){let k=Ue.get(M);k.outputColorSpace=L.outputColorSpace,k.batching=L.batching,k.batchingColor=L.batchingColor,k.instancing=L.instancing,k.instancingColor=L.instancingColor,k.instancingMorph=L.instancingMorph,k.skinning=L.skinning,k.morphTargets=L.morphTargets,k.morphNormals=L.morphNormals,k.morphColors=L.morphColors,k.morphTargetsCount=L.morphTargetsCount,k.numClippingPlanes=L.numClippingPlanes,k.numIntersection=L.numClipIntersection,k.vertexAlphas=L.vertexAlphas,k.vertexTangents=L.vertexTangents,k.toneMapping=L.toneMapping}function Sg(M,L,k,F,z){L.isScene!==!0&&(L=Bn),Ge.resetTextureUnits();let pe=L.fog,Me=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,fe=re===null?w.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:et.workingColorSpace,ye=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,we=C.get(F.envMap||Me,ye),Xe=F.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,je=!!k.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Te=!!k.morphAttributes.position,Qe=!!k.morphAttributes.normal,It=!!k.morphAttributes.color,xt=_i;F.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(xt=w.toneMapping);let pt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,rn=pt!==void 0?pt.length:0,Ee=Ue.get(F),gn=E.state.lights;if(Ut===!0&&(Mn===!0||M!==te)){let Tt=M===te&&F.id===V;K.setState(F,M,Tt)}let at=!1,Tr=!1;F.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==gn.state.version||z.isBatchedMesh&&Ee.batching===!1||!z.isBatchedMesh&&Ee.batching===!0||z.isBatchedMesh&&Ee.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ee.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ee.instancing===!1||!z.isInstancedMesh&&Ee.instancing===!0||z.isSkinnedMesh&&Ee.skinning===!1||!z.isSkinnedMesh&&Ee.skinning===!0||z.isInstancedMesh&&Ee.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ee.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ee.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ee.instancingMorph===!1&&z.morphTexture!==null||Ee.envMap!==we||F.fog===!0&&Ee.fog!==pe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==K.numPlanes||Ee.numIntersection!==K.numIntersection)||Ee.vertexAlphas!==Xe||Ee.vertexTangents!==je||Ee.morphTargets!==Te||Ee.morphNormals!==Qe||Ee.morphColors!==It||Ee.morphTargetsCount!==rn||Ee.numLightProbeGrids!==Bd(E.state.lightProbeGridArray)?at=!0:(Ee.outputColorSpace!==fe||Ee.toneMapping!==xt)&&(Tr=!0):(at=!0,Ee.__version=F.version);let sn=Ee.currentProgram;(at===!0||Tr===!0)&&(sn=Tr===!0?bg(F,L,z,fe,xt):na(F,L,z),O&&F.isNodeMaterial&&O.onUpdateProgram(F,sn,Ee));let xo=!1,Zi=!1,Er=!1,it=sn.getUniforms(),jt=Ee.uniforms;if(ge.useProgram(sn.program)&&(xo=!0,Zi=!0,Er=!0),F.id!==V&&(V=F.id,Zi=!0),xo||te!==M){ge.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),it.setValue(N,"projectionMatrix",M.projectionMatrix),it.setValue(N,"viewMatrix",M.matrixWorldInverse);let Xt=it.map.cameraPosition;Xt!==void 0&&Xt.setValue(N,ui.setFromMatrixPosition(M.matrixWorld)),St.logarithmicDepthBuffer&&it.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&it.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),te!==M&&(te=M,Zi=!0,Er=!0)}if(Ee.needsLights&&(gn.state.sunShadowMap.length>0&&it.setValue(N,"sunShadowMap",gn.state.sunShadowMap,Ge),gn.state.directionalShadowMap.length>0&&it.setValue(N,"directionalShadowMap",gn.state.directionalShadowMap,Ge),gn.state.spotShadowMap.length>0&&it.setValue(N,"spotShadowMap",gn.state.spotShadowMap,Ge),gn.state.pointShadowMap.length>0&&it.setValue(N,"pointShadowMap",gn.state.pointShadowMap,Ge)),z.isSkinnedMesh){it.setOptional(N,z,"bindMatrix"),it.setOptional(N,z,"bindMatrixInverse");let Tt=z.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),it.setValue(N,"boneTexture",Tt.boneTexture,Ge))}z.isBatchedMesh&&(it.setOptional(N,z,"batchingTexture"),it.setValue(N,"batchingTexture",z._matricesTexture,Ge),it.setOptional(N,z,"batchingIdTexture"),it.setValue(N,"batchingIdTexture",z._indirectTexture,Ge),it.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&it.setValue(N,"batchingColorTexture",z._colorsTexture,Ge));let Zn=k.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&j.update(z,k,sn),(Zi||Ee.receiveShadow!==z.receiveShadow)&&(Ee.receiveShadow=z.receiveShadow,it.setValue(N,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(jt.envMapIntensity.value=L.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=eS()),Zi){if(it.setValue(N,"toneMappingExposure",w.toneMappingExposure),Ee.needsLights&&Mg(jt,Er),pe&&F.fog===!0&&ce.refreshFogUniforms(jt,pe),ce.refreshMaterialUniforms(jt,F,ve,Ie,E.state.transmissionRenderTarget[M.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let Tt=y,Xt=0;for(let Ri of E.state.lightProbeGridArray)Ri.texture!==null&&(Tt.textures[Xt]=Ri.texture,Tt.min[Xt]=Ri.boundingBox.min,Tt.max[Xt]=Ri.boundingBox.max,Tt.resolution[Xt]=Ri.resolution,Xt++);for(let Ri in Tt)Tt[Ri].length=Xt;jt.probesSH.value=Tt.textures,jt.probesMin.value=Tt.min,jt.probesMax.value=Tt.max,jt.probesResolution.value=Tt.resolution}Is.upload(N,zd(Ee),jt,Ge)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Is.upload(N,zd(Ee),jt,Ge),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&it.setValue(N,"center",z.center),it.setValue(N,"modelViewMatrix",z.modelViewMatrix),it.setValue(N,"normalMatrix",z.normalMatrix),it.setValue(N,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let Tt=F.uniformsGroups;for(let Xt=0,Ri=Tt.length;Xt<Ri;Xt++){let Vd=Tt[Xt];Pe.update(Vd,sn),Pe.bind(Vd,sn)}}return sn}function Mg(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Tg(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(M,L,k){let F=Ue.get(M);F.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Ue.get(M.texture).__webglTexture=L,Ue.get(M.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:k,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let k=Ue.get(M);k.__webglFramebuffer=L,k.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,k=0){re=M,$=L,H=k;let F=null,z=!1,pe=!1;if(M){let fe=Ue.get(M);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(N.FRAMEBUFFER,fe.__webglFramebuffer),ne.copy(M.viewport),Se.copy(M.scissor),Ne=M.scissorTest,ge.viewport(ne),ge.scissor(Se),ge.setScissorTest(Ne),V=-1;return}else if(fe.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(fe.__hasExternalTextures)Ge.rebindTextures(M,Ue.get(M.texture).__webglTexture,Ue.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Xe=M.depthTexture;if(fe.__boundDepthTexture!==Xe){if(Xe!==null&&Ue.has(Xe)&&(M.width!==Xe.image.width||M.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}let ye=M.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(pe=!0);let we=Ue.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(we[L])?F=we[L][k]:F=we[L],z=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?F=Ue.get(M).__webglMultisampledFramebuffer:Array.isArray(we)?F=we[k]:F=we,ne.copy(M.viewport),Se.copy(M.scissor),Ne=M.scissorTest}else ne.copy(De).multiplyScalar(ve).floor(),Se.copy(rt).multiplyScalar(ve).floor(),Ne=lt;if(k!==0&&(F=X),ge.bindFramebuffer(N.FRAMEBUFFER,F)&&ge.drawBuffers(M,F),ge.viewport(ne),ge.scissor(Se),ge.setScissorTest(Ne),z){let fe=Ue.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,fe.__webglTexture,k)}else if(pe){let fe=L;for(let ye=0;ye<M.textures.length;ye++){let we=Ue.get(M.textures[ye]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ye,we.__webglTexture,k,fe)}}else if(M!==null&&k!==0){let fe=Ue.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fe.__webglTexture,k)}V=-1};function Hd(M){let L=Ue.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=St.textureFormatReadable(M.format),L.__typeReadable=St.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,k,F,z,pe,Me,fe=0){if(!(M&&M.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Me!==void 0&&(ye=ye[Me],Array.isArray(ye)&&(ye=ye[0])),ye){ge.bindFramebuffer(N.FRAMEBUFFER,ye);try{let we=M.textures[fe],Xe=we.format,je=we.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+fe);let Te=Hd(we);if(Te.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-F&&k>=0&&k<=M.height-z&&N.readPixels(L,k,F,z,oe.convert(Xe),oe.convert(je),pe)}finally{let we=re!==null?Ue.get(re).__webglFramebuffer:null;ge.bindFramebuffer(N.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(M,L,k,F,z,pe,Me,fe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Me!==void 0&&(ye=ye[Me],Array.isArray(ye)&&(ye=ye[0])),ye)if(L>=0&&L<=M.width-F&&k>=0&&k<=M.height-z){ge.bindFramebuffer(N.FRAMEBUFFER,ye);let we=M.textures[fe],Xe=we.format,je=we.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+fe);let Te=Hd(we);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Qe),N.bufferData(N.PIXEL_PACK_BUFFER,pe.byteLength,N.STREAM_READ),N.readPixels(L,k,F,z,oe.convert(Xe),oe.convert(je),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let It=re!==null?Ue.get(re).__webglFramebuffer:null;ge.bindFramebuffer(N.FRAMEBUFFER,It);let xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Zp(N,xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Qe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Qe),N.deleteSync(xt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,k=0){let F=Math.pow(2,-k),z=Math.floor(M.image.width*F),pe=Math.floor(M.image.height*F),Me=L!==null?L.x:0,fe=L!==null?L.y:0;Ge.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,k,0,0,Me,fe,z,pe),ge.unbindTexture()},this.copyTextureToTexture=function(M,L,k=null,F=null,z=0,pe=0){let Me,fe,ye,we,Xe,je,Te,Qe,It,xt=M.isCompressedTexture?M.mipmaps[pe]:M.image;if(k!==null)Me=k.max.x-k.min.x,fe=k.max.y-k.min.y,ye=k.isBox3?k.max.z-k.min.z:1,we=k.min.x,Xe=k.min.y,je=k.isBox3?k.min.z:0;else{let it=Math.pow(2,-z);Me=Math.floor(xt.width*it),fe=Math.floor(xt.height*it),M.isDataArrayTexture?ye=xt.depth:M.isData3DTexture?ye=Math.floor(xt.depth*it):ye=1,we=0,Xe=0,je=0}F!==null?(Te=F.x,Qe=F.y,It=F.z):(Te=0,Qe=0,It=0);let pt=oe.convert(L.format),rn=oe.convert(L.type),Ee;L.isData3DTexture?(Ge.setTexture3D(L,0),Ee=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ge.setTexture2DArray(L,0),Ee=N.TEXTURE_2D_ARRAY):(Ge.setTexture2D(L,0),Ee=N.TEXTURE_2D),ge.activeTexture(N.TEXTURE0),ge.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ge.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ge.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let gn=ge.getParameter(N.UNPACK_ROW_LENGTH),at=ge.getParameter(N.UNPACK_IMAGE_HEIGHT),Tr=ge.getParameter(N.UNPACK_SKIP_PIXELS),sn=ge.getParameter(N.UNPACK_SKIP_ROWS),xo=ge.getParameter(N.UNPACK_SKIP_IMAGES);ge.pixelStorei(N.UNPACK_ROW_LENGTH,xt.width),ge.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt.height),ge.pixelStorei(N.UNPACK_SKIP_PIXELS,we),ge.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),ge.pixelStorei(N.UNPACK_SKIP_IMAGES,je);let Zi=M.isDataArrayTexture||M.isData3DTexture,Er=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let it=Ue.get(M),jt=Ue.get(L),Zn=Ue.get(it.__renderTarget),Tt=Ue.get(jt.__renderTarget);ge.bindFramebuffer(N.READ_FRAMEBUFFER,Zn.__webglFramebuffer),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Xt=0;Xt<ye;Xt++)Zi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(M).__webglTexture,z,je+Xt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(L).__webglTexture,pe,It+Xt)),N.blitFramebuffer(we,Xe,we+Me,Xe+fe,Te,Qe,Te+Me,Qe+fe,N.DEPTH_BUFFER_BIT,N.NEAREST);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Ue.has(M)){let it=Ue.get(M),jt=Ue.get(L);ge.bindFramebuffer(N.READ_FRAMEBUFFER,D),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let Zn=0;Zn<ye;Zn++)Zi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,it.__webglTexture,z,je+Zn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,it.__webglTexture,z),Er?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,jt.__webglTexture,pe,It+Zn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,jt.__webglTexture,pe),z!==0?N.blitFramebuffer(we,Xe,we+Me,Xe+fe,Te,Qe,Te+Me,Qe+fe,N.COLOR_BUFFER_BIT,N.NEAREST):Er?N.copyTexSubImage3D(Ee,pe,Te,Qe,It+Zn,we,Xe,Me,fe):N.copyTexSubImage2D(Ee,pe,Te,Qe,we,Xe,Me,fe);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Er?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Ee,pe,Te,Qe,It,Me,fe,ye,pt,rn,xt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Ee,pe,Te,Qe,It,Me,fe,ye,pt,xt.data):N.texSubImage3D(Ee,pe,Te,Qe,It,Me,fe,ye,pt,rn,xt):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pe,Te,Qe,Me,fe,pt,rn,xt.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pe,Te,Qe,xt.width,xt.height,pt,xt.data):N.texSubImage2D(N.TEXTURE_2D,pe,Te,Qe,Me,fe,pt,rn,xt);ge.pixelStorei(N.UNPACK_ROW_LENGTH,gn),ge.pixelStorei(N.UNPACK_IMAGE_HEIGHT,at),ge.pixelStorei(N.UNPACK_SKIP_PIXELS,Tr),ge.pixelStorei(N.UNPACK_SKIP_ROWS,sn),ge.pixelStorei(N.UNPACK_SKIP_IMAGES,xo),pe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Ee),ge.unbindTexture()},this.initRenderTarget=function(M){Ue.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),ge.unbindTexture()},this.resetState=function(){$=0,H=0,re=null,ge.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Lh=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return tS(e).buffer}};function tS(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function Uh(n){return new Dh(n).unpack()}function Fh(n){let e=new Nh,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Dh=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,r="",s,a;for(;i<e;)s=t[i],s<160?(a=s,i++):(s^192)<32?(a=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(a=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(a=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(a);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*a}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Nh=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),a=2**32,o=t<<31|i+1023<<20|s/a&1048575,c=s%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let a=t[s];if(e.hasOwnProperty(a)){this.pack(a);let o=this.pack(e[a]);if(o instanceof Promise)return o.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Lh,this._textEncoder=new TextEncoder}};var zm=!0,km=!0;function Ds(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Si(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Wa("Unable to polyfill events");return}let r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(o,c){if(o!==e)return s.apply(this,arguments);let l=u=>{let h=t(u);h&&(c.handleEvent?c.handleEvent(h):c(h))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),s.apply(this,[o,l])};let a=r.removeEventListener;r.removeEventListener=function(o,c){if(o!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(c))return a.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function Hm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(zm=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Vm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(km=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Wa(){if(typeof window=="object"){if(zm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Ns(n,e){km&&console.warn(n+" is deprecated, please use "+e+" instead.")}function Gm(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){let r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Ds(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Ds(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Ds(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=Ds(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Bm(n){return Object.prototype.toString.call(n)==="[object Object]"}function Bh(n){return Bm(n)?Object.keys(n).reduce(function(e,t){let i=Bm(n[t]),r=i?Bh(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function Oh(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Oh(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{Oh(n,n.get(r),t)})}))}function zh(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&s.push(a)}),s.forEach(a=>{n.forEach(o=>{o.type===i&&o.trackId===a.id&&Oh(n,o,r)})}),r}var xl={};Ar(xl,{fixNegotiationNeeded:()=>Xh,shimAddTrackRemoveTrack:()=>Wh,shimAddTrackRemoveTrackWithNative:()=>Xm,shimGetSendersWithDtmf:()=>Vh,shimGetUserMedia:()=>gl,shimMediaStream:()=>kh,shimOnTrack:()=>Hh,shimPeerConnection:()=>vl,shimSenderReceiverGetStats:()=>Gh});var Wm=Wa;function gl(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let u=typeof o[l]=="object"?o[l]:{ideal:o[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let h=function(f,p){return f?f+p.charAt(0).toUpperCase()+p.slice(1):p==="deviceId"?"sourceId":p};if(u.ideal!==void 0){c.optional=c.optional||[];let f={};typeof u.ideal=="number"?(f[h("min",l)]=u.ideal,c.optional.push(f),f={},f[h("max",l)]=u.ideal,c.optional.push(f)):(f[h("",l)]=u.ideal,c.optional.push(f))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[h("",l)]=u.exact):["min","max"].forEach(f=>{u[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[h(f,l)]=u[f])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},r=function(o,c){if(e.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let l=function(u,h,f){h in u&&!(f in u)&&(u[f]=u[h],delete u[h])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete o.video.facingMode;let h;if(l.exact==="environment"||l.ideal==="environment"?h=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(h=["front"]),h)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(m=>m.kind==="videoinput");let p=f.find(m=>h.some(x=>m.label.toLowerCase().includes(x)));return!p&&f.length&&h.includes("back")&&(p=f[f.length-1]),p&&(o.video.deviceId=l.exact?{exact:p.deviceId}:{ideal:p.deviceId}),o.video=i(o.video),Wm("chrome: "+JSON.stringify(o)),c(o)})}o.video=i(o.video)}return Wm("chrome: "+JSON.stringify(o)),c(o)},s=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){r(o,u=>{t.webkitGetUserMedia(u,c,h=>{l&&l(s(h))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){let o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return r(c,l=>o(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(s(u))))}}}function kh(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Hh(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):a={track:s.track};let o=new Event("track");o.track=s.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[r.stream],this.dispatchEvent(o)}),r.stream.getTracks().forEach(s=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===s.id):a={track:s};let o=new Event("track");o.track=s,o.receiver=a,o.transceiver={receiver:a},o.streams=[r.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Si(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Vh(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,c){let l=r.apply(this,arguments);return l||(l=e(this,o),this._senders.push(l)),l};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){s.apply(this,arguments);let c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(a=>{this._senders.push(e(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(a=>{let o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Gh(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});let r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=r.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>zh(o,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let s=i.apply(this,[]);return s.forEach(a=>a._pc=this),s}),Si(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(a=>zh(a,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let r=arguments[0],s,a,o;return this.getSenders().forEach(c=>{c.track===r&&(s?o=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===r&&(a?o=!0:a=c),c.track===r)),o||s&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Xm(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(h=>h.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),r.apply(this,arguments)}}function Wh(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Xm(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(h=>this._reverseStreams[h.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(h=>{if(this.getSenders().find(p=>p.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let h=new n.MediaStream(u.getTracks());this._streams[u.id]=h,this._reverseStreams[h.id]=u,u=h}i.apply(this,[u])};let r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(x=>x===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[h.id];if(m)m.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new n.MediaStream([u]);this._streams[h.id]=x,this._reverseStreams[x.id]=h,this.addStream(x)}return this.getSenders().find(x=>x.track===u)};function s(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let p=l._reverseStreams[f],m=l._streams[p.id];h=h.replace(new RegExp(m.id,"g"),p.id)}),new RTCSessionDescription({type:u.type,sdp:h})}function a(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let p=l._reverseStreams[f],m=l._streams[p.id];h=h.replace(new RegExp(p.id,"g"),m.id)}),new RTCSessionDescription({type:u.type,sdp:h})}["createOffer","createAnswer"].forEach(function(l){let u=n.RTCPeerConnection.prototype[l],h={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[m=>{let x=s(this,m);f[0].apply(null,[x])},m=>{f[1]&&f[1].apply(null,m)},arguments[2]]):u.apply(this,arguments).then(m=>s(this,m))}};n.RTCPeerConnection.prototype[l]=h[l]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:s(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(p=>{this._streams[p].getTracks().find(x=>u.track===x)&&(f=this._streams[p])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function vl(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function Xh(n,e){e.version>102||Si(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var bl={};Ar(bl,{shimAddTransceiver:()=>jh,shimCreateAnswer:()=>tf,shimCreateOffer:()=>ef,shimGetDisplayMedia:()=>qm,shimGetParameters:()=>Qh,shimGetStats:()=>$h,shimGetUserMedia:()=>_l,shimOnTrack:()=>qh,shimPeerConnection:()=>yl,shimRTCDataChannel:()=>Kh,shimReceiverGetStats:()=>Jh,shimRemoveStream:()=>Zh,shimSenderGetStats:()=>Yh});function _l(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,a){Ns("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a.audio,"autoGainControl","mozAutoGainControl"),r(a.audio,"noiseSuppression","mozNoiseSuppression")),s(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let o=a.apply(this,arguments);return r(o,"mozAutoGainControl","autoGainControl"),r(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o,"autoGainControl","mozAutoGainControl"),r(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function qm(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function qh(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function yl(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function $h(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[s,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(c=>{if(e.version<53&&!a)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,h)=>{c.set(h,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(a,o)}}function Yh(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Jh(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),Si(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Zh(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Ns("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Kh(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function jh(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=t.apply(this,arguments);if(s){let{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=r,o.sendEncodings=r,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function Qh(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function ef(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function tf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Sl={};Ar(Sl,{shimAudioContext:()=>uf,shimCallbacksAPI:()=>sf,shimConstraints:()=>$m,shimCreateOfferLegacy:()=>lf,shimGetUserMedia:()=>af,shimLocalStreamsAPI:()=>nf,shimRTCIceServerUrls:()=>of,shimRemoteStreamsAPI:()=>rf,shimTrackEventTransceiver:()=>cf});function nf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function rf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);let a=new Event("addstream");a.stream=s,i.dispatchEvent(a)})}),e.apply(i,arguments)}}}function sf(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f},e.createAnswer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f};let o=function(c,l,u){let h=r.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h};e.setLocalDescription=o,o=function(c,l,u){let h=s.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.setRemoteDescription=o,o=function(c,l,u){let h=a.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.addIceCandidate=o}function af(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i($m(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}.bind(e))}function $m(n){return n&&n.video!==void 0?Object.assign({},n,{video:Bh(n.video)}):n}function of(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){let s=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(Ns("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,s.push(o)):s.push(i.iceServers[a])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function cf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function lf(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function uf(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var df={};Ar(df,{removeExtmapAllowMixed:()=>El,shimAddIceCandidateNullOrEmpty:()=>Ya,shimConnectionState:()=>Tl,shimMaxMessageSize:()=>qa,shimParameterlessSetLocalDescription:()=>Ja,shimRTCIceCandidate:()=>Xa,shimRTCIceCandidateRelayProtocol:()=>Ml,shimSendThrowTypeError:()=>$a});var Us=Gd(ff());function Xa(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let r=new e(i),s=Us.default.parseCandidate(i.candidate);for(let a in s)a in r||Object.defineProperty(r,a,{value:s[a]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Si(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Ml(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Si(n,"icecandidate",e=>{if(e.candidate){let t=Us.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function qa(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(o){if(!o||!o.sdp)return!1;let c=Us.default.splitSections(o.sdp);return c.shift(),c.some(l=>{let u=Us.default.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(o){let c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},r=function(o){let c=65536;return e.browser==="firefox"&&(e.version<57?o===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(o,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let u=Us.default.matchPrefix(o.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=r(c),u=s(arguments[0],c),h;l===0&&u===0?h=Number.POSITIVE_INFINITY:l===0||u===0?h=Math.max(l,u):h=Math.min(l,u);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return h}}),this._sctp=f}return a.apply(this,arguments)}}function $a(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let a=r.send;r.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return a.apply(r,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let s=i.apply(this,arguments);return t(s,this),s},Si(n,"datachannel",r=>(t(r.channel,r.target),r))}function Tl(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let a=new Event("connectionstatechange",r);s.dispatchEvent(a)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function El(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function Ya(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Ja(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}var nS=Gd(ff());function Ym({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Wa,i=Gm(n),r={browserDetails:i,commonShim:df,extractVersion:Ds,disableLog:Hm,disableWarnings:Vm,sdp:nS};switch(i.browser){case"chrome":if(!xl||!vl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=xl,Ya(n,i),Ja(n,i),gl(n,i),kh(n,i),vl(n,i),Hh(n,i),Wh(n,i),Vh(n,i),Gh(n,i),Xh(n,i),Xa(n,i),Ml(n,i),Tl(n,i),qa(n,i),$a(n,i),El(n,i);break;case"firefox":if(!bl||!yl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=bl,Ya(n,i),Ja(n,i),_l(n,i),yl(n,i),$h(n,i),qh(n,i),Zh(n,i),Yh(n,i),Jh(n,i),Kh(n,i),jh(n,i),Qh(n,i),ef(n,i),tf(n,i),Xa(n,i),Tl(n,i),qa(n,i),$a(n,i);break;case"safari":if(!Sl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=Sl,Ya(n,i),Ja(n,i),of(n,i),lf(n,i),sf(n,i),nf(n,i),rf(n,i),cf(n,i),af(n,i),uf(n,i),Xa(n,i),Ml(n,i),qa(n,i),$a(n,i),El(n,i);break;default:t("Unsupported browser!");break}return r}var iS=Ym({window:typeof window>"u"?void 0:window}),pf=iS;function kr(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var Cl=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU),s=0,a=0;for(;a<i;){let o=Math.min(i,a+this.chunkedMTU),c=e.slice(a,o),l={__peerData:this._dataCount,n:s,data:c,total:r};t.push(l),a=o,s++}return this._dataCount++,t}}};function rS(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.byteLength;return t}var mf=pf.default||pf,Za=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return mf.browserDetails.browser}getVersion(){return mf.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=mf.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},sS=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Zm=()=>Math.random().toString(36).slice(2),Jm={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},gf=class extends Cl{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Jm,this.browser=Za.getBrowser(),this.browserVersion=Za.getVersion(),this.pack=Fh,this.unpack=Uh,this.supports=(function(){let t={browser:Za.isBrowserSupported(),webRTC:Za.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Jm),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!Za.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=sS,this.randomToken=Zm}},Tn=new gf,aS="PeerJS: ";var vf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[aS,...t];for(let r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Ae=new vf,Tf={},oS=Object.prototype.hasOwnProperty,xn="~";function ja(){}Object.create&&(ja.prototype=Object.create(null),new ja().__proto__||(xn=!1));function cS(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Km(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new cS(t,i||n,r),a=xn?xn+e:e;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],s]:n._events[a].push(s):(n._events[a]=s,n._eventsCount++),n}function Al(n,e){--n._eventsCount===0?n._events=new ja:delete n._events[e]}function hn(){this._events=new ja,this._eventsCount=0}hn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)oS.call(t,i)&&e.push(xn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};hn.prototype.listeners=function(e){var t=xn?xn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,a=new Array(s);r<s;r++)a[r]=i[r].fn;return a};hn.prototype.listenerCount=function(e){var t=xn?xn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};hn.prototype.emit=function(e,t,i,r,s,a){var o=xn?xn+e:e;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,u,h;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,r),!0;case 5:return c.fn.call(c.context,t,i,r,s),!0;case 6:return c.fn.call(c.context,t,i,r,s,a),!0}for(h=1,u=new Array(l-1);h<l;h++)u[h-1]=arguments[h];c.fn.apply(c.context,u)}else{var f=c.length,p;for(h=0;h<f;h++)switch(c[h].once&&this.removeListener(e,c[h].fn,void 0,!0),l){case 1:c[h].fn.call(c[h].context);break;case 2:c[h].fn.call(c[h].context,t);break;case 3:c[h].fn.call(c[h].context,t,i);break;case 4:c[h].fn.call(c[h].context,t,i,r);break;default:if(!u)for(p=1,u=new Array(l-1);p<l;p++)u[p-1]=arguments[p];c[h].fn.apply(c[h].context,u)}}return!0};hn.prototype.on=function(e,t,i){return Km(this,e,t,i,!1)};hn.prototype.once=function(e,t,i){return Km(this,e,t,i,!0)};hn.prototype.removeListener=function(e,t,i,r){var s=xn?xn+e:e;if(!this._events[s])return this;if(!t)return Al(this,s),this;var a=this._events[s];if(a.fn)a.fn===t&&(!r||a.once)&&(!i||a.context===i)&&Al(this,s);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==t||r&&!a[o].once||i&&a[o].context!==i)&&c.push(a[o]);c.length?this._events[s]=c.length===1?c[0]:c:Al(this,s)}return this};hn.prototype.removeAllListeners=function(e){var t;return e?(t=xn?xn+e:e,this._events[t]&&Al(this,t)):(this._events=new ja,this._eventsCount=0),this};hn.prototype.off=hn.prototype.removeListener;hn.prototype.addListener=hn.prototype.on;hn.prefixed=xn;hn.EventEmitter=hn;Tf=hn;var Hr={};kr(Hr,"ConnectionType",()=>fr);kr(Hr,"PeerErrorType",()=>Nt);kr(Hr,"BaseConnectionErrorType",()=>xf);kr(Hr,"DataConnectionErrorType",()=>Ef);kr(Hr,"SerializationType",()=>Dl);kr(Hr,"SocketEventType",()=>hr);kr(Hr,"ServerMessageType",()=>un);var fr=(function(n){return n.Data="data",n.Media="media",n})({}),Nt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),xf=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Ef=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Dl=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),hr=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),un=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),jm="1.5.5",_f=class extends Tf.EventEmitter{constructor(e,t,i,r,s,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?"wss://":"ws://";this._baseUrl=o+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+jm),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Ae.log("Server message received:",s)}catch{Ae.log("Invalid server message",r.data);return}this.emit(hr.Message,s)},this._socket.onclose=r=>{this._disconnected||(Ae.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(hr.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ae.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ae.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:un.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(hr.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},wl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===fr.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ae.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Ae.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Ae.log(`Received ICE candidates for ${t}:`,a.candidate),s.socket.send({type:un.Candidate,payload:{candidate:a.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ae.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(xf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ae.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(xf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ae.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ae.log("Listening for data channel"),e.ondatachannel=a=>{Ae.log("Received data channel");let o=a.channel;s.getConnection(t,i)._initializeDataChannel(o)},Ae.log("Listening for remote stream"),e.ontrack=a=>{Ae.log("Received remote stream");let o=a.streams[0],c=s.getConnection(t,i);if(c.type===fr.Media){let l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){Ae.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Ae.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ae.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===fr.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:un.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Nt.WebRTC,r),Ae.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(Nt.WebRTC,i),Ae.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Ae.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ae.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:un.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(Nt.WebRTC,r),Ae.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(Nt.WebRTC,i),Ae.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,r=this.connection.provider;Ae.log("Setting remote description",t);let s=this;try{await i.setRemoteDescription(t),Ae.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(a){r.emitError(Nt.WebRTC,a),Ae.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){Ae.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ae.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Nt.WebRTC,t),Ae.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ae.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ae.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ae.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Rl=class extends Tf.EventEmitter{emitError(e,t){Ae.error("Error:",t),this.emit("error",new yf(`${e}`,t))}},yf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Pl=class extends Rl{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Il=class n extends Pl{static#e=this.ID_PREFIX="mc_";get type(){return fr.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Tn.randomToken(),this._negotiator=new wl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ae.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ae.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ae.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case un.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case un.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ae.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ae.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},bf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:a}=this._options,o=new URL(`${t}://${i}:${r}${s}${a}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",jm),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ae.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Tn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Tn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ae.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Ll=class n extends Pl{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return fr.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+Zm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new wl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ae.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ae.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ae.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Ef.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case un.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case un.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ae.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},Qa=class extends Ll{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Ll.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ae.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Ka=class extends Qa{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Cl,this.serialization=Dl.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Uh(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let r=rS(i.data);this._handleDataMessage({data:r})}}_send(e,t){let i=Fh(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ae.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},Sf=class extends Qa{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Dl.None}},Mf=class extends Qa{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Tn.chunkedMTU){this.emitError(Ef.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Dl.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var eo=class n extends Rl{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Sf,json:Mf,binary:Ka,"binary-utf8":Ka,default:Ka},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Tn.CLOUD_HOST,port:Tn.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Tn.randomToken(),config:Tn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Tn.CLOUD_HOST?this._options.secure=Tn.isSecure():this._options.host==Tn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ae.setLogFunction(this._options.logFunction),Ae.logLevel=this._options.debug||0,this._api=new bf(t),this._socket=this._createServerConnection(),!Tn.supports.audioVideo&&!Tn.supports.data){this._delayedAbort(Nt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Tn.validateId(i)){this._delayedAbort(Nt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(Nt.ServerError,r))}_createServerConnection(){let e=new _f(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(hr.Message,t=>{this._handleMessage(t)}),e.on(hr.Error,t=>{this._abort(Nt.SocketError,t)}),e.on(hr.Disconnected,()=>{this.disconnected||(this.emitError(Nt.Network,"Lost connection to server."),this.disconnect())}),e.on(hr.Close,()=>{this.disconnected||this._abort(Nt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,r=e.src;switch(t){case un.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case un.Error:this._abort(Nt.ServerError,i.msg);break;case un.IdTaken:this._abort(Nt.UnavailableID,`ID "${this.id}" is taken`);break;case un.InvalidKey:this._abort(Nt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case un.Leave:Ae.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case un.Expire:this.emitError(Nt.PeerUnavailable,`Could not connect to peer ${r}`);break;case un.Offer:{let s=i.connectionId,a=this.getConnection(r,s);if(a&&(a.close(),Ae.warn(`Offer received for existing Connection ID:${s}`)),i.type===fr.Media){let c=new Il(r,this,{connectionId:s,_payload:i,metadata:i.metadata});a=c,this._addConnection(r,a),this.emit("call",c)}else if(i.type===fr.Data){let c=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=c,this._addConnection(r,a),this.emit("connection",c)}else{Ae.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(s);for(let c of o)a.handleMessage(c);break}default:{if(!i){Ae.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=i.connectionId,a=this.getConnection(r,s);a&&a.peerConnection?a.handleMessage(e):s?this._storeMessage(s,e):Ae.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ae.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Nt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ae.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Nt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ae.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new Il(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Ae.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ae.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ae.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ae.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ae.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ae.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Nt.ServerError,t))}};var Df={};Ar(Df,{INSTRUMENTS:()=>ri,Source:()=>Xn,carnet:()=>If,coder:()=>n0,contexte:()=>zl,decoder:()=>Wl,direct:()=>_n,effacer:()=>Hl,enregistres:()=>wf,etouffer:()=>Rf,initAudio:()=>Bl,lieu:()=>Pf,niveau:()=>Gl,orchestre:()=>Lf,oreilles:()=>kl,pas:()=>Os,sources:()=>Fl,volume:()=>dS,volumeAmbiance:()=>io,volumeMusique:()=>Vl});var ri=[{cle:"canard",nom:"Canard",verbe:"fait coin-coin"},{cle:"cloche",nom:"Cloche de vache",verbe:"sonne sa cloche"},{cle:"klaxon",nom:"Klaxon",verbe:"klaxonne"},{cle:"hibou",nom:"Hibou",verbe:"hulule"},{cle:"ocarina",nom:"Ocarina",verbe:"joue de l'ocarina"},{cle:"sifflet",nom:"Sifflet",verbe:"siffle"}],pr,Nl=.6,Fe,Mi,Fs,Af,to,Ul=.5,no={},Fl=new Set;function t0(n,e){let t=n.createBuffer(1,Math.ceil(e*44100),44100),i=t.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;return t}async function lS(n,e){let t=new OfflineAudioContext(1,Math.ceil(n*44100),44100);e({c:t,osc(o,c,l,u,h,{f1:f,att:p=.01,rel:m=.05,dest:x=t.destination,vib:g=0,vibF:d=6}={}){let v=t.createOscillator(),b=t.createGain();if(v.type=o,v.frequency.setValueAtTime(c,l),f&&v.frequency.exponentialRampToValueAtTime(f,l+u),g){let y=t.createOscillator(),A=t.createGain();y.frequency.value=d,A.gain.value=g,y.connect(A).connect(v.frequency),y.start(l),y.stop(l+u)}b.gain.setValueAtTime(0,l),b.gain.linearRampToValueAtTime(h,l+p),b.gain.setValueAtTime(h,Math.max(l+p,l+u-m)),b.gain.linearRampToValueAtTime(0,l+u),v.connect(b).connect(x),v.start(l),v.stop(l+u+.01)},frappe(o,c,l,u,h,f=t.destination){let p=t.createOscillator(),m=t.createGain();p.type=o,p.frequency.value=c,m.gain.setValueAtTime(h,l),m.gain.exponentialRampToValueAtTime(5e-4,l+u),p.connect(m).connect(f),p.start(l),p.stop(l+u)},bruit(o,c,l,u,h,f=1,p=t.destination,m=!0){let x=t.createBufferSource(),g=t.createGain(),d=t.createBiquadFilter();x.buffer=t0(t,c),d.type=u,d.frequency.value=h,d.Q.value=f,g.gain.setValueAtTime(l,o),m&&g.gain.exponentialRampToValueAtTime(5e-4,o+c),x.connect(d).connect(g).connect(p),x.start(o)},filtre(o,c,l=1,u=t.destination){let h=t.createBiquadFilter();return h.type=o,h.frequency.value=c,h.Q.value=l,h.connect(u),h}});let r=await t.startRendering(),s=r.getChannelData(0),a=0;for(let o of s)a=Math.max(a,Math.abs(o));if(a)for(let o=0;o<s.length;o++)s[o]*=.9/a;return r}var wf=new Set,Qm={manege:[.15,15.66],fontaine:[.15,7.66]},wt=n=>440*2**((n-69)/12),uS=new Set(["canard","cloche","klaxon","hibou","ocarina","sifflet","manege","etang","clocher","fontaine","retrouve","fini"]),hS={canard:[.75,n=>{for(let[e,t]of[[0,.2],[.27,.36]]){let i=n.filtre("bandpass",1150,2.2),r=n.filtre("bandpass",2300,3);n.osc("sawtooth",300,e,t,1,{f1:215,dest:i}),n.osc("sawtooth",302,e,t,.6,{f1:213,dest:r}),n.bruit(e,t,.12,"bandpass",1800,1)}}],cloche:[1.5,n=>{for(let e of[0,.3,.6])n.frappe("square",562,e,.8,.5,n.filtre("bandpass",900,.7)),n.frappe("square",845,e,.6,.5,n.filtre("bandpass",1500,.7)),n.bruit(e,.03,.8,"highpass",2500)}],klaxon:[.9,n=>{let e=n.filtre("lowpass",2800,1);for(let[t,i]of[[0,.16],[.24,.5]])n.osc("sawtooth",392,t,i,.5,{dest:e}),n.osc("sawtooth",494,t,i,.5,{dest:e}),n.osc("square",196,t,i,.3,{dest:e})}],hibou:[1.5,n=>{for(let[e,t,i,r]of[[0,.22,560,600],[.4,.85,620,520]])n.osc("triangle",i,e,t,.8,{f1:r,att:.05,rel:.2,vib:12,vibF:9}),n.osc("sine",i*2,e,t,.25,{f1:r*2,att:.05,rel:.2}),n.bruit(e,t,.25,"bandpass",1400,1.5)}],ocarina:[1.2,n=>{for(let[e,t,i]of[[0,.26,74],[.3,.26,78],[.6,.55,81]])n.osc("sine",wt(i),e,t,.7,{att:.04,rel:.12,vib:5,vibF:5}),n.osc("triangle",wt(i)*2,e,t,.12,{att:.04,rel:.12}),n.bruit(e,t,.05,"bandpass",wt(i)*2,2,void 0,!1)}],sifflet:[1.2,n=>{for(let[e,t]of[[0,.3],[.42,.65]]){for(let i of[622,784,932])n.osc("triangle",i,e,t,.3,{att:.05,rel:.15});n.bruit(e,t,.1,"bandpass",1600,1,void 0,!1)}}],manege:[14.4,n=>{let e=n.filtre("lowpass",3800),t=.3;[72,76,79,84,0,79,81,79,77,76,0,72,74,77,81,86,0,81,83,81,79,77,0,74,76,79,84,88,0,84,86,84,83,81,79,77,76,74,71,74,79,77,72,0,67,72,0,0].forEach((r,s)=>r&&["square","triangle"].forEach((a,o)=>n.osc(a,wt(r+o*12),s*t,t*.9,o?.22:.16,{dest:e,att:.02,vib:4})));for(let r=0;r<16;r++){let s=[48,48,50,50,48,48,53,53,48,48,53,50,55,55,48,48][r];n.osc("triangle",wt(s),r*3*t,t*.8,.4,{dest:e});for(let a of[1,2])for(let o of[12,16,19])n.osc("square",wt(s+o),(r*3+a)*t,t*.45,.05,{dest:e})}}],etang:[7,n=>{for(let[e,t]of[[.1,1],[.55,1],[1.9,.8],[2.2,.8],[2.5,.8],[3.7,1.25],[4.6,1],[5,1],[5.9,.8]])for(let i=0;i<6;i++)n.osc("sawtooth",190*t,e+i*.035,.03,.6,{dest:n.filtre("bandpass",1250*t,3),att:.004,rel:.02});n.bruit(0,7,.02,"bandpass",900,.5,void 0,!1)}],clocher:[11,n=>{for(let e of[0,2.2,4.4])[[.5,5,.3],[1,4.5,.5],[1.19,3,.35],[1.5,2.5,.25],[2,2.5,.35],[2.74,1.3,.2],[4.1,.7,.12]].forEach(([t,i,r])=>n.frappe("sine",330*t,e,i,r))}],fontaine:[4,n=>{n.bruit(0,4,.3,"bandpass",1500,.4,void 0,!1);for(let e=0;e<60;e++){let t=Math.random()*3.8,i=600+Math.random()*1500;n.osc("sine",i,t,.06,.14,{f1:i*1.5})}}],retrouve:[1.1,n=>[72,76,79,84].forEach((e,t)=>{n.frappe("triangle",wt(e),t*.09,.7,.4),n.frappe("sine",wt(e)*2,t*.09,.4,.2)})],fini:[2.6,n=>[[0,60],[0,67],[.2,72],[.4,76],[.6,79],[.95,77],[1.15,79],[1.35,84],[1.35,76],[1.35,72]].forEach(([e,t])=>{n.osc("sawtooth",wt(t),e,e>1.3?1.1:.22,.25,{dest:n.filtre("lowpass",2500),vib:5})})],pince:[.3,n=>{for(let e of[0,.11])n.bruit(e,.02,1,"bandpass",3100-e*6e3,3),n.frappe("square",1850-e*4e3,e,.05,.25)}],renifle:[1.5,n=>{for(let[e,t]of[[0,.22],[.32,.22],[.66,.6]])n.bruit(e,t,.7,"bandpass",640,4,void 0,!1);n.osc("sawtooth",92,.66,.7,.18,{f1:70,att:.2,rel:.3,dest:n.filtre("lowpass",500,4)})}],tampon:[1.4,n=>{n.frappe("sine",48,0,.9,1),n.bruit(0,.12,.9,"lowpass",900,.7);for(let e of[185,196,277])n.osc("sawtooth",e,.05,1.2,.14,{f1:e*.5,rel:.8,dest:n.filtre("lowpass",1300)})}],coeur:[.6,n=>{n.frappe("sine",58,0,.22,1),n.frappe("sine",50,.2,.3,.7)}],objet:[1.3,n=>{n.frappe("sine",1568,0,.9,.4),n.frappe("sine",2349,.12,.9,.3),n.frappe("triangle",784,0,.3,.15)}],prendre:[.35,n=>{n.osc("triangle",420,0,.12,.6,{f1:880}),n.bruit(0,.05,.4,"highpass",2500)}],poser:[.4,n=>{n.frappe("triangle",190,0,.25,.9),n.bruit(0,.06,.7,"lowpass",1400)}],marteau:[.5,n=>{n.frappe("square",1240,0,.3,.16),n.frappe("sine",2790,0,.35,.3),n.frappe("triangle",170,0,.14,.9),n.bruit(0,.02,.9,"highpass",2200)}],installe:[1.2,n=>{n.frappe("triangle",110,0,.5,1),n.bruit(0,.1,.6,"lowpass",1800),[60,67,72].forEach((e,t)=>n.osc("square",wt(e),.18+t*.12,.5,.16,{att:.03,rel:.2,dest:n.filtre("lowpass",2200)}))}],manivelle:[.8,n=>{for(let e=0;e<5;e++)n.bruit(e*.13,.04,.6,"bandpass",1500+e*120,5);n.osc("sawtooth",55,0,.75,.5,{f1:82,att:.1,rel:.2,dest:n.filtre("lowpass",420)})}],bulle:[.7,n=>{n.osc("sine",260,0,.16,.8,{f1:1500});for(let e=0;e<5;e++)n.osc("sine",700+e*190,.15+e*.07,.08,.35,{f1:1300+e*260})}],bocalPose:[.5,n=>{n.frappe("sine",1320,0,.35,.5),n.frappe("sine",3310,0,.2,.25),n.osc("sine",520,.12,.1,.5,{f1:210})}],bocalOuvre:[.45,n=>{n.osc("sine",210,0,.07,.9,{f1:760}),n.bruit(.04,.2,.3,"highpass",3e3)}],oreilles:[1.3,n=>{n.osc("sine",300,0,1.2,.5,{f1:1200,att:.2,rel:.5,vib:40,vibF:7}),n.osc("sine",1210,0,1.2,.4,{f1:296,att:.2,rel:.5,vib:40,vibF:5})}],ranime:[1.4,n=>[60,64,67,72,76,84].forEach((e,t)=>{n.osc("triangle",wt(e),t*.1,.6,.35,{att:.02,rel:.4})})],baleine:[7,n=>{let e=n.filtre("lowpass",900,2);for(let[t,i,r,s]of[[0,2.4,130,240],[2.2,1.9,260,160],[4.2,2.6,170,92]])n.osc("triangle",r,t,i,.6,{f1:s,att:.6,rel:.9,vib:6,vibF:4,dest:e}),n.osc("sine",r*2.01,t,i,.22,{f1:s*2,att:.6,rel:.9,vib:9,vibF:3})}],cabine:[3.4,n=>{let e=n.filtre("bandpass",1500,.8);for(let t of[0,1.8])for(let i=0;i<22;i++)n.frappe("sine",i%2?1170:1460,t+i*.05,.2,.35,e)}],source:[5,n=>{n.bruit(0,5,.12,"lowpass",260,1,void 0,!1);for(let e=0;e<46;e++){let t=Math.random()*4.7,i=160+Math.random()*420;n.osc("sine",i,t,.09+Math.random()*.12,.2,{f1:i*2.1})}}],...Object.fromEntries([0,1,2,3,4].flatMap(n=>[["herbe"+n,[.24,e=>{let t=e.filtre("lowpass",1500+n*160,.5);e.osc("sine",88+n*7,0,.09,.12,{f1:60,att:.02,rel:.06});for(let i=0;i<3;i++)dr(e,i*(.028+n*.004),.1+i*.02,.5-i*.12,700+n*130+i*260,.7,t)}]],["gravier"+n,[.26,e=>{let t=e.filtre("lowpass",2300,.5);dr(e,0,.13,.5,420+n*40,.7,t);for(let i=0;i<4+n%3;i++)dr(e,.015+Math.random()*.11,.035,.16+Math.random()*.16,1100+Math.random()*1e3,1.6,t)}]],["sable"+n,[.3,e=>{dr(e,0,.24,.6,340+n*55,.6,e.filtre("lowpass",900,.5)),dr(e,.05,.16,.25,800+n*90,.8,e.filtre("lowpass",1300,.5))}]],["eau"+n,[.34,e=>{dr(e,0,.26,.4,600+n*70,.6,e.filtre("lowpass",1500,.5)),e.osc("sine",330+n*45,.07,.11,.2,{f1:620+n*50,att:.03,rel:.05})}]],["pasC"+n,[.42,e=>{e.osc("sine",104-n*5,0,.2,.55,{f1:72,att:.018,rel:.14}),dr(e,0,.1,.35,360+n*45,.8,e.filtre("lowpass",800,.5)),dr(e,.12+n*.012,.15,.13,950+n*120,1.2,e.filtre("lowpass",1700,.5))}]]])),...Object.fromEntries([0,1,2,3,4,5,"T"].map(n=>["orch"+n,[16*.9,e=>fS(e,n)]]))};function dr(n,e,t,i,r,s,a){let o=n.c.createGain(),c=n.c.createBufferSource(),l=n.c.createBiquadFilter();c.buffer=t0(n.c,t),l.type="bandpass",l.frequency.value=r,l.Q.value=s,o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+t*.28),o.gain.exponentialRampToValueAtTime(5e-4,e+t),c.connect(l).connect(o).connect(a),c.start(e)}function fS(n,e){let i=[57,60,64],r=[62,65,69],s=[55,59,62],a=[60,64,67],o=[53,57,60],c=[56,59,64],l=[i,i,r,r,s,s,a,a,o,o,r,r,c,c,i,c],u=[[76,2],[77,1],[76,2],[72,1],[74,2],[77,1],[81,3],[79,2],[77,1],[74,2],[71,1],[76,2],[79,1],[84,3],[81,2],[79,1],[77,2],[81,1],[77,2],[74,1],[69,3],[71,2],[74,1],[80,2],[76,1],[81,1],[76,1],[72,1],[71,3]];if(e===0){let h=n.filtre("bandpass",620,.8),f=n.filtre("bandpass",1250,2.5);l.forEach((p,m)=>{let x=(m%2?p[2]-12:p[0])-12;for(let g of[h,f])n.osc("sawtooth",wt(x)*1.02,m*3*.3,.3*.8,g===h?.8:.35,{f1:wt(x),att:.012,rel:.12,dest:g})})}if(e===1&&l.forEach((h,f)=>[0,1,2,1,2,1].forEach((p,m)=>{let x=(f*3+m*.5)*.3,g=wt(h[p]+12);n.frappe("sine",g,x,.55,.5),n.frappe("sine",g*2.76,x,.22,.14),n.frappe("triangle",g*2,x,.3,.12)})),e===2){let h=n.filtre("lowpass",1500,.8);l.forEach((f,p)=>[1,2].forEach(m=>f.forEach(x=>n.osc("sawtooth",wt(x),(p*3+m)*.3,.3*.5,.2,{att:.015,rel:.06,dest:h}))))}if(e===3)for(let h=0;h<16;h+=2){let f=l[h],p=l[h+1];[f[0]+12,f[2]].forEach((m,x)=>{let g=x?p[2]:p[0]+12;for(let[d,v]of m===g?[[m,6]]:[[m,3]])n.osc("triangle",wt(d),h*3*.3,v*.3,.4,{att:.16,rel:.25,vib:3,vibF:5});m!==g&&n.osc("triangle",wt(g),(h+1)*3*.3,3*.3,.4,{att:.16,rel:.25,vib:3,vibF:5})})}if(e===4){let h=0;for(let[f,p]of u)h+p<=48&&(n.osc("sine",wt(f),h*.3,p*.3*.94,.7,{att:.035,rel:.1,vib:5,vibF:5.5}),n.osc("triangle",wt(f)*2,h*.3,p*.3*.94,.1,{att:.035,rel:.1}),n.bruit(h*.3,.06,.06,"bandpass",wt(f)*2,2)),h+=p}if(e===5&&l.forEach((h,f)=>{f%2?[[2,0],[1,.5],[2,1],[0,1.5],[2,2]].forEach(([p,m])=>{let x=(f*3+m)*.3;n.osc("sine",wt(h[p]+24),x,.3*.42,.5,{att:.02,rel:.06,vib:14,vibF:22}),n.bruit(x,.05,.05,"bandpass",4200,2)}):f%4===0&&n.osc("sine",wt(h[2]+24),f*3*.3,.3*1.6,.35,{att:.05,rel:.2,vib:20,vibF:20})}),e==="T")for(let h=0;h<16;h++){n.frappe("sine",66,h*3*.3,.26,1),n.bruit(h*3*.3,.04,.35,"lowpass",900);for(let f of[1,2])n.bruit((h*3+f)*.3,.09,.28,"highpass",5200),n.frappe("triangle",210,(h*3+f)*.3,.06,.14);if(h%8===7)for(let f=0;f<6;f++)n.bruit((h*3+f*.5)*.3,.07,.2+f*.05,"bandpass",1900,.8)}}async function Bl(){if(Fe)return await Fe.resume(),Fe;Fe=new(window.AudioContext||window.webkitAudioContext),Fe.resume();let n=Fe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,Mi=Fe.createGain(),Mi.gain.value=.9,Mi.connect(n).connect(Fe.destination),Fs=Fe.createGain(),Fs.gain.value=Ul,Fs.connect(Mi),pr=Fe.createGain(),pr.gain.value=Nl,pr.connect(n),Af=Fe.createConvolver();let e=Fe.createBuffer(2,Fe.sampleRate*1.6,Fe.sampleRate);for(let t=0;t<2;t++){let i=e.getChannelData(t);for(let r=0;r<i.length;r++)i[r]=(Math.random()*2-1)*(1-r/i.length)**4}return Af.buffer=e,to=Fe.createGain(),to.gain.value=.22,to.connect(Af).connect(Mi),await Promise.all(Object.entries(hS).map(async([t,[i,r]])=>{try{if(!uS.has(t))throw 0;let s=await fetch(`sons/${t}.mp3`);if(!s.ok)throw 0;no[t]=await Fe.decodeAudioData(await s.arrayBuffer()),wf.add(t)}catch{no[t]=await lS(i,r)}})),Fe}var zl=()=>Fe;function dS(n){Mi&&Mi.gain.setTargetAtTime(n,Fe.currentTime,.03)}var Xn=class{constructor(e,t,i,{ref:r=2,pente:s=1.15,gain:a=1,rev:o=1,portee:c=0}={}){this.portee=c,this.x=e,this.y=t,this.z=i,this.entree=Fe.createGain(),this.entree.gain.value=a,this.filtre=Fe.createBiquadFilter(),this.filtre.type="lowpass",this.filtre.frequency.value=18e3;let l=this.pan=Fe.createPanner();l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=r,l.rolloffFactor=s,this.prox=Fe.createGain(),this.prox.gain.value=c?0:1,this.entree.connect(this.prox).connect(this.filtre).connect(l).connect(c?Fs:Mi),this.rev=Fe.createGain(),this.rev.gain.value=.5*o,c||l.connect(this.rev).connect(to),this.placer(e,i,t),Fl.add(this)}placer(e,t,i=this.y){this.x=e,this.y=i,this.z=t;let r=Fe.currentTime;for(let s of[this.pan,this.suiveur])s&&(s.positionX?(s.positionX.setTargetAtTime(e,r,.03),s.positionY.setTargetAtTime(i,r,.03),s.positionZ.setTargetAtTime(t,r,.03)):s.setPosition(e,i,t))}jouer(e,{vitesse:t=1,v:i=1,boucle:r=!1,quand:s=0}={}){let a=Fe.createBufferSource(),o=Fe.createGain();return a.buffer=typeof e=="string"?no[e]:e,a.loop=r,a.playbackRate.value=t,o.gain.value=i,r&&wf.has(e)&&Qm[e]&&([a.loopStart,a.loopEnd]=Qm[e]),a.connect(o).connect(this.entree),a.start(Fe.currentTime+s,r?.2+Math.random()*(a.buffer.duration-.6):0),this.son=a,a}couper(){try{this.son?.stop()}catch{}this.pan.disconnect(),this.entree.disconnect(),this.rev.disconnect(),Fl.delete(this)}};function _n(n,e=1,t=!1,i=1){let r=Fe.createBufferSource(),s=Fe.createGain();return r.buffer=no[n],r.loop=t,r.playbackRate.value=i,s.gain.value=e,r.connect(s).connect(Mi),r.start(),r}function kl(n,e,t,i){let r=Fe.listener,s=Fe.currentTime,a=-Math.sin(i),o=-Math.cos(i);r.positionX?(r.positionX.setTargetAtTime(n,s,.015),r.positionY.setTargetAtTime(e,s,.015),r.positionZ.setTargetAtTime(t,s,.015),r.forwardX.setTargetAtTime(a,s,.015),r.forwardY.value=0,r.forwardZ.setTargetAtTime(o,s,.015),r.upX.value=0,r.upY.value=1,r.upZ.value=0):(r.setPosition(n,e,t),r.setOrientation(a,0,o,0,1,0))}function Rf(n,e,t,i){let r=-Math.sin(t),s=-Math.cos(t);for(let a of Fl){let o=a.x-n,c=a.z-e,l=Math.hypot(o,c)||1,u=Math.max(0,-(o*r+c*s)/l),h=0;for(let p of i){if(!p.haut)continue;let m=((p.x-n)*o+(p.z-e)*c)/(l*l);m<=0||m>=1||Math.hypot(n+o*m-p.x,e+c*m-p.z)<p.r*.85&&Math.hypot(a.x-p.x,a.z-p.z)>p.r&&h++}if(a.portee){let p=Math.max(0,1-l/a.portee);a.prox.gain.setTargetAtTime(p*p*(3-2*p),Fe.currentTime,.15)}let f=17e3*(1-.72*u*Math.min(1,l/3))/(1+h*2.2)/(1+l/70);a.filtre.frequency.setTargetAtTime(Math.max(700,f),Fe.currentTime,.06)}}function io(n){Ul=n,Fe&&Fs.gain.setTargetAtTime(n,Fe.currentTime,.1)}function Hl(n=2.2){let e=Fe.currentTime,t=Fs.gain;t.cancelScheduledValues(e),t.setTargetAtTime(Ul*.12,e,.08),t.setTargetAtTime(Ul,e+n,.6);let i=pr.gain;i.cancelScheduledValues(e),i.setTargetAtTime(Nl*.22,e,.08),i.setTargetAtTime(Nl,e+n,.5)}function Vl(n){Nl=n,Fe&&pr.gain.setTargetAtTime(n,Fe.currentTime,.1)}function Gl(n){let e=Fe.createAnalyser(),t=new Float32Array(256);return e.fftSize=256,n.connect(e),()=>{e.getFloatTimeDomainData(t);let i=0;for(let r of t)i=Math.max(i,Math.abs(r));return i}}function Pf(n){Fe&&to.gain.setTargetAtTime(n==="abysse"?.5:.22,Fe.currentTime,.2)}var Cf=12e3,Ol=255;function n0(n,e){let t=e/Cf,i=Math.floor(n.length/t),r=new Uint8Array(i),s=.05;for(let o of n)s=Math.max(s,Math.abs(o));for(let o=0;o<i;o++){let c=0,l=0;for(let u=Math.floor(o*t);u<(o+1)*t&&u<n.length;u++)c+=n[u],l++;c=c/(l||1)/s*.9,r[o]=Math.round((Math.sign(c)*Math.log(1+Ol*Math.abs(c))/Math.log(1+Ol)+1)*127.5)}let a="";for(let o=0;o<i;o+=8e3)a+=String.fromCharCode(...r.subarray(o,o+8e3));return btoa(a)}function Wl(n){let e=atob(n),t=e.length;if(!t||t>Cf*6)return null;let i=Fe.createBuffer(1,t,Cf),r=i.getChannelData(0);for(let s=0;s<t;s++){let a=e.charCodeAt(s)/127.5-1;r[s]=Math.sign(a)*((1+Ol)**Math.abs(a)-1)/Ol}return i}function If(n){let e=Fe.sampleRate,t=e*4,i=new Float32Array(t),r=0,s=Fe.createScriptProcessor(2048,1,1),a=Fe.createGain();return a.gain.value=0,n.connect(s),s.connect(a).connect(Mi),s.onaudioprocess=o=>{let c=o.inputBuffer.getChannelData(0);for(let l=0;l<c.length;l++)i[(r+l)%t]=c[l];r+=c.length},{prendre(o){let c=Math.min(Math.floor(o*e),r,t),l=new Float32Array(c);for(let u=0;u<c;u++)l[u]=i[(r-c+u+t*8)%t];return n0(l,e)},couper(){s.disconnect()}}}function Lf(){let n=Fe.currentTime+.15,e=[],t=(s,a)=>{let o=Fe.createBufferSource(),c=Fe.createGain();o.buffer=no[s],o.loop=!0,c.gain.value=0,o.connect(c).connect(a),o.start(n);let l=-1,u={g:c,regler(h,f=1){h!==l&&(l=h,c.gain.setTargetAtTime(h*f,Fe.currentTime,h?.5:.25))},couper(){try{o.stop()}catch{}c.disconnect()}};return e.push(u),u},i=[.62,.17,.34,.18,.19,.11],r=t("orchT",pr);return{partie(s,a){let o=pr,c=null;a&&(c=Fe.createPanner(),c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=5,c.rolloffFactor=1.1,c.connect(pr),o=c,a.suiveur=c,a.placer(a.x,a.z));let l=t("orch"+s,o);return{regler:u=>l.regler(u,i[s])}},tambour(s){r.regler(s,.36)},couper(){e.forEach(s=>s.couper())}}}var e0={};function Os(n){let e;do e=Math.floor(Math.random()*5);while(e===e0[n]);return e0[n]=e,n+e}var iu={};Ar(iu,{COMMUN:()=>Yt,DESSIN:()=>fn,FAIRE:()=>Vf,LUM:()=>jl,MOD:()=>Ti,M_FEUILLE:()=>Ql,M_HALO:()=>Xf,M_HERBE:()=>b0,M_OBJ:()=>x0,TAILLE:()=>Un,TOUFFE:()=>Xs,U:()=>Ce,banquet:()=>ZS,bonhomme:()=>XS,bulle:()=>jS,cam:()=>ct,carteSol:()=>eu,chaise:()=>KS,construire:()=>VS,controleur:()=>$S,demarrer:()=>Jf,densite:()=>Yf,dessiner:()=>uo,guirlandes:()=>tu,halos:()=>Gr,lireModeles:()=>Wf,lueur:()=>$f,main:()=>qS,nuee:()=>Vr,objet:()=>JS,palette:()=>co,piece:()=>ke,qualite:()=>_r,regler:()=>nu,scene:()=>ht,taille:()=>$s,teinteSimple:()=>QS,vignettes:()=>Zf});var Bs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var si=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},pS=new Es(-1,1,1,-1,0,1),Nf=class extends Ot{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},mS=new Nf,zs=class{constructor(e){this._mesh=new nt(mS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,pS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ks=class extends si{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ze?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Br.clone(e.uniforms),this.material=new Ze({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new zs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ro=class extends si{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Xl=class extends si{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ql=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Re);this._width=i.width,this._height=i.height,t=new Ct(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ks(Bs),this.copyPass.material.blending=Vi,this.timer=new Ia}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ro!==void 0&&(a instanceof ro?i=!0:a instanceof Xl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $l=class extends si{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Be}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var i0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Hs=class n extends si{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new Be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ct(s,a,{type:zt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Ct(s,a,{type:zt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new Ct(s,a,{type:zt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}let o=i0;this.highPassUniforms=Br.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ze({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Re(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Br.clone(Bs.uniforms),this.blendMaterial=new Ze({uniforms:this.copyUniforms,vertexShader:Bs.vertexShader,fragmentShader:Bs.fragmentShader,premultipliedAlpha:!0,blending:Lr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Be,this._oldClearAlpha=1,this._basic=new Ms,this._fsQuad=new zs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Re(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let r=[],s=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;r.push((a*o+(a+1)*c)/l),s.push(l)}return new Ze({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ze({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Hs.BlurDirectionX=new Re(1,0);Hs.BlurDirectionY=new Re(0,1);var Nn=Uint8Array,Vs=Uint16Array,gS=Int32Array,r0=new Nn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),s0=new Nn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),vS=new Nn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a0=function(n,e){for(var t=new Vs(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new gS(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},o0=a0(r0,2),c0=o0.b,xS=o0.r;c0[28]=258,xS[258]=28;var l0=a0(s0,0),_S=l0.b,sC=l0.r,Of=new Vs(32768);for(ot=0;ot<32768;++ot)Wi=(ot&43690)>>1|(ot&21845)<<1,Wi=(Wi&52428)>>2|(Wi&13107)<<2,Wi=(Wi&61680)>>4|(Wi&3855)<<4,Of[ot]=((Wi&65280)>>8|(Wi&255)<<8)>>1;var Wi,ot,so=(function(n,e,t){for(var i=n.length,r=0,s=new Vs(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Vs(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Vs(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],u=e-n[r],h=a[n[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)o[Of[h]>>c]=l}else for(o=new Vs(i),r=0;r<i;++r)n[r]&&(o[r]=Of[a[n[r]-1]++]>>15-n[r]);return o}),ao=new Nn(288);for(ot=0;ot<144;++ot)ao[ot]=8;var ot;for(ot=144;ot<256;++ot)ao[ot]=9;var ot;for(ot=256;ot<280;++ot)ao[ot]=7;var ot;for(ot=280;ot<288;++ot)ao[ot]=8;var ot,u0=new Nn(32);for(ot=0;ot<32;++ot)u0[ot]=5;var ot;var yS=so(ao,9,1);var bS=so(u0,5,1),Uf=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ai=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Ff=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},SS=function(n){return(n+7)/8|0},MS=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Nn(n.subarray(e,t))};var TS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],oi=function(n,e,t){var i=new Error(e||TS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,oi),!t)throw i;return i},ES=function(n,e,t,i){var r=n.length,s=i?i.length:0,a=r*8,o=!t,c=e.i,l=o||c!=2,u=e.f||0,h=e.p||0,f=e.b||0,p=e.l,m=e.d,x=e.m,g=e.n;if(!r||u&&!p)return o?new Nn(0):t.subarray(0,e.b||0);o&&(t=new Nn(r*3));var d=function(De){var rt=t.length;if(De>rt){var lt=new Nn(Math.max(rt*2,De));lt.set(t),t=lt}};do{if(!p){u=ai(n,h,1);var v=ai(n,h+1,3);if(h+=3,v)if(v==1)p=yS,m=bS,x=9,g=5;else if(v==2){var E=ai(n,h,31)+257,_=ai(n,h+10,15)+4,T=E+ai(n,h+5,31)+1;h+=14;for(var P=new Nn(T),w=new Nn(19),I=0;I<_;++I)w[vS[I]]=ai(n,h+I*3,7);h+=_*3;for(var O=Uf(w),X=(1<<O)-1,D=so(w,O,1),I=0;I<T;){var G=D[ai(n,h,X)];h+=G&15;var b=G>>4;if(b<16)P[I++]=b;else{var $=0,H=0;for(b==16?(H=3+ai(n,h,3),h+=2,$=P[I-1]):b==17?(H=3+ai(n,h,7),h+=3):b==18&&(H=11+ai(n,h,127),h+=7);H--;)P[I++]=$}}var re=P.subarray(0,E),V=P.subarray(E);x=Uf(re),g=Uf(V),p=so(re,x,1),m=so(V,g,1)}else oi(1);else{var b=SS(h)+4,y=n[b-4]|n[b-3]<<8,A=b+y;if(A>r){c&&oi(0);break}l&&d(f+y),t.set(n.subarray(b,Math.min(A,b+t.length-f)),f),e.b=f+=y,e.p=h=A*8,e.f=u;continue}if(h>a){c&&oi(0);break}}l&&d(f+131072);for(var te=(1<<x)-1,ne=(1<<g)-1,Se=h;;Se=h){var $=p[Ff(n,h)&te],Ne=$>>4;if(h+=$&15,h>a){c&&oi(0);break}if($||oi(2),Ne<256)t[f++]=Ne;else if(Ne==256){Se=h,p=null;break}else{var Z=Ne-254;if(Ne>264){var I=Ne-257,me=r0[I];Z=ai(n,h,(1<<me)-1)+c0[I],h+=me}var be=m[Ff(n,h)&ne],Ie=be>>4;be||oi(3),h+=be&15;var V=_S[Ie];if(Ie>3){var me=s0[Ie];V+=Ff(n,h)&(1<<me)-1,h+=me}if(h>a){c&&oi(0);break}l&&d(f+131072);var ve=f+Z;if(f<V){var He=s-V,At=Math.min(V,ve);for(He+f<0&&oi(3);f<At;++f)t[f]=i[He+f]}for(;f<ve;++f)t[f]=t[f-V]}}e.l=p,e.p=Se,e.b=f,e.f=u,p&&(u=1,e.m=x,e.d=m,e.n=g)}while(!u&&(l||f<t.length));return f!=t.length&&o?MS(t,0,f):t.subarray(0,f)};var AS=new Nn(0);var CS=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&oi(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},wS=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function h0(n,e){var t=CS(n),i=n.length-t-8,r=wS(n);return(i<0||r>i*1032)&&oi(6,"invalid gzip data"),ES(n.subarray(t,-8),{i:2},e&&e.out||new Nn(r),e&&e.dictionary)}var RS=typeof TextDecoder<"u"&&new TextDecoder,PS=0;try{RS.decode(AS,{stream:!0}),PS=1}catch{}function mr(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Bf={nom:"La machine",le:"de la machine",r:3.5,y:2},IS={nom:"\xC9tabli",le:"de l'\xE9tabli",r:1.5,y:1},Yl={foire:{nom:"La f\xEAte foraine",reperes:{machine:Bf,manege:{nom:"Man\xE8ge",le:"du man\xE8ge",r:5.2,y:3,son:{gain:.5,portee:26,boucle:!0}},roue:{nom:"Grande roue",le:"de la grande roue",r:2.9,y:6},etang:{nom:"\xC9tang",le:"de l'\xE9tang",r:5.5,mou:!0,y:.3,son:{gain:.4,portee:18,toutes:[11,20]}},clocher:{nom:"Clocher",le:"du clocher",r:2.5,haut:!0,y:9,son:{gain:.7,portee:75,toutes:[35,55]}},groupe:{nom:"Groupe \xE9lectrog\xE8ne",le:"du groupe \xE9lectrog\xE8ne",r:1.5,y:.8},chien:{nom:"Niche",le:"de la niche du chien",r:1.5,y:.6},radio:{nom:"Caravane",le:"de la caravane",r:2.7,haut:!0,y:1.5},carillon:{nom:"Arbre rose",le:"de l'arbre rose",r:.9,y:3},fontaine:{nom:"Fontaine",le:"de la fontaine",r:2.6,y:1,son:{gain:.3,portee:14,boucle:!0}}},decors:[["tente",26,2.75,!0],["stand",24,1.9,!0],["caisses",28,.95,!1],["ballot",26,1,!1],["banc",26,.8,!1],["arbre",290,.5,!1],["fleurs",120,.01,!1]],lampe:"lampe",bord:"cloture",allee:"une all\xE9e",herbe:"l'herbe"},abysse:{nom:"La f\xEAte engloutie",reperes:{machine:Bf,epave:{nom:"\xC9pave",le:"de l'\xE9pave",r:3.6,haut:!0,y:2},baleine:{nom:"Baleine",le:"du squelette de baleine",r:2.2,y:2,son:{gain:.55,portee:70,toutes:[40,65]}},cloche_plongee:{nom:"Cloche \xE0 plongeur",le:"de la cloche \xE0 plongeur",r:2.3,haut:!0,y:2},poulpe:{nom:"Pieuvre",le:"de la pieuvre",r:3.5,haut:!0,y:2},cabine:{nom:"Cabine",le:"de la cabine t\xE9l\xE9phonique",r:.9,y:1.5,son:{gain:.45,portee:30,toutes:[18,32]}},source:{nom:"Chemin\xE9es",le:"des chemin\xE9es chaudes",r:2.4,y:2,son:{gain:.35,portee:18,boucle:!0}},coquille:{nom:"Coquillage",le:"du grand coquillage",r:3.1,y:1},phare:{nom:"Phare",le:"du phare englouti",r:2.5,haut:!0,y:8},tramway:{nom:"Tramway",le:"du tramway",r:2.4,haut:!0,y:2}},decors:[["rocher",60,1.4,!0],["amphores",32,1.1,!1],["ancre",18,.7,!1],["corail",130,.8,!1],["algues",210,.5,!1],["etoiles",110,.01,!1]],lampe:"meduse",bord:"falaise",allee:"un chemin de sable",herbe:"les algues"}};function f0(n,e="foire"){let t=mr(n),i=Yl[e],r=Object.keys(i.reperes).slice(1);for(let v=r.length-1;v>0;v--){let b=Math.floor(t()*(v+1));[r[v],r[b]]=[r[b],r[v]]}let s=t()*6.28,a={cle:"machine",x:0,z:0,rot:t()*6.28,...Bf},o=[a],c=[];r.forEach((v,b)=>{let y=b<4,A=s+(y?b/4:(b-4)/5+.1)*Math.PI*2+(t()-.5)*.3,E=y?40+t()*9:82+t()*11,_=Math.cos(A)*E,T=Math.sin(A)*E,P={cle:v,x:_,z:T,rot:Math.atan2(-_,-T)+(t()-.5)*.5,...i.reperes[v]},w=y?a:o.slice(1,5).sort((I,O)=>Math.hypot(I.x-_,I.z-T)-Math.hypot(O.x-_,O.z-T))[0];c.push([w,P]),o.push(P)});let l=s+.125*Math.PI*2,u={cle:"etabli",x:Math.cos(l)*23,z:Math.sin(l)*23,rot:0,...IS};u.rot=Math.atan2(-u.x,-u.z),a.rot=Math.atan2(u.x,u.z)+.75,o.push(u),c.push([a,u]);let h=[Math.sin(a.rot),Math.cos(a.rot)],f=[],p=[...o,{x:h[0]*9,z:h[1]*9,r:6,mou:!0},{x:h[0]*18,z:h[1]*18,r:5,mou:!0}],m=o.find(v=>v.cle==="etang")||{x:0,z:999,r:1},x={graine:n,monde:e,reperes:o,decors:f,allees:c,centre:a,etabli:u,etang:m},g=(v,b,y,A=1.6)=>Math.hypot(v,b)<115-y-1&&p.every(E=>Math.hypot(E.x-v,E.z-b)>E.r+y+A),d=(v,b,y,A,E,_)=>{let T={type:v,x:b,z:y,r:A,haut:E,rot:_,teinte:t()};f.push(T),p.push(T)};for(let[v,b]of c){let y=b.x-v.x,A=b.z-v.z,E=Math.hypot(y,A);for(let[_,T]of Array.from({length:Math.max(1,Math.round(E/15))},(P,w,I=Math.max(1,Math.round(E/15)))=>[(w+.7)/(I+.4),w%2?-1:1])){let P=v.x+y*_-A/E*2.2*T,w=v.z+A*_+y/E*2.2*T;g(P,w,.3,.6)&&d(i.lampe,P,w,i.lampe==="lampe"?.25:.01,!1,t()*6.28)}}for(let[v,b,y,A]of i.decors)for(let E=0,_=0;E<b&&_<5e3;_++){let T=t()*6.28,P=(["arbre","algues"].includes(v)?Math.sqrt(.06+.94*t()**.75):Math.sqrt(t()))*115,w=Math.cos(T)*P,I=Math.sin(T)*P;(y<.1||!Jl(x,w,I,1.4+y))&&g(w,I,Math.max(y,.4))&&(d(v,w,I,y,A,["tente","stand","banc"].includes(v)?Math.atan2(-w,-I)+(t()-.5):t()*6.28),E++)}return x.obstacles=p.filter(v=>!v.mou&&v.r>.05),x}var oo=(n,e,t,i=1)=>n.obstacles.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+i)&&Math.hypot(n.etang.x-e,n.etang.z-t)>n.etang.r+1.5&&Math.hypot(e,t)<113;function Gs(n,e,t=40503,i=115*.6,r=106){let s=mr(n.graine^t),a=[];for(let o=0;o<e;o++){let c=null,l=-1;for(let u=0;u<260;u++){let h=s()*6.28,f=i+s()*(r-i),p=Math.cos(h)*f,m=Math.sin(h)*f;if(!oo(n,p,m))continue;let x=a.length?Math.min(...a.map(g=>Math.hypot(g[0]-p,g[1]-m))):f;if(x>l&&(l=x,c=[p,m]),!a.length)break}a.push(c||[o*3+6,6])}return a}function Jl(n,e,t,i=1.5){for(let[r,s]of n.allees){let a=s.x-r.x,o=s.z-r.z,c=a*a+o*o||1,l=Math.max(0,Math.min(1,((e-r.x)*a+(t-r.z)*o)/c));if(Math.hypot(e-r.x-a*l,t-r.z-o*l)<i)return!0}return!1}function zf(n,e,t){let i=null,r=9;for(let s of n.reperes){let a=Math.hypot(s.x-e,s.z-t)-s.r;a<r&&(r=a,i=s)}return i}var vr=n=>new Be(n),d0=n=>{let e=vr(n);return new U(e.r,e.g,e.b)},xr=8,Ce={uT:{value:0},uVue:{value:12},uTrame:{value:5},uTrait:{value:1},uSol:{value:new U},uHaut:{value:vr("#000")},uBas:{value:vr("#000")},uChaud:{value:vr("#000")},uEncre:{value:vr("#000")},uOmbre:{value:vr("#000")},uSC:{value:Array.from({length:5},()=>new U)},uFC:{value:Array.from({length:3},()=>new U)},uEau:{value:0},uL:{value:Array.from({length:xr},()=>new yt(0,-50,0,1))},uLC:{value:Array.from({length:xr},()=>new U)},uCarte:{value:null}},LS={foire:{sol:[-.62,.3,-.72],haut:"#33337a",bas:"#b48fc4",chaud:"#ff9a76",encre:"#1a1238",ombre:"#6a5fc0",sols:["#2f7a5c","#6db36a","#c9b24f","#8a5560","#d9a08a"],feuilles:["#e8542f","#ffb02e","#ff7fa6"],eau:0},abysse:{sol:[.3,.86,-.4],haut:"#0f5f74",bas:"#0c3350",chaud:"#4fd6b4",encre:"#071226",ombre:"#2f5f9c",sols:["#1f5f6e","#3f9a86","#7a6fb0","#a98a63","#e6cc94"],feuilles:["#bff5ea","#7de0d8","#f7b7d2"],eau:1}};function co(n){let e=LS[n];Ce.uSol.value.set(...e.sol).normalize();for(let[t,i]of[["uHaut","haut"],["uBas","bas"],["uChaud","chaud"],["uEncre","encre"],["uOmbre","ombre"]])Ce[t].value.set(e[i]);e.sols.forEach((t,i)=>Ce.uSC.value[i].copy(d0(t))),e.feuilles.forEach((t,i)=>Ce.uFC.value[i].copy(d0(t))),Ce.uEau.value=e.eau}co("foire");var Yt=`
uniform float uT,uVue,uTrame,uEau; uniform vec3 uSol,uHaut,uBas,uChaud,uEncre,uOmbre; uniform vec3 uSC[5]; uniform vec3 uFC[3]; uniform vec4 uL[${xr}]; uniform vec3 uLC[${xr}];
float alea(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(alea(i),alea(i+vec2(1,0)),f.x),mix(alea(i+vec2(0,1)),alea(i+vec2(1,1)),f.x),f.y);}
float voile(vec3 p,float d){float n=bruit(p.xz*.16+uT*vec2(.11,.06))*.6+bruit(p.xz*.4-uT*vec2(.09,.13))*.4;float x=d/uVue;x*=1.+(n-.5)*.45*(1.-smoothstep(.6,1.,x));x+=.12*exp(-max(p.y,0.)*1.6)*smoothstep(.1,.5,x);x=clamp((x-.12)/.88,0.,1.);return x*x*(3.-2.*x)*.4+.6*x*x;}
vec3 lampes(vec3 p,vec3 n,float enr){vec3 s=vec3(0);for(int i=0;i<${xr};i++){vec3 l=uL[i].xyz-p;float d=length(l);float a=max(0.,1.-d/uL[i].w);s+=uLC[i]*a*a*(enr+(1.-enr)*max(0.,dot(n,l/max(d,.01))));}return s;}
vec3 plat(vec3 b,vec3 p,float ao){vec3 s=lampes(p,vec3(0.,1.,0.),.4);return b*(mix(uOmbre,vec3(1.),smoothstep(.2,.7,ao))*.82+s);}`,fn=`
float trame(float v){vec2 p=mat2(.866,-.5,.5,.866)*gl_FragCoord.xy/uTrame;float r=length(fract(p)-.5)*1.36;return smoothstep(r-.17,r+.17,v*1.3-.15);}
float palier(float x,float n){x*=n;return (floor(x)+trame(fract(x)))/n;}
vec3 brume(vec3 d){float s=max(dot(d,uSol),0.);float y=palier(clamp((d.y+.12)/.85,0.,1.),4.);vec3 c=mix(uBas,uHaut,y);float g=palier(clamp(pow(s,2.6)*1.05,0.,1.),4.)*(1.-.5*uEau);c=mix(c,uChaud,g*.72);c=mix(c,uChaud*1.15+.22,smoothstep(.975,.978,s)*(1.-uEau));if(uEau>.5){vec2 a=normalize(d.xz+1e-4);float r=bruit(a*4.6+uT*.05)*bruit(a*11.-uT*.08+9.);c+=uChaud*trame(smoothstep(.22,.6,r)*smoothstep(-.2,.8,d.y))*.22;}return c;}
vec3 embrume(vec3 c,vec3 p,vec3 v,float d){return mix(c,brume(v),palier(voile(p,d),5.));}
vec3 eclaire(vec3 b,vec3 n,vec3 p,float ao){float l=(dot(n,uSol)*.5+.5)*.7+(n.y*.5+.5)*.3;l*=mix(.35,1.,ao);float m1=trame(smoothstep(.30,.50,l)),m2=smoothstep(.715,.73,l);vec3 c=b*mix(uOmbre,vec3(.94),m1);c=mix(c,b*1.1+uChaud*.12,m2);vec3 s=lampes(p,n,.3)*mix(ao,1.,.4);float i=max(s.r,max(s.g,s.b));if(i>.01){float q=min(palier(i,3.),1.25);c+=b*s/i*q*.85;}return c;}`,DS=`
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
vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,NS=Yt+fn+`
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
}`,p0=(n={})=>new Ze({uniforms:{...Ce,uTeinte:{value:vr(n.teinte||"#ffffff")},uFant:n.fant||{value:0}},vertexShader:DS,fragmentShader:NS,defines:{...n.vent?{VENT:n.vent[0].toFixed(3),VENT_Y:n.vent[1].toFixed(2)}:{},...n.contour?{CONTOUR:1}:{}},side:n.contour?Dt:xi}),Kl=(n={})=>({m:p0(n),c:p0({...n,contour:!0})}),lo=Kl(),US=Kl({vent:[.028,1.6]}),FS=Kl({vent:[.14,.3]}),x0=lo.m,Ws=(n,e)=>{let t=new nt(n,e.m),i=new nt(n,e.c);return i.userData.contour=!0,t.add(i),t},Ti={};function Wf(n){let e=n[0]===31&&n[1]===139?h0(n):n,t=new DataView(e.buffer,e.byteOffset),i=t.getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i))),s=4+i;for(let[a,o,c,l,u]of r){let h=new Float32Array(o*3),f=new Int8Array(o*3),p=new Int8Array(o*3),m=new Uint8Array(o*3),x=new Uint8Array(o*3),g=new Uint32Array(c);for(let v=0;v<o;v++,s+=18){for(let b=0;b<3;b++)h[v*3+b]=t.getInt16(s+b*2,!0)*l,f[v*3+b]=t.getInt8(s+6+b),p[v*3+b]=t.getInt8(s+9+b),m[v*3+b]=e[s+12+b];x[v*3]=e[s+15],x[v*3+1]=e[s+16],x[v*3+2]=e[s+17]*255}for(let v=0;v<c;v++,s+=4)g[v]=t.getUint32(s,!0);let d=new Ot;d.setAttribute("position",new Et(h,3)),d.setAttribute("normal",new Et(f,3,!0)),d.setAttribute("aN",new Et(p,3,!0)),d.setAttribute("aC",new Et(m,3,!0)),d.setAttribute("aX",new Et(x,3,!0)),d.setIndex(new Et(g,1)),d.computeBoundingSphere(),Ti[a]={g:d,amp:u}}}var Xf=new Ze({uniforms:Ce,transparent:!0,depthWrite:!1,blending:Lr,vertexShader:`attribute vec4 aO; attribute vec4 aK; uniform float uT,uVue; varying vec2 vU; varying vec3 vK;
  void main(){vU=position.xy*2.;vec4 m=modelViewMatrix*vec4(aO.xyz,1.);float d=length(m.xyz);float s=aO.w*(1.+d*.09);m.xyz*=1.-min(.12,.25/d);m.xy+=position.xy*s;float cl=.72+.28*sin(uT*2.6+aK.w*1.57);vK=pow(aK.rgb,vec3(2.2))*cl*(1.-smoothstep(.4,1.05,d/uVue))*smoothstep(.3,2.,d);gl_Position=projectionMatrix*m;}`,fragmentShader:Yt+fn+`varying vec2 vU; varying vec3 vK; void main(){float r=length(vU);float a=max(0.,1.-r);a=trame(a*a*1.05)*.34*step(r,.98)+smoothstep(.17,.14,r)*.35;gl_FragColor=vec4(vK*a,1.);
  #include <colorspace_fragment>
  }`}),m0=new Bt(1,1);function Gr(n){let e=new lr;e.index=m0.index,e.attributes.position=m0.attributes.position;let t=new Float32Array(n.length*4),i=new Float32Array(n.length*4);n.forEach((s,a)=>{t.set(s.slice(0,4),a*4);let o=new Be().setStyle(s[4],di);i.set([o.r,o.g,o.b,a%4],a*4)}),e.setAttribute("aO",new Pn(t,4)),e.setAttribute("aK",new Pn(i,4)),e.instanceCount=n.length;let r=new nt(e,Xf);return r.frustumCulled=!1,r.renderOrder=5,r}var Hf={};function ke(n,e=lo){let t=Ws(Ti[n].g,e===!0?US:e),i=Ti[n].amp;if(i.length){Hf[n]||=Gr(i.map(([s,a,o,c,l])=>[s,a,o,c*8,l])).geometry;let r=new nt(Hf[n],Xf);r.frustumCulled=!1,r.renderOrder=5,t.add(r)}return t}var jl={lampe:[[0,3.5,0,8.5,"#ffc46b",1.5,2.6]],manege:[[0,3.6,5.4,10,"#ffb36e",1.25,0],[4.6,3.6,-3,9,"#ff9ccb",.9,0],[-4.6,3.6,-3,9,"#ffc46b",.9,0]],roue:[[0,2.4,2.6,9,"#ff9a7a",1.1,0]],radio:[[-1.1,2.2,1.9,6.5,"#ffc877",1.2,2],[1.65,2.2,1.5,4,"#ffc877",.6,1.4]],clocher:[[0,7.4,2.8,9,"#ffd98a",.9,3.2]],carillon:[[0,2.4,1.6,8,"#ff9bd0",1.2,0]],groupe:[[.62,1.1,1.1,2.5,"#9be88a",.5,0]],tente:[[0,1.5,2.9,6,"#ffb86b",1,0]],stand:[[0,2.2,1.2,5.5,"#ffc46b",1.15,0]],fontaine:[[0,1.3,0,6,"#8fe0f0",.7,0]],epave:[[0,2.6,2,7,"#ff9bd0",.8,0]],cloche_plongee:[[0,2.2,2.6,7,"#7df3e0",1.1,2]],cabine:[[0,1.8,.2,6,"#ffd98a",1.2,2.4]],source:[[0,3.2,0,8,"#ff7a55",1.2,2.2],[1.3,2.2,-.5,5,"#ff7a55",.8,1.6]],coquille:[[0,1.4,.6,8,"#ff9bd0",1.4,3]],phare:[[1.4,9.9,0,14,"#c8ff7a",1.2,4],[0,3,3,7,"#c8ff7a",.7,0]],tramway:[[-2.3,2.4,1.6,6,"#7df3e0",1,0],[1.2,2.4,1.6,6,"#7df3e0",1,0],[3.6,1.3,0,6,"#7df3e0",.9,2.2]],meduse:[[0,2.7,0,8,"#ff9bd0",1.35,2.4]],machine:[[0,2.2,3.6,9,"#ffc46b",.8,0]],etabli:[[.3,2.4,.3,7,"#ffc46b",1.3,2]],banquet:[[-3,2.4,.6,8,"#ffc46b",1.2,0],[3,2.4,.6,8,"#ffc46b",1.2,0]],enseigne:[[-3,1.2,2.6,8,"#ffc46b",.6,0],[3,1.2,2.6,8,"#ffa3cf",.5,0]]},Vf={manege(n,e){let t=ke("manege_toit"),i=[];n.add(ke("manege_socle"),t);for(let r=0;r<8;r++){let s=r/8*6.283,a=ke("cheval"+r%3);a.position.set(Math.cos(s)*3.8,1.75,-Math.sin(s)*3.8),a.rotation.y=s,t.add(a),i.push(a)}e.push(r=>{t.rotation.y=r*.38,i.forEach((s,a)=>{s.position.y=1.75+Math.sin(r*1.9+a*1.6)*.3})})},roue(n,e){let t=ke("roue_jante"),i=[];t.position.y=7.2,n.add(ke("roue_socle"),t);for(let r=0;r<10;r++){let s=ke("nacelle"+r%3);n.add(s),i.push(s)}e.push(r=>{let s=r*.09;t.rotation.z=s,i.forEach((a,o)=>{let c=o/10*6.283+s;a.position.set(Math.cos(c)*6,7.2+Math.sin(c)*6,0),a.rotation.z=Math.sin(r*1.3+o)*.05})})},clocher(n,e){let t=ke("cloche_clocher");t.position.y=11.7,n.add(ke("clocher"),t),e.push(i=>{t.rotation.z=Math.sin(i*1.6)*.1})},chien(n,e){let t=ke("chien");t.position.set(.1,0,1.15),t.rotation.y=.35,n.add(ke("niche"),t),e.push(i=>{t.rotation.z=Math.sin(i*2)*.02,t.scale.y=1+Math.sin(i*3)*.015})},radio(n){n.add(ke("caravane"))},carillon(n){n.add(ke("grand_arbre",!0))},groupe(n,e){let t=ke("groupe");n.add(t),e.push(i=>{t.position.y=Math.sin(i*60)*.008})},fontaine(n,e){n.add(ke("fontaine")),g0(n,e,90,(t,i)=>{let r=i*2.4,s=i%3,a=s?.95+t*.5:t*.75;return[Math.cos(r)*a,s?2.15+t*.5-t*t*2.1:3.8+t*1.2-t*t*2.8,Math.sin(r)*a]})},etang(n){let e=new nt(new wa(5.5,32).rotateX(-Math.PI/2),OS);e.position.y=.07,n.add(e,ke("etang"))},tente(n,e,t){n.add(ke("tente"+Math.floor(t.teinte*3)))},stand(n,e,t){n.add(ke("stand"+Math.floor(t.teinte*3)))},machine(n,e,t,i){n.add(ke("machine"));let r=ke("machine_roue");r.position.set(0,3.25,1.5),r.scale.setScalar(.72),n.add(r);let s=[];for(let u=0;u<4;u++){let h=(-147+u*38)*Math.PI/180,f=new mt;f.position.set(Math.cos(h)*2.3,.64,-Math.sin(h)*2.3),f.rotation.y=Math.atan2(f.position.x,f.position.z),f.scale.setScalar(1.15),n.add(f),s.push(f)}let a=0,o=0,c=0,l=i.machine={p:0,marche:!1,poser(u,h){let f=s[u];!f||f.children.length||f.add(ke(h))}};e.push(u=>{let h=Math.min(.1,Math.max(0,u-c));c=u,a+=((l.marche?7:l.p*4)-a)*h*2,o+=a*h,r.rotation.z=o,n.position.y=a>.2?Math.sin(u*50)*.006*a:0})},etabli(n){n.add(ke("etabli"))},epave(n){n.add(ke("epave"))},baleine(n){n.add(ke("baleine"))},cloche_plongee(n){n.add(ke("cloche_plongee"))},tramway(n){n.add(ke("tramway"))},phare(n){n.add(ke("phare"))},cabine(n){n.add(ke("cabine"))},poulpe(n,e){let t=ke("poulpe");n.add(t),e.push(i=>{let r=Math.sin(i*.9)*.02;t.scale.set(1-r,1+r,1-r)})},coquille(n,e){let t=ke("perle");t.position.set(0,1.55,-.1),n.add(ke("coquille"),t),e.push(i=>{t.position.y=1.55+Math.sin(i*1.2)*.08})},source(n,e){n.add(ke("source")),g0(n,e,60,(t,i)=>[Math.cos(i*2.4)*.35*t+[0,1.3,-1.1,.5,-1.2][i%5],[3.2,2.2,1.7,1.3,2.4][i%5]+t*4.5,-[0,.5,.8,-1.3,-.9][i%5]+Math.sin(i*3.1+t*5)*.25])},corail(n,e,t){n.scale.setScalar(.8+t.teinte*7%1*.8),n.add(ke("corail"+Math.floor(t.teinte*3)))},algues(n,e,t){n.scale.setScalar(.8+t.teinte*7%1*.6),n.add(ke("algues",FS))},meduse(n,e,t){let i=ke("meduse"),r=t.teinte*9;n.add(i),e.push(s=>{let a=Math.sin(s*1.7+r);i.position.y=2.75+Math.sin(s*.7+r)*.3,i.scale.set(1+a*.07,1-a*.1,1+a*.07),i.rotation.y=s*.15})},arbre(n,e,t){n.scale.setScalar(.95+t.teinte*7%1*.5),n.add(ke("arbre"+Math.floor(t.teinte*3),!0))}};function g0(n,e,t,i){let r=new Ta(new ki(.055,1),BS,t),s=new dt;r.frustumCulled=!1,n.add(r),e.push(a=>{for(let o=0;o<t;o++){let c=(a*.7+o/t*7.13)%1;s.makeScale(1,1.3,1).setPosition(...i(c,o)),r.setMatrixAt(o,s)}r.instanceMatrix.needsUpdate=!0})}var _0="varying vec3 vP; void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",y0=`vec3 reflets(vec3 p,vec3 v,vec3 n){vec3 r=reflect(v,n);vec3 c=brume(normalize(vec3(r.x,abs(r.y),r.z)));for(int i=0;i<${xr};i++){vec3 l=uL[i].xyz-p;float d=length(l);c+=uLC[i]*step(.5,pow(max(0.,dot(r,l/d)),70.)*2.)*max(0.,1.-d/(uL[i].w*1.8))*1.6;}return c;}`,qs=`gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,OS=new Ze({uniforms:Ce,vertexShader:_0,fragmentShader:Yt+fn+y0+"varying vec3 vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 n=normalize(vec3(sin(q.x*3.+uT*1.2+sin(q.y*2.1))*.035,1.,cos(q.y*3.3-uT)*.035));float f=.25+.7*pow(1.-max(0.,-v.y),3.);vec3 c=mix(vec3(.05,.25,.36),reflets(vP,v,n),f);float o=bruit(q*1.3+uT*.25)-bruit(q*1.5-uT*.2);c=mix(c,vec3(.75,.9,1.),smoothstep(.035,.0,abs(o))*.5);c=embrume(c,vP,v,d);"+qs}),BS=new Ze({uniforms:Ce,vertexShader:"varying vec3 vP; void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:Yt+fn+"varying vec3 vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=embrume(vec3(.8,.96,1.),vP,v/d,d);"+qs}),Un=242,zS=new Ze({uniforms:Ce,vertexShader:_0,fragmentShader:Yt+fn+y0+`varying vec3 vP; uniform sampler2D uCarte;
void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 m=texture2D(uCarte,q/${Un.toFixed(1)}+.5).rgb;float n1=bruit(q*.35),n2=bruit(q*2.3),n3=bruit(q*7.);
vec3 he=mix(uSC[0],uSC[1],trame(smoothstep(.35,.7,n1*.7+n2*.3)));he=mix(he,uSC[2],trame(smoothstep(.68,.95,bruit(q*.8+9.)))*.7);he*=1.-.22*step(.80,n3)*(1.-smoothstep(3.,9.,d));
float bord=m.r+(n2-.5)*.22;float al=step(.5,bord);vec3 te=mix(uSC[3],uSC[4],trame(smoothstep(.25,.75,n1*.6+n2*.4)));
vec2 pa=q*1.55+vec2(n2,n1)*.35;vec2 id=floor(pa);vec2 ce=fract(pa)-.5;vec2 dc=vec2(alea(id)-.5,alea(id+7.)-.5)*.3;float r=length((ce+dc)*vec2(1.,1.15+alea(id+3.)*.4));float ra=.30+.12*alea(id+11.);float pr=1.-smoothstep(7.,13.,d);if(uEau<.5){te=mix(te,uSC[4]*(1.02+.2*alea(id+3.)),step(r,ra)*.9);te=mix(te,uEncre,smoothstep(.035,.02,abs(r-ra))*.55*pr);}else{float o=abs(fract(q.y*.9+n1*2.2+sin(q.x*.5)*.4)-.5);te=mix(te,uSC[3]*.8,smoothstep(.07,.04,o)*.6*pr);}
vec3 b=mix(he,te,al);b=mix(b,uEncre,smoothstep(.05,.03,abs(bord-.5))*.7*pr);
vec3 c=eclaire(b,vec3(0.,1.,0.),vP,m.g*m.g);c=mix(c,c*uOmbre*.9,1.-trame(smoothstep(.25,.75,m.g)));
if(uEau<.5){float fl=step(.66,bruit(q*.42+31.)+(n3-.5)*.04)*al*step(.8,m.g);vec3 nn=normalize(vec3(sin(q.x*9.+uT*1.3)*.012,1.,cos(q.y*8.-uT)*.012));c=mix(c,reflets(vP,v,nn),fl*(.4+.5*pow(1.-max(0.,-v.y),2.)));}
else{float k=abs(bruit(q*.9+uT*.22)-bruit(q*1.05-uT*.18+5.));c+=uChaud*smoothstep(.06,.02,k)*.28*m.g;}
c=embrume(c,vP,v,d);`+qs}),kS=new Ze({uniforms:Ce,side:Dt,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:Yt+fn+"varying vec3 vD; void main(){vec3 c=brume(normalize(vD));"+qs}),b0=new Ze({uniforms:{...Ce,uS:{value:24}},side:nn,vertexShader:Yt+`attribute vec4 aO; uniform sampler2D uCarte; uniform float uS; varying vec3 vC2,vP;
void main(){vec2 w=cameraPosition.xz+mod(aO.xy-cameraPosition.xz+uS*.5,uS)-uS*.5;vec3 m=texture2D(uCarte,w/${Un.toFixed(1)}+.5).rgb;float n=bruit(w*.5);float h=(.24+.38*n*aO.w)*(1.-smoothstep(.2,.42,m.r))*smoothstep(.6,.85,m.g)*step(.30,bruit(w*.9+4.)+.25*aO.w)*(1.+uEau*.5);h*=smoothstep(uS*.5,uS*.38,length(w-cameraPosition.xz));if(h<.04)w+=vec2(0.,900.);float a=aO.z*6.283,c=cos(a),s=sin(a);vec3 p=position;p.xz=mat2(c,s,-s,c)*p.xz*(1.+n*.5);float k=p.y*p.y;p.y*=h;float vt=sin(uT*(1.5-.6*uEau)+w.x*.6+w.y*.3);p.x+=k*h*(.25+(.3+.5*uEau)*vt);p.z+=k*h*.25*cos(uT*1.2+w.y*.7);vec2 e=w+p.xz-cameraPosition.xz;p.xz+=normalize(e+.001)*k*.3*smoothstep(.9,.2,length(e));
vP=vec3(w.x+p.x,p.y,w.y+p.z);vec3 b=mix(uSC[0],uSC[1]*1.1,step(.45,aO.w));b=mix(b,uSC[2]*1.05,step(.86,aO.w));vC2=plat(mix(b*.55,b*1.12,step(.42,position.y)),vP,m.g);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:Yt+fn+"varying vec3 vC2,vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=embrume(vC2,vP,v/d,d);"+qs}),HS=new Ze({uniforms:Ce,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aO; uniform float uT,uVue; varying vec2 vU; varying float vA; varying vec3 vP;
void main(){vU=uv;float S=uVue*2.2;vec2 b=aO.xy*S+uT*vec2(.35,.2)*(.6+aO.w);vec2 w=cameraPosition.xz+mod(b-cameraPosition.xz+S*.5,S)-S*.5;vec3 c=vec3(w.x,.3+aO.z*1.7,w.y);float d=distance(c,cameraPosition);vA=smoothstep(1.6,4.5,d)*smoothstep(uVue*1.1,uVue*.6,d)*(.6+.4*aO.w);vec4 m=viewMatrix*vec4(c,1.);m.xy+=position.xy*vec2(5.5+aO.w*4.,1.5+aO.z*1.2);vP=c;gl_Position=projectionMatrix*m;}`,fragmentShader:Yt+fn+`varying vec2 vU; varying float vA; varying vec3 vP; void main(){vec2 q=vU-.5;float n=bruit(vU*vec2(5.,2.5)+vP.x*.3+uT*.1)*.65+bruit(vU*vec2(11.,5.)-uT*.08)*.35;float k=n*smoothstep(.5,.1,length(q));float a=trame(smoothstep(.18,.5,k)*vA*.62);if(a<.02)discard;vec3 v=normalize(vP-cameraPosition);gl_FragColor=vec4(mix(brume(v),vec3(1.),.16),a*.62);
#include <colorspace_fragment>
}`}),Ql=new Ze({uniforms:Ce,side:nn,vertexShader:`attribute vec4 aO; uniform float uT,uEau; varying vec3 vP; varying float vK;
void main(){float S=18.;vec2 b=aO.xy*S+uT*vec2(.5,.3)*(1.-.7*uEau)+vec2(sin(uT*.9+aO.w*20.),cos(uT*.7+aO.w*30.))*.5;vec2 w=cameraPosition.xz+mod(b-cameraPosition.xz+S*.5,S)-S*.5;float y=mod(aO.z*7.-uT*(.28+.2*aO.w)*(1.-2.2*uEau),7.);float a=uT*(1.+aO.w)+aO.w*9.,c=cos(a),s=sin(a);vec3 p=position*(1.-.45*uEau);p.yz=mat2(c,s,-s,c)*p.yz;p.xy=mat2(c,-s,s,c)*p.xy;vP=vec3(w.x,y,w.y)+p;vK=aO.w;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:Yt+fn+"varying vec3 vP; varying float vK; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=vK<.35?uFC[0]:vK<.7?uFC[1]:uFC[2];c=embrume(c*1.02,vP,v/d,d);"+qs});function Vr(n,e,t,i){let r=new lr;r.index=n.index;for(let c in n.attributes)r.setAttribute(c,n.attributes[c]);let s=mr(t),a=new Float32Array(t*4);for(let c=0;c<t*4;c++)a[c]=s();if(i)for(let c=0;c<t;c++)a[c*4]*=i,a[c*4+1]*=i;r.setAttribute("aO",new Pn(a,4)),r.instanceCount=t;let o=new nt(r,e);return o.frustumCulled=!1,o}var Xs=(()=>{let n=[];for(let t=0;t<5;t++){let i=t*1.257,r=Math.cos(i)*.07,s=Math.sin(i)*.07,a=.022,o=i+1.3;n.push(r-Math.cos(o)*a,0,s-Math.sin(o)*a,r+Math.cos(o)*a,0,s+Math.sin(o)*a,r*2.4,.75+t%3*.16,s*2.4)}let e=new Ot;return e.setAttribute("position",new gt(n,3)),e})();function eu(n){let e=document.createElement("canvas"),t=e.width=e.height=matchMedia("(pointer: coarse)").matches?2048:4096,i=e.getContext("2d"),r=t/Un,s=o=>(o+Un/2)*r;i.fillStyle="#00ff00",i.fillRect(0,0,t,t),i.globalCompositeOperation="lighter",i.strokeStyle=i.fillStyle="#ff0000",i.lineCap="round",i.lineWidth=3.3*r,i.beginPath();for(let[o,c]of n.allees)i.moveTo(s(o.x),s(o.z)),i.lineTo(s(c.x),s(c.z));for(let o of n.reperes){if(o.cle==="etang")continue;let c=(o.r+(o===n.centre?3:1.8))*r;i.moveTo(s(o.x)+c,s(o.z)),i.arc(s(o.x),s(o.z),c,0,7)}i.filter=`blur(${(.36*r).toFixed(1)}px)`,i.stroke(),i.fill(),i.filter="none",i.globalCompositeOperation="multiply";for(let o of[...n.reperes,...n.decors]){if(["fleurs","etoiles"].includes(o.type))continue;let c=["arbre","algues"].includes(o.type),l=c?1.7:o.type==="meduse"?1:o.r*1.12+.25,u=i.createRadialGradient(s(o.x),s(o.z),0,s(o.x),s(o.z),l*r*1.35),h=c||o.type==="meduse"?120:o.cle==="etang"?60:90;u.addColorStop(0,`rgb(255,${h},255)`),u.addColorStop(.62,`rgb(255,${h},255)`),u.addColorStop(1,"#fff"),i.fillStyle=u,i.beginPath(),i.arc(s(o.x),s(o.z),l*r*1.35,0,7),i.fill()}let a=new sr(e);return a.flipY=!1,a.colorSpace=Dn,a.generateMipmaps=!1,a.minFilter=en,a}function tu(n,e){let t=[...n.decors,...n.reperes].map(m=>({o:m,y:{lampe:3.75,tente:4.3,stand:3.1,manege:5.6,radio:3,clocher:8.6}[m.type||m.cle],n:0})).filter(m=>m.y),i=[];for(let m=0;m<t.length;m++)for(let x=m+1;x<t.length;x++){let g=t[m],d=t[x],v=Math.hypot(g.o.x-d.o.x,g.o.z-d.o.z);v>4&&v<13.5&&(g.o.type==="lampe"||d.o.type==="lampe")&&i.push([v,g,d])}i.sort((m,x)=>m[0]-x[0]);let r=[],s=[],a=[],o=[],c=["#ffd98a","#ff6a55","#7fc4ff","#9be88a","#ff9bd0"],l=new ki(.085,1).attributes.position.array,u=0,h=(m,x,g)=>{for(let d=0;d<m.length;d+=3)r.push(m[d],m[d+1],m[d+2]),s.push(...x),a.push(255,g,0)};for(let[m,x,g]of i){if(x.n>2||g.n>2)continue;x.n++,g.n++;let d=Math.round(m/.62),v=b=>[x.o.x+(g.o.x-x.o.x)*b,x.y+(g.y-x.y)*b-Math.sin(Math.PI*b)*m*.09,x.o.z+(g.o.z-x.o.z)*b];for(let b=0;b<d;b++){let y=v(b/d),A=v((b+1)/d),E=.012;if(h([y[0],y[1]-E,y[2],A[0],A[1]-E,A[2],A[0],A[1]+E,A[2],y[0],y[1]-E,y[2],A[0],A[1]+E,A[2],y[0],y[1]+E,y[2],A[0],A[1]-E,A[2],y[0],y[1]-E,y[2],A[0],A[1]+E,A[2],A[0],A[1]+E,A[2],y[0],y[1]-E,y[2],y[0],y[1]+E,y[2]],[30,36,64],0),b&&e){let _=c[u++%5],T=new Be().setStyle(_,di),P=(A[0]-y[0])*.36,w=(A[2]-y[2])*.36;h([y[0]-P,y[1],y[2]-w,y[0]+P,y[1],y[2]+w,y[0],y[1]-.42,y[2],y[0]+P,y[1],y[2]+w,y[0]-P,y[1],y[2]-w,y[0],y[1]-.42,y[2]],[T.r*255,T.g*255,T.b*255],0)}else if(b){let _=c[u++%5],T=new Be().setStyle(_,di);h(Array.from(l,(P,w)=>P+[y[0],y[1]-.1,y[2]][w%3]),[T.r*255,T.g*255,T.b*255],240),o.push([y[0],y[1]-.1,y[2],.8,_])}}}if(!r.length)return new mt;let f=new Ot;f.setAttribute("position",new gt(r,3)),f.setAttribute("aC",new Et(new Uint8Array(s),3,!0)),f.setAttribute("aX",new Et(new Uint8Array(a),3,!0)),f.computeVertexNormals(),f.setAttribute("aN",f.attributes.normal);let p=new nt(f,x0);return p.frustumCulled=!1,o.length&&p.add(Gr(o)),p}function VS(n,{cloture:e=!0}={}){let t=new mt,i=[],r=[],s={monde:t};co(n.monde||"foire"),Ce.uCarte.value?.dispose(),Ce.uCarte.value=eu(n);let a=new nt(new Hi(40,24,14),kS);a.frustumCulled=!1,a.renderOrder=-1,t.add(a,new nt(new Bt(Un+90,Un+90).rotateX(-Math.PI/2),zS)),n.monde!=="abysse"&&t.add(tu(n));for(let h of[...n.reperes,...n.decors]){let f=new mt,p=[],m=h.cle||h.type;f.position.set(h.x,0,h.z),f.rotation.y=h.rot,Vf[m]?Vf[m](f,p,h,s):f.add(ke(m)),t.add(f),i.push({g:f,la:p,x:h.x,z:h.z,r:h.r+({roue:6,baleine:7,epave:4,tramway:3,phare:2,machine:1}[m]||1.5)});let x=Math.cos(h.rot),g=Math.sin(h.rot),d=[];for(let[v,b,y,A,E,_,T]of jl[m]||[]){let P=vr(E);r.push({p:new U(h.x+v*x+y*g,b,h.z-v*g+y*x),r:A,c:new U(P.r,P.g,P.b).multiplyScalar(_)}),T&&d.push([v,b,y,T,E])}d.length&&f.add(Gr(d))}if(e){let h=n.monde==="abysse"?"falaise":"cloture",f=h==="falaise"?3.6:3.06,p=115+.5+(h==="falaise"?.6:0),m=Math.floor(2*Math.PI*p/f);for(let x=0;x<m;x++){let g=x/m*6.2832,d=ke(h);d.position.set(Math.cos(g)*p,0,Math.sin(g)*p),d.rotation.y=-g-Math.PI/2,h==="cloture"?d.scale.x=2*Math.PI*p/m/f:d.scale.y=.8+x*37%10*.06,t.add(d),i.push({g:d,la:[],x:d.position.x,z:d.position.z,r:1.6})}}if(n.monde==="abysse")for(let h=0;h<3;h++){let f=new mt,p=[];for(let m=0;m<7;m++){let x=ke("poisson");x.position.set(Math.sin(m*2.4)*.9,Math.cos(m*1.7)*.5,m*.45-1.4),x.scale.setScalar(.8+m%3*.2),f.add(x),p.push(x)}t.add(f),s.poissons=[...s.poissons||[],(m,x,g)=>{let d=m*(.16+h*.03)*(h%2?1:-1)+h*1.7,v=6.5+h*2.2;f.position.set(x+Math.cos(d)*v,1.8+h*.5+Math.sin(m*.5+h)*.4,g+Math.sin(d)*v),f.rotation.y=-d+(h%2?Math.PI:0),p.forEach((b,y)=>{b.rotation.y=Math.sin(m*9+y)*.22})}]}let o=Vr(Xs,b0,_r==="beau"?9e3:3e3,24),c=Vr(new Bt(1,1),HS,_r==="beau"?26:12),l=Vr(n.monde==="abysse"?new ki(.07,1):new Bt(.14,.09),Ql,80);c.renderOrder=6,t.add(o,c,l);let u=0;s.animer=(h,f,p)=>{Ce.uT.value=h;let m=Ce.uVue.value;for(let x of i)if(x.g.visible=Math.hypot(x.x-f,x.z-p)-x.r<m*1.08,x.g.visible)for(let g of x.la)g(h);if(s.poissons?.forEach(x=>x(h,f,p)),h-u>.05||h<u){u=h;for(let x of r)x.d=Math.hypot(x.p.x-f,x.p.z-p);r.sort((x,g)=>x.d-GS(g));for(let x=0;x<xr;x++){let g=r[x];if(!g){Ce.uLC.value[x].set(0,0,0);continue}Ce.uL.value[x].set(g.p.x,g.p.y,g.p.z,g.r);let d=r[xr]?.d??99;Ce.uLC.value[x].copy(g.c).multiplyScalar(Math.max(0,Math.min(1,(d-g.d)/3)))}}},s.liberer=()=>t.traverse(h=>{h.geometry&&!Zl.has(h.geometry)&&h.geometry.dispose()});for(let h of Object.values(Ti))Zl.add(h.g);for(let h of Object.values(Hf))Zl.add(h);return Zl.add(Xs),s}var Zl=new Set,GS=n=>n.d,kf=new Map,Gf=(n,e)=>{let t=n+(e?"f":"");return kf.has(t)||kf.set(t,Kl({teinte:n,fant:{value:e?1:0}})),kf.get(t)},qf=new Ze({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){vU=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; void main(){gl_FragColor=vec4(.03,.05,.10,.5*smoothstep(.5,.1,length(vU)));}"});function S0(n,e){let t=document.createElement("canvas");t.width=512,t.height=112;let i=t.getContext("2d");i.font="52px Bungee, sans-serif",i.textAlign="center";let r=Math.min(500,i.measureText(n).width+56);i.fillStyle="#16243b",i.beginPath(),i.roundRect(256-r/2,8,r,84,14),i.fill(),i.fillStyle=e,i.beginPath(),i.roundRect(256-r/2,78,r,18,[0,0,14,14]),i.fill(),i.fillStyle="#fff",i.fillText(n,256,64,470);let s=new sr(t);return s.colorSpace=Qt,s}var WS=(n,e)=>n.traverse(t=>{t.material?.defines&&t.material.uniforms?.uFant&&t.userData.habit&&(t.material=t.userData.contour?e.c:e.m)});function XS(n,e,t,i){let r=new mt,s=new mt,a=Gf(n),o=m=>{let x=Ws(Ti[m].g,a);return x.userData.habit=x.children[0].userData.habit=!0,x};if(r.add(s),s.add(o("corps")),i){s.add(o("casque"));let m=new nt(YS,T0);m.scale.setScalar(1.06),m.position.y=1.83,s.add(m)}let c=[-1,1].map(m=>{let x=o("bras");return x.position.set(m*.36,1.1,0),x.rotation.z=m*.22,s.add(x),x}),l=[-1,1].map(m=>{let x=o("jambe");return x.position.set(m*.18,.46,0),r.add(x),x}),u=new nt(new Bt(1.5,1.5).rotateX(-Math.PI/2),qf);u.position.y=.035,r.add(u);let h=new mt;h.position.set(0,.72,-.62),r.add(h);let f=new Bi(new vi({map:S0(e,n),toneMapped:!1}));f.scale.set(1.75,.383,1),f.position.y=i?3.12:2.95,f.renderOrder=8,r.add(f);let p=r.userData={pas:0,cri:0,salut:0,inst:null,corps:s,etiq:f,porte:null};return p.instrument=m=>{p.inst&&c[1].remove(p.inst),p.inst=Ws(Ti["inst"+m].g,lo),p.inst.position.set(0,-.72,-.08),c[1].add(p.inst)},p.instrument(t),p.fantome=m=>{WS(r,Gf(n,m)),u.visible=!m,p.f=m},p.porter=m=>{p.porte!==m&&(p.porte=m,h.clear(),m&&h.add(ke(m)),p.inst.visible=!m)},p.animer=(m,x,g)=>{let d=g===2,v=g===3;g&&(p.pas+=m*(d?12.5:v?4.5:8.5));let b=g&&!p.f?Math.sin(p.pas)*(d?.85:v?.4:.6):0;l[0].rotation.x=b,l[1].rotation.x=-b,p.cri=Math.max(0,p.cri-m),p.salut=Math.max(0,p.salut-m);let y=Math.min(1,p.cri*4),A=Math.min(1,p.salut*4),E=p.porte?1:0;c[0].rotation.x=E?1.25:-b*.8*(1-A),c[0].rotation.z=E?.25:-.22-A*(2.5+Math.sin(x*11)*.3),c[1].rotation.x=E?1.25:b*.6*(1-y)+(y?y*(1.95+Math.sin(x*24)*.07):.25),c[1].rotation.z=E?-.25:.22,p.inst&&(p.inst.rotation.x=.2-y*1.9),s.position.y=g?Math.abs(Math.sin(p.pas))*.07:0,s.rotation.x=d?-.14:v?-.28:g?-.05:y*.06,s.rotation.z=g?Math.sin(p.pas)*.035:Math.sin(x*1.3)*.012;let _=y?Math.sin(x*24)*.018:Math.sin(x*2.1)*.008;s.scale.set(1-_,1+_,1-_),r.children.forEach(T=>{p.f&&T!==f&&(T.position.y+=0)}),p.f&&(s.position.y=.25+Math.sin(x*1.8)*.12)},r}function qS(n,e){let t=new mt,i=Ws(Ti.bras.g,Gf(n)),r=new mt;i.rotation.x=1.75,i.position.set(0,0,.1),r.position.set(0,.16,-.5),t.add(i,r),t.scale.setScalar(.36);let s;return t.userData.tenir=a=>{a!==s&&(s=a,r.clear(),r.add(ke(a)),r.position.y=a.startsWith("inst")?.16:-.12)},t.userData.tenir("inst"+e),t.traverse(a=>{a.userData.contour&&a.scale.setScalar(1)}),t}function $S(n){let e=new mt,t=ke("ctl_corps"),i=ke(n==="abysse"?"ctl_tete2":"ctl_tete"),r=[-1,1].map(c=>{let l=ke("ctl_bras");return l.position.set(c*.46,2.22,0),l.rotation.z=c*.12,e.add(l),l}),s=ke("ctl_pince");r[1].add(s),i.position.set(0,2.62,0),e.add(t,i);let a=new nt(new Bt(2.2,2.2).rotateX(-Math.PI/2),qf);a.position.y=.035,e.add(a);let o=e.userData={pas:0,frappe:0};return o.animer=(c,l,u)=>{let h=[1.1,2.6,3.4][u]??0;o.pas+=c*h,o.frappe=Math.max(0,o.frappe-c);let f=Math.sin(o.pas*2);e.position.y=.08+Math.abs(f)*.06,t.rotation.z=f*.03,t.rotation.x=u?-.12:-.03,i.rotation.y=u?Math.sin(l*5)*.12:Math.sin(l*.8)*.75,i.rotation.x=Math.sin(l*1.3)*.08,i.position.z=u?-.3:-.06,r[0].rotation.x=u?1.2+f*.15:f*.2;let p=o.frappe>0?Math.sin(o.frappe*9)*1.1:0;r[1].rotation.x=(u?1.45:.35)+f*.1+p},e}var M0=()=>{let n=Gr([[0,.55,0,1.5,"#ffd98a"]]);return n.renderOrder=4,n},$f=M0,YS=new Hi(.62,28,20);function JS(n){let e=new mt,t=ke(n),i=M0(),r=new nt(new Bt(1,1).rotateX(-Math.PI/2),qf);r.position.y=.03,t.position.y=.12,e.add(t,r,i);let s=Math.random()*9;return e.userData.animer=(a,o)=>{r.visible=i.visible=!o,t.position.y=o?0:.16+Math.sin(a*2+s)*.05,t.rotation.y=o?.4:a*.5+s},e}function ZS(){let n=new mt;return n.add(ke("banquet")),n.userData.animer=()=>{},n}function KS(n,e){let t=new mt,i=new Bi(new vi({map:S0(n,e),toneMapped:!1}));return i.scale.set(1.75,.383,1),i.position.y=2.5,i.renderOrder=8,t.add(ke("chaise"),i),t}var T0=new Ze({uniforms:Ce,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vN,vP; uniform float uT; void main(){vec3 q=position*(1.+.04*sin(uT*3.+position.y*5.)+.03*sin(uT*2.3+position.x*6.));vec4 p=modelMatrix*vec4(q,1.);vP=p.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:Yt+fn+`varying vec3 vN,vP; void main(){vec3 n=normalize(vN),v=vP-cameraPosition;float d=length(v);v/=d;float f=1.-max(0.,-dot(n,v));float h=fract(f*1.3+n.y*.4+uT*.12)*3.;vec3 c=h<1.?vec3(1.,.45,.7):h<2.?vec3(.45,.9,1.):vec3(1.,.85,.35);float bo=step(.86,f);float re=step(.93,dot(n,normalize(vec3(-.5,.7,0.)-v*.6)));float a=max(max(bo,re),trame(smoothstep(.45,.95,f)*.8)*.75);a*=1.-smoothstep(.75,1.,d/uVue);gl_FragColor=vec4(mix(mix(c,uEncre,step(.955,f)),vec3(1.),re),a);
#include <colorspace_fragment>
}`});function jS(){let n=new nt(new Hi(.62,28,20),T0),e=new mt;n.position.y=.95,e.add(n);let t=Math.random()*9;return e.userData.animer=i=>{n.position.y=.95+Math.sin(i*1.6+t)*.15,n.rotation.y=i*.4},e}var _r="beau",ht=new Ss,ct=new cn(70,1,.06,90);ct.rotation.order="YXZ";ht.add(ct);var qn,gr,v0,E0=1;function Yf(n){E0=n,$s()}function Jf(n){qn=new dl({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:matchMedia("(pointer: coarse)").matches}),qn.info.autoReset=!0}function nu(n){_r=n,$s()}function $s(){let n=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio,_r==="beau"?1.5:E0);qn.setPixelRatio(t),qn.setSize(n,e,!1),Ce.uTrame.value=4.6*t*Math.max(.85,Math.min(1.5,e/800)),ct.aspect=n/e,ct.updateProjectionMatrix(),gr?.dispose(),gr=null,_r==="beau"&&(gr=new ql(qn,new Ct(n*t,e*t,{type:zt,samples:4})),gr.addPass(new $l(ht,ct)),v0=new Hs(new Re(n/2,e/2),.2,.6,1),gr.addPass(v0),gr.addPass(new ks({uniforms:{tDiffuse:{value:null},uT:Ce.uT,uPx:{value:new Re(1/n/t,1/e/t)}},vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse; uniform float uT; uniform vec2 uPx; varying vec2 vU; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5);} void main(){vec2 k=uPx*1.1;vec3 c=vec3(texture2D(tDiffuse,vU+k).r,texture2D(tDiffuse,vU).g,texture2D(tDiffuse,vU-k*.8).b);c=c/(1.+max(vec3(0.),c-.8)*.5);float g=dot(c,vec3(.2,.7,.1));c=mix(vec3(g),c,1.12);vec2 p=floor(gl_FragCoord.xy/1.5);c*=.965+.05*h(p)+.02*sin(gl_FragCoord.y*.35+h(vec2(p.x,1.))*2.);vec2 q=vU-.5;c*=1.-dot(q,q)*.34;gl_FragColor=vec4(max(c,0.),1.);
  #include <colorspace_fragment>
  }`})))}function uo(){gr?gr.render():qn.render(ht,ct)}function Zf(n){let t=new Ct(144,144,{samples:4}),i=new Ss,r=new cn(26,1,.1,20),s=new Uint8Array(20736*4),a=[Ce.uVue.value,Ce.uTrame.value],o=Ce.uSol.value.clone(),c=Ce.uOmbre.value.clone();Ce.uVue.value=900,Ce.uTrame.value=3,Ce.uSol.value.set(-.4,.7,.6).normalize(),Ce.uOmbre.value.set("#9d93d8"),Ce.uLC.value.forEach(h=>h.set(0,0,0));let l={},u={inst0:2.5,inst1:.5,inst2:2.1,inst3:2.8,inst4:2.1,inst5:2};for(let h of n){let f=Ws(Ti[h].g,lo),p=Ti[h].g.boundingSphere;f.rotation.set(.15,u[h]??.35,0),i.add(f);let m=p.center.clone().applyEuler(f.rotation);r.position.set(m.x,m.y+p.radius*1.2,m.z+p.radius*4.5),r.lookAt(m),qn.setRenderTarget(t),qn.setClearColor(0,0),qn.clear(),qn.render(i,r),qn.readRenderTargetPixels(t,0,0,144,144,s);let x=document.createElement("canvas");x.width=x.height=144;let g=x.getContext("2d"),d=g.createImageData(144,144);for(let v=0;v<144;v++)for(let b=0;b<144;b++){let y=((143-v)*144+b)*4,A=(v*144+b)*4;for(let E=0;E<3;E++)d.data[A+E]=255*Math.pow(s[y+E]/255,1/2.2);d.data[A+3]=s[y+3]}g.putImageData(d,0,0),l[h]=x.toDataURL(),i.remove(f)}return qn.setRenderTarget(null),t.dispose(),Ce.uVue.value=a[0],Ce.uTrame.value=a[1],Ce.uSol.value.copy(o),Ce.uOmbre.value.copy(c),l}function QS(n,e){let t=n.toNonIndexed(),i=t.attributes.position.count,r=new Be().setStyle(e,di),s=new Uint8Array(i*3),a=new Uint8Array(i*3);for(let o=0;o<i;o++)s.set([r.r*255,r.g*255,r.b*255],o*3),a[o*3]=255;return t.setAttribute("aC",new Et(s,3,!0)),t.setAttribute("aX",new Et(a,3,!0)),t.setAttribute("aN",t.attributes.normal),Ws(t,lo)}var td={};Ar(td,{banquet:()=>dM,bonhomme:()=>uM,bulle:()=>mM,chaise:()=>pM,charger:()=>Qf,commencer:()=>jf,construire:()=>lM,controleur:()=>hM,main:()=>gM,objet:()=>fM});var ho={},eM={},A0,tM=["#e4472f","#2e6fd0","#f0b429","#2c9a68","#9450b8","#ee7fa8"],nM=n=>Math.max(0,tM.indexOf(n)),C0=n=>{let e=new tn(n);return e.colorSpace=Dn,e.flipY=!1,e.generateMipmaps=!0,e.minFilter=ti,e.anisotropy=4,e.needsUpdate=!0,e},Ys={...Ce,uAtlas:{value:null},uAtlas2:{value:null}};async function w0(n){return eM[n]||=(async()=>{let[e,t]=await Promise.all([fetch(`papier_${n}.json`).then(i=>i.json()),fetch(`papier_${n}.webp`).then(i=>i.blob())]);return{f:e.c,img:await createImageBitmap(t)}})()}async function jf(n){let{f:e,img:t}=await w0("commun");Object.assign(ho,e),Ys.uAtlas.value=C0(t);let i={};for(let r of n)i[r]=vM(e[r].r,t);return i}async function Qf(n){if(A0===n)return;let e=await w0(n);for(let[t,i]of Object.entries(e.f))ho[t]={...i,r:[i.r[0]+2,...i.r.slice(1)]};Ys.uAtlas2.value?.dispose(),Ys.uAtlas2.value=C0(e.img),A0=n}var iM="uniform sampler2D uAtlas,uAtlas2; vec4 lire(vec2 u){return u.x>1.5?texture2D(uAtlas2,u-vec2(2.,0.)):texture2D(uAtlas,u);}",su=`
float calque(vec3 p,float d){float f=voile(p,d);float s=f*5.;return (floor(s)+smoothstep(.35,.65,fract(s)))/5.;}
vec3 papier(vec3 d){float a=atan(d.x,d.z),y=d.y;vec3 c=uHaut*1.25;float b[4];b[0]=.62;b[1]=.40;b[2]=.22;b[3]=.07;for(int i=0;i<4;i++){float k=float(i);float l=b[i]+.035*sin(a*(5.+k*2.)+k*2.1)+.02*sin(a*(11.+k*3.)+k);vec3 q=brume(normalize(vec3(d.x,b[i]-.12,d.z)));q=mix(q,vec3(1.),.05*k);float o=smoothstep(l+.05,l,y);c=mix(c,c*.86,o*step(l,y));c=mix(c,q,step(y,l));c=mix(c,vec3(.97),step(y,l)*step(l-.006,y)*.75);}return c;}`,R0=`attribute vec4 aP; attribute vec4 aR; attribute vec3 aD; uniform float uT; varying vec2 vU; varying vec3 vP; varying float vH;
void main(){vec2 v=cameraPosition.xz-aP.xz;float a=aD.z>-9.?aD.z:atan(v.x,v.y)+sin(uT*.7+aP.x)*.03;float c=cos(a),s=sin(a);vec3 p=vec3(position.x*aD.x,(position.y+.5)*aD.y,0.);p.x+=sin(uT*1.3+aP.z*2.)*.006*p.y*p.y/(1.+p.y*.3);p=vec3(p.x*c,p.y+aP.y,-p.x*s)+vec3(aP.x,0.,aP.z);vP=p;vH=position.y+.5;vU=aR.xy+vec2((aP.w<0.?1.-uv.x:uv.x),1.-uv.y)*aR.zw;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,ed=Yt+fn+su+iM+`varying vec2 vU; varying vec3 vP; varying float vH;
void main(){vec4 t=lire(vU);if(t.a<.5)discard;vec3 b=pow(t.rgb,vec3(2.2));vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec3 c=b*(vec3(.80,.82,.90)+uChaud*.22+lampes(vP,vec3(0.,1.,0.),1.)*.22)*(.82+.18*smoothstep(0.,.25,vH));c=mix(c,brume(v),calque(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,P0=new Ze({uniforms:Ys,side:nn,vertexShader:R0,fragmentShader:ed}),rM=new Ze({uniforms:Ys,side:nn,vertexShader:R0,fragmentShader:ed.replace("if(t.a<.5)discard;","if(t.a<.5||trame(.5)<.5)discard;t.rgb=mix(t.rgb,vec3(.85,.92,1.),.75);")}),sM="varying vec3 vP; void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",aM=new Ze({uniforms:Ce,vertexShader:sM,fragmentShader:Yt+fn+su+`varying vec3 vP; uniform sampler2D uCarte;
void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 m=texture2D(uCarte,q/${Un.toFixed(1)}+.5).rgb;vec3 mo=texture2D(uCarte,(q+vec2(.22,-.22))/${Un.toFixed(1)}+.5).rgb;
float on=(bruit(q*1.1)-.5)*.22,fi=bruit(q*vec2(38.,9.))*.5+bruit(q*vec2(7.,31.))*.5;float e=m.r+on;vec3 ve=mix(uSC[0],uSC[1],step(.52,bruit(q*.33)));ve=mix(ve,uSC[2],step(.74,bruit(q*.27+20.)));
vec3 kr=uSC[3]*1.1;vec2 g=fract(q*1.5)-.5;kr=mix(kr,uSC[4],step(length(g+vec2(alea(floor(q*1.5))-.5)*.5),.2));
vec3 b=mix(ve*(1.-.25*smoothstep(.36,.5,mo.r+on)),kr,step(.5,e));b=mix(b,vec3(.92),step(.45,e)*step(e,.5));b*=.9+.16*fi;vec3 c=b*(vec3(.80,.82,.9)+uChaud*.2+lampes(vP,vec3(0.,1.,0.),1.)*.3)*mix(.55,1.,step(.72,m.g));c=mix(c,brume(v),calque(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),oM=new Ze({uniforms:Ce,side:Dt,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:Yt+fn+su+`varying vec3 vD; void main(){vec3 d=normalize(vD);vec3 c=papier(d);c*=.96+.06*bruit(d.xy*160.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),cM=new Ze({uniforms:{...Ce,uS:{value:18}},side:nn,vertexShader:Yt+`attribute vec4 aO; uniform sampler2D uCarte; uniform float uS; varying vec3 vC; varying vec3 vP;
void main(){vec2 w=cameraPosition.xz+mod(aO.xy-cameraPosition.xz+uS*.5,uS)-uS*.5;vec3 m=texture2D(uCarte,w/${Un.toFixed(1)}+.5).rgb;float h=.45*(1.-step(.16,m.r))*step(.7,m.g)*(.6+.6*aO.w);if(h<.05)w+=vec2(0.,900.);float a=aO.z*6.28,c=cos(a),s=sin(a);vec3 p=position*vec3(2.2,h,2.2);p.xz=mat2(c,s,-s,c)*p.xz;p.x+=.03*sin(uT*1.4+w.x)*position.y;vP=vec3(w.x,0.,w.y)+p;vC=mix(uSC[0]*.75,uSC[1]*1.1,aO.w);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:Yt+fn+su+`varying vec3 vC,vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);gl_FragColor=vec4(mix(vC*1.0,brume(v/d),calque(vP,d)),1.);
#include <colorspace_fragment>
}`}),Kf=new Bt(1,1),ru=class{constructor(e){let t=this.g=new lr;t.index=Kf.index,t.attributes.position=Kf.attributes.position,t.attributes.uv=Kf.attributes.uv,this.P=new Pn(new Float32Array(e*4),4),this.R=new Pn(new Float32Array(e*4),4),this.D=new Pn(new Float32Array(e*3),3),t.setAttribute("aP",this.P),t.setAttribute("aR",this.R),t.setAttribute("aD",this.D),t.instanceCount=0,this.mesh=new nt(t,P0),this.mesh.frustumCulled=!1}ajouter(e,t,i,r,s=1,a=-99){let o=this.g.instanceCount++;return this.placer(o,t,i,r),this.changer(o,e,s,a),o}placer(e,t,i,r,s){this.P.setXYZW(e,t,i,r,s?-1:1),this.P.needsUpdate=!0}changer(e,t,i=1,r=-99){let s=ho[t];this.R.setXYZW(e,...s.r),this.D.setXYZ(e,s.w*i,s.h*i,r),this.R.needsUpdate=this.D.needsUpdate=!0}};function lM(n,{cloture:e=!0}={}){let t=new mt,i=new ru(1500),r=[],s=[],a=[],o=n.monde==="abysse",c={monde:t};co(n.monde||"foire"),Ce.uCarte.value?.dispose(),Ce.uCarte.value=eu(n);let l=new nt(new Hi(30,32,20),oM);l.frustumCulled=!1,l.renderOrder=-1,t.add(l,new nt(new Bt(Un+60,Un+60).rotateX(-Math.PI/2),aM),i.mesh,Vr(Xs,cM,800,18),Vr(o?new ki(.07,1):new Bt(.14,.09),Ql,36)),o||t.add(tu(n,!0));for(let p of[...n.reperes,...n.decors]){let m=p.cle||p.type,x=Math.floor((p.teinte||0)*3),g=["arbre","corail","algues"].includes(m)?.95+p.teinte*7%1*.5:1,d={tente:"tente"+x,stand:"stand"+x,arbre:"arbre"+x,manege:"manege_0",roue:"roue_0",fontaine:"fontaine_0",corail:"corail"+x,source:"source_0",machine:"machine_0"}[m]||m;if(m==="etang"){let E=ho.etang,_=new Bt(E.w,E.h).rotateX(-Math.PI/2),T=new nt(_,I0),P=_.attributes.uv;for(let w=0;w<4;w++)P.setXY(w,E.r[0]+P.getX(w)*E.r[2],E.r[1]+(1-P.getY(w))*E.r[3]);T.position.set(p.x,.05,p.z),t.add(T);for(let w=0;w<9;w++){let I=w*.698+.3;i.ajouter("roseaux",p.x+Math.cos(I)*5,0,p.z+Math.sin(I)*5,.8+w%3*.2)}continue}let v=i.ajouter(d,p.x,0,p.z,g),b={manege:4,roue:4,fontaine:3,source:3}[m];if(b&&r.push({i:v,cle:m,n:b,x:p.x,z:p.z,r:0}),m==="machine"){let E=0,_=0;c.machine={p:0,places:{},poser(T,P){if(this.places[T])return;let w=[-1.5,-.5,.5,1.5][T]*1.25;this.places[T]=1;let I=i.ajouter(P,0,0,0,1.15);this.suivre.push({j:I,a:w})},suivre:[],animer(T,P,w){let I=Math.atan2(P,w);for(let O of this.suivre)i.placer(O.j,Math.cos(I)*O.a+Math.sin(I)*2.4,.6,-Math.sin(I)*O.a+Math.cos(I)*2.4);this.p>0&&T-_>.12&&(_=T,E^=1,i.changer(v,"machine_"+E))}}}let y=Math.cos(p.rot),A=Math.sin(p.rot);for(let[E,_,T,P,w,I,O]of jl[m]||[]){let X=new Be(w),D=[p.x+E*y+T*A,_,p.z-E*A+T*y];s.push({p:new U(...D),r:P,c:new U(X.r,X.g,X.b).multiplyScalar(I*1.5)}),O&&(m==="lampe"||m==="meduse")&&a.push([p.x,m==="lampe"?3.5:2.8,p.z,O,w])}}if(e){let p=115+.5,m=Math.ceil(2*Math.PI*p/(o?3.4:3.02));for(let x=0;x<m;x++){let g=x/m*6.2832;i.ajouter(o?"falaise":"cloture",Math.cos(g)*p,0,Math.sin(g)*p,1,-g-Math.PI/2)}}a.length&&t.add(Gr(a));let u=-1,h=0,f=o?Array.from({length:10},()=>i.ajouter("poisson",0,-9,0)):[];return Object.assign(c,{animer(p,m,x){if(Ce.uT.value=p,c.machine?.animer(p,m,x),!(Math.abs(p-u)<.12)){if(u=p,h++,f.forEach((g,d)=>{let v=d<5?0:1,b=p*.2*(v?-1:1)+v*2+d%5*.11,y=5.5+v*2;i.placer(g,m+Math.cos(b)*y,1.7+v*.6+Math.sin(d*2.1)*.5,x+Math.sin(b)*y,!v)}),h%2)for(let g of r)Math.hypot(g.x-m,g.z-x)<24&&(g.r=(g.r+1)%g.n,i.changer(g.i,`${g.cle}_${g.r}`));for(let g of s)g.d=Math.hypot(g.p.x-m,g.p.z-x);s.sort((g,d)=>g.d-d.d);for(let g=0;g<8;g++){let d=s[g];if(!d){Ce.uLC.value[g].set(0,0,0);continue}Ce.uL.value[g].set(d.p.x,d.p.y,d.p.z,d.r),Ce.uLC.value[g].copy(d.c).multiplyScalar(Math.max(0,Math.min(1,((s[8]?.d??99)-d.d)/3)))}}},liberer(){t.traverse(p=>{p.geometry&&p.geometry!==Xs&&p.geometry.dispose()})}})}var I0=new Ze({uniforms:Ys,vertexShader:"varying vec2 vU; varying vec3 vP; varying float vH; void main(){vU=uv;vH=1.;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:ed});function L0(n,e){let t=document.createElement("canvas");t.width=384,t.height=96;let i=t.getContext("2d");i.font="42px Bungee, sans-serif",i.textAlign="center";let r=Math.min(376,i.measureText(n).width+44);i.fillStyle="#fff",i.fillRect(192-r/2,8,r,76),i.fillStyle=e,i.fillRect(192-r/2+6,14,r-12,64),i.fillStyle="#16243b",i.fillRect(192-r/2+6,14,r-12,56),i.fillStyle="#fff",i.fillText(n,192,57,350);let s=new sr(t);return s.colorSpace=Qt,s}var yr=class{constructor(e){this.g=new mt,this.K=new ru(e.length),e.forEach(t=>this.K.ajouter(t,0,0,0)),this.K.mesh.matrixAutoUpdate=!1,this.K.mesh.matrixWorldAutoUpdate=!1,this.g.add(this.K.mesh),this.w=new U}ou(){return this.K.mesh.matrixWorld.identity(),this.w.setFromMatrixPosition(this.g.matrixWorld)}angle(e){let t=Math.atan2(e.position.x-this.w.x,e.position.z-this.w.z)-this.g.rotation.y;return Math.atan2(Math.sin(t),Math.cos(t))}};function uM(n,e,t){let i=nM(n),r=new yr([`perso${i}_face_0`,"inst"+t]),{g:s,K:a}=r,o=new Bi(new vi({map:L0(e,n)}));o.scale.set(1.75,.4375,1),o.position.y=2.9,o.renderOrder=8,s.add(o);let c=s.userData={pas:0,cri:0,salut:0,i:t,etiq:o,porte:null,f:!1};return c.instrument=l=>{c.i=l},c.fantome=l=>{c.f=l,a.mesh.material=l?rM:P0},c.porter=l=>{c.porte=l},c.animer=(l,u,h,f)=>{c.cri=Math.max(0,c.cri-l),c.salut=Math.max(0,c.salut-l),h&&(c.pas+=l*(h===2?7:h===3?2.6:4.5));let p=r.ou(),m=s.parent?.scale.x??1,x=r.angle(f),g=Math.abs(x)>.8&&Math.abs(x)<2.35,d=g?"cote":Math.abs(x)<=.8?"dos":"face",v=c.cri>0&&!c.porte?2:c.salut>0?Math.floor(u*6)%2?2:0:h?Math.floor(c.pas)%2:0,b=g?x>0:h&&Math.floor(c.pas/2)%2>0,y=c.f?.25+Math.sin(u*1.8)*.12:h?Math.floor(c.pas)%2*.07:Math.floor(u*3+i)%2*.015;a.changer(0,`perso${i}_${d}_${v}`,m),a.placer(0,p.x,p.y+y,p.z,b);let A=Math.atan2(f.position.x-p.x,f.position.z-p.z),E=!!c.porte,_=c.cri>0&&!E,T=E?g?b?-.45:.45:0:(d==="dos"?1:d==="face"?-1:b?-.35:.35)*.5,P=d==="dos"?-.04:.04,w=_?1.45+Math.sin(u*22)*.05:.5;a.changer(1,E?c.porte:"inst"+c.i,_?1.15*m:E?m:.85*m),a.placer(1,p.x+(Math.cos(A)*T+Math.sin(A)*P)*m,p.y+(y+w)*m,p.z+(-Math.sin(A)*T+Math.cos(A)*P)*m)},s}function hM(n){let e=n==="abysse"?"ctlb":"ctla",t=new yr([e+"_face_0"]),{g:i,K:r}=t,s=i.userData={pas:0,frappe:0};return s.animer=(a,o,c,l)=>{s.pas+=a*(c?4:1.6),s.frappe=Math.max(0,s.frappe-a);let u=t.ou(),h=t.angle(l),f=Math.abs(h)>.8&&Math.abs(h)<2.35,p=f?"cote":Math.abs(h)<=.8?"dos":"face",m=s.frappe>0?1:Math.floor(s.pas)%2;r.changer(0,`${e}_${p}_${c||s.frappe>0?1:0}`),r.placer(0,u.x,m*.08,u.z,f?h>0:!1)},i}function fM(n){let e=new yr([n]),t=Math.random()*9,i=$f();return e.g.add(i),e.g.userData.animer=(r,s)=>{i.visible=!s;let a=e.ou();e.K.placer(0,a.x,a.y+(s?0:.1+Math.floor(r*4+t)%2*.06),a.z)},e.g}function dM(){let n=new yr(["banquet"]);return n.g.userData.animer=()=>{let e=n.ou();n.K.placer(0,e.x,e.y,e.z)},n.g}function pM(n,e){let t=new yr(["chaise"]),i=new Bi(new vi({map:L0(n,e)}));return i.scale.set(1.75,.4375,1),i.position.y=2.5,i.renderOrder=8,t.g.add(i),t.g.userData.animer=()=>{let r=t.ou();t.K.placer(0,r.x,r.y,r.z)},t.g}function mM(){let n=new yr(["bulle"]),e=Math.random()*9;return n.g.userData.animer=t=>{let i=n.ou();n.K.placer(0,i.x,.35+Math.sin(Math.floor(t*7)/7*1.6+e)*.15,i.z)},n.g}function gM(n,e){let t=new mt,i;return t.userData.tenir=r=>{if(r===i)return;i=r,t.children.forEach(c=>c.geometry.dispose()),t.clear();let s=ho[r],a=new Bt(s.w,s.h),o=a.attributes.uv;for(let c=0;c<4;c++)o.setXY(c,s.r[0]+o.getX(c)*s.r[2],s.r[1]+(1-o.getY(c))*s.r[3]);t.add(new nt(a,I0))},t.userData.tenir("inst"+e),t.scale.setScalar(.3),t}function vM(n,e){let t=document.createElement("canvas"),i=n[2]*e.width,r=n[3]*e.height,s=t.width=t.height=Math.ceil(Math.max(i,r));return t.getContext("2d").drawImage(e,n[0]*e.width,n[1]*e.height,i,r,(s-i)/2,(s-r)/2,i,r),t.toDataURL()}var qi={m_rouage:["o_engrenage","o_manivelle"],m_phare:["o_ampoule","o_bobine"],m_sifflet:["o_tuyau","o_soufflet"],m_chaudiere:["o_charbon","o_briquet"]},Jt={o_engrenage:"l'engrenage",o_manivelle:"la manivelle",o_ampoule:"l'ampoule",o_bobine:"la bobine",o_tuyau:"le tuyau",o_soufflet:"le soufflet",o_charbon:"le charbon",o_briquet:"le briquet",m_rouage:"le rouage",m_phare:"le phare",m_sifflet:"le sifflet",m_chaudiere:"la chaudi\xE8re",billet:"le billet"},dn=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Xi=(n,e)=>n+Math.random()*(e-n),Js=n=>Object.keys(qi).find(e=>qi[e].every(t=>n.includes(t))),nd=6.2,D0=3.6;function id(n,e,t,i){if(!e||t.mort)return null;let r=e.objets.find(c=>c.q===t.id),s=dn(t,n.etabli)<D0,a=dn(t,n.centre)<nd;if(r)return s&&r.t==="billet"?{a:"ranimer",o:r,x:`Ranimer ${r.nom}`,tenir:!0}:s&&r.t[0]==="o"?{a:"etabli",o:r,x:`Poser ${Jt[r.t]} sur l'\xE9tabli`}:a&&r.t[0]==="m"?{a:"inserer",o:r,x:`Installer ${Jt[r.t]} dans la machine`}:{a:"lacher",o:r,x:`L\xE2cher ${r.t==="billet"?`le billet de ${r.nom}`:Jt[r.t]}`,faible:!0};if(s&&Js(e.etabli))return{a:"assembler",x:`Assembler ${Jt[Js(e.etabli)]}`,tenir:!0};if(a&&i==="machine"&&e.faits.length===e.besoin.length)return{a:"demarrer",x:"Tourner la manivelle ensemble",tenir:!0};let o=e.objets.filter(c=>!c.q&&dn(c,t)<2.4).sort((c,l)=>dn(c,t)-dn(l,t))[0];return o?{a:"prendre",o,x:`Prendre ${o.t==="billet"?`le billet de ${o.nom}`:Jt[o.t]}`}:null}var au=class{constructor({p:e,joueurs:t,opts:i,diffuser:r,prive:s,finir:a}){Object.assign(this,{p:e,joueurs:t,opts:i,diffuser:r,prive:s,finir:a});let o=mr(e.graine^20973),c=this.humains();this.s=0,this.n=1;let l=i.mode==="machine"?[0,2,3,3,3,4,4][c.length]:0,u=Object.keys(qi).sort(()=>o()-.5).slice(0,l),h=e.reperes.filter(f=>!["machine","etabli"].includes(f.cle)).sort(()=>o()-.5);if(this.S={objets:u.flatMap(f=>qi[f]).map((f,p)=>{let m=h[p%h.length],x=m.x,g=m.z;for(let d=0;d<60;d++){let v=o()*6.28,b=m.r+1.4+o()*2.6+d*.05;if(x=m.x+Math.cos(v)*b,g=m.z+Math.sin(v)*b,oo(e,x,g,.6))break}return{i:this.n++,t:f,x:+x.toFixed(2),z:+g.toFixed(2),q:null}}),etabli:[],faits:[],besoin:u,bocaux:[],bulles:Gs(e,16,119,12,109).map(([f,p])=>({x:f,z:p,la:!0,t:0}))},this.trav={e:0,m:0},this.envoi={},this.voix=[],this.proch={voleur:Xi(30,50),oreilles:Xi(35,55),bernard:Xi(14,22),coup:0},i.controleur){let f=e.reperes.slice(1).sort((x,g)=>Math.min(...t.map(d=>dn(d,g)))-Math.min(...t.map(d=>dn(d,x))))[0],[p,m]=this.libre(f.x,f.z,f.r+2);this.c={x:p,z:m,cap:0,e:0,t:0,dort:60,but:null}}i.traitre&&c.length>=3&&(this.traitre=c[Math.floor(Math.random()*c.length)],s(this.traitre.id,{t:"role"})),this.publier()}humains(){return this.joueurs.filter(e=>!e.bot&&!e.bernard&&!e.parti)}vivants(){return this.humains().filter(e=>!e.mort)}libre(e,t,i){for(let r=0;r<80;r++){let s=Math.random()*6.28,a=i+r*.08,o=e+Math.cos(s)*a,c=t+Math.sin(s)*a;if(oo(this.p,o,c,.8))return[o,c]}return[e,t+i]}publier(){let{objets:e,etabli:t,faits:i,besoin:r,bocaux:s,bulles:a}=this.S;this.diffuser({t:"objets",S:{objets:e,etabli:t,faits:i,besoin:r,bocaux:s.map(({son:o,...c})=>c),bulles:a.map(o=>o.la?[+o.x.toFixed(1),+o.z.toFixed(1)]:null)}})}bruit(e,t,i,r){let s=this.c;if(!s||s.dort>0||r&&(r.silence||0)>this.s)return;r&&(r.bruyant=this.s,i>=8&&Object.assign(r,{bx:e,bz:t,bt:this.s}));let a=Math.hypot(e-s.x,t-s.z);if(a>i||s.e===1&&a>Math.hypot(s.but.x-s.x,s.but.z-s.z)*1.4+2)return;let o=a*.1,c=Math.random()*6.28;s.but={x:e+Math.cos(c)*o,z:t+Math.sin(c)*o},s.e=1,s.t=this.s+18}cri(e,t){e.mort||this.bruit(e.x,e.z,24,e)}agir(e,t){if(!t){e.tient=null;return}let i=this.S,r=id(this.p,i,e,this.opts.mode);if(!r)return;let s=r.o;r.a==="prendre"&&(s.q=e.id,e.porte=s.t,this.diffuser({t:"geste",id:e.id,g:"prendre",o:s.t})),r.a==="lacher"&&this.poser(e),r.a==="etabli"&&(i.objets=i.objets.filter(a=>a!==s),i.etabli.push(s.t),e.porte=null,e.rapport=(e.rapport||0)+1,this.diffuser({t:"geste",id:e.id,g:"etabli",o:s.t}),Js(i.etabli)&&(e.tient="e")),r.a==="inserer"&&(i.objets=i.objets.filter(a=>a!==s),i.faits.push(s.t),e.porte=null,e.rapport=(e.rapport||0)+1,this.diffuser({t:"geste",id:e.id,g:"inserer",o:s.t})),(r.a==="assembler"||r.a==="ranimer")&&(e.tient="e"),r.a==="demarrer"&&(e.tient="m"),this.publier()}poser(e){let t=this.S.objets.find(i=>i.q===e.id);e.porte=null,t&&(t.q=null,t.x=+(e.x-Math.sin(e.cap)*.9).toFixed(2),t.z=+(e.z-Math.cos(e.cap)*.9).toFixed(2),oo(this.p,t.x,t.z,.2)||([t.x,t.z]=[+e.x.toFixed(2),+e.z.toFixed(2)]))}parti(e){this.poser(e),this.S.objets=this.S.objets.filter(t=>!(t.t==="billet"&&t.de===e.id)),this.publier()}tuer(e){this.poser(e),e.mort=!0,e.tient=null,e.morts=(e.morts||0)+1,this.S.objets.push({i:this.n++,t:"billet",x:+e.x.toFixed(2),z:+e.z.toFixed(2),q:null,de:e.id,nom:e.nom}),this.diffuser({t:"mort",id:e.id}),this.publier()}bocal(e,t){e.mort||!(e.bocaux??=1)||(e.bocaux--,this.S.bocaux.push({i:this.n++,x:+e.x.toFixed(2),z:+e.z.toFixed(2),q:e.id,a:e.i,son:t,depuis:this.s}),this.publier())}ouvrir(e){this.S.bocaux=this.S.bocaux.filter(t=>t!==e),this.diffuser({t:"ouvre",x:e.x,z:e.z,son:e.son,a:e.a,q:e.q}),this.bruit(e.x,e.z,40),this.publier()}ouvrirLeMien(e){let t=this.S.bocaux.find(i=>i.q===e.id);t&&this.ouvrir(t)}faux(e){if(e!==this.traitre||e.mort||this.s<(e.faux||0))return;e.faux=this.s+6;let t=this.vivants().filter(r=>r!==e),i=t[Math.floor(Math.random()*t.length)];i&&(this.diffuser({t:"cri",id:i.id,de:[+e.x.toFixed(1),+e.z.toFixed(1)]}),this.bruit(e.x,e.z,34))}tic(e){this.s+=e;let t=this.s,i=this.S,r=this.humains(),s=this.vivants(),a=s.filter(d=>d!==this.traitre);for(let d of s)d.bouge===2?this.bruit(d.x,d.z,10,d):d.bouge===1&&this.bruit(d.x,d.z,3,d),d.parle&&this.bruit(d.x,d.z,8,d);let o=s.filter(d=>d.tient==="e"&&dn(d,this.p.etabli)<D0),c=o.map(d=>i.objets.find(v=>v.q===d.id&&v.t==="billet")).find(Boolean),l=Js(i.etabli);if(o.length&&(c||l)){if(this.trav.e+=e/(c?4:5)*(1+.6*(o.length-1)+.3*this.joueurs.filter(d=>d.bot&&d.suit&&dn(d,this.p.etabli)<7).length),t>this.proch.coup){this.proch.coup=t+.62,this.diffuser({t:"coup"});for(let d of o)this.bruit(this.p.etabli.x,this.p.etabli.z,18,d)}if(this.trav.e>=1){if(this.trav.e=0,c){let d=this.joueurs.find(b=>b.id===c.de),v=this.joueurs.find(b=>b.id===c.q);i.objets=i.objets.filter(b=>b!==c),v.porte=null,d&&(d.mort=!1,d.troue=!1,d.grace=t+8,this.diffuser({t:"ranime",id:d.id,par:v.id}))}else i.etabli=i.etabli.filter(d=>!qi[l].includes(d)),i.objets.push({i:this.n++,t:l,x:o[0].x,z:o[0].z,q:o[0].id}),o[0].porte=l,this.diffuser({t:"geste",id:o[0].id,g:"assemble",o:l});o.forEach(d=>{d.tient=null}),this.publier()}}else this.trav.e=Math.max(0,this.trav.e-e*.25);let u=s.filter(d=>d.tient==="m"&&dn(d,this.p.centre)<nd),h=this.joueurs.filter(d=>d.bot&&d.suit&&dn(d,this.p.centre)<nd+3),f=Math.max(1,s.length-(this.traitre?1:0)),p=u.length>=f&&u.length+h.length>=Math.min(2,s.length+this.joueurs.filter(d=>d.bot).length);if(u.length&&p){if(this.trav.m+=e/6,t>this.proch.coup&&(this.proch.coup=t+.8,this.diffuser({t:"coup",m:1}),this.bruit(0,0,30)),this.trav.m>=1)return this.finir({})}else this.trav.m=Math.max(0,this.trav.m-e*.3);let m=[Math.round(this.trav.e*40)/40,Math.round(this.trav.m*40)/40,u.length+h.length,Math.max(f,Math.min(2,s.length+this.joueurs.filter(d=>d.bot).length))],x=m.join();x!==this.envoi.t&&(this.envoi.t=x,this.diffuser({t:"travail",v:m})),i.bulles.forEach((d,v)=>{if(!d.la){if(t>d.t){let[_,T]=Gs(this.p,1,Math.floor(Math.random()*1e9),8,109)[0];Object.assign(d,{x:_,z:T,la:!0}),this.publier()}return}let b=s.find(_=>dn(_,d)<1.3);if(!b)return;d.la=!1,d.t=t+40;let y=["oreilles","bocal","silence","eclaircie"][Math.floor(Math.random()*4)];y==="bocal"&&(b.bocaux=(b.bocaux??1)+1),y==="silence"&&(b.silence=t+15);let A=this.joueurs.filter(_=>_!==b&&!_.mort&&!_.parti&&!_.bernard),E=A[Math.floor(Math.random()*A.length)];this.diffuser({t:"bulle",id:b.id,e:y,a:E?.id,b:b.bocaux??1}),this.publier()});for(let d of[...i.bocaux])t>d.depuis+1.5&&s.some(v=>v.id!==d.q&&dn(v,d)<3)&&this.ouvrir(d);if(this.opts.variante==="oreilles"&&t>this.proch.oreilles){this.proch.oreilles=t+Xi(50,75);let d=this.joueurs.filter(b=>!b.mort&&!b.parti&&!b.bernard),v=1+Math.floor(Math.random()*(d.length-1));d.length>1&&this.diffuser({t:"oreilles",a:Object.fromEntries(d.map((b,y)=>[b.id,d[(y+v)%d.length].id]))})}if(this.voix.length&&t>this.proch.voleur&&s.length){this.proch.voleur=t+Xi(35,60);let d=this.voix[Math.floor(Math.random()*this.voix.length)],v=s[Math.floor(Math.random()*s.length)],b=Math.random()*6.28,y=Xi(12,20);this.diffuser({t:"echo",x:+(v.x+Math.cos(b)*y).toFixed(1),z:+(v.z+Math.sin(b)*y).toFixed(1),s:d.s})}let g=this.joueurs.find(d=>d.bernard);if(g){if(s.some(d=>dn(d,g)<15)){let[d,v]=Gs(this.p,1,Math.floor(Math.random()*1e9),10)[0];s.every(b=>Math.hypot(b.x-d,b.z-v)>18)&&Object.assign(g,{x:d,z:v,tx:d,tz:v})}t>this.proch.bernard&&(this.proch.bernard=t+Xi(26,46),this.diffuser({t:"cri",id:g.id,de:[+g.x.toFixed(1),+g.z.toFixed(1)]}))}if(this.c&&this.rode(e,a),r.length&&!this.humains().some(d=>!d.mort&&d!==this.traitre))return this.finir({perdu:!0})}rode(e,t){let i=this.c,r=this.s;if(i.dort>0){i.dort-=e;return}if(i.e===0&&(!i.but||Math.hypot(i.but.x-i.x,i.but.z-i.z)<1.5||r>i.t)){let a=t[Math.floor(Math.random()*t.length)],o=this.p.reperes[Math.floor(Math.random()*this.p.reperes.length)],c=a&&Math.random()<.25?{x:a.x+Xi(-26,26),z:a.z+Xi(-26,26)}:o;i.but={x:c.x,z:c.z};let l=Math.hypot(i.but.x,i.but.z);l>111&&(i.but.x*=111/l,i.but.z*=111/l),i.t=r+40}if(i.e===1&&(Math.hypot(i.but.x-i.x,i.but.z-i.z)<.7||r>i.t)&&(i.e=2,i.t=r+4),i.e===2&&(r>i.t?(i.e=0,i.but=null):i.cap+=Math.sin(r*1.7)*e*1.6),i.e<2&&i.but){let a=i.e===1?2.7:1.2,o=i.but.x-i.x,c=i.but.z-i.z,l=Math.hypot(o,c)||1,u=o/l,h=c/l;for(let m of this.p.obstacles){let x=i.x-m.x,g=i.z-m.z,d=Math.hypot(x,g)||1,v=m.r+.6;if(d<v+.5&&u*x+h*g<0){let b=i.contourne===m?i.sens:i.sens=-g*u+x*h>=0?1:-1;i.contourne=m,u=-g/d*b+x/d*.15,h=x/d*b+g/d*.15,Math.hypot(i.but.x-m.x,i.but.z-m.z)<v+.3&&(i.but.x=i.x,i.but.z=i.z)}}i.x+=u*a*e,i.z+=h*a*e;for(let m of this.p.obstacles){let x=i.x-m.x,g=i.z-m.z,d=Math.hypot(x,g)||1,v=m.r+.5;d<v&&(i.x=m.x+x/d*v,i.z=m.z+g/d*v)}let p=(Math.atan2(-u,-h)-i.cap)%6.2832;p>Math.PI&&(p-=6.2832),p<-Math.PI&&(p+=6.2832),i.cap+=p*Math.min(1,e*5)}let s=t.find(a=>dn(a,i)<1.25&&(a.grace||0)<r&&(a.silence||0)<r&&(r-(a.bruyant??-9)<.6||i.e===1&&r-(a.bt??-99)<14&&Math.hypot(a.x-a.bx,a.z-a.bz)<1.5||a.bouge===3&&dn(a,i)<.9));s&&(i.e=2,i.but=null,i.t=r+4,s.troue?this.tuer(s):(s.troue=!0,s.grace=r+12,i.dort=9,this.diffuser({t:"troue",id:s.id})))}};var q=n=>document.querySelector(n),Jn=n=>[...document.querySelectorAll(n)],jr=new URLSearchParams(location.search),wi=["#e4472f","#2e6fd0","#f0b429","#2c9a68","#9450b8","#ee7fa8"],W0={brouillard:13,puree:6,noir:6},hd=3.2,pd=6,Rt={lire(n,e){try{return localStorage.getItem("tesou_"+n)??e}catch{return e}},ecrire(n,e){try{localStorage.setItem("tesou_"+n,e)}catch{}}},vt=n=>String(n).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),br=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`,Zt=matchMedia("(pointer: coarse)").matches,js=jr.get("decor")||Rt.lire("decor",Zt?"papier":"blender"),bn=js==="papier"?td:iu;document.body.classList.toggle("tactile",Zt);document.body.dataset.decor=js;var Vt,Pt=!1,Yn="",Je="",Fn=null,Jr=new Map,st=[],We={mode:"machine",monde:"foire",vue:"brouillard",controleur:!0,variante:"aucune",voleur:!1,traitre:!1,merle:!1,aide:!1},J=null,ea={},Zs=null,Q={x:0,z:0,cap:0,tang:0,course:!1,discret:!1,bouge:!1,mort:!1,traitre:!1,porte:null,bocaux:1},ou=-9e9,N0=0,po=+Rt.lire("sens",1),X0="tesou-v3-";function q0(n){let e=jr.get("serveur"),t=e?{host:e.split(":")[0],port:+e.split(":")[1],path:"/",secure:!1}:{};return n?new eo(n,t):new eo(t)}var $0=n=>new Promise((e,t)=>{n.once("open",e),n.once("error",t)});function md(n){for(let e of Jr.values())e.open&&e.send(n)}function En(n){md(n),hu(n)}function Sn(n){Pt?J0(Je,n):Fn?.open&&Fn.send(n)}async function xM(){for(let n=0;n<4;n++){Yn=Array.from({length:4},()=>"ABCDEFGHJKLMNPRSTUVWXYZ"[Math.floor(Math.random()*23)]).join(""),Vt=q0(X0+Yn);try{Je=await $0(Vt);break}catch(e){if(Vt.destroy(),e.type!=="unavailable-id"||n===3)throw e}}Pt=!0,Y0(),Vt.on("connection",n=>{let e=()=>{if(!Jr.delete(n.peer))return;let t=st.find(i=>i.id===n.peer);if(st=st.filter(i=>i.id!==n.peer),delete ea[n.peer],J){let i=J.joueurs.find(r=>r.id===n.peer);i&&(En({t:"parti",id:n.peer}),J?.regles?.parti(i))}else t&&En({t:"avis",x:`${t.nom} est parti`});Ai()};n.vu=performance.now()+15e3,n.fin=e,n.on("data",t=>{n.vu=performance.now(),J0(n.peer,t)}),n.on("close",e),n.on("error",e),n.on("open",()=>{st.length>=pd?(n.send({t:"plein"}),setTimeout(()=>n.close(),300)):Jr.set(n.peer,n)})}),gd(Je,Ad()),Ai()}async function _M(n){Yn=n.toUpperCase(),Vt=q0(),Je=await $0(Vt),Pt=!1,Y0(),await new Promise((e,t)=>{Fn=Vt.connect(X0+Yn,{reliable:!0});let i=setTimeout(()=>t(new Error("delai")),25e3);Fn.on("open",()=>{clearTimeout(i),Fn.send({t:"salut",nom:Ad()}),e()}),Fn.on("data",hu),Fn.on("close",()=>{Fn&&(wd(),Kr("L'h\xF4te est parti, la partie s'arr\xEAte."))}),Vt.on("error",r=>{clearTimeout(i),t(r)})})}function Y0(){Vt.on("call",n=>{n.answer(),n.on("stream",e=>MM(n.peer,e)),n.on("close",()=>xd(n.peer))}),Vt.on("disconnected",()=>{Vt.destroyed||setTimeout(()=>{try{Vt.reconnect()}catch{}},1500)}),Vt.on("error",n=>console.warn("r\xE9seau",n.type))}var Ks=(n,e)=>Array.from({length:6},(t,i)=>i).find(t=>!e.some(i=>i[n]===t));function gd(n,e){st.some(t=>t.id===n)||st.push({id:n,nom:String(e).slice(0,14)||"Anonyme",c:Ks("c",st),i:Ks("i",st),pret:!1,micro:!1,tel:!1})}function Ai(){En({t:"salon",salon:st,opts:We,enJeu:J&&!J.finie?{s:(performance.now()-J.debut)/1e3,n:J.joueurs.length}:null})}function J0(n,e){let t=st.find(s=>s.id===n);if(e.t==="salut"&&(gd(n,e.nom),En({t:"avis",x:`${st.at(-1).nom} est arriv\xE9`}),Ai()),e.t==="pong"){ea[n]=Math.max(1,Math.round(performance.now()-e.n));return}if(e.t==="instr"&&t){let s=st.find(a=>a.i===e.i);s&&s!==t&&(s.i=t.i),t.i=e.i,Ai()}if(e.t==="etatJ"&&t){for(let s of["pret","micro","tel"])s in e&&(t[s]=!!e[s]);Ai()}if(!J||J.finie)return;let i=J.joueurs.find(s=>s.id===n);if(!i)return;e.t==="p"&&n!==Je&&Object.assign(i,{tx:+e.x,tz:+e.z,tcap:+e.c,bouge:e.b,parle:!!e.v});let r=J.regles;if(e.t==="agir"&&r.agir(i,!!e.d),e.t==="faux"&&r.faux(i),e.t==="ouvrir"&&r.ouvrirLeMien(i),e.t==="bocal"&&r.bocal(i,typeof e.s=="string"&&e.s.length<8e4?e.s:null),e.t==="voix"&&We.voleur&&typeof e.s=="string"&&e.s.length<6e4&&(r.voix.push({id:n,s:e.s}),r.voix.length>18&&r.voix.shift()),e.t==="mot"&&En({t:"mot",id:n,k:e.k|0,l:e.l}),e.t==="cri"){En({t:"cri",id:n});let s=performance.now();if(i.mort)return;r.cri(i,uu(lu(J)).find(o=>o.includes(i))?.length??1);let a=J.joueurs.filter(o=>o.bot&&!o.suit&&s-(o.rep||-9e9)>3e3).sort((o,c)=>Math.hypot(o.x-i.x,o.z-i.z)-Math.hypot(c.x-i.x,c.z-i.z))[0];if(a&&(a.rep=s,setTimeout(()=>J&&!a.suit&&En({t:"cri",id:a.id}),1100+Math.random()*900)),We.merle&&Math.random()<.4){let o=Math.random()*6.28,c=14+Math.random()*14;setTimeout(()=>J&&En({t:"merle",i:i.i,x:i.x+Math.cos(o)*c,z:i.z+Math.sin(o)*c}),2200+Math.random()*2500)}}}function Z0(){let n=st.map(t=>({...t}));n.length===1&&["Gis\xE8le","Momo","P\xE9pito"].forEach((t,i)=>n.push({id:"bot"+i,nom:t,c:Ks("c",n),i:Ks("i",n),bot:!0}));let e={...We};e.variante==="hasard"&&(e.variante=["aucune","oreilles","bernard","retard"][Math.floor(Math.random()*4)]),e.variante==="bernard"&&(n.length>=pd?e.variante="retard":n.splice(1+Math.floor(Math.random()*n.length),0,{id:"b"+Math.random().toString(36).slice(2,9),nom:"Bernard",c:Ks("c",n),i:Ks("i",n),bernard:!0})),st.forEach(t=>{t.pret=!1}),En({t:"go",graine:+jr.get("graine")||Math.floor(Math.random()*1e9),joueurs:n,opts:e,variante:We.variante})}var yM=0;function bM(){if(!J||J.finie)return;if(!Pt){Sn({t:"p",x:+Q.x.toFixed(2),z:+Q.z.toFixed(2),c:+Q.cap.toFixed(2),b:j0(),v:fd()});return}let n=J,e=n.regles,t=n.joueurs.filter(o=>!o.parti),i=lu(n),r=(performance.now()-n.debut)/1e3,s=n.joueurs.find(o=>o.id===Je);if(s.parle=fd(),e.tic(Math.min(.25,(performance.now()-(n.avant??performance.now()-80))/1e3)),n.avant=performance.now(),J!==n)return;let a=e.c;md({t:"etat",e:t.map(o=>[n.joueurs.indexOf(o),+o.x.toFixed(2),+o.z.toFixed(2),+o.cap.toFixed(2),o.bouge|0]),c:a&&[+a.x.toFixed(2),+a.z.toFixed(2),+a.cap.toFixed(2),a.dort>0?3:a.e]}),a&&(n.ctl.but=[a.x,a.z,a.cap,a.dort>0?3:a.e]),++yM%5===0&&(t.forEach(o=>!o.bernard&&n.traces[n.joueurs.indexOf(o)].push([+r.toFixed(1),+o.x.toFixed(1),+o.z.toFixed(1)])),a&&n.traceC.push([+r.toFixed(1),+a.x.toFixed(1),+a.z.toFixed(1)]));for(let o of i)if(o.bot&&!o.suit){let c=i.find(l=>(!l.bot||l.suit)&&Math.hypot(l.x-o.x,l.z-o.z)<hd);c?o.suit=c.id:performance.now()>(o.pro||=performance.now()+15e3+n.joueurs.indexOf(o)*16e3)&&(o.pro=performance.now()+5e4+Math.random()*15e3,o.rep=performance.now(),En({t:"cri",id:o.id}))}for(let o=0;o<i.length;o++)for(let c=o+1;c<i.length;c++){let l=i[o],u=i[c],h=Math.hypot(l.x-u.x,l.z-u.z),f=l.id+"|"+u.id;if(h<hd&&!n.contacts.has(f)){n.contacts.add(f);for(let p of[l,u])p.trouveA??=r;En({t:"contact",a:l.id,b:u.id})}if(!n.contacts.has(f)){let p=n.rates[f]||={d:1e9};h<p.d&&h<9?(p.d=h,p.s=r):h>p.d+8&&p.s!==void 0&&(n.rateListe.push({a:l.nom,b:u.nom,d:+p.d.toFixed(1),s:p.s}),n.rates[f]={d:1e9})}}We.mode!=="machine"&&i.length>1&&r>2&&uu(i).length===1&&K0({})}var lu=n=>n.joueurs.filter(e=>!e.parti&&!e.mort&&!e.bernard);function K0({perdu:n=!1}){let e=J,t=(performance.now()-e.debut)/1e3;En({t:"gagne",perdu:n,s:t,traces:e.traces,traceC:e.traceC,rates:e.rateListe.sort((i,r)=>i.d-r.d).slice(0,3),cris:e.joueurs.map(i=>i.cris||0),trouve:e.joueurs.map(i=>i.trouveA??null),rapport:e.joueurs.map(i=>i.rapport||0),morts:e.joueurs.map(i=>i.morts||0),traitre:e.regles.traitre?.id??null}),Ai()}var j0=()=>Q.bouge?Q.discret?3:Q.course?2:1:0,fd=()=>!!pn&&!ci&&(cu?.()??0)>.06;function uu(n){let e=[],t=new Set;for(let i of n){if(t.has(i))continue;let r=[i],s=[i];for(t.add(i);s.length;){let a=s.pop();for(let o of n)!t.has(o)&&Math.hypot(o.x-a.x,o.z-a.z)<hd&&(t.add(o),r.push(o),s.push(o))}e.push(r)}return e}setInterval(bM,80);setInterval(()=>{if(!Pt){Fn?.open&&Fn.send({t:"vie"});return}for(let n of[...Jr.values()])performance.now()-n.vu>12e3&&(n.close(),n.fin());Jr.size&&(md({t:"ping",n:performance.now()}),En({t:"pings",p:ea}))},2e3);addEventListener("pagehide",()=>Vt?.destroy());var SM=[null,()=>"Je ne bouge plus, viens !",()=>"J'arrive vers toi",()=>"Continue de m'appeler",()=>"Attention, il est l\xE0 !"];function Q0(){let n=Q.mort&&J.S?.objets.find(r=>r.t==="billet"&&r.de===Je),e=n?n.x:Q.x,t=n?n.z:Q.z,i=zf(J.p,e,t);return i?i.cle:Jl(J.p,e,t)?"*allee":"*herbe"}var eg=()=>Yl[J.monde].allee,tg=()=>Yl[J.monde].herbe,U0=n=>n==="*allee"?`Je suis sur ${eg()}`:n==="*herbe"?`Je suis dans ${tg()}`:`Je suis pr\xE8s ${J.p.reperes.find(e=>e.cle===n)?.le??"de quelque chose"}`,fo=null;function hu(n){if(fo&&!["go","ping","pings","salon","avis"].includes(n.t)&&!J?.regles){fo.push(n);return}if(n.t==="ping"){Fn?.send({t:"pong",n:n.n});return}if(n.t==="pings"){ea=n.p,pg();return}if(n.t==="plein"){Fn=null,wd(),Kr("Ce salon est complet (6 joueurs).");return}if(n.t==="avis"&&(J?Ei(vt(n.x)):(st.length>1||Pt)&&Kr(n.x)),n.t==="salon"&&(st=n.salon,We=n.opts,Zs=n.enJeu,!J&&!q("#fin.actif")&&ta("salon"),Cd(),rg()),n.t==="go"){fo=[n],EM(n).catch(t=>console.error(t)).finally(()=>{let t=fo;fo=null,t?.slice(1).forEach(hu)});return}if(!J)return;let e=J.joueurs.find(t=>t.id===n.id);if(n.t==="etat")for(let[t,i,r,s,a]of n.e){let o=J.joueurs[t];o&&o.id!==Je&&Object.assign(o,{tx:i,tz:r,tcap:s,bouge:a}),n.c&&J.ctl&&(J.ctl.but=n.c)}if(n.t==="cri"&&e&&(n.de||(e.cris=(e.cris||0)+1),CM(e,n.de)),wM(n,e),n.t==="mot"&&e){let t=n.k===0?e.mort?U0(n.l).replace(/^Je suis/,"Mon billet est"):U0(n.l)+(e.porte?` avec ${Jt[e.porte]??"un objet"}`:""):SM[n.k]?.();t&&(Ei(`${Yi(e)}<b>${vt(e.nom)}</b> ${vt(t)}`),e.mot=t,e.motA=performance.now(),Yr())}if(n.t==="merle"){let t=J.joueurs.find(r=>r.i===n.i);t&&t.id!==Je&&$r("cri",`<img src="${An["inst"+n.i]}" alt="">`,`${t.nom} t'appelle`);let i=new Xn(n.x,4,n.z,{ref:5,pente:.8});Hl(),i.jouer(ri[n.i].cle,{vitesse:1.16}),setTimeout(()=>i.couper(),4e3)}if(n.t==="contact"){let t=J.joueurs.find(s=>s.id===n.a),i=J.joueurs.find(s=>s.id===n.b),r=t?.id===Je?i:i.id===Je?t:null;if(!t||!i)return;for(let s of[t,i])s.corps&&(s.corps.userData.salut=2.2);r&&(r.trouve=!0,_n("retrouve",.4),Sr(`${r.nom}, te voil\xE0 !`,We.mode==="machine"?"":J.joueurs.length>2?"Restez ensemble et cherchez les autres":"")),Ei(`${Yi(t)}${Yi(i)}<b>${vt(t.nom)}</b> et <b>${vt(i.nom)}</b> se sont trouv\xE9s`),Yr()}n.t==="parti"&&e&&(e.parti=!0,Ei(`<b>${vt(e.nom)}</b> a quitt\xE9 la partie`),e.corps&&ht.remove(e.corps),e.src?.couper(),Yr()),n.t==="gagne"&&!J.banquet&&(n.perdu?gg(n):NM(n))}var pn=null,cu=null,li=null,ci=!1,F0=0,Xr=new Map,Zr=new Map;async function ng(){if(pn)pn.getTracks().forEach(n=>n.stop()),pn=cu=null,li?.couper(),li=null,Xr.forEach(n=>n.close()),Xr.clear();else try{_d("play-and-record"),pn=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}}),ci=!1;{let n=zl().createMediaStreamSource(pn);cu=Gl(n),li=If(n)}rg()}catch{Kr("Le navigateur refuse l'acc\xE8s au micro. Le jeu marche sans.")}Sn({t:"etatJ",micro:!!pn}),vd()}function ig(){if(!pn)return ng();ci=!ci,pn.getAudioTracks().forEach(n=>{n.enabled=!ci}),Sn({t:"etatJ",micro:!ci}),vd()}function vd(){for(let n of Jn(".micro"))n.setAttribute("aria-pressed",!!pn&&!ci),n.querySelector("span").textContent=pn?ci?"Micro coup\xE9":"Micro ouvert":n.id==="microJeu"?"Activer le micro":"Activer mon micro"}function rg(){for(let[n,e]of Xr)st.some(t=>t.id===n)||(e.close(),Xr.delete(n));if(pn&&Vt){for(let n of st)if(n.id!==Je&&!Xr.has(n.id)){let e=Vt.call(n.id,pn);e&&Xr.set(n.id,e)}}}function MM(n,e){xd(n);let t=new Audio;t.srcObject=e,t.muted=!0,t.play().catch(()=>{});let i=new Xn(Q.x,1.6,Q.z,{ref:2,pente:1.9,gain:1.5,rev:.5}),r=zl().createMediaStreamSource(e);r.connect(i.entree),Zr.set(n,{s:i,n:r,el:t,niv:Gl(r)})}function xd(n){let e=Zr.get(n);e&&(e.n.disconnect(),e.s.couper(),e.el.srcObject=null,Zr.delete(n))}function _d(n){try{navigator.audioSession&&(navigator.audioSession.type=n)}catch{}}var On=null,qr=new Map,sg=!1;function TM(n){let e=n==="abysse",t={manege:"poulpe",roue:"phare",fontaine:"source",lampe:"meduse",tente:"rocher",stand:"corail",arbre:"algues",caisses:"amphores",ballot:"ancre",fleurs:"etoiles"},i=o=>e?t[o]??o:o,r=(o,c,l,u,h,f=.1)=>({type:i(o),x:c,z:l,r:u,rot:h,teinte:f}),s=[{cle:"enseigne",x:0,z:-3.4,r:1.2,rot:0},{cle:i("manege"),x:-13,z:-13,r:5.2,rot:.5},{cle:i("roue"),x:12.5,z:-17,r:2.9,rot:-.35},{cle:i("fontaine"),x:1,z:22,r:2.6,rot:0}],a=[r("lampe",-6.6,-1.2,.25,2.8),r("lampe",6.6,-1.2,.25,.3),r("tente",-10.5,-4,2.75,.9,.5),r("stand",10,-3.6,1.9,-.6,.5),r("arbre",-16,-2,.5,1,.1),r("arbre",16.5,-7,.5,2,.1),r("arbre",5.8,-9.5,.5,2,.9),r("arbre",-6,-10,.5,2,.45),r("caisses",5.2,-2.9,.95,.5),r("ballot",-5.2,-3,1,.4),r("fleurs",-3.4,-2.6,.01,0),r("fleurs",3.6,-2.4,.01,2),r("lampe",2.5,-13,.25,0)];return{monde:n,reperes:s,decors:a,allees:[[s[0],s[3]],[s[0],s[1]],[s[0],s[2]]],centre:s[0],etang:{x:0,z:99,r:1},obstacles:[]}}async function yd(){if(J||!sg)return;let n=We.monde;On?.monde0!==n&&(bn.charger&&await bn.charger(n),!(J||We.monde!==n)&&(ag(),On=bn.construire(TM(n),{cloture:!1}),On.monde0=n,ht.add(On.monde),Ce.uVue.value=27,document.body.classList.remove("noir"),document.body.dataset.monde=n,bd(),fu()))}function ag(){On&&(ht.remove(On.monde),On.liberer(),On=null,qr.forEach(n=>ht.remove(n)),qr.clear(),ct.clearViewOffset())}function bd(){if(!On)return;let n=q("#salon.actif")?st:[];for(let[e,t]of qr)n.some(i=>i.id===e&&i.c===t.c)||(ht.remove(t),qr.delete(e));n.forEach((e,t)=>{let i=qr.get(e.id);i||(i=bn.bonhomme(wi[e.c],e.nom,e.i,We.monde==="abysse"),i.c=e.c,i.userData.salut=1.6,i.userData.etiq.scale.multiplyScalar(.8),i.userData.etiq.position.y=2.72,qr.set(e.id,i),ht.add(i)),i.i!==void 0&&i.i!==e.i&&(i.userData.cri=.9),i.i=e.i,i.userData.instrument(e.i),e.pret&&!i.pret&&(i.userData.salut=1.6),i.pret=e.pret;let r=n.length;i.position.set((t-(r-1)/2)*1.5,0,-.6+Math.abs(t-(r-1)/2)*.12),i.rotation.y=Math.PI+(t-(r-1)/2)*.1})}function fu(){if(!On)return;let n=innerWidth,e=innerHeight,t=q("#salon.actif"),i=q(t?"#salon .panneau":"#accueil .billet").getBoundingClientRect(),s=!t&&i.right<n*.62?{x:i.right,y:0,w:n-i.right,h:e}:{x:0,y:t?64:0,w:n,h:Math.max(140,i.top-(t?64:0))},a=Math.max(3,st.length),o=t?{w:Math.max(a*1.55+.6,5),h:3.3,y:1.45,z:-.6}:{w:9.4,h:6.2,y:3.3,z:-3.4},c=Math.tan(ct.fov*Math.PI/360),l=Math.max(o.h/(2*c*s.h/e),o.w/(2*c*(n/e)*s.w/n));ct.position.set(0,t?1.7:2.1,o.z+l),ct.rotation.set(Math.atan2(o.y-ct.position.y,l),0,0),ct.setViewOffset(n,e,n/2-(s.x+s.w/2),e/2-(s.y+s.h/2),n,e),On.base={x:0,y:ct.position.y}}var Ci=null;async function EM(n){q("#regles").open&&q("#regles").close();let e=n.opts.monde;bn.charger&&await bn.charger(e),Sd(),ag(),We={...n.opts,variante:n.variante};let t=f0(n.graine,e),i=Gs(t,n.joueurs.length),r=bn.construire(t);ht.add(r.monde),Pf(e),document.body.dataset.monde=e;let s=n.joueurs.map((o,c)=>({...o,x:i[c][0],z:i[c][1],tx:i[c][0],tz:i[c][1],cap:0,tcap:0,bouge:0,bocaux:1}));J={p:t,w:r,joueurs:s,monde:e,variante:n.opts.variante,debut:performance.now(),contacts:new Set,traces:s.map(()=>[]),traceC:[],rates:{},rateListe:[],fonds:[],S:null,objets:new Map,bulles:[],trav:[0,0,0,0],ctl:null,oreilles:null,effet:null,petits:new Set};for(let o of s)o.id!==Je&&(o.bernard||(o.corps=bn.bonhomme(wi[o.c],o.nom,o.i,e==="abysse"),ht.add(o.corps),o.pieds=new Xn(o.x,.1,o.z,{ref:1.2,pente:2,gain:.45,rev:.3})),o.src=new Xn(o.x,1.4,o.z,{ref:5,pente:.8}));let a=s.find(o=>o.id===Je);Object.assign(Q,{x:a.x,z:a.z,cap:mr(n.graine+s.indexOf(a))()*6.28,tang:0,mort:!1,traitre:!1,discret:!1,porte:null,bocaux:1});for(let o of t.reperes)if(o.son){let c=new Xn(o.x,o.y,o.z,{ref:3,pente:.9,gain:o.son.gain,portee:o.son.portee});o.son.boucle?c.jouer(o.cle,{boucle:!0}):c.proch=4+Math.random()*o.son.toutes[0],J.fonds.push({s:c,o})}if(We.controleur){let o=J.ctl={g:bn.controleur(e),but:null,x:999,z:999,cap:0,pas:0,s:new Xn(999,1.5,999,{ref:3.5,pente:1.3,rev:.7})};o.g.visible=!1,ht.add(o.g)}Ci=bn.main(wi[a.c],a.i),ct.add(Ci),ct.clearViewOffset(),Ce.uVue.value=W0[We.vue],document.body.classList.toggle("noir",We.vue==="noir"),document.body.classList.remove("fantome","traitre","discret"),q("#maVignette").src=An["inst"+a.i],mo=!1,ta("jeu"),q("#journal").innerHTML="",q("#effet").hidden=!0,q("#clic").hidden=Zt,q("#machine").hidden=We.mode!=="machine",ou=-9e9,Pt&&(J.regles=new au({p:t,joueurs:s,opts:{...We,variante:n.opts.variante},diffuser:En,prive:(o,c)=>o===Je?hu(c):Jr.get(o)?.send(c),finir:K0})),J.orch=Lf();for(let o of s)o.bernard||(o.mus=J.orch.partie(o.i,o.id===Je?null:o.src));zM(),Sr(We.mode==="machine"?"R\xE9parez la machine":"Retrouvez-vous tous",We.mode==="machine"?"Il lui manque des pi\xE8ces, perdues dans la brume":"Appelle, \xE9coute la r\xE9ponse, marche vers le son"),We.controleur&&setTimeout(()=>J?.w===r&&!Q.mort&&Sr("Le Contr\xF4leur est r\xE9veill\xE9","Il est aveugle et marche vers le bruit. S'il approche, ne bouge plus."),59e3),document.body.classList.remove("troue")}function Sd(){J&&(ht.remove(J.w.monde),J.w.liberer(),Ci&&ct.remove(Ci),Ci=null,io(+Rt.lire("amb4",0)),J.joueurs.forEach(n=>{n.corps&&ht.remove(n.corps),n.parti||n.src?.couper(),n.pieds?.couper()}),J.fonds.forEach(n=>n.s.couper()),J.objets.forEach(n=>ht.remove(n)),J.bulles.forEach(n=>n&&ht.remove(n)),J.ctl&&(ht.remove(J.ctl.g),J.ctl.s.couper()),J.petits.forEach(n=>n.couper()),J.orch?.couper(),J.banquet&&(ht.remove(J.banquet.table),J.banquet.chaise&&ht.remove(J.banquet.chaise)),document.body.classList.remove("fantome","traitre","discret"),J=null)}var AM=n=>n<8?"tout pr\xE8s":n<20?"proche":n<40?"assez loin":"loin";function $n(n,e,t,i={},r=1.2){let s=J,a=new Xn(e,r,t,{ref:4,pente:.9,...i});s.petits.add(a);let o=a.jouer(n,{v:i.v??1,vitesse:i.vitesse??1});setTimeout(()=>{s.petits.delete(a)&&a.couper()},o.buffer.duration/(i.vitesse??1)*1e3+600)}function CM(n,e){let t=J,i=e?e[0]:n.x,r=e?e[1]:n.z;t.variante==="retard"&&n.id!==Je?setTimeout(()=>J===t&&O0(n,i,r,!0),8e3):O0(n,i,r,!!e)}function O0(n,e,t,i){let r=ri[n.i].cle,s=og(),a=Math.hypot(e-s.x,t-s.z),o=n.id===Je;if(n.mort&&!o&&!Q.mort&&a>12)return;Hl(),n.criA=performance.now(),n.mot=null;let c=n.mort?.3:1;o?_n(r,.28*c):(i?$n(r,e,t,{ref:5,pente:.8,v:c}):n.src.jouer(r,{v:c}),n.corps&&!i&&(n.corps.userData.cri=1),n.criD=AM(a)),o||$r("cri",`<img src="${An["inst"+n.i]}" alt="">`,`${n.nom} t'appelle`);let l=q(`[data-ami="${CSS.escape(n.id)}"]`);l&&(l.classList.remove("crie"),l.offsetWidth,l.classList.add("crie")),Yr()}function du(){if(!J||J.banquet||performance.now()-ou<1500)return;ou=performance.now(),Sn({t:"cri"});let n=q("#cri");n.classList.remove("charge"),n.offsetWidth,n.classList.add("charge")}function og(){let n=J.oreilles;if(n){if(performance.now()<n.fin){let e=J.joueurs.find(t=>t.id===n.id);if(e&&!e.parti)return e}J.oreilles=null}return Q}function Wr(n,e,t){J.effet={titre:n,texte:e,fin:performance.now()+t*1e3},cg()}function cg(){let n=J?.effet,e=n?Math.ceil((n.fin-performance.now())/1e3):0;q("#effet").hidden=e<=0,e>0&&(q("#effet").innerHTML=`<b>${vt(n.titre)}</b><span>${vt(n.texte)}</span><i>${e}</i>`)}var B0=n=>n.id===Je?"Tu as":`<b>${vt(n.nom)}</b> a`;function wM(n,e){let t=J,i=n.id===Je,r=t.p.etabli;if(n.t==="objets"&&RM(n.S),n.t==="travail"&&(t.trav=n.v),n.t==="role"&&(Q.traitre=!0,document.body.classList.add("traitre"),setTimeout(()=>J===t&&Sr("Tu es le tra\xEEtre","Le Contr\xF4leur te laisse tranquille. Fais composter tous les autres."),4200)),n.t==="geste"&&e&&(n.g==="prendre"?i?_n("prendre",.3):$n("prendre",e.x,e.z,{v:.7}):n.g==="inserer"?($n("installe",0,0,{ref:8}),Ei(`${Yi(e)}<span>${B0(e)} install\xE9 ${vt(Jt[n.o])}</span>`)):($n(n.g==="assemble"?"ranime":"poser",r.x,r.z,{ref:5}),Ei(`${Yi(e)}<span>${B0(e)} ${n.g==="assemble"?"assembl\xE9":"rapport\xE9"} ${vt(Jt[n.o])}</span>`))),n.t==="coup"&&$r("coup",`<img src="${An.m_rouage}" alt="">`,n.m?"La machine d\xE9marre":"On assemble \xE0 l'\xE9tabli"),n.t==="coup"&&(n.m?$n("manivelle",0,0,{ref:8}):$n("marteau",r.x,r.z,{ref:6})),n.t==="troue"&&e&&(t.ctl&&(t.ctl.g.userData.frappe=.35),e.troue=!0,i&&(document.body.classList.add("troue"),_n("pince",.8),Sr("Attention !","Le Contr\xF4leur a trou\xE9 ton billet. La prochaine fois, tu meurs. \xC9loigne-toi.")),Ei(`${Yi(e)}<span>${i?"Ton billet est trou\xE9":`Le billet de <b>${vt(e.nom)}</b> est trou\xE9`}</span>`)),n.t==="mort"&&e&&(e.mort=!0,e.porte=null,e.bocaux??=1,t.ctl&&(t.ctl.g.userData.frappe=.35),i?(Q.mort=!0,Q.discret=!1,document.body.classList.add("fantome"),_n("tampon",.8),Sr("Tu es mort",t.joueurs.filter(s=>!s.bot&&!s.bernard).length>1?"Tu es un fant\xF4me : tu vois plus loin, il t'ignore. Un ami doit porter ton billet \xE0 l'\xE9tabli.":"")):($n("tampon",e.x,e.z,{ref:9}),e.corps?.userData.fantome(!0),Sr(`${e.nom} est mort`,"Son billet est rest\xE9 par terre. Rapporte-le \xE0 l'\xE9tabli.")),Ei(`${Yi(e)}<span>${i?"Tu es mort":`<b>${vt(e.nom)}</b> est mort`}</span>`),Yr()),n.t==="ranime"&&e&&(e.mort=!1,i?(Q.mort=!1,Q.x=r.x*.8,Q.z=r.z*.8,document.body.classList.remove("fantome","troue")):(Object.assign(e,{x:r.x*.8,z:r.z*.8,tx:r.x*.8,tz:r.z*.8}),e.corps?.userData.fantome(!1)),$n("ranime",r.x,r.z,{ref:8}),Sr(i?"Tu es revenu":`${e.nom} est de retour`,i?"Ton billet est encore valable":""),Yr()),n.t==="bulle"&&e&&(e.bocaux=n.b,$n("bulle",e.x,e.z,{v:.8}),i)){Q.bocaux=n.b;let s=t.joueurs.find(a=>a.id===n.a);n.e==="oreilles"&&s&&(t.oreilles={id:s.id,fin:performance.now()+2e4},_n("oreilles",.3),Wr("Oreilles \xE9chang\xE9es",`Tu entends depuis les oreilles de ${s.nom}`,20)),n.e==="bocal"&&Wr("Un bocal de plus","Enferme un son dedans, il sortira plus tard",5),n.e==="silence"&&Wr("Silence","Le Contr\xF4leur ne t'entend plus",15),n.e==="eclaircie"&&(t.clair=performance.now()+8e3,Wr("\xC9claircie","Regarde vite autour de toi",8))}if(n.t==="oreilles"){let s=t.joueurs.find(a=>a.id===n.a[Je]);s&&(t.oreilles={id:s.id,fin:performance.now()+2e4},_n("oreilles",.3),Wr("Oreilles \xE9chang\xE9es",`Tu entends depuis les oreilles de ${s.nom}`,20))}if(n.t==="ouvre"){$r("bocal",`<img src="${An.bocal}" alt="">`,"Un bocal s'ouvre"),$n("bocalOuvre",n.x,n.z);let s=n.son&&Wl(n.son);setTimeout(()=>J===t&&$n(s||ri[n.a].cle,n.x,n.z,{ref:6,pente:.8,v:1.1}),260)}if(n.t==="echo"){$r("echo","","Une voix vol\xE9e dans le brouillard");let s=Wl(n.s);s&&$n(s,n.x,n.z,{ref:4,pente:.9,vitesse:.94})}}function RM(n){let e=J;e.S=n;let t=new Set,i=e.joueurs.find(s=>s.id===Je),r=(s,a,o,c,l)=>{t.add(s);let u=e.objets.get(s);return u||(u=l?l():bn.objet(a),e.objets.set(s,u),ht.add(u)),u.position.set(o,u.userData.y0??0,c),u};for(let s of e.joueurs){let a=n.objets.find(o=>o.q===s.id);s.porte=a?.t??null,s.corps?.userData.porter(s.porte)}Q.porte!==i.porte&&(Q.porte=i.porte,Ci?.userData.tenir(Q.porte??"inst"+i.i));for(let s of n.objets)s.q||(r("o"+s.i,s.t,s.x,s.z).userData.t=s.t);for(let s of n.bocaux)r("b"+s.i,"bocal",s.x,s.z);n.etabli.forEach((s,a)=>{let o=e.p.etabli.rot,c=-.35+a*.5-.1,l=r("e"+s,s,e.p.etabli.x+Math.cos(o)*c+Math.sin(o)*.15,e.p.etabli.z-Math.sin(o)*c+Math.cos(o)*.15);l.userData.pose=!0,l.userData.y0=1.03,l.position.y=1.03});for(let[s,a]of e.objets)t.has(s)||(ht.remove(a),e.objets.delete(s));n.faits.forEach((s,a)=>e.w.machine?.poser(a,s)),n.bulles.forEach((s,a)=>{let o=e.bulles[a];s?o||(e.bulles[a]=bn.bulle(),e.bulles[a].position.set(s[0],0,s[1]),ht.add(e.bulles[a])):(o&&ht.remove(o),e.bulles[a]=null)}),PM()}function PM(){let n=J?.S;if(!n||We.mode!=="machine")return;let e=i=>n.etabli.includes(i)?"la":n.objets.some(r=>r.t===i&&r.q)?"main":"",t=n.besoin.map(i=>{let r=n.faits.includes(i),s=n.objets.some(a=>a.t===i);return`<div class="${r?"fait":s?"pret":""}" title="${vt(Jt[i])}">${r||s?`<img src="${An[i]}" alt="${vt(Jt[i])}">`:qi[i].map(a=>`<img class="${e(a)}" src="${An[a]}" alt="${vt(Jt[a])}">`).join("<i>+</i>")}</div>`}).join("");q("#machine").innerHTML!==t&&(q("#machine").innerHTML=t)}var IM=["Trouver","Assembler","Installer","D\xE9marrer"];function LM(){let n=J,e=n.S,t=n.p;if(Q.mort)return{t:"Tu es un fant\xF4me",s:`Un ami doit porter ton billet \xE0 l'\xE9tabli pour te ranimer. ${Zt?"Bouton Message":"Touche 1"} : lui dire o\xF9 il est.`,k:-1};if(We.mode!=="machine"||!e)return{t:"Retrouvez-vous tous",s:Zt?"Appelle, \xE9coute qui r\xE9pond, marche vers le son.":"Espace pour appeler. \xC9coute qui r\xE9pond, marche vers le son.",k:-1};if(Q.traitre)return{t:"Fais tuer les autres",s:"Attire le Contr\xF4leur vers eux. S'ils d\xE9marrent la machine, tu perds.",k:-1};let i=Q.porte,r=Zt?"le bouton":"E",s=Js(e.etabli);if(i==="billet")return{t:"Porte le billet \xE0 l'\xE9tabli",s:`Puis maintiens ${r} : ton ami revient \xE0 la vie.`,k:-1,v:t.etabli};if(i?.[0]==="m")return{t:`Porte ${Jt[i]} \xE0 la machine`,s:`Elle est au centre. Appuie sur ${r} pour l'installer.`,k:2,v:t.centre};if(i)return{t:`Porte ${Jt[i]} \xE0 l'\xE9tabli`,s:"C'est l\xE0 qu'on assemble les pi\xE8ces, deux par deux.",k:1,v:t.etabli};if(e.faits.length===e.besoin.length)return{t:"Tous \xE0 la machine !",s:`Maintenez ${r} en m\xEAme temps pour la d\xE9marrer.${n.joueurs.some(c=>c.bot)?" Il te faut au moins un ami avec toi : appelle.":""}`,k:3,v:t.centre};if(s)return{t:`Assemble ${Jt[s]}`,s:`Les deux pi\xE8ces sont sur l'\xE9tabli. Maintiens ${r}.`,k:1,v:t.etabli};let a=e.objets.filter(c=>!c.q&&c.t!=="billet").map(c=>({x:c,d:Math.hypot(c.x-Q.x,c.z-Q.z)})).sort((c,l)=>c.d-l.d)[0];if(!a)return{t:"Aide tes amis",s:"Ils portent les derni\xE8res pi\xE8ces. Retrouve-les \xE0 l'\xE9tabli.",k:0,v:t.etabli};if(a.x.t[0]==="m")return{t:`Ramasse ${Jt[a.x.t]}`,s:"Il faut l'installer sur la machine.",k:2,v:a.x};let o=zf(t,a.x.x,a.x.z);return{t:"Trouve une pi\xE8ce de la machine",s:`La plus proche : ${Jt[a.x.t]}${o?`, pr\xE8s ${o.le}`:""}.`,k:0,c:a.d<15?["Br\xFBlant",3]:a.d<32?["Chaud",2]:a.d<60?["Ti\xE8de",1]:["Froid",0]}}function DM(){let n=LM(),e=(r,s)=>{let a=q(r);a.textContent!==s&&(a.textContent=s)};e("#titre",n.t),e("#sous",n.s),q("#temp").hidden=!n.c,n.c&&(e("#temp",n.c[0]),q("#temp").dataset.n=n.c[1]);let t=q("#etapes");t.hidden=n.k<0,n.k>=0&&t.dataset.k!==String(n.k)&&(t.dataset.k=n.k,t.innerHTML=IM.map((r,s)=>`<li class="${s===n.k?"ici":""}">${s+1}. ${r}</li>`).join(""));let i=q("#fleche");if(i.hidden=!n.v,n.v){let r=n.v.x-Q.x,s=n.v.z-Q.z,a=Math.cos(Q.cap),o=Math.sin(Q.cap);i.querySelector("svg").style.transform=`rotate(${Math.atan2(r*a-s*o,-(r*o+s*a))}rad)`,e("#fleche b",`${Math.max(0,Math.round(Math.hypot(r,s)-(n.v.r||0)))} m`)}}var rd=new Map;function $r(n,e,t,i){let r=q("#sons"),s=rd.get(n);s||(s={li:document.createElement("li")},rd.set(n,s),r.append(s.li));let a=`${e}<span>${vt(t)}</span>`;s.h!==a&&(s.h=a,s.li.innerHTML=a),s.li.classList.toggle("rouge",!!i),clearTimeout(s.m),s.m=setTimeout(()=>{s.li.remove(),rd.delete(n)},3200)}function lg(){let n=J;if(!n.orch)return;let e=lu(n),t=n.banquet?[e]:uu(e),i=n.joueurs.find(o=>o.id===Je),r=t.find(o=>o.includes(i)),s=e.length>1&&t.length===1;for(let o of n.joueurs){if(!o.mus)continue;let c=t.find(l=>l.includes(o))?.length??0;o.mus.regler(n.banquet?o.bernard||o.parti?0:1:c>1?1:0)}n.orch.tambour(n.banquet||(r?.length??0)>=Math.min(3,e.length)&&r?.length>1?1:0);let a=r?.length??0;a!==n.nOrch&&(a>1&&a>(n.nOrch??0)&&!n.banquet&&$r("orch",r.map(o=>`<img src="${An["inst"+o.i]}" alt="">`).join(""),s?"L'orchestre est au complet":`Vous jouez \xE0 ${a}`),n.nOrch=a)}function NM(n){let e=J,t=e.p,i=t.centre.rot,r={x:Math.sin(i),z:Math.cos(i)},s={x:r.z,z:-r.x},a=e.joueurs.filter(u=>!u.parti),o=a.length,c=(u,h)=>[r.x*u+s.x*h,r.z*u+s.z*h];e.finie=!0,e.banquet={t0:performance.now(),a:i,pos:c,n:o,m:n},Q.mort=!1,document.body.classList.remove("fantome","noir","discret","troue"),q("#danger").style.opacity=0,e.w.machine.marche=!0,e.w.machine.p=1,ct.remove(Ci),e.objets.forEach(u=>ht.remove(u)),e.bulles.forEach(u=>u&&ht.remove(u));let l=e.banquet.table=bn.banquet();if(l.position.set(...(u=>[u[0],0,u[1]])(c(8,0))),l.rotation.y=i,ht.add(l),a.forEach((u,h)=>{let[f,p]=c(6.75,(h-(o-1)/2)*1.42);if(!u.corps){if(u.bernard){let x=bn.chaise(u.nom,wi[u.c]);x.position.set(f,0,p),x.rotation.y=i,ht.add(x),e.banquet.chaise=x;return}u.corps=bn.bonhomme(wi[u.c],u.nom,u.i,e.monde==="abysse"),ht.add(u.corps)}let m=u.corps.userData;m.fantome(!!u.mort),m.porter(null),u.corps.visible=!0,u.corps.position.set(f,0,p),u.corps.rotation.y=i+Math.PI,m.etiq.material.opacity=1,m.salut=2.5}),e.ctl){let[u,h]=c(4.6,(o/2+.4)*1.42+.9);e.ctl.g.position.set(u,0,h),e.ctl.g.rotation.y=i+Math.PI-.5,e.ctl.g.visible=!0}lg(),q("#titreB").textContent=We.mode==="machine"?"La machine tourne. \xC0 table !":"Tous r\xE9unis. \xC0 table !",q("#sousB").textContent=e.joueurs.some(u=>u.bernard)?`Vous \xE9tiez ${o-1}. La chaise de Bernard est vide.`:`En ${br(n.s)}`,ta("banquet")}function UM(n,e){let t=J,i=t.banquet,r=(n-i.t0)/1e3,s=(n-t.debut)/1e3,a=Math.tan(ct.fov*Math.PI/360),o=innerWidth/innerHeight,c=Math.max(3.6,i.n*.71+1.9),l=Math.max(c/(a*o),5.2)+Math.max(0,5-r)*.9,u=Math.sin(r*.18)*.9,[h,f]=i.pos(8+l,u);Ce.uVue.value+=(Math.max(26,l*2.2)-Ce.uVue.value)*(1-Math.exp(-e*1.2)),ct.position.set(h,2.3+l*.07,f),ct.rotation.set(-.02-.07+(o<.8?.03:.05),i.a+Math.atan2(u,l)*.9,0),ct.updateMatrixWorld(),t.joueurs.forEach((p,m)=>{if(!p.corps||p.parti)return;let x=p.corps.userData;(r/.9+m*.37)%4<1.6&&(x.cri=Math.max(x.cri,.3)),p.corps.updateMatrixWorld(),x.animer(e,s,0,ct),p.corps.position.y=.42+Math.abs(Math.sin(r*Math.PI/.9+m))*.09}),i.table.updateMatrixWorld(),i.table.userData.animer?.(s),i.chaise?.updateMatrixWorld(),i.chaise?.userData.animer?.(s),t.ctl&&(t.ctl.g.updateMatrixWorld(),t.ctl.g.userData.animer(e,s,0,ct),t.ctl.g.rotation.z=Math.sin(r*Math.PI/.9)*.05),t.w.animer(s,h,f),uo()}var mo=!1,sd=0;function go(n){!J||n===mo||(mo=n,Sn({t:"agir",d:n}))}function Md(){if(!J||J.banquet||Q.mort||sd)return;if(J.S?.bocaux.some(t=>t.q===Je))return Sn({t:"ouvrir"});if(Q.bocaux<1)return Wr("Plus de bocal","Marche dans une bulle pour en trouver",4);let n=J,e=t=>{Q.bocaux--,_n("bocalPose",.4),Sn({t:"bocal",s:t}),Ei("<span>Ton bocal est pos\xE9. Rappuie pour l'ouvrir \xE0 distance.</span>")};if(!li||ci)return _n(ri[n.joueurs.find(t=>t.id===Je).i].cle,.12),e(null);sd=1,Wr("Parle dans le bocal","Ta voix restera dedans",3),setTimeout(()=>{sd=0,J===n&&!Q.mort&&li&&e(li.prendre(3))},3e3)}function FM(n){if(!We.voleur||!li||ci||n-F0<400)return;F0=n;let e=J;fd()&&(e.parole=(e.parole||0)+1),e.parole>=3&&n>(e.vole||0)&&(e.parole=0,e.vole=n+2e4,setTimeout(()=>J===e&&li&&Sn({t:"voix",s:li.prendre(2.5)}),700))}function OM(){let n=J.joueurs.find(a=>a.id===Je),e=id(J.p,J.S,{...n,x:Q.x,z:Q.z,mort:Q.mort},We.mode),t=q("#agir"),i=J.trav;if(t.hidden=!e,!e)return;let r=e.a==="demarrer"?i[1]:e.tenir?i[0]:0,s=e.a==="demarrer"&&i[2]<i[3]&&mo?`Il manque du monde \xE0 la manivelle : ${i[2]} sur ${i[3]}`:e.x;t.dataset.x!==s&&(t.dataset.x=s,t.querySelector("span").textContent=s,t.querySelector("kbd").textContent=e.tenir?"Maintiens E":"E",t.classList.toggle("faible",!!e.faible)),t.style.setProperty("--p",`${r*100}%`)}function Td(n){!J||performance.now()-N0<1200||(N0=performance.now(),Sn({t:"mot",k:n,l:n===0?Q0():void 0}),q("#mots").classList.remove("ouvert"))}var pu=new Set,mn=null,$i=null;addEventListener("keydown",n=>{if(n.target.matches("input,select")||(pu.add(n.code),!J)||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.repeat))return;n.code==="Space"&&du(),n.code==="KeyE"&&go(!0),n.code==="KeyB"&&Md(),(n.key==="n"||n.key==="N")&&_g(),n.code==="KeyC"&&(Q.discret=!Q.discret),n.code==="KeyF"&&Q.traitre&&Sn({t:"faux"}),(n.code==="KeyM"||n.key==="m")&&ig();let e=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(n.code);e>=0&&Td(e)});addEventListener("keyup",n=>{pu.delete(n.code),n.code==="KeyE"&&go(!1)});addEventListener("blur",()=>{pu.clear(),go(!1)});for(let[n,e]of[["pointerdown",!0],["pointerup",!1],["pointercancel",!1],["pointerleave",!1]])q("#agir").addEventListener(n,()=>go(e));q("#agir").addEventListener("contextmenu",n=>n.preventDefault());q("#bocal").onclick=Md;q("#faux").onclick=()=>Sn({t:"faux"});var Qs=q("#vue"),Ed=n=>n.target.closest("button,input,label,select,details,dialog,#clic a");q("#jeu").addEventListener("mousedown",n=>{if(!(!J||Zt||Ed(n)))if(document.pointerLockElement!==Qs)try{Qs.requestPointerLock()?.catch?.(()=>{})}catch{}else du()});document.addEventListener("pointerlockchange",()=>{q("#clic").hidden=Zt||document.pointerLockElement===Qs});document.addEventListener("mousemove",n=>{document.pointerLockElement===Qs&&ug(n.movementX*.0022,n.movementY*.0022)});function ug(n,e){Q.cap-=n*po,Q.tang=Math.max(-.9,Math.min(1.1,Q.tang-e*po))}q("#jeu").addEventListener("touchstart",n=>{if(!Ed(n)){for(let e of n.changedTouches)if(e.clientX<innerWidth/2&&!mn){mn={id:e.identifier,x0:e.clientX,y0:e.clientY,x:0,y:0};let t=q("#manche");t.style.left=e.clientX+"px",t.style.top=e.clientY+"px",t.classList.add("la")}else $i||($i={id:e.identifier,x:e.clientX,y:e.clientY});n.preventDefault()}},{passive:!1});q("#jeu").addEventListener("touchmove",n=>{for(let e of n.changedTouches){if(mn?.id===e.identifier){let t=e.clientX-mn.x0,i=e.clientY-mn.y0,r=Math.hypot(t,i),s=Math.min(1,56/(r||1));mn.x=t*s/56,mn.y=i*s/56,mn.fond=r>74,q("#manche i").style.transform=`translate(${t*s}px,${i*s}px)`}$i?.id===e.identifier&&(ug((e.clientX-$i.x)*.0062,(e.clientY-$i.y)*.004),$i.x=e.clientX,$i.y=e.clientY)}Ed(n)||n.preventDefault()},{passive:!1});for(let n of["touchend","touchcancel"])q("#jeu").addEventListener(n,e=>{for(let t of e.changedTouches)mn?.id===t.identifier&&(mn=null,q("#manche").classList.remove("la"),q("#manche i").style.transform=""),$i?.id===t.identifier&&($i=null)});q("#cri").onclick=du;q("#ouvrirMots").onclick=()=>q("#mots").classList.toggle("ouvert");Jn("[data-mot]").forEach(n=>{n.onclick=()=>Td(+n.dataset.mot)});q("#pause").onclick=()=>{q("#clic").hidden=!q("#clic").hidden};q("#reprendre").onclick=()=>{if(Zt)q("#clic").hidden=!0;else try{Qs.requestPointerLock()?.catch?.(()=>{q("#clic").hidden=!0})}catch{q("#clic").hidden=!0}};var ad=1.65,od=performance.now(),cd=0,z0=0,k0=0,ld=0,ud=0;function BM(n){let e=(...h)=>h.some(f=>pu.has(f))?1:0,t=e("KeyD")-e("KeyA"),i=e("KeyS","ArrowDown")-e("KeyW","ArrowUp");Q.cap+=(e("ArrowLeft")-e("ArrowRight"))*2*n,mn&&(t=mn.x,i=mn.y);let r=Math.hypot(t,i);if(Q.bouge=r>.15&&!mo,Q.course=!!e("ShiftLeft","ShiftRight")||!!mn?.fond,Q.course&&Q.bouge&&(Q.discret=!1),mn?Q.discret=r<.6:Zt&&(Q.discret=!1),!Q.bouge)return;let s=J.p.etang,a=Math.hypot(Q.x-s.x,Q.z-s.z)<s.r,o=(Q.mort?Q.course?8:5.5:Q.course?Q.porte?5.4:6.6:Q.discret?1.9:4)*(a&&!Q.mort?.55:1)*(mn&&Q.discret?1:Math.min(1,r))/r,c=Math.sin(Q.cap),l=Math.cos(Q.cap);Q.x+=(t*l+i*c)*o*n,Q.z+=(-t*c+i*l)*o*n;for(let h of J.p.obstacles){let f=Q.x-h.x,p=Q.z-h.z,m=Math.hypot(f,p),x=h.r+.4;m<x&&m>0&&(Q.x=h.x+f/m*x,Q.z=h.z+p/m*x)}let u=Math.hypot(Q.x,Q.z);u>115-.6&&(Q.x*=(115-.6)/u,Q.z*=(115-.6)/u),cd+=o*r*n,cd>1.8&&!Q.mort&&(cd=0,Q.course&&_n(Os(hg(Q.x,Q.z)),.022,!1,.9+Math.random()*.2))}function hg(n,e){let t=J.p.etang;return Math.hypot(n-t.x,e-t.z)<t.r?"eau":J.monde==="abysse"?"sable":Jl(J.p,n,e)?"gravier":"herbe"}function fg(n){if(requestAnimationFrame(fg),n-od<(J?15:31))return;let e=n-od,t=Math.min(.1,e/1e3);if(od=n,!J){if(On&&!q("#fin.actif")){let u=n/1e3;ct.position.x=Math.sin(u*.25)*.35,On.animer(u,0,0),qr.forEach(h=>{h.updateMatrixWorld(),h.userData.animer(t,u,0,ct)}),uo()}return}if(js!=="papier"&&_r==="beau"&&!document.hidden&&!jr.has("test")&&(ud++,e>36&&ld++,ud>240&&(ld>150&&(nu("leger"),Rt.ecrire("qualite","leger"),Ei("Image all\xE9g\xE9e pour rester fluide")),ud=ld=0)),J.banquet){UM(n,t);return}BM(t);let i=(n-J.debut)/1e3,r=J,s=r.joueurs.find(u=>u.id===Je);Object.assign(s,{x:Q.x,z:Q.z,cap:Q.cap,bouge:j0(),mort:Q.mort});let a=og(),o=W0[We.vue]*(Q.mort?2:n<(r.clair||0)?2.2:1)*(Q.traitre?1.25:1);Ce.uVue.value+=(o-Ce.uVue.value)*(1-Math.exp(-t*2.5)),r.joueurs.forEach((u,h)=>{if(u.id===Je||u.parti)return;if(u.bernard){u.x=u.tx,u.z=u.tz,u.src.placer(u.x,u.z);return}if(Pt&&u.bot&&u.suit){let d=r.joueurs.find(y=>y.id===u.suit),v=Math.hypot(d.x-u.x,d.z-u.z),b=1.6+h%3*.3;if(u.bouge=v>b+.2?2:0,u.bouge){let y=Math.min(1,t*5.8/v);u.tx=u.x+(d.x-u.x)*y,u.tz=u.z+(d.z-u.z)*y,u.x=u.tx,u.z=u.tz}u.tcap=Math.atan2(-(d.x-u.x),-(d.z-u.z))}let f=1-Math.exp(-t*12);u.x+=(u.tx-u.x)*f,u.z+=(u.tz-u.z)*f;let p=(u.tcap-u.cap)%6.2832;p>Math.PI&&(p-=6.2832),p<-Math.PI&&(p+=6.2832),u.cap+=p*f;let m=u.corps.userData,x=Math.hypot(u.x-Q.x,u.z-Q.z),g=Math.hypot(u.x-a.x,u.z-a.z);u.corps.position.set(u.x,0,u.z),u.corps.rotation.y=u.cap,u.corps.visible=x<Ce.uVue.value&&x>.75,m.etiq.material.opacity=Math.max(0,Math.min(1,(Ce.uVue.value*.7-x)/2)),u.corps.visible&&(u.corps.updateMatrixWorld(),m.animer(t,i,u.bouge,ct)),u.bouge&&(u.foulee=(u.foulee||0)+t*(u.bouge===2?3.1:1.95),u.foulee>1&&(u.foulee=0,g<6&&u.bouge<3&&!u.mort&&u.pieds.jouer(Os(hg(u.x,u.z)),{v:u.bouge===2?.5:.28,vitesse:.94+Math.random()*.12}))),Math.abs(u.x-u.src.x)+Math.abs(u.z-u.src.z)>.01&&(u.src.placer(u.x,u.z),u.pieds.placer(u.x,u.z)),Zr.get(u.id)?.s.placer(u.x,u.z)});for(let u of r.fonds)if(u.s.proch&&i>u.s.proch){let[h,f]=u.o.son.toutes;u.s.proch=i+h+Math.random()*(f-h),u.s.jouer(u.o.cle)}for(let u of r.objets.values()){let h=u.userData,f=Math.hypot(u.position.x-a.x,u.position.z-a.z);u.visible=Math.hypot(u.position.x-Q.x,u.position.z-Q.z)<Ce.uVue.value,u.visible&&h.animer(i,h.pose)}for(let u of r.bulles)u&&(u.visible=Math.hypot(u.position.x-Q.x,u.position.z-Q.z)<Ce.uVue.value,u.visible&&u.userData.animer(i));let c=r.ctl;if(c?.but){let[u,h,f,p]=c.but,m=c.x>900?1:1-Math.exp(-t*9),x=c.x;c.x+=(u-c.x)*m,c.z+=(h-c.z)*m;let g=(f-c.cap)%6.2832;g>Math.PI&&(g-=6.2832),g<-Math.PI&&(g+=6.2832),c.cap+=g*m;let d=Math.hypot(c.x-Q.x,c.z-Q.z),v=Math.hypot(c.x-a.x,c.z-a.z);c.g.position.set(c.x,0,c.z),c.g.rotation.y=c.cap,c.g.visible=d<Ce.uVue.value*1.05,c.g.visible&&(c.g.updateMatrixWorld(),c.g.userData.animer(t,i,p===1?1:0,ct,p)),c.s.placer(c.x,c.z),p<3&&i>c.pas&&(c.n=(c.n||0)+1,p===2?c.pas=i+.5:(c.pas=i+(p===1?.6:1.1),v<24&&(c.s.jouer(Os("pasC"),{v:p===1?.5:.34,vitesse:.95+Math.random()*.1}),c.n%2===0&&c.s.jouer("pince",{v:.34,quand:.16}),$r("ctl",'<i class="rond"></i>',`Contr\xF4leur ${v<8?"tout pr\xE8s":v<16?"proche":"au loin"}`,v<16)))),q("#danger").style.opacity=!Q.mort&&!Q.traitre&&p<3?Math.max(0,Math.min(1,(13-d)/9)).toFixed(2):0}r.w.machine&&(r.w.machine.p=r.trav[1]),FM(n),n-(r.act||0)>70&&(r.act=n,OM(),DM()),kl(a.x,1.6,a.z,Q.cap),n-z0>90&&(z0=n,Rf(a.x,a.z,Q.cap,r.p.obstacles));let l=Q.bouge?Math.sin(n*(Q.course?.016:.011)):0;if(ad+=((Q.discret?1.2:Q.mort?2:1.65)-ad)*Math.min(1,t*7),ct.position.set(Q.x,ad+(Q.mort?Math.sin(i*1.4)*.08:l*.035),Q.z),ct.rotation.set(Q.tang,Q.cap,0),We.vue!=="noir"){let u=Math.max(0,1-(n-ou)/900),h=innerWidth<innerHeight?.06:Zt?.24:.46;Ci.position.set(h-u*.14,-.4+u*.14+Math.abs(l)*.012+Math.sin(i*1.5)*.004,-.72),Ci.rotation.set(u*.5+Math.sin(n*.03)*u*.1,.25,0),Ci.visible=!Q.mort,r.w.animer(i,Q.x,Q.z),uo()}n-k0>400&&(k0=n,dg(i))}var Yi=n=>`<i class="jeton" style="--c:${wi[n.c]}"></i>`;function zM(){q("#amis").innerHTML=J.joueurs.filter(n=>n.id!==Je).map(n=>`<li data-ami="${vt(n.id)}" style="--c:${wi[n.c]}"><img src="${An["inst"+n.i]}" alt="${ri[n.i].nom}"><div><b>${vt(n.nom)}</b><span></span></div></li>`).join(""),dg(0)}function Yr(){if(J?.banquet||(J&&lg(),!J))return;let n=J.joueurs.filter(s=>!s.parti),e=uu(lu(J)),t=performance.now();for(let s of J.joueurs){if(s.id===Je)continue;let a=q(`[data-ami="${CSS.escape(s.id)}"]`);if(!a)continue;let o=e.find(f=>f.includes(s)),c=o?.filter(f=>f!==s)??[],l,u="";if(s.parti)l="parti",u="parti";else if(s.mort)l="mort, \xE0 ranimer",u="mort";else if(c.some(f=>f.id===Je))l="avec toi",u="ici";else if(s.mot&&t-s.motA<9e3)l=s.mot;else if(s.criA&&t-s.criA<45e3){let f=Math.round((t-s.criA)/1e3);l=`${f<3?"t'appelle":`a appel\xE9 il y a ${f} s`}${We.aide?`, ${s.criD}`:""}`}else l=ri[s.i].nom;!u&&c.length&&!(s.mot&&t-s.motA<9e3)&&(l=`avec ${c.map(f=>f.nom).join(", ")}`),s.porte&&!u&&!(s.mot&&t-s.motA<9e3)&&(l=`porte ${Jt[s.porte]}`);let h=a.querySelector("span");h.textContent!==l&&(h.textContent=l),a.classList.toggle("ici",u==="ici"),a.classList.toggle("parti",u==="parti"||u==="mort"),a.classList.toggle("parle",(Zr.get(s.id)?.niv()??0)>.03)}let i=e.sort((s,a)=>a.length-s.length).map(s=>`<span class="${s.some(a=>a.id===Je)?"moi":""}">${s.map(Yi).join("")}</span>`).join("");q("#groupes").innerHTML!==i&&(q("#groupes").innerHTML=i);let r=J.S;q("#compte").textContent=We.mode==="machine"&&r?`Pi\xE8ces pos\xE9es : ${r.faits.length} sur ${r.besoin.length}`:`${e[0]?.length>1?e[0].length:0} sur ${n.length} r\xE9unis`,q("#groupes").hidden=We.mode==="machine"}function dg(n){if(!J)return;q("#chrono").textContent=br(n);let e=Q0();q("#lieu").textContent=Q.mort?"Fant\xF4me":Q.discret?"\xC0 pas de loup":e==="*allee"?`Sur ${eg()}`:e==="*herbe"?`Dans ${tg()}`:"Pr\xE8s "+J.p.reperes.find(i=>i.cle===e).le,q("#moiCarte").classList.toggle("parle",!ci&&(cu?.()??0)>.03),cg(),document.body.classList.toggle("discret",Q.discret);let t=J.S?.bocaux.some(i=>i.q===Je);q("#bocal").hidden=Q.mort||!t&&Q.bocaux<1,q("#bocal span").textContent=t?"Ouvrir mon bocal":`Bocal (${Q.bocaux})`,Yr()}function Ei(n){let e=document.createElement("li");e.innerHTML=n;let t=q("#journal");for(t.append(e);t.children.length>4;)t.firstChild.remove();setTimeout(()=>e.classList.add("vieux"),7e3),setTimeout(()=>e.remove(),8e3)}function ta(n){Jn(".ecran").forEach(e=>e.classList.toggle("actif",e.id===n)),document.body.dataset.ecran=n,n!=="jeu"&&document.pointerLockElement&&document.exitPointerLock(),(n==="accueil"||n==="salon")&&(yd(),bd(),fu())}var H0;function Kr(n){let e=q("#dire");e.textContent=n,e.hidden=!1,clearTimeout(H0),H0=setTimeout(()=>{e.hidden=!0},5e3)}var V0;function Sr(n,e=""){let t=q("#annonce");t.innerHTML=`${vt(n)}<small>${vt(e)}</small>`,t.classList.add("la"),clearTimeout(V0),V0=setTimeout(()=>t.classList.remove("la"),3800)}var Ad=()=>q("#nom").value.trim()||"Anonyme";function pg(){for(let n of Jn("[data-ping]")){let e=ea[n.dataset.ping];n.textContent=e?`${e} ms`:"",n.classList.toggle("lent",e>180)}}function Cd(){q("#code").textContent=Yn||"SOLO",q("#codeT").hidden=q("#copier").hidden=!Yn;let n=st.find(r=>r.id===Je),e=st.filter((r,s)=>s&&r.pret).length;q("#joueurs").innerHTML=Array.from({length:pd},(r,s)=>{let a=st[s];if(!a)return Yn?'<li class="vide">Place libre</li>':"";let o=[s===0&&Yn&&"h\xF4te",a.id===Je&&"toi",a.micro&&"micro",a.tel&&"t\xE9l\xE9phone"].filter(Boolean).join(", ");return`<li style="--c:${wi[a.c]}"><img src="${An["inst"+a.i]}" alt=""><div><b>${vt(a.nom)}</b><span>${o||ri[a.i].nom}</span></div><em data-ping="${s?vt(a.id):""}"></em>${s?`<strong class="${a.pret?"oui":""}">${a.pret?"Pr\xEAt":"Pas pr\xEAt"}</strong>`:""}</li>`}).join(""),pg(),q("#instr").innerHTML=ri.map((r,s)=>{let a=st.find(o=>o.i===s&&o.id!==Je);return`<button data-i="${s}" aria-pressed="${n?.i===s}" ${a?`disabled title="Pris par ${vt(a.nom)}"`:""}><img src="${An["inst"+s]}" alt=""><span>${r.nom}</span></button>`}).join("");for(let r of["mode","monde","vue"])Jn(`[data-${r==="monde"?"lieu":r}]`).forEach(s=>{s.setAttribute("aria-pressed",We[r]===s.dataset[r==="monde"?"lieu":r]),s.disabled=!Pt});q("#variante").value=We.variante,q("#variante").disabled=!Pt,q("#varianteT").textContent=kM[We.variante],q("#plus").open||=We.variante!=="aucune"||["voleur","traitre","aide","merle"].some(r=>We[r]);for(let r of mg)q("#"+r).checked=We[r],q("#"+r).disabled=!Pt;q("#quiRegle").textContent=Pt?"":`R\xE9gl\xE9 par ${st[0]?.nom??"l'h\xF4te"}`;let t=q("#go"),i=st.length;t.textContent=Pt?i>1?`Se perdre \xE0 ${i}`:"Jouer seul":n?.pret?"Pr\xEAt !":"Je suis pr\xEAt",t.setAttribute("aria-pressed",!Pt&&!!n?.pret),t.disabled=!Pt&&!!Zs,q("#attente").textContent=Zs&&!J?`Partie en cours depuis ${br(Zs.s)} \xE0 ${Zs.n}. Tu joueras la prochaine.`:Pt?i>1?`${e} pr\xEAt${e>1?"s":""} sur ${i-1}`:Yn?"Envoie le lien \xE0 tes amis, ou entra\xEEne-toi avec trois personnages.":"Tu cherches trois personnages qui r\xE9pondent \xE0 tes appels.":`${st[0]?.nom??"L'h\xF4te"} lance la partie.`,yd(),bd(),fu()}var mg=["controleur","voleur","traitre","aide","merle"],kM={aucune:"On s'entend normalement.",hasard:"Une variante tir\xE9e au sort, sans dire laquelle.",oreilles:"De temps en temps, chacun entend depuis les oreilles d'un autre.",bernard:"Un joueur de plus vous appelle. Personne ne l'a invit\xE9.",retard:"Les appels mettent 8 secondes \xE0 arriver."};function gg(n){let e=J,t=e.joueurs,i=e.p,r=We.mode==="machine",s=t.find(d=>d.bernard),a=t.find(d=>d.id===n.traitre),o=!n.perdu||n.traitre===Je,c=t.length-(s?1:0);n.perdu&&_n("tampon",.4),ta("fin"),q("#fin").classList.toggle("perdu",!o),q("#temps").textContent=br(n.s),q("#finT").textContent=n.perdu?a?"Tous compost\xE9s en":"Compost\xE9s en":r?"Machine lanc\xE9e en":"R\xE9unis en";let l=`${We.mode}_${We.vue}_${c}`,u=+Rt.lire("rec3_"+l,1e9),h=[];n.perdu||(h.push(n.s<u?u<1e9?`Record battu, avant c'\xE9tait ${br(u)}.`:"Premier temps avec ce r\xE9glage.":`Votre record : ${br(u)}.`),n.s<u&&Rt.ecrire("rec3_"+l,n.s)),a&&h.push(`Le tra\xEEtre \xE9tait ${a.nom}${n.perdu?", et il a gagn\xE9":", et il a perdu"}.`),s&&h.push(`Vous \xE9tiez ${c}. Vous \xEAtes ${c+1}.`),q("#record").textContent=h.join(" ");let f=n.traces.map(d=>d.reduce((v,b,y)=>y?v+Math.hypot(b[1]-d[y-1][1],b[2]-d[y-1][2]):0,0)),p=t.map((d,v)=>v).filter(d=>!t[d].bot&&!t[d].bernard),m=d=>{let v=p.map(d),b=Math.max(...v);return p.length>1&&b>0&&v.filter(y=>y===b).length===1?p[v.indexOf(b)]:-1},x=[["March\xE9",d=>Math.round(f[d]),d=>`${Math.round(f[d])} m`],["Appels",d=>n.cris[d],d=>n.cris[d]],r?["Rapport\xE9",d=>n.rapport[d],d=>n.rapport[d]]:["Premier ami",d=>n.trouve[d]==null?0:1e6-n.trouve[d],d=>n.trouve[d]==null?"":br(n.trouve[d])],...e.ctl?[["Compost\xE9",()=>0,d=>n.morts[d]||""]]:[]],g=x.map(d=>m(d[1]));q("#bilan").innerHTML=`<tr><th></th>${x.map(d=>`<th>${d[0]}</th>`).join("")}</tr>`+t.map((d,v)=>`<tr><td>${Yi(d)}<b>${vt(d.nom)}</b></td>${x.map((b,y)=>`<td class="${g[y]===v?"top":""}">${d.bernard?y===1?n.cris[v]:"?":b[2](v)}</td>`).join("")}</tr>`).join(""),q("#rates").innerHTML=n.rates.map(d=>`<li>\xC0 ${br(d.s)}, <b>${vt(d.a)}</b> et <b>${vt(d.b)}</b> se sont crois\xE9s \xE0 ${String(d.d).replace(".",",")} m sans se trouver.</li>`).join(""),Sd(),q("#rejouer").hidden=!Pt,q("#retour").textContent=Pt?"Changer les r\xE9glages":"Revenir au salon",HM(i,t,n.traces,n.s,n.traceC)}var G0=0;function HM(n,e,t,i,r=[]){let s=q("#carte"),a=s.getContext("2d"),o=s.width,c=o/2/117,l=p=>o/2+p*c,u=++G0,h=performance.now(),f=p=>{if(u!==G0||!q("#fin.actif"))return;let m=Math.min(1,(p-h)/6e3)*i,x=n.monde==="abysse",g=x?"#4b9a9c":"#7fae74";a.fillStyle=g,a.fillRect(0,0,o,o),a.strokeStyle="#dcc7a4",a.lineWidth=3*c,a.lineCap="round";for(let[v,b]of n.allees)a.beginPath(),a.moveTo(l(v.x),l(v.z)),a.lineTo(l(b.x),l(b.z)),a.stroke();let d={arbre:"#4c8450",tente:"#d8604a",stand:"#e0a458",lampe:"#f6dc8a",caisses:"#a9805c",ballot:"#e0bd62",banc:"#a9805c",corail:"#e8776a",algues:"#2c7a72",rocher:"#6f7f95",amphores:"#b5664a",meduse:"#f5b3d6"};for(let v of n.decors)d[v.type]&&(a.fillStyle=d[v.type],a.beginPath(),a.arc(l(v.x),l(v.z),(v.type==="arbre"?1.1:v.r)*c+1,0,7),a.fill());a.font='600 20px "Atkinson Hyperlegible", sans-serif',a.textAlign="center";for(let v of n.reperes)a.fillStyle=v.cle==="etang"?"#4d9fb0":"#16243b",a.beginPath(),a.arc(l(v.x),l(v.z),v.r*c,0,7),a.fill();{let v=r.filter(b=>b[0]<=m);if(v.length){a.setLineDash([3,9]),a.strokeStyle="#16243b",a.lineWidth=4,a.beginPath(),v.forEach((y,A)=>A?a.lineTo(l(y[1]),l(y[2])):a.moveTo(l(y[1]),l(y[2]))),a.stroke(),a.setLineDash([]);let b=v.at(-1);a.fillStyle="#16243b",a.beginPath(),a.arc(l(b[1]),l(b[2]),11,0,7),a.fill(),a.fillStyle="#fff",a.fillRect(l(b[1])-5,l(b[2])-2,10,4)}}e.forEach((v,b)=>{let y=t[b].filter(_=>_[0]<=m);if(!y.length)return;a.lineJoin="round";for(let[_,T]of[["#fff",9],[wi[v.c],5]])a.strokeStyle=_,a.lineWidth=T,a.beginPath(),y.forEach((P,w)=>w?a.lineTo(l(P[1]),l(P[2])):a.moveTo(l(P[1]),l(P[2]))),a.stroke();let A=y.at(-1);a.fillStyle=wi[v.c],a.strokeStyle="#fff",a.lineWidth=3,a.beginPath(),a.arc(l(A[1]),l(A[2]),10,0,7),a.fill(),a.stroke();let E=t[b][0];a.fillStyle="#fff",a.beginPath(),a.arc(l(E[1]),l(E[2]),6,0,7),a.fill()});for(let v of n.reperes){let b=Math.min(o-60,l(v.z)+v.r*c+21);a.lineWidth=5,a.strokeStyle=g,a.strokeText(v.nom,l(v.x),b),a.fillStyle="#16243b",a.fillText(v.nom,l(v.x),b)}m<i&&requestAnimationFrame(f)};requestAnimationFrame(f)}function wd(){Sd();let n=Vt;Vt=null,Fn=null,Jr.clear(),st=[],Pt=!1,Zs=null,[...Zr.keys()].forEach(xd),Xr.clear(),pn&&(pn.getTracks().forEach(t=>t.stop()),pn=null,li?.couper(),li=null,vd()),n?.destroy();let e=new URL(location.href);e.searchParams.delete("salon"),jr.delete("salon"),history.replaceState(null,"",e),vg(),ta("accueil")}async function Rd(n,e){Rt.ecrire("nom",q("#nom").value.trim());let t=e.textContent;e.disabled=!0,e.textContent="Connexion...",_d("playback");try{await Bl(),io(+Rt.lire("amb4",0)),Vl(+Rt.lire("mus",.6)),await VM,await n(),Rt.lire("vu4","")||xg(),Zt&&Sn({t:"etatJ",tel:!0})}catch(i){console.warn(i),Vt?.destroy(),Kr(i.type==="peer-unavailable"?"Ce salon n'existe pas ou l'h\xF4te est parti.":"Connexion impossible. V\xE9rifie le r\xE9seau et r\xE9essaie.")}e.disabled=!1,e.textContent=t}function vg(){let n=jr.get("salon");q("#creer").hidden=q("#seul").hidden=q("#champCode").hidden=!!n,q("#codeSaisi").value=n||"",q("#rejoindre").textContent=n?`Rejoindre ${n.toUpperCase()}`:"Rejoindre",q("#rejoindre").classList.toggle("r",!!n)}function xg(){let n=r=>`<img src="${An[r]}" alt="">`,e=Zt?"Le bouton blanc":"<kbd>E</kbd>",t=Zt?"le bouton":"<kbd>E</kbd>",i=We.mode==="machine";q("#texteRegles").innerHTML=`<h2>${i?"Le but : r\xE9parer la machine":"Le but : se retrouver"}</h2>${i?`<p>Une grosse machine est en panne au centre du lieu. Ses pi\xE8ces sont \xE9parpill\xE9es dans la brume.</p><ol><li>${n("o_engrenage")}<div><b>1. Trouver</b>Les pi\xE8ces brillent par terre. ${e} pour en ramasser une. Tu n'en portes qu'une \xE0 la fois.</div></li><li>${n("m_rouage")}<div><b>2. Assembler</b>Pose-les sur l'\xE9tabli. Quand une paire est compl\xE8te, maintiens ${t}.</div></li><li>${n("m_phare")}<div><b>3. Installer</b>Porte l'objet assembl\xE9 \xE0 la machine et pose-le dessus.</div></li><li>${n("m_chaudiere")}<div><b>4. D\xE9marrer</b>Quand tout est pos\xE9, venez tous \xE0 la machine et maintenez ${t} ensemble. Gagn\xE9.</div></li></ol><p>En haut de l'\xE9cran, une phrase te dit toujours quoi faire.</p>`:"<p>Vous \xEAtes perdus chacun de votre c\xF4t\xE9. Vous gagnez quand vous \xEAtes tous c\xF4te \xE0 c\xF4te.</p>"}
<div class="duo"><div><h2>Tes amis</h2><p>On ne se voit pas de loin, mais on s'entend. ${Zt?"Le bouton rouge":"<kbd>Espace</kbd>"} fait jouer ton instrument : les autres entendent de quel c\xF4t\xE9 tu es. C\xF4te \xE0 c\xF4te, vos instruments jouent ensemble : plus vous \xEAtes, plus la musique est compl\xE8te.</p><button class="b s p" data-son="ami">\xC9couter un ami</button></div><div><h2>Le Contr\xF4leur</h2><p>Il est aveugle et marche vers le bruit : appels, course, marteau. S'il approche, ne bouge plus${Zt?"":", ou avance accroupi avec <kbd>C</kbd>"}. La premi\xE8re fois, il troue ton billet. La deuxi\xE8me, tu meurs. Un ami peut te ranimer \xE0 l'\xE9tabli.</p><button class="b s p" data-son="ctl">\xC9couter le Contr\xF4leur</button></div></div>`,q("#regles").showModal(),q("#regles").scrollTop=0,Rt.ecrire("vu4",1),Jn("[data-son]").forEach(r=>{r.onclick=()=>{let s=r.dataset.son==="ami"?[["canard",.4,0]]:[["pasC",.35,0],["pasC",.35,600],["pince",.25,760],["pasC",.35,1200],["pasC",.35,1800],["pince",.25,1960]];for(let[a,o,c]of s)setTimeout(()=>_n(a==="pasC"?Os(a):a,o),c)}})}q("#fermerRegles").onclick=()=>q("#regles").close();Jn(".voirRegles").forEach(n=>{n.onclick=xg});q("#voirBilan").onclick=()=>{J?.banquet&&gg(J.banquet.m)};var Pd=+Rt.lire("mus",.6);function Id(n){n>0&&Rt.ecrire("musAvant",n),Pd=n,Rt.ecrire("mus",n),Vl(n),q("#mus").value=n,Jn(".musique").forEach(e=>{e.setAttribute("aria-pressed",n>0),e.querySelector("span").textContent=n>0?"Musique : oui":"Musique : non"})}var _g=()=>Id(Pd>0?0:+Rt.lire("musAvant",.6)||.6);q("#mus").oninput=n=>Id(+n.target.value);Jn(".musique").forEach(n=>{n.onclick=_g});Id(Pd);q("#nom").value=Rt.lire("nom","");vg();document.body.dataset.ecran="accueil";q("#creer").onclick=n=>Rd(xM,n.currentTarget);q("#seul").onclick=n=>Rd(async()=>{Pt=!0,Je="seul",Yn="",st=[],gd(Je,Ad()),Ai()},n.currentTarget);q("#formRejoindre").onsubmit=n=>{n.preventDefault();let e=q("#codeSaisi").value.trim();if(e.length!==4)return Kr("Le code fait 4 lettres.");Rd(()=>_M(e),q("#rejoindre"))};q("#instr").onclick=n=>{let e=n.target.closest("[data-i]");!e||e.disabled||(_n(ri[e.dataset.i].cle,.35),Sn({t:"instr",i:+e.dataset.i}))};for(let n of["mode","monde","vue"]){let e=n==="monde"?"lieu":n;Jn(`[data-${e}]`).forEach(t=>{t.onclick=()=>{We[n]=t.dataset[e],Ai()}})}q("#variante").onchange=n=>{We.variante=n.target.value,Ai()};for(let n of mg)q("#"+n).onchange=e=>{We[n]=e.target.checked,Ai()};q("#copier").onclick=async n=>{let e=new URL(location.href);e.searchParams.set("salon",Yn),e.searchParams.delete("decor");let t=n.currentTarget,i=t.textContent;if(Zt&&navigator.share){try{await navigator.share({title:"T'es o\xF9 ?",text:`Rejoins-moi dans le brouillard, salon ${Yn}`,url:e.href})}catch{}return}try{await navigator.clipboard.writeText(e),t.textContent="Lien copi\xE9"}catch{prompt("Copie ce lien :",e)}setTimeout(()=>{t.textContent=i},2e3)};Zt&&(q("#copier").textContent="Inviter");q("#micro").onclick=ng;q("#microJeu").onclick=ig;q("#go").onclick=()=>{Pt?Z0():Sn({t:"etatJ",pret:!st.find(n=>n.id===Je)?.pret})};q("#rejouer").onclick=Z0;q("#retour").onclick=()=>{ta("salon"),Cd()};Jn(".quitter").forEach(n=>{n.onclick=wd});q("#sens").value=po;q("#sens").oninput=n=>{po=+n.target.value,Rt.ecrire("sens",po)};q("#amb").value=Rt.lire("amb4",0);q("#amb").oninput=n=>{Rt.ecrire("amb4",n.target.value),io(+n.target.value)};Jn("[data-decor]").forEach(n=>{n.setAttribute("aria-pressed",n.dataset.decor===js),n.tagName==="BUTTON"&&(n.onclick=()=>{Rt.ecrire("decor",n.dataset.decor),Rt.ecrire("qualite","beau");let e=new URL(location.href);e.searchParams.delete("decor"),location.href=e})});q("#test").onclick=async()=>{let n=q("#test"),e=n.textContent;_d("playback"),await Bl(),n.disabled=!0,kl(0,1.6,0,0);for(let[t,i]of[[-4,"\xC0 gauche"],[4,"\xC0 droite"]]){n.textContent=i;let r=new Xn(t,1.6,-.5,{ref:3});r.jouer("canard"),await new Promise(s=>setTimeout(s,1300)),r.couper()}n.disabled=!1,n.textContent=e};addEventListener("resize",()=>{$s(),fu()});var dd=[0,1,2,3,4,5].map(n=>"inst"+n).concat(Object.values(qi).flat(),Object.keys(qi),"billet","bocal"),An=Object.fromEntries(dd.map(n=>[n,"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="])),VM=(async()=>{Jf(Qs),js==="papier"||Rt.lire("qualite")==="leger"?nu("leger"):$s(),js==="papier"?(Yf(Math.min(devicePixelRatio,1.75)),An=await jf(dd),await Qf(We.monde)):(Wf(new Uint8Array(await(await fetch("modeles.bin.gz")).arrayBuffer())),An=Zf(dd)),await document.fonts.ready,sg=!0,document.body.classList.add("charge"),!J&&document.body.dataset.ecran!=="fin"&&yd(),st.length&&Cd()})().catch(n=>{console.error(n),Kr("Le d\xE9cor n'a pas pu se charger. Recharge la page.")});requestAnimationFrame(fg);jr.has("test")&&(window.__jeu={moi:Q,get partie(){return J},get salon(){return st},get pings(){return ea},appeler:du,envoyerMot:Td,agir:go,bocal:Md,A:Df,R:iu,voix:Zr,demander:Sn,get opts(){return We}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
