/* ---------- 二十個政大公仔：建築取自 nccu100 的模型，烘焙成一個檔案 ---------- */
const b64=s=>Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0));
const gunzip=async u=>new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
/* 跟遊戲同一種卡通明暗：柔和的明暗交界，加一圈邊緣光 */
function toonKit(G){
  const N=256,d=new Uint8Array(N*4);for(let i=0;i<N;i++){const x=i/(N-1),s=Math.min(1,Math.max(0,(x-.38)/.16)),v=.6+.4*s*s*(3-2*s),c=Math.round(v*255);d.set([c,c,c,255],i*4)}
  const ramp=new G.DataTexture(d,N,1,G.RGBAFormat);ramp.minFilter=ramp.magFilter=G.LinearFilter;ramp.needsUpdate=true;
  const RIM='{float rd=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);outgoingLight+=diffuseColor.rgb*vec3(1.,.95,.86)*smoothstep(.62,.82,rd)*.26*clamp(normal.y*.5+.6,0.,1.);}\n#include <output_fragment>';
  const fix=(m,col)=>{m.onBeforeCompile=s=>{if(col)s.vertexShader=s.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb=pow(vColor.rgb,vec3(2.2));');s.fragmentShader=s.fragmentShader.replace('#include <output_fragment>',RIM)};m.customProgramCacheKey=()=>'toon'+!!col;return m};
  const mat=fix(new G.MeshToonMaterial({vertexColors:true,gradientMap:ramp}),1);
  const line=new G.MeshBasicMaterial({color:'#2f3358',side:G.BackSide});line.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 sn;').replace('#include <begin_vertex>','vec3 transformed=position+sn*.011;').replace('#include <project_vertex>','vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);float sc=length(modelViewMatrix[0].xyz);mvPosition.xyz*=1.+.05*sc/length(mvPosition.xyz);gl_Position=projectionMatrix*mvPosition;')};
  const dim=m=>{const c=fix(m.clone(),m===mat);c.color.multiplyScalar(.6);return c};return{ramp,mat,line,fix,tx:[],dim}}
async function figures(G,K){
  const buf=await gunzip(b64($('figbin').textContent)),n=new DataView(buf).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),o0=4+n,S=8/32767,out={};
  const F=(o,c)=>{const a=new Int16Array(buf,o0+o,c),r=new Float32Array(c);for(let i=0;i<c;i++)r[i]=a[i]*S;return new G.BufferAttribute(r,3)};
  for(const [k,e] of Object.entries(H)){const g=new G.BufferGeometry();g.setAttribute('position',F(e.pos,e.v*3));g.setAttribute('normal',new G.BufferAttribute(new Int8Array(buf,o0+e.nor,e.v*3),3,true));g.setAttribute('sn',new G.BufferAttribute(new Int8Array(buf,o0+e.sn,e.v*3),3,true));g.setAttribute('color',new G.BufferAttribute(new Uint8Array(buf,o0+e.col,e.v*3),3,true));g.setIndex(new G.BufferAttribute(e.w?new Uint32Array(buf,o0+e.idx,e.i):new Uint16Array(buf,o0+e.idx,e.i),1));
    const ln=new G.Mesh(g,K.line);ln.userData.line=1;const keep=[ln];
    await Promise.all(e.tex.map(async t=>{const q=new G.BufferGeometry();q.setAttribute('position',F(t.pos,t.n*3));q.setAttribute('normal',new G.BufferAttribute(new Int8Array(buf,o0+t.nor,t.n*3),3,true));q.setAttribute('uv',new G.BufferAttribute(new Float32Array(buf,o0+t.uv,t.n*2),2));const im=new Image();im.src=t.src;try{await im.decode()}catch{return}const x=new G.Texture(im);x.encoding=G.sRGBEncoding;x.wrapS=x.wrapT=G.RepeatWrapping;x.anisotropy=4;x.needsUpdate=true;
      const m=new G.Mesh(q,K.fix(new G.MeshToonMaterial({map:x,color:t.col,gradientMap:K.ramp,transparent:t.al,alphaTest:t.al?.05:0,polygonOffset:t.al,polygonOffsetFactor:-2})));m.castShadow=m.receiveShadow=!t.al;m.userData.tx=K.tx.push(m.material);keep.push(m)}));
    out[k]={geo:g,keep}}
  out.K=K;return out}
