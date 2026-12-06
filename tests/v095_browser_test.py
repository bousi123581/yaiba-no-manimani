from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);p.set_default_timeout(5000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p,{'yaiba-manimani-theme':'dark'})
 def act(a,arg=None):p.locator('[data-act="'+a+'"]'+('' if arg is None else '[data-arg="'+str(arg)+'"]')).first.click()
 def state(x):return p.evaluate('YaibaDebug.state'+x)
 def setup(js):p.evaluate('(()=>{const s=YaibaDebug.state;'+js+';YaibaDebug.render()})()')
 p.locator('#settingsBtn').click();assert not p.locator('#themeSelect').count();act('help');assert 'AUTO' in p.locator('#modalBody').inner_text();act('openSettings');p.locator('#closeModal').click();assert p.evaluate('document.documentElement.dataset.theme')=='light';print('PASS help and light-only settings',flush=True)
 act('new');act('resolve',0);setup("s.month=240;s.rank=4;s.rankKnown=true;s.pending={type:'initial'};Game.chooseInitial(s,'kashuu_kiyomitsu');Game.completeForge(s);s.pending=null;s.missionNotice=null;s.nextAction=s.nextEvent=s.nextJourney=s.month+100;CFG.tickMs=100000;s.swords.forEach(x=>{x.affection=x.trust=30;x.bondStage=4})");p.wait_for_timeout(600)
 act('play');assert '停止' in p.locator('[data-act=play]').inner_text();assert not p.locator('#autoCheck').is_checked();setup('Game.routineEvent(s)');assert p.get_by_text('見守る',exact=True).is_visible() and p.get_by_text('話に入る',exact=True).is_visible();act('pairEnter');act('resolve',0);act('resolve',0);assert '停止' in p.locator('[data-act=play]').inner_text();assert state('.pending') is None;act('play');print('PASS manual choices keep playback state, routine pair options',flush=True)
 # Playback and AUTO are independent. AUTO on alone does not progress.
 p.locator('#autoCheck').check();assert '再生' in p.locator('[data-act=play]').inner_text();act('play');setup('Math.random=()=>.1;Game.routineEvent(s)');p.wait_for_timeout(1750);assert state('.pending.type')=='result';assert '見守った' in p.locator('#modalBody').inner_text();p.wait_for_timeout(1650);assert state('.pending') is None;assert '停止' in p.locator('[data-act=play]').inner_text();print('PASS AUTO watch and 1.5-second result',flush=True)
 setup('Math.random=()=>.9;Game.routineEvent(s)');p.wait_for_timeout(1750);assert state('.pending.entered') is True;p.wait_for_timeout(1650);assert state('.pending.type')=='result';p.wait_for_timeout(1650);assert state('.pending') is None;print('PASS AUTO enter and answer',flush=True)
 setup("let x=s.swords[0];x.bondStage=2;x.affection=x.trust=100;s.month+=120;Game.beginRelationship(s,x.id)");p.wait_for_timeout(1800);assert state('.pending.type')=='relationship';assert state('.swords[0].relationship.route') is None;act('resolve',0);p.wait_for_timeout(1700);assert state('.pending.type')=='result';act('resolve',0);assert state('.swords[0].relationship.route')=='loyal';print('PASS important relation and result remain manual',flush=True)
 setup("s.pending={type:'sortieOffer',mode:'normal'}");p.wait_for_timeout(1750);assert state('.pending.type')=='sortieOffer';act('startJourney');act('journeyAdvance');p.wait_for_timeout(1750);assert state('.pending.type')=='journey' and state('.pending.game.history.length')==0;print('PASS mission minigame stays manual',flush=True)
 setup("s.pending=null;s.missionNotice=null;s.settings.auto=false;s.swords.forEach(x=>{x.bondStage=4;x.fatigue=0;x.status='通常'});s.pending={type:'day',who:s.near,text:Game.nearLine(s,'nearDay')}");assert p.get_by_text('現代遠征・万屋',exact=True).is_visible();assert not p.locator('[data-act=dayBond]').count();act('dayOuting',2);act('beginOuting',state('.swords[0].id')+'|2');assert state('.pending.type')=='outing';assert state('.pending.scene') is not None;act('resolve',0);act('resolve',0);act('play');act('tab','swords');assert not p.locator('.observer-card').count();print('PASS merged outing and retired observer UI',flush=True)
 colors=[];edges=[];surfaces=[]
 for m in [240,243,246,249]:
  setup(f's.month={m}');colors.append(p.locator('body').evaluate('(e)=>getComputedStyle(e).getPropertyValue("--accent")'));edges.append(p.locator('body').evaluate('(e)=>getComputedStyle(e).getPropertyValue("--line")'));surfaces.append(p.locator('body').evaluate('(e)=>getComputedStyle(e).getPropertyValue("--paper")'))
 assert len(set(colors))==len(set(edges))==len(set(surfaces))==4
 for width in [320,390,1280]:
  p.set_viewport_size({'width':width,'height':844});assert p.evaluate('document.documentElement.scrollWidth<=window.innerWidth');
 assert not errors,errors;print('PASS 4 seasonal palettes, 3 widths, no JS errors',flush=True);b.close()
