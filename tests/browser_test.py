from playwright.sync_api import sync_playwright
from pathlib import Path
import subprocess, time, json, tempfile, os, re, base64, mimetypes
ROOT=Path(__file__).resolve().parents[1]
# Actual browser navigation is disabled in the build environment. Load the same scripts and CSS
# directly into a Chromium document; storage is an in-memory substitute, images are data URLs.
def load(page, storage=None):
 html=(ROOT/'index.html').read_text()
 html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+(ROOT/'style.css').read_text()+'</style>')
 assets={f.name:'data:image/png;base64,'+base64.b64encode(f.read_bytes()).decode() for f in (ROOT/'assets/icons').glob('*.png')}
 setup='<script>const __store='+json.dumps(storage or {})+';Object.defineProperty(window,"localStorage",{value:{getItem:k=>__store[k]??null,setItem:(k,v)=>__store[k]=String(v),removeItem:k=>delete __store[k]}});window.__assets='+json.dumps(assets)+';</script>'
 html=html.replace('<script src="data/config.js"></script>',setup+'<script src="data/config.js"></script>')
 def script(m):
  js=(ROOT/m.group(1)).read_text()
  if m.group(1)=='js/ui.js':
   js=js.replace('assets/icons/${h(c?.icon||\'tbc_sord.png\')}', '${h(window.__assets[c?.icon]||window.__assets["tbc_sord.png"])}').replace("im.src='assets/icons/tbc_sord.png'", "im.src=window.__assets['tbc_sord.png']")
  if m.group(1)=='js/share.js':
   js=js.replace("'assets/icons/'+ch.icon", "window.__assets[ch.icon]").replace("'assets/icons/tbc_sord.png'", "window.__assets['tbc_sord.png']")
  return '<script>'+js+'</script>'
 html=re.sub(r'<script src="([^"]+)"></script>',script,html)
 page.set_content(html,wait_until='load')
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); ctx=b.new_context(viewport={'width':390,'height':844},accept_downloads=True); page=ctx.new_page(); errors=[]; failed=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('response',lambda r:failed.append((r.status,r.url)) if r.status>=400 else None)
  load(page); page.locator('#newName').fill('テスト審神者');page.get_by_role('button',name='新しい人生を始める').click();page.get_by_role('button',name='年月を進める').click()
  for i in range(45):
   if page.locator('#modalTitle').inner_text()=='審神者への道' and page.locator('#modal').is_visible():break
   page.get_by_role('button',name='次へ',exact=True).click()
  page.get_by_role('button',name='就任を受け入れる').click();page.locator('[data-act=initial][data-arg=kashuu_kiyomitsu]').click();page.get_by_role('button',name='初鍛刀を行う').click();assert page.evaluate('YaibaDebug.state.swords.length')==2
  print('PASS mobile birth to appointment and first forge')
  page.screenshot(path=str(Path(tempfile.gettempdir())/'yaiba-mobile-preview.png'),full_page=True)
  page.locator('[data-act=tab][data-arg=forge]').click();page.locator('[data-act=normal]').click();page.get_by_role('button',name='本丸に戻る').click();assert page.evaluate('YaibaDebug.state.swords.length')==3
  page.locator('[data-act=tab][data-arg=missions]').click();page.locator('[data-act=mission][data-arg=report]').click();page.locator('[data-act=startMission]').click();page.locator('[data-act=finishPuzzle]').click();page.get_by_role('button',name='本丸へ戻る').click();assert page.evaluate('YaibaDebug.state.tickets')==1
  # Create two additional mission offers through game engine to test exact path, rather than waiting years.
  page.evaluate("Game.offer(YaibaDebug.state,'history');Game.offer(YaibaDebug.state,'expedition');YaibaDebug.render()")
  for mid in ['history','expedition']:
   page.locator(f'[data-act=mission][data-arg={mid}]').click();page.locator('[data-act=startMission]').click();targets=page.evaluate('YaibaDebug.state.pending.puzzle.target');
   for a in targets:page.locator('[data-act=answer]').filter(has_text=a).first.click()
   page.locator('[data-act=finishPuzzle]').click();page.get_by_role('button',name='本丸へ戻る').click()
  assert page.evaluate('YaibaDebug.state.tickets')==3
  page.locator('[data-act=tab][data-arg=forge]').click();target=page.locator('[data-act=special]').first.get_attribute('data-arg');page.locator('[data-act=special]').first.click();page.get_by_role('button',name='本丸に戻る').click();assert page.evaluate('(id)=>YaibaDebug.state.swords.some(x=>x.id===id)',target);assert page.evaluate('YaibaDebug.state.tickets')==0
  print('PASS manual forge, 3 government missions, exact special forge')
  page.locator('[data-act=tab][data-arg=swords]').click();page.locator('[data-act=sword]').first.click();page.get_by_role('button',name='雑談する').click();assert page.locator('#talkResult .bubble').inner_text();page.locator('#closeModal').click();storage=page.evaluate('__store');page.close();page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));load(page,storage);assert page.evaluate('YaibaDebug.state.swords.length')==4
  page.locator('#settingsBtn').click();page.locator('[data-setting=stats]').check();page.locator('#closeModal').click();assert page.evaluate('YaibaDebug.state.settings.stats')
  page.get_by_role('button',name='セーブ・バックアップ').click();
  with page.expect_download() as d:page.get_by_role('button',name='JSONを書き出す').click()
  backup=Path(tempfile.gettempdir())/'yaiba-test-save.json';d.value.save_as(backup);assert json.loads(backup.read_text())['save']['name']=='テスト審神者';page.locator('#closeModal').click();page.locator('#importFile').set_input_files(str(backup));page.wait_for_timeout(200);assert page.evaluate('YaibaDebug.state.swords.length')==4
  print('PASS conversation, simulated reload (mock storage), stats, JSON download/import')
  page.get_by_role('button',name='任意の節目で終了').click();page.get_by_role('button',name='円満引退').click();assert page.locator('.ending').is_visible()
  with page.expect_download() as d:page.get_by_role('button',name='PNG画像を保存').click()
  png=Path(tempfile.gettempdir())/'yaiba-test-ending.png';d.value.save_as(png);assert png.read_bytes()[:8]==b'\x89PNG\r\n\x1a\n'
  page.get_by_role('button',name='縁を引き継ぎ、新しい人生へ').click();page.locator('#legacyName').fill('次の審神者');page.get_by_role('button',name='縁を引き継いで開始').click();assert page.evaluate('Object.keys(YaibaDebug.state.legacy).length')==4
  print('PASS ending, PNG export, legacy transfer')
  page.locator('[data-act=resolve]').click();page.set_viewport_size({'width':1280,'height':850});page.screenshot(path=str(Path(tempfile.gettempdir())/'yaiba-desktop-preview.png'),full_page=True);assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth')
  print('PASS desktop layout; no horizontal overflow');assert not errors,errors;assert not failed,failed;print('PASS zero browser JS errors (inline harness)');b.close()
finally:pass
