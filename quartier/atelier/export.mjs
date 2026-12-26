import fs from 'fs';import * as T from './three/build/three.module.js';import{modele}from'./modele.js';
const COUL={sabotage:['#1f5c46','#fff'],films:['#c22f2a','#fff'],jeux:['#2b4fd8','#fff'],rien:['#f5b91f','#111'],unreal:['#ea7a35','#111'],outils:['#f09ab8','#111'],maison:['#54b9b0','#111'],archives:['#e9c98f','#111']};
const G=modele(T,COUL);const P=[],plans=[];const buf=[];let off=0;
const v=new T.Vector3(),q=new T.Quaternion(),sc=new T.Vector3();
const va=(o,z)=>{if(o.userData.lieu)z=o.userData.lieu;if(o.userData.plan){o.matrixWorld.decompose(v,q,sc);const e=new T.Euler().setFromQuaternion(q,'YXZ');plans.push({...o.userData.plan,zone:z,pos:v.toArray().map(a=>+a.toFixed(4)),ry:+e.y.toFixed(4)})}
 if(o.isMesh){const g=o.geometry.index?o.geometry:o.geometry;const p=g.attributes.position,n=p.count;const f=new Float32Array(n*3);for(let i=0;i<n;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);f.set([v.x,v.y,v.z],i*3)}
  let ix=g.index?Uint32Array.from(g.index.array):Uint32Array.from({length:n},(_,i)=>i);if(o.matrixWorld.determinant()<0)for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}
  P.push({zone:z||'sol',type:g.type,nature:o.material.nature||'peint',couleur:'#'+o.material.color.getHexString(),v:off,nv:n,ni:ix.length});buf.push(Buffer.from(f.buffer),Buffer.from(ix.buffer));off+=n*12+ix.length*4}
 for(const c of o.children)if(!c.isLineSegments)va(c,z)};va(G,'');
fs.writeFileSync('modele.bin',Buffer.concat(buf));fs.writeFileSync('modele.json',JSON.stringify({pieces:P,plans}));console.log(P.length,'pièces',P.reduce((a,p)=>a+p.ni/3,0),'triangles',plans.length,'plans',off);
