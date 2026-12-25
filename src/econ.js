// Economics, Vistula University. "# subject ; ECTS ; source", then topics: "topic | what to master | task".
// The "=" line: card terms "English:українська". One topic = 2 study days, 2 hours each.
const OS = 'OpenStax ';
COURSE.ec = { name: 'Економіка', levels: [
{ id: '1', name: 'Семестр 1', words: 60, check: 'Тест із кожного предмета на 75%', skills: ['Розв’язую похідні й знаходжу максимум прибутку', 'Пояснюю на графіку, як змінюється ціна', 'Рахую теперішню і майбутню вартість грошей', 'Будую в Excel таблицю з формулами і графіком', 'Пояснюю англійською 60 базових термінів'],
s: `# Mathematics in Social Sciences ; 4 ; ${OS}College Algebra and Calculus Volume 1, Khan Academy
Algebra review: equations, inequalities, powers | Algebraic manipulation, percentages, logarithms, powers | Solve 15 equations and 5 percentage problems
Functions and graphs | Linear, quadratic, power and exponential functions, slope | Plot demand and supply curves from 3 equations
Sequences, limits, continuity | Progressions, limits, continuity, the number e | Calculate 10 limits and the value of a deposit after 10 years
Derivatives | Differentiation rules, the derivative as a marginal quantity | Find marginal cost and marginal revenue for 5 functions
Optimisation | Extrema, the second derivative, profit maximisation | Solve 5 profit maximisation problems
Matrices and linear systems | Matrix operations, determinant, Gaussian elimination | Solve 4 systems, one of them in Excel
Functions of two variables, integrals | Partial derivatives, the Lagrange method, area under a curve | Calculate consumer surplus with an integral
= derivative:похідна;slope:нахил;equation:рівняння;inequality:нерівність;matrix:матриця;constraint:обмеження;integral:інтеграл;growth rate:темп зростання
# Introduction to Economics ; 8 ; ${OS}Principles of Economics 3e, chapters 1-8 and 19-24
Scarcity, choice, opportunity cost | Scarcity, opportunity cost, the production possibilities frontier | Analyse 3 of your own decisions using opportunity cost
Demand and supply | Curves, equilibrium, shifts versus movements along a curve | Draw 6 situations in which the curves shift
Market interventions and elasticity | Price ceiling and price floor, tax, elasticity | Calculate elasticity for 5 examples
Comparative advantage and trade | Absolute and comparative advantage, gains from trade | Solve 3 problems on the specialisation of two countries
Market failure and government | Externalities, public goods, monopoly | Describe a market failure in your city, 200 words
Measuring the economy: GDP, CPI, unemployment | GDP, price index, unemployment rate | Compare Poland and Ukraine on 3 indicators using Eurostat or World Bank data
Economic systems and schools of thought | Classical, Keynesian, monetarist and institutional economists | Table: 4 schools, main idea, remedy for a crisis
= scarcity:обмеженість ресурсів;opportunity cost:альтернативна вартість;supply:пропозиція;demand:попит;equilibrium:рівновага;elasticity:еластичність;comparative advantage:порівняльна перевага;externality:зовнішній ефект;public good:суспільне благо;unemployment:безробіття
# Introduction to Finance ; 5 ; ${OS}Principles of Finance, chapters 1-8
Financial system and institutions | Banks, stock exchanges, the central bank, regulators | Diagram: how a saver's money reaches a firm
Time value of money | Simple and compound interest, PV and FV | Solve 10 PV and FV problems in Excel
Bonds and stocks | Bond, coupon, yield, share, dividend | Value one bond and one share
Risk and return | Expected return, standard deviation, diversification | Compare the risk of two assets using one year of data
Public and personal finance | Government budget, taxes, personal budget | Make your own 6-month budget
= interest rate:відсоткова ставка;present value:теперішня вартість;future value:майбутня вартість;bond:облігація;share:акція;yield:дохідність;liquidity:ліквідність;loan:позика;securities:цінні папери;central bank:центральний банк
# Introduction to Management ; 4 ; ${OS}Principles of Management
Managers and functions of management | Planning, organising, motivating, controlling; Mintzberg's roles | Describe the work of a manager you know using the 4 functions
Planning and strategy | Mission, SMART goals, SWOT, Porter's five forces | SWOT for Vistula or a company you like
Organisation and structure | Line, functional and matrix structures, delegation | Draw the structure of a real company
Motivation, leadership, control | Maslow, Herzberg, leadership styles, KPIs | Case: how to raise team motivation, 250 words
= management:управління;goal:ціль;strategy:стратегія;leadership:лідерство;employee:працівник;delegation:делегування;stakeholder:зацікавлена сторона;performance:результативність
# Digital Skills and Tools ; 2 ; Microsoft Learn: Excel, Word, PowerPoint
Spreadsheets | Formulas, references, IF, VLOOKUP or XLOOKUP, pivot tables | A personal expenses table with a pivot table and a chart
Documents, presentations, sources | Styles, table of contents, references, searching Google Scholar | A 2-page document with a table of contents and 3 sources
= spreadsheet:електронна таблиця;cell:клітинка;pivot table:зведена таблиця;chart:діаграма;reference:посилання
# Artificial Intelligence and Intellectual Property Protection ; 2 ; WIPO: What is Intellectual Property?, the EU AI Act
AI in study and business | How language models work, their errors, fact-checking, fair use | Check 5 AI statements against sources
Copyright, patents, trademarks | Copyright, patent, trademark, licences, plagiarism, the AI Act | Analyse a dispute about who is the author of AI-made work
= intellectual property:інтелектуальна власність;copyright:авторське право;patent:патент;trademark:торговельна марка;plagiarism:плагіат` },
{ id: '2', name: 'Семестр 2', words: 130, check: 'Тест із кожного предмета на 75%', skills: ['Рахую середнє, дисперсію, кореляцію і пояснюю їх', 'Розв’язую задачі на вибір споживача й витрати фірми', 'Складаю проведення, баланс і звіт про прибутки', 'Читаю простий договір і знаходжу ризики', 'Планую проєкт із діаграмою Ганта'],
s: `# Quantitative Methods and Basics of Statistics ; 5 ; ${OS}Introductory Business Statistics, chapters 1-6
Data and sampling | Types of data, scales, population and sample | Describe the variables in a real data set
Describing data | Mean, median, variance, quartiles, charts | A full description of 30 numbers in Excel
Probability | Events, conditional probability, Bayes' formula | Solve 10 probability problems
Random variables and distributions | Binomial and Poisson distributions, expected value | Calculate 6 probabilities by hand and in Excel
Normal distribution | z-score, the three-sigma rule, the table | Solve 8 z-score problems
Correlation and index numbers | Correlation, price indices, time series | Calculate the correlation of two indicators and explain it
= mean:середнє;median:медіана;variance:дисперсія;standard deviation:стандартне відхилення;sample:вибірка;population:генеральна сукупність;probability:ймовірність;distribution:розподіл;correlation:кореляція
# Microeconomics I ; 4 ; ${OS}Principles of Economics 3e, chapters 5-11; Varian, Intermediate Microeconomics
Consumer choice and utility | Utility, budget constraint, indifference curves | Solve 4 optimal choice problems
Income and substitution effects | Normal and inferior goods, the Giffen effect | Split a price change into two effects on a graph
Elasticities in depth | Price, income and cross elasticity, revenue | Calculate elasticity and advise a firm
Production | Production function, marginal product, returns to scale | A table and a graph of marginal product
Costs | Fixed, variable, average and marginal costs | Plot cost curves in Excel
Perfect competition | The P = MC condition, shutdown point, long-run equilibrium | Solve 5 problems on a firm's profit
Monopoly | MR = MC, deadweight loss, price discrimination | Compare monopoly and competition on one graph
= utility:корисність;budget constraint:бюджетне обмеження;indifference curve:крива байдужості;marginal cost:граничні витрати;fixed cost:постійні витрати;variable cost:змінні витрати;revenue:виторг;profit:прибуток;returns to scale:віддача від масштабу
# Introduction to Accounting, Accountant in Business ; 5 ; ${OS}Principles of Accounting, Volume 1; ACCA syllabus BT
Role of accounting and the accounting equation | Assets = liabilities + equity, users of financial statements | Sort 15 items into groups
Double entry | Debit, credit, accounts, the journal | Make 15 journal entries
Adjustments and trial balance | Accruals, depreciation, trial balance | Prepare a trial balance for a firm
Balance sheet and income statement | Structure of the statements and the link between them | Prepare both statements from 12 transactions
Cash flow statement and ratios | Cash flow, liquidity, profitability | Calculate 6 ratios for a real company
Costs for decisions | Break-even point, contribution margin | Find the break-even point of a coffee shop
Accountant in business: governance and ethics | Business structure, internal control, ethics, fraud | A case on an accountant's ethical dilemma
= assets:активи;liabilities:зобов’язання;equity:власний капітал;debit:дебет;credit:кредит;depreciation:амортизація;balance sheet:баланс;income statement:звіт про прибутки та збитки;cash flow:грошовий потік;break-even point:точка беззбитковості
# Business Law ; 4 ; Lecture notes, biznes.gov.pl (English version)
Legal system and sources of law | Polish and EU law, hierarchy of legal acts | A diagram of the sources of law
Contracts | Offer, acceptance, invalidity, liability | Find 5 risks in a sample contract
Forms of business in Poland | JDG, spółka z o.o., spółka akcyjna, registration in CEIDG and KRS | Choose a form for your start-up and justify it
Labour, consumer and competition law | Umowa o pracę, zlecenie, consumer rights, UOKiK | Compare an employment contract with zlecenie
= contract:договір;liability:відповідальність;party:сторона договору;breach:порушення;limited liability company:товариство з обмеженою відповідальністю;consumer rights:права споживача;employment contract:трудовий договір
# Behavioral Economics ; 3 ; Kahneman, Thinking, Fast and Slow; Thaler and Sunstein, Nudge
Bounded rationality and heuristics | System 1 and System 2, anchoring, availability, representativeness | Find 5 biases in your own purchases
Prospect theory | Loss aversion, reference point, framing | Run a mini-survey of 10 people
Nudges, fairness, self-control | Nudging, mental accounting, the ultimatum game | Design a nudge for the campus, 200 words
= bias:упередження;heuristic:евристика;loss aversion:неприйняття втрат;framing:фреймінг;nudge:підштовхування;bounded rationality:обмежена раціональність
# Introduction to Project Management ; 3 ; PMBOK Guide, Scrum Guide
Project life cycle and scope | Goals, project charter, WBS, stakeholders | A charter for the project "getting ready for university"
Schedule, budget, risk | Critical path, Gantt chart, risk register | A Gantt chart in Excel and 8 risks
Agile and Scrum | Sprint, backlog, roles, Kanban | Run one week of study on a Kanban board
= scope:обсяг проєкту;deadline:кінцевий термін;milestone:ключова віха;risk:ризик;critical path:критичний шлях;deliverable:результат проєкту
# IT Tools in Business ; 2 ; Microsoft Learn: Power BI, Power Query
Data cleaning and analysis in Excel | Power Query, advanced formulas, conditional formatting | Clean a data set of 200 rows
Databases and dashboards | Tables and relationships, SQL basics, Power BI | A dashboard with 3 charts
= database:база даних;query:запит;dashboard:інформаційна панель;data cleaning:очищення даних` },
{ id: '3', name: 'Семестр 3', words: 190, check: 'Тест із кожного предмета на 75%', skills: ['Пояснюю моделі AD-AS та IS-LM на графіку', 'Перевіряю гіпотези й будую довірчі інтервали', 'Рахую ануїтет і графік погашення кредиту', 'Розв’язую ігри і знаходжу рівновагу Неша', 'Презентую бізнес-ідею за 5 хвилин англійською'],
s: `# Macroeconomics I ; 4 ; ${OS}Principles of Economics 3e, chapters 19-31; Mankiw, Macroeconomics
National accounts | GDP by three methods, real and nominal, the deflator | Calculate real GDP and the deflator
Economic growth | Productivity, capital, the Solow model | Compare growth in Poland and Ukraine since 1990
Labour market | Types of unemployment, NAIRU, labour force participation | Analyse unemployment data, 200 words
Money and banking | Functions of money, the multiplier, the central bank | Solve 5 money multiplier problems
Inflation | Causes, costs, the equation of exchange, the Phillips curve | Explain inflation in Poland in 2021-2024
Aggregate demand and supply | AD-AS, shocks, fiscal and monetary policy | Show 5 shocks and the policy response on a graph
= gross domestic product:валовий внутрішній продукт;inflation:інфляція;deflator:дефлятор;fiscal policy:фіскальна політика;monetary policy:монетарна політика;aggregate demand:сукупний попит;aggregate supply:сукупна пропозиція;business cycle:діловий цикл;recession:рецесія
# Mathematical Statistics ; 3 ; ${OS}Introductory Business Statistics, chapters 7-13
Sampling distributions and CLT | Central limit theorem, standard error | Check the theorem with a simulation in Excel
Point and interval estimation | Properties of estimators, confidence interval | Build 5 confidence intervals
Hypothesis testing | H0 and H1, p-value, Type I and Type II errors | Test 5 hypotheses about a mean
Comparing groups | t-test, chi-square, analysis of variance | Compare two groups of data
Simple regression | Least squares, R², significance | Fit a regression to 30 points
= confidence interval:довірчий інтервал;null hypothesis:нульова гіпотеза;significance level:рівень значущості;estimator:оцінювач;standard error:стандартна похибка;p-value:p-значення
# Microeconomics II ; 3 ; Varian, Intermediate Microeconomics
Oligopoly and game theory | Prisoner's dilemma, Nash equilibrium, Cournot, Bertrand | Solve 5 games and a Cournot problem
Monopolistic competition and pricing | Differentiation, two-part tariff, bundling | Analyse the pricing of Netflix or Spotify
Factor markets | Demand for labour, rent, capital, minimum wage | Show the effect of a minimum wage on a graph
Asymmetric information and welfare | Selection, moral hazard, Pareto efficiency | Explain the used car market, 200 words
= game theory:теорія ігор;Nash equilibrium:рівновага Неша;oligopoly:олігополія;asymmetric information:асиметрична інформація;moral hazard:моральний ризик;adverse selection:несприятливий відбір;welfare:добробут
# Financial Mathematics ; 2 ; ${OS}Principles of Finance, chapters 7-10
Interest and effective rates | Nominal and effective rate, continuous compounding | Compare 4 deposits by effective rate
Annuities and loan repayment | Annuity, perpetuity, repayment schedule | A mortgage repayment schedule in Excel
Bond pricing and investment evaluation | Bond price, duration, NPV, IRR | Evaluate 3 projects by NPV and IRR
= annuity:ануїтет;discount rate:ставка дисконтування;net present value:чиста теперішня вартість;internal rate of return:внутрішня норма дохідності;repayment:погашення
# Entrepreneurship ; 3 ; ${OS}Entrepreneurship
Opportunity and idea validation | Customer problem, interviews, MVP | Interview 5 potential customers
Business model | Business Model Canvas, unit economics | Fill in the Canvas for your own idea
Financing and pitch | Sources of money, investors, EU grants, the pitch | A 5-minute pitch, 8 slides
= entrepreneur:підприємець;startup:стартап;venture capital:венчурний капітал;business plan:бізнес-план;value proposition:ціннісна пропозиція
# Presentation and Interpretation of Research Results ; 2 ; Knaflic, Storytelling with Data
Choosing and designing charts | Chart types, axes, mistakes, colour | Fix 3 bad charts
Interpreting and presenting results | From a number to a conclusion, report structure, speaking | A 2-page report and a 5-minute talk
= findings:результати дослідження;axis:вісь;trend:тенденція;conclusion:висновок
# Introduction to Cyber Security ; 3 ; ENISA, Cisco Networking Academy courses
Threats and personal security | Phishing, malware, passwords, 2FA | Turn on 2FA and check your accounts
Security in organisations | Confidentiality, integrity, availability, GDPR, incidents | An action plan for a firm after a data breach
= threat:загроза;breach of data:витік даних;encryption:шифрування;vulnerability:вразливість;authentication:автентифікація` },
{ id: '4', name: 'Семестр 4', words: 240, check: 'Тест із кожного предмета на 75%', skills: ['Будую множинну регресію і читаю її таблицю', 'Пояснюю модель IS-LM і політику у відкритій економіці', 'Пояснюю валютний курс і платіжний баланс', 'Складаю план дослідження з питанням і методом', 'Читаю наукову статтю і переказую її за 3 хвилини'],
s: `# Introduction to Econometrics ; 4 ; Wooldridge, Introductory Econometrics, chapters 1-7; gretl software
What econometrics does; data types | The model; cross-sectional, time series and panel data | Install gretl and open a teaching data set
Simple linear regression | OLS, interpreting coefficients, R² | Regress wages on education
Multiple regression | The meaning of "other things equal", omitted variable bias | Add 3 variables and compare the results
Inference | t-test, F-test, confidence intervals | Test the significance of a model
Dummy variables and functional form | Dummy variables, logarithms, interactions | Estimate a wage gap with a logarithm
Diagnostics | Heteroskedasticity, multicollinearity, autocorrelation | Run 3 tests and fix the model
= regression:регресія;coefficient:коефіцієнт;dependent variable:залежна змінна;independent variable:незалежна змінна;error term:випадкова похибка;omitted variable bias:зміщення через пропущену змінну;heteroskedasticity:гетероскедастичність;dummy variable:фіктивна змінна
# Macroeconomics II ; 4 ; Mankiw, Macroeconomics; Blanchard, Macroeconomics
IS-LM model | The goods market and the money market, policy | Solve 4 problems and show the shifts
Open economy | Mundell-Fleming, exchange rate regimes | Compare policy under floating and fixed rates
Expectations, consumption, investment | Keynes, permanent income, the role of expectations | Why people save: 250 words
Debt, crises, stabilisation policy | Government debt, EU rules, the crises of 2008 and 2020 | A 1-page analysis of one crisis
= government debt:державний борг;exchange rate:валютний курс;consumption:споживання;investment:інвестиції;savings:заощадження;budget deficit:дефіцит бюджету
# World Economy I ; 3 ; Krugman, Obstfeld, Melitz, International Economics; WTO, IMF
Globalisation and trade patterns | Structure of world trade, value chains | A trade map of Poland: 5 main partners
Trade theory | Ricardo, Heckscher-Ohlin, economies of scale | Solve 3 problems and compare the theories
Trade policy and integration | Tariffs, quotas, the WTO, stages of EU integration | Show the effect of a tariff on a graph
Balance of payments and capital flows | Balance of payments accounts, FDI, the IMF | Analyse one country's balance of payments
= tariff:мито;quota:квота;export:експорт;import:імпорт;balance of payments:платіжний баланс;foreign direct investment:прямі іноземні інвестиції;supply chain:ланцюг постачання
# Research Methods ; 4 ; Bryman, Business Research Methods
Research question and literature | Problem, question, hypothesis, literature review, APA | A research question and 8 sources
Quantitative and qualitative methods | Survey, interview, experiment, sample, questionnaire | A 12-question questionnaire
Research design and ethics | Plan, reliability, validity, participants' consent | A 2-page research plan
= research question:дослідницьке питання;literature review:огляд літератури;survey:опитування;questionnaire:анкета;validity:валідність;reliability:надійність
# Innovation and International Technology Transfer ; 2 ; OECD Oslo Manual, WIPO
Innovation types and systems | Product and process innovation, the S-curve, ecosystems | Analyse an innovation by one Polish company
Technology transfer | Licence, franchise, joint venture, spin-off | Choose a way to bring a technology to market
= innovation:інновація;technology transfer:трансфер технологій;licence:ліцензія;joint venture:спільне підприємство
# Intercultural Communication ; 3 ; Hofstede Insights; Meyer, The Culture Map
Culture dimensions | Hofstede's and Hall's models, stereotypes | Compare Ukraine, Poland and Japan on 4 dimensions
Communication and negotiation across cultures | High and low context, conflict, negotiation | A script for negotiations with a Japanese firm
= negotiation:переговори;value:цінність;awareness:обізнаність;stereotype:стереотип` },
{ id: 'R', sh: 'П', name: 'Повторення перед навчанням', words: 240, check: 'Чотири пробні іспити на 75%', skills: ['Склав пробний іспит за семестр 1', 'Склав пробний іспит за семестр 2', 'Склав пробний іспит за семестр 3', 'Склав пробний іспит за семестр 4', 'Знаю свої слабкі теми і план роботи з ними'],
s: `# Final review ;  ; Your notes and cards
Mathematics review | Derivatives, optimisation, matrices | Solve 20 timed problems
Introduction to Economics review | Demand, supply, market failures, indicators | Explain 10 graphs aloud
Finance and financial mathematics review | PV, FV, annuity, bonds, NPV | 15 Excel problems without hints
Management and projects review | Functions, strategy, motivation, project | One big case
Mock exam: semester 1 | All semester 1 subjects | A 90-minute exam and a review of mistakes
Statistics review | Probability, distributions, hypotheses, regression | 20 timed problems
Microeconomics review | Consumer, firm, market structures, games | 15 problems and 8 graphs
Accounting and law review | Journal entries, statements, ratios, contracts | The full accounting cycle of a small firm
Mock exam: semester 2 | All semester 2 subjects | A 90-minute exam and a review of mistakes
Macroeconomics review | AD-AS, IS-LM, money, growth, open economy | Explain 8 models aloud
Mock exam: semester 3 | All semester 3 subjects | A 90-minute exam and a review of mistakes
Econometrics review | Regression, inference, diagnostics | A 3-page mini-study in gretl
Mock exam: semester 4 | All semester 4 subjects | A 90-minute exam and a review of mistakes
Weak topics and first week plan | Your weakest topics according to the tests | A plan for the first two weeks at university` },
{ id: '5', name: 'Семестр 5', words: 290, check: 'Тест із кожного предмета на 75%', skills: ['Будую модель часового ряду і прогноз', 'Оцінюю компанію та інвестиційний проєкт', 'Проводжу аналіз ринку з висновками', 'Пояснюю процес найму й оцінювання персоналу', 'Маю тему і план дипломної роботи'],
s: `# Econometrics ; 3 ; Wooldridge, Introductory Econometrics, chapters 8-17
Heteroskedasticity and specification | Robust errors, the RESET test | Fix the model from semester 4
Time series basics | Trend, seasonality, stationarity | Decompose Poland's GDP series
Autocorrelation and dynamic models | Lags, ADL, the Durbin-Watson test | An inflation model with lags
Panel data and instrumental variables | Fixed effects, endogeneity, instruments | Analyse one paper that uses an instrument
Binary outcomes and forecasting | Logit, probit, forecast error | A 4-quarter forecast
= time series:часовий ряд;stationarity:стаціонарність;lag:лаг;panel data:панельні дані;endogeneity:ендогенність;forecast:прогноз
# Corporate Finance, Financial Management ; 5 ; ${OS}Principles of Finance, chapters 5-6 and 11-20
Financial statement analysis | Ratios, DuPont, comparison with the industry | Analyse a company from the Warsaw Stock Exchange
Capital budgeting | NPV, IRR, payback, sensitivity analysis | Evaluate a project with 3 scenarios
Cost of capital | WACC, CAPM, beta | Calculate a company's WACC
Capital structure and dividends | Leverage, Modigliani-Miller, dividends | Loan or shares: advice for a firm
Working capital and valuation | Working capital, DCF, multiples | Value a company in two ways
= cost of capital:вартість капіталу;leverage:фінансовий важіль;dividend:дивіденд;working capital:оборотний капітал;valuation:оцінка вартості;capital budgeting:бюджетування капіталу
# World Economy II ; 2 ; Krugman, Obstfeld, Melitz; IMF and World Bank reports
Exchange rates and monetary systems | Parity, Bretton Woods, the euro area | Should Poland adopt the euro: 250 words
Development and inequality | Poverty, aid, institutions, migration | Compare the development of two countries
Global challenges | Energy, climate, geopolitics, supply chains | A 5-minute talk
= currency:валюта;inequality:нерівність;emerging market:ринок, що розвивається;migration:міграція
# Human Resources Management ; 3 ; Armstrong, Handbook of HRM Practice
Recruitment and selection | Job description, interview, selection | A job advert and 10 interview questions
Training, appraisal, pay | Training, appraisal, pay systems | An appraisal system for a sales department
Employment relations and diversity | Engagement, trade unions, diversity | A case about conflict in a team
= recruitment:набір персоналу;training:навчання;salary:заробітна плата;appraisal:оцінювання;turnover:плинність кадрів
# Market Analysis ; 2 ; ${OS}Principles of Marketing
Market size and segmentation | TAM, SAM, SOM, segments, positioning | Estimate the market size for your idea
Competitor and customer analysis | Competitors, consumer behaviour, surveys | A table of 5 competitors
Market report | Data, conclusions, recommendations | A 3-page report
= market share:частка ринку;segmentation:сегментація;competitor:конкурент;customer:клієнт
# Diploma Seminar 1 ; 5 ; Vistula thesis rules
Topic and thesis plan | Topic, aim, hypothesis, structure | Suggest 3 topics and a plan for the best one
Literature review for the thesis | Searching, the Zotero reference manager, citation | A 3-page review of 10 sources
= thesis:дипломна робота;supervisor:науковий керівник;hypothesis:гіпотеза` },
{ id: '6', name: 'Семестр 6', words: 330, check: 'Тест із предметів і пробний захист', skills: ['Пояснюю демографічні тренди і пенсійну систему', 'Розбираю цифрову стратегію компанії', 'Читаю нефінансовий звіт за ESRS', 'Маю чернетку дипломної роботи', 'Відповідаю на запитання усного іспиту'],
s: `# Demography and Social Policy ; 4 ; Eurostat, ZUS, OECD reports
Population structure and trends | Birth rate, death rate, population pyramid | Compare the pyramids of Poland and Japan
Ageing and pensions | Dependency ratio, pensions, ZUS | Will pensions be enough: 250 words
Social policy instruments | Benefits, 800+, health care, welfare state models | Compare two EU countries
Migration and labour market | Causes, integration, economic effect | Analyse data on Ukrainians in the Polish labour market
= birth rate:народжуваність;ageing:старіння населення;pension:пенсія;social security:соціальне забезпечення;benefit:соціальна допомога
# Digital Transformation in Economy ; 3 ; OECD Digital Economy Outlook, the DESI index
Digital economy and platforms | Network effects, data, platforms | Analyse Allegro's business model
Technologies in business | AI, cloud, automation, the Internet of Things | A digitalisation plan for a small business
Policy and future of work | DSA, DMA, labour market, digital divide | An essay on the future of one profession
= platform:платформа;network effect:мережевий ефект;automation:автоматизація;digital divide:цифровий розрив
# Sustainable Business and Non-Financial Reporting ; 4 ; ESRS, GRI, UN Sustainable Development Goals
Sustainability and CSR | ESG, UN goals, the triple bottom line | An ESG profile of a company
EU regulation | CSRD, ESRS, the EU taxonomy, double materiality | A materiality matrix for a firm
Carbon footprint | Scope 1, 2 and 3, cutting emissions | Calculate your own carbon footprint
Writing a sustainability report | Structure, indicators, greenwashing | A 2-page report
= sustainability:сталий розвиток;carbon footprint:вуглецевий слід;non-financial reporting:нефінансова звітність;greenwashing:зелений камуфляж;materiality:суттєвість
# Diploma Seminar 2 ; 10 ; Vistula thesis rules
Empirical part of the thesis | Data, method, results | A draft of the empirical chapter
Defence preparation | Slides, questions on the programme, answers | A 10-minute mock defence
= defence:захист роботи;abstract:анотація;bibliography:бібліографія` } ] };

COURSE.en = { name: 'Англійська', levels: [
{ id: 'B2', name: 'Іспит ESOL B2', dur: 1, words: 800, book: 'Destination B2 або Complete First', extra: 'збірник LanguageCert B2 Communicator Practice Tests', listen: 'BBC 6 Minute English, записи пробних тестів', read: 'BBC News, статті The Conversation, тексти пробних тестів',
 check: 'Пробний іспит B2 на 75% і вище', skills: ['Пишу лист і есе за 60 хвилин без чернетки', 'Говорю 2 хвилини на незнайому тему без пауз', 'Роблю аудіювання з першого разу на 75%', 'Роблю читання на час на 75%', 'Склав три пробні іспити поспіль на 75%'],
 units: `Diagnosis: mock B2 exam and weak points | Study and plans | An essay on why I need economics, 200 words
Present tenses and state verbs | Everyday life | A letter to a friend about your week, 150 words
Past tenses and used to, would | Experience and memories | A story from your childhood, 180 words
Present Perfect and Past Simple | Work and career | A job application letter, 180 words
The future: all the ways | Plans and technology | An article about life in 20 years
Exam, reading: main idea and details | City and transport | A letter to the city council with a suggestion, 150 words
Modal verbs: deduction, advice, obligation | Health and sport | A letter of advice to a friend
The passive and the causative have something done | Home and services | A complaint about bad repairs, 150 words
Conditionals 0, 1, 2 | Decisions and consequences | An essay: is it worth moving, 200 words
Conditional 3 and mixed conditionals, wish | Regrets | A letter of apology and explanation
Exam, listening: short dialogues and notes | Travel | A hotel review, 180 words
Gerund and infinitive | Hobbies and free time | An article about your hobby
Reported speech and reporting verbs | News and media | A report of an interview, 180 words
Final check: mock exam 1 | Review of topics | A letter and an essay, timed
Articles, countability, quantity | Food and shopping | A report on a shop, 150 words
Relative and participle clauses | People and relationships | A portrait of a person, 180 words
Exam, writing: the formal letter | Complaints and enquiries | Two formal letters
Comparison: degrees, as, the more | Cities and countries | Compare London and Warsaw, 200 words
Prepositions and fixed phrases | Education | An essay: online or in person, 200 words
Phrasal verbs, part 1 | Daily life and communication | An informal letter with 8 phrasal verbs
Exam, speaking: talking about yourself and situations | Meeting people, services | A script of 6 dialogues
Linking words and paragraph structure | Society | A for and against essay, 220 words
Word formation: prefixes and suffixes | Science | An article about an invention
Final check: mock exam 2 | Review of topics | A letter and an essay, timed
Phrasal verbs, part 2 | Money and work | A letter to a bank, 150 words
Inversion and emphasis: so, such, too, enough | Nature and climate | An essay on climate, 220 words
Exam, writing: essay and article | Controversial topics | An essay and an article, timed
Collocations with make, do, take, get | Business | A project report, 180 words
Exam, speaking: exchanging opinions and the long turn | Culture | A 2-minute talk on each of 5 topics
Common B2 mistakes of Ukrainian speakers | Grammar review | Correct three of your own texts
Exam, timed reading and listening | Strategy review | Analyse your mistakes by task type
Final check: mock exam 3 | Review of topics | A letter and an essay, timed
[en60] Questions, question tags, so do I | Small talk | A dialogue at a party, 150 words
[en61] Unreal past: it's time, would rather, as if | Preferences and habits | A letter about changing your habits, 150 words
Your weakest topics from the mock exams | Review | Two pieces of writing on weak topics
Final check: mock exam 4 and exam day plan | Review of topics | A letter and an essay, timed` },
{ id: 'C1', sub: '', dur: 1, words: 2000, book: 'Complete Advanced або Destination C1&C2', extra: 'Academic Vocabulary in Use', listen: 'лекції Yale і LSE, подкасти The Economist, Planet Money', read: 'The Economist, Financial Times, розділи підручників з економіки',
 check: 'IELTS 7.0+ або C1 Advanced', skills: ['Слухаю лекцію 45 хвилин і роблю зв’язний конспект', 'Пишу академічний текст із цитатами', 'Роблю презентацію на 10 хвилин і відповідаю на запитання', 'Сперечаюся ввічливо й точно на семінарі', 'Читаю розділ підручника за один підхід'],
 units: `Inversion and emphasis | Leadership | A 2-minute speech
Cleft sentences: It is... that, What... is | Priorities | An opinion essay, 250 words
Mixed conditionals | Economic crises | What would have happened without the 2008 crisis
Hedging: may, tend to, appear to | Research | A paragraph of conclusions from data
Nominalisation and academic style | Growth and development | Rewrite an informal text in academic style
[en62] Subjunctive and formal requests: I suggest he go | Rules and politics | A petition, 200 words
[en63] Ellipsis and substitution: so, one, do | Friendship | A natural dialogue, 200 words
[en64] Reduced and participle clauses, advanced | Migration | A true story, 250 words
[en65] Modals, advanced: may well, needn't have, was to | Mysteries and history | A theory about a historical event, 220 words
[en66] Gradable adjectives, intensifiers, adverb position | Travel and places | A review of a place, 250 words
Academic vocabulary: Academic Word List, part 1 | University | A summary of an article, 200 words
Academic vocabulary: Academic Word List, part 2 | Research methods | A description of a method, 200 words
Economics collocations: raise, cut, soar, plunge | Markets | A description of two graphs
Lecture notes: the Cornell method | Microeconomics | Notes and a summary of a lecture
Reading a textbook: finding the thesis and the argument | Macroeconomics | A chapter summary, 250 words
Paraphrasing and citing without plagiarism | Academic integrity | Three paragraphs with APA sources
The essay: thesis, argument, counterargument | State and market | An essay, 350 words
Phrasal verbs in business English | Negotiation | A negotiation dialogue
[en67] Concession: although, however much, albeit | Health and medicine | A balanced essay, 280 words
[en68] Phrasal verbs, C1, and nouns made from them | Work and success | An article about a setback, 250 words
[en69] Compound adjectives and C1 word formation | Environment and energy | A proposal for your city, 250 words
[en70] Fixed phrases and binomials: by and large, sooner or later | Character | A portrait of a person, 250 words
[en71] Words people confuse: affect, effect, economic, economical | Media and language | An article about language, 250 words
Formal emails to lecturers and the dean's office | University life | Four emails
Presentations: structure and transitions | Business idea | A 7-minute presentation
Seminars: agreeing, disagreeing, clarifying | Debates in economics | 15 phrases and a recorded discussion
Pronunciation: stress, linking, intonation | Public speaking | A 3-minute recording and its analysis
Idioms and metaphors in the press | Finance | A summary of an article from The Economist
Complex prepositions and verb patterns | Law and contracts | Analyse a contract clause
Near-synonyms and register | Marketing | One text in two styles
Describing data: trends, shares, comparisons | Statistics | A data report, 300 words
Punctuation and editing | Written work | Correct three of your own texts
Listening to different accents | Global economy | Notes on three talks
Literature review and report | Research project | A mini-report, 500 words
[en72] C1 exam: Use of English | Technology and AI | An essay on AI, 260 words
[en73] C1 exam, writing: report, proposal, review | Law and crime | A report, 250 words
[en74] C1 exam, speaking: compare, speculate, discuss | Psychology | A 2-minute talk on each of 5 topics
[en75] C1 exam, listening and long reading | Art and literature | A book review, 260 words
Final check C1: a full mock exam | Review of topics | Analysis of mistakes and a maintenance plan` } ] };

const AWL = `analyse:аналізувати;approach:підхід;assess:оцінювати;assume:припускати;available:доступний;benefit:користь, вигода;concept:поняття;consistent:послідовний;constitute:становити;context:контекст;derive:виводити, походити;distribute:розподіляти;estimate:оцінювати, оцінка;evidence:докази;factor:чинник;identify:визначати;imply:означати, передбачати;indicate:вказувати;involve:передбачати, залучати;issue:питання, проблема;major:основний;occur:траплятися;policy:політика (курс дій);principle:принцип;require:вимагати;significant:значущий;similar:подібний;source:джерело;structure:структура;vary:різнитися;affect:впливати на;achieve:досягати;acquire:набувати;appropriate:доречний;consequence:наслідок;considerable:значний;evaluate:оцінювати;maintain:підтримувати;obtain:отримувати;whereas:тоді як`;
