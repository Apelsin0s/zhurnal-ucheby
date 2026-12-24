// Ссылки по предметам и уровням, инструкции «как изучать», упражнения с собственным весом.
const osx = (slug, name) => [`${name}, учебник OpenStax`, `https://openstax.org/details/books/${slug}`];
const ECON3 = osx('principles-economics-3e', 'Principles of Economics'), FIN = osx('principles-finance-2e', 'Principles of Finance'), STAT = osx('introductory-business-statistics-2e', 'Introductory Business Statistics');
const CORE = ['The Economy, CORE Econ', 'https://www.core-econ.org/the-economy/'], MSL = ['Microsoft Learn', 'https://learn.microsoft.com/en-us/training/'], EUST = ['Данные Eurostat', 'https://ec.europa.eu/eurostat'];
const RES = {
  'Mathematics in Social Sciences': [osx('college-algebra-2e', 'College Algebra'), osx('calculus-volume-1', 'Calculus 1'), ['Khan Academy: математика', 'https://www.khanacademy.org/math']],
  'Introduction to Economics': [ECON3, CORE], 'Introduction to Finance': [FIN], 'Financial Mathematics': [FIN],
  'Introduction to Management': [osx('principles-management', 'Principles of Management')],
  'Digital Skills and Tools': [MSL, ['Google Scholar', 'https://scholar.google.com/']], 'IT Tools in Business': [MSL],
  'Artificial Intelligence and Intellectual Property Protection': [['WIPO: что такое интеллектуальная собственность', 'https://www.wipo.int/about-ip/en/']],
  'Quantitative Methods and Basics of Statistics': [STAT, ['Khan Academy: статистика', 'https://www.khanacademy.org/math/statistics-probability']],
  'Mathematical Statistics': [STAT, ['Khan Academy: статистика', 'https://www.khanacademy.org/math/statistics-probability']],
  'Microeconomics I': [ECON3, CORE], 'Microeconomics II': [ECON3, CORE], 'Macroeconomics I': [ECON3, CORE], 'Macroeconomics II': [ECON3, CORE],
  'Introduction to Accounting, Accountant in Business': [osx('principles-financial-accounting', 'Financial Accounting')],
  'Business Law': [['Бизнес в Польше, госпортал', 'https://www.biznes.gov.pl/en'], osx('business-law-i-essentials-2e', 'Business Law I')],
  'Behavioral Economics': [['Справочник искажений, The Decision Lab', 'https://thedecisionlab.com/biases']],
  'Introduction to Project Management': [['Scrum Guide', 'https://scrumguides.org/']],
  'Entrepreneurship': [osx('entrepreneurship', 'Entrepreneurship')],
  'Presentation and Interpretation of Research Results': [['Storytelling with Data', 'https://www.storytellingwithdata.com/'], EUST],
  'Introduction to Cyber Security': [['Cisco Networking Academy', 'https://www.netacad.com/']],
  'Introduction to Econometrics': [['Программа gretl и данные к учебнику Wooldridge', 'https://gretl.sourceforge.net/gretl_data.html']],
  'Econometrics': [['Программа gretl и данные к учебнику Wooldridge', 'https://gretl.sourceforge.net/gretl_data.html']],
  'World Economy I': [ECON3, ['Всемирная торговая организация', 'https://www.wto.org/']], 'World Economy II': [['Международный валютный фонд', 'https://www.imf.org/'], ['Данные Всемирного банка', 'https://data.worldbank.org/']],
  'Research Methods': [['Google Scholar', 'https://scholar.google.com/']], 'Innovation and International Technology Transfer': [['WIPO', 'https://www.wipo.int/']],
  'Intercultural Communication': [], 'Corporate Finance, Financial Management': [FIN],
  'Human Resources Management': [osx('principles-management', 'Principles of Management')], 'Market Analysis': [osx('principles-marketing', 'Principles of Marketing'), EUST],
  'Diploma Seminar 1': [['Zotero, менеджер источников', 'https://www.zotero.org/'], ['Google Scholar', 'https://scholar.google.com/']], 'Diploma Seminar 2': [['Google Scholar', 'https://scholar.google.com/']],
  'Demography and Social Policy': [EUST], 'Digital Transformation in Economy': [['OECD: цифровая экономика', 'https://www.oecd.org/en/topics/digital.html']],
  'Sustainable Business and Non-Financial Reporting': [['Стандарты GRI', 'https://www.globalreporting.org/'], ['Цели устойчивого развития ООН', 'https://sdgs.un.org/goals']],
  en: [['Экзамен LanguageCert ESOL B2: описание и примеры', 'https://www.languagecert.org/en/language-exams/english/languagecert-international-esol/b2-communicator-2281'], ['Аудирование B2, British Council', 'https://learnenglish.britishcouncil.org/free-resources/listening/b2'], ['Аудирование C1, British Council', 'https://learnenglish.britishcouncil.org/free-resources/listening/c1'], ['Тесты B2, Test-English', 'https://test-english.com/level-b2/listening-level-b2/']],
  plA: [['Уроки польского для украинцев', 'https://www.mckinsey.com/ua/together/learn-polish/start-learning-polish'], ['Бесплатный курс A1-A2, WSB', 'https://www.wsb.pl/english/wroclaw/free-polish-language-course']],
  pl: [['Госэкзамен по польскому: примеры тестов B1 и B2', 'https://certyfikatpolski.pl/en/?p=110856']],
  jpA: [['Irodori, бесплатный учебник Japan Foundation', 'https://www.irodori.jpf.go.jp/en/'], ['Грамматика Tae Kim', 'https://guidetojapanese.org/learn/grammar']],
  jp: [['NHK Easy, простые новости', 'https://news.web.nhk/news/easy/'], ['Словарь Jisho', 'https://jisho.org/'], ['Примеры заданий JLPT', 'https://www.jlpt.jp/e/samples/forlearners.html']]
};
const goog = q => 'https://www.google.com/search?q=' + encodeURIComponent(q);
function materials(u) {
  const jp1 = u.lang === 'jp' && u.lv < 2, pl1 = u.lang === 'pl' && u.lv < 2;
  if (u.lang === 'ec') {
    const base = RES[u.sj] || [], os = base.some(x => x[1].includes('openstax'));
    return [...base, [os ? 'Найти главу по этой теме' : 'Найти материал по этой теме', goog((os ? 'site:openstax.org ' : '') + u.g + (os ? '' : ' ' + (u.sj === 'Итоговое повторение' ? '' : u.sj) + ' lecture notes pdf'))], ['Уроки и задачи Khan Academy', 'https://www.khanacademy.org/search?page_search_query=' + encodeURIComponent(u.g.split(':')[0])]];
  }
  if (u.lang === 'en') return [...RES.en, ['Найти объяснение темы', goog('английский ' + u.g + ' правило упражнения')]];
  if (u.lang === 'pl') return [...(pl1 ? RES.plA : RES.pl), ['Найти объяснение темы', goog('польська мова граматика ' + u.g)], ['Найти упражнения', goog('język polski ćwiczenia ' + (u.g.match(/[a-ząćęłńóśźż][a-ząćęłńóśźż ,/-]{3,}/i)?.[0] || u.g))]];
  return [...(jp1 ? RES.jpA : RES.jp), ['Найти объяснение темы', goog('японский грамматика ' + u.g)]];
}
// Упражнения: d = день (A сила, B корпус и растяжка), t = 'с' если считаем секунды, v = варианты от лёгкого к трудному.
const EX = [
  { id: 'squat', n: 'Приседания', d: 'A', s: 3, lo: 10, hi: 20, v: [['К стулу', 'Стопы на ширине плеч. Отведи таз назад, коснись стула и встань, колени смотрят на носки.'], ['Обычные', 'Опускайся до параллели бёдер с полом, пятки прижаты, спина ровная.'], ['С паузой 3 секунды', 'Задержись внизу на 3 секунды, не расслабляясь, и встань.'], ['На одной ноге к стулу', 'Одна нога вперёд, медленно сядь на стул и встань. Повторы на каждую ногу.']] },
  { id: 'push', n: 'Отжимания', d: 'A', s: 3, lo: 6, hi: 15, v: [['От стены', 'Ладони на стене чуть шире плеч, тело прямой линией, согни локти и отожмись.'], ['От стола', 'Упрись в край устойчивого стола, опускай грудь к краю, локти под углом около 45°.'], ['С колен', 'От колен до головы прямая линия, грудь почти касается пола.'], ['Классические', 'Тело прямое, живот и ягодицы напряжены, грудь опускается к полу.'], ['Узкие', 'Ладони под грудью, локти идут вдоль тела.'], ['Ноги на возвышении', 'Стопы на стуле у стены, поясница не провисает.']] },
  { id: 'lunge', n: 'Выпады', d: 'A', s: 3, lo: 8, hi: 12, v: [['Назад', 'Шагни назад, опусти колено к полу, оттолкнись передней ногой. Повторы на каждую ногу.'], ['Вперёд', 'Шагни вперёд, оба колена около 90°, корпус прямой.'], ['Болгарские', 'Задняя стопа на стуле у стены, опускайся вертикально вниз.']] },
  { id: 'back', n: 'Спина лёжа', d: 'A', s: 3, lo: 8, hi: 15, v: [['Супермен', 'Лёжа на животе, подними руки и ноги, замри на 2 секунды, шея в линии со спиной.'], ['Снежный ангел', 'Лёжа на животе, подними грудь и веди прямые руки от бёдер к голове и обратно.'], ['Y-T-W', 'Подними грудь и по очереди сложи руки буквами Y, T и W. Одна серия это 1 повтор.']] },
  { id: 'abs', n: 'Пресс', d: 'A', s: 3, lo: 10, hi: 20, v: [['Скручивания', 'Поясница прижата к полу, поднимай только лопатки, шею не тяни руками.'], ['Велосипед', 'Локоть к противоположному колену, медленно, поясница прижата.'], ['Подъём ног', 'Лёжа, опускай прямые ноги, пока поясница не отрывается от пола.'], ['Складка', 'Одновременно подними корпус и ноги, коснись голеней.']] },
  { id: 'bridge', n: 'Ягодичный мост', d: 'B', s: 3, lo: 12, hi: 20, v: [['На двух ногах', 'Пятки у таза, подними бёдра до прямой линии, сожми ягодицы.'], ['С паузой 3 секунды', 'Задержись в верхней точке на 3 секунды.'], ['На одной ноге', 'Вторая нога вытянута, таз ровный. Повторы на каждую ногу.']] },
  { id: 'plank', n: 'Планка', d: 'B', s: 3, lo: 20, hi: 60, t: 'с', v: [['С колен', 'Локти под плечами, от колен до головы прямая линия.'], ['На предплечьях', 'Тело прямое, живот напряжён, дыши ровно.'], ['С касанием плеч', 'Упор на ладонях, по очереди касайся плеч, таз не качается.']] },
  { id: 'side', n: 'Боковая планка', d: 'B', s: 2, lo: 15, hi: 45, t: 'с', v: [['С колен', 'Локоть под плечом, подними таз. Время на каждую сторону.'], ['С прямыми ногами', 'Тело прямой линией от стоп до головы.'], ['С поднятой ногой', 'Держи верхнюю ногу поднятой.']] },
  { id: 'bug', n: '«Мёртвый жук»', d: 'B', s: 2, lo: 8, hi: 12, v: [['Только ноги', 'Лёжа на спине, ноги под 90°. По очереди касайся пола пяткой, поясница прижата.'], ['Рука и нога', 'Опускай противоположные руку и ногу одновременно, медленно.']] },
  { id: 'calf', n: 'Подъём на носки', d: 'B', s: 2, lo: 15, hi: 25, v: [['На двух ногах', 'Поднимись высоко, задержись на секунду, медленно опустись.'], ['На одной ноге', 'Держись за стену для равновесия. Повторы на каждую ногу.']] },
  { id: 'mob', n: 'Растяжка', d: 'B', s: 1, lo: 120, hi: 240, t: 'с', v: [['Шея, грудь, бёдра', 'По 30 секунд: наклоны головы, руки в замке за спиной, выпад с опущенным коленом, наклон к прямым ногам.']] }
];
const FIT = { A: ['Сила', 25], B: ['Корпус и растяжка', 15] };
