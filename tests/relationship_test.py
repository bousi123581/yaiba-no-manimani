from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
 p.locator('[data-act=new]').click();p.locator('#closeModal').click()
 p.evaluate('''()=>{let s=YaibaDebug.state;s.month=240;s.rank=4;s.rankKnown=true;s.pending={type:'initial'};Game.chooseInitial(s,'kashuu_kiyomitsu');Game.completeForge(s);s.pending=null;s.month+=120;let x=s.swords[0];x.affection=x.trust=100;x.bondStage=2;s.missionNotice=null;YaibaDebug.render()}''')
 p.locator('[data-act=tab][data-arg=swords]').click();p.locator('[data-act=sword][data-arg=kashuu_kiyomitsu]').first.click();p.locator('[data-act=relationship]').click();p.locator('dialog.story-modal').wait_for(state='visible');assert '関係性の転機' in p.locator('#modalTitle').inner_text();p.locator('[data-act=resolve][data-arg="0"]').click();p.locator('[data-act=resolve][data-arg="0"]').click();p.wait_for_timeout(600)
 assert p.evaluate('YaibaDebug.state.swords[0].relationship.route')=='loyal';p.evaluate('''()=>{let s=YaibaDebug.state;s.month+=12;YaibaDebug.render()}''');p.locator('[data-act=sword][data-arg=kashuu_kiyomitsu]').first.click();p.locator('[data-act=relationship]').click();assert p.locator('.bond-recap').is_visible();p.locator('[data-act=resolve][data-arg="1"]').click();p.locator('[data-act=resolve][data-arg="0"]').click();p.wait_for_timeout(600);assert p.evaluate('YaibaDebug.state.swords[0].relationship.progress')==1
 p.locator('[data-act=sword][data-arg=kashuu_kiyomitsu]').first.click();assert '1/10場面' in p.locator('#modalBody').inner_text();assert not errors,errors;print('PASS relationship proposal, choice, chapter, recap, sword detail; zero JS errors');b.close()
