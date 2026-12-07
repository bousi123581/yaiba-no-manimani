from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(320,568),(390,844),(844,390)]:
  ctx=b.new_context(viewport={'width':width,'height':height},has_touch=width<500,is_mobile=width<500);p=ctx.new_page();p.set_default_timeout(5000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  seed={'yaiba-novel-reader-v1':json.dumps({'hizen_tadahiro':{'chapter':4,'focus':1,'completed':[2,3],'modalVersion':1}},ensure_ascii=False)};load(p,seed)
  def act(a,arg=None):
   sel=f'[data-act="{a}"]'+('' if arg is None else f'[data-arg="{arg}"]');p.locator(sel).first.click()
  def verify():
   r=p.evaluate('''()=>{const d=document.querySelector('#modal'),b=document.querySelector('#modalBody'),h=d.querySelector('.modal-head');const top=h.getBoundingClientRect().top;b.scrollTop=b.scrollHeight;return {open:d.open,fit:d.getBoundingClientRect().bottom<=innerHeight-7,width:b.scrollWidth<=b.clientWidth+2,bottom:b.lastElementChild.getBoundingClientRect().bottom<=b.getBoundingClientRect().bottom+2,scroll:b.scrollTop>=b.scrollHeight-b.clientHeight-2,header:Math.abs(top-h.getBoundingClientRect().top)<1}}''');assert all(r.values()),r
  act('novelCatalogue');act('novelOpen','hizen_tadahiro');assert p.locator('#modalTitle').inner_text()=='気持ちの行方';assert '彼女の返事' in p.locator('.novel-selected').inner_text();verify();act('novelFinish');assert p.locator('[data-act=novelChapter]').count()==26;verify();p.locator('#closeModal').click()
  before=p.evaluate('JSON.stringify(__store)');p.locator('#secretMark').click(delay=1100);act('devSection','profiles');act('devProfile','ookurikara');act('devProfileTab','romance');assert p.locator('.dev-detail').count()==24;p.evaluate("document.querySelectorAll('.dev-detail').forEach(e=>e.open=true)");verify()
  for id,indices in [('ookurikara',[0,6,12,18,23]),('hizen_tadahiro',[2,8,14,20,25])]:
   p.locator('#devProfileSelect').select_option(id)
   for i in indices:
    el=p.locator('.dev-detail').nth(i);el.locator('summary').click() if not el.evaluate('(e)=>e.open') else None
    act('novelChapter',f'{id}:{i}');assert p.locator('[data-act=novelFocus]').count()==3;verify()
    for j in range(3):
     act('novelFocus',str(j));assert p.locator('.novel-selected').count()==1;assert p.locator('.novel-paper .novel-line').count()==1;verify()
     if j<2:act('novelFocus','-1')
    act('novelFinish');assert '資料室' in p.locator('#modalTitle').inner_text()
  p.locator('#closeModal').click();assert p.evaluate('JSON.stringify(__store)')==before;assert not errors,errors;ctx.close();print(f'PASS {width}x{height}: legacy resume, 10 scenes x 3 perspectives, scroll, developer isolation',flush=True)
 b.close()
