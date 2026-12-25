// Le verre dépoli, la plaque, le bain et le tirage : tout ce qui touche à l'image passe par ici (WebGL 1).
const VS=`attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
const COMMUN=`precision highp float;varying vec2 v;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 place(vec2 q,vec4 m,float a){vec2 p=q-vec2(.5,1.08);p.x*=a;float c=cos(m.z),s=sin(m.z);p=mat2(c,s,-s,c)*p/m.w;p.x/=a;return p+vec2(.5,1.08)-m.xy;}
`;
// ce que voit l'opérateur sous le voile : image renversée, molle, grain du verre, repères au crayon
const VUE=COMMUN+`uniform sampler2D t;uniform vec4 cr,tr;uniform vec2 px;uniform float flou,lum,ret,asp,miroir;
vec3 im(vec2 q){vec2 u=abs(cr.xy+q*cr.zw-.004)+.004;u=.996-abs(.996-u);return texture2D(t,u).rgb;}
void main(){vec2 q=v;if(ret>.5)q=1.-q;if(miroir>.5)q.x=1.-q.x;vec3 c=vec3(0.);
for(int i=0;i<18;i++){float a=float(i)*2.399963,r=sqrt((float(i)+.5)/18.)*flou;c+=im(place(q+vec2(cos(a)*r/asp,sin(a)*r),tr,asp));}
c/=18.;float l=dot(c,vec3(.32,.56,.12));vec3 k=mix(vec3(l)*vec3(1.03,1.,.95),c,.30)*lum;
vec2 g=v*px;float gr=h(floor(g*.9))*.55+h(floor(g*.45)+7.)*.45;k*=.87+.26*gr;
float d=length((v-vec2(.5,.48))*vec2(asp,1.));k*=mix(1.16,.30,smoothstep(.10,.74,d));
float tr1=min(min(abs(v.x-.5)*asp,abs(v.y-.42)),min(abs(v.x-.14)*asp,abs(v.x-.86)*asp));float tr2=min(abs(v.y-.12),abs(v.y-.88));float w=1.1/px.y;
float cl=max(smoothstep(w*1.6,w*.4,tr1),smoothstep(w*1.6,w*.4,tr2))*(.35+.4*bruit(g*.12));k*=1.-cl*.55;
gl_FragColor=vec4(k,1.);}`;
// la pose : moyenne de toutes les positions pendant que l'obturateur est ouvert
const N=40;
const POSE=COMMUN+`uniform sampler2D t;uniform vec4 cr;uniform vec4 T[${N}];uniform float nb,asp,ex;
float im(vec2 q){vec2 u=abs(cr.xy+q*cr.zw-.004)+.004;u=.996-abs(.996-u);vec3 c=texture2D(t,u).rgb;return pow(dot(c,vec3(.32,.56,.12)),2.2);}
void main(){float s=0.;for(int i=0;i<${N};i++){if(float(i)>=nb)break;s+=im(place(v,T[i],asp));}s=s/nb*ex;gl_FragColor=vec4(vec3(pow(clamp(s,0.,1.),1./2.2)),1.);}`;
// moyenne glissante pour la caméra
const FILM=COMMUN+`uniform sampler2D t,a;uniform vec4 cr;uniform float k,miroir;void main(){vec2 q=v;if(miroir>.5)q.x=1.-q.x;vec3 c=texture2D(t,cr.xy+q*cr.zw).rgb;float l=dot(c,vec3(.32,.56,.12));float p=texture2D(a,vec2(v.x,1.-v.y)).r;gl_FragColor=vec4(vec3(sqrt(mix(p*p,l*l,k))),1.);}`;
// le bain : négatif qui monte, liquide qui bouge ; image neutre, la lampe rouge est ajoutée par la page
const BAIN=COMMUN+`uniform sampler2D t;uniform float dev,temps,asp,sec;uniform vec2 inc;
void main(){vec2 q=v;float on=sin(q.x*9.+inc.x*7.+temps*1.7)*.5+sin(q.y*11.-inc.y*8.+temps*1.3+q.x*4.)*.5;vec2 dq=vec2(cos(q.x*9.+inc.x*7.+temps*1.7),cos(q.y*11.-inc.y*8.+temps*1.3+q.x*4.))*.0035*(1.-sec)*(1.+length(inc)*2.);
vec2 a=vec2(.0826,.0762)+inc*vec2(.010,.008);vec2 p=(q+dq-a)/(1.-2.*vec2(.0826,.0762));float bord=min(min(p.x,1.-p.x)*asp,min(p.y,1.-p.y));float dans=smoothstep(-.004,.004,bord);
vec3 pl=vec3(0.);float al=0.;
if(bord>-.004){vec2 u=clamp(p,.002,.998);float L=texture2D(t,vec2(u.x,1.-u.y)).r;L=pow(L,2.2);float tache=bruit(p*5.)*.35+bruit(p*17.)*.15;float D=1.-exp(-max(0.,dev-.10*(1.-L)-.10*tache)*(.10+3.6*L));D+=max(0.,dev-1.25)*.55;D=clamp(D,0.,.985);
float lait=.80+.05*bruit(p*90.);pl=mix(vec3(lait),vec3(.045,.04,.038),D);pl*=mix(.72,1.,smoothstep(0.,.02,bord));al=dans;}
float n1=bruit(q*vec2(4.2,5.4)+vec2(temps*.32+inc.x*2.6,-temps*.2-inc.y*2.6));float n2=bruit(q*vec2(8.,7.)-vec2(temps*.26-inc.x*4.2,temps*.3+inc.y*3.4)+n1*2.2);float n3=bruit(q*vec2(13.,16.)+vec2(-inc.x*6.,inc.y*5.+temps*.5)+n1*3.);float sp=pow(1.-abs(2.*n2-1.),11.)*smoothstep(.30,.85,n1)*.75+pow(1.-abs(2.*n3-1.),16.)*smoothstep(.45,.9,n2)*.45;sp*=(1.-sec)*(.35+min(1.2,length(inc)*1.8));
float omb=smoothstep(.05,-.02,bord)*(1.-dans)*.45;float b2=min(min(q.x,1.-q.x)*asp,min(q.y,1.-q.y));float cad=smoothstep(0.,.05,b2);
vec3 c=mix(vec3(.02),pl,al);float A=max(al,omb*cad);c+=sp*cad;A=max(A,sp*cad*.8);gl_FragColor=vec4(c,A);}`;
// la plaque sèche : du négatif au tirage albuminé
const TIRAGE=COMMUN+`uniform sampler2D t;uniform float pos,ex;uniform vec2 px;
vec3 alb(float l){vec3 a=vec3(.155,.105,.085),b=vec3(.475,.365,.255),c=vec3(.735,.625,.455),d=vec3(.905,.835,.690);return l<.33?mix(a,b,l/.33):l<.68?mix(b,c,(l-.33)/.35):mix(c,d,(l-.68)/.32);}
void main(){vec2 u=vec2(v.x,1.-v.y);float l=texture2D(t,u).r;float D=1.-exp(-3.7*pow(l,2.2));vec3 neg=mix(vec3(.80),vec3(.045,.04,.038),D);
float g=h(floor(v*px*.7))*.06-.03;float m=clamp((l-.47)*1.2+.5+ex+g,0.,1.);vec3 p=alb(m);float d=length(v-.5);p*=1.-.22*smoothstep(.45,.8,d);gl_FragColor=vec4(mix(neg,p,pos),1.);}`;
export class Verre{
  constructor(){
    this.c=document.createElement('canvas'); this.c.className='verre';
    const gl=this.gl=this.c.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,preserveDrawingBuffer:true});
    if(!gl) throw new Error('WebGL');
    this.b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,this.b); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    this.P={}; for(const [n,f] of Object.entries({VUE,POSE,FILM,BAIN,TIRAGE})) this.P[n]=this.prog(f);
    this.tex=new Map(); this.L=540; this.H=720; this.pl=[this.fbo(),this.fbo()]; this.k=0;
  }
  prog(f){const gl=this.gl,p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(p,o);}
    gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i),q=a.name.replace('[0]','');u[q]=gl.getUniformLocation(p,a.name);}return{p,u};}
  par(){const gl=this.gl;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);}
  fbo(){const gl=this.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,this.L,this.H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);this.par();const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return{t,f};}
  image(img){let o=this.tex.get(img);const gl=this.gl;if(!o){o=gl.createTexture();this.tex.set(img,o);gl.bindTexture(gl.TEXTURE_2D,o);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);this.par();}
    else if(img.tagName==='VIDEO'){gl.bindTexture(gl.TEXTURE_2D,o);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);}return o;}
  taille(){if(this.fixe)return;const r=Math.min(2,devicePixelRatio||1),w=Math.max(2,Math.round(this.c.clientWidth*r)),h=Math.max(2,Math.round(this.c.clientHeight*r));const k=Math.min(1,1100/Math.max(w,h));const W=Math.round(w*k),H=Math.round(h*k);if(this.c.width!==W||this.c.height!==H){this.c.width=W;this.c.height=H;}}
  va(n,ici,tx,U,cible){const gl=this.gl,{p,u}=this.P[n];if(cible){gl.bindFramebuffer(gl.FRAMEBUFFER,cible.f);gl.viewport(0,0,this.L,this.H);}else{this.taille();gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,this.c.width,this.c.height);}
    gl.useProgram(p);gl.disable(gl.BLEND);tx.forEach(([nom,t],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u[nom],i);});
    for(const [q,x] of Object.entries(U)){if(!u[q])continue;typeof x==='number'?gl.uniform1f(u[q],x):x.length===2?gl.uniform2fv(u[q],x):gl.uniform4fv(u[q],x);}
    gl.bindBuffer(gl.ARRAY_BUFFER,this.b);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);}
  // ---- les quatre usages
  vue(img,cr,tr=[0,0,0,1],{flou=.004,lum=1,ret=1,miroir=0}={}){const t=this.image(img);this.taille();this.va('VUE',0,[['t',t]],{cr,tr,flou,lum,ret,miroir,asp:.75,px:[this.c.width,this.c.height]});}
  pose(img,cr,liste,ex=1){const n=Math.min(N,liste.length),T=new Float32Array(4*N);for(let i=0;i<n;i++)T.set(liste[Math.floor(i*liste.length/n)],i*4);this.k=0;this.va('POSE',0,[['t',this.image(img)]],{cr,T,nb:n,asp:.75,ex},this.pl[0]);}
  filme(video,cr,i,miroir=1){const a=this.pl[this.k],b=this.pl[1-this.k];this.va('FILM',0,[['t',this.image(video)],['a',a.t]],{cr,k:1/(i+1),miroir},b);this.k=1-this.k;}
  bain(dev,temps,inc,sec=0){this.va('BAIN',0,[['t',this.pl[this.k].t]],{dev,temps,inc,sec,asp:.76});}
  // photographie du résultat, sur un canevas 2D que la page peut garder
  cliche(pos,ex=0,w=660){const c=this.c;c.width=w;c.height=w*4/3;this.fixe=true;this.tirage(pos,ex);this.fixe=false;const o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);return o;}
  tirage(pos,ex=0){this.taille();this.va('TIRAGE',0,[['t',this.pl[this.k].t]],{pos,ex,px:[this.c.width,this.c.height]});}
}
