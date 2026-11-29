(function () {
  var L = window.B1_DATA.lessons;

  L[11] = {
    rule: [
      { h: 'Как спросить', p: 'How long have you lived here? — про период, который начался в прошлом и идёт до сих пор. Можно и с Continuous: How long have you been waiting?' },
      { h: 'Как ответить', p: 'I\'ve lived here for five years. / since 2020. Время начала — since, длительность — for.' },
      { h: 'Не путай', p: 'Если действие уже закончилось, нужен Past Simple: I lived there for five years (теперь не живу).' }
    ],
    ex: ['How long have you known Anna?', 'I\'ve had this phone for two years.', 'She\'s been ill since Monday.'],
    ex2: [
      { t: 'choice', q: 'How long ___ you ___ in this city?', o: ['do / live', 'have / lived', 'did / live'], a: 1, w: 'Живёшь до сих пор — Present Perfect.' },
      { t: 'fill', q: 'I ___ (know) her since school.', a: ['have known', 've known', '\'ve known'], w: 'know не употребляется с -ing, поэтому have known.' },
      { t: 'choice', q: 'We ___ married for ten years.', o: ['are', 'have been', 'were'], a: 1, w: 'Состояние продолжается до сих пор.' },
      { t: 'fill', q: 'How long ___ she ___ for the bus? (wait)', a: ['has been waiting', 'has she been waiting'], w: 'Процесс, который идёт до сих пор.' },
      { t: 'choice', q: 'I ___ this car for two years, and I love it.', o: ['have', 'have had', 'had'], a: 1, w: 'have как «владеть» → have had.' }
    ]
  };

  L[12] = {
    rule: [
      { h: 'For и since', p: 'For — сколько времени: for two hours, for a week, for ages. Since — с какого момента: since 2019, since Monday, since I was a child.' },
      { h: 'When и How long', p: 'When did you arrive? — Past Simple, спрашиваем про момент. How long have you been here? — Present Perfect, про длительность.' },
      { h: 'Запомни', p: 'Перед for и since не нужен предлог «during» или «from»: I\'ve been here for three days.' }
    ],
    ex: ['I\'ve been here for three days.', 'She has worked here since 2018.', 'When did you start? — Last year.'],
    ex2: [
      { t: 'choice', q: 'I\'ve known him ___ ten years.', o: ['for', 'since', 'during'], a: 0, w: 'Длительность — for.' },
      { t: 'choice', q: 'She has lived there ___ 2015.', o: ['for', 'since', 'from'], a: 1, w: 'Момент начала — since.' },
      { t: 'fill', q: 'We haven\'t seen each other ___ Christmas. (for/since)', a: ['since'], w: 'Christmas — момент, значит since.' },
      { t: 'choice', q: '___ did you buy this bag?', o: ['How long', 'When', 'Since when have'], a: 1, w: 'Спрашиваем про момент в прошлом.' },
      { t: 'fill', q: 'He\'s been in the hospital ___ a week. (for/since)', a: ['for'], w: 'a week — длительность.' }
    ]
  };

  L[13] = {
    rule: [
      { h: 'Что выбрать', p: 'Present Perfect — когда время не названо или период ещё идёт. Past Simple — когда время названо или понятно из контекста.' },
      { h: 'Сравни', p: 'I\'ve lost my key. (Теперь ищу.) / I lost my key yesterday. (Когда, названо.)' },
      { h: 'Вопрос про время', p: 'Если спрашиваешь When…? или What time…?, нужен Past Simple, а не Present Perfect.' }
    ],
    ex: ['Have you seen my phone?', 'I saw it on the table an hour ago.', 'When did you get home?'],
    ex2: [
      { t: 'choice', q: 'I ___ Paris three times so far.', o: ['visited', 'have visited', 'was visiting'], a: 1, w: 'Жизнь продолжается, время не названо.' },
      { t: 'choice', q: 'We ___ Paris in 2019.', o: ['visited', 'have visited', 'have been visiting'], a: 0, w: 'Время названо — Past Simple.' },
      { t: 'fill', q: 'When ___ you ___ the news? (hear)', a: ['did hear', 'did you hear'], w: 'Вопрос When + Past Simple.' },
      { t: 'choice', q: 'Tom isn\'t here. He ___ out.', o: ['went', 'has gone', 'goes'], a: 1, w: 'Результат важен сейчас.' },
      { t: 'choice', q: 'The film ___ at 8 and finished at 10.', o: ['has started', 'started', 'starts'], a: 1, w: 'Законченная история, время названо.' }
    ]
  };

  L[14] = {
    rule: [
      { h: 'Ещё раз о разнице', p: 'Present Perfect — «до сих пор / только что / уже». Past Simple — отдельный момент или законченный период.' },
      { h: 'Слова', p: 'Only Past Simple: yesterday, ago, last week, in 2020, when I was a child. Both possible: today, this week, recently — смотри, закончился ли период.' },
      { h: 'Пример', p: 'It\'s 9 a.m. Have you had breakfast yet? / At 9 p.m.: Did you have breakfast this morning?' }
    ],
    ex: ['I\'ve done my homework. (Теперь свободна.)', 'I did my homework last night.', 'Did you have breakfast this morning?'],
    ex2: [
      { t: 'choice', q: 'I ___ him two days ago.', o: ['have seen', 'saw', 'have been seeing'], a: 1, w: 'ago → Past Simple.' },
      { t: 'choice', q: 'It\'s 10 a.m. ___ you ___ coffee today?', o: ['Did / have', 'Have / had', 'Do / have'], a: 1, w: 'Сегодня ещё не закончилось.' },
      { t: 'fill', q: 'She ___ (live) in Spain for five years, but now she lives in Italy.', a: ['lived'], w: 'Закончилось, значит Past Simple.' },
      { t: 'choice', q: 'Have you ___ finished?', o: ['yet', 'already', 'ago'], a: 1, w: 'already подходит по смыслу, yet в конце вопроса.' },
      { t: 'fill', q: 'I ___ (not / see) her since Friday.', a: ['haven\'t seen', 'have not seen'], w: 'since + Present Perfect.' }
    ]
  };

  L[15] = {
    rule: [
      { h: 'Когда нужен', p: 'Past Perfect — действие, которое произошло раньше другого действия в прошлом. Это «прошлое в прошлом».' },
      { h: 'Как строится', p: 'had + V3: I had finished. Для всех лиц одинаково: I/he/they had gone.' },
      { h: 'Пример', p: 'When I arrived, the film had already started. (Сначала началось, потом пришла.)' }
    ],
    ex: ['When I got to the station, the train had left.', 'She was tired because she hadn\'t slept.', 'I realized I had forgotten my keys.'],
    ex2: [
      { t: 'choice', q: 'When we arrived, the party ___.', o: ['already finished', 'had already finished', 'has finished'], a: 1, w: 'Закончилась раньше, чем мы пришли.' },
      { t: 'fill', q: 'I couldn\'t get in because I ___ (forget) my key.', a: ['had forgotten'], w: 'Сначала забыла, потом не смогла войти.' },
      { t: 'choice', q: 'She was happy because she ___ the exam.', o: ['passed', 'had passed', 'has passed'], a: 1, w: 'Сдала раньше, чем радовалась.' },
      { t: 'fill', q: 'They ___ (not / eat) before the film started.', a: ['hadn\'t eaten', 'had not eaten'], w: 'Отрицание: hadn\'t + V3.' },
      { t: 'choice', q: 'I ___ him before, so I didn\'t recognize him.', o: ['never met', 'had never met', 'have never met'], a: 1, w: 'Раньше момента в прошлом.' }
    ]
  };

  L[16] = {
    rule: [
      { h: 'Когда нужен', p: 'Past Perfect Continuous — действие шло какое-то время до момента в прошлом. Акцент на длительности и причине.' },
      { h: 'Как строится', p: 'had been + глагол с -ing.' },
      { h: 'Пример', p: 'She was exhausted. She had been running for an hour.' }
    ],
    ex: ['I was tired because I had been working all day.', 'The ground was wet. It had been raining.', 'How long had you been waiting?'],
    ex2: [
      { t: 'choice', q: 'His eyes were red. He ___.', o: ['had been crying', 'was crying', 'cried'], a: 0, w: 'Плакал до того момента — причина состояния.' },
      { t: 'fill', q: 'We ___ (walk) for two hours when it started to rain.', a: ['had been walking'], w: 'Длительность до момента в прошлом.' },
      { t: 'choice', q: 'How long ___ you ___ before the bus came?', o: ['did / wait', 'had / been waiting', 'have / waited'], a: 1, w: 'Ждала до момента в прошлом.' },
      { t: 'choice', q: 'She was covered in paint. She ___.', o: ['was painting', 'had been painting', 'has painted'], a: 1, w: 'Причина состояния в прошлом.' },
      { t: 'fill', q: 'I ___ (learn) English for a year before I moved.', a: ['had been learning'], w: 'Длительность до момента в прошлом.' }
    ]
  };

  L[17] = {
    rule: [
      { h: 'Have и have got', p: 'Значат одно и то же, когда говорим о владении: I have a car = I\'ve got a car. Have got — разговорнее.' },
      { h: 'Вопрос и отрицание', p: 'Have got: Have you got a pen? I haven\'t got time. Have: Do you have a pen? I don\'t have time.' },
      { h: 'Только have', p: 'В действиях только have: have breakfast, have a shower, have a good time. Have got тут не работает.' }
    ],
    ex: ['I\'ve got two brothers.', 'Do you have a minute?', 'We had a great holiday.'],
    ex2: [
      { t: 'choice', q: '___ you got a pen?', o: ['Do', 'Have', 'Are'], a: 1, w: 'Have you got…? — вопрос с have got.' },
      { t: 'choice', q: 'She ___ a shower every morning.', o: ['has got', 'has', 'is having got'], a: 1, w: 'Действие — только have.' },
      { t: 'fill', q: 'I ___ (not / have) any free time today.', a: ['don\'t have', 'do not have', 'haven\'t got'], w: 'Можно и don\'t have, и haven\'t got.' },
      { t: 'choice', q: 'Did you ___ a good time at the party?', o: ['have', 'had', 'having'], a: 0, w: 'После did глагол в начальной форме.' },
      { t: 'fill', q: 'He ___ (have) a cold last week.', a: ['had'], w: 'Past Simple от have — had.' }
    ]
  };

  L[18] = {
    rule: [
      { h: 'Когда нужен', p: 'Used to + глагол — то, что раньше было привычкой или состоянием, а теперь нет.' },
      { h: 'Как строится', p: 'used to + начальная форма: I used to smoke. Вопрос и отрицание — didn\'t use to / Did you use to…?' },
      { h: 'Не путай', p: 'I used to live here (раньше жила, теперь нет). I\'m used to the noise (привыкла к шуму) — это другая конструкция.' }
    ],
    ex: ['I used to play the piano.', 'She didn\'t use to like coffee.', 'Did you use to live here?'],
    ex2: [
      { t: 'choice', q: 'When I was a child, I ___ a lot of sweets.', o: ['use to eat', 'used to eat', 'was used to eat'], a: 1, w: 'Прошлая привычка: used to + глагол.' },
      { t: 'fill', q: 'We ___ (use to / live) in a small flat.', a: ['used to live'], w: 'used to + live.' },
      { t: 'choice', q: 'Did you ___ play tennis?', o: ['used to', 'use to', 'using to'], a: 1, w: 'В вопросе с did — use to.' },
      { t: 'choice', q: 'He ___ like spicy food, but now he loves it.', o: ['didn\'t use to', 'doesn\'t used to', 'wasn\'t use to'], a: 0, w: 'Отрицание в прошлом: didn\'t use to.' },
      { t: 'fill', q: 'I ___ (use to / not / get up) early.', a: ['didn\'t use to get up', 'did not use to get up'], w: 'didn\'t use to + начальная форма.' }
    ]
  };
})();
