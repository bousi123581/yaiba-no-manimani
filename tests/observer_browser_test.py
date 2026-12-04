from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
 p.locator('[data-act=new]').click();p.locator('#closeModal').click()
 p.evaluate('''()=>{let s=YaibaDebug.state;s.month=180;s.rank=4;s.rankKnown=true;s.pending={type:'initial'};Game.chooseInitial(s,'kashuu_kiyomitsu');Game.completeForge(s);s.pending=null;s.missionNotice=null;YaibaDebug.render()}''')
 p.locator('[data-act=tab][data-arg=swords]').click();assert p.locator('.observer-card').count()==0
 p.evaluate('''()=>{let s=YaibaDebug.state;s.month=216;YaibaDebug.render()}''');p.locator('[data-act=observerList]').click();assert '朝倉澪' in p.locator('#modalBody').inner_text();assert p.locator('dialog.observer-modal').is_visible()
 p.locator('[data-act=observerBegin][data-arg=jikkyuu_mitsutada]').click();assert '名札のない鉢' in p.locator('#modalTitle').inner_text()
 p.locator('[data-act=observerChoose][data-arg="jikkyuu_mitsutada|advance|0"]').click();p.locator('[data-act=observerBegin][data-arg=jikkyuu_mitsutada]').click();assert p.locator('.bond-recap').is_visible();assert p.locator('.observer-dialogue').is_visible()
 p.locator('[data-act=observerChoose][data-arg="jikkyuu_mitsutada|pause|1"]').click();assert p.locator('[data-act=observerBegin][data-arg=ookanehira]').is_disabled();p.locator('[data-act=observerBegin][data-arg=jikkyuu_mitsutada]').click()
 for i in range(1,7):
  p.locator(f'[data-act=observerChoose][data-arg="jikkyuu_mitsutada|{"alternate" if i==2 else "advance"}|{i}"]').click()
  if i<6:p.locator('[data-act=observerBegin][data-arg=jikkyuu_mitsutada]').click()
 assert '後日談まで読了' in p.locator('#modalBody').inner_text();assert p.evaluate('ObserverStory.record(YaibaDebug.state,"jikkyuu_mitsutada").history.length')==7
 p.locator('#modalBody [data-act=observerList]').click();p.locator('[data-act=observerEndAsk]').click();p.locator('[data-act=observerEnd]').click();assert '関係を見直した結末' in p.locator('#modalBody').inner_text();p.locator('#modalBody [data-act=observerList]').click();assert p.locator('[data-act=observerBegin][data-arg=ookanehira]').is_enabled()
 p.locator('#closeModal').click();assert p.locator('[data-act=tab][data-arg=swords]').is_visible();assert not errors,errors
 print('PASS observer: underage hidden, 7 chapters, recap, dialogue, pause, one active, ending, return, no JS errors');b.close()
