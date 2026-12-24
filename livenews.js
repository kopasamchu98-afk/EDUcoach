(()=>{
const css=document.createElement("style");css.textContent=`
.ln{margin:14px 0;text-align:left}
.lnh{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:13px;margin-bottom:4px}.lnh i{font-style:normal;margin-right:4px}.lnh button{border:0;box-shadow:none;background:none;color:#1457d9;font-weight:700;width:auto;margin:0}
.lnl{display:flex;gap:14px;overflow-x:auto;scroll-behavior:smooth;scrollbar-width:none;padding:6px 6px 16px}
.lnc{position:relative;flex:0 0 40%;aspect-ratio:1;border-radius:22px;overflow:hidden;background:#fff8cc;color:#122044;box-shadow:0 6px 14px #0003;cursor:pointer}
.lnc img{width:100%;height:100%;object-fit:cover}
.lnc div{position:absolute;left:0;right:0;bottom:0;padding:18px 8px 8px;font-size:12px;line-height:1.3;max-height:65%;overflow:hidden;color:#fff;background:linear-gradient(transparent,#000d)}
.lnm.feed{scroll-snap-type:y mandatory;padding:0}.lns{min-height:100%;box-sizing:border-box;padding:16px;scroll-snap-align:start;scroll-snap-stop:always;transition:opacity .4s,transform .4s}.lns.hid{opacity:0;transform:translateY(60px)}
.lnm{position:fixed;inset:0;z-index:999;background:#fff;color:#122044;overflow:auto;padding:16px}.lnm img{max-width:100%;border-radius:10px}
.lnr{display:flex;gap:10px;margin:12px 0;cursor:pointer}.lnr img{width:90px;height:60px;object-fit:cover;border-radius:8px}.lnr small{display:block;color:#666}`;document.head.appendChild(css);
const add=(p,t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;p.appendChild(e);return e};
const URL_="https://raw.githubusercontent.com/kopasamchu98-afk/EDUcoach/main/news.json";
window.getNews=async()=>{try{return await (await fetch(URL_+"?t="+Date.now(),{cache:"no-store"})).json().then(a=>a.filter(n=>(n.lang||"bn")===T("bn","en")&&(n.summary||"").trim().split(/\s+/).length>=100))}catch(e){return []}};
const open_=[];
addEventListener("popstate",e=>{const m=open_.pop();if(m){m.remove();e.stopImmediatePropagation()}},true);
const modal=()=>{const m=add(document.body,"div","","lnm");open_.push(m);history.pushState(null,"");return m};
let feed=[];
window.openNews=n=>{const m=modal(),k=feed.findIndex(x=>x.link===n.link);
 m.classList.add("feed");const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("hid",!e.isIntersecting)),{root:m,threshold:.15});
 (k<0?[n]:[...feed.slice(k),...feed.slice(0,k)]).slice(0,30).forEach(n=>{const c=add(m,"div");c.className="lns";
 add(c,"h3",n.title);if(n.image){const g=add(c,"img");g.loading="lazy";g.src=n.image}
 add(c,"p",n.summary);const p=add(c,"p");p.style.textAlign="right";const a=add(p,"a",T("বিস্তারিত","Read more"));a.href=n.link;a.target="_blank";io.observe(c)})};
const rows=(p,list)=>list.forEach(n=>{const r=add(p,"div","","lnr");if(n.image)add(r,"img").src=n.image;const t=add(r,"div",n.title);add(t,"small",new Date(n.date).toLocaleString(T("bn-BD","en-GB")));r.onclick=()=>openNews(n)});
let t1,t2;
window.liveNews=parent=>{clearInterval(t1);clearInterval(t2);const box=add(parent,"div","","ln"),h=add(box,"div","","lnh"),left=add(h,"span",T("লাইভ নিউজ","Live News"));
 left.prepend(Object.assign(document.createElement("i"),{textContent:"🔴"}));
 let all=[];add(h,"button",T("সব","All")).onclick=()=>{const m=modal();add(m,"h3",T("সকল লাইভ নিউজ","All live news"));rows(m,all)};
 const l=add(box,"div","","lnl");let seen="";
 const load=async()=>{const got=await getNews();if(!box.isConnected)return;all=got;feed=got;
  const top=all.filter(n=>Date.now()-Date.parse(n.date)<864e5).slice(0,10),key=top.map(n=>n.link).join();
  if(key===seen&&l.childElementCount)return;seen=key;l.textContent="";
  if(!top.length)return add(l,"p",T("গত ২৪ ঘণ্টার খবর এখনো আসেনি।","No news from the last 24 hours yet."));
  top.forEach(n=>{const c=add(l,"div","","lnc");if(n.image)add(c,"img").src=n.image;add(c,"div",n.title);c.onclick=()=>openNews(n)})};
 document.onvisibilitychange=()=>{if(!document.hidden&&box.isConnected)load()};
 load();t2=setInterval(()=>box.isConnected?load():clearInterval(t2),3e5);
 t1=setInterval(()=>{if(!box.isConnected)return clearInterval(t1);const c=l.firstElementChild;if(!c)return;
  l.scrollLeft=l.scrollLeft+l.clientWidth>=l.scrollWidth-5?0:l.scrollLeft+c.offsetWidth+8},2000)};
})();
