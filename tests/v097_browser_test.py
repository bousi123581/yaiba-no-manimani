from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);p.set_default_timeout(4000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept());load(p)
 def act(a,arg=None):p.locator('[data-act="'+a+'"]'+('' if arg is None else '[data-arg="'+str(arg)+'"]')).first.click()
 def setup(js):p.evaluate('(()=>{let s=YaibaDebug.state;'+js+';YaibaDebug.render()})()')
 def state(x):return p.evaluate('YaibaDebug.state'+x)
 act('new');act('resolve',0);setup("s.month=240;s.appointed=240;s.phase='honmaru';s.pending=null;s.rank=4;s.rankKnown=true;s.swords=[];Game.summon(s,'hizen_tadahiro');Game.summon(s,'jikkyuu_mitsutada');s.nextAction=s.nextEvent=s.nextJourney=100000;CFG.tickMs=100000")
 p.locator('#autoCheck').check();act('play');setup("s.pending={type:'sortieOffer',mode:'normal'}");act('startJourney');act('journeyAdvance');p.wait_for_timeout(1700);assert state('.pending.game.history.length')==0
 for i in range(4):
  act('journeyChoice',0);assert state('.pending.game.history.length')==i+1;assert p.locator('.washi-result').count();act('gameContinue')
 assert state('.pending.stage')=='return';act('journeyCare',0);act('resolve',0);assert '停止' in p.locator('[data-act=play]').inner_text();act('play');print('PASS cards, manual AUTO, playback restored',flush=True)
 setup("s.spirit=120;s.pending={type:'sortieOffer',mode:'light'}");act('startJourney');act('journeyAdvance');act('journeyChoice',0);act('journeyRetreat');assert state('.pending.outcome')=='途中帰還';act('journeyCare',0);act('resolve',0);print('PASS retreat',flush=True)
 setup("s.spirit=120;s.pending={type:'event',id:'crisis',who:'hizen_tadahiro'};Game.startCrisis(s)");assert p.locator('.repair-tile').count()==8;tiles=state('.pending.puzzle.tiles')
 for v in range(4):
  for i,x in enumerate(tiles):
   if x==v:act('repairFlip',i)
  act('repairNext')
 assert state('.pending.type')=='result';assert '完全修復' in p.locator('#modalBody').inner_text();act('resolve',0);assert not errors,errors;print('PASS matching, result, mobile, no JS errors',flush=True);b.close()
