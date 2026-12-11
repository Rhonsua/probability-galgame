'use strict';
const Achievements=(()=>{
  const tr=(zh,en)=>I18n.tr(zh,en);
  const prefix='northlan.probability.v1.achievement.';
  const awards=new Set(), blocked=new Set();
  const validRunId=id=>typeof id==='string'&&/^[\w-]{1,100}$/.test(id);

  function perfectChain(g){
    const days=new Map();
    for(const r of g.records){
      if(r.mode!=='chain')continue;
      const key=r.day+'-'+r.attempt;
      if(!days.has(key))days.set(key,new Map());
      const steps=days.get(key);
      if(!steps.has(r.id))steps.set(r.id,r.correct&&!r.hint);
      if(steps.size===3&&[...steps.values()].every(Boolean))return true;
    }
    return false;
  }
  const examGraded=g=>g.day===6&&['reward','outro','daydone','ending','done'].includes(g.phase);
  const rules=[
    {id:'first',name:['第一笔','The First Answer'],detail:['独立答对一道练习题。','Answer one practice question correctly without a hint.'],test:g=>g.records.some(r=>r.mode!=='exam'&&r.correct&&!r.hint)},
    {id:'recall',name:['这次记住了','I Remember Now'],detail:['在章节或手册复测中，无提示答对一道新题。','Answer a new review question in class or in the notebook without a hint.'],test:g=>g.records.some(r=>['recall','notebook'].includes(r.mode)&&r.correct&&!r.hint)},
    {id:'chain',name:['一气呵成','Three in a Row'],detail:['同一天的三步联题，每一步都在首次作答时无提示答对。','Finish all three steps of one case correctly on the first try, without hints.'],test:perfectChain},
    {id:'paper',name:['写到最后一行','The Last Line'],detail:['完成一次纸笔推导，首次自测正确，并勾选三个独立完成的步骤。','Finish a written problem, get the number right on your first try, and mark all three steps as your own.'],test:g=>Object.values(g.memo.writing||{}).some(w=>w?.complete&&w.correct===true&&Array.isArray(w.checks)&&[0,1,2].every(i=>w.checks[i]===true))},
    {id:'six',name:['六章都走过','Six Chapters'],detail:['走完六天的复习，抵达期末考试日。','Finish six days of practice and reach exam day.'],test:g=>g.day===6},
    {id:'pass',name:['及格线之上','A Passing Grade'],detail:['交完期末卷，取得至少 60 分。','Finish the final exam with at least 60 points.'],test:g=>examGraded(g)&&g.finalScore>=60},
    {id:'tickets',name:['八十五分的约定','The 85-Point Promise'],detail:['交完期末卷，取得至少 85 分。','Finish the final exam with at least 85 points.'],test:g=>examGraded(g)&&g.finalScore>=85},
    {id:'ending',name:['读到最后','The Last Page'],detail:['读完任意一个结局的后日谈。','Read an ending to its last line.'],test:g=>g.phase==='done'}
  ];
  const knownAwards=new Set(rules.map(r=>r.id));
  function acceptKey(key){
    if(typeof key!=='string'||!key.startsWith(prefix))return;
    const suffix=key.slice(prefix.length);
    if(suffix.startsWith('award.')&&knownAwards.has(suffix.slice(6)))awards.add(suffix.slice(6));
    if(suffix.startsWith('block.')&&validRunId(suffix.slice(6)))blocked.add(suffix.slice(6));
  }
  function refresh(){
    try{for(let i=0;i<localStorage.length;i++)acceptKey(localStorage.key(i));}catch{}
  }
  refresh();
  window.addEventListener('storage',e=>{if(e.newValue)acceptKey(e.key);});

  // Each entry has its own key so a stale tab or an older save cannot overwrite another entry.
  function mark(group,id){
    const set=group==='award'?awards:blocked;
    if(set.has(id))return;
    set.add(id);
    try{localStorage.setItem(prefix+group+'.'+id,'1');}
    catch{window.VNUI?.notify(tr('本机无法保存成就。请从设置复制存档。','Achievements could not be saved here. Copy your save in Settings.'));}
  }
  function reconcile(g){
    if(!g)return;
    // Copies of a save made before run IDs existed must still refer to the same playthrough.
    if(!g.runId)g.runId='legacy-'+(g.seed>>>0)+'-'+(Number.isSafeInteger(g.created)?g.created:0);
    g.skipEnabled=g.skipEnabled===true;
    try{if(localStorage.getItem(prefix+'block.'+g.runId))blocked.add(g.runId);}catch{}
    g.achievementsBlocked=!!(g.achievementsBlocked||g.skipEnabled||blocked.has(g.runId));
    if(g.achievementsBlocked)mark('block',g.runId);
  }
  function collect(g){
    reconcile(g);
    if(!g||g.achievementsBlocked)return [];
    const earned=rules.filter(rule=>!awards.has(rule.id)&&rule.test(g));
    earned.forEach(rule=>mark('award',rule.id));
    return earned.map(rule=>tr(...rule.name));
  }
  function setSkipping(g,enabled){
    if(!g)return;
    collect(g);
    g.skipEnabled=enabled;
    reconcile(g);
  }
  function pack(){
    refresh();
    return {unlocked:[...awards],blockedRuns:[...blocked]};
  }
  function merge(book){
    if(Array.isArray(book?.unlocked))book.unlocked.filter(id=>knownAwards.has(id)).forEach(id=>mark('award',id));
    if(Array.isArray(book?.blockedRuns))book.blockedRuns.filter(validRunId).forEach(id=>mark('block',id));
  }
  const title=()=>tr('成就','Achievements');
  const skipTitle=()=>tr('允许跳题','Allow question skipping');
  function skipNote(){
    return tr('开启即永久停止本周目解锁新成就，已获成就保留。跳过的题得 0 分，不计为答对。开启时严格督学允许直接进入次日。',
      'Turning this on ends new achievements for this run. You keep the ones you earned. Skipped questions earn zero points. In strict mode you can move on to the next day while skipping is on.');
  }
  function setupControl(enabled){
    return '<fieldset class="set-group"><legend>'+skipTitle()+'</legend><label><input id="allowSkip" type="checkbox" '+(enabled?'checked':'')+'> '+
      tr('答题时显示跳过按钮','Show a Skip button on questions')+'</label><p class="detail small">'+skipNote()+'</p></fieldset>';
  }
  function pauseControl(g){
    const state=g.skipEnabled?tr('跳题已开启','Skipping is on'):tr('跳题已关闭','Skipping is off');
    return Client.btn(state,'skip-setting');
  }
  function settings(g){
    const label=g.skipEnabled?tr('关闭跳题','Turn skipping off'):tr('开启跳题','Turn skipping on');
    const state=g.achievementsBlocked?tr('本周目已锁定成就资格。关闭跳题后也无法再解锁新成就。','New achievements are locked for this run, even after you turn skipping off.'):'';
    Client.modal(skipTitle(),'<p>'+skipNote()+'</p>'+(state?'<p>'+state+'</p>':'')+'<div class="actions">'+Client.btn(tr('返回暂停菜单','Back to pause menu'),'pause')+Client.btn(label,'toggle-skip','solid')+'</div>',null,false);
  }
  function show(g){
    refresh();reconcile(g);
    const state=g?(g.achievementsBlocked?tr('本周目无法再解锁新成就。','New achievements are locked for this run.'):tr('本周目可以解锁成就。','You can earn achievements in this run.')):'';
    const rows=rules.map(rule=>{
      const unlocked=awards.has(rule.id);
      return '<div class="history-line"><strong>'+tr(...rule.name)+'</strong> · '+(unlocked?tr('已获得','Earned'):tr('未获得','Locked'))+'<br><small>'+tr(...rule.detail)+'</small></div>';
    }).join('');
    Client.modal(title(),'<p><strong>'+awards.size+' / '+rules.length+'</strong>　'+state+'</p>'+rows);
  }
  return {title,setupControl,pauseControl,settings,show,setSkipping,reconcile,collect,pack,merge};
})();
