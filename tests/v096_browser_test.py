from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);p.set_default_timeout(5000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
 def act(a,arg=None):p.locator('[data-act="'+a+'"]'+('' if arg is None else '[data-arg="'+str(arg)+'"]')).first.click()
 def setup(js):p.evaluate('(()=>{let s=YaibaDebug.state;'+js+';YaibaDebug.render()})()')
 def state(x):return p.evaluate('YaibaDebug.state'+x)
 act('new');act('resolve',0)
 setup("s.name='真名非表示テスト';s.month=240;s.appointed=240;s.phase='honmaru';s.pending=null;s.rank=4;s.rankKnown=true;s.scout=null;s.childBonds={};s.swords=[];s.near=null;Game.summon(s,'hizen_tadahiro');s.swords[0].affection=s.swords[0].trust=100;s.nextAction=s.nextEvent=s.nextJourney=100000;s.nextBond=100000;s.ageEnd=1200;CFG.tickMs=100000")
 p.locator('#autoCheck').check();act('play');setup('Game.queueRomance(s,s.swords[0]);s.month=s.swords[0].romance.queue.due;Game.romanceTick(s)')
 assert state('.pending.type')=='romanceStory';assert p.locator('#modal').evaluate('(e)=>e.classList.contains("story-modal")');text=p.locator('#modalBody').inner_text();assert '第三者視点' in text and '審神者' in text and '肥前忠広' in text and '真名非表示テスト' not in text
 p.wait_for_timeout(1750);assert state('.pending.type')=='romanceStory' and state('.swords[0].romance.progress')==0
 act('resolve',0);p.wait_for_timeout(1750);assert state('.pending.type')=='result';act('resolve',0);assert state('.pending') is None;assert '停止' in p.locator('[data-act=play]').inner_text();act('play');print('PASS unnamed third-person dialogue, AUTO cannot select or dismiss, playback stays on',flush=True)
 for i in range(1,10):
  setup("let x=s.swords[0],r=x.romance,sc=Game.romanceScene(s,x);s.month=Math.max(s.month,r.last+3,x.joined+sc[4]);if(sc[1]===4&&r.stage===3)s.month=Math.max(s.month,r.loverAt+24);if(r.stage===4)s.month=Math.max(s.month,r.marriedAt+120,r.progress===9?840:0);Game.queueRomance(s,x);s.month=x.romance.queue.due;Game.romanceTick(s)")
  assert state('.pending.type')=='romanceStory';assert '真名非表示テスト' not in p.locator('#modalBody').inner_text();act('resolve',0);act('resolve',0);assert state('.swords[0].romance.progress')==i+1
 act('tab','swords');assert '伴侶（婚姻）' in p.locator('#app').inner_text();assert not p.locator('.observer-card').count();act('sword','hizen_tadahiro');assert '10/10場面' in p.locator('#modalBody').inner_text();act('swordMemory','hizen_tadahiro');assert '物語：初めての食卓' in p.locator('#modalBody').inner_text();p.locator('#closeModal').click();print('PASS ten scenes, swordbook stage and memory, no separate reader',flush=True)
 setup("Game.finish(s,'age')");assert '物語の後日談' in p.locator('#app').inner_text();assert '伴侶（婚姻）' in p.locator('#app').inner_text();assert not errors,errors;print('PASS ending record, mobile browser, no JS errors',flush=True);b.close()
