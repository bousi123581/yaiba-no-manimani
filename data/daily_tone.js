/* 日常抽選の内容タグ。重要イベント・効果・既存IDは変更しない。 */
window.DailyTone={target:60,
 pairIntro:['{a}と{b}が「よく使う」と書いた箱を三つ並べている。','{a}と{b}が棚を片付けている。空いた場所より箱の方が多い。','{a}と{b}が道具を整理中。予備の箱まで予備がある。'],
 invites:['mikazuki_munechika','goke_kanemitsu','himetsuru_ichimonji','ichimonji_norimune','nansen_ichimonji','samidare_gou','murakumo_gou','buzen_gou','izuminokami_kanesada','kashuu_kiyomitsu','hizen_tadahiro','tsurumaru_kuninaga','tomoegata_naginata','heshikiri_hasebe','ookanehira','imanotsurugi','shokudaikiri_mitsutada','uguisumaru'],
 routines:[0,1,2,3,4,6,7,9,11,15,18,19],
 events:['surprise_petals','missing_tea','flower_pot','surplus_harvest','bell_wind','extra_rice','mixed_slippers','lost_bookmark','sleepy_cat','too_many_flowers','sunny_blankets','tea_temperature','v101_pair_2','v101_pair_6','v101_pair_7','v1112_pair_1','v1112_pair_2','v1112_pair_5','v1112_pair_9','v1112_pair_11','v1112_pair_15','v1112_pair_16','v1112_pair_23','v1112_pair_18','v1113_pair_1','v1113_pair_2','v1113_pair_3','v1113_pair_4','v1113_pair_6','v1113_pair_7','v1113_pair_8','v1113_pair_9','v1113_pair_12','v1113_pair_15','v1113_pair_20']};
// 元の話題・行動・結末を保つ、短い情景の改稿。
{
 const intro={mikazuki_munechika:'三日月が棚から茶器をいくつも並べている。',goke_kanemitsu:'後家の野菜籠は山盛りだ。',himetsuru_ichimonji:'姫鶴が木陰の椅子を確保していた。',ichimonji_norimune:'則宗が古い帳面を開く。細かい字でびっしりだ。',nansen_ichimonji:'南泉の足元から猫の足跡が続いている。',samidare_gou:'五月雨が雨音に耳を澄ませ、濡れないよう句帳を抱えている。',murakumo_gou:'村雲が座布団を二枚抱え、静かな場所を探している。',buzen_gou:'豊前は庭の道を見るなり歩き出しかけた。',izuminokami_kanesada:'和泉守が得意げに道具を並べている。',kashuu_kiyomitsu:'加州の色見本は、似た赤だけで何枚もある。',hizen_tadahiro:'膳が積まれた台所で、肥前の腹が鳴った。',tsurumaru_kuninaga:'鶴丸が菓子箱を振った。菓子の音ではない。',tomoegata_naginata:'巴形が当番表の空欄をじっと見ている。',heshikiri_hasebe:'長谷部が三つの書類の束を持ってきた。どれも「先に」と書いてある。',ookanehira:'大包平が成果の札を並べた。自分の札がひときわ大きい。',imanotsurugi:'今剣が庭の葉を指して何度も振り返る。',shokudaikiri_mitsutada:'燭台切が献立帳を開く。候補が多すぎて頁が閉じない。',uguisumaru:'鶯丸が茶器を二つ並べた。もう座っている。'};
 for(const [id,text] of Object.entries(intro))DAILY1111.invitations[id][1]=text;
 const edits={
 v1112_pair_15:{open:['おや、湯が沸いたぞ。','もう少し待てば飲み頃だ。','ははは、待つのは得意だ。','では、茶を淹れてから待とう。']},
 v1112_pair_18:{open:['海の向こうも、こじゃんと広いがじゃ。','……おまえは遠くばっか見てんな。','ほいたら、近くから見てみるかのう。','……地図ならここから見えるだろ。'],outcomes:['二振りが地図を指し、知っている町を挙げた。','土佐の地図を日誌に写した。']},
 v1113_pair_3:{open:['おお、先客か。','おや、日向は人気だなあ。']},
 v1113_pair_12:{open:['内容が正確でなくては意味がないだろう。','……札を大きくすればいいのか。']},
 v1113_pair_15:{open:['……器はどれでも同じだろう。','青い器だと料理の色が引き立つよ。']},
 v1112_pair_4:{open:['長船の刀が二振りで炊事って、なんかいいね。','ふふ、腕の見せどころかな。','ボク、皆がお腹いっぱいになるのがいいな。','盛り付けも忘れずにね。'],outcomes:['献立を決め、後家は材料を、燭台切は器を選んだ。','二振りは夕餉の支度を始めた。']},
 v1112_pair_17:{open:['この花、名前が分からないんだ。','なら、姿をよく見ておこう。','ふふ、そうだね。','器との釣り合いも大事だよ。'],outcomes:['一枝を選んだ器に生け直した。','花の形を日誌に描いた。']},
 v1112_pair_7:{open:['雨、何か見つけたんか？','足元に小さな花がありまして。','走ってたら見逃すとこだったな。','たまには歩くのもよいものですよ。']},
 v1112_pair_8:{open:['ここ通りゃ倉まで早いぜ。','俺、そんなに急がないとだめ？','急がんで済むように考えてんだよ。','……そっか。なら、いいかも。']},
 v1112_pair_13:{open:['結論と経緯を分けたほうが読みやすいね。','主に余計な手間は取らせられん。','なら、見出しを揃えようか。','よし。次から統一する。']}
 };
 for(const [id,v] of Object.entries(edits)){const e=EVENTS.find(x=>x.id===id);Object.assign(e.groupScene,v);}
}
// 誘いは同じ行動・効果のまま、場面に応じた一言で締める。
{
 const lines={
 mikazuki_munechika:['主、どの器で茶を飲むか迷ってしまってな。少し付き合わんか。','はは、器選びも茶の楽しみか。'],
 goke_kanemitsu:['主、野菜が籠からはみ出しそう！ 上杉の子たちにも配りに行こうよ。','よーし、空の籠で帰ってこよう！'],
 himetsuru_ichimonji:['あそこ、空いてるけど。誰かが来る前に休む？','ん。いい場所、見つけたね。'],
 ichimonji_norimune:['ほう、昔の決まりか。字が小さいのう。主、ちょいと読んでみないかい？','うはは、これは時間がかかりそうだな。'],
 nansen_ichimonji:['この足跡、オレのじゃねぇぞ……にゃ。主、どこまで続いてんだ？','先に見つけてもオレのせいにすんなよ。'],
 samidare_gou:['頭、雨の音を詠もうかと。まずは句帳が濡れない場所で聞きましょう。','これなら雨で一句が流れずに済みますね。'],
 murakumo_gou:['ね、静かな場所見つけたんだ。……座布団を置くまで静かだといいな。','よかった。ここならひと息つけそう。'],
 buzen_gou:['こっちの道、走りやすそうやろ。まず歩いて見てみん？','おう、今日は歩く。たぶんな！'],
 izuminokami_kanesada:['どうだ、きれいに並んだだろ。……あの布、どこいった？ 主、見てくれ。','おう、最後まで点検しねえとな！'],
 kashuu_kiyomitsu:['主、この赤とこっちの赤、全然違うでしょ？ 皆の分も見てみない？','そうそう、こっちはちょっと明るいんだよね。'],
 hizen_tadahiro:['……腹減った。膳並べりゃ早く食えるだろ。おまえ、手ぇ貸すか？','ああ。飯まであとちょっとだ。'],
 tsurumaru_kuninaga:['さて、菓子箱から菓子じゃない音がする。きみ、何だと思う？','はは、箱の中身はそう簡単に当たらんぞ。'],
 tomoegata_naginata:['主、この当番表の空欄は休みなのか、未記入なのか。判断に迷っている。','なるほど、空欄にも意味があるのだな。'],
 heshikiri_hasebe:['主、優先の書類が三束ございます。まずどれをお出ししましょうか。','承知しました。優先の中でも順をつけます。'],
 ookanehira:['どうだ、この成果の札！ ……いや、大きさだけで競っているわけではないぞ！ 皆のも見るか。','うむ。札の大きさはともかく、中身を見よう！'],
 imanotsurugi:['あるじさま、へんなかたちのはっぱをみつけました！ いまもあるか、みにいきませんか？','はい！ かぜでとんでいないといいですね！'],
 shokudaikiri_mitsutada:['美味しいのも見た目も大事だね。候補が増えちゃってさ。主、どっちがいいかな？','ありがとう。今度は器で迷わないようにしないとね。'],
 uguisumaru:['湯が沸いたぞ。座る場所ならもう決めてある。急がないならどうだ。','ああ、茶が冷める前にいただこう。']};
 DailyTone.inviteAccept={};for(const [id,[open,accept]] of Object.entries(lines)){DAILY1111.invitations[id][2]=open;DailyTone.inviteAccept[id]=accept;}
 const extra={v1113_pair_3:{open:['おお、先客か。','おや、座布団が一つしかないなあ。']},v1113_pair_12:{open:['正確に書くと、札が小さすぎるね。','……札のほうを大きくすればいいのか。']},v1112_pair_15:{open:['おや、湯が沸いたぞ。','もう少し待てば飲み頃だ。','ははは、待つのは得意だ。','茶を淹れてから待とうか。'],outcomes:['三人で茶を飲んだ。','二振りは茶を淹れてから、また座った。']},v1113_pair_15:{outcomes:['青い器を並べ直した。','料理が冷める前に運んだ。']}};
 for(const [id,v] of Object.entries(extra))Object.assign(EVENTS.find(e=>e.id===id).groupScene,v);
}

// 0.11.41: 短い日常の掛け合い。固有交流の既存効果・再発間隔を採用。
{
 const g={id:'v1141_pair_1',group:'二振りの会話：笑い',cast:['tsurumaru_kuninaga','heshikiri_hasebe'],title:'念入りな準備',text:'長谷部が当番表を確認している。',open:['ずいぶん念入りだな。','予定外の事態にも対応できるようにしてある。','ほう。なら試してみるか？','やめろ。'],choices:['鶴丸を止める','二振りをお茶に誘う'],replies:[['おっと、まだ何もしてないぜ。','そのまま何もするな。'],['おっ、休憩の予定はあるか？','……今、書き足した。']],outcomes:['鶴丸は当番表を覗くだけにした。','当番表に休憩が一つ増えた。'],effects:[{affection:2,otherAffection:1,unity:2},{trust:2,otherTrust:2}]};
 GROUP_SCENES.push(g);EVENTS.push({id:g.id,title:g.title,text:g.text,cast:g.cast,groupScene:g,cooldown:36,choices:g.choices.map((text,j)=>({text,...g.effects[j]}))});DailyTone.events.push(g.id);
 const edits={
  v1112_pair_23:{open:['なぜ俺の分が小さい！','厚さも見たらどうだ。','……俺の方が厚いな。','では、茶を飲むとしよう。'],outcomes:['茶を注ぐ間に、菓子の大きさの話は終わった。','大包平は自分の皿を引き寄せた。']},
  v1112_pair_9:{open:['清光、これでいいんじゃない？','待って。そっちは赤、こっちは朱でしょ。','……赤い方はどっち？','今、説明したじゃん！'],outcomes:['窓辺で見比べると、安定にも違いが分かった。','加州が色見本を一枚選んだ。']},
  v1112_pair_11:{open:['どうだ国広、もう畳み終わったぜ！','兼さん、一番下が裏返しだよ。','最後に直すつもりだったんだ！','じゃあ、一番上もね。'],outcomes:['二振りは最後の布を畳み直した。','和泉守が布を一枚ずつ確かめ直した。']}
 };
 for(const [id,v] of Object.entries(edits)){const e=EVENTS.find(x=>x.id===id);Object.assign(e.groupScene,v);}
}
