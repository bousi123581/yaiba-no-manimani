from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(320,568),(390,844),(844,390)]:
  ctx=b.new_context(viewport={'width':width,'height':height},has_touch=width<500,is_mobile=width<500);p=ctx.new_page();p.set_default_timeout(5000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
  def act(a,arg=None):
   sel=f'[data-act="{a}"]'+('' if arg is None else f'[data-arg="{arg}"]');p.locator(sel).first.click()
  def verify():
   r=p.evaluate('''()=>{const d=document.querySelector('#modal'),b=document.querySelector('#modalBody');b.scrollTop=b.scrollHeight;return {open:d.open,fit:d.getBoundingClientRect().bottom<=innerHeight-7,width:b.scrollWidth<=b.clientWidth+2,bottom:b.lastElementChild.getBoundingClientRect().bottom<=b.getBoundingClientRect().bottom+2,scroll:b.scrollTop>=b.scrollHeight-b.clientHeight-2}}''');assert all(r.values()),r
  act('novelCatalogue');assert p.locator('[data-act=novelOpen]').count()==28;verify();act('novelOpen','jikkyuu_mitsutada');assert '花の名前' in p.locator('#modalTitle').inner_text();verify();act('novelNext');act('novelFocus','1');assert '彼女は' in p.locator('.novel-paper').inner_text();verify();p.locator('#closeModal').click();act('novelCatalogue');act('novelOpen','jikkyuu_mitsutada');assert '3 / 4頁' in p.locator('.novel-controls').inner_text();act('novelNext');act('novelChapter','jikkyuu_mitsutada:1');assert '手帳の余白' in p.locator('#modalTitle').inner_text();act('novelChapters','jikkyuu_mitsutada');assert p.locator('[data-act=novelChapter]').count()==9;verify();p.locator('#closeModal').click()
  before=p.evaluate('JSON.stringify(__store)');p.locator('#secretMark').click(delay=1100);act('devSection','profiles');act('devProfile','jikkyuu_mitsutada');act('devProfileTab','romance');assert p.locator('.dev-detail').count()==9;p.evaluate("document.querySelectorAll('.dev-detail').forEach(e=>e.open=true)");verify();act('novelChapter','jikkyuu_mitsutada:1');act('novelNext');act('novelFocus','0');verify();p.locator('#closeModal').click();assert '資料室' in p.locator('#modalTitle').inner_text();p.locator('#closeModal').click();assert p.evaluate('JSON.stringify(__store)')==before;assert not errors,errors
  print(f'PASS {width}x{height}: catalogue, page navigation, both focus choices, resume, scroll, developer isolation',flush=True);ctx.close()
 b.close()
