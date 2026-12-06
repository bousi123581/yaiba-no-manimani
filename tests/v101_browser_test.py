from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
exec((ROOT/'tests/browser_test.py').read_text().split('with sync_playwright() as w:')[0])
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);p.set_default_timeout(5000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));load(p)
 for _ in range(10):p.locator('#secretTitle').tap()
 p.locator('[data-act=devProfile]').click();p.locator('#devProfileSelect').select_option('hizen_tadahiro');p.locator('summary').filter(has_text='新規関係深化候補 1').click();p.locator('[data-act=devRun][data-arg="loyalVariant:hizen_tadahiro:4:0"]').click();assert p.locator('#modalTitle').inner_text()=='余った握り飯';p.locator('[data-act=resolve][data-arg="1"]').click();assert '飯くらい落ち着いて食えるようにしろよ' in p.locator('#modalBody').inner_text();assert '関係性：我が忠臣' in p.locator('#modalBody').inner_text();print('PASS profile -> exact variant -> second choice -> unique closing',flush=True)
 # Directly create ending in the isolated sandbox; all pages expanded in exported clone.
 p.evaluate("(()=>{let s=YaibaDebug.state;s.pending=null;Game.finish(s,'chapter');YaibaDebug.render()})()")
 out=p.evaluate("async()=>{let x=YaibaEndingExport(),n=x.root.querySelectorAll('.life-epilogue').length,expected=YaibaDebug.state.ending.epilogue.length,b=await Share.image(YaibaDebug.state),i=await createImageBitmap(b),c=document.createElement('canvas');c.width=i.width;c.height=i.height;let ctx=c.getContext('2d');ctx.drawImage(i,0,0);let data=ctx.getImageData(0,0,i.width,i.height).data;let distinct=new Set();for(let j=0;j<data.length;j+=4096)distinct.add(data[j]+','+data[j+1]+','+data[j+2]);return {n,expected,mode:Share.lastImageMode,width:i.width,height:i.height,colors:distinct.size,size:b.size}}")
 assert out['n']==out['expected'] and out['mode']=='dom' and out['height']>out['width'] and out['colors']>30 and out['size']>10000,out;print('PASS full ending DOM PNG '+str(out),flush=True)
 assert not errors,errors;b.close()
