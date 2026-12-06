from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':320,'height':568},is_mobile=True,has_touch=True);p.set_default_timeout(3000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
 def bounds():
  result=p.evaluate('''()=>{const d=document.querySelector('#modal'),h=d.querySelector('.modal-head'),b=d.querySelector('#modalBody'),c=d.querySelector('#closeModal'),r=d.getBoundingClientRect(),t=h.getBoundingClientRect(),q=b.getBoundingClientRect(),x=c.getBoundingClientRect();return {frame:r.toJSON(),head:t.toJSON(),body:q.toJSON(),close:x.toJSON(),clip:getComputedStyle(d).overflow,bodyHeight:b.clientHeight,bodyScroll:b.scrollHeight,viewport:[innerWidth,innerHeight]}}''')
  r,t,q,x=[result[k] for k in ['frame','head','body','close']];vw,vh=result['viewport'];assert result['clip']=='hidden',result
  assert r['left']>=7 and r['right']<=vw-7 and r['top']>=7 and r['bottom']<=vh-7,result
  assert t['left']>=r['left'] and t['right']<=r['right'] and t['top']>=r['top'] and t['bottom']<=r['bottom'],result
  assert x['right']<=t['right'] and x['bottom']<=t['bottom'] and q['bottom']<=r['bottom']+.5,result
  return result
 for width,height in [(320,568),(375,667),(390,844),(430,932),(844,390),(1280,850)]:
  p.set_viewport_size({'width':width,'height':height});p.locator('#settingsBtn').click();bounds();p.locator('[data-act=help]').click();m=bounds()
  top=m['head']['top'];p.locator('#modalBody').evaluate('(e)=>e.scrollTop=e.scrollHeight');assert abs(bounds()['head']['top']-top)<.5
  p.locator('#closeModal').click();assert not p.locator('#modal').is_visible();print(f'PASS {width}x{height} settings/help frame, fixed header, close',flush=True)
 p.set_viewport_size({'width':320,'height':568});p.locator('[data-act=new]').click();bounds();p.locator('[data-act=resolve][data-arg="0"]').first.click()
 p.evaluate("(()=>{let s=YaibaDebug.state;s.month=240;s.appointed=240;s.phase='honmaru';s.pending=null;s.rank=4;s.rankKnown=true;s.swords=[];Game.summon(s,'hizen_tadahiro');s.spirit=120;s.resources=1000;Game.beginForge(s,'normal');YaibaDebug.render()})()")
 m=bounds();assert m['bodyScroll']<=m['bodyHeight']+2,m
 p.screenshot(path='/tmp/yaiba099-modal.png');p.locator('#closeModal').click();assert not p.locator('#modal').is_visible();p.wait_for_timeout(650);p.locator('[data-act=reopen]').click();p.locator('#modal').wait_for(state='visible');bounds();assert p.locator('#modalBody').evaluate('(e)=>e.scrollTop')==0
 assert not errors,errors;print('PASS forge rounded frame, no scroll, suspend/reopen, no page errors',flush=True);b.close()
