/* 日常抽選の内容タグ。重要イベント・効果・既存IDは変更しない。 */
window.DailyTone={target:75,
 invites:['mikazuki_munechika','goke_kanemitsu','himetsuru_ichimonji','ichimonji_norimune','nansen_ichimonji','samidare_gou','murakumo_gou','buzen_gou','izuminokami_kanesada','kashuu_kiyomitsu','hizen_tadahiro','tsurumaru_kuninaga','tomoegata_naginata','heshikiri_hasebe','ookanehira','imanotsurugi','shokudaikiri_mitsutada','uguisumaru'],
 events:['surprise_petals','bell_wind','extra_rice','mixed_slippers','lost_bookmark','sleepy_cat','too_many_flowers','sunny_blankets','tea_temperature','v101_pair_2','v101_pair_6','v101_pair_7','v1112_pair_1','v1112_pair_2','v1112_pair_4','v1112_pair_5','v1112_pair_9','v1112_pair_11','v1112_pair_15','v1112_pair_16','v1112_pair_23','v1112_pair_18','v1113_pair_1','v1113_pair_2','v1113_pair_3','v1113_pair_4','v1113_pair_6','v1113_pair_7','v1113_pair_8','v1113_pair_9','v1113_pair_12','v1113_pair_15','v1113_pair_20']};
// 元の話題・行動・結末を保つ、短い情景の改稿。
{
 const intro={mikazuki_munechika:'三日月が棚から茶器をいくつも並べている。',goke_kanemitsu:'後家の野菜籠は山盛りだ。',himetsuru_ichimonji:'姫鶴が木陰の椅子を確保していた。',ichimonji_norimune:'則宗が古い帳面を開く。細かい字でびっしりだ。',nansen_ichimonji:'南泉の足元から猫の足跡が続いている。',samidare_gou:'五月雨が雨音に耳を澄ませ、濡れないよう句帳を抱えている。',murakumo_gou:'村雲が座布団を二枚抱え、静かな場所を探している。',buzen_gou:'豊前は庭の道を見るなり歩き出しかけた。',izuminokami_kanesada:'和泉守が得意げに道具を並べている。',kashuu_kiyomitsu:'加州の色見本は、似た赤だけで何枚もある。',hizen_tadahiro:'膳が積まれた台所で、肥前の腹が鳴った。',tsurumaru_kuninaga:'鶴丸が菓子箱を振った。菓子の音ではない。',tomoegata_naginata:'巴形が当番表の空欄をじっと見ている。',heshikiri_hasebe:'長谷部が三つの書類の束を持ってきた。どれも「先に」と書いてある。',ookanehira:'大包平が成果の札を並べた。自分の札がひときわ大きい。',imanotsurugi:'今剣が庭の葉を指して何度も振り返る。',shokudaikiri_mitsutada:'燭台切が献立帳を開く。候補が多すぎて頁が閉じない。',uguisumaru:'鶯丸が茶器を二つ並べた。もう座っている。'};
 for(const [id,text] of Object.entries(intro))DAILY1111.invitations[id][1]=text;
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
}

// 0.11.41: 短い日常の掛け合い。固有交流の既存効果・再発間隔を採用。
{
 const g={"id":"v1141_pair_1","group":"二振りの会話：笑い","cast":["tsurumaru_kuninaga","heshikiri_hasebe"],"title":"予想外の休憩","text":"長谷部が予定表に休憩時間を書き込んでいる。鶴丸はその横で、小さな紙を折っていた。","open":["休憩まであと少しだな。","ああ。だから今は邪魔をするな。","じゃ、休憩が来たらこれを開いてくれ。","……何だ、その紙は。","開いてからのお楽しみだ。","主、これは今開けるべきでしょうか。"],"choices":["紙を開かず、休憩まで待つことを提案する。","自分も別の紙を折って渡す。","『休憩は今からにしよう』と二振りを誘う。"],"replies":[["うんうん、待つ時間も仕掛けのうちさ。","承知しました。では時刻どおりに。"],["おっと、俺まで仕掛けられるのか！","……何が入っているか、気になりますね。"],["おっ、予定の方が驚いたな！","主のご判断なら、今からでも。"]],"outcomes":["休憩時に紙を開くと、中には茶の絵と三つの湯呑みが描かれていた。","互いの紙を開く時間まで予定表に書き込まれ、鶴丸が愉快そうに笑った。","三人は茶を用意した。紙の仕掛けは、湯が沸く間の楽しみになった。"],"effects":[{"affection":2,"otherAffection":1,"unity":2},{"trust":2,"otherTrust":2},{"trust":2,"otherTrust":2}]};
 GROUP_SCENES.push(g);EVENTS.push({id:g.id,title:g.title,text:g.text,cast:g.cast,groupScene:g,cooldown:36,choices:g.choices.map((text,j)=>({text,...g.effects[j]}))});DailyTone.events.push(g.id);
}

// 0.11.42: 場面・行動・効果を維持し、短い掛け合いを増やす。
{
 if(!DailyTone.events.includes('v1112_pair_8'))DailyTone.events.push('v1112_pair_8');
}



// 0.11.45: 日常交流の導入・返答・結末を短く。選択と効果は維持。
{
 DailyTone.events.push('v1113_pair_10','v1113_pair_13','v1113_pair_14');
}

// 0.11.46: 療養時の短いお見舞い。個別文がない場合は地の文。
DailyTone.careVisit={heshikiri_hasebe:'書類は預かりました。今日はお休みください。',tsurumaru_kuninaga:'面白い話を持ってきたぜ。……おっと、小声でな。',shokudaikiri_mitsutada:'食事は用意したよ。無理せずゆっくりね。',uguisumaru:'茶はここに置いておこう。',ookanehira:'何か必要なら言え。用事は引き受けるぞ。',horikawa_kunihiro:'部屋の片付けは済ませておきましたよ。',kashuu_kiyomitsu:'今日はゆっくりしてなよ。',goke_kanemitsu:'お見舞いの果物、置いておくね。'};

// 0.11.47: 日常会話の精読。選択・効果・抽選分類は維持。

