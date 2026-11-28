(function () {
  window.B1_DATA = window.B1_DATA || {};

  window.B1_DATA.businessSections = [
    { id: 'b1', title: 'Jobs, people and organizations', ruTitle: 'Работа, люди и компании', range: [1, 11] },
    { id: 'b2', title: 'Production', ruTitle: 'Производство и процессы', range: [12, 14] },
    { id: 'b3', title: 'Marketing', ruTitle: 'Маркетинг и реклама', range: [15, 21], featured: true },
    { id: 'b4', title: 'Financing and accounting', ruTitle: 'Финансы и отчётность', range: [22, 25] },
    { id: 'b5', title: 'The economy and business environment', ruTitle: 'Экономика и бизнес-среда', range: [26, 30] },
    { id: 'b6', title: 'Business strategy and operations', ruTitle: 'Стратегия и развитие', range: [31, 34] },
    { id: 'b7', title: 'Personal skills and working relationships', ruTitle: 'Личная эффективность и нетворкинг', range: [35, 39] },
    { id: 'b8', title: 'Telephoning, emails and correspondence', ruTitle: 'Звонки, письма и переписка', range: [40, 46] },
    { id: 'b9', title: 'Presentations', ruTitle: 'Презентации', range: [47, 49] },
    { id: 'b10', title: 'Meetings', ruTitle: 'Встречи и созвоны', range: [50, 54] },
    { id: 'b11', title: 'Negotiations & Communication', ruTitle: 'Переговоры и деловое общение', range: [55, 66] }
  ];

  function getBusinessMonth(num) {
    if (num <= 11) return 1;
    if (num <= 22) return 2;
    if (num <= 33) return 3;
    if (num <= 44) return 4;
    if (num <= 55) return 5;
    return 6;
  }

  function getBusinessSection(num) {
    for (var i = 0; i < window.B1_DATA.businessSections.length; i++) {
      var s = window.B1_DATA.businessSections[i];
      if (num >= s.range[0] && num <= s.range[1]) return s.id;
    }
    return 'b1';
  }

  var rawBusinessUnits = [
    [1, 'Work and jobs'],
    [2, 'Ways of working'],
    [3, 'Recruitment and selection'],
    [4, 'Staff and management'],
    [5, 'The career ladder'],
    [6, 'Salaries and benefits'],
    [7, 'Working conditions'],
    [8, 'Workplace problems'],
    [9, 'Managers, executives and directors'],
    [10, 'Types of company and organization'],
    [11, 'Multinational and small businesses'],
    [12, 'Production processes'],
    [13, 'Quality and innovation'],
    [14, 'Plant and machinery'],
    [15, 'Marketing and the market'],
    [16, 'Market research and marketing strategy'],
    [17, 'Products and brands'],
    [18, 'Price'],
    [19, 'Place and retailing'],
    [20, 'Promotion and advertising'],
    [21, 'Sales and e-commerce'],
    [22, 'Financial terminology'],
    [23, 'Shares and stock markets'],
    [24, 'Results and accounts'],
    [25, 'Takeovers, mergers and bankruptcies'],
    [26, 'Macroeconomics'],
    [27, 'Economic performance'],
    [28, 'Trade and aid'],
    [29, 'Business ethics'],
    [30, 'The environment'],
    [31, 'Strategy and planning'],
    [32, 'Success and failure'],
    [33, 'Size and growth'],
    [34, 'Change and globalization'],
    [35, 'Time management'],
    [36, 'Stress and pressure'],
    [37, 'Communication styles'],
    [38, 'Cultural differences'],
    [39, 'Socializing and networking'],
    [40, 'Telephoning 1: phones and numbers'],
    [41, 'Telephoning 2: trying to get through'],
    [42, 'Telephoning 3: getting through and messages'],
    [43, 'Telephoning 4: problems and mobile phones'],
    [44, 'Emails 1: structure and styles'],
    [45, 'Emails 2: content and tone'],
    [46, 'Business letters and faxes'],
    [47, 'Presentations 1: key ideas'],
    [48, 'Presentations 2: key steps'],
    [49, 'Presentations 3: audience interaction'],
    [50, 'Meetings 1: types of meeting'],
    [51, 'Meetings 2: the chair'],
    [52, 'Meetings 3: points of view'],
    [53, 'Meetings 4: agreement and disagreement'],
    [54, 'Meetings 5: discussion techniques'],
    [55, 'Negotiations 1: situations and negotiators'],
    [56, 'Negotiations 2: preparing'],
    [57, 'Negotiations 3: furthering negotiations'],
    [58, 'Negotiations 4: difficulties'],
    [59, 'Negotiations 5: reaching agreement'],
    [60, 'Small talk'],
    [61, 'Explaining and clarifying'],
    [62, 'Persuading and influencing'],
    [63, 'Complaints and apologies'],
    [64, 'Giving feedback'],
    [65, 'Interviewing and being interviewed'],
    [66, 'Networking and building relationships']
  ];

  window.B1_DATA.businessUnits = rawBusinessUnits.map(function (item) {
    var num = item[0];
    var sectionId = getBusinessSection(num);
    return {
      id: 'b-' + num,
      book: 'business',
      num: num,
      title: item[1],
      sectionId: sectionId,
      month: getBusinessMonth(num),
      featured: sectionId === 'b3'
    };
  });
})();
