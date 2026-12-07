from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(320,568),(390,844)]:
  p=b.new_page(viewport={'width':width,'height':height},is_mobile=True,has_touch=True);p.set_default_timeout(6000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
  def act(a,arg=None):p.locator(f'[data-act="{a}"]'+(f'[data-arg="{arg}"]' if arg is not None else '')).first.evaluate('(e)=>e.click()')
  def title_count(n):
   assert p.locator('#app [data-act="encounters"]').inner_text()==f'縁のあった刀 {n}/29'
   assert p.locator('#app [data-act="novelCatalogue"]').count()==0
  title_count(0);act('encounters');assert '確認済み 0 / 29' in p.locator('#modalBody').inner_text();p.locator('#closeModal').click()
  storage=p.evaluate('''()=>{let s=Game.create('試験',{},123,{peaceful:true});s.month=240;s.rank=4;s.pending={type:'initial'};Game.chooseInitial(s,'kashuu_kiyomitsu');Game.completeForge(s);s.pending=null;Save.write(s);let ids=Game.chars().filter(c=>!s.swords.some(x=>x.id===c.id)).map(c=>c.id);localStorage.setItem(CFG.saveKey+'-encounters',JSON.stringify([ids[0],ids[0],'invalid']));localStorage.setItem(CFG.saveKey+'-archive',JSON.stringify([{key:'old',ending:{swords:[{id:ids[1]}]},legacy:{}}]));return __store}''')
  p.close();p=b.new_page(viewport={"width":width,"height":height},is_mobile=True,has_touch=True);p.set_default_timeout(6000);p.on("pageerror",lambda e:errors.append(str(e)));load(p,storage);title_count(4);act('encounters');assert '確認済み 4 / 29' in p.locator('#modalBody').inner_text();p.locator('#closeModal').click()
  before=p.evaluate('JSON.stringify(__store)');p.locator('#secretMark').click(delay=1100);act('devSection','profiles');act('devProfile','jikkyuu_mitsutada');act('devProfileTab','romance');assert p.locator('.dev-detail').count()==32
  act('novelChapter','jikkyuu_mitsutada:0');act('novelFocus','0');act('novelFinish');assert p.locator('.dev-detail').count()==32;p.locator('#closeModal').click();title_count(4);assert p.evaluate('JSON.stringify(__store)')==before
  act('resume');act('play');act('tab','status');p.locator('summary').filter(has_text='物語資料集').click();act('novelCatalogue');assert p.locator('#modalBody [data-act="novelOpen"]').count()==28
  life=p.evaluate('JSON.stringify(YaibaDebug.state)');act('novelOpen','jikkyuu_mitsutada');act('novelFocus','0');act('novelFinish');assert p.evaluate("Novel.progress('jikkyuu_mitsutada').completed.includes(0)");assert p.evaluate('JSON.stringify(YaibaDebug.state)')==life;assert not errors,errors
  print(f'PASS {width}x{height}: title count 0/29 and 4/29, no title story button, debug read-only, in-life independent reader, no avatar changes',flush=True);p.close()
 b.close()
