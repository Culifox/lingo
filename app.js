(function () {
  var KEY = 'lingo_v2';
  var SUPABASE_URL = 'https://coykcegfpkmyjkzafabl.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_A-Aabv-Ipa_ttsP8OfzixA_gcS7R_K6';
  var sb = (window.supabase && window.supabase.createClient) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
  var D = window.B1_DATA;
  var INTERVALS = [1, 3, 7, 14, 30];

  var state = load();
  var ui = { tab: 'lessons', shelf: null, unit: null, ex: null, article: null, song: null, artMode: 'articles', songTr: true, review: null, slangMode: 'phrases', user: null };
  var main = document.getElementById('app-main');

  /* ---------- состояние ---------- */
  function blank() { return { units: {}, words: [], articles: {}, songs: {}, ts: 0 }; }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.units) { s.articles = s.articles || {}; s.songs = s.songs || {}; return s; } } catch (e) {}
    return blank();
  }
  var pushTimer = null;
  function save() {
    state.ts = Date.now();
    localStorage.setItem(KEY, JSON.stringify(state));
    if (ui.user) { clearTimeout(pushTimer); pushTimer = setTimeout(push, 1200); }
  }
  function push() {
    if (!sb || !ui.user) return;
    sb.from('user_progress').select('state').eq('user_id', ui.user.id).maybeSingle().then(function (r) {
      var all = (r.data && r.data.state) || {};
      all.lingo2 = state;
      return sb.from('user_progress').upsert({ user_id: ui.user.id, state: all, updated_at: new Date().toISOString() });
    }).catch(function () {});
  }
  function pull() {
    if (!sb || !ui.user) return Promise.resolve();
    return sb.from('user_progress').select('state').eq('user_id', ui.user.id).maybeSingle().then(function (r) {
      var remote = r.data && r.data.state && r.data.state.lingo2;
      if (remote && remote.ts > (state.ts || 0)) {
        remote.articles = remote.articles || {};
        remote.songs = remote.songs || {};
        state = remote; localStorage.setItem(KEY, JSON.stringify(state));
      } else { push(); }
      render();
    }).catch(function () {});
  }

  /* ---------- утилиты ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addDays(n) { var d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function toast(m) { var t = document.getElementById('toast'); t.textContent = m; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(function () { t.hidden = true; }, 1800); }
  function norm(s) { return String(s).toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trim(); }

  var murphyOrdered = D.murphyUnits; // порядок как в учебнике
  function festiveOverlay() {
    return '<svg class="festive-garland" viewBox="0 0 360 20" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 3 Q 90 16, 180 4 T 360 6" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/>' +
      '<circle cx="42" cy="9" r="3" fill="#f2c9bc"/><circle cx="102" cy="11" r="2.8" fill="#ffe6db"/>' +
      '<circle cx="164" cy="6" r="2.8" fill="#bbd2e0"/><circle cx="228" cy="7" r="3" fill="#f2c9bc"/>' +
      '<circle cx="292" cy="10" r="2.8" fill="#ffe6db"/><circle cx="338" cy="7" r="2.5" fill="#bbd2e0"/></svg>' +
      '<div class="festive-snow" aria-hidden="true">' +
      '<i style="left:10%;width:4px;height:4px;animation-duration:7.5s;animation-delay:-1s"></i>' +
      '<i style="left:32%;width:3px;height:3px;animation-duration:9s;animation-delay:-4s"></i>' +
      '<i style="left:58%;width:4px;height:4px;animation-duration:8s;animation-delay:-2s"></i>' +
      '<i style="left:82%;width:3px;height:3px;animation-duration:10s;animation-delay:-5s"></i></div>';
  }
  function heroCard(opts) {
    var cls = 'card hero ' + (opts.tone || 'plum') +
      (opts.photo ? ' has-photo' : '') +
      (opts.lightPhoto ? ' light-photo' : '');
    var st = opts.photo ? ' style="background-image:url(\'' + opts.photo + '\')"' : '';
    return '<div class="' + cls + '"' + st + '>' +
      (opts.festive ? festiveOverlay() : '') +
      '<span class="vf tl"></span><span class="vf tr"></span><span class="vf bl"></span><span class="vf br"></span>' +
      (opts.mark ? '<span class="watermark" aria-hidden="true">' + esc(opts.mark) + '</span>' : '') +
      '<div class="hero-inner">' +
        (opts.kicker ? '<div class="hero-kicker">' + esc(opts.kicker) + '</div>' : '') +
        '<div class="hero-name">' + opts.title + '</div>' +
        (opts.sub ? '<p class="hero-sub">' + esc(opts.sub) + '</p>' : '') +
      '</div>' +
      (opts.cta ? '<div class="hero-actions">' + opts.cta + '</div>' : '') +
    '</div>';
  }

  var BOOKS = {
    murphy: { name: 'Murphy: Grammar in Use', short: 'M', units: function () { return murphyOrdered; }, sections: function () { return D.murphySections; } },
    business: { name: 'Business Vocabulary in Use', short: 'B', units: function () { return D.businessUnits; }, sections: function () { return D.businessSections; } }
  };
  var HINTS = {
    1: 'Что происходит прямо сейчас', 2: 'Привычки и факты', 3: 'Обычно или сейчас', 4: 'Глаголы, которые меняют значение',
    5: 'Закончилось в прошлом', 6: 'Что шло в момент в прошлом', 7: 'Результат сейчас: just, already, yet',
    8: 'Период ещё идёт: today, ever, been и gone', 9: 'Процесс, который идёт до сих пор', 10: 'Процесс или результат',
    11: 'Как долго: вопросы How long', 12: 'For, since и when', 13: 'Время названо или нет', 14: 'Ещё сравнение: ago, already',
    15: 'Раньше другого действия в прошлом', 16: 'Шло долго до момента в прошлом', 17: 'Владение и действия', 18: 'Прошлые привычки'
  };
  function lessonOf(u) { return u.book === 'murphy' && D.lessons[u.num] ? D.lessons[u.num] : null; }
  function stats(book) {
    var us = BOOKS[book].units();
    var done = us.filter(function (u) { return state.units[u.id] === 'done'; }).length;
    return { done: done, total: us.length };
  }
  function nextUnit() {
    var us = murphyOrdered;
    var pending = us.filter(function (u) { return state.units[u.id] !== 'done'; });
    var withLesson = pending.filter(lessonOf);
    return withLesson[0] || pending[0] || null;
  }
  function findUnit(id) {
    return D.murphyUnits.concat(D.businessUnits).filter(function (u) { return u.id === id; })[0];
  }
  function bar(done, total) { return '<div class="progress"><i style="width:' + (total ? Math.round(done / total * 100) : 0) + '%"></i></div>'; }

  /* ---------- Уроки ---------- */
  function renderLessons() {
    if (ui.ex) return renderExercise();
    if (ui.unit) return renderUnit();
    if (ui.shelf) return renderShelf();
    var nu = nextUnit();
    var h = '<h1>Уроки <em>в твоём ритме</em></h1><p class="sub">Один юнит за раз — без спешки и зубрёжки</p>';
    if (nu) {
      h += heroCard({
        tone: 'plum',
        photo: 'img/hero-lessons.jpg',
        kicker: 'Следующий урок',
        title: (nu.book === 'murphy' ? '<em>Unit ' + nu.num + '.</em> ' : '') + esc(nu.title),
        mark: nu.book === 'murphy' ? 'U' + nu.num : 'B1',
        cta: '<button class="btn butter" data-act="open-unit" data-id="' + nu.id + '">Начать урок →</button>'
      });
    }
    h += '<h2>Книги и <em>разделы</em></h2>';
    ['murphy', 'business'].forEach(function (b, idx) {
      var s = stats(b);
      h += '<div class="card shelf ' + (idx === 0 ? 'dashed' : 'butter-ico') + '" data-act="open-shelf" data-id="' + b + '">' +
        '<div class="ico">' + BOOKS[b].short + '</div>' +
        '<div class="grow"><h3>' + BOOKS[b].name + '</h3><div class="cap">Пройдено ' + s.done + ' из ' + s.total + '</div>' + bar(s.done, s.total) + '</div>' +
        '<span class="shelf-arrow">→</span></div>';
    });
    h += '<div class="card shelf dashed-ico" data-act="soon"><div class="ico">+</div><div class="grow"><h3>Правила из других источников</h3><div class="cap">Скоро добавим</div></div></div>';
    main.innerHTML = h;
  }

  function renderShelf() {
    var b = BOOKS[ui.shelf], s = stats(ui.shelf);
    var h = '<button class="back" data-act="back">← Назад</button><h1>' + b.name + '</h1>' + (ui.shelf === 'murphy' ? '<p class="sub">Все уроки расположены в том же порядке, что и в учебнике. Юниты с цифрами 1 и 2 — разные части одной темы (подсказка есть под названием).</p>' : '') + '<p class="cap">Пройдено ' + s.done + ' из ' + s.total + '</p>' + bar(s.done, s.total);
    b.sections().forEach(function (sec) {
      var us = b.units().filter(function (u) { return u.sectionId === sec.id; });
      if (!us.length) return;
      h += '<h2>' + esc(sec.ruTitle || sec.title) + '</h2>';
      us.forEach(function (u) {
        var st = state.units[u.id];
        h += '<div class="card unit" data-act="open-unit" data-id="' + u.id + '"><div class="num">' + (u.num || '') + '</div><div class="t">' + esc(u.title) + (lessonOf(u) && HINTS[u.num] && u.book === 'murphy' ? '<div class="hint">' + esc(HINTS[u.num]) + '</div>' : '') + '</div>' +
          (lessonOf(u) ? '' : '<span class="tag">Скоро</span>') + '<span class="dot ' + (st || '') + '"></span></div>';
      });
    });
    main.innerHTML = h;
  }

  function renderUnit() {
    var u = findUnit(ui.unit), les = lessonOf(u), st = state.units[u.id];
    var h = '<button class="back" data-act="back">← Назад</button><h1>' + (u.book === 'murphy' ? 'Unit ' + u.num : esc(BOOKS[u.book].name)) + '</h1><p class="sub">' + esc(u.title) + '</p>';
    if (!les) {
      h += '<div class="card empty">Урок для этого юнита ещё не готов.<br>Можно открыть его в книге и отметить здесь.</div>' +
        '<button class="btn sage" data-act="mark" data-st="done">Отметить пройденным</button>';
    } else {
      h += '<div class="card">';
      les.rule.forEach(function (r) { h += '<div class="rule-h">' + esc(r.h) + '</div><p class="rule-p">' + esc(r.p) + '</p>'; });
      h += '<div class="examples">' + les.ex.map(function (e) { return '<div>' + esc(e) + '</div>'; }).join('') + '</div></div>';
      h += '<button class="btn" data-act="start-ex">К упражнениям</button>';
    }
    if (st) h += '<div class="spacer"></div><div class="cap" style="text-align:center">Сейчас: ' + (st === 'done' ? 'пройден' : 'надо повторить') + '</div>';
    main.innerHTML = h;
  }

  function renderExercise() {
    var e = ui.ex, les = lessonOf(findUnit(ui.unit)), list = les.ex2;
    if (e.i >= list.length) {
      var h = '<h1>Готово</h1><div class="card butter" style="text-align:center;padding:26px 16px"><div class="score-big">' + e.score + ' / ' + list.length + '</div><p class="sub" style="margin:0">' +
        (e.score === list.length ? 'Без единой ошибки' : e.score >= list.length - 1 ? 'Почти идеально' : 'Стоит повторить позже') + '</p></div>' +
        '<button class="btn" data-act="mark" data-st="done">Отметить пройденным</button><button class="btn powder" data-act="mark" data-st="repeat">Повторить позже</button><button class="btn ghost" data-act="start-ex">Пройти ещё раз</button>';
      main.innerHTML = h; return;
    }
    var q = list[e.i];
    var h2 = '<button class="back" data-act="exit-ex">← К уроку</button><div class="cap">' + (e.i + 1) + ' из ' + list.length + '</div>' + bar(e.i, list.length) +
      '<div class="q">' + esc(q.q).replace('___', '<span style="color:var(--ind)">____</span>') + '</div>';
    if (q.t === 'choice') {
      h2 += q.o.map(function (o, i) {
        var cls = '';
        if (e.answered) { if (i === q.a) cls = ' right'; else if (i === e.pick) cls = ' wrong'; }
        return '<button class="opt' + cls + '" data-act="pick" data-i="' + i + '"' + (e.answered ? ' disabled' : '') + '>' + esc(o) + '</button>';
      }).join('');
    } else {
      h2 += '<input id="fill" class="inp" autocomplete="off" autocapitalize="off" placeholder="Напиши ответ"' + (e.answered ? ' disabled value="' + esc(e.text) + '"' : '') + '>';
      if (!e.answered) h2 += '<button class="btn" data-act="check">Проверить</button>';
    }
    if (e.answered) {
      h2 += '<div class="fb ' + (e.ok ? 'ok' : 'no') + '">' + (e.ok ? 'Верно. ' : 'Не совсем. ' + (q.t === 'fill' ? 'Ответ: ' + esc(q.a[0]) + '. ' : '')) + esc(q.w) + '</div><button class="btn" data-act="next">' + (e.i + 1 === list.length ? 'Результат' : 'Дальше') + '</button>';
    }
    main.innerHTML = h2;
    var f = document.getElementById('fill');
    if (f && !e.answered) { f.focus(); f.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') doCheck(); }); }
  }
  function answer(ok) { ui.ex.answered = true; ui.ex.ok = ok; if (ok) ui.ex.score++; render(); }
  function doCheck() {
    var f = document.getElementById('fill'); if (!f || ui.ex.answered) return;
    var q = lessonOf(findUnit(ui.unit)).ex2[ui.ex.i];
    var v = norm(f.value); ui.ex.text = f.value;
    answer(q.a.some(function (a) { return norm(a) === v; }));
  }

  /* ---------- Слова ---------- */
  function dueWords() { return state.words.filter(function (w) { return !w.due || w.due <= today(); }); }
  function renderWords() {
    if (ui.review) return renderReview();
    var due = dueWords().length;
    var h = '<h1>Личный <em>словарик</em></h1><p class="sub">Слова и живые фразы, которые реально нужны</p>';
    h += heroCard({
      tone: 'plum',
      photo: 'img/hero-words.jpg',
      kicker: 'Сегодня повторить',
      title: '<em>' + due + '</em> ' + plural(due, 'слово', 'слова', 'слов'),
      mark: 'hello',
      cta: '<button class="btn butter"' + (due ? '' : ' disabled') + ' data-act="review">Повторять →</button>'
    });
    h += '<h2>Найти и <em>добавить</em></h2><div class="card dashed dict-search-card">' +
      '<div class="dict-search-row"><input id="dict-q" class="inp" placeholder="Слово или фраза на английском" autocapitalize="off" autocomplete="off">' +
      '<button class="btn" data-act="dict-search">Найти</button></div>' +
      '<div class="cap" style="margin-top:8px">Словарь сам найдёт перевод, фразы и примеры — добавишь в 1 нажатие.</div></div>';
    h += '<details class="card manual-box"><summary>Добавить вручную</summary>' +
      '<div style="margin-top:10px"><input id="w-en" class="inp" placeholder="Слово или фраза на английском" autocapitalize="off">' +
      '<input id="w-ru" class="inp" placeholder="Перевод"><input id="w-ex" class="inp" placeholder="Пример (необязательно)">' +
      '<button class="btn butter" data-act="add-word">Добавить</button></div></details>';
    h += '<h2>Все слова (' + state.words.length + ')</h2>';
    if (!state.words.length) h += '<div class="empty"><div class="empty-word">empty</div>Пока пусто. Найди первое слово выше или выдели его в статье.</div>';
    state.words.slice().reverse().forEach(function (w) {
      h += '<div class="card vrow"><div class="grow"><h3>' + esc(w.en) + '</h3><div class="cap">' + esc(w.ru) + (w.ex ? '<br><i>' + esc(w.ex) + '</i>' : '') + '</div></div><button class="x" data-act="del-word" data-id="' + w.id + '" aria-label="Удалить">×</button></div>';
    });
    main.innerHTML = h;
    var dq = document.getElementById('dict-q');
    if (dq) dq.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && dq.value.trim() && window.LINGO_DICT) window.LINGO_DICT.open(dq.value.trim(), ''); });
  }
  function hasWord(en) { return state.words.some(function (w) { return norm(w.en) === norm(en); }); }
  function plural(n, a, b, c) { var m = n % 10, k = n % 100; return (m === 1 && k !== 11) ? a : (m >= 2 && m <= 4 && (k < 10 || k >= 20)) ? b : c; }
  function addWord(en, ru, ex) {
    en = (en || '').trim(); ru = (ru || '').trim();
    if (!en || !ru) { toast('Нужны слово и перевод'); return false; }
    if (state.words.some(function (w) { return norm(w.en) === norm(en); })) { toast('Это слово уже есть'); return false; }
    state.words.push({ id: 'w' + Date.now() + Math.floor(Math.random() * 1000), en: en, ru: ru, ex: (ex || '').trim(), step: 0, due: today() });
    save(); return true;
  }
  function renderReview() {
    var r = ui.review;
    if (r.i >= r.ids.length) {
      main.innerHTML = '<h1>Готово</h1><div class="card butter" style="text-align:center;padding:28px 16px"><div class="score-big">done</div><div class="hero-name" style="margin-top:6px">Повторение закончено</div></div><button class="btn" data-act="exit-review">Назад к словарю</button>';
      return;
    }
    var w = state.words.filter(function (x) { return x.id === r.ids[r.i]; })[0];
    var h = '<button class="back" data-act="exit-review">← Назад</button><div class="cap">' + (r.i + 1) + ' из ' + r.ids.length + '</div>' + bar(r.i, r.ids.length);
    h += '<div class="card flash" data-act="flip"><div>' + (r.flip ? '<div class="big">' + esc(w.ru) + '</div>' + (w.ex ? '<div class="small"><i>' + esc(w.ex) + '</i></div>' : '') : '<div class="big">' + esc(w.en) + '</div><div class="small">Нажми, чтобы перевернуть</div>') + '</div></div>';
    if (r.flip) h += '<div class="row"><button class="btn sec" data-act="rate" data-v="0">Ещё раз</button><button class="btn sage" data-act="rate" data-v="1">Знаю</button></div>';
    main.innerHTML = h;
  }

  /* ---------- Сленг и реакции ---------- */
  var MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  function weekInfo(total) {
    var s = new Date(D.contentStart + 'T00:00:00'), n = new Date(); n.setHours(0, 0, 0, 0);
    var idx = Math.max(0, Math.floor((n - s) / 86400000 / 7));
    var cur = Math.min(idx, total - 1);
    var nd = new Date(s.getTime() + (idx + 1) * 7 * 86400000);
    return { cur: cur, hasNext: idx + 1 < total, next: nd.getDate() + ' ' + MONTHS[nd.getMonth()] };
  }
  function phraseCard(s) {
    var has = state.words.some(function (w) { return norm(w.en) === norm(s.phrase); });
    return '<div class="card"><div class="slang-p">' + esc(s.phrase) + '</div><div class="slang-ru">' + esc(s.ru) + '</div><div class="slang-ex">' + esc(s.ex) + '</div>' +
      (s.note ? '<div class="cap" style="margin-top:6px">' + esc(s.note) + '</div>' : '') +
      '<div style="margin-top:10px"><button class="btn small ' + (has ? 'ghost' : 'sec') + '" data-act="slang-add" data-id="' + s.id + '"' + (has ? ' disabled' : '') + '>' + (has ? 'В словаре' : '+ В словарь') + '</button></div></div>';
  }
  function reactCard(r) {
    var has = state.words.some(function (w) { return norm(w.en) === norm(r.en); });
    return '<div class="react ' + r.tone + '">' +
      '<div class="react-en">' + esc(r.en) + '</div>' +
      '<div class="react-ru">' + esc(r.ru) + '</div>' +
      '<div class="react-foot"><span class="react-tag">reaction</span>' +
      '<button class="btn small ' + (has ? 'ghost' : 'navy') + '" data-act="react-add" data-id="' + r.id + '"' + (has ? ' disabled' : '') + '>' + (has ? 'В словаре' : '+ В словарь') + '</button></div></div>';
  }
  var SHOW_REACT = true; // editorial reaction posters
  function renderSlang() {
    var isReact = SHOW_REACT && ui.slangMode === 'react';
    var weeks = isReact ? D.reactWeeks : D.slangWeeks;
    var wi = weekInfo(weeks.length);
    var h = '<h1>Живой <em>сленг</em></h1><p class="sub">Американский, как говорят на самом деле</p>' +
      (SHOW_REACT ? '<div class="seg"><button class="' + (!isReact ? 'on' : '') + '" data-act="mode" data-id="phrases">Фразы</button><button class="' + (isReact ? 'on' : '') + '" data-act="mode" data-id="react">Реакции</button></div>' : '') +
      '<div class="card powder weekbox"><b>Новая подборка каждый понедельник</b><br><span class="cap">Сейчас неделя ' + (wi.cur + 1) + ' из ' + weeks.length + (wi.hasNext ? '. Следующая откроется ' + wi.next : '. Новые добавим скоро') + '</span></div>';
    var render = isReact ? reactCard : phraseCard;
    h += '<h2>Эта неделя</h2>' + weeks[wi.cur].map(render).join('');
    if (wi.cur > 0) {
      h += '<h2>Прошлые недели</h2>';
      for (var k = wi.cur - 1; k >= 0; k--) h += '<div class="cap weeklabel">Неделя ' + (k + 1) + '</div>' + weeks[k].map(render).join('');
    }
    main.innerHTML = h;
  }

  /* ---------- Я ---------- */
  function renderMe() {
    var ms = stats('murphy'), bs = stats('business');
    var h = '<h1>Твой <em>прогресс</em></h1>' +
      heroCard({
        tone: 'plum',
        photo: 'img/hero-progress.jpg',
        kicker: 'Маршрут',
        title: 'Точка <em>A → B</em>',
        sub: 'Фиксируем каждый пройденный урок и слово',
        mark: 'go'
      }) +
      '<div class="card dashed route-card">' +
        '<svg class="route-svg" viewBox="0 0 320 44" fill="none" aria-hidden="true">' +
          '<path d="M10 34 C 78 6, 138 40, 204 16 C 248 2, 286 24, 310 12" stroke="#262626" stroke-width="1.8" stroke-dasharray="4 4"/>' +
          '<circle cx="10" cy="34" r="5" fill="#f2c9bc" stroke="#262626" stroke-width="1.5"/>' +
          '<circle cx="310" cy="12" r="5" fill="#3e3249"/>' +
        '</svg>' +
        '<div class="route-labels"><span>A · старт</span><span>B · уверенный B2</span></div>' +
      '</div>' +
      '<div class="stat"><div class="card powder"><b>' + (ms.done + bs.done) + '</b><span class="cap">Пройдено уроков</span></div><div class="card butter"><b>' + state.words.length + '</b><span class="cap">Слов в словаре</span></div></div>';
    h += '<h2>Синхронизация</h2>';
    if (ui.user) {
      h += '<div class="card"><div class="cap">Ты вошла как</div><h3>' + esc(ui.user.email) + '</h3><p class="cap">Прогресс сохраняется и на других устройствах.</p><button class="btn ghost" data-act="logout">Выйти</button></div>';
    } else {
      h += '<div class="card"><p class="cap" style="margin-top:0">Войди, чтобы прогресс был на всех устройствах. Пароль от 6 символов.</p>' +
        '<input id="a-mail" class="inp" type="email" placeholder="Email" autocapitalize="off"><input id="a-pass" class="inp" type="password" placeholder="Пароль">' +
        '<div class="row"><button class="btn" data-act="login">Войти</button><button class="btn sec" data-act="signup">Регистрация</button></div></div>';
    }
    main.innerHTML = h;
  }
  function authErr(e) {
    var m = (e && e.message) || '';
    if (/Invalid login/i.test(m)) return 'Неверный email или пароль';
    if (/already registered/i.test(m)) return 'Этот email уже зарегистрирован, нажми «Войти»';
    if (/least 6/i.test(m)) return 'Пароль должен быть от 6 символов';
    return 'Не получилось, попробуй ещё раз';
  }
  function auth(kind) {
    if (!sb) { toast('Синхронизация недоступна'); return; }
    var mail = document.getElementById('a-mail').value.trim(), pass = document.getElementById('a-pass').value;
    if (!mail || !pass) { toast('Введи email и пароль'); return; }
    var p = kind === 'signup' ? sb.auth.signUp({ email: mail, password: pass }) : sb.auth.signInWithPassword({ email: mail, password: pass });
    p.then(function (r) {
      if (r.error) { toast(authErr(r.error)); return; }
      if (r.data && r.data.user && r.data.session) { ui.user = r.data.user; toast('Готово'); pull(); render(); }
      else toast('Теперь нажми «Войти»');
    });
  }

  /* ---------- Статьи ---------- */
  function winterGarland() {
    return '<svg class="garland" viewBox="0 0 360 28" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 4 Q 90 22, 180 6 T 360 8" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.6"/>' +
      '<circle cx="38" cy="12" r="4" fill="#E3FC87"/><circle cx="92" cy="15" r="4.5" fill="#FFEFA0"/>' +
      '<circle cx="148" cy="11" r="4" fill="#C0E0FF"/><circle cx="208" cy="10" r="4.5" fill="#FFB3F5"/>' +
      '<circle cx="268" cy="15" r="4" fill="#E3FC87"/><circle cx="322" cy="11" r="4.5" fill="#FFEFA0"/></svg>' +
      '<div class="snow" aria-hidden="true">' +
      '<i style="left:8%;width:5px;height:5px;animation-duration:7s;animation-delay:-1s"></i>' +
      '<i style="left:24%;width:4px;height:4px;animation-duration:9s;animation-delay:-4s"></i>' +
      '<i style="left:46%;width:6px;height:6px;animation-duration:8s;animation-delay:-2s"></i>' +
      '<i style="left:68%;width:4px;height:4px;animation-duration:10s;animation-delay:-6s"></i>' +
      '<i style="left:86%;width:5px;height:5px;animation-duration:7.5s;animation-delay:-3s"></i></div>';
  }
  function renderArticles() {
    var list = D.articles || [];
    var songs = D.songs || [];
    if (ui.article) {
      var art = list.filter(function (a) { return a.id === ui.article; })[0];
      if (art) return renderArticle(art);
    }
    if (ui.song) {
      var sg = songs.filter(function (s) { return s.id === ui.song; })[0];
      if (sg) return renderSong(sg);
    }
    var isSongs = ui.artMode === 'songs';
    var seg = '<div class="seg"><button class="' + (!isSongs ? 'on' : '') + '" data-act="art-mode" data-id="articles">Статьи</button>' +
      '<button class="' + (isSongs ? 'on' : '') + '" data-act="art-mode" data-id="songs">Песни</button></div>';
    if (isSongs) {
      var doneSongs = songs.filter(function (s) { return state.songs && state.songs[s.id]; }).length;
      var sh = '<h1>Песни <em>и разборы</em></h1><p class="sub">Хиты по куплетам, фразам и грамматике</p>' + seg +
        heroCard({
          tone: 'plum',
          photo: 'img/hero-articles.jpg',
          kicker: 'Плейлист',
          title: 'Английский <em>по песням</em>',
          sub: 'Разобрано ' + doneSongs + ' из ' + songs.length,
          mark: 'play'
        });
      sh += '<h2>Подборка <em>песен</em></h2>';
      songs.forEach(function (s) {
        var done = state.songs && state.songs[s.id];
        var isWinter = s.season === 'winter';
        sh += '<div class="card art-card' + (isWinter ? ' festive-card' : '') + '" data-act="open-song" data-id="' + s.id + '">' +
          '<div class="song-card-row">' +
          (s.cover ? '<img class="song-cover" src="' + esc(s.cover) + '" alt="">' : '') +
          '<div class="song-card-body">' +
          '<div class="art-meta"><span class="pill">' + esc(s.level) + '</span>' +
          (isWinter ? '<span class="pill festive-badge">❄ new year</span>' : '<span class="pill winter">' + esc(s.artist) + '</span>') +
          (done ? '<span class="pill done-pill">Разобрано</span>' : '') + '</div>' +
          '<div class="art-title">' + esc(s.title) + '</div>' +
          '<div class="art-ru">' + esc(s.artist) + (s.year ? ' · ' + s.year : '') + '</div>' +
          '<div class="art-topics">' + s.topics.map(function (t) { return '<span class="art-topic">' + esc(t) + '</span>'; }).join('') + '</div>' +
          '</div></div></div>';
      });
      main.innerHTML = sh;
      return;
    }
    var readCount = list.filter(function (a) { return state.articles && state.articles[a.id]; }).length;
    var h = '<h1>Статьи <em>и чтение</em></h1><p class="sub">Живые тексты для уровня B1–B2</p>' + seg +
      heroCard({
        tone: 'plum',
        photo: 'img/hero-winter.jpg',
        festive: true,
        kicker: '❄ Новогодняя подборка',
        title: 'Уютное <em>чтение</em>',
        sub: 'Прочитано ' + readCount + ' из ' + list.length,
        mark: 'winter'
      });
    h += '<h2>Зимние <em>статьи</em></h2>';
    list.forEach(function (a) {
      var done = state.articles && state.articles[a.id];
      var isWinterArt = a.season === 'winter';
      h += '<div class="card art-card' + (isWinterArt ? ' festive-card' : '') + '" data-act="open-article" data-id="' + a.id + '">' +
        '<div class="art-meta"><span class="pill">' + esc(a.level) + '</span><span class="pill winter">' + a.mins + ' мин</span>' +
        (isWinterArt ? '<span class="pill festive-badge">❄ winter</span>' : '') +
        (done ? '<span class="pill done-pill">Прочитано</span>' : '') + '</div>' +
        '<div class="art-title">' + esc(a.title) + '</div>' +
        '<div class="art-ru">' + esc(a.ruTitle) + '</div>' +
        '<div class="art-topics">' + a.topics.map(function (t) { return '<span class="art-topic">' + esc(t) + '</span>'; }).join('') + '</div></div>';
    });
    main.innerHTML = h;
  }
  function renderSong(s) {
    var done = state.songs && state.songs[s.id];
    var h = '<button class="back" data-act="close-song">← К песням</button>' +
      '<div class="song-head-hero">' +
      (s.cover ? '<img class="song-cover-big" src="' + esc(s.cover) + '" alt="">' : '') +
      '<div class="song-head-meta">' +
      '<div class="art-meta" style="margin-bottom:4px"><span class="pill">' + esc(s.level) + '</span>' +
      (s.season === 'winter' ? '<span class="pill festive-badge">❄ new year</span>' : '<span class="pill winter">' + esc(s.artist) + '</span>') + '</div>' +
      '<h1>' + esc(s.title) + '</h1><p class="sub">' + esc(s.artist) + (s.year ? ' • ' + s.year : '') + '</p>' +
      '</div></div>';
    if (s.youtube) {
      var geniusUrl = 'https://genius.com/search?q=' + encodeURIComponent(s.artist + ' ' + s.title);
      h += '<div class="song-links-row">' +
        '<a class="btn" href="' + esc(s.youtube) + '" target="_blank" rel="noopener">▶ Слушать на YouTube</a>' +
        '<a class="btn powder" href="' + esc(geniusUrl) + '" target="_blank" rel="noopener">Полный текст ↗</a>' +
      '</div>';
    }
    if (s.intro) {
      h += '<div class="art-intro">' + esc(s.intro) + '</div>';
    }
    h += '<div class="dict-tip">Нажми на любое слово или выдели фразу — появится перевод и кнопка «+ В словарик»</div>';
    h += '<div class="lab-bar powder">lyrics lab</div>' +
      '<div class="song-head-row" style="margin-top:4px"><span class="cap">Ключевые строки для разбора</span>' +
      '<button class="btn small ghost" data-act="toggle-song-tr">' + (ui.songTr ? 'Скрыть перевод' : 'Показать перевод') + '</button></div>' +
      '<div class="card">';
    (s.sections || []).forEach(function (sec) {
      h += '<div class="song-sec"><div class="song-sec-h">' + esc(sec.label) + '</div>';
      sec.lines.forEach(function (ln) {
        h += '<div class="song-line"><div class="song-en">' + esc(ln.en) + '</div>' +
          (ui.songTr && ln.ru ? '<div class="song-ru">' + esc(ln.ru) + '</div>' : '') + '</div>';
      });
      h += '</div>';
    });
    h += '</div>';
    if (s.vocab && s.vocab.length) {
      h += '<div class="lab-bar plum">vocab lab</div><div class="vocab-grid">';
      s.vocab.forEach(function (v, idx) {
        var has = state.words.some(function (w) { return norm(w.en) === norm(v.en); });
        h += '<div class="vocab-tile"><div><div class="vitem-en">' + esc(v.en) + '</div><div class="vitem-ru">' + esc(v.ru) + '</div></div>' +
          '<button class="btn small ' + (has ? 'ghost' : 'powder') + '" data-act="song-word" data-id="' + s.id + '" data-i="' + idx + '"' + (has ? ' disabled' : '') + '>' + (has ? 'В словаре' : '+ В словарь') + '</button></div>';
      });
      h += '</div>';
    }
    if (s.grammar && s.grammar.length) {
      h += '<div class="lab-bar peach">grammar lab</div><div class="card dashed">';
      s.grammar.forEach(function (g) {
        h += '<div class="gram-item"><div class="gram-t">' + esc(g.title) + '</div>' +
          (g.quote ? '<div class="gram-q">' + esc(g.quote) + '</div>' : '') +
          '<p class="gram-p">' + esc(g.text) + '</p></div>';
      });
      h += '</div>';
    }
    h += '<div class="spacer"></div><button class="btn ' + (done ? 'ghost' : 'plum') + '" data-act="toggle-song" data-id="' + s.id + '">' + (done ? 'Разобрано (снять отметку)' : 'Отметить разобранной') + '</button>';
    main.innerHTML = h;
  }
  function renderArticle(a) {
    var done = state.articles && state.articles[a.id];
    var h = '<button class="back" data-act="close-article">← К статьям</button>' +
      '<div class="art-meta"><span class="pill">' + esc(a.level) + '</span><span class="pill winter">' + a.mins + ' мин</span></div>' +
      '<h1>' + esc(a.title) + '</h1><p class="sub">' + esc(a.ruTitle) + '</p>' +
      '<div class="lab-bar powder">pre-reading</div>' +
      '<div class="art-intro">' + esc(a.intro) + '</div>' +
      '<div class="dict-tip">Нажми на любое слово или выдели фразу — появится перевод и кнопка «+ В словарик»</div>' +
      '<div class="card art-body">';
    a.sections.forEach(function (sec) {
      h += '<h3>' + esc(sec.h) + '</h3>' + sec.p.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    });
    h += '</div>';
    if (a.vocab && a.vocab.length) {
      h += '<div class="lab-bar plum">vocab lab</div><div class="vocab-grid">';
      a.vocab.forEach(function (v, idx) {
        var has = state.words.some(function (w) { return norm(w.en) === norm(v.en); });
        h += '<div class="vocab-tile"><div><div class="vitem-en">' + esc(v.en) + '</div><div class="vitem-ru">' + esc(v.ru) + '</div></div>' +
          '<button class="btn small ' + (has ? 'ghost' : 'powder') + '" data-act="art-word" data-id="' + a.id + '" data-i="' + idx + '"' + (has ? ' disabled' : '') + '>' + (has ? 'В словаре' : '+ В словарь') + '</button></div>';
      });
      h += '</div>';
    }
    if (a.activity) {
      var ag = (state.agree && state.agree[a.id]) || 0;
      h += '<div class="lab-bar peach">speaking room</div>' +
        '<div class="agree-box"><p class="agree-q">How far do you agree? Насколько эта тема откликается тебе прямо сейчас?</p>' +
        '<div class="agree-track">' +
        [1, 2, 3, 4, 5].map(function (n) {
          return '<button type="button" class="agree-dot' + (ag === n ? ' on' : '') + '" data-act="agree" data-id="' + a.id + '" data-v="' + n + '" aria-label="' + n + ' из 5"></button>';
        }).join('') +
        '</div><div class="agree-labels"><span>не про меня</span><span>средне</span><span>100% про меня</span></div></div>' +
        '<div class="card activity-box"><div class="rule-h">Маленькое задание</div><p style="margin:0 0 6px;font-weight:700">' + esc(a.activity) + '</p>' +
        (a.activityRu ? '<div class="cap">' + esc(a.activityRu) + '</div>' : '') + '</div>';
    }
    h += '<button class="btn ' + (done ? 'ghost' : 'plum') + '" data-act="toggle-article" data-id="' + a.id + '">' + (done ? 'Прочитано (снять отметку)' : 'Отметить прочитанной') + '</button>';
    main.innerHTML = h;
  }

  /* ---------- общий рендер и события ---------- */
  function render() {
    document.querySelectorAll('.nav-btn').forEach(function (b) { b.classList.toggle('is-active', b.dataset.tab === ui.tab); });
    ({ lessons: renderLessons, articles: renderArticles, words: renderWords, slang: renderSlang, me: renderMe })[ui.tab]();
  }
  function go(tab) { ui.tab = tab; ui.shelf = ui.unit = ui.ex = ui.article = ui.song = ui.review = null; render(); window.scrollTo(0, 0); }

  document.querySelector('.bottom-nav').addEventListener('click', function (e) {
    var b = e.target.closest('.nav-btn'); if (b) go(b.dataset.tab);
  });
  var topBar = document.querySelector('.top-bar');
  if (topBar) topBar.addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]'); if (b) go(b.dataset.go);
  });

  main.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    var a = el.dataset.act, id = el.dataset.id;
    if (a === 'open-shelf') { ui.shelf = id; }
    else if (a === 'soon') { toast('Скоро добавим'); return; }
    else if (a === 'open-unit') { ui.unit = id; ui.ex = null; }
    else if (a === 'back') { if (ui.unit) { ui.unit = null; } else { ui.shelf = null; } }
    else if (a === 'start-ex') { ui.ex = { i: 0, score: 0, answered: false }; }
    else if (a === 'exit-ex') { ui.ex = null; }
    else if (a === 'pick') {
      if (ui.ex.answered) return;
      var q = lessonOf(findUnit(ui.unit)).ex2[ui.ex.i]; ui.ex.pick = +el.dataset.i; answer(ui.ex.pick === q.a); return;
    }
    else if (a === 'check') { doCheck(); return; }
    else if (a === 'next') { ui.ex.i++; ui.ex.answered = false; ui.ex.pick = null; ui.ex.text = ''; }
    else if (a === 'mark') { state.units[ui.unit] = el.dataset.st; save(); toast(el.dataset.st === 'done' ? 'Отмечено' : 'Вернёмся позже'); ui.ex = null; ui.unit = null; }
    else if (a === 'dict-search') {
      var qEl = document.getElementById('dict-q');
      var qv = qEl ? qEl.value.trim() : '';
      if (!qv) { toast('Введи слово или фразу'); return; }
      if (window.LINGO_DICT) window.LINGO_DICT.open(qv, '');
      return;
    }
    else if (a === 'add-word') {
      if (addWord(document.getElementById('w-en').value, document.getElementById('w-ru').value, document.getElementById('w-ex').value)) toast('Добавлено');
    }
    else if (a === 'del-word') { state.words = state.words.filter(function (w) { return w.id !== id; }); save(); }
    else if (a === 'review') { var ids = dueWords().map(function (w) { return w.id; }); ui.review = { ids: ids, i: 0, flip: false }; }
    else if (a === 'flip') { ui.review.flip = true; }
    else if (a === 'rate') {
      var w = state.words.filter(function (x) { return x.id === ui.review.ids[ui.review.i]; })[0];
      if (el.dataset.v === '1') { w.step = Math.min((w.step || 0) + 1, INTERVALS.length - 1); w.due = addDays(INTERVALS[w.step]); }
      else { w.step = 0; w.due = today(); }
      save(); ui.review.i++; ui.review.flip = false;
    }
    else if (a === 'exit-review') { ui.review = null; }
    else if (a === 'mode') { ui.slangMode = id; }
    else if (a === 'slang-add') {
      var s2 = [].concat.apply([], D.slangWeeks).filter(function (x) { return x.id === id; })[0];
      if (addWord(s2.phrase, s2.ru, s2.ex)) toast('Добавлено в словарь'); else return;
    }
    else if (a === 'react-add') {
      var r2 = [].concat.apply([], D.reactWeeks).filter(function (x) { return x.id === id; })[0];
      if (addWord(r2.en, r2.ru, '')) toast('Добавлено в словарь'); else return;
    }
    else if (a === 'art-mode') { ui.artMode = id; ui.article = ui.song = null; }
    else if (a === 'open-article') { ui.article = id; }
    else if (a === 'close-article') { ui.article = null; }
    else if (a === 'open-song') { ui.song = id; }
    else if (a === 'close-song') { ui.song = null; }
    else if (a === 'toggle-song-tr') { ui.songTr = !ui.songTr; render(); return; }
    else if (a === 'toggle-song') {
      state.songs = state.songs || {};
      if (state.songs[id]) { delete state.songs[id]; toast('Отметка снята'); }
      else { state.songs[id] = true; toast('Песня разобрана'); }
      save(); render(); return;
    }
    else if (a === 'song-word') {
      var sg2 = (D.songs || []).filter(function (x) { return x.id === id; })[0];
      var sw = sg2 && sg2.vocab[+el.dataset.i];
      if (sw && addWord(sw.en, sw.ru, sw.ex)) { toast('Добавлено в словарь'); render(); }
      return;
    }
    else if (a === 'agree') {
      state.agree = state.agree || {};
      state.agree[id] = +el.dataset.v;
      save(); render(); return;
    }
    else if (a === 'toggle-article') {
      state.articles = state.articles || {};
      if (state.articles[id]) { delete state.articles[id]; toast('Отметка снята'); }
      else { state.articles[id] = true; toast('Статья прочитана'); }
      save(); render(); return;
    }
    else if (a === 'art-word') {
      var art2 = (D.articles || []).filter(function (x) { return x.id === id; })[0];
      var vw = art2 && art2.vocab[+el.dataset.i];
      if (vw && addWord(vw.en, vw.ru, vw.ex)) { toast('Добавлено в словарь'); render(); }
      return;
    }
    else if (a === 'login') { auth('login'); return; }
    else if (a === 'signup') { auth('signup'); return; }
    else if (a === 'logout') { sb.auth.signOut().then(function () { ui.user = null; render(); }); return; }
    render(); if (a !== 'pick') window.scrollTo(0, 0);
  });

  /* ---------- мост для встроенного словаря ---------- */
  window.LINGO_APP = {
    addWord: function (en, ru, ex) {
      var ok = addWord(en, ru, ex);
      if (ok && ui.tab === 'words' && !ui.review) render();
      return ok;
    },
    hasWord: hasWord,
    toast: toast
  };

  /* ---------- старт ---------- */
  render();
  if (sb) {
    sb.auth.getSession().then(function (r) {
      if (r.data && r.data.session) { ui.user = r.data.session.user; pull(); }
    }).catch(function () {});
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && ui.user) pull(); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
})();
