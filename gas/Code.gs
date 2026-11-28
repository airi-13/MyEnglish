// 単語帳トレーナー用の保存先(Googleスプレッドシートにバインドしたスクリプト)
// スクリプトプロパティ KEY に、長いランダムな文字列(合言葉)を設定してから、ウェブアプリとしてデプロイする。
const COLS = ['n','h','m','e','due','stability','difficulty','elapsed_days','scheduled_days','reps','lapses','learning_steps','state','last_review','u'];

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function sheet_(name, head) {
  const ss = SpreadsheetApp.getActive();
  let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); s.appendRow(head); s.getRange(1, 1, 1, head.length).setFontWeight('bold'); }
  return s;
}
function handle_(p) {
  if (!p || p.key !== PropertiesService.getScriptProperties().getProperty('KEY')) return { error: 'unauthorized' };
  const cs = sheet_('cards', COLS), ms = sheet_('meta', ['key', 'value', 'u']);
  cs.getRange('B:D').setNumberFormat('@');          // 見出し語・意味・例文は文字列として保存(式と解釈されないため)
  const v = cs.getDataRange().getValues();
  const mv = ms.getDataRange().getValues().slice(1), m = {};
  mv.forEach(r => { m[r[0]] = r[1]; });

  if (p.action === 'load') {
    const cards = v.slice(1).filter(r => r[0] !== '').map(r => Object.fromEntries(COLS.map((k, i) => [k, r[i]])));
    return { cards: cards, meta: { cfg: m.cfg ? JSON.parse(m.cfg) : null, log: m.log ? JSON.parse(m.log) : null, u: Number(m.u || 0) } };
  }
  if (p.action === 'save') {
    const idx = {};
    for (let i = 1; i < v.length; i++) idx[Number(v[i][0])] = i + 1;
    const add = [];
    (p.cards || []).forEach(c => {
      const row = COLS.map(k => (c[k] === undefined ? '' : c[k]));
      const r = idx[Number(c.n)];
      if (r) { if ((Number(c.u) || 0) >= (Number(v[r - 1][14]) || 0)) cs.getRange(r, 1, 1, COLS.length).setValues([row]); }
      else add.push(row);
    });
    if (add.length) cs.getRange(cs.getLastRow() + 1, 1, add.length, COLS.length).setValues(add);
    if (p.meta && Number(p.meta.u) >= Number(m.u || 0)) {
      ms.clearContents();
      ms.getRange(1, 1, 4, 3).setValues([['key', 'value', 'u'], ['cfg', JSON.stringify(p.meta.cfg), p.meta.u], ['log', JSON.stringify(p.meta.log), p.meta.u], ['u', p.meta.u, '']]);
    }
    return { ok: true };
  }
  return { error: 'unknown action' };
}
function doGet() { return out_({ ok: true }); }
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return out_(handle_(JSON.parse(e.postData.contents))); }
  finally { lock.releaseLock(); }
}
