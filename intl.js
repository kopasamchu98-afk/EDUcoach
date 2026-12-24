// intl.json থেকে আন্তর্জাতিক প্রশ্ন বিসিএস, পিএসসি ও নার্সিং-এ যোগ করে
(()=>{
 const name=["আন্তর্জাতিক বিষয়াবলি","International Affairs"];
 if(!NURSE.some(t=>t[1]===name[1]))NURSE.push([...name,[]]);
 fetch("intl.json",{cache:"no-store"}).then(r=>r.ok?r.json():[]).then(secs=>{
  if(!secs.length)return;
  const parts=[];secs.forEach(([s,qs])=>{for(let i=0;i<qs.length;i+=50)parts.push([s+(qs.length>50?" "+(i/50+1).toLocaleString("bn-BD"):""),qs.slice(i,i+50)])});
  [BCS,NURSE].forEach(S=>{const t=S.find(t=>t[1].includes("International"));if(!t)return;
   t.parts=parts.slice();if(t[2].length)t.parts.push(["অন্যান্য প্রশ্ন",t[2].slice()]);
   parts.forEach(p=>t[2].push(...p[1]))});
  if(stack.length<=1)render();
 }).catch(()=>{});
})();
