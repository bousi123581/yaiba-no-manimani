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
   r=p.evaluate('''()=>{const d=document.querySelector('#modal'),b=document.querySelector('#modalBody'),h=d.querySelector('.modal-head');const top=h.getBoundingClientRect().top;b.scrollTop=b.scrollHeight;return {open:d.open,fit:d.getBoundingClientRect().bottom<=innerHeight-7,width:b.scrollWidth<=b.clientWidth+2,bottom:b.lastElementChild.getBoundingClientRect().bottom<=b.getBoundingClientRect().bottom+2,scroll:b.scrollTop>=b.scrollHeight-b.clientHeight-2,header:Math.abs(top-h.getBoundingClientRect().top)<1}}''');assert all(r.values()),r
  act('novelCatalogue');assert p.locator('[data-act=novelOpen]').count()==28;act('novelOpen','jikkyuu_mitsutada');assert '花の名前を覚えて' in p.locator('#modalTitle').inner_text();assert p.locator('[data-act=novelFocus]').count()==3;assert p.locator('[data-act=novelNext]').count()==0;verify()
  for i in range(3):
   act('novelFocus',str(i));assert p.locator('.novel-selected').count()==1;verify();act('novelFocus','-1')
  act('novelFocus','1');p.locator('#closeModal').click();act('novelCatalogue');act('novelOpen','jikkyuu_mitsutada');assert '彼女が気づいたこと' in p.locator('.novel-selected').inner_text();act('novelFinish');assert p.locator('[data-act=novelChapter]').count()==24;verify();act('novelOpen','jikkyuu_mitsutada');assert '花の名前を教えて' in p.locator('#modalTitle').inner_text();p.locator('#closeModal').click()
  before=p.evaluate('JSON.stringify(__store)');p.locator('#secretMark').click(delay=1100);act('devSection','profiles');act('devProfile','jikkyuu_mitsutada');act('devProfileTab','romance');assert p.locator('.dev-detail').count()==24;p.evaluate("document.querySelectorAll('.dev-detail').forEach(e=>e.open=true)");verify();act('novelChapter','jikkyuu_mitsutada:12');act('novelFocus','2');verify();act('novelFinish');assert '資料室' in p.locator('#modalTitle').inner_text();p.locator('#closeModal').click();assert p.evaluate('JSON.stringify(__store)')==before;assert not errors,errors
  print(f'PASS {width}x{height}: full modal, three reading choices, resume, bottom reach, chapter order, developer isolation',flush=True);ctx.close()
 b.close()
