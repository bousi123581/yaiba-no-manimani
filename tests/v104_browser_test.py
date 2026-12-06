from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(320,568),(390,844)]:
  p=b.new_page(viewport={'width':width,'height':height},is_mobile=True,has_touch=True);p.set_default_timeout(4000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
  def act(a,arg=None):p.locator(f'[data-act="{a}"]'+(f'[data-arg="{arg}"]' if arg is not None else '')).first.click()
  before=p.evaluate('JSON.stringify(__store)');p.locator('#secretMark').click(delay=1100);assert p.locator('#modalTitle').inner_text().startswith('裏コマンド')
  assert p.locator('#modalBody .dev-home .dev-entry').count()==3
  act('devSection','profiles');assert p.locator('.dev-filter-item').count()==29;p.locator('#devSearch').fill('三日月');assert p.locator('.dev-filter-item:visible').count()==1;act('devProfile','mikazuki_munechika');act('devProfileTab','romance')
  assert p.locator('.dev-detail').count()==5
  data=p.evaluate('Object.fromEntries(Game.chars().map(c=>[c.id,Game.romanceData(c.id)?.length||0]))')
  for k,n in data.items():
   p.locator('#devProfileSelect').select_option(k);assert p.locator('.dev-detail').count()==n,(k,n)
   if n:
    p.locator('.dev-detail summary').first.click();assert p.locator('.dev-detail[open] .dev-detail-body').is_visible();assert '成人審神者' not in p.locator('#modalBody').inner_text();assert '成人女性審神者' not in p.locator('#modalBody').inner_text();assert '審神者' not in p.locator('#modalBody').inner_text();assert p.locator('#modalBody').evaluate('(e)=>e.scrollWidth<=e.clientWidth+2')
  p.locator('#devProfileSelect').select_option('mikazuki_munechika');p.locator('.dev-detail summary').nth(2).click();act('devRun','romancePreview:mikazuki_munechika:2');assert p.locator('#modalTitle').inner_text()=='月とは別の約束';assert '別の本丸' in p.locator('#modalBody').inner_text();assert '成人審神者' not in p.locator('#modalBody').inner_text();p.locator('#closeModal').click();act('devProfile','mikazuki_munechika');assert p.locator('.dev-detail').count()==5;act('devSection','home');p.locator('#modalBody [data-act=devExit]').click();assert p.evaluate('JSON.stringify(__store)')==before
  act('new');assert '停止' in p.locator('[data-act=play]').inner_text();assert p.evaluate('YaibaDebug.state.settings.speed')==1
  p.wait_for_timeout(2800);assert p.evaluate('YaibaDebug.state.month')==0
  act('resolve','0');act('play');assert '再生' in p.locator('[data-act=play]').inner_text();old=p.evaluate('YaibaDebug.state.month');p.wait_for_timeout(2800);assert p.evaluate('YaibaDebug.state.month')==old
  act('play');p.wait_for_timeout(2900);assert p.evaluate('YaibaDebug.state.month')>old;assert not errors,errors
  print(f'PASS {width}x{height}: 29 profiles, {sum(data.values())} scenes, search, preview, storage isolation, x1 start, pause, resume, mandatory event',flush=True);p.close()
 b.close()
