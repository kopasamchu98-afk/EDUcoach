// midwife.txt থেকে প্রশ্ন ও উত্তর পড়ে (ব্যাখ্যা বাদ)
const MIDN=["স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়ের নার্সিং ও মিডওয়াইফারি অধিদপ্তরের মিডওয়াইফ নিয়োগ পরীক্ষা-২০২৪","বিপিএসসি'র অধীনে মিডওয়াইফ নিয়োগ ২০২১","মিডওয়াইফ নিয়োগ-২০১৭","বিপিএসসি'র অধীনে মিডওয়াইফ নিয়োগ ২০১৭"];
// বইয়ের স্পষ্ট ভুল উত্তরের সংশোধন: "পরীক্ষা-প্রশ্ন":সঠিক অপশন (-1 = বাদ)
const MIDFIX={"0-10":0,"1-34":1,"1-81":-1,"2-28":1,"2-41":1,"2-47":2,"2-90":2,"3-6":1,"3-81":3};
let MID=[];
function parseMid(txt){
 const num=s=>+s.replace(/[০-৯]/g,d=>"০১২৩৪৫৬৭৮৯".indexOf(d)),out=[[],[],[],[]];let e=-1,q,last,ex;
 for(let line of txt.replace(/[\u200b\ufeff]/g,"").split(/\r?\n/)){
  line=line.trim();let m;if(!line)continue;
  if(line.includes("(তারিখ:")){e++;q=last=null;ex=false}
  else if(m=line.match(/^([0-9০-৯]+)\.\s*(.*?)\s*\(([^()]*নিয়োগ[^()]*)\)\s*$/)){q={t:m[2],src:m[3],o:[],n:num(m[1])};last=null;ex=false}
  else if(q&&(m=line.match(/^([কখগঘ])\)\s*(.*)$/)))q.o["কখগঘ".indexOf(m[1])]=m[2];
  else if(q&&e>=0&&e<4&&line.startsWith("উত্তর:")){
   const v=line.slice(6).trim(),k=e+"-"+q.n;let a=/^[কখগঘ]\)/.test(v)?"কখগঘ".indexOf(v[0]):q.o.findIndex(o=>o&&o.includes(v));
   const fixed=k in MIDFIX;if(fixed)a=MIDFIX[k];
   if(k==="1-26")q.o[0]="১৫৩ টি";if(k==="3-81")q.o[3]="or";
   if(a>=0&&q.o.filter(Boolean).length===4){last=[q.t,q.o,a,q.src,"",1];out[e].push(last);if(fixed)last=null}q=null}
  else if(last&&(m=line.match(/^ব্যাখ্?যা?\s*[:\-]\s*(.*)$/))){last[4]=m[1];ex=true}
  else if(last&&ex&&!line.startsWith("(দ্রষ্টব্য"))last[4]+="\n"+line;
 }
 return out;
}
// প্রস্তুতি: প্রশ্ন (পরীক্ষা), উত্তর, ব্যাখ্যা
function midRead(title,qs){
 frame(title,home);
 qs.forEach(([t,o,a,src,ex],i)=>{const d=el("div","","card");el("b",(i+1)+". "+t+(src?" ("+src+")":""),"",null,d);
  el("p",T("উত্তর: ","Answer: ")+KEY[a]+o[a],"ans",null,d);if(ex)el("p",T("ব্যাখ্যা: ","Explanation: ")+ex,"",null,d).style.whiteSpace="pre-line"});
}
{const oa=act;act=function(kind,c,title,qs){kind==="study"&&qs[0]&&qs.every(q=>q[5])?go(midRead,title,qs):oa(kind,c,title,qs)}}
function midBank(){
 frame(T("মিডওয়াইফ নিয়োগ প্রশ্ন","Midwife Recruitment Questions"),qbank);
 MID.forEach((qs,i)=>qs.length&&el("button","📁 "+MIDN[i]+" ("+qs.length+")","",()=>go(midRead,MIDN[i],qs)));
}
{const ob=qbank;qbank=function(){ob();if(MID.length)el("button","📁 "+T("মিডওয়াইফ নিয়োগ প্রশ্ন","Midwife Recruitment Questions"),"primary",()=>go(midBank))}}
function midExams(c){
 frame(T("মিডওয়াইফ নিয়োগ পরীক্ষা","Midwife recruitment exams"),home);
 MID.forEach((qs,i)=>{if(!qs.length)return;const min=Math.round(qs.length*.6);
  el("button","📝 "+MIDN[i]+" ("+qs.length+T(" প্রশ্ন, "," Q, ")+min+T(" মিনিট"," min")+")","",()=>{
   exam={title:MIDN[i],qs,ans:[],end:Date.now()+min*60000,neg:EXAM[c[0]].neg};clearInterval(timer);timer=setInterval(tick,1000);go(paper)})});
}
{const om=modes;modes=function(c,kind){om(c,kind);if(c[0]==="nurse"&&kind==="exam"&&MID.length)el("button","📁 "+T("মিডওয়াইফ নিয়োগ পরীক্ষা","Midwife recruitment exams"),"primary",()=>go(midExams,c))}}
fetch("midwife.txt",{cache:"no-store"}).then(r=>r.ok?r.text():"").then(txt=>{
 const sets=parseMid(txt);if(!sets.some(s=>s.length))return;MID=sets;
 const main=NURSE.find(t=>t[1]==="Nursing Professional");
 if(main){main.parts=main.parts||[];sets.forEach((qs,i)=>{const n="প্রফেশনাল "+"২৩৪৫"[i];let p=main.parts.find(p=>p[0]===n);
   if(!p){p=[n,[]];main.parts.push(p)}p[1]=p[1].concat(qs);main[2].push(...qs)})}
 const t=["মিডওয়াইফ নিয়োগ প্রশ্ন","Midwife Recruitment Questions",sets.flat()];t.parts=sets.map((s,i)=>[MIDN[i],s]);BCS.push(t);
 if(stack.length<=1)render();
}).catch(()=>{});
