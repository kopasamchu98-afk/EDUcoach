import json,urllib.request,xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime as pd
from datetime import datetime,timezone,timedelta
try: old={n["link"]:n for n in json.load(open("news.json",encoding="utf-8"))}
except Exception: old={}
req=urllib.request.Request("https://feeds.bbci.co.uk/bengali/rss.xml",headers={"User-Agent":"Mozilla/5.0"})
root=ET.fromstring(urllib.request.urlopen(req,timeout=30).read())
now=datetime.now(timezone.utc);out=[]
def when(i):
    s=i.findtext("pubDate") or i.findtext("{http://purl.org/dc/elements/1.1/}date")
    if not s: return None
    try: return pd(s)
    except Exception:
        try: return datetime.fromisoformat(s.replace("Z","+00:00"))
        except Exception: return None
items=list(root.iter("item"))
dated=any(when(i) for i in items)
if not items: raise SystemExit("no items in feed")
print("items",len(items),"dated",dated)
for i in items:
    d=when(i) if dated else now
    if d is None or now-d>timedelta(hours=24): continue
    link=i.findtext("link");t=i.find("{http://search.yahoo.com/mrss/}thumbnail")
    n={"title":i.findtext("title"),"link":link,"date":d.isoformat(),"text":i.findtext("description") or "","image":t.get("url") if t is not None else ""}
    for k in("q","summary"):
        if k in old.get(link,{}): n[k]=old[link][k]
    out.append(n)
out.sort(key=lambda n:n["date"],reverse=True)
json.dump(out[:10],open("news.json","w",encoding="utf-8"),ensure_ascii=False,indent=1)
