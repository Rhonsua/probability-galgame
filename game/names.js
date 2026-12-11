(() => {
  'use strict';

  const defaults = Object.freeze({ heroine: '林夏栀', player: '陈砚' });
  const maxCharacters = 12;
  const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('zh', { granularity: 'grapheme' }) : null;
  const speakerSelector = '.speaker, [data-speaker], .history-line b';
  const protectedSelector = 'script, style, template, input, textarea, select, option, code, pre, math, .katex, .math, [data-math], [contenteditable]:not([contenteditable="false"])';
  const words = /\$\$[\s\S]*?\$\$|\$[^$\r\n]+\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\{玩家名\}|\{女主名\}|林夏栀|夏栀/g;
  const attributes = ['aria-label', 'alt', 'title'];
  const textSources = new WeakMap();
  const attributeSources = new WeakMap();

  function normalizeName(input, fallback) {
    if (typeof input !== 'string') return fallback;
    const visible = input.normalize('NFC')
      .replace(/\s+/gu, ' ')
      .replace(/[\p{Cc}\p{Cf}\p{Cs}\p{Default_Ignorable_Code_Point}\u2800]/gu, '')
      .replace(/ +/g, ' ').trim();
    const clusters = segmenter ? Array.from(segmenter.segment(visible), entry => entry.segment)
      : visible.match(/\P{M}\p{M}*/gu) ?? [];
    const accepted = [];
    let count = 0;
    for (const cluster of clusters) {
      if (!/[^\p{M}\s]/u.test(cluster)) {
        if (cluster === ' ' && accepted.length && accepted.at(-1) !== ' ') accepted.push(cluster);
        continue;
      }
      accepted.push(cluster);
      if (++count === maxCharacters) break;
    }
    return accepted.join('').trim() || fallback;
  }

  function normalize(pair) {
    return {
      heroine: normalizeName(pair?.heroine, defaults.heroine),
      player: normalizeName(pair?.player, defaults.player)
    };
  }

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }

  function fieldHTML(pair) {
    const clean = normalize(pair);
    const player = I18n.en && clean.player === defaults.player ? 'Chen Yan' : clean.player;
    const heroine = I18n.en && clean.heroine === defaults.heroine ? 'Lin Xiazhi' : clean.heroine;
    return '<div class="name-fields">' +
      I18n.ui('<label class="name-field"><span>男主姓名</span><input type="text" name="player" value="') + escapeHTML(player) +
      '" placeholder="' + I18n.tr(defaults.player,'Chen Yan') + '" maxlength="96" autocomplete="off" spellcheck="false"></label>' +
      I18n.ui('<label class="name-field"><span>女主姓名</span><input type="text" name="heroine" value="') + escapeHTML(heroine) +
      '" placeholder="' + I18n.tr(defaults.heroine,'Lin Xiazhi') + '" maxlength="96" autocomplete="off" spellcheck="false"></label>' +
      I18n.ui('<p class="name-hint">各限 12 个可见字符，留空使用默认名。</p></div>');
  }

  function readFields(root) {
    const player=root?.querySelector('.name-field input[name="player"]')?.value;
    const heroine=root?.querySelector('.name-field input[name="heroine"]')?.value;
    return normalize({
      heroine: I18n.en && heroine==='Lin Xiazhi' ? defaults.heroine : heroine,
      player: I18n.en && player==='Chen Yan' ? defaults.player : player
    });
  }

  function readOriginal(cache, current) {
    return cache?.painted === current ? cache.original : current;
  }

  function textNodes(root) {
    const nodes = [];
    const walker = (root.ownerDocument ?? root).createTreeWalker(root, 4);
    while (walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  }

  function substitute(value, pair, playerSpeaker) {
    const player = I18n.en && pair.player === defaults.player ? 'Chen Yan' : pair.player;
    const heroine = I18n.en && pair.heroine === defaults.heroine ? 'Lin Xiazhi' : pair.heroine;
    if (playerSpeaker && value.trim() === '我') return value.replace('我', () => player);
    if (I18n.en && value.trim() === '旁白') return 'Narrator';
    return value.replace(words, token => {
      if (token[0] === '$' || token[0] === '\\') return token;
      if (token === '{玩家名}') return player;
      if (token === '夏栀' && pair.heroine === defaults.heroine) return I18n.tr('夏栀','Xiazhi');
      return heroine;
    });
  }

  function paint(element, pair) {
    if (!element?.querySelectorAll) return;
    const names = normalize(pair);
    const playerLabels = new WeakMap();
    function isPlayerLabel(parent) {
      const speaker = parent?.closest(speakerSelector);
      if (!speaker) return false;
      if (!playerLabels.has(speaker)) {
        const original = textNodes(speaker).map(node => readOriginal(textSources.get(node), node.nodeValue)).join('');
        playerLabels.set(speaker, original.trim() === '我');
      }
      return playerLabels.get(speaker);
    }

    for (const node of textNodes(element)) {
      if (node.parentElement?.closest(protectedSelector)) continue;
      const previous = node.nodeValue;
      const original = readOriginal(textSources.get(node), previous);
      const playerSpeaker = original.trim() === '我' && isPlayerLabel(node.parentElement);
      const painted = substitute(original, names, playerSpeaker);
      if (painted !== previous) node.nodeValue = painted;
      if (painted !== original || textSources.has(node)) textSources.set(node, { original, painted });
    }

    const elements = [...element.querySelectorAll('[aria-label], [alt], [title]')];
    if (element.matches?.('[aria-label], [alt], [title]')) elements.unshift(element);
    for (const item of elements) {
      if (item.closest(protectedSelector)) continue;
      const sources = attributeSources.get(item) ?? new Map();
      for (const key of attributes) {
        const previous = item.getAttribute(key);
        if (previous === null) {
          sources.delete(key);
          continue;
        }
        const original = readOriginal(sources.get(key), previous);
        const playerSpeaker = original.trim() === '我' && isPlayerLabel(item);
        const painted = substitute(original, names, playerSpeaker);
        if (painted !== previous) item.setAttribute(key, painted);
        if (painted !== original || sources.has(key)) sources.set(key, { original, painted });
      }
      if (sources.size) attributeSources.set(item, sources);
    }
  }

  window.Names = { defaults, normalize, fieldHTML, readFields, paint };
})();
