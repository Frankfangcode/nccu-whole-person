/* ---------- 角色：六角、等級、會進化的徽章、換裝 ---------- */
const DIM=[
 {k:'study',n:'課業表現',c:'#5b8cff',p:'learning',t:[2,5,8],u:'分',i:MOD.learning.i,r:['round','shirt','gown'],how:'修到的學分、平均成績和獎學金'},
 {k:'intl',n:'國際參與',c:'#2fc79f',p:'diverse',t:[1,3,6],u:'分',i:'<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 2.300V11H8.100c.2-3.300 1.300-5.800 2.900-6.700zM6.100 11H4.100a8 8 0 0 1 3.300-5.500A14 14 0 0 0 6.100 11zm0 2c.1 2.200.6 4.100 1.300 5.500A8 8 0 0 1 4.100 13zm2 0H11v6.700C9.400 18.800 8.300 16.300 8.100 13zm4.900 6.700V13h2.900c-.2 3.300-1.300 5.800-2.900 6.700zm3.600-1.200c.7-1.400 1.200-3.300 1.300-5.500h2a8 8 0 0 1-3.300 5.500zM17.900 11c-.1-2.200-.6-4.100-1.300-5.500A8 8 0 0 1 19.900 11zm-2 0H13V4.300c1.600.9 2.700 3.400 2.900 6.700z"/>',r:['stripe','magpie','bagred'],how:'國際活動、交換和外語檢定'},
 {k:'club',n:'社團參與',c:'#f5b92e',p:'diverse',t:[1,6,12],u:'分',i:'<path d="M4 2h2v20H4zM7 3c4-1.600 6 1.600 9.500.6L21 2.500 18.500 8 21 13.500c-4.500 1.700-7-1.700-14 0z"/>',r:['hood','navy','capybara'],how:'參加社團、擔任幹部和聽講座'},
 {k:'sport',n:'體育表現',c:'#f27fb9',p:'honor',t:[1,4,8],u:'分',i:'<path d="M14.500 2a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600zM5 9l5.500-2.600 3.700 1.900 1.600 2.900 3.700.8-.5 2-4.600-1-1.200-2-1.700 3.400 3.100 2.700L13 22l-2.200-.6 1-4.100-3.300-2.700L6.200 18 2 17.500l.3-2.200 2.900.2L8.900 9.100 6.200 10.400 5.500 13l-2.100-.5z"/>',r:['sport','swim','eagle'],how:'系隊、系際盃、校外比賽和體育課'},
 {k:'vol',n:'志工服務',c:'#ff7a66',p:'diverse',t:[1,60,200],u:'小時',i:'<path d="M12 21C5 15.500 2 12.300 2 8.500A5.200 5.200 0 0 1 7.200 3.300c2 0 3.700 1 4.800 2.700a5.700 5.700 0 0 1 4.800-2.700A5.200 5.200 0 0 1 22 8.500c0 3.800-3 7-10 12.500z"/>',r:['vest','white','pangolin'],how:'志工服務的時數'},
 {k:'work',n:'職涯實作',c:'#9b87f5',p:'career',t:[1,6,14],u:'分',i:MOD.career.i,r:['rect','suit','bagblack'],how:'實習、工作和學術類競賽'}];
const STG=['還沒點亮','第一階','第二階','第三階'],TT=[[1,'山下新生'],[4,'過了道南橋'],[8,'爬上好漢坡'],[12,'半山腰的人'],[16,'雲上的人'],[20,'站上山頂']];
/* 每一項怎麼算。證據一筆一筆列出來，點徽章就看得到 */
function tally(t){
  const a=items.filter(x=>x.sem<=t),o={study:[],intl:[],club:[],sport:[],vol:[],work:[]},ad=(k,n,v)=>v>0&&o[k].push([n,Math.round(v*10)/10]),all=a.filter(x=>x.ty=='course').reduce((s,x)=>s+(x.cr||0),0),mx=items.reduce((s,x)=>s+(x.ty=='course'?x.cr||0:0),0)||1,cr=Math.round(raw.credit*all/mx),g=+raw.avg||0,L=new Set;
  ad('study',`修到 ${cr} 學分`,Math.min(5,cr/raw.plan.need*5));if(g>60)ad('study','平均成績',Math.min(4,(g-60)/10));
  a.forEach(x=>{const w=TOP3.test(x.p||''),s=SPORT.test(x.n+(x.p||''));
    if(x.ty=='award'&&!/研究/.test(x.n))ad('study',x.n,.5);if(x.ty=='award'&&/研究/.test(x.n))ad('study',x.n,1);
    if(x.ty=='intl')ad('intl',x.n,1);if(x.ty=='lang'&&!L.has(x.n)){L.add(x.n);ad('intl',x.n,1)}
    if(x.ty=='club'){if(/系隊|校隊|球隊|泳隊|田徑隊|代表隊/.test(x.n))ad('sport',x.n,1);const l=LEAD.test(x.p||'');ad('club',x.n+(l?'，'+x.p:''),l?2:1)}if(x.ty=='talk')ad('club',x.n,.5);
    if(x.ty=='course'&&s)ad('sport',x.n,.5);if(x.ty=='contest')ad(s?'sport':'work',x.n+(x.p?'，'+x.p:''),1+(w?1:0)+(x.in?0:1));
    if(x.ty=='vol')ad('vol',x.n,x.h||0);if(x.ty=='work')ad('work',x.n+(x.t?'':'，還沒寫內容'),1+(x.h||0)/100+(x.t?.5:0))});
  if(t==now)for(let i=0;i<raw.abroad;i++)ad('intl','交換紀錄',2);
  return DIM.map(d=>{const l=o[d.k].sort((p,q)=>q[1]-p[1]),v=Math.round(l.reduce((s,x)=>s+x[1],0)*10)/10,[p,q,r]=d.t,f=v>=r?3:v>=q?2+(v-q)/(r-q):v>=p?1+(v-p)/(q-p):v/p;return{v,l,f,s:Math.floor(f+1e-6)}})}
let me=[],ago=[],was=null,bal=false,lvl=1,xp=0;
/* 徽章：同一個六角，一階一階長出東西 */
const HP6=(r,cx=50,cy=50)=>Array.from({length:6},(_,i)=>{const a=(i*60-90)*Math.PI/180;return[(cx+Math.cos(a)*r).toFixed(1),(cy+Math.sin(a)*r).toFixed(1)].join()}).join(' ');
function badge(i,s,cl=''){const d=DIM[i],ic=(f,o=1)=>`<g transform="translate(29 29) scale(1.75)" fill="${f}" opacity="${o}">${d.i}</g>`,j='stroke-linejoin="round"';
  if(!s)return `<svg class="bg ${cl}" viewBox="0 0 100 108" aria-hidden="true"><polygon points="${HP6(38)}" fill="#e6e9f0" stroke="#e6e9f0" stroke-width="9" ${j}/><polygon points="${HP6(38)}" fill="none" stroke="#b7c0d3" stroke-width="3" stroke-dasharray="5 6" ${j}/>${ic('#a9b3c9')}</svg>`;
  const R=[0,['#d79a6c','#b67a4e'],['#d5dce8','#a4afc4'],['#ffd255','#e0a21f']][s];
  return `<svg class="bg ${cl}" viewBox="0 0 100 108" aria-hidden="true">${s>2?`<path d="M30 74 22 106l11-6 7 8 6-30zM70 74l8 32-11-6-7 8-6-30z" fill="${d.c}"/><path d="M30 74 22 106l11-6 4-22zM70 74l8 32-11-6-4-22z" fill="#1b2d5a" opacity=".2"/>`:''}${s>1?`<g fill="${R[1]}"><path d="M10 40C0 44-3 54 2 62c6-3 10-9 9-15zM12 56C3 62 2 72 8 79c5-5 8-11 6-17zM18 70c-6 7-4 16 3 21 3-6 4-13 0-19z"/><path d="M90 40c10 4 13 14 8 22-6-3-10-9-9-15zM88 56c9 6 10 16 4 23-5-5-8-11-6-17zM82 70c6 7 4 16-3 21-3-6-4-13 0-19z"/></g>`:''}<polygon points="${HP6(40,50,53)}" fill="${R[1]}" stroke="${R[1]}" stroke-width="9" ${j}/><polygon points="${HP6(40)}" fill="${R[0]}" stroke="${R[0]}" stroke-width="9" ${j}/><polygon points="${HP6(32)}" fill="${d.c}" stroke="${d.c}" stroke-width="6" ${j}/><path d="M50 15 19 33v17h62V33z" fill="#fff" opacity=".17"/>${ic('#1b2d5a',.25).replace('29 29','29 32')}${ic('#fff')}${s>2?'<path d="M50-1l3.600 7.300 8 1.200-5.800 5.600 1.400 8L50 17.300l-7.200 3.800 1.400-8-5.800-5.600 8-1.200z" fill="#fff3c4" stroke="#e0a21f" stroke-width="2.500" stroke-linejoin="round"/>':''}</svg>`}
/* 衣櫃。g 是由哪個徽章的第幾階給的，沒有 g 就是一開始就有 */
const IT=[['outfit','tee','T 恤短褲'],['outfit','hood','NCCU 帽 T'],['outfit','stripe','條紋衫'],['outfit','shirt','白襯衫'],['outfit','sport','球衣'],['outfit','vest','志工背心'],['outfit','suit','西裝'],['outfit','swim','泳裝'],['outfit','gown','學士服'],['outfit','eagle','雄鷹裝'],
 ['hair','player','刺刺頭'],['hair','short2','短髮'],['hair','side1','旁分'],['hair','curly','捲髮'],['hair','bob','鮑伯頭'],['hair','long1','長髮'],['hair','long2','長直髮'],['hair','updo','包頭'],
 ['hairC','#5a3c2c','棕'],['hairC','#28221f','黑'],['hairC','#8a5a36','淺棕'],['hairC','#c9a154','金'],['hairC','#7a2f3a','酒紅'],['hairC','#4a5f9e','藍'],
 ['skin','#ffe3d3','膚色 1'],['skin','#ffd9c6','膚色 2'],['skin','#e6b08c','膚色 3'],['skin','#b67c54','膚色 4'],
 ['hat','none','不戴帽'],['hat','navy','深藍 NCCU 帽'],['hat','white','白色 NCCU 帽'],['glasses','none','不戴眼鏡'],['glasses','round','圓框眼鏡'],['glasses','rect','方框眼鏡'],
 ['bag','none','不背書包'],['bag','#ffc23a','黃書包'],['bag','bagred','紅色旅行包'],['bag','bagblack','黑色公事包'],['sash','none','不披彩帶'],['sash','sash','五色彩帶'],
 ['buddy','none','自己走'],['buddy','capybara','水豚'],['buddy','pangolin','穿山甲'],['buddy','magpie','臺灣藍鵲']].map(([s,id,n])=>{let g=null;DIM.forEach((d,i)=>{const j=d.r.indexOf(id);if(j>=0)g=[i,j+1]});if(id=='sash')g=[-1,1];return{s,id,n,g}});
const TAB=[['衣服',['outfit']],['髮型',['hair','hairC','skin']],['帽子眼鏡',['hat','glasses']],['背包彩帶',['bag','sash']],['夥伴',['buddy']]],BC={bagred:'#d9433d',bagblack:'#33363f'};
const L0={outfit:'tee',hair:'player',hairC:'#5a3c2c',skin:'#ffd9c6',hat:'none',glasses:'none',bag:'#ffc23a',sash:'none',buddy:'none'};let look={...L0},tab=0,seen=new Set,tried=0;
try{const s=JSON.parse(localStorage.getItem('mt-look')||'null');if(s)for(const k in L0)if(IT.some(i=>i.s==k&&i.id==s[k]))look[k]=s[k]}catch{}
const open6=i=>!i.g||(i.g[0]<0?bal:me[i.g[0]]?.s>=i.g[1]),from=i=>!i.g?'':i.g[0]<0?'六項都到第一階':`${DIM[i.g[0]].n.slice(0,2)}${STG[i.g[1]]}`;
function dress(L){
  const sh=TOY.shade,bag=L.bag=='none'?null:BC[L.bag]||L.bag,p={SKIN:L.skin,HAIR:L.hairC,BROW:L.hairC=='#c9a154'?'#8f6e30':L.hairC,SHIRT:'#fbfaf6',SOCK:'#fdfdfa',CAP:'#e8463c',TIE:'#6b3f8f',GLASS:'#2a2c4a',VEST:'#ff7a66',BAG:bag||'#ffc23a',BAG2:sh(bag||'#ffc23a',.8),TOP:'#58aee8',TOP2:'#4a97cc',PANTS:'#33447a',SHOE:'#f8f7f3',SOLE:'#e2554a',TRIM:'#e9574c'},O=L.outfit;
  const set=o=>Object.assign(p,o),cap=L.hat!='none',hd=cap?'head.ncap':'head.'+L.hair,fc=/bob|long|updo/.test(L.hair)&&!cap?'face.b':'face.player',gl=L.glasses!='none'?['glasses.'+L.glasses]:[],npc=(top,bot,...x)=>({parts:[hd,fc,'top.'+top,'bottom.'+bot,...x,...gl,...bag?['extra.bag']:[]],palette:p,npcBody:true,print:'',capPrint:cap});
  if(cap)p.CAP=L.hat=='navy'?'#25386e':'#f4f2ea';
  if(O=='eagle')return{parts:['head.eagle','face.eagle','top.eagle','bottom.eagle'],palette:set({TOP:'#2a55b5',TOP2:'#f4b83c',PANTS:'#7d5538',HAIR:'#f7f5ef',SKIN:'#fbf9f3',BROW:'#2a2326'}),npcBody:true,print:''};
  if(O=='swim')return{parts:['head.swim','face.player','top.bare','bottom.trunks',...gl],palette:set({CAP:'#e8463c',PANTS:'#1f6fd0'}),npcBody:true,print:''};
  if(O=='gown')return{parts:['head.gcap','face.player','p_gown',...gl],palette:set({TOP:'#2b2d38',TOP2:'#24252e',TIE:'#7e5bb8',PANTS:'#30323e',SHOE:'#2f313b',SOLE:'#4a4c58',TRIM:'#3d3f4c',CAP:'#2b2d38',BAG:'#e9b43c',BAG2:'#c8952a'}),print:'emblem'};
  if(O=='hood'||O=='tee'){if(O=='hood')set({TOP:'#2f6be0',TOP2:'#2558c0',PANTS:'#353b52',SOLE:'#f1f1ec',TRIM:'#2f74e0'});return{parts:[hd,fc,'p_'+O+(bag?'':'0'),...gl],palette:p,print:O=='hood'?bag?'hoodBag':'hood':'',capPrint:cap}}
  if(O=='stripe'){set({TOP:'#2fa88a',TOP2:'#f4f3ec',PANTS:'#b89b6c'});return npc('stripe','pants')}if(O=='shirt'){set({TOP:'#f4f3ee',TOP2:'#dcdcd6',PANTS:'#3b4a6b',SHOE:'#6b4a36',SOLE:'#e8e0d2'});return npc('shirt','slacks')}
  if(O=='suit'){set({TOP:'#333a52',TOP2:'#2a3045',PANTS:'#2d3348',SHOE:'#26262b',SOLE:'#f4f3ee',TIE:'#9b87f5'});return npc('suit','slacks')}if(O=='sport'){set({TOP:'#f27fb9',TOP2:'#d9629f',PANTS:'#2b3a66',TRIM:'#fff'});return npc('tee','shorts')}
  set({TOP:'#f6f1e4',TOP2:'#e2dccb'});return npc('tee','pants','extra.vest')}
/* 玩偶：造型和骨架來自 nccu100，這裡只負責擺姿勢 */
function person(G,parent){
  const rig=new G.Group(),j={},add=(n,x,y,p=rig)=>{const o=new G.Group();o.position.set(x,y,0);p.add(o);return o};parent.add(rig);j.shL=add('',-.19,.63);j.shR=add('',.19,.63);j.hipL=add('',-.085,.32);j.hipR=add('',.085,.32);const head=add('',0,.99);
  const a=new TOY.ToyActor({rig,joints:j,head,body:'player',look:dress(look),seed:.4}),pr=TOY.createHeroPrints(rig,head);a.useLod(1);let sash=null,jump=0,wave=0;
  const belt=()=>{const P=[],C=[],I=[],n=72,m=10,c=new G.Color();for(let i=0;i<=n;i++){const t=i/n*6.2832,x=Math.cos(t),z=Math.sin(t);for(let k=0;k<=m;k++){for(const q of[0,1]){const b=Math.min(4,Math.max(0,Math.floor((k-(q?0:1)+.01)/2))),w=(k/m-.5)*.1,X=x*.205,Z=z*.182+(z>0?.012:-.012);P.push(X,.5-X*.95+w,Z*(1+.12*(1-Math.abs(x))));c.set(ST[b].c);C.push(c.r,c.g,c.b)}}}const W=(m+1)*2;for(let i=0;i<n;i++)for(let k=0;k<m;k++){const a=i*W+k*2+1,b=(i+1)*W+k*2+1,d=i*W+k*2+2,e=(i+1)*W+k*2+2;I.push(a,d,b,b,d,e)}const g=new G.BufferGeometry();g.setAttribute('position',new G.Float32BufferAttribute(P,3));g.setAttribute('color',new G.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();const o=new G.Mesh(g,new G.MeshToonMaterial({vertexColors:true,side:G.DoubleSide,gradientMap:FIGS.K.ramp}));o.castShadow=true;rig.add(o);return o};
  const wear=L=>{const k=dress(L);a.setLook(k);a.useLod(1);pr(k,false);const s=L.sash!='none';if(s&&!sash)sash=belt();if(sash)sash.visible=s};wear(look);
  return{rig,a,wear,hop(){jump=1;a.setFace('happy')},wave(){wave=1.6;a.setFace('happy')},tick(t,dt){if(calm){a.update(.016,{});return}
    let y=Math.sin(t*2.1)*.004;if(jump>0){jump=Math.max(0,jump-dt*1.7);const u=1-jump;y+=Math.sin(Math.min(1,u*1.25)*Math.PI)*.3;rig.rotation.y=u<1?u*6.2832*(3-2*u)*u:0;if(!jump){rig.rotation.y=0;if(!wave)a.setFace('normal')}}
    const up=jump>.25?1:0;if(wave>0){wave-=dt;if(wave<=0){wave=0;a.setFace('normal')}}const k=1-Math.exp(-dt*14),R=j.shR.rotation,L=j.shL.rotation;R.z+=((wave?2.35+Math.sin(t*13)*.32:up?2.2:.1)-R.z)*k;L.z+=((up?-2.2:-.1)-L.z)*k;R.x=L.x=Math.sin(t*2.1)*.03;head.rotation.z=Math.sin(t*1.05)*.03;head.rotation.y=Math.sin(t*.6)*.14;rig.position.y=y;a.update(dt,{near:true,air:up>0})}}}
let doll=null,hero=null;const th={};
function closet(){
  const G=THREE,box=$('stg'),r=new G.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.outputEncoding=G.sRGBEncoding;r.shadowMap.enabled=true;r.shadowMap.type=G.PCFSoftShadowMap;r.domElement.setAttribute('aria-label','你的角色，可以左右拖曳轉動');box.prepend(r.domElement);const cv=r.domElement;
  const s=new G.Scene(),cam=new G.PerspectiveCamera(22,1,.1,40),d=new G.DirectionalLight('#fff3df',.86);d.position.set(2.2,4,3.4);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-1.8,right:1.8,top:2,bottom:-1.2});d.shadow.normalBias=.02;s.add(d,new G.HemisphereLight('#ffffff','#c9d6b8',.42));
  const fl=new G.Mesh(new G.CylinderGeometry(1.02,1.08,.09,56),new G.MeshToonMaterial({color:'#e9e4d6',gradientMap:FIGS.K.ramp}));fl.position.y=-.05;fl.receiveShadow=true;const pv=new G.Group();s.add(pv);pv.add(fl);const P=person(G,pv);let pet=null,W=0,H=0,drag=null,ang=.28,to=.28;
  const buddy=id=>{if(pet){pv.remove(pet);pet=null}if(id=='none')return;const f=FIGS[id],m=new G.Mesh(f.geo,FIGS.K.mat);m.castShadow=m.receiveShadow=true;pet=new G.Group();pet.add(m,...f.keep.map(k=>k.clone()));const q=id=='magpie'?.34:.44;pet.scale.setScalar(q);pet.position.set(-.62,0,.3);pet.rotation.y=.5;pv.add(pet)};buddy(look.buddy);
  const view=()=>{const x=W<560?-.2:0;cam.position.set(x,1.35,6.1);cam.lookAt(x,.68,0)};
  const size=()=>{W=box.clientWidth;H=box.clientHeight;if(!W)return;r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();view()};new ResizeObserver(size).observe(box);size();
  let vis=false,last=0;new IntersectionObserver(e=>vis=e.at(-1).isIntersecting).observe(box);
  const tick=ms=>{requestAnimationFrame(tick);if(!vis||page!='mountain')return;const t=ms/1000,dt=Math.min(.05,t-last);last=t;TOY.nextBoneFrame();if(drag==null&&!calm)ang+=(to-ang)*(1-Math.exp(-dt*3));pv.rotation.y=ang;P.tick(t,dt);if(pet&&!calm)pet.position.y=Math.max(0,Math.sin(t*3.1))*.035;r.render(s,cam)};
  let mv=0;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=e.clientX;mv=0};cv.onpointermove=e=>{if(drag!=null){ang+=(e.clientX-drag)*.013;mv+=Math.abs(e.clientX-drag);drag=e.clientX}};cv.onpointerup=cv.onpointercancel=()=>{if(drag!=null&&mv<6){P.wave();sfx('ok',7)}drag=null;to=.28+Math.round((ang-.28)/6.2832)*6.2832};
  /* 衣櫃縮圖：真的把每件穿起來拍一張 */
  const shot=(L,o)=>{P.wear(L);P.a.update(.016,{});fl.visible=false;if(pet)pet.visible=false;pv.rotation.y=.4;P.rig.position.y=0;r.setPixelRatio(1);r.setSize(150,150,false);cam.aspect=1;cam.updateProjectionMatrix();cam.position.set(0,o?1.18:.95,o?2.25:3.9);cam.lookAt(0,o?1.02:.66,0);pv.updateMatrixWorld(true);TOY.nextBoneFrame();r.render(s,cam);const u=cv.toDataURL('image/webp',.8);fl.visible=true;if(pet)pet.visible=true;P.wear(look);size();view();return u};
  view();requestAnimationFrame(tick);
  const Q=IT.filter(i=>['outfit','hair','hat','glasses','sash'].includes(i.s)&&i.id!='none');(function go(){const i=Q.shift();if(!i){face();return wdr()}th[i.s+i.id]=shot({...L0,[i.s]:i.id,...i.s=='sash'?{bag:'none',outfit:'shirt'}:{}},['hair','hat','glasses'].includes(i.s));setTimeout(go,12)})();
  function face(){const u=shot({...look,sash:'none'},true);$('av').innerHTML=`<img src="${u}" alt="">`}
  return{P,wear(L,h){P.wear(L);buddy(L.buddy);if(h)P.hop()},face,wave:P.wave}}
function wdr(){
  PU($('tabs'),TAB.map(([n,s],i)=>`<button role="tab" data-t="${i}" aria-selected="${i==tab}" class="${IT.some(x=>s.includes(x.s)&&x.g&&open6(x)&&!seen.has(x.s+x.id))?'n':''}">${n}</button>`).join(''));
  PU($('its'),IT.filter(i=>TAB[tab][1].includes(i.s)).map(i=>{const k=open6(i),im=i.s=='buddy'&&i.id!='none'?pic[i.id]:th[i.s+i.id],col=i.s=='bag'?BC[i.id]||(i.id[0]=='#'?i.id:''):i.id[0]=='#'?i.id:'';return `<button class="it ${k?'':'lk'}" data-i="${IT.indexOf(i)}" aria-pressed="${look[i.s]==i.id}" data-h="${k?i.n:`${i.n}，${from(i)}就能拿到，可以先試穿`}">${im?`<img src="${im}" alt="">`:`<u style="--k:${col||'#d4dae6'}"></u>`}<span>${i.n}</span>${k?'':`<small>${from(i)}</small>`}</button>`}).join(''))}
function put(i){const x=IT[i],L={...look,[x.s]:x.id};clearTimeout(tried);
  if(x.s=='hair')L.hat='none';if(['hair','hat','glasses','bag','hairC'].includes(x.s)&&['eagle','swim','gown'].includes(L.outfit)&&!(x.s=='glasses'&&L.outfit!='eagle'))L.outfit='tee';
  if(!open6(x)){doll?.wear(L,true);sfx('pop');say(`先試穿看看，${from(x)}就能留下來`);tried=setTimeout(()=>doll?.wear(look),3600);return}
  look=L;seen.add(x.s+x.id);doll?.wear(look,true);hero?.wear(look);sfx('land',6);try{localStorage.setItem('mt-look',JSON.stringify(look))}catch{}wdr();clearTimeout(put.t);put.t=setTimeout(()=>doll?.face(),1500)}
/* 六角：三圈就是徽章的三階 */
const XY=(i,f,R=118)=>{const a=(i*60-90)*Math.PI/180;return[250+Math.cos(a)*R*f/3,245+Math.sin(a)*R*f/3]};let shown=null,rf=0;
function radar(){
  PU($('rd'),`<svg viewBox="0 0 500 490" aria-hidden="true">${[3,2,1].map((r,j)=>`<polygon points="${DIM.map((_,i)=>XY(i,r).map(v=>v.toFixed(1)).join()).join(' ')}" fill="${['#eceff6','#e1e6f1','#d5dcec'][j]}" stroke="${['#eceff6','#e1e6f1','#d5dcec'][j]}" stroke-width="16" stroke-linejoin="round"/>`).join('')}<polygon id="pa" fill="none" stroke="#7d8cb0" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" stroke-linejoin="round"/><polygon id="pb" fill="#28447f" fill-opacity=".78" stroke="#28447f" stroke-width="10" stroke-linejoin="round"/>${[1,2].map(r=>`<polygon points="${DIM.map((_,i)=>XY(i,r).map(v=>v.toFixed(1)).join()).join(' ')}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.5" stroke-linejoin="round"/>`).join('')}${DIM.map((d,i)=>`<circle id="pc${i}" r="9" fill="${d.c}" stroke="#fffdf9" stroke-width="4"/>`).join('')}</svg>`+DIM.map((d,i)=>{const[x,y]=XY(i,3,186);return `<button class="vx" data-b="${i}" style="--x:${x/5}%;--y:${y/4.9}%" data-h="${d.n}，${d.how}">${badge(i,me[i].s)}<b>${d.n}</b></button>`}).join(''));
  const to=me.map(m=>Math.max(.12,m.f)),fr=shown||to.map(()=>.12);shown=to;cancelAnimationFrame(rf);$('pa').setAttribute('points',ago.map((m,i)=>XY(i,Math.max(.12,m.f)).join()).join(' '));let s0=0;
  const dr=t=>{s0||=t;const u=calm?1:Math.min(1,(t-s0)/650),e=1+2.2*(u-1)**3+1.2*(u-1)**2,p=to.map((v,i)=>XY(i,fr[i]+(v-fr[i])*e));if(!$('pb'))return;$('pb').setAttribute('points',p.map(q=>q.join()).join(' '));p.forEach((q,i)=>{$('pc'+i).setAttribute('cx',q[0]);$('pc'+i).setAttribute('cy',q[1])});if(u<1)rf=requestAnimationFrame(dr)};rf=requestAnimationFrame(dr)}
const left=i=>{const m=me[i],d=DIM[i];return m.s>2?'已經是最高階':`再 ${Math.round((d.t[m.s]-m.v)*10)/10} ${d.u}進化到${STG[m.s+1]}`};
function meUi(){
  const nx=me.map((m,i)=>[m.s>2?9:1-(m.f-m.s),i]).sort((a,b)=>a[0]-b[0])[0][1],lo=me.map((m,i)=>[m.f,i]).sort((a,b)=>a[0]-b[0])[0][1],d=DIM[nx],T0=[...TT].reverse().find(t=>lvl>=t[0]);
  PU($('lv'),`<b>Lv.<span>${lvl}</span></b><div>${T0[1]}<i class="bar" style="--w:${lvl>19?100:Math.round(xp*100)}%"></i></div>`);
  $('hx').textContent=bal?`六項都點亮了，最有空間的是${DIM[lo].n}`:`還有 ${me.filter(m=>!m.s).length} 項沒點亮，六項都到第一階就能披上彩帶`;radar();
  PU($('nx'),me[nx].s>2?'<div><b>六項都到最高階了</b></div>':`<div><b>${d.n}快進化了</b><span>${left(nx)}，會拿到「${IT.find(x=>x.id==d.r[me[nx].s]).n}」</span></div>${d.k=='vol'?'<button class="pill" data-vol>登錄一次</button>':`<button class="pill" data-b="${nx}">怎麼做</button>`}`);
  PU($('evs'),DIM.map((d,i)=>`<button class="ev" data-b="${i}" data-h="${d.n}，看哪些紀錄算進來">${badge(i,me[i].s)}<div><b>${d.n}</b><div class="stp" style="--k:${d.c}">${[0,1,2].map(j=>`<i style="--w:${Math.max(0,Math.min(1,me[i].f-j))*100}%"></i>`).join('')}</div><span>${left(i)}</span></div></button>`).join(''));wdr();
  $('who').textContent=(own?'我的檔案':'示範同學')+`，Lv.${lvl}`}
/* 算一次六項；做了事情之後如果升階，就播進化 */
function grade(act){me=tally(now);ago=tally(Math.max(0,now-2));bal=me.every(m=>m.s>0);const s=me.reduce((a,m)=>a+m.f,0)/18*19;lvl=1+Math.floor(s+1e-6);xp=s-Math.floor(s);
  if(was&&act){const i=me.findIndex((m,i)=>m.s>was[i]);if(i>=0){const a=was[i];setTimeout(()=>evolve(i,a),900)}}was=me.map(m=>m.s)}
function evolve(i,a){const D=$('evo'),d=DIM[i],s=me[i].s,it=IT.find(x=>x.id==d.r[s-1]);if(document.querySelector('dialog[open]'))return;D.style.setProperty('--b',MOD[d.p].b);
  D.innerHTML=`<div id="eb">${calm?'':badge(i,a,'o')}${badge(i,s,'nw2')}${calm?'':paper()}</div><h2>${d.n}徽章進化了</h2><p class="sub">從${STG[a]}到${STG[s]}</p><p class="why"><b>拿到新造型</b><br>${it.n}</p><div class="btns"><button class="pill hot" data-w1="${IT.indexOf(it)}">馬上換上</button><button class="pill" data-close>先收著</button></div>`;up(D);sfx('open')}
function info(i){const d=DIM[i],m=me[i],D=$('dlg');D.innerHTML=`<h2>${d.n}</h2><p class="sub">看的是${d.how}</p><div class="lad">${[1,2,3].map(s=>`<div class="${m.s==s?'cur':''}">${badge(i,m.s>=s?s:0)}<b>${STG[s]}</b><span>${d.t[s-1]} ${d.u}<br>${IT.find(x=>x.id==d.r[s-1]).n}</span></div>`).join('')}</div><h3 style="font-size:18px">算進來的紀錄，共 ${m.v} ${d.u}</h3><ul class="why2">${m.l.map(x=>`<li>${esc(x[0])}<span>${x[1]} ${d.u}</span></li>`).join('')||'<li>還沒有紀錄</li>'}</ul><div class="btns"><button class="pill hot" data-p="${d.p}">去${MOD[d.p].n}</button><button class="pill" data-close>關閉</button></div>`;up(D)}
