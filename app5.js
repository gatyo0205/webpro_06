"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  // 例1：データ登録のページに戻る（リダイレクト）
  res.redirect('/public/keiyo_add.html');
  // 例2：追加後に一覧を表示する場合は上の行を消してこちらを使う
  // res.render('db1', { data: station });
});

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

//データ列(VALORANT_AGENT)
let agent = [
{ id:1, name:"ジェット", feature:"風の力を操り，素早く敵の不意をつく", role:"デュエリスト", country:"韓国",
  c_name:"クラウドバースト", c_desc:"操縦可能な小型スモークを出す．着弾地点の視界を2.5秒間遮ることができる．",
  q_name:"アップドラフト",   q_desc:"使用でジェットを上方に飛ばす，高台を取りたい時に最適",
  e_name:"テイルウィンド",   e_desc:"風を身に纏い，「再使用」で現在の進行方向に加速する．緊急回避に適している",
  x_name:"ブレイドストーム", x_desc:"精度の高い投げナイフを構える．発射でナイフを1本ずつ投げ，全5本のナイフを投げ切る前に敵をキルすることで補充される．また，オルト射撃で5本同時に投げることができる．このナイフは移動中でもほぼ射撃エラーが発生しない．",
  passive_name:"ドリフト", passive_desc:"ジャンプキー長押しでホバリングすることが出来る．",
  release:"2020-06" },
{ id:2, name:"セージ", feature:"結晶化したレディアナイトのオーブを操り，チームの生存とエリア防衛を支える．", role:"センチネル", country:"中国",
  c_name:"バリアオーブ", c_desc:"敵の射線や進行ルートを物理的に塞ぐ，破壊可能な氷の壁を設置する．",
  q_name:"スロウオーブ", q_desc:"着弾地点に減速フィールドを展開し，上を歩くプレイヤーの移動速度を低下させる．",
  e_name:"ヒーリングオーブ", e_desc:"負傷した味方，または自分のHPを時間経過で回復する．",
  x_name:"リザレクション", x_desc:"倒された味方一人を対象にし，HPが全回復した状態でその場に蘇生する．",
  passive_name:"", passive_desc:"",
  release:"2020-06"
},
];

//データ列(VALORANT_WEAPON)
let weapon = [
{id:1,name:"ファントム",type:"アサルトライフル",price:2900,feature:"他のプレイヤーから弾道が見えない",usage:"スモークや壁越しに有利に戦えたり，高い射撃精度で弾幕を張るのに適している",
dmg1_range:"0-15m",  dmg1:"156/39/33",
dmg2_range:"15-30m", dmg2:"140/35/29",
dmg3_range:"30-50m", dmg3:"124/31/26",},
{id:2,name:"ヴァンダル",type:"アサルトライフル",price:2900,feature:"シンプルで扱いやすく，距離減衰がない",usage:"ロングレンジで撃ち合うことに特化したエージェントと相性がいい",
dmg1_range:"全距離", dmg1:"160/40/34",
dmg2_range:"", dmg2:"",
dmg3_range:"", dmg3:"",
},
];

//データ列(VALORANT_MAP)
let map = [
{id:1,name:"アセント",
feature:"Aワインや，Bバックなど，見落としがちなオフアングルが多い．",
gimmick:"サイト内には開閉式ドアがありプレイヤーが操作できる．開閉音などの情報が重要となる．",
location:"イタリア",
agents:"ジェット，ソーヴァ，オーメン，サイファーなど",
release:"2020-06",
sites:"A,B",},
{id:2,name:"ヘイブン",
feature:"ロングやオフアングルが多く，スナイパー系の武器の活躍が期待できる",
gimmick:"ミッドとガレージを繋ぐ「ミッドドア」には耐久力400の破壊可能なパネルが存在する．破壊されるまで銃弾を遮断する．",
location:"ブータン",
agents:"ジェット，ソーヴァ，オーメン，サイファー，ブリーチなど",
release:"2020-06",
sites:"A,B,C",},
{id:3,name:"パール",
feature:"コンパクトなミッドエリアと，A・B両サイドの長い回廊を持つ2サイト構成マップ．ミッドからアート周辺の射線管理が勝敗を分ける．",
gimmick:"",
location:"ポルトガル",
agents:"ジェット，ソーヴァ，ヴァイパー，サイファーなど",
release:"2022-06",
sites:"A,B",},
];

// 一覧
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

//一覧(VALORANT_AGENT)
app.get("/agent", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('agent', {data: agent} );
});

//一覧(VALORANT_WEAPON)
app.get("/weapon", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('weapon', {data: weapon} );
});

//一覧(VALORANT_MAP)
app.get("/map", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('map', {data: map} );
});

// Create_VALORANT_AGENT（VALORANT_エージェント新規登録フォームへ）
app.get("/agent/create", (req, res) => {
  res.redirect('/public/agent_new.html');
});

// Create_VALORANT_WEAPON（VALORANT_武器新規登録フォームへ）
app.get("/weapon/create", (req, res) => {
  res.redirect('/public/weapon_new.html');
});

// Create_VALORANT_MAP（VALORANT_マップ新規登録フォームへ）
app.get("/map/create", (req, res) => {
  res.redirect('/public/map_new.html');
});

//Read_VALORANT_AGENT(詳細表示_VALORANT_エージェント)
app.get("/agent/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = agent[ number ];
  res.render('agent_detail', {id: number, data: detail} );
});

//Read_VALORANT_WEAPON(詳細表示_VALORANT_武器)
app.get("/weapon/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = weapon[ number ];
  res.render('weapon_detail', {id: number, data: detail} );
});

//Read_VALORANT_MAP(詳細表示_VALORANT_マップ)
app.get("/map/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = map[ number ];
  res.render('map_detail', {id: number, data: detail} );
});

// Create（新規登録フォームへ）
// ※ /keiyo2/:number より前に書くこと（逆にすると "create" が番号扱いされる）
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Read（詳細表示）
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create（登録処理）
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Create_VALORANT_AGENT（登録処理:エージェント）
app.post("/agent", (req, res) => {
  const id = agent.length + 1;
  const name = req.body.name;
  const feature = req.body.feature;
  const role = req.body.role;
  const country = req.body.country;
  const c_name = req.body.c_name;
  const c_desc = req.body.c_desc;
  const q_name = req.body.q_name;
  const q_desc = req.body.q_desc;
  const e_name = req.body.e_name;
  const e_desc = req.body.e_desc;
  const x_name = req.body.x_name;
  const x_desc = req.body.x_desc;
  const passive_name = req.body.passive_name;
  const passive_desc = req.body.passive_desc;
  const release = req.body.release;
  agent.push( 
    { id: id, name: name, feature: feature, role: role, country: country, 
      c_name: c_name, c_desc: c_desc, q_name: q_name, q_desc: q_desc, e_name: e_name, e_desc: e_desc, x_name: x_name, x_desc: x_desc,
      passive_name: passive_name, passive_desc: passive_desc,
      release: release,
  } );
  console.log( agent );
  res.redirect('/agent');
});

//Create_VALORANT_WEAPON（登録処理:武器）
app.post("/weapon", (req, res) => {
  const id = weapon.length + 1;
  const name = req.body.name;
  const type = req.body.type;
  const price = Number( req.body.price );
  const feature = req.body.feature;
  const usage = req.body.usage;
  const dmg1_range = req.body.dmg1_range;
  const dmg1 = req.body.dmg1;
  const dmg2_range = req.body.dmg2_range;
  const dmg2 = req.body.dmg2;
  const dmg3_range = req.body.dmg3_range;
  const dmg3 = req.body.dmg3;
  weapon.push( 
    { id: id, name: name, type: type, price: price, feature: feature,  usage: usage, dmg1_range: dmg1_range, dmg1: dmg1,
      dmg2_range: dmg2_range, dmg2: dmg2, dmg3_range: dmg3_range, dmg3: dmg3,
  } );
  console.log( weapon );
  res.redirect('/weapon');
});

//Create_VALORANT_MAP（登録処理:マップ）
app.post("/map", (req, res) => {
  const id = map.length + 1;
  const name = req.body.name;
  const feature = req.body.feature;
  const gimmick = req.body.gimmick;
  const location = req.body.location;
  const agents = req.body.agents;
  const release = req.body.release;
  const sites = req.body.sites;
  map.push( 
    { id: id, name: name, feature: feature, gimmick: gimmick , location: location , agents: agents , release: release , 
      sites: sites ,
  } );
  console.log( map );
  res.redirect('/map');
});

// Edit（編集フォーム）
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Edit_VALORANT_AGENT(エージェント編集フォーム)
app.get("/agent/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = agent[ number ];
  res.render('agent_edit', {id: number, data: detail} );
});

// Edit_VALORANT_WEAPON(武器編集フォーム)
app.get("/weapon/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = weapon[ number ];
  res.render('weapon_edit', {id: number, data: detail} );
});

// Edit_VALORANT_MAP(マップ編集フォーム)
app.get("/map/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = map[ number ];
  res.render('map_edit', {id: number, data: detail} );
});

// Update（更新処理）
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

// Update_VALORANT_AGENT(エージェント:更新処理)
app.post("/agent/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  agent[req.params.number].name = req.body.name;
  agent[req.params.number].feature = req.body.feature;
  agent[req.params.number].role = req.body.role;
  agent[req.params.number].country = req.body.country;
  agent[req.params.number].c_name = req.body.c_name;
  agent[req.params.number].c_desc = req.body.c_desc;
  agent[req.params.number].q_name = req.body.q_name;
  agent[req.params.number].q_desc = req.body.q_desc;
  agent[req.params.number].e_name = req.body.e_name;
  agent[req.params.number].e_desc = req.body.e_desc;
  agent[req.params.number].x_name = req.body.x_name;
  agent[req.params.number].x_desc = req.body.x_desc;
  agent[req.params.number].passive_name = req.body.passive_name;
  agent[req.params.number].passive_desc = req.body.passive_desc;
  agent[req.params.number].release = req.body.release;

  console.log( agent );
  res.redirect('/agent' );
});

// Update_VALORANT_WEAPON(武器:更新処理)
app.post("/weapon/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  weapon[req.params.number].name = req.body.name;
  weapon[req.params.number].type = req.body.type;
  weapon[req.params.number].price = Number( req.body.price );
  weapon[req.params.number].feature = req.body.feature;
  weapon[req.params.number].usage = req.body.usage;
  weapon[req.params.number].dmg1_range = req.body.dmg1_range;
  weapon[req.params.number].dmg1 = req.body.dmg1;
  weapon[req.params.number].dmg2_range = req.body.dmg2_range;
  weapon[req.params.number].dmg2 = req.body.dmg2;
  weapon[req.params.number].dmg3_range = req.body.dmg3_range;
  weapon[req.params.number].dmg3 = req.body.dmg3;

  console.log( weapon );
  res.redirect('/weapon' );
});

// Update_VALORANT_MAP(マップ:更新処理)
app.post("/map/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  map[req.params.number].name = req.body.name;
  map[req.params.number].feature = req.body.feature;
  map[req.params.number].gimmick = req.body.gimmick;
  map[req.params.number].location = req.body.location;
  map[req.params.number].agents = req.body.agents;
  map[req.params.number].release = req.body.release;
  map[req.params.number].sites = req.body.sites;

  console.log( map );
  res.redirect('/map' );
});

//Delete_AGENT(VALORANT_エージェント)
app.get("/agent/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  agent.splice( req.params.number, 1 );
  res.redirect('/agent' );
});

//Delete_WEAPON(VALORANT_武器)
app.get("/weapon/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  weapon.splice( req.params.number, 1 );
  res.redirect('/weapon' );
});

//Delete_MAP(VALORANT_マップ)
app.get("/map/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  map.splice( req.params.number, 1 );
  res.redirect('/map' );
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
    const hand = req.query.hand;
    let win = Number(req.query.win || 0);
    let total = Number(req.query.total || 0);

    if (!hand) {
        return res.sendFile(__dirname + "/public/janken2.html");
    }

    const hands = ["グー", "チョキ", "パー"];
    const cpu = hands[Math.floor(Math.random() * 3)];

    let judgement;

    if (hand === cpu) {
        judgement = "引き分け";
    } else if (
        (hand === "グー" && cpu === "チョキ") ||
        (hand === "チョキ" && cpu === "パー") ||
        (hand === "パー" && cpu === "グー")
    ) {
        judgement = "勝ち";
        win += 1;
    } else {
        judgement = "負け";
    }

    total += 1;

    res.render("janken2", {
        your: hand,
        cpu: cpu,
        judgement: judgement,
        win: win,
        total: total
    });
});
app.listen(8080, () => console.log("Example app listening on port 8080!"));
