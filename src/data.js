const SEM=['大一上','大一下','大二上','大二下','大三上','大三下','大四上','大四下'];
const ST=[
 {n:'志工',c:'#ff7a66',rule:'志工服務累計 200 小時'},
 {n:'學術',c:'#5b8cff',rule:'系排第一名，或得到國科會大專生研究創作獎'},
 {n:'課外活動',c:'#ffc83d',rule:'一級幹部 5 次，或校際競賽前三名 3 次，或全國學生競賽前五名 1 次'},
 {n:'國際交流',c:'#2fd0a8',rule:'國際活動、文化訪問、觀摩或培訓共 5 次'},
 {n:'體育',c:'#ff9ed2',rule:'系級或校際比賽前三名 3 次，或全國賽前五名 1 次'}];
const TY={course:['課程','樹'],club:['社團','帳篷'],work:['工作','小屋'],contest:['競賽','旗子'],talk:['講座','燈籠'],award:['獎學金','星星'],lang:['檢定','路標'],intl:['國際','熱氣球'],vol:['公共參與','花圃']};

/* ---------- 示範資料：和匯出檔相同的格式，全部虛構 ---------- */
const mk=(ay,sm,list)=>list.split(',').map(x=>{const [courseName,credit,k]=x.split(':');return{remark:k=='群'?'通識':'',courseName,credit,semester:String(sm),academicYear:String(ay),requiredOrElectiveCourse:k||'必',score:''}});
const SAMPLE=[{'課業學習':{totalCredits:'86',totalAverageScore:{averageScore:'87.20'},coursePlan:{graduationCredit:'128.0',coursePlanTimestamp:'20261211',groupRemark:'[群A缺1門]',liberalTotal:'[通識尚缺5學分]',liberalEnglish:'[外文通欠3學分]',requiredRemark:'[缺資料庫管理3][缺專題研討2]'},abroadGradeRecordList:[],
 enrollmentHistoryList:[{academicYearSemester:'115-1'}],gradeRecordList:[{GradeRecords:[...mk(113,1,'程式設計一:2,計算機概論:2,經濟學:3,統計學（一）:3,網球初級:1,電影與社會:3:群'),...mk(113,2,'程式設計二:2,管理學:3,統計學（二）:3,會計學:3,台灣文學:3:群,瑜珈初級:1'),...mk(114,1,'資料結構:3,資訊管理:3,系統分析與設計:3,生命科學:3:群,生成式 AI 實務:3:選'),...mk(114,2,'管理科學:3,財務管理:3,數位行銷:3:選,資料視覺化:3:選,田徑入門:1'),...mk(115,1,'企業資料通訊:3,商事法:2,資訊系統專案:3,機器學習:3:選')]}]}},
 {'榮譽紀錄':{scholarshipRecordList:[{nameOfScholarship:'學業進步獎學金',year:'2025',month:'9'},{nameOfScholarship:'大專生研究補助經費',year:'2026',month:'8'}],contestAndHonorList:[{name:'系際盃游泳賽',onOffCampusType:'on',prize:'第三名',awardingDate:'2025/12/06'},{name:'全國商業個案競賽',prize:'亞軍',awardingDate:'2026/05/16'},{name:'校園黑客松',prize:'佳作',awardingDate:'2026/10/18'}],awardRecordList:[]}},
 {'職涯發展':{languageList:[{testName:'TOEIC多益測驗',scoresOrGrade:'860',obtainingDate:'2025/03/16'}],workAndInternshipExperienceList:[{workingUnit:'圖書館',startDate:'2025/10',totalHours:'32',jobCategory:'兼職（含工讀）',jobDescription:''},{workingUnit:'系辦公室',startDate:'2026/03',totalHours:'40',jobCategory:'兼職（含工讀）',jobDescription:''},{workingUnit:'新創公司',startDate:'2026/09',totalHours:'120',jobCategory:'實習（國內外）',jobDescription:'整理使用者訪談並製作每週數據報表'}],skillsAndExpertiseList:[]}},
 {'多元學習與發展':{specialtyTrainingList:[{activityName:'偏鄉課輔志工',hours:'24',startingDate:'2024/11/02'},{activityName:'圖書館志工',hours:'24',startingDate:'2025/04/12'},{activityName:'USR 木柵社區工作坊',hours:'6',startingDate:'2026/04/18'},{activityName:'職涯探索講座',hours:'2',startingDate:'2025/03/20'},{activityName:'生成式 AI 工作坊',hours:'3',startingDate:'2026/10/07'},{activityName:'新創投資人對談',hours:'2',startingDate:'2025/11/11'}],internationalActivityList:[{activityName:'國際週接待',startDate:'2025/04/21',country:'臺灣'},{activityName:'海外參訪團',startDate:'2026/07/10',country:'日本'}],clubActivitiesList:[{nameOfStudentClub:'桌上遊戲社',position:'',academicYear:'113',semester:'1'},{nameOfStudentClub:'桌遊社',position:'公關長',academicYear:'113',semester:'2'},{nameOfStudentClub:'桌遊社',position:'社長',academicYear:'114',semester:'1'},{nameOfStudentClub:'系學會',position:'副會長',academicYear:'114',semester:'2'},{nameOfStudentClub:'系學會',position:'',academicYear:'115',semester:'1'}]}}];

/* ---------- 讀檔：只拿需要的欄位，個人資料、獎懲、操行、預警完全不讀 ---------- */
let raw,own=false,base=113,now=4,items=[],prog=[],T=0,form=null,dir=0,avg=false;
const blank=()=>({desc:{},pos:{},alias:{},apart:[],vol:[],none:{},want:{},goal:-1,skill:[]});let ed=blank();
/* 公共參與的四種。只看名稱，不需要新欄位；講座和住宿學習不算 */
const PUB=['志工服務','國際志工','USR 與社會創新','公共事務'],pub=(n,c='')=>/(國際|海外).{0,4}志工|志工.{0,3}(國際|海外)/.test(n)?1:/志工/.test(n)?0:/演講|講座|住宿/.test(c+n)?-1:/USR|社會責任|社會創新|社會實踐|地方創生/i.test(n)?2:/服務學習|公共事務|參與式預算|公民參與|公益/.test(n)?3:-1;
function read(j){
  const o=Object.assign({},...(Array.isArray(j)?j:[j])),L=o['課業學習'],H=o['榮譽紀錄']||{},C=o['職涯發展']||{},D=o['多元學習與發展']||{};
  if(!L)throw Error('不是全人系統的匯出檔');
  const a=x=>Array.isArray(x)?x:[],p=L.coursePlan||{};
  return{credit:+L.totalCredits||0,avg:L.totalAverageScore?.averageScore||'',plan:{need:+p.graduationCredit||128,at:p.coursePlanTimestamp||'',txt:Object.entries(p).filter(([k,v])=>typeof v=='string'&&v.includes('[')).map(([k,v])=>[k,v])},
   course:a(L.gradeRecordList).flatMap(y=>a(y.GradeRecords)).filter(c=>c.score!='停修').map(c=>({n:nf(c.courseName),cr:+c.credit||1,k:c.requiredOrElectiveCourse,ge:/通/.test(c.remark||''),ay:+c.academicYear,s:+c.semester})),
   terms:a(L.enrollmentHistoryList).map(e=>e.academicYearSemester.split('-').map(Number)),abroad:a(L.abroadGradeRecordList).length,
   award:[...a(H.scholarshipRecordList).map(x=>({n:nf(x.nameOfScholarship),d:x.year+'/'+x.month})),...a(H.awardRecordList).map(x=>({n:nf(x.deed||x.name||x.awardDeed||'得獎紀錄'),d:x.awardingDate||''}))],
   contest:a(H.contestAndHonorList).map(x=>({n:nf(x.name),p:nf(x.prize),d:x.awardingDate||'',in:x.onOffCampusType=='on'})),
   lang:a(C.languageList).map(x=>({n:nf(x.testName),p:nf(x.scoresOrGrade),d:x.obtainingDate||''})),
   work:a(C.workAndInternshipExperienceList).map(x=>({n:nf(x.workingUnit),d:x.startDate||'',h:+x.totalHours||0,k:nf(x.jobCategory),t:nf(x.jobDescription)})),
   talk:a(D.specialtyTrainingList).map(x=>({n:nf(x.activityName),h:+x.hours||0,d:x.startingDate||'',c:nf(x.categoryName)})),skill:a(C.skillsAndExpertiseList).length,
   intl:a(D.internationalActivityList).map(x=>({n:nf(x.activityName),p:nf(x.country),d:x.startDate||''})),
   club:a(D.clubActivitiesList).map(x=>({n:nf(x.nameOfStudentClub),p:nf(x.position),ay:+x.academicYear,s:+x.semester}))};
}
const ix=(ay,s)=>Math.max(0,Math.min(7,(ay-base)*2+s-1));
const dx=d=>{const [y,m]=String(d).split('/').map(Number);if(!y)return now;const ay=y-1911-(m<8?1:0);return ix(ay,m>=8||m==1?1:2)};
const TOP3=/冠軍|亞軍|季軍|第[一二三1-3]名|[金銀銅]牌|首獎|特優/,SPORT=/全大運|運動會|泳|籃球|排球|網球|羽球|桌球|足球|棒球|壘球|田徑|接力|跆拳|柔道|劍道|划船|馬拉松/,LEAD=/社長|會長|隊長|部長|總召|團長|執行長|長$/;
function build(){
  const m=new Map(),put=x=>{x.id=x.ty+'|'+x.sem+'|'+x.n;const o=m.get(x.id);if(o){o.h=(o.h||0)+(x.h||0);o.p=o.p||x.p;o.t=o.t||x.t;o.c=(o.c||1)+1}else m.set(x.id,x)};
  raw.course.forEach(c=>put({ty:'course',sem:ix(c.ay,c.s),n:c.n,p:c.cr+' 學分',cr:c.cr,k:c.k,ge:c.ge}));
  raw.club.forEach(c=>put({ty:'club',sem:ix(c.ay,c.s),n:ed.alias[c.n]||c.n,p:c.p}));
  raw.work.forEach(w=>put({ty:'work',sem:dx(w.d),n:w.n,h:w.h,k:w.k,t:w.t}));
  raw.contest.forEach(c=>put({ty:'contest',sem:dx(c.d),n:c.n,p:c.p,in:c.in}));
  raw.talk.forEach(c=>{const kk=pub(c.n,c.c);put({ty:kk<0?'talk':'vol',sem:dx(c.d),n:c.n,h:c.h,kk})});
  raw.award.forEach(c=>put({ty:'award',sem:dx(c.d),n:c.n}));
  raw.lang.forEach(c=>put({ty:'lang',sem:dx(c.d),n:c.n,p:c.p}));
  raw.intl.forEach(c=>put({ty:'intl',sem:dx(c.d),n:c.n,p:c.p}));
  ed.vol.forEach(v=>put({ty:'vol',sem:now,n:v.n,h:v.h,kk:v.kk||0}));
  items=[...m.values()];
  items.forEach(x=>{if(x.ty=='work')x.t=ed.desc[x.id]||x.t;if(x.ty=='club')x.p=ed.pos[x.id]||x.p;x.lit=x.ty=='work'?!!x.t:x.ty=='club'?!!x.p:true});
}
function strands(t){
  const a=items.filter(x=>x.sem<=t),n=f=>a.filter(f).length,vol=a.filter(x=>x.ty=='vol'&&x.kk<2).reduce((s,x)=>s+(x.h||0),0);
  const win=x=>x.ty=='contest'&&TOP3.test(x.p),sp=x=>SPORT.test(x.n+x.p),lead=n(x=>x.ty=='club'&&LEAD.test(x.p)),w=n(x=>win(x)&&!sp(x)&&!x.in),s=n(x=>win(x)&&sp(x)),it=n(x=>x.ty=='intl')+raw.abroad;
  const re=a.some(x=>/研究創作獎/.test(x.n))?5:a.some(x=>x.ty=='award'&&/大專.*研究/.test(x.n))?3:0;
  /* 比例、說明、[還差, 單位, 現在, 門檻] */
  return[[vol/200,`${vol}／200 小時`,[200-vol,'小時',vol,200]],[re/5,re?`研究路線 ${re}／5 步`:'還沒開始',[5-re,'步',re,5]],w/3>lead/5?[w/3,`競賽前三名 ${w}／3 次`,[3-w,'次前三名',w,3]]:[lead/5,`幹部 ${lead}／5 次`,[5-lead,'次幹部',lead,5]],[it/5,`${it}／5 次`,[5-it,'次活動',it,5]],[s/3,`前三名 ${s}／3 次`,[3-s,'次前三名',s,3]]].map(x=>[Math.min(1,x[0]),x[1],x[2]]);
}
