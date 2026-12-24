// Посилання за предметами й рівнями, інструкції «як вивчати», вправи з власною вагою.
const osx = (slug, name) => [`${name}, підручник OpenStax`, `https://openstax.org/details/books/${slug}`];
const ECON3 = osx('principles-economics-3e', 'Principles of Economics'), FIN = osx('principles-finance-2e', 'Principles of Finance'), STAT = osx('introductory-business-statistics-2e', 'Introductory Business Statistics');
const CORE = ['The Economy, CORE Econ', 'https://www.core-econ.org/the-economy/'], MSL = ['Microsoft Learn', 'https://learn.microsoft.com/en-us/training/'], EUST = ['Дані Eurostat', 'https://ec.europa.eu/eurostat'];
const RES = {
  'Mathematics in Social Sciences': [osx('college-algebra-2e', 'College Algebra'), osx('calculus-volume-1', 'Calculus 1'), ['Khan Academy: математика', 'https://www.khanacademy.org/math']],
  'Introduction to Economics': [ECON3, CORE], 'Introduction to Finance': [FIN], 'Financial Mathematics': [FIN],
  'Introduction to Management': [osx('principles-management', 'Principles of Management')],
  'Digital Skills and Tools': [MSL, ['Google Scholar', 'https://scholar.google.com/']], 'IT Tools in Business': [MSL],
  'Artificial Intelligence and Intellectual Property Protection': [['WIPO: що таке інтелектуальна власність', 'https://www.wipo.int/about-ip/en/']],
  'Quantitative Methods and Basics of Statistics': [STAT, ['Khan Academy: статистика', 'https://www.khanacademy.org/math/statistics-probability']],
  'Mathematical Statistics': [STAT, ['Khan Academy: статистика', 'https://www.khanacademy.org/math/statistics-probability']],
  'Microeconomics I': [ECON3, CORE], 'Microeconomics II': [ECON3, CORE], 'Macroeconomics I': [ECON3, CORE], 'Macroeconomics II': [ECON3, CORE],
  'Introduction to Accounting, Accountant in Business': [osx('principles-financial-accounting', 'Financial Accounting')],
  'Business Law': [['Бізнес у Польщі, держпортал', 'https://www.biznes.gov.pl/en'], osx('business-law-i-essentials-2e', 'Business Law I')],
  'Behavioral Economics': [['Довідник упереджень, The Decision Lab', 'https://thedecisionlab.com/biases']],
  'Introduction to Project Management': [['Scrum Guide', 'https://scrumguides.org/']],
  'Entrepreneurship': [osx('entrepreneurship', 'Entrepreneurship')],
  'Presentation and Interpretation of Research Results': [['Storytelling with Data', 'https://www.storytellingwithdata.com/'], EUST],
  'Introduction to Cyber Security': [['Cisco Networking Academy', 'https://www.netacad.com/']],
  'Introduction to Econometrics': [['Програма gretl і дані до підручника Wooldridge', 'https://gretl.sourceforge.net/gretl_data.html']],
  'Econometrics': [['Програма gretl і дані до підручника Wooldridge', 'https://gretl.sourceforge.net/gretl_data.html']],
  'World Economy I': [ECON3, ['Світова організація торгівлі', 'https://www.wto.org/']], 'World Economy II': [['Міжнародний валютний фонд', 'https://www.imf.org/'], ['Дані Світового банку', 'https://data.worldbank.org/']],
  'Research Methods': [['Google Scholar', 'https://scholar.google.com/']], 'Innovation and International Technology Transfer': [['WIPO', 'https://www.wipo.int/']],
  'Intercultural Communication': [], 'Corporate Finance, Financial Management': [FIN],
  'Human Resources Management': [osx('principles-management', 'Principles of Management')], 'Market Analysis': [osx('principles-marketing', 'Principles of Marketing'), EUST],
  'Diploma Seminar 1': [['Zotero, менеджер джерел', 'https://www.zotero.org/'], ['Google Scholar', 'https://scholar.google.com/']], 'Diploma Seminar 2': [['Google Scholar', 'https://scholar.google.com/']],
  'Demography and Social Policy': [EUST], 'Digital Transformation in Economy': [['OECD: цифрова економіка', 'https://www.oecd.org/en/topics/digital.html']],
  'Sustainable Business and Non-Financial Reporting': [['Стандарти GRI', 'https://www.globalreporting.org/'], ['Цілі сталого розвитку ООН', 'https://sdgs.un.org/goals']],
  en: [['Іспит LanguageCert ESOL B2: опис і приклади', 'https://www.languagecert.org/en/language-exams/english/languagecert-international-esol/b2-communicator-2281'], ['Аудіювання B2, British Council', 'https://learnenglish.britishcouncil.org/free-resources/listening/b2'], ['Аудіювання C1, British Council', 'https://learnenglish.britishcouncil.org/free-resources/listening/c1'], ['Тести B2, Test-English', 'https://test-english.com/level-b2/listening-level-b2/']],
  plA: [['Уроки польської для українців', 'https://www.mckinsey.com/ua/together/learn-polish/start-learning-polish'], ['Безкоштовний курс A1-A2, WSB', 'https://www.wsb.pl/english/wroclaw/free-polish-language-course']],
  pl: [['Держіспит з польської: приклади тестів B1 і B2', 'https://certyfikatpolski.pl/en/?p=110856']],
  jpA: [['Irodori, безкоштовний підручник Japan Foundation', 'https://www.irodori.jpf.go.jp/en/'], ['Граматика Tae Kim', 'https://guidetojapanese.org/learn/grammar']],
  jp: [['NHK Easy, прості новини', 'https://news.web.nhk/news/easy/'], ['Словник Jisho', 'https://jisho.org/'], ['Приклади завдань JLPT', 'https://www.jlpt.jp/e/samples/forlearners.html']]
};
const goog = q => 'https://www.google.com/search?q=' + encodeURIComponent(q);
function materials(u) {
  const jp1 = u.lang === 'jp' && u.lv < 2, pl1 = u.lang === 'pl' && u.lv < 2;
  if (u.lang === 'ec') {
    const base = RES[u.sj] || [], os = base.some(x => x[1].includes('openstax'));
    return [...base, [os ? 'Знайти розділ за цією темою' : 'Знайти матеріал за цією темою', goog((os ? 'site:openstax.org ' : '') + u.g + (os ? '' : ' ' + (u.sj === 'Final review' ? '' : u.sj) + ' lecture notes pdf'))], ['Уроки й задачі Khan Academy', 'https://www.khanacademy.org/search?page_search_query=' + encodeURIComponent(u.g.split(':')[0])]];
  }
  if (u.lang === 'en') return [...RES.en, ['Знайти пояснення теми', goog('english grammar ' + u.g + ' rules exercises')]];
  if (u.lang === 'pl') return [...(pl1 ? RES.plA : RES.pl), ['Знайти пояснення теми', goog('польська мова граматика ' + u.g)], ['Знайти вправи', goog('język polski ćwiczenia ' + (u.g.match(/[a-ząćęłńóśźż][a-ząćęłńóśźż ,/-]{3,}/i)?.[0] || u.g))]];
  return [...(jp1 ? RES.jpA : RES.jp), ['Знайти пояснення теми', goog('японська мова граматика ' + u.g)]];
}
// Вправи: d = день (A сила, B корпус і розтяжка), t = 'с', якщо рахуємо секунди, v = варіанти від легкого до важкого.
const EX = [
  { id: 'squat', n: 'Присідання', d: 'A', s: 3, lo: 10, hi: 20, v: [['До стільця', 'Стопи на ширині плечей. Відведи таз назад, торкнись стільця і встань, коліна дивляться на носки.'], ['Звичайні', 'Опускайся до паралелі стегон із підлогою, п’яти притиснуті, спина рівна.'], ['З паузою 3 секунди', 'Затримайся внизу на 3 секунди, не розслабляючись, і встань.'], ['На одній нозі до стільця', 'Одна нога вперед, повільно сядь на стілець і встань. Повтори на кожну ногу.']] },
  { id: 'push', n: 'Віджимання', d: 'A', s: 3, lo: 6, hi: 15, v: [['Від стіни', 'Долоні на стіні трохи ширше плечей, тіло прямою лінією, зігни лікті й віджмись.'], ['Від столу', 'Упрись у край стійкого столу, опускай груди до краю, лікті під кутом близько 45°.'], ['З колін', 'Від колін до голови пряма лінія, груди майже торкаються підлоги.'], ['Класичні', 'Тіло пряме, живіт і сідниці напружені, груди опускаються до підлоги.'], ['Вузькі', 'Долоні під грудьми, лікті йдуть уздовж тіла.'], ['Ноги на підвищенні', 'Стопи на стільці біля стіни, поперек не провисає.']] },
  { id: 'lunge', n: 'Випади', d: 'A', s: 3, lo: 8, hi: 12, v: [['Назад', 'Крокни назад, опусти коліно до підлоги, відштовхнись передньою ногою. Повтори на кожну ногу.'], ['Уперед', 'Крокни вперед, обидва коліна близько 90°, корпус прямий.'], ['Болгарські', 'Задня стопа на стільці біля стіни, опускайся вертикально вниз.']] },
  { id: 'back', n: 'Спина лежачи', d: 'A', s: 3, lo: 8, hi: 15, v: [['Супермен', 'Лежачи на животі, підніми руки й ноги, завмри на 2 секунди, шия в лінії зі спиною.'], ['Сніговий янгол', 'Лежачи на животі, підніми груди й веди прямі руки від стегон до голови й назад.'], ['Y-T-W', 'Підніми груди й по черзі склади руки літерами Y, T і W. Одна серія це 1 повтор.']] },
  { id: 'abs', n: 'Прес', d: 'A', s: 3, lo: 10, hi: 20, v: [['Скручування', 'Поперек притиснутий до підлоги, піднімай лише лопатки, шию не тягни руками.'], ['Велосипед', 'Лікоть до протилежного коліна, повільно, поперек притиснутий.'], ['Підйом ніг', 'Лежачи, опускай прямі ноги, поки поперек не відривається від підлоги.'], ['Складка', 'Одночасно підніми корпус і ноги, торкнись гомілок.']] },
  { id: 'bridge', n: 'Сідничний міст', d: 'B', s: 3, lo: 12, hi: 20, v: [['На двох ногах', 'П’яти біля таза, підніми стегна до прямої лінії, стисни сідниці.'], ['З паузою 3 секунди', 'Затримайся у верхній точці на 3 секунди.'], ['На одній нозі', 'Друга нога витягнута, таз рівний. Повтори на кожну ногу.']] },
  { id: 'plank', n: 'Планка', d: 'B', s: 3, lo: 20, hi: 60, t: 'с', v: [['З колін', 'Лікті під плечима, від колін до голови пряма лінія.'], ['На передпліччях', 'Тіло пряме, живіт напружений, дихай рівно.'], ['З торканням плечей', 'Упор на долонях, по черзі торкайся плечей, таз не хитається.']] },
  { id: 'side', n: 'Бокова планка', d: 'B', s: 2, lo: 15, hi: 45, t: 'с', v: [['З колін', 'Лікоть під плечем, підніми таз. Час на кожен бік.'], ['З прямими ногами', 'Тіло прямою лінією від стоп до голови.'], ['З піднятою ногою', 'Тримай верхню ногу піднятою.']] },
  { id: 'bug', n: '«Мертвий жук»', d: 'B', s: 2, lo: 8, hi: 12, v: [['Лише ноги', 'Лежачи на спині, ноги під 90°. По черзі торкайся підлоги п’ятою, поперек притиснутий.'], ['Рука і нога', 'Опускай протилежні руку й ногу одночасно, повільно.']] },
  { id: 'calf', n: 'Підйом на носки', d: 'B', s: 2, lo: 15, hi: 25, v: [['На двох ногах', 'Піднімись високо, затримайся на секунду, повільно опустись.'], ['На одній нозі', 'Тримайся за стіну для рівноваги. Повтори на кожну ногу.']] },
  { id: 'mob', n: 'Розтяжка', d: 'B', s: 1, lo: 120, hi: 240, t: 'с', v: [['Шия, груди, стегна', 'По 30 секунд: нахили голови, руки в замку за спиною, випад з опущеним коліном, нахил до прямих ніг.']] }
];
const FIT = { A: ['Сила', 25], B: ['Корпус і розтяжка', 15] };
