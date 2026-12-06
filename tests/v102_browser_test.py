from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);p.set_default_timeout(5000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
 p.locator('#secretMark').click(delay=1100)
 p.locator('[data-act=devProfile]').click();p.locator('#devProfileSelect').select_option('mikazuki_munechika');p.locator('summary').filter(has_text='第三者視点の恋刀物語').click();p.locator('[data-act=devRun][data-arg="romancePreview:mikazuki_munechika:2"]').click()
 assert p.locator('#modalTitle').inner_text()=='月とは別の約束';text=p.locator('#modalBody').inner_text();assert '別の本丸' in text and '成人女性審神者' in text and '試験本丸' not in text and '三日月宗近' in text
 p.locator('[data-act=resolve][data-arg="1"]').click();assert p.evaluate("YaibaDebug.state.swords.find(x=>x.id==='mikazuki_munechika').romance.stage")==2;assert '急いで結論' in p.locator('#modalBody').inner_text();assert not errors,errors
 print('PASS new story preview, distinct third-person protagonist, manual defer, mobile modal',flush=True);b.close()
