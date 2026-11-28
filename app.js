(function () {
  var STORAGE_KEY = 'b1_pastel_app_v1';
  var VOICE_DB_NAME = 'b1_pastel_voice_db';
  var VOICE_STORE = 'recordings';
  var SUPABASE_URL = 'https://coykcegfpkmyjkzafabl.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_A-Aabv-Ipa_ttsP8OfzixA_gcS7R_K6';

  var sb = (window.supabase && typeof window.supabase.createClient === 'function')
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

  var DATA = window.B1_DATA || {
    murphySections: [],
    murphyUnits: [],
    businessSections: [],
    businessUnits: []
  };

  var CHECKLIST_TEMPLATES = {
    murphy: [
      { id: 'rule', label: 'Прочитать правило и сделать упражнения', mins: 12 },
      { id: 'keys', label: 'Свериться с ключами в конце книги', mins: 4 },
      { id: 'examples', label: 'Придумать 3 своих предложения вслух', mins: 4 },
      { id: 'errlog', label: 'Записать ошибки в Error Log', mins: 3 }
    ],
    business: [
      { id: 'words', label: 'Разобрать слова слева и сделать задания', mins: 15 },
      { id: 'vocab', label: 'Сохранить 5–7 полезных фраз в словарь', mins: 4 },
      { id: 'overtoyou', label: 'Сделать задание «Over to you» про себя', mins: 5 }
    ]
  };

  var VOCAB_CATEGORIES = ['Бизнес', 'Маркетинг', 'Созвоны', 'Разговорный'];
  var ERROR_CATEGORIES = ['Грамматика', 'Слова и предлоги', 'Бизнес-речь'];

  var DEFAULT_VOCAB = [
    {
      id: 'v-1',
      word: 'overwhelmed',
      ipa: '/ˌəʊvəˈwelmd/',
      translation: 'Перегруженный, заваленный делами',
      example: 'I felt overwhelmed with client edits on Monday.',
      category: 'Разговорный',
      unitRef: '',
      dueAt: '2026-01-01',
      reps: 0
    },
    {
      id: 'v-2',
      word: 'catch up on',
      ipa: '/kætʃ ʌp ɒn/',
      translation: 'Наверстать упущенное',
      example: 'I need an hour to catch up on messages.',
      category: 'Разговорный',
      unitRef: '',
      dueAt: '2026-01-01',
      reps: 0
    },
    {
      id: 'v-3',
      word: 'keep up with',
      ipa: '/kiːp ʌp wɪð/',
      translation: 'Успевать за, держаться на уровне',
      example: 'It is hard to keep up with Instagram trends.',
      category: 'Маркетинг',
      unitRef: '',
      dueAt: '2026-01-01',
      reps: 0
    },
    {
      id: 'v-4',
      word: 'meet a deadline',
      ipa: '/miːt ə ˈdedlaɪn/',
      translation: 'Уложиться в дедлайн',
      example: 'We always meet our launch deadlines.',
      category: 'Бизнес',
      unitRef: '',
      dueAt: '2026-01-01',
      reps: 0
    },
    {
      id: 'v-5',
      word: 'target audience',
      ipa: '/ˈtɑːɡɪt ˈɔːdiəns/',
      translation: 'Целевая аудитория',
      example: 'First, we define the target audience for the ads.',
      category: 'Маркетинг',
      unitRef: 'b-15',
      dueAt: '2026-01-01',
      reps: 0
    },
    {
      id: 'v-6',
      word: 'follow up',
      ipa: '/ˈfɒləʊ ʌp/',
      translation: 'Напомнить о себе / вернуться с итогом',
      example: "I'll follow up with the client tomorrow morning.",
      category: 'Созвоны',
      unitRef: 'b-44',
      dueAt: '2026-01-01',
      reps: 0
    },
    {
      id: 'v-7',
      word: 'pitch an idea',
      ipa: '/pɪtʃ ən aɪˈdɪə/',
      translation: 'Презентовать идею',
      example: 'Let me pitch a new creative concept for Reels.',
      category: 'Маркетинг',
      unitRef: 'b-47',
      dueAt: '2026-01-01',
      reps: 0
    },
    {
      id: 'v-8',
      word: 'figure out',
      ipa: '/ˈfɪɡər aʊt/',
      translation: 'Разобраться, понять',
      example: 'We need to figure out why the CTR dropped.',
      category: 'Бизнес',
      unitRef: '',
      dueAt: '2026-01-01',
      reps: 0
    }
  ];

  var DEFAULT_ERRORS = [
    {
      id: 'e-1',
      wrong: 'I am agree with you',
      right: 'I agree with you',
      note: 'Agree — обычный глагол, am тут лишнее (как I work, а не I am work).',
      category: 'Грамматика',
      unitRef: 'm-4',
      stage: 0,
      dueAt: '2026-01-01',
      mastered: false
    },
    {
      id: 'e-2',
      wrong: 'It depends from the budget',
      right: 'It depends on the budget',
      note: 'После depend всегда ставим on (никогда не from!).',
      category: 'Слова и предлоги',
      unitRef: 'm-135',
      stage: 0,
      dueAt: '2026-01-01',
      mastered: false
    }
  ];

  function todayStr() {
    var d = new Date();
    return formatDateISO(d);
  }

  function formatDateISO(d) {
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function addDays(dateStr, days) {
    var parts = dateStr.split('-');
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    d.setDate(d.getDate() + days);
    return formatDateISO(d);
  }

  function getWeekStartISO(dateObj) {
    var d = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
    var day = d.getDay();
    var diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return formatDateISO(d);
  }

  function createDefaultState() {
    return {
      updatedAt: '',
      startDate: todayStr(),
      handle: '@culifox',
      weeklyTarget: { murphy: 5, business: 3 },
      goals: [
        'Закрыть базу грамматики B1 по Синему Мёрфи без каши в голове',
        'Уверенно общаться про работу, маркетинг и проекты на английском',
        'Собрать личный словарь рабочих и разговорных фраз',
        'Перестать повторять свои «любимые» ошибки и говорить свободнее'
      ],
      unitProgress: {},
      dailyLogs: {},
      vocab: JSON.parse(JSON.stringify(DEFAULT_VOCAB)),
      errors: JSON.parse(JSON.stringify(DEFAULT_ERRORS)),
      voiceNotes: {},
      ui: {
        tab: 'today',
        checklistTrack: 'murphy',
        booksTab: 'murphy',
        booksFilter: 'all',
        booksSearch: '',
        openSections: { m1: true, b1: true, b3: true },
        vocabView: 'list',
        vocabFilter: 'Все',
        errorFilter: 'all'
      }
    };
  }

  function loadState() {
    var base = createDefaultState();
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      return {
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
        startDate: parsed.startDate || base.startDate,
        handle: typeof parsed.handle === 'string' ? parsed.handle : base.handle,
        weeklyTarget: Object.assign({}, base.weeklyTarget, parsed.weeklyTarget || {}),
        goals: Array.isArray(parsed.goals) && parsed.goals.length === 4 ? parsed.goals : base.goals,
        unitProgress: parsed.unitProgress || {},
        dailyLogs: parsed.dailyLogs || {},
        vocab: Array.isArray(parsed.vocab) ? parsed.vocab : base.vocab,
        errors: Array.isArray(parsed.errors) ? parsed.errors : base.errors,
        voiceNotes: parsed.voiceNotes || {},
        ui: Object.assign({}, base.ui, parsed.ui || {})
      };
    } catch (e) {
      return base;
    }
  }

  var state = loadState();
  var syncState = {
    user: null,
    status: 'idle',
    lastSyncedAt: '',
    authMode: 'login',
    authNotice: '',
    busy: false
  };
  var syncPushTimer = null;
  var timerState = {
    presetMins: 20,
    remainingSec: 20 * 60,
    running: false,
    intervalId: null
  };
  var flashcardState = {
    index: 0,
    flipped: false
  };
  var voiceState = {
    recordingMonth: null,
    mediaRecorder: null,
    chunks: [],
    urls: {}
  };

  function getCloudPayload() {
    return {
      updatedAt: state.updatedAt || new Date().toISOString(),
      startDate: state.startDate,
      handle: state.handle,
      weeklyTarget: state.weeklyTarget,
      goals: state.goals,
      unitProgress: state.unitProgress,
      dailyLogs: state.dailyLogs,
      vocab: state.vocab,
      errors: state.errors,
      voiceNotes: state.voiceNotes
    };
  }

  function applyCloudPayload(payload) {
    if (!payload || typeof payload !== 'object') return;
    var base = createDefaultState();
    state = {
      updatedAt: typeof payload.updatedAt === 'string' ? payload.updatedAt : new Date().toISOString(),
      startDate: payload.startDate || base.startDate,
      handle: typeof payload.handle === 'string' ? payload.handle : base.handle,
      weeklyTarget: Object.assign({}, base.weeklyTarget, payload.weeklyTarget || {}),
      goals: Array.isArray(payload.goals) && payload.goals.length === 4 ? payload.goals : base.goals,
      unitProgress: payload.unitProgress || {},
      dailyLogs: payload.dailyLogs || {},
      vocab: Array.isArray(payload.vocab) ? payload.vocab : base.vocab,
      errors: Array.isArray(payload.errors) ? payload.errors : base.errors,
      voiceNotes: payload.voiceNotes || {},
      ui: state.ui
    };
    saveState(true);
    render();
  }

  function saveState(skipCloud) {
    if (!skipCloud) {
      state.updatedAt = new Date().toISOString();
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast('Не получилось сохранить в память браузера');
    }
    if (!skipCloud && syncState.user) {
      schedulePushToCloud();
    }
  }

  function schedulePushToCloud() {
    clearTimeout(syncPushTimer);
    syncPushTimer = setTimeout(function () {
      pushToCloud();
    }, 900);
  }

  function pushToCloud() {
    if (!sb || !syncState.user) return Promise.resolve();
    if (!navigator.onLine) {
      syncState.status = 'offline';
      render();
      return Promise.resolve();
    }
    syncState.status = 'syncing';
    return sb
      .from('user_progress')
      .upsert(
        {
          user_id: syncState.user.id,
          state: getCloudPayload(),
          updated_at: new Date().toISOString()
        },
        { onConflict: 'user_id' }
      )
      .then(function (res) {
        if (res.error) {
          syncState.status = 'error';
        } else {
          syncState.status = 'synced';
          syncState.lastSyncedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }
        render();
      })
      .catch(function () {
        syncState.status = navigator.onLine ? 'error' : 'offline';
        render();
      });
  }

  function syncOnLoginOrResume() {
    if (!sb || !syncState.user) return Promise.resolve();
    if (!navigator.onLine) {
      syncState.status = 'offline';
      render();
      return Promise.resolve();
    }
    syncState.status = 'syncing';
    render();
    return sb
      .from('user_progress')
      .select('state, updated_at')
      .eq('user_id', syncState.user.id)
      .maybeSingle()
      .then(function (res) {
        if (res.error) {
          syncState.status = 'error';
          render();
          return;
        }
        var row = res.data;
        if (!row || !row.state || Object.keys(row.state).length === 0) {
          return pushToCloud();
        }
        var cloudState = row.state;
        var cloudTs = cloudState.updatedAt || row.updated_at || '';
        var localTs = state.updatedAt || '';
        if (!localTs || cloudTs > localTs) {
          applyCloudPayload(cloudState);
          syncState.status = 'synced';
          syncState.lastSyncedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          render();
        } else if (localTs > cloudTs) {
          return pushToCloud();
        } else {
          syncState.status = 'synced';
          syncState.lastSyncedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          render();
        }
      })
      .catch(function () {
        syncState.status = navigator.onLine ? 'error' : 'offline';
        render();
      });
  }

  function translateAuthError(err) {
    var msg = (err && err.message) ? err.message : '';
    if (msg.indexOf('Invalid login credentials') !== -1) return 'Неверная почта или пароль';
    if (msg.indexOf('User already registered') !== -1) return 'Эта почта уже зарегистрирована — нажми «Вход»';
    if (msg.indexOf('Email not confirmed') !== -1) return 'Подтверди почту по ссылке из письма и попробуй снова';
    if (msg.indexOf('Password should be at least') !== -1) return 'Пароль должен быть не короче 6 символов';
    if (msg.indexOf('Unable to validate email') !== -1) return 'Проверь, что почта написана без ошибок';
    return msg || 'Не получилось войти, попробуй ещё раз';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function sparkleSvg() {
    return '<span class="sparkle" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3L12 2z"/></svg></span>';
  }

  function showToast(msg) {
    var root = document.getElementById('toast-root');
    if (!root) return;
    root.innerHTML = '<div class="toast">' + escapeHtml(msg) + '</div>';
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      root.innerHTML = '';
    }, 2400);
  }

  function getDayLog(dateStr) {
    if (!state.dailyLogs[dateStr]) {
      state.dailyLogs[dateStr] = {
        murphyChecks: {},
        businessChecks: {},
        minutes: 0,
        completedUnits: []
      };
    }
    return state.dailyLogs[dateStr];
  }

  function getUnitState(unitId) {
    return state.unitProgress[unitId] || { status: 'todo', note: '', updatedAt: '' };
  }

  function setUnitStatus(unitId, status, note) {
    var prev = getUnitState(unitId);
    var nextNote = typeof note === 'string' ? note : prev.note;
    state.unitProgress[unitId] = {
      status: status,
      note: nextNote,
      updatedAt: todayStr()
    };
    var log = getDayLog(todayStr());
    if (status === 'done') {
      if (log.completedUnits.indexOf(unitId) === -1) {
        log.completedUnits.push(unitId);
      }
    } else {
      log.completedUnits = log.completedUnits.filter(function (id) { return id !== unitId; });
    }
    saveState();
  }

  function getNextUnit(book) {
    var list = book === 'murphy' ? DATA.murphyUnits : DATA.businessUnits;
    for (var i = 0; i < list.length; i++) {
      var st = getUnitState(list[i].id).status;
      if (st === 'todo' || st === 'review') return list[i];
    }
    return list[list.length - 1] || null;
  }

  function getBookStats(book) {
    var list = book === 'murphy' ? DATA.murphyUnits : DATA.businessUnits;
    var done = 0;
    var known = 0;
    var review = 0;
    for (var i = 0; i < list.length; i++) {
      var st = getUnitState(list[i].id).status;
      if (st === 'done') done++;
      else if (st === 'known') known++;
      else if (st === 'review') review++;
    }
    var closed = done + known;
    var total = list.length;
    return {
      total: total,
      done: done,
      known: known,
      review: review,
      closed: closed,
      percent: total ? Math.round((closed / total) * 100) : 0
    };
  }

  function getJourneyInfo() {
    var parts = state.startDate.split('-');
    var start = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    var now = new Date();
    var todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var diffDays = Math.max(0, Math.floor((todayMid - start) / 86400000));
    var dayNumber = diffDays + 1;
    var weekNumber = Math.min(26, Math.floor(diffDays / 7) + 1);
    var monthNumber = Math.min(6, Math.floor(diffDays / 30) + 1);
    return { dayNumber: dayNumber, weekNumber: weekNumber, monthNumber: monthNumber };
  }

  function getCurrentWeekProgress() {
    var weekStart = getWeekStartISO(new Date());
    var murphyDone = 0;
    var businessDone = 0;
    var days = [];
    var dayNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    var today = todayStr();

    for (var i = 0; i < 7; i++) {
      var dStr = addDays(weekStart, i);
      var log = state.dailyLogs[dStr];
      var active = false;
      if (log) {
        var mChecked = Object.keys(log.murphyChecks || {}).some(function (k) { return log.murphyChecks[k]; });
        var bChecked = Object.keys(log.businessChecks || {}).some(function (k) { return log.businessChecks[k]; });
        if ((log.minutes || 0) > 0 || (log.completedUnits || []).length > 0 || mChecked || bChecked) {
          active = true;
        }
        (log.completedUnits || []).forEach(function (uid) {
          if (uid.indexOf('m-') === 0) murphyDone++;
          if (uid.indexOf('b-') === 0) businessDone++;
        });
      }
      days.push({
        label: dayNames[i],
        date: dStr,
        active: active,
        isToday: dStr === today
      });
    }
    return { murphyDone: murphyDone, businessDone: businessDone, days: days };
  }

  function getTotalMinutes() {
    var total = 0;
    Object.keys(state.dailyLogs).forEach(function (d) {
      total += Number((state.dailyLogs[d] && state.dailyLogs[d].minutes) || 0);
    });
    return total;
  }

  function getDueCounts() {
    var today = todayStr();
    var dueVocab = state.vocab.filter(function (v) { return !v.dueAt || v.dueAt <= today; }).length;
    var dueErrors = state.errors.filter(function (e) { return !e.mastered && (!e.dueAt || e.dueAt <= today); }).length;
    var reviewUnits = 0;
    Object.keys(state.unitProgress).forEach(function (id) {
      if (state.unitProgress[id].status === 'review') reviewUnits++;
    });
    return { vocab: dueVocab, errors: dueErrors, units: reviewUnits };
  }

  function formatTimer(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  /* IndexedDB for monthly voice checkpoints */
  function openVoiceDB() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) {
        reject(new Error('No IndexedDB'));
        return;
      }
      var req = indexedDB.open(VOICE_DB_NAME, 1);
      req.onupgradeneeded = function (e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains(VOICE_STORE)) {
          db.createObjectStore(VOICE_STORE);
        }
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  function saveVoiceBlob(month, blob) {
    return openVoiceDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(VOICE_STORE, 'readwrite');
        tx.objectStore(VOICE_STORE).put(blob, 'month-' + month);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function loadAllVoiceBlobs() {
    return openVoiceDB().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction(VOICE_STORE, 'readonly');
        var store = tx.objectStore(VOICE_STORE);
        var pending = 6;
        for (var m = 1; m <= 6; m++) {
          (function (month) {
            var req = store.get('month-' + month);
            req.onsuccess = function () {
              if (req.result) {
                if (voiceState.urls[month]) URL.revokeObjectURL(voiceState.urls[month]);
                voiceState.urls[month] = URL.createObjectURL(req.result);
              }
              pending--;
              if (pending === 0) resolve();
            };
            req.onerror = function () {
              pending--;
              if (pending === 0) resolve();
            };
          })(m);
        }
      });
    }).catch(function () {});
  }

  function deleteVoiceBlob(month) {
    return openVoiceDB().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction(VOICE_STORE, 'readwrite');
        tx.objectStore(VOICE_STORE).delete('month-' + month);
        tx.oncomplete = function () {
          if (voiceState.urls[month]) {
            URL.revokeObjectURL(voiceState.urls[month]);
            delete voiceState.urls[month];
          }
          resolve();
        };
      });
    });
  }

  /* Modal helpers */
  function openModal(html) {
    var root = document.getElementById('modal-root');
    root.innerHTML = '<div class="sheet" role="dialog" aria-modal="true"><div class="sheet-handle"></div>' + html + '</div>';
    root.hidden = false;
  }

  function closeModal() {
    var root = document.getElementById('modal-root');
    root.hidden = true;
    root.innerHTML = '';
  }

  /* Renderers */
  function renderToday() {
    var journey = getJourneyInfo();
    var week = getCurrentWeekProgress();
    var nextMurphy = getNextUnit('murphy');
    var nextBusiness = getNextUnit('business');
    var track = state.ui.checklistTrack || 'murphy';
    var log = getDayLog(todayStr());
    var checks = track === 'murphy' ? (log.murphyChecks || {}) : (log.businessChecks || {});
    var template = CHECKLIST_TEMPLATES[track];
    var due = getDueCounts();

    var mPct = Math.min(100, Math.round((week.murphyDone / Math.max(1, state.weeklyTarget.murphy)) * 100));
    var bPct = Math.min(100, Math.round((week.businessDone / Math.max(1, state.weeklyTarget.business)) * 100));

    var dotsHtml = week.days.map(function (d) {
      return (
        '<div class="day-dot ' + (d.active ? 'is-done' : '') + ' ' + (d.isToday ? 'is-today' : '') + '">' +
          '<div class="day-dot-circle">' + (d.active ? '✓' : '') + '</div>' +
          '<span>' + d.label + '</span>' +
        '</div>'
      );
    }).join('');

    var checklistHtml = template.map(function (item) {
      var isChecked = Boolean(checks[item.id]);
      return (
        '<button type="button" class="check-item ' + (isChecked ? 'is-checked' : '') + '" data-action="toggle-check" data-check-id="' + item.id + '">' +
          '<span class="check-box">' + (isChecked ? '✓' : '') + '</span>' +
          '<span class="check-text">' + escapeHtml(item.label) + '</span>' +
          '<span class="check-mins">' + item.mins + ' мин</span>' +
        '</button>'
      );
    }).join('');

    var reminderHtml = '';
    if (due.vocab > 0 || due.errors > 0 || due.units > 0) {
      var parts = [];
      if (due.vocab > 0) parts.push(due.vocab + ' фраз');
      if (due.errors > 0) parts.push(due.errors + ' ошибок');
      if (due.units > 0) parts.push(due.units + ' юнитов');
      reminderHtml =
        '<div class="card card-soft-lavender">' +
          '<div class="section-heading" style="margin-bottom:6px;">' +
            '<h2>' + sparkleSvg() + ' Освежить в памяти</h2>' +
            '<span class="pill pill-lavender">5 мин</span>' +
          '</div>' +
          '<p class="next-unit-sub" style="margin:0 0 10px;">Накопилось к повторению: <strong>' + escapeHtml(parts.join(' · ')) + '</strong></p>' +
          '<div class="next-unit-actions">' +
            (due.vocab > 0 ? '<button type="button" class="btn btn-sm btn-soft" data-action="go-flashcards">Карточки слов</button>' : '') +
            (due.errors > 0 ? '<button type="button" class="btn btn-sm btn-ghost" data-action="go-tab" data-tab="errors">Открыть Error Log</button>' : '') +
          '</div>' +
        '</div>';
    }

    var syncPill = syncState.user
      ? '<button type="button" class="pill pill-matcha sync-pill" data-action="open-auth">☁ Синхр. ✓</button>'
      : '<button type="button" class="pill pill-pink sync-pill" data-action="open-auth">☁ Войти</button>';

    return (
      '<header class="page-header">' +
        '<div>' +
          '<h1 class="two-tone-title"><span class="accent">Lin</span><span class="dark">go</span></h1>' +
          '<p class="page-subtitle">От B1 к B2: твой план на 6 месяцев</p>' +
        '</div>' +
        '<div class="header-right">' +
          '<span class="pill pill-pink">Месяц ' + journey.monthNumber + ' · Неделя ' + journey.weekNumber + '</span>' +
          syncPill +
        '</div>' +
      '</header>' +

      '<section class="card hero-card">' +
        '<div class="hero-watermark">B1</div>' +
        '<svg class="hero-wave" viewBox="0 0 400 50" preserveAspectRatio="none" aria-hidden="true">' +
          '<path d="M0,32 C90,5 180,48 270,22 C330,6 370,18 400,28 L400,50 L0,50 Z" fill="#A7B7EE" opacity="0.45"/>' +
        '</svg>' +
        '<div class="hero-content">' +
          '<div class="section-heading" style="margin-bottom:4px;">' +
            '<h2>' + sparkleSvg() + ' Цель недели</h2>' +
            '<button type="button" class="pill pill-pink-solid" data-action="edit-weekly">Настроить</button>' +
          '</div>' +
          '<div class="weekly-grid">' +
            '<div class="weekly-box">' +
              '<div class="weekly-box-top"><span class="weekly-box-label">Мёрфи</span><span class="weekly-box-value">' + week.murphyDone + '/' + state.weeklyTarget.murphy + '</span></div>' +
              '<div class="progress-track"><div class="progress-fill progress-fill-pink" style="width:' + mPct + '%"></div></div>' +
            '</div>' +
            '<div class="weekly-box">' +
              '<div class="weekly-box-top"><span class="weekly-box-label">Business</span><span class="weekly-box-value">' + week.businessDone + '/' + state.weeklyTarget.business + '</span></div>' +
              '<div class="progress-track"><div class="progress-fill progress-fill-blue" style="width:' + bPct + '%"></div></div>' +
            '</div>' +
          '</div>' +
          '<div class="week-dots">' + dotsHtml + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="next-cards">' +
        (nextMurphy ? (
          '<article class="card card-soft-pink next-unit-card">' +
            '<div class="next-unit-head">' +
              '<span class="pill pill-pink">Грамматика · Unit ' + nextMurphy.num + '</span>' +
              '<span class="pill pill-neutral">Месяц ' + nextMurphy.month + '</span>' +
            '</div>' +
            '<div>' +
              '<h3 class="next-unit-title">' + escapeHtml(nextMurphy.title) + '</h3>' +
              '<p class="next-unit-sub">Синий Мёрфи · следующий шаг</p>' +
            '</div>' +
            '<div class="next-unit-actions">' +
              '<button type="button" class="btn btn-sm btn-primary" data-action="quick-done" data-unit-id="' + nextMurphy.id + '">✓ Пройден</button>' +
              '<button type="button" class="btn btn-sm btn-soft" data-action="open-unit" data-unit-id="' + nextMurphy.id + '">Заметка / детали</button>' +
            '</div>' +
          '</article>'
        ) : '') +
        (nextBusiness ? (
          '<article class="card card-soft-blue next-unit-card">' +
            '<div class="next-unit-head">' +
              '<span class="pill pill-blue">Business · Unit ' + nextBusiness.num + '</span>' +
              (nextBusiness.featured ? '<span class="pill pill-pink">Для работы ♡</span>' : '<span class="pill pill-neutral">Месяц ' + nextBusiness.month + '</span>') +
            '</div>' +
            '<div>' +
              '<h3 class="next-unit-title">' + escapeHtml(nextBusiness.title) + '</h3>' +
              '<p class="next-unit-sub">Business Vocabulary in Use</p>' +
            '</div>' +
            '<div class="next-unit-actions">' +
              '<button type="button" class="btn btn-sm btn-blue" data-action="quick-done" data-unit-id="' + nextBusiness.id + '">✓ Пройден</button>' +
              '<button type="button" class="btn btn-sm btn-ghost" data-action="open-unit" data-unit-id="' + nextBusiness.id + '">Заметка / детали</button>' +
            '</div>' +
          '</article>'
        ) : '') +
      '</section>' +

      '<section class="card">' +
        '<div class="section-heading">' +
          '<h2>' + sparkleSvg() + ' Чек-лист подхода</h2>' +
          '<span class="pill pill-neutral">Сегодня ' + (log.minutes || 0) + ' мин</span>' +
        '</div>' +
        '<div class="segmented" style="margin-bottom:12px;">' +
          '<button type="button" class="segmented-btn ' + (track === 'murphy' ? 'is-active' : '') + '" data-action="set-track" data-track="murphy">Грамматика (Мёрфи)</button>' +
          '<button type="button" class="segmented-btn ' + (track === 'business' ? 'is-active' : '') + '" data-action="set-track" data-track="business">Business English</button>' +
        '</div>' +
        '<div class="checklist">' + checklistHtml + '</div>' +
      '</section>' +

      '<section class="card">' +
        '<div class="section-heading" style="margin-bottom:8px;">' +
          '<h2>' + sparkleSvg() + ' Таймер для твоего фокуса</h2>' +
          '<button type="button" class="pill pill-matcha" data-action="log-15">+15 мин вручную</button>' +
        '</div>' +
        '<div class="timer-presets">' +
          [15, 20, 30].map(function (m) {
            return '<button type="button" class="preset-btn ' + (timerState.presetMins === m ? 'is-active' : '') + '" data-action="timer-preset" data-mins="' + m + '">' + m + ' мин</button>';
          }).join('') +
        '</div>' +
        '<div class="timer-row">' +
          '<span id="timer-display" class="timer-clock">' + formatTimer(timerState.remainingSec) + '</span>' +
          '<div class="next-unit-actions">' +
            '<button type="button" class="btn btn-sm btn-primary" data-action="timer-toggle">' + (timerState.running ? 'Пауза' : 'Старт') + '</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-action="timer-reset">Сброс</button>' +
          '</div>' +
        '</div>' +
      '</section>' +

      reminderHtml
    );
  }

  function renderBooks() {
    var book = state.ui.booksTab || 'murphy';
    var filter = state.ui.booksFilter || 'all';
    var search = (state.ui.booksSearch || '').trim().toLowerCase();
    var sections = book === 'murphy' ? DATA.murphySections : DATA.businessSections;
    var units = book === 'murphy' ? DATA.murphyUnits : DATA.businessUnits;
    var stats = getBookStats(book);

    var filteredSectionsHtml = sections.map(function (sec) {
      var secUnits = units.filter(function (u) {
        if (u.sectionId !== sec.id) return false;
        var st = getUnitState(u.id).status;
        if (filter === 'todo' && st !== 'todo') return false;
        if (filter === 'review' && st !== 'review') return false;
        if (filter === 'done' && st !== 'done' && st !== 'known') return false;
        if (search) {
          var hay = ('unit ' + u.num + ' ' + u.title + ' ' + sec.ruTitle).toLowerCase();
          if (hay.indexOf(search) === -1) return false;
        }
        return true;
      });

      if (secUnits.length === 0) return '';

      var allSecUnits = units.filter(function (u) { return u.sectionId === sec.id; });
      var closedCount = allSecUnits.filter(function (u) {
        var st = getUnitState(u.id).status;
        return st === 'done' || st === 'known';
      }).length;
      var isOpen = Boolean(search) || filter !== 'all' || Boolean(state.ui.openSections[sec.id]);

      var rowsHtml = secUnits.map(function (u) {
        var uState = getUnitState(u.id);
        var numCls = uState.status === 'done' ? 'is-done' : (uState.status === 'review' ? 'is-review' : (uState.status === 'known' ? 'is-known' : ''));
        var badge = '';
        if (uState.status === 'done') badge = '<span class="pill pill-matcha">Пройден</span>';
        else if (uState.status === 'review') badge = '<span class="pill pill-lavender">Повторить</span>';
        else if (uState.status === 'known') badge = '<span class="pill pill-neutral">Знаю</span>';
        return (
          '<button type="button" class="unit-row" data-action="open-unit" data-unit-id="' + u.id + '">' +
            '<span class="unit-num ' + numCls + '">' + u.num + '</span>' +
            '<div style="flex:1; min-width:0;">' +
              '<div class="unit-title">' + escapeHtml(u.title) + '</div>' +
              '<div class="unit-meta">Месяц ' + u.month + (uState.note ? ' · есть заметка' : '') + '</div>' +
            '</div>' +
            badge +
          '</button>'
        );
      }).join('');

      return (
        '<div class="accordion ' + (isOpen ? 'is-open' : '') + '">' +
          '<button type="button" class="accordion-head" data-action="toggle-section" data-section-id="' + sec.id + '">' +
            '<div style="min-width:0;">' +
              '<div class="accordion-title">' + escapeHtml(sec.ruTitle) + (sec.featured ? ' <span class="pill pill-pink" style="padding:2px 8px;font-size:10.5px;">Маркетинг</span>' : '') + '</div>' +
              '<div class="accordion-sub">' + escapeHtml(sec.title) + '</div>' +
            '</div>' +
            '<div class="accordion-right">' +
              '<span class="pill ' + (book === 'murphy' ? 'pill-pink' : 'pill-blue') + '">' + closedCount + '/' + allSecUnits.length + '</span>' +
              '<span class="accordion-chevron">▾</span>' +
            '</div>' +
          '</button>' +
          '<div class="accordion-body">' + rowsHtml + '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<header class="page-header">' +
        '<div>' +
          '<h1 class="two-tone-title"><span class="accent">Карта</span> <span class="dark">учебников</span></h1>' +
          '<p class="page-subtitle">Нажми на любой юнит, чтобы отметить статус</p>' +
        '</div>' +
      '</header>' +

      '<div class="segmented">' +
        '<button type="button" class="segmented-btn ' + (book === 'murphy' ? 'is-active' : '') + '" data-action="set-book" data-book="murphy">Синий Мёрфи (145)</button>' +
        '<button type="button" class="segmented-btn ' + (book === 'business' ? 'is-active' : '') + '" data-action="set-book" data-book="business">Business (66)</button>' +
      '</div>' +

      '<div class="card ' + (book === 'murphy' ? 'card-soft-pink' : 'card-soft-blue') + '">' +
        '<div class="section-heading" style="margin-bottom:8px;">' +
          '<h2>' + sparkleSvg() + (book === 'murphy' ? 'English Grammar in Use' : 'Business Vocabulary in Use') + '</h2>' +
          '<span class="pill ' + (book === 'murphy' ? 'pill-pink' : 'pill-blue') + '">' + stats.percent + '%</span>' +
        '</div>' +
        '<div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill ' + (book === 'murphy' ? 'progress-fill-pink' : 'progress-fill-blue') + '" style="width:' + stats.percent + '%"></div></div>' +
        '<div class="chips-row">' +
          '<span class="pill pill-matcha">Пройдено: ' + stats.done + '</span>' +
          '<span class="pill pill-neutral">Уже знаю: ' + stats.known + '</span>' +
          '<span class="pill pill-lavender">Повторить: ' + stats.review + '</span>' +
        '</div>' +
      '</div>' +

      '<div class="search-wrap">' +
        '<span class="search-icon" aria-hidden="true">⌕</span>' +
        '<input id="books-search-input" class="search-input" type="search" placeholder="Найти тему или номер юнита..." value="' + escapeHtml(state.ui.booksSearch || '') + '" />' +
      '</div>' +

      '<div class="chips-row">' +
        [
          ['all', 'Все'],
          ['todo', 'Не начаты'],
          ['review', 'Повторить'],
          ['done', 'Закрыты']
        ].map(function (f) {
          return '<button type="button" class="chip ' + (filter === f[0] ? 'is-active' : '') + '" data-action="set-books-filter" data-filter="' + f[0] + '">' + f[1] + '</button>';
        }).join('') +
      '</div>' +

      (filteredSectionsHtml || '<div class="empty-state">По этому фильтру юнитов не нашлось</div>')
    );
  }

  function getFilteredVocab() {
    var f = state.ui.vocabFilter || 'Все';
    var today = todayStr();
    return state.vocab.filter(function (v) {
      if (f === 'На повторение') return !v.dueAt || v.dueAt <= today;
      if (f === 'Все') return true;
      return v.category === f;
    });
  }

  function renderVocab() {
    var view = state.ui.vocabView || 'list';
    var filter = state.ui.vocabFilter || 'Все';
    var items = getFilteredVocab();

    var contentHtml = '';
    if (view === 'list') {
      if (items.length === 0) {
        contentHtml = '<div class="empty-state">В этой категории пока пусто — добавь первую фразу!</div>';
      } else {
        contentHtml = items.map(function (v) {
          var pillCls = v.category === 'Бизнес' ? 'pill-blue' : (v.category === 'Маркетинг' ? 'pill-pink' : (v.category === 'Созвоны' ? 'pill-lavender' : 'pill-matcha'));
          return (
            '<article class="vocab-card">' +
              '<div class="vocab-card-top">' +
                '<div>' +
                  '<span class="vocab-word">' + escapeHtml(v.word) + '</span>' +
                  (v.ipa ? '<span class="vocab-ipa">' + escapeHtml(v.ipa) + '</span>' : '') +
                '</div>' +
                '<span class="pill ' + pillCls + '">' + escapeHtml(v.category) + '</span>' +
              '</div>' +
              '<div class="vocab-translation">' + escapeHtml(v.translation) + '</div>' +
              (v.example ? '<div class="vocab-example">' + escapeHtml(v.example) + '</div>' : '') +
              '<div class="vocab-card-foot">' +
                '<span class="unit-meta">' + (v.reps > 0 ? 'Повторено раз: ' + v.reps : 'Новая фраза') + '</span>' +
                '<div class="next-unit-actions">' +
                  '<button type="button" class="btn btn-sm btn-ghost" data-action="edit-vocab" data-id="' + v.id + '">Изменить</button>' +
                  '<button type="button" class="btn btn-sm btn-soft" data-action="del-vocab" data-id="' + v.id + '">Удалить</button>' +
                '</div>' +
              '</div>' +
            '</article>'
          );
        }).join('');
      }
    } else {
      var today = todayStr();
      var dueDeck = items.filter(function (v) { return !v.dueAt || v.dueAt <= today; });
      var deck = dueDeck.length > 0 ? dueDeck : items;
      if (deck.length === 0) {
        contentHtml = '<div class="empty-state">Нет карточек для тренировки. Добавь пару фраз во вкладке «Список».</div>';
      } else {
        if (flashcardState.index >= deck.length) flashcardState.index = 0;
        var card = deck[flashcardState.index];
        contentHtml =
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<span class="pill pill-pink">Карточка ' + (flashcardState.index + 1) + ' из ' + deck.length + '</span>' +
            '<span class="unit-meta">Нажми на карточку, чтобы перевернуть</span>' +
          '</div>' +
          '<div class="flashcard-stage">' +
            '<div class="flashcard ' + (flashcardState.flipped ? 'is-flipped' : '') + '" data-action="flip-card">' +
              '<div class="flashcard-face flashcard-front">' +
                '<span class="pill pill-pink">' + escapeHtml(card.category) + '</span>' +
                '<div style="font-size:24px;font-weight:800;letter-spacing:-0.02em;">' + escapeHtml(card.word) + '</div>' +
                (card.ipa ? '<div class="vocab-ipa" style="margin:0;">' + escapeHtml(card.ipa) + '</div>' : '') +
              '</div>' +
              '<div class="flashcard-face flashcard-back">' +
                '<div style="font-size:19px;font-weight:800;">' + escapeHtml(card.translation) + '</div>' +
                (card.example ? '<div class="vocab-example">' + escapeHtml(card.example) + '</div>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flashcard-actions">' +
            '<button type="button" class="btn btn-soft" data-action="card-rate" data-id="' + card.id + '" data-know="0">Повторить позже</button>' +
            '<button type="button" class="btn btn-matcha" data-action="card-rate" data-id="' + card.id + '" data-know="1">✓ Помню!</button>' +
          '</div>';
      }
    }

    return (
      '<header class="page-header">' +
        '<div>' +
          '<h1 class="two-tone-title"><span class="accent">Мой</span> <span class="dark">словарь</span></h1>' +
          '<p class="page-subtitle">Живых фраз в коллекции: ' + state.vocab.length + '</p>' +
        '</div>' +
        '<button type="button" class="btn btn-sm btn-primary" data-action="open-add-vocab">+ Фраза</button>' +
      '</header>' +

      '<div class="segmented">' +
        '<button type="button" class="segmented-btn ' + (view === 'list' ? 'is-active' : '') + '" data-action="set-vocab-view" data-view="list">Список</button>' +
        '<button type="button" class="segmented-btn ' + (view === 'cards' ? 'is-active' : '') + '" data-action="set-vocab-view" data-view="cards">Карточки</button>' +
      '</div>' +

      '<div class="chips-row">' +
        ['Все', 'На повторение'].concat(VOCAB_CATEGORIES).map(function (c) {
          return '<button type="button" class="chip ' + (filter === c ? 'is-active' : '') + '" data-action="set-vocab-filter" data-filter="' + escapeHtml(c) + '">' + escapeHtml(c) + '</button>';
        }).join('') +
      '</div>' +

      contentHtml
    );
  }

  function renderErrors() {
    var filter = state.ui.errorFilter || 'all';
    var today = todayStr();
    var items = state.errors.filter(function (e) {
      if (filter === 'due') return !e.mastered && (!e.dueAt || e.dueAt <= today);
      if (filter === 'mastered') return Boolean(e.mastered);
      return true;
    });

    var listHtml = items.length ? items.map(function (e) {
      return (
        '<article class="card error-card">' +
          '<div class="vocab-card-top">' +
            '<span class="pill ' + (e.mastered ? 'pill-matcha' : 'pill-lavender') + '">' + escapeHtml(e.category) + '</span>' +
            '<span class="unit-meta">' + (e.mastered ? 'Закреплено ♡' : 'Повтор: ' + escapeHtml(e.dueAt || today)) + '</span>' +
          '</div>' +
          '<div class="error-wrong">' + escapeHtml(e.wrong) + '</div>' +
          '<div class="error-right">✓ ' + escapeHtml(e.right) + '</div>' +
          (e.note ? '<div class="error-note">' + escapeHtml(e.note) + '</div>' : '') +
          '<div class="vocab-card-foot">' +
            (!e.mastered
              ? '<button type="button" class="btn btn-sm btn-matcha" data-action="review-error" data-id="' + e.id + '">✓ Повторила</button>'
              : '<button type="button" class="btn btn-sm btn-ghost" data-action="unmaster-error" data-id="' + e.id + '">Вернуть в повтор</button>') +
            '<button type="button" class="btn btn-sm btn-soft" data-action="del-error" data-id="' + e.id + '">Удалить</button>' +
          '</div>' +
        '</article>'
      );
    }).join('') : '<div class="empty-state">Здесь пока чисто — записывай сюда свои частые ошибки из упражнений и речи!</div>';

    return (
      '<header class="page-header">' +
        '<div>' +
          '<h1 class="two-tone-title"><span class="accent">Error</span> <span class="dark">Log</span></h1>' +
          '<p class="page-subtitle">Журнал ошибок · отучаемся от старых граблей</p>' +
        '</div>' +
        '<button type="button" class="btn btn-sm btn-primary" data-action="open-add-error">+ Ошибка</button>' +
      '</header>' +

      '<div class="chips-row">' +
        [
          ['all', 'Все (' + state.errors.length + ')'],
          ['due', 'К повторению'],
          ['mastered', 'Закреплено']
        ].map(function (f) {
          return '<button type="button" class="chip ' + (filter === f[0] ? 'is-active' : '') + '" data-action="set-error-filter" data-filter="' + f[0] + '">' + f[1] + '</button>';
        }).join('') +
      '</div>' +

      listHtml
    );
  }

  function renderProgress() {
    var journey = getJourneyInfo();
    var mStats = getBookStats('murphy');
    var bStats = getBookStats('business');
    var totalMins = getTotalMinutes();
    var hoursText = (totalMins / 60).toFixed(1).replace('.0', '');
    var masteredErrors = state.errors.filter(function (e) { return e.mastered; }).length;

    var goalsHtml = state.goals.map(function (g, idx) {
      return (
        '<div class="goal-row">' +
          '<span class="goal-num">0' + (idx + 1) + '</span>' +
          '<span class="goal-text">' + escapeHtml(g) + '</span>' +
        '</div>'
      );
    }).join('');

    var monthsHtml = [1, 2, 3, 4, 5, 6].map(function (m) {
      var mUnits = DATA.murphyUnits.filter(function (u) { return u.month === m; });
      var bUnits = DATA.businessUnits.filter(function (u) { return u.month === m; });
      var all = mUnits.concat(bUnits);
      var closed = all.filter(function (u) {
        var st = getUnitState(u.id).status;
        return st === 'done' || st === 'known';
      }).length;
      var pct = all.length ? Math.round((closed / all.length) * 100) : 0;
      return (
        '<div class="month-card ' + (journey.monthNumber === m ? 'is-current' : '') + '">' +
          '<div class="next-unit-head">' +
            '<strong style="font-size:14px;">Месяц ' + m + '</strong>' +
            '<span class="pill ' + (pct === 100 ? 'pill-matcha' : 'pill-pink') + '" style="padding:3px 8px;font-size:11px;">' + pct + '%</span>' +
          '</div>' +
          '<div class="unit-meta" style="margin:0;">' + closed + ' из ' + all.length + ' юнитов</div>' +
          '<div class="progress-track"><div class="progress-fill progress-fill-pink" style="width:' + pct + '%"></div></div>' +
        '</div>'
      );
    }).join('');

    var voicesHtml = [1, 2, 3, 4, 5, 6].map(function (m) {
      var isRec = voiceState.recordingMonth === m;
      var audioUrl = voiceState.urls[m];
      var textNote = state.voiceNotes[m] || '';
      return (
        '<div class="voice-row">' +
          '<div class="voice-row-head">' +
            '<strong>Месяц ' + m + ' · 1–2 мин речи</strong>' +
            '<div class="next-unit-actions">' +
              (isRec
                ? '<button type="button" class="btn btn-sm btn-primary" data-action="voice-stop"><span class="rec-dot"></span> Стоп</button>'
                : '<button type="button" class="btn btn-sm btn-soft" data-action="voice-start" data-month="' + m + '">Записать</button>') +
              (audioUrl ? '<button type="button" class="btn btn-sm btn-ghost" data-action="voice-del" data-month="' + m + '">Удалить</button>' : '') +
            '</div>' +
          '</div>' +
          (audioUrl ? '<audio controls src="' + audioUrl + '"></audio>' : '') +
          '<input class="field-input" style="padding:7px 10px;font-size:12.5px;" type="text" placeholder="Тема или заметка о речи (напр. Рассказала о работе)" value="' + escapeHtml(textNote) + '" data-voice-note-month="' + m + '" />' +
        '</div>'
      );
    }).join('');

    return (
      '<header class="page-header">' +
        '<div>' +
          '<h1 class="two-tone-title"><span class="accent">Мой</span> <span class="dark">прогресс</span></h1>' +
          '<p class="page-subtitle">День ' + journey.dayNumber + ' · путь 6 месяцев</p>' +
        '</div>' +
        '<button type="button" class="btn btn-sm btn-primary" data-action="open-story">Сторис-карта</button>' +
      '</header>' +

      '<section class="card">' +
        '<div class="section-heading">' +
          '<h2>' + sparkleSvg() + ' Мои цели</h2>' +
          '<button type="button" class="pill pill-pink" data-action="edit-goals">Изменить</button>' +
        '</div>' +
        '<div class="goals-list">' + goalsHtml + '</div>' +
      '</section>' +

      '<section class="card">' +
        '<div class="section-heading">' +
          '<h2>' + sparkleSvg() + ' Общая статистика</h2>' +
        '</div>' +
        '<div class="stats-grid">' +
          '<div class="stat-tile"><div class="stat-tile-val">' + hoursText + ' ч</div><div class="stat-tile-lbl">Время практики</div></div>' +
          '<div class="stat-tile"><div class="stat-tile-val">' + mStats.closed + '/' + mStats.total + '</div><div class="stat-tile-lbl">Синий Мёрфи</div></div>' +
          '<div class="stat-tile"><div class="stat-tile-val">' + bStats.closed + '/' + bStats.total + '</div><div class="stat-tile-lbl">Business English</div></div>' +
          '<div class="stat-tile"><div class="stat-tile-val">' + state.vocab.length + ' · ' + masteredErrors + '</div><div class="stat-tile-lbl">Фраз · закрыто ошибок</div></div>' +
        '</div>' +
      '</section>' +

      '<section class="card">' +
        '<div class="section-heading">' +
          '<h2>' + sparkleSvg() + ' 6 глав пути</h2>' +
        '</div>' +
        '<div class="months-grid">' + monthsHtml + '</div>' +
      '</section>' +

      '<section class="card">' +
        '<div class="section-heading">' +
          '<h2>' + sparkleSvg() + ' Голосовой чекпоинт</h2>' +
          '<span class="pill pill-neutral">Раз в месяц</span>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;">' + voicesHtml + '</div>' +
      '</section>' +

      '<section class="card ' + (syncState.user ? 'card-soft-blue' : 'card-soft-pink') + '">' +
        '<div class="section-heading">' +
          '<h2>' + sparkleSvg() + ' Синхронизация устройств</h2>' +
          (syncState.user
            ? '<span class="pill pill-matcha">' + (syncState.status === 'syncing' ? 'Обновляю...' : (syncState.status === 'offline' ? 'Офлайн' : 'Включена ✓')) + '</span>'
            : '<span class="pill pill-neutral">Локально</span>') +
        '</div>' +
        (syncState.user
          ? (
            '<div class="sync-email">' + escapeHtml(syncState.user.email || 'Аккаунт подключён') + '</div>' +
            '<p class="next-unit-sub" style="margin:4px 0 12px;">Прогресс, словарь и ошибки сохраняются в облаке' + (syncState.lastSyncedAt ? ' · обновлено в ' + syncState.lastSyncedAt : '') + '</p>' +
            '<div class="next-unit-actions">' +
              '<button type="button" class="btn btn-sm btn-blue" data-action="sync-now">Обновить сейчас</button>' +
              '<button type="button" class="btn btn-sm btn-ghost" data-action="auth-logout">Выйти</button>' +
            '</div>'
          )
          : (
            '<p class="next-unit-sub" style="margin:0 0 12px;">Войди или создай аккаунт за 10 секунд, чтобы прогресс сам переносился между телефоном и ноутбуком.</p>' +
            '<button type="button" class="btn btn-sm btn-primary" data-action="open-auth">Войти или создать аккаунт</button>'
          )) +
      '</section>' +

      '<section class="card">' +
        '<div class="section-heading">' +
          '<h2>' + sparkleSvg() + ' Настройки и копия</h2>' +
        '</div>' +
        '<label class="field-label" for="start-date-input">Дата старта челленджа</label>' +
        '<input id="start-date-input" class="field-input" type="date" value="' + escapeHtml(state.startDate) + '" />' +
        '<label class="field-label" for="handle-input">Ник для карточки в сторис</label>' +
        '<input id="handle-input" class="field-input" type="text" value="' + escapeHtml(state.handle) + '" />' +
        '<div class="next-unit-actions" style="margin-top:12px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-sm btn-soft" data-action="export-backup">Сохранить копию</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-action="trigger-import">Восстановить</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" style="color:#A3424E;" data-action="reset-all">Сбросить</button>' +
        '</div>' +
        '<input id="import-file-input" type="file" accept="application/json" hidden />' +
      '</section>'
    );
  }

  function render() {
    var tab = state.ui.tab || 'today';
    var main = document.getElementById('app-main');
    if (!main) return;

    if (tab === 'today') main.innerHTML = renderToday();
    else if (tab === 'books') main.innerHTML = renderBooks();
    else if (tab === 'vocab') main.innerHTML = renderVocab();
    else if (tab === 'errors') main.innerHTML = renderErrors();
    else main.innerHTML = renderProgress();

    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.tab === tab);
    });
  }

  /* Modals */
  function openUnitModal(unitId) {
    var all = DATA.murphyUnits.concat(DATA.businessUnits);
    var unit = all.find(function (u) { return u.id === unitId; });
    if (!unit) return;
    var uState = getUnitState(unitId);

    var statuses = [
      ['todo', 'Не начат'],
      ['done', '✓ Пройден'],
      ['review', 'Повторить'],
      ['known', 'Уже знаю']
    ];

    openModal(
      '<span class="pill ' + (unit.book === 'murphy' ? 'pill-pink' : 'pill-blue') + '">' + (unit.book === 'murphy' ? 'Синий Мёрфи' : 'Business English') + ' · Unit ' + unit.num + '</span>' +
      '<h3 class="sheet-title" style="margin-top:8px;">' + escapeHtml(unit.title) + '</h3>' +
      '<div class="status-grid">' +
        statuses.map(function (s) {
          return '<button type="button" class="status-choice ' + (uState.status === s[0] ? 'is-selected' : '') + '" data-modal-status="' + s[0] + '" data-unit-id="' + unit.id + '">' + s[1] + '</button>';
        }).join('') +
      '</div>' +
      '<label class="field-label" for="unit-note-input">Заметка к юниту</label>' +
      '<textarea id="unit-note-input" class="field-textarea" placeholder="Свои примеры, сложные моменты или страницы...">' + escapeHtml(uState.note || '') + '</textarea>' +
      '<div class="next-unit-actions" style="margin-top:12px;">' +
        '<button type="button" class="btn btn-sm btn-soft" data-action="modal-add-vocab" data-unit-id="' + unit.id + '">+ В словарь</button>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-action="modal-add-error" data-unit-id="' + unit.id + '">+ В Error Log</button>' +
        '<button type="button" class="btn btn-sm btn-primary" style="margin-left:auto;" data-action="save-unit-note" data-unit-id="' + unit.id + '">Готово</button>' +
      '</div>'
    );
  }

  function openWeeklyTargetModal() {
    openModal(
      '<h3 class="sheet-title">Цель на неделю</h3>' +
      '<label class="field-label" for="wt-murphy">Юнитов Синего Мёрфи в неделю</label>' +
      '<input id="wt-murphy" class="field-input" type="number" min="1" max="20" value="' + state.weeklyTarget.murphy + '" />' +
      '<label class="field-label" for="wt-business">Юнитов Business English в неделю</label>' +
      '<input id="wt-business" class="field-input" type="number" min="1" max="15" value="' + state.weeklyTarget.business + '" />' +
      '<button type="button" class="btn btn-primary btn-block" style="margin-top:14px;" data-action="save-weekly">Сохранить</button>'
    );
  }

  function openGoalsModal() {
    openModal(
      '<h3 class="sheet-title">Мои 4 цели на 6 месяцев</h3>' +
      state.goals.map(function (g, i) {
        return '<label class="field-label">Цель 0' + (i + 1) + '</label><input class="field-input goal-edit-input" data-idx="' + i + '" value="' + escapeHtml(g) + '" />';
      }).join('') +
      '<button type="button" class="btn btn-primary btn-block" style="margin-top:14px;" data-action="save-goals">Сохранить</button>'
    );
  }

  function openVocabModal(existingId, unitRef) {
    var item = existingId ? state.vocab.find(function (v) { return v.id === existingId; }) : null;
    openModal(
      '<h3 class="sheet-title">' + (item ? 'Редактировать фразу' : 'Новая фраза в словарь') + '</h3>' +
      '<label class="field-label">Слово или выражение</label>' +
      '<input id="vf-word" class="field-input" placeholder="Например: catch up on" value="' + escapeHtml(item ? item.word : '') + '" />' +
      '<label class="field-label">Транскрипция (необязательно)</label>' +
      '<input id="vf-ipa" class="field-input" placeholder="/kætʃ ʌp ɒn/" value="' + escapeHtml(item ? item.ipa : '') + '" />' +
      '<label class="field-label">Понятный перевод</label>' +
      '<input id="vf-tr" class="field-input" placeholder="Наверстать упущенное" value="' + escapeHtml(item ? item.translation : '') + '" />' +
      '<label class="field-label">Пример в контексте</label>' +
      '<input id="vf-ex" class="field-input" placeholder="I need to catch up on emails." value="' + escapeHtml(item ? item.example : '') + '" />' +
      '<label class="field-label">Категория</label>' +
      '<select id="vf-cat" class="field-select">' +
        VOCAB_CATEGORIES.map(function (c) {
          var sel = item ? item.category === c : c === 'Бизнес';
          return '<option value="' + escapeHtml(c) + '"' + (sel ? ' selected' : '') + '>' + escapeHtml(c) + '</option>';
        }).join('') +
      '</select>' +
      '<button type="button" class="btn btn-primary btn-block" style="margin-top:14px;" data-action="save-vocab" data-id="' + escapeHtml(existingId || '') + '" data-unit-ref="' + escapeHtml(unitRef || (item && item.unitRef) || '') + '">Сохранить фразу</button>'
    );
  }

  function openErrorModal(unitRef) {
    openModal(
      '<h3 class="sheet-title">Записать в Error Log</h3>' +
      '<label class="field-label">Как ошиблась</label>' +
      '<input id="ef-wrong" class="field-input" placeholder="Например: It depends from..." />' +
      '<label class="field-label">Как правильно</label>' +
      '<input id="ef-right" class="field-input" placeholder="It depends on..." />' +
      '<label class="field-label">Короткая заметка (почему так)</label>' +
      '<textarea id="ef-note" class="field-textarea" placeholder="После depend всегда ставим on"></textarea>' +
      '<label class="field-label">Раздел</label>' +
      '<select id="ef-cat" class="field-select">' +
        ERROR_CATEGORIES.map(function (c) {
          return '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</option>';
        }).join('') +
      '</select>' +
      '<button type="button" class="btn btn-primary btn-block" style="margin-top:14px;" data-action="save-error" data-unit-ref="' + escapeHtml(unitRef || '') + '">Добавить в журнал</button>'
    );
  }

  function drawStoryCard() {
    var canvas = document.getElementById('story-canvas');
    var ctx = canvas.getContext('2d');
    var W = 1080;
    var H = 1920;

    ctx.fillStyle = '#F9FAF8';
    ctx.fillRect(0, 0, W, H);

    // Soft pastel blobs
    var g1 = ctx.createRadialGradient(180, 260, 40, 180, 260, 520);
    g1.addColorStop(0, 'rgba(167, 183, 238, 0.45)');
    g1.addColorStop(1, 'rgba(167, 183, 238, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    var g2 = ctx.createRadialGradient(900, 1480, 40, 900, 1480, 540);
    g2.addColorStop(0, 'rgba(139, 201, 190, 0.35)');
    g2.addColorStop(1, 'rgba(139, 201, 190, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Giant B1 watermark
    ctx.fillStyle = 'rgba(167, 183, 238, 0.24)';
    ctx.font = '800 320px Manrope, -apple-system, sans-serif';
    ctx.fillText('B1', 690, 470);

    var journey = getJourneyInfo();
    var mStats = getBookStats('murphy');
    var bStats = getBookStats('business');
    var hours = (getTotalMinutes() / 60).toFixed(1).replace('.0', '');

    // Top handle pill
    ctx.fillStyle = '#EEF1FC';
    roundRect(ctx, 90, 160, 320, 66, 33);
    ctx.fill();
    ctx.fillStyle = '#3A4D94';
    ctx.font = '700 30px Manrope, -apple-system, sans-serif';
    ctx.fillText(state.handle || '@culifox', 135, 203);

    // Two-tone heading
    ctx.font = '800 92px Manrope, -apple-system, sans-serif';
    ctx.fillStyle = '#6278C8';
    ctx.fillText('Lin', 90, 360);
    var linWidth = ctx.measureText('Lin').width;
    ctx.fillStyle = '#2F333C';
    ctx.fillText('go', 90 + linWidth, 360);
    ctx.fillText('от B1 к B2', 90, 462);

    ctx.fillStyle = '#6C7280';
    ctx.font = '600 36px Manrope, -apple-system, sans-serif';
    ctx.fillText('От B1 к B2 · Месяц ' + journey.monthNumber + ' · День ' + journey.dayNumber, 90, 540);

    // Main white card
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, 84, 630, 912, 860, 48);
    ctx.fill();
    ctx.strokeStyle = 'rgba(98, 120, 200, 0.25)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Stats inside card
    drawStatRow(ctx, 150, 745, 'Синий Мёрфи', mStats.closed + ' / ' + mStats.total, mStats.percent, '#A7B7EE', '#6278C8');
    drawStatRow(ctx, 150, 975, 'Business English', bStats.closed + ' / ' + bStats.total, bStats.percent, '#8BC9BE', '#49968A');

    ctx.fillStyle = '#F4F6FB';
    roundRect(ctx, 150, 1190, 370, 210, 32);
    ctx.fill();
    roundRect(ctx, 560, 1190, 370, 210, 32);
    ctx.fill();

    ctx.fillStyle = '#2F333C';
    ctx.font = '800 68px Manrope, -apple-system, sans-serif';
    ctx.fillText(hours + ' ч', 195, 1300);
    ctx.fillText(String(state.vocab.length), 605, 1300);

    ctx.fillStyle = '#6C7280';
    ctx.font = '600 30px Manrope, -apple-system, sans-serif';
    ctx.fillText('Время практики', 195, 1358);
    ctx.fillText('Живых фраз', 605, 1358);

    // Footer quote
    ctx.fillStyle = '#3A4D94';
    ctx.font = '700 34px Manrope, -apple-system, sans-serif';
    ctx.fillText('✦ Маленькие шаги каждый день', 90, 1630);

    return canvas.toDataURL('image/png');
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawStatRow(ctx, x, y, label, val, pct, c1, c2) {
    ctx.fillStyle = '#3A3537';
    ctx.font = '800 38px Manrope, -apple-system, sans-serif';
    ctx.fillText(label, x, y);
    ctx.fillStyle = c2;
    ctx.fillText(val + ' (' + pct + '%)', x + 460, y);

    ctx.fillStyle = '#EEF1F6';
    roundRect(ctx, x, y + 34, 780, 34, 17);
    ctx.fill();

    var fillW = Math.max(34, Math.round(780 * (pct / 100)));
    var grad = ctx.createLinearGradient(x, 0, x + fillW, 0);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    roundRect(ctx, x, y + 34, fillW, 34, 17);
    ctx.fill();
  }

  function openStoryModal() {
    var dataUrl = drawStoryCard();
    openModal(
      '<h3 class="sheet-title">Карточка для сторис</h3>' +
      '<div class="story-preview-wrap">' +
        '<img class="story-preview-img" src="' + dataUrl + '" alt="Превью карточки прогресса" />' +
        '<div class="next-unit-actions" style="width:100%;">' +
          '<button type="button" class="btn btn-primary" style="flex:1;" data-action="download-story">Сохранить PNG</button>' +
          '<button type="button" class="btn btn-soft" style="flex:1;" data-action="share-story">Поделиться</button>' +
        '</div>' +
      '</div>'
    );
  }

  function openAuthModal() {
    if (!sb) {
      openModal(
        '<h3 class="sheet-title">Синхронизация устройств</h3>' +
        '<p class="next-unit-sub">Облачная синхронизация работает при подключении к интернету. Попробуй обновить страницу, когда появится сеть.</p>'
      );
      return;
    }

    if (syncState.user) {
      openModal(
        '<span class="pill pill-matcha">Синхронизация включена ✓</span>' +
        '<h3 class="sheet-title" style="margin-top:8px;">Твой аккаунт</h3>' +
        '<div class="sync-email">' + escapeHtml(syncState.user.email || '') + '</div>' +
        '<p class="next-unit-sub" style="margin:6px 0 14px;">Открой это же приложение на телефоне и войди под этой почтой — весь прогресс, словарь и Error Log сразу подтянутся.</p>' +
        '<div class="next-unit-actions">' +
          '<button type="button" class="btn btn-blue" style="flex:1;" data-action="sync-now">Обновить сейчас</button>' +
          '<button type="button" class="btn btn-ghost" style="flex:1;" data-action="auth-logout">Выйти</button>' +
        '</div>'
      );
      return;
    }

    var mode = syncState.authMode || 'login';
    var noticeHtml = syncState.authNotice
      ? '<div class="auth-notice">' + escapeHtml(syncState.authNotice) + '</div>'
      : '';

    openModal(
      '<h3 class="sheet-title">Синхронизация устройств</h3>' +
      '<p class="next-unit-sub" style="margin:0 0 12px;">Чтобы прогресс по учебникам, словарь и Error Log не терялись и открывались с любого устройства.</p>' +
      '<div class="segmented" style="margin-bottom:10px;">' +
        '<button type="button" class="segmented-btn ' + (mode === 'login' ? 'is-active' : '') + '" data-action="set-auth-mode" data-mode="login">Вход</button>' +
        '<button type="button" class="segmented-btn ' + (mode === 'signup' ? 'is-active' : '') + '" data-action="set-auth-mode" data-mode="signup">Регистрация</button>' +
      '</div>' +
      '<label class="field-label" for="auth-email">Почта</label>' +
      '<input id="auth-email" class="field-input" type="email" autocomplete="email" placeholder="alina@example.com" />' +
      '<label class="field-label" for="auth-password">Пароль (от 6 символов)</label>' +
      '<input id="auth-password" class="field-input" type="password" autocomplete="' + (mode === 'signup' ? 'new-password' : 'current-password') + '" placeholder="••••••" />' +
      noticeHtml +
      '<button type="button" class="btn btn-primary btn-block" style="margin-top:14px;" data-action="auth-submit" ' + (syncState.busy ? 'disabled' : '') + '>' +
        (syncState.busy ? 'Подожди...' : (mode === 'signup' ? 'Создать аккаунт и синхронизировать' : 'Войти и синхронизировать')) +
      '</button>'
    );
  }

  /* Timer */
  function startTimer() {
    if (timerState.running) return;
    timerState.running = true;
    timerState.intervalId = setInterval(function () {
      timerState.remainingSec--;
      if (timerState.remainingSec <= 0) {
        clearInterval(timerState.intervalId);
        timerState.running = false;
        timerState.remainingSec = timerState.presetMins * 60;
        var log = getDayLog(todayStr());
        log.minutes = (log.minutes || 0) + timerState.presetMins;
        saveState();
        showToast('Готово! +' + timerState.presetMins + ' мин в копилку');
        render();
        return;
      }
      var el = document.getElementById('timer-display');
      if (el) el.textContent = formatTimer(timerState.remainingSec);
    }, 1000);
    render();
  }

  function pauseTimer() {
    clearInterval(timerState.intervalId);
    timerState.running = false;
    render();
  }

  /* Event Delegation */
  document.addEventListener('click', function (ev) {
    var modalRoot = document.getElementById('modal-root');
    if (ev.target === modalRoot) {
      closeModal();
      return;
    }

    var navBtn = ev.target.closest('.nav-btn');
    if (navBtn) {
      state.ui.tab = navBtn.dataset.tab;
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    var el = ev.target.closest('[data-action], [data-modal-status]');
    if (!el) return;

    if (el.dataset.modalStatus) {
      var uid = el.dataset.unitId;
      var noteEl = document.getElementById('unit-note-input');
      setUnitStatus(uid, el.dataset.modalStatus, noteEl ? noteEl.value : undefined);
      openUnitModal(uid);
      render();
      return;
    }

    var action = el.dataset.action;
    if (action === 'go-tab') {
      state.ui.tab = el.dataset.tab;
      saveState();
      render();
    } else if (action === 'go-flashcards') {
      state.ui.tab = 'vocab';
      state.ui.vocabView = 'cards';
      state.ui.vocabFilter = 'На повторение';
      saveState();
      render();
    } else if (action === 'set-track') {
      state.ui.checklistTrack = el.dataset.track;
      saveState();
      render();
    } else if (action === 'toggle-check') {
      var log = getDayLog(todayStr());
      var map = state.ui.checklistTrack === 'business' ? log.businessChecks : log.murphyChecks;
      var cid = el.dataset.checkId;
      map[cid] = !map[cid];
      saveState();
      render();
    } else if (action === 'quick-done') {
      setUnitStatus(el.dataset.unitId, 'done');
      showToast('Юнит отмечен как пройденный ♡');
      render();
    } else if (action === 'open-unit') {
      openUnitModal(el.dataset.unitId);
    } else if (action === 'save-unit-note') {
      var noteInput = document.getElementById('unit-note-input');
      var cur = getUnitState(el.dataset.unitId);
      setUnitStatus(el.dataset.unitId, cur.status, noteInput ? noteInput.value : '');
      closeModal();
      render();
    } else if (action === 'modal-add-vocab') {
      openVocabModal('', el.dataset.unitId);
    } else if (action === 'modal-add-error') {
      openErrorModal(el.dataset.unitId);
    } else if (action === 'edit-weekly') {
      openWeeklyTargetModal();
    } else if (action === 'save-weekly') {
      var wm = Math.max(1, Number(document.getElementById('wt-murphy').value) || 5);
      var wb = Math.max(1, Number(document.getElementById('wt-business').value) || 3);
      state.weeklyTarget = { murphy: wm, business: wb };
      saveState();
      closeModal();
      render();
    } else if (action === 'timer-preset') {
      pauseTimer();
      timerState.presetMins = Number(el.dataset.mins) || 20;
      timerState.remainingSec = timerState.presetMins * 60;
      render();
    } else if (action === 'timer-toggle') {
      if (timerState.running) pauseTimer();
      else startTimer();
    } else if (action === 'timer-reset') {
      pauseTimer();
      timerState.remainingSec = timerState.presetMins * 60;
      render();
    } else if (action === 'log-15') {
      var dLog = getDayLog(todayStr());
      dLog.minutes = (dLog.minutes || 0) + 15;
      saveState();
      showToast('+15 минут к практике сегодня');
      render();
    } else if (action === 'set-book') {
      state.ui.booksTab = el.dataset.book;
      saveState();
      render();
    } else if (action === 'set-books-filter') {
      state.ui.booksFilter = el.dataset.filter;
      saveState();
      render();
    } else if (action === 'toggle-section') {
      var sid = el.dataset.sectionId;
      state.ui.openSections[sid] = !state.ui.openSections[sid];
      saveState();
      render();
    } else if (action === 'set-vocab-view') {
      state.ui.vocabView = el.dataset.view;
      flashcardState.flipped = false;
      saveState();
      render();
    } else if (action === 'set-vocab-filter') {
      state.ui.vocabFilter = el.dataset.filter;
      flashcardState.index = 0;
      flashcardState.flipped = false;
      saveState();
      render();
    } else if (action === 'open-add-vocab') {
      openVocabModal('', '');
    } else if (action === 'edit-vocab') {
      openVocabModal(el.dataset.id, '');
    } else if (action === 'save-vocab') {
      var word = document.getElementById('vf-word').value.trim();
      var tr = document.getElementById('vf-tr').value.trim();
      if (!word || !tr) {
        showToast('Заполни слово и перевод');
        return;
      }
      var ipa = document.getElementById('vf-ipa').value.trim();
      var ex = document.getElementById('vf-ex').value.trim();
      var cat = document.getElementById('vf-cat').value;
      var existId = el.dataset.id;
      if (existId) {
        var idx = state.vocab.findIndex(function (v) { return v.id === existId; });
        if (idx !== -1) {
          Object.assign(state.vocab[idx], { word: word, ipa: ipa, translation: tr, example: ex, category: cat });
        }
      } else {
        state.vocab.unshift({
          id: 'v-' + Date.now(),
          word: word,
          ipa: ipa,
          translation: tr,
          example: ex,
          category: cat,
          unitRef: el.dataset.unitRef || '',
          dueAt: todayStr(),
          reps: 0
        });
      }
      saveState();
      closeModal();
      showToast('Фраза сохранена');
      render();
    } else if (action === 'del-vocab') {
      state.vocab = state.vocab.filter(function (v) { return v.id !== el.dataset.id; });
      saveState();
      render();
    } else if (action === 'flip-card') {
      flashcardState.flipped = !flashcardState.flipped;
      el.classList.toggle('is-flipped', flashcardState.flipped);
    } else if (action === 'card-rate') {
      var cardObj = state.vocab.find(function (v) { return v.id === el.dataset.id; });
      if (cardObj) {
        if (el.dataset.know === '1') {
          cardObj.reps = (cardObj.reps || 0) + 1;
          var interval = cardObj.reps === 1 ? 3 : (cardObj.reps === 2 ? 7 : 14);
          cardObj.dueAt = addDays(todayStr(), interval);
        } else {
          cardObj.dueAt = todayStr();
        }
        saveState();
      }
      flashcardState.flipped = false;
      flashcardState.index++;
      render();
    } else if (action === 'set-error-filter') {
      state.ui.errorFilter = el.dataset.filter;
      saveState();
      render();
    } else if (action === 'open-add-error') {
      openErrorModal('');
    } else if (action === 'save-error') {
      var wrong = document.getElementById('ef-wrong').value.trim();
      var right = document.getElementById('ef-right').value.trim();
      if (!wrong || !right) {
        showToast('Напиши оба варианта');
        return;
      }
      state.errors.unshift({
        id: 'e-' + Date.now(),
        wrong: wrong,
        right: right,
        note: document.getElementById('ef-note').value.trim(),
        category: document.getElementById('ef-cat').value,
        unitRef: el.dataset.unitRef || '',
        stage: 0,
        dueAt: addDays(todayStr(), 1),
        mastered: false
      });
      saveState();
      closeModal();
      showToast('Записано в Error Log');
      render();
    } else if (action === 'review-error') {
      var err = state.errors.find(function (x) { return x.id === el.dataset.id; });
      if (err) {
        err.stage = (err.stage || 0) + 1;
        if (err.stage >= 3) {
          err.mastered = true;
          showToast('Ошибка закреплена! ♡');
        } else {
          var nextDays = err.stage === 1 ? 3 : 7;
          err.dueAt = addDays(todayStr(), nextDays);
          showToast('Напомню через ' + nextDays + ' дн.');
        }
        saveState();
        render();
      }
    } else if (action === 'unmaster-error') {
      var errBack = state.errors.find(function (x) { return x.id === el.dataset.id; });
      if (errBack) {
        errBack.mastered = false;
        errBack.stage = 0;
        errBack.dueAt = todayStr();
        saveState();
        render();
      }
    } else if (action === 'del-error') {
      state.errors = state.errors.filter(function (x) { return x.id !== el.dataset.id; });
      saveState();
      render();
    } else if (action === 'edit-goals') {
      openGoalsModal();
    } else if (action === 'save-goals') {
      var inputs = document.querySelectorAll('.goal-edit-input');
      inputs.forEach(function (inp) {
        var idx = Number(inp.dataset.idx);
        if (inp.value.trim()) state.goals[idx] = inp.value.trim();
      });
      saveState();
      closeModal();
      render();
    } else if (action === 'voice-start') {
      startVoiceRecording(Number(el.dataset.month));
    } else if (action === 'voice-stop') {
      stopVoiceRecording();
    } else if (action === 'voice-del') {
      deleteVoiceBlob(Number(el.dataset.month)).then(render);
    } else if (action === 'open-story') {
      openStoryModal();
    } else if (action === 'open-auth') {
      syncState.authNotice = '';
      openAuthModal();
    } else if (action === 'set-auth-mode') {
      syncState.authMode = el.dataset.mode;
      syncState.authNotice = '';
      openAuthModal();
    } else if (action === 'auth-submit') {
      var emailEl = document.getElementById('auth-email');
      var passEl = document.getElementById('auth-password');
      var email = emailEl ? emailEl.value.trim() : '';
      var password = passEl ? passEl.value : '';
      if (!email || !password || password.length < 6) {
        syncState.authNotice = 'Введи почту и пароль не короче 6 символов.';
        openAuthModal();
        return;
      }
      syncState.busy = true;
      syncState.authNotice = '';
      openAuthModal();
      var req = (syncState.authMode === 'signup')
        ? sb.auth.signUp({ email: email, password: password })
        : sb.auth.signInWithPassword({ email: email, password: password });
      req.then(function (res) {
        syncState.busy = false;
        if (res.error) {
          syncState.authNotice = translateAuthError(res.error);
          openAuthModal();
          return;
        }
        if (syncState.authMode === 'signup' && res.data && res.data.user && !res.data.session) {
          syncState.authNotice = 'Почти готово! Перейди по ссылке из письма на твоей почте, чтобы завершить вход.';
          openAuthModal();
          return;
        }
        syncState.user = res.data.user || (res.data.session && res.data.session.user) || null;
        closeModal();
        showToast(syncState.authMode === 'signup' ? 'Аккаунт создан и синхронизирован ♡' : 'Синхронизация включена ♡');
        syncOnLoginOrResume();
      }).catch(function (err) {
        syncState.busy = false;
        syncState.authNotice = translateAuthError(err);
        openAuthModal();
      });
    } else if (action === 'sync-now') {
      syncOnLoginOrResume().then(function () {
        showToast('Прогресс обновлён ♡');
        if (!document.getElementById('modal-root').hidden) openAuthModal();
      });
    } else if (action === 'auth-logout') {
      if (sb) {
        sb.auth.signOut().then(function () {
          syncState.user = null;
          syncState.status = 'idle';
          closeModal();
          render();
          showToast('Ты вышла из аккаунта');
        });
      }
    } else if (action === 'download-story') {
      var url = drawStoryCard();
      var a = document.createElement('a');
      a.href = url;
      a.download = 'lingo-progress.png';
      a.click();
    } else if (action === 'share-story') {
      var canvas = document.getElementById('story-canvas');
      drawStoryCard();
      if (navigator.share && canvas.toBlob) {
        canvas.toBlob(function (blob) {
          var file = new File([blob], 'lingo-progress.png', { type: 'image/png' });
          navigator.share({ files: [file], title: 'Lingo · От B1 к B2' }).catch(function () {});
        });
      } else {
        showToast('Нажми «Сохранить PNG» и выложи картинку');
      }
    } else if (action === 'export-backup') {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      var burl = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = burl;
      link.download = 'lingo-backup-' + todayStr() + '.json';
      link.click();
      URL.revokeObjectURL(burl);
      showToast('Копия скачана');
    } else if (action === 'trigger-import') {
      document.getElementById('import-file-input').click();
    } else if (action === 'reset-all') {
      if (confirm('Точно сбросить весь прогресс? Лучше сначала скачать копию.')) {
        localStorage.removeItem(STORAGE_KEY);
        state = createDefaultState();
        saveState();
        render();
        showToast('Прогресс сброшен');
      }
    }
  });

  document.addEventListener('input', function (ev) {
    if (ev.target.id === 'books-search-input') {
      state.ui.booksSearch = ev.target.value;
      var pos = ev.target.selectionStart;
      render();
      var restored = document.getElementById('books-search-input');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(pos, pos);
      }
    } else if (ev.target.dataset && ev.target.dataset.voiceNoteMonth) {
      state.voiceNotes[ev.target.dataset.voiceNoteMonth] = ev.target.value;
      saveState();
    } else if (ev.target.id === 'handle-input') {
      state.handle = ev.target.value;
      saveState();
    }
  });

  document.addEventListener('change', function (ev) {
    if (ev.target.id === 'start-date-input' && ev.target.value) {
      state.startDate = ev.target.value;
      saveState();
      render();
    } else if (ev.target.id === 'import-file-input' && ev.target.files[0]) {
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var imported = JSON.parse(reader.result);
          if (!imported || typeof imported !== 'object') throw new Error('Invalid');
          localStorage.setItem(STORAGE_KEY, JSON.stringify(imported));
          state = loadState();
          render();
          showToast('Прогресс восстановлен!');
        } catch (e) {
          showToast('Не удалось прочитать файл копии');
        }
      };
      reader.readAsText(ev.target.files[0]);
    }
  });

  function startVoiceRecording(month) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Запись голоса работает после публикации по HTTPS');
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var recorder = new MediaRecorder(stream);
      voiceState.recordingMonth = month;
      voiceState.mediaRecorder = recorder;
      voiceState.chunks = [];
      recorder.ondataavailable = function (e) {
        if (e.data.size > 0) voiceState.chunks.push(e.data);
      };
      recorder.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        var blob = new Blob(voiceState.chunks, { type: recorder.mimeType || 'audio/mp4' });
        var recMonth = voiceState.recordingMonth;
        voiceState.recordingMonth = null;
        saveVoiceBlob(recMonth, blob).then(function () {
          if (voiceState.urls[recMonth]) URL.revokeObjectURL(voiceState.urls[recMonth]);
          voiceState.urls[recMonth] = URL.createObjectURL(blob);
          showToast('Голосовой чекпоинт сохранён');
          render();
        });
      };
      recorder.start();
      render();
    }).catch(function () {
      showToast('Нет доступа к микрофону — можно писать заметку текстом');
    });
  }

  function stopVoiceRecording() {
    if (voiceState.mediaRecorder && voiceState.mediaRecorder.state !== 'inactive') {
      voiceState.mediaRecorder.stop();
    }
  }

  if (sb) {
    sb.auth.getSession().then(function (res) {
      var session = res && res.data && res.data.session;
      if (session && session.user) {
        syncState.user = session.user;
        syncOnLoginOrResume();
      }
    }).catch(function () {});

    sb.auth.onAuthStateChange(function (event, session) {
      var nextUser = (session && session.user) ? session.user : null;
      var changed = (syncState.user && syncState.user.id) !== (nextUser && nextUser.id);
      syncState.user = nextUser;
      if (event === 'SIGNED_IN' && changed) {
        syncOnLoginOrResume();
      } else if (event === 'SIGNED_OUT') {
        syncState.status = 'idle';
        render();
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && syncState.user) {
        syncOnLoginOrResume();
      }
    });

    window.addEventListener('online', function () {
      if (syncState.user) {
        syncOnLoginOrResume();
      }
    });
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  loadAllVoiceBlobs().then(render);
  render();
})();
