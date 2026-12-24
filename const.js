// constitution.txt থেকে প্রশ্ন পড়ে বিসিএস ও নার্সিং-এ যোগ করে
function parseQA(txt){
 const bn=s=>+s.replace(/[০-৯]/g,d=>"০১২৩৪৫৬৭৮৯".indexOf(d));
 const parts=[];let part,q;
 for(let line of txt.replace(/[\u200b\ufeff]/g,"").split(/\r?\n/)){
  line=line.trim();let m;
  if(line.startsWith("পর্ব ")){part=[line,[]];parts.push(part)}
  else if(m=line.match(/^([0-9০-৯]+)\.\s*(.+)$/)){
   const s=m[2].match(/^(.*?)\s*\[([^\]]*)\]\s*$/);q=[s?s[1]:m[2],[],-1,s?s[2]:"",""];q.no=bn(m[1]);
   if(!part){part=["প্রশ্ন",[]];parts.push(part)}}
  else if(q&&line.startsWith("ক)"))q[1]=line.split(/(?:^|\s+)[কখগঘ]\)\s*/).filter(Boolean);
  else if(q&&line.startsWith("উত্তর:")){q[2]="কখগঘ".indexOf(line.slice(6).trim()[0]);if(q[1].length===4&&q[2]>=0)part[1].push(q)}
  else if(q&&line.startsWith("ব্যাখ্যা:"))q[4]=line.slice(9).trim();
 }
 return parts.filter(p=>p[1].length);
}
(()=>{
 const prof=NURSE.filter(t=>/^Nursing Professional \d/.test(t[1]));
 const main=NURSE.find(t=>t[1]==="Nursing Professional");
 if(main){main.parts=[];if(main[2].length)main.parts.push(["সাধারণ",main[2].slice()]);
  prof.forEach((t,i)=>{main.parts.push(["প্রফেশনাল "+"১২৩৪৫৬৭৮৯"[i],t[2]]);main[2].push(...t[2]);NURSE.splice(NURSE.indexOf(t),1)})}
 fetch("constitution.txt",{cache:"no-store"}).then(r=>r.ok?r.text():"").then(txt=>{
  const parts=parseQA(txt);if(!parts.length)return;
  [[BCS,"Bangladesh Affairs"],[NURSE,"General Knowledge"]].forEach(([S,name])=>{
   const t=S.find(t=>t[1]===name);if(!t)return;
   const old=t[2].slice();t.parts=parts.slice();if(old.length)t.parts.push(["অন্যান্য প্রশ্ন",old]);
   parts.forEach(p=>t[2].push(...p[1]))});
  if(stack.length<=1)render();
 }).catch(()=>{});
})();
function folders(c,kind,t){
 frame(T(t[0],t[1]),home);const E=EXAM[c[0]];
 t.parts.forEach(([name,qs],i)=>{
  if(kind!=="exam")return el("button","📁 "+name+" ("+qs.length+")","",()=>qs.length&&act(kind,c,name,qs));
  const min=Math.max(1,Math.round(qs.length*.6));
  el("button",T("পরীক্ষা ","Exam ")+(i+1)+" · "+name+" ("+qs.length+T(" প্রশ্ন, "," Q, ")+min+T(" মিনিট"," min")+")","",()=>{
   if(!qs.length)return;exam={title:T("পরীক্ষা ","Exam ")+(i+1),qs,ans:[],end:Date.now()+min*60000,neg:E.neg};
   clearInterval(timer);timer=setInterval(tick,1000);go(paper)})});
}
