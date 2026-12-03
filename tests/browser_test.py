from playwright.sync_api import sync_playwright
from pathlib import Path
import subprocess, time, json, tempfile, os, re, base64, mimetypes
ROOT=Path(__file__).resolve().parents[1]
# Actual browser navigation is disabled in the build environment. Load the same scripts and CSS
# directly into a Chromium document; storage is an in-memory substitute, images are data URLs.
def load(page, storage=None):
 html=(ROOT/'index.html').read_text()
 html=re.sub(r'<link rel="preload"[^>]+>','',html)
 html=html.replace('<link rel="stylesheet" href="style.css?v=0.3.0">','<style>'+(ROOT/'style.css').read_text()+'</style>')
 assets={f.name:'data:image/png;base64,'+base64.b64encode(f.read_bytes()).decode() for f in (ROOT/'assets/icons').glob('*.png')}
 setup='<script>const __store='+json.dumps(storage or {})+';Object.defineProperty(window,"localStorage",{value:{getItem:k=>__store[k]??null,setItem:(k,v)=>__store[k]=String(v),removeItem:k=>delete __store[k]}});window.__assets='+json.dumps(assets)+';</script>'
 html=html.replace('<script src="data/config.js?v=0.3.0"></script>',setup+'<script src="data/config.js?v=0.3.0"></script>')
 def script(m):
  path=m.group(1).split("?")[0];js=(ROOT/path).read_text()
  if path=='js/ui.js':
   js=js.replace("f=>'assets/icons/'+encodeURIComponent(f)+'?v=0.3.0'","f=>window.__assets[f]||window.__assets['tbc_sord.png']")
  if path=='js/share.js':
   js=js.replace("'assets/icons/'+ch.icon", "window.__assets[ch.icon]").replace("'assets/icons/tbc_sord.png'", "window.__assets['tbc_sord.png']")
  return '<script>'+js+'</script>'
 html=re.sub(r'<script src="([^"]+)"></script>',script,html)
 page.set_content(html,wait_until='load')
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);ctx=b.new_context(viewport={'width':390,'height':844},accept_downloads=True,has_touch=True,is_mobile=True);page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(5000)
 def click(sel):page.locator(sel).first.click()
 def act(a,arg=None):click('[data-act="'+a+'"]'+('' if arg is None else '[data-arg="'+str(arg)+'"]'))
 def modal(t):page.locator('#modalTitle').filter(has_text=t).wait_for();page.locator('#modal').wait_for(state='visible')
 def wait():page.wait_for_timeout(570)
 def close():click('#closeModal');wait()
 def done():act('resolve',0);wait()
 def state(expr):return page.evaluate('YaibaDebug.state'+expr)
 def setup(js):page.evaluate('(()=>{const s=YaibaDebug.state;'+js+';YaibaDebug.render()})()')
 def touchhold(ms):
  el=page.locator('#holdForge');el.scroll_into_view_if_needed();r=el.bounding_box();cdp=ctx.new_cdp_session(page);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':r['x']+r['width']/2,'y':r['y']+r['height']/2}]});page.wait_for_timeout(ms);cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});cdp.detach()
 def clear_notice():
  if state('.pending?.type')=='missionNotice':modal('時の政府');done()
 load(page);assert page.get_by_text('アップデートログ',exact=False).is_visible();act('new');done()
 for _ in range(100):
  if page.locator('#modal').is_visible():
   if page.locator('#modalTitle').inner_text()=='審神者への道':break
   done()
  else:act('next');page.wait_for_timeout(70)
 modal('審神者への道');m=state('.month');close();act('tab','status');assert state('.month')==m;act('reopen');modal('審神者への道');done();modal('審神者名の登録');assert page.locator('.appointment-letter').count()==1
 before=page.evaluate('JSON.stringify(__store)');page.locator('#saniwaName').fill('帽子0821');act('name');modal('裏コマンド');act('devAll');modal('全会話');assert page.locator('#modalBody details').count()==12;act('devMenu');act('devSection','games');act('devRun','mission:investigation_1');modal('特命調査');act('autoPuzzle');modal('特命調査・結果');done();assert page.evaluate('JSON.stringify(__store)')==before;clear_notice();act('devExit');modal('審神者名の登録');assert state('.phase')=='child';print('PASS scout, suspend, appointment letter, isolated developer mode',flush=True)
 page.locator('#saniwaName').fill('試験審神者');act('name');modal('初期刀');act('initial','kashuu_kiyomitsu');modal('初めての鍛刀');touchhold(110);assert state('.pending.type')=='first';touchhold(page.evaluate('Game.holdMs(YaibaDebug.state)')+180);modal('顕現');done();assert state('.swords.length')==2;clear_notice()
 act('tab','swords');id=state('.swords[1].id');act('sword',id);act('near',id);close();assert state('.near')==id;assert page.locator('.bottom-tabs').evaluate('(e)=>getComputedStyle(e).position')=='fixed';assert page.locator('[data-act=tab][data-arg=missions]').count()==0;assert page.locator('[data-act=tab][data-arg=history]').count()==0
 setup('s.missionNotice=null;s.nextAction=s.month;Game.next(s)');modal('今日は何をしようか');assert page.locator('#modalBody .name').first.inner_text()==page.evaluate('Game.get(YaibaDebug.state.near).name');act('dayDuty');act('duty');modal('内番');assert page.locator('#modalBody .speech').count()>=2;done();clear_notice();print('PASS touch hold, near assignment and speech, duty, bottom tabs',flush=True)
 setup("Game.beginEvent(s,EVENTS.find(x=>x.id==='pair'),s.swords[0].id,s.swords[1].id)");modal('当番の合間');act('pairEnter');act('pairAnswer',2);modal('当番の合間・結果');assert page.locator('#modalBody .speech').count()==2;done();clear_notice()
 setup("Game.beginEvent(s,EVENTS.find(x=>x.id==='pair'),s.swords[0].id,s.swords[1].id)");act('pairAnswer',-1);modal('当番の合間・結果');assert page.get_by_text('審神者：二振りの会話を見守った。',exact=True).count();done();clear_notice()
 setup('s.missionNotice=null;s.nextAction=s.month;Game.next(s)');act('dayChat');act('beginChat');act('chatReply',0);act('chatReply',1);assert page.locator('#modalBody .speech').count()==3;act('endChat');wait();clear_notice();print('PASS pair enter/watch and two-round dialogue',flush=True)
 setup('s.offers=[];s.investigationDone=[];s.missionNotice=null;s.experience=10;Game.checkUnlock(s);Game.notice(s)');modal('時の政府より入電');assert page.locator('.government-cut').is_visible();done();act('tab','home');act('mission','investigation_1');act('startMission');modal('特命調査');assert page.locator('.compact-puzzle').is_visible();assert page.locator('#modal').evaluate('(e)=>e.scrollHeight<=e.clientHeight+2');targets=state('.pending.puzzle.target')
 for t in targets:page.locator('[data-act=answer]').filter(has_text=t).first.click()
 act('finishPuzzle');modal('特命調査・結果');done();assert state('.tickets')==1;assert page.locator('[data-act=mission]').count()==0;print('PASS investigation notice, defer, no-scroll puzzle, reward, button removal',flush=True)
 act('tab','home');setup('for(let i=0;i<400;i++)Game.log(s,"追加ログ "+i)');assert page.locator('#logs .entry').count()==state('.logs.length');assert '追加ログ 399' in page.locator('#logs .entry').first.inner_text();assert page.locator('.roster').count()==0;page.evaluate('window.scrollTo(0,document.body.scrollHeight)');setup('Game.log(s,"最新確認")');page.wait_for_timeout(100);assert page.evaluate('window.scrollY')<5;assert '最新確認' in page.locator('.latest-card').inner_text();assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth');page.screenshot(path='/tmp/yaiba-v03-mobile.png');print('PASS reverse journal, automatic new-entry view, mobile width',flush=True)
 act('title');act('resume');assert state('.name')=='試験審神者';assert page.locator('#logs .entry').count()==state('.logs.length');storage=page.evaluate('__store');page.close();page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));load(page,storage);act('resume');assert state('.near')==id;act('tab','status');act('end');act('finish','retire');assert page.locator('.ending').is_visible()
 with page.expect_download() as dl:act('png')
 dl.value.save_as('/tmp/yaiba-v03-ending.png');assert Path('/tmp/yaiba-v03-ending.png').read_bytes()[:8]==b'\x89PNG\r\n\x1a\n';print('PASS title/resume, simulated reload, ending PNG',flush=True)
 page.set_viewport_size({'width':1280,'height':850});assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth');assert not errors,errors;print('PASS desktop width, zero JavaScript page errors',flush=True);b.close()
