from playwright.sync_api import sync_playwright
from pathlib import Path
import subprocess, time, json, tempfile, os, re, base64, mimetypes
ROOT=Path(__file__).resolve().parents[1]
# Actual browser navigation is disabled in the build environment. Load the same scripts and CSS
# directly into a Chromium document; storage is an in-memory substitute, images are data URLs.
def load(page, storage=None):
 html=(ROOT/'index.html').read_text()
 html=re.sub(r'<link rel="preload"[^>]+>','',html)
 css=(ROOT/'style.css').read_text()
 for asset in [ROOT/'sakura.jpg',*(ROOT/'assets/decor').glob('*.svg')]:
  url='data:'+('image/jpeg' if asset.suffix=='.jpg' else 'image/svg+xml')+';base64,'+base64.b64encode(asset.read_bytes()).decode()
  css=css.replace(str(asset.relative_to(ROOT)),url)
 html=html.replace('<link rel="stylesheet" href="style.css?v=0.9.6">','<style>'+css+'</style>')
 assets={f.name:'data:image/png;base64,'+base64.b64encode(f.read_bytes()).decode() for f in (ROOT/'assets/icons').glob('*.png')}
 setup='<script>const __store='+json.dumps(storage or {})+';Object.defineProperty(window,"localStorage",{value:{getItem:k=>__store[k]??null,setItem:(k,v)=>__store[k]=String(v),removeItem:k=>delete __store[k]}});window.__assets='+json.dumps(assets)+';</script>'
 html=html.replace('<script src="data/config.js?v=0.9.6"></script>',setup+'<script src="data/config.js?v=0.9.6"></script>')
 def script(m):
  path=m.group(1).split("?")[0];js=(ROOT/path).read_text()
  if path=='js/ui.js':
   js=js.replace("f=>'assets/icons/'+encodeURIComponent(f)+'?v=0.9.6'","f=>window.__assets[f]||window.__assets['tbc_sord.png']")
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
 def journey():
  act('journeyAdvance');g=state('.pending.game');assert g;assert page.locator('#modal').evaluate('(e)=>e.scrollHeight<=e.clientHeight+2')
  if g['kind']=='investigation':
   for v in range(3):
    for i,x in enumerate(g['tiles']):
     if x==v:act('journeyChoice',i)
    act('gameContinue')
  elif g['kind']=='battle':
   def search(x,depth):
    if x['shadow']==0:return []
    if not depth or x['ward']==0:return None
    for i,c in enumerate(page.evaluate('MINIGAME_DATA.battle.cards')):
     if x['energy']<c['cost']:continue
     y={'energy':min(7,x['energy']-c['cost']+c.get('charge',0)),'shadow':max(0,x['shadow']-c.get('power',0)),'ward':min(6,x['ward']+c.get('ward',0))-1}
     seq=search(y,depth-1)
     if seq is not None:return [i]+seq
    return None
   seq=search(g,g['maxTurns']);assert seq
   for i in seq:act('journeyChoice',i)
  else:
   from itertools import combinations
   items=page.evaluate('MINIGAME_DATA.expedition.items');best=max((ids for n in range(1,4) for ids in combinations(g['items'],n) if sum(items[i]['weight'] for i in ids)<=6),key=lambda ids:sum(items[i]['value'] for i in ids))
   for i in best:act('journeyChoice',i)
   act('gameContinue')
  assert state('.pending.outcome')=='成功';act('journeyCare',0);modal('帰還後の記録')
 def clear_notice():
  if state('.pending?.type')=='missionNotice':modal('時の政府');done()
 load(page);assert page.get_by_text('アップデートログ',exact=False).is_visible();act('new');done()
 for _ in range(100):
  if page.locator('#modal').is_visible():
   if page.locator('#modalTitle').inner_text()=='審神者への道':break
   done()
  else:act('next');page.wait_for_timeout(70)
 modal('審神者への道');setup("s.scout='yamanbagiri_kunihiro'");assert page.locator('.scout-scene img').count()==0;assert page.locator('.scout-dialogue small').inner_text()=='フードの人物';assert '山姥切国広' not in page.locator('#modalBody').inner_text();m=state('.month');close();act('tab','status');assert state('.month')==m;act('reopen');modal('審神者への道');done();modal('審神者名の登録');assert page.locator('.appointment-letter').count()==1;assert page.locator('.letter-facts div').count()==6
 before=page.evaluate('JSON.stringify(__store)');page.locator('#saniwaName').fill('帽子0821');act('name');modal('裏コマンド');act('devAll');modal('全会話');assert page.locator('#modalBody details').count()==17;act('devMenu');act('devSection','games');act('devRun','mission:investigation_1');modal('特命調査');journey();done();assert page.evaluate('JSON.stringify(__store)')==before;clear_notice();act('devExit');modal('審神者名の登録');assert state('.phase')=='child';print('PASS scout, suspend, appointment letter, isolated developer mode',flush=True)
 page.locator('#saniwaName').fill('試験審神者');act('name');modal('初期刀');act('initial','kashuu_kiyomitsu');modal('初めての鍛刀');touchhold(110);assert state('.pending.type')=='first';touchhold(page.evaluate('Game.holdMs(YaibaDebug.state)')+180);modal('顕現');assert page.locator('.summon-large').count()==1;done();assert state('.swords.length')==2;clear_notice()
 act('tab','swords');id=state('.swords[1].id');act('sword',id);page.get_by_text('個別パラメータを確認',exact=True).click();assert page.get_by_text('好感度',exact=True).is_visible();act('near',id);modal('近侍の任命');assert page.locator('#modalBody').get_by_text(page.evaluate('Game.get(YaibaDebug.state.near).scenes.near'),exact=True).is_visible();done();assert state('.near')==id;assert page.locator('.bottom-tabs').evaluate('(e)=>getComputedStyle(e).position')=='fixed';assert page.locator('[data-act=tab][data-arg=missions]').count()==0;assert page.locator('[data-act=tab][data-arg=history]').count()==0
 setup('s.missionNotice=null;s.nextAction=s.month;Game.next(s)');modal('今日は何をしようか');assert page.locator('#modalBody .name').first.inner_text()==page.evaluate('Game.get(YaibaDebug.state.near).name');act('dayDuty');act('duty');modal('内番');assert page.locator('#modalBody .speech').count()>=2;done();clear_notice();print('PASS touch hold, near assignment and speech, duty, bottom tabs',flush=True)
 setup("Game.beginEvent(s,EVENTS.find(x=>x.id==='pair'),s.swords[0].id,s.swords[1].id)");modal('当番の合間');act('pairEnter');act('pairAnswer',2);modal('当番の合間・結果');assert page.locator('#modalBody .speech').count()==2;done();clear_notice()
 setup("Game.beginEvent(s,EVENTS.find(x=>x.id==='pair'),s.swords[0].id,s.swords[1].id)");act('pairAnswer',-1);modal('当番の合間・結果');assert page.get_by_text('審神者：二振りの会話を見守った。',exact=True).count();done();clear_notice()
 setup('s.missionNotice=null;s.nextAction=s.month;Game.next(s)');act('dayChat');act('beginChat');act('chatReply',0);act('chatReply',1);assert page.locator('#modalBody .speech').count()==3;act('endChat');wait();clear_notice();print('PASS pair enter/watch and two-round dialogue',flush=True)
 setup('s.offers=[];s.investigationDone=[];s.missionNotice=null;s.experience=10;Game.checkUnlock(s);Game.notice(s)');modal('時の政府より入電');assert page.locator('.government-cut').is_visible();done();act('tab','home');act('mission','investigation_1');act('startMission');modal('特命調査');assert page.locator('.compact-puzzle').is_visible();assert page.locator('#modal').evaluate('(e)=>e.scrollHeight<=e.clientHeight+2');journey();done();assert state('.tickets')==1;assert page.locator('[data-act=mission]').count()==0;print('PASS investigation notice, defer, no-scroll puzzle, reward, button removal',flush=True)
 act('tab','home');setup('for(let i=0;i<400;i++)Game.log(s,"追加ログ "+i)');assert page.locator('#logs .entry').count()==state('.logs.length');assert '追加ログ 399' in page.locator('#logs .entry').first.inner_text();assert page.locator('.roster').count()==0;page.evaluate('window.scrollTo(0,document.body.scrollHeight)');setup('Game.log(s,"最新確認")');page.wait_for_timeout(100);assert page.evaluate('window.scrollY')<5;assert '最新確認' in page.locator('.latest-card').inner_text();assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth');page.screenshot(path='/tmp/yaiba-v06-mobile.png');print('PASS reverse journal, automatic new-entry view, mobile width',flush=True)
 act('openSettings');act('title');act('resume');assert state('.name')=='試験審神者';assert page.locator('#logs .entry').count()==state('.logs.length');storage=page.evaluate('__store');page.close();page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));load(page,storage);act('resume');assert state('.near')==id;act('tab','status');act('end');act('finish','retire');assert page.locator('.ending').is_visible()
 with page.expect_download() as dl:act('png')
 dl.value.save_as('/tmp/yaiba-v06-ending.png');assert Path('/tmp/yaiba-v06-ending.png').read_bytes()[:8]==b'\x89PNG\r\n\x1a\n';print('PASS title/resume, simulated reload, ending PNG',flush=True)
 # New event transitions: no native dialog close when choosing, only on final confirmation.
 page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));load(page);assert page.locator('footer').count()==1;assert page.get_by_text('当ゲームはファンが制作した非公式の二次創作ゲームであり、ニトロプラス等の公式の権利者とは関係ありません。',exact=True).count()==1
 assert page.evaluate('getComputedStyle(document.body,"::before").position')=='fixed'
 act('new');done();setup("s.month=36;s.pending={type:'childChoice',id:'trip'}");page.evaluate("window.closedCount=0;document.querySelector('#modal').addEventListener('close',()=>closedCount++)");act('resolve',1);modal('家族とのお出かけ・結果');assert page.evaluate('closedCount')==0;assert page.locator('#modalBody .system.choice').evaluate('(e)=>getComputedStyle(e).textAlign')=='left';done();assert page.evaluate('closedCount')==1
 setup("s.month=240;s.rankKnown=true;s.pending={type:'initial'};Game.chooseInitial(s,'kashuu_kiyomitsu');Game.completeForge(s);s.pending={type:'sortieOffer',mode:'normal'}");modal('通常出陣');act('startJourney');modal('通常出陣');journey();assert page.get_by_text('本丸に戻る',exact=True).is_visible();done();print('PASS v0.5 title, modal continuity, standard sortie, care',flush=True)
 setup("s.pending={type:'sortieOffer',mode:'light'}");modal('軽めの遠征');act('startJourney');journey();done();print('PASS expedition',flush=True)
 act('openSettings');act('title');act('encounters');modal('縁のあった刀');assert page.locator('.encounter-card').count()==17;assert page.locator('.encounter-card.unknown').count()==17-page.evaluate('Save.encounters(YaibaDebug.state).length');assert page.locator('.encounter-card:not(.unknown)').count()>=2;close();print('PASS encounter gallery',flush=True)
 act('resume');act('tab','forge');setup('s.spirit=19');assert page.locator('[data-act=normal]').is_disabled();assert page.get_by_text('霊力不足',exact=False).count();act('tab','status');text=page.locator('#tabContent').inner_text();assert '霊力残量' in text and '結束' in text and '健康' in text;assert all(k not in text for k in ['士気','霊力制御','政府評価','施設段階','霊的状態']);setup("s.pending={type:'day',who:s.near,text:Game.nearLine(s,'nearDay')}");act('resolve',1);modal('穏やかな時間');assert state('.spirit')==39;done();print('PASS v0.6 spirit gate, rest recovery, simplified status',flush=True)
 setup("for(let id of ['tsurumaru_kuninaga','ookurikara'])if(!s.swords.some(x=>x.id===id))Game.summon(s,id);Game.apply(s,{pair:8},'tsurumaru_kuninaga','ookurikara');Game.beginEvent(s,EVENTS.find(x=>x.id==='group_date'),'tsurumaru_kuninaga')");modal('伊達の縁');act('resolve',0);modal('伊達の縁');assert page.locator('#modalBody .speech').count()==2;done();print('PASS v0.6 group conversation and result',flush=True)
 setup("s.spirit=0;s.pending={type:'sortieOffer',mode:'important'}");modal('重要出陣');assert page.get_by_text('不足分は政府が補助',exact=False).is_visible();act('startJourney');assert state('.spirit')==0;journey();done();print('PASS v0.6 essential government spirit support',flush=True)
 # v0.7: test UI and complete flow on the current mobile viewport.
 setup("s.spirit=19;s.pending={type:'day',who:s.near,text:Game.nearLine(s,'nearDay')}");modal('今日は何をしようか');assert page.locator('#modalBody [data-act=normal]').is_disabled();assert '霊力不足' in page.locator('#modalBody [data-act=normal]').inner_text();assert page.locator('#modalBody .bubble').evaluate('(e)=>getComputedStyle(e).backgroundColor')!=page.locator('#modalBody button.choice').first.evaluate('(e)=>getComputedStyle(e).backgroundColor');act('resolve',1);done();clear_notice()
 setup("s.spirit=5;s.health=60;s.lastSpiritWarning=null;s.pending=null;Game.warning(s)");modal('近侍からの休養の提案');act('resolve',0);modal('休養の提案・結果');assert state('.spirit')==35 and state('.health')==65;done();clear_notice()
 setup("s.month+=3;s.spirit=5;s.health=40;s.seed=1;s.lastSpiritWarning=null;s.pending=null;Game.warning(s)");act('resolve',1);modal('休養の提案・結果');act('resolve',0);modal('療養の時期');act('resolve',0);modal('療養の時期・結果');done();clear_notice();print('PASS v0.7 low spirit labels, contrast, rest and illness chain',flush=True)
 setup("for(let c of CHARACTERS)if(!s.swords.some(x=>x.id===c.id))Game.summon(s,c.id);s.swords.forEach(x=>{x.fatigue=0;x.status='通常'});s.swords[2].fatigue=25;s.swords[3].fatigue=50;s.swords[4].fatigue=80;s.swords[4].status='休養中';s.spirit=Game.maxSpirit(s);s.pending={type:'sortieOffer',mode:'normal'}");modal('通常出陣');assert page.locator('.team-picker .fatigue-yellow').count()==1;assert page.locator('.team-picker .fatigue-orange').count()==1;assert page.locator('.team-picker .fatigue-red input').is_disabled();page.locator('.teamCheck:not(:checked):not(:disabled)').first.check();assert page.locator('.teamCheck:checked').count()==3;assert page.locator('.teamCheck:not(:checked):not(:disabled)').count()==0;page.locator('.teamCheck:checked').first.uncheck();assert page.locator('.teamCheck:not(:checked):not(:disabled)').count()>0;act('resolve',1);clear_notice();print('PASS v0.7 fatigue colors and checkbox maximum',flush=True)
 act('tab','swords');assert '所持上限' in page.locator('#tabContent').inner_text();assert '所属' not in page.locator('.quickstats').inner_text();act('sword','kashuu_kiyomitsu');act('bondFocus','kashuu_kiyomitsu');assert state('.bondFocus')=='kashuu_kiyomitsu';close();assert page.locator('.bond-goal').is_visible();act('tab','home');assert page.locator('.bond-goal').count()==0;assert page.locator('[data-act=title]').count()==0
 setup("s.seed=1;s.swords.find(x=>x.id==='kashuu_kiyomitsu').affection=90;s.pending={type:'day',who:s.near,text:Game.nearLine(s,'nearDay')}");act('dayOuting',2);act('beginOuting','kashuu_kiyomitsu|2');modal('万屋への買い出し');act('resolve',0);modal('万屋への買い出し・結果');done();clear_notice();assert state(".swords.find(x=>x.id==='kashuu_kiyomitsu').bondStage")==1
 setup("s.month+=3;s.seed=1;s.pending={type:'day',who:s.near,text:Game.nearLine(s,'nearDay')}");act('dayOuting',2);act('beginOuting','kashuu_kiyomitsu|2');modal('もう一度、出かけよう');assert 'これまで' in page.locator('#modalBody .bond-recap').inner_text();assert '一緒に選ぼう' in page.locator('#modalBody .bond-recap').inner_text();act('resolve',1);done();clear_notice()
 setup("s.month++;s.swords.find(x=>x.id==='kashuu_kiyomitsu').bondStage=4;s.pending={type:'day',who:s.near,text:Game.nearLine(s,'nearDay')}");act('dayOuting',2);act('beginOuting','kashuu_kiyomitsu|2');assert state('.pending.type')=='outing';act('resolve',0);done();clear_notice();assert state(".swords.find(x=>x.id==='kashuu_kiyomitsu').lastOuting")==state('.month');act('openSettings');assert page.locator('#modalBody [data-act=title]').is_visible();act('title');act('encounters');assert page.locator('.encounter-list .encounter-card').count()==17;close();act('resume');print('PASS v0.7 focus, ordered chapters, recap, outing, settings title and list',flush=True)
 page.set_viewport_size({'width':1280,'height':850});assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth');assert not errors,errors;print('PASS desktop width, zero JavaScript page errors',flush=True);b.close()
