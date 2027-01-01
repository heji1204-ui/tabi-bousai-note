# 旅と防災ノート｜観光危機管理・安全ガイド（静的サイト・公開済み）

- **公開URL（本番）**：https://heji1204-ui.github.io/tabi-bousai-note/ （GitHub Pages 公開：リポジトリ `heji1204-ui/tabi-bousai-note`・`main` ブランチ・ルート。2026-12-25 Netlify から移行）
- 運営表記：`Heji｜旅と防災ノート編集部`（公開画面には生年月日・本名・連絡先などの個人情報は含めていません）
- 構成：HTML / CSS / JS のみの静的サイト（ビルド不要）
- 言語：日本語（UI・本文）、用語集は 日本語（読み仮名）・英語・韓国語

## ページ構成

| ファイル | 内容 |
| --- | --- |
| `index.html` | ヒーロー、緊急連絡先の早見表（110 / 119 / Japan Visitor Hotline / Safety tips / 171）、カテゴリフィルター＋検索付き記事カード6本、学習コース進捗、クイックチェックリスト3本、HejiTV動画7本、公式情報源 |
| `study.html` | 学習コース（STEP 1〜4・全12章）。チェックで進捗を `localStorage` に保存（キー: `tabibousai_study_v1`） |
| `quiz.html` | 確認クイズ 全10問（地震・大雪・ホテル避難・多言語対応・日本社会）。即時正誤＋解説、総合スコア、復習リスト、再挑戦（ベストスコア: `tabibousai_quiz_best_v1`） |
| `glossary.html` | 用語集 全20語（日本語・読み仮名・英語・韓国語）。検索＋カテゴリ絞り込み、`?cat=quake` 等のディープリンク対応 |
| `about.html` | サイトについて（目的・使い方・編集方針・運営表記） |
| `privacy.html` | プライバシーポリシー・免責事項・Amazonアソシエイト表記・広告配信について |
| `articles/earthquake-5-actions.html` | 旅行先で地震が起きたら最初に取るべき5つの行動（HejiTV 英・中・韓 動画埋め込み） |
| `articles/tokyo-snow-guide.html` | 東京で大雪・路面凍結の予報が出たら？（HejiTV 日・英・中・韓 動画埋め込み） |
| `articles/hotel-check-in-safety.html` | ホテル・旅館 到着時の3分チェックリスト（保存・印刷対応、`tabibousai_checklist_hotel_v1`） |
| `articles/tourism-crisis-communication.html` | 観光施設・宿泊業向け 多言語対応の基本（観光危機管理の4R、原則、公的ツール） |
| `articles/overtourism-and-community.html` | インバウンド急増とオーバーツーリズム（日本社会・地域） |
| `articles/portable-disaster-kit.html` | 旅行用コンパクト防災グッズ5選＋あわせて備えたい防災・防寒アイテム6選（PR）（Amazonアソシエイト `hejiuranai-22`・PR表記・`tabibousai_checklist_kit_v1`） |
| `articles/government-stockpile-5-tips.html` | 非常食、買っただけで安心していませんか？政府ガイドに見る備蓄の5つの落とし穴と、わが家のチェックリスト（防災グッズ・備え、HejiTV 日本語動画埋め込み） |
| `sitemap.xml` / `robots.txt` | 検索エンジン向け（URLは仮ドメイン。下記参照） |
| `assets/` | `css/style.css`、`js/main.js`（フィルター・検索・チェックリスト・印刷・ナビ）、`js/study.js`、`js/quiz.js`、`js/glossary.js`、カバーSVG 6点・ロゴ |

## 公開設定（GitHub Pages）・残りの差し替え箇所

1. **ドメイン**：`https://heji1204-ui.github.io/tabi-bousai-note` で確定（サブパス配信・全リンクは相対パス）。`sitemap.xml`・`robots.txt` の全URLが本番URLと一致しています。
2. **canonical / og:url / og:image**：全12ページの `<head>` に本番絶対URLの canonical・og:url・og:image（`assets/img/og-image.jpg` 1200×630）・twitter:image、`twitter:card=summary_large_image` を設定済みです。
3. **Google AdSense**：各ページ `<head>` のコメントに広告スクリプトの設置位置、本文中に非表示の `.ad-slot`（`index.html` と各記事）があります。審査通過後に `<ins class="adsbygoogle">` を入れ、親要素に `is-ready` クラスを付けると表示されます（空のグレー枠は出ません）。
4. **Amazonアソシエイト**：`portable-disaster-kit.html` の5商品リンクは `https://www.amazon.co.jp/s?k=...&tag=hejiuranai-22`。PRバッジ・記事冒頭PR表記・フッター・プライバシーポリシーに所要の表記を入れています。

## 公開後の更新（2027-01-01・2027年地政学・家庭備え記事の追加／GitHub Pages）

- 新規記事 `articles/geopolitics-2027-war-preparedness.html`「2027年、世界は「戦争への備え」時代に入った？——ホルムズ海峡の原油20%・日本の原油中東依存95.9%・欧州4か国の家庭備蓄を一次資料で確認」を追加（カテゴリ：防災グッズ・備え、カバー画像 `assets/img/cover-geopolitics-2027.svg`、読了目安 約15分、出典35件）。
- 内容：韓国YouTube「지식인사이드」の「지식인초대석 EP.200」（2027-01-01公開、`jw2Hi1_n6xM`、1:38:45、2026-12-21収録）のうち、ホルムズ海峡・欧州の「戦争への備え」・第三次世界大戦の火種・AIと戦争・20年間の投資の公式・韓日協力の部分を出発点に、EIA「World Oil Transit Chokepoints」（2026-03-03、1H25 2,090万b/d＝世界の石油消費の約20%、原油・コンデンセート1,470万b/d）、経済産業省・資源エネルギー庁「2024年度エネルギー需給実績（速報）」（原油中東依存度95.9%＝1965年度以降最高、石油34.8%、自給率16.4%）・石油備蓄254日分（2025年12月末：国家146＋民間101＋産油国共同7）、参議院「立法と調査」第485号（2026年春のイラン攻撃に伴う備蓄放出：民間15日分→国家30日分＋産油国共同約6日分→国家約20日分、ガソリン170円補助）、内閣府「今週の指標 No.1405」（LNG中東約8%）でクロスチェック。欧州4か国（フィンランド：72時間・2027年1月に全世帯へ約350万部の冊子・避難壕約50,500か所/480万人分・医薬品義務備蓄2週間〜10か月、ドイツ：できるだけ10日・最低3日・水1日2L・薬10日分、スウェーデン：1週間・成人1人1,000クローナ現金・2026-07-01現金受入法SFS 2026:769、英国：3日分）と日本の首相官邸ガイド（最低3日・1週間望ましい）を並べ、動画の9論点のファクトチェック表、未確認点8項目、日本で今できる備え5つ、○×、PRリンク（`portable-disaster-kit.html#gear-picks`）、振り返りポイント2問。
- `index.html`（新規カード最上段・全15件・ヒーロー統計15本）、`about.html`（15記事）、`sitemap.xml`（新規URL追加・21 URL・home/about lastmod 2027-01-01）、`README.md` を更新。
- 検証：HTML 21ページ、内部リンク/画像 888件・アンカー 298件 BROKEN 0、禁止語（学生・授業・講義・ディスカッション・ゼミ・教員・大学）0件、Netlify URL 0件、個人情報パターン 0件。
- デプロイ：`tabi-bousai-note-gh` を `heji1204-ui/tabi-bousai-note` の `main` に push（GitHub Pages 自動ビルド）。ライブ確認スクリーンショット：`downloads/tabi_bousai_15_live_2027-01-01.png`。

## 公開後の更新（2026-12-30・AI時代の「1週間分の備え」記事の追加／GitHub Pages）

- 新規記事 `articles/ai-infra-blackout-home-backup.html`「2027〜2028年に大規模インフラ障害？AI時代の「1週間分の備え」——英・スウェーデン・日本が公式に勧める非常用持ち出しバッグ・ラジオ・現金を一次資料で確認」を追加（カテゴリ：防災グッズ・備え、カバー画像 `assets/img/cover-ai-infra-backup.svg`）。
- 内容：韓国YouTube「책과삶」のキム・デシク（김대식）KAIST教授インタビュー（2026-12-29、`2j45z0yncC8`）の「非常食・水・ラジオ・現金」部分（8分15秒〜）を出発点に、英国「Be Ready」（内閣府・2026-10-22、旧「Prepare」）、スウェーデン民事防衛庁（MCF・旧MSB）の「Om krisen eller kriget kommer」（2024-11、約500万部）とリクスバンク（成人1人約1,000クローナ）、日本の首相官邸（令和8年10月更新）・政府広報オンライン・東京消防庁・東京都防災・台東区・総務省・総務省消防庁の一次資料でクロスチェック。「2027〜2028年」は政府・国際機関の予測ではなく個人のシナリオであることを明記。1人1週間の水21L・食料21食（4人で84L・84食）、韓国のエネルギー輸入依存度93.4%（2024年、KEEI）と日本の自給率16.4%（2024年度、資源エネルギー庁）・IEA「Energy and AI」（データセンター415→945TWh）、シリコンバレー3氏の事実確認（ティール氏のNZ国籍2011年・ワナカ193ha・専用機は未確認、ザッカーバーグ氏のコウラウ・ランチ約465㎡地下シェルター・100人以上収容推定・「1年分」は未確認、アルトマン氏の2016年ニューヨーカー発言と2026年12月のナパ施設報道・「サブマシンガン数十丁」は本人が否定）、ファクトチェック表8項目、未確認点8項目、`portable-disaster-kit.html#gear-picks`（PR）への内部リンク、振り返りポイント2問、出典37件。
- `index.html`（新規カード・全14件・ヒーロー統計14本）、`about.html`（14記事）、`sitemap.xml`（新規URL追加・20 URL・home/about lastmod更新）を更新。
- 検証：HTML 20ページ、内部リンク/画像 831件・アンカー 277件 BROKEN 0、禁止語（学生・授業・講義・ディスカッション・ゼミ・教員・大学）0件、Netlify URL 0件。
- デプロイ：`tabi-bousai-note-gh` を `heji1204-ui/tabi-bousai-note` の `main` に push（GitHub Pages 自動ビルド）。

## 公開後の更新（2026-12-27・UNDRR「Drop! Cover! Hold on!」論争 記事の追加／GitHub Pages）

- 新規記事 `articles/drop-cover-hold-on-debate.html`「地震で「机の下」は間違い？——国連UNDRRの投稿で起きた「三角ゾーン」「すぐ外へ」論争と、日本と海外の建物の違い」を追加（カテゴリ：地震・自然災害、カバー画像 `assets/img/cover-drop-cover-debate.svg`）。
- 内容：UNDRRのLinkedIn投稿（2026-12-24、`https://lnkd.in/p/gTV2HX_p`）とコメント欄の論争（公開画面で9件／表示19件）を出発点に、USGS FAQ「Triangle of Life」、Earthquake Country Alliance、Great ShakeOut、Snopes、気象庁、日本シェイクアウト提唱会議、首相官邸、政府広報オンライン、総務省消防庁、東京消防庁、東京都防災、林野庁（新耐震基準1981年・2000年木造基準・能登半島地震の2000年以降の木造倒壊率0.7%）、UR都市機構、横浜市でクロスチェック。ファクトチェック表（5主張）、三角ゾーンの4つの誤った前提、すぐ外へが危ない理由、日本と海外（非耐震建物）の状況別ガイド、一次資料で裏づけられなかった点、旅先で今できる3つの備え、HejiTV 新作 iframe（`BPJjMpbXgJ0`）、`portable-disaster-kit.html#gear-picks`（PR）、振り返りポイント2問、出典21件。
- `index.html`（新規カード・全12件・ヒーロー統計12本・HejiTV動画カード追加・動画セクション文言）、`about.html`（12記事）、`sitemap.xml`（新規URL追加・18 URL・home/about lastmod更新）を更新。
- 検証：HTML 18ページ、内部リンク/画像 594件・アンカー 229件 BROKEN 0、禁止語（学生・授業・講義・ディスカッション・ゼミ・教員・大学）0件、個人情報スキャンは既存のポリシー文言のみ、Netlify URL 0件。
- デプロイ：`tabi-bousai-note-gh` を `heji1204-ui/tabi-bousai-note` の `main` に push（GitHub Pages 自動ビルド）。

## 公開後の更新（2026-12-26・金融サイバー攻撃と現金の備え 記事の追加／GitHub Pages）

- 新規記事 `articles/bank-cyber-attacks-cash-prep.html`「ECBが「家に現金を」と異例の呼びかけ——欧米で金融・税務へのサイバー攻撃が連鎖、日本で今できる5つの備え」を追加（カテゴリ：日本社会・地域、カバー画像 `assets/img/cover-cyber-cash.svg`）。
- 内容：聯合ニュースTV（2026-12-26、taZZOR9Mvfc）の報道を出発点に、ECBトゥオミネン監督委員インタビュー（Handelsblatt 12/21）、ベルギー連邦財務省（約60万人・うち約2.7万件に住所・口座番号）、ポルトガル国営CGD（12/20攻撃・サイトとアプリを一時停止）、仏クレディ・ミュチュエル・アルケア（11/4・約1億1,800万ユーロと報道）、ECB報告45→90件、英バーナム首相（12/15・G20後）、WSJ（12/17・デフコン1・ARTEX）、JPモルガンの更新失敗による送金遅延（11/16）を一次資料でクロスチェック。放送の要約のうち「ハンティントンのAIパッチ過程の電算障害」は一次資料と合わないため「確認できなかった点」として明記。金融庁の12/15レポート・11/6利用者向けお願い、楽天証券・岩井コスモ証券の被害、日本で今できる5つの備え（現金分散・紙のメモ・パスキーなど）、HejiTV 新作 iframe（ZNaFPAua1Ds）、`portable-disaster-kit.html#gear-picks`（PR）への内部リンク、振り返りポイント2問、出典36件。
- `index.html`（新規カード・全11件・ヒーロー統計11本・HejiTV動画カード追加・動画セクション文言）、`about.html`（11記事）、`sitemap.xml`（新規URL追加・17 URL・home/about lastmod更新）を更新。
- 検証：HTML 17ページ、内部リンク/画像 555件・アンカー 208件 BROKEN 0、禁止語（学生・授業・講義・ディスカッション・ゼミ・教員・大学）0件、個人情報スキャンは既存のポリシー文言のみ、Netlify URL 0件。
- デプロイ：`tabi-bousai-note-gh` を `heji1204-ui/tabi-bousai-note` の `main` に push（GitHub Pages 自動ビルド）。

## 公開後の更新（2026-12-25・政府ガイド備蓄5つの穴 記事の追加と再デプロイ）

- 新規記事 `articles/government-stockpile-5-tips.html`「非常食、買っただけで安心していませんか？政府ガイドに見る備蓄の5つの落とし穴と、わが家のチェックリスト」を追加（カテゴリ：防災グッズ・備え、カバー画像 `assets/img/cover-stockpile-5.svg`）。
- 内容：元動画（韓国・소비자 경고 2026-12-24、sGPXFsnbnHM）の5つのポイントを、農林水産省「災害時に備えた食品ストックガイド」・防災庁「事前防災徹底のための緊急要請」（令和8年11月2日）・首相官邸・政府広報オンライン・経済産業省・内閣府トイレガイドラインで数値クロスチェック。早見表、水（1人1日3L・4人3日=2L×18本・分散収納）、ここが落とし穴（食器洗い・湯せんは別枠→ラップ・キッチンバサミ）、熱源（ボンベ1人1週間約6本・4人24本・期限 ボンベ約7年/コンロ約10年）、おかず（缶詰2人1週間18缶・切り干し大根＋ツナ缶ノンオイル袋で20分）、ローリングストック（7袋・冷蔵庫から）、要配慮者（最低2週間分）、番外 携帯トイレ（1日5回・1人35回/週）、4人家族3日分チェックリスト、HejiTV 動画 iframe（La71eHBEESk）、`portable-disaster-kit.html#gear-picks`（PR）への内部リンク、振り返りポイント2問、出典15件。
- `index.html`（新規カード・件数10件・HejiTV動画カード追加・動画セクション文言）、`about.html`（10記事）、`sitemap.xml`（新規URL追加・16 URL）を更新。
- 検証：HTML 16ページ、内部リンク/画像・アンカー BROKEN 0、禁止語（学生・授業・講義・ディスカッション・ゼミ・教員・大学）0件、個人情報スキャンは既存のポリシー文言のみ。
- デプロイ：`scratch/jp-tourism-deploy/site.zip` を Netlify の `tabi-bousai-note` に Publish new version（バックアップ: `site-before-stockpile5-article-2026-12-25.zip`）。`K-占い`（amazing-kleicha-8fe744）は未変更。ライブ確認スクリーンショット：`downloads/jp_tourism_stockpile5_live_2026-12-25.png`。

## 公開後の更新（2026-12-25・賃金30年記事の追加と再デプロイ）
- 新規記事 `articles/japan-wages-30years-reality.html`「「賃金が30年、伸びない」は本当？日本在住10年の経済学者の指摘を公的統計で読み解く」を追加（カテゴリ：日本社会・地域、カバー画像 `assets/img/cover-japan-wages.svg`）。
- 内容：厚生労働省「毎月勤労統計調査」2025年確報（実質賃金 −1.3%・4年連続マイナス、1996年ピーク比 約−16%、名目+2.3%、CPI +3.7%）／国税庁「民間給与実態統計調査」令和6年分（平均給与478万円）／総務省「令和7年国勢調査」（5年で317万4千人減）／内閣府 国民経済計算（2025年度名目GDP 679兆4,595億円）／財務省「法人企業統計調査」令和7年度（経常利益124兆8,313億円・過去最高、内部留保654兆8,228億円、労働分配率63.0%・1973年度以来の低さ、付加価値+4.6%・人件費+2.6%・営業純益+9.4%）／令和7年春季賃上げ5.52%／2024年為替介入15兆3,233億円／教育訓練給付金。
- 構成：元動画（韓国・지식인사이드 2026-12-18、イ・チャンミン氏・チェ・ジュンヨン博士）の要点整理＋公的統計のクロスチェック表＋反転（企業は過去最高益・でも労働分配率63.0%）＋日本社会・地域への視点＋今日から動かせる3つ（家計・学び直し・働き方）＋○×＋チップ＋チェックリスト＋注意＋HejiTV新作 iframe（`https://youtu.be/Us3BohgSWkA`）＋考えてみよう2問＋参考・出典11件。
- `index.html`（新規カード・件数9件・HejiTV動画カード追加・動画セクション文言）、`about.html`（9記事）、`sitemap.xml`（新規URL追加・about lastmod更新）を更新。
- 検証：HTML 15ページ、内部リンク/画像 484件・アンカー 168件 BROKEN 0。禁止語（学生・授業・講義・ディスカッション・ゼミ・教員・大学）0件。公開HTMLの個人情報スキャンは既存のポリシー文言のみ。
- デプロイ：`scratch/jp-tourism-deploy/site.zip` を Netlify の `tabi-bousai-note` に Publish new version（バックアップ: `site-before-wages-article-2026-12-25.zip`）。`K-占い`（amazing-kleicha-8fe744）は未変更。ライブ確認スクリーンショット：`downloads/jp_tourism_jp_wages_live_2026-12-25.png`。

## 公開後の更新（2026-12-25・防災・防寒アイテム6選（PR）の追加と再デプロイ）

- `articles/portable-disaster-kit.html` の `<h2 id="digital">` の直前に、Amazon.co.jp で確認した人気の防災・防寒アイテム6選（①携帯トイレ ②長期保存水 ③モバイルバッテリー ④アルミブランケット ⑤携帯ラジオ ⑥使い捨てカイロ）のセクション `#gear-picks` を追加。各カードに PR バッジ、セクション冒頭に `.pr-block` のPR表記、6商品すべて `https://www.amazon.co.jp/dp/...?tag=hejiuranai-22` の商品ページリンク（`rel="sponsored nofollow noopener"`）。価格表記なし（「価格・在庫・配送条件はAmazonのページでご確認ください」の注記を付記）。目次に `#gear-picks` を追加し、記事の「更新」日を2026年12月25日に更新。
- `sitemap.xml` の portable-disaster-kit の lastmod を2026-12-25に更新。
- 検証：HTML 14ページ、内部リンク/画像・アンカー BROKEN 0、禁止語（学生・授業・講義・ディスカッション・ゼミ・教員・大学）0件、公開HTMLの個人情報スキャンは既存のポリシー文言のみ。
- デプロイ：`scratch/jp-tourism-deploy/site.zip`（32ファイル）を Netlify の `tabi-bousai-note` に Publish new version（バックアップ: `site-before-gear-picks-2026-12-25.zip`）。`K-占い`（amazing-kleicha-8fe744）は未変更。ライブ確認スクリーンショット：`downloads/jp_tourism_amazon_gear_live_2026-12-25.png`。

## 公開後の更新（2026-12-25・AI仕事記事の追加と再デプロイ）

- 新規記事 `articles/ai-jobs-2027-preparation.html`「AIで仕事はどう変わる？元Google X幹部「2027年転換期」説と、今からできる4つの備え」を追加（カテゴリ：日本社会・地域、カバー画像 `assets/img/cover-ai-jobs.svg`）。モ・ガウダット氏（元Google X最高事業責任者）の個人の見解（2027年から12〜15年の移行期、※専門家の間でも意見が分かれる旨を明記）と、2026年の報告書の数字（Challenger 人員削減12万人超・SignalFire 新卒採用65%減・PwC AI求人+62%・米BEA/FRED 個人消費68%）、4つの備え、日本社会・地域への示唆、チェックリスト、考えてみよう2問を掲載。HejiTV新作（`https://youtu.be/2cteu-wLuak`）のiframeを埋め込み。
- `index.html`（新規カード・件数8件・HejiTV動画カード追加）、`about.html`（8記事）、`sitemap.xml` を更新。
- 検証：HTML 14ページ、内部リンク/画像 451件・アンカー 150件 BROKEN 0。禁止語（学生・授業・講義・ディスカッション・ゼミ・教員・大学）0件。公開HTMLの個人情報スキャンは既存のポリシー文言のみ。
- デプロイ：`scratch/jp-tourism-deploy/site.zip`（32ファイル、199.8KB）を Netlify の `tabi-bousai-note` に Publish new version（バックアップ: `site-before-ai-jobs-article-2026-12-25.zip`）。`K-占い`（amazing-kleicha-8fe744）は未変更（HTTP 200 確認）。ライブ確認スクリーンショット：`downloads/jp_tourism_mogawdat_live_2026-12-25.png`、`downloads/jp_tourism_mogawdat_live_2026-12-25_video.png`。

## 公開後の更新（2026-12-23・AIインフラ記事の追加と再デプロイ）

- 新規記事 `articles/ai-infrastructure-disruption.html`「AIサイバー攻撃で水・電気・物流が止まる？「60日以内」の警告と旅先の備え」を追加（カテゴリ：宿泊・観光の危機管理、カバー画像 `assets/img/cover-infrastructure.svg`）。SBSニュース（2026-12-18）とFox Newsのブラッド・スミス氏インタビュー、Dario Amodei「We Must Pace the Frontier」をもとに、旅行者向けの5つの備え・停電/断水/通信障害時の行動・公的情報源を整理。HejiTV新作（`https://youtu.be/7UQiqv30Flk`）のiframeを埋め込み。
- `index.html`（新規カード・件数7件・HejiTV動画カード追加）、`about.html`（7記事）、`sitemap.xml` を更新。
- 検証：HTML 13ページ、内部リンク/画像 418件・アンカー 135件 BROKEN 0。公開HTMLの個人情報スキャンは既存のポリシー文言のみ。
- デプロイ：`scratch/jp-tourism-deploy/site.zip`（30ファイル、187.8KB）を Netlify の `tabi-bousai-note` に Publish new version。`K-占い`（amazing-kleicha-8fe744）は未変更。

## 公開後の更新（2026-12-23）

- クイズの不具合修正：`quiz.js` の `answers` 配列が穴あき配列だったため、1問目に答えただけで結果カードと復習リスト（未回答が「undefined」表示）が出ていたのを、`new Array(QUESTIONS.length).fill(undefined)` にして全10問回答後に結果表示されるよう修正。
- 公開URLでの実機確認：全12ページ・CSS・JS・OG画像 HTTP 200、YouTube 埋め込み（記事3本のiframe）表示、画像破損0、カテゴリフィルター・用語集フィルター・クイズ10問の即時判定と結果表示・ベストスコア保存を確認。スクリーンショット：`downloads/jp_tourism_blog_live.png`。

- 一般読者向け文言調整（2026-12-23 再デプロイ）：学生・授業前提の表現を一般向けに変更（「学生が学べる」→「どなたでも気軽に学べる」、「ディスカッション課題」→「振り返りポイント」、「学習コース」→「4ステップガイド」、「学習済み」→「読了」、about の想定読者・オーバーツーリズム記事の「学生」表現を地域の人・観光に関心のある方へ）。機能・URL・sitemap・robots・og-image・quiz.js 修正・Amazonタグ（hejiuranai-22）は変更なし。

## ローカル検証結果（2026-12-23）

- 内部リンク・画像 383件、アンカー119件をチェック／破損 0（12ページ）
- 外部URL 66件を確認。公式情報源・参照ページなど 39件は HTTP 200/206、Amazon検索リンク5件は `tag=hejiuranai-22` 付きURLを確認（curlではAmazonがbot対策で503のため、ブラウザでの表示確認は公開後に行えます）
- 動作確認（Playwright / Chromium）：フィルター・検索・モバイルメニュー、学習コース進捗の保存／再読込、クイズ10問の即時判定・結果・リトライ、用語集20語の検索・絞り込み・ディープリンク、ホテル/ポケットチェックリストの保存、ディスカッション `<details>` 開閉。コンソールエラー 0
- モバイル（390px幅）横スクロール：index / study / quiz / glossary / 記事 すべて 0px
- スクリーンショット：`downloads/jp_tourism_blog_preview_desktop.png`（1440幅）、`downloads/jp_tourism_blog_preview_mobile.png`（390幅）
- 生成スクリプト：`scratch/jp-blog-build/`（`build.py` で再生成可能、`run_qa.py` で自動検証）
