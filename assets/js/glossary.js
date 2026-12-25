/* 旅と防災ノート — glossary (20 key terms) */
(function () {
  'use strict';

  var CATS = {
    quake: { label: '地震・自然災害', badge: 'badge--quake' },
    snow: { label: '雪・気象・交通', badge: 'badge--snow' },
    crisis: { label: '宿泊・観光の危機管理', badge: 'badge--crisis' },
    language: { label: '多言語対応', badge: 'badge--language' },
    society: { label: '日本社会・地域', badge: 'badge--society' },
    gear: { label: '防災グッズ・備え', badge: 'badge--gear' }
  };

  var TERMS = [
    {
      id: 'kankou-kiki', word: '観光危機管理', reading: 'かんこうききかんり', en: 'Tourism Crisis Management', ko: '관광 위기 관리', cat: 'crisis',
      desc: '観光客や観光産業に大きな影響を与える危機を想定し、被害を最小限にするため、減災・備え・対応・復興をあらかじめ計画・訓練しておくこと。観光庁と国連世界観光機関（UNWTO）は「減災（Risk Reduction）」「危機対応への備え（Readiness）」「危機への対応（Response）」「危機からの復興（Recovery）」の4つのRで整理しています。',
      link: { href: 'articles/tourism-crisis-communication.html#crisis-management', label: '解説：観光危機管理の4つのR' }
    },
    {
      id: 'shotou', word: '初動対応', reading: 'しょどうたいおう', en: 'Initial Response', ko: '초동 대응', cat: 'crisis',
      desc: '災害や危機の発生直後、最初に行う対応のこと。ゲストの安全確保と避難誘導、安否確認、情報収集、関係機関への通報などが含まれます。最初の数分から数時間の判断が、被害の大きさを左右します。',
      link: { href: 'articles/tourism-crisis-communication.html#crisis-management', label: '解説：危機発生時の対応（Response）' }
    },
    {
      id: 'eew', word: '緊急地震速報', reading: 'きんきゅうじしんそくほう', en: 'Earthquake Early Warning', ko: '긴급지진속보', cat: 'quake',
      desc: '地震の発生直後、強い揺れが来ることを知らせる情報。気象庁が発表し、Safety tips などのアプリでは、震度4以上が予想される地点に通知が届きます。数秒から数十秒の猶予を使って、頭を守るなどの身の安全確保に役立てます。',
      link: { href: 'articles/earthquake-5-actions.html', label: '記事：地震が起きたら最初に取るべき5つの行動' }
    },
    {
      id: 'tsunami', word: '津波警報', reading: 'つなみけいほう', en: 'Tsunami Warning', ko: '쓰나미(지진해일) 경보', cat: 'quake',
      desc: '予想される津波の最大波の高さが高いところで1mを超え、3m以下の場合に気象庁が発表します。沿岸部や川沿いにいる人は、直ちに高台や津波避難ビルなど安全な場所へ避難します。地震の発生から約3分を目標に発表されます。',
      link: { href: 'articles/earthquake-5-actions.html#tsunami', label: '解説：津波の警報と避難のポイント' }
    },
    {
      id: 'major-tsunami', word: '大津波警報', reading: 'おおつなみけいほう', en: 'Major Tsunami Warning', ko: '대쓰나미 경보', cat: 'quake',
      desc: '予想される津波の最大波の高さが高いところで3mを超える場合に発表され、「特別警報」に位置づけられます。沿岸部や川沿いの人はただちに高台や避難ビルへ。マグニチュード8を超える巨大地震では、高さを「巨大」「高い」とだけ伝えることがあります。',
      link: { href: 'articles/earthquake-5-actions.html#tsunami', label: '解説：津波の警報と避難のポイント' }
    },
    {
      id: 'kinkyu-hinan', word: '指定緊急避難場所', reading: 'していきんきゅうひなんばしょ', en: 'Designated Emergency Evacuation Site', ko: '지정 긴급 피난 장소', cat: 'quake',
      desc: '災害の危険から命を守るために、緊急的に逃げ込む場所。市町村が洪水・津波・地震などの災害種別ごとに指定します。大きな公園、津波避難タワー、高台にある広場などが例です。',
      link: { href: 'articles/hotel-check-in-safety.html', label: '記事：ホテル・旅館の避難チェック' }
    },
    {
      id: 'shitei-hinansho', word: '指定避難所', reading: 'していひなんじょ', en: 'Designated Evacuation Shelter', ko: '지정 피난소', cat: 'quake',
      desc: '家に戻れなくなった人が、災害の危険がなくなるまで一定期間滞在する施設。学校の体育館や公民館などで、災害種別を問わず指定されます。「命を守るために逃げる避難場所」と区別して覚えましょう。',
      link: { href: 'articles/hotel-check-in-safety.html', label: '記事：ホテル・旅館の避難チェック' }
    },
    {
      id: 'kitaku', word: '帰宅困難者', reading: 'きたくこんなんしゃ', en: 'Stranded People (Unable to Return Home)', ko: '귀가 곤란자', cat: 'crisis',
      desc: '災害で鉄道などが止まり、外出先や勤務先からすぐに自宅へ帰れなくなった人々。大都市では大量に発生し、駅周辺の混雑や救助活動の妨げになります。むやみに歩いて帰るのではなく、安全な場所に留まることが大切です。',
      link: { href: 'articles/overtourism-and-community.html#disaster', label: '解説：災害時の受け入れと一斉帰宅抑制' }
    },
    {
      id: 'issei', word: '一斉帰宅抑制', reading: 'いっせいきたくよくせい', en: 'Restraint from Simultaneous Returning Home', ko: '일제 귀가 억제', cat: 'society',
      desc: '災害時に多くの人が一斉に帰宅しようとすると、火災や建物の倒壊の危険にさらされ、救助活動の妨げになります。そのため帰宅を控え、職場や施設など安全な場所に留まること。東京都帰宅困難者対策条例（2013年4月施行）で呼びかけられています。',
      link: { href: 'articles/overtourism-and-community.html#disaster', label: '解説：災害時の受け入れと一斉帰宅抑制' }
    },
    {
      id: 'iceburn', word: 'アイスバーン（ブラックアイスバーン）', reading: 'アイスバーン', en: 'Black Ice', ko: '블랙아이스(결빙 노면)', cat: 'snow',
      desc: '雪が溶けて再び凍った、鏡のように光る氷の路面。日陰や裏通り、夜間や朝方は、見た目では凍っていると分かりにくいブラックアイスバーンになります。降雪から24時間以内は特に注意が必要です。',
      link: { href: 'articles/tokyo-snow-guide.html#walk', label: '解説：翌朝のブラックアイスと落雪' }
    },
    {
      id: 'penguin', word: 'ペンギン歩き', reading: 'ペンギンあるき', en: 'Penguin Walk', ko: '펭귄 걷기', cat: 'snow',
      desc: '雪道や凍結した路面で転ばないための歩き方。小さな歩幅で、靴の裏全体を路面につけるようにそろそろ歩きます。両手はポケットから出し、帽子や手袋で転んだときのけがを防ぎましょう。',
      link: { href: 'articles/tokyo-snow-guide.html#walk', label: '解説：転ばない歩き方' }
    },
    {
      id: 'yasashii', word: 'やさしい日本語', reading: 'やさしいにほんご', en: 'Easy Japanese (Plain Japanese)', ko: '쉬운 일본어', cat: 'language',
      desc: '外国人にも分かりやすく伝わるように、短い文・簡単な言葉・ふりがなを使った日本語。災害時の情報発信や案内で活用されます。漢字を減らし、1文に1つのことを伝えるのがコツです。',
      link: { href: 'articles/tourism-crisis-communication.html#principles', label: '解説：伝わる多言語対応の3つの原則' }
    },
    {
      id: 'safetytips', word: 'Safety tips', reading: 'セーフティチップス', en: 'Safety tips (disaster information app)', ko: '세이프티 팁스 앱', cat: 'language',
      desc: '観光庁が監修する、外国人旅行者向けの無料の災害情報アプリ。15言語に対応し、緊急地震速報・津波警報・気象特別警報などをプッシュ通知で知らせます。避難フローチャートや、5言語のコミュニケーションカードも収録しています。',
      link: { href: 'articles/tourism-crisis-communication.html#tools', label: '解説：使える公的ツール' }
    },
    {
      id: 'tagengo', word: '多言語対応', reading: 'たげんごたいおう', en: 'Multilingual Support', ko: '다언어 대응', cat: 'language',
      desc: '情報を英語・中国語・韓国語など複数の言語で伝えること。翻訳だけに頼らず、ピクトグラムや写真、やさしい日本語、ジェスチャーを組み合わせると、災害時にも伝わりやすくなります。',
      link: { href: 'articles/tourism-crisis-communication.html#principles', label: '解説：伝わる多言語対応の3つの原則' }
    },
    {
      id: 'bcp', word: 'BCP（事業継続計画）', reading: 'ビーシーピー', en: 'Business Continuity Plan', ko: '사업계속계획(BCP)', cat: 'crisis',
      desc: '災害や事故などの不測の事態が起きても、必要な事業を続け、早く復旧できるように事前に決めておく計画。宿泊施設でも、従業員とゲストの安全確保や営業再開の手順などを定めることが求められます。',
      link: { href: 'articles/tourism-crisis-communication.html#crisis-management', label: '解説：観光危機管理の4つのR' }
    },
    {
      id: 'overtourism', word: 'オーバーツーリズム', reading: 'オーバーツーリズム', en: 'Overtourism', ko: '오버투어리즘', cat: 'society',
      desc: '特定の地域や時間帯に観光客が集中し、過度の混雑やマナー違反によって、地域住民の生活や旅行者の満足度に悪影響が出る問題。観光庁は、受け入れと住民の生活の両立を目指して対策を支援しています。',
      link: { href: 'articles/overtourism-and-community.html', label: '記事：インバウンド急増とオーバーツーリズム' }
    },
    {
      id: 'kankei', word: '関係人口', reading: 'かんけいじんこう', en: 'Related Population', ko: '관계인구', cat: 'society',
      desc: '移住した「定住人口」でも、観光に来た「交流人口」でもない、地域や地域の人々と多様に関わる人々。総務省が提唱する考え方で、地域のイベントへの参加、副業、ふるさと納税、情報発信なども含まれます。',
      link: { href: 'articles/overtourism-and-community.html#kankei', label: '解説：関係人口という考え方' }
    },
    {
      id: 'tabunka', word: '多文化共生', reading: 'たぶんかきょうせい', en: 'Multicultural Coexistence', ko: '다문화 공생', cat: 'society',
      desc: '国籍などの異なる人々が、互いの文化的差異を認め合い、対等な関係を築きながら、地域社会の構成員として共に生きていくこと。総務省の「地域における多文化共生推進プラン」（2020年9月改訂）に基本理念が示されています。',
      link: { href: 'articles/overtourism-and-community.html#kyosei', label: '解説：多文化共生と関係人口' }
    },
    {
      id: 'chiiki-bousai', word: '地域防災力', reading: 'ちいきぼうさいりょく', en: 'Community Disaster Resilience', ko: '지역방재력', cat: 'society',
      desc: '地域の住民・自治体・企業・学校などが協力して、災害の被害を減らし、早く回復する力。防災訓練や備蓄、災害時の外国人支援、避難所運営などを通じて高められます。',
      link: { href: 'articles/overtourism-and-community.html#kyosei', label: '解説：多文化共生と地域防災力' }
    },
    {
      id: 'zerofive', word: '00000JAPAN', reading: 'ファイブゼロジャパン', en: '00000JAPAN (disaster free Wi-Fi)', ko: '재난 무료 Wi-Fi 00000JAPAN', cat: 'gear',
      desc: '大規模な災害時に、通信事業者が無料で公衆無線LANを開放する統一ネットワーク名（SSID）。総務省が呼びかけています。パスワードは不要ですが通信は暗号化されないため、個人情報の入力は避けましょう。',
      link: { href: 'articles/earthquake-5-actions.html#tools', label: '解説：役立つツールと連絡先' }
    }
  ];

  var grid = document.getElementById('term-grid');
  if (!grid) return;

  var searchInput = document.getElementById('glossary-search');
  var countEl = document.getElementById('glossary-count');
  var noRes = document.getElementById('glossary-no-results');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.gchip[data-cat]'));
  var activeCat = 'all';

  function normalize(s) { return String(s || '').toLowerCase().normalize('NFKC'); }

  function render() {
    var q = normalize(searchInput ? searchInput.value.trim() : '');
    grid.innerHTML = '';
    var shown = 0;
    TERMS.forEach(function (t) {
      var cat = CATS[t.cat];
      var hay = normalize([t.word, t.reading, t.en, t.ko, t.desc, cat.label].join(' '));
      var catOk = activeCat === 'all' || t.cat === activeCat;
      var qOk = !q || hay.indexOf(q) !== -1;
      if (!catOk || !qOk) return;
      shown += 1;

      var card = document.createElement('article');
      card.className = 'term-card';
      card.id = 'term-' + t.id;
      card.innerHTML =
        '<div class="term-head">' +
          '<h2 class="term-word">' + t.word + '</h2>' +
          '<span class="term-reading">' + t.reading + '</span>' +
          '<span class="badge ' + cat.badge + '">' + cat.label + '</span>' +
        '</div>' +
        '<div class="term-langs">' +
          '<span><b>EN</b>' + t.en + '</span>' +
          '<span><b>KO</b>' + t.ko + '</span>' +
        '</div>' +
        '<p class="term-desc">' + t.desc + '</p>' +
        '<div class="term-foot">' +
          (t.link ? '<a class="term-link" href="' + t.link.href + '">' + t.link.label + ' →</a>' : '<span></span>') +
        '</div>';
      grid.appendChild(card);
    });

    if (countEl) {
      countEl.innerHTML = q
        ? '「' + escapeHtml(searchInput.value.trim()) + '」の検索結果：<strong>' + shown + '語</strong> / 全' + TERMS.length + '語'
        : '全<strong>' + shown + '語</strong>を表示中（全' + TERMS.length + '語）';
    }
    if (noRes) noRes.hidden = shown !== 0;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function setCat(cat) {
    activeCat = cat;
    chips.forEach(function (c) {
      var on = c.getAttribute('data-cat') === cat;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      setCat(chip.getAttribute('data-cat'));
      render();
    });
  });
  if (searchInput) searchInput.addEventListener('input', render);

  // Deep link: glossary.html?cat=quake
  try {
    var params = new URLSearchParams(window.location.search);
    var initial = params.get('cat');
    if (initial && (initial === 'all' || CATS[initial])) setCat(initial);
  } catch (e) { /* ignore */ }

  render();
})();
