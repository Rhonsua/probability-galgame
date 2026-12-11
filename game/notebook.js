(() => {
  'use strict';

  const tabs = { report: I18n.ui('学习报告'), cards: I18n.ui('学习手册'), errors: I18n.ui('错题复盘') };
  const causes = Object.keys(window.VN_VOICE.cause);
  const sourceNames = {
    diagnostic: I18n.ui('首次诊断'), morning: I18n.ui('日常训练'), afternoon: I18n.ui('日常训练'), chain: I18n.ui('连环题'),
    extra: I18n.ui('加练'), redo: I18n.ui('原题回忆'), recall: I18n.ui('章节复测'), notebook: I18n.ui('手册复测'), exam: I18n.ui('终考')
  };
  const ui = () => window.VNUI;
  const course = () => window.Course;
  const escape = value => ui().escape(String(value ?? ''));
  const list = (items, tag = 'ul') => `<${tag}>${items.map(item => `<li>${escape(item)}</li>`).join('')}</${tag}>`;

  function examLocked(g) {
    return g && (course().isExam(g) || (g.day === 6 && ['mid', 'choice1', 'reply1'].includes(g.phase)));
  }

  function checkAccess(g, close = false) {
    if (!examLocked(g)) return true;
    if (close) ui().close();
    ui().notify(I18n.ui('终考环节中。交完两部分试卷后可以打开手册。'));
    return false;
  }

  function firstByQuestion(rows) {
    const seen = new Set();
    return rows.filter(row => {
      if (seen.has(row.id)) return false;
      seen.add(row.id);
      return true;
    });
  }

  function measure(rows, independent = true) {
    return { n: rows.length, ok: rows.filter(row => row.correct && (!independent || !row.hint)).length };
  }

  function stat(value) {
    return value.n ? `<strong>${value.ok} / ${value.n}</strong>` : I18n.ui('<span class="nb-muted">暂无</span>');
  }

  function related(g, weak) {
    return g.records.filter(record => record.unit === weak.unit && record.slot === weak.slot);
  }

  function recommended(g) {
    return (g?.review ?? []).filter(weak => !weak.passed && Number.isInteger(weak.unit) && weak.unit >= 1 && weak.unit <= 6 && [0, 1, 2].includes(weak.slot))
      .map(weak => {
        const rows = related(g, weak);
        const wrong = rows.findLast(row => !row.skipped && !row.correct);
        const unresolved = !!wrong && !wrong.cause;
        return { weak, wrong, unresolved };
      }).sort((first, second) => {
        const a = first.weak, b = second.weak;
        return Number(b.due <= g.day) - Number(a.due <= g.day)
          || Number(second.unresolved) - Number(first.unresolved) || a.due - b.due || a.tries - b.tries;
      });
  }

  function practiceButton(unit, slot, label, style = '') {
    return `<button type="button" class="nb-btn ${style}" data-nb-practice="${unit}.${slot}">${label}</button>`;
  }

  function today(g) {
    if (!g) return I18n.ui('<p class="nb-empty">开始一局后，这里会根据你的答题记录推荐复习内容。</p>');
    const due = recommended(g).filter(item => item.weak.due <= g.day);
    if (!due.length) return I18n.ui('<p class="nb-empty">今天没有到期考点。你可以到学习手册自主复测。</p>');
    return `<ul class="nb-recommend">${due.map(({ weak, wrong, unresolved }) => {
      const unit = window.Tutor.units[weak.unit - 1];
      const skill = unit.cards[weak.slot].term;
      const reason = unresolved ? I18n.ui('上次错因待填写')
        : wrong ? I18n.tr('上次错因：','Last mistake: ')+escape(I18n.ui(wrong.cause)) : I18n.ui('上次使用了提示');
      return `<li><div><strong>${escape(unit.title)} · ${escape(skill)}</strong><small>${reason}</small></div>
        <div class="nb-actions">${unresolved ? I18n.ui('<button type="button" class="nb-btn nb-secondary" data-nb-tab="errors">查看错题</button>') : ''}
        ${practiceButton(weak.unit, weak.slot, I18n.ui('做一道新题'))}</div></li>`;
    }).join('')}</ul>`;
  }

  function report(g) {
    const columns = [I18n.ui('首次诊断'), I18n.ui('训练独立正确'), I18n.ui('无提示复测'), I18n.ui('终考')];
    const rows = course().titles.map((title, index) => {
      const unit = index + 1;
      const records = g?.records.filter(row => !row.skipped && row.unit === unit) ?? [];
      const practice = firstByQuestion(records.filter(row => ['morning', 'afternoon', 'chain', 'extra'].includes(row.mode)));
      const retests = records.filter(row => ['recall', 'notebook'].includes(row.mode) && !row.hint);
      const diagnostics = g ? course().scoreBy(g, unit, 'diagnostic') : { n: 0, ok: 0 };
      const scores = [diagnostics, measure(practice), measure(retests), measure(records.filter(row => row.mode === 'exam'), false)];
      return `<tr><th scope="row">${escape(title)}</th>${scores.map(score => `<td>${stat(score)}</td>`).join('')}</tr>`;
    });
    return I18n.ui`<section aria-labelledby="nb-due"><h3 id="nb-due">今天该复习</h3>${today(g)}</section>
      <section aria-labelledby="nb-evidence"><h3 id="nb-evidence">六章答题对照</h3>
        <div class="nb-table-wrap" tabindex="0" role="region" aria-label="六章答题对照表">
          <table class="nb-table"><caption class="nb-sr-only">各章正确题数 / 实际提交题数</caption>
          <thead><tr><th scope="col">章节</th>${columns.map(title => `<th scope="col">${title}</th>`).join('')}</tr></thead>
          <tbody>${rows.join('')}</tbody></table>
        </div>
        <p class="nb-muted nb-note">表中依次显示正确题数和实际提交题数。诊断和训练使用提示的答对题保留在分母，训练同题只计第一次。无提示复测只统计未看提示的提交，包含手册复测和章节复测。终考显示已交的实际题数，不折算为卷面分。</p>
      </section>${examReview(g)}`;
  }

  function examReview(g) {
    const rows = (g?.records ?? []).filter(row => row.mode === 'exam');
    if (rows.length !== 12 || examLocked(g)) return '';
    const entries = rows.map((row, index) => {
      const q = course().get(row.id);
      const points = index < 8 ? 8 : 9;
      return I18n.ui`<details class="nb-entry"><summary><span class="nb-muted">${I18n.tr("第","Question")} ${index + 1} ${I18n.tr("题 ·","·")} ${row.correct ? points : 0} / ${points} 分</span>
        <span>${escape(q.stem)}</span></summary><div class="nb-entry-body">${explanation(q, row.answer)}</div></details>`;
    }).join('');
    return I18n.ui`<section aria-label="期末卷逐题讲评"><h3>期末卷逐题讲评</h3>${entries}</section>`;
  }

  function unitSelect(unit, all = false) {
    return I18n.ui`<label class="nb-filter">章节 <select id="nb-unit">
      ${all ? I18n.ui`<option value="0"${unit === 0 ? ' selected' : ''}>全部章节</option>` : ''}
      ${window.Tutor.units.map(({ title }, i) => `<option value="${i+1}"${i+1 === unit ? ' selected' : ''}>${i+1}. ${escape(title)}</option>`).join('')}
    </select></label>`;
  }

  function cards(g, unit) {
    const chapter = window.Tutor.units[unit - 1];
    return I18n.ui`${unitSelect(unit)}
      <section aria-labelledby="nb-goals"><h3 id="nb-goals">复习目标</h3>${list(chapter.goals)}</section>
      <section class="nb-cards" aria-label="知识卡片">${chapter.cards.map(({ term, body, example }, i) => I18n.ui`
        <article class="nb-card"><h3>${escape(term)}</h3><p>${escape(body)}</p>
        <p class="nb-example"><strong>例题</strong> ${escape(example)}</p>
        ${g ? practiceButton(unit, i, I18n.ui('复测这个考点')) : ''}</article>`).join('')}
      </section>
      <section aria-labelledby="nb-pitfalls"><h3 id="nb-pitfalls">常见失误</h3>${list(chapter.pitfalls)}</section>`;
  }

  function safeQuestion(id) {
    try { return course().get(id); } catch { return null; }
  }

  function chosenAnswer(q, answer) {
    if (answer === null) return I18n.tr('已跳过（0 分）', 'Skipped (0 points)');
    if (q.type === 'num') return typeof answer === 'string' || typeof answer === 'number' ? escape(answer) : I18n.ui('未记录');
    if (!Array.isArray(answer)) return I18n.ui('未记录');
    return answer.filter(index => Number.isInteger(index) && index >= 0 && index < q.options.length)
      .map(index => escape(q.options[index])).join(I18n.tr('、',', ')) || I18n.ui('未记录');
  }

  function rightAnswer(q) {
    return q.type === 'num' ? escape(q.answer) : q.options.slice(0, q.count).map(escape).join(I18n.tr('、',', '));
  }

  function explanation(q, answer) {
    return I18n.ui`<dl class="nb-feedback"><div><dt>我的答案</dt><dd>${chosenAnswer(q, answer)}</dd></div>
      <div><dt>正确答案</dt><dd>${rightAnswer(q)}</dd></div>
      <div><dt>为什么</dt><dd>${escape(q.reason)}</dd></div></dl>`;
  }

  function causeSelect(index, value) {
    const known = causes.includes(value);
    const oldValue = !known && typeof value === 'string' && value !== '';
    return I18n.ui`<label class="nb-filter">我的错因 <select data-nb-cause="${index}">
      <option value=""${!known && !oldValue ? ' selected' : ''}>暂未归因</option>
      ${oldValue ? `<option disabled selected>${escape(value)}</option>` : ''}
      ${causes.map(cause => `<option value="${escape(cause)}"${cause === value ? ' selected' : ''}>${escape(I18n.ui(cause))}</option>`).join('')}
    </select></label>`;
  }

  function errorLog(g, unit) {
    const rows = (g?.records ?? []).map((record, index) => ({ record, index }))
      .filter(({ record }) => !record.skipped && !record.correct && (!unit || unit === record.unit)).reverse();
    const entries = rows.map(({ record, index }) => {
      const q = safeQuestion(record.id);
      if (!q) return '';
      const source = Object.hasOwn(sourceNames, record.mode) ? sourceNames[record.mode] : I18n.ui('练习');
      const label = `${course().titles[q.unit - 1]} · ${source}`;
      const slot = [0, 1, 2].includes(q.slot) ? q.slot : 0;
      return `<details class="nb-entry"><summary><span class="nb-muted">${escape(label)}${record.hint ? I18n.ui(' · 曾用提示') : ''}</span><span>${escape(q.stem)}</span></summary>
        <div class="nb-entry-body">${q.context ? `<p class="nb-example">${escape(q.context)}</p>` : ''}${explanation(q, record.answer)}
        <div class="nb-actions">${causeSelect(index, record.cause)}${practiceButton(q.unit, slot, I18n.ui('复测这个考点'))}</div></div></details>`;
    }).join('');
    return `${unitSelect(unit, true)}<p class="nb-muted nb-note">${rows.length ? I18n.tr(`筛选范围内有 ${rows.length} 条答错记录。展开可回看解析和补填错因。`,`Missed questions: ${rows.length}. Open a question to read the explanation or add a reason.`) : I18n.ui('筛选范围内还没有答错记录。')}</p>${entries}`;
  }

  const seenInSession = new Set();
  let sessionGame = null;
  let variantSerial = 0;

  function newQuestion(g, unit, slot) {
    if (g !== sessionGame) {
      seenInSession.clear();
      variantSerial = 0;
      sessionGame = g;
    }
    const seen = new Set(related(g, { unit, slot }).map(record => safeQuestion(record.id)?.stem));
    for (let attempt = 0; attempt < 128; attempt++) {
      const seed = course().hash(`${g.seed}:notebook:${g.records.length}:${++variantSerial}`);
      const q = course().get(course().variant(unit, g.level, seed, slot));
      if (seen.has(q.stem) || seenInSession.has(q.stem)) continue;
      seenInSession.add(q.stem);
      return q;
    }
    return null;
  }

  function recordAttempt(g, question, answer, hint) {
    const correct = course().judge(question, answer);
    const independentlyCorrect = correct && !hint;
    const { id, unit, slot } = question;
    const index = g.records.length;
    const key = `${unit}.${slot}`;
    const record = { id, unit, slot, day: g.day, attempt: g.dayTry, mode: 'notebook', correct, hint, answer, at: Date.now(), cause: '', idx: index };
    g.records.push(record);
    let weak = g.review.find(item => item.key === key);
    if (!weak) {
      weak = { key, unit, slot, due: g.day, passed: false, tries: 0, lastDay: -1 };
      g.review.push(weak);
    }
    weak.tries++;
    weak.lastDay = g.day;
    weak.passed = independentlyCorrect;
    weak.due = independentlyCorrect ? g.day : Math.min(6, g.day + 1);
    ui().persist();
    return { record, index };
  }

  function practice(g, attempt) {
    const { q, result } = attempt;
    const heading = escape(q.skill ?? window.Tutor.units[q.unit - 1].cards[q.slot].term);
    const answerField = q.type === 'num'
      ? I18n.ui('<label for="nb-answer">你的答案</label><input id="nb-answer" type="text" name="answer" maxlength="64" autocomplete="off" aria-describedby="nb-format nb-validate" required><span id="nb-format" class="nb-muted">可输入分数、小数、百分数或科学记数法。')+(I18n.en?' ':'')+escape(course().answerFormat)+'</span>'
      : I18n.ui`<fieldset><legend>你的答案</legend>${attempt.order.map((i, n) => `<label class="nb-option"><input type="${q.type === 'multi' ? 'checkbox' : 'radio'}" name="answer" value="${n}"${q.type === 'single' ? ' required' : ''}><span>${String.fromCharCode(65 + n)}. ${escape(q.options[i])}</span></label>`).join('')}</fieldset>`;
    const feedback = result ? I18n.ui`<div tabindex="-1" id="nb-result"><p class="nb-status" role="status">${result.record.correct
      ? result.record.hint ? I18n.ui('答对了。这次用了提示，已安排下次复习。') : I18n.ui('独立答对。本考点已通过本次复测。')
      : I18n.ui('这次答错了。这个考点已安排下次复习。')}</p>${explanation(q, result.record.answer)}
      ${result.record.correct ? '' : causeSelect(result.index, result.record.cause)}
      <div class="nb-actions">${practiceButton(q.unit, q.slot, I18n.ui('再做一道新题'))}<button type="button" class="nb-btn nb-secondary" data-nb-tab="report">返回学习报告</button></div></div>` : I18n.ui`
      <form id="nb-practice" class="nb-form">${answerField}<span id="nb-validate" role="status"></span>
        <div class="nb-actions"><button class="nb-btn" type="submit">提交答案</button>
        ${q.hint ? I18n.ui('<button class="nb-btn nb-secondary" type="button" id="nb-show-hint" aria-controls="nb-hint" aria-expanded="false">看提示</button>') : ''}
        ${g.skipEnabled ? '<button class="nb-btn nb-secondary" type="button" id="nb-skip">'+I18n.tr('跳过本次复测','Skip this review')+'</button>' : ''}</div>
        <p class="nb-example" id="nb-hint" hidden></p></form>`;
    return I18n.ui`<section class="nb-card"><p class="nb-muted">${escape(course().titles[q.unit - 1])} · ${escape(course().levels[g.level])}难度</p>
      <h3 id="nb-practice-title" tabindex="-1">考点复测 · ${heading}</h3><p>${escape(q.stem)}</p>${feedback}</section>`;
  }

  function open(tab = 'report') {
    const g = ui().run();
    if (!checkAccess(g)) return;
    let currentTab = Object.hasOwn(tabs, tab) ? tab : 'report';
    let cardUnit = g ? Math.min(6, g.day + 1) : 1;
    let errorUnit = 0;
    let attempt = null;

    ui().modal(I18n.ui('复习手册'), '<div class="nb-shell" id="nb-shell"></div>', () => {
      const root = document.getElementById('nb-shell');
      if (!root || !checkAccess(ui().run(), true)) return;

      function draw() {
        const content = attempt ? practice(g, attempt)
          : currentTab === 'report' ? report(g) : currentTab === 'cards' ? cards(g, cardUnit) : errorLog(g, errorUnit);
        root.innerHTML = I18n.ui`<nav class="nb-tabs" aria-label="复习手册导航">${Object.entries(tabs).map(([key, label]) => {
          return `<button type="button" class="nb-btn nb-secondary" data-nb-tab="${key}"${!attempt && key === currentTab ? ' aria-current="page"' : ''}>${label}</button>`;
        }).join('')}</nav>${content}`;
        ui().math(root);
      }

      function stillOpen() {
        return ui().run() === g && checkAccess(g, true);
      }

      root.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button || !stillOpen()) return;
        if (button.dataset.nbTab) {
          currentTab = button.dataset.nbTab;
          attempt = null;
          draw();
          root.querySelector('[aria-current="page"]')?.focus();
        } else if (button.dataset.nbPractice && g) {
          const [unit, slot] = button.dataset.nbPractice.split('.').map(Number);
          const q = newQuestion(g, unit, slot);
          if (!q) {
            ui().notify(I18n.ui('暂未找到没做过的变式。可以换一个考点复测。'));
            return;
          }
          const order = course().shuffle(q.options.map((_, i) => i), course().hash(q.id + '|notebook'));
          attempt = { q, order, hinted: false, result: null };
          draw();
          root.querySelector('#nb-practice-title')?.focus();
        } else if (button.id === 'nb-skip' && g?.skipEnabled && attempt && !attempt.result) {
          attempt = null;
          draw();
          root.querySelector('[aria-current="page"]')?.focus();
        } else if (button.id === 'nb-show-hint' && attempt && !attempt.result && !attempt.hinted) {
          attempt.hinted = true;
          const hint = root.querySelector('#nb-hint');
          hint.textContent = attempt.q.hint;
          hint.hidden = false;
          hint.setAttribute('role', 'status');
          button.setAttribute('aria-expanded', 'true');
          button.textContent = I18n.ui('已查看提示');
          button.setAttribute('aria-disabled', 'true');
          ui().math(hint);
        }
      });

      root.addEventListener('change', event => {
        if (!stillOpen()) return;
        const select = event.target;
        if (select.id === 'nb-unit') {
          if (currentTab === 'cards') cardUnit = Number(select.value);
          else errorUnit = Number(select.value);
          draw();
          root.querySelector('#nb-unit')?.focus();
        } else if (g && select.dataset.nbCause !== undefined) {
          const index = Number(select.dataset.nbCause);
          const record = g.records[index];
          if (record && !record.correct && (select.value === '' || causes.includes(select.value))) {
            record.cause = select.value;
            ui().persist();
            ui().notify(select.value ? I18n.ui('错因已记录。') : I18n.ui('已清除错因。'));
          }
        }
      });

      root.addEventListener('submit', event => {
        if (event.target.id !== 'nb-practice') return;
        event.preventDefault();
        if (!stillOpen() || !attempt || attempt.result) return;
        const values = new FormData(event.target).getAll('answer');
        const q = attempt.q;
        const answer = q.type === 'num' ? String(values[0] ?? '').trim() : values.map(value => attempt.order[Number(value)]);
        const valid = q.type === 'num' ? Number.isFinite(course().parseNum(answer)) : answer.length === q.count;
        if (!valid) {
          const message = q.type === 'num' ? I18n.ui('请输入有效数值，例如 3/8。') : I18n.tr(`请选择 ${q.count} 项。`,`Choose ${q.count} ${q.count===1?'answer':'answers'}.`);
          root.querySelector('#nb-validate').textContent = message;
          return;
        }
        attempt.result = recordAttempt(g, q, answer, attempt.hinted);
        draw();
        root.querySelector('#nb-result')?.focus();
      });

      draw();
    });
  }

  window.Notebook = { open };
})();
