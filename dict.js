(function () {
  var CACHE_KEY = 'lingo_dict_cache_v1';
  var MAX_CACHE = 160;
  var memCache = loadCache();
  var localIndex = null;
  var activeAudio = null;
  var fabTimer = null;
  var lastSelection = null; // { text, sentence }
  var currentLookup = null; // { query, ru, ex, requestId }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').replace(/^[“"'(\[]+|[”"')\].,!?;:]+$/g, '').trim();
  }
  function loadCache() {
    try {
      var raw = JSON.parse(localStorage.getItem(CACHE_KEY));
      if (raw && typeof raw === 'object') return raw;
    } catch (e) {}
    return {};
  }
  function saveCache() {
    try {
      var keys = Object.keys(memCache);
      if (keys.length > MAX_CACHE) {
        keys.sort(function (a, b) { return (memCache[a]._t || 0) - (memCache[b]._t || 0); });
        keys.slice(0, keys.length - MAX_CACHE).forEach(function (k) { delete memCache[k]; });
      }
      localStorage.setItem(CACHE_KEY, JSON.stringify(memCache));
    } catch (e) {}
  }
  function getCached(key) {
    var v = memCache[key];
    if (v && v._t && Date.now() - v._t < 1000 * 60 * 60 * 24 * 14) return v.data;
    return null;
  }
  function setCached(key, data) {
    memCache[key] = { _t: Date.now(), data: data };
    saveCache();
  }

  /* ---------- локальный индекс приложения (мгновенно и оффлайн) ---------- */
  function buildLocalIndex() {
    if (localIndex) return localIndex;
    var map = {};
    var D = window.B1_DATA || {};
    function put(en, ru, ex, source) {
      var k = norm(en);
      if (!k || !ru) return;
      if (!map[k]) map[k] = { en: en, ru: ru, ex: ex || '', source: source };
    }
    (D.articles || []).forEach(function (a) {
      (a.vocab || []).forEach(function (v) { put(v.en, v.ru, v.ex, 'из статьи'); });
    });
    (D.songs || []).forEach(function (s) {
      (s.vocab || []).forEach(function (v) { put(v.en, v.ru, v.ex, 'из песни'); });
    });
    (D.slangWeeks || []).forEach(function (w) {
      (w || []).forEach(function (s) { put(s.phrase, s.ru, s.ex, 'из сленга'); });
    });
    (D.reactWeeks || []).forEach(function (w) {
      (w || []).forEach(function (r) { put(r.en, r.ru, '', 'реакция'); });
    });
    localIndex = map;
    return map;
  }
  function findLocalRelated(word) {
    var idx = buildLocalIndex();
    var q = norm(word);
    if (!q || q.length < 2) return [];
    var out = [];
    Object.keys(idx).forEach(function (k) {
      if (k === q) return;
      if (k.indexOf(q) !== -1 && out.length < 5) out.push(idx[k]);
    });
    return out;
  }

  /* ---------- внешние API (бесплатные, без ключей, CORS *) ---------- */
  function fetchJson(url, timeoutMs) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, timeoutMs || 6500) : null;
    return fetch(url, ctrl ? { signal: ctrl.signal } : {}).then(function (r) {
      if (timer) clearTimeout(timer);
      if (!r.ok) return null;
      return r.json();
    }).catch(function () {
      if (timer) clearTimeout(timer);
      return null;
    });
  }

  function translateRu(text) {
    var q = String(text || '').trim();
    if (!q) return Promise.resolve({ main: '', alts: [] });
    var ck = 'tr:' + norm(q);
    var hit = getCached(ck);
    if (hit) return Promise.resolve(hit);
    return fetchJson('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q.slice(0, 450)) + '&langpair=en|ru', 6500).then(function (d) {
      if (!d || !d.responseData) return { main: '', alts: [] };
      var main = String(d.responseData.translatedText || '').trim();
      if (/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(main)) main = '';
      var seen = {};
      if (main) seen[main.toLowerCase()] = true;
      var alts = [];
      (d.matches || []).forEach(function (m) {
        var t = String(m && m.translation || '').trim();
        var seg = String(m && m.segment || '').trim();
        if (!t || t.length > 70 || /MYMEMORY/i.test(t)) return;
        if (!/[А-Яа-яЁё]/.test(t)) return;
        // предпочитаем точные или близкие переводы, без дублей
        if (norm(seg) !== norm(q) && q.split(/\s+/).length === 1 && t.split(/\s+/).length > 4) return;
        var key = t.toLowerCase();
        if (seen[key]) return;
        seen[key] = true;
        if (alts.length < 5) alts.push(t);
      });
      var res = { main: main, alts: alts };
      if (main) setCached(ck, res);
      return res;
    });
  }

  function lookupDictionary(word) {
    var w = norm(word);
    if (!w || w.indexOf(' ') !== -1) return Promise.resolve(null);
    var ck = 'dict:' + w;
    var hit = getCached(ck);
    if (hit) return Promise.resolve(hit);
    return fetchJson('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(w), 6500).then(function (arr) {
      if (!Array.isArray(arr) || !arr.length) return null;
      var e = arr[0];
      var phonetic = e.phonetic || '';
      var audio = '';
      (e.phonetics || []).forEach(function (p) {
        if (!phonetic && p.text) phonetic = p.text;
        if (!audio && p.audio) audio = p.audio;
      });
      // предпочитаем US-аудио, если есть
      (e.phonetics || []).forEach(function (p) {
        if (p.audio && /-us\.mp3/i.test(p.audio)) audio = p.audio;
      });
      var meanings = (e.meanings || []).slice(0, 3).map(function (m) {
        return {
          pos: m.partOfSpeech || '',
          defs: (m.definitions || []).slice(0, 2).map(function (df) {
            return { def: df.definition || '', ex: df.example || '' };
          }),
          syns: (m.synonyms || []).slice(0, 4)
        };
      });
      var res = { word: e.word || w, phonetic: phonetic, audio: audio, meanings: meanings };
      setCached(ck, res);
      return res;
    });
  }

  function lookupCollocations(word) {
    var w = norm(word);
    if (!w || w.indexOf(' ') !== -1) return Promise.resolve([]);
    var ck = 'col:' + w;
    var hit = getCached(ck);
    if (hit) return Promise.resolve(hit);
    return Promise.all([
      fetchJson('https://api.datamuse.com/words?rel_jja=' + encodeURIComponent(w) + '&max=4', 5000),
      fetchJson('https://api.datamuse.com/words?rel_jjb=' + encodeURIComponent(w) + '&max=4', 5000),
      fetchJson('https://api.datamuse.com/words?rel_trg=' + encodeURIComponent(w) + '&max=4', 5000)
    ]).then(function (rs) {
      var jja = Array.isArray(rs[0]) ? rs[0] : [];
      var jjb = Array.isArray(rs[1]) ? rs[1] : [];
      var trg = Array.isArray(rs[2]) ? rs[2] : [];
      var list = [];
      var seen = {};
      function add(phrase) {
        var k = norm(phrase);
        if (!k || seen[k]) return;
        seen[k] = true;
        list.push(phrase);
      }
      jja.forEach(function (x) { if (x && x.word) add(w + ' ' + x.word); });
      jjb.forEach(function (x) { if (x && x.word) add(x.word + ' ' + w); });
      if (list.length < 4) {
        trg.forEach(function (x) {
          if (x && x.word && x.word !== w && list.length < 6) add(x.word);
        });
      }
      var res = list.slice(0, 6);
      if (res.length) setCached(ck, res);
      return res;
    });
  }

  /* ---------- озвучка ---------- */
  function speak(text, audioUrl) {
    try {
      if (activeAudio) { activeAudio.pause(); activeAudio = null; }
      if (audioUrl) {
        var a = new Audio(audioUrl);
        activeAudio = a;
        a.play().catch(function () { speakFallback(text); });
        return;
      }
    } catch (e) {}
    speakFallback(text);
  }
  function speakFallback(text) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ---------- перевод меток частей речи ---------- */
  var POS_RU = {
    noun: 'сущ.',
    verb: 'глагол',
    adjective: 'прил.',
    adverb: 'наречие',
    pronoun: 'местоим.',
    preposition: 'предлог',
    conjunction: 'союз',
    interjection: 'междом.',
    exclamation: 'восклиц.'
  };

  /* ---------- DOM: плавающая кнопка и нижняя шторка ---------- */
  var fab = document.createElement('button');
  fab.type = 'button';
  fab.id = 'dict-fab';
  fab.className = 'dict-fab';
  fab.hidden = true;
  document.body.appendChild(fab);

  var backdrop = document.createElement('div');
  backdrop.id = 'dict-backdrop';
  backdrop.className = 'dict-backdrop';
  backdrop.hidden = true;
  backdrop.innerHTML = '<div class="dict-sheet" role="dialog" aria-modal="true" aria-label="Словарь">' +
    '<div class="dict-grab"></div>' +
    '<div id="dict-content" class="dict-content"></div>' +
    '</div>';
  document.body.appendChild(backdrop);

  var contentEl = document.getElementById('dict-content');

  function hideFab() {
    fab.hidden = true;
    fab.classList.remove('is-show');
  }
  function showFab(text, sentence) {
    lastSelection = { text: text, sentence: sentence || '' };
    var short = text.length > 26 ? text.slice(0, 24) + '…' : text;
    fab.innerHTML = '<span class="dict-fab-ico">Aa</span><span>Перевести «' + esc(short) + '»</span>';
    fab.hidden = false;
    requestAnimationFrame(function () { fab.classList.add('is-show'); });
  }
  function openSheet() {
    hideFab();
    backdrop.hidden = false;
    document.body.classList.add('dict-open');
    requestAnimationFrame(function () { backdrop.classList.add('is-open'); });
  }
  function closeSheet() {
    backdrop.classList.remove('is-open');
    document.body.classList.remove('dict-open');
    setTimeout(function () {
      if (!backdrop.classList.contains('is-open')) backdrop.hidden = true;
    }, 220);
  }

  fab.addEventListener('click', function () {
    if (!lastSelection) return;
    if (window.getSelection) {
      try { window.getSelection().removeAllRanges(); } catch (e) {}
    }
    lookupAndShow(lastSelection.text, lastSelection.sentence);
  });

  backdrop.addEventListener('click', function (e) {
    if (e.target === backdrop) { closeSheet(); return; }
    var btn = e.target.closest('[data-dict]');
    if (!btn) return;
    var act = btn.dataset.dict;
    var app = window.LINGO_APP;
    if (act === 'close') { closeSheet(); }
    else if (act === 'speak') { speak(btn.dataset.text || '', btn.dataset.audio || ''); }
    else if (act === 'use-alt') {
      var ruInput = document.getElementById('dict-ru-input');
      if (ruInput) ruInput.value = btn.dataset.ru || '';
      if (currentLookup) currentLookup.ru = btn.dataset.ru || '';
      backdrop.querySelectorAll('.dict-alt').forEach(function (el) { el.classList.remove('on'); });
      btn.classList.add('on');
    }
    else if (act === 'save-main') {
      if (!app || !currentLookup) return;
      var inp = document.getElementById('dict-ru-input');
      var ru = (inp ? inp.value : currentLookup.ru || '').trim();
      var ok = app.addWord(currentLookup.query, ru, currentLookup.ex || '');
      if (ok) {
        btn.textContent = 'В словаре ✓';
        btn.disabled = true;
        btn.classList.add('is-saved');
        app.toast('Добавлено в словарик');
      }
    }
    else if (act === 'save-pair') {
      if (!app) return;
      var en = btn.dataset.en || '';
      var ru2 = btn.dataset.ru || '';
      var ex2 = btn.dataset.ex || '';
      if (!ru2) {
        btn.disabled = true;
        translateRu(en).then(function (tr) {
          btn.disabled = false;
          if (!tr.main) { app.toast('Не удалось перевести'); return; }
          if (app.addWord(en, tr.main, ex2)) {
            btn.textContent = '✓';
            btn.disabled = true;
            btn.classList.add('is-saved');
            app.toast('Добавлено: ' + en);
          }
        });
        return;
      }
      if (app.addWord(en, ru2, ex2)) {
        btn.textContent = '✓';
        btn.disabled = true;
        btn.classList.add('is-saved');
        app.toast('Добавлено: ' + en);
      }
    }
    else if (act === 'tr-sentence') {
      var box = document.getElementById('dict-sent-tr');
      if (!box || !currentLookup || !currentLookup.ex) return;
      btn.disabled = true;
      btn.textContent = 'Перевожу…';
      translateRu(currentLookup.ex).then(function (tr) {
        btn.hidden = true;
        if (tr.main) {
          var already = app && app.hasWord(currentLookup.ex);
          box.innerHTML = '<div class="dict-sent-ru">' + esc(tr.main) + '</div>' +
            '<button type="button" class="btn small ' + (already ? 'ghost' : 'sec') + ' dict-sent-save" data-dict="save-pair" data-en="' + esc(currentLookup.ex) + '" data-ru="' + esc(tr.main) + '" data-ex=""' + (already ? ' disabled' : '') + '>' +
            (already ? 'Фраза в словаре ✓' : '+ Добавить всю фразу') + '</button>';
        } else {
          box.innerHTML = '<div class="cap">Не получилось перевести предложение</div>';
        }
      });
    }
    else if (act === 'tr-ex') {
      var exBox = btn.parentElement.querySelector('.dict-ex-ru');
      if (!exBox) return;
      btn.disabled = true;
      btn.textContent = '…';
      translateRu(btn.dataset.en || '').then(function (tr) {
        btn.remove();
        exBox.textContent = tr.main || 'Не удалось перевести';
      });
    }
    else if (act === 'open-phrase') {
      var p = btn.dataset.en || '';
      if (p) lookupAndShow(p, '');
    }
  });

  /* ---------- рендер карточки словаря ---------- */
  function renderLoading(query) {
    contentEl.innerHTML =
      '<div class="dict-head">' +
        '<div class="grow">' +
          '<div class="dict-word">' + esc(query) + '</div>' +
          '<div class="cap">Ищу перевод и фразы…</div>' +
        '</div>' +
        '<button type="button" class="dict-x" data-dict="close" aria-label="Закрыть">×</button>' +
      '</div>' +
      '<div class="dict-skel"></div><div class="dict-skel short"></div>';
  }

  function renderResult(data) {
    var app = window.LINGO_APP;
    var q = data.query;
    var isSingle = q.split(/\s+/).length === 1;
    var mainRu = (data.local && data.local.ru) || (data.tr && data.tr.main) || '';
    var alts = (data.tr && data.tr.alts) || [];
    if (data.local && data.local.ru && data.tr && data.tr.main && data.tr.main.toLowerCase() !== data.local.ru.toLowerCase()) {
      alts = [data.tr.main].concat(alts);
    }
    var ex = data.sentence || (data.local && data.local.ex) || '';
    if (!ex && data.dict && data.dict.meanings) {
      for (var i = 0; i < data.dict.meanings.length && !ex; i++) {
        var defs = data.dict.meanings[i].defs || [];
        for (var j = 0; j < defs.length && !ex; j++) {
          if (defs[j].ex) ex = defs[j].ex;
        }
      }
    }
    var already = app && app.hasWord(q);
    var phonetic = data.dict && data.dict.phonetic || '';
    var audio = data.dict && data.dict.audio || '';
    currentLookup = { query: q, ru: mainRu, ex: ex };

    var h = '<div class="dict-head">' +
      '<div class="grow">' +
        '<div class="dict-word-row">' +
          '<div class="dict-word">' + esc(q) + '</div>' +
          '<button type="button" class="dict-snd" data-dict="speak" data-text="' + esc(q) + '" data-audio="' + esc(audio) + '" aria-label="Озвучить">🔊</button>' +
        '</div>' +
        (phonetic || (data.local && data.local.source)
          ? '<div class="dict-meta">' + (phonetic ? '<span class="dict-ph">' + esc(phonetic) + '</span>' : '') + (data.local && data.local.source ? '<span class="pill">' + esc(data.local.source) + '</span>' : '') + '</div>'
          : '') +
      '</div>' +
      '<button type="button" class="dict-x" data-dict="close" aria-label="Закрыть">×</button>' +
    '</div>';

    // Поле перевода + сохранение
    h += '<div class="dict-tr-box">' +
      '<label class="dict-lbl" for="dict-ru-input">Перевод (можно поправить)</label>' +
      '<input id="dict-ru-input" class="inp dict-ru-input" value="' + esc(mainRu) + '" placeholder="Перевод на русский">' +
      (alts.length
        ? '<div class="dict-alts">' + alts.slice(0, 5).map(function (a) {
            return '<button type="button" class="dict-alt" data-dict="use-alt" data-ru="' + esc(a) + '">' + esc(a) + '</button>';
          }).join('') + '</div>'
        : '') +
      '<button type="button" class="btn ' + (already ? 'ghost is-saved' : 'sage') + ' dict-save-btn" data-dict="save-main"' + (already ? ' disabled' : '') + '>' +
        (already ? 'В словаре ✓' : '+ В словарик') +
      '</button>' +
    '</div>';

    // Контекстное предложение из текста
    if (data.sentence && norm(data.sentence) !== norm(q)) {
      h += '<div class="dict-sec">' +
        '<div class="dict-sec-h">В этом предложении</div>' +
        '<div class="dict-sent">' + esc(data.sentence) + '</div>' +
        '<div id="dict-sent-tr" class="dict-sent-tr">' +
          '<button type="button" class="btn small sec" data-dict="tr-sentence">Перевести предложение</button>' +
        '</div>' +
      '</div>';
    }

    // Фразы из самого приложения + словосочетания из Datamuse
    var phrases = [];
    var pSeen = {};
    (data.localRelated || []).forEach(function (it) {
      var k = norm(it.en);
      if (k && !pSeen[k]) { pSeen[k] = true; phrases.push({ en: it.en, ru: it.ru, ex: it.ex || '', badge: it.source }); }
    });
    (data.collocations || []).forEach(function (item) {
      var k = norm(item.en);
      if (k && !pSeen[k]) { pSeen[k] = true; phrases.push({ en: item.en, ru: item.ru || '', ex: '', badge: '' }); }
    });
    if (phrases.length) {
      h += '<div class="dict-sec">' +
        '<div class="dict-sec-h">' + (isSingle ? 'Словосочетания и фразы' : 'Похожие фразы в приложении') + '</div>' +
        '<div class="dict-list">' +
        phrases.map(function (p) {
          var saved = app && app.hasWord(p.en);
          return '<div class="dict-row">' +
            '<div class="grow" data-dict="open-phrase" data-en="' + esc(p.en) + '">' +
              '<div class="dict-row-en">' + esc(p.en) + (p.badge ? ' <span class="dict-badge">' + esc(p.badge) + '</span>' : '') + '</div>' +
              '<div class="dict-row-ru">' + esc(p.ru || 'Нажми +, чтобы перевести и добавить') + '</div>' +
            '</div>' +
            '<button type="button" class="dict-plus' + (saved ? ' is-saved' : '') + '" data-dict="save-pair" data-en="' + esc(p.en) + '" data-ru="' + esc(p.ru || '') + '" data-ex="' + esc(p.ex || '') + '"' + (saved ? ' disabled' : '') + ' aria-label="Добавить">' + (saved ? '✓' : '+') + '</button>' +
          '</div>';
        }).join('') +
        '</div>' +
      '</div>';
    }

    // Значения и примеры (из Free Dictionary API)
    if (data.dict && data.dict.meanings && data.dict.meanings.length) {
      h += '<div class="dict-sec"><div class="dict-sec-h">Значения и примеры</div>';
      data.dict.meanings.forEach(function (m) {
        var pos = POS_RU[m.pos] || m.pos;
        h += '<div class="dict-pos-block">' +
          '<div class="dict-pos">' + esc(pos) + '</div>';
        (m.defs || []).forEach(function (df) {
          h += '<div class="dict-def">' +
            '<div class="dict-def-en">' + esc(df.def) + '</div>';
          if (df.ex) {
            var exSaved = app && app.hasWord(df.ex);
            h += '<div class="dict-ex-wrap">' +
              '<div class="dict-ex-en">“' + esc(df.ex) + '”</div>' +
              '<div class="dict-ex-ru"></div>' +
              '<div class="dict-ex-acts">' +
                '<button type="button" class="dict-mini-btn" data-dict="tr-ex" data-en="' + esc(df.ex) + '">Перевод</button>' +
                '<button type="button" class="dict-mini-btn" data-dict="save-pair" data-en="' + esc(df.ex) + '" data-ru="" data-ex=""' + (exSaved ? ' disabled' : '') + '>' + (exSaved ? '✓' : '+ В словарь') + '</button>' +
              '</div>' +
            '</div>';
          }
          h += '</div>';
        });
        if (m.syns && m.syns.length) {
          h += '<div class="dict-syns">' + m.syns.map(function (sy) {
            return '<button type="button" class="dict-alt" data-dict="open-phrase" data-en="' + esc(sy) + '">' + esc(sy) + '</button>';
          }).join('') + '</div>';
        }
        h += '</div>';
      });
      h += '</div>';
    }

    // Внешние словари как запасной вариант
    var enc = encodeURIComponent(q);
    h += '<div class="dict-ext">' +
      '<a href="https://context.reverso.net/translation/english-russian/' + enc + '" target="_blank" rel="noopener">Reverso Context ↗</a>' +
      (isSingle ? '<a href="https://dictionary.cambridge.org/dictionary/english-russian/' + enc + '" target="_blank" rel="noopener">Cambridge ↗</a>' : '') +
    '</div>';

    contentEl.innerHTML = h;
    var sheet = backdrop.querySelector('.dict-sheet');
    if (sheet) sheet.scrollTop = 0;
  }

  function lookupAndShow(rawText, sentence) {
    var q = String(rawText || '').replace(/\s+/g, ' ').trim();
    if (!q) return;
    if (q.length > 220) q = q.slice(0, 220);
    var id = Date.now() + '-' + Math.random();
    currentLookup = { query: q, ru: '', ex: sentence || '', requestId: id };
    openSheet();
    renderLoading(q);

    var idx = buildLocalIndex();
    var local = idx[norm(q)] || null;
    var localRelated = findLocalRelated(q);
    var isSingle = q.split(/\s+/).length === 1;

    Promise.all([
      translateRu(q),
      isSingle ? lookupDictionary(q) : Promise.resolve(null),
      isSingle ? lookupCollocations(q) : Promise.resolve([])
    ]).then(function (res) {
      if (!currentLookup || currentLookup.requestId !== id) return;
      var tr = res[0];
      var dict = res[1];
      var cols = res[2] || [];
      // переводим топ-4 словосочетания параллельно, чтобы они сразу были на русском!
      var topCols = cols.slice(0, 4);
      Promise.all(topCols.map(function (c) {
        return translateRu(c).then(function (ctr) { return { en: c, ru: ctr.main || '' }; });
      })).then(function (colItems) {
        if (!currentLookup || currentLookup.requestId !== id) return;
        renderResult({
          query: q,
          sentence: sentence || '',
          local: local,
          localRelated: localRelated,
          tr: tr,
          dict: dict,
          collocations: colItems
        });
      });
    });
  }

  /* ---------- перехват выделения текста ---------- */
  function extractSentence(node, selectedText) {
    try {
      var el = node && node.nodeType === 3 ? node.parentElement : node;
      while (el && el !== document.body) {
        if (/^(P|DIV|LI)$/.test(el.tagName) && el.textContent && el.textContent.trim().length >= selectedText.length) {
          var full = el.textContent.replace(/\s+/g, ' ').trim();
          if (full.length <= 240) return full;
          var pos = full.toLowerCase().indexOf(selectedText.toLowerCase());
          if (pos === -1) return full.slice(0, 200);
          var start = pos, end = pos + selectedText.length;
          while (start > 0 && !/[.!?]/.test(full[start - 1])) start--;
          while (end < full.length && !/[.!?]/.test(full[end])) end++;
          if (end < full.length && /[.!?]/.test(full[end])) end++;
          var sent = full.slice(start, end).trim();
          if (sent.length > 260) sent = sent.slice(0, 260) + '…';
          return sent;
        }
        el = el.parentElement;
      }
    } catch (e) {}
    return '';
  }

  function handleSelection() {
    clearTimeout(fabTimer);
    fabTimer = setTimeout(function () {
      if (backdrop && !backdrop.hidden) { hideFab(); return; }
      var sel = window.getSelection && window.getSelection();
      if (!sel || sel.isCollapsed) { hideFab(); return; }
      var text = String(sel.toString() || '').replace(/\s+/g, ' ').trim();
      if (!text || text.length < 2 || text.length > 180) { hideFab(); return; }
      if (!/[A-Za-z]/.test(text)) { hideFab(); return; }
      var anchor = sel.anchorNode;
      var el = anchor && anchor.nodeType === 3 ? anchor.parentElement : anchor;
      if (!el || !el.closest || !el.closest('#app-main')) { hideFab(); return; }
      if (el.closest('input, textarea, .dict-sheet, .bottom-nav, button, a')) { hideFab(); return; }
      var sentence = extractSentence(anchor, text);
      showFab(text, sentence);
    }, 180);
  }

  /* ---------- быстрый тап одним пальцем по любому английскому слову ---------- */
  function getWordAtPoint(x, y) {
    var node = null;
    var offset = 0;
    try {
      if (document.caretRangeFromPoint) {
        var r = document.caretRangeFromPoint(x, y);
        if (r) { node = r.startContainer; offset = r.startOffset; }
      } else if (document.caretPositionFromPoint) {
        var pos = document.caretPositionFromPoint(x, y);
        if (pos) { node = pos.offsetNode; offset = pos.offset; }
      }
    } catch (e) { return null; }

    if (!node || node.nodeType !== 3) return null;
    var txt = node.nodeValue || '';
    if (!txt || !/[A-Za-z]/.test(txt)) return null;

    var isWordChar = function (ch) { return /[A-Za-z'’\-]/.test(ch); };
    var idx = offset;
    if (idx >= txt.length) idx = txt.length - 1;
    if (idx > 0 && !isWordChar(txt[idx]) && isWordChar(txt[idx - 1])) idx = idx - 1;
    if (!isWordChar(txt[idx])) return null;

    var start = idx, end = idx + 1;
    while (start > 0 && isWordChar(txt[start - 1])) start--;
    while (end < txt.length && isWordChar(txt[end])) end++;

    // обрезаем дефисы/апострофы по краям
    while (start < end && !/[A-Za-z]/.test(txt[start])) start++;
    while (end > start && !/[A-Za-z]/.test(txt[end - 1])) end--;

    var word = txt.slice(start, end).trim();
    if (!word || word.length < 2 || word.length > 42) return null;
    if ((word.match(/[A-Za-z]/g) || []).length < 2) return null;

    // проверяем, что тап действительно попал в само слово, а не в пустое поле сбоку
    try {
      var wr = document.createRange();
      wr.setStart(node, start);
      wr.setEnd(node, end);
      var rect = wr.getBoundingClientRect();
      var pad = 8;
      if (x < rect.left - pad || x > rect.right + pad || y < rect.top - pad || y > rect.bottom + pad) {
        return null;
      }
    } catch (e) {}

    return { word: word, node: node };
  }

  function handleQuickTap(e) {
    if (backdrop && !backdrop.hidden) return;
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    var t = e.target;
    if (!t || !t.closest || !t.closest('#app-main')) return;
    if (t.closest('button, a, input, textarea, select, label, summary, [data-act], .dict-sheet, .dict-fab, .bottom-nav, .seg')) return;

    // если пользователь выделил текст (фразу) — работает плавающая кнопка «Перевести», тап не мешает
    var sel = window.getSelection && window.getSelection();
    if (sel && !sel.isCollapsed && String(sel.toString() || '').trim().length > 0) return;

    var hit = getWordAtPoint(e.clientX, e.clientY);
    if (!hit) return;
    hideFab();
    var sentence = extractSentence(hit.node, hit.word);
    lookupAndShow(hit.word, sentence);
  }

  document.addEventListener('selectionchange', handleSelection);
  document.addEventListener('mouseup', handleSelection);
  document.addEventListener('touchend', handleSelection);
  document.addEventListener('click', handleQuickTap);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !backdrop.hidden) closeSheet();
  });

  window.LINGO_DICT = {
    open: function (query, sentence) { lookupAndShow(query, sentence || ''); },
    close: closeSheet
  };
})();
