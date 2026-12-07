from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 dims=[(320,568),(390,844),(844,390)]
 if os.environ.get('V110_SIZE'):dims=[tuple(map(int,os.environ['V110_SIZE'].split('x')))]
 for width,height in dims:
  ctx=b.new_context(viewport={'width':width,'height':height},has_touch=width<500,is_mobile=width<500,accept_downloads=True);p=ctx.new_page();p.set_default_timeout(10000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
  def act(a,arg=None):
   sel=f'[data-act="{a}"]'+('' if arg is None else f'[data-arg="{arg}"]');p.locator(sel).first.evaluate('(e)=>e.click()')
  id='jikkyuu_mitsutada'
  act('novelCatalogue');act('novelOpen',id);assert p.locator('#modalTitle').inner_text()=='花の名前を覚えて';act('novelFocus','1');assert p.locator('.novel-selected').count()==1;act('novelFinish');p.locator('#closeModal').click()
  assert p.evaluate(f"!!Save.achievements()['story:{id}:stage1']");assert p.evaluate(f"Novel.progress('{id}').completed.includes(0)");assert not p.evaluate('!!Save.read()')
  with p.expect_download() as d:act('exportAll')
  path=d.value.path();backup=json.loads(Path(path).read_text());assert backup['save'] is None;assert backup['reading']['characters'][id]['completed']==['花の名前を覚えて'];assert backup['achievements']['story:'+id+':stage1']['source']=='reading'
  p.evaluate('localStorage.removeItem("yaiba-novel-reader-v1");localStorage.removeItem(CFG.saveKey+"-achievements")');p.locator('#importFile').set_input_files(path);p.wait_for_function("Novel.progress('jikkyuu_mitsutada').completed.includes(0)");p.wait_for_function("!!document.querySelector('#app [data-act=novelCatalogue]') && !document.querySelector('#modal').open");assert p.locator('#app [data-act="novelCatalogue"]').count()==1;assert p.evaluate(f"!!Save.achievements()['story:{id}:stage1']")
  before=p.evaluate('JSON.stringify(__store)');p.locator('#secretMark').click(delay=1100);act('devSection','profiles');act('devProfile',id);act('devProfileTab','romance')
  total=0;choices=0
  for id in p.evaluate('Novel.ids'):
   p.locator('#devProfileSelect').select_option(id)
   r=p.evaluate('''({id,full})=>{
    const modal=document.querySelector('#modal'),body=document.querySelector('#modalBody');
    const click=(a,arg)=>{const el=[...body.querySelectorAll('[data-act]')].find(e=>e.dataset.act===a&&(arg==null||e.dataset.arg===String(arg)));if(!el)throw Error(a+':'+arg);el.click()};
    const fit=()=>{const head=modal.querySelector('.modal-head'),top=head.getBoundingClientRect().top;body.scrollTop=body.scrollHeight;return modal.open&&modal.getBoundingClientRect().bottom<=innerHeight-7&&body.scrollWidth<=body.clientWidth+2&&body.lastElementChild.getBoundingClientRect().bottom<=body.getBoundingClientRect().bottom+2&&body.scrollTop>=body.scrollHeight-body.clientHeight-2&&Math.abs(top-head.getBoundingClientRect().top)<1};
    const scenes=Novel.data[id];const all=scenes.map((s,i)=>({s,i}));const primary=all.filter(x=>x.s.kind==='milestone');const variants=all.filter(x=>x.s.kind==='variant');const daily=all.filter(x=>x.s.kind==='daily');const sample=full?[primary[0],variants[0],variants.at(-1),daily.at(-1)]:[variants[2]];
    if(body.querySelectorAll('.dev-detail').length!==scenes.length)throw Error('detail count '+id);
    let choices=0;for(const {s:sc,i} of sample){const det=body.querySelectorAll('.dev-detail')[i];det.open=true;const outcomes=[0,1,2].map(j=>Novel.outcome(sc,j));if(!det.textContent.includes(outcomes[2].text.replace(/\\n+/g,'')))throw Error('missing outcome '+id);click('novelChapter',id+':'+i);if(document.querySelector('#modalTitle').textContent!==sc.title||body.querySelectorAll('[data-act=novelFocus]').length!==3||!fit())throw Error('scene '+id+':'+i);
      for(let f=0;f<3;f++){click('novelFocus',f);const t=body.querySelector('.novel-paper').textContent;const expected=outcomes[f].text.replace(/\\n+/g,'');if(!t.includes(expected)||!fit())throw Error('focus '+id+':'+i+':'+f);choices++;if(f<2)click('novelFocus',-1);}click('novelFinish');if(!document.querySelector('#devProfileSelect'))throw Error('return '+id);}
    return {total:sample.length,choices};}''',{'id':id,'full':width==320})
   total+=r['total'];choices+=r['choices']
  p.locator('#closeModal').click();assert p.evaluate('JSON.stringify(__store)')==before;assert not errors,errors;print(f'PASS {width}x{height}: {total} representative scenes, {choices} outcomes, 28 profiles, scroll, sandbox isolation, reading-only download/import',flush=True);ctx.close()
 b.close()
