"""Check real expanded bounds, bottom reachability, fixed header and touch scroll."""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
CHECK='''()=>{const d=document.querySelector('#modal'),b=document.querySelector('#modalBody'),h=d.querySelector('.modal-head');const top=h.getBoundingClientRect().top;const frame=d.getBoundingClientRect();const clipped=[...b.querySelectorAll('.dev-detail[open]')].filter(e=>e.scrollHeight>e.clientHeight+2).length;const max=b.scrollHeight-b.clientHeight;b.scrollTop=b.scrollHeight;const last=b.lastElementChild.getBoundingClientRect(),br=b.getBoundingClientRect();return {clipped,max,scroll:b.scrollTop,last:last.bottom<=br.bottom+1,header:Math.abs(top-h.getBoundingClientRect().top)<1,width:b.scrollWidth<=b.clientWidth+2,frame:frame.top>=7&&frame.bottom<=innerHeight-7,open:d.open}}'''
with sync_playwright() as w:
 browser=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(320,568),(390,844),(844,390),(1280,850)]:
  ctx=browser.new_context(viewport={'width':width,'height':height},is_mobile=width<500,has_touch=width<500);p=ctx.new_page();p.set_default_timeout(4000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None);load(p)
  def act(a,arg):p.locator(f'#modalBody [data-act="{a}"][data-arg="{arg}"]').first.click()
  def verify(label,expand=True):
   if expand:p.evaluate("document.querySelectorAll('.dev-detail').forEach(e=>e.open=true)")
   r=p.evaluate(CHECK);assert r['clipped']==0 and abs(r['max']-r['scroll'])<=2 and r['last'] and r['header'] and r['width'] and r['frame'] and r['open'],(label,r)
   return r
  before=p.evaluate('JSON.stringify(__store)');p.locator('#secretMark').click(delay=1100);verify('home');act('devSection','profiles');r=verify('profiles');assert r['max']>0
  assert p.locator('.dev-entry').count()==29
  # Scroll by genuine touch input, not an element auto-scroll.
  if width<500:
   p.locator('#modalBody').evaluate('(e)=>e.scrollTop=0');r=p.locator('#modalBody').bounding_box();x=r['x']+r['width']*.65;y=r['y']+r['height']*.8;cdp=ctx.new_cdp_session(p);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
   for i in range(1,9):cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x,'y':y-r['height']*.55*i/8}]});p.wait_for_timeout(20)
   cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});p.wait_for_timeout(250);assert p.locator('#modalBody').evaluate('(e)=>e.scrollTop')>20;cdp.detach()
  # The last sword must be reachable, and an actual summary click must expand it.
  p.locator('.dev-list .dev-entry').last.click();assert p.locator('#devProfileSelect').input_value()==p.evaluate('Game.chars().at(-1).id');act('devProfileTab','dialogue');p.locator('.dev-detail summary').first.click();assert p.locator('.dev-detail[open]').count()==1;verify('one detail',False)
  act('devSection','profiles');act('devProfile','hizen_tadahiro');ids=p.evaluate('Game.chars().map(c=>c.id)') if width==320 else ['hizen_tadahiro','mikazuki_munechika','imanotsurugi']
  # Use actual select/button event handlers; JS click avoids unrelated auto-scroll during exhaustive sweep.
  ids=[i for i in ids if i in p.evaluate('Game.chars().map(c=>c.id)')]
  for id in ids:
   p.locator('#devProfileSelect').select_option(id)
   for t in ['overview','dialogue','loyal','romance','daily','groups']:
    p.locator(f'.profile-tabs [data-act=devProfileTab][data-arg={t}]').evaluate('(e)=>e.click()');assert p.locator('#modalBody').evaluate('(e)=>e.scrollTop')==0,(id,t);verify(id+':'+t)
  act('devSection','home');assert p.locator('#modalBody').evaluate('(e)=>e.scrollTop')==0
  for section in ['events','games']:
   act('devSection',section);verify(section);act('devSection','home')
  p.locator('#closeModal').click();assert not p.locator('#modal').is_visible();assert p.evaluate('JSON.stringify(__store)')==before;assert not errors,errors
  print(f'PASS {width}x{height}: {len(ids)*6} profile pages, expanded panels, bottom reach, header, section reset, storage isolation'+(', touch swipe' if width<500 else ''),flush=True);ctx.close()
 browser.close()
