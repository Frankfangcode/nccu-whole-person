/* ---------- 山 ---------- */
const R=12,H=9.6,EX=1.5,F0=.67,PAD=[],G=window.THREE;let three=null;
const inv=y=>R*(1-Math.pow(Math.max(0,y)/H,1/EX)),hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt();h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);h^=h>>>16;return(h>>>0)/4294967296};
const smooth=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const rc=a=>8.8+smooth(1.25,2,Math.abs(a))*4.6,da=a=>{a=(a-F0)%6.28319;return a>3.14159?a-6.28319:a<-3.14159?a+6.28319:a};
function h0(x,z){
  const r=Math.hypot(x,z),a=Math.atan2(z,x);let y=H*Math.pow(Math.max(0,1-r/R),EX);
  const k=smooth(.6,2.5,r)*smooth(9,6.5,r);y+=k*(Math.sin(a*3+1)*.3+Math.sin(a*7+r*.8)*.15+Math.sin(x*1.3)*Math.cos(z*1.1)*.18);
  const w=smooth(.1,.55,Math.sin(a*1.5-1.9))*smooth(1.7,2.3,y)*smooth(5.6,4.4,y),st=.46,f=y/st;y+=w*((Math.floor(f)+smooth(.7,1,f-Math.floor(f)))*st-y);
  y+=(.72-y)*smooth(7.7,8.5,r);const d=da(a);if(Math.abs(d)<2)y-=smooth(.62,.3,Math.abs(r-rc(d)))*.36;
  return r>R-.55?y-(r-R+.55)*1.6:y}
function hgt(x,z){let y=h0(x,z);for(const p of PAD){const d=Math.hypot(x-p.x,z-p.z);if(d<p.pr*1.5)y+=(p.y-y)*smooth(p.pr*1.5,p.pr*.95,d)}return y}
const nrm=(x,z)=>{const e=.12;return new G.Vector3(hgt(x-e,z)-hgt(x+e,z),2*e,hgt(x,z-e)-hgt(x,z+e)).normalize()};
function init(){
  G.ColorManagement.legacyMode=false;
  const box=$('scene'),rn=new G.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});rn.outputEncoding=G.sRGBEncoding;rn.shadowMap.enabled=true;rn.shadowMap.type=G.PCFSoftShadowMap;box.prepend(rn.domElement);
  const sc=new G.Scene(),cam=new G.PerspectiveCamera(32,1,.5,400);sc.fog=new G.Fog('#ffd0b0',26,85);
  const U={a:{value:new G.Color()},b:{value:new G.Color()},c:{value:new G.Color()}};
  sc.add(new G.Mesh(new G.SphereGeometry(260,24,16),new G.ShaderMaterial({side:G.BackSide,depthWrite:false,fog:false,uniforms:U,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a,b,c;void main(){float h=p.y;vec3 k=mix(c,b,smoothstep(-.12,.16,h));k=mix(k,a,smoothstep(.1,.62,h));gl_FragColor=vec4(k,1.);\n#include <encodings_fragment>\n}'})));
  const hemi=new G.HemisphereLight('#fff','#3b6b62',.75),sun=new G.DirectionalLight('#ffc9a0',1.25);sun.position.set(-13,15,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,far:50});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sc.add(hemi,sun);
  const figs=FIGS,pathAt=(i,t)=>{const y=1.95+t*(H-2.5),r=inv(y)+.12,a=i*1.2566+t*4.2+1.1;return[Math.cos(a)*r,Math.sin(a)*r,y]};
  const SPOT=[['gate',0,10.75,1,1],['umbrella',-10,11,.62,.4],['siwei',-24,10.45,1.12,1.3],['fengyu',-45,10.5,1.05,1.2],['roma',21,10.5,1.05,1.2],['fruit',40,10.5,.95,1.1],['dahhsian',61,10.4,1.28,1.6],['duxian',7,8.8,.82,0,1],['daonan',-66,8.8,.86,0,1],['elevator',-9,7.45,.8,.5],['haohan',9,7.35,.98,.2],['fortress',-31,-3.1,.8,.75],['arts',33,-2.9,1,1],['pavilion',52,-4.7,.8,.8],['firefly',-54,-3.4,.95,.95],['phoenix',78,-2.7,1,.8],['tea',-84,-2.9,.72,.7],['pangolin',20,-4.4,.82,.7],['magpie',-14,-5.6,.72,.5],['gondola',104,-3.1,.95,.8]].map(q=>{
    let [id,d,r,s,pr,span]=q,a=d*.01745+F0;if(r<0){let bd=-1,ba=a,br=0;for(let i=-8;i<=8;i++)for(const dy of[-.4,0,.4]){const aa=a+i*.03,rr=inv(-r+dy),x=Math.cos(aa)*rr,z=Math.sin(aa)*rr;let m=9;for(let k=0;k<5;k++)for(let t=0;t<=1;t+=.02){const c=pathAt(k,t);m=Math.min(m,Math.hypot(c[0]-x,c[1]-z))}m=Math.min(m,1.5)-Math.abs(i)*.02;if(m>bd){bd=m;ba=aa;br=rr}}a=ba;r=br}
    const x=Math.cos(a)*r,z=Math.sin(a)*r;return{id,x,z,s,pr,span,y:span?.52:h0(x,z),ry:Math.atan2(x,z)+(span?1.5708:0)}});
  SPOT.forEach(p=>p.pr&&PAD.push(p));
  // 地形
  const V=[],K=[],I=[],nr=112,ns=250,col=new G.Color(),c2=new G.Color();
  for(let i=0;i<=nr;i++)for(let j=0;j<=ns;j++){const r=Math.pow(i/nr,.9)*(R+2.4),a=j/ns*Math.PI*2,x=Math.cos(a)*r,z=Math.sin(a)*r,y=hgt(x,z);V.push(x,y,z);
    const sl=nrm(x,z).y,nz=hash('v'+i+','+j%ns);col.set('#4f9d74').lerp(c2.set('#86c37c'),smooth(.5,6,y)*.8+nz*.15).lerp(c2.set('#b9d99a'),smooth(6,8.5,y)*.7);col.lerp(c2.set('#2f7566'),smooth(.78,.5,sl)*.8);{const dd=da(a),pl=smooth(8.2,8.6,r)*(Math.abs(dd)<2?1:0);col.lerp(c2.set('#a9d78f'),pl*.55);if(Math.abs(dd)<1.7&&Math.abs(r-9.55)<.17)col.set('#eadcc8');if(Math.abs(dd)<2&&Math.abs(r-rc(dd))<.5)col.set('#c9c2a4')}K.push(col.r,col.g,col.b);
    if(i<nr&&j<ns){const q=i*(ns+1)+j;I.push(q,q+1,q+ns+1,q+1,q+ns+2,q+ns+1)}}
  const tg=new G.BufferGeometry();tg.setAttribute('position',new G.Float32BufferAttribute(V,3));tg.setAttribute('color',new G.Float32BufferAttribute(K,3));tg.setIndex(I);const tf=tg.toNonIndexed();tf.computeVertexNormals();
  const land=new G.Mesh(tf,new G.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true}));land.receiveShadow=land.castShadow=true;sc.add(land);
  {const p=[],id=[],n=90,wm=new G.MeshStandardMaterial({color:'#58b9dc',roughness:.25,emissive:'#2f8fb5',emissiveIntensity:.25});for(let i=0;i<=n;i++){const d=-2+i/n*4,a=d+F0,a2=a+.02,r=rc(d),x=Math.cos(a)*r,z=Math.sin(a)*r,x2=Math.cos(a2)*rc(d+.02),z2=Math.sin(a2)*rc(d+.02),l=Math.hypot(x2-x,z2-z),nx=(z2-z)/l*.52,nz=-(x2-x)/l*.52;p.push(x+nx,.56,z+nz,x-nx,.56,z-nz);if(i<n)id.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}const g=new G.BufferGeometry();g.setAttribute('position',new G.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();wm.side=G.DoubleSide;sc.add(new G.Mesh(g,wm))}
  // 遠山與雲海
  const far=new G.Group();for(let i=0;i<26;i++){const a=i/26*6.283+hash('f'+i)*.2,d=52+hash('g'+i)*20,s=5+hash('h'+i)*6.5,m=new G.Mesh(new G.ConeGeometry(s*2.1,s,9),new G.MeshLambertMaterial({color:'#4c8f8a',flatShading:true}));m.position.set(Math.cos(a)*d,s*.5-3.2,Math.sin(a)*d);m.rotation.y=i;far.add(m)}sc.add(far);
  const cm=new G.MeshLambertMaterial({color:'#fff',emissive:'#fff',emissiveIntensity:.25}),nc=620,cl=new G.InstancedMesh(new G.IcosahedronGeometry(1,2),cm,nc),M=new G.Object3D();
  for(let i=0;i<nc;i++){const a=hash('a'+i)*6.283,q=hash('r'+i),d=11.9+q*q*40,s=.7+hash('s'+i)*.75+q*1.9;M.position.set(Math.cos(a)*d,-.3-q*2.6+hash('y'+i)*.3,Math.sin(a)*d);M.scale.set(s*1.5,s*.55,s*1.2);M.rotation.y=a;M.updateMatrix();cl.setMatrixAt(i,M.matrix)}sc.add(cl);
  const mist=new G.Group(),mm=new G.MeshLambertMaterial({color:'#fff',transparent:true,opacity:.8});for(let i=0;i<34;i++){const m=new G.Mesh(cl.geometry,mm),k=.24+hash('m'+i)*.34;m.scale.set(k*2,k*.62,k*1.3);m.userData.a=i/34*6.283+hash('n'+i)*.3;m.userData.y=hash('o'+i)*.5;m.rotation.y=-m.userData.a+1.57;mist.add(m)}sc.add(mist);let my=2;
  // 彩帶
  const wt=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,32,32);for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?'#e2e2e2':'#fff';g.fillRect(x*4,y*4,4,4)}const t=new G.CanvasTexture(c);t.encoding=G.sRGBEncoding;t.wrapS=t.wrapT=G.RepeatWrapping;return t})();
  const SG=260,path=ST.map((s,i)=>Array.from({length:SG+1},(_,k)=>{const q=pathAt(i,k/SG);return new G.Vector3(q[0],hgt(q[0],q[1])+.42,q[1])}));
  const frame=path.map(p=>p.map((q,k)=>{const n=nrm(q.x,q.z),tn=p[Math.min(SG,k+1)].clone().sub(p[Math.max(0,k-1)]).normalize();return{n,w:tn.cross(n).normalize()}}));
  const rib=ST.map((s,i)=>{const g=new G.BufferGeometry(),uv=[],id=[];for(let k=0;k<=SG;k++){uv.push(k*.55,0,k*.55,1);if(k<SG)id.push(k*2,k*2+1,k*2+2,k*2+1,k*2+3,k*2+2)}g.setAttribute('position',new G.BufferAttribute(new Float32Array((SG+1)*6),3));g.setAttribute('uv',new G.Float32BufferAttribute(uv,2));g.setIndex(id);
    const m=new G.Mesh(g,new G.MeshStandardMaterial({color:s.c,map:wt,side:G.DoubleSide,roughness:.45,emissive:s.c,emissiveIntensity:.32}));m.castShadow=true;m.frustumCulled=false;sc.add(m);
    const dn=62,ds=new G.InstancedMesh(new G.SphereGeometry(.055,6,5),new G.MeshBasicMaterial({color:s.c,transparent:true,opacity:.75}),dn);for(let k=0;k<dn;k++){M.position.copy(path[i][Math.round(k/(dn-1)*SG)]);M.scale.setScalar(1);M.updateMatrix();ds.setMatrixAt(k,M.matrix)}sc.add(ds);return{m,ds,dn,p:0,to:0}});
  // 山頂旗桿
  const pole=new G.Group(),ph=hgt(0,0);const pm=new G.Mesh(new G.CylinderGeometry(.05,.07,2.2,6),new G.MeshStandardMaterial({color:'#fff'}));pm.position.y=1.1;pole.add(pm);pole.position.y=ph;sc.add(pole);
  const fg=new G.PlaneGeometry(1.5,.75,18,5);fg.translate(.78,1.75,0);const fcol=new Float32Array(fg.attributes.position.count*3).fill(1);fg.setAttribute('color',new G.BufferAttribute(fcol,3));const f0=fg.attributes.position.array.slice(),flag=new G.Mesh(fg,new G.MeshStandardMaterial({vertexColors:true,side:G.DoubleSide,roughness:.7,emissive:'#fff',emissiveIntensity:.08}));pole.add(flag);
  // 貓空纜車
  const p0=new G.Vector3(15,.6,-9),p1=new G.Vector3(3.6,hgt(3.6,-3.4)+1.5,-3.4),cab=[];const ln=new G.Line(new G.BufferGeometry().setFromPoints(Array.from({length:21},(_,i)=>{const t=i/20,v=p0.clone().lerp(p1,t);v.y-=Math.sin(t*Math.PI)*.7;return v})),new G.LineBasicMaterial({color:'#e9f3f1',transparent:true,opacity:.7}));sc.add(ln);
  const mat={},mt=(c,e=0)=>mat[c+e]||(mat[c+e]=new G.MeshStandardMaterial({color:c,roughness:.8,flatShading:true,emissive:e?c:'#000',emissiveIntensity:e})),geo={};const ge=(k,f)=>geo[k]||(geo[k]=f());
  const add=(g,gm,m,x=0,y=0,z=0,s=1)=>{const o=new G.Mesh(gm,m);o.position.set(x,y,z);Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);o.castShadow=true;g.add(o);return o};
  const B=ge('b',()=>new G.BoxGeometry(1,1,1)),CO=ge('c',()=>new G.ConeGeometry(1,1,6)),PY=ge('p',()=>new G.ConeGeometry(1,1,4)),CY=ge('y',()=>new G.CylinderGeometry(1,1,1,6)),SP=ge('s',()=>new G.IcosahedronGeometry(1,1));
  for(let i=0;i<3;i++){const g=new G.Group();add(g,B,mt('#fff'),0,-.42,0,[.5,.44,.42]);add(g,B,mt('#9ad7e6',.25),0,-.38,0,[.52,.2,.44]);add(g,CY,mt('#dfe9e8'),0,-.1,0,[.02,.24,.02]);sc.add(g);cab.push(g)}
  // 台灣藍鵲
  const bird=new G.Group();add(bird,SP,mt('#2f62c9'),0,0,0,[.3,.13,.13]);add(bird,SP,mt('#1d2430'),.27,.05,0,.1);add(bird,CO,mt('#f0503c'),.4,.04,0,[.035,.14,.035]).rotation.z=-1.57;add(bird,B,mt('#4a83e8'),-.62,.02,0,[.8,.025,.09]);add(bird,B,mt('#fff'),-1.03,.02,0,[.09,.03,.1]);const wg=[1,-1].map(s=>{const w=new G.Group();add(w,B,mt('#3d74dd'),0,0,s*.3,[.24,.025,.55]);bird.add(w);return w});sc.add(bird);

  /* 每種紀錄長成一樣東西 */
  const make=x=>{const g=new G.Group(),h=hash(x.id),L=x.lit,gl=[];
    if(x.ty=='course'){const s=.62+x.cr*.16;add(g,CY,mt('#7a5a48'),0,.12*s,0,[.045*s,.26*s,.045*s]);
      if(x.k=='必'){const c=['#1f6f5c','#2b8068','#357f58'][h*3|0];add(g,CO,mt(c),0,.46*s,0,[.27*s,.5*s,.27*s]);add(g,CO,mt(c),0,.76*s,0,[.2*s,.4*s,.2*s])}
      else add(g,SP,mt(x.k=='群'?['#ffb3a7','#ffc7b0'][h*2|0]:['#ffd66b','#ffc05c'][h*2|0]),0,.52*s,0,[.31*s,.33*s,.31*s])}
    if(x.ty=='club'){const c=['#ff6f59','#3f8cff','#ffb52e','#8a6cf0','#14b39a'][hash(x.n)*5|0];add(g,PY,mt(c,L?.35:0),0,.25,0,[.46,.5,.46]).rotation.y=.785;add(g,PY,mt(L?'#fff1c4':'#22383d',L?.9:0),0,.17,.17,[.2,.34,.2]).rotation.y=.785;gl.push([0,.25,.25,L?.9:0])}
    if(x.ty=='work'){const s=.8+Math.min(.7,(x.h||0)/90);add(g,B,mt(L?'#fff4e0':'#8ca3a1'),0,.2*s,0,[.46*s,.4*s,.4*s]);add(g,PY,mt(L?'#c9553f':'#5d7475'),0,.54*s,0,[.42*s,.32*s,.38*s]).rotation.y=.785;add(g,B,mt(L?'#ffe08a':'#33494d',L?1:0),0,.2*s,.2*s,[.18*s,.17*s,.03]);gl.push([0,.22*s,.3*s,L?1.5:0])}
    if(x.ty=='contest'){const w=TOP3.test(x.p),s=w?1.25:.9;add(g,CY,mt('#fff'),0,.5*s,0,[.025,1*s,.025]);const f=add(g,ge('t',()=>{const q=new G.BufferGeometry();q.setAttribute('position',new G.Float32BufferAttribute([0,.18,0,0,-.18,0,.62,0,0,0,.18,-.01,.62,0,-.01,0,-.18,-.01],3));q.computeVertexNormals();return q}),mt(w?'#ff4f3a':'#ffffff',w?.35:.1),.02,.82*s,0,s);f.userData.w=1;if(w)add(g,SP,mt('#ffd35c',.6),0,1.03*s,0,.07)}
    if(x.ty=='talk'){add(g,CY,mt('#5b4a42'),0,.17,0,[.02,.34,.02]);add(g,SP,mt('#ffd9a0',.9),0,.4,0,[.09,.11,.09]);gl.push([0,.4,0,.5])}
    if(x.ty=='lang'){add(g,CY,mt('#7a5a48'),0,.3,0,[.03,.6,.03]);add(g,B,mt('#fff'),.08,.52,0,[.46,.16,.04]);add(g,B,mt('#bfe6dd'),-.06,.32,0,[.36,.13,.04])}
    if(x.ty=='vol'){for(let i=0;i<7;i++){const a=i*.9,r=i?.22:0;add(g,CY,mt('#3d8d62'),Math.cos(a)*r,.1,Math.sin(a)*r,[.012,.2,.012]);add(g,SP,mt(i%2?'#ff7a66':'#ffd0c4',.3),Math.cos(a)*r,.23,Math.sin(a)*r,.075)}gl.push([0,.25,0,.6])}
    if(x.ty=='award'){add(g,ge('o',()=>new G.OctahedronGeometry(1)),mt('#fff0b8',.9),0,0,0,[.13,.19,.13]);gl.push([0,0,0,1.1])}
    if(x.ty=='intl'){add(g,SP,mt('#2fd0a8',.2),0,.55,0,[.52,.6,.52]);add(g,CY,mt('#fff',.2),0,.55,0,[.535,.14,.535]);add(g,B,mt('#8a6148'),0,-.32,0,[.22,.18,.22]);[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(q=>add(g,CY,mt('#fff'),q[0]*.11,-.12,q[1]*.11,[.008,.28,.008]));gl.push([0,-.05,0,.8])}
    g.userData={gl,x};return g};
  const objs=new Map(),taken=[];
  const place=x=>{const h=hash(x.id);
    if(x.ty=='award'||x.ty=='intl'){const a=h*6.28,y=2.8+x.sem*.8+(x.ty=='award'?3.2:.7),r=x.ty=='award'?3+h*4:inv(Math.min(8.6,y))+3;return new G.Vector3(Math.cos(a)*r,y+(x.ty=='award'?1.5:0),Math.sin(a)*r)}
    let best,bd=-1;const y0=1.95+x.sem*.82;for(let i=0;i<26;i++){const a=(h+i*.381966)*6.283,y=y0+hash(x.id+i)*.78,r=inv(y),q=new G.Vector3(Math.cos(a)*r,0,Math.sin(a)*r);let d=9;for(const o of taken)d=Math.min(d,Math.hypot(o.x-q.x,o.z-q.z));for(const o of SPOT)d=Math.min(d,Math.hypot(o.x-q.x,o.z-q.z)-(o.pr||.8)*.9);for(const p of path)for(let k=0;k<=SG;k+=6)d=Math.min(d,Math.hypot(p[k].x-q.x,p[k].z-q.z)*1.15);if(d>bd){bd=d;best=q}}
    best.y=hgt(best.x,best.z)-.04;taken.push(best);return best};
  const fm=FIGS.K.dim(FIGS.K.mat),txd=FIGS.K.tx.map(m=>FIGS.K.dim(m)),gh=new G.MeshLambertMaterial({color:'#ffffff',transparent:true,opacity:.3,depthWrite:false});
  const FO=SPOT.map(p=>{const g=new G.Group(),m=new G.Mesh(figs[p.id].geo,gh),k=figs[p.id].keep.map(q=>q.clone()),bx=new G.Group();add(bx,B,mt('#ff8f7d',.15),0,.32,0,[.62,.56,.62]);add(bx,B,mt('#ffab9b',.15),0,.65,0,[.72,.16,.72]);add(bx,B,mt('#ffd15c',.35),0,.375,0,[.16,.7,.735]);add(bx,B,mt('#ffd15c',.35),0,.375,0,[.735,.7,.16]);add(bx,SP,mt('#ffd15c',.35),-.13,.82,0,[.14,.09,.07]);add(bx,SP,mt('#ffd15c',.35),.13,.82,0,[.14,.09,.07]);g.add(m,...k,bx);g.position.set(p.x,p.y-.02,p.z);g.rotation.y=p.ry;sc.add(g);return{g,m,k,bx,p,st:-1,s:p.s,v:0,pos:g.position,x:{id:'fig|'+p.id,sem:0,ty:'fig'}}});
  const stage=o=>FO.forEach(f=>{const s=o[f.p.id];if(s==f.st)return;if(f.st>=0&&s>f.st)f.s=.1;f.st=s;f.m.material=s==2?fm:gh;f.m.castShadow=f.m.receiveShadow=s==2;f.m.visible=s!=1;f.k.forEach(k=>{k.visible=s==2||s==0&&!!k.userData.tx;if(k.userData.tx)k.material=s==2?txd[k.userData.tx-1]:gh});f.bx.visible=s==1;if(f.p.id=='gondola'){cab.forEach(c=>c.visible=s==2);ln.visible=s==2}if(f.p.id=='magpie')bird.visible=s==2});
  const heroG=new G.Group();{const a=9.5*.01745+F0;heroG.position.set(Math.cos(a)*11.5,.55,Math.sin(a)*11.5);heroG.rotation.y=Math.atan2(heroG.position.x,heroG.position.z);heroG.scale.setScalar(1.05);sc.add(heroG)}const heroO={pos:heroG.position,x:{n:'這是你',id:'me',sem:0},s:1,v:0,g:heroG,st:-1};let heroP=null;
  let glow=null;
  function sync(){
    const keep=new Set(items.map(x=>x.id));
    objs.forEach((o,k)=>{const x=items.find(q=>q.id==k);if(!keep.has(k)||o.lit!=x.lit||o.p!=x.p){sc.remove(o.g);objs.delete(k);if(keep.has(k))spawn(x,o.pos,o.lit!=x.lit?.35:o.s)}});
    items.forEach(x=>objs.has(x.id)||spawn(x));halo()}
  function spawn(x,pos=place(x),s=0){const g=make(x);g.position.copy(pos);g.rotation.y=x.ty=='award'?0:Math.atan2(pos.x,pos.z)+(x.ty=='course'?hash(x.id)*6:0);g.scale.setScalar(Math.max(.001,s));sc.add(g);objs.set(x.id,{g,pos,x,s,v:0,lit:x.lit,p:x.p})}
  function halo(){if(glow){sc.remove(glow);glow.geometry.dispose()}const p=[],o=[];objs.forEach(ob=>{if(ob.x.sem<=T)ob.g.userData.gl.forEach(q=>{const v=new G.Vector3(q[0],q[1],q[2]).applyAxisAngle(new G.Vector3(0,1,0),ob.g.rotation.y).add(ob.pos);p.push(v.x,v.y,v.z);o.push(q[3])})});
    const g=new G.BufferGeometry();g.setAttribute('position',new G.Float32BufferAttribute(p,3));g.setAttribute('o',new G.Float32BufferAttribute(o,1));glow=new G.Points(g,gm);glow.frustumCulled=false;sc.add(glow)}
  const gm=new G.ShaderMaterial({transparent:true,depthWrite:false,blending:G.AdditiveBlending,uniforms:{k:{value:.4},h:{value:600}},vertexShader:'attribute float o;varying float v;uniform float h;void main(){v=o;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(180.,h*(.9+o*.9)/-p.z);gl_Position=projectionMatrix*p;}',fragmentShader:'varying float v;uniform float k;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),2.4)*min(1.,v)*k;gl_FragColor=vec4(vec3(1.,.8,.45)*a,a);}'});
  // 氣氛
  const D={a:'#2a7f9b',b:'#9fd0c4',c:'#ffb68c',f:'#ffc6a0',s:'#ffb877',h:'#eef6ff',cl:'#f0cdbd',si:2.5,hi:1.15,g:.45,e:.06},Q={a:'#06192c',b:'#15485e',c:'#4c8790',f:'#2c6070',s:'#a9d0f2',h:'#86b8d6',cl:'#86b3c4',si:.75,hi:.62,g:1.15,e:.05};let nt=0,ntTo=0;const A=new G.Color(),Z=new G.Color(),lp=(k,o)=>o.copy(A.set(D[k]).lerp(Z.set(Q[k]),nt)),ln2=k=>D[k]+(Q[k]-D[k])*nt;
  const mood=()=>{lp('a',U.a.value);lp('b',U.b.value);lp('c',U.c.value);lp('f',sc.fog.color);lp('s',sun.color);lp('h',hemi.color);lp('cl',cm.color);lp('cl',cm.emissive);cm.emissiveIntensity=ln2('e');sun.intensity=ln2('si');hemi.intensity=ln2('hi');gm.uniforms.k.value=ln2('g')};mood();
  // 鏡頭
  let az=.9,el=.33,ds=1,ty=2.05,az2=az,el2=el,ds2=1,ty2=2.05,idle=0,W=1,HH=1,pd=null,mv=0;const ptr=new Map();
  const size=()=>{if(!box.clientWidth)return;W=box.clientWidth;HH=box.clientHeight;rn.setPixelRatio(Math.min(2,devicePixelRatio||1));rn.setSize(W,HH,false);cam.aspect=W/HH;cam.updateProjectionMatrix();gm.uniforms.h.value=HH*rn.getPixelRatio()*1.4};const ro=new ResizeObserver(size);ro.observe(box);size();
  const cv=rn.domElement;
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);mv=0;pd=null;cv.style.cursor='grabbing'});
  cv.addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o){if(e.pointerType=='mouse')over(near(e));return}if(mv>7)over(null);const dx=e.clientX-o[0],dy=e.clientY-o[1];mv+=Math.abs(dx)+Math.abs(dy);ptr.set(e.pointerId,[e.clientX,e.clientY]);idle=0;if(ptr.size==2){const [p,q]=[...ptr.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(pd)ds2=Math.max(.42,Math.min(1.3,ds2*pd/d));pd=d}else{az2+=dx*.007;el2=Math.max(.06,Math.min(1.1,el2+dy*.004))}});
  const up=e=>{if(ptr.has(e.pointerId)&&mv<7&&e.type=='pointerup')hit(e);ptr.delete(e.pointerId);pd=null;cv.style.cursor=''};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();idle=0;ds2=Math.max(.36,Math.min(1.3,ds2*Math.exp(e.deltaY*.004)))},{passive:false});
  const P=new G.Vector3(),scr=(v,up=.4)=>{P.copy(v);P.y+=up;P.project(cam);return[(P.x+1)/2*W,(1-P.y)/2*HH,P.z]},front=v=>v.y>6.5||(v.x*cam.position.x+v.z*cam.position.z)>-.12*Math.hypot(v.x,v.z)*Math.hypot(cam.position.x,cam.position.z);
  function near(e){const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let k=null,bd=30;objs.forEach(o=>{if(o.x.sem>T||!(front(o.pos)||['award','intl'].includes(o.x.ty)))return;const s=scr(o.pos,o.x.ty=='award'?0:.35),d=Math.hypot(s[0]-x,s[1]-y);if(d<bd){bd=d;k=o.x.id}});FO.forEach(o=>{if(!front(o.pos))return;const s=scr(o.pos,.6*o.p.s),d=Math.hypot(s[0]-x,s[1]-y)*.62;if(d<bd){bd=d;k=o.x.id}});if(heroP&&front(heroG.position)){const s=scr(heroG.position,.75),d=Math.hypot(s[0]-x,s[1]-y)*.8;if(d<bd){bd=d;k='me'}}return k}
  const poke=id=>{const o=find(id);if(o&&!calm)o.v+=o.p?.s?4.5*o.p.s:4};let hov=null;
  const over=k=>{if(k===hov)return;hov=k;cv.style.cursor=k?'pointer':'';const o=k&&find(k);$('tag').hidden=!o;if(!o)return;const f=o.p?.s&&FG.find(f=>'fig|'+f.id==k);$('tag').textContent=f?(o.st==1?'可以開箱':f.n):o.x.n;poke(k);sfx('move',f?tune({dataset:{f:f.id}}):4)};
  const hit=e=>{const k=near(e);if(k)poke(k);if(k&&!(k.startsWith('fig|')&&fst(FG.find(f=>'fig|'+f.id==k))==1))sfx('ok',5);over(null);pick(k)};
  cv.addEventListener('pointerleave',()=>over(null));
  let sel=null;
  const find=id=>id=='me'?heroO:objs.get(id)||FO.find(f=>f.x.id==id);
  function look(id,near=true){sel=id;const o=find(id);if(!o)return;idle=-6;let a=Math.atan2(o.pos.x,o.pos.z);a+=Math.round((az2-a)/6.2832)*6.2832;az2=a;if(near){ds2=o.p?.id?.46:.52;ty2=Math.min(7.5,o.pos.y+.2);el2=.34}}
  const wide=()=>{ds2=1;ty2=2.05;el2=.33};
  const tips=ST.map(s=>{const e=document.createElement('span');e.style.setProperty('--k',s.c);$('tips').append(e);return e}),tq=ST.map(()=>({x:0,y:0,w:104,o:0,to:0,ok:false}));
  const sparks=[];function burst(id){const o=find(id);if(!o||calm)return;for(let i=0;i<22;i++){const m=new G.Mesh(SP,mt(['#ffe08a','#ff7a66','#ffffff'][i%3],1));m.scale.setScalar(.05);m.position.copy(o.pos);m.position.y+=.4;m.userData.v=new G.Vector3((Math.random()-.5)*2.4,1.6+Math.random()*1.8,(Math.random()-.5)*2.4);m.userData.l=1;sc.add(m);sparks.push(m)}}
  const paint=()=>{const full=ST.filter((s,i)=>prog[i]&&prog[i][0]>=1),n=fg.attributes.position.count,c=new G.Color();for(let i=0;i<n;i++){const y=(f0[i*3+1]-1.375)/.75;c.set(full.length?full[Math.min(full.length-1,Math.floor((1-y)*full.length))].c:'#ffffff');fcol.set([c.r,c.g,c.b],i*3)}fg.attributes.color.needsUpdate=true};
  const aim=()=>{const d=36.5*ds*Math.max(1,1.12/cam.aspect);cam.position.set(Math.sin(az)*Math.cos(el)*d,ty+Math.sin(el)*d,Math.cos(az)*Math.cos(el)*d);{const u=cam.aspect<.95&&ds>.75?1.7:0;cam.position.y+=u;cam.lookAt(0,ty+u,0)}};
  let vis=true;const io=new IntersectionObserver(e=>vis=e.at(-1).isIntersecting);io.observe(box);let last=0;const v1=new G.Vector3();
  function tick(ms){
    requestAnimationFrame(tick);if(!vis||page!='mountain')return;const t=ms/1000,dt=Math.min(.05,t-last);last=t;const E=calm?1:1-Math.exp(-dt*4);
    if(Math.abs(ntTo-nt)>.002){nt+=(ntTo-nt)*(calm?1:dt*2);mood()}
    idle+=dt;if(idle>1.5&&!ptr.size&&!calm)az2+=dt*.05;az+=(az2-az)*E;el+=(el2-el)*E;ds+=(ds2-ds)*E;ty+=(ty2-ty)*E;
    aim();
    objs.forEach(o=>{const to=o.x.sem<=T?1:0;if(calm)o.s=to;else{o.v+=((to-o.s)*70-o.v*11)*dt;o.s+=o.v*dt}o.g.visible=o.s>.02;o.g.scale.setScalar(Math.max(.001,o.s));
      if(calm)return;if(o.x.ty=='intl')o.g.position.y=o.pos.y+Math.sin(t*.7+hash(o.x.id)*6)*.22;if(o.x.ty=='award')o.g.rotation.y=t;if(o.x.ty=='contest')o.g.children.forEach(c=>c.userData.w&&(c.rotation.y=Math.sin(t*2.4+hash(o.x.id)*6)*.35))});
    rib.forEach((r,i)=>{r.p+=(r.to-r.p)*(calm?1:Math.min(1,dt*2));const a=r.m.geometry.attributes.position.array,e=Math.max(.035,r.p)*SG;for(let k=0;k<=SG;k++){const q=Math.min(k,e),n=Math.floor(q),f=q-n,p=path[i][n],p2=path[i][Math.min(SG,n+1)],fr=frame[i][n],u=q/SG,fl=calm?0:Math.sin(q*.42-t*2.6+i)*.055+Math.sin(q*.17-t*1.4)*.05,lift=smooth(e-15,e,q)*.32,w=(.34-.13*u)*(1-.35*smooth(e-3,e,q)),y=fl+lift*(1+(calm?0:Math.sin(t*3+i)*.4));
      v1.copy(p).lerp(p2,f).addScaledVector(fr.n,y);a.set([v1.x+fr.w.x*w,v1.y+fr.w.y*w,v1.z+fr.w.z*w,v1.x-fr.w.x*w,v1.y-fr.w.y*w,v1.z-fr.w.z*w],k*6)}r.m.geometry.attributes.position.needsUpdate=true;r.m.geometry.computeVertexNormals();
      const tp=path[i][Math.round(e)],s=scr(tp,.75),ok=front(tp)&&!sel;tips[i].style.opacity=ok?1:0;tq[i].x=s[0];tq[i].y=s[1];tq[i].ok=ok});
    /* 標籤互相避讓：從下往上排，撞到就往上推，推的距離慢慢跟上 */
    const pl=[];tq.filter(q=>q.ok).sort((a,b)=>b.y-a.y).forEach(q=>{let y=q.y,hit=true;while(hit){hit=false;for(const r of pl)if(Math.abs(r.x-q.x)<(r.w+q.w)/2+5&&Math.abs(r.y-y)<29){y=r.y-29;hit=true}}pl.push({x:q.x,y,w:q.w});q.to=y-q.y});
    tq.forEach((q,i)=>{q.o+=((q.ok?q.to:0)-q.o)*(calm?1:E);tips[i].style.transform=`translate(${q.x}px,${q.y+q.o}px) translate(-50%,-100%)`});
    if(!calm){const a=fg.attributes.position.array;for(let i=0;i<a.length;i+=3)a[i+2]=Math.sin(f0[i]*4-t*5)*.12*f0[i];fg.attributes.position.needsUpdate=true;cl.rotation.y=t*.006}
    {const to=Math.min(7.9,1.9+(T+1)*.82+.2);my+=(to-my)*(calm?1:Math.min(1,dt*1.6));mist.children.forEach((m,i)=>{const y=my+m.userData.y,a=m.userData.a+(calm?0:t*.03),q=inv(y)+.32;m.position.set(Math.cos(a)*q,y,Math.sin(a)*q);m.rotation.y=-a+1.57});mm.color.copy(cm.color)}
    FO.forEach(f=>{const to=f.p.s;if(calm)f.s=to;else{f.v+=((to-f.s)*60-f.v*8)*dt;f.s+=f.v*dt}f.g.scale.setScalar(Math.max(.01,f.s));if(f.st==1&&!calm)f.bx.position.y=Math.abs(Math.sin(t*2.6+f.p.x))*.22});
    cab.forEach((c,i)=>{const k=calm?.3+i*.25:(t*.022+i/3)%1;c.position.copy(p0).lerp(p1,k);c.position.y-=Math.sin(k*Math.PI)*.7});
    {const a=calm?1:t*.22;bird.position.set(Math.cos(a)*8.6,6.4+Math.sin(a*2)*.8,Math.sin(a)*8.6);bird.rotation.y=-a-Math.PI/2+Math.PI;wg.forEach((w,i)=>w.rotation.x=Math.sin(t*7)*.55*(i?-1:1))}
    for(let i=sparks.length;i--;){const m=sparks[i];m.userData.v.y-=dt*4;m.position.addScaledVector(m.userData.v,dt);m.userData.l-=dt*.8;m.scale.setScalar(Math.max(.001,.06*m.userData.l));if(m.userData.l<=0){sc.remove(m);sparks.splice(i,1)}}
    if(heroP){heroP.tick(t,dt)}
    if(hov){const h=find(hov);if(h){const s=scr(h.pos,h==heroO?1.75:h.st>=0?1.75*h.p.s:1);$('tag').style.transform=`translate(${s[0]}px,${Math.max(40,s[1])}px) translate(-50%,-100%)`}}
    const o=sel&&find(sel);if(o){const s=scr(o.pos,o.st>=0?2.1*o.p.s:.95),k=$('pick'),w=k.offsetWidth/2+8;k.style.transform=`translate(${Math.max(w,Math.min(W-w,s[0]))}px,${Math.max(k.offsetHeight+70,s[1])}px) translate(-50%,-100%)`}
    rn.render(sc,cam)}
  requestAnimationFrame(tick);
  return{mount(f){heroP=f(G,heroG);return heroP},figs,stage,zoom:k=>{idle=-3;ds2=Math.max(.36,Math.min(1.3,ds2*k))},sync,halo,look,wide,burst,paint,set:v=>v.forEach((q,i)=>{rib[i].to=q[0];tips[i].textContent=ST[i].n+' '+Math.round(q[0]*100)+'%';tq[i].w=tips[i].offsetWidth||tq[i].w}),sel:i=>sel=i,night:b=>ntTo=b?1:0,canvas:cv,clear(){objs.forEach(o=>sc.remove(o.g));objs.clear();taken.length=0},snap(g){ds=ds2=.92;ty=ty2=2.2;el=el2=.33;rn.setPixelRatio(1);rn.setSize(1080,1350,false);cam.aspect=.8;cam.updateProjectionMatrix();gm.uniforms.h.value=1900;aim();rn.render(sc,cam);g.drawImage(cv,0,0,1080,1350);size();aim();rn.render(sc,cam);ds2=1;ty2=2.05}};
}

