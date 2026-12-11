'use strict';
window.I18n = (() => {
  const pref = 'northlan.probability.v1.language';
  const pending = pref + '.return';
  let en = false;
  try { en = localStorage.getItem(pref) === 'en'; } catch {}
  document.documentElement.lang = en ? 'en' : 'zh-CN';
  if (en) document.title = 'Probability: A Date After Finals?!';
  const table = new Map();
  const tr = (zh, english) => en ? english : zh;
  function add(lines) {
    for (const row of lines.trim().split('\n')) {
      const i = row.indexOf('|');
      if (i > 0) table.set(row.slice(0,i), row.slice(i+1).trimEnd());
    }
  }
  // Only translate authored pieces of a string. Interpolated names, notes and math
  // stay exactly as supplied, including in templates that also contain markup.
  function part(source) {
    if (!en || !/[\u3400-\u9fff？！]/.test(source)) return source;
    return source.split(/([<>"'\n])/).map(piece => {
      const key=piece.trim(), value=table.get(key);
      if (value === undefined) return piece;
      return piece.replace(key,()=>value).replace(/\u3000/g,' ');
    }).join('');
  }
  function ui(source,...values) {
    if (typeof source === 'string') return part(source);
    return source.reduce((out, text, i) => out + part(text) + (i < values.length ? values[i] : ''), '');
  }
  function change(lang, destination) {
    if (lang === (en ? 'en' : 'zh')) return false;
    localStorage.setItem(pref,lang);
    try { sessionStorage.setItem(pending, JSON.stringify(destination)); } catch {}
    location.reload();
    return true;
  }
  function resume() {
    try {
      const value = sessionStorage.getItem(pending);
      sessionStorage.removeItem(pending);
      return JSON.parse(value);
    } catch { return null; }
  }
  return {en,tr,ui,add,change,resume};
})();
