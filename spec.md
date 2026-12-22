# VALORANT情報サイト　開発者向け仕様書

## データ構造

### エージェント(weapon)

|項目|変数名|型|例|
|-|-|-|-|
|ID|id|数値|1|
|名前|name|文字列|ジェット|
|特徴|feature|文字列|風の力を操り，素早く敵の不意をつく|
|役割|role|文字列|デュエリスト|
|出身国|country|文字列|韓国|
|Cアビリティ名|c_name|文字列|クラウドバースト|
|Cアビリティ説明|c_desc|文字列|操縦可能な小型スモークを出す．着弾地点の視界を2.5秒間遮ることができる．|
|Qアビリティ名|q_name|文字列|アップドラフト|
|Qアビリティ説明|q_desc|文字列|使用でジェットを上方に飛ばす，高台を取りたい時に最適|
|Eアビリティ名|e_name|文字列|テイルウィンド|
|Eアビリティ説明|e_desc|文字列|風を身に纏い，「再使用」で現在の進行方向に加速する．緊急回避に適している|
|Xアビリティ名|x_name|文字列|ブレイドストーム|
|Xアビリティ説明|x_desc|文字列|精度の高い投げナイフを構える．発射でナイフを1本ずつ投げ，全5本のナイフを投げ切る前に敵をキルすることで補充される．また，オルト射撃で5本同時に投げることができる．このナイフは移動中でもほぼ射撃エラーが発生しない．|
|パッシブ名|passive_name|文字列|ドリフト|
|パッシブ説明|passive_desc|文字列|ジャンプキー長押しでホバリングすることが出来る．|
|実装時期|release|文字列|2020-06|

※パッシブを持たないエージェントは，passive_name と passive_desc を空文字（""）とする．


```javascript
{ id:1, name:"ジェット", feature:"風の力を操り，素早く敵の不意をつく", role:"デュエリスト", country:"韓国",
  c_name:"クラウドバースト", c_desc:"操縦可能な小型スモークを出す．着弾地点の視界を2.5秒間遮ることができる．",
  q_name:"アップドラフト",   q_desc:"使用でジェットを上方に飛ばす，高台を取りたい時に最適",
  e_name:"テイルウィンド",   e_desc:"風を身に纏い，「再使用」で現在の進行方向に加速する．緊急回避に適している",
  x_name:"ブレイドストーム", x_desc:"精度の高い投げナイフを構える．発射でナイフを1本ずつ投げ，全5本のナイフを投げ切る前に敵をキルすることで補充される．また，オルト射撃で5本同時に投げることができる．このナイフは移動中でもほぼ射撃エラーが発生しない．",
  passive_name:"ドリフト", passive_desc:"ジャンプキー長押しでホバリングすることが出来る．",
  release:"2020-06" }
```

### 武器(weapon)

|項目|変数名|型|例|
|-|-|-|-|
|ID|id|数値|1|
|名前|name|文字列|ファントム|
|種類|type|文字列|アサルトライフル|
|価格|price|数値|2900|
|特徴|feature|文字列|他のプレイヤーから弾道が見えない|
|おすすめの使い所|usage|文字列|スモークや壁越しに有利に戦えたり，高い射撃精度で弾幕を張るのに適している|
|距離帯1|dmg1_range|文字列|0-15m|
|距離帯2|dmg2_range|文字列|15-30m|
|距離帯3|dmg3_range|文字列|30-50m|
|距離帯1のダメージ（頭/胴/脚）|dmg1|文字列|156/39/33|
|距離帯2のダメージ（頭/胴/脚）|dmg2|文字列|140/35/29|
|距離帯3のダメージ（頭/胴/脚）|dmg3|文字列|124/31/26|

※距離によるダメージ減衰がない武器は，dmg1_range を「全距離」とし，dmg2_range，dmg2，dmg3_range，dmg3 を空文字（""）とする．

#### ダメージの表示イメージ

dmg1〜dmg3 は，詳細画面で以下のような表として表示する．

|距離|頭|胴|脚|
|-|-|-|-|
|0〜15m|156|39|33|
|15〜30m|140|35|29|
|30〜50m|124|31|26|

```javascript
{id:1,name:"ファントム",type:"アサルトライフル",price:2900,feature:"他のプレイヤーから弾道が見えない",usage:"スモークや壁越しに有利に戦えたり，高い射撃精度で弾幕を張るのに適している",
dmg1_range:"0-15m",  dmg1:"156/39/33",
dmg2_range:"15-30m", dmg2:"140/35/29",
dmg3_range:"30-50m", dmg3:"124/31/26",}
```
### マップ(map)

|項目|変数名|型|例|
|-|-|-|-|
|ID|id|数値|1|
|名前|name|文字列|アセント|
|特徴|feature|文字列|Aワインや，Bバックなど，見落としがちなオフアングルが多い．|
|ギミック|gimmick|文字列|サイト内には開閉式ドアがありプレイヤーが操作できる．開閉音などの情報が重要となる．|
|舞台|location|文字列|イタリア|
|おすすめエージェント|weapons|文字列|(検討中)|
|実装時期|release|文字列|2020-06|
|サイト|sites|文字列|A,B|

※sites はサイト名を半角カンマ（,）区切りで記述する．

※ギミックを持たないマップは，gimmick を空文字（""）とする．

※weapons は，エージェントのデータが揃った後に形式を決定する（現在は仮）．

```javascript
{id:1,name:"アセント",
feature:"Aワインや，Bバックなど，見落としがちなオフアングルが多い．",
gimmick:"サイト内には開閉式ドアがありプレイヤーが操作できる．開閉音などの情報が重要となる．",
location:"イタリア",
weapons:"(検討中)",
release:"2020-06",
sites:"A,B",}
```
## ページ遷移

### エージェント(weapon)

エージェントのページ遷移を以下に示す．武器・マップも同じ構造で，/weapon をそれぞれ /weapon，/map に置き換えたものとなる．

```mermaid
stateDiagram-v2
 state "/weapon/:number" as detail
 state "/weapon/edit/:number" as edit
 state "/weapon/update/:number" as update
 state "/weapon/create" as create
 state "/public/weapon_new.html" as new_form
 state "POST /weapon" as create_post
 state "/weapon/delete/:number" as delete

    [*] --> /weapon
    /weapon --> detail:エージェント名をクリック
    detail --> edit:「編集」をクリック
    edit --> update:「更新」をクリック
    update --> /weapon: リダイレクト

    /weapon --> create:「追加」をクリック
    create --> new_form:リダイレクト
    new_form --> create_post:「登録」を押してフォームを送信(POST)
    create_post --> /weapon:リダイレクト

    detail --> delete:「削除」をクリック
    delete --> /weapon:リダイレクト

```

### 武器(weapon)

武器のページ遷移を以下に示す．エージェントと同じ構造である．

```mermaid
stateDiagram-v2
 state "/weapon/:number" as detail
 state "/weapon/edit/:number" as edit
 state "/weapon/update/:number" as update
 state "/weapon/create" as create
 state "/public/weapon_new.html" as new_form
 state "POST /weapon" as create_post
 state "/weapon/delete/:number" as delete

    [*] --> /weapon
    /weapon --> detail:武器名をクリック
    detail --> edit:「編集」をクリック
    edit --> update:「更新」をクリック
    update --> /weapon: リダイレクト

    /weapon --> create:「追加」をクリック
    create --> new_form:リダイレクト
    new_form --> create_post:「登録」を押してフォームを送信(POST)
    create_post --> /weapon:リダイレクト

    detail --> delete:「削除」をクリック
    delete --> /weapon:リダイレクト

```

### マップ(map)

マップのページ遷移を以下に示す．エージェントと同じ構造である．

```mermaid
stateDiagram-v2
 state "/map/:number" as detail
 state "/map/edit/:number" as edit
 state "/map/update/:number" as update
 state "/map/create" as create
 state "/public/map_new.html" as new_form
 state "POST /map" as create_post
 state "/map/delete/:number" as delete

    [*] --> /map
    /map --> detail:マップ名をクリック
    detail --> edit:「編集」をクリック
    edit --> update:「更新」をクリック
    update --> /map: リダイレクト

    /map --> create:「追加」をクリック
    create --> new_form:リダイレクト
    new_form --> create_post:「登録」を押してフォームを送信(POST)
    create_post --> /map:リダイレクト

    detail --> delete:「削除」をクリック
    delete --> /map:リダイレクト

```