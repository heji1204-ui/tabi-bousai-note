/* 旅と防災ノート — 10-question review quiz */
(function () {
  'use strict';

  var STORAGE_KEY = 'tabibousai_quiz_best_v1';

  var QUESTIONS = [
    {
      topic: '地震・自然災害',
      q: '旅行中に強い揺れを感じた。まず最初に取るべき行動は？',
      options: [
        '窓を開けて、すぐに外へ飛び出す',
        '低い姿勢になり、机の下などで頭を守る',
        'エレベーターで素早く1階へ降りる',
        '家族に電話をかけて状況を伝える'
      ],
      answer: 1,
      explanation: '揺れで危険なのは、落下物や家具の転倒、割れたガラスです。低い姿勢で丈夫な机の下に入り、クッションやバッグで頭を守ります。窓ガラス・自動販売機・ブロック塀から離れ、エレベーターは地震の後も含めて使いません。あわてて外へ飛び出すのも危険です。',
      link: { href: 'articles/earthquake-5-actions.html', label: '記事：旅行先で地震が起きたら最初に取るべき5つの行動' }
    },
    {
      topic: '地震・自然災害',
      q: '海の近くにいるときに長い揺れを感じた。津波について正しいものはどれ？',
      options: [
        '大津波警報は、予想される津波の高さが高いところで3mを超える場合に発表される',
        '津波は一度来たら終わりなので、1波をやり過ごせば安全だ',
        '津波警報が解除される前に、海へ戻ってもよい',
        '津波の避難は、車を使うのが原則だ'
      ],
      answer: 0,
      explanation: '気象庁の大津波警報は、予想される最大波の高さが高いところで3mを超える場合に発表されます（津波警報は1mを超え3m以下、津波注意報は0.2m以上1m以下）。津波は繰り返し襲い、後から来る波の方が高くなることもあります。海岸付近で強い揺れ、または弱くても長い揺れを感じたら、警報を待たずに高台・津波避難ビルへ。原則は徒歩で、解除まで安全な場所から離れないでください。',
      link: { href: 'articles/earthquake-5-actions.html#tsunami', label: '記事：海の近くなら、すぐ高台へ' }
    },
    {
      topic: '地震・自然災害',
      q: '電車や地下鉄に乗っているときに地震で緊急停車した。どうする？',
      options: [
        'ドアを開けて、自分で線路に降りる',
        '駅員・乗務員の指示を待ち、自分で線路には降りない',
        '窓から外に出て、走ってトンネルの外を目指す',
        '非常ベルを押して、全員に降りるよう伝える'
      ],
      answer: 1,
      explanation: '停電しても非常灯が点く場合が多く、線路には高圧電線など危険があります。自分で線路に降りるのは非常に危険です。駅員・乗務員のアナウンスと指示に従い、落ち着いて待ちましょう。',
      link: { href: 'articles/earthquake-5-actions.html#train', label: '記事：電車・地下鉄が止まったら、線路に降りない' }
    },
    {
      topic: '雪・気象・交通',
      q: '東京で雪の予報が出た。旅行者が気をつける交通について、正しいものはどれ？',
      options: [
        '数センチの雪でも、電車の運休・遅延や駅の入場規制が起きることがある',
        '車は夏タイヤでも問題ない',
        '自転車なら雪道でも安全に移動できる',
        '雪の日は、バスやタクシーが最も正確に動く'
      ],
      answer: 0,
      explanation: '東京は数センチの雪でも、電車やバスが止まったり、駅の入場規制が行われたりすることがあります。出発前に鉄道・バスの運行情報を必ず確認しましょう。自転車・バイクはとても滑りやすいので乗らず、車は冬用タイヤ・チェーンが必要です。',
      link: { href: 'articles/tokyo-snow-guide.html', label: '記事：東京で大雪・路面凍結の予報が出たら？' }
    },
    {
      topic: '雪・気象・交通',
      q: '雪道を歩くときの正しい歩き方はどれ？',
      options: [
        '手をポケットに入れて、素早く歩く',
        '小さな歩幅で、靴の裏全体を路面につけて歩く',
        'つま先だけで弾むように歩く',
        '横断歩道の白線の上を選んで歩く'
      ],
      answer: 1,
      explanation: '小さな歩幅でそろそろ歩く「ペンギン歩き」が基本です。靴の裏全体を路面につけ、両手はポケットから出してバランスを取ります。横断歩道の白線の上は乾いて見えても薄い氷膜で滑りやすく、マンホール、駅や店の出入口、下り坂も要注意です。',
      link: { href: 'articles/tokyo-snow-guide.html#walk', label: '記事：転ばない歩き方' }
    },
    {
      topic: '宿泊・観光の危機管理',
      q: 'ホテルや旅館に着いたら、まず確認したいことは？',
      options: [
        '避難経路図を見て、非常口・非常階段の位置を確認する',
        'エレベーターの場所だけを確認する',
        '部屋のテレビの大きさを確認する',
        '夜まで出かけて、帰ってから確認する'
      ],
      answer: 0,
      explanation: '旅館・ホテルなどの宿泊施設では、消防関係法令や各自治体の火災予防条例により、避難経路図の掲示など避難上必要な措置が求められています。部屋に入ったら避難経路図で現在地と2方向の階段を確認し、実際に廊下へ出て非常口の方向を見ておきましょう。靴・懐中電灯・携帯の置き場所も決めておくと安心です。',
      link: { href: 'articles/hotel-check-in-safety.html', label: '記事：ホテルや旅館に着いたら3分で確認！' }
    },
    {
      topic: '多言語対応',
      q: '外国人の旅行者向け防災アプリ「Safety tips」について、正しいものはどれ？',
      options: [
        '観光庁が監修し、15言語で緊急地震速報や津波警報をプッシュ通知する',
        '日本語だけに対応している',
        '通知は来ず、自分でページを開かないと見られない',
        '有料のアプリで、利用には登録が必要だ'
      ],
      answer: 0,
      explanation: 'Safety tips は観光庁監修の無料アプリです。15言語（日本語・英語・中国語の簡体字と繁体字・韓国語・ベトナム語・スペイン語・ポルトガル語・タイ語・インドネシア語・タガログ語・ネパール語・クメール語・ビルマ語・モンゴル語）に対応し、緊急地震速報・津波警報・気象特別警報などをプッシュ通知で知らせます。避難フローチャートやコミュニケーションカードも収録しています。',
      link: { href: 'articles/tourism-crisis-communication.html#tools', label: '記事：使える公的ツール（Safety tips・NHK WORLD・JNTO Hotline）' }
    },
    {
      topic: '日本社会・地域',
      q: '「多文化共生」の説明として、最も近いものはどれ？',
      options: [
        '国籍などの異なる人々が、互いの文化的差異を認め合い、対等な関係を築きながら、地域社会の構成員として共に生きていくこと',
        '外国人を一時的に受け入れて、観光消費を増やすこと',
        'すべての人を同じ文化や習慣に合わせること',
        '通訳がいないときは交流しないこと'
      ],
      answer: 0,
      explanation: '総務省の「地域における多文化共生推進プラン」に示された考え方です。災害時の支援体制づくりや「やさしい日本語」での情報発信、外国人防災リーダーの育成も、多文化共生の取組の一つです。',
      link: { href: 'articles/overtourism-and-community.html#kyosei', label: '記事：多文化共生と関係人口' }
    },
    {
      topic: '日本社会・地域',
      q: '観光庁の資料で「オーバーツーリズム」の課題として説明されているものは？',
      options: [
        '一部の地域や時間帯に観光客が集中し、過度の混雑やマナー違反が、住民の生活や旅行者の満足度に影響すること',
        '旅行者の数が減り、観光地が衰退すること',
        '観光業の収入がゼロになること',
        '日本人が海外旅行に行きすぎること'
      ],
      answer: 0,
      explanation: '観光庁は、観光客の受け入れと住民の生活の質の確保を両立する「持続可能な観光地域づくり」を目指しています。2025年の訪日外国人旅行者数は約4,268万人（初の4,000万人超え、過去最高）となり、観光庁は対策パッケージや「手ぶら観光」、混雑情報の発信、入場数規制などの取組を支援しています。',
      link: { href: 'articles/overtourism-and-community.html', label: '記事：インバウンド急増とオーバーツーリズム' }
    },
    {
      topic: '日本社会・地域',
      q: '「関係人口」とは何でしょう？',
      options: [
        'その地域に住んでいる「定住人口」',
        '観光で訪れる「交流人口」',
        '定住人口でも交流人口でもない、地域や地域の人々と多様に関わる人々',
        '都市部に集中する人口'
      ],
      answer: 2,
      explanation: '総務省は「関係人口」を、移住した「定住人口」でもなく、観光に来た「交流人口」でもない、地域や地域の人々と多様に関わる人々と定義しています。地域のイベントへの参加、副業、ふるさと納税、情報発信など、関わり方はさまざまです。旅行で訪れた人が、その地域のファンになることも関係人口の入り口です。',
      link: { href: 'articles/overtourism-and-community.html#kankei', label: '記事：関係人口という考え方' }
    }
  ];

  var list = document.getElementById('quiz-list');
  if (!list) return;

  var answers = [];
  var progressEl = document.getElementById('quiz-progress-text');
  var bestEl = document.getElementById('quiz-best');
  var resultEl = document.getElementById('quiz-result');
  var retryBtn = document.getElementById('quiz-retry');

  function loadBest() {
    try { return parseInt(window.localStorage.getItem(STORAGE_KEY) || '0', 10) || 0; } catch (e) { return 0; }
  }
  function saveBest(score) {
    try {
      if (score > loadBest()) window.localStorage.setItem(STORAGE_KEY, String(score));
    } catch (e) { /* ignore */ }
  }
  function renderBest() {
    if (!bestEl) return;
    var best = loadBest();
    bestEl.textContent = best > 0 ? 'ベストスコア：' + best + ' / ' + QUESTIONS.length : 'ベストスコア：まだありません';
  }

  function updateProgress() {
    if (progressEl) {
      progressEl.innerHTML = '回答済み <span>' + answers.filter(function (a) { return a !== undefined; }).length + '</span> / ' + QUESTIONS.length + ' 問';
    }
  }

  function buildQuestion(q, idx) {
    var card = document.createElement('section');
    card.className = 'quiz-card';
    card.setAttribute('aria-labelledby', 'quiz-q-' + idx);

    var head = document.createElement('div');
    head.className = 'quiz-head';
    head.innerHTML = '<span class="quiz-num" aria-hidden="true">' + (idx + 1) + '</span>' +
      '<div><span class="quiz-topic">' + q.topic + '</span>' +
      '<h2 class="quiz-q" id="quiz-q-' + idx + '">' + q.q + '</h2></div>';
    card.appendChild(head);

    var ul = document.createElement('ul');
    ul.className = 'quiz-options';
    var letters = ['A', 'B', 'C', 'D'];

    q.options.forEach(function (opt, oi) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.innerHTML = '<span class="opt-mark" aria-hidden="true">' + letters[oi] + '</span><span>' + opt + '</span>';
      btn.addEventListener('click', function () { choose(idx, oi, card, ul, feedback); });
      li.appendChild(btn);
      ul.appendChild(li);
    });
    card.appendChild(ul);

    var feedback = document.createElement('div');
    feedback.className = 'quiz-feedback';
    feedback.setAttribute('role', 'status');
    card.appendChild(feedback);

    return card;
  }

  function choose(idx, oi, card, ul, feedback) {
    if (answers[idx] !== undefined) return;
    answers[idx] = oi;
    var q = QUESTIONS[idx];
    var correct = oi === q.answer;
    var buttons = ul.querySelectorAll('.quiz-option');

    buttons.forEach(function (btn, bi) {
      btn.disabled = true;
      if (bi === q.answer) btn.classList.add('is-correct');
      if (bi === oi && !correct) btn.classList.add('is-wrong');
      if (bi !== q.answer && bi !== oi) btn.classList.add('is-muted');
    });

    feedback.className = 'quiz-feedback is-shown ' + (correct ? 'is-correct' : 'is-wrong');
    feedback.innerHTML = '<strong>' + (correct ? '正解！' : '不正解 — 正解は「' + q.options[q.answer] + '」') + '</strong>' +
      '<span>' + q.explanation + '</span>' +
      (q.link ? '<br><a href="' + q.link.href + '">' + q.link.label + ' →</a>' : '');

    updateProgress();
    if (answers.every(function (a) { return a !== undefined; })) showResult();
  }

  function showResult() {
    if (!resultEl) return;
    var score = 0;
    var wrong = [];
    QUESTIONS.forEach(function (q, i) {
      if (answers[i] === q.answer) score += 1;
      else wrong.push({ i: i, q: q });
    });
    saveBest(score);
    renderBest();

    var title, msg;
    if (score === QUESTIONS.length) {
      title = '満点！防災リーダー級です';
      msg = 'すべての分野をしっかり理解できています。学んだことを、まわりの人にも伝えてみましょう。';
    } else if (score >= 8) {
      title = 'すばらしい！あと少しで満点です';
      msg = 'まちがえた問題の解説を読み返すと、知識がもっと定着します。';
    } else if (score >= 6) {
      title = '合格ライン！復習でさらに伸びます';
      msg = '下の復習リストを見て、関連する記事や用語集を確認しましょう。';
    } else {
      title = 'もう一度、4ステップガイドから';
      msg = '下の復習リストと4ステップガイドを読んでから、もう一度挑戦してみてください。';
    }

    var reviewHtml = '';
    if (wrong.length) {
      reviewHtml = '<div class="result-review"><strong>復習リスト</strong>';
      wrong.forEach(function (w) {
        reviewHtml += '<div class="result-review-item"><b>Q' + (w.i + 1) + '</b>あなたの答え：「' + w.q.options[answers[w.i]] + '」／ 正解：「' + w.q.options[w.q.answer] + '」</div>';
      });
      reviewHtml += '</div>';
    }

    resultEl.innerHTML =
      '<div class="result-top">' +
        '<div class="result-score"><b>' + score + '</b><span>/ ' + QUESTIONS.length + ' 問正解</span></div>' +
        '<div class="result-text"><h2>' + title + '</h2><p>' + msg + '</p></div>' +
      '</div>' + reviewHtml +
      '<div class="result-actions">' +
        '<button type="button" class="btn btn--primary btn--sm" id="quiz-retry-inline">もう一度挑戦する</button>' +
        '<a class="btn btn--outline-light btn--sm" href="study.html">4ステップガイドへ戻る</a>' +
        '<a class="btn btn--outline-light btn--sm" href="glossary.html">用語集で復習する</a>' +
      '</div>';
    resultEl.classList.add('is-shown');

    var retryInline = document.getElementById('quiz-retry-inline');
    if (retryInline) retryInline.addEventListener('click', resetQuiz);
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function renderQuiz() {
    list.innerHTML = '';
    answers = new Array(QUESTIONS.length).fill(undefined);
    QUESTIONS.forEach(function (q, idx) {
      list.appendChild(buildQuestion(q, idx));
    });
    updateProgress();
    if (resultEl) {
      resultEl.classList.remove('is-shown');
      resultEl.innerHTML = '';
    }
  }

  function resetQuiz() {
    renderQuiz();
    list.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (retryBtn) retryBtn.addEventListener('click', resetQuiz);
  renderBest();
  renderQuiz();
})();
