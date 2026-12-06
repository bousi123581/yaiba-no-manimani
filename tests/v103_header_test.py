from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(320,568),(390,844)]:
  ctx=b.new_context(viewport={'width':width,'height':height},is_mobile=True,has_touch=True)
  p=ctx.new_page();p.set_default_timeout(4000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
  mark=p.locator('#secretMark');mark.wait_for();r=mark.bounding_box();x=r['x']+r['width']/2;y=r['y']+r['height']/2
  cdp=ctx.new_cdp_session(p)
  def start():cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
  def end():cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
  def opened():return p.locator('#modal').evaluate('(el)=>el.open')
  before=p.evaluate('JSON.stringify(__store)')
  mark.tap();p.wait_for_timeout(1100);assert not opened(),'short tap opened menu'
  for _ in range(10):p.locator('.title-logo').tap()
  assert not opened(),'old title gesture still active'
  start();p.wait_for_timeout(400);end();p.wait_for_timeout(800);assert not opened(),'early release opened menu'
  start();cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+35,'y':y}]});p.wait_for_timeout(1100);assert not opened(),'drag opened menu';end()
  start();cdp.send('Input.dispatchTouchEvent',{'type':'touchCancel','touchPoints':[]});p.wait_for_timeout(1100);assert not opened(),'cancel opened menu'
  start();p.wait_for_timeout(800);assert not opened(),'opened before one second';p.locator('#modalTitle').filter(has_text='裏コマンド').wait_for();end();p.wait_for_timeout(100);assert opened(),'release closed menu'
  p.locator('#closeModal').click();assert not opened();assert p.evaluate('JSON.stringify(__store)')==before,'storage changed'
  mark.tap();p.wait_for_timeout(1100);assert not opened(),'tap reopened menu';assert not errors,errors
  print(f'PASS {width}x{height} touch hold, short tap, old gesture, early release, drag, cancel, reopen and storage',flush=True);ctx.close()
 p=b.new_page(viewport={'width':1280,'height':850});load(p);mark=p.locator('#secretMark');mark.click(delay=1100);p.locator('#modalTitle').filter(has_text='裏コマンド').wait_for();p.locator('#closeModal').click();mark.focus();p.keyboard.down('Space');p.wait_for_timeout(1100);p.keyboard.up('Space');p.locator('#modalTitle').filter(has_text='裏コマンド').wait_for();print('PASS desktop mouse and keyboard hold',flush=True);b.close()
