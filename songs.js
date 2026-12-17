(function () {
  window.B1_DATA = window.B1_DATA || {};

  window.B1_DATA.songs = [
    {
      id: 'song-last-christmas',
      season: 'winter',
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
    }
  ];
})();
