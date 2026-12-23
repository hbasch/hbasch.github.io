/* Pièces partagées entre la maquette calculée et la scène en direct : figurines et voitures.
   pose(geometrie, couleur, x, y, z, rx, ry, rz, groupe) reçoit chaque morceau. */
export const TENUES=[['#d8574a','#2f3a56'],['#3f64c9','#d9c7a3'],['#f0bf45','#3b3f45'],['#4f8a6d','#5b4635'],['#6d5a8c','#24304a'],['#e9e2d2','#7a4a35'],['#c97b3f','#2c4a4f']];
const PEAU=['#e8b892','#c98d62','#8a5a3c','#f0c8a6'],CHEVEUX=['#2b1d16','#6b4226','#c9a15a','#8c8c88','#3a2a22'];
export function figure(T,n,pose,o={}){
 const[haut,bas]=o.tenue||TENUES[n%TENUES.length],peau=PEAU[(n*3+1)%4],chev=CHEVEUX[(n*2+1)%5],robe=n%3===2&&!o.tenue;
 // jambes (groupe 1 et 2), buste (0), bras (3 et 4)
 for(const[k,g]of[[-1,1],[1,2]]){pose(new T.CylinderGeometry(.052,.04,.38,8),robe?peau:bas,k*.062,.21,0,0,0,0,g);pose(new T.BoxGeometry(.075,.05,.15),'#2a2522',k*.062,.025,.025,0,0,0,g)}
 if(robe)pose(new T.CylinderGeometry(.085,.17,.34,12),haut,0,.4,0,0,0,0,0);
 const t=new T.CylinderGeometry(.135,.1,.34,12);t.scale(1,1,.66);pose(t,haut,0,.56,0,0,0,0,0);
 const ep=new T.SphereGeometry(.137,12,6,0,Math.PI*2,0,Math.PI/2);ep.scale(1,.42,.66);pose(ep,haut,0,.73,0,0,0,0,0);
 for(const[k,g]of[[-1,3],[1,4]]){pose(new T.CylinderGeometry(.034,.03,.32,8),haut,k*.158,.58,0,0,0,k*.1,g);pose(new T.SphereGeometry(.035,8,6),peau,k*.176,.41,0,0,0,0,g)}
 pose(new T.CylinderGeometry(.036,.042,.08,8),peau,0,.8,0,0,0,0,0);const te=new T.SphereGeometry(.088,14,10);te.scale(.92,1.12,1);pose(te,peau,0,.91,.005,0,0,0,0);
 if(o.bonnet){const b=new T.SphereGeometry(.1,14,8,0,Math.PI*2,0,Math.PI*.5);b.scale(1,1.15,1.04);pose(b,o.bonnet,0,.93,-.004,-.12,0,0,0);pose(new T.CylinderGeometry(.103,.103,.035,14),o.bonnet,0,.935,-.004,-.12,0,0,0);pose(new T.SphereGeometry(.028,8,6),'#fff',0,1.05,-.02,0,0,0,0)}
 else{const c=new T.SphereGeometry(.097,14,8,0,Math.PI*2,0,Math.PI*.56);c.scale(.98,1.1,1.05);pose(c,chev,0,.925,-.014,-.38,0,0,0);if(robe)pose(new T.SphereGeometry(.05,8,6),chev,0,.95,-.105,0,0,0,0)}
 if(n%4===1)pose(new T.BoxGeometry(.05,.15,.13),'#6b4a34',.215,.36,0,0,0,0,4);
}
export function voiture(T,couleur,pose){
 const prof=(pts,l,b)=>{const s=new T.Shape();s.moveTo(...pts[0]);for(const p of pts.slice(1))p.length>2?s.quadraticCurveTo(...p):s.lineTo(...p);const g=new T.ExtrudeGeometry(s,{depth:l-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:8});g.translate(0,0,-(l-2*b)/2);return g};
 // caisse aux ailes rondes, habitacle, vitres, pare-chocs, phares, roues
 pose(prof([[-.92,.2],[-.95,.36,-.9,.47],[-.72,.53,-.5,.54],[.38,.54],[.78,.52,.9,.42],[.96,.34,.94,.2]],.84,.045),couleur,0,0,0,0,0,0,0);
 pose(prof([[-.62,.53],[-.58,.8,-.36,.84],[.02,.87,.18,.83],[.34,.72,.42,.53]],.72,.05),couleur,0,0,0,0,0,0,0);
 for(const k of[-1,1]){const v=new T.Shape();v.moveTo(-.5,.57);v.quadraticCurveTo(-.46,.77,-.34,.785);v.lineTo(-.1,.79);v.lineTo(-.1,.57);const w=new T.Shape();w.moveTo(-.05,.57);w.lineTo(-.05,.79);w.quadraticCurveTo(.12,.79,.17,.755);w.quadraticCurveTo(.27,.68,.31,.57);for(const q of[v,w]){const g=new T.ExtrudeGeometry(q,{depth:.012,bevelEnabled:false});pose(g,'#53636d',0,0,k>0?.358:-.37,0,0,0,0)}
  for(const x of[-.58,.58]){pose(new T.CylinderGeometry(.185,.185,.12,20),'#25282b',x,.185,k*.375,Math.PI/2,0,0,0);pose(new T.CylinderGeometry(.1,.1,.13,16),'#d8d6cf',x,.185,k*.378,Math.PI/2,0,0,0)}
  const p=new T.SphereGeometry(.062,10,8);p.scale(.5,1,1);pose(p,'#fff3cf',.93,.41,k*.29,0,0,0,0);pose(new T.BoxGeometry(.03,.07,.1),'#b3261e',-.94,.4,k*.3,0,0,0,0)}
 pose(new T.BoxGeometry(.05,.07,.86),'#c9c7c0',.965,.24,0,0,0,0,0);pose(new T.BoxGeometry(.05,.07,.86),'#c9c7c0',-.965,.24,0,0,0,0,0);
 pose(new T.BoxGeometry(.012,.17,.52),'#53636d',.34,.68,0,0,0,.62,0);pose(new T.BoxGeometry(.012,.16,.5),'#53636d',-.6,.69,0,0,0,-.35,0);
}
