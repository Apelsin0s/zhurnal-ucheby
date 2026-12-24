// Журнал «Економіка і мови». Зберігає прогрес у Google Таблиці, яку сам створює на твоєму Диску.
// Якщо в журналі натиснули «Оновити», відкривається збережена нова сторінка, інакше файл index.
// Повернути файл index: відкрий посилання журналу з ?old=1 у кінці.
function doGet(e) {
  var out = HtmlService.createHtmlOutputFromFile('index');
  try {
    var props = PropertiesService.getScriptProperties();
    if (e && e.parameter && e.parameter.old) props.deleteProperty('page');
    var n = Number(props.getProperty('page') || 0), own = /const BUILD = (\d+)/.exec(out.getContent());
    if (n > Number(own ? own[1] : 0)) {
      var text = pages_().getDataRange().getValues().map(function (r) { return String(r[0]).slice(1); }).join('');
      if (good_(text, n)) out = HtmlService.createHtmlOutput(text);
    }
  } catch (err) {}
  return out
    .setTitle('Економіка і мови')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .addMetaTag('mobile-web-app-capable', 'yes');
}

function good_(text, n) {
  return text.indexOf('const BUILD = ' + n + ';') > 0 && /<\/html>\s*$/.test(text);
}

// Другий аркуш тієї ж Таблиці: у ньому лежить оновлена сторінка (у старих журналах аркуш має іншу назву).
function pages_() {
  var book = sheet_().getParent(), name = 'Сторінка';
  return book.getSheetByName(name) || book.getSheetByName('Страница') || book.insertSheet(name, book.getSheets().length);
}

function savePage(text, n) {
  if (!good_(text, n)) throw new Error('page');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = pages_(), props = PropertiesService.getScriptProperties(), lines = [];
    for (var i = 0; i < text.length; i += 40000) lines.push(['~' + text.slice(i, i + 40000)]);
    props.deleteProperty('page');
    sh.clearContents();
    sh.getRange(1, 1, lines.length, 1).setNumberFormat('@').setValues(lines);
    SpreadsheetApp.flush();
    props.setProperty('page', String(n));
    return 'ok';
  } finally {
    lock.releaseLock();
  }
}

function sheet_() {
  var props = PropertiesService.getScriptProperties(), id = props.getProperty('sheet'), book;
  if (id) book = SpreadsheetApp.openById(id);
  else {
    book = SpreadsheetApp.create('Журнал навчання: дані');
    props.setProperty('sheet', book.getId());
  }
  return book.getSheets()[0];
}

// Рядок таблиці: ім'я запису, потім його JSON частинами по 40 000 знаків. Знак ~ не дає Таблиці сприйняти частину як формулу.
function rows_(sh) {
  if (!sh.getLastRow()) return [];
  return sh.getDataRange().getValues().map(function (r, i) {
    return { row: i + 1, id: String(r[0]), json: r.slice(1).map(function (x) { return String(x).slice(1); }).join('') };
  });
}

function merge_(a, b) {
  var o = a && typeof a === 'object' && !Array.isArray(a) ? a : {};
  Object.keys(b).forEach(function (k) {
    var v = b[k];
    o[k] = v && typeof v === 'object' && !Array.isArray(v) ? merge_(o[k], v) : v;
  });
  return o;
}

// Увесь прогрес без готових уроків (вони починаються з «L/» і завантажуються по одному).
function load() {
  var out = {};
  rows_(sheet_()).forEach(function (r) { if (r.id && r.id.indexOf('L/') !== 0) out[r.id] = JSON.parse(r.json); });
  return JSON.stringify(out);
}

function lesson(id) {
  var r = rows_(sheet_()).filter(function (x) { return x.id === 'L/' + id; })[0];
  return r ? r.json : '';
}

// Зміни з телефона і комп'ютера об'єднуються за полями, тому не затирають одна одну.
function save(text) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = sheet_(), patch = JSON.parse(text), have = {}, next = sh.getLastRow() + 1;
    rows_(sh).forEach(function (r) { have[r.id] = r; });
    Object.keys(patch).forEach(function (id) {
      var old = have[id], json = JSON.stringify(old && id.indexOf('L/') !== 0 ? merge_(JSON.parse(old.json), patch[id]) : patch[id]);
      var line = [id];
      for (var i = 0; i < json.length; i += 40000) line.push('~' + json.slice(i, i + 40000));
      while (old && line.length < sh.getLastColumn()) line.push('');
      if (line.length > sh.getMaxColumns()) sh.insertColumnsAfter(sh.getMaxColumns(), line.length - sh.getMaxColumns());
      var row = old ? old.row : next++;
      if (row > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 100);
      sh.getRange(row, 1, 1, line.length).setNumberFormat('@').setValues([line]);
    });
    SpreadsheetApp.flush();
    return 'ok';
  } finally {
    lock.releaseLock();
  }
}
