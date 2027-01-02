/* ---------- 新手導覽：穿山甲帶路，一次亮一個地方 ---------- */
/* act 有寫的步驟要自己動手才會往下走，其他按「下一步」 */
const TOUR=[
 {at:'#scene',in:1,h:'這座山是你的大學',p:'修過的課、參加的社團、打過的工，都會變成山上的一樣東西',do:'按紅色播放鍵，看山怎麼長出來',act:'#play'},
 {at:'#diag .two section',h:'先看這裡，還差多少',p:'紅色數字是你的下一步。旁邊的按鈕會直接帶你去做'},
 {at:'#one',h:'做到了，就能開箱',p:'每個箱子裡有一個政大公仔，打開會收進展示櫃，也會站上山',do:'按「開箱」打開第一個',act:'#one [data-f]',skip:()=>!cnt(0,1),alt:'現在沒有箱子，這裡會放你今天最值得做的一件事'},
 {at:'#wd',h:'這個角色是你',p:'徽章進化就會多一件衣服。有鎖的也能先試穿',do:'換一件看看',act:'#its [data-i]'},
 {at:'#rd',h:'六項能力，六枚徽章',p:'圖形越大越均衡。點任何一枚，會列出是哪些紀錄算進來的'},
 {at:'#rib li',h:'最後的目標，是一條彩帶',p:'畢業前達到一類就能申請。選一條當目標，每學期要做多少會幫你算好'},
 {at:'#swap li',h:'徽章還能換獎品',p:'每升一階多一顆星。接著的挑戰賽會把六枚徽章變成你的牌組'}];
const tr={i:-1,el:null};
const tourOn=()=>tr.i>=0,tEl=()=>tr.i<0?null:document.querySelector(TOUR[tr.i].at),tAct=()=>{const s=TOUR[tr.i];return s?.act&&!s.skip?.()?s.act:null};
/* 導覽中只有亮起來的地方可以按 */
const tourOk=e=>!tourOn()||!!e.closest('#tb2,dialog')||!!(tAct()&&e.closest(tAct()));
const seenTour=v=>{try{if(v)localStorage.setItem('mt-tour','1');return localStorage.getItem('mt-tour')=='1'}catch{return false}};
const guide=()=>pic.pangolin?`<img src="${pic.pangolin}" alt="">`:'';
function hello(){
  seenTour(1);  const D=$('dlg');document.querySelectorAll('dialog[open]').forEach(d=>d.close());D.className='hi';
  D.innerHTML=`<div class="hg">${guide()}</div><h2>歡迎來到你的全人山</h2><p class="sub">把大學四年的紀錄，變成一座看得見的山</p><ul class="h3">
  <li>${pic.siwei?`<img src="${pic.siwei}" alt="">`:''}<b>每筆紀錄</b><span>山上的公仔</span></li><li>${badge(0,2)}<b>六項能力</b><span>會進化的徽章</span></li><li><div class="sash" style="--k:${ST[0].c};--w:70%"><i></i></div><b>一個目標</b><span>畢業榮譽彩帶</span></li></ul>
  <div class="btns"><button class="pill hot" data-tour="0">帶我走一圈</button><button class="pill" data-tour="x">我自己逛</button></div>`;up(D)}
function step(i){
  if(i>=TOUR.length)return bye();tr.i=i;const s=TOUR[i],a=tAct(),B=$('tb2');document.body.classList.add('touring');$('spot').hidden=B.hidden=false;
  B.innerHTML=`<div class="tg">${guide()}</div><div><h2>${s.h}</h2><p>${s.skip?.()?s.alt:s.p}</p>${a?`<p class="td">${s.do}</p>`:''}<div class="tf"><span class="tp" role="img" aria-label="第 ${i+1} 步，共 ${TOUR.length} 步">${TOUR.map((_,j)=>`<i class="${j<i?'on':j==i?'on now':''}"></i>`).join('')}</span><button class="lnk" data-tour="x">${a?'不看了':'不看了'}</button>${a?`<button class="pill" data-tour="${i+1}">先跳過</button>`:`<button class="pill hot" data-tour="${i+1}">${i==TOUR.length-1?'完成':'下一步'}</button>`}</div></div>`;
  const e=tEl();if(!e)return step(i+1);const r=e.getBoundingClientRect(),bar=$('bar').offsetHeight,H=innerHeight-navH(),free=H-bar-r.height-B.offsetHeight-34;
  B.classList.remove('wt');scrollTo({top:s.in?0:Math.max(0,scrollY+r.top-bar-Math.max(14,free/2)),behavior:calm?'auto':'smooth'});tr.k=null;if(!tr.run){tr.run=true;requestAnimationFrame(follow)}
  setTimeout(()=>{if(tr.i==i&&!a)B.querySelector('.hot')?.focus({preventScroll:true})},60)}
const navH=()=>{const n=$('nav'),r=n.getBoundingClientRect();return getComputedStyle(n).position=='fixed'?r.height:$('hint').offsetHeight};
/* 亮框和對話框每一格都跟著目標走，捲動、換尺寸也不會跑掉 */
function follow(n){
  if(!tourOn()){tr.run=false;return}requestAnimationFrame(follow);const dt=Math.min(.25,(n-(tr.l||n))/1000);tr.l=n;const e=tEl(),S=$('spot'),B=$('tb2'),busy=!!document.querySelector('dialog[open]');S.style.visibility=B.style.visibility=busy?'hidden':'';if(!e||busy)return;
  const r=e.getBoundingClientRect(),g=8,bar=$('bar').offsetHeight+6,H=innerHeight-navH()-10,t={x:Math.max(4,r.left-g),y:r.top-g,w:Math.min(innerWidth-8,r.width+g*2),h:r.height+g*2},k=tr.k&&!calm?tr.k:(tr.k={...t}),f=1-Math.exp(-dt*13);for(const q in t)k[q]+=(t[q]-k[q])*(Math.abs(t[q]-k[q])<.5?1:f);
  S.style.cssText=`transform:translate(${k.x}px,${k.y}px);width:${k.w}px;height:${k.h}px;border-radius:${Math.min(36,(parseFloat(getComputedStyle(e).borderTopLeftRadius)||16)+g)}px`;
  const bw=B.offsetWidth,bh=B.offsetHeight,lo=t.y+t.h+14,hi=t.y-bh-14,ins=TOUR[tr.i].in,y=ins?r.top+(innerWidth>620?114:136):lo+bh<=H?lo:hi>=bar?hi:H-bh;B.style.transform=`translate(${Math.max(10,Math.min(innerWidth-bw-10,ins?r.left+24:t.x+t.w/2-bw/2))}px,${Math.max(bar,y)}px)`}
function endTour(){tr.i=-1;$('spot').hidden=$('tb2').hidden=true;document.body.classList.remove('touring');seenTour(1)}
function bye(){endTour();sfx('full');const D=$('dlg');D.className='hi';D.innerHTML=`<div class="hg">${guide()}</div><h2>${own?'接下來換你了':'會用了，換成你的山吧'}</h2>${own?'<p class="sub">從「今天可以做的」開始，一次做一件就好</p>':'<p class="sub">現在看到的是虛構的示範同學。放入自己的檔案，山就會變成你的</p><ol class="yr"><li><b>1</b><span>登入全人系統</span></li><li><b>2</b><span>下載「資料格式化匯出」</span></li><li><b>3</b><span>放進這一頁，只在你的裝置裡讀</span></li></ol>'}<div class="btns">${own?'<button class="pill hot" data-tour="do">開始第一件</button>':'<button class="pill hot" data-tour="file">放入我的檔案</button>'}<button class="pill" data-close>${own?'關閉':'先逛示範的山'}</button></div>`;up(D)}
document.addEventListener('click',e=>{
  if(tourOn()&&!tourOk(e.target)){e.stopPropagation();e.preventDefault();const S=$('spot');S.classList.remove('no');void S.offsetWidth;S.classList.add('no');return sfx('no')}
  const a=tAct(),i=tr.i;if(a&&e.target.closest(a)){if(TOUR[i].in)$('tb2').classList.add('wt');setTimeout(()=>{const go=()=>{if(tr.i==i)step(i+1)};const D=document.querySelector('dialog[open]');D?D.addEventListener('close',()=>setTimeout(go,500),{once:true}):setTimeout(go,i==0?Math.min(6,now+1)*900+400:1700)},60)}
},true);
document.addEventListener('click',e=>{const v=e.target.closest('[data-tour]')?.dataset.tour;if(v==null)return;
  if(v=='x'){$('dlg').open&&$('dlg').close();endTour();return say('右上角的「怎麼玩」隨時可以再看')}if(v=='hi'){if(page!='mountain')go('mountain');return hello()}
  if(v=='file'){$('dlg').close();return $('file').click()}if(v=='do'){$('dlg').close();return $('do').scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})}
  $('dlg').open&&$('dlg').close();clearInterval(pl);if(T!=now){T=now;refresh()}step(+v)});
addEventListener('keydown',e=>{if(e.key=='Escape'&&tourOn()&&!document.querySelector('dialog[open]')){endTour();say('右上角的「怎麼玩」隨時可以再看')}});
