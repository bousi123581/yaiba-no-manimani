from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':320,'height':568},is_mobile=True,has_touch=True);p.set_default_timeout(3000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept());load(p)
 def act(a,arg=None):p.locator('[data-act="'+a+'"]'+('' if arg is None else '[data-arg="'+str(arg)+'"]')).first.click()
 def setup(js):p.evaluate('(()=>{let s=YaibaDebug.state;'+js+';YaibaDebug.render()})()')
 def state(x):return p.evaluate('YaibaDebug.state'+x)
 def fit():
  for sel in ['#modal','#modalBody']:
   m=p.locator(sel).evaluate('(e)=>({h:e.clientHeight,sh:e.scrollHeight,w:e.clientWidth,sw:e.scrollWidth,top:e.getBoundingClientRect().top,bottom:e.getBoundingClientRect().bottom})');assert m['sh']<=m['h']+2 and m['sw']<=m['w']+2 and m['top']>=-2 and m['bottom']<=p.viewport_size['height']+2,(sel,m,p.viewport_size)
 act('new');act('resolve',0);setup("s.month=240;s.appointed=240;s.phase='honmaru';s.pending=null;s.rank=4;s.rankKnown=true;s.swords=[];Game.summon(s,'hizen_tadahiro');Game.summon(s,'jikkyuu_mitsutada');Game.summon(s,'heshikiri_hasebe');s.nextAction=s.nextEvent=s.nextJourney=s.nextReport=100000;CFG.tickMs=100000")
 for width,height in [(320,568),(390,844)]:
  p.set_viewport_size({'width':width,'height':height})
  setup("s.spirit=120;s.pending={type:'sortieOffer',mode:'important'};Game.startJourney(s,'important',s.swords.map(x=>x.id))");fit();act('journeyAdvance');fit()
  for i in range(4):
   act('journeyChoice',0);fit();act('gameContinue');fit()
  act('journeyCare',0);fit();act('resolve',0)
  for stability,pairs in [(80,2),(50,3),(20,4)]:
   setup(f"s.spirit=120;s.stability={stability};s.pending={{type:'event',id:'crisis'}};Game.startCrisis(s)");fit();assert p.locator('.repair-tile').count()==pairs*2;tiles=state('.pending.puzzle.tiles')
   for v in range(pairs):
    for i,x in enumerate(tiles):
     if x==v:act('repairFlip',i);fit()
    act('repairNext');fit()
   act('resolve',0)
  setup("s.spirit=120;s.experience=1000;s.investigationDone=[];s.offers=[{id:'investigation_12'}];s.missionNotice=null;Game.startMission(s,'investigation_12',[s.swords[0].id])");fit();assert p.locator('.investigation-match').count();tiles=state('.pending.puzzle.tiles')
  for v in range(4):
   for i,x in enumerate(tiles):
    if x==v:act('repairFlip',i);fit()
   act('repairNext');fit()
  act('resolve',0)
  if state('.pending?.type')=='missionNotice':act('resolve',0)
  setup("s.pending=null;s.missionNotice=null;Game.startReport(s)");fit();targets=state('.pending.puzzle.target')
  for x in targets:act('answer',x);fit()
  act('finishPuzzle');fit();act('resolve',0)
  if state('.pending?.type')=='missionNotice':act('resolve',0)
  setup("s.pending=null;s.spirit=120;s.resources=1000;Game.beginForge(s,'normal')");fit();assert p.locator('#holdForge').count();setup('s.pending=null');act('close') if p.locator('#modal').is_visible() else None
  print(f'PASS {width}x{height} all compact game stages and forge layout',flush=True)
 assert not errors,errors;b.close()
