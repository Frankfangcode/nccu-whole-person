/* ---------- 任務：全部從資料裡找出來 ---------- */
const sub=(a,b)=>{let i=0;for(const c of b)if(c==a[i])i++;return i==a.length},one=(a,b)=>a.length==b.length&&[...a].filter((c,i)=>c!=b[i]).length==1;
function quests(){
  const q=[],nm=[...new Set(items.filter(x=>x.ty=='club').map(x=>x.n))];
  items.filter(x=>x.ty=='work'&&!x.t).sort((a,b)=>b.h-a.h).forEach(x=>q.push({k:'desc',x,b:`點亮「${x.n}」的小屋`,s:`${SEM[x.sem]}做了 ${x.h} 小時，還沒寫下你做了什麼`,go:'寫一句'}));
  for(let i=0;i<nm.length;i++)for(let j=i+1;j<nm.length;j++){const [a,b]=nm[i].length<=nm[j].length?[nm[i],nm[j]]:[nm[j],nm[i]];if((one(a,b)&&a.length>2||a.length>2&&a.length<b.length&&sub(a,b))&&!ed.apart.includes(a+b))q.unshift({k:'same',a,b,b1:1,b2:b,s:`「${a}」和「${b}」合併後，營地會變完整`})}
  items.filter(x=>x.ty=='club'&&!x.p).forEach(x=>q.push({k:'pos',x,b:`點亮「${x.n}」的帳篷`,s:`${SEM[x.sem]}參加了，但沒有寫職稱或身分`,go:'補上'}));
  q.push({k:'vol',b:'種下一片公共參與的花圃',s:'志工、國際志工、USR、社會創新都算',go:'登錄'});
  q.forEach(o=>{if(o.k=='same'){o.t='這是同一個社團嗎';o.go='看看'}else o.t=o.b});
  const f=q.filter(o=>o.k=='desc'),r=q.filter(o=>o.k!='desc');return f.length?[f[0],...r.slice(0,2),...f.slice(1),...r.slice(2)]:r}

