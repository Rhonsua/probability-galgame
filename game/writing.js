
'use strict';
window.Writing=(()=>{
  const C=Client,E=C.E,btn=C.btn;
  const sample=(day,level)=>Workshops[day][level];
  function model(s,day){
    s.memo.writing=s.memo.writing||{};const k=String(day);
    return s.memo.writing[k]||(s.memo.writing[k]={draft:'',value:'',revealed:false,correct:null,checks:[false,false,false],complete:false});
  }
  function locked(s){return s.day===6&&(Course.isExam(s)||['mid','choice1','reply1'].includes(s.phase));}
  function skipButton(s,kind='light'){
    return s.skipEnabled?btn(I18n.tr('跳过纸笔题','Skip written problem'),'work-skip',kind):'';
  }
  function skip(){
    const s=C.run();
    if(!s?.skipEnabled||s.phase!=='workshop')return;
    const entry=model(s,s.day);
    if(!entry.complete)entry.skipped=true;
    Course.advance(s);C.persist();C.close();window.Player.render();
  }
  function launch(day,archive=false){
    const s=C.run();if(!s||locked(s)){C.notify(I18n.ui('交完两部分期末卷，就可以回来看纸笔本。'));return;}
    const w=sample(day,s.level),a=model(s,day);
    const answers=a.revealed?I18n.ui('<section class="worked"><h3>对照推导</h3>')+w.worked.map((t,i)=>'<p><b>'+I18n.tr('（','(')+(i+1)+I18n.tr('）',') ')+'</b>'+E(t)+'</p>').join('')+I18n.ui('<h3>我独立写出了哪些步骤？</h3>')+w.checkpoints.map((t,i)=>'<label class="mark-row"><input type="checkbox" data-mark="'+i+'" '+(a.checks[i]?'checked':'')+'> '+E(t)+'</label>').join('')+I18n.ui('<p class="small muted">自测答案　')+E(w.verify.answer)+'　·　'+(a.correct===null?I18n.ui('查看讲评前未提交数值'):a.correct?I18n.ui('首次数值作答正确'):I18n.ui('首次数值作答有误'))+'</p></section>':'';
    C.modal(I18n.ui('纸笔推导 · ')+w.title,'<p>'+E(w.stem)+'</p><ol class="work-tasks">'+w.tasks.map(t=>'<li>'+E(t)+'</li>').join('')+I18n.ui('</ol><label for="workDraft"><b>我的推导</b><small class="muted">　也可以写在自己的纸上</small></label><textarea aria-label="我的推导" maxlength="7000" id="workDraft">')+E(a.draft)+I18n.ui('</textarea><p><b>合上解析试一笔　</b>')+E(w.verify.ask)+'</p><small class="muted" id="work-format">'+E(Course.answerFormat)+I18n.ui('</small><input id="workNum" aria-describedby="work-format" class="num-box" placeholder="填写数值或分数" aria-label="数值自测" value="')+E(a.value)+'" '+(a.revealed?'disabled':'')+'>'+answers+'<div class="actions">'+(a.revealed?'<button id="workDone" class="solid">'+(archive?I18n.ui('收回纸笔本'):I18n.ui('收好这页，回到剧情'))+'</button>':I18n.ui('<button id="workCheck" class="solid">提交数值并对照推导</button><button id="workReveal" class="light">暂时不会，读一遍讲评</button>'))+(!archive?skipButton(s):'')+'</div>',panel=>{
      const draft=panel.querySelector('#workDraft'),num=panel.querySelector('#workNum');draft.oninput=()=>{a.draft=draft.value;C.persist();};num.oninput=()=>{a.value=num.value;C.persist();};
      panel.querySelectorAll('[data-mark]').forEach(b=>b.onchange=()=>{a.checks[Number(b.dataset.mark)]=b.checked;C.persist();});
      const reveal=submit=>{if(submit&&!Number.isFinite(Course.parseNum(num.value))){C.notify(I18n.ui('请填入一个数值，也可以选择先看讲评。'));return;}
        a.value=num.value;a.correct=submit?Course.judge({type:'num',answer:w.verify.answer},num.value):null;a.revealed=true;C.persist();launch(day,archive);const done=document.querySelector('.worked');done?.scrollIntoView({block:'start'});};
      const chk=panel.querySelector('#workCheck'),rv=panel.querySelector('#workReveal'),end=panel.querySelector('#workDone');
      if(chk)chk.onclick=()=>reveal(true);if(rv)rv.onclick=()=>reveal(false);if(end)end.onclick=()=>{a.complete=true;a.skipped=false;C.persist();if(archive){book();return;}Course.advance(s);C.persist();C.close();window.Player.render();};
    });
  }
  function open(){launch(C.run().day);}
  function book(){const s=C.run();if(!s||locked(s)){C.notify(I18n.ui('交卷后可以打开纸笔本。'));return;}
    const rows=Object.keys(s.memo.writing||{}).filter(k=>s.memo.writing[k].revealed||s.memo.writing[k].skipped).map(Number).sort();
    C.modal(I18n.ui('我的纸笔本'),rows.length?rows.map(i=>'<p><button class="light" data-workday="'+i+I18n.ui('">第 ')+(i+1)+I18n.ui(' 天　')+E(sample(i,s.level).title)+'</button>　'+(model(s,i).skipped?I18n.tr('已跳过','Skipped'):I18n.tr('自评 ','Self-check ')+model(s,i).checks.filter(Boolean).length+' / 3')+'</p>').join(''):I18n.ui('<p>每天三步联题结束后，会收到一份纸笔大题。交卷后可以在这里翻看草稿和推导。</p>'),panel=>panel.querySelectorAll('[data-workday]').forEach(b=>b.onclick=()=>launch(Number(b.dataset.workday),true)),false);
  }
  function screen(){
    const s=C.run(),w=sample(s.day,s.level);
    C.app.innerHTML='<section class="stage scene"><img class="scene-art" src="'+C.asset(VN_STORY.days[s.day].bg)+'" alt=""><img class="character" src="'+C.asset('pose-coach')+'" alt="林夏栀">'+C.header(I18n.ui('第 ')+(s.day+1)+I18n.ui(' 天　/　纸笔推导'),'play')+I18n.ui('<div class="dialog-wrap"><div class="speaker">林夏栀</div><div class="dialog"><p class="spoken">把纸往我这边挪一点。最后这道《')+E(w.title)+I18n.ui('》，你从第一行自己写到最后一行，我再把我的解法给你看。</p><div class="dialog-nav"><span>三问推导　·　一步数值自测</span>')+skipButton(s,'vn-link')+btn(I18n.ui('<span class="vn-while-typing">显示整句</span><span class="vn-after-typing">展开草稿纸</span>　▸'),'work-open','next')+'</div></div></div></section>';C.math(C.app);
    Dialogue.show(C.app.querySelector('.spoken'),[s.seed,s.day,s.dayTry,'workshop'].join(':'));
  }
  return {screen,open,skip,archive:book};
})();
