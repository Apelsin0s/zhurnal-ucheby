/* Зв'язок сторінки з Google: ті самі методи сховища, що чекає app.js, але дані лежать у Таблиці. */
window.GAS = true;
{
  const call = (f, ...a) => new Promise((ok, no) => google.script.run.withSuccessHandler(ok).withFailureHandler(e => no({ code: 'offline', message: String(e?.message || e) }))[f](...a));
  const isO = x => x && typeof x === 'object' && !Array.isArray(x);
  const merge = (a, b) => { const r = isO(a) ? { ...a } : {}; for (const k in b) r[k] = isO(b[k]) ? merge(r[k], b[k]) : b[k]; return r; };
  window.savePage = (t, n) => call('savePage', t, n);
  /* Учитель: старий код Google цих функцій ще не має. */
  if (typeof google.script.run.tutor === 'function') { window.tutorCall = q => call('tutor', q); window.tutorKey = k => call('tutorKey', k); window.tutorState = () => call('tutorState'); }
  let batch = {}, wait = [], timer = 0, chain = Promise.resolve(), saves = 0, onData = null, onFail = null, last = 0, loading = false;
  /* Кілька змін поспіль ідуть одним запитом, запити йдуть по черзі. */
  const send = () => { const b = batch, w = wait; batch = {}; wait = []; timer = 0; saves++; chain = chain.then(() => call('save', JSON.stringify(b))).then(() => { saves++; w.forEach(x => x[0]()); }, e => { saves++; w.forEach(x => x[1](e)); }); };
  const put = (id, d) => new Promise((ok, no) => { batch[id] = merge(batch[id], d); wait.push([ok, no]); clearTimeout(timer); timer = setTimeout(send, 250); });
  const load = async () => {
    if (loading) return; loading = true; const n = saves;
    try { const all = JSON.parse(await call('load')); if (n !== saves || timer) { loading = false; return setTimeout(load, 1500); } last = Date.now(); onData({ metadata: { fromCache: false }, docs: Object.keys(all).map(id => ({ id, data: () => all[id] })) }); }
    catch (e) { onFail(e); setTimeout(load, 15000); }
    loading = false;
  };
  const refresh = () => { if (onData && !document.hidden && Date.now() - last > 45000) load(); };
  addEventListener('visibilitychange', refresh); addEventListener('focus', refresh); setInterval(refresh, 300000);
  const main = { onSnapshot: (f, bad) => { onData = f; onFail = bad; load(); }, doc: id => ({ set: d => put(id, d), update: d => put(id, d) }) };
  const lessons = { doc: id => ({ get: async () => { const t = await call('lesson', id); return { exists: !!t, data: () => JSON.parse(t) }; }, set: d => put('L/' + id, d) }) };
  window.claude = { use: async n => n === 'db' ? { collection: p => p.endsWith('/lessons/items') ? lessons : main } : n === 'user' ? { id: async () => 'me' } : null };
}
