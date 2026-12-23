(function () {
  window.B1_DATA = window.B1_DATA || {};

  window.B1_DATA.songs = [
    {
      id: 'song-last-christmas',
      season: 'winter',
      cover: 'img/cover-last-christmas.jpg',
      level: 'A2–B1',
      title: 'Last Christmas',
      artist: 'Wham!',
      year: 1984,
      ruTitle: 'В прошлое Рождество — про разбитое сердце и живой английский',
      youtube: 'https://www.youtube.com/watch?v=E8gmARGvPlI',
      topics: ['Past Simple', 'Фразовые глаголы', 'Идиомы', 'Рождество'],
      intro: 'Главная рождественская песня, которую слышали все — и при этом настоящий клад для английского. Внутри полно живых фразовых глаголов, пословица и понятный контраст между прошлым и будущим временем.',
      sections: [
        {
          label: 'Припев (Chorus)',
          lines: [
            { en: 'Last Christmas, I gave you my heart', ru: 'В прошлое Рождество я отдал тебе своё сердце' },
            { en: 'But the very next day you gave it away', ru: 'Но уже на следующий день ты отдала его другому' },
            { en: 'This year, to save me from tears', ru: 'В этом году, чтобы уберечь себя от слёз,' },
            { en: 'I\'ll give it to someone special', ru: 'Я отдам его кому-то особенному' }
          ]
        },
        {
          label: 'Куплет 1 (Verse 1)',
          lines: [
            { en: 'Once bitten and twice shy', ru: 'Обжёгшись на молоке, дуешь на воду (букв. «раз укушен — вдвойне осторожен»)' },
            { en: 'I keep my distance, but you still catch my eye', ru: 'Я держусь на расстоянии, но ты всё равно приковываешь мой взгляд' },
            { en: 'Tell me, baby, do you recognise me?', ru: 'Скажи, детка, ты меня вообще узнаёшь?' },
            { en: 'Well, it\'s been a year, it doesn\'t surprise me', ru: 'Ну да, прошёл целый год — меня это не удивляет' }
          ]
        },
        {
          label: 'Куплет 2 (Verse 2)',
          lines: [
            { en: '"Merry Christmas", I wrapped it up and sent it', ru: '«С Рождеством» — я завернул его и отправил' },
            { en: 'With a note saying, "I love you", I meant it', ru: 'С запиской «Я люблю тебя» — и я правда так чувствовал' },
            { en: 'Now I know what a fool I\'ve been', ru: 'Теперь я понимаю, каким же дураком я был' },
            { en: 'But if you kissed me now, I know you\'d fool me again', ru: 'Но если бы ты поцеловала меня сейчас, я знаю — снова бы обманула' }
          ]
        },
        {
          label: 'Куплет 3 (Verse 3)',
          lines: [
            { en: 'A crowded room, friends with tired eyes', ru: 'Комната, полная людей, друзья с усталыми глазами' },
            { en: 'I\'m hiding from you and your soul of ice', ru: 'Я прячусь от тебя и твоего ледяного сердца' },
            { en: 'My God, I thought you were someone to rely on', ru: 'Боже, я думал, ты та, на кого можно положиться' },
            { en: 'Me? I guess I was a shoulder to cry on', ru: 'А я? Похоже, я был просто жилеткой, чтобы поплакаться' }
          ]
        },
        {
          label: 'Куплет 4 (Verse 4)',
          lines: [
            { en: 'A face on a lover with a fire in his heart', ru: 'Лицо влюблённого с огнём в сердце' },
            { en: 'A man under cover, but you tore me apart', ru: 'Мужчина под прикрытием, но ты разорвала меня на части' },
            { en: 'Now I\'ve found a real love, you\'ll never fool me again', ru: 'Теперь я нашёл настоящую любовь — тебе больше меня не провести' }
          ]
        }
      ],
      vocab: [
        { en: 'give it away', ru: 'отдать кому-то, разбазарить, подарить', ex: 'The very next day you gave it away.' },
        { en: 'the very next day', ru: 'прямо на следующий день («very» тут усиливает: именно тот самый)', ex: 'He promised to call, and the very next day he disappeared.' },
        { en: 'save someone from tears', ru: 'уберечь кого-то от слёз', ex: 'This year, to save me from tears, I\'ll stay home.' },
        { en: 'once bitten, twice shy', ru: 'обжёгшись на молоке, дуешь на воду', ex: 'I don\'t lend money to friends anymore — once bitten, twice shy.' },
        { en: 'keep one\'s distance', ru: 'держаться на расстоянии, не сближаться', ex: 'I try to keep my distance from toxic people.' },
        { en: 'catch someone\'s eye', ru: 'привлечь чей-то взгляд, броситься в глаза', ex: 'A bright coat in the shop window caught my eye.' },
        { en: 'wrap something up', ru: 'завернуть (подарок), а ещё — закругляться с делом', ex: 'I wrapped it up and sent it with a note.' },
        { en: 'I meant it', ru: 'я это всерьёз, я правда так думал(а)', ex: 'I said I was sorry, and I really meant it.' },
        { en: 'someone to rely on', ru: 'кто-то, на кого можно положиться', ex: 'It\'s great to have a friend you can rely on.' },
        { en: 'a shoulder to cry on', ru: 'плечо, в которое можно поплакаться («жилетка»)', ex: 'Whenever I\'m sad, she\'s always a shoulder to cry on.' },
        { en: 'tear someone apart', ru: 'разрывать на части, сильно ранить (tear — tore — torn)', ex: 'The breakup almost tore him apart.' },
        { en: 'fool someone', ru: 'одурачить, провести, обмануть', ex: 'Don\'t let his smile fool you.' }
      ],
      grammar: [
        {
          title: 'Местоимение внутри фразового глагола',
          quote: 'you gave it away • I wrapped it up • you tore me apart',
          text: 'Если в фразовом глаголе объект — это местоимение (it, me, him, them), оно ВСЕГДА ставится в середину, между глаголом и частицей. Нельзя сказать «gave away it» или «wrapped up it» — только «gave it away» и «wrapped it up».'
        },
        {
          title: 'Past Simple vs. will для обещаний',
          quote: 'Last Christmas I gave you my heart → This year I\'ll give it to someone special',
          text: 'Для события в прошлом с точной датой (Last Christmas) — всегда Past Simple (gave). А для решения и обещания себе прямо сейчас — will (I\'ll give).'
        },
        {
          title: 'Second Conditional — «если бы сейчас…»',
          quote: 'If you kissed me now, I know you\'d fool me again',
          text: 'Воображаемая ситуация в настоящем: после if ставим прошедшее время (kissed), а во второй части — would + глагол (you\'d fool = you would fool). Переводится с «бы»: «если бы ты поцеловала, ты бы снова обманула».'
        },
        {
          title: 'Present Perfect: «прошёл уже год»',
          quote: 'It\'s been a year • What a fool I\'ve been • Now I\'ve found a real love',
          text: 'Когда речь про период до сегодняшнего момента или результат «вот к этому дню», в английском нужен Present Perfect (have/has + 3-я форма). «It\'s been a year» — это сокращение от «It has been a year», а не «It is»!'
        },
        {
          title: 'Конструкция «кто-то / что-то + to + глагол»',
          quote: 'someone to rely on • a shoulder to cry on',
          text: 'Очень удобный способ сказать «для чего нужен человек или предмет» без длинных придаточных. Обрати внимание, что предлог (on) остаётся в самом конце фразы!'
        }
      ]
    },
    {
      id: 'song-shapeshift',
      cover: 'img/cover-shapeshift.jpg',
      level: 'B1–B2',
      title: 'Shapeshift — The Midnight Remix',
      artist: 'Dayseeker, The Midnight',
      year: 2024,
      ruTitle: 'Про тревогу, которая меняет тебя до неузнаваемости',
      youtube: 'https://www.youtube.com/results?search_query=Dayseeker+The+Midnight+Shapeshift+Remix',
      topics: ['Метафоры', 'Present Continuous', 'Эмоции', 'Synthwave'],
      intro: 'Атмосферный ремикс от The Midnight: по словам солиста Dayseeker Рори Родригеса, трек про ежедневную тревожность — когда чувствуешь, что теряешь себя и смотришь на это со стороны.',
      sections: [
        {
          label: 'Ключевые строки (Key Lines)',
          lines: [
            { en: 'You\'re turning into a shadow', ru: 'Ты превращаешься в тень' },
            { en: 'You fall, but you levitate', ru: 'Ты падаешь, но словно зависаешь в воздухе' },
            { en: 'I watch you shapeshift in front of me', ru: 'Я смотрю, как ты меняешь облик прямо у меня на глазах' },
            { en: 'And drift to the dark', ru: 'И уплываешь во тьму' }
          ]
        },
        {
          label: 'Образ тревоги (Imagery)',
          lines: [
            { en: 'Wear your skin like it\'s a costume', ru: 'Носить твою кожу, словно это костюм' },
            { en: 'There\'s something wicked in the way it moves', ru: 'Есть что-то зловещее в том, как это движется' },
            { en: 'Terrorizing every part of you', ru: 'Терроризируя каждую частичку тебя' }
          ]
        }
      ],
      vocab: [
        { en: 'shapeshift', ru: 'менять облик, превращаться в кого-то другого', ex: 'Stress can make people shapeshift into someone they barely recognise.' },
        { en: 'turn into', ru: 'превращаться в (что-то / кого-то)', ex: 'A quick chat turned into a three-hour dinner.' },
        { en: 'in front of me', ru: 'прямо передо мной, на моих глазах', ex: 'Everything changed right in front of me.' },
        { en: 'drift to / away', ru: 'медленно уплывать, отдаляться', ex: 'We used to be close, but we drifted away.' },
        { en: 'suffocate', ru: 'душить, задыхаться (и в прямом, и в переносном смысле)', ex: 'Too many rules make me feel suffocated.' },
        { en: 'wicked', ru: 'зловещий, коварный (а в сленге ещё — «очень крутой»)', ex: 'That synth line sounds wicked.' }
      ],
      grammar: [
        {
          title: 'Present Continuous для постепенной перемены',
          quote: 'You\'re turning into a shadow',
          text: 'Когда что-то меняется прямо сейчас или развивается постепенно, в английском используют Present Continuous (be + V-ing). Это добавляет ощущение процесса: не «стал тенью», а «превращаешься».'
        },
        {
          title: 'watch + someone + глагол без to',
          quote: 'I watch you shapeshift in front of me',
          text: 'После глаголов восприятия (watch, see, hear, feel) второй глагол ставится БЕЗ частицы to: не «watch you to shapeshift», а просто «watch you shapeshift» — значит, наблюдаешь всё действие целиком.'
        },
        {
          title: 'there is + something + прилагательное',
          quote: 'There\'s something wicked in the way it moves',
          text: 'Очень естественная конструкция: прилагательное ставится ПОСЛЕ слов something / anything / nothing (something nice, nothing new, something wicked).'
        }
      ]
    },
    {
      id: 'song-flower-hurricane',
      cover: 'img/cover-flower-hurricane.jpg',
      level: 'B1–B2',
      title: 'Flower In A Hurricane',
      artist: 'Justice, Tame Impala, SZA',
      year: 2025,
      ruTitle: 'Хрупкая любовь внутри шторма (саундтрек GTA VI)',
      youtube: 'https://www.youtube.com/results?search_query=Justice+Tame+Impala+SZA+Flower+In+A+Hurricane',
      topics: ['Идиомы', 'Контрасты', 'Время', 'GTA VI'],
      intro: 'Коллаборация Justice, Tame Impala и SZA для GTA VI. Главный образ — цветок внутри урагана: про уязвимость, доверие с высокой ценой и жизнь «здесь и сейчас», пока всё вокруг несётся на скорости.',
      sections: [
        {
          label: 'Припев (Chorus)',
          lines: [
            { en: 'Only love never hesitates', ru: 'Только любовь никогда не медлит (не сомневается)' },
            { en: 'Only trust has a price to pay', ru: 'Только у доверия есть цена, которую нужно заплатить' },
            { en: 'Like a flower in a hurricane', ru: 'Словно цветок внутри урагана' },
            { en: 'We see the sun rise into another day', ru: 'Мы видим, как солнце встаёт над новым днём' }
          ]
        },
        {
          label: 'Ощущение скорости (Pre-Chorus)',
          lines: [
            { en: 'Let\'s take it fast, just like a flash', ru: 'Давай на скорости — как вспышка' },
            { en: 'We don\'t let this life go rushing past', ru: 'Мы не позволяем жизни проноситься мимо' },
            { en: 'I\'ll live it to the very last breath', ru: 'Я проживу её до самого последнего вздоха' }
          ]
        },
        {
          label: 'Финальная мысль (Outro)',
          lines: [
            { en: 'You know I think about it now and then', ru: 'Знаешь, я иногда думаю об этом' },
            { en: 'Is it a matter of not if, but when?', ru: 'Это вопрос не «если», а «когда»?' },
            { en: 'Somethin\' beautiful comin\' to an end', ru: 'Чего-то красивого, что подходит к концу' }
          ]
        }
      ],
      vocab: [
        { en: 'hesitate', ru: 'колебаться, медлить, сомневаться', ex: 'Don\'t hesitate to ask if you need help.' },
        { en: 'have a price to pay', ru: 'иметь свою цену (за что-то нужно расплатиться)', ex: 'Big dreams always have a price to pay.' },
        { en: 'rush past', ru: 'проноситься мимо', ex: 'The year rushed past so quickly.' },
        { en: 'to the very last breath', ru: 'до самого последнего вздоха', ex: 'They stood by each other to the very last breath.' },
        { en: 'now and then', ru: 'время от времени, иногда', ex: 'I still listen to this album now and then.' },
        { en: 'not if, but when', ru: 'не «если», а «когда» (про неизбежное)', ex: 'With our schedule, burnout is a matter of not if, but when.' },
        { en: 'come to an end', ru: 'подойти к концу, закончиться', ex: 'All good trips come to an end.' }
      ],
      grammar: [
        {
          title: 'Let + объект + глагол без to',
          quote: 'We don\'t let this life go rushing past',
          text: 'После let («позволять») тоже не ставится to: let me know, let it go, let this life go. А конструкция go + V-ing добавляет ощущение стремительного движения.'
        },
        {
          title: 'Усилитель «very» перед существительным',
          quote: 'to the very last breath',
          text: 'Слово very усиливает не только прилагательные (very good), но и конкретный момент или предел: the very next day, the very beginning, the very last breath — переводится как «самый».'
        },
        {
          title: 'a matter of … — «дело / вопрос в …»',
          quote: 'Is it a matter of not if, but when?',
          text: 'Очень полезный оборот для уровня B1–B2: It\'s a matter of time (вопрос времени), It\'s a matter of habit (дело привычки).'
        }
      ]
    },
    {
      id: 'song-die-on-this-hill',
      cover: 'img/cover-die-on-this-hill.jpg',
      level: 'B1–B2',
      title: 'Die On This Hill',
      artist: 'SIENNA SPIRO',
      year: 2025,
      ruTitle: 'Про упрямую верность и идиому «стоять до конца»',
      youtube: 'https://www.youtube.com/results?search_query=SIENNA+SPIRO+Die+On+This+Hill',
      topics: ['Идиомы', 'Modal would', 'Фразовые глаголы', 'Баллада'],
      intro: 'Сильная эмоциональная баллада британской певицы SIENNA SPIRO. Вся песня держится на крутой английской идиоме «die on this hill» — стоять на своём до конца, даже когда это уже ранит тебя самого.',
      sections: [
        {
          label: 'Главные строки (Chorus)',
          lines: [
            { en: 'I\'ll take my pride, stand here for you', ru: 'Я засуну гордость подальше и останусь здесь ради тебя' },
            { en: 'No, I\'m not blind, just seeing it through', ru: 'Нет, я не слепа — просто довожу это до конца' },
            { en: 'You\'d take my life just for the thrill', ru: 'Ты бы забрал мою жизнь просто ради азарта (острых ощущений)' },
            { en: 'I\'ll take tonight and die on this hill', ru: 'Я выдержу эту ночь и буду стоять здесь до последнего' }
          ]
        },
        {
          label: 'Контраст обещаний (Verse)',
          lines: [
            { en: 'Got me to stay, said that you need me', ru: 'Уговорил меня остаться, сказал, что я тебе нужна' },
            { en: 'Starved \'cause his words don\'t have a meaning', ru: 'Оголодала, потому что в его словах нет смысла' }
          ]
        }
      ],
      vocab: [
        { en: 'die on this hill', ru: 'стоять на своём до победного конца, не отступать любой ценой', ex: 'Is this argument really the hill you want to die on?' },
        { en: 'see something through', ru: 'довести дело до конца, пройти через всё до финала', ex: 'It\'s hard, but I\'m going to see this project through.' },
        { en: 'just for the thrill', ru: 'чисто ради азарта / острых ощущений', ex: 'He tries dangerous sports just for the thrill.' },
        { en: 'get someone to do something', ru: 'уговорить / заставить кого-то что-то сделать', ex: 'She somehow got me to agree to a 7 a.m. run.' },
        { en: 'have a meaning', ru: 'иметь смысл, что-то значить', ex: 'Promises only work if your words have a meaning.' }
      ],
      grammar: [
        {
          title: 'I\'ll vs. You\'d — воля и предположение',
          quote: 'I\'ll take tonight • You\'d take my life just for the thrill',
          text: 'В припеве шикарный контраст: I\'ll (= I will) показывает твёрдое решение героини. А You\'d (= You would) — гипотезу «ты бы так поступил, если бы представился шанс».'
        },
        {
          title: 'Разговорное сокращение get someone to …',
          quote: 'Got me to stay',
          text: 'В живой речи вместо формального persuade («убедить») носители почти всегда говорят get someone to + глагол: «He got me to stay» = «он меня уговорил остаться».'
        },
        {
          title: 'Фразовый глагол see it through',
          quote: 'I\'m not blind, just seeing it through',
          text: 'Опять знакомое правило: местоимение it стоит внутри фразового глагола (между see и through). Значение — не просто «видеть насквозь», а «дойти в этом до самого конца».'
        }
      ]
    }
  ];
})();
