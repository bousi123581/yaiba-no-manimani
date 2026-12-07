from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':320,'height':568},is_mobile=True,has_touch=True);p.set_default_timeout(6000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
 def act(a,arg=None):p.locator(f'[data-act="{a}"]'+(f'[data-arg="{arg}"]' if arg is not None else '')).first.evaluate('(e)=>e.click()')
 before=p.evaluate('JSON.stringify(__store)');p.locator('#secretMark').click(delay=1100);act('devSection','profiles');ids=p.evaluate('Game.chars().map(c=>c.id)')
 for id in ids:
  act('devProfile',id);act('devProfileTab','overview');act('devReadingChoice',id);assert p.locator('[data-act="devReadingPick"]').count()==(1 if id=='imanotsurugi' else 2)
  assert p.locator('#modalTitle').inner_text()==p.evaluate('(id)=>READING_INTROS[id][0]',id);assert p.evaluate('''()=>{let b=document.querySelector('#modalBody');b.scrollTop=b.scrollHeight;return b.scrollWidth<=b.clientWidth+2&&b.lastElementChild.getBoundingClientRect().bottom<=b.getBoundingClientRect().bottom+2}''');act('devReadingPick',id+':loyal');act('devProfile',id);act('devSection','profiles')
 act('devProfile','jikkyuu_mitsutada');act('devProfileTab','romance');act('devReadingChoice','jikkyuu_mitsutada');act('devReadingPick','jikkyuu_mitsutada:book');act('novelFocus','0');act('novelFinish');assert p.locator('.dev-detail').count()==32
 assert p.evaluate('JSON.stringify(__store)')==before;assert not errors,errors;print('PASS all 29 developer prologues, loyalty-only short sword, preview result and no writes',flush=True);b.close()
