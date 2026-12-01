/* Giorgia a Cavallo – mondi: maneggio, spiaggia, bosco, città */
'use strict';
(function(){
const {U,G,mat,mesh,C,V3,TAU,scene}=EQ;
const rnd=U.rnd;
const Q=()=>EQ.hiQ?1:.6;

/* ======================= TEXTURE ======================= */
const TXc={};
const TX=EQ.TX={
  grass(){return TXc.grass||(TXc.grass=EQ.canvasTex(512,512,(g,w,h)=>{
    g.fillStyle='#55823a';g.fillRect(0,0,w,h);
    for(let i=0;i<60;i++){const x=Math.random()*w,y=Math.random()*h,r=30+Math.random()*80;const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,Math.random()<.5?'rgba(120,150,60,.25)':'rgba(40,80,30,.25)');rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(x-r,y-r,2*r,2*r);}
    for(let i=0;i<26000;i++){const hue=80+Math.random()*35,l=22+Math.random()*26;g.strokeStyle=`hsla(${hue},${40+Math.random()*25}%,${l}%,.8)`;g.lineWidth=1;const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(Math.random()-.5)*3,y-2-Math.random()*5);g.stroke();}
    for(let i=0;i<300;i++){g.fillStyle=Math.random()<.5?'rgba(150,130,80,.35)':'rgba(255,255,255,.18)';g.fillRect(Math.random()*w,Math.random()*h,2,2);}
  },1,1));},
  gravel(){return TXc.gravel||(TXc.gravel=EQ.noiseTex('#a69a86',['#8b806e','#c4b9a5','#776c5c','#d6ccb8','#9a8f7c'],14000,512));},
  sand(base){base=base||'#d2b48a';return TXc['s'+base]||(TXc['s'+base]=EQ.noiseTex(base,['rgba(120,90,55,.6)','rgba(255,245,225,.6)','rgba(160,125,85,.5)'],16000,512,1,(g,w,h)=>{g.strokeStyle='rgba(120,90,60,.10)';g.lineWidth=3;for(let y=0;y<h;y+=11){g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=16)g.lineTo(x,y+Math.sin(x*.04+y)*2);g.stroke();}}));},
  wood(col,dark){const k='w'+col;return TXc[k]||(TXc[k]=EQ.canvasTex(256,256,(g,w,h)=>{
    g.fillStyle=col;g.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=32){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x,0,2,h);g.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:255},0,.04)`;g.fillRect(x+2,0,30,h);}
    for(let i=0;i<500;i++){g.strokeStyle=`rgba(0,0,0,${.05+Math.random()*.1})`;g.lineWidth=1;const x=Math.random()*w;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+3,h*.3,x-3,h*.7,x+Math.random()*4,h);g.stroke();}
    for(let i=0;i<8;i++){g.fillStyle='rgba(60,30,10,.35)';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,3,7,0,0,TAU);g.fill();}
  }));},
  plaster(col){const k='p'+col;return TXc[k]||(TXc[k]=EQ.noiseTex(col,['rgba(0,0,0,.08)','rgba(255,255,255,.12)','rgba(80,60,40,.08)'],6000,256,1,(g,w,h)=>{const gr=g.createLinearGradient(0,h,0,h*.75);gr.addColorStop(0,'rgba(60,50,40,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);}));},
  tiles(){return TXc.tiles||(TXc.tiles=EQ.canvasTex(256,256,(g,w,h)=>{
    g.fillStyle='#9c4a2c';g.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=21)for(let x=-(y/21%2)*16;x<w;x+=32){const gr=g.createLinearGradient(x,0,x+32,0);gr.addColorStop(0,'#6e2d18');gr.addColorStop(.5,['#c0603a','#b5583a','#c86d45','#a9502f'][Math.random()*4|0]);gr.addColorStop(1,'#6e2d18');g.fillStyle=gr;g.fillRect(x,y,32,19);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x,y+18,32,3);}
  }));},
  straw(){return TXc.straw||(TXc.straw=EQ.canvasTex(256,256,(g,w,h)=>{g.fillStyle='#c9a85a';g.fillRect(0,0,w,h);
    for(let i=0;i<3000;i++){g.strokeStyle=`hsla(${40+Math.random()*12},${50+Math.random()*30}%,${40+Math.random()*35}%,.9)`;g.lineWidth=1+Math.random();const x=Math.random()*w,y=Math.random()*h,a=Math.random()*TAU,l=6+Math.random()*16;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();}}));},
  concrete(){return TXc.conc||(TXc.conc=EQ.noiseTex('#a3a19b',['rgba(0,0,0,.12)','rgba(255,255,255,.15)'],9000,256,1,(g,w,h)=>{g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.strokeRect(0,0,w,h);}));},
  asphalt(){return TXc.asph||(TXc.asph=EQ.noiseTex('#4a4a4d',['#3c3c3f','#5a5a5e','#2f2f31','#68686b'],22000,512));},
  paving(){return TXc.pav||(TXc.pav=EQ.canvasTex(256,256,(g,w,h)=>{g.fillStyle='#b9b2a6';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=32)for(let x=0;x<w;x+=64){g.fillStyle=`hsl(35,${8+Math.random()*6}%,${66+Math.random()*8}%)`;g.fillRect(x+1+((y/32)%2)*32,y+1,62,30);}g.fillStyle='rgba(0,0,0,.05)';for(let i=0;i<4000;i++)g.fillRect(Math.random()*w,Math.random()*h,1,1);}));},
  cobble(){return TXc.cob||(TXc.cob=EQ.canvasTex(256,256,(g,w,h)=>{g.fillStyle='#4a4540';g.fillRect(0,0,w,h);const s=16;for(let y=0;y<h;y+=s)for(let x=0;x<w;x+=s){const l=34+Math.random()*16;g.fillStyle=`hsl(${25+Math.random()*15},${8+Math.random()*8}%,${l}%)`;g.beginPath();g.ellipse(x+s/2+(Math.random()-.5)*2,y+s/2,s/2-1.2,s/2-1.2,Math.random(),0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.ellipse(x+s/2-2,y+s/2-2,3,2,0,0,TAU);g.fill();}}));},
  leaves(){return TXc.leaves||(TXc.leaves=EQ.canvasTex(256,256,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const l=55+Math.random()*45;g.fillStyle=`hsl(0,0%,${l}%)`;g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,2+Math.random()*4,1+Math.random()*2,Math.random()*TAU,0,TAU);g.fill();}}));},
  bark(){return TXc.bark||(TXc.bark=EQ.canvasTex(128,256,(g,w,h)=>{g.fillStyle='#5b4634';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.strokeStyle=`rgba(${Math.random()<.5?20:120},${Math.random()<.5?15:100},10,.4)`;g.lineWidth=1+Math.random()*3;const x=Math.random()*w;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+6,h*.3,x-6,h*.6,x+Math.random()*8-4,h);g.stroke();}},1,2));},
  forestFloor(){return TXc.ff||(TXc.ff=EQ.noiseTex('#ffffff',['rgba(90,70,40,.35)','rgba(40,60,20,.35)','rgba(255,255,255,.3)','rgba(120,90,50,.3)'],22000,512));},
  sandWhite(){return TXc.sw||(TXc.sw=EQ.noiseTex('#ffffff',['rgba(0,0,0,.18)','rgba(255,255,255,.5)','rgba(120,90,50,.22)'],26000,512,1,(g,w,h)=>{g.strokeStyle='rgba(0,0,0,.05)';g.lineWidth=4;for(let y=0;y<h;y+=14){g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=20)g.lineTo(x,y+Math.sin(x*.03+y*.3)*3);g.stroke();}}));},
  fern(){return TXc.fern||(TXc.fern=EQ.canvasTex(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);for(let f=0;f<7;f++){const a=-Math.PI/2+(f-3)*.32;g.strokeStyle='#2f5a22';g.lineWidth=2;let x=64,y=128;const ex=64+Math.cos(a)*110,ey=128+Math.sin(a)*110;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();for(let k=1;k<14;k++){const t=k/14,px=x+(ex-x)*t,py=y+(ey-y)*t,l=14*(1-t)+3;g.fillStyle=`hsl(${95+Math.random()*20},45%,${25+Math.random()*15}%)`;for(const s of[1,-1]){g.beginPath();g.ellipse(px+Math.cos(a+s*1.3)*l/2,py+Math.sin(a+s*1.3)*l/2,l/2,2.2,a+s*1.3,0,TAU);g.fill();}}}},1,1,true));},
  tuft(){return TXc.tuft||(TXc.tuft=EQ.canvasTex(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);for(let i=0;i<46;i++){const x=20+Math.random()*88,hh=50+Math.random()*75,c=(Math.random()-.5)*40;g.strokeStyle=`hsl(${75+Math.random()*30},${45+Math.random()*20}%,${25+Math.random()*25}%)`;g.lineWidth=2+Math.random()*2;g.beginPath();g.moveTo(x,128);g.quadraticCurveTo(x+c*.3,128-hh*.6,x+c,128-hh);g.stroke();}}));},
  window(wall,shut){const k='win'+wall+shut;return TXc[k]||(TXc[k]=EQ.canvasTex(128,128,(g,w,h)=>{
    g.fillStyle=wall;g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,.06)':'rgba(255,255,255,.08)';g.fillRect(Math.random()*w,Math.random()*h,2,2);}
    g.fillStyle='rgba(255,255,255,.55)';g.fillRect(36,22,56,84);
    const gr=g.createLinearGradient(0,26,0,100);gr.addColorStop(0,'#5d7590');gr.addColorStop(.5,'#2b3644');gr.addColorStop(1,'#1c232c');g.fillStyle=gr;g.fillRect(40,26,48,76);
    g.fillStyle='rgba(255,255,255,.7)';g.fillRect(62,26,4,76);g.fillRect(40,60,48,3);
    g.fillStyle=shut;g.fillRect(18,24,20,80);g.fillRect(90,24,20,80);g.fillStyle='rgba(0,0,0,.25)';for(let y=28;y<102;y+=6){g.fillRect(18,y,20,2);g.fillRect(90,y,20,2);}
    g.fillStyle='#ddd6c8';g.fillRect(32,104,64,6);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(32,110,64,3);
    g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,0,w,3);
  }));},
  shop(wall,name,col){const k='shop'+wall+name;return TXc[k]||(TXc[k]=EQ.canvasTex(256,128,(g,w,h)=>{
    g.fillStyle=wall;g.fillRect(0,0,w,h);g.fillStyle='#3b3029';g.fillRect(14,30,228,98);
    const gr=g.createLinearGradient(0,34,0,128);gr.addColorStop(0,'#8aa3b8');gr.addColorStop(1,'#233040');g.fillStyle=gr;g.fillRect(20,36,150,92);g.fillStyle='#4a3a30';g.fillRect(180,36,56,92);
    g.fillStyle='rgba(255,230,160,.5)';g.fillRect(24,90,140,30);g.fillStyle='#c9a24a';g.fillRect(222,80,4,10);
    g.fillStyle=col;g.fillRect(10,4,236,24);g.fillStyle='#fff';g.font='bold 20px Fredoka, Trebuchet MS, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(name,128,17);
  }));},
  stripes(a,b){const k='str'+a+b;return TXc[k]||(TXc[k]=EQ.canvasTex(128,32,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?a:b;g.fillRect(i*16,0,16,h);}g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,h-4,w,4);}));},
};

/* ======================= HELPER ======================= */
const dummy=new THREE.Object3D(), tc=new THREE.Color();
function inst1(geo,material,arr,cast){
  if(!geo.boundingSphere)geo.computeBoundingSphere();
  const gr=geo.boundingSphere.radius+geo.boundingSphere.center.length();
  const w=new THREE.BufferGeometry();for(const k in geo.attributes)w.setAttribute(k,geo.attributes[k]);if(geo.index)w.setIndex(geo.index);
  const m=new THREE.InstancedMesh(w,material,Math.max(1,arr.length));
  const anyCol=arr.some(a=>a.col!=null);const cen=new V3();let ms=1;
  arr.forEach((a,i)=>{dummy.position.set(a.x,a.y||0,a.z);dummy.rotation.set(a.rx||0,a.ry||0,a.rz||0);
    const s=a.s||1;dummy.scale.set(a.sx||s,a.sy||s,a.sz||s);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);
    ms=Math.max(ms,a.sx||s,a.sy||s,a.sz||s);cen.add(dummy.position);
    if(anyCol){tc.copy(C(a.col!=null?a.col:0xffffff));if(a.cm)tc.multiplyScalar(a.cm);m.setColorAt(i,tc);}});
  if(arr.length)cen.multiplyScalar(1/arr.length);let r=0;arr.forEach(a=>{r=Math.max(r,Math.hypot(a.x-cen.x,(a.y||0)-cen.y,a.z-cen.z));});
  w.boundingSphere=new THREE.Sphere(cen,r+gr*ms);
  m.count=arr.length; m.castShadow=cast!==false; m.receiveShadow=true; return m;
}
function inst(geo,material,arr,cast,cell){
  if(arr.length<40)return inst1(geo,material,arr,cast);
  const cs=cell||80,gs={};arr.forEach(a=>{const k=Math.floor(a.x/cs)+'_'+Math.floor(a.z/cs);(gs[k]=gs[k]||[]).push(a);});
  const g=new THREE.Group();for(const k in gs)g.add(inst1(geo,material,gs[k],cast));return g;
}
EQ.inst=inst;
function blob(r,det,seed,amt){
  let g=new THREE.IcosahedronGeometry(r,det||1); g.deleteAttribute('normal'); g.deleteAttribute('uv');
  g=THREE.BufferGeometryUtils.mergeVertices(g);
  const p=g.attributes.position, v=new V3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=1+(U.noise(v.x*2.1+seed,v.y*2.1+v.z*1.7)-.5)*(amt||.45);p.setXYZ(i,v.x*n,v.y*n,v.z*n);}
  g.computeVertexNormals();
  // uv sferiche per texture foglie
  const uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();uv[i*2]=Math.atan2(v.z,v.x)/TAU+.5;uv[i*2+1]=v.y*.5+.5;}
  g.setAttribute('uv',new THREE.BufferAttribute(uv,2));
  return g;
}
let KIT=null;
function treeKit(){
  if(KIT)return KIT;
  const leaves=TX.leaves(); leaves.repeat.set(3,3);
  const fol=new THREE.MeshStandardMaterial({map:leaves,roughness:.95,color:0xffffff});
  const bark=new THREE.MeshStandardMaterial({map:TX.bark(),roughness:.95});
  const oakC=EQ.merge([[0,6.6,0,2.4],[1.6,6.1,.6,1.9],[-1.5,6.3,-.4,2],[.3,7.6,-1.2,1.9],[-.4,5.6,1.5,1.7],[.9,7.9,.9,1.5],[-1.1,7.5,.6,1.5]].map((b,i)=>EQ.xform(blob(b[3],1,i*3.1),b[0],b[1],b[2])));
  const oakT=EQ.merge([EQ.xform(G.cyl(.22,.38,5.6,9),0,2.8,0),EQ.xform(G.cyl(.08,.15,2.6,6),.7,5.2,0,0,0,-.7),EQ.xform(G.cyl(.08,.14,2.4,6),-.6,5.4,.2,.3,0,.6)]);
  const sprC=EQ.merge([0,1,2,3,4,5,6].map(i=>{const t=i/6,r=2.7*(1-t)+.5,h=2.6;return EQ.xform(blob(1,1,i*2.3,.35),0,2.2+i*1.45,0,0,i,0,r,h/1.6,r);}));
  const sprT=EQ.xform(G.cyl(.14,.3,11,8),0,5.5,0);
  const umbT=EQ.loft([[0,0,0,.32],[.3,3,.1,.26],[.9,6,.2,.22],[1.6,8.6,.3,.17],[1.9,9.6,.3,.14]],9,3);
  const umbC=EQ.merge([[1.9,10.2,.3,2.8],[3.6,9.8,.8,2.2],[.2,9.9,-.6,2.2],[2.4,10.4,-1.8,2],[1.4,10.1,2.2,2]].map((b,i)=>EQ.xform(blob(b[3],1,i*5.3,.3),b[0],b[1],b[2],0,0,0,1,.42,1)));
  const popC=EQ.merge([EQ.xform(blob(1,2,1.7,.3),0,8,0,0,0,0,1.6,5.2,1.6)]);
  const popT=EQ.xform(G.cyl(.15,.28,8,8),0,4,0);
  const palmT=EQ.loft([[0,0,0,.25],[.2,3,0,.2],[.6,6,0,.18],[1.1,8,0,.16]],8,3);
  KIT={fol,bark,oak:[oakT,oakC],spruce:[sprT,sprC],umbrella:[umbT,umbC],poplar:[popT,popC]};
  return KIT;
}
let KITL=null;
function treeKitLow(){if(KITL)return KITL;const K=treeKit();
  const ico=(r,x,y,z,sx,sy,sz)=>EQ.xform(new THREE.IcosahedronGeometry(r,0),x,y,z,0,0,0,sx,sy,sz);
  KITL={fol:K.fol,bark:K.bark,
    oak:[EQ.xform(G.cyl(.25,.38,5.6,5),0,2.8,0),EQ.merge([ico(2.6,0,6.6,0,1.2,1,1.2),ico(1.9,.8,7.6,.5,1,1,1)])],
    spruce:[EQ.xform(G.cyl(.15,.3,4,5),0,2,0),EQ.xform(G.cone(2.6,9,6),0,7,0)],
    umbrella:[EQ.loft([[0,0,0,.3],[1,5,.1,.22],[1.9,9.6,.3,.14]],5,1),EQ.merge([ico(2.8,1.9,10.2,.3,1.6,.45,1.6)])],
    poplar:[EQ.xform(G.cyl(.15,.28,8,5),0,4,0),ico(1.6,0,8,0,1,3.2,1)]};
  return KITL;}
function addTrees(W,type,list,colors,collR,cell,low){
  const K=low?treeKitLow():treeKit();
  const t=inst(K[type][0],K.bark,list.map(a=>({x:a.x,y:a.y||0,z:a.z,ry:a.ry,s:a.s})),true,cell);
  const c=inst(K[type][1],K.fol,list.map((a,i)=>({x:a.x,y:a.y||0,z:a.z,ry:a.ry,s:a.s,col:colors[i%colors.length],cm:.75+Math.random()*.4})),true,cell);
  W.group.add(t,c);
  if(collR)list.forEach(a=>W.colliders.push({x:a.x,z:a.z,r:collR*(a.s||1)}));
}
function tufts(W,list,col){
  const tex=TX.tuft();
  const m=new THREE.MeshStandardMaterial({map:tex,alphaTest:.45,side:THREE.DoubleSide,roughness:1,color:C(col||0xffffff)});
  const g=EQ.merge([EQ.xform(new THREE.PlaneGeometry(.7,.5),0,.25,0),EQ.xform(new THREE.PlaneGeometry(.7,.5),0,.25,0,0,Math.PI/2,0)]);
  const mm=inst(g,m,list,false); W.group.add(mm); return mm;
}
function ground(W,size,tex,rep,y,col){
  const t=tex.clone(); t.needsUpdate=true; t.repeat.set(rep,rep); W.tex.push(t);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(size,size),new THREE.MeshStandardMaterial({map:t,roughness:1,color:C(col||0xffffff)}));
  g.rotation.x=-Math.PI/2; g.position.y=y||0; g.receiveShadow=true; W.group.add(g); return g;
}
function patch(W,x,z,w,d,tex,rep,y,rough){
  const t=tex.clone(); t.needsUpdate=true; t.repeat.set(w/rep,d/rep); W.tex.push(t);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({map:t,roughness:rough==null?1:rough,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));
  m.rotation.x=-Math.PI/2; m.position.set(x,y||.01,z); m.receiveShadow=true; W.group.add(m); return m;
}
function boxT(W,parent,w,h,d,x,y,z,tex,rep,col,rough){ // box con texture scalata
  const t=tex.clone(); t.needsUpdate=true; t.repeat.set(Math.max(w,d)/rep,h/rep); W.tex.push(t);
  return mesh(G.box(w,h,d),new THREE.MeshStandardMaterial({map:t,roughness:rough==null?.9:rough,color:C(col||0xffffff)}),x,y,z,parent);
}
/* terreno con altezza e colori per vertice */
function terrain(W,sx,sz,cx,cz,nx,nz,hf,cf,tex,rep){
  const g=new THREE.PlaneGeometry(sx,sz,nx,nz); g.rotateX(-Math.PI/2);
  const p=g.attributes.position, col=new Float32Array(p.count*3), c=new THREE.Color();
  for(let i=0;i<p.count;i++){const x=p.getX(i)+cx,z=p.getZ(i)+cz;p.setY(i,hf(x,z));cf(x,z,c);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b;}
  g.setAttribute('color',new THREE.BufferAttribute(col,3)); g.computeVertexNormals();
  const t=tex.clone(); t.needsUpdate=true; t.repeat.set(sx/rep,sz/rep); W.tex.push(t);
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:t,vertexColors:true,roughness:1}));
  m.position.set(cx,0,cz); m.receiveShadow=true; W.group.add(m); return m;
}
function sign(W,text,x,y,z,ry,w,h,bg,fg){
  const t=EQ.labelTex(text,{bg:bg||'#2f4d2a',fg:fg||'#fff',w:1024,h:Math.max(64,Math.round(1024*h/w)),radius:12,font:'bold 90px Fredoka, Trebuchet MS, sans-serif'}); W.tex.push(t);
  const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.6}),x,y,z,W.group);m.rotation.y=ry||0;
  const b=mesh(G.box(w+.1,h+.1,.05),mat(0x4a3420,.8),0,0,-.03,m);
  return m;
}
/* staccionata in legno lungo una polilinea */
function woodFence(W,pts,opt){
  opt=Object.assign({h:1.2,rails:3,col:0x8a6a48,post:2.5,coll:true,white:false},opt||{});
  const geos=[];
  for(let k=0;k<pts.length-1;k++){
    const [ax,az]=pts[k],[bx,bz]=pts[k+1],L=Math.hypot(bx-ax,bz-az),a=Math.atan2(bz-az,bx-ax),n=Math.max(1,Math.round(L/opt.post));
    for(let i=0;i<=n;i++){const t=i/n;geos.push(EQ.xform(G.box(.14,opt.h+.1,.14),ax+(bx-ax)*t,(opt.h+.1)/2,az+(bz-az)*t,0,-a,0));}
    for(let r=0;r<opt.rails;r++){const y=opt.h*(r+1)/opt.rails-.05;geos.push(EQ.xform(G.box(L,.12,.05),(ax+bx)/2,y,(az+bz)/2,0,-a,0));}
    if(opt.coll){W.colliders.push({x:(ax+bx)/2,z:(az+bz)/2,hx:L/2,hz:.12,rot:a,fence:true,h:opt.h});}
    if(opt.jump)W.jumps.push({ax,az,bx,bz,h:opt.h});
  }
  const m=mesh(EQ.merge(geos),opt.white?mat(0xf4f4f0,.6):new THREE.MeshStandardMaterial({map:TX.wood('#'+opt.col.toString(16).padStart(6,'0')),roughness:.85}),0,0,0,W.group);
  return m;
}
function roofGeo(w,d,h,alongZ){ // tetto a capanna: colmo lungo x (o z)
  const a=alongZ?w:d, L=alongZ?d:w;
  const sh=new THREE.Shape(); sh.moveTo(-a/2,0); sh.lineTo(a/2,0); sh.lineTo(0,h); sh.closePath();
  const g=new THREE.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false}); g.translate(0,0,-L/2);
  const uv=g.attributes.uv; for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.35,uv.getY(i)*.35);
  if(!alongZ)g.rotateY(Math.PI/2);
  return g;
}
EQ.roofGeo=roofGeo;
/* nastro (strada/sentiero) lungo una curva */
function ribbon(W,pts,width,tex,y,rep,col,rough){
  const curve=new THREE.CatmullRomCurve3(pts.map(p=>new V3(p[0],0,p[1])),false,'centripetal');
  const L=curve.getLength(),n=Math.max(2,Math.round(L/2)),S=curve.getSpacedPoints(n);
  const pos=[],uv=[],idx=[];let acc=0;
  for(let i=0;i<=n;i++){const a=S[Math.max(0,i-1)],b=S[Math.min(n,i+1)];const dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1;const nx=-dz/l,nz=dx/l;
    if(i)acc+=S[i].distanceTo(S[i-1]);const hy=(W.height?W.height(S[i].x,S[i].z):0)+(y||.03);
    pos.push(S[i].x+nx*width/2,hy,S[i].z+nz*width/2,S[i].x-nx*width/2,hy,S[i].z-nz*width/2);uv.push(0,acc/rep,width/rep,acc/rep);}
  for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const t=tex.clone();t.needsUpdate=true;W.tex.push(t);
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:t,roughness:rough==null?1:rough,color:C(col||0xffffff),polygonOffset:true,polygonOffsetFactor:-2}));m.receiveShadow=true;W.group.add(m);
  W.paths=W.paths||[];W.paths.push({pts:S,w:width});
  return {mesh:m,pts:S,curve};
}
EQ.ribbon=ribbon;
/* griglia spaziale per distanze da percorsi */
function pathIndex(lists,cell){
  cell=cell||10;const g=new Map();
  lists.forEach(L=>L.forEach(p=>{const k=Math.floor(p.x/cell)+','+Math.floor(p.z/cell);if(!g.has(k))g.set(k,[]);g.get(k).push(p);}));
  return function(x,z,maxR){maxR=maxR||12;const r=Math.ceil(maxR/cell);const cx=Math.floor(x/cell),cz=Math.floor(z/cell);let b=1e9;
    for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const L=g.get((cx+i)+','+(cz+j));if(!L)continue;for(const p of L){const d=(p.x-x)**2+(p.z-z)**2;if(d<b)b=d;}}
    return Math.min(Math.sqrt(b),maxR+cell);};
}
EQ.pathIndex=pathIndex;
const fieldTex={
  wheat:()=>TXc.wheat||(TXc.wheat=EQ.canvasTex(256,256,(g,w,h)=>{g.fillStyle='#c9a64a';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.strokeStyle=`hsl(${42+Math.random()*10},${55+Math.random()*25}%,${45+Math.random()*25}%)`;const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(Math.random()-.5)*2,y-4-Math.random()*6);g.stroke();}})),
  plowed:()=>TXc.plow||(TXc.plow=EQ.canvasTex(256,256,(g,w,h)=>{g.fillStyle='#6b4a30';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=8){g.fillStyle='rgba(40,25,15,.45)';g.fillRect(0,y,w,3);}for(let i=0;i<3000;i++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,.15)':'rgba(255,220,180,.1)';g.fillRect(Math.random()*w,Math.random()*h,2,2);}})),
  alfalfa:()=>TXc.alf||(TXc.alf=EQ.canvasTex(256,256,(g,w,h)=>{g.fillStyle='#5f8f35';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){g.fillStyle='rgba(30,60,20,.35)';g.fillRect(0,y,w,6);}for(let i=0;i<4000;i++){g.fillStyle=`hsla(${80+Math.random()*30},50%,${30+Math.random()*20}%,.7)`;g.fillRect(Math.random()*w,Math.random()*h,2,3);}})),
};
function field(W,x,z,w,d,kind,ry){const t=fieldTex[kind]().clone();t.needsUpdate=true;t.repeat.set(w/10,d/10);W.tex.push(t);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({map:t,roughness:1,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));m.rotation.x=-Math.PI/2;m.rotation.z=ry||0;m.position.set(x,.025,z);m.receiveShadow=true;W.group.add(m);return m;}
EQ.field=field;
/* portale verso un'altra località: cartello ai bordi */
const PNAME={home:'🏡 CASA MIA',show:'🏆 CONCORSO',yard:'🏠 MANEGGIO',beach:'🏖️ SPIAGGIA',city:'🏙️ CITTÀ',forest:'🌲 BOSCO'};
function portal(W,to,x,z,inH){
  W.portals=W.portals||[];W.portals.push({to,x,z,inH});
  const y=W.height(x,z);const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=inH;W.group.add(g);
  const wd=new THREE.MeshStandardMaterial({map:TX.wood('#7a5230'),roughness:.8});
  for(const sd of [-1,1])mesh(G.box(.3,3.6,.3),wd,sd*4,1.8,0,g);
  mesh(G.box(8.6,.4,.35),wd,0,3.6,0,g);
  const t=EQ.labelTex(PNAME[to],{bg:'#3a2a18',w:512,h:110,font:'bold 62px Fredoka, Trebuchet MS, sans-serif'});W.tex.push(t);
  const sg=mesh(new THREE.PlaneGeometry(4.6,1),new THREE.MeshStandardMaterial({map:t,roughness:.6}),0,3.1,-.2,g);sg.rotation.y=Math.PI;
  const sg2=mesh(new THREE.PlaneGeometry(4.6,1),new THREE.MeshStandardMaterial({map:t,roughness:.6}),0,3.1,.2,g);
  const fl=new THREE.Mesh(new THREE.CylinderGeometry(4,4,.1,24,1,true),new THREE.MeshBasicMaterial({color:0xffe08a,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));fl.position.y=.06;g.add(fl);
}
EQ.portal=portal;
function newWorld(name){
  const W={name,group:new THREE.Group(),colliders:[],jumps:[],items:[],tex:[],updaters:[],spots:{},dyn:[]};
  scene.add(W.group);
  W.height=()=>0; W.surface=()=>'grass'; W.water=()=>-99;
  W.update=(dt,t,p)=>{for(const u of W.updaters)u(dt,t,p);};
  W.dispose=()=>{scene.remove(W.group);W.group.traverse(o=>{if(o.geometry)o.geometry.dispose();});W.tex.forEach(t=>t.dispose());EQ.stopLoops();};
  return W;
}
EQ.addTrees=addTrees;
/* periferia: tanti alberi sparsi (a gruppi) e qualche campo oltre la zona di gioco */
function outskirts(W,o){o=Object.assign({r0:500,r1:2900,n:1800,type:'oak',cols:[0x6e9a3e,0x7aa64a,0x5f8a34,0x8ab456],fields:14,ok:null,y:null,clump:true},o||{});
  const L=[],rr=U.rng(77);let k=0;
  while(L.length<o.n*Q()&&k<o.n*8){k++;const a=rr()*TAU,r=o.r0+Math.sqrt(rr())*(o.r1-o.r0);let x=Math.cos(a)*r,z=Math.sin(a)*r;
    if(o.ok&&!o.ok(x,z))continue;const m=o.clump?1+(rr()*4|0):1;
    for(let j=0;j<m;j++){const xx=x+(rr()-.5)*24,zz=z+(rr()-.5)*24;if(o.ok&&!o.ok(xx,zz))continue;L.push({x:xx,z:zz,y:o.y?o.y(xx,zz)-.2:0,s:.8+rr()*.6,ry:rr()*TAU});}}
  addTrees(W,o.type,L,o.cols,.45,450,true);
  if(o.fields){const kinds=['wheat','plowed','alfalfa'];for(let i=0;i<o.fields;i++){const a=rr()*TAU,r=o.r0+120+rr()*(o.r1-o.r0-300);const x=Math.cos(a)*r,z=Math.sin(a)*r;if(o.ok&&!o.ok(x,z))continue;field(W,x,z,80+rr()*90,60+rr()*80,kinds[i%3],rr()*.6-.3);}}
}
EQ.outskirts=outskirts;

/* ======================= ACQUA (shader) ======================= */
EQ.shoreX=z=>30+4*Math.sin(z*.03)+2*Math.sin(z*.11);
function makeWater(geo,o){
  o=Object.assign({beach:0,amp:.1,alpha:.85,shallow:0x3aa7b4,deep:0x0b4566,sky:0xa8cbe6},o||{});
  const uniforms=THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{time:{value:0},sunDir:{value:new V3()},shallow:{value:C(o.shallow)},deep:{value:C(o.deep)},skyC:{value:C(o.sky)},amp:{value:o.amp},beach:{value:o.beach},alpha:{value:o.alpha}}]);
  const common=`uniform float time; uniform float amp; uniform float beach;
    float shoreX(float z){return 30.0+4.0*sin(z*0.03)+2.0*sin(z*0.11);}
    float waveH(vec2 p){float d=beach>0.5?p.x-shoreX(p.y):12.0;float a=amp*smoothstep(-1.0,20.0,d);
      float h=sin(p.x*0.35-time*1.6+sin(p.y*0.1))*a+sin(p.y*0.42+p.x*0.2+time*1.1)*a*0.6+sin((p.x+p.y)*1.1-time*2.3)*a*0.25;
      if(beach>0.5){float ph=fract(d*0.07+time*0.12);h+=amp*1.4*smoothstep(0.82,1.0,ph)*smoothstep(0.0,5.0,d)*(1.0-smoothstep(12.0,40.0,d));}
      return h;}`;
  const m=new THREE.ShaderMaterial({uniforms,transparent:true,depthWrite:false,fog:true,
    vertexShader:common+`varying vec3 vW; varying vec3 vN;
      #include <fog_pars_vertex>
      void main(){vec4 w=modelMatrix*vec4(position,1.0);float e=0.4;float h=waveH(w.xz);
        float hx=waveH(w.xz+vec2(e,0.0)),hz=waveH(w.xz+vec2(0.0,e));
        vN=normalize(vec3(-(hx-h)/e,1.0,-(hz-h)/e));w.y+=h;vW=w.xyz;
        vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader:common+`uniform vec3 shallow; uniform vec3 deep; uniform vec3 skyC; uniform vec3 sunDir; uniform float alpha;
      varying vec3 vW; varying vec3 vN;
      #include <fog_pars_fragment>
      void main(){
        vec3 n=normalize(vN+vec3(sin(vW.x*3.1+time*2.0)*0.05+sin(vW.z*2.3-time*1.7)*0.04+sin((vW.x-vW.z)*7.0+time*3.3)*0.02,0.0,cos(vW.z*2.7+time*1.3)*0.05+sin((vW.x+vW.z)*4.0-time*3.0)*0.03));
        vec3 V=normalize(cameraPosition-vW);
        float fres=pow(1.0-max(dot(n,V),0.0),4.0)*0.85+0.05;
        float d=beach>0.5?vW.x-shoreX(vW.z):6.0;
        vec3 base=mix(shallow,deep,smoothstep(1.0,45.0,d));
        vec3 col=mix(base,skyC,fres);
        vec3 R=reflect(-V,n);float spec=pow(max(dot(R,normalize(sunDir)),0.0),220.0)*4.0+pow(max(dot(R,normalize(sunDir)),0.0),30.0)*0.15;
        col+=vec3(1.0,0.95,0.85)*spec;
        float foam=0.0;
        if(beach>0.5){float ph=fract(d*0.07+time*0.12);
          foam=smoothstep(1.8,0.0,d)*(0.65+0.35*sin(vW.z*1.3+time*1.5+sin(vW.x*3.0)));
          foam+=smoothstep(0.9,1.0,ph)*smoothstep(1.0,4.0,d)*(1.0-smoothstep(12.0,30.0,d))*(0.55+0.45*sin(vW.z*0.8+time));
          foam*=0.75+0.25*sin(vW.z*5.0+vW.x*3.0+time*2.0);}
        foam=clamp(foam,0.0,1.0);
        col=mix(col,vec3(0.96,0.97,0.98),foam);
        float a=beach>0.5?clamp(smoothstep(-0.6,3.0,d)*0.9+0.1,0.0,1.0):alpha;
        a=max(a,foam*smoothstep(-0.8,0.0,d));
        if(beach>0.5)a*=smoothstep(-1.2,-0.2,d);
        gl_FragColor=vec4(col,a);
        #include <tonemapping_fragment>
        #include <encodings_fragment>
        #include <fog_fragment>
      }`});
  const w=new THREE.Mesh(geo,m); w.renderOrder=1;
  w.onBeforeRender=()=>{uniforms.time.value=performance.now()/1000;uniforms.sunDir.value.copy(EQ.sunDir);};
  return w;
}

/* ======================= OSTACOLI (salto) ======================= */
const RAILCOL=[[0xd62828,0xffffff],[0x1d4ed8,0xffffff],[0x16a34a,0xffffff],[0xf59e0b,0x1e3a8a],[0x9333ea,0xffffff],[0xe11d48,0xfacc15],[0x0891b2,0xffffff],[0x111827,0xfacc15],[0xea580c,0xffffff]];
const railMats={};
function railMat(a,b){const k=a+'_'+b;if(!railMats[k]){const t=EQ.canvasTex(4,64,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle='#'+(i%2?b:a).toString(16).padStart(6,'0');g.fillRect(0,i*8,w,8);}});railMats[k]=new THREE.MeshStandardMaterial({map:t,roughness:.45});}return railMats[k];}
function numSprite(n){
  const t=EQ.canvasTex(128,128,(g)=>{g.fillStyle='#fff';g.beginPath();g.arc(64,64,58,0,TAU);g.fill();g.lineWidth=8;g.strokeStyle='#2f6b33';g.stroke();g.fillStyle='#2f6b33';g.font='bold 76px Fredoka, Trebuchet MS, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,64,70);});
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t}));s.scale.set(.8,.8,1);return s;
}
EQ.buildObstacle=function(parent,d,idx){
  const [x,z,deg,type,h]=d, th=deg*EQ.D2R, W=4;
  const g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=th; parent.add(g);
  const cols=RAILCOL[idx%RAILCOL.length], rm=railMat(cols[0],cols[1]);
  const planes=[], pdz=type==='o'?[-.6,.6]:[0], maxH=h+(type==='o'?.05:0);
  const white=mat(0xf6f6f2,.5);
  pdz.forEach((dz,pi)=>{
    const ph=h+(pi===1?.05:0);
    for(const s of [-1,1]){mesh(G.box(.13,ph+.45,.13),white,s*(W/2+.1),(ph+.45)/2,dz,g);mesh(G.box(.17,.08,.17),mat(cols[0],.5),s*(W/2+.1),ph+.49,dz,g);}
    let top=null;
    for(let y=ph,ri=0;y>.22;y-=.32,ri++){
      const r=mesh(G.cyl(.055,.055,W,12),rm,0,y,dz,g); r.rotation.z=Math.PI/2;
      if(ri===0){top=r;r.userData.base={p:r.position.clone(),r:r.rotation.clone()};}
      for(const s of [-1,1])mesh(G.box(.1,.06,.12),mat(0x999999,.4,.6),s*(W/2-.02),y-.06,dz,g);
    }
    planes.push({dz,h:ph,rail:top});
  });
  mesh(G.cyl(.06,.06,W,10),rm,0,.07,pdz[0]-.35,g).rotation.z=Math.PI/2;
  const dep=type==='o'?1.9:.6;
  for(const s of [-1,1]){
    const wx=s*(W/2+.65);
    mesh(G.box(.1,maxH+.7,.1),white,wx+s*.45,(maxH+.7)/2,0,g);
    mesh(G.box(.9,.09,dep),mat(cols[0],.5),wx,maxH+.35,0,g);
    mesh(G.box(.9,.09,dep),mat(cols[0],.5),wx,(maxH+.35)*.5,0,g);
    for(const dd of [dep/2,-dep/2]){const di=mesh(G.box(1.26,.07,.06),white,wx,(maxH+.35)*.72,dd,g);di.rotation.z=s*.6;}
    const fx=s*(W/2+1.1);
    mesh(G.cyl(.02,.02,.7,6),mat(0x444444,.5),fx,maxH+1.4,0,g);
    mesh(G.box(.02,.24,.34),mat(s<0?0xe11d48:0xffffff,.7),fx,maxH+1.6,-.17,g);
    mesh(G.box(.7,.35,.5),mat(0x8a5a2b,.8),wx,.17,-dep/2-.45,g);
    const fl=mesh(G.sph(.32,10,8),mat(idx%2?0xff6fa8:0xffd23f,.8),wx,.42,-dep/2-.45,g);fl.scale.y=.6;
  }
  const ns=numSprite(idx+1); ns.position.set(W/2+.65,maxH+1.25,0); g.add(ns);
  return {g,th,fwd:new V3(Math.sin(th),0,Math.cos(th)),right:new V3(-Math.cos(th),0,Math.sin(th)),pos:new V3(x,0,z),planes,done:false,faulted:false,num:idx+1,W,type,h};
};

/* scuderia aggiuntiva con cavalli che si affacciano */
function stableBlock(W,cx,cz,ry,n){
  const g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=ry;W.group.add(g);
  const bw=4,D=4.5,L=n*bw,x0=-L/2;
  const plaster=TX.plaster('#efe6d6'),woodT=TX.wood('#8a5a34'),woodD=TX.wood('#6b4226'),tiles=TX.tiles();
  const st=TX.straw().clone();st.needsUpdate=true;st.repeat.set(L/2.5,D/2.5);W.tex.push(st);
  const f=mesh(new THREE.PlaneGeometry(L,D),new THREE.MeshStandardMaterial({map:st,roughness:1}),0,.03,D/2,g);f.rotation.x=-Math.PI/2;
  const ct=TX.concrete().clone();ct.needsUpdate=true;ct.repeat.set(L/3,1);W.tex.push(ct);
  const pc=mesh(new THREE.PlaneGeometry(L+2,3),new THREE.MeshStandardMaterial({map:ct,roughness:.9}),0,.025,-1.5,g);pc.rotation.x=-Math.PI/2;
  boxT(W,g,L+.3,3.2,.3,0,1.6,D+.15,plaster,3);for(const x of [x0-.15,-x0+.15])boxT(W,g,.3,3.2,D+.3,x,1.6,D/2,plaster,3);
  const wood=[],bars=[],pl=[];
  for(let i=0;i<n;i++){const bx=x0+bw*(i+.5);
    if(i>0){const x=x0+bw*i;wood.push(EQ.xform(G.box(.1,1.4,D),x,.7,D/2));for(let z=.15;z<D;z+=.16)bars.push(EQ.xform(G.cyl(.012,.012,1,4),x,1.9,z));}
    for(const sd of [-1,1]){const w=(bw-1.5)/2,x=bx+sd*(.75+w/2);wood.push(EQ.xform(G.box(w,1.35,.12),x,.675,0));for(let xx=x-w/2+.08;xx<x+w/2;xx+=.14)bars.push(EQ.xform(G.cyl(.012,.012,1,4),xx,1.85,0));}
    wood.push(EQ.xform(G.box(1.46,1.3,.08),bx,.68,-.02));pl.push(EQ.xform(G.box(bw,.8,.2),bx,2.82,0));
    if(Math.random()<.88){const def=Object.assign({},EQ.pick(EQ.OTHER_COATS),{socks:[0,0,0,0]});const nm=EQ.pick(EQ.HORSE_NAMES);
      const h=EQ.buildHorseHead(def);h.name=nm;h.root.position.set(bx,1.38,1.55);h.root.rotation.y=Math.PI;g.add(h.root);h.lx=.15;W.heads.push(h);
      const nt=EQ.labelTex(nm,{bg:'#f6efe0',fg:'#4a2a14',w:256,h:80,radius:10,font:'bold 44px Fredoka, Trebuchet MS, sans-serif',border:'#8a5a34'});W.tex.push(nt);
      const np=mesh(new THREE.PlaneGeometry(.9,.28),new THREE.MeshStandardMaterial({map:nt,roughness:.6}),bx,2.7,-.11,g);np.rotation.y=Math.PI;}}
  mesh(EQ.merge(bars),mat(0x2c2c2c,.4,.7),0,0,0,g);mesh(EQ.merge(wood),new THREE.MeshStandardMaterial({map:woodD,roughness:.85}),0,0,0,g);mesh(EQ.merge(pl),new THREE.MeshStandardMaterial({map:plaster,roughness:.9}),0,0,0,g);
  {const z0=-2.8,z1=D+.9,zr=(z0+z1)/2,yr=4.9,ye=3.05;
   for(const [za,zb] of [[z0,zr],[z1,zr]]){const Lr=Math.hypot(zb-za,yr-ye),a=Math.atan2(yr-ye,zb-za);const r=boxT(W,g,L+1.6,.12,Lr,0,(ye+yr)/2,(za+zb)/2,tiles,2.2);r.rotation.x=-a;}
   g.updateMatrixWorld(true);for(let x=x0;x<=-x0+.01;x+=bw){mesh(G.box(.2,3.05,.2),new THREE.MeshStandardMaterial({map:woodT,roughness:.8}),x,1.52,-2.6,g);const wp=g.localToWorld(new V3(x,0,-2.6));W.colliders.push({x:wp.x,z:wp.z,r:.2});}
   mesh(G.box(L+1.6,.25,.2),new THREE.MeshStandardMaterial({map:woodT,roughness:.8}),0,3.0,-2.6,g);}
  g.updateMatrixWorld(true);const c=g.localToWorld(new V3(0,0,D/2));
  W.colliders.push({x:c.x,z:c.z,hx:L/2+.3,hz:D/2+.2,rot:ry});
  return {g,front:g.localToWorld(new V3(0,0,-1.4))};
}
/* ======================= MANEGGIO ======================= */
EQ.buildYard=function(){
  const W=newWorld('yard');
  W.sky={elev:38,azim:140,turb:3.5,ray:1.3,fog:0xb3c8d8,near:90,far:480};
  const grp=W.group;
  ground(W,8000,TX.grass(),1280);
  // zone
  patch(W,-14,14,76,34,TX.gravel(),5,.012);
  patch(W,0,-4,8,10,TX.gravel(),5,.012);
  const A={cx:-20,cz:-54,hx:52,hz:42}; W.spots.arena=A;
  patch(W,A.cx,A.cz,A.hx*2,A.hz*2,TX.sand(),4,.02,1);
  const M2=10;W.water=(x,z)=>W.lake&&Math.hypot(x-W.lake.x,z-W.lake.z)<W.lake.r?W.lake.lvl:-99;
  W.surface=(x,z)=>{
    if(W.lake&&Math.hypot(x-W.lake.x,z-W.lake.z)<W.lake.r)return'water';
    if(Math.abs(x-A.cx)<A.hx&&Math.abs(z-A.cz)<A.hz)return'sand';
    if(x>-79&&x<-11&&z>-190&&z<-110)return'sand';
    if(x>-82&&x<42&&z>-378&&z<-242)return(x>-82+M2&&x<42-M2&&z>-378+M2&&z<-242-M2)?'sand':'grass';
    if(x>-52&&x<24&&z>-3&&z<31)return'hard';
    if(Math.abs(x-24)<16&&Math.abs(z-45)<7)return'hard';
    if((x>45&&x<75&&z>37&&z<53)||(x>53&&x<75&&z>5&&z<31)||(x>53&&x<75&&z>-39&&z<-9))return'dirt';
    if(W.roadD){if(idxNr(x,z)<4)return'hard';if(idxEWr(x,z)<3)return'dirt';}
    return'grass';
  };
  let idxNr=()=>99,idxEWr=()=>99;
  // recinto campo
  const fw=mat(0xf6f6f2,.55);
  {const geos=[];const ax=A.hx,az=A.hz;
   const seg=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1),n=Math.round(L/3);for(let i=0;i<=n;i++){const t=i/n;geos.push(EQ.xform(G.box(.15,1.3,.15),A.cx+x1+(x2-x1)*t,.65,A.cz+z1+(z2-z1)*t));}
     for(const y of [.5,.95])geos.push(EQ.xform(G.box(L,.13,.07),A.cx+(x1+x2)/2,y,A.cz+(z1+z2)/2,0,-a,0));
     W.colliders.push({x:A.cx+(x1+x2)/2,z:A.cz+(z1+z2)/2,hx:L/2,hz:.15,rot:a,fence:true,h:1.1});};
   seg(-ax,-az,ax,-az);seg(-ax,-az,-ax,az);seg(ax,-az,ax,az);seg(-ax,az,-3.5,az);seg(3.5,az,ax,az);
   mesh(EQ.merge(geos),fw,0,0,0,grp);
   // cancello del campo (chiuso solo in gara)
   const gate=new THREE.Group();grp.add(gate);for(const y of [.5,.95])mesh(G.box(7,.13,.07),mat(0xc0392b,.5),A.cx,y,A.cz+az,gate);
   W.arenaGate=gate; gate.visible=false; W.gateColl={x:A.cx,z:A.cz+az,hx:3.5,hz:.15,off:true,h:1.1}; W.colliders.push(W.gateColl);
   const words=['EQUITAPP','CIRCOLO IPPICO','SCUDERIA','SALTO OSTACOLI','BRAVA!','GRAN PREMIO'];const bc=['#2f6b33','#c0392b','#1d4ed8','#7c3aed','#d97706','#0f766e'];
   let k=0;const board=(x,z,ry)=>{const t=EQ.labelTex(words[k%6],{bg:bc[k%6],w:512,h:96,radius:6,font:'bold 54px Fredoka, Trebuchet MS, sans-serif'});k++;W.tex.push(t);const m=mesh(new THREE.PlaneGeometry(4,.75),new THREE.MeshStandardMaterial({map:t,roughness:.6}),x,.45,z,grp);m.rotation.y=ry;};
   for(let x=-ax+8;x<=ax-8;x+=12)board(A.cx+x,A.cz-az+.08,0);
   for(let z=-az+8;z<=az-8;z+=12){board(A.cx-ax+.08,A.cz+z,Math.PI/2);board(A.cx+ax-.08,A.cz+z,-Math.PI/2);}
  }
  W.spots.gateIn={x:A.cx,z:A.cz+A.hz+3};
  /* ---- scuderia con box ---- */
  const SB={x0:-60,x1:-20,z0:18,z1:23,n:10}; const bw=(SB.x1-SB.x0)/SB.n;
  const plaster=TX.plaster('#efe6d6'), woodT=TX.wood('#8a5a34'), woodD=TX.wood('#6b4226');
  patch(W,(SB.x0+SB.x1)/2,(SB.z0+SB.z1)/2,SB.x1-SB.x0,SB.z1-SB.z0,TX.straw(),2.5,.03);
  patch(W,(SB.x0+SB.x1)/2,16.2,SB.x1-SB.x0+2,3.6,TX.concrete(),3,.025,.9);
  boxT(W,grp,SB.x1-SB.x0+.3,3.2,.3,(SB.x0+SB.x1)/2,1.6,SB.z1+.15,plaster,3);
  for(const x of [SB.x0-.15,SB.x1+.15])boxT(W,grp,.3,3.2,SB.z1-SB.z0+.3,x,1.6,(SB.z0+SB.z1)/2,plaster,3);
  const bars=[], woodGeos=[], plGeos=[];
  W.spots.boxes=[];
  for(let i=0;i<SB.n;i++){
    const cx=SB.x0+bw*(i+.5);
    if(i>0){const x=SB.x0+bw*i;woodGeos.push(EQ.xform(G.box(.1,1.4,SB.z1-SB.z0),x,.7,(SB.z0+SB.z1)/2));
      for(let z=SB.z0+.15;z<SB.z1;z+=.14)bars.push(EQ.xform(G.cyl(.012,.012,1,5),x,1.9,z));
      woodGeos.push(EQ.xform(G.box(.12,.08,SB.z1-SB.z0),x,2.42,(SB.z0+SB.z1)/2));}
    // fronte: legno basso + sbarre, porta al centro
    const dw=1.5;
    for(const s of [-1,1]){const w=(bw-dw)/2,x=cx+s*(dw/2+w/2);woodGeos.push(EQ.xform(G.box(w,1.35,.12),x,.675,SB.z0));
      for(let xx=x-w/2+.08;xx<x+w/2;xx+=.13)bars.push(EQ.xform(G.cyl(.012,.012,1,5),xx,1.85,SB.z0));
      woodGeos.push(EQ.xform(G.box(w,.08,.14),x,2.38,SB.z0));}
    plGeos.push(EQ.xform(G.box(bw,.8,.2),cx,2.82,SB.z0));
    // porta (anta bassa) con cardine a sinistra
    const door=new THREE.Group(); door.position.set(cx-dw/2,0,SB.z0-.02); grp.add(door);
    const dp=boxT(W,door,dw-.04,1.3,.08,dw/2,.68,0,woodD,1.2);
    mesh(G.box(dw-.1,.06,.1),mat(0x2b2b2b,.4,.6),dw/2,1.2,-.01,door);
    mesh(G.box(.05,.05,.12),mat(0x999999,.3,.8),dw-.15,.9,-.06,door);
    // targhetta nome
    const hd=EQ.HORSES[i];
    const nt=EQ.labelTex(hd.name,{bg:'#f6efe0',fg:'#4a2a14',w:256,h:80,radius:10,font:'bold 44px Fredoka, Trebuchet MS, sans-serif',border:'#8a5a34'});W.tex.push(nt);
    const np=mesh(new THREE.PlaneGeometry(.9,.28),new THREE.MeshStandardMaterial({map:nt,roughness:.6}),cx,2.7,SB.z0-.11,grp);np.rotation.y=Math.PI;W.boxTags=W.boxTags||[];W.boxTags[i]=np;
    // mangiatoia, fieno, secchio
    mesh(G.box(.7,.4,.45),mat(0x9a9a95,.8),cx+bw/2-.5,1.0,SB.z0+.35,grp);
    const hay=mesh(G.sph(.3,10,8),new THREE.MeshStandardMaterial({map:TX.straw(),color:C(0xd6c070),roughness:1}),cx+bw/2-.5,1.18,SB.z0+.35,grp);hay.scale.set(1,.45,.7);hay.visible=false;
    const bucket=mesh(G.cyl(.17,.14,.32,14),mat(0x1d1d1d,.5),cx-bw/2+.4,.16,SB.z1-.4,grp);
    mesh(G.cyl(.155,.155,.01,14),new THREE.MeshStandardMaterial({color:C(0x5a7a8a),roughness:.1,metalness:.2}),cx-bw/2+.4,.29,SB.z1-.4,grp);
    W.spots.boxes.push({i,cx,door,hay,horse:{x:cx,z:SB.z0+1.9,h:Math.PI},front:{x:cx,z:SB.z0-1.3},out:{x:cx,z:SB.z0-2.8}});
  }
  mesh(EQ.merge(bars),mat(0x2c2c2c,.4,.7),0,0,0,grp);
  mesh(EQ.merge(woodGeos),new THREE.MeshStandardMaterial({map:woodT,roughness:.85}),0,0,0,grp);
  mesh(EQ.merge(plGeos),new THREE.MeshStandardMaterial({map:plaster,roughness:.9}),0,0,0,grp);
  // tetto a due falde con portico
  const tiles=TX.tiles();
  const roofW=SB.x1-SB.x0+1.6;
  {const z0=14.2,z1=SB.z1+.9,zr=(z0+z1)/2,yr=4.9,ye=3.05;
   for(const [za,zb] of [[z0,zr],[z1,zr]]){const L=Math.hypot(zb-za,yr-ye),a=Math.atan2(yr-ye,zb-za);
     const r=boxT(W,grp,roofW,.12,L,(SB.x0+SB.x1)/2,(ye+yr)/2,(za+zb)/2,tiles,2.2);r.rotation.x=-a;}
   for(const x of [SB.x0-.15,SB.x1+.15]){const sh=new THREE.Shape();sh.moveTo(SB.z0-1.2,3.05);sh.lineTo(zr,yr);sh.lineTo(SB.z1+.3,3.1);sh.lineTo(SB.z0-1.2,3.05);
     const gg=new THREE.ShapeGeometry(sh);const m=mesh(gg,new THREE.MeshStandardMaterial({map:plaster,side:THREE.DoubleSide,roughness:.9}),x,0,0,grp);m.rotation.y=-Math.PI/2;}
   for(let x=SB.x0;x<=SB.x1+.01;x+=bw){mesh(G.box(.2,3.05,.2),new THREE.MeshStandardMaterial({map:woodT,roughness:.8}),x,1.52,14.6,grp);W.colliders.push({x,z:14.6,r:.2});}
   mesh(G.box(roofW,.25,.2),new THREE.MeshStandardMaterial({map:woodT,roughness:.8}),(SB.x0+SB.x1)/2,3.0,14.6,grp);
   const lab=sign(W,'SCUDERIA',(SB.x0+SB.x1)/2,3.65,14.4,Math.PI,3.2,.8,'#5a2e14');lab.rotation.y=Math.PI;
  }
  W.colliders.push({x:(SB.x0+SB.x1)/2,z:(SB.z0+SB.z1)/2,hx:(SB.x1-SB.x0)/2+.3,hz:(SB.z1-SB.z0)/2+.15});
  W.spots.SB=SB;
  /* ---- 4 box davanti al campo allenamento: Dance, Isotta, Caramello, Candy ---- */
  {const i0=EQ.HORSES.findIndex(h=>h.stable2);const S2={x0:-42,x1:-26,z0:-226.6,z1:-222.1,n:4};const bw2=(S2.x1-S2.x0)/S2.n;
   patch(W,(S2.x0+S2.x1)/2,(S2.z0+S2.z1)/2,S2.x1-S2.x0,S2.z1-S2.z0,TX.straw(),2.5,.03);
   patch(W,(S2.x0+S2.x1)/2,S2.z0-1.9,S2.x1-S2.x0+2,3.6,TX.concrete(),3,.025,.9);
   boxT(W,grp,S2.x1-S2.x0+.3,3.2,.3,(S2.x0+S2.x1)/2,1.6,S2.z1+.15,plaster,3);
   for(const x of [S2.x0-.15,S2.x1+.15])boxT(W,grp,.3,3.2,S2.z1-S2.z0+.3,x,1.6,(S2.z0+S2.z1)/2,plaster,3);
   const b2=[],w2=[],p2=[];
   for(let k=0;k<S2.n;k++){const i=i0+k,cx=S2.x0+bw2*(k+.5);
     if(k>0){const x=S2.x0+bw2*k;w2.push(EQ.xform(G.box(.1,1.4,S2.z1-S2.z0),x,.7,(S2.z0+S2.z1)/2));for(let z=S2.z0+.15;z<S2.z1;z+=.14)b2.push(EQ.xform(G.cyl(.012,.012,1,5),x,1.9,z));w2.push(EQ.xform(G.box(.12,.08,S2.z1-S2.z0),x,2.42,(S2.z0+S2.z1)/2));}
     const dw=1.5;for(const sd of [-1,1]){const w=(bw2-dw)/2,x=cx+sd*(dw/2+w/2);w2.push(EQ.xform(G.box(w,1.35,.12),x,.675,S2.z0));for(let xx=x-w/2+.08;xx<x+w/2;xx+=.13)b2.push(EQ.xform(G.cyl(.012,.012,1,5),xx,1.85,S2.z0));w2.push(EQ.xform(G.box(w,.08,.14),x,2.38,S2.z0));}
     p2.push(EQ.xform(G.box(bw2,.8,.2),cx,2.82,S2.z0));
     const door=new THREE.Group();door.position.set(cx-dw/2,0,S2.z0-.02);grp.add(door);boxT(W,door,dw-.04,1.3,.08,dw/2,.68,0,woodD,1.2);mesh(G.box(dw-.1,.06,.1),mat(0x2b2b2b,.4,.6),dw/2,1.2,-.01,door);
     const hd=EQ.HORSES[i];const nt=EQ.labelTex(hd.name,{bg:'#f6efe0',fg:'#4a2a14',w:256,h:80,radius:10,font:'bold 44px Fredoka, Trebuchet MS, sans-serif',border:'#8a5a34'});W.tex.push(nt);
     const np=mesh(new THREE.PlaneGeometry(.9,.28),new THREE.MeshStandardMaterial({map:nt,roughness:.6}),cx,2.7,S2.z0-.11,grp);np.rotation.y=Math.PI;W.boxTags[i]=np;
     mesh(G.box(.7,.4,.45),mat(0x9a9a95,.8),cx+bw2/2-.5,1.0,S2.z0+.35,grp);
     const hay=mesh(G.sph(.3,10,8),new THREE.MeshStandardMaterial({map:TX.straw(),color:C(0xd6c070),roughness:1}),cx+bw2/2-.5,1.18,S2.z0+.35,grp);hay.scale.set(1,.45,.7);hay.visible=false;
     mesh(G.cyl(.17,.14,.32,14),mat(0x1d1d1d,.5),cx-bw2/2+.4,.16,S2.z1-.4,grp);
     W.spots.boxes[i]={i,cx,door,hay,horse:{x:cx,z:S2.z0+1.9,h:Math.PI},front:{x:cx,z:S2.z0-1.3},out:{x:cx,z:S2.z0-2.8}};}
   mesh(EQ.merge(b2),mat(0x2c2c2c,.4,.7),0,0,0,grp);mesh(EQ.merge(w2),new THREE.MeshStandardMaterial({map:woodT,roughness:.85}),0,0,0,grp);mesh(EQ.merge(p2),new THREE.MeshStandardMaterial({map:plaster,roughness:.9}),0,0,0,grp);
   {const z0=S2.z0-2.2,z1=S2.z1+.9,zr=(z0+z1)/2,yr=4.9,ye=3.05,rw=S2.x1-S2.x0+1.6;
    for(const [za,zb] of [[z0,zr],[z1,zr]]){const L=Math.hypot(zb-za,yr-ye),a=Math.atan2(yr-ye,zb-za);const rf=boxT(W,grp,rw,.12,L,(S2.x0+S2.x1)/2,(ye+yr)/2,(za+zb)/2,tiles,2.2);rf.rotation.x=-a;}
    for(let x=S2.x0;x<=S2.x1+.01;x+=bw2){mesh(G.box(.2,3.05,.2),new THREE.MeshStandardMaterial({map:woodT,roughness:.8}),x,1.52,S2.z0-2,grp);W.colliders.push({x,z:S2.z0-2,r:.2});}
    mesh(G.box(rw,.25,.2),new THREE.MeshStandardMaterial({map:woodT,roughness:.8}),(S2.x0+S2.x1)/2,3.0,S2.z0-2,grp);
    const lb=sign(W,'SCUDERIA DEL CAMPO',(S2.x0+S2.x1)/2,3.65,S2.z0-2.2,Math.PI,3.6,.7,'#5a2e14');lb.rotation.y=Math.PI;}
   W.colliders.push({x:(S2.x0+S2.x1)/2,z:(S2.z0+S2.z1)/2,hx:(S2.x1-S2.x0)/2+.3,hz:(S2.z1-S2.z0)/2+.15});W.spots.SB2=S2;}
  // carriola col fieno e secchio carote
  {const cx=-18.6,cz=15.8;const g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=-.4;grp.add(g);
   mesh(G.box(.9,.4,1.2),mat(0x2f6b33,.6,.3),0,.55,0,g);const hy=mesh(G.sph(.55,12,10),new THREE.MeshStandardMaterial({map:TX.straw(),roughness:1}),0,.8,0,g);hy.scale.set(.85,.5,1.1);
   const wh=mesh(G.cyl(.22,.22,.08,14),mat(0x222222,.7),0,.22,.7,g);wh.rotation.z=Math.PI/2;
   for(const s of [-1,1])mesh(G.box(.05,.05,1),mat(0x555555,.5,.5),s*.35,.45,-.8,g);
   const b=mesh(G.cyl(.2,.17,.35,14),mat(0x2a58c8,.5),1.0,.18,-.3,g);
   for(let i=0;i<7;i++){const c=mesh(G.cone(.03,.2,6),mat(0xf07b16,.6),1.0+rnd(-.1,.1),.4,-.3+rnd(-.1,.1),g);c.rotation.set(rnd(-1,1),0,rnd(-1,1)+Math.PI);}
   const crate=mesh(G.box(.5,.3,.4),new THREE.MeshStandardMaterial({map:woodT}),1.0,.15,.45,g);
   for(let i=0;i<6;i++)mesh(G.sph(.06,8,6),mat(0xc2262d,.4),1.0+rnd(-.17,.17),.33,.45+rnd(-.12,.12),g);
   W.colliders.push({x:cx,z:cz,r:.9});W.spots.feed={x:cx,z:cz};}
  // balle di fieno
  {const hm=new THREE.MeshStandardMaterial({map:TX.straw(),roughness:1});
   const pos=[[-66,19],[-66,21.6],[-66,24.2],[-63.4,20.3],[-63.4,22.9],[-66,20.3,1.6],[-66,22.9,1.6]];
   pos.forEach(p=>{const b=mesh(G.cyl(.8,.8,1.2,18),hm,p[0],(p[2]||0)+.8,p[1],grp);b.rotation.z=Math.PI/2;});
   W.colliders.push({x:-65,z:21.5,hx:2,hz:3.6});}
  /* ---- selleria / spogliatoio ---- */
  {const x0=-17,x1=-9,z0=18,z1=25;const cx=(x0+x1)/2,cz=(z0+z1)/2;
   boxT(W,grp,x1-x0,3.2,z1-z0,cx,1.6,cz,TX.plaster('#e8d9be'),3);
   mesh(roofGeo(x1-x0+.8,z1-z0+.8,1.9),new THREE.MeshStandardMaterial({map:tiles,roughness:.85}),cx,3.2,cz,grp);
   const dr=mesh(G.box(1.4,2.3,.08),mat(0x5a3418,.6),cx,1.15,z0-.03,grp);
   mesh(G.box(1.6,.12,.2),mat(0xf2f2f2,.6),cx,2.36,z0-.05,grp);
   for(const s of [-1,1]){mesh(G.box(1.2,1,.06),new THREE.MeshStandardMaterial({color:C(0x7fa0b8),roughness:.1,metalness:.3}),cx+s*2.6,1.6,z0-.03,grp);mesh(G.box(1.35,.08,.15),mat(0xf2f2f2,.6),cx+s*2.6,1.06,z0-.07,grp);}
   const sg=sign(W,'SELLERIA · SPOGLIATOIO',cx,2.75,z0-.12,Math.PI,3.6,.5,'#5a2e14');sg.rotation.y=Math.PI;
   W.colliders.push({x:cx,z:cz,hx:4.1,hz:3.6});
   W.spots.selleria={x:cx,z:z0-1.4};
  }
  /* ---- posta (pulizia e sellatura) ---- */
  {const hx=-12,hz=10.5;
   patch(W,hx,hz,4.6,3.6,TX.asphalt(),2,.03);
   const posts=[[hx+1.85,hz-1.1],[hx+1.85,hz+1.1]];
   posts.forEach(p=>{mesh(G.cyl(.09,.11,2,10),new THREE.MeshStandardMaterial({map:woodT}),p[0],1,p[1],grp);mesh(G.tor(.05,.012,6,12),metal(),p[0],1.6,p[1]+(p[1]<hz?.1:-.1),grp);W.colliders.push({x:p[0],z:p[1],r:.15});});
   // portasella con sella, sottosella e briglia
   const rk=new THREE.Group();rk.position.set(hx-3.2,0,hz-2.6);rk.rotation.y=.6;grp.add(rk);
   mesh(G.box(.1,1,.1),mat(0x5a3418),0,.5,0,rk);mesh(G.box(.5,.08,.7),mat(0x5a3418),0,1,0,rk);
   const sd=mesh(G.cyl(.3,.3,.55,14,true),mat(0x4a2614,.45,0,{side:THREE.DoubleSide}),0,1.1,0,rk);sd.rotation.x=Math.PI/2;sd.scale.set(1,.6,1);
   mesh(G.box(.55,.03,.75),mat(0x1d3f8a,.9),0,1.04,0,rk);
   W.colliders.push({x:hx-3.2,z:hz-2.6,r:.5});
   // cassetta attrezzi
   const tb=mesh(G.box(.5,.25,.3),mat(0x2a6bd1,.5),hx-1.2,.13,hz-2.3,grp);
   for(let i=0;i<3;i++)mesh(G.box(.1,.08,.18),mat([0x8a5a34,0x222,0xc0392b][i],.7),hx-1.38+i*.16,.3,hz-2.3,grp);
   W.spots.posta={horse:{x:hx,z:hz,h:Math.PI/2},stand:{x:hx,z:hz-1.5},posts:posts.map(p=>new V3(p[0],1.6,p[1])),look:{x:hx+.3,z:hz}};
  }
  /* ---- doccia / lavaggio ---- */
  {const hx=-3,hz=10.5;
   patch(W,hx,hz,6,5,TX.concrete(),1.2,.03,.5);
   boxT(W,grp,6.2,2.4,.2,hx,1.2,hz+2.6,TX.plaster('#cfe3ea'),1);
   const tl=EQ.canvasTex(128,128,(g,w,h)=>{g.fillStyle='#e8f3f6';g.fillRect(0,0,w,h);g.strokeStyle='#9fb8c2';g.lineWidth=3;for(let i=0;i<=w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}},6,2.4);W.tex.push(tl);
   mesh(new THREE.PlaneGeometry(6.2,2.4),new THREE.MeshStandardMaterial({map:tl,roughness:.25}),hx,1.2,hz+2.49,grp).rotation.y=Math.PI;
   const reel=mesh(G.cyl(.35,.35,.15,18),mat(0x2a8a3a,.5),hx-2,1.3,hz+2.4,grp);reel.rotation.x=Math.PI/2;
   mesh(G.tor(.3,.04,8,20),mat(0x3cb043,.5),hx-2,1.3,hz+2.3,grp);
   mesh(G.box(.8,.04,.4),mat(0x333333,.3,.7),hx,.04,hz,grp);
   W.colliders.push({x:hx,z:hz+2.6,hx:3.1,hz:.2});
   const lab=sign(W,'DOCCIA CAVALLI',hx,2.65,hz+2.45,Math.PI,2.6,.45,'#1f6e8c');lab.rotation.y=Math.PI;
   W.spots.wash={horse:{x:hx,z:hz,h:Math.PI/2},stand:{x:hx,z:hz-1.6},hose:new V3(hx-2,1.3,hz+2.3)};
  }
  /* ---- club house ---- */
  {const cx=14,cz=24;
   boxT(W,grp,13,3.6,7,cx,1.8,cz,TX.plaster('#f1e2c6'),3);
   const r=mesh(G.box(14,.3,8),new THREE.MeshStandardMaterial({map:tiles}),cx,3.75,cz,grp);
   for(let i=-2;i<=2;i++){mesh(G.box(1.4,1.4,.06),new THREE.MeshStandardMaterial({color:C(0x88a8c0),roughness:.08,metalness:.3}),cx+i*2.4,1.9,cz-3.53,grp);}
   const sg=sign(W,'CIRCOLO IPPICO',cx,3.1,cz-3.56,Math.PI,4.4,.65,'#2f4d2a');sg.rotation.y=Math.PI;
   patch(W,cx,cz-5.5,13,4,TX.wood('#a27a52'),1.5,.06,.8);
   for(let i=-1;i<=1;i++){const tx=cx+i*4,tz=cz-5.5;mesh(G.cyl(.5,.5,.05,16),mat(0xffffff,.5),tx,.78,tz,grp);mesh(G.cyl(.05,.05,.75,8),mat(0x444444,.4,.6),tx,.4,tz,grp);mesh(G.cyl(.03,.03,2.4,6),mat(0xdddddd,.4),tx,1.2,tz,grp);
     const um=mesh(G.cone(1.5,.6,8,),new THREE.MeshStandardMaterial({map:TX.stripes('#2f6b33','#f4efe2'),side:THREE.DoubleSide}),tx,2.4,tz,grp);W.colliders.push({x:tx,z:tz,r:.7,h:1.0});}
   W.colliders.push({x:cx,z:cz,hx:6.6,hz:3.6});
  }
  /* ---- paddock con cavalli al pascolo ---- */
  W.spots.paddock={x0:24,x1:48,z0:6,z1:32};
  woodFence(W,[[34,6],[24,6],[24,32],[48,32],[48,6],[38,6]],{h:1.3,rails:3});
  /* campo 3: giro libero (solo il giocatore) */
  /* campo allenamento personale: grande, con alberi attorno, erba ai lati, laghetto al centro e due ostacoli */
  {const Fq={cx:-20,cz:-310,hx:72,hz:78};W.spots.free=Fq;
   const x0=Fq.cx-Fq.hx,x1=Fq.cx+Fq.hx,z0=Fq.cz-Fq.hz,z1=Fq.cz+Fq.hz,M=10;
   {const gm=new THREE.MeshStandardMaterial({map:TX.grass(),roughness:1,color:C(0xe0ffd0),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4});const gt=gm.map.clone();gt.needsUpdate=true;gt.repeat.set(Fq.hx/5,Fq.hz/5);W.tex.push(gt);gm.map=gt;const gp=mesh(new THREE.PlaneGeometry(Fq.hx*2,Fq.hz*2),gm,Fq.cx,.015,Fq.cz,grp);gp.rotation.x=-Math.PI/2;}
   patch(W,Fq.cx,Fq.cz,(Fq.hx-M)*2,(Fq.hz-M)*2,TX.sand('#c9a878'),4,.025,1);
   woodFence(W,[[Fq.cx-4,z1],[x0,z1],[x0,z0],[x1,z0],[x1,z1],[Fq.cx+4,z1]],{h:1.2,rails:3,white:true,post:3});
   const nm=(EQ.LS.get('pname','')||'').trim()||'Giorgia';
   sign(W,'🐴 CAMPO ALLENAMENTO '+nm.toUpperCase(),Fq.cx,2.3,z1+.3,0,5.2,.6,'#7a5230');
   ribbon(W,[[Fq.cx,-198],[Fq.cx,-215],[Fq.cx,z1+1]],4,TX.sand('#a88a62'),.03,4);
   // laghetto
   const LR=17;const bank=mesh(new THREE.CircleGeometry(LR+2.2,40),new THREE.MeshStandardMaterial({color:C(0x6f8a4a),roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8}),Fq.cx,.04,Fq.cz,grp);bank.rotation.x=-Math.PI/2;
   const lg=new THREE.CircleGeometry(LR,48);lg.rotateX(-Math.PI/2);const lake=new THREE.Mesh(lg,new THREE.MeshStandardMaterial({color:C(0x3f86a0),roughness:.08,metalness:.2,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-16}));lake.position.set(Fq.cx,.38,Fq.cz);lake.material.transparent=true;lake.material.opacity=.82;lake.renderOrder=2;lake.receiveShadow=true;grp.add(lake);
   W.lake={x:Fq.cx,z:Fq.cz,r:LR,lvl:.38};
   const rocks=[],reeds=[];for(let i=0;i<36;i++){const a=i/36*TAU+rnd(-.05,.05),r=LR+rnd(.2,1.6);(i%3?reeds:rocks).push({x:Fq.cx+Math.cos(a)*r,y:0,z:Fq.cz+Math.sin(a)*r,s:rnd(.35,.8),ry:rnd(0,TAU)});}
   grp.add(inst(blob(1,1,3.1,.6),mat(0x8a8478,.9),rocks));tufts(W,reeds.map(r=>Object.assign({},r,{s:rnd(1.2,2)})),0x9ab86a);
   // anatre
   const dk=[];for(let i=0;i<4;i++){const g=new THREE.Group();grp.add(g);mesh(G.sph(.18,8,6),mat(i?0x8a6a4a:0x2f6b33,.6),0,.1,0,g).scale.set(.9,.7,1.4);mesh(G.sph(.1,8,6),mat(i?0x8a6a4a:0x1f7a3a,.6),0,.28,.2,g);mesh(G.cone(.04,.12,6),mat(0xf1a020,.5),0,.26,.32,g).rotation.x=Math.PI/2;dk.push({g,r:rnd(5,13),a:rnd(0,TAU),v:rnd(.1,.25)});}
   W.updaters.push((dt,t)=>dk.forEach(d=>{d.a+=d.v*dt;d.g.position.set(Fq.cx+Math.cos(d.a)*d.r,.12+Math.sin(t*2+d.r)*.02,Fq.cz+Math.sin(d.a)*d.r);d.g.rotation.y=-d.a;}));
   // erbetta ai lati e fiori
   {const L=[],F=[];for(let i=0;i<900*Q();i++){const x=rnd(x0+1,x1-1),z=rnd(z0+1,z1-1);if(Math.abs(x-Fq.cx)<Fq.hx-M&&Math.abs(z-Fq.cz)<Fq.hz-M)continue;(i%5?L:F).push({x,y:i%5?0:.15,z,ry:rnd(0,3),s:rnd(.7,1.3),col:[0xffffff,0xffe14d,0xff6fa8,0xb38cff][i%4]});}
    tufts(W,L);grp.add(inst(G.sph(.07,6,4),mat(0xffffff,.8),F,false));}
   // alberi tutt'attorno
   const tr=[];for(let x=x0-7;x<=x1+7;x+=10){for(const z of [z0-7,z1+7]){if(z>Fq.cz&&(Math.abs(x-Fq.cx)<8||(x>-48&&x<-20)))continue;tr.push({x:x+rnd(-1.5,1.5),z:z+rnd(-1.5,1.5),s:rnd(.85,1.2),ry:rnd(0,TAU)});}}
   for(let z=z0+3;z<=z1-3;z+=10){for(const x of [x0-7,x1+7])tr.push({x:x+rnd(-1.5,1.5),z:z+rnd(-1.5,1.5),s:rnd(.85,1.2),ry:rnd(0,TAU)});}
   for(const [cx2,cz2] of [[x0+5,z0+5],[x1-5,z0+5],[x0+5,z1-5],[x1-5,z1-5]])tr.push({x:cx2,z:cz2,s:1.1,ry:rnd(0,3)});
   addTrees(W,'oak',tr,[0x6e9a3e,0x7aa64a,0x5f8a34,0x8ab456],.45);
  }
  /* campo 2: addestramento con Carlo */
  {const A2={cx:-45,cz:-150,hx:34,hz:40};W.spots.arena2=A2;patch(W,A2.cx,A2.cz,A2.hx*2,A2.hz*2,TX.sand(),4,.02,1);
   const geos=[];const seg=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1),n=Math.max(1,Math.round(L/3));for(let i=0;i<=n;i++){const t=i/n;geos.push(EQ.xform(G.box(.15,1.3,.15),x1+(x2-x1)*t,.65,z1+(z2-z1)*t));}
     for(const y of [.5,.95])geos.push(EQ.xform(G.box(L,.13,.07),(x1+x2)/2,y,(z1+z2)/2,0,-a,0));W.colliders.push({x:(x1+x2)/2,z:(z1+z2)/2,hx:L/2,hz:.15,rot:a,fence:true,h:1.1});};
   const x0=A2.cx-A2.hx,x1=A2.cx+A2.hx,z0=A2.cz-A2.hz,z1=A2.cz+A2.hz;
   seg(x0,z0,x1,z0);seg(x0,z0,x0,z1);seg(x1,z0,x1,z1);seg(x0,z1,A2.cx-3.5,z1);seg(A2.cx+3.5,z1,x1,z1);
   mesh(EQ.merge(geos),mat(0xf6f6f2,.55),0,0,0,grp);
   sign(W,'🐎 CAMPO ADDESTRAMENTO · Carlo',A2.cx,2.2,z1+.3,Math.PI,4.2,.55,'#5a2e14').rotation.y=0;}
  sign(W,'🎓 CAMPO LEZIONI · Betta',A.cx,2.2,A.cz+A.hz+.3,0,3.8,.55,'#2f6b33');
  /* ---- altre scuderie (cavalli degli altri cavalieri) ---- */
  W.heads=[];
  W.spots.stableB=stableBlock(W,-32,40,0,10);
  W.spots.stableC=stableBlock(W,-32,48.6,0,10);
  W.updaters.push((dt,t,p)=>{if(p&&Math.hypot(p.x+20,p.z+10)>160)return;W.heads.forEach(h=>{h.t+=dt;h.bt-=dt;if(h.bt<0){h.bt=rnd(2,7);h.ly=rnd(-.6,.6);h.lx=Math.random()<.25?.5:rnd(-.1,.25);}
    h.neck.rotation.y=U.lerp(h.neck.rotation.y,h.ly,Math.min(1,dt*2));h.neck.rotation.x=U.lerp(h.neck.rotation.x,h.lx,Math.min(1,dt*2));
    h.ears.forEach((e,i)=>e.rotation.x=-.85+(Math.sin(h.t*1.3+i*2)>.85?.5:0));});});
  /* ---- seconda posta e seconda doccia (usate dagli altri cavalieri) ---- */
  {const hx=-40,hz=8.5;patch(W,hx,hz,4.6,3.6,TX.asphalt(),2,.03);
   for(const pz of [hz-1.1,hz+1.1]){mesh(G.cyl(.09,.11,2,10),new THREE.MeshStandardMaterial({map:woodT}),hx+1.85,1,pz,grp);W.colliders.push({x:hx+1.85,z:pz,r:.15});}
   W.spots.posta2={horse:{x:hx,z:hz,h:Math.PI/2}};
   const wx=-28;patch(W,wx,hz,6,5,TX.concrete(),1.2,.03,.5);boxT(W,grp,6.2,2.4,.2,wx,1.2,hz+2.6,TX.plaster('#cfe3ea'),1);W.colliders.push({x:wx,z:hz+2.6,hx:3.1,hz:.2});
   const reel=mesh(G.cyl(.35,.35,.15,18),mat(0x2a8a3a,.5),wx-2,1.3,hz+2.4,grp);reel.rotation.x=Math.PI/2;
   W.spots.wash2={horse:{x:wx,z:hz,h:Math.PI/2}};}
  /* ---- cancelli e strade verso le altre località ---- */
  const gateSign=(x,z,ry,txt,col)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;grp.add(g);
    const wd=new THREE.MeshStandardMaterial({map:woodT});for(const sd of [-1,1]){mesh(G.box(.35,3.6,.35),wd,sd*8,1.8,0,g);}
    mesh(G.box(16.6,.4,.4),wd,0,3.6,0,g);const t=EQ.labelTex(txt,{bg:col,w:512,h:110,font:'bold 60px Fredoka, Trebuchet MS, sans-serif'});W.tex.push(t);
    const tb=EQ.labelTex('🏠 MANEGGIO',{bg:'#5a2e14',w:512,h:110,font:'bold 60px Fredoka, Trebuchet MS, sans-serif'});W.tex.push(tb);
    for(const sd of [1,-1]){const inYard=(Math.sin(ry)*sd*(-x)+Math.cos(ry)*sd*(-z))>0;const m=mesh(new THREE.PlaneGeometry(4.6,1),new THREE.MeshStandardMaterial({map:inYard?t:tb,roughness:.6}),0,3.0,sd*.22,g);if(sd<0)m.rotation.y=Math.PI;}
    W.colliders.push({x:x+Math.cos(ry)*8,z:z-Math.sin(ry)*8,r:.3},{x:x-Math.cos(ry)*8,z:z+Math.sin(ry)*8,r:.3});};
  gateSign(80,0,Math.PI/2,'🏖️ SPIAGGIA ➜','#1f7aa3');
  gateSign(0,56,0,'🏙️ CITTÀ ➜','#94503a');
  gateSign(-84,-16,Math.PI/2,'🌲 BOSCO ➜','#2f6b2a');
  const dirtT=TX.sand('#a88a62'), pathT=TX.sand('#cdb48a');
  const rE=ribbon(W,[[22,0],[50,1],[80,0],[130,6],[200,-8],[280,10],[360,-4],[440,0]],4.5,pathT,.03,4);
  const rN=ribbon(W,[[0,24],[0,40],[0,56],[4,140],[-6,240],[2,340],[0,440]],7.5,TX.asphalt(),.035,6,0xffffff,.9);
  const rW=ribbon(W,[[-46,-3],[-60,-14],[-84,-16],[-160,-10],[-260,-24],[-360,-12],[-440,-16]],5.5,dirtT,.03,5);
  {const dash=[];rN.pts.forEach((p,i)=>{if(i%4||p.z<58)return;const q=rN.pts[Math.min(rN.pts.length-1,i+1)];const a=Math.atan2(q.x-p.x,q.z-p.z);dash.push(EQ.xform(G.box(.14,.01,1.6),p.x,.05,p.z,0,a,0));});
   mesh(EQ.merge(dash),mat(0xf2f2f2,.6),0,0,0,grp).castShadow=false;}
  const idxN=pathIndex([rN.pts]),idxEW=pathIndex([rE.pts,rW.pts]);idxNr=idxN;idxEWr=idxEW;
  W.roadD=(x,z)=>Math.min(idxN(x,z,16)-1.5,idxEW(x,z,16));
  const rS=ribbon(W,[[48.8,-2],[48.8,-40],[48.8,-86],[50.5,-140],[48.8,-196]],5,dirtT,.03,5);
  gateSign(48.8,-86,0,'🏡 CASA MIA ➜','#c0392b');portal(W,'home',48.8,-196,0);
  portal(W,'beach',440,0,-Math.PI/2);portal(W,'city',0,440,Math.PI);portal(W,'forest',-440,-16,Math.PI/2);
  W.spots.exit={x:76,z:0};
  /* ---- campagna: campi, casali, balle di fieno ---- */
  const FIELDS=[[140,60,90,60,'wheat'],[140,-70,80,60,'plowed'],[260,90,100,80,'alfalfa'],[-180,60,90,70,'wheat'],[-200,-90,100,60,'alfalfa'],[-300,80,80,60,'plowed'],[70,180,70,90,'wheat'],[-70,220,80,80,'alfalfa'],[80,330,90,60,'plowed'],[-90,360,70,70,'wheat'],[300,-90,90,60,'wheat'],[-320,-110,80,70,'plowed']];
  FIELDS.forEach(f=>field(W,f[0],f[1],f[2],f[3],f[4]));
  W.spots.cows={x:260,z:90,hx:46,hz:36};W.spots.sheep={x:-200,z:-90,hx:46,hz:26};
  woodFence(W,[[214,52],[306,52],[306,128],[214,128],[214,52]],{h:1.2,rails:3,post:3});
  woodFence(W,[[-248,-118],[-152,-118],[-152,-62],[-248,-62],[-248,-118]],{h:1.2,rails:3,post:3});
  {const hm=new THREE.MeshStandardMaterial({map:TX.straw(),roughness:1});const L=[];
   [[140,60,90,60],[-180,60,90,70],[300,-90,90,60]].forEach(f=>{for(let i=0;i<6;i++)L.push({x:f[0]+rnd(-f[2]/2+5,f[2]/2-5),y:.8,z:f[1]+rnd(-f[3]/2+5,f[3]/2-5),rz:Math.PI/2,ry:rnd(0,3)});});
   grp.add(inst(G.cyl(.8,.8,1.2,16),hm,L));L.forEach(b=>W.colliders.push({x:b.x,z:b.z,r:.9,h:1.45}));}
  const casale=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;grp.add(g);
    boxT(W,g,12,6,8,0,3,0,TX.plaster('#e4c89a'),3);mesh(roofGeo(12.8,8.8,2.4),new THREE.MeshStandardMaterial({map:tiles}),0,6,0,g);
    for(let i=-1;i<=1;i++){mesh(G.box(1,1.3,.08),mat(0x3f6b3a,.6),i*3.5,4.2,4.02,g);mesh(G.box(1,1.3,.08),mat(0x3f6b3a,.6),i*3.5,1.5,4.02,g);}
    boxT(W,g,8,4,6,11,2,0,TX.wood('#8a5a34'),2);mesh(roofGeo(8.6,6.6,1.6),new THREE.MeshStandardMaterial({map:tiles}),11,4,0,g);
    W.colliders.push({x:x+Math.cos(ry)*4.5,z:z-Math.sin(ry)*4.5,hx:10.5,hz:4.4,rot:ry});};
  casale(-60,150,.2);casale(190,-150,-.4);casale(330,250,.8);
  // auto e van per cavalli
  {const tr=EQ.buildHorseTruck();tr.position.set(41,0,-9);tr.rotation.y=-Math.PI/2;grp.add(tr);
   W.colliders.push({x:41,z:-9,hx:4.4,hz:1.4});W.spots.truck={x:41,z:-9,ramp:{x:47.6,z:-9}};
   sign(W,'🚚 CAMION · GARE',46.5,2.3,-11.2,Math.PI,2.6,.5,'#2f6b33').rotation.y=Math.PI;}
  /* ---- parcheggio e recinti in terra con cavalli liberi ---- */
  {const PK={x:24,z:45,hx:16,hz:7};W.spots.parking=PK;
   patch(W,PK.x,PK.z,PK.hx*2,PK.hz*2,TX.asphalt(),5,.03,.9);
   const lines=[];for(let x=PK.x-PK.hx+1;x<=PK.x+PK.hx-1;x+=3.2){lines.push(EQ.xform(G.box(.12,.01,5),x,.045,PK.z-PK.hz+3));lines.push(EQ.xform(G.box(.12,.01,5),x,.045,PK.z+PK.hz-3));}
   mesh(EQ.merge(lines),mat(0xf2f2f2,.6),0,0,0,grp).castShadow=false;
   const cg=[];[0,1,2,4,6,7,8].forEach((k,i)=>{const x=PK.x-PK.hx+2.6+k*3.2,top=i%2===0,z=top?PK.z+PK.hz-3:PK.z-PK.hz+3;
     const tp=EQ.pick(['hatch','sedan','suv','van','hatch']),col=EQ.pick(EQ.CAR_COLS);const g=EQ.carGeo(tp,col).clone();g.rotateY(top?0:Math.PI);g.translate(x,0,z);cg.push(g);const cl={x,z,hx:1,hz:2.3,h:1.4,car:true};W.colliders.push(cl);
     (W.parked=W.parked||[]).push({x,z,ry:top?0:Math.PI,tp,col,count:g.attributes.position.count,coll:cl});});
   W.parkedMesh=mesh(EQ.merge(cg),EQ.CARMAT,0,0,0,grp);{let st=0;W.parked.forEach(p=>{p.start=st;st+=p.count;p.mesh=W.parkedMesh;});W.parked=[];}
   // van con rimorchio per cavalli
   const vx=PK.x+PK.hx-4,vz=PK.z;const tr=new THREE.Group();tr.position.set(vx,0,vz);tr.rotation.y=Math.PI/2;grp.add(tr);
   mesh(G.box(2.2,2.4,4.2),mat(0xf2f2f2,.3,.2),0,1.55,-1.5,tr);mesh(G.box(2.22,.35,4.22),mat(0x2f6b33,.4),0,.95,-1.5,tr);mesh(G.box(1.9,1,.06),mat(0x2a3a48,.2),0,2.1,.61,tr);
   for(const sd of [-1,1]){const w=mesh(G.cyl(.36,.36,.25,14),mat(0x1a1a1a,.7),sd*1.1,.36,-1.5,tr);w.rotation.z=Math.PI/2;}
   const cm=new THREE.Mesh(EQ.carGeo('suv',0x1f3b5a),EQ.CARMAT);cm.position.z=2.9;cm.castShadow=true;tr.add(cm);
   W.colliders.push({x:vx,z:vz,hx:5.4,hz:1.3});
   W.colliders.push({x:PK.x-PK.hx+.5,z:PK.z,r:.15});
   sign(W,'🅿️ PARCHEGGIO',PK.x-PK.hx+.3,2.2,PK.z-PK.hz-.4,0,2.6,.55,'#1d4ed8');
   const dirtP=TX.sand('#8a6a48');W.spots.dirtPads=[];
   [[60,45,15,8],[64,18,11,13],[64,-24,11,15]].forEach(([x,z,hx,hz])=>{patch(W,x,z,hx*2,hz*2,dirtP,4,.03,1);
     woodFence(W,[[x-hx,z-2.2],[x-hx,z-hz],[x+hx,z-hz],[x+hx,z+hz],[x-hx,z+hz],[x-hx,z+2.2]],{h:1.4,rails:3,post:2.6});
     const tr2=mesh(G.box(2.2,.5,.7),mat(0x6b6b6b,.4,.5),x-hx+1.6,.25,z+hz-1,grp);mesh(G.box(2,.05,.5),new THREE.MeshStandardMaterial({color:C(0x4a7a8a),roughness:.1}),x-hx+1.6,.48,z+hz-1,grp);
     const hy=mesh(G.cyl(.7,.7,1.1,14),new THREE.MeshStandardMaterial({map:TX.straw(),roughness:1}),x+hx-1.6,.55,z-hz+1.6,grp);
     W.colliders.push({x:x-hx+1.6,z:z+hz-1,hx:1.1,hz:.4},{x:x+hx-1.6,z:z-hz+1.6,r:.8});
     W.spots.dirtPads.push({x,z,hx,hz});});
  }
  // alberi e siepi
  const busy=[[-86,-202,46,-90],[44,-200,54,2],[6,36,42,54],[44,36,78,54],[52,4,78,32],[52,-40,78,-8],[-54,35,-10,55],[6,17,22,31],[22,4,50,34],[-70,16,-8,26],[210,50,310,130],[-250,-120,-150,-60]];
  const freeT=(x,z)=>!busy.some(b=>x>b[0]-2&&x<b[2]+2&&z>b[1]-2&&z<b[3]+2)&&W.roadD(x,z)>7&&!(Math.abs(x-A.cx)<A.hx+4&&Math.abs(z-A.cz)<A.hz+4)&&!FIELDS.some(f=>Math.abs(x-f[0])<f[2]/2+2&&Math.abs(z-f[1])<f[3]/2+2);
  const trees=[];
  for(let x=-78;x<=74;x+=8){for(const z of [52,-82]){const t={x:x+rnd(-1,1),z:z+rnd(-1.5,1.5),s:rnd(.8,1.1),ry:rnd(0,TAU)};if(freeT(t.x,t.z))trees.push(t);}}
  for(let z=-78;z<=48;z+=8){for(const x of [-80,76]){const t={x:x+rnd(-1.5,1.5),z:z+rnd(-1,1),s:rnd(.8,1.1),ry:rnd(0,TAU)};if(freeT(t.x,t.z))trees.push(t);}}
  for(let i=0,k=0;i<420*Q()&&k<6000;k++){const x=rnd(-470,470),z=rnd(-200,470);if(x>-95&&x<92&&z>-204&&z<64)continue;if(!freeT(x,z))continue;trees.push({x,z,s:rnd(.8,1.35),ry:rnd(0,TAU)});i++;}
  // filari lungo le strade
  [rE,rN,rW].forEach(r=>r.pts.forEach((p,i)=>{if(i%9||Math.hypot(p.x,p.z)<100)return;const q=r.pts[Math.min(r.pts.length-1,i+1)];const dx=q.x-p.x,dz=q.z-p.z,l=Math.hypot(dx,dz)||1;for(const sd of [-1,1]){const x=p.x-dz/l*sd*7,z=p.z+dx/l*sd*7;trees.push({x,z,s:rnd(.8,1.05),ry:rnd(0,3),pop:r===rN});}}));
  addTrees(W,'oak',trees.filter(t=>!t.pop),[0x7aa64a,0x6e9a3e,0x8ab456,0x5f8a34],.45);
  addTrees(W,'poplar',trees.filter(t=>t.pop),[0x6f9a40,0x5f8a34],.3);
  // ciuffi d'erba
  {const L=[];for(let i=0;i<2600*Q();i++){const x=rnd(-90,90),z=rnd(-90,70);if(W.surface(x,z)!=='grass')continue;if(x>24&&x<48&&z>6&&z<32&&Math.random()<.5)continue;L.push({x,z,ry:rnd(0,3),s:rnd(.6,1.3)});}tufts(W,L);}
  // fiori
  {const L=[];const fc=[0xffffff,0xffe14d,0xff6fa8,0xb38cff,0xff5a5a];for(let i=0;i<400*Q();i++){const x=rnd(-80,80),z=rnd(-80,60);if(W.surface(x,z)!=='grass')continue;L.push({x,y:.15,z,s:rnd(.7,1.2),col:fc[i%5]});}
   grp.add(inst(G.sph(.07,6,4),mat(0xffffff,.8),L,false));}
  // lampioni
  {const L=[];for(const p of [[-24,12],[-6,6],[6,6],[14,10],[-38,12]]){L.push({x:p[0],z:p[1]});W.colliders.push({x:p[0],z:p[1],r:.15});}
   grp.add(inst(G.cyl(.06,.09,3.6,8),mat(0x2a2a2a,.4,.6),L.map(a=>({x:a.x,y:1.8,z:a.z}))));
   grp.add(inst(G.sph(.22,10,8),new THREE.MeshStandardMaterial({color:0xfff6d0,emissive:C(0x554422),roughness:.2}),L.map(a=>({x:a.x,y:3.7,z:a.z}))));}
  // recinzione esterna
  woodFence(W,[[-8,56],[-84,56],[-84,-8]],{h:1.3,rails:2,post:3});woodFence(W,[[56.8,-86],[80,-86],[80,-8]],{h:1.3,rails:2,post:3});woodFence(W,[[-84,-24],[-84,-198],[-24,-198]],{h:1.3,rails:2,post:3});woodFence(W,[[-16,-198],[44,-198],[44,-90]],{h:1.3,rails:2,post:3});woodFence(W,[[80,8],[80,56],[8,56]],{h:1.3,rails:2,post:3});
  outskirts(W,{r0:520,ok:(x,z)=>!(Math.abs(x)<480&&z>-210&&z<480)&&W.roadD(x,z)>9});
  W.bounds={x0:-3000,x1:3000,z0:-3000,z1:3000};
  W.spawn={x:12,z:45,h:-2.4};W.spawnRide={x:30,z:0,h:Math.PI/2};
  /* stanza spogliatoio (interno), lontana dal resto */
  {const R=new THREE.Group();R.position.set(300,0,300);grp.add(R);W.room=R;
   const fl=EQ.canvasTex(256,256,(g,w,h)=>{g.fillStyle='#9c7048';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,y,w,2);for(let x=(y/32%2)*64;x<w;x+=128)g.fillRect(x,y,2,32);}for(let i=0;i<300;i++){g.fillStyle='rgba(0,0,0,.06)';g.fillRect(Math.random()*w,Math.random()*h,30,1);}},3,3);W.tex.push(fl);
   const f=mesh(new THREE.PlaneGeometry(7,6),new THREE.MeshStandardMaterial({map:fl,roughness:.6}),0,.01,0,R);f.rotation.x=-Math.PI/2;
   const wl=TX.plaster('#e9dcc6');
   const walls=[[0,1.6,-3,7,3.2,.2],[-3.5,1.6,0,.2,3.2,6],[3.5,1.6,0,.2,3.2,6]];
   walls.forEach(w=>{const m=boxT(W,R,w[3],w[4],w[5],w[0],w[1],w[2],wl,2.5);m.castShadow=false;});
   const ceil=mesh(G.box(7,.1,6),mat(0xf2ede4,.9),0,3.2,0,R);ceil.castShadow=false;
   // armadietti
   for(let i=0;i<5;i++){const m=mesh(G.box(.62,2,.5),mat([0x2f6b33,0x2a58c8,0x8a3b9a,0xc0392b,0x2f6b33][i],.4,.3),-2.4+i*.64,1,-2.7,R);m.castShadow=false;mesh(G.box(.04,.25,.04),mat(0xcccccc,.3,.8),-2.2+i*.64,1.1,-2.43,R);}
   // specchio
   const mir=mesh(G.box(1.1,1.7,.05),new THREE.MeshStandardMaterial({color:C(0xcfe2ea),roughness:.03,metalness:.95}),3.38,1.45,0,R);mir.rotation.y=-Math.PI/2;
   mesh(G.box(.06,1.82,1.22),mat(0x5a3418,.5),3.42,1.45,0,R);
   // portaselle e caschi
   for(let i=0;i<3;i++){mesh(G.box(.5,.06,.25),mat(0x5a3418,.6),-3.25,1.3+i*.55,1.2,R);const s=mesh(G.cyl(.25,.25,.45,12,true),mat(0x4a2614,.45,0,{side:THREE.DoubleSide}),-3.1,1.42+i*.55,1.2,R);s.rotation.x=Math.PI/2;s.scale.set(1,.55,1);}
   for(let i=0;i<4;i++){const h=mesh(new THREE.SphereGeometry(.13,14,8,0,TAU,0,1.7),mat([0x1b1b22,0x1f3b7a,0xe86aa6,0xf5f5f5][i],.35),-1.2+i*.4,2.25,-2.75,R);}
   mesh(G.box(1.8,.05,.3),mat(0x5a3418,.6),-.6,2.2,-2.8,R);
   mesh(G.box(2,.45,.5),new THREE.MeshStandardMaterial({map:woodT}),1.6,.25,-2.4,R);
   // poster
   const pt=EQ.labelTex('🐴 EquitApp',{bg:'#ffe08a',fg:'#5a2e14',w:512,h:256,font:'bold 60px Fredoka, Trebuchet MS, sans-serif'});W.tex.push(pt);
   mesh(new THREE.PlaneGeometry(1.2,.6),new THREE.MeshStandardMaterial({map:pt}),-3.38,2,-.8,R).rotation.y=Math.PI/2;
  }
  // suoni d'ambiente
  let bt=3;
  W.updaters.push((dt,t,p)=>{bt-=dt;if(bt<0){bt=3+Math.random()*6;EQ.sfx.bird();}});
  return W;
};

/* ======================= SPIAGGIA ======================= */
EQ.buildBeach=function(){
  const W=newWorld('beach');
  W.sky={elev:28,azim:110,turb:3,ray:1.4,mie:.005,fog:0xa8c3d8,near:140,far:700,exposure:.62};
  const shore=EQ.shoreX, ZL=625;
  const H=(x,z)=>{const d=x-shore(z);let h;
    if(d<0){h=Math.min(.55,-d*.045)+U.fbm(x*.08,z*.08,2)*.08;h+=U.fbm(x*.025,z*.025,3)*4.2*U.smooth(-34,-60,d)*(1-U.smooth(-78,-100,d))+U.smooth(-30,-70,d)*1.4+U.smooth(-100,-140,d)*U.fbm(x*.01,z*.01,2)*2;}
    else h=-d*.05-Math.max(0,d-18)*.03+U.fbm(x*.1,z*.1,2)*.05;
    if(d<-200)h=U.lerp(h,2.4+U.fbm(x*.004,z*.004,2)*3,U.smooth(-200,-330,d));
    return h;};
  W.height=H; W.water=()=>0;
  const cDry=C(0xe6cfa2),cWet=C(0xa88a5e),cDeep=C(0x8c7a58),cGrass=C(0x8e9a52),cPine=C(0x7d6a46);
  // percorsi
  const rY=ribbon(W,[[-262,0],[-200,8],[-150,-6],[-100,4],[-70,0],[-30,2],[0,0]],4,TX.sand('#cdb48a'),.05,4);
  const bw1=ribbon(W,[[-68,0],[-30,2],[2,0]],2.4,TX.wood('#b08a60'),.3,1.2,0xffffff,.8);
  const lungo=[];for(let z=180;z<=ZL;z+=30)lungo.push([shore(z)-52,z]);
  const rC=ribbon(W,lungo,7.5,TX.asphalt(),.05,6,0xffffff,.9);
  const prom=[];for(let z=180;z<=ZL;z+=30)prom.push([shore(z)-45.5,z]);ribbon(W,prom,4,TX.paving(),.07,3,0xffffff,.85);
  const pin=[];for(let z=-140;z>=-ZL;z-=30)pin.push([shore(z)-110+Math.sin(z*.02)*14,z]);
  const rF=ribbon(W,pin,4.5,TX.sand('#a88a62'),.05,4);
  const bw2=ribbon(W,[[shore(-210)-70,-210],[shore(-210)+2,-210]],2.4,TX.wood('#b08a60'),.3,1.2,0xffffff,.8);
  const pidx=pathIndex([rY.pts,rC.pts,rF.pts]);
  W.surface=(x,z)=>{const h=H(x,z);if(h<0)return'water';if(Math.abs(x-(shore(z)-52))<4&&z>175)return'hard';return pidx(x,z,8)<2.5?'dirt':'sand';};
  terrain(W,420,1300,-110,0,Math.round(90*Q()+36),Math.round(290*Q()+100),H,(x,z,c)=>{const d=x-shore(z);const n=U.fbm(x*.05,z*.05,2);
    c.copy(cDry).multiplyScalar(.92+n*.16);
    if(d>-6)c.lerp(cWet,U.smooth(-6,-.5,d));
    if(d>0)c.lerp(cDeep,U.smooth(0,12,d));
    if(d<-38)c.lerp(cGrass,U.smooth(-38,-55,d)*(.5+n*.6));
    if(d<-80)c.lerp(cPine,U.smooth(-80,-110,d));
  },TX.sandWhite(),9);
  const wg=new THREE.PlaneGeometry(1000,1500,Math.round(70*Q()+40),Math.round(110*Q()+50));wg.rotateX(-Math.PI/2);wg.translate(shore(0)+480,0,0);
  W.group.add(makeWater(wg,{beach:1,amp:.14,shallow:0x47b3b8,deep:0x0e4f73,sky:0xb4d2ea}));
  // spiaggia e mare che continuano molto oltre
  terrain(W,7000,7000,-2200,0,120,170,(x,z)=>H(x,z)-.55,(x,z,c)=>{const d=x-shore(z),n=U.fbm(x*.05,z*.05,2);c.copy(cDry).multiplyScalar(.92+n*.16);if(d>-6)c.lerp(cWet,U.smooth(-6,-.5,d));if(d>0)c.lerp(cDeep,U.smooth(0,12,d));if(d<-38)c.lerp(cGrass,U.smooth(-38,-55,d)*(.5+n*.6));if(d<-80)c.lerp(cPine,U.smooth(-80,-110,d));},TX.sandWhite(),9);
  for(const [cx2,cz2,w2,d2] of [[shore(0)+480,-2600,1000,3700],[shore(0)+480,2600,1000,3700],[shore(0)+3480,0,5000,8900]]){const g2=new THREE.PlaneGeometry(w2,d2,Math.round(w2/40),Math.round(d2/40));g2.rotateX(-Math.PI/2);g2.translate(cx2,0,cz2);W.group.add(makeWater(g2,{beach:1,amp:.14,shallow:0x47b3b8,deep:0x0e4f73,sky:0xb4d2ea}));}
  outskirts(W,{r0:0,r1:3000,n:2400,type:'umbrella',cols:[0x4e6b2e,0x587a34,0x4a6a2a],fields:0,y:H,ok:(x,z)=>x-shore(z)<-80&&!(Math.abs(z)<3000&&x>-320&&Math.abs(z)<660)});
  // pineta
  {const pines=[];for(let i=0,k=0;i<650*Q()&&k<9000;k++){const z=rnd(-ZL,ZL),x=shore(z)-rnd(78,280);if(x<-300)continue;if(pidx(x,z,10)<6)continue;if(z>150&&x>shore(z)-80)continue;pines.push({x,y:H(x,z)-.2,z,s:rnd(.8,1.25),ry:rnd(0,TAU)});i++;}
   addTrees(W,'umbrella',pines,[0x4e6b2e,0x587a34,0x4a6a2a],.4);
   const L=[];for(let i=0;i<3200*Q();i++){const z=rnd(-ZL,ZL),x=shore(z)-rnd(30,90);if(pidx(x,z,6)<3)continue;L.push({x,y:H(x,z),z,ry:rnd(0,3),s:rnd(.8,1.6)});}tufts(W,L,0xd8d0a0);}
  // stabilimenti balneari: ombrelloni e lettini
  W.spots.umbrellas=[];
  const cols=[['#e74c3c','#ffffff'],['#2a7fd1','#ffffff'],['#f1c40f','#2a7fd1'],['#2f9e5e','#ffffff'],['#ff6fa8','#ffffff']];
  const poles=[],beds=[],ums={};
  const zone=(z0,z1,ci)=>{for(let zz=z0;zz<=z1;zz+=7)for(let k=0;k<4;k++){const z=zz+(k%2)*3,x=shore(z)-12-k*5;
      poles.push({x,y:H(x,z)+1.2,z});W.colliders.push({x,z,r:.35,h:1.3});W.spots.umbrellas.push({x,z});
      const c=cols[(ci+k)%cols.length];const key=c.join();(ums[key]=ums[key]||[]).push({x,y:H(x,z)+2.35,z});
      for(const s of [-1,1])beds.push({x:x+s*.9,y:H(x,z)+.28,z:z+.6,ry:0});}};
  zone(40,200,0);zone(-260,-150,2);zone(330,420,1);
  for(const k in ums){const c=k.split(',');W.group.add(inst(G.cone(1.25,.5,10),new THREE.MeshStandardMaterial({map:TX.stripes(c[0],c[1]),side:THREE.DoubleSide,roughness:.8}),ums[k]));}
  W.group.add(inst(G.cyl(.03,.03,2.4,6),mat(0xeeeeee,.4,.4),poles));
  W.group.add(inst(G.box(.6,.08,1.8),mat(0xf3f3f3,.5),beds));
  W.group.add(inst(G.box(.55,.06,1.6),mat(0x2a7fd1,.8),beds.map(b=>({x:b.x,y:b.y+.06,z:b.z}))));
  beds.forEach(b=>W.colliders.push({x:b.x,z:b.z,hx:.35,hz:.95,h:.6}));
  W.spots.beds=beds;
  const kiosk=(kz,name,col)=>{const kx=shore(kz)-36;boxT(W,W.group,8,3,5,kx,H(kx,kz)+1.5,kz,TX.wood('#c9a272'),2);
    mesh(G.box(9,.3,6.2),mat(col,.6),kx,H(kx,kz)+3.15,kz,W.group);sign(W,name,kx+4.1,H(kx,kz)+2.4,kz,Math.PI/2,3,.6,'#'+col.toString(16).padStart(6,'0'));
    W.colliders.push({x:kx,z:kz,hx:4.2,hz:2.7});};
  kiosk(85,'BAR SPIAGGIA',0x2a7fd1);kiosk(-200,'BAGNI ONDA',0xd62828);kiosk(380,'GELATI',0xe86aa6);
  // torrette dei bagnini
  W.spots.towers=[];
  for(const z of [20,230,-180,-380,450]){const x=shore(z)-9,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=Math.PI/2;W.group.add(g);
    for(const a of [[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])mesh(G.box(.12,2.6,.12),mat(0xffffff,.6),a[0],1.3,a[1],g);
    mesh(G.box(2,.15,2),mat(0xffffff,.6),0,2.6,0,g);mesh(G.box(2,.9,.08),mat(0xd62828,.6),0,3.1,.96,g);
    mesh(G.box(.08,3,.08),mat(0xdddddd,.5),.9,4,.9,g);mesh(G.box(.7,.45,.02),mat(0xd62828,.7),1.25,5.2,.9,g);
    const sg=EQ.labelTex('SALVATAGGIO',{bg:'#d62828',w:512,h:96,font:'bold 54px Fredoka, sans-serif',radius:4});W.tex.push(sg);
    mesh(new THREE.PlaneGeometry(1.9,.35),new THREE.MeshStandardMaterial({map:sg}),0,3.15,1.01,g);
    W.colliders.push({x,z,hx:1.1,hz:1.1});W.spots.towers.push({x,y:y+2.7,z});}
  // molo con pescatori
  {const pz=-60,x0=shore(pz)-4,x1=shore(pz)+70,L=x1-x0;const pw=TX.wood('#9a7a52');
   boxT(W,W.group,L,.2,3,(x0+x1)/2,1.5,pz,pw,2);
   const posts=[];for(let x=x0;x<=x1;x+=3)for(const s of [-1.3,1.3])posts.push({x,y:-1,z:pz+s});W.group.add(inst(G.cyl(.12,.12,5,8),new THREE.MeshStandardMaterial({map:TX.wood('#6b4a2a')}),posts));
   for(const s of [-1.45,1.45])mesh(G.box(L,.08,.08),new THREE.MeshStandardMaterial({map:pw}),(x0+x1)/2,2.4,pz+s,W.group);
   W.colliders.push({x:(x0+x1)/2+2,z:pz,hx:L/2-2,hz:1.6});W.spots.pier={x0,x1,z:pz,y:1.6};}
  // scogliere
  {const rocks=[];for(const zc of [-470,500])for(let i=0;i<45;i++){const z=zc+rnd(-30,30),x=shore(z)+rnd(-12,18);rocks.push({x,y:H(x,z),z,s:rnd(.6,2.8),ry:rnd(0,TAU),rx:rnd(0,1)});}
   W.group.add(inst(blob(1,1,4.4,.7),mat(0x6b665f,.85),rocks));rocks.forEach(r=>{if(r.s>1)W.colliders.push({x:r.x,z:r.z,r:r.s*.9,h:r.s*.9});});}
  // tronchi portati dal mare
  const lm=new THREE.MeshStandardMaterial({map:TX.bark(),color:C(0xc8b8a0),roughness:.9});
  for(const z of [-560,-430,-320,-100,-25,10,260,300,470,560]){
    const x=shore(z)-6+rnd(-2,2),ang=rnd(-.3,.3),L=4.5,y=H(x,z);
    const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ang;W.group.add(g);
    mesh(G.cyl(.25,.3,L,10),lm,0,.25,0,g).rotation.x=Math.PI/2;
    const dz=Math.cos(ang)*L/2,dx=Math.sin(ang)*L/2;W.jumps.push({ax:x-dx,az:z-dz,bx:x+dx,bz:z+dz,h:.55});}
  // lungomare: alberghi e case
  {const walls=['#f0e2c8','#e8c48a','#d98e5f','#efd9b4','#f4f0e6','#c9e0ea'];
   for(let z=220;z<=600;z+=26){const x=shore(z)-76,w=rnd(14,20),h=rnd(9,18),col=walls[Math.random()*walls.length|0];
     const t=TX.window(col,EQ.pick(['#3f6b3a','#3a5a6b','#6b3f22'])).clone();t.needsUpdate=true;t.repeat.set(Math.round(w/3.4),Math.round(h/3.2));W.tex.push(t);
     const b=mesh(G.box(12,h,w),new THREE.MeshStandardMaterial({map:t,roughness:.85}),x,h/2,z,W.group);
     mesh(G.box(12.6,.4,w+.6),mat(0xf2ead8,.8),x,h+.2,z,W.group);W.colliders.push({x,z,hx:6.2,hz:w/2+.2});}
   const L=[];for(let z=190;z<=600;z+=14)L.push({x:shore(z)-56.5,z});W.group.add(inst(G.cyl(.07,.1,4.5,8),mat(0x2a2a2a,.4,.6),L.map(a=>({x:a.x,y:2.25,z:a.z}))));
   W.group.add(inst(G.sph(.25,10,8),new THREE.MeshStandardMaterial({color:0xfff6d0,emissive:C(0x554422)}),L.map(a=>({x:a.x,y:4.6,z:a.z}))));
   const palms=[];for(let z=190;z<=600;z+=14)palms.push({x:shore(z)-42,y:H(shore(z)-42,z),z,s:rnd(.6,.75),ry:rnd(0,3)});addTrees(W,'umbrella',palms,[0x587a34],.3);}
  portal(W,'yard',-262,0,Math.PI/2);portal(W,'city',shore(ZL)-52,ZL,Math.PI);portal(W,'forest',pin[pin.length-1][0],pin[pin.length-1][1],0);
  // gabbiani
  const gulls=[];const gm=mat(0xf4f4f4,.6);
  for(let i=0;i<14;i++){const g=new THREE.Group();W.group.add(g);const b=mesh(G.sph(.12,8,6),gm,0,0,0,g);b.scale.set(.8,.8,2);
    const wl=[];for(const s of [1,-1]){const w=new THREE.Group();w.position.x=s*.08;g.add(w);mesh(G.box(.55,.02,.18),gm,s*.27,0,0,w);mesh(G.box(.15,.025,.16),mat(0x333333,.6),s*.6,0,0,w);wl.push(w);}
    gulls.push({g,wl,cx:shore(0)+rnd(-20,30),cz:rnd(-500,500),r:rnd(10,30),h:rnd(10,22),ph:rnd(0,TAU),v:rnd(.2,.45)});}
  W.updaters.push((dt,t,p)=>{
    gulls.forEach(g=>{const a=t*g.v+g.ph;g.g.position.set(g.cx+Math.cos(a)*g.r,g.h+Math.sin(a*2)*1.5,g.cz+Math.sin(a)*g.r);g.g.rotation.y=-a;g.wl.forEach((w,i)=>w.rotation.z=(i?-1:1)*Math.sin(t*6+g.ph)*.45);});
    if(p)EQ.loop('waves',.22*U.clamp(1-Math.abs(p.x-shore(p.z))/90,.12,1)*(.75+.25*Math.sin(t*.5)),420,.4,'lowpass');
    if(Math.random()<dt*.15)EQ.sfx.gull();
  });
  for(let i=0;i<12;i++){const z=-540+i*95+rnd(-15,15);const x=shore(z)+rnd(-7,2.5);W.items.push({x,z,y:Math.max(H(x,z),0)});}
  W.bounds={x0:-3000,x1:420,z0:-3000,z1:3000};
  W.spawn={x:shore(-30)-14,z:-30,h:Math.PI/2+.4};
  W.itemKind='shell';W.deep=-.8;W.shore=shore;W.grazeAt=(x,z)=>x-shore(z)<-30;
  return W;
};

/* ======================= BOSCO ======================= */
EQ.buildForest=function(){
  const W=newWorld('forest');
  W.sky={elev:34,azim:200,turb:5,ray:1.1,mie:.006,fog:0xa9bba3,near:40,far:320,exposure:.66,hemi:.65};
  const RB=375;
  const cp=[];for(let i=0;i<16;i++){const a=i/16*TAU,r=135+Math.sin(i*1.7)*30+Math.cos(i*.9)*14;cp.push(new V3(Math.cos(a)*r,0,Math.sin(a)*r));}
  const trail=new THREE.CatmullRomCurve3(cp,true,'centripetal');
  const TS=trail.getSpacedPoints(1100);
  const loopAt=(dx,dz)=>{let b=-1e9,r=TS[0];TS.forEach(p=>{const d=p.x*dx+p.z*dz;if(d>b){b=d;r=p;}});return r;};
  const road=(dx,dz,bend)=>{const s=loopAt(dx,dz);const pts=[[s.x,s.z]];for(let k=1;k<=4;k++){const t=k/4,r=U.lerp(Math.hypot(s.x,s.z),RB,t);pts.push([dx*r-dz*Math.sin(t*3)*bend,dz*r+dx*Math.sin(t*3)*bend]);}
    const c=new THREE.CatmullRomCurve3(pts.map(p=>new V3(p[0],0,p[1])));return {pts,S:c.getSpacedPoints(Math.round(c.getLength()))};};
  const RE=road(1,0,18),RN=road(0,1,-16),RS=road(0,-1,14);
  const tIdx=pathIndex([TS,RE.S,RN.S,RS.S],8);const tDist=(x,z)=>tIdx(x,z,14);
  const rz=x=>-30+40*Math.sin(x*.009)+8*Math.sin(x*.04);
  const hN=(x,z)=>2+U.fbm(x*.006+3,z*.006-7,4)*22;
  const lvl=x=>hN(x,rz(x))-1.3;
  const H=(x,z)=>{let h=hN(x,z);const dr=Math.abs(z-rz(x));if(dr<14){h=U.lerp(lvl(x)-.75,h,U.smooth(3.5,13,dr));}return h;};
  W.height=H;
  W.water=(x,z)=>Math.abs(x)<388&&Math.abs(z-rz(x))<7?lvl(x):-99;
  W.surface=(x,z)=>{if(Math.abs(z-rz(x))<5.5&&H(x,z)<lvl(x))return'water';return tDist(x,z)<2.6?'dirt':'grass';};
  const cG=C(0x5d7a35),cM=C(0x6f6a3a),cD=C(0x8a6c48),cB=C(0x7a6a4a);
  const N=Math.round(150*Q()+70);
  terrain(W,780,780,0,0,N,N,H,(x,z,c)=>{const n=U.fbm(x*.04,z*.04,2);c.copy(cG).lerp(cM,n);const td=tDist(x,z);c.lerp(cD,U.smooth(3.6,1.6,td));const dr=Math.abs(z-rz(x));c.lerp(cB,U.smooth(9,4,dr));},TX.forestFloor(),7);
  const dirt=TX.sand('#8f7150');
  ribbon(W,TS.filter((p,i)=>i%6===0).map(p=>[p.x,p.z]).concat([[TS[0].x,TS[0].z]]),3.6,dirt,.09,4,0xffffff,1);
  [RE,RN,RS].forEach(r=>ribbon(W,r.pts,4.2,dirt,.09,4));
  // torrente
  {const pos=[],idx=[];const n=380;for(let i=0;i<=n;i++){const x=-390+i*2.05;for(const s of [-1,1])pos.push(x,lvl(x),rz(x)+s*7.5);}
   for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
   W.group.add(makeWater(g,{amp:.03,alpha:.86,shallow:0x4d9cc0,deep:0x1d5a80,sky:0xa8cbe6}));
   // ponte di legno dove il sentiero attraversa
  }
  // alberi
  const oaks=[],spr=[];
  for(let i=0,tries=0;i<1700*Q()&&tries<20000;tries++){const x=rnd(-RB,RB),z=rnd(-RB,RB);if(Math.hypot(x,z)>RB+5)continue;
    if(tDist(x,z)<5)continue;if(Math.abs(z-rz(x))<9)continue;
    const o={x,y:H(x,z)-.2,z,s:rnd(.85,1.45),ry:rnd(0,TAU)};(Math.random()<.45?spr:oaks).push(o);i++;}
  addTrees(W,'oak',oaks,[0x5f8a34,0x6e9a3e,0x4f7a2c,0x7aa64a,0x8a9a40],.45);
  addTrees(W,'spruce',spr,[0x2f5a2c,0x355f30,0x284f26],.35);
  {const fm=new THREE.MeshStandardMaterial({map:TX.fern(),alphaTest:.4,side:THREE.DoubleSide,roughness:.9});
   const fg=EQ.merge([0,1,2].map(i=>EQ.xform(new THREE.PlaneGeometry(1.2,1.0),0,.45,0,-.5,i*1.05,0)));
   const L=[];for(let i=0;i<3600*Q();i++){const x=rnd(-RB,RB),z=rnd(-RB,RB);if(tDist(x,z)<3||Math.abs(z-rz(x))<6)continue;L.push({x,y:H(x,z),z,ry:rnd(0,TAU),s:rnd(.6,1.4),col:0xffffff,cm:rnd(.7,1.1)});}
   W.group.add(inst(fg,fm,L,false));
   const bushes=[];for(let i=0;i<520*Q();i++){const x=rnd(-RB,RB),z=rnd(-RB,RB);if(tDist(x,z)<4)continue;bushes.push({x,y:H(x,z)+.3,z,s:rnd(.6,1.3),sy:rnd(.5,.8),ry:rnd(0,3),col:[0x3f6a2a,0x4f7a32][i%2]});}
   W.group.add(inst(blob(1,1,2.2,.5),new THREE.MeshStandardMaterial({map:TX.leaves(),roughness:.9}),bushes));
   const L2=[];for(let i=0;i<2400*Q();i++){const x=rnd(-RB,RB),z=rnd(-RB,RB);if(tDist(x,z)<1.8)continue;L2.push({x,y:H(x,z),z,ry:rnd(0,3),s:rnd(.6,1.2)});}
   tufts(W,L2,0xc8d8a0);}
  {const rocks=[];for(let i=0;i<180;i++){const x=rnd(-RB,RB),z=rnd(-RB,RB);if(tDist(x,z)<3.5)continue;const s=rnd(.4,2.2);rocks.push({x,y:H(x,z),z,s,ry:rnd(0,TAU)});if(s>.9)W.colliders.push({x,z,r:s*.85,h:s*.85});}
   for(let i=0;i<60;i++){const x=rnd(-RB,RB),z=rz(x)+rnd(-6,6);rocks.push({x,y:H(x,z),z,s:rnd(.3,.8),ry:rnd(0,3)});}
   W.group.add(inst(blob(1,1,7.7,.6),mat(0x77746a,.9),rocks));}
  {const L=[];for(let i=0;i<220;i++){const p=TS[Math.random()*TS.length|0];const a=rnd(0,TAU),r=rnd(2.8,6);const x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;L.push({x,y:H(x,z),z,s:rnd(.6,1.3)});}
   W.group.add(inst(G.cyl(.03,.04,.14,6),mat(0xf2efe6,.8),L.map(a=>({x:a.x,y:a.y+.07*a.s,z:a.z,s:a.s}))));
   W.group.add(inst(new THREE.SphereGeometry(.09,10,6,0,TAU,0,1.6),mat(0xc81e1e,.5),L.map(a=>({x:a.x,y:a.y+.13*a.s,z:a.z,s:a.s}))));}
  const lm=new THREE.MeshStandardMaterial({map:TX.bark(),roughness:.95});
  for(let i=0;i<14;i++){const k=(60+i*79)%TS.length,p=TS[k],t=trail.getTangentAt(k/TS.length);const ang=Math.atan2(t.x,t.z)+Math.PI/2;
    if(Math.abs(p.z-rz(p.x))<12)continue;
    const L=4.6,y=H(p.x,p.z);const g=new THREE.Group();g.position.set(p.x,y,p.z);g.rotation.y=ang;W.group.add(g);
    mesh(G.cyl(.27,.32,L,12),lm,0,.28,0,g).rotation.x=Math.PI/2;
    const dx=Math.sin(ang)*L/2,dz=Math.cos(ang)*L/2;W.jumps.push({ax:p.x-dx,az:p.z-dz,bx:p.x+dx,bz:p.z+dz,h:.6});}
  {const lt=EQ.canvasTex(64,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,240,200,0)');gr.addColorStop(.3,'rgba(255,240,200,.35)');gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);const g2=g.createLinearGradient(0,0,w,0);g2.addColorStop(0,'rgba(0,0,0,1)');g2.addColorStop(.5,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=g2;g.fillRect(0,0,w,h);});W.tex.push(lt);
   const lmat=new THREE.MeshBasicMaterial({map:lt,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false,opacity:.6});
   for(let i=0;i<30;i++){const p=TS[Math.random()*TS.length|0];const m=new THREE.Mesh(new THREE.PlaneGeometry(rnd(2,4),18),lmat);m.position.set(p.x+rnd(-5,5),H(p.x,p.z)+8,p.z+rnd(-5,5));m.rotation.set(.35,rnd(0,TAU),.3);W.group.add(m);}}
  // capanno e area picnic
  {const p=loopAt(-.7,.7);const x=p.x-9,z=p.z+4,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);W.group.add(g);
   boxT(W,g,5,2.6,4,0,1.3,0,TX.wood('#7a5230'),2);mesh(roofGeo(5.6,4.6,1.4),new THREE.MeshStandardMaterial({map:TX.wood('#4a3018')}),0,2.6,0,g);W.colliders.push({x,z,hx:2.6,hz:2.1});
   for(let i=0;i<2;i++){const tx=x+6,tz=z-3+i*4;mesh(G.box(2,.08,.9),new THREE.MeshStandardMaterial({map:TX.wood('#8a5a34')}),tx,H(tx,tz)+.78,tz,W.group);for(const s of [-1,1])mesh(G.box(2,.06,.3),new THREE.MeshStandardMaterial({map:TX.wood('#8a5a34')}),tx,H(tx,tz)+.45,tz+s*.6,W.group);W.colliders.push({x:tx,z:tz,hx:1.1,hz:.9,h:.95});}
   W.spots.picnic={x:x+6,z:z-1};}
  let bt=1;
  W.updaters.push((dt,t,p)=>{bt-=dt;if(bt<0){bt=1+Math.random()*3;EQ.sfx.bird();}
    if(p){const dr=Math.abs(p.z-rz(p.x));EQ.loop('stream',.18*U.clamp(1-dr/40,0,1),1800,.5);EQ.loop('wind',.05,300,.5,'lowpass');}});
  for(let i=0;i<12;i++){const k=Math.floor((i+.5)/12*TS.length),p=TS[k];const a=rnd(0,TAU);const x=p.x+Math.cos(a)*1.2,z=p.z+Math.sin(a)*1.2;W.items.push({x,z,y:H(x,z)});}
  portal(W,'yard',RE.pts[4][0],RE.pts[4][1],-Math.PI/2);portal(W,'city',RN.pts[4][0],RN.pts[4][1],Math.PI);portal(W,'beach',RS.pts[4][0],RS.pts[4][1],0);
  W.itemKind='apple';
  const t0=trail.getTangentAt(0);
  W.spawn={x:TS[0].x,z:TS[0].z,h:Math.atan2(t0.x,t0.z)};
  {const T2=terrain(W,6400,6400,0,0,110,110,(x,z)=>H(x,z)-.9,(x,z,c)=>{const n=U.fbm(x*.04,z*.04,2);c.copy(cG).lerp(cM,n);},TX.forestFloor(),7);}
  outskirts(W,{r0:395,r1:2950,n:2600,type:'spruce',cols:[0x2f5a2c,0x355f30,0x284f26],fields:0,y:H});
  outskirts(W,{r0:395,r1:2950,n:1600,type:'oak',cols:[0x5f8a34,0x6e9a3e,0x4f7a2c],fields:0,y:H});
  W.boundR=2950;
  W.trail=TS;W.roads=[RE.S,RN.S,RS.S];W.rz=rz;
  return W;
};

/* ======================= CITTÀ ======================= */
EQ.buildCity=function(){
  const W=newWorld('city');
  W.sky={elev:46,azim:230,turb:3,ray:1.2,fog:0xb8c8d6,near:80,far:470,exposure:.62};
  const B=44,R=12,P=B+R,n=3; // blocchi da -3..3
  const ext=(n+.5)*P;
  ground(W,8000,TX.grass(),1330,-.02);
  patch(W,0,0,ext*2+R,ext*2+R,TX.asphalt(),6,0,.9);
  W.surface=(x,z)=>(Math.abs(x)<ext+6&&Math.abs(z)<ext+6)||Math.abs(x-28)<7||Math.abs(z-28)<7||Math.abs(z+28)<7?'hard':'grass';
  const blocks=[];
  for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const type=(i===0&&j===0)?'piazza':(i===1&&j===0)?'park':(i===-1&&j===-1)?'park2':(i===-1&&j===1)?'school':(i===2&&j===-2)?'park2':'build';blocks.push({i,j,x:i*P,z:j*P,type});}
  // marciapiedi
  {const geos=[];blocks.forEach(b=>{const s=B+5;geos.push(EQ.xform(G.box(s,.14,s),b.x,.07,b.z));});
   const t=TX.paving().clone();t.needsUpdate=true;t.repeat.set(1,1);W.tex.push(t);
   const g=EQ.merge(geos);const uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<uv.count;i++){uv.setXY(i,(p.getX(i)+p.getY(i)*0)/3.5,(p.getZ(i)+p.getY(i))/3.5);}
   mesh(g,new THREE.MeshStandardMaterial({map:t,roughness:.85}),0,0,0,W.group);}
  // segnaletica orizzontale
  {const dash=[],cross=[];
   for(let k=-n-1;k<=n;k++){const c=(k+.5)*P;
     for(let s=-ext;s<ext;s+=6){if(Math.abs(((s+ext)%P)-P/2)<R)continue;dash.push(EQ.xform(G.box(.15,.01,2.6),c,.015,s));dash.push(EQ.xform(G.box(2.6,.01,.15),s,.015,c));}
     for(let k2=-n-1;k2<=n;k2++){const c2=(k2+.5)*P;for(let q=-2.5;q<=2.5;q+=.9){cross.push(EQ.xform(G.box(.5,.01,3),c+q,.016,c2+R/2+2));cross.push(EQ.xform(G.box(.5,.01,3),c+q,.016,c2-R/2-2));}}}
   mesh(EQ.merge(dash.concat(cross)),mat(0xf2f2f2,.6),0,0,0,W.group).castShadow=false;}
  // edifici
  const walls=['#e8c48a','#d98e5f','#efd9b4','#c9765a','#f0e2c8','#d6a36a','#e2b8a0'];
  const shut=['#3f6b3a','#6b3f22','#3a5a6b','#5a6b3a'];
  const facGeos={},shopGeos={},roofGeos=[],cornGeos=[];
  const shops=[['BAR','#2f6b33'],['PIZZERIA','#c0392b'],['GELATERIA','#e86aa6'],['PANIFICIO','#a0612a'],['FARMACIA','#16a34a'],['FIORAIO','#7c3aed'],['EDICOLA','#1d4ed8'],['SELLERIA','#5a2e14'],['SUPERMERCATO','#d35400'],['LIBRERIA','#34495e'],['PASTICCERIA','#c2185b'],['GIOCATTOLI','#f39c12'],['FERRAMENTA','#7f8c8d'],['MACELLERIA','#922b21'],['PROFUMERIA','#8e44ad'],['OTTICA','#2471a3'],['TRATTORIA','#7b241c'],['BANCA','#1a5276']];
  const awn=[];
  let si=0;
  const uvScale=(g,w,h,d,rows)=>{const uv=g.attributes.uv;for(let f=0;f<6;f++){const ww=(f<2)?d:w;for(let k=0;k<4;k++){const i=f*4+k;if(f===2||f===3){uv.setXY(i,0,0);continue;}uv.setXY(i,uv.getX(i)*Math.round(Math.max(1,ww/3.4)),uv.getY(i)*rows);}}return g;};
  const building=(x,z,w,d,ry,fl,wc,sc,shop)=>{
    const gh=4, uh=fl*3.2;
    const k=wc+sc; if(!facGeos[k])facGeos[k]=[];
    const ug=uvScale(G.box(w,uh,d),w,uh,d,fl);EQ.xform(ug,0,gh+uh/2,0);ug.rotateY(ry);ug.translate(x,0,z);facGeos[k].push(ug);
    const sk=shop?shop[0]+wc:'plain'+wc;
    if(!shopGeos[sk])shopGeos[sk]={geos:[],wc,shop};
    const sg=uvScale(G.box(w,gh,d),w*.75,gh,d*.75,1);EQ.xform(sg,0,gh/2,0);sg.rotateY(ry);sg.translate(x,0,z);shopGeos[sk].geos.push(sg);
    const cg=G.box(w+.5,.35,d+.5);EQ.xform(cg,0,gh+uh+.17,0);cg.rotateY(ry);cg.translate(x,0,z);cornGeos.push(cg);
    const rg=roofGeo(w+.3,d+.3,2.2);rg.translate(0,gh+uh+.34,0);rg.rotateY(ry);rg.translate(x,0,z);roofGeos.push(rg);
    if(shop){const a={x,z,w,ry,gh,c:shop[1],name:shop[0],d};awn.push(a);}
  };
  blocks.filter(b=>b.type==='build').forEach(b=>{
    const dep=10,half=B/2;
    for(let side=0;side<4;side++){
      let pos=-half; const len=side<2?B:B-2*dep; if(side>=2)pos=-half+dep;
      while(pos<-half+len+(side>=2?dep:0)-1&&pos<half-(side>=2?dep:0)-1){
        const w=Math.min(rnd(8,14),half-(side>=2?dep:0)-pos); if(w<4)break;
        const c=pos+w/2, fl=2+(Math.random()*3|0);
        const wc=walls[Math.random()*walls.length|0], sc=shut[Math.random()*shut.length|0];
        const shop=Math.random()<.45?shops[si++%shops.length]:null;
        let x,z,ry;
        if(side===0){x=b.x+c;z=b.z+half-dep/2;ry=Math.PI;}
        else if(side===1){x=b.x-c;z=b.z-half+dep/2;ry=0;}
        else if(side===2){x=b.x+half-dep/2;z=b.z-c;ry=-Math.PI/2;}
        else {x=b.x-half+dep/2;z=b.z+c;ry=Math.PI/2;}
        // il fronte (+z locale) guarda verso la strada
        const fry=side===0?0:side===1?Math.PI:side===2?Math.PI/2:-Math.PI/2;
        building(x,z,w-.1,dep,fry,fl,wc,sc,shop);
        pos+=w;
      }
    }
    W.colliders.push({x:b.x,z:b.z,hx:B/2,hz:B/2,block:true});
  });
  for(const k in facGeos){const [wc,sc]=[k.slice(0,7),k.slice(7)];mesh(EQ.merge(facGeos[k]),new THREE.MeshStandardMaterial({map:TX.window(wc,sc),roughness:.85}),0,0,0,W.group);}
  for(const k in shopGeos){const s=shopGeos[k];const t=s.shop?TX.shop(s.wc,s.shop[0],s.shop[1]):TX.plaster(s.wc);mesh(EQ.merge(s.geos),new THREE.MeshStandardMaterial({map:t,roughness:.8}),0,0,0,W.group);}
  mesh(EQ.merge(cornGeos),mat(0xf2ead8,.8),0,0,0,W.group);
  mesh(EQ.merge(roofGeos),new THREE.MeshStandardMaterial({map:TX.tiles(),roughness:.85}),0,0,0,W.group);
  W.shops=awn;
  // tende dei negozi
  {const byC={};awn.forEach(a=>{(byC[a.c]=byC[a.c]||[]).push(a);});
   for(const c in byC){const geos=byC[c].map(a=>{const g=G.box(a.w*.8,.06,1.6);g.rotateX(.35);g.translate(0,a.gh-.35,5+.8);g.rotateY(a.ry);g.translate(a.x,0,a.z);return g;});
     mesh(EQ.merge(geos),new THREE.MeshStandardMaterial({map:TX.stripes(c,'#f4efe2'),roughness:.8}),0,0,0,W.group);}}
  // piazza
  {const pz=blocks.find(b=>b.type==='piazza');
   patch(W,pz.x,pz.z,B+4,B+4,TX.cobble(),2.2,.15,.8);
   // fontana
   const fg=new THREE.Group();fg.position.set(pz.x,0,pz.z);W.group.add(fg);
   const stone=new THREE.MeshStandardMaterial({map:TX.plaster('#d8d0c0'),roughness:.7});
   const ring=new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.4,.7,40,1,true),stone);ring.position.y=.5;ring.castShadow=true;fg.add(ring);
   mesh(G.tor(4.3,.18,8,40),stone,0,.85,0,fg).rotation.x=Math.PI/2;
   const wd=new THREE.CircleGeometry(4.2,40);wd.rotateX(-Math.PI/2);const fw=makeWater(wd,{amp:.02,alpha:.85,shallow:0x4fa6b4,deep:0x2a6f80});fw.position.y=.7;fg.add(fw);
   mesh(G.cyl(.35,.5,2.4,14),stone,0,1.4,0,fg);mesh(G.cyl(1.2,.4,.4,20),stone,0,2.6,0,fg);mesh(G.cyl(.15,.2,1,10),stone,0,3.2,0,fg);mesh(G.sph(.3,12,10),stone,0,3.8,0,fg);
   W.colliders.push({x:pz.x,z:pz.z,r:4.6});
   const drops=EQ.Particles(260,.12,0xddf2ff,{floor:.75});W.group.add(drops.obj);
   W.updaters.push((dt)=>{for(let i=0;i<6;i++){const a=rnd(0,TAU),v=rnd(1.2,2);drops.emit(pz.x+Math.cos(a)*.3,3.9,pz.z+Math.sin(a)*.3,Math.cos(a)*v,rnd(1.5,2.5),Math.sin(a)*v,1.2);}drops.update(dt,-9);});
   // chiesa e campanile
   const ch=new THREE.Group();ch.position.set(pz.x,0,pz.z+15);W.group.add(ch);
   boxT(W,ch,14,12,10,0,6,4,TX.plaster('#efe6d2'),3);
   const tri=new THREE.Shape();tri.moveTo(-7.4,0);tri.lineTo(0,4.4);tri.lineTo(7.4,0);mesh(new THREE.ShapeGeometry(tri),mat(0xefe6d2,.8,0,{side:THREE.DoubleSide}),0,12,-1.02,ch);
   mesh(roofGeo(14.6,10.4,4.4,true),new THREE.MeshStandardMaterial({map:TX.tiles()}),0,12,4,ch);
   mesh(G.box(3,5,.3),mat(0x5a3418,.6),0,2.5,-1.05,ch);
   const ro=mesh(new THREE.CircleGeometry(1.4,24),new THREE.MeshStandardMaterial({color:C(0x4a6aa0),roughness:.1,metalness:.4,emissive:C(0x101830)}),0,8.4,-1.06,ch);ro.rotation.y=Math.PI;
   for(const s of [-1,1])mesh(G.box(.6,11,.6),mat(0xe4dac4,.8),s*6.6,5.5,-1.1,ch);
   const tw=boxT(W,ch,4,24,4,10,12,6,TX.plaster('#e3c79c'),3);
   mesh(G.box(4.6,.4,4.6),mat(0xf2ead8,.8),10,24.2,6,ch);
   const cone=mesh(G.cone(3,4,4),new THREE.MeshStandardMaterial({map:TX.tiles()}),10,26.4,6,ch);cone.rotation.y=Math.PI/4;
   const ck=EQ.canvasTex(128,128,(g)=>{g.fillStyle='#f6f2e6';g.beginPath();g.arc(64,64,60,0,TAU);g.fill();g.strokeStyle='#222';g.lineWidth=5;g.stroke();g.lineWidth=6;g.beginPath();g.moveTo(64,64);g.lineTo(64,22);g.moveTo(64,64);g.lineTo(92,70);g.stroke();for(let i=0;i<12;i++){const a=i/12*TAU;g.fillRect(64+Math.cos(a)*50-2,64+Math.sin(a)*50-2,4,4);}});W.tex.push(ck);
   mesh(new THREE.CircleGeometry(1.2,24),new THREE.MeshStandardMaterial({map:ck}),10,19,3.98,ch).rotation.y=Math.PI;
   for(let k=0;k<2;k++){const bell=mesh(G.box(2,2.4,4.1),mat(0x222222,.8),10,21.4,6,ch);bell.scale.set(k?1:.0001,1,k?.0001:1);}
   W.colliders.push({x:pz.x,z:pz.z+19,hx:7.2,hz:5.2},{x:pz.x+10,z:pz.z+21,hx:2.2,hz:2.2});
   // tavolini del bar
   for(let i=0;i<6;i++){const x=pz.x-15+(i%2)*3.2,z=pz.z-12+(i>>1)*5;mesh(G.cyl(.45,.45,.05,14),mat(0xfafafa,.5),x,.9,z,W.group);mesh(G.cyl(.04,.04,.8,6),mat(0x333333,.4,.6),x,.5,z,W.group);
     const u=mesh(G.cone(1.6,.5,8),new THREE.MeshStandardMaterial({map:TX.stripes('#c0392b','#f4efe2'),side:THREE.DoubleSide}),x,2.6,z,W.group);mesh(G.cyl(.03,.03,2.4,6),mat(0xdddddd,.5),x,1.3,z,W.group);
     for(const s of [-1,1])mesh(G.box(.4,.45,.4),mat(0x2f6b33,.5),x+s*.7,.37,z,W.group);W.colliders.push({x,z,r:1.1,h:1.0});}
   // piccioni
   const pg=[];const pm=mat(0x7a7d86,.7);
   for(let i=0;i<24;i++){const g=new THREE.Group();W.group.add(g);mesh(G.sph(.1,8,6),pm,0,.12,0,g).scale.set(.8,.8,1.3);mesh(G.sph(.06,8,6),mat(0x5f6b7a,.6),0,.22,.1,g);
     const hx=pz.x+rnd(-12,12),hz=pz.z+rnd(-12,-5);pg.push({g,hx,hz,x:hx,z:hz,y:.15,fly:0,vx:0,vz:0,ph:rnd(0,9)});}
   W.updaters.push((dt,t,p)=>{let scared=false;pg.forEach(b=>{
     if(p&&b.fly<=0&&Math.hypot(p.x-b.x,p.z-b.z)<7){b.fly=4+rnd(0,2);const a=Math.atan2(b.x-p.x,b.z-p.z)+rnd(-.5,.5);b.vx=Math.sin(a)*5;b.vz=Math.cos(a)*5;scared=true;}
     if(b.fly>0){b.fly-=dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.y=Math.min(8,b.y+dt*4);b.g.rotation.y=Math.atan2(b.vx,b.vz);if(b.fly<=0){b.x=b.hx+rnd(-3,3);b.z=b.hz+rnd(-3,3);b.y=6;}}
     else{b.y=Math.max(.15,b.y-dt*3);b.g.rotation.y+=Math.sin(t*2+b.ph)*dt*2;}
     b.g.position.set(b.x,b.y+(b.fly>0?0:Math.abs(Math.sin(t*6+b.ph))*.02),b.z);});if(scared)EQ.sfx.pigeons();});
   W.spots.piazza={x:pz.x,z:pz.z};
  }
  // parchi
  blocks.filter(b=>b.type==='park'||b.type==='park2').forEach((b,k)=>{
    patch(W,b.x,b.z,B+1,B+1,TX.grass(),6,.15);
    patch(W,b.x,b.z,B+1,3,TX.gravel(),4,.16);patch(W,b.x,b.z,3,B+1,TX.gravel(),4,.161);
    const tr=[];for(let i=0;i<18;i++){let x=b.x+rnd(-19,19),z=b.z+rnd(-19,19);if(Math.abs(x-b.x)<3||Math.abs(z-b.z)<3)continue;if(b.type==='park'&&Math.abs(x-b.x)<14&&Math.abs(z-b.z)<14)continue;tr.push({x,z,y:.15,s:rnd(.7,1),ry:rnd(0,3)});}
    addTrees(W,'oak',tr,[0x6e9a3e,0x7aa64a],.45);
    for(let i=0;i<4;i++){const a=i*Math.PI/2,x=b.x+Math.cos(a)*6,z=b.z+Math.sin(a)*6;const bn=new THREE.Group();bn.position.set(x,.15,z);bn.rotation.y=-a+Math.PI/2;W.group.add(bn);
      mesh(G.box(1.8,.08,.5),new THREE.MeshStandardMaterial({map:TX.wood('#8a5a34')}),0,.45,0,bn);mesh(G.box(1.8,.4,.06),new THREE.MeshStandardMaterial({map:TX.wood('#8a5a34')}),0,.75,-.24,bn);
      for(const s of [-1,1])mesh(G.box(.06,.45,.5),mat(0x222222,.4,.6),s*.8,.22,0,bn);W.colliders.push({x,z,r:1,h:.9});}
    if(b.type==='park'){ // percorso con balle di fieno e siepi
      const hm=new THREE.MeshStandardMaterial({map:TX.straw(),roughness:1});
      const jp=[[b.x-10,b.z+9,0],[b.x+10,b.z+9,0],[b.x+10,b.z-9,Math.PI/2],[b.x-10,b.z-9,Math.PI/2]];
      jp.forEach(([x,z,a],i)=>{const g=new THREE.Group();g.position.set(x,.15,z);g.rotation.y=a;W.group.add(g);
        if(i%2===0){for(const s of [-1,1]){const hb=mesh(G.box(1.3,.55,.6),hm,s*.68,.28,0,g);}}
        else{mesh(blob(1,1,3.3,.25),new THREE.MeshStandardMaterial({map:TX.leaves(),color:C(0x3f7a2c)}),0,.4,0,g).scale.set(1.5,.45,.35);}
        const dx=Math.cos(a)*1.4,dz=-Math.sin(a)*1.4;W.jumps.push({ax:x-dx,az:z-dz,bx:x+dx,bz:z+dz,h:.6});});
    }
  });
  // lampioni e alberi stradali
  {const L=[],lp=[];const curb=(P-B-5)/2;const dRoad=s=>{const m=((s+ext)%P+P)%P;return Math.min(m,P-m);};for(let k=-n-1;k<=n;k++){const c=(k+.5)*P;for(let s=-ext+8;s<ext;s+=16){if(dRoad(s)<R/2+2.5)continue;
      for(const o of [-R/2-.6,R/2+.6]){L.push({x:c+o,z:s});L.push({x:s,z:c+o});}}
     // lampioni radi sul bordo del marciapiede, alternati sui due lati
     let side=1;for(let s=-ext+14;s<ext;s+=40){const o=side*(curb+.45);side=-side;if(dRoad(s)>R/2+2)lp.push({x:c+o,z:s});if(dRoad(s+20)>R/2+2)lp.push({x:s+20,z:c-o});}}
   W.group.add(inst(G.cyl(.07,.1,4.5,8),mat(0x2a2a2a,.4,.6),lp.map(a=>({x:a.x,y:2.25,z:a.z}))));
   W.group.add(inst(G.sph(.25,10,8),new THREE.MeshStandardMaterial({color:0xfff6d0,emissive:C(0x554422),roughness:.2}),lp.map(a=>({x:a.x,y:4.6,z:a.z}))));
   lp.forEach(a=>W.colliders.push({x:a.x,z:a.z,r:.2}));
   const tp=L.filter((a,i)=>i%2===1&&i%3!==0).map(a=>({x:a.x,z:a.z,y:.14,s:rnd(.55,.7),ry:rnd(0,3)}));
   addTrees(W,'oak',tp,[0x6e9a3e,0x7aa64a],.4);}
  // auto parcheggiate
  {const geos=[];
   for(let k=-n-1;k<=n;k++){const c=(k+.5)*P;for(let s2=-ext+10;s2<ext-10;s2+=7){if(Math.abs(((s2+ext)%P)-P/2)<R+3)continue;if(Math.random()<.55)continue;
     const vertical=Math.random()<.5;const tp=EQ.pick(['hatch','hatch','sedan','suv','van']);
     const x=vertical?c+R/2-1.3:s2, z=vertical?s2:c-R/2+1.3, ry=vertical?Math.PI:-Math.PI/2;
     const col=EQ.pick(EQ.CAR_COLS);const gg=EQ.carGeo(tp,col).clone();gg.rotateY(ry);gg.translate(x,0,z);geos.push(gg);
     const cl={x,z,hx:vertical?1:2.3,hz:vertical?2.3:1,car:true,h:tp==='van'?99:tp==='suv'?1.6:1.4};W.colliders.push(cl);(W.parked=W.parked||[]).push({x,z,ry,tp,col,count:gg.attributes.position.count,coll:cl});}}
   const pm=mesh(EQ.merge(geos),EQ.CARMAT,0,0,0,W.group);{let st=0;W.parked.forEach(p=>{if(p.mesh)return;p.start=st;st+=p.count;p.mesh=pm;});
    W.parked=W.parked.filter(p=>!W.parked.some(q=>q!==p&&(Math.abs(p.ry-Math.PI)<.01?(Math.abs(q.x-p.x)<.5&&q.z<p.z&&p.z-q.z<11):(Math.abs(q.z-p.z)<.5&&q.x<p.x&&p.x-q.x<11))));}}
  // scuola con cortile e giochi
  blocks.filter(b=>b.type==='school').forEach(b=>{
    patch(W,b.x,b.z,B+1,B+1,TX.concrete(),3,.15,.9);
    const sx=b.x,sz=b.z+B/2-6;const t=TX.window('#f2d7a0','#2471a3').clone();t.needsUpdate=true;t.repeat.set(10,3);W.tex.push(t);
    mesh(G.box(40,10,10),new THREE.MeshStandardMaterial({map:t,roughness:.85}),sx,5,sz,W.group);mesh(G.box(41,.5,11),mat(0xf2ead8,.8),sx,10.2,sz,W.group);
    const lb=EQ.labelTex('SCUOLA PRIMARIA',{bg:'#2471a3',w:1024,h:128,font:'bold 80px Fredoka, Trebuchet MS, sans-serif'});W.tex.push(lb);
    mesh(new THREE.PlaneGeometry(10,1.25),new THREE.MeshStandardMaterial({map:lb}),sx,8.2,sz-5.06,W.group).rotation.y=Math.PI;
    mesh(G.box(3,3,.2),mat(0x5a3418,.6),sx,1.5,sz-5.05,W.group);
    W.colliders.push({x:sx,z:sz,hx:20.2,hz:5.2});
    const yd={x:b.x,z:b.z-5,hx:19,hz:14};W.spots.school={x:sx,z:sz-6,yard:yd};
    // recinzione del cortile con cancello
    woodFence(W,[[b.x-21,b.z+B/2-11],[b.x-21,b.z-B/2+1],[b.x-3,b.z-B/2+1]],{h:1.2,rails:3,white:true});woodFence(W,[[b.x+3,b.z-B/2+1],[b.x+21,b.z-B/2+1],[b.x+21,b.z+B/2-11]],{h:1.2,rails:3,white:true});
    // scivolo, altalene, canestro
    const sc=new THREE.Group();sc.position.set(b.x-12,.15,b.z-4);W.group.add(sc);
    for(const s3 of [-.4,.4])mesh(G.box(.08,2,.08),mat(0xc0392b,.4),s3,1,-1,sc);mesh(G.box(.9,.08,.9),mat(0xc0392b,.4),0,2,-1,sc);
    const sl=mesh(G.box(.7,.06,3),mat(0xf1c40f,.3),0,1,.4,sc);sl.rotation.x=.62;W.colliders.push({x:b.x-12,z:b.z-4,r:1.6});
    const sw=new THREE.Group();sw.position.set(b.x+8,.15,b.z-2);W.group.add(sw);
    for(const s3 of [-2,2]){const a1=mesh(G.box(.08,2.6,.08),mat(0x2a58c8,.4),s3,1.2,-.7,sw);a1.rotation.x=.25;const a2=mesh(G.box(.08,2.6,.08),mat(0x2a58c8,.4),s3,1.2,.7,sw);a2.rotation.x=-.25;}
    mesh(G.box(4.2,.1,.1),mat(0x2a58c8,.4),0,2.45,0,sw);W.swings=[];
    for(const s3 of [-1,1]){const g=new THREE.Group();g.position.set(s3,2.4,0);sw.add(g);mesh(G.box(.02,1.8,.02),mat(0x888888,.4,.6),-.22,-.9,0,g);mesh(G.box(.02,1.8,.02),mat(0x888888,.4,.6),.22,-.9,0,g);mesh(G.box(.5,.05,.25),mat(0x111111,.5),0,-1.8,0,g);W.swings.push(g);}
    W.colliders.push({x:b.x+8,z:b.z-2,hx:2.3,hz:1});
    const hp=new THREE.Group();hp.position.set(b.x,.15,b.z-14);W.group.add(hp);mesh(G.cyl(.08,.08,3,8),mat(0x555555,.4,.6),0,1.5,-1,hp);mesh(G.box(1.6,1,.06),mat(0xffffff,.5),0,3,-.8,hp);mesh(G.tor(.23,.02,6,16),mat(0xff6a00,.4),0,2.7,-.5,hp).rotation.x=Math.PI/2;
    W.updaters.push((dt,t)=>{W.swings.forEach((g,i)=>g.rotation.x=Math.sin(t*2.2+i*1.7)*.5);});
  });
  // casa del giocatore
  {const hb=blocks.find(b=>b.i===2&&b.j===-2);const hx=hb.x+6,hz=hb.z+6;const g=new THREE.Group();g.position.set(hx,.15,hz);W.group.add(g);
   boxT(W,g,9,5.5,8,0,2.75,0,TX.plaster('#f4e3c2'),3);mesh(roofGeo(9.8,8.8,2.6),new THREE.MeshStandardMaterial({map:TX.tiles()}),0,5.5,0,g);
   mesh(G.box(1.4,2.3,.1),mat(0x2f6b33,.5),0,1.15,-4.02,g);for(const s2 of [-1,1]){mesh(G.box(1.3,1.3,.08),new THREE.MeshStandardMaterial({color:C(0x88a8c0),roughness:.1,metalness:.3}),s2*2.8,3.6,-4.02,g);mesh(G.box(1.3,1.1,.08),new THREE.MeshStandardMaterial({color:C(0x88a8c0),roughness:.1,metalness:.3}),s2*2.8,1.5,-4.02,g);}
   const lb=EQ.labelTex('🏠 CASA DI '+(EQ.pname?EQ.pname().toUpperCase():''),{bg:'#2f6b33',w:1024,h:160,font:'bold 80px Fredoka, Trebuchet MS, sans-serif'});W.tex.push(lb);
   mesh(new THREE.PlaneGeometry(3.6,.56),new THREE.MeshStandardMaterial({map:lb}),0,2.75,-4.06,g).rotation.y=Math.PI;
   woodFence(W,[[hx-6,hz-7],[hx-6,hz+5.5],[hx+6,hz+5.5],[hx+6,hz-7],[hx+1.5,hz-7]],{h:1,rails:2,white:true,coll:false});
   W.colliders.push({x:hx,z:hz,hx:4.7,hz:4.2});W.spots.home={x:hx,z:hz-6};}
  W.spots.park={x:P,z:0};
  W.grid={P,R,B,n,ext};W.blocks=blocks;
  W.grazeAt=(x,z)=>W.surface(x,z)==='grass'||blocks.some(b=>(b.type==='park'||b.type==='park2')&&Math.abs(x-b.x)<B/2&&Math.abs(z-b.z)<B/2);
  // strade verso le altre località
  const road=(pts)=>{const r=ribbon(W,pts,12,TX.asphalt(),.012,6,0xffffff,.9);const dash=[];r.pts.forEach((p,i)=>{if(i%4)return;const q=r.pts[Math.min(r.pts.length-1,i+1)];dash.push(EQ.xform(G.box(.15,.01,2.2),p.x,.03,p.z,0,Math.atan2(q.x-p.x,q.z-p.z),0));});mesh(EQ.merge(dash),mat(0xf2f2f2,.6),0,0,0,W.group).castShadow=false;return r;};
  const rS=road([[28,-ext],[28,-260],[28,-440]]),rE=road([[ext,28],[300,28],[440,28]]),rWw=road([[-ext,-28],[-300,-28],[-440,-28]]);
  portal(W,'yard',28,-440,0);portal(W,'beach',440,28,-Math.PI/2);portal(W,'forest',-440,-28,Math.PI/2);
  W.outRoads=[rS.pts,rE.pts,rWw.pts];
  {const ridx=pathIndex([rS.pts,rE.pts,rWw.pts]);const tr=[];
   for(let i=0,k=0;i<380*Q()&&k<5000;k++){const x=rnd(-450,450),z=rnd(-450,450);if(Math.abs(x)<ext+14&&Math.abs(z)<ext+14)continue;if(ridx(x,z,14)<10)continue;tr.push({x,z,s:rnd(.8,1.3),ry:rnd(0,TAU)});i++;}
   addTrees(W,'oak',tr,[0x6e9a3e,0x7aa64a,0x5f8a34],.45);
   [[-300,-300,120,90,'wheat'],[300,-300,120,100,'alfalfa'],[-300,300,110,110,'plowed'],[300,300,120,90,'wheat'],[160,-330,80,60,'plowed']].forEach(f=>field(W,f[0],f[1],f[2],f[3],f[4]));}
  // semafori decorativi
  for(const [x,z] of [[P/2+R/2+1,P/2+R/2+1],[-P/2-R/2-1,-P/2-R/2-1],[P/2+R/2+1,-P/2-R/2-1],[-P/2-R/2-1,P/2+R/2+1]]){
    mesh(G.cyl(.07,.07,3.2,8),mat(0x333333,.4,.6),x,1.6,z,W.group);mesh(G.box(.35,.9,.3),mat(0x222222,.5),x,3.3,z,W.group);
    [0xff3030,0xffb000,0x30d050].forEach((c,i)=>mesh(G.sph(.09,8,6),new THREE.MeshStandardMaterial({color:C(c),emissive:C(i===2?c:0x000000),roughness:.3}),x,3.6-i*.28,z+.16,W.group));
    W.colliders.push({x,z,r:.2});}
  // coccarde da raccogliere
  const spots=[];for(let k=-n-1;k<=n;k++){const c=(k+.5)*P;spots.push([c,rnd(-ext+15,ext-15)],[rnd(-ext+15,ext-15),c]);}
  spots.sort(()=>Math.random()-.5);
  spots.slice(0,12).forEach(s=>W.items.push({x:s[0],z:s[1],y:0}));
  W.itemKind='rosette';
  outskirts(W,{r0:470,ok:(x,z)=>!(Math.abs(x)<460&&Math.abs(z)<460)&&Math.abs(x-28)>10&&Math.abs(z-28)>10&&Math.abs(z+28)>10});
  W.bounds={x0:-3000,x1:3000,z0:-3000,z1:3000};
  W.spawn={x:0,z:-P/2,h:Math.PI/2};
  let bellT=1;W.updaters.push((dt)=>{if(bellT>0){bellT-=dt;if(bellT<=0)EQ.sfx.bell();}});
  return W;
};
/* ======================= CONCORSO IPPICO ======================= */
EQ.buildShow=function(){
  const W=newWorld('show');
  W.sky={elev:40,azim:160,turb:3,ray:1.3,fog:0xb3c8d8,near:100,far:500};
  const grp=W.group;
  ground(W,8000,TX.grass(),1280);
  const A={cx:0,cz:0,hx:70,hz:48};W.spots.arena=A;
  patch(W,0,0,A.hx*2,A.hz*2,TX.sand(),4,.02,1);
  patch(W,0,-72,30,16,TX.gravel(),5,.012);
  W.surface=(x,z)=>Math.abs(x)<A.hx&&Math.abs(z)<A.hz?'sand':(Math.abs(x)<15&&z<-64&&z>-80)?'hard':'grass';
  const fw=mat(0xf6f6f2,.55);
  {const geos=[];const ax=A.hx,az=A.hz;
   const seg=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1),n=Math.round(L/3);for(let i=0;i<=n;i++){const t=i/n;geos.push(EQ.xform(G.box(.15,1.3,.15),x1+(x2-x1)*t,.65,z1+(z2-z1)*t));}
     for(const y of [.5,.95])geos.push(EQ.xform(G.box(L,.13,.07),(x1+x2)/2,y,(z1+z2)/2,0,-a,0));
     W.colliders.push({x:(x1+x2)/2,z:(z1+z2)/2,hx:L/2,hz:.15,rot:a,fence:true,h:1.1});};
   seg(-ax,az,ax,az);seg(-ax,-az,-ax,az);seg(ax,-az,ax,az);seg(-ax,-az,-3.5,-az);seg(3.5,-az,ax,-az);
   mesh(EQ.merge(geos),fw,0,0,0,grp);
   const gate=new THREE.Group();grp.add(gate);for(const y of [.5,.95])mesh(G.box(7,.13,.07),mat(0xc0392b,.5),0,y,-az,gate);
   W.arenaGate=gate;gate.visible=false;W.gateColl={x:0,z:-az,hx:3.5,hz:.15,off:true,h:1.1};W.colliders.push(W.gateColl);
   const words=['GRAN PREMIO','EQUITAPP','CONCORSO IPPICO','SALTO OSTACOLI','CAMPIONATO','BRAVI!'];const bc=['#c0392b','#2f6b33','#1d4ed8','#7c3aed','#d97706','#0f766e'];
   let k=0;const board=(x,z,ry)=>{const t=EQ.labelTex(words[k%6],{bg:bc[k%6],w:512,h:96,radius:6,font:'bold 54px Fredoka, Trebuchet MS, sans-serif'});k++;W.tex.push(t);const m=mesh(new THREE.PlaneGeometry(4,.75),new THREE.MeshStandardMaterial({map:t,roughness:.6}),x,.45,z,grp);m.rotation.y=ry;};
   for(let x=-62;x<=62;x+=12)board(x,az-.08,Math.PI);
   for(let z=-40;z<=40;z+=10){board(-ax+.08,z,Math.PI/2);board(ax-.08,z,-Math.PI/2);}}
  // tribune su tre lati
  W.spots.standsList=[];
  const conc=new THREE.MeshStandardMaterial({map:TX.concrete(),roughness:.85});
  const stand=(x,z,ry,len,cols)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;grp.add(g);
    for(let r=0;r<6;r++){mesh(G.box(len,.5+r*.5,1.4),conc,0,(.5+r*.5)/2,1.4*r+.7,g);mesh(G.box(len,.06,.45),mat(cols[r%cols.length],.5),0,.5+r*.5+.03,1.4*r+.95,g);}
    mesh(G.box(len+2,.2,9.8),mat(0xf2f2f2,.5),0,6.4,3.9,g);for(let xx=-len/2;xx<=len/2+.1;xx+=len/4)mesh(G.box(.2,6.4,.2),mat(0x666666,.5,.5),xx,3.2,8.6,g);
    mesh(G.box(len,3.4,.15),conc,0,1.7,8.4,g);W.spots.standsList.push({g,rows:6,step:.5,depth:1.4,len});
    g.updateMatrixWorld(true);const c=g.localToWorld(new V3(0,0,4.3));W.colliders.push({x:c.x,z:c.z,hx:len/2+.3,hz:4.5,rot:-ry});};
  stand(0,A.hz+3.2,0,136,[0xc0392b,0xffffff]);stand(A.hx+3.2,0,Math.PI/2,92,[0x1d4ed8,0xffffff]);stand(-A.hx-3.2,0,-Math.PI/2,92,[0x2f6b33,0xffffff]);
  // torre della giuria e tabellone
  {const g=new THREE.Group();g.position.set(56,0,-60);grp.add(g);for(const [x,z] of [[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]])mesh(G.box(.2,3,.2),mat(0xffffff,.6),x,1.5,z,g);
   mesh(G.box(3.6,.2,3.6),mat(0x5a3418,.6),0,3,0,g);mesh(G.box(3.6,2,3.6),mat(0x2f6b33,.6),0,4.1,0,g);mesh(G.box(3.4,.9,.06),new THREE.MeshStandardMaterial({color:C(0x88a8c0),roughness:.1,metalness:.3}),0,4.4,1.82,g);
   mesh(roofGeo(4.2,4.2,1),mat(0xc0392b,.6),0,5.1,0,g);sign(W,'GIURIA',56,6.6,-58.1,0,2.4,.5,'#c0392b');W.colliders.push({x:56,z:-60,hx:2,hz:2});W.spots.judges={x:56,y:3.1,z:-60};
   const sb=EQ.labelTex('🏆 GRAN PREMIO EQUITAPP',{bg:'#111827',fg:'#ffd23f',w:1024,h:160,font:'bold 70px Fredoka, Trebuchet MS, sans-serif'});W.tex.push(sb);
   for(const x of [-6,6])mesh(G.box(.3,6,.3),mat(0x444444,.4,.6),-56+x,3,-60,grp);mesh(new THREE.PlaneGeometry(13,2),new THREE.MeshBasicMaterial({map:sb}),-56,5.4,-59.8,grp);W.colliders.push({x:-56,z:-60,hx:6.5,hz:.4});}
  // bandiere
  {const fc=[0xc0392b,0x1d4ed8,0xf1c40f,0x2f6b33,0xffffff,0x7c3aed];let i=0;for(let x=-65;x<=65;x+=10){for(const z of [-A.hz-3]){mesh(G.cyl(.05,.06,7,6),mat(0xdddddd,.4,.6),x,3.5,z,grp);const f=mesh(G.box(.02,.9,1.4),mat(fc[i++%6],.7),x,6.4,z+.7,grp);}}}
  // camion e campo prova
  {const tr=EQ.buildHorseTruck();tr.position.set(-8,0,-72);grp.add(tr);W.colliders.push({x:-8,z:-72,hx:1.4,hz:4.4});W.spots.truck={x:-8,z:-72,ramp:{x:-8,z:-78}};
   const tr2=EQ.buildHorseTruck(0xf4f4f2,0x1d4ed8);tr2.position.set(-14,0,-72);grp.add(tr2);W.colliders.push({x:-14,z:-72,hx:1.4,hz:4.4});
   patch(W,48,-84,28,20,TX.sand(),4,.02,1);woodFence(W,[[34,-94],[62,-94],[62,-74],[34,-74],[34,-80]],{h:1.2,rails:2,white:true});W.spots.warm={x:48,z:-84,hx:14,hz:10};}
  // alberi
  {const tr=[];for(let i=0;i<220*Q();i++){const a=rnd(0,TAU),r=rnd(135,300);tr.push({x:Math.cos(a)*r,z:Math.sin(a)*r,s:rnd(.8,1.3),ry:rnd(0,TAU)});}addTrees(W,'oak',tr,[0x6e9a3e,0x7aa64a,0x5f8a34],.45);
   const L=[];for(let i=0;i<1500*Q();i++){const x=rnd(-170,170),z=rnd(-170,170);if(W.surface(x,z)!=='grass'||(Math.abs(x)<86&&Math.abs(z)<66)||(x>32&&x<64&&z<-72&&z>-96))continue;L.push({x,z,ry:rnd(0,3),s:rnd(.6,1.3)});}tufts(W,L);}
  outskirts(W,{r0:320});
  W.bounds={x0:-3000,x1:3000,z0:-3000,z1:3000};
  W.spawn={x:-2,z:-63,h:0};W.spawnRide=W.spawn;
  W.updaters.push((dt,t,p)=>{EQ.loop('crowd',.016+.006*Math.sin(t*.3),420,.4,'lowpass');});
  return W;
};

/* ======================= CASA MIA ======================= */
EQ.buildHome=function(){
  const W=newWorld('home');
  W.sky={elev:36,azim:120,turb:3.5,ray:1.3,fog:0xb3c8d8,near:90,far:460};
  const grp=W.group;
  W.groundM=ground(W,8000,TX.grass(),1330);
  const GD={x0:-22,x1:22,z0:-12,z1:18};W.spots.garden=GD;
  const lawn=TX.grass().clone();lawn.needsUpdate=true;lawn.repeat.set(9,6);W.tex.push(lawn);
  const lm=mesh(new THREE.PlaneGeometry(44,30),new THREE.MeshStandardMaterial({map:lawn,roughness:1,color:C(0xd8ffc8)}),0,.015,3,grp);lm.rotation.x=-Math.PI/2;
  W.surface=(x,z)=>(Math.abs(x)<2.5&&z>16)||(x>8&&x<18&&z<-12&&z>-28)?'hard':'grass';
  // casa a due piani
  {const g=new THREE.Group();g.position.set(0,0,-18);grp.add(g);
   const t=TX.window('#f4e3c2','#2f6b33').clone();t.needsUpdate=true;t.repeat.set(4,2);W.tex.push(t);
   mesh(G.box(16,6.4,10),new THREE.MeshStandardMaterial({map:t,roughness:.85}),0,3.2,0,g);mesh(roofGeo(17,11,3.2),new THREE.MeshStandardMaterial({map:TX.tiles()}),0,6.4,0,g);
   mesh(G.box(1.6,2.6,.12),mat(0x5a3418,.5),0,1.3,5.02,g);mesh(G.box(17,.25,3),mat(0xefe6d2,.8),0,3.2,6.4,g);
   for(const x of [-7.5,7.5])mesh(G.box(.25,3.2,.25),mat(0xffffff,.6),x,1.6,7.7,g);
   const pt=new THREE.Mesh(new THREE.PlaneGeometry(17,3),new THREE.MeshStandardMaterial({map:TX.wood('#a27a52'),roughness:.8}));pt.rotation.x=-Math.PI/2;pt.position.set(0,.06,6.4);g.add(pt);
   mesh(G.box(1.2,2.6,1.2),mat(0x9a4a2a,.8),5,7.6,-2,g);
   const lb=EQ.labelTex('🏡 CASA DI '+(EQ.pname?EQ.pname().toUpperCase():''),{bg:'#2f6b33',w:1024,h:160,font:'bold 80px Fredoka, Trebuchet MS, sans-serif'});W.tex.push(lb);
   mesh(new THREE.PlaneGeometry(4.2,.65),new THREE.MeshStandardMaterial({map:lb}),0,2.9,5.08,g);
   W.colliders.push({x:0,z:-18,hx:8.2,hz:5.2});}
  // garage e vialetto
  {patch(W,13,-20,10,16,TX.paving(),3,.02,.85);const g=new THREE.Group();g.position.set(13,0,-24);grp.add(g);boxT(W,g,7,3.2,6,0,1.6,0,TX.plaster('#efe2c8'),3);mesh(roofGeo(7.6,6.6,1.4),new THREE.MeshStandardMaterial({map:TX.tiles()}),0,3.2,0,g);mesh(G.box(5,2.6,.1),mat(0xdddddd,.4,.3),0,1.3,3.02,g);W.colliders.push({x:13,z:-24,hx:3.6,hz:3.1});}
  // staccionata bianca del giardino con cancello verso la strada
  woodFence(W,[[-2.6,GD.z1],[GD.x0,GD.z1],[GD.x0,GD.z0],[-8.2,GD.z0]],{h:1.1,rails:3,white:true});
  woodFence(W,[[2.6,GD.z1],[GD.x1,GD.z1],[GD.x1,GD.z0],[18.4,GD.z0]],{h:1.1,rails:3,white:true});
  // palo per legare, abbeveratoio, mangiatoia, capannina
  {const wd=new THREE.MeshStandardMaterial({map:TX.wood('#7a5230'),roughness:.85});
   for(const x of [10,14])mesh(G.box(.2,1.3,.2),wd,x,.65,-4,grp);mesh(G.box(4.4,.14,.16),wd,12,1.2,-4,grp);W.colliders.push({x:12,z:-4,hx:2.2,hz:.15});
   W.spots.tie={x:12,z:-1.6,h:Math.PI,post:new V3(12,1.2,-4)};
   mesh(G.box(2.4,.6,.8),mat(0x7a7a7a,.4,.5),15,.3,6,grp);mesh(G.box(2.2,.05,.6),new THREE.MeshStandardMaterial({color:C(0x4a7a8a),roughness:.1}),15,.58,6,grp);W.colliders.push({x:15,z:6,hx:1.3,hz:.5,h:.6});
   const hr=new THREE.Group();hr.position.set(17,0,12);grp.add(hr);mesh(G.box(1.6,.1,.7),wd,0,1.2,0,hr);for(const x of [-.7,.7])mesh(G.box(.1,1.2,.1),wd,x,.6,0,hr);
   mesh(G.sph(.6,10,8),new THREE.MeshStandardMaterial({map:TX.straw(),roughness:1}),0,1.45,0,hr).scale.set(1.2,.6,.6);W.colliders.push({x:17,z:12,r:.8});
   const sh=new THREE.Group();sh.position.set(-15,0,6);grp.add(sh);boxT(W,sh,6,2.8,.2,0,1.4,-2.4,TX.wood('#7a5230'),2);for(const x of [-3,3])boxT(W,sh,.2,2.8,4.8,x,1.4,0,TX.wood('#7a5230'),2);
   const r=mesh(G.box(6.6,.15,5.4),wd,0,2.9,0,sh);r.rotation.x=.08;const st=TX.straw().clone();st.needsUpdate=true;st.repeat.set(2,2);W.tex.push(st);
   const f=mesh(new THREE.PlaneGeometry(5.8,4.6),new THREE.MeshStandardMaterial({map:st,roughness:1}),0,.03,0,sh);f.rotation.x=-Math.PI/2;
   W.colliders.push({x:-15,z:3.6,hx:3,hz:.15},{x:-18,z:6,hx:.15,hz:2.4},{x:-12,z:6,hx:.15,hz:2.4});W.spots.shelter={x:-15,z:6};}
  // aiuole, panchina, altalena, alberi da frutto
  {const L=[];const fc=[0xff6fa8,0xffe14d,0xffffff,0xb38cff,0xff5a5a];for(let i=0;i<300;i++){const side=i%2?1:-1;const x=side*rnd(4,20),z=rnd(-10.5,-8.5);L.push({x,y:.15,z,s:rnd(.7,1.2),col:fc[i%5]});}
   for(let i=0;i<120;i++){const x=rnd(-20,20),z=rnd(16,17.3);if(Math.abs(x)<3)continue;L.push({x,y:.15,z,s:rnd(.7,1.2),col:fc[i%5]});}grp.add(inst(G.sph(.08,6,4),mat(0xffffff,.8),L,false));
   const bn=new THREE.Group();bn.position.set(-6,0,-6);grp.add(bn);mesh(G.box(1.8,.08,.5),new THREE.MeshStandardMaterial({map:TX.wood('#8a5a34')}),0,.45,0,bn);mesh(G.box(1.8,.4,.06),new THREE.MeshStandardMaterial({map:TX.wood('#8a5a34')}),0,.75,-.24,bn);W.colliders.push({x:-6,z:-6,hx:1,hz:.4,h:.9});
   W.seats=[{x:-6,z:-5.8,h:0,y:0}];
   addTrees(W,'oak',[{x:-19,z:14,s:.8,ry:1},{x:19,z:-8,s:.75,ry:2},{x:-19,z:-8,s:.7,ry:3}],[0x6e9a3e,0x7aa64a],.45);}
  // strada verso il maneggio e case vicine
  {ribbon(W,[[0,17],[0,40],[0,80],[1,120]],5,TX.sand('#a88a62'),.03,5);ribbon(W,[[-200,60],[-60,60],[0,60],[60,60],[200,60]],7,TX.asphalt(),.035,6,0xffffff,.9);const bR=ribbon(W,[[60,60],[110,20],[150,-40],[190,-100]],4.5,TX.sand('#cdb48a'),.03,4);W.beachPath=pathIndex([bR.pts]);
   const walls=['#e8c48a','#d98e5f','#efd9b4','#c9e0ea','#f0e2c8'];
   [[-40,30],[40,30],[-70,85],[45,90],[-35,-30],[42,-28]].forEach(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=z>60?Math.PI:0;grp.add(g);
     boxT(W,g,11,5.5,9,0,2.75,0,TX.window(walls[i%5],'#3f6b3a'),3);mesh(roofGeo(11.8,9.8,2.6),new THREE.MeshStandardMaterial({map:TX.tiles()}),0,5.5,0,g);W.colliders.push({x,z,hx:5.8,hz:4.8});});
   const tr=[];for(let i=0;i<200*Q();i++){const a=rnd(0,TAU),r=rnd(55,240);const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(z-60)<8||Math.abs(x)<5||W.beachPath(x,z,10)<7||(x>-60&&x<-4&&z>64&&z<130))continue;tr.push({x,z,s:rnd(.8,1.3),ry:rnd(0,TAU)});}addTrees(W,'oak',tr,[0x6e9a3e,0x7aa64a,0x5f8a34],.45);}
  portal(W,'yard',1,118,Math.PI);
  portal(W,'city',194,60,-Math.PI/2);portal(W,'forest',-194,60,Math.PI/2);portal(W,'beach',188,-100,-Math.PI/2-.6);
  /* ---- interno della casa (lontano dal giardino, si entra dalla porta) ---- */
  {const OX=0,OZ=-400,R=new THREE.Group();R.position.set(OX,0,OZ);grp.add(R);W.interior={ox:OX,oz:OZ,b:{x0:OX-10.6,x1:OX+10.6,z0:OZ-7.6,z1:OZ+7.6}};
   const P=(x,z)=>({x:OX+x,z:OZ+z});
   const col=(x,z,hx,hz,h)=>W.colliders.push({x:OX+x,z:OZ+z,hx,hz,h:h||99});
   const wood=new THREE.MeshStandardMaterial({map:TX.wood('#b88a5a'),roughness:.7});
   const parquet=EQ.canvasTex(256,256,(g,w,h)=>{g.fillStyle='#b98a58';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=32)for(let x=(y/32%2)*48;x<w+96;x+=96){g.fillStyle=`hsl(30,${35+Math.random()*10}%,${45+Math.random()*10}%)`;g.fillRect(x-96,y+1,95,30);}g.fillStyle='rgba(0,0,0,.15)';for(let y=0;y<h;y+=32)g.fillRect(0,y,w,1);},6,4);W.tex.push(parquet);
   const tiles=EQ.canvasTex(128,128,(g,w,h)=>{g.fillStyle='#e8eef0';g.fillRect(0,0,w,h);g.strokeStyle='#b8c4c8';g.lineWidth=3;for(let i=0;i<=w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}},3,3);W.tex.push(tiles);
   const fl=(x,z,w,d,t,c)=>{const m=mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({map:t,roughness:.55,color:C(c||0xffffff),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),x,.03,z,R);m.rotation.x=-Math.PI/2;};
   fl(0,0,22,16,parquet);
   {const tf=(x,z,w,d,c)=>{const m=mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({map:tiles,roughness:.4,color:C(c||0xffffff),polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-16}),x,.07,z,R);m.rotation.x=-Math.PI/2;m.renderOrder=1;};tf(9,-4,3.9,7.9);tf(7,5,7.9,5.9,0xfff4e0);}
   const wallM=new THREE.MeshStandardMaterial({map:TX.plaster('#f3ead8'),roughness:.9});
   const wall=(x1,z1,x2,z2,h)=>{h=h||2.8;const L=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1);const m=mesh(G.box(L,h,.15),wallM,(x1+x2)/2,h/2,(z1+z2)/2,R);m.rotation.y=-a;
     if(h>1)W.colliders.push({x:OX+(x1+x2)/2,z:OZ+(z1+z2)/2,hx:L/2,hz:.12,rot:a});return m;};
   wall(-11,-8,11,-8);wall(-11,-8,-11,8);wall(11,-8,11,8);wall(-11,8,-.8,8);wall(.8,8,11,8);wall(-.8,8,.8,8,.5).position.y=2.55;
   // muro tra zona giorno e zona notte con porte
   wall(-11,0,-10.4,0);wall(-9.2,0,-1.6,0);wall(-.4,0,3.9,0);wall(5.1,0,8.4,0);wall(9.6,0,11,0);
   wall(-4,-8,-4,0);wall(2,-8,2,0);wall(7,-8,7,0);
   for(const x of[-.85,.85])mesh(G.box(.12,2.3,.25),mat(0x5a3418,.5),x,1.15,8,R);
   {const cm=new THREE.MeshStandardMaterial({color:C(0xfbf8f0),roughness:.95,side:THREE.DoubleSide});const ce=new THREE.Mesh(new THREE.PlaneGeometry(22.4,16.4),cm);ce.rotation.x=Math.PI/2;ce.position.set(0,2.8,0);R.add(ce);ce.userData.noShadow=true;
    const lm=new THREE.MeshBasicMaterial({color:0xfff4d6});for(const [x,z] of [[-7,3],[-1.5,5],[7,4],[-7.5,-4],[-1,-4],[4.5,-4],[9,-4]]){const l=new THREE.Mesh(G.cyl(.32,.32,.05,18),lm);l.position.set(x,2.76,z);R.add(l);l.userData.noShadow=true;}}
   // SOGGIORNO
   const sofaM=mat(0x3b5b8a,.9);mesh(G.box(3.2,.45,1),sofaM,-7,.32,3.4,R);mesh(G.box(3.2,.7,.25),sofaM,-7,.75,3.95,R);for(const sd of[-1,1])mesh(G.box(.25,.6,1),sofaM,-7+sd*1.6,.5,3.4,R);
   for(let i=0;i<3;i++)mesh(G.box(.4,.3,.12),mat([0xf1c40f,0xe86aa6,0xffffff][i],.9),-8+i,.7,3.75,R);col(-7,3.5,1.7,.55,.6);
   mesh(G.box(1.4,.08,.7),wood,-7,.42,1.9,R);for(const [x,z] of [[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]])mesh(G.box(.06,.4,.06),wood,-7+x,.2,1.9+z,R);col(-7,1.9,.72,.38,.5);
   mesh(G.box(2.6,.5,.45),wood,-7,.25,.4,R);col(-7,.4,1.3,.25,.6);
   const tvC=document.createElement('canvas');tvC.width=256;tvC.height=144;const tvT=new THREE.CanvasTexture(tvC);tvT.encoding=THREE.sRGBEncoding;W.tex.push(tvT);
   const tvg=tvC.getContext('2d');tvg.fillStyle='#0a0a0e';tvg.fillRect(0,0,256,144);tvT.needsUpdate=true;
   mesh(G.box(2.1,1.25,.08),mat(0x111111,.3),-7,1.3,.3,R);const scr=new THREE.Mesh(new THREE.PlaneGeometry(1.95,1.1),new THREE.MeshBasicMaterial({map:tvT}));scr.position.set(-7,1.3,.35);R.add(scr);
   W.tv={c:tvC,g:tvg,t:tvT};
   const rug=EQ.canvasTex(128,128,(g,w,h)=>{g.fillStyle='#a0392b';g.fillRect(0,0,w,h);g.strokeStyle='#f1c40f';g.lineWidth=6;g.strokeRect(10,10,w-20,h-20);g.strokeRect(28,28,w-56,h-56);});W.tex.push(rug);
   const rg=mesh(new THREE.PlaneGeometry(4,2.6),new THREE.MeshStandardMaterial({map:rug,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8}),-7,.035,2.3,R);rg.rotation.x=-Math.PI/2;
   // tavolo da pranzo
   mesh(G.box(2,.08,1.1),wood,-1.5,.78,5.4,R);for(const [x,z] of [[-.9,-.45],[.9,-.45],[-.9,.45],[.9,.45]])mesh(G.box(.07,.76,.07),wood,-1.5+x,.38,5.4+z,R);col(-1.5,5.4,1.05,.6,.85);
   const chairs=[[-2,4.45,0],[-1,4.45,0],[-2,6.35,Math.PI],[-1,6.35,Math.PI]];W.seats=W.seats||[];
   chairs.forEach(([x,z,h])=>{mesh(G.box(.45,.06,.45),wood,x,.45,z,R);mesh(G.box(.45,.5,.06),wood,x,.72,z-Math.cos(h)*.21,R);for(const [a,b] of [[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])mesh(G.box(.04,.45,.04),wood,x+a,.22,z+b,R);W.seats.push({x:OX+x,z:OZ+z,h,y:0});});
   // fruttiera e piante
   mesh(G.cyl(.25,.15,.12,12),mat(0xffffff,.3),-1.5,.88,5.4,R);for(let i=0;i<4;i++)mesh(G.sph(.07,8,6),mat([0xc2262d,0xf1c40f,0x6cc04a,0xf07b16][i],.4),-1.6+i*.07,.97,5.4+(i%2)*.05,R);
   for(const [x,z] of [[-10.4,7.4],[-10.4,4.6]]){mesh(G.cyl(.25,.2,.45,12),mat(0xc0603a,.7),x,.22,z,R);mesh(G.sph(.45,10,8),mat(0x3f8a2c,.8),x,.85,z,R);}
   // CUCINA
   const cab=mat(0xf4f1ea,.5),top=mat(0x4a4a4a,.3,.2);
   mesh(G.box(6,.9,.65),cab,7.8,.45,7.6,R);mesh(G.box(6.05,.05,.7),top,7.8,.92,7.6,R);col(7.8,7.6,3.05,.36,.95);
   mesh(G.box(.65,.9,4),cab,10.6,.45,4.8,R);mesh(G.box(.7,.05,4.05),top,10.6,.92,4.8,R);col(10.6,4.8,.36,2.05,.95);
   mesh(G.box(.7,.08,.5),mat(0x222222,.3,.5),8.3,.96,7.6,R);for(const [a,b] of [[-.18,-.12],[.18,-.12],[-.18,.12],[.18,.12]])mesh(G.cyl(.08,.08,.02,12),mat(0x111111,.5),8.3+a,1.0,7.6+b,R);
   mesh(G.box(.6,.12,.4),mat(0xb8bcc0,.2,.9),6,.9,7.6,R);
   mesh(G.box(.8,2,.7),mat(0xdde2e6,.25,.4),10.5,1,2.2,R);mesh(G.box(.04,.5,.04),mat(0x888888,.3,.8),10.1,1.3,2.5,R);col(10.5,2.2,.42,.37);
   mesh(G.box(1,.9,3.6),cab,3.6,.45,4.6,R);mesh(G.box(1.1,.05,3.7),mat(0x8a5a34,.4),3.6,.92,4.6,R);col(3.6,4.6,.55,1.85,.95);
   for(let i=0;i<3;i++)mesh(G.cyl(.18,.18,.04,12),mat(0x222222,.5),2.7,.7,3.6+i,R);
   mesh(G.cyl(.18,.14,.22,12),mat(0xc0392b,.4,.3),8.1,1.08,7.5,R);
   // CAMERA DA LETTO (matrimoniale)
   mesh(G.box(2.2,.5,2.4),wood,-7.5,.25,-6.6,R);mesh(G.box(2.1,.22,2.25),mat(0xffffff,.8),-7.5,.6,-6.5,R);mesh(G.box(2.12,.08,1.5),mat(0x5b8bd0,.9),-7.5,.73,-6.1,R);
   for(const sd of[-1,1])mesh(G.box(.8,.15,.45),mat(0xffffff,.9),-7.5+sd*.5,.78,-7.4,R);mesh(G.box(2.3,1.1,.1),wood,-7.5,.75,-7.85,R);col(-7.5,-6.6,1.15,1.25,.85);
   mesh(G.box(.6,2.2,2.4),wood,-10.6,1.1,-3,R);col(-10.6,-3,.35,1.25);
   for(const x of [-9.1,-5.9]){mesh(G.box(.5,.5,.45),wood,x,.25,-7.5,R);mesh(G.cyl(.08,.12,.35,10),mat(0xf6e7b0,.6),x,.7,-7.5,R);}
   // CAMERETTA dei cugini
   mesh(G.box(1.1,.4,2.1),mat(0xe86aa6,.6),-3.3,.2,-6.7,R);mesh(G.box(1,.18,2),mat(0xffffff,.8),-3.3,.48,-6.7,R);mesh(G.box(1.02,.06,1.2),mat(0xf1c40f,.9),-3.3,.6,-6.3,R);col(-3.3,-6.7,.6,1.1,.6);
   mesh(G.box(1.2,.06,.6),wood,.8,.75,-7.5,R);for(const sd of[-1,1])mesh(G.box(.06,.72,.55),wood,.8+sd*.55,.36,-7.5,R);col(.8,-7.5,.62,.32,.8);
   for(let i=0;i<5;i++)mesh(G.box(.3,.3,.3),mat([0xc0392b,0x2a58c8,0xf1c40f,0x2ecc71,0x9b59b6][i],.6),-1.8+i*.45,.15,-2+((i%2)*.4),R);
   const ph=mesh(G.box(.5,.6,.4),mat(0x8a5a32,.6),.6,.3,-1.6,R);mesh(G.sph(.17,8,6),mat(0x8a5a32,.6),.6,.75,-1.5,R);
   // STUDIO con PC
   mesh(G.box(1.8,.06,.8),wood,4.5,.76,-7.3,R);for(const sd of[-1,1])mesh(G.box(.06,.74,.75),wood,4.5+sd*.85,.37,-7.3,R);col(4.5,-7.3,.92,.42,.8);
   const pcC=document.createElement('canvas');pcC.width=256;pcC.height=160;const pcT=new THREE.CanvasTexture(pcC);pcT.encoding=THREE.sRGBEncoding;W.tex.push(pcT);
   mesh(G.box(.85,.52,.05),mat(0x111111,.3),4.5,1.15,-7.55,R);mesh(G.box(.06,.25,.06),mat(0x222222,.3),4.5,.88,-7.55,R);
   const pcs=new THREE.Mesh(new THREE.PlaneGeometry(.78,.46),new THREE.MeshBasicMaterial({map:pcT}));pcs.position.set(4.5,1.15,-7.52);R.add(pcs);W.pc={c:pcC,g:pcC.getContext('2d'),t:pcT};
   mesh(G.box(.55,.03,.18),mat(0x333333,.4),4.5,.8,-7.1,R);mesh(G.box(.5,.45,.5),mat(0x222222,.6),4.5,.48,-6.4,R);mesh(G.box(.5,.55,.08),mat(0x222222,.6),4.5,.95,-6.18,R);
   mesh(G.box(.4,1.9,2.6),wood,6.7,.95,-4.2,R);for(let i=0;i<4;i++)for(let k=0;k<8;k++)mesh(G.box(.28,.32,.07),mat([0xc0392b,0x2a58c8,0x2f6b33,0xf1c40f,0x8e44ad][(i+k)%5],.7),6.65,.35+i*.45,-5.3+k*.3,R);col(6.7,-4.2,.25,1.35);
   // BAGNO
   mesh(G.box(1.6,.6,.8),mat(0xffffff,.2),10,.3,-7.4,R);mesh(G.box(1.4,.05,.6),mat(0x7fb3d5,.1),10,.58,-7.4,R);mesh(G.cyl(.04,.04,1.6,6),mat(0xcccccc,.2,.8),10.6,1.4,-7.7,R);mesh(G.cyl(.12,.12,.04,10),mat(0xcccccc,.2,.8),10.4,2.15,-7.6,R);col(10,-7.4,.85,.45,.65);
   mesh(G.box(.45,.45,.6),mat(0xffffff,.2),7.5,.22,-7.4,R);mesh(G.box(.45,.5,.15),mat(0xffffff,.2),7.5,.6,-7.75,R);col(7.5,-7.4,.28,.35,.5);
   mesh(G.box(.7,.15,.45),mat(0xffffff,.2),10.6,.85,-3,R);mesh(G.box(.3,.7,.3),mat(0xffffff,.2),10.6,.4,-3,R);mesh(G.box(.05,.7,.6),new THREE.MeshStandardMaterial({color:C(0xcfe2ea),roughness:.03,metalness:.95}),10.9,1.5,-3,R);col(10.6,-3,.36,.3,.95);
   // ===== ARREDI EXTRA: finestre, quadri, acquario, pianoforte, stereo, gatto, specchiera, cavallo a dondolo, disegno, tappetino, torta =====
   {const glassM=new THREE.MeshBasicMaterial({color:0xbfe4ff}),frameM=mat(0xffffff,.5);
    const win=(x,z,ry,w,h,y,cur)=>{const g=new THREE.Group();g.position.set(x,y||1.65,z);g.rotation.y=ry;R.add(g);
      const gl=new THREE.Mesh(new THREE.PlaneGeometry(w,h),glassM);gl.position.z=.005;g.add(gl);
      for(const [a,b,c,d] of [[w+.12,.07,0,h/2],[w+.12,.07,0,-h/2],[.07,h,-w/2,0],[.07,h,w/2,0],[.04,h,0,0],[w,.04,0,0]]){const m=new THREE.Mesh(G.box(a,b,.05),frameM);m.position.set(c,d,.02);g.add(m);}
      mesh(G.box(w+.25,.05,.14),frameM,0,-h/2-.05,.07,g);
      if(cur)for(const sd of[-1,1]){const c=new THREE.Mesh(G.box(.3,h+.35,.04),mat(cur,.95));c.position.set(sd*(w/2+.12),.05,.07);g.add(c);}
      if(cur){const bar=new THREE.Mesh(G.cyl(.02,.02,w+.8,6),mat(0x8a5a34,.5));bar.rotation.z=Math.PI/2;bar.position.set(0,h/2+.22,.08);g.add(bar);}};
    
    win(-9.6,-7.92,0,1.1,1,1.75,0x7a9fd6);win(-.6,-7.92,0,1,1,1.75,0xf29ac0);win(3,-7.92,0,.9,.9,1.8,0x6aa86a);win(8.6,-7.92,0,.6,.5,2.1);
    win(10.92,-1.6,-Math.PI/2,.8,.8,1.8);win(-7,7.92,Math.PI,1.6,1.1,1.65,0xd9534f);win(-2.6,7.92,Math.PI,1.2,1,1.7,0xd9534f);win(7.8,7.92,Math.PI,1.4,.8,1.75,0xf6e7b0);
    // quadri con cavalli
    const pic=(x,y,z,ry,w,h,draw)=>{const t=EQ.canvasTex(192,Math.round(192*h/w),draw);W.tex.push(t);const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;R.add(g);
      mesh(G.box(w+.1,h+.1,.04),mat(0x6b4226,.5),0,0,0,g);const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.8}));p.position.z=.025;g.add(p);return p;};
    const land=(sky,gr,em)=>(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,sky);q.addColorStop(1,'#fff');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle=gr;g.fillRect(0,h*.68,w,h);g.font=Math.round(h*.45)+'px serif';g.textAlign='center';g.fillText(em,w*.5,h*.82);g.font=Math.round(h*.18)+'px serif';g.fillText('☀️',w*.85,h*.25);};
    pic(-2.8,1.9,.1,0,1.1,.75,land('#7cc0f0','#6aa84f','🐎'));pic(-10.9,1.7,6,Math.PI/2,1.3,.9,land('#f5b06a','#c9a35a','🏇'));
    pic(-7.5,2.05,-7.9,0,1.2,.6,land('#9fd2f5','#7fbf5a','🐴'));pic(10.9,1.8,.9,-Math.PI/2,.9,.6,land('#ffd6a0','#88c070','🌻'));
    pic(5.3,1.9,-.1,Math.PI,1,.7,(g,w,h)=>{g.fillStyle='#2f6b33';g.fillRect(0,0,w,h);g.font=Math.round(h*.5)+'px serif';g.textAlign='center';g.fillText('🏆',w/2,h*.62);g.fillStyle='#ffe9a8';g.font='bold '+Math.round(h*.14)+'px sans-serif';g.fillText('CAMPIONESSA',w/2,h*.9);});
    // orologio
    {const t=EQ.canvasTex(128,128,(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.arc(64,64,60,0,TAU);g.fill();g.strokeStyle='#333';g.lineWidth=6;g.stroke();g.fillStyle='#333';for(let i=0;i<12;i++){const a=i/12*TAU;g.fillRect(64+Math.sin(a)*48-3,64-Math.cos(a)*48-3,6,6);}g.lineWidth=5;g.beginPath();g.moveTo(64,64);g.lineTo(64,28);g.moveTo(64,64);g.lineTo(92,70);g.stroke();});W.tex.push(t);
     const c=new THREE.Mesh(new THREE.CircleGeometry(.3,24),new THREE.MeshBasicMaterial({map:t}));c.position.set(7.2,2.1,.1);R.add(c);}
    // tappeti camere
    const rugT=(c1,c2)=>{const t=EQ.canvasTex(128,128,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.fillStyle=c2;for(let i=0;i<8;i++){g.beginPath();g.arc(64,64,60-i*8,0,TAU);g.fill();[c1,c2]=[c2,c1];g.fillStyle=c2;}});W.tex.push(t);return t;};
    {const r1=mesh(new THREE.CircleGeometry(1.1,32),new THREE.MeshStandardMaterial({map:rugT('#f29ac0','#ffffff'),roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8}),-1.3,.036,-4.3,R);r1.rotation.x=-Math.PI/2;
     const r2=mesh(new THREE.PlaneGeometry(2.4,1.4),new THREE.MeshStandardMaterial({map:rugT('#e6d3a8','#c98a5a'),roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8}),-7.5,.036,-4.6,R);r2.rotation.x=-Math.PI/2;}
    // lampada da terra
    mesh(G.cyl(.18,.2,.04,12),mat(0x333333,.4,.6),-10.3,.02,3.2,R);mesh(G.cyl(.02,.02,1.5,6),mat(0x333333,.4,.6),-10.3,.77,3.2,R);mesh(G.cyl(.18,.3,.35,14,true),new THREE.MeshStandardMaterial({color:C(0xfff1c8),emissive:C(0xffd27a),emissiveIntensity:.6,side:THREE.DoubleSide}),-10.3,1.62,3.2,R);
    // ACQUARIO
    mesh(G.box(.6,.75,1.7),wood,-10.6,.375,1.6,R);col(-10.6,1.6,.32,.86,.9);
    mesh(G.box(.5,.06,1.55),mat(0xd8c49a,.9),-10.6,.78,1.6,R);
    const aq=new THREE.Mesh(G.box(.52,.55,1.6),new THREE.MeshStandardMaterial({color:C(0x7fd0ff),transparent:true,opacity:.35,roughness:.05,depthWrite:false}));aq.position.set(-10.6,1.03,1.6);aq.renderOrder=2;R.add(aq);
    for(const sd of[-1,1]){mesh(G.box(.56,.04,.04),mat(0x222222,.4),-10.6,1.32,1.6+sd*.8,R);mesh(G.box(.04,.04,1.62),mat(0x222222,.4),-10.6+sd*.27,1.32,1.6,R);}
    {const wt=new THREE.Mesh(new THREE.PlaneGeometry(.5,1.56),new THREE.MeshStandardMaterial({color:C(0x4fb4e8),transparent:true,opacity:.5,roughness:.1}));wt.rotation.x=-Math.PI/2;wt.position.set(-10.6,1.24,1.6);R.add(wt);}
    for(let i=0;i<4;i++)mesh(G.cone(.03,.25+i%2*.12,5),mat(0x2e9e4a,.8),-10.65+(i%2)*.1,.92,1.0+i*.38,R);
    W.fish=[];for(let i=0;i<5;i++){const f=new THREE.Group();const c=[0xff7f1f,0xffd23a,0xff4d6d,0x3ab0ff,0xff9a2e][i];
      const b=new THREE.Mesh(G.sph(.045,8,6),mat(c,.4));b.scale.set(.6,1,1.5);f.add(b);const t=new THREE.Mesh(G.cone(.035,.06,4),mat(c,.4));t.rotation.x=-Math.PI/2;t.position.z=-.08;f.add(t);
      f.position.set(OX-10.6+(i%3-1)*.12,.92+i*.07,OZ+1.6);f.userData={ph:i*1.3,sp:.5+i*.12,y:.92+i*.07};grp.add(f);W.fish.push(f);}
    // PIANOFORTE
    {const pm=mat(0x141414,.15,.2);mesh(G.box(1.5,1.2,.55),pm,-5.8,.6,7.55,R);mesh(G.box(1.5,.08,.3),pm,-5.8,.74,7.15,R);
     mesh(G.box(1.42,.05,.24),mat(0xfafafa,.3),-5.8,.79,7.13,R);for(let k=0;k<14;k++){if(k%7===2||k%7===6)continue;mesh(G.box(.05,.04,.13),pm,-6.43+k*.1,.82,7.2,R);}
     mesh(G.box(.5,.4,.04),mat(0xf6f2e6,.7),-5.8,1.12,7.3,R);col(-5.8,7.45,.78,.42,1.2);
     mesh(G.box(.85,.06,.38),pm,-5.8,.46,6.62,R);for(const [a,b] of [[-.38,-.15],[.38,-.15],[-.38,.15],[.38,.15]])mesh(G.box(.04,.44,.04),pm,-5.8+a,.22,6.62+b,R);}
    // STEREO con casse
    mesh(G.box(1.6,.5,.4),wood,-2.6,.25,.32,R);mesh(G.box(.7,.18,.3),mat(0x222222,.3,.4),-2.6,.6,.3,R);mesh(G.box(.2,.05,.02),new THREE.MeshBasicMaterial({color:0x3aff8a}),-2.6,.63,.46,R);
    for(const sd of[-1,1]){mesh(G.box(.35,.9,.32),mat(0x1d1d1d,.5),-2.6+sd*1.05,.45,.3,R);for(const y of[.3,.65])mesh(G.cyl(.11,.11,.02,14),mat(0x555555,.4),-2.6+sd*1.05,y,.47,R).rotation.x=Math.PI/2;}
    col(-2.6,.32,1.25,.24,.9);
    {const ball=new THREE.Mesh(G.sph(.18,10,8),new THREE.MeshStandardMaterial({color:C(0xdddddd),metalness:1,roughness:.15,flatShading:true}));ball.position.set(OX-2.6,2.45,OZ+2);grp.add(ball);
     mesh(G.cyl(.01,.01,.35,4),mat(0x888888,.3),-2.6,2.65,2,R);W.disco=ball;}
    // GATTO che dorme sul tappeto
    {const cat=EQ.buildAnimal('cat',{col:0x9a9a9a,belly:0xf2f2f2});cat.root.position.set(OX-4.7,0,OZ+1.5);cat.root.rotation.y=-.6;cat.root.scale.setScalar(1.5);grp.add(cat.root);cat.root.userData.pet=null;W.cat=cat;
     const bed=mesh(G.tor(.32,.08,8,16),mat(0xc0392b,.9),-4.7,.06,1.5,R);bed.rotation.x=Math.PI/2;}
    // SPECCHIERA in camera
    mesh(G.box(.5,.75,1.1),wood,-4.35,.375,-3,R);col(-4.35,-3,.27,.58,.8);
    mesh(G.box(.06,1,.8),wood,-4.14,1.35,-3,R);const mir=new THREE.Mesh(new THREE.PlaneGeometry(.66,.86),new THREE.MeshStandardMaterial({color:C(0xd8eef8),metalness:.95,roughness:.05}));mir.position.set(-4.18,1.35,-3);mir.rotation.y=-Math.PI/2;R.add(mir);
    for(let i=0;i<3;i++)mesh(G.cyl(.04,.04,.12,8),mat([0xe86aa6,0xf1c40f,0x9b59b6][i],.3),-4.35,.81,-3.3+i*.25,R);
    // CAVALLO A DONDOLO nella cameretta
    {const rk=new THREE.Group();rk.position.set(OX-1.3,0,OZ-4.3);grp.add(rk);const wm=mat(0xf2e2c4,.6),dm=mat(0x8a5a32,.6),rm=mat(0xc0392b,.5);
     for(const sd of[-1,1]){const r=new THREE.Mesh(G.tor(1.3,.04,6,20,Math.PI*.42),dm);r.rotation.z=Math.PI*1.29;r.position.set(0,1.38,sd*.22);rk.add(r);}
     for(const [x,sd] of [[.42,1],[.42,-1],[-.42,1],[-.42,-1]]){const l=new THREE.Mesh(G.cyl(.04,.04,.42,6),wm);l.position.set(x,.3,sd*.17);l.rotation.x=sd*.25;rk.add(l);}
     const b=new THREE.Mesh(G.cap?G.cap(.18,.7):G.box(.95,.3,.34),wm);b.position.set(0,.62,0);rk.add(b);
     const nk=new THREE.Mesh(G.box(.18,.45,.2),wm);nk.position.set(.48,.85,0);nk.rotation.z=-.4;rk.add(nk);const hd=new THREE.Mesh(G.box(.38,.18,.18),wm);hd.position.set(.66,1.05,0);rk.add(hd);
     const mn=new THREE.Mesh(G.box(.08,.4,.06),rm);mn.position.set(.42,.98,0);mn.rotation.z=-.4;rk.add(mn);const tl=new THREE.Mesh(G.cone(.07,.35,6),rm);tl.position.set(-.55,.6,0);tl.rotation.z=-2.3;rk.add(tl);
     const sd=new THREE.Mesh(G.box(.34,.06,.38),rm);sd.position.set(0,.79,0);rk.add(sd);for(const s2 of[-1,1]){const e=new THREE.Mesh(G.sph(.025,6,5),mat(0x111111,.3));e.position.set(.72,1.1,s2*.09);rk.add(e);}
     W.rock=rk;col(-1.3,-4.3,.75,.3,.9);}
    // DISEGNO alla scrivania della cameretta
    {const c=document.createElement('canvas');c.width=128;c.height=96;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;W.tex.push(t);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,128,96);t.needsUpdate=true;
     const pp=new THREE.Mesh(new THREE.PlaneGeometry(.5,.36),new THREE.MeshStandardMaterial({map:t,roughness:.9}));pp.rotation.x=-Math.PI/2;pp.position.set(1.08,.785,-7.4);R.add(pp);
     const wp=new THREE.Mesh(new THREE.PlaneGeometry(.6,.45),new THREE.MeshStandardMaterial({map:t,roughness:.9}));wp.position.set(.8,1.75,-7.91);wp.visible=false;R.add(wp);
     for(let i=0;i<4;i++){const k=mesh(G.cyl(.012,.012,.16,5),mat([0xc0392b,0x2a58c8,0x2ecc71,0xf1c40f][i],.5),.4+i*.05,.79,-7.25,R);k.rotation.z=Math.PI/2;}
     W.draw={c,g,t,wp,n:0};
     // quaderno dei compiti, libri, lampada, sedia
     {const c2=document.createElement('canvas');c2.width=128;c2.height=96;const t2=new THREE.CanvasTexture(c2);t2.encoding=THREE.sRGBEncoding;W.tex.push(t2);const g2=c2.getContext('2d');
      const nb=new THREE.Mesh(new THREE.PlaneGeometry(.42,.3),new THREE.MeshStandardMaterial({map:t2,roughness:.9}));nb.rotation.x=-Math.PI/2;nb.position.set(.5,.785,-7.35);R.add(nb);W.hw={c:c2,g:g2,t:t2};if(EQ.drawHW)EQ.drawHW(W.hw,0);}
     for(let i=0;i<4;i++)mesh(G.box(.26,.05,.34),mat([0xc0392b,0x2a58c8,0x2ecc71,0xf1c40f][i],.6),.32,.8+i*.05,-7.6,R).rotation.y=i*.15;
     mesh(G.box(1.3,.04,.26),wood,.8,1.15,-7.86,R);for(let i=0;i<11;i++)mesh(G.box(.07,.24+(i%3)*.04,.2),mat([0xc0392b,0x2a58c8,0x2f6b33,0xf1c40f,0x8e44ad,0xe67e22][i%6],.7),.25+i*.1,1.3+(i%3)*.02,-7.86,R);
     mesh(G.cyl(.08,.1,.03,10),mat(0x2ecc71,.4),1.3,.79,-7.62,R);mesh(G.cyl(.015,.015,.35,6),mat(0x2ecc71,.4),1.3,.96,-7.62,R);mesh(G.cone(.1,.14,10,true),new THREE.MeshStandardMaterial({color:C(0x2ecc71),emissive:C(0xfff2b0),emissiveIntensity:.3}),1.3,1.12,-7.5,R);
     mesh(G.box(.42,.05,.4),mat(0xe86aa6,.6),.8,.45,-6.8,R);mesh(G.box(.42,.45,.05),mat(0xe86aa6,.6),.8,.7,-6.6,R);for(const [a,b] of [[-.18,-.17],[.18,-.17],[-.18,.17],[.18,.17]])mesh(G.box(.04,.44,.04),mat(0x888888,.3,.7),.8+a,.22,-6.8+b,R);
     // TV della cameretta con pouf
     {const c3=document.createElement('canvas');c3.width=256;c3.height=144;const t3=new THREE.CanvasTexture(c3);t3.encoding=THREE.sRGBEncoding;W.tex.push(t3);const g3=c3.getContext('2d');g3.fillStyle='#0a0a0e';g3.fillRect(0,0,256,144);t3.needsUpdate=true;
      const fr=mesh(G.box(.06,.72,1.2),mat(0x111111,.3),1.9,1.45,-4,R);const sc=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.62),new THREE.MeshBasicMaterial({map:t3}));sc.position.set(1.86,1.45,-4);sc.rotation.y=-Math.PI/2;R.add(sc);W.tv2={c:c3,g:g3,t:t3};
      const pf=mesh(G.sph(.42,14,10),mat(0x9b59b6,.9),.3,.25,-4,R);pf.scale.set(1,.6,1);}
    }
    // TAPPETINO YOGA nello studio
    {const m=mesh(new THREE.PlaneGeometry(.75,1.9),new THREE.MeshStandardMaterial({color:C(0x8e5ad6),roughness:.9,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8}),3.2,.04,-2.6,R);m.rotation.x=-Math.PI/2;
     for(const sd of[-1,1]){mesh(G.cyl(.05,.05,.3,8),mat(0x333333,.4,.5),2.4,.05,-3.4+sd*.25,R).rotation.z=Math.PI/2;}}
    // TORTA (appare quando la prepari)
    {const k=new THREE.Group();k.position.set(OX+3.6,.95,OZ+5.9);grp.add(k);k.add(new THREE.Mesh(G.cyl(.26,.26,.02,20),mat(0xffffff,.3)));
     const c1=new THREE.Mesh(G.cyl(.21,.21,.16,20),mat(0x7a4a2a,.7));c1.position.y=.09;k.add(c1);const c2=new THREE.Mesh(G.cyl(.215,.215,.04,20),mat(0xfff4f8,.6));c2.position.y=.19;k.add(c2);
     for(let i=0;i<6;i++){const s=new THREE.Mesh(G.sph(.03,6,5),mat(0xd8232a,.4));s.position.set(Math.cos(i)*.14,.23,Math.sin(i)*.14);k.add(s);}k.visible=false;W.cake=k;}
   }
   R.traverse(o=>{if(o.isMesh){o.castShadow=!o.userData.noShadow;o.receiveShadow=!o.userData.noShadow;}});
   W.homeSpots=[
     {id:'tv',icon:'📺',label:'Guarda la TV',p:P(-7,3.15),h:Math.PI,pose:'sit',dur:8,tv:true},
     {id:'sofa',icon:'🛋️',label:'Siediti sul divano',p:P(-6,3.15),h:Math.PI,pose:'sit',dur:6},
     {id:'cook',icon:'🍳',label:'Cucina qualcosa',p:P(8.2,6.85),h:0,pose:'brush',dur:5,snd:'cook',msg:'🍳 Che profumino! Pasta al pomodoro pronta'},
     {id:'fridge',icon:'🧃',label:'Prendi un succo',p:P(9.6,2.2),h:Math.PI/2,pose:'feed',dur:2.5,msg:'🧃 Che buono il succo di frutta!'},
     {id:'wash',icon:'🍽️',label:'Lava i piatti',p:P(6,6.85),h:0,pose:'spray',dur:4,snd:'water',msg:'🍽️ Piatti puliti!'},
     {id:'bed',icon:'🛏️',label:'Fai un pisolino',p:P(-7.5,-5.5),h:0,lie:true,ly:.86,dur:5,msg:'😴 Zzz… che bella dormita!',sleep:true},
     {id:'lie1',icon:'🛌',label:'Stenditi sul letto',p:P(-6.6,-5.5),h:0,lie:true,ly:.86,dur:9999},
     {id:'lie2',icon:'🛌',label:'Stenditi sul lettino',p:P(-3.3,-5.75),h:0,lie:true,ly:.72,dur:9999},
     {id:'kbed',icon:'🧸',label:'Gioca con i peluche',p:P(-1.2,-2.2),h:Math.PI,pose:'play',dur:4,snd:'kids',msg:'🧸 Che divertimento in cameretta!'},
     {id:'pc',icon:'💻',label:'Usa il computer',p:P(4.5,-6.45),h:Math.PI,pose:'drive',dur:8,pc:true},
     {id:'read',icon:'📚',label:'Leggi un libro sui cavalli',p:P(5.9,-4.2),h:Math.PI/2,pose:'feed',dur:4,msg:'📚 Hai imparato tutto sul galoppo!'},
     {id:'shower',icon:'🚿',label:'Fai la doccia',p:P(10,-7.3),h:Math.PI,pose:'wave',dur:5,snd:'water',shower:true,msg:'🚿 Che fresco! Profumi di pulito'},
     {id:'flush',icon:'🚽',label:'Tira lo scarico',p:P(7.5,-6.6),h:Math.PI,pose:'feed',dur:2.6,flush:true,msg:'🚽 Sciaaa! Scarico tirato'},
     {id:'hands',icon:'🧼',label:'Lavati le mani',p:P(10.05,-3),h:Math.PI/2,pose:'brush',dur:3,snd:'water',msg:'🧼 Mani pulite!'},
     {id:'game',icon:'🎮',label:'Gioca ai videogiochi',p:P(-8,3.15),h:Math.PI,pose:'drive',dur:9,game:true,msg:'🎮 Nuovo record!'},
     {id:'piano',icon:'🎹',label:'Suona il pianoforte',p:P(-5.8,6.55),h:0,pose:'piano',dur:7,piano:true,msg:'🎹 Bravissim'+EQ.A()+'! Che bella melodia'},
     {id:'dance',icon:'💃',label:'Metti musica e balla',p:P(-2.6,2),h:0,pose:'dance',dur:8,dance:true,msg:'💃 Che ballerin'+EQ.A()+'!'},
     {id:'fish',icon:'🐠',label:'Dai da mangiare ai pesci',p:P(-9.7,1.6),h:-Math.PI/2,pose:'feed',dur:3.5,fish:true,msg:'🐠 I pesciolini ringraziano!'},
     {id:'cat',icon:'🐱',label:'Accarezza Micio',p:P(-4.7,2.35),h:Math.PI,pose:'petlow',dur:3.5,cat:true,msg:'🐱 Purrr… Micio fa le fusa'},
     {id:'snack',icon:'🥪',label:'Fai merenda a tavola',p:P(-1,4.2),h:0,pose:'sit',dur:4,snd:'munch',msg:'🥪 Che buona merenda!'},
     {id:'cake',icon:'🎂',label:'Prepara una torta',p:P(2.55,5.95),h:Math.PI/2,pose:'brush',dur:6,snd:'cook',makeCake:true,msg:'🎂 Torta alle fragole pronta!'},
     {id:'eatcake',icon:'🍰',label:'Mangia una fetta di torta',p:P(2.55,5.95),h:Math.PI/2,pose:'feed',dur:3,snd:'munch',eatCake:true,msg:'🍰 Squisita!'},
     {id:'mirror',icon:'💇',label:'Pettinati allo specchio',p:P(-5.05,-3),h:Math.PI/2,pose:'mirror',dur:4.5,snd:'brush',msg:'💇 Che bella coda di cavallo!'},
     {id:'rock',icon:'🎠',label:'Sali sul cavallo a dondolo',p:P(-1.3,-3.45),h:Math.PI/2,dur:8,rock:true,out:P(-1.3,-3.3),msg:'🎠 Hop hop! Che galoppata'},
     {id:'hw',icon:'📝',label:'Fai i compiti',p:P(.8,-6.85),h:Math.PI,pose:'brush',dur:7,hw:true,snd:'brush',msg:'📝 Compiti finiti! Brav'+EQ.A()+', 10 e lode!'},
     {id:'read2',icon:'📖',label:'Studia sui libri',p:P(.8,-6.85),h:Math.PI,pose:'feed',dur:4,msg:'📖 Hai studiato la storia dei cavalli!'},
     {id:'ktv',icon:'📺',label:'Guarda i cartoni',p:P(.3,-4),h:Math.PI/2,pose:'sit',dur:9,tv:true,scr:'tv2',cartoon:true},
     {id:'draw',icon:'🖍️',label:'Disegna un cavallo',p:P(.8,-6.85),h:Math.PI,pose:'brush',dur:6,draw:true,msg:'🖍️ Che bel disegno! L\'hai appeso al muro'},
     {id:'gym',icon:'🤸',label:'Fai ginnastica',p:P(3.2,-2.6),h:0,pose:'gym',dur:7,msg:'💪 Allenamento fatto! Pront'+EQ.A()+' per cavalcare'},
     {id:'bath',icon:'🛁',label:'Bagno con le bolle',p:P(9.45,-7.4),h:-Math.PI/2,lie:true,ly:.6,dur:7,snd:'water',bath:true,out:P(9.3,-6.2),msg:'🛁 Che relax tra le bolle!'},
     {id:'exit',icon:'🚪',label:'Esci in giardino',p:P(0,7.2),exit:true}];
  }
  /* ---- SCUOLA vicino a casa: edificio esterno + interno (lontano, si entra dalla porta) ---- */
  {const g=new THREE.Group();g.position.set(-32,0,92);grp.add(g);
   boxT(W,g,28,7,14,0,3.5,0,TX.window('#f0d9a8','#3a5a8a'),3.5);mesh(G.box(28.6,.5,14.6),mat(0xb8573a,.7),0,7.2,0,g);
   mesh(G.box(3.4,3.2,.3),mat(0xe9e2d0,.6),0,1.6,-7.05,g);mesh(G.box(2.4,2.6,.1),mat(0x2a58c8,.4),0,1.3,-7.22,g);
   mesh(G.box(5,.2,2.4),mat(0xe9e2d0,.6),0,3.3,-8.2,g);for(const x of[-2.3,2.3])mesh(G.cyl(.12,.12,3.3,8),mat(0xffffff,.5),x,1.65,-9.2,g);
   W.colliders.push({x:-32,z:92,hx:14.2,hz:7.2});
   sign(W,'🏫 SCUOLA MEDIA',-32,5.4,84.8,Math.PI,7.6,1.1,'#2a58c8');
   // asta della bandiera
   mesh(G.cyl(.07,.09,8,8),mat(0xdddddd,.3,.7),-22,4,82,grp);{const fl=new THREE.Group();fl.position.set(-22,7.2,82);grp.add(fl);['#009246','#ffffff','#ce2b37'].forEach((c,i)=>{const m=new THREE.Mesh(G.box(.5,1,.03),mat(new THREE.Color(c).getHex(),.8));m.position.set(-.27-i*.5,0,0);fl.add(m);});W.flag=fl;}
   W.colliders.push({x:-22,z:82,r:.2});
   ribbon(W,[[-32,63],[-32,74],[-32,84.8]],3.2,TX.paving(),.03,3);
   patch(W,-32,79,24,8,TX.paving(),3,.025,.85);
   // campo da basket accanto
   {const cx=-32,cz=114;const ct=EQ.canvasTex(512,320,(q,w,h)=>{q.fillStyle='#c8553d';q.fillRect(0,0,w,h);q.strokeStyle='#fff';q.lineWidth=5;q.strokeRect(10,10,w-20,h-20);q.beginPath();q.moveTo(w/2,10);q.lineTo(w/2,h-10);q.stroke();q.beginPath();q.arc(w/2,h/2,40,0,TAU);q.stroke();for(const x of[10,w-10]){q.beginPath();q.arc(x,h/2,90,-Math.PI/2,Math.PI/2,x>w/2);q.stroke();}});W.tex.push(ct);
    const cm=mesh(new THREE.PlaneGeometry(24,15),new THREE.MeshStandardMaterial({map:ct,roughness:.9,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8}),cx,.03,cz,grp);cm.rotation.x=-Math.PI/2;
    for(const sd of[-1,1]){const hx=cx+sd*11.6;mesh(G.cyl(.1,.1,3.2,8),mat(0x444444,.4,.6),hx,1.6,cz,grp);mesh(G.box(.08,1.1,1.6),mat(0xffffff,.4),hx-sd*.15,3.1,cz,grp);const rg=mesh(G.tor(.25,.025,6,16),mat(0xff6a00,.4,.4),hx-sd*.45,2.75,cz,grp);rg.rotation.x=Math.PI/2;W.colliders.push({x:hx,z:cz,r:.2});}
    sign(W,'🏀 CAMPO DELLA SCUOLA',cx,1.2,cz-8.2,Math.PI,4.4,.7,'#c8553d');for(const x of[-1.8,1.8])mesh(G.box(.1,1.2,.1),mat(0x4a3420,.8),cx+x,.6,cz-8.15,grp);}
   // scivolo e altalene della ricreazione
   {const p=new THREE.Group();p.position.set(-50,0,100);grp.add(p);const rm=mat(0xf1c40f,.5),bm=mat(0x2a58c8,.5);
    for(const x of[-1.5,1.5])for(const z of[-.8,.8]){const l=mesh(G.cyl(.06,.06,2.6,6),rm,x,1.3,z,p);}mesh(G.cyl(.05,.05,3.2,6),rm,0,2.6,.8,p).rotation.z=Math.PI/2;mesh(G.cyl(.05,.05,3.2,6),rm,0,2.6,-.8,p).rotation.z=Math.PI/2;
    for(const x of[-.7,.7]){mesh(G.box(.5,.05,.25),bm,x,.6,.8,p);for(const s of[-.22,.22])mesh(G.cyl(.01,.01,2,4),mat(0x888888,.3,.8),x+s,1.6,.8,p);}
    const sl=mesh(G.box(.7,.06,3.4),mat(0xe74c3c,.4),3.6,1,0,p);sl.rotation.x=.55;mesh(G.box(.7,.06,.7),bm,3.6,1.95,-1.6,p);for(const sd of[-.3,.3])mesh(G.cyl(.04,.04,2,6),rm,3.6+sd,1,-1.9,p);
    W.colliders.push({x:-50,z:100,hx:2,hz:1.2},{x:-46.4,z:100,hx:.5,hz:2});}
  }
  {const SX=0,SZ=-470,R=new THREE.Group();R.position.set(SX,0,SZ);grp.add(R);
   W.school={ox:SX,oz:SZ,b:{x0:SX-14.6,x1:SX+14.6,z0:SZ-9.6,z1:SZ+9.6},door:{x:-32,z:83.2}};
   const S=(x,z)=>({x:SX+x,z:SZ+z});
   const col=(x,z,hx,hz,h)=>W.colliders.push({x:SX+x,z:SZ+z,hx,hz,h:h||99});
   const pf=EQ.canvasTex(256,256,(q,w,h)=>{q.fillStyle='#d9c08a';q.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){q.fillStyle=`hsl(38,${40+Math.random()*10}%,${62+Math.random()*8}%)`;q.fillRect(0,y+1,w,14);}},8,8);W.tex.push(pf);
   const tl=EQ.canvasTex(128,128,(q,w,h)=>{q.fillStyle='#e9e4da';q.fillRect(0,0,w,h);q.fillStyle='#c9c2b2';for(let i=0;i<4;i++)for(let k=0;k<4;k++)if((i+k)%2)q.fillRect(i*32,k*32,32,32);},6,4);W.tex.push(tl);
   const flr=(x,z,w,d,t,c)=>{const m=mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({map:t,roughness:.6,color:C(c||0xffffff),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),x,.03,z,R);m.rotation.x=-Math.PI/2;};
   flr(0,5,30,10,tl);flr(-9,-5,12,10,tl,0xf4f0ff);flr(6,-5,18,10,pf);
   {const gl=EQ.canvasTex(512,288,(q,w,h)=>{q.strokeStyle='#ffffff';q.lineWidth=4;q.strokeRect(8,8,w-16,h-16);q.beginPath();q.moveTo(w/2,8);q.lineTo(w/2,h-8);q.stroke();q.beginPath();q.arc(w/2,h/2,40,0,TAU);q.stroke();q.strokeStyle='#e74c3c';q.beginPath();q.arc(w-8,h/2,80,Math.PI/2,Math.PI*1.5);q.stroke();});W.tex.push(gl);
    const m=mesh(new THREE.PlaneGeometry(17.6,9.6),new THREE.MeshBasicMaterial({map:gl,transparent:true,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-12}),6,.05,-5,R);m.rotation.x=-Math.PI/2;}
   const wallM=new THREE.MeshStandardMaterial({map:TX.plaster('#f7f0dc'),roughness:.9});
   const wall=(x1,z1,x2,z2,h)=>{h=h||3.2;const L=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1);const m=mesh(G.box(L,h,.18),wallM,(x1+x2)/2,h/2,(z1+z2)/2,R);m.rotation.y=-a;W.colliders.push({x:SX+(x1+x2)/2,z:SZ+(z1+z2)/2,hx:L/2,hz:.13,rot:a});};
   wall(-15,-10,15,-10);wall(-15,-10,-15,10);wall(15,-10,15,10);wall(-15,10,-1,10);wall(1,10,15,10);
   wall(-15,0,-4.8,0);wall(-3.2,0,5,0);wall(7.5,0,15,0);wall(-3,-10,-3,0);
   wall(-5,0,-5,4);wall(-5,6,-5,10);wall(5,0,5,4);wall(5,6,5,10);
   for(const x of[-1,1])mesh(G.box(.14,2.5,.28),mat(0x2a58c8,.4),x,1.25,10,R);mesh(G.box(2.2,.7,.18),wallM,0,2.85,10,R);
   {const cm=new THREE.MeshStandardMaterial({color:C(0xfbf8f0),roughness:.95,side:THREE.DoubleSide});const ce=new THREE.Mesh(new THREE.PlaneGeometry(30.4,20.4),cm);ce.rotation.x=Math.PI/2;ce.position.set(0,3.2,0);R.add(ce);ce.userData.noShadow=true;
    const lm=new THREE.MeshBasicMaterial({color:0xf4f8ff});for(let x=-12;x<=12;x+=6)for(const z of[-7,-3,3,7]){const l=new THREE.Mesh(G.box(1.6,.05,.4),lm);l.position.set(x,3.16,z);R.add(l);l.userData.noShadow=true;}}
   const wood=new THREE.MeshStandardMaterial({map:TX.wood('#c49a6a'),roughness:.7});
   const room=(t,x,z,c)=>{const tx=EQ.labelTex(t,{bg:c,w:512,h:96,radius:14,font:'bold 54px Fredoka, Trebuchet MS, sans-serif'});W.tex.push(tx);const m=mesh(new THREE.PlaneGeometry(2.2,.42),new THREE.MeshBasicMaterial({map:tx}),x,2.75,z,R);return m;};
   room('📚 AULA',-4,.11,'#2a58c8').scale.set(.7,.7,1);room('🏀 PALESTRA',6.25,.11,'#c0392b');room('🍝 MENSA',-5.11,6.9,'#e67e22').rotation.y=-Math.PI/2;room('🎨 ARTE e MUSICA',5.11,6.9,'#8e44ad').rotation.y=Math.PI/2;
   // ===== AULA =====
   const bc=document.createElement('canvas');bc.width=512;bc.height=224;const bt=new THREE.CanvasTexture(bc);bt.encoding=THREE.sRGBEncoding;W.tex.push(bt);const bg=bc.getContext('2d');
   mesh(G.box(4.6,2,.08),mat(0x6b4226,.6),-8,1.75,-9.86,R);const bd=new THREE.Mesh(new THREE.PlaneGeometry(4.4,1.8),new THREE.MeshBasicMaterial({map:bt}));bd.position.set(-8,1.75,-9.81);R.add(bd);W.board={c:bc,g:bg,t:bt};
   mesh(G.box(4.4,.06,.15),mat(0x6b4226,.6),-8,.78,-9.75,R);
   mesh(G.box(1.8,.08,.8),wood,-12.4,.78,-8.2,R);for(const [a,b] of [[-.8,-.32],[.8,-.32],[-.8,.32],[.8,.32]])mesh(G.box(.06,.76,.06),wood,-12.4+a,.38,-8.2+b,R);col(-12.4,-8.2,.92,.42,.85);
   mesh(G.box(.3,.2,.2),mat(0xc0392b,.4),-12.8,.92,-8.2,R);mesh(G.sph(.13,10,8),mat(0x2a58c8,.4),-11.9,.95,-8.2,R);
   W.desks=[];for(const z of[-5.6,-2.8])for(const x of[-12.4,-9,-5.6]){mesh(G.box(1,.06,.6),wood,x,.7,z,R);for(const [a,b] of [[-.45,-.25],[.45,-.25],[-.45,.25],[.45,.25]])mesh(G.box(.05,.68,.05),mat(0x888888,.3,.7),x+a,.34,z+b,R);
     mesh(G.box(.45,.05,.42),mat(0x2ecc71,.6),x,.44,z+.6,R);mesh(G.box(.45,.45,.05),mat(0x2ecc71,.6),x,.7,z+.82,R);col(x,z,.52,.32,.75);W.desks.push({x:SX+x,z:SZ+z});
     mesh(G.box(.3,.02,.22),mat([0xffffff,0xf6e7b0][(x+z)&1],.8),x+.15,.74,z,R);}
   {const mp=EQ.canvasTex(256,192,(q,w,h)=>{q.fillStyle='#9fd2f5';q.fillRect(0,0,w,h);q.fillStyle='#6aa84f';q.beginPath();q.moveTo(90,10);q.lineTo(120,30);q.lineTo(150,70);q.lineTo(180,95);q.lineTo(200,120);q.lineTo(175,125);q.lineTo(160,150);q.lineTo(150,175);q.lineTo(135,150);q.lineTo(120,110);q.lineTo(95,80);q.lineTo(80,40);q.closePath();q.fill();q.beginPath();q.ellipse(100,150,16,12,0,0,TAU);q.fill();q.beginPath();q.ellipse(60,110,10,18,0,0,TAU);q.fill();q.fillStyle='#333';q.font='bold 18px sans-serif';q.fillText('ITALIA',10,24);});W.tex.push(mp);
    const m=mesh(new THREE.PlaneGeometry(1.5,1.1),new THREE.MeshStandardMaterial({map:mp}),-14.9,1.7,-5,R);m.rotation.y=Math.PI/2;}
   {const al=EQ.canvasTex(512,64,(q,w,h)=>{q.fillStyle='#fffbe8';q.fillRect(0,0,w,h);q.fillStyle='#2a58c8';q.font='bold 28px Fredoka, sans-serif';q.textAlign='center';q.fillText('CLASSE 2ª B  ·  π = 3,14  ·  a² + b² = c²',w/2,44);});W.tex.push(al);
    mesh(new THREE.PlaneGeometry(6,.5),new THREE.MeshBasicMaterial({map:al}),-9,2.85,-9.89,R);}
   // ===== PALESTRA =====
   {const hx=14.85;mesh(G.box(.08,1.2,1.8),mat(0xffffff,.4),hx-.05,2.9,-5,R);mesh(G.box(.02,.5,.6),mat(0xe74c3c,.5),hx-.1,2.75,-5,R);const rg=mesh(G.tor(.24,.025,6,16),mat(0xff6a00,.4,.4),hx-.42,2.55,-5,R);rg.rotation.x=Math.PI/2;
    const ball=new THREE.Mesh(G.sph(.14,12,10),mat(0xe8731a,.6));ball.position.set(SX+12,.14,SZ-3.6);grp.add(ball);W.sball=ball;W.hoop={x:SX+hx-.42,y:2.55,z:SZ-5};
    const rack=mesh(G.box(1.4,.5,.5),mat(0x555555,.4,.6),12.5,.25,-9.6,R);for(let i=0;i<4;i++)mesh(G.sph(.14,10,8),mat([0xe8731a,0xffffff,0xf1c40f,0xe8731a][i],.6),12-i*.3+.45,.62,-9.6,R);col(12.5,-9.6,.72,.27,.6);}
   {for(const x of[2.6,4.6])mesh(G.box(.1,2.8,.1),wood,x,1.4,-9.85,R);for(let i=0;i<9;i++){const r=mesh(G.cyl(.03,.03,2,6),wood,3.6,.3+i*.3,-9.85,R);r.rotation.z=Math.PI/2;}}
   {mesh(G.box(2,.12,3),mat(0x2a58c8,.8),5.5,.06,-4.2,R);}
   {const rp=new THREE.Group();const am=new THREE.Mesh(G.tor(.85,.018,4,20,Math.PI),mat(0xe74c3c,.5));rp.add(am);rp.userData.arc=am;rp.visible=false;grp.add(rp);W.jrope=rp;}
   {const bn=(x,z,ry)=>{const m=mesh(G.box(3,.08,.4),wood,x,.45,z,R);m.rotation.y=ry;for(const s of[-1.3,1.3]){const l=mesh(G.box(.06,.44,.36),wood,x+Math.cos(ry)*s,.22,z-Math.sin(ry)*s,R);l.rotation.y=ry;}};bn(9,-.6,0);col(9,-.6,1.5,.22,.5);}
   // ===== MENSA =====
   mesh(G.box(1,.95,5),mat(0xb8bcc0,.3,.6),-13.4,.47,5,R);mesh(G.box(1.05,.05,5.05),mat(0xdddddd,.2,.8),-13.4,.97,5,R);col(-13.4,5,.55,2.55,.95);
   for(let i=0;i<4;i++){mesh(G.box(.6,.12,.4),mat(0xc0c4c8,.2,.8),-13.4,1.04,3.2+i*1.2,R);mesh(G.box(.5,.03,.3),mat([0xe8b04a,0xc0392b,0x6aa84f,0xf6e7b0][i],.7),-13.4,1.1,3.2+i*1.2,R);}
   W.mensaSeats=[];for(const z of[3.4,7.2]){mesh(G.box(5,.07,1),mat(0xf2ede0,.5),-9.4,.74,z,R);for(const x of[-2.3,2.3])for(const b of[-.4,.4])mesh(G.box(.06,.72,.06),mat(0x888888,.3,.7),-9.4+x,.36,z+b,R);col(-9.4,z,2.55,.55,.8);
     for(const s of[-1,1]){mesh(G.box(5,.06,.35),mat(0xe67e22,.6),-9.4,.44,z+s*.85,R);for(let i=0;i<4;i++){mesh(G.cyl(.16,.16,.02,14),mat(0xffffff,.3),-11.2+i*1.2,.79,z+s*.3,R);}}}
   // ===== ARTE e MUSICA =====
   {const eg=new THREE.Group();eg.position.set(8,0,2.2);R.add(eg);for(const [x,r] of [[-.45,-.12],[.45,.12]]){const l=new THREE.Mesh(G.box(.06,2,.06),wood);l.position.set(x,1,0);l.rotation.z=r;eg.add(l);}const bk=new THREE.Mesh(G.box(.06,1.9,.06),wood);bk.position.set(0,.95,-.4);bk.rotation.x=.25;eg.add(bk);
    const c=document.createElement('canvas');c.width=128;c.height=96;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;W.tex.push(t);const q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,128,96);t.needsUpdate=true;
    const cv=new THREE.Mesh(G.box(1.1,.82,.03),[mat(0xffffff),mat(0xffffff),mat(0xffffff),mat(0xffffff),new THREE.MeshStandardMaterial({map:t}),mat(0xffffff)]);cv.position.set(0,1.35,.06);eg.add(cv);
    const sh=new THREE.Mesh(G.box(1,.05,.12),wood);sh.position.set(0,.92,.08);eg.add(sh);W.easel={c,g:q,t,wp:{visible:true},n:0};col(8,2.2,.6,.3);}
   for(let i=0;i<5;i++){mesh(G.cyl(.08,.08,.18,10),mat([0xc0392b,0x2a58c8,0xf1c40f,0x2ecc71,0x8e44ad][i],.5),6+i*.25,.82,9.5,R);}mesh(G.box(2,.75,.6),wood,6.6,.37,9.55,R);col(6.6,9.55,1.02,.32,.8);
   {const dr=new THREE.Group();dr.position.set(12.4,0,7.6);R.add(dr);const dm=mat(0xc0392b,.35,.3),sk=mat(0xf2f2f2,.6);
    const kick=new THREE.Mesh(G.cyl(.4,.4,.35,18),dm);kick.rotation.x=Math.PI/2;kick.position.set(0,.42,0);dr.add(kick);const kf=new THREE.Mesh(G.cyl(.38,.38,.02,18),sk);kf.rotation.x=Math.PI/2;kf.position.set(0,.42,.18);dr.add(kf);
    for(const [x,y,z] of [[-.5,.75,.2],[.5,.75,.2]]){const t=new THREE.Mesh(G.cyl(.18,.18,.22,14),dm);t.position.set(x,y,z);dr.add(t);const st=new THREE.Mesh(G.cyl(.02,.02,y,6),mat(0x888888,.3,.8));st.position.set(x,y/2,z);dr.add(st);}
    const cy=new THREE.Mesh(G.cyl(.3,.3,.015,18),mat(0xe0b040,.2,.9));cy.position.set(.8,1.25,-.1);cy.rotation.x=.2;dr.add(cy);const cs=new THREE.Mesh(G.cyl(.015,.015,1.25,6),mat(0x888888,.3,.8));cs.position.set(.8,.62,-.1);dr.add(cs);
    const sb=new THREE.Mesh(G.cyl(.2,.2,.45,10),mat(0x222222,.6));sb.position.set(0,.22,1);dr.add(sb);W.drums={cy,dr};col(12.4,7.5,.95,.5,1);}
   {mesh(G.cyl(.02,.02,1.4,6),mat(0x333333,.4,.7),10,.7,4.2,R);mesh(G.sph(.06,8,6),mat(0x555555,.3,.8),10,1.45,4.2,R);mesh(G.cyl(.25,.25,.03,12),mat(0x333333,.4,.7),10,.02,4.2,R);}
   {const pics=[['🐴','#ffe9a8'],['🌈','#d6f0ff'],['🌻','#e8ffd6'],['🦄','#ffd6ec']];pics.forEach(([e,bgc],i)=>{const t=EQ.canvasTex(96,96,(q,w,h)=>{q.fillStyle=bgc;q.fillRect(0,0,w,h);q.font='60px serif';q.textAlign='center';q.fillText(e,w/2,h*.72);});W.tex.push(t);const m=mesh(new THREE.PlaneGeometry(.8,.8),new THREE.MeshStandardMaterial({map:t}),14.88,1.8,1.6+i*1.2,R);m.rotation.y=-Math.PI/2;});}
   // ===== ATRIO =====
   for(let i=0;i<6;i++){mesh(G.box(.5,1.8,.45),mat([0xc0392b,0x2a58c8,0xf1c40f,0x2ecc71,0xe67e22,0x8e44ad][i],.5,.2),-4.65,.9,2.0+i*.52+(i>2?2.4:0),R);}col(-4.65,2.5,.28,.8);col(-4.65,6.5,.28,.8);
   {mesh(G.box(2.4,1.8,.5),wood,1.6,.9,.35,R);const gm=new THREE.MeshStandardMaterial({color:C(0xcfe8f5),transparent:true,opacity:.35});const gb=new THREE.Mesh(G.box(2.3,1.1,.05),gm);gb.position.set(1.6,1.25,.62);R.add(gb);
    for(let i=0;i<4;i++){mesh(G.cyl(.08,.05,.18,10),mat(0xe0b040,.2,.9),.9+i*.45,1.05,.4,R);mesh(G.sph(.1,10,8),mat(0xe0b040,.2,.9),.9+i*.45,1.22,.4,R);}col(1.6,.35,1.22,.3);}
   {const bl=new THREE.Group();bl.position.set(-2.2,2.3,.12);R.add(bl);const b=new THREE.Mesh(new THREE.SphereGeometry(.22,12,8,0,TAU,0,Math.PI/2),mat(0xe0b040,.2,.9));b.rotation.x=Math.PI;bl.add(b);const bb=new THREE.Mesh(G.box(.5,.08,.12),wood);bb.position.y=.25;bl.add(bb);W.sbell=bl;}
   {mesh(G.box(.5,.9,.4),mat(0xdddddd,.3,.6),3.6,.45,9.7,R);mesh(G.cyl(.03,.03,.15,6),mat(0x888888,.3,.8),3.6,.95,9.6,R);col(3.6,9.7,.27,.22,.9);}
   {const nb=EQ.canvasTex(256,160,(q,w,h)=>{q.fillStyle='#b88a5a';q.fillRect(0,0,w,h);const ns=[['#fffbe8','Gita al maneggio!'],['#ffd6ec','Recita di Natale'],['#d6f0ff','Torneo di basket'],['#e8ffd6','Mostra di disegni']];ns.forEach(([c,t],i)=>{q.fillStyle=c;q.fillRect(10+(i%2)*124,10+Math.floor(i/2)*74,112,64);q.fillStyle='#c0392b';q.beginPath();q.arc(66+(i%2)*124,16+Math.floor(i/2)*74,4,0,TAU);q.fill();q.fillStyle='#333';q.font='bold 13px sans-serif';q.fillText(t,16+(i%2)*124,48+Math.floor(i/2)*74);});});W.tex.push(nb);
    const m=mesh(new THREE.PlaneGeometry(2,1.25),new THREE.MeshStandardMaterial({map:nb}),4.88,1.7,2.2,R);m.rotation.y=-Math.PI/2;}
   for(const [x,z] of [[-4.2,9.3],[4.2,8.2]]){mesh(G.cyl(.25,.2,.45,12),mat(0xc0603a,.7),x,.22,z,R);mesh(G.sph(.45,10,8),mat(0x3f8a2c,.8),x,.85,z,R);}
   R.traverse(o=>{if(o.isMesh){o.castShadow=!o.userData.noShadow;o.receiveShadow=!o.userData.noShadow;}});
   const A=()=>EQ.A();
   W.school.spots=[
     {id:'lesson',icon:'📚',label:'Fai lezione con la prof',p:S(-9,-2.2),h:Math.PI,pose:'sit',dur:12,lesson:true},
     {id:'hand',icon:'🙋',label:'Alza la mano',p:S(-9,-2.2),h:Math.PI,pose:'wave',dur:3.5,hand:true},
     {id:'board',icon:'🧑‍🏫',label:'Scrivi alla lavagna',p:S(-7.2,-9.1),h:Math.PI,pose:'brush',dur:5,snd:'brush',boardW:true},
     {id:'basket',icon:'🏀',label:'Tira a canestro',p:S(10.6,-5),h:Math.PI/2,pose:'stand',dur:9,basket:true},
     {id:'jrope',icon:'🪢',label:'Salta la corda',p:S(1,-5),h:Math.PI/2,pose:'rope',dur:7,jrope:true,msg:'🪢 50 salti di fila! Record!'},
     {id:'bars',icon:'🧗',label:'Arrampicati alla spalliera',p:S(3.6,-9.3),h:Math.PI,pose:'play',dur:7,bars:true,msg:'🧗 Sei arrivat'+A()+' in cima!'},
     {id:'roll',icon:'🤸',label:'Fai le capriole',p:S(5.5,-5.4),h:Math.PI,pose:'pick',dur:5,roll:true,msg:'🤸 Capriole perfette!'},
     {id:'run',icon:'🏃',label:'Corri intorno alla palestra',p:S(6,-1.6),h:Math.PI/2,pose:'walk',dur:10,lap:true,msg:'🏃 Che velocità! Giri completati'},
     {id:'tray',icon:'🍽️',label:'Prendi il pranzo',p:S(-12.3,5),h:-Math.PI/2,pose:'feed',dur:3,lunchMenu:true},
     {id:'lunch',icon:'🍝',label:'Pranza con i compagni',p:S(-10,2.55),h:0,pose:'sit',dur:6,snd:'munch',msg:'🍝 Buonissima la pasta della mensa!'},
     {id:'paint',icon:'🎨',label:'Dipingi sul cavalletto',p:S(8,3.3),h:Math.PI,pose:'brush',dur:7,paint:true,msg:'🎨 Un capolavoro!'},
     {id:'drums',icon:'🥁',label:'Suona la batteria',p:S(12.4,8.6),h:Math.PI,pose:'piano',dur:7,drums:true,msg:'🥁 Che ritmo!'},
     {id:'sing',icon:'🎤',label:'Canta al microfono',p:S(10,4.9),h:Math.PI,pose:'talk',dur:7,sing:true,msg:'🎤 Applausi! Che bella voce'},
     {id:'xylo',icon:'🎶',label:'Suona i tamburelli',p:S(6.6,8.8),h:0,pose:'brush',dur:5,xylo:true,msg:'🎶 Bravissim'+A()+'!'},
     {id:'bell',icon:'🔔',label:'Suona la campanella',p:S(-2.2,1.2),h:Math.PI,pose:'wave',dur:3,bellS:true,msg:'🔔 Driiin! Ricreazione!'},
     {id:'locker',icon:'🎒',label:'Apri l\'armadietto',p:S(-3.9,2.5),h:-Math.PI/2,pose:'feed',dur:2.5,msg:'🎒 Hai preso zaino e astuccio'},
     {id:'drink',icon:'💧',label:'Bevi alla fontanella',p:S(3.6,9),h:0,pose:'feed',dur:2.5,snd:'water',msg:'💧 Che fresca!'},
     {id:'exit',icon:'🚪',label:'Esci dalla scuola',p:S(0,9.2),exit:true}];
  }
  outskirts(W,{r0:260,ok:(x,z)=>Math.abs(z-60)>9&&!(Math.abs(x)<250&&Math.abs(z)<250)&&!(Math.abs(x)<320&&z<-250&&z>-700)});
  W.bounds={x0:-3000,x1:3000,z0:-3000,z1:3000};
  W.spawn={x:0,z:2,h:0};
  return W;
};
function metal(){return mat(0xc0c4c8,.3,1);}
})();
