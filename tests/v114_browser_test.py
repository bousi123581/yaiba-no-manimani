from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(320,568),(390,844),(844,390)]:
  p=b.new_page(viewport={'width':width,'height':height},is_mobile=width<500,has_touch=width<500);p.set_default_timeout(7000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
  storage=p.evaluate('''()=>{let s=Game.create('試験',{},123,{peaceful:true});s.month=240;s.rank=4;s.pending={type:'initial'};Game.chooseInitial(s,'kashuu_kiyomitsu');Game.completeForge(s);s.pending=null;for(let i=0;i<s.swords.length;i++){let x=s.swords[i];x.affection=i?0:35;x.trust=i?0:35;x.joined=234;}Save.write(s);return __store}''');p.close()
  p=b.new_page(viewport={'width':width,'height':height},is_mobile=width<500,has_touch=width<500);p.set_default_timeout(7000);p.on('pageerror',lambda e:errors.append(str(e)));load(p,storage)
  def act(a,arg=None):p.locator(f'[data-act="{a}"]'+(f'[data-arg="{arg}"]' if arg is not None else '')).first.evaluate('(e)=>e.click()')
  def visible(a):p.locator(f'[data-act="{a}"]').first.wait_for(state='visible')
  def bounds():
   r=p.evaluate('''()=>{let b=document.querySelector('#modalBody'),h=document.querySelector('.modal-head'),top=h.getBoundingClientRect().top;b.scrollTop=b.scrollHeight;return {x:b.scrollWidth<=b.clientWidth+2,y:b.lastElementChild.getBoundingClientRect().bottom<=b.getBoundingClientRect().bottom+2,h:Math.abs(top-h.getBoundingClientRect().top)<1}}''');assert all(r.values()),r
  assert p.locator('#app [data-act="novelCatalogue"]').count()==0
  act('resume');visible('readingPick');assert p.locator('[data-act="readingPick"]').count()==2;assert p.locator('#modalTitle').inner_text()=='赤い糸の先';bounds()
  before=p.evaluate('JSON.stringify(YaibaDebug.state.swords)');act('readingPick','kashuu_kiyomitsu:book');visible('novelFocus');bounds();act('novelFocus','0');visible('novelFinish');bounds();act('novelFinish');assert not p.locator('#modal').evaluate('(e)=>e.open');assert p.evaluate('JSON.stringify(YaibaDebug.state.swords)')==before
  assert p.evaluate("Novel.progress('kashuu_kiyomitsu').completed.includes(0)");assert p.evaluate("YaibaDebug.state.readerTrack.book")=='kashuu_kiyomitsu'
  act('play');second=p.evaluate('YaibaDebug.state.swords[1].id');p.evaluate('''()=>{let s=YaibaDebug.state,x=s.swords[1];x.affection=35;x.trust=35;x.joined=s.month-6;s.readerTrack.nextAt=s.month;}''');p.wait_for_timeout(1700);act('next');visible('readingPick');assert p.locator('[data-act="readingPick"]').count()==1;assert p.locator('[data-act="readingPick"]').first.get_attribute('data-arg')==second+':loyal';bounds();act('readingPick',second+':loyal');visible('readingReturn');bounds();act('readingReturn');assert not p.locator('#modal').evaluate('(e)=>e.open')
  # Next eligible chapter appears without a new route selection.
  p.evaluate('YaibaDebug.state.readerTrack.nextAt=YaibaDebug.state.month');p.wait_for_timeout(1700);act('next');visible('novelFocus');act('novelFocus','1');act('novelFinish');assert p.evaluate("Novel.progress('kashuu_kiyomitsu').completed.includes(1)")
  assert not errors,errors;print(f'PASS {width}x{height}: prologue, book selection, unchanged relationship, hidden second book, loyal preview, next chapter, scroll',flush=True);p.close()
 b.close()
