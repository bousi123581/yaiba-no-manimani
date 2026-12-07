from pathlib import Path
import json
from collections import Counter
root=Path(__file__).resolve().parents[1]
groups={}
for line in (root/'data/novel_supplements110.txt').read_text().splitlines():
    if not line or line.startswith('#'): continue
    if line.startswith('@'):
        id=line[1:]; assert id not in groups; groups[id]=[]; continue
    stage,title,intro,knife,woman,a,b,c=line.split('|')
    groups[id].append(dict(stage=int(stage),title=title,intro=intro,dialogue=[['k',knife],['s',woman]],outcomes=[dict(label=label,text=text) for label,text in zip(['刀の心に残ったこと','彼女の心に残ったこと','その日の余韻'],[a,b,c])],memory=title))
assert len(groups)==28
for id,rows in groups.items():
    assert Counter(x['stage'] for x in rows)=={1:2,2:2,3:2,4:2}
    assert len({x['title'] for x in rows})==8
    for row in rows: assert len({o['text'] for o in row['outcomes']})==3
(root/'data/novel_supplements110.js').write_text('/* Original fixed-story companion chapters; reading perspectives only. */\nwindow.NOVEL_SUPPLEMENTS110='+json.dumps(groups,ensure_ascii=False,separators=(',',':'))+';\n')
print('Built',sum(map(len,groups.values())),'supplements')
primary={}
for line in (root/'data/novel_primary110.txt').read_text().splitlines():
    if not line or line.startswith('#'): continue
    if line.startswith('@'):
        id=line[1:]; assert id not in primary; primary[id]={}; continue
    stage,a,b,line=line.split('|'); assert int(stage) not in primary[id]
    primary[id][int(stage)]=dict(knife=a,woman=b,line=line)
assert set(primary)==set(groups) and all(set(g)=={1,2,3,4} for g in primary.values())
with (root/'data/novel_supplements110.js').open('a') as f:
    f.write('window.NOVEL_PRIMARY110='+json.dumps(primary,ensure_ascii=False,separators=(',',':'))+';\n')
print('Built',sum(map(len,primary.values())),'individual milestone endings')
closings={}
for line in (root/'data/novel_supplement_closings110.txt').read_text().splitlines():
    if not line or line.startswith('#'):continue
    if line.startswith('@'): id=line[1:]; closings[id]=[];continue
    closings[id].append(line)
assert set(closings)==set(groups) and all(len(v)==8 for v in closings.values())
for id,rows in groups.items():
    for row,line in zip(rows,closings[id]):
        for o in row['outcomes']:o['dialogue']=[['k',line]]
with (root/'data/novel_supplements110.js').open('w') as f:
    f.write('/* Original fixed-story companion chapters; reading perspectives only. */\nwindow.NOVEL_SUPPLEMENTS110='+json.dumps(groups,ensure_ascii=False,separators=(',',':'))+';\nwindow.NOVEL_PRIMARY110='+json.dumps(primary,ensure_ascii=False,separators=(',',':'))+';\n')
print('Built',sum(map(len,closings.values())),'companion closing lines')
revised={}
for line in (root/'data/novel_dialogue110.txt').read_text().splitlines():
    if not line or line.startswith('#'):continue
    if line.startswith('@'):id=line[1:];revised[id]={};continue
    stage,*lines=line.split('|');assert len(lines)==5
    revised[id][int(stage)]=[[speaker,text] for speaker,text in zip(['k','s','k','s','k'],lines)]
assert len(revised)==25 and all(set(g)=={1,2,3,4} for g in revised.values())
for id,rows in revised.items():
    for stage,dialogue in rows.items():primary[id][stage]['dialogue']=dialogue
with (root/'data/novel_supplements110.js').open('w') as f:
    f.write('/* Original fixed-story companion chapters; reading perspectives only. */\nwindow.NOVEL_SUPPLEMENTS110='+json.dumps(groups,ensure_ascii=False,separators=(',',':'))+';\nwindow.NOVEL_PRIMARY110='+json.dumps(primary,ensure_ascii=False,separators=(',',':'))+';\n')
print('Built',sum(map(len,revised.values())),'revised main chapter dialogues')
