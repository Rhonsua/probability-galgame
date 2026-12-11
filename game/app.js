
'use strict';
const Client = (() => {
  const app=document.getElementById('app'), layer=document.getElementById('overlay');
  const NS='northlan.probability.v1.', E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function load(key,fallback){try{const val=localStorage.getItem(NS+key);return val?JSON.parse(val):fallback;}catch{return fallback;}}
  function save(key,value){try{localStorage.setItem(NS+key,JSON.stringify(value));return true;}catch{notify(I18n.ui('本机存储未能写入。可从设置复制存档文本。'));return false;}}
  let g=load('run',null),settings=Object.assign({sound:false,volume:.33,large:false},load('prefs',{})), album=Object.assign({arts:[],ends:[]},load('album',{}));
  if(g&&!Course.valid(g))g=null;
  if(g)Achievements.reconcile(g);
  let page='home', draft={level:1,strict:false},lastFocus=null,timer=0,lastTime=Date.now(),modalOpen=false,paused=false,held=false;
  const artTitles={'cg-early':I18n.ui('早八的热豆浆'),'cg-judge':I18n.ui('红笔的距离'),'cg-phone':I18n.ui('离桌之前'),'cg-ink':I18n.ui('纸上的小乌龟'),'cg-earphone':I18n.ui('耳机的另一半'),'cg-rain':I18n.ui('雨夜的两只杯子'),'cg-snow':I18n.ui('北岚初雪'),'cg-parting':I18n.ui('没有寄出的车票')};
  const allowedArt=new Set(['cover','library','night','dorm','pose-smile','pose-coach','pose-sad','pose-cold','pose-shy','pose-mad',...Object.keys(artTitles)]);
  function asset(id){return 'assets/'+(allowedArt.has(id)?id:'library')+'.png';}
  function unlock(id){if(artTitles[id]&&!album.arts.includes(id)){album.arts.push(id);save('album',album);}}
  function addEnding(id){if(!album.ends.includes(id)){album.ends.push(id);save('album',album);}}
  function currentNames(){return Names.normalize((page==='setup'?draft.names:null)||g?.names||settings.names||Names.defaults);}
  function notify(s){const t=document.getElementById('toast');t.textContent=s;Names.paint(t,currentNames());clearTimeout(timer);timer=setTimeout(()=>t.textContent='',3200);}
  function persist(){if(g){
    const earned=Achievements.collect(g);
    g.lastSaved=Date.now();save('run',g);
    if(earned.length&&page==='play')notify(I18n.tr('获得成就 · ','Achievement earned · ')+earned.join(' / '));
  }}
  function touchClock(){const now=Date.now();if(g&&page==='play'&&!document.hidden&&!paused&&g.phase!=='done')g.elapsed+=Math.max(0,Math.min(20000,now-lastTime));lastTime=now;}
  setInterval(()=>{touchClock();if(page==='play'&&g)persist();},15000);
  function math(el){
    const iter=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];
    while(iter.nextNode()){const n=iter.currentNode;if(n.nodeValue.includes('$')&&!n.parentElement?.closest('.katex,script,style,textarea,input,code'))nodes.push(n);}
    for(const n of nodes){
      const value=n.nodeValue, rx=/\$([^$\n]+)\$/g,frag=document.createDocumentFragment();let at=0,m;
      while((m=rx.exec(value))){frag.append(value.slice(at,m.index));const span=document.createElement('span');try{window.katex.render(m[1],span,{throwOnError:true,strict:'ignore',trust:false});}catch{span.textContent=m[1];}frag.append(span);at=rx.lastIndex;}
      if(at){frag.append(value.slice(at));n.replaceWith(frag);}
    }
    Names.paint(el,currentNames());
  }
  function close(){if(!modalOpen)return;layer.hidden=true;layer.replaceChildren();modalOpen=false;paused=false;lastTime=Date.now();Dialogue.schedule();if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});}
  function modal(title,html,afterRender,wide=true){
    touchClock();if(!modalOpen)lastFocus=document.activeElement;modalOpen=true;Dialogue.schedule();layer.hidden=false;
    layer.innerHTML='<section class="modal '+(wide?'wide':'')+'" role="dialog" aria-modal="true" aria-labelledby="dlgTitle"><header><h2 id="dlgTitle">'+E(title)+I18n.ui('</h2><button class="cross" data-act="close" aria-label="关闭">×</button></header><div class="modal-body">')+html+'</div></section>';
    math(layer);afterRender?.(layer.querySelector('.modal-body'));const focus=layer.querySelector('button,input,textarea');focus?.focus({preventScroll:true});
  }
  function btn(label,act,kind='light',extra=''){return '<button class="'+kind+'" data-act="'+act+'" '+extra+'>'+label+'</button>';}
  function header(title='',mode='normal'){
    return '<header class="bar"><div class="'+(title?'scene-top-info':'brand')+'">'+(title?E(title):I18n.ui('<span class="brand-mark" aria-hidden="true">P</span>七日约定'))+'</div><div class="bar-right">'+
      (mode==='study'?btn(I18n.ui('学习手册'),'notes','bar-btn'):'')+(mode==='play'||mode==='study'?btn(I18n.ui('暂停'),'pause','bar-btn'):btn(settings.sound?I18n.ui('♫ 音乐开'):I18n.ui('♪ 音乐关'),'music','bar-btn'))+
      (mode==='normal'?btn('Language','language','bar-btn')+btn(I18n.ui('设置'),'settings','bar-btn'):'')+'</div></header>';
  }
  function titleStage(inner,cls='panel-stage',bg='cover'){return '<section class="stage '+cls+'"><img class="stage-bg" src="'+asset(bg)+'" alt="">'+inner+'</section>';}
  function render(){close();document.body.classList.toggle('large-type',settings.large);if(page==='play'&&g){window.Player.render();return;}if(page==='setup'){setup();return;}home();}
  function home(){
    page='home';app.innerHTML='<section class="stage title-screen"><img class="title-art" src="'+asset('cover')+I18n.ui('" alt="林夏栀在冬日图书馆的窗边举起两张车票">')+header()+I18n.ui('<div class="title-content"><div class="kicker">冬季学期 · 期末前七天</div><h1>概率论<span class="sub">不挂科才能谈恋爱<i>？！</i></span></h1><p class="tagline">“八十五分，两张去北岚的票。说好了啊。”</p><div class="hero-actions">')+
      (g?'<button class="hero-btn primary" data-act="continue"><b>'+(g.phase==='done'?I18n.ui('查看本周目'):I18n.ui('继续上次'))+'</b><span>→</span></button>':'')+
      '<button class="hero-btn '+(g?'':'primary')+I18n.ui('" data-act="start"><b>开始七日复习</b><span>→</span></button><button class="hero-btn" data-act="gallery"><b>回忆册</b><span>◇</span></button>')+
      btn('<b>'+Achievements.title()+'</b><span aria-hidden="true">☆</span>','achievements','hero-btn')+I18n.ui('</div></div><footer class="title-foot"><span>概率论与数理统计　·　单周目约 4 小时　·　v1.0.3</span><button class="text-link" data-act="notes">学习手册 ↗</button></footer></section>');
    Names.paint(app,currentNames());Score.scene('day');
  }
  function setup(){
    page='setup';const levels=[[I18n.ui('基础'),I18n.ui('识别条件，熟悉公式')],[I18n.ui('期末'),I18n.ui('按模拟卷的典型难度')],[I18n.ui('挑战'),I18n.ui('复合构造、分段与推导')]];
    const pick=(act,i,title,desc,on)=>'<button data-act="'+act+'" data-val="'+i+'" class="pick" aria-pressed="'+on+'"><b>'+title+'</b><small>'+desc+'</small></button>';
    app.innerHTML=titleStage(header()+I18n.ui('<section class="setup"><p class="k-mini">与林夏栀立下约定</p><h1>选好这周的复习方式</h1><p>七天走完概率与统计六个专题，最后交一张百分制试卷。每次答题后都会自动存档。</p>')+Names.fieldHTML(currentNames())+I18n.ui('<fieldset class="set-group"><legend>题目难度</legend><div class="pick-grid">')+levels.map((a,i)=>pick('level',i,...a,draft.level===i)).join('')+I18n.ui('</div></fieldset><fieldset class="set-group"><legend>督学规则</legend><div class="pick-grid two">')+pick('strict',0,I18n.ui('普通督学'),I18n.ui('可停下来查笔记。错题记入复习计划。'),!draft.strict)+pick('strict',1,I18n.ui('严格督学'),I18n.ui('日练错一题加练三题，首答正确率须达 85%。'),draft.strict)+'</div></fieldset><p class="detail small">'+(draft.strict?I18n.ui('未暂停就切走或尝试跳题会留督学记录。每日未达标要重练；期末卷按首次提交计分。'):I18n.ui('算得快可以回看草稿。暂停后能放心离开；期末卷独立作答。'))+'</p>'+Achievements.setupControl(draft.skipEnabled)+'<div class="actions">'+btn(I18n.ui('返回'),'home')+btn(I18n.ui('签下约定 · 开始'),'begin','solid')+'</div></section>');Names.paint(app,currentNames());
  }
  app.addEventListener('change',e=>{if(page==='setup'&&e.target.id==='allowSkip')draft.skipEnabled=e.target.checked;});
  function begin(){
    draft.names=Names.readFields(app);
    const go=()=>{g=Course.start(draft.level,draft.strict);Achievements.setSkipping(g,!!draft.skipEnabled);g.names=Names.normalize(draft.names);settings.names=g.names;save('prefs',settings);persist();page='play';close();render();};
    if(g&&g.phase!=='done')modal(I18n.ui('开始新周目'),I18n.ui('<p>新周目会替换本机当前进度，已经收进回忆册的插画和结局会保留。需要留一份旧进度，可以先复制存档。</p><div class="actions">')+btn(I18n.ui('先复制存档'),'transfer')+I18n.ui('<button class="solid" id="replaceRun">替换并开始</button></div>'),()=>document.getElementById('replaceRun').onclick=go,false);else go();
  }
  function settingsPanel(){
    modal(I18n.ui('设置'),'<div class="row">'+btn(settings.sound?I18n.ui('关闭音乐'):I18n.ui('开启音乐'),'music')+I18n.ui('<label>伴奏音量 <input id="volume" type="range" min="0" max="100" value="')+Math.round(settings.volume*100)+'"></label></div><div class="actions">'+btn(settings.large?I18n.ui('正文使用标准字号'):I18n.ui('放大正文'),'large')+btn(I18n.ui('更改角色姓名'),'rename')+btn(I18n.ui('复制或导入存档'),'transfer')+btn('Language','language')+'</div>',()=>{document.getElementById('volume').oninput=e=>{settings.volume=Number(e.target.value)/100;Score.volume(settings.volume);save('prefs',settings);};},false);
  }
  function transfer(){
    if(g)persist();
    const pack=JSON.stringify({format:'BEILAN-1',run:g,album,achievements:Achievements.pack()});
    modal(I18n.ui('携带存档'),I18n.ui('<p>复制整段存档，在另一台设备打开同一游戏，粘贴到这里即可接着玩。</p><textarea id="saveText" spellcheck="false" aria-label="存档文本"></textarea><div class="actions">')+btn(I18n.ui('全选并复制'),'copy-save')+btn(I18n.ui('导入这份存档'),'import-save','solid')+'</div>',()=>{document.getElementById('saveText').value=pack;},false);
  }
  function importSave(){
    let f;try{f=JSON.parse(document.getElementById('saveText').value);if(f.format!=='BEILAN-1'||!Course.valid(f.run))throw 0;}catch{notify(I18n.ui('无法识别这段存档，请检查是否复制完整。'));return;}
    modal(I18n.ui('载入进度'),I18n.ui('<p>载入第 ')+(f.run.day+1)+I18n.tr(' 天的进度，替换当前周目。两份回忆册将合并。</p>','. This replaces your current run and combines both memory collections.</p>')+I18n.tr('<p>成就也会合并，已失去的周目资格无法恢复。</p>','<p>Achievements will be merged. Runs with locked achievements stay locked.</p>')+'<div class="actions">'+btn(I18n.ui('返回'),'transfer')+I18n.ui('<button class="solid" id="importOk">确定载入</button></div>'),()=>{document.getElementById('importOk').onclick=()=>{Achievements.merge(f.achievements);g=f.run;album.arts=[...new Set([...album.arts,...(Array.isArray(f.album?.arts)?f.album.arts.filter(x=>artTitles[x]):[])])];album.ends=[...new Set([...album.ends,...(Array.isArray(f.album?.ends)?f.album.ends.filter(x=>Object.hasOwn(VN_STORY.endings,x)):[])])];save('album',album);persist();page='play';render();notify(I18n.ui('已载入进度'));};},false);
  }
  function gallery(){
    const tiles=Object.entries(artTitles).map(([id,t])=>album.arts.includes(id)?'<button class="memory" data-act="art" data-val="'+id+'"><img src="'+asset(id)+'" loading="lazy" alt=""><figcaption>'+E(t)+'</figcaption></button>':I18n.ui('<div class="memory"><div class="locked">◇</div><figcaption>尚未遇见</figcaption></div>')).join('');
    const ends=Object.entries(VN_STORY.endings).map(([id,e])=>album.ends.includes(id)?btn(E(e.title),'epilogue','mini','data-val="'+id+'"'):I18n.ui('<span class="mini muted">待解锁</span>')).join('');
    modal(I18n.ui('回忆册'),I18n.ui('<p>事件插画 ')+album.arts.length+' / '+Object.keys(artTitles).length+I18n.ui('　·　结局 ')+album.ends.length+' / '+Object.keys(VN_STORY.endings).length+'</p><div class="gallery">'+tiles+I18n.ui('</div><h3>七天以后的故事</h3><div class="row">')+ends+'</div>');
  }
  function pause(){
    modal(I18n.ui('暂停休息'),I18n.ui('<p>已经保存到这里。离开窗口前可以把这张暂停夹留在桌上。</p><div class="actions">')+btn(I18n.ui('继续'),'close','solid')+btn(I18n.ui('学习手册'),'notes')+btn(I18n.ui('我的纸笔本'),'work-list')+btn(Achievements.title(),'achievements')+Achievements.pauseControl(g)+btn(I18n.ui('设置与存档'),'settings')+btn(I18n.ui('回标题'),'home')+'</div>',null,false);paused=true;
  }
  function setPage(v){touchClock();page=v;persist();render();}
  function action(id,val){
    switch(id){
      case 'language':
        modal('Language','<div class="actions">'+['zh','en'].map((code,i)=>btn(i?'English':'中文','set-language','light','lang="'+(i?'en':'zh-CN')+'" aria-pressed="'+(I18n.en===!!i)+'" data-val="'+code+'"')).join('')+'</div>',null,false);
        return;
      case 'set-language':
        if(!['zh','en'].includes(val))return;
        if(page==='setup')draft.names=Names.readFields(app);
        touchClock();persist();
        try { if(!I18n.change(val,{page,draft,question:page==='play'?Player.keepDraft():null}))close(); }
        catch { notify(I18n.tr('无法保存语言选择，请检查本机存储。','Could not save the language setting. Check local storage.')); }
        return;
      case 'home':setPage('home');return;
      case 'start':draft={level:g?.level??1,strict:g?.strict??false,skipEnabled:false,names:currentNames()};setPage('setup');return;
      case 'level':draft.names=Names.readFields(app);draft.level=Number(val);setup();return;
      case 'strict':draft.names=Names.readFields(app);draft.strict=val==='1';setup();return;
      case 'begin':begin();return;
      case 'continue':setPage('play');return;
      case 'close':close();return;
      case 'pause':pause();return;
      case 'achievements':if(g)persist();Achievements.show(g);return;
      case 'skip-setting':if(page==='play'&&g)Achievements.settings(g);return;
      case 'toggle-skip':if(page==='play'&&g){Achievements.setSkipping(g,!g.skipEnabled);persist();render();pause();}return;
      case 'notes':window.Notebook.open('report');return;
      case 'errors':window.Notebook.open('errors');return;
      case 'gallery':gallery();return;
      case 'art':if(album.arts.includes(val))modal(artTitles[val],'<img class="full-art" src="'+asset(val)+'" alt="'+E(artTitles[val])+'"><div class="actions">'+btn(I18n.ui('返回回忆册'),'gallery')+'</div>');return;
      case 'epilogue':if(album.ends.includes(val)){const end=VN_STORY.endings[val];modal(end.title,end.lines.map(l=>'<div class="history-line"><b>'+E(l[0])+'</b>'+E(l[1])+'</div>').join('')+'<div class="actions">'+btn(I18n.ui('返回回忆册'),'gallery')+'</div>');}return;
      case 'music':settings.sound=!settings.sound;settings.sound?Score.start():Score.stop();save('prefs',settings);if(modalOpen)settingsPanel();else render();return;
      case 'large':settings.large=!settings.large;save('prefs',settings);document.body.classList.toggle('large-type',settings.large);settingsPanel();return;
      case 'settings':settingsPanel();return;
      case 'rename':modal(I18n.ui('故事里的名字'),Names.fieldHTML(currentNames())+'<div class="actions">'+btn(I18n.ui('保存名字'),'save-names','solid')+'</div>',null,false);return;
      case 'save-names':{const pair=Names.readFields(layer);settings.names=pair;if(g)g.names=pair;if(page==='setup')draft.names=pair;save('prefs',settings);persist();render();notify(I18n.ui('名字已写回存档'));return;}
      case 'work-list':window.Writing.archive();return;
      case 'transfer':transfer();return;
      case 'import-save':importSave();return;
      case 'copy-save':{const el=document.getElementById('saveText');el.select();try{if(document.execCommand('copy'))notify(I18n.ui('已复制存档'));else notify(I18n.ui('存档已全选，可用系统复制'));}catch{notify(I18n.ui('存档已全选，可用系统复制'));}return;}
    }
    if(page==='play')window.Player?.action(id,val);
  }
  document.addEventListener('click',e=>{
    if(settings.sound)Score.start();
    const b=e.target.closest?.('[data-act]');if(b){if(!b.disabled&&(!modalOpen||layer.contains(b)))action(b.dataset.act,b.dataset.val);return;}
    if(e.target===layer){close();return;}
    if(modalOpen||page!=='play'||e.defaultPrevented||e.button!==0||!app.contains(e.target))return;
    if(e.target.closest?.('button,a,input,label,textarea,select,summary,details,form,[contenteditable="true"],[role="button"]'))return;
    if(window.getSelection()?.isCollapsed===false)return;
    window.Player?.surface(e.target);
  });
  function back(){if(modalOpen){close();return true;}if(page==='play'){pause();return true;}if(page==='setup'){setPage('home');return true;}return false;}
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){if(back())e.preventDefault();return;}
    if(modalOpen){
      if(e.key==='Tab'){const a=[...layer.querySelectorAll('button:not(:disabled),textarea,input,select,a[href]')].filter(b=>b.getClientRects().length);if(a.length&&e.shiftKey&&document.activeElement===a[0]){a[a.length-1].focus();e.preventDefault();}else if(a.length&&!e.shiftKey&&document.activeElement===a[a.length-1]){a[0].focus();e.preventDefault();}}return;
    }
    if(page==='play'&&!e.ctrlKey&&!e.metaKey&&!e.altKey)window.Player?.key(e);
  });
  document.addEventListener('visibilitychange',()=>{touchClock();Dialogue.schedule();if(document.hidden){held=page==='play'&&!modalOpen&&!paused&&g?.strict&&Course.quizPhases.includes(g.phase)&&!g.active;persist();}else{lastTime=Date.now();if(held&&page==='play'&&!modalOpen){held=false;window.Player?.returned();}}});
  window.addEventListener('pagehide',()=>{touchClock();persist();});
  window.gameBack=back;
  window.VNUI={run:()=>g,modal,close,math,escape:E,persist,notify};
  window.addEventListener('DOMContentLoaded',()=>{
    const saved=I18n.resume();
    if(saved?.page==='play'&&g){page='play';Player.restoreDraft(saved.question);}
    if(saved?.page==='setup'&&saved.draft){page='setup';Object.assign(draft,saved.draft);}
    Score.volume(settings.volume);render();
  });
  return {app,run:()=>g,persist,render,setPage,notify,math,modal,close,btn,header,titleStage,asset,unlock,addEnding,E,score:Score,get modalOpen(){return modalOpen;}};
})();
