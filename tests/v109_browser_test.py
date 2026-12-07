from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in ([(844,390)] if os.environ.get("V109_LANDSCAPE") else [(320,568),(390,844),(844,390)]):
  ctx=b.new_context(viewport={'width':width,'height':height},has_touch=width<500,is_mobile=width<500);p=ctx.new_page();p.set_default_timeout(10000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
  def act(a,arg=None):
   sel=f'[data-act="{a}"]'+('' if arg is None else f'[data-arg="{arg}"]');p.locator(sel).first.evaluate('(e)=>e.click()')
  act('novelCatalogue');act('novelOpen','mikazuki_munechika');act('novelChapters','mikazuki_munechika');act('novelChapter','mikazuki_munechika:1');assert p.locator('#modalTitle').inner_text()=='月の暦';act('novelFocus','1');p.locator('#closeModal').click();act('novelCatalogue');act('novelOpen','mikazuki_munechika');assert p.locator('#modalTitle').inner_text()=='月の暦';assert p.locator('.novel-selected').count()==1;p.locator('#closeModal').click()
  before=p.evaluate('JSON.stringify(__store)');p.locator('#secretMark').click(delay=1100);act('devSection','profiles');act('devProfile','mikazuki_munechika');act('devProfileTab','romance')
  ids=p.evaluate('Novel.ids');count=0;choices=0
  for id in ids:
   p.locator('#devProfileSelect').select_option(id)
   result=p.evaluate('''({id,full,landscape})=>{
    const modal=document.querySelector('#modal'),body=document.querySelector('#modalBody');
    const click=(a,arg)=>{const el=[...body.querySelectorAll('[data-act]')].find(e=>e.dataset.act===a&&(arg==null||e.dataset.arg===String(arg)));if(!el)throw Error(a+':'+arg);el.click()};
    const fit=()=>{const header=modal.querySelector('.modal-head'),top=header.getBoundingClientRect().top;body.scrollTop=body.scrollHeight;return modal.open&&modal.getBoundingClientRect().bottom<=innerHeight-7&&body.scrollWidth<=body.clientWidth+2&&body.lastElementChild.getBoundingClientRect().bottom<=body.getBoundingClientRect().bottom+2&&body.scrollTop>=body.scrollHeight-body.clientHeight-2&&Math.abs(top-header.getBoundingClientRect().top)<1};
    const scenes=Novel.data[id],indices=[];for(let st=1;st<=4;st++){const group=scenes.map((s,i)=>({s,i})).filter(x=>x.s.stage===st);if(full)indices.push(group[0].i);if(!landscape||st===4)indices.push(group[1].i);}
    let choices=0;for(const i of indices){const el=body.querySelectorAll('.dev-detail')[i];if(!el)throw Error('missing detail '+id+':'+i);el.open=true;click('novelChapter',id+':'+i);if(document.querySelector('#modalTitle').textContent!==scenes[i].title||body.querySelectorAll('[data-act=novelFocus]').length!==3||!fit())throw Error('scene '+id+':'+i);for(let f=0;f<3;f++){click('novelFocus',f);if(!body.querySelector('.novel-selected')||!fit())throw Error('focus '+id+':'+i+':'+f);choices++;if(f<2)click('novelFocus',-1);}click('novelFinish');if(!document.querySelector('#devProfileSelect'))throw Error('return '+id);}
    return {count:indices.length,choices};}''',{'id':id,'full':width==320,'landscape':width>height})
   count+=result['count'];choices+=result['choices']
  p.locator('#closeModal').click();assert p.evaluate('JSON.stringify(__store)')==before;assert not errors,errors;print(f'PASS {width}x{height}: {count} scenes, {choices} focus choices, catalogue resume, bottom scroll, developer isolation',flush=True);ctx.close()
 b.close()
