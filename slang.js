(function () {
  window.B1_DATA = window.B1_DATA || {};

  // Подборки открываются по понедельникам, начиная с этой даты (первая неделя видна сразу)
  window.B1_DATA.contentStart = '2026-11-30';

  // Фразы: по неделям. Чтобы добавить неделю, допиши ещё один блок [ ... ] в конец списка
  window.B1_DATA.slangWeeks = [
    [
      { id: 's1', phrase: 'No cap', ru: 'Без шуток, честно', ex: 'That was the best pizza ever, no cap.', note: 'Разговорное, у молодёжи' },
      { id: 's2', phrase: 'I\'m down', ru: 'Я за, согласна', ex: 'Wanna get tacos? — I\'m down.', note: 'Можно и «I\'m down for it»' },
      { id: 's3', phrase: 'Hang out', ru: 'Тусоваться, проводить время', ex: 'Do you wanna hang out this weekend?', note: 'Универсально, подходит для друзей' },
      { id: 's4', phrase: 'Pass out', ru: 'Вырубиться от усталости', ex: 'I got home and passed out on the couch.', note: '' },
      { id: 's5', phrase: 'Totally', ru: 'Абсолютно, ещё как', ex: 'Are you coming? — Totally!', note: 'Усиливает согласие' }
    ],
    [
      { id: 's6', phrase: 'Circle back', ru: 'Вернуться к вопросу позже', ex: 'Let\'s circle back on this next week.', note: 'Офисный сленг' },
      { id: 's7', phrase: 'Touch base', ru: 'Быстро созвониться или списаться', ex: 'Let\'s touch base tomorrow.', note: '' },
      { id: 's8', phrase: 'On the same page', ru: 'Понимать друг друга одинаково', ex: 'I think we\'re on the same page.', note: '' },
      { id: 's9', phrase: 'Heads up', ru: 'Предупреждение, «на заметку»', ex: 'Just a heads up: the meeting is moved.', note: 'Сообщение заранее' },
      { id: 's10', phrase: 'Burned out', ru: 'Выгореть', ex: 'I\'m totally burned out this month.', note: '' }
    ],
    [
      { id: 's11', phrase: 'Ghost someone', ru: 'Пропасть и не отвечать', ex: 'He ghosted me after our first date.', note: 'Про людей и переписки' },
      { id: 's12', phrase: 'Slide into DMs', ru: 'Написать в личку', ex: 'He slid into my DMs yesterday.', note: '' },
      { id: 's13', phrase: 'Spill the tea', ru: 'Рассказать сплетню', ex: 'Okay, spill the tea. What happened?', note: '' },
      { id: 's14', phrase: 'Binge-watch', ru: 'Смотреть много серий подряд', ex: 'I binge-watched the whole season last night.', note: '' },
      { id: 's15', phrase: 'Go viral', ru: 'Стать вирусным, разлететься', ex: 'Her video went viral overnight.', note: '' }
    ],
    [
      { id: 's16', phrase: 'Stoked', ru: 'В восторге', ex: 'I\'m so stoked for the trip!', note: '' },
      { id: 's17', phrase: 'Bummed', ru: 'Расстроена, обидно', ex: 'I\'m bummed that we missed the show.', note: '' },
      { id: 's18', phrase: 'It\'s a vibe', ru: 'Классная атмосфера', ex: 'This café is such a vibe.', note: '' },
      { id: 's19', phrase: 'Low-key', ru: 'Немного, слегка, втихую', ex: 'I low-key love this song.', note: 'Смягчает мысль' },
      { id: 's20', phrase: 'So cringe', ru: 'Неловко, стыдно смотреть', ex: 'Don\'t watch it, it\'s so cringe.', note: '' }
    ],
    [
      { id: 's21', phrase: 'Bet', ru: 'Договорились, окей', ex: 'Meet at 7? — Bet.', note: 'Короткое «да»' },
      { id: 's22', phrase: 'Say less', ru: 'Понятно, больше не объясняй', ex: 'Free dessert? Say less.', note: '' },
      { id: 's23', phrase: 'Salty', ru: 'Обиженный, злой по мелочи', ex: 'He\'s still salty about the game.', note: '' },
      { id: 's24', phrase: 'Flex', ru: 'Хвастаться', ex: 'Not to flex, but I got the job.', note: 'Часто в форме «not to flex, but…»' },
      { id: 's25', phrase: 'Hit me up', ru: 'Напиши или позвони мне', ex: 'Hit me up when you\'re free.', note: '' }
    ],
    [
      { id: 's26', phrase: 'Highkey', ru: 'Очень, и не скрываю', ex: 'I highkey need a vacation.', note: 'Противоположность low-key' },
      { id: 's27', phrase: 'Slay', ru: 'Блестяще справиться', ex: 'You slayed that presentation.', note: '' },
      { id: 's28', phrase: 'Mood', ru: 'Это про меня, я так же', ex: 'Monday again. — Mood.', note: '' },
      { id: 's29', phrase: 'Sus', ru: 'Подозрительный', ex: 'That message looks kinda sus.', note: 'От suspicious' },
      { id: 's30', phrase: 'Rizz', ru: 'Умение очаровывать, флиртовать', ex: 'He\'s got serious rizz.', note: '' }
    ],
    [
      { id: 's31', phrase: 'Kinda', ru: 'Вроде, немного', ex: 'I\'m kinda tired today.', note: 'От kind of' },
      { id: 's32', phrase: 'Gotta', ru: 'Надо, должна', ex: 'I gotta go. See you!', note: 'От got to' },
      { id: 's33', phrase: 'Y\'all', ru: 'Вы все (США)', ex: 'Thank you, y\'all!', note: 'От you all' },
      { id: 's34', phrase: 'Dude', ru: 'Чувак (о ком угодно)', ex: 'Dude, you\'re not gonna believe this.', note: 'Можно и девушке' },
      { id: 's35', phrase: 'My bad', ru: 'Моя вина, прости', ex: 'Oh, my bad, I didn\'t see you.', note: 'Лёгкое извинение' }
    ],
    [
      { id: 's36', phrase: 'Hit the road', ru: 'Отправляться в путь', ex: 'We should hit the road before dark.', note: '' },
      { id: 's37', phrase: 'Crash at someone\'s place', ru: 'Переночевать у кого-то', ex: 'Can I crash at your place tonight?', note: '' },
      { id: 's38', phrase: 'Chill', ru: 'Расслабиться, не напрягаться', ex: 'Just chill, it\'s fine.', note: '' },
      { id: 's39', phrase: 'Grab a bite', ru: 'Перекусить', ex: 'Let\'s grab a bite after work.', note: '' },
      { id: 's40', phrase: 'Run late', ru: 'Опаздывать', ex: 'Sorry, I\'m running late.', note: '' }
    ]
  ];

  // Реакции с котами: по неделям. cat — имя файла из папки dogs/
  window.B1_DATA.reactWeeks = [
    [
      { id: 'r1', en: 'Yikes.', ru: 'Ой-ой, ну и ну', cat: 'dog-yikes', tone: 'lilac' },
      { id: 'r2', en: 'Welp, that\'s it.', ru: 'Ну всё, приехали', cat: 'dog-welp', tone: 'lime' },
      { id: 'r3', en: 'So, yeah...', ru: 'Итак... (неловкая пауза)', cat: 'dog-so-yeah', tone: 'sky' }
    ],
    [
      { id: 'r13', en: 'Are you for real?', ru: 'Да ну, серьёзно?', cat: 'dog-no-way', tone: 'sky' },
      { id: 'r14', en: 'Cozy mode: on.', ru: 'Режим уюта включён', cat: 'dog-winter', tone: 'lime' },
      { id: 'r4', en: 'Cool. Cool-cool-cool.', ru: 'Круто (иронично)', cat: 'dog-cool', tone: 'pink' },
      { id: 'r5', en: 'Ain\'t no way.', ru: 'Да быть не может', cat: 'dog-no-way', tone: 'lilac' },
      { id: 'r6', en: 'Well, actually...', ru: 'Ну вообще-то...', cat: 'dog-nerd', tone: 'lime' }
    ],
    [
      { id: 'r7', en: 'Are you kidding me?', ru: 'Ты издеваешься?', cat: 'dog-no-way', tone: 'sky' },
      { id: 'r8', en: 'Oh, great.', ru: 'Ну прекрасно (сарказм)', cat: 'dog-cool', tone: 'lilac' },
      { id: 'r9', en: 'My bad.', ru: 'Моя вина, прости', cat: 'dog-yikes', tone: 'pink' }
    ],
    [
      { id: 'r10', en: 'Fair enough.', ru: 'Справедливо, ладно', cat: 'dog-so-yeah', tone: 'lime' },
      { id: 'r11', en: 'Not gonna lie...', ru: 'Честно говоря...', cat: 'dog-nerd', tone: 'sky' },
      { id: 'r12', en: 'Oh well.', ru: 'Ну что поделаешь', cat: 'dog-welp', tone: 'pink' }
    ]
  ];
})();
