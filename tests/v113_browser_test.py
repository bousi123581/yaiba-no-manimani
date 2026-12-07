from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(320,568),(390,844)]:
  p=b.new_page(viewport={'width':width,'height':height},is_mobile=True,has_touch=True);p.set_default_timeout(7000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
  storage=p.evaluate('''()=>{let s=Game.create('試験',{},123,{peaceful:true});s.month=240;s.rank=4;s.pending={type:'initial'};Game.chooseInitial(s,'kashuu_kiyomitsu');Game.completeForge(s);s.pending=null;s.nextReadingNotice=s.month;Save.write(s);return __store}''');p.close()
  p=b.new_page(viewport={'width':width,'height':height},is_mobile=True,has_touch=True);p.set_default_timeout(7000);p.on('pageerror',lambda e:errors.append(str(e)));load(p,storage)
  def act(a,arg=None):p.locator(f'[data-act="{a}"]'+(f'[data-arg="{arg}"]' if arg is not None else '')).first.evaluate('(e)=>e.click()')
  assert p.locator('#app [data-act="novelCatalogue"]').count()==0
  assert p.locator('#app [data-act="encounters"]').inner_text().endswith('/29')
  act('resume');p.locator('[data-act="readingOpen"]').wait_for();assert p.locator('#modalTitle').inner_text()=='物語資料集・読書の時間'
  before=p.evaluate('JSON.stringify(YaibaDebug.state)');act('readingOpen');assert '本編とは独立した登場人物の物語' in p.locator('#modalBody').inner_text()
  act('novelFocus','1');assert p.locator('[data-act="novelFinish"]').is_visible();act('novelFinish');assert not p.locator('#modal').evaluate('(e)=>e.open');assert p.evaluate('JSON.stringify(YaibaDebug.state)')==before
  assert p.evaluate('Novel.progress(Novel.ids[0]).completed.includes(0)');act('play')
  p.evaluate('YaibaDebug.state.nextReadingNotice=YaibaDebug.state.month');p.wait_for_timeout(1700);act('next');p.locator('[data-act="readingReturn"]').wait_for();act('readingReturn');assert not p.locator('#modal').evaluate('(e)=>e.open');assert p.evaluate('Novel.progress(Novel.ids[0]).completed.length')==1
  p.evaluate('YaibaDebug.state.nextReadingNotice=YaibaDebug.state.month');p.wait_for_timeout(1700);act('next');p.locator('[data-act="readingDisable"]').wait_for();act('readingDisable');assert not p.evaluate('YaibaDebug.state.settings.readingNotices');assert not p.locator('#modal').evaluate('(e)=>e.open');assert not errors,errors
  print(f'PASS {width}x{height}: automatic x1 notice, manual notice, reading result, unchanged life, skip, disable, title count',flush=True);p.close()
 b.close()
