from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,accept_downloads=True);p.set_default_timeout(5000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
 p.locator('[data-act=achievements]').click();assert p.locator('.achievement-tile').count()>100;assert p.locator('.achievement-tile.locked').count()==p.locator('.achievement-tile').count();p.locator('#closeModal').click();print('PASS title achievements gray',flush=True)
 for i in range(10):p.locator('#secretTitle').tap()
 p.locator('#modalTitle').filter(has_text='裏コマンド').wait_for();p.locator('[data-act=devProfile]').click();p.locator('#devProfileSelect').select_option('mikazuki_munechika');assert p.locator('#modalTitle').inner_text().startswith('三日月宗近');p.locator('[data-act=devMenu]').click();p.locator('[data-act=devExit]').click();assert p.locator('#secretTitle').is_visible();assert not p.locator('#modal').is_visible();print('PASS ten taps, character profile, exit',flush=True)
 p.locator('[data-act=new]').click();p.locator('[data-act=resolve][data-arg="0"]').first.click()
 p.evaluate("(()=>{const s=YaibaDebug.state;s.month=240;s.pending={type:'initial'};s.rank=0;Game.chooseInitial(s,'kashuu_kiyomitsu');Game.completeForge(s);while(Game.normalCount(s)<Game.capacity(s))Game.summon(s,Game.candidates(s)[0].id);s.spirit=70;s.tickets=9;YaibaDebug.render()})()")
 p.locator('[data-act=tab][data-arg=forge]').click();assert p.locator('[data-act=normal]').is_disabled();assert p.locator('[data-act=special]').first.is_enabled();p.locator('[data-act=special]').first.click();assert p.locator('#modalTitle').inner_text()=='特別鍛刀';assert p.locator('#modalBody').evaluate('(e)=>e.scrollHeight<=e.clientHeight+2');p.locator('#closeModal').click();p.wait_for_timeout(600);print('PASS special enabled at normal cap, compact forge',flush=True)
 p.evaluate("(()=>{let s=YaibaDebug.state;s.pending=null;Game.finish(s,'chapter');YaibaDebug.render()})()")
 dimensions=p.evaluate("async()=>{let b=await Share.image(YaibaDebug.state),i=await createImageBitmap(b);return [i.width,i.height,b.size]}");assert dimensions[1]>dimensions[0] and dimensions[2]>10000,dimensions;print('PASS vertical ending PNG '+str(dimensions),flush=True)
 assert not errors,errors;b.close()
