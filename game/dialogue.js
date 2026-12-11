/* Reveal an already typeset line, with its final layout and accessible text in place. */
'use strict';
window.Dialogue = (() => {
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('zh', {granularity:'grapheme'}) : null;
  const stepMs = 36;
  let active = null;
  let timer = 0;

  function graphemes(text) {
    if (segmenter) return Array.from(segmenter.segment(text), entry => entry.segment);
    return text.match(/\p{Regional_Indicator}{2}|[^\p{Mark}](?:[\p{Mark}\uFE0F\p{Emoji_Modifier}]|\u200D.[\p{Mark}\uFE0F\p{Emoji_Modifier}]*)*|./gsu) || [];
  }
  function delay(value) {
    if (/[。！？!?…]/u.test(value)) return 155;
    if (/[，；：、,;:]/u.test(value)) return 85;
    return stepMs;
  }
  function clearTimer() { clearTimeout(timer); timer=0; }
  function finish(line) {
    clearTimer();
    line.count=line.tokens.length;
    line.done=true;
    line.element.replaceChildren(...line.source.childNodes);
    line.stage.classList.remove('is-typing');
    line.tokens=[];
    line.source=null;
  }
  function reveal() {
    if (!active || active.done || !active.element.isConnected) return false;
    finish(active);
    return true;
  }
  function schedule() {
    clearTimer();
    if (!active || active.done || !active.element.isConnected || document.hidden || Client.modalOpen) return;
    const line=active;
    timer=setTimeout(()=>{
      if (line!==active || !line.element.isConnected || document.hidden || Client.modalOpen) return;
      const token=line.tokens[line.count++];
      token.node.style.visibility='';
      if (line.count===line.tokens.length) finish(line);
      else schedule();
    },line.count ? line.tokens[line.count-1].wait : stepMs);
  }
  function show(element,key) {
    if (!element) return;
    const signature=element.textContent;
    const same=active && active.key===key && active.signature===signature;
    const settled=same && active.done, count=same ? active.count : 0;
    clearTimer();
    const stage=element.closest('.stage');
    if (settled || !signature.trim()) {
      active={element,stage,key,signature,count,done:true};
      return;
    }
    const source=document.createElement('span'), visual=document.createElement('span'), tokens=[];
    source.className='vn-accessible-line';
    source.append(...element.childNodes);
    visual.setAttribute('aria-hidden','true');
    function addToken(parent,node,value) {
      node.style.visibility='hidden';
      parent.appendChild(node);
      tokens.push({node,wait:delay(value)});
    }
    function copy(node,parent) {
      if (node.nodeType===Node.TEXT_NODE) {
        for (const unit of graphemes(node.data)) {
          const letter=document.createElement('span');
          letter.textContent=unit;
          addToken(parent,letter,unit);
        }
      } else if (node.nodeType===Node.ELEMENT_NODE) {
        if (node.matches('.katex,math,br')) { addToken(parent,node.cloneNode(true),''); return; }
        const branch=node.cloneNode(false);
        parent.appendChild(branch);
        for (const child of node.childNodes) copy(child,branch);
      }
    }
    for (const child of source.childNodes) copy(child,visual);
    if (tokens.length<2) {
      element.replaceChildren(...source.childNodes);
      active={element,stage,key,signature,count:tokens.length,done:true};
      return;
    }
    const initial=Math.min(Math.max(count,1),tokens.length);
    element.replaceChildren(source,visual);
    active={element,stage,key,signature,source,tokens,count:initial,done:false};
    for (let i=0;i<initial;i++) tokens[i].node.style.visibility='';
    if (initial===tokens.length) finish(active);
    else {stage.classList.add('is-typing');schedule();}
  }
  return {show,reveal,schedule};
})();
