from pathlib import Path
from playwright.sync_api import sync_playwright
# reuse the same isolated loader as the regression suite (without running it)
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 ctx=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 load(page);page.locator('#settingsBtn').click();assert page.locator('#themeSelect').is_visible();a=page.locator('.bug-contact a');assert a.get_attribute('href')=='https://x.com/kaburimono_cos?s=11';assert a.get_attribute('target')=='_blank';page.locator('#themeSelect').select_option('dark');assert page.locator('html').get_attribute('data-theme')=='dark';assert page.evaluate('__store["yaiba-manimani-theme"]')=='dark';store=page.evaluate('__store');page.close();page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));load(page,store);assert page.locator('html').get_attribute('data-theme')=='dark';page.locator('#settingsBtn').click();page.locator('#themeSelect').select_option('light');page.locator('#closeModal').click();page.wait_for_timeout(400);page.screenshot(path='/tmp/yaiba08-title.png');print('PASS title theme/contact, persisted preference, title image',flush=True)
 page.locator('[data-act=new]').click();page.locator('#closeModal').click();page.locator('[data-act=tab][data-arg=swords]').click();assert '就任後' in page.locator('#tabContent').inner_text();print('PASS catalogue tab visible before appointment',flush=True)
 page.evaluate('''()=>{let s=YaibaDebug.state;s.month=240;s.rank=3;s.rankKnown=true;s.pending={type:'initial'};Game.chooseInitial(s,'kashuu_kiyomitsu');Game.completeForge(s);s.pending=null;s.name='千歳';s.spirit=76;for(let id of ['jikkyuu_mitsutada','hizen_tadahiro'])if(!s.swords.some(x=>x.id===id))Game.summon(s,id);Game.log(s,'庭の花が咲いた。近侍と庭を眺めながらお茶を飲んだ。');YaibaDebug.render()}''')
 page.locator('[data-act=tab][data-arg=home]').click();assert page.locator('.bottom-tabs button').count()==4
 for width,height in [(320,568),(375,667),(390,844),(430,932),(1280,850)]:
  page.set_viewport_size({'width':width,'height':height})
  for tab in ['home','swords','forge','status']:
   nav=page.locator(f'.bottom-tabs [data-arg={tab}]');assert nav.is_visible();r=nav.bounding_box();assert r['x']>=-1 and r['x']+r['width']<=width+1 and r['y']+r['height']<=height+1,(width,tab,r);nav.click();assert nav.get_attribute('aria-current')=='page';assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(width,tab)
 print('PASS four fixed navigation tabs, 5 viewport sizes, no horizontal overflow',flush=True)
 page.set_viewport_size({'width':390,'height':844});page.locator('[data-act=tab][data-arg=home]').click();page.evaluate('()=>{let s=YaibaDebug.state;s.month=240;YaibaDebug.render()}');page.wait_for_timeout(800);page.screenshot(path='/tmp/yaiba08-light.png')
 page.locator('[data-act=openSettings]').click();page.locator('#themeSelect').select_option('dark');page.locator('#closeModal').click();page.wait_for_timeout(800);page.screenshot(path='/tmp/yaiba08-dark.png')
 colors=[];arts=[]
 for m in [240,243,246,249]:
  page.evaluate(f'()=>{{YaibaDebug.state.month={m};YaibaDebug.render()}}');colors.append(page.locator('body').evaluate('(e)=>getComputedStyle(e).getPropertyValue("--accent")'));arts.append(page.locator('body').evaluate('(e)=>getComputedStyle(e,"::before").backgroundImage'))
 assert len(set(colors))==4 and len(set(arts))==4;print('PASS distinct four seasonal palettes and decorations in dark theme',flush=True)
 page.evaluate("()=>{let s=YaibaDebug.state;s.pending={type:'day',who:s.near,text:Game.nearLine(s,'nearDay')};YaibaDebug.render()}");page.locator('[data-act=reopen]').click();page.locator('dialog.talk-modal').wait_for(state='visible');assert page.locator('#modalBody .bubble').evaluate('(e)=>getComputedStyle(e).fontFamily').find('Mincho')>=0;assert page.locator('#modalBody button.choice').first.evaluate('(e)=>getComputedStyle(e).fontFamily').find('Gothic')>=0;page.screenshot(path='/tmp/yaiba08-talk.png');page.evaluate("()=>{let s=YaibaDebug.state;s.pending={type:'day'};s.swords.find(x=>x.id===s.near).affection=90;Game.beginBond(s,s.near);YaibaDebug.render()}");page.locator('dialog.story-modal').wait_for(state='visible');page.wait_for_timeout(550);page.screenshot(path='/tmp/yaiba08-story.png');assert not errors,errors;print('PASS differentiated modal typography and zero page errors',flush=True);b.close()
