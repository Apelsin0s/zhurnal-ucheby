// Economics, Vistula University. "# предмет ; ECTS ; источник" и под ним темы: "тема | что освоить | задание".
// Строка "=" после тем: термины "английский:українська" для карточек. Одна тема = 2 учебных дня по 2 часа.
const OS = 'OpenStax ';
COURSE.ec = { name: 'Экономика', levels: [
{ id: '1', name: 'Семестр 1', words: 60, check: 'Тест по каждому предмету на 75%', skills: ['Решаю производные и нахожу максимум прибыли', 'Объясняю на графике, как меняется цена', 'Считаю приведённую и будущую стоимость денег', 'Строю в Excel таблицу с формулами и графиком', 'Объясняю на английском 60 базовых терминов'],
s: `# Mathematics in Social Sciences ; 4 ; ${OS}College Algebra и Calculus Volume 1, Khan Academy
Algebra review: equations, inequalities, powers | Преобразования, проценты, логарифмы, степени | Реши 15 уравнений и 5 задач на проценты
Functions and graphs | Линейная, квадратичная, степенная, показательная функции, наклон | Построй графики спроса и предложения по 3 уравнениям
Sequences, limits, continuity | Прогрессии, предел, непрерывность, число e | Посчитай 10 пределов и сумму вклада за 10 лет
Derivatives | Правила дифференцирования, производная как предельная величина | Найди предельные издержки и доход для 5 функций
Optimisation | Экстремумы, вторая производная, максимум прибыли | Реши 5 задач на максимум прибыли
Matrices and linear systems | Действия с матрицами, определитель, метод Гаусса | Реши 4 системы, одну в Excel
Functions of two variables, integrals | Частные производные, метод Лагранжа, площадь под кривой | Посчитай излишек потребителя через интеграл
= derivative:похідна;slope:нахил;equation:рівняння;inequality:нерівність;matrix:матриця;constraint:обмеження;integral:інтеграл;growth rate:темп зростання
# Introduction to Economics ; 8 ; ${OS}Principles of Economics 3e, главы 1-8 и 19-24
Scarcity, choice, opportunity cost | Ограниченность, альтернативная стоимость, кривая производственных возможностей | Разбери 3 своих решения через альтернативную стоимость
Demand and supply | Кривые, равновесие, сдвиги и движение вдоль кривой | Нарисуй 6 ситуаций со сдвигом кривых
Market interventions and elasticity | Потолок и пол цены, налог, эластичность | Посчитай эластичность по 5 примерам
Comparative advantage and trade | Абсолютное и сравнительное преимущество, выгода от обмена | Реши 3 задачи на специализацию двух стран
Market failure and government | Внешние эффекты, общественные блага, монополия | Опиши провал рынка в своём городе, 200 слов
Measuring the economy: GDP, CPI, unemployment | ВВП, индекс цен, уровень безработицы | Сравни Польшу и Украину по 3 показателям с сайта Eurostat или World Bank
Economic systems and schools of thought | Классики, Кейнс, монетаристы, институционалисты | Таблица: 4 школы, главная идея, рецепт от кризиса
= scarcity:обмеженість ресурсів;opportunity cost:альтернативна вартість;supply:пропозиція;demand:попит;equilibrium:рівновага;elasticity:еластичність;comparative advantage:порівняльна перевага;externality:зовнішній ефект;public good:суспільне благо;unemployment:безробіття
# Introduction to Finance ; 5 ; ${OS}Principles of Finance, главы 1-8
Financial system and institutions | Банки, биржи, центральный банк, регуляторы | Схема: как деньги вкладчика попадают к фирме
Time value of money | Простые и сложные проценты, PV и FV | Реши 10 задач на PV и FV в Excel
Bonds and stocks | Облигация, купон, доходность, акция, дивиденд | Оцени одну облигацию и одну акцию
Risk and return | Ожидаемая доходность, стандартное отклонение, диверсификация | Сравни риск двух активов по данным за год
Public and personal finance | Бюджет государства, налоги, личный бюджет | Составь свой бюджет на 6 месяцев
= interest rate:відсоткова ставка;present value:теперішня вартість;future value:майбутня вартість;bond:облігація;share:акція;yield:дохідність;liquidity:ліквідність;loan:позика;securities:цінні папери;central bank:центральний банк
# Introduction to Management ; 4 ; ${OS}Principles of Management
Managers and functions of management | Планирование, организация, мотивация, контроль; роли по Минцбергу | Опиши работу знакомого менеджера по 4 функциям
Planning and strategy | Миссия, цели SMART, SWOT, пять сил Портера | SWOT для Vistula или любимой компании
Organisation and structure | Линейная, функциональная, матричная структура, делегирование | Нарисуй структуру реальной компании
Motivation, leadership, control | Маслоу, Герцберг, стили лидерства, KPI | Кейс: как поднять мотивацию команды, 250 слов
= management:управління;goal:ціль;strategy:стратегія;leadership:лідерство;employee:працівник;delegation:делегування;stakeholder:зацікавлена сторона;performance:результативність
# Digital Skills and Tools ; 2 ; Microsoft Learn: Excel, Word, PowerPoint
Spreadsheets | Формулы, ссылки, ЕСЛИ, ВПР или XLOOKUP, сводные таблицы | Таблица личных расходов со сводной и графиком
Documents, presentations, sources | Стили, оглавление, ссылки, поиск в Google Scholar | Документ на 2 страницы с оглавлением и 3 источниками
= spreadsheet:електронна таблиця;cell:клітинка;pivot table:зведена таблиця;chart:діаграма;reference:посилання
# Artificial Intelligence and Intellectual Property Protection ; 2 ; WIPO: What is Intellectual Property?, AI Act Евросоюза
AI in study and business | Как работают языковые модели, ошибки, проверка фактов, честное использование | Проверь 5 утверждений ИИ по источникам
Copyright, patents, trademarks | Авторское право, патент, товарный знак, лицензии, плагиат, AI Act | Разбери спор об авторстве работы, созданной ИИ
= intellectual property:інтелектуальна власність;copyright:авторське право;patent:патент;trademark:торговельна марка;plagiarism:плагіат` },
{ id: '2', name: 'Семестр 2', words: 130, check: 'Тест по каждому предмету на 75%', skills: ['Считаю среднее, дисперсию, корреляцию и объясняю их', 'Решаю задачи на выбор потребителя и издержки фирмы', 'Составляю проводки, баланс и отчёт о прибыли', 'Читаю простой договор и нахожу риски', 'Планирую проект с диаграммой Ганта'],
s: `# Quantitative Methods and Basics of Statistics ; 5 ; ${OS}Introductory Business Statistics, главы 1-6
Data and sampling | Типы данных, шкалы, генеральная совокупность и выборка | Опиши переменные в реальном наборе данных
Describing data | Среднее, медиана, дисперсия, квартили, графики | Полное описание 30 чисел в Excel
Probability | События, условная вероятность, формула Байеса | Реши 10 задач на вероятность
Random variables and distributions | Биномиальное, Пуассона, ожидание | Посчитай 6 вероятностей вручную и в Excel
Normal distribution | z-оценка, правило трёх сигм, таблица | Реши 8 задач с z-оценкой
Correlation and index numbers | Корреляция, индексы цен, временные ряды | Посчитай корреляцию двух показателей и объясни её
= mean:середнє;median:медіана;variance:дисперсія;standard deviation:стандартне відхилення;sample:вибірка;population:генеральна сукупність;probability:ймовірність;distribution:розподіл;correlation:кореляція
# Microeconomics I ; 4 ; ${OS}Principles of Economics 3e, главы 5-11; Varian, Intermediate Microeconomics
Consumer choice and utility | Полезность, бюджетное ограничение, кривые безразличия | Реши 4 задачи на оптимальный выбор
Income and substitution effects | Нормальные и инфериорные товары, эффект Гиффена | Разложи изменение цены на два эффекта на графике
Elasticities in depth | Эластичность по цене, доходу, перекрёстная, выручка | Посчитай эластичность и дай совет фирме
Production | Производственная функция, предельный продукт, отдача от масштаба | Таблица и график предельного продукта
Costs | Постоянные, переменные, средние, предельные издержки | Построй кривые издержек в Excel
Perfect competition | Условие P = MC, точка закрытия, долгосрочное равновесие | Реши 5 задач на прибыль фирмы
Monopoly | MR = MC, потери общества, ценовая дискриминация | Сравни монополию и конкуренцию на одном графике
= utility:корисність;budget constraint:бюджетне обмеження;indifference curve:крива байдужості;marginal cost:граничні витрати;fixed cost:постійні витрати;variable cost:змінні витрати;revenue:виторг;profit:прибуток;returns to scale:віддача від масштабу
# Introduction to Accounting, Accountant in Business ; 5 ; ${OS}Principles of Accounting, Volume 1; программа ACCA BT
Role of accounting and the accounting equation | Активы = обязательства + капитал, пользователи отчётности | Разнеси 15 статей по группам
Double entry | Дебет, кредит, счета, журнал | Сделай 15 проводок
Adjustments and trial balance | Начисление, амортизация, оборотная ведомость | Составь оборотную ведомость фирмы
Balance sheet and income statement | Структура отчётов, связь между ними | Составь два отчёта по 12 операциям
Cash flow statement and ratios | Денежный поток, ликвидность, рентабельность | Посчитай 6 коэффициентов реальной компании
Costs for decisions | Точка безубыточности, маржинальный доход | Найди точку безубыточности кофейни
Accountant in business: governance and ethics | Структура бизнеса, внутренний контроль, этика, мошенничество | Кейс об этической дилемме бухгалтера
= assets:активи;liabilities:зобов’язання;equity:власний капітал;debit:дебет;credit:кредит;depreciation:амортизація;balance sheet:баланс;income statement:звіт про прибутки та збитки;cash flow:грошовий потік;break-even point:точка беззбитковості
# Business Law ; 4 ; Конспект лекций, biznes.gov.pl (английская версия)
Legal system and sources of law | Право Польши и ЕС, иерархия актов | Схема источников права
Contracts | Оферта, акцепт, недействительность, ответственность | Найди 5 рисков в образце договора
Forms of business in Poland | JDG, spółka z o.o., spółka akcyjna, регистрация в CEIDG и KRS | Выбери форму для своего стартапа и обоснуй
Labour, consumer and competition law | Umowa o pracę, zlecenie, права потребителя, UOKiK | Сравни трудовой договор и zlecenie
= contract:договір;liability:відповідальність;party:сторона договору;breach:порушення;limited liability company:товариство з обмеженою відповідальністю;consumer rights:права споживача;employment contract:трудовий договір
# Behavioral Economics ; 3 ; Kahneman, Thinking, Fast and Slow; Thaler и Sunstein, Nudge
Bounded rationality and heuristics | Система 1 и 2, якорь, доступность, репрезентативность | Найди 5 искажений в своих покупках
Prospect theory | Неприятие потерь, точка отсчёта, фрейминг | Проведи мини-опрос на 10 человек
Nudges, fairness, self-control | Подталкивание, ментальный учёт, игра «Ультиматум» | Придумай nudge для кампуса, 200 слов
= bias:упередження;heuristic:евристика;loss aversion:неприйняття втрат;framing:фреймінг;nudge:підштовхування;bounded rationality:обмежена раціональність
# Introduction to Project Management ; 3 ; PMBOK Guide, Scrum Guide
Project life cycle and scope | Цели, устав, WBS, стейкхолдеры | Устав проекта «подготовка к университету»
Schedule, budget, risk | Критический путь, диаграмма Ганта, реестр рисков | Диаграмма Ганта в Excel и 8 рисков
Agile and Scrum | Спринт, бэклог, роли, Kanban | Веди неделю учёбы на доске Kanban
= scope:обсяг проєкту;deadline:кінцевий термін;milestone:ключова віха;risk:ризик;critical path:критичний шлях;deliverable:результат проєкту
# IT Tools in Business ; 2 ; Microsoft Learn: Power BI, Power Query
Data cleaning and analysis in Excel | Power Query, продвинутые формулы, условное форматирование | Очисти набор данных на 200 строк
Databases and dashboards | Таблицы и связи, основы SQL, Power BI | Панель из 3 графиков
= database:база даних;query:запит;dashboard:інформаційна панель;data cleaning:очищення даних` },
{ id: '3', name: 'Семестр 3', words: 190, check: 'Тест по каждому предмету на 75%', skills: ['Объясняю модели AD-AS и IS-LM на графике', 'Проверяю гипотезы и строю доверительные интервалы', 'Считаю аннуитет и график погашения кредита', 'Решаю игры и нахожу равновесие Нэша', 'Представляю бизнес-идею за 5 минут на английском'],
s: `# Macroeconomics I ; 4 ; ${OS}Principles of Economics 3e, главы 19-31; Mankiw, Macroeconomics
National accounts | ВВП тремя методами, реальный и номинальный, дефлятор | Посчитай реальный ВВП и дефлятор
Economic growth | Производительность, капитал, модель Солоу | Сравни рост Польши и Украины с 1990 года
Labour market | Виды безработицы, NAIRU, участие в рабочей силе | Разбор данных о безработице, 200 слов
Money and banking | Функции денег, мультипликатор, центральный банк | Реши 5 задач на денежный мультипликатор
Inflation | Причины, издержки, уравнение обмена, кривая Филлипса | Объясни инфляцию в Польше 2021-2024 годов
Aggregate demand and supply | AD-AS, шоки, фискальная и монетарная политика | Покажи на графике 5 шоков и ответ политики
= gross domestic product:валовий внутрішній продукт;inflation:інфляція;deflator:дефлятор;fiscal policy:фіскальна політика;monetary policy:монетарна політика;aggregate demand:сукупний попит;aggregate supply:сукупна пропозиція;business cycle:діловий цикл;recession:рецесія
# Mathematical Statistics ; 3 ; ${OS}Introductory Business Statistics, главы 7-13
Sampling distributions and CLT | Центральная предельная теорема, стандартная ошибка | Проверь теорему симуляцией в Excel
Point and interval estimation | Свойства оценок, доверительный интервал | Построй 5 доверительных интервалов
Hypothesis testing | H0 и H1, p-value, ошибки I и II рода | Проверь 5 гипотез о среднем
Comparing groups | t-тест, хи-квадрат, дисперсионный анализ | Сравни две группы данных
Simple regression | Метод наименьших квадратов, R², значимость | Построй регрессию по 30 точкам
= confidence interval:довірчий інтервал;null hypothesis:нульова гіпотеза;significance level:рівень значущості;estimator:оцінювач;standard error:стандартна похибка;p-value:p-значення
# Microeconomics II ; 3 ; Varian, Intermediate Microeconomics
Oligopoly and game theory | Дилемма заключённого, равновесие Нэша, Курно, Бертран | Реши 5 игр и задачу Курно
Monopolistic competition and pricing | Дифференциация, двухчастный тариф, пакеты | Разбери ценообразование Netflix или Spotify
Factor markets | Спрос на труд, рента, капитал, минимальная зарплата | Покажи эффект минимальной зарплаты на графике
Asymmetric information and welfare | Отбор, моральный риск, эффективность по Парето | Объясни рынок подержанных авто, 200 слов
= game theory:теорія ігор;Nash equilibrium:рівновага Неша;oligopoly:олігополія;asymmetric information:асиметрична інформація;moral hazard:моральний ризик;adverse selection:несприятливий відбір;welfare:добробут
# Financial Mathematics ; 2 ; ${OS}Principles of Finance, главы 7-10
Interest and effective rates | Номинальная и эффективная ставка, непрерывное начисление | Сравни 4 вклада по эффективной ставке
Annuities and loan repayment | Аннуитет, перпетуитет, график погашения | График погашения ипотеки в Excel
Bond pricing and investment evaluation | Цена облигации, дюрация, NPV, IRR | Оцени 3 проекта по NPV и IRR
= annuity:ануїтет;discount rate:ставка дисконтування;net present value:чиста теперішня вартість;internal rate of return:внутрішня норма дохідності;repayment:погашення
# Entrepreneurship ; 3 ; ${OS}Entrepreneurship
Opportunity and idea validation | Проблема клиента, интервью, MVP | Возьми интервью у 5 возможных клиентов
Business model | Business Model Canvas, юнит-экономика | Заполни Canvas для своей идеи
Financing and pitch | Источники денег, инвесторы, гранты ЕС, питч | Питч на 5 минут, 8 слайдов
= entrepreneur:підприємець;startup:стартап;venture capital:венчурний капітал;business plan:бізнес-план;value proposition:ціннісна пропозиція
# Presentation and Interpretation of Research Results ; 2 ; Knaflic, Storytelling with Data
Choosing and designing charts | Тип графика, оси, ошибки, цвет | Исправь 3 плохих графика
Interpreting and presenting results | От числа к выводу, структура отчёта, речь | Отчёт на 2 страницы и доклад на 5 минут
= findings:результати дослідження;axis:вісь;trend:тенденція;conclusion:висновок
# Introduction to Cyber Security ; 3 ; ENISA, курсы Cisco Networking Academy
Threats and personal security | Фишинг, вредоносные программы, пароли, 2FA | Включи 2FA и проверь свои аккаунты
Security in organisations | Конфиденциальность, целостность, доступность, GDPR, инциденты | План действий фирмы при утечке данных
= threat:загроза;breach of data:витік даних;encryption:шифрування;vulnerability:вразливість;authentication:автентифікація` },
{ id: '4', name: 'Семестр 4', words: 240, check: 'Тест по каждому предмету на 75%', skills: ['Строю множественную регрессию и читаю её таблицу', 'Объясняю модель IS-LM и политику в открытой экономике', 'Объясняю валютный курс и платёжный баланс', 'Составляю план исследования с вопросом и методом', 'Читаю научную статью и пересказываю её за 3 минуты'],
s: `# Introduction to Econometrics ; 4 ; Wooldridge, Introductory Econometrics, главы 1-7; программа gretl
What econometrics does; data types | Модель, перекрёстные, временные и панельные данные | Установи gretl и открой учебный набор данных
Simple linear regression | МНК, интерпретация коэффициентов, R² | Регрессия зарплаты на образование
Multiple regression | Смысл «при прочих равных», смещение из-за пропущенной переменной | Добавь 3 переменные и сравни результаты
Inference | t-тест, F-тест, доверительные интервалы | Проверь значимость модели
Dummy variables and functional form | Фиктивные переменные, логарифмы, взаимодействия | Оцени разрыв в зарплатах с логарифмом
Diagnostics | Гетероскедастичность, мультиколлинеарность, автокорреляция | Проведи 3 теста и исправь модель
= regression:регресія;coefficient:коефіцієнт;dependent variable:залежна змінна;independent variable:незалежна змінна;error term:випадкова похибка;omitted variable bias:зміщення через пропущену змінну;heteroskedasticity:гетероскедастичність;dummy variable:фіктивна змінна
# Macroeconomics II ; 4 ; Mankiw, Macroeconomics; Blanchard, Macroeconomics
IS-LM model | Товарный и денежный рынок, политика | Реши 4 задачи и покажи сдвиги
Open economy | Mundell-Fleming, режимы курса | Сравни политику при плавающем и фиксированном курсе
Expectations, consumption, investment | Кейнс, перманентный доход, роль ожиданий | Почему люди сберегают: 250 слов
Debt, crises, stabilisation policy | Госдолг, правила ЕС, кризисы 2008 и 2020 годов | Разбор одного кризиса на 1 страницу
= government debt:державний борг;exchange rate:валютний курс;consumption:споживання;investment:інвестиції;savings:заощадження;budget deficit:дефіцит бюджету
# World Economy I ; 3 ; Krugman, Obstfeld, Melitz, International Economics; WTO, IMF
Globalisation and trade patterns | Структура мировой торговли, цепочки стоимости | Карта торговли Польши: 5 главных партнёров
Trade theory | Рикардо, Хекшер-Олин, эффект масштаба | Реши 3 задачи и сравни теории
Trade policy and integration | Тарифы, квоты, ВТО, этапы интеграции ЕС | Покажи эффект тарифа на графике
Balance of payments and capital flows | Счета платёжного баланса, ПИИ, МВФ | Разбери платёжный баланс одной страны
= tariff:мито;quota:квота;export:експорт;import:імпорт;balance of payments:платіжний баланс;foreign direct investment:прямі іноземні інвестиції;supply chain:ланцюг постачання
# Research Methods ; 4 ; Bryman, Business Research Methods
Research question and literature | Проблема, вопрос, гипотеза, обзор литературы, APA | Вопрос исследования и 8 источников
Quantitative and qualitative methods | Опрос, интервью, эксперимент, выборка, анкета | Анкета на 12 вопросов
Research design and ethics | План, надёжность, валидность, согласие участников | План исследования на 2 страницы
= research question:дослідницьке питання;literature review:огляд літератури;survey:опитування;questionnaire:анкета;validity:валідність;reliability:надійність
# Innovation and International Technology Transfer ; 2 ; OECD Oslo Manual, WIPO
Innovation types and systems | Продуктовая и процессная инновация, S-кривая, экосистемы | Разбери инновацию одной польской компании
Technology transfer | Лицензия, франшиза, совместное предприятие, спин-офф | Выбери способ выхода технологии на рынок
= innovation:інновація;technology transfer:трансфер технологій;licence:ліцензія;joint venture:спільне підприємство
# Intercultural Communication ; 3 ; Hofstede Insights; Meyer, The Culture Map
Culture dimensions | Модели Хофстеде и Холла, стереотипы | Сравни Украину, Польшу и Японию по 4 измерениям
Communication and negotiation across cultures | Высокий и низкий контекст, конфликт, переговоры | Сценарий переговоров с японской фирмой
= negotiation:переговори;value:цінність;awareness:обізнаність;stereotype:стереотип` },
{ id: 'R', sh: 'П', name: 'Повторение перед учёбой', words: 240, check: 'Четыре пробных экзамена на 75%', skills: ['Сдал пробный экзамен по семестру 1', 'Сдал пробный экзамен по семестру 2', 'Сдал пробный экзамен по семестру 3', 'Сдал пробный экзамен по семестру 4', 'Знаю свои слабые темы и план работы с ними'],
s: `# Итоговое повторение ;  ; Твои конспекты и карточки
Mathematics review | Производные, оптимизация, матрицы | Реши 20 задач на время
Introduction to Economics review | Спрос, предложение, провалы рынка, показатели | Объясни 10 графиков вслух
Finance and financial mathematics review | PV, FV, аннуитет, облигации, NPV | 15 задач в Excel без подсказок
Management and projects review | Функции, стратегия, мотивация, проект | Один большой кейс
Mock exam: semester 1 | Все предметы семестра 1 | Экзамен на 90 минут и разбор ошибок
Statistics review | Вероятность, распределения, гипотезы, регрессия | 20 задач на время
Microeconomics review | Потребитель, фирма, структуры рынка, игры | 15 задач и 8 графиков
Accounting and law review | Проводки, отчёты, коэффициенты, договоры | Полный цикл учёта маленькой фирмы
Mock exam: semester 2 | Все предметы семестра 2 | Экзамен на 90 минут и разбор ошибок
Macroeconomics review | AD-AS, IS-LM, деньги, рост, открытая экономика | Объясни 8 моделей вслух
Mock exam: semester 3 | Все предметы семестра 3 | Экзамен на 90 минут и разбор ошибок
Econometrics review | Регрессия, выводы, диагностика | Мини-исследование в gretl на 3 страницы
Mock exam: semester 4 | Все предметы семестра 4 | Экзамен на 90 минут и разбор ошибок
Weak topics and first week plan | Самые слабые темы по тестам | План первых двух недель в университете` },
{ id: '5', name: 'Семестр 5', words: 290, check: 'Тест по каждому предмету на 75%', skills: ['Строю модель временного ряда и прогноз', 'Оцениваю компанию и инвестиционный проект', 'Провожу анализ рынка с выводами', 'Объясняю процесс найма и оценки персонала', 'Имею тему и план дипломной работы'],
s: `# Econometrics ; 3 ; Wooldridge, Introductory Econometrics, главы 8-17
Heteroskedasticity and specification | Робастные ошибки, тест RESET | Исправь модель из семестра 4
Time series basics | Тренд, сезонность, стационарность | Разложи ряд ВВП Польши
Autocorrelation and dynamic models | Лаги, ADL, тест Дарбина-Уотсона | Модель инфляции с лагами
Panel data and instrumental variables | Фиксированные эффекты, эндогенность, инструменты | Разбор одной статьи с инструментом
Binary outcomes and forecasting | Логит, пробит, ошибка прогноза | Прогноз на 4 квартала
= time series:часовий ряд;stationarity:стаціонарність;lag:лаг;panel data:панельні дані;endogeneity:ендогенність;forecast:прогноз
# Corporate Finance, Financial Management ; 5 ; ${OS}Principles of Finance, главы 5-6 и 11-20
Financial statement analysis | Коэффициенты, DuPont, сравнение с отраслью | Анализ компании с Варшавской биржи
Capital budgeting | NPV, IRR, окупаемость, анализ чувствительности | Оцени проект с 3 сценариями
Cost of capital | WACC, CAPM, бета | Посчитай WACC компании
Capital structure and dividends | Рычаг, Модильяни-Миллер, дивиденды | Заём или акции: совет фирме
Working capital and valuation | Оборотный капитал, DCF, мультипликаторы | Оцени компанию двумя способами
= cost of capital:вартість капіталу;leverage:фінансовий важіль;dividend:дивіденд;working capital:оборотний капітал;valuation:оцінка вартості;capital budgeting:бюджетування капіталу
# World Economy II ; 2 ; Krugman, Obstfeld, Melitz; отчёты МВФ и Всемирного банка
Exchange rates and monetary systems | Паритет, Бреттон-Вудс, зона евро | Стоит ли Польше вводить евро: 250 слов
Development and inequality | Бедность, помощь, институты, миграция | Сравни развитие двух стран
Global challenges | Энергия, климат, геополитика, цепочки поставок | Доклад на 5 минут
= currency:валюта;inequality:нерівність;emerging market:ринок, що розвивається;migration:міграція
# Human Resources Management ; 3 ; Armstrong, Handbook of HRM Practice
Recruitment and selection | Описание должности, интервью, отбор | Вакансия и 10 вопросов интервью
Training, appraisal, pay | Обучение, оценка, системы оплаты | Система оценки для отдела продаж
Employment relations and diversity | Вовлечённость, профсоюзы, разнообразие | Кейс о конфликте в команде
= recruitment:набір персоналу;training:навчання;salary:заробітна плата;appraisal:оцінювання;turnover:плинність кадрів
# Market Analysis ; 2 ; ${OS}Principles of Marketing
Market size and segmentation | TAM, SAM, SOM, сегменты, позиционирование | Оцени объём рынка для своей идеи
Competitor and customer analysis | Конкуренты, поведение покупателя, опросы | Таблица 5 конкурентов
Market report | Данные, выводы, рекомендации | Отчёт на 3 страницы
= market share:частка ринку;segmentation:сегментація;competitor:конкурент;customer:клієнт
# Diploma Seminar 1 ; 5 ; Правила дипломных работ Vistula
Topic and thesis plan | Тема, цель, гипотеза, структура | Предложи 3 темы и план лучшей
Literature review for the thesis | Поиск, менеджер ссылок Zotero, цитирование | Обзор 10 источников на 3 страницы
= thesis:дипломна робота;supervisor:науковий керівник;hypothesis:гіпотеза` },
{ id: '6', name: 'Семестр 6', words: 330, check: 'Тест по предметам и пробная защита', skills: ['Объясняю демографические тренды и пенсионную систему', 'Разбираю цифровую стратегию компании', 'Читаю нефинансовый отчёт по ESRS', 'Имею черновик дипломной работы', 'Отвечаю на вопросы устного экзамена'],
s: `# Demography and Social Policy ; 4 ; Eurostat, ZUS, отчёты ОЭСР
Population structure and trends | Рождаемость, смертность, пирамида возрастов | Сравни пирамиды Польши и Японии
Ageing and pensions | Демографическая нагрузка, пенсии, ZUS | Хватит ли пенсий: 250 слов
Social policy instruments | Пособия, 800+, здравоохранение, модели государства | Сравни две страны ЕС
Migration and labour market | Причины, интеграция, эффект для экономики | Разбор данных об украинцах на рынке труда Польши
= birth rate:народжуваність;ageing:старіння населення;pension:пенсія;social security:соціальне забезпечення;benefit:соціальна допомога
# Digital Transformation in Economy ; 3 ; OECD Digital Economy Outlook, индекс DESI
Digital economy and platforms | Сетевые эффекты, данные, платформы | Разбери модель Allegro
Technologies in business | ИИ, облако, автоматизация, интернет вещей | План цифровизации малого бизнеса
Policy and future of work | DSA, DMA, рынок труда, цифровой разрыв | Эссе о будущем одной профессии
= platform:платформа;network effect:мережевий ефект;automation:автоматизація;digital divide:цифровий розрив
# Sustainable Business and Non-Financial Reporting ; 4 ; ESRS, GRI, Цели устойчивого развития ООН
Sustainability and CSR | ESG, цели ООН, тройной итог | ESG-профиль компании
EU regulation | CSRD, ESRS, таксономия ЕС, двойная существенность | Матрица существенности для фирмы
Carbon footprint | Scope 1, 2, 3, снижение выбросов | Посчитай свой углеродный след
Writing a sustainability report | Структура, показатели, гринвошинг | Отчёт на 2 страницы
= sustainability:сталий розвиток;carbon footprint:вуглецевий слід;non-financial reporting:нефінансова звітність;greenwashing:зелений камуфляж;materiality:суттєвість
# Diploma Seminar 2 ; 10 ; Правила дипломных работ Vistula
Empirical part of the thesis | Данные, метод, результаты | Черновик эмпирической главы
Defence preparation | Презентация, вопросы по программе, ответы | Пробная защита на 10 минут
= defence:захист роботи;abstract:анотація;bibliography:бібліографія` } ] };

COURSE.en = { name: 'Английский', levels: [
{ id: 'B2', name: 'Экзамен ESOL B2', dur: 1, words: 800, book: 'Destination B2 или Complete First', extra: 'сборник LanguageCert B2 Communicator Practice Tests', listen: 'BBC 6 Minute English, записи пробных тестов', read: 'BBC News, статьи The Conversation, тексты пробных тестов',
 check: 'Пробный экзамен B2 на 75% и выше', skills: ['Пишу письмо и эссе за 60 минут без черновика', 'Говорю 2 минуты на незнакомую тему без пауз', 'Делаю аудирование с первого раза на 75%', 'Делаю чтение на время на 75%', 'Сдал три пробных экзамена подряд на 75%'],
 units: `Диагностика: пробный экзамен B2 и слабые места | Учёба и планы | Эссе о том, зачем мне экономика, 200 слов
Настоящие времена и state verbs | Повседневная жизнь | Письмо другу о своей неделе, 150 слов
Прошедшие времена и used to, would | Опыт и воспоминания | История из детства, 180 слов
Present Perfect и Past Simple | Работа и карьера | Письмо о приёме на работу, 180 слов
Будущее время: все способы | Планы и технологии | Статья о жизни через 20 лет
Экзамен, чтение: главная мысль и детали | Город и транспорт | Письмо в мэрию с предложением, 150 слов
Модальные глаголы: догадка, совет, обязанность | Здоровье и спорт | Письмо с советом другу
Пассив и каузатив have something done | Дом и услуги | Жалоба на плохой ремонт, 150 слов
Условные предложения 0, 1, 2 | Решения и последствия | Эссе: стоит ли переезжать, 200 слов
Условные предложения 3 и смешанные, wish | Сожаления | Письмо с извинением и объяснением
Экзамен, аудирование: короткие диалоги и заметки | Путешествия | Отзыв об отеле, 180 слов
Герундий и инфинитив | Хобби и досуг | Статья о своём увлечении
Косвенная речь и глаголы передачи речи | Новости и медиа | Пересказ интервью, 180 слов
Итог: пробный экзамен 1 | Обобщение тем | Письмо и эссе на время
Артикли, исчисляемость, количество | Еда и покупки | Отчёт о магазине, 150 слов
Относительные и причастные обороты | Люди и отношения | Портрет человека, 180 слов
Экзамен, письмо: официальное письмо | Жалобы и запросы | Два официальных письма
Сравнение: степени, as, the more | Города и страны | Сравни Лондон и Варшаву, 200 слов
Предлоги и устойчивые сочетания | Образование | Эссе: онлайн или очно, 200 слов
Фразовые глаголы, часть 1 | Быт и общение | Неформальное письмо с 8 фразовыми глаголами
Экзамен, речь: рассказ о себе и ситуации | Знакомство, услуги | Сценарий 6 диалогов
Связки и структура абзаца | Общество | Эссе «за и против», 220 слов
Словообразование: приставки и суффиксы | Наука | Статья об изобретении
Итог: пробный экзамен 2 | Обобщение тем | Письмо и эссе на время
Фразовые глаголы, часть 2 | Деньги и работа | Письмо банку, 150 слов
Инверсия и усиление: so, such, too, enough | Природа и климат | Эссе о климате, 220 слов
Экзамен, письмо: эссе и статья | Спорные темы | Эссе и статья на время
Коллокации с make, do, take, get | Бизнес | Отчёт о проекте, 180 слов
Экзамен, речь: обмен мнениями и монолог | Культура | Монолог на 2 минуты по 5 темам
Частые ошибки украиноязычных на B2 | Повторение грамматики | Правка трёх своих работ
Экзамен, чтение и аудирование на время | Повторение стратегий | Разбор ошибок по типам заданий
Итог: пробный экзамен 3 | Обобщение тем | Письмо и эссе на время
Самые слабые темы по пробным экзаменам | Повторение | Две работы на слабые темы
Итог: пробный экзамен 4 и план дня экзамена | Обобщение тем | Письмо и эссе на время` },
{ id: 'C1', sub: '', dur: 1, words: 2000, book: 'Complete Advanced или Destination C1&C2', extra: 'Academic Vocabulary in Use', listen: 'лекции Yale и LSE, подкасты The Economist, Planet Money', read: 'The Economist, Financial Times, главы учебников по экономике',
 check: 'IELTS 7.0+ или C1 Advanced', skills: ['Слушаю лекцию 45 минут и делаю связный конспект', 'Пишу академический текст с цитатами', 'Делаю презентацию на 10 минут и отвечаю на вопросы', 'Спорю вежливо и точно на семинаре', 'Читаю главу учебника за один подход'],
 units: `Инверсия и усиление | Лидерство | Речь на 2 минуты
Расщеплённые предложения: It is... that, What... is | Приоритеты | Эссе-мнение, 250 слов
Смешанные условные предложения | Экономические кризисы | Что было бы, если бы не кризис 2008 года
Осторожные формулировки: may, tend to, appear to | Исследования | Абзац с выводами по данным
Номинализация и академический стиль | Рост и развитие | Перепиши разговорный текст академически
Академическая лексика: Academic Word List, часть 1 | Университет | Резюме статьи, 200 слов
Академическая лексика: Academic Word List, часть 2 | Методы исследования | Описание метода, 200 слов
Коллокации экономики: raise, cut, soar, plunge | Рынки | Описание двух графиков
Конспект лекции: метод Корнелла | Микроэкономика | Конспект и пересказ лекции
Чтение учебника: поиск тезиса и аргумента | Макроэкономика | Резюме главы, 250 слов
Перефраз и цитирование без плагиата | Академическая честность | Три абзаца с источниками APA
Эссе: тезис, довод, контрдовод | Государство и рынок | Эссе, 350 слов
Фразовые глаголы в деловой речи | Переговоры | Диалог на переговорах
Деловая переписка с преподавателем и деканатом | Университетская жизнь | Четыре письма
Презентация: структура и переходы | Бизнес-идея | Презентация на 7 минут
Семинар: согласие, возражение, уточнение | Спорные темы экономики | 15 фраз и запись дискуссии
Произношение: ударение, слитность, интонация | Публичная речь | Запись 3 минут и разбор
Идиомы и метафоры в прессе | Финансы | Пересказ статьи The Economist
Сложные предлоги и управление | Право и договоры | Разбор пункта договора
Слова с близким значением и регистр | Маркетинг | Один текст в двух стилях
Описание данных: тренды, доли, сравнения | Статистика | Отчёт по данным, 300 слов
Пунктуация и редактура | Письменная работа | Правка трёх своих текстов
Аудирование разных акцентов | Глобальная экономика | Конспекты трёх выступлений
Обзор литературы и отчёт | Исследовательский проект | Мини-отчёт, 500 слов
Итог C1: пробный экзамен целиком | Обобщение тем | Разбор ошибок и план поддержки` } ] };

const AWL = `analyse:аналізувати;approach:підхід;assess:оцінювати;assume:припускати;available:доступний;benefit:користь, вигода;concept:поняття;consistent:послідовний;constitute:становити;context:контекст;derive:виводити, походити;distribute:розподіляти;estimate:оцінювати, оцінка;evidence:докази;factor:чинник;identify:визначати;imply:означати, передбачати;indicate:вказувати;involve:передбачати, залучати;issue:питання, проблема;major:основний;occur:траплятися;policy:політика (курс дій);principle:принцип;require:вимагати;significant:значущий;similar:подібний;source:джерело;structure:структура;vary:різнитися;affect:впливати на;achieve:досягати;acquire:набувати;appropriate:доречний;consequence:наслідок;considerable:значний;evaluate:оцінювати;maintain:підтримувати;obtain:отримувати;whereas:тоді як`;
