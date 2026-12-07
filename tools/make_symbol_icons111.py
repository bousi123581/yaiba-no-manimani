"""Original geometric identification badges, not character portraits or official crests."""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import math
ROOT=Path(__file__).resolve().parents[1]
fontfile='/usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc'
items=[
('mutsunokami_yoshiyuki','陸奥','#a77b55'),('sasanuki','笹貫','#477d77'),('tsurumaru_kuninaga','鶴丸','#8494ac'),('ookurikara','伽羅','#795c64'),('tomoegata_naginata','巴形','#8b83a3'),('ookanehira','大包','#a85e54'),('imanotsurugi','今剣','#8c776e'),('souza_samonji','宗三','#b47b8f'),('shokudaikiri_mitsutada','燭台','#6d7686'),('uguisumaru','鶯丸','#768a5a'),('mikazuki_munechika','三日','#526e99'),('goke_kanemitsu','後家','#a78a58'),('himetsuru_ichimonji','姫鶴','#9f83a0'),('ichimonji_norimune','則宗','#8c806a'),('nansen_ichimonji','南泉','#a9814c'),('yamanbagiri_chougi','長義','#6f8fa9'),('samidare_gou','五月','#617f98'),('murakumo_gou','村雲','#92819e'),('buzen_gou','豊前','#89795d'),('yamatonokami_yasusada','安定','#6d91a6'),('izuminokami_kanesada','和泉','#a56a76'),('horikawa_kunihiro','堀川','#657b9c')]
for i,(id,name,color) in enumerate(items):
 size=384; im=Image.new('RGB',(size,size),'#faf5ee');d=ImageDraw.Draw(im);cx=cy=size//2
 d.ellipse((13,13,371,371),fill='#f3ece3',outline=color,width=4);d.ellipse((30,30,354,354),outline=color,width=2)
 for j in range(8):
  a=(j*math.pi/4)+(i%4)*math.pi/16; x=cx+146*math.cos(a);y=cy+146*math.sin(a)
  d.polygon([(x+7*math.cos(a+t*math.pi/2),y+7*math.sin(a+t*math.pi/2)) for t in range(4)],fill=color)
 d.rounded_rectangle((64,112,320,272),radius=36,fill='#fffaf3',outline=color,width=3)
 font=ImageFont.truetype(fontfile,94,index=0);d.text((cx,cy-4),name,font=font,fill=color,anchor='mm')
 d.line((140,294,244,294),fill=color,width=3)
 im.resize((192,192),Image.Resampling.LANCZOS).save(ROOT/'assets/icons'/f'{id}_badge.png',optimize=True)
