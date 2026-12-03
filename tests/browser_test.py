from playwright.sync_api import sync_playwright
from pathlib import Path
import subprocess, time, json, tempfile, os, re, base64, mimetypes
ROOT=Path(__file__).resolve().parents[1]
# Actual browser navigation is disabled in the build environment. Load the same scripts and CSS
# directly into a Chromium document; storage is an in-memory substitute, images are data URLs.
def load(page, storage=None):
 html=(ROOT/'index.html').read_text()
 html=html.replace('<link rel="stylesheet" href="style.css?v=0.2.0">','<style>'+(ROOT/'style.css').read_text()+'</style>')
 assets={f.name:'data:image/png;base64,'+base64.b64encode(f.read_bytes()).decode() for f in (ROOT/'assets/icons').glob('*.png')}
 setup='<script>const __store='+json.dumps(storage or {})+';Object.defineProperty(window,"localStorage",{value:{getItem:k=>__store[k]??null,setItem:(k,v)=>__store[k]=String(v),removeItem:k=>delete __store[k]}});window.__assets='+json.dumps(assets)+';</script>'
 html=html.replace('<script src="data/config.js?v=0.2.0"></script>',setup+'<script src="data/config.js?v=0.2.0"></script>')
 def script(m):
  path=m.group(1).split("?")[0];js=(ROOT/path).read_text()
  if path=='js/ui.js':
   js=js.replace('assets/icons/${h(c?.icon||\'tbc_sord.png\')}', '${h(window.__assets[c?.icon]||window.__assets["tbc_sord.png"])}').replace("im.src='assets/icons/tbc_sord.png'", "im.src=window.__assets['tbc_sord.png']")
  if path=='js/share.js':
   js=js.replace("'assets/icons/'+ch.icon", "window.__assets[ch.icon]").replace("'assets/icons/tbc_sord.png'", "window.__assets['tbc_sord.png']")
  return '<script>'+js+'</script>'
 html=re.sub(r'<script src="([^"]+)"></script>',script,html)
 page.set_content(html,wait_until='load')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);ctx=b.new_context(viewport={'width':390,'height':844},accept_downloads=True,has_touch=True,is_mobile=True);page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(6000)
 def click(sel):page.locator(sel).first.click()
 def waitmodal(title):page.locator('#modalTitle').filter(has_text=title).wait_for();page.locator('#modal').wait_for(state='visible')
 def closemodal():click('#closeModal');page.wait_for_timeout(550)
 def hold(ms):
  page.locator('#holdForge').scroll_into_view_if_needed();r=page.locator('#holdForge').bounding_box();page.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);page.mouse.down();page.wait_for_timeout(ms);page.mouse.up()
 def touchhold(ms):
  page.locator('#holdForge').scroll_into_view_if_needed();r=page.locator('#holdForge').bounding_box();cdp=ctx.new_cdp_session(page);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':r['x']+r['width']/2,'y':r['y']+r['height']/2}]});page.wait_for_timeout(ms);cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});cdp.detach()
 def result():waitmodal('顕現');click('[data-act=close]');page.wait_for_timeout(550)
 load(page);click('[data-act=new]');click('[data-act=resolve]');page.wait_for_timeout(550)
 for i in range(70):
  if page.locator('#modal').is_visible():
   t=page.locator('#modalTitle').inner_text()
   if t=='審神者への道':break
   click('[data-act=resolve]');page.wait_for_timeout(550)
  else:click('[data-act=next]');page.wait_for_timeout(100)
 waitmodal('審神者への道');assert page.locator('.scout-art').is_visible();m=page.evaluate('YaibaDebug.state.month');closemodal();assert page.locator('[data-act=reopen]').is_visible();click('[data-act=tab][data-arg=status]');assert page.locator('.status-content').first.is_visible();page.wait_for_timeout(2800);assert page.evaluate('YaibaDebug.state.month')==m;click('[data-act=reopen]');waitmodal('審神者への道');click('[data-act=resolve][data-arg="0"]');assert not page.locator('#modal').is_visible();page.wait_for_timeout(180);assert not page.locator('#modal').is_visible();waitmodal('審神者名の登録');page.locator('#saniwaName').fill('テスト審神者');click('[data-act=name]');waitmodal('初期刀を選ぶ');click('[data-act=initial][data-arg=kashuu_kiyomitsu]');waitmodal('初めての鍛刀');hold(130);assert page.evaluate('YaibaDebug.state.pending.type')=='first';touchhold(1600);result();assert page.evaluate('YaibaDebug.state.swords.length')==2;print('PASS childhood, scout art, suspend/resume, name, first forge hold and safe release')
 click('[data-act=tab][data-arg=forge]');assert not page.locator('[data-act=special]').count();r=page.evaluate('YaibaDebug.state.resources');click('[data-act=normal]');hold(100);waitmodal('鍛刀結果');click('[data-act=close]');page.wait_for_timeout(550);assert page.evaluate('YaibaDebug.state.resources')==r-50;assert page.evaluate('YaibaDebug.state.swords.length')==2;click('[data-act=normal]');hold(1600);result();assert page.evaluate('YaibaDebug.state.swords.length')==3;print('PASS normal hold failure/success, hidden special forge')
 # Engine-controlled test setup to force level transition (not an ordinary player action).
 page.evaluate('YaibaDebug.state.experience=0;YaibaDebug.state.offers=[];YaibaDebug.state.missionUnlocked=false;YaibaDebug.render()');click('[data-act=tab][data-arg=missions]');assert page.get_by_text('審神者Lv.3で解放されます。').is_visible();page.evaluate('YaibaDebug.state.experience=10;Game.checkUnlock(YaibaDebug.state);YaibaDebug.render()');
 for mid in ['report','sortie','history']:
  if mid=='history':page.evaluate("Game.offer(YaibaDebug.state,'history');YaibaDebug.render()")
  click(f'[data-act=mission][data-arg={mid}]');click('[data-act=startMission]');targets=page.evaluate('YaibaDebug.state.pending.puzzle.target');assert targets
  for a in targets:page.locator('[data-act=answer]').filter(has_text=a).first.click()
  click('[data-act=finishPuzzle]');waitmodal('結果');click('[data-act=close]');page.wait_for_timeout(550)
 assert page.evaluate('YaibaDebug.state.tickets')==3;click('[data-act=tab][data-arg=forge]');target=page.locator('[data-act=special]').first.get_attribute('data-arg');click('[data-act=special]');hold(1600);result();assert page.evaluate('(id)=>YaibaDebug.state.swords.some(x=>x.id===id)',target);assert page.evaluate('YaibaDebug.state.tickets')==0;print('PASS level gate, report/sortie/history puzzles, exact special forge')
 page.evaluate("YaibaDebug.state.nextAction=YaibaDebug.state.month;Game.next(YaibaDebug.state);YaibaDebug.render()");waitmodal('今日は何をしようか');click('[data-act=dayChat]');click('[data-act=beginChat]');click('[data-act=chatReply][data-arg="0"]');click('[data-act=chatReply][data-arg="1"]');assert page.locator('.chat-thread .speech').count()==3;click('[data-act=endChat]');page.wait_for_timeout(550);page.evaluate("YaibaDebug.state.nextAction=YaibaDebug.state.month;Game.next(YaibaDebug.state);YaibaDebug.render()");click('[data-act=dayDuty]');click('[data-act=duty]');page.wait_for_timeout(550);assert not page.evaluate('YaibaDebug.state.pending');print('PASS turn action, multi-turn conversation, duty')
 click('[data-act=tab][data-arg=home]');page.evaluate("for(let i=0;i<400;i++)Game.log(YaibaDebug.state,'追加ログ '+i);YaibaDebug.render()");assert page.locator('#logs .entry').count()==page.evaluate('YaibaDebug.state.logs.length');click('[data-act=logFirst]');assert page.evaluate('document.getElementById("logs").scrollTop')==0;click('[data-act=title]');assert page.locator('[data-act=resume]').is_visible();click('[data-act=resume]');assert page.evaluate('YaibaDebug.state.name')=='テスト審神者';assert page.locator('#logs .entry').count()>400;assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth');page.screenshot(path='/tmp/yaiba-v02-mobile.png',full_page=True);print('PASS full logs, title/resume, mobile width')
 storage=page.evaluate('__store');page.close();page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));load(page,storage);click('[data-act=resume]');assert page.evaluate('YaibaDebug.state.swords.length')==4;click('[data-act=tab][data-arg=status]');page.locator('#tabContent details').last.locator('summary').click();page.locator('#tabContent [data-act=save]').click();
 with page.expect_download() as d:click('[data-act=export]')
 backup=Path('/tmp/yaiba-v02-save.json');d.value.save_as(backup);assert json.loads(backup.read_text())['save']['name']=='テスト審神者';closemodal();page.locator('#importFile').set_input_files(str(backup));page.wait_for_timeout(550);assert page.evaluate('YaibaDebug.state.swords.length')==4;print('PASS mock reload and JSON export/import')
 click('[data-act=tab][data-arg=status]');page.locator('#tabContent [data-act=end]').click();click('[data-act=finish][data-arg=retire]');assert page.locator('.ending').is_visible()
 with page.expect_download() as d:click('[data-act=png]')
 png=Path('/tmp/yaiba-v02-ending.png');d.value.save_as(png);assert png.read_bytes()[:8]==b'\x89PNG\r\n\x1a\n';click('[data-act=newLegacy]');click('[data-act=confirmLegacy]');assert page.evaluate('Object.keys(YaibaDebug.state.legacy).length')==4;print('PASS ending PNG and next-life legacy')
 page.set_viewport_size({'width':1280,'height':850});assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth');assert not errors,errors;print('PASS desktop width, zero JS errors (inline harness)');b.close()
