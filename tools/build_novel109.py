"""Build new story data from individually authored source rows. No runtime text generation."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]; data=root/'data'
rows={}; id=stage=None
for raw in (data/'novel_daily109.txt').read_text().splitlines():
 line=raw.strip()
 if not line or line.startswith('#'):continue
 if line.startswith('@'):id=line[1:];rows.setdefault(id,{});continue
 if line.isdigit():stage=int(line);rows[id].setdefault(stage,[]);continue
 title,intro,knife,woman,close,end=map(str.strip,line.split('|'))
 rename={('mutsunokami_yoshiyuki',1,'写真の裏'):'最初の写真の裏',('yamanbagiri_kunihiro',2,'繕いの跡'):'曲がった縫い目',('shokudaikiri_mitsutada',2,'台所の休日'):'休みの札を掛けて',('buzen_gou',3,'新しい標識'):'庭の案内札',('yamatonokami_yasusada',3,'次の当番帳'):'新しい帳面の用意'}
 title=rename.get((id,stage,title),title)
 for old,new in {'sasanuki':('俺','オレ'),'tomoegata_naginata':('我','俺'),'goke_kanemitsu':('僕','俺'),'murakumo_gou':('僕','俺'),'nansen_ichimonji':('俺','オレ'),'izuminokami_kanesada':('俺','オレ')}.items():
  if id==old:knife=knife.replace(*new);close=close.replace(*new)
 rows[id][stage].append(dict(title=title,stage=stage,kind='daily',intro=intro,dialogue=[['k',knife],['s',woman]],closingLine=close,end=end,memory=title))
major={}
for raw in (data/'novel_milestone109.txt').read_text().splitlines():
 if not raw.strip() or raw.startswith('#'):continue
 id,*parts=map(str.strip,raw.split('|'));assert len(parts)==4 and id not in major;major[id]=parts
assert len(rows)==25 and set(rows)==set(major)
for id,stages in rows.items():assert {s:len(r) for s,r in stages.items()}=={1:5,2:5,3:5,4:4},id
(data/'novel_authored109.js').write_text('/* Original authored fiction: fixed narratives, reading focus only. */\nwindow.NOVEL_AUTHORED109='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\nwindow.NOVEL_MILESTONE109='+json.dumps(major,ensure_ascii=False,separators=(',',':'))+';\n')
