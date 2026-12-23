(()=>{
const css=document.createElement("style");css.textContent=`
.ln{margin:8px 0 14px;padding:10px;border-radius:14px;background:#fff;color:#122044;box-shadow:0 10px 28px #0004;animation:lnf 3s ease-in-out infinite;overflow:hidden}
.lnh{font-weight:700;font-size:13px;text-align:left;margin-bottom:6px}.lnh i{font-style:normal;background:#d00;color:#fff;border-radius:6px;padding:1px 6px;font-size:11px;margin-right:6px}
.lnl{height:216px;overflow-y:auto;overflow-x:hidden}
.lnr{display:flex;gap:8px;align-items:center;height:64px;margin-bottom:8px;cursor:pointer;transition:transform .6s,opacity .6s}
.lnr img{width:86px;height:60px;object-fit:cover;border-radius:8px}.lnr.out{transform:translateX(-120%);opacity:0}
.lnm{position:fixed;inset:0;z-index:999;background:#fff;color:#122044;overflow:auto;padding:16px}.lnm img{width:100%;border-radius:10px}
@keyframes lnf{50%{transform:translateY(-4px)}}`;document.head.appendChild(css);
const add=(p,t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;p.appendChild(e);return e};
function open(n){const m=add(document.body,"div","","lnm");add(m,"button","← ফিরুন").onclick=()=>m.remove();add(m,"h3",n.title);
 if(n.image)add(m,"img").src=n.image;add(m,"p",n.text);const a=add(add(m,"p"),"a","পুরো খবর পড়ুন (BBC বাংলা)");a.href=n.link;a.target="_blank";
 add(m,"h4","প্রশ্ন");(n.q||[]).forEach(([q,ans])=>{const d=add(m,"details");add(d,"summary",q);add(d,"p",ans)});if(!(n.q||[]).length)add(m,"p","এই খবরের প্রশ্ন এখনো যোগ হয়নি।");
 add(m,"h4","সারসংক্ষেপ");add(m,"p",n.summary||n.text)}
let timer;
window.liveNews=async parent=>{clearInterval(timer);const box=add(parent,"div","","ln");const h=add(box,"div","","lnh");add(h,"i","● LIVE");add(h,"span","লাইভ নিউজ");const l=add(box,"div","","lnl");
 let items=[];try{items=(await (await fetch("https://raw.githubusercontent.com/kopasamchu98-afk/EDUcoach/main/news.json",{cache:"no-store"})).json()).slice(0,10)}catch(e){}
 items=items.filter(n=>Date.now()-Date.parse(n.date)<864e5);
 if(!items.length)return add(l,"p","গত ২৪ ঘণ্টার খবর এখনো আসেনি।");
 const rows=items.map(n=>{const r=add(l,"div","","lnr");if(n.image)add(r,"img").src=n.image;add(r,"span",n.title);r.onclick=()=>open(n);return r});
 let i=0;timer=setInterval(()=>{if(!box.isConnected)return clearInterval(timer);
  if(i<rows.length){const r=rows[i++];r.classList.add("out");setTimeout(()=>r.style.display="none",600)}
  else{i=0;rows.forEach(r=>r.style.display="");l.scrollTop=0;setTimeout(()=>rows.forEach(r=>r.classList.remove("out")),50)}},2000)};
})();
