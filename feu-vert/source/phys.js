function drive(c,th,br,st,hb,dt){const s=sin(c.h),k=cos(c.h);let f=c.vx*s+c.vz*k,l=-c.vx*k+c.vz*s;c.steer+=clamp(st-c.steer,-dt*(c.hero?6.5:7),dt*(c.hero?6.5:7));
 if(c.gr){const mx=c.max*(c.boost||1)*(c.zn===4?.72:1);if(th)f+=c.acc*th*max(-.6,1-(f/mx)**2)*(f<8?1.25:1)*dt;if(br)f-=(f>.5?34:11*max(0,1+f/16))*br*dt;if(!th&&!br)f-=clamp(f,-1,1)*2.6*dt;if(hb)f-=clamp(f,-1,1)*9*dt;
  f-=9.8*sin(c.pit||0)*dt*.7;const slip=abs(l),grip=hb?1.5:slip>8?4.6:9;l*=Math.exp(-grip*dt);
  const rate=clamp(f/8,-1,1)*(2.5-clamp(abs(f)/52,0,1)*1.15)*(hb?1.45:1);c.w+=(-c.steer*rate-c.w)*min(1,dt*(hb?6:10));c.slip=slip}else c.w*=1-dt*.6;
 c.h+=c.w*dt;const s2=c.gr?sin(c.h):s,k2=c.gr?cos(c.h):k,g=c.gr?(hb?.25:.82):0,ox=s*f-k*l,oz=k*f+s*l,nx=s2*f-k2*l,nz=k2*f+s2*l;c.vx=lerp(ox,nx,g);c.vz=lerp(oz,nz,g);body(c,dt);c.f=f}
function body(c,dt){c.x+=c.vx*dt;c.z+=c.vz*dt;c.hit=0;const s=sin(c.h),k=cos(c.h),E=c.e||1.05;
 for(const o of[E,-E])if(pousse(c.x+s*o,c.z+k*o,c.y,c.r*.9,c)){const px=ps.x,pz=ps.z,l=hypot(px,pz);if(l<1e-6)continue;c.x+=px;c.z+=pz;const nx=px/l,nz=pz/l,vn=-(c.vx*nx+c.vz*nz),lev=(k*nx-s*nz)*Math.sign(o);c.h+=clamp(lev*l/E*.8,-.12,.12);if(vn>0){c.vx+=nx*vn*1.2;c.vz+=nz*vn*1.2;const fr=1-min(.22,vn*.01);c.vx*=fr;c.vz*=fr;c.w+=clamp(lev*vn*.045,-1.2,1.2);c.hit=max(c.hit,vn)}}
 const g=sol(c.x,c.z,c.y),zi=gI;c.vy-=24*dt;c.y+=c.vy*dt;const was=c.gr;
 if(c.y<=g||(was&&c.y-g<.32&&c.vy<2.5&&g>-900)){const v=clamp((g-c.gp)/dt,-14,16);if(!was)c.land=-c.vy;c.vy=was?v:0;c.y=g;c.gr=true;if(zi>=0)c.zn=TZ[zi]}else c.gr=false;if(g>-900)c.gp=g;
 if(c.gr){c.sf=(c.sf||0)+dt;if(c.sf>.4&&g>-900){c.sf=0;c.ok=[c.x,c.y,c.z,c.h]}}else if(c.y<-45||(g<-900&&c.y<(c.ok?.[1]??0)-6)){const o=c.ok;if(o){[c.x,c.y,c.z,c.h]=o;c.vx=c.vz=c.vy=c.w=0;c.gp=c.y;c.gr=true}}
 const F=1.3;if(c.gr){const a=sol(c.x+s*F,c.z+k*F,c.y),b=sol(c.x-s*F,c.z-k*F,c.y),d=sol(c.x-k*.8,c.z+s*.8,c.y),e=sol(c.x+k*.8,c.z-s*.8,c.y),t=min(a,b)<-900||abs(a-b)>2.4?c.pit:Math.atan2(a-b,2*F),r=min(d,e)<-900||abs(d-e)>1.6?0:Math.atan2(d-e,1.6);c.pit+=(t-c.pit)*min(1,dt*13);c.roll=(c.roll||0)+(-r-(c.roll||0))*min(1,dt*12)}else c.pit+=(Math.atan2(c.vy,30)*.6-c.pit)*min(1,dt*2.5);
 // fil d'Ariane : les poursuivants suivent exactement le chemin pris
 const T=c.tr??=[];const l=T[T.length-1];if(c.gr&&(!l||hypot(c.x-l.x,c.z-l.z)>2.5)){T.push({x:c.x,z:c.z,y:c.y,h:c.h});c.tn=(c.tn||0)+1;if(T.length>260)T.shift()}}
