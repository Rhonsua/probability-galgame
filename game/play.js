
'use strict';
window.Player=(()=>{
  const C=Client, K=Course, E=C.E, btn=C.btn;
  const day=()=>VN_STORY.days[C.run().day], g=()=>C.run();
  const labels={diagnostic:I18n.ui('考前摸底'),morning:I18n.ui('上午练习'),afternoon:I18n.ui('午后练习'),chain:I18n.ui('三步联题'),recall:I18n.ui('隔章复测'),extra:I18n.ui('同考点加练'),exam:I18n.ui('期末综合卷')};
  const phasesWithChoice=['choice0','choice1'];
  const bootOrder=(Date.now()+Math.random()*1e6)>>>0;
  let draft={key:'',selected:[],text:'',checked:false,since:0};
  function questionKey(){
    const s=g(),q=K.current(s);return [s.runId,s.day,s.dayTry,s.phase,s.idx,q?.id||'',s.queue.length,s.records.length].join('-');
  }
  function helpKey(){const s=g();return [s.day,s.dayTry,s.phase,s.idx,K.current(s)?.id].join(':');}
  function recordActive(){const a=g().active;return a?g().records[a.ri]:null;}
  function syncDraft(){
    const k=questionKey();if(draft.key===k)return;
    const q=K.current(g());draft={key:k,selected:[],text:'',checked:false,since:Date.now(),order:q?K.shuffle(q.options.map((_,i)=>i),K.hash(bootOrder+'/'+k)):[]};
  }
  function stage(id,pose,top,inner,cls){
    if(id.startsWith('cg-'))C.unlock(id);
    const portrait=pose?'<img class="character" src="'+C.asset(pose)+'" alt="林夏栀">':'';
    return '<section class="stage '+cls+'"><img class="scene-art" src="'+C.asset(id)+'" alt="">'+portrait+top+inner+'</section>';
  }
  function sceneLines(){
    const s=g(),d=day(),p=s.phase;
    if(p==='outro'&&s.day===6){
      const promise=d.choices[1].options[s.choice['6.1']];
      return promise ? [...d.outro,['我',I18n.en ? promise.label.replace(/[.!?]$/,'')+'.' : promise.label+'。','']] : d.outro;
    }
    if(p==='intro'||p==='mid'||p==='outro')return d[p];
    if(p==='reply0'||p==='reply1'){const k=Number(p.at(-1));return d.choices[k].options[s.choice[s.day+'.'+k]]?.reply||[];}
    if(p==='reward')return K.reward(s)?d.win:d.miss;
    if(p==='ending')return VN_STORY.endings[s.ending].lines;
    return [];
  }
  function artAt(lines,pos){
    const s=g();let bg=day().bg||'library', art=bg,pose='pose-smile';
    if(s.phase==='ending'){art=VN_STORY.endings[s.ending].art;pose=null;if(art.startsWith('pose-')){pose=art;art=bg;}}
    for(const l of lines.slice(0,pos+1)){
      const k=l[2];if(!k)continue;
      if(k.startsWith('pose-')){pose=k;art=bg;}
      else if(k.startsWith('cg-')){art=k;pose=null;}
      else{bg=k;art=k;pose=null;}
    }
    return {bg:art,pose};
  }
  function remember(line){
    const s=g(),h=s.memo.history||(s.memo.history=[]),tag=[s.day,s.dayTry,s.phase,s.line,s.choice[s.day+'.0'],s.choice[s.day+'.1']].join('.');
    if(h[h.length-1]?.tag!==tag){h.push({tag,day:s.day,who:line[0],text:line[1]});if(h.length>480)h.shift();C.persist();}
  }
  function scene(){
    const s=g(),d=day(),ch=phasesWithChoice.includes(s.phase),n=ch?Number(s.phase.at(-1)):0,choice=ch?d.choices[n]:null,lines=ch?[]:sceneLines();
    if(!ch&&!lines.length){K.advance(s);C.persist();render();return;}
    s.line=Math.min(s.line,Math.max(0,lines.length-1));const l=ch?['我',choice.prompt]:lines[s.line];
    remember(l);const art=artAt(lines,s.line);
    C.score.scene(art.bg==='night'||art.bg==='cg-rain'?'night':s.phase==='ending'?'snow':'day');
    const header=C.header(s.phase==='ending'?I18n.ui('后日谈　·　')+VN_STORY.endings[s.ending].title:I18n.ui('第 ')+(s.day+1)+I18n.ui(' 天　/　')+d.title,'play');
    const options=ch?'<div class="choice-deck">'+choice.options.map((a,i)=>btn(E(a.label),'pick-choice','choice-act','data-val="'+i+'"')).join('')+'</div>':'';
    const cue=ch?I18n.ui('<span><span class="vn-while-typing">点击显示整句</span><span class="vn-after-typing">选择你的回应</span></span>'):
      I18n.ui('<button class="next" data-act="next"><span class="vn-while-typing">显示整句</span><span class="vn-after-typing">点击画面继续</span>　▸</button>');
    C.app.innerHTML=stage(art.bg,art.pose,header,'<div class="dialog-wrap"><div class="speaker">'+E(l[0])+'</div><div class="dialog"><p class="spoken">'+E(l[1])+'</p>'+options+'<div class="dialog-nav"><div class="row">'+btn(I18n.ui('对话记录'),'history','text-link')+btn(I18n.ui('学习手册'),'notes','text-link')+'</div>'+cue+'</div></div></div>',ch?'scene vn-choice':'scene');
    C.math(C.app);
    Dialogue.show(C.app.querySelector('.spoken'),[s.seed,s.day,s.dayTry,s.phase,s.line].join(':'));
  }
  function next(){
    if(Dialogue.reveal())return;
    const s=g();if(phasesWithChoice.includes(s.phase)||K.quizPhases.includes(s.phase))return;
    if(s.line+1<sceneLines().length){s.line++;}
    else if(s.phase==='ending'){s.phase='done';C.addEnding(s.ending);}
    else{K.advance(s);}
    C.persist();render();
  }
  function flags(){return g().memo.hints||(g().memo.hints={});}
  function accessHint(q){return q.hint||Tutor.units[q.unit-1].cards[q.slot]?.body||I18n.ui('先列出条件、所求事件和取值范围。');}
  function question(){
    const s=g(),q=K.current(s);if(!q){K.advance(s);C.persist();render();return;}syncDraft();
    const rec=recordActive(),exam=K.isExam(s),extra=K.queued(s),grp=extra?'extra':exam?'exam':s.phase,list=K.plan(s)[s.phase];
    const progress=extra?1:exam?(s.phase==='morning'?s.idx+1:s.idx+7):s.idx+1,total=extra?s.queue.length:exam?12:list.length;
    const kind=q.type==='num'?I18n.ui('数值填空'):q.type==='multi'?I18n.ui('不定项选择'):I18n.ui('单项选择');
    const pos=extra?I18n.ui('还剩 ')+s.queue.length+I18n.ui(' 题'):progress+' / '+total;
    const help=!!flags()[helpKey()],order=rec?.order||draft.order;
    const phaseNote=s.phase==='recall'?(K.plan(s).recallKind?.[s.idx]==='redo'?I18n.ui('原题回忆'):I18n.ui('迁移新题')):labels[grp];
    let tray='';
    if(!rec){
      if(q.type==='num')tray=I18n.ui('<div class="vn-input"><label for="num" data-speaker>我</label><input id="num" type="text" aria-label="我的数值答案" aria-describedby="num-format" inputmode="text" maxlength="82" autocomplete="off" spellcheck="false" placeholder="把算出的数告诉她，如 3/8" value="')+E(draft.text)+'"></div>';
      else tray=I18n.ui('<div class="vn-options" role="group" aria-label="我的作答">')+order.map((idx,j)=>{
        const marked=draft.selected.includes(idx);return '<button class="opt vn-option" data-act="opt" data-val="'+j+'" aria-pressed="'+marked+'"><span>'+String.fromCharCode(65+j)+'</span><span>'+E(q.options[idx])+'</span></button>';
      }).join('')+'</div>';
    }
    const art=rec&&!exam?(rec.correct?(grp==='recall'?'pose-shy':'pose-smile'):'pose-coach'):(extra?'pose-mad':'pose-coach'),bg=s.phase==='diagnostic'?'dorm':s.day===5?'night':'library';
    const meta='<span class="vn-qmeta">'+E(phaseNote)+'　'+E(pos)+'　<span>'+kind+'</span></span>';
    const context=q.context?'<div class="case-context">'+E(q.context)+'</div>':'';
    const body=rec?I18n.ui('<details class="last-q"><summary>回看题面与我的作答</summary>')+context+'<p>'+E(q.stem)+I18n.ui('</p><p><b>我的作答　</b>')+E(q.type==='num'?rec.answer:rec.answer.map(i=>q.options[i]).join(I18n.tr('　／　',' / ')))+'</p></details>'+feedback(rec,q,exam):
      context+'<div class="stem">'+E(q.stem)+'</div>'+(q.type==='num'?'<small class="small muted" id="num-format">'+E(K.answerFormat)+'</small>':'')+(help?I18n.ui('<div class="hint"><b>夹在书里的提示</b><p>')+E(accessHint(q))+'</p></div>':'');
    const skipAction=s.skipEnabled?btn(I18n.tr('跳过本题','Skip question'),'skip-question','vn-link'):
      (!extra&&!['diagnostic','recall'].includes(s.phase)?btn(I18n.tr('向她申请跳题','Ask her to skip'),'skip','vn-link'):'');
    const tools=rec?btn(I18n.ui('对话记录'),'history','vn-link'):btn(I18n.ui('草稿'),'scratch','vn-link')+(!exam&&s.phase!=='diagnostic'?btn(help?I18n.ui('已看提示'):I18n.ui('提示'),'hint','vn-link'):'')+skipAction;
    const feedbackCue=I18n.ui('<span class="vn-while-typing">显示整句</span><span class="vn-after-typing">')+(s.active?.repeat?I18n.ui('再做这一步'):s.active?.needs?I18n.ui('进入加练'):I18n.ui('继续'))+'</span>　▸';
    const primary=rec?btn(feedbackCue,'feedback-next','vn-send'):btn(exam?I18n.ui('交卷　▸'):I18n.ui('告诉她　▸'),'submit','vn-send');
    const markup='<div class="vn-stack"><div class="vn-tray">'+tray+'</div><div class="vn-utterance"><div class="speaker">林夏栀</div><div class="dialog vn-dialog"><div class="vn-scroll">'+meta+body+'</div><footer class="dialog-nav"><div class="row">'+tools+'</div>'+primary+'</footer></div></div></div>';
    C.app.innerHTML=stage(bg,art,C.header(I18n.ui('第 ')+(s.day+1)+I18n.ui(' 天　/　')+(s.day===6?I18n.ui('最后的答卷'):day().title),'study'),markup,rec?'vn-quiz vn-answered':'vn-quiz');C.math(C.app);
    const lines=C.app.querySelectorAll(rec?'.voice-line':'.stem');
    Dialogue.show(lines[lines.length-1],[s.seed,helpKey(),rec?'response-'+(rec.cause||'')+'-'+s.active.ri:'question'].join(':'));
    const inp=document.getElementById('num');if(inp)inp.oninput=e=>draft.text=e.target.value;
  }

  function readable(q){return q.type==='num'?q.answer:q.options.slice(0,q.count).join(I18n.tr('　／　',' / '));}
  function feedback(r,q,exam){
    if(exam)return I18n.ui('<div class="feedback"><h3>已收入答卷</h3><p>这道题的首次作答已经保存。</p></div>');
    const cat=(r.cause&&Object.hasOwn(VN_VOICE.cause,r.cause))?r.cause:'';
    const v=r.correct?(r.mode==='recall'&&!r.hint?VN_VOICE.recovered:VN_VOICE.right):VN_VOICE.wrong;
    return '<section class="feedback '+(r.correct?'':'bad')+'" aria-live="polite"><h3>'+(r.correct?(r.hint?I18n.ui('答对了 · 借助提示'):I18n.ui('答对了')):I18n.ui('这一笔需要回看'))+I18n.ui('</h3><p><b>答案　</b>')+E(readable(q))+'</p><p>'+E(q.reason)+'</p>'+(!r.correct?'<p class="small voice-line">'+E(v[1])+'</p><div>'+Object.keys(VN_VOICE.cause).map(k=>btn(E(I18n.ui(k)),'cause','cause','data-val="'+k+'" aria-pressed="'+(cat===k)+'"')).join('')+'</div>'+(cat?'<p><b>林夏栀　</b><span class="voice-line">'+E(VN_VOICE.cause[cat][1])+'</span></p>':''):'<p class="small voice-line">'+E(v[1])+'</p>')+'</section>';
  }
  function submit(){
    if(g().active)return;const q=K.current(g());if(!q)return;
    if(q.type==='num'&&!Number.isFinite(K.parseNum(draft.text))){C.notify(I18n.ui('请填入一个有限数值，例如 0.375、3/8 或 37.5%。'));return;}
    if(q.type!=='num'&&!draft.selected.length){C.notify(I18n.ui('先选择你的答案。'));return;}
    const s=g(),isCalc=q.type==='num'||q.tier===2,tooFast=Date.now()-draft.since<4700;
    if(!draft.checked&&isCalc&&tooFast&&!s.active&&!K.queued(s)&&!['diagnostic','recall'].includes(s.phase)){
      draft.checked=true;const line=VN_VOICE.quick;C.unlock('cg-judge');
      C.modal(I18n.ui('夏栀按住了红笔'),'<img class="full-art slim-art" src="'+C.asset(line[2])+I18n.ui('" alt="夏栀拿红笔看向你"><p>')+E(line[1])+'</p><div class="actions">'+btn(I18n.ui('回去验算'),'close','solid')+btn(K.isExam(s)?I18n.ui('确认交卷'):I18n.ui('接受同类抽查'),'quick-check')+'</div>',null,false);return;
    }
    submitNow();
  }
  function submitNow(){
    const s=g(),q=K.current(s),val=q.type==='num'?draft.text.trim():draft.selected.slice().sort((a,b)=>a-b);
    const order=draft.order.slice(),r=K.submit(s,val,!!flags()[helpKeyFor(q,s)]);
    r.order=order;C.persist();question();
  }
  function helpKeyFor(q,s){return [s.day,s.dayTry,s.phase,s.idx,q.id].join(':');}
  function intervention(kind){
    const s=g(),q=K.current(s);if(!q||s.active)return;
    if(kind==='quick'&&K.isExam(s)){C.close();submitNow();return;}
    const msg=K.intervention(s,kind);C.close();if(!msg){question();return;}
    const v=kind==='quick'?VN_VOICE.quick:kind==='focus'?VN_VOICE.focus:VN_VOICE.skip;
    C.unlock(v[2]);C.persist();question();
    C.modal(kind==='focus'?I18n.ui('夏栀重新翻开试卷'):I18n.ui('督学抽查'),'<p>'+E(v[1])+'</p>'+((v[2]||'').startsWith('cg-')?'<img class="full-art slim-art" src="'+C.asset(v[2])+'" alt="">':'')+'<p>'+E(msg)+'</p><div class="actions">'+btn(I18n.ui('回到桌前'),'close','solid')+'</div>',null,false);
  }
  function summary(done=false){
    const s=g(),finished=s.day===6,entries=finished?s.records.filter(r=>r.mode==='exam'):K.firstDaily(s),ok=entries.filter(r=>r.correct).length;
    const skipped=entries.filter(r=>r.skipped).length;
    const skipCount=skipped?' · '+I18n.tr('跳过 '+skipped+' 题',skipped+' skipped'):'';
    const title=done?VN_STORY.endings[s.ending].title:finished?I18n.ui('交卷之后'):I18n.ui('第 ')+(s.day+1)+I18n.ui(' 天 · 收起笔记');
    const msg=done?VN_STORY.endings[s.ending].tag:finished?I18n.ui('这是一张百分制答卷。打开学习手册，可以逐章查看首次作答和解析。'):K.requiresRetry(s)?VN_VOICE.strict[1]:K.reward(s)?I18n.ui('夏栀把当天的票根夹回你的笔记本。'):I18n.ui('今天留下的错题已经记在手册里，之后会用新题再见。');
    C.app.innerHTML=C.titleStage(C.header('', 'play')+'<article class="result-page"><div class="day-trail">'+Array.from({length:7},(_,i)=>'<i class="'+(i<=s.day?'past':'')+'"></i>').join('')+'</div><p class="k-mini">'+(done?I18n.ui('后日谈已收入回忆册'):E(day().theme))+'</p><h1>'+E(title)+'</h1><p>'+E(msg)+'</p><div class="ticket-note"><strong>'+(finished?s.finalScore+I18n.ui(' / 100 分'):I18n.ui('首答 ')+ok+' / '+entries.length+I18n.ui(' 题正确'))+skipCount+'</strong>　'+K.levels[s.level]+I18n.tr('档 · ',' · ')+(s.strict?I18n.ui('严格'):I18n.ui('普通'))+I18n.ui('督学</div><div class="actions">')+btn(I18n.ui('查看学习报告'),'notes')+(done?btn(I18n.ui('回标题'),'home','solid'):btn(finished?I18n.ui('去看结局'):K.requiresRetry(s)?I18n.ui('重新练这一天'):I18n.ui('进入第 ')+(s.day+2)+I18n.ui(' 天'),'next-day','solid'))+'</div></article>','panel-stage',finished&&s.ending==='trip'?'cg-snow':finished?'night':day().bg);C.math(C.app);
  }
  function render(){
    const s=g();if(!s)return;
    if(s.phase==='workshop'){Writing.screen();return;}
    if(K.quizPhases.includes(s.phase)){question();return;}
    if(s.phase==='daydone'||s.phase==='done'){summary(s.phase==='done');return;}
    scene();
  }
  function action(id,val){
    const s=g();if(!s)return;
    switch(id){
      case 'work-open':if(!Dialogue.reveal())Writing.open();return;
      case 'work-skip':Writing.skip();return;
      case 'next':next();return;
      case 'pick-choice':{if(!phasesWithChoice.includes(s.phase)||Dialogue.reveal())return;const n=Number(s.phase.at(-1)),i=Number(val);if(!day().choices[n].options[i])return;K.choose(s,n,i);C.persist();render();return;}
      case 'next-day':if(s.phase==='daydone'){K.nextDay(s);C.persist();render();}return;
      case 'history':C.modal(I18n.ui('对话记录'),(s.memo.history||[]).slice(-55).map(h=>'<div class="history-line"><b>'+E(I18n.history(h.who))+'</b>'+E(I18n.history(h.text))+'</div>').join(''),el=>{el.scrollTop=el.scrollHeight;});return;
      case 'scratch':{
        const k=helpKey(),notes=s.memo.scratch||(s.memo.scratch={});C.modal(I18n.ui('我的草稿'),I18n.ui('<p class="small muted">只在本题中保存，分数可以直接写成 3/8。</p><textarea id="scratch" maxlength="6000" aria-label="本题草稿"></textarea><div class="actions">')+btn(I18n.ui('收起草稿'),'close','solid')+'</div>',()=>{const t=document.getElementById('scratch');t.value=notes[k]||'';t.oninput=()=>{notes[k]=t.value;C.persist();};t.focus();},false);return;}
      case 'opt':{
        if(s.active)return;const q=K.current(s),i=draft.order[Number(val)];if(!q?.options[i])return;
        Dialogue.reveal();
        draft.selected=q.type==='multi'?(draft.selected.includes(i)?draft.selected.filter(j=>j!==i):draft.selected.concat(i)):[i];
        C.app.querySelectorAll('.opt').forEach(b=>b.setAttribute('aria-pressed',String(draft.selected.includes(draft.order[Number(b.dataset.val)]))));return;}
      case 'hint':if(!K.isExam(s)&&!s.active&&s.phase!=='diagnostic'){flags()[helpKey()]=true;C.persist();question();}return;
      case 'submit':submit();return;
      case 'feedback-next':if(s.active&&!Dialogue.reveal()){K.finishFeedback(s);C.persist();render();}return;
      case 'cause':if(s.active&&!K.isExam(s)&&Object.hasOwn(VN_VOICE.cause,val)){recordActive().cause=val;C.persist();question();}return;
      case 'quick-check':intervention('quick');return;
      case 'skip-question':if(K.skip(s)){C.persist();render();}return;
      case 'skip':intervention('skip');return;
    }
  }
  function surface(target){
    const s=g(), stage=target.closest?.('.stage');if(!s||!stage||!C.app.contains(stage))return;
    if(Dialogue.reveal())return;
    if(stage.classList.contains('vn-quiz')){if(s.active)action('feedback-next');return;}
    if(!stage.classList.contains('scene')||phasesWithChoice.includes(s.phase))return;
    if(s.phase==='workshop')Writing.open();else next();
  }
  function key(e){
    if(e.repeat){if(['Enter',' ','ArrowRight'].includes(e.key)&&e.target.closest?.('.stage.scene, .stage.vn-quiz')&&!e.target.matches('textarea,input,select'))e.preventDefault();return;}const target=e.target.tagName;
    if(['TEXTAREA','INPUT','SELECT'].includes(target)){if(e.key==='Enter'&&e.target.id==='num'){e.preventDefault();submit();}return;}
    if(['BUTTON','A'].includes(target)&&(e.key==='Enter'||e.key===' '))return;
    const s=g();if(K.quizPhases.includes(s.phase)){
      if(s.active&&['Enter',' ','ArrowRight'].includes(e.key)){e.preventDefault();action('feedback-next');}
      else if(!s.active&&[' ','ArrowRight'].includes(e.key)&&Dialogue.reveal()){e.preventDefault();}
      else if(!s.active&&/^[1-4a-d]$/i.test(e.key)){if(K.current(s)?.type==='num')return;const i=/\d/.test(e.key)?Number(e.key)-1:e.key.toLowerCase().charCodeAt(0)-97;if(draft.order[i]!==undefined){e.preventDefault();action('opt',i);}}
      else if(!s.active&&e.key==='Enter'){e.preventDefault();submit();}return;
    }
    if(s.phase==='workshop'){if(['Enter',' ','ArrowRight'].includes(e.key)){e.preventDefault();action('work-open');}return;}
    if(s.phase!=='daydone'&&s.phase!=='done'&&['Enter',' ','ArrowRight'].includes(e.key)){e.preventDefault();next();}
  }
  function keepDraft(){
    const s=g();
    if(!s||s.active||!K.quizPhases.includes(s.phase)||draft.key!==questionKey())return null;
    return {runId:s.runId,...draft};
  }
  function restoreDraft(saved){
    const s=g();
    if(!saved||saved.runId!==s.runId||s.active||!K.quizPhases.includes(s.phase)||saved.key!==questionKey())return;
    const size=K.current(s).options.length;
    const validIndex=i=>Number.isInteger(i)&&i>=0&&i<size;
    if(!Array.isArray(saved.order)||saved.order.length!==size||new Set(saved.order).size!==size||!saved.order.every(validIndex))return;
    if(!Array.isArray(saved.selected)||!saved.selected.every(validIndex)||typeof saved.text!=='string')return;
    draft={key:saved.key,text:saved.text.slice(0,82),selected:saved.selected,order:saved.order,checked:!!saved.checked,since:Number(saved.since)||Date.now()};
  }
  return {render,action,key,surface,keepDraft,restoreDraft,returned:()=>intervention('focus')};
})();
