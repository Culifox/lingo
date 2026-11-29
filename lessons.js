(function () {
  window.B1_DATA = window.B1_DATA || {};

  // Формат упражнения:
  // { t:'choice', q:'Предложение с ___', o:['вариант1','вариант2',...], a:0, w:'Почему так' }
  // { t:'fill',   q:'Предложение с ___ (глагол)', a:['ответ1','ответ2'], w:'Почему так' }
  window.B1_DATA.lessons = {
    1: {
      rule: [
        { h: 'Когда нужен', p: 'Present Continuous — то, что происходит прямо сейчас или в это время вокруг сейчас (на этой неделе, в этом месяце).' },
        { h: 'Как строится', p: 'am / is / are + глагол с -ing. Вопрос: Are you working? Отрицание: I\'m not working.' },
        { h: 'Не путай', p: 'Для временных ситуаций: I\'m living with friends (пока что). Для изменений: Prices are rising.' }
      ],
      ex: ['Please be quiet. I\'m working.', 'Maria is studying for her exam this week.', 'What are you doing?'],
      ex2: [
        { t: 'choice', q: 'Look! It ___ outside.', o: ['rains', 'is raining', 'rain'], a: 1, w: 'Прямо сейчас — am/is/are + -ing.' },
        { t: 'fill', q: 'They ___ (watch) a film at the moment.', a: ['are watching'], w: 'They → are + watching.' },
        { t: 'choice', q: 'Why ___ you ___ that shirt today?', o: ['do / wear', 'are / wearing', 'is / wearing'], a: 1, w: 'Вопрос: Are you wearing…?' },
        { t: 'fill', q: 'I ___ (not / listen) to you.', a: ['am not listening', 'm not listening', '\'m not listening'], w: 'Отрицание: am not + -ing.' },
        { t: 'choice', q: 'Is your English getting better? — Yes, it ___ better every month.', o: ['gets', 'is getting', 'get'], a: 1, w: 'Изменение, которое идёт сейчас.' }
      ]
    },
    2: {
      rule: [
        { h: 'Когда нужен', p: 'Present Simple — привычки, факты, расписания: что происходит всегда или регулярно.' },
        { h: 'Как строится', p: 'I/you/we/they work, he/she/it works (с -s). Вопрос и отрицание — через do/does: Does she work? She doesn\'t work.' },
        { h: 'Слова-подсказки', p: 'always, usually, often, sometimes, never, every day.' }
      ],
      ex: ['I get up at 7 every day.', 'Water boils at 100 degrees.', 'He doesn\'t like coffee.'],
      ex2: [
        { t: 'choice', q: 'My sister ___ in a bank.', o: ['work', 'works', 'is working'], a: 1, w: 'she/he/it → глагол + s.' },
        { t: 'fill', q: 'What time ___ the shop ___? (open)', a: ['does open', 'does the shop open'], w: 'Вопрос в Present Simple — через does. Ответ: does / open.' },
        { t: 'choice', q: 'He ___ like spicy food.', o: ['don\'t', 'doesn\'t', 'isn\'t'], a: 1, w: 'he + doesn\'t + глагол без -s.' },
        { t: 'fill', q: 'I never ___ (eat) breakfast.', a: ['eat'], w: 'I → глагол без изменений.' },
        { t: 'choice', q: 'How often ___ you go to the gym?', o: ['do', 'does', 'are'], a: 0, w: 'you → do.' }
      ]
    },
    3: {
      rule: [
        { h: 'Главное различие', p: 'Present Simple — как обычно, в целом. Present Continuous — именно сейчас, временно.' },
        { h: 'Пример', p: 'He works in a bank (его работа). He is working from home today (сегодня так).' },
        { h: 'Глаголы-исключения', p: 'Некоторые глаголы почти не употребляются с -ing: know, like, love, want, need, understand, believe. Говорим: I know, а не I am knowing.' }
      ],
      ex: ['She usually drinks tea, but today she\'s drinking coffee.', 'I don\'t understand this word.', 'Do you want some water?'],
      ex2: [
        { t: 'choice', q: 'Jack ___ TV a lot, but he isn\'t watching it now.', o: ['watches', 'is watching', 'watch'], a: 0, w: 'a lot — привычка → Present Simple.' },
        { t: 'choice', q: 'I ___ what you mean.', o: ['am understanding', 'understand', 'understanding'], a: 1, w: 'understand не употребляется с -ing.' },
        { t: 'fill', q: 'Where ___ you ___ at the moment? (live)', a: ['are living', 'are you living'], w: 'Временная ситуация сейчас — Present Continuous.' },
        { t: 'choice', q: 'I ___ a new phone. This one is too old.', o: ['am wanting', 'want', 'wants'], a: 1, w: 'want — глагол-исключение.' },
        { t: 'fill', q: 'She usually ___ (walk) to work, but today she ___ (take) the bus.', a: ['walks, is taking', 'walks, \'s taking', 'walks is taking'], w: 'Обычно — Simple, сегодня — Continuous.' }
      ]
    },
    4: {
      rule: [
        { h: 'Что добавляется', p: 'Продолжаем сравнение Simple и Continuous. Некоторые глаголы меняют значение в зависимости от времени.' },
        { h: 'Примеры', p: 'I think he\'s nice (мнение) — I\'m thinking about my holiday (процесс). You\'re being silly (ведёшь себя так сейчас) — You\'re silly (ты вообще такая).' },
        { h: 'Запомни', p: 'see, hear, smell, taste, feel часто идут с can: I can see a bird.' }
      ],
      ex: ['I\'m thinking about changing my job.', 'This soup tastes great.', 'Can you hear that noise?'],
      ex2: [
        { t: 'choice', q: 'I ___ it\'s a good idea.', o: ['am thinking', 'think', 'thinks'], a: 1, w: 'Мнение — Simple.' },
        { t: 'choice', q: 'I ___ about my next trip right now.', o: ['think', 'am thinking', 'thinks'], a: 1, w: 'Процесс прямо сейчас — Continuous.' },
        { t: 'fill', q: 'This pizza ___ (taste) amazing.', a: ['tastes'], w: 'Состояние → Simple.' },
        { t: 'choice', q: 'Can you ___ the music from there?', o: ['hearing', 'hear', 'to hear'], a: 1, w: 'can + глагол без to.' },
        { t: 'fill', q: 'Why ___ you ___ at me like that? (look)', a: ['are looking', 'are you looking'], w: 'Действие прямо сейчас.' }
      ]
    },
    5: {
      rule: [
        { h: 'Когда нужен', p: 'Past Simple — законченное действие в прошлом: yesterday, last week, in 2019, two days ago.' },
        { h: 'Как строится', p: 'Правильные глаголы + -ed: worked, played. Неправильные учим: go → went, see → saw, buy → bought.' },
        { h: 'Вопрос и отрицание', p: 'Через did + глагол в начальной форме: Did you go? I didn\'t go. Здесь went уже не нужен.' }
      ],
      ex: ['I visited my grandma last Sunday.', 'Did you see that film?', 'We didn\'t buy anything.'],
      ex2: [
        { t: 'choice', q: 'We ___ a great film yesterday.', o: ['see', 'saw', 'seen'], a: 1, w: 'see → saw.' },
        { t: 'fill', q: 'I ___ (not / go) out last night.', a: ['didn\'t go', 'did not go'], w: 'didn\'t + начальная форма.' },
        { t: 'choice', q: '___ you call her yesterday?', o: ['Do', 'Did', 'Were'], a: 1, w: 'Вопрос в прошлом — Did.' },
        { t: 'fill', q: 'She ___ (buy) a new bag two days ago.', a: ['bought'], w: 'buy → bought.' },
        { t: 'choice', q: 'Did he ___ the door?', o: ['locked', 'lock', 'locks'], a: 1, w: 'После did глагол в начальной форме.' }
      ]
    },
    6: {
      rule: [
        { h: 'Когда нужен', p: 'Past Continuous — действие шло в какой-то момент прошлого: At 8 o\'clock I was cooking.' },
        { h: 'Как строится', p: 'was / were + глагол с -ing.' },
        { h: 'Вместе с Past Simple', p: 'Длинное действие — Continuous, короткое событие, которое его прервало — Simple: I was walking home when it started to rain.' }
      ],
      ex: ['What were you doing at 9 last night?', 'I was walking when I saw him.', 'It was raining when we left.'],
      ex2: [
        { t: 'choice', q: 'I ___ TV when she called.', o: ['watched', 'was watching', 'am watching'], a: 1, w: 'Длинное действие в прошлом.' },
        { t: 'fill', q: 'They ___ (play) football when it started to rain.', a: ['were playing'], w: 'They → were + -ing.' },
        { t: 'choice', q: 'What ___ you doing at 10 last night?', o: ['was', 'were', 'did'], a: 1, w: 'you → were.' },
        { t: 'fill', q: 'While I ___ (cook), the phone rang.', a: ['was cooking'], w: 'Процесс, который прервали.' },
        { t: 'choice', q: 'He ___ when he fell.', o: ['was running', 'runs', 'ran'], a: 0, w: 'Бежал (процесс), и вдруг упал (событие).' }
      ]
    },
    7: {
      rule: [
        { h: 'Когда нужен', p: 'Present Perfect связывает прошлое с настоящим: что-то произошло, и это важно сейчас. Время не называем.' },
        { h: 'Как строится', p: 'have / has + третья форма глагола (V3): I have lost my keys. She has finished.' },
        { h: 'Слова-подсказки', p: 'just, already, yet, ever, never, recently. Нельзя со словами yesterday, last week, in 2019 — там нужен Past Simple.' }
      ],
      ex: ['I\'ve lost my passport. (Теперь его нет.)', 'Have you ever been to Paris?', 'She hasn\'t called yet.'],
      ex2: [
        { t: 'choice', q: 'I ___ my keys. I can\'t get in!', o: ['lost', 'have lost', 'was losing'], a: 1, w: 'Результат важен сейчас.' },
        { t: 'fill', q: 'She ___ (just / finish) her homework.', a: ['has just finished', 's just finished', '\'s just finished'], w: 'just ставим между have/has и V3.' },
        { t: 'choice', q: '___ you ever ___ sushi?', o: ['Did / eat', 'Have / eaten', 'Do / eat'], a: 1, w: 'ever → Present Perfect.' },
        { t: 'choice', q: 'I haven\'t seen him ___.', o: ['yesterday', 'yet', 'last week'], a: 1, w: 'yet подходит, остальные — Past Simple.' },
        { t: 'fill', q: 'We ___ (never / be) to Italy.', a: ['have never been', 've never been', '\'ve never been'], w: 'be → been.' }
      ]
    },
    8: {
      rule: [
        { h: 'Когда нужен', p: 'Present Perfect, когда говорим о периоде, который ещё не закончился: today, this week, this year, so far, ever.' },
        { h: 'gone и been', p: 'He has gone to Spain — он там сейчас. He has been to Spain — он ездил и вернулся.' },
        { h: 'Сравни', p: 'I\'ve seen three films this week (неделя ещё идёт). I saw three films last week (неделя прошла).' }
      ],
      ex: ['I\'ve drunk three coffees today.', 'It\'s the first time I\'ve flown.', 'They\'ve gone to the cinema.'],
      ex2: [
        { t: 'choice', q: 'I ___ three emails this morning. (it\'s still morning)', o: ['wrote', 'have written', 'was writing'], a: 1, w: 'Период не закончился.' },
        { t: 'choice', q: 'Where\'s Tom? — He ___ to the shop. He\'ll be back soon.', o: ['has been', 'has gone', 'went'], a: 1, w: 'gone = ушёл и ещё не вернулся.' },
        { t: 'fill', q: 'This is the best film I ___ (ever / see).', a: ['have ever seen', 've ever seen', '\'ve ever seen'], w: 'После superlative — Present Perfect.' },
        { t: 'choice', q: 'We ___ to Rome last year.', o: ['have been', 'went', 'have gone'], a: 1, w: 'last year — Past Simple.' },
        { t: 'fill', q: 'It\'s the first time I ___ (eat) oysters.', a: ['have eaten', 've eaten', '\'ve eaten'], w: 'It\'s the first time + Present Perfect.' }
      ]
    },
    9: {
      rule: [
        { h: 'Когда нужен', p: 'Present Perfect Continuous — действие началось раньше и идёт до сих пор или только что закончилось, а результат виден.' },
        { h: 'Как строится', p: 'have / has + been + глагол с -ing.' },
        { h: 'Примеры', p: 'I\'ve been waiting for an hour. You\'re out of breath — have you been running?' }
      ],
      ex: ['She\'s been learning English for a year.', 'Why are your hands dirty? — I\'ve been cleaning the garage.', 'It\'s been raining all day.'],
      ex2: [
        { t: 'choice', q: 'I ___ for you for an hour!', o: ['have waited', 'have been waiting', 'am waiting'], a: 1, w: 'Ждёшь до сих пор — акцент на длительности.' },
        { t: 'fill', q: 'He ___ (work) here since 2020.', a: ['has been working', 's been working', '\'s been working'], w: 'since + Perfect Continuous.' },
        { t: 'choice', q: 'Your eyes are red. ___ you ___?', o: ['Have / been crying', 'Did / cry', 'Are / crying'], a: 0, w: 'Результат виден сейчас.' },
        { t: 'choice', q: 'How long ___ it ___?', o: ['has / been raining', 'is / raining', 'did / rain'], a: 0, w: 'How long + Perfect Continuous.' },
        { t: 'fill', q: 'We ___ (study) English for three hours.', a: ['have been studying', 've been studying', '\'ve been studying'], w: 'We → have been + -ing.' }
      ]
    },
    10: {
      rule: [
        { h: 'Разница', p: 'Continuous — про сам процесс и его длительность. Simple — про результат и количество.' },
        { h: 'Пример', p: 'I\'ve been painting the room (процесс, может, ещё не закончила). I\'ve painted the room (готово).' },
        { h: 'Количество', p: 'Если есть число (how many, three times) — обычно Simple: I\'ve read five books this year.' }
      ],
      ex: ['I\'ve been reading this book all week.', 'I\'ve read ten pages today.', 'How many emails have you written?'],
      ex2: [
        { t: 'choice', q: 'She ___ five emails so far today.', o: ['has been writing', 'has written', 'is writing'], a: 1, w: 'Количество — Simple.' },
        { t: 'choice', q: 'I\'m tired. I ___ all day.', o: ['have worked', 'have been working', 'worked'], a: 1, w: 'Процесс и длительность.' },
        { t: 'fill', q: 'How many cups of coffee ___ you ___ today? (drink)', a: ['have drunk', 'have you drunk'], w: 'how many → Simple.' },
        { t: 'choice', q: 'The room looks great! I ___ it.', o: ['have painted', 'have been painting', 'paint'], a: 0, w: 'Результат — Simple.' },
        { t: 'fill', q: 'She ___ (play) tennis for two hours and is still playing.', a: ['has been playing', 's been playing', '\'s been playing'], w: 'Процесс, который продолжается.' }
      ]
    }
  };
})();
