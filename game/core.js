/* 七日期末约定 · 本地课程和存档模型 */
'use strict';
const Course = (() => {
  const units = Object.create(null), items = Object.create(null);
  const titles = [I18n.ui('事件与条件概率'),I18n.ui('随机变量与分布'),I18n.ui('联合分布与函数变换'),I18n.ui('期望、方差与协方差'),I18n.ui('极限定理与抽样分布'),I18n.ui('参数估计与假设检验')];
  const levels = [I18n.ui('基础'),I18n.ui('期末'),I18n.ui('挑战')];
  function random(seed) {
    let n = (seed >>> 0) || 1;
    return () => { n = (n + 0x6d2b79f5) >>> 0; let z = Math.imul(n ^ n >>> 15,n | 1); z ^= z + Math.imul(z ^ z >>> 7,z | 61); return ((z ^ z >>> 14) >>> 0)/4294967296; };
  }
  function hash(value) { let h=2166136261; for(const c of String(value))h=Math.imul(h ^ c.charCodeAt(0),16777619); return h>>>0; }
  function shuffle(values,seed) {
    const a=values.slice(), r=random(seed);
    for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a;
  }
  const answerFormat = I18n.ui('整数填准确值。非整数可填准确分数，或四舍五入保留至少三位有效数字。');
  const numberToken = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  function normalizedNumber(raw) {
    return String(raw).normalize('NFKC').trim().replace(/−/g,'-').replace(/[⁄∕]/g,'/');
  }
  function parseNum(raw) {
    const text = normalizedNumber(raw), percent = text.endsWith('%');
    if (text.length > 128) return NaN;
    const parts = (percent ? text.slice(0, -1) : text).split('/').map(s => s.trim());
    if (parts.length > 2 || parts.some(s => !numberToken.test(s))) return NaN;
    const values = parts.map(Number);
    if (values.some((v, i) => !Number.isFinite(v) || (v === 0 && /[1-9]/.test(parts[i].split(/e/i)[0])))) return NaN;
    const value = values[0] / (values[1] ?? 1) / (percent ? 100 : 1);
    return Number.isFinite(value) && (value !== 0 || values[0] === 0) ? value : NaN;
  }
  // Keep exact fractions exact even when two large integers round to the same double.
  function decimalRatio(token) {
    const [mantissa, exponent = '0'] = token.trim().toLowerCase().split('e');
    const [whole, decimals = ''] = mantissa.split('.');
    const digits = BigInt(whole + decimals);
    if (digits === 0n) return [0n, 1n];
    const scale = Number(exponent) - decimals.length;
    return scale >= 0 ? [digits * 10n ** BigInt(scale), 1n] : [digits, 10n ** BigInt(-scale)];
  }
  function exactRatio(raw) {
    const text = normalizedNumber(raw), percent = text.endsWith('%');
    const [top, bottom = '1'] = (percent ? text.slice(0, -1) : text).split('/');
    const [a, b] = decimalRatio(top), [c, d] = decimalRatio(bottom);
    return [a * d, b * c * (percent ? 100n : 1n)];
  }
  function identify(unit,stem) {
    const tests=[
      [/独立|互斥|补事件|容斥|至少|相互独立/,/全概率|来源|来自|错印|机器|后验|贝叶斯/],
      [/变换|分布函数|原像|跳跃|跳点|平方|X\^2|\\ln|密度/,/期望|等待|指数|泊松|几何|次试验/],
      [/条件|给定|已知.*时/,/极值|max|min|最大|最小|Z=|范围|分段|变换/],
      [/协方差|相关|Cov|rho/,/相加|和的|组合|系数|不等式|条件期望|全方差|求和/],
      [/中心极限|近似|正态近似|标准化/,/卡方|抽样|自由度|枢轴|样本方差|t\$|\bF\b/],
      [/区间|置信|半长|半宽/,/检验|拒绝|显著|备择|原假设|一类|二类/]
    ][unit-1];
    if(unit===1)return tests[1].test(stem)?1:tests[0].test(stem)?2:0;
    return tests[1].test(stem)?2:tests[0].test(stem)?1:0;
  }
  function register(unit,text) {
    let tier=0, section=null, titleLine=false;units[unit]=[0,1,2].map(()=>({practice:[],chain:[],context:''}));
    for(const line of text.trim().split(/\r?\n/).map(s=>s.trim()).filter(Boolean)){
      if(/^#(?:case)?[012]$/.test(line)){tier=Number(line.slice(-1));section=line.includes('case')?'chain':'practice';titleLine=section==='chain';continue;}
      const f=line.split('¦').map(s=>s.trim()), set=units[unit][tier];
      if(titleLine){set.context=f.join(' · ');titleLine=false;continue;}
      const numeric=f[0].startsWith('N '), multi=/^M([23]) /.exec(f[0]), count=multi?Number(multi[1]):1;
      const stem=f[0].replace(/^(N |M[23] )/,''), id=[unit,tier,section,set[section].length].join('.');
      if(f.length!==(numeric?3:6)||numeric&&!Number.isFinite(parseNum(f[1])))throw Error('题目字段无效 '+id+' '+line);
      items[id]={id,unit,tier,stem,type:numeric?'num':multi?'multi':'single',options:numeric?[]:f.slice(1,-1),answer:numeric?f[1]:'',count,reason:f[f.length-1],context:section==='chain'?set.context:'',slot:items[id]?.slot ?? identify(unit,stem)};
      set[section].push(id);
    }
    for(const set of units[unit])if(set.practice.length!==9||set.chain.length!==3)throw Error('题量不符 '+unit);
  }
  function variant(unit,level,seed,slot) {return ['v',unit,level,seed>>>0,slot].join('.');}
  function get(id){
    if(items[id])return items[id];const a=id.split('.');
    if(a.length!==5||a[0]!=='v')throw Error('未知题目 '+id);
    const [u,t,s,k]=a.slice(1).map(Number),q=window.Tutor.makeVariant(u,t,s,k);
    return {id,unit:u,tier:t,stem:q.stem,options:q.options||[],answer:String(q.answer??''),count:1,type:q.options?.length?'single':'num',context:'',slot:k,hint:q.hint,reason:q.reason,skill:q.skill};
  }
  function judge(q,val){
    if(q.type==='num'){
      const x=parseNum(val),y=parseNum(q.answer);
      if(!Number.isFinite(x)||!Number.isFinite(y))return false;
      if(Number.isInteger(y)||normalizedNumber(val).includes('/')){
        const [a,b]=exactRatio(val),[c,d]=exactRatio(q.answer);
        return a*d===b*c;
      }
      const equalAtPrecision = expected => Math.abs(x - expected) <= Math.abs(expected) * Number.EPSILON * 2;
      if(equalAtPrecision(y))return true;
      if(x===0)return false;
      for(let digits=3; digits<=16; digits++){
        if(equalAtPrecision(Number(y.toPrecision(digits))))return true;
      }
      return false;
    }
    return Array.isArray(val)&&val.length===q.count&&new Set(val).size===q.count&&val.every(i=>Number.isInteger(i)&&i>=0&&i<q.count);
  }
  const phases=['intro','diagnostic','choice0','reply0','recall','morning','mid','choice1','reply1','afternoon','chain','workshop','reward','outro','daydone'];
  const quizPhases=['diagnostic','recall','morning','afternoon','chain'];
  function start(level,strict,seed=Date.now()>>>0){
    const runId=globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
    return {version:1,runId,skipEnabled:false,achievementsBlocked:false,seed:seed>>>0,level,strict,day:0,phase:'intro',line:0,dayTry:0,plans:{},idx:0,choice:{},bond:5,flags:0,review:[],records:[],memo:{},daily:[],finalScore:0,ending:'',queue:[],active:null,elapsed:0,created:Date.now(),lastSaved:Date.now(),serial:0,adjusted:false};
  }
  const dayKey=g=>g.day+'-'+g.dayTry;
  function plan(g){
    const key=dayKey(g);if(g.plans[key])return g.plans[key];
    const u=g.day+1, t=g.level, seed=hash(g.seed+'|'+key), getV=(u,slot,offset)=>variant(u,t,hash(seed+'v'+offset),slot);
    const recall=g.review.filter(v=>!v.passed&&v.due<=g.day&&v.lastDay!==g.day).sort((a,b)=>a.due-b.due||a.tries-b.tries).slice(0,3);
    const deck={diagnostic:g.day===0&&g.dayTry===0?Array.from({length:6},(_,i)=>getV(i+1,0,i)):[],recall:[],recallKeys:[],recallKind:[],morning:[],afternoon:[],chain:[]};
    for(const [i,r] of recall.entries()){
      if(r.source){deck.recall.push(r.source);deck.recallKeys.push(r.key);deck.recallKind.push('redo');}
      deck.recall.push(getV(r.unit,r.slot,30+i));deck.recallKeys.push(r.key);deck.recallKind.push('recall');
    }
    if(u<=6){const set=units[u][t],base=shuffle(set.practice.slice(0,7),seed);
      if(g.dayTry>0)for(const i of [0,3,6])base[i]=getV(u,get(base[i]).slot,80+i);
      deck.morning=base.slice(0,4);deck.afternoon=base.slice(4);deck.chain=set.chain.slice();}
    else{const exam=shuffle(titles.flatMap((_,i)=>units[i+1][t].practice.slice(7,9)),seed);deck.morning=exam.slice(0,6);deck.afternoon=exam.slice(6);}
    return g.plans[key]=deck;
  }
  function queued(g){return g.queue.length>0;}
  function current(g){
    const id=queued(g)?g.queue[0].id:plan(g)[g.phase]?.[g.idx];
    return id?get(id):null;
  }
  function isExam(g){return g.day===6&&['morning','afternoon'].includes(g.phase);}
  function primary(g){return !queued(g)&&['morning','afternoon','chain'].includes(g.phase);}
  function recordWeak(g,q){
    const key=q.unit+'.'+q.slot;
    let w=g.review.find(x=>x.key===key);
    if(!w){w={key,unit:q.unit,slot:q.slot,source:q.id,due:Math.min(6,g.day+2),passed:false,tries:0,lastDay:-1};g.review.push(w);}
    else if(w.passed){w.passed=false;w.source=q.id;w.due=Math.min(6,g.day+2);}
    else if(!w.source)w.source=q.id;
    return w;
  }
  function extras(g,base,count) { for(let i=0;i<count;i++)g.queue.push({id:variant(base.unit,g.level,hash(g.seed+'extra'+(++g.serial)),base.slot),kind:'extra'}); }
  function questionMode(g) {
    if(queued(g))return g.queue[0].kind;
    if(isExam(g))return 'exam';
    return g.phase==='recall'?(plan(g).recallKind?.[g.idx]||'recall'):g.phase;
  }
  function submit(g,value,hint=false){
    if(g.active)throw Error('答案已提交');
    const q=current(g);if(!q)throw Error('没有当前题目');
    const extra=queued(g), correct=judge(q,value), mode=questionMode(g);
    const rec={id:q.id,unit:q.unit,slot:q.slot,day:g.day,attempt:g.dayTry,mode,correct,hint:!!hint,answer:value,at:Date.now(),cause:'',idx:g.idx};
    g.records.push(rec);
    if(!correct||hint)recordWeak(g,q);
    if(mode==='recall'){
      const key=plan(g).recallKeys[g.idx],w=g.review.find(a=>a.key===key);
      if(w){w.tries++;w.lastDay=g.day;w.passed=correct&&!hint;if(!w.passed)w.due=g.day+1;}
    }
    if(mode==='exam'&&correct)g.finalScore+=((g.phase==='morning'?g.idx:6+g.idx)<8?8:9);
    g.active={ri:g.records.length-1,extra,repeat:(mode==='chain'||mode==='extra')&&!correct,needs:!correct&&g.strict&&['morning','afternoon','chain'].includes(mode)?3:0};
    return rec;
  }
  function skip(g){
    if(!g.skipEnabled||g.active||!quizPhases.includes(g.phase))return false;
    const q=current(g);if(!q)return false;
    g.records.push({id:q.id,unit:q.unit,slot:q.slot,day:g.day,attempt:g.dayTry,mode:questionMode(g),skipped:true,correct:false,hint:false,answer:null,at:Date.now(),cause:'',idx:g.idx});
    if(queued(g))g.queue.shift();else g.idx++;
    if(!queued(g)&&g.idx>=plan(g)[g.phase].length)advance(g);
    return true;
  }
  function finishFeedback(g) {
    const a=g.active;if(!a)return;
    const q=current(g);g.active=null;
    if(a.extra){if(!a.repeat)g.queue.shift();}
    else if(!a.repeat){g.idx++;}
    if(a.needs)extras(g,q,a.needs);
    if(!g.queue.length&&g.idx>=plan(g)[g.phase].length)advance(g);
  }
  function firstDaily(g) {
    const seen=new Set(),rows=[];
    for(const r of g.records)if(r.day===g.day&&r.attempt===g.dayTry&&['morning','afternoon','chain'].includes(r.mode)&&!seen.has(r.id)){seen.add(r.id);rows.push(r);}
    return rows;
  }
  function reward(g){if(g.day===6)return g.finalScore>=85;const a=firstDaily(g);const goal=g.day===1?1:.8;return !!a.length&&a.filter(r=>r.correct).length/a.length >= Math.min(1,goal+(g.adjusted ? .1 : 0));}
  function requiresRetry(g){
    if(!g.strict||g.skipEnabled||g.day===6)return false;
    const rows=firstDaily(g);
    return !rows.length||rows.filter(r=>r.correct).length/rows.length<.85;
  }
  function choose(g,at,idx){
    const options=window.VN_STORY.days[g.day].choices[at].options,key=g.day+'.'+at,prior=options[g.choice[key]],choice=options[idx];g.choice[key]=idx;
    g.bond=Math.max(0,Math.min(40,g.bond+choice.trust-(prior?.trust||0)));advance(g);
  }
  function ending(g) {
    const set=window.VN_STORY.days[6].choices[1].options;const track=set[g.choice['6.1']]?.track||'study';
    if(g.finalScore<60){return g.flags>=3||g.bond<=2?'parting':'retake';}
    if(track==='friend')return 'friend';if(track==='study')return 'study';
    return g.finalScore>=85&&g.bond>=8&&g.flags<3?'trip':'platform';
  }
  function advance(g) {
    let next=phases.indexOf(g.phase)+1;
    while(next<phases.length){
      const p=phases[next++];if(p==='workshop'&&g.day===6)continue;if(quizPhases.includes(p)&&!plan(g)[p].length)continue;
      g.phase=p;g.idx=0;g.line=0;g.active=null;g.queue=[];return;
    }
  }
  function nextDay(g){
    if(g.day===6){g.ending=ending(g);g.phase='ending';g.line=0;return;}
    const rows=firstDaily(g);
    if(requiresRetry(g)){g.dayTry++;g.phase='morning';g.line=g.idx=0;g.bond=Math.max(0,g.bond-1);g.adjusted=false;return;}
    g.daily[g.day]={correct:rows.filter(r=>r.correct).length,total:rows.length,attempts:g.dayTry+1};
    g.day++;g.dayTry=0;g.phase='intro';g.line=g.idx=0;g.adjusted=false;
  }
  function intervention(g,kind){
    if(g.active||!quizPhases.includes(g.phase)||queued(g)||g.phase==='diagnostic'||g.phase==='recall')return '';
    const q=current(g);if(!q)return '';
    g.flags++;g.bond=Math.max(0,g.bond-1);
    if(kind==='skip')g.adjusted=true;
    if(isExam(g))return I18n.ui('这道题仍按第一次提交计分。先写下你已经确定的条件。');
    if(g.strict||kind==='quick'){extras(g,q,g.strict?3:2);return I18n.tr('夏栀在原题前夹入了'+(g.strict?'三':'两')+'道同考点变式。做完再回来。','{女主名} adds '+(g.strict?'three':'two')+' similar questions. Finish them, then return to this one.');}
    return I18n.ui('夏栀把试卷翻回了原处，今天的奖励正确率提高了。');
  }
  function scoreBy(g,unit,mode){const r=g.records.filter(v=>!v.skipped&&v.unit===unit&&v.mode===mode);return {n:r.length,ok:r.filter(v=>v.correct&&!v.hint).length};}
  function valid(g){
    if(!g||g.version!==1||![0,1,2].includes(g.level)||!Number.isInteger(g.day)||g.day<0||g.day>6||![...phases,'ending','done'].includes(g.phase)||!Array.isArray(g.records)||!Array.isArray(g.queue)||!Array.isArray(g.review)||!g.plans||!g.choice||!Number.isFinite(g.seed)||typeof g.strict!=='boolean'||!Number.isInteger(g.idx)||g.idx<0||!Number.isInteger(g.line)||g.line<0)return false;
    if(!g.memo||typeof g.memo!=='object'||!Array.isArray(g.daily)||!Number.isInteger(g.dayTry)||g.dayTry<0||!Number.isFinite(g.finalScore)||g.finalScore<0||g.finalScore>100||!Number.isFinite(g.bond)||!Number.isFinite(g.flags)||!Number.isFinite(g.elapsed))return false;
    if(['done','ending'].includes(g.phase)&&!Object.hasOwn(window.VN_STORY.endings,g.ending))return false;
    try{
      if(g.runId!==undefined&&(typeof g.runId!=='string'||!/^[\w-]{1,100}$/.test(g.runId)))return false;
      if(['skipEnabled','achievementsBlocked'].some(k=>g[k]!==undefined&&typeof g[k]!=='boolean'))return false;
      for(const r of g.records){const q=get(r.id);if(r.unit!==q.unit||typeof r.correct!=='boolean'||(r.skipped===true?r.correct||r.answer!==null:q.type==='num'?typeof r.answer!=='string':!Array.isArray(r.answer)))return false;}
      for(const w of g.review)if(!Number.isInteger(w.unit)||w.unit<1||w.unit>6||![0,1,2].includes(w.slot)||(w.source&&!get(w.source)))return false;
      for(const deck of Object.values(g.plans))for(const p of quizPhases){if(!Array.isArray(deck[p])||deck[p].some(id=>!get(id)))return false;}
      if(g.active&&(!Number.isInteger(g.active.ri)||!g.records[g.active.ri]||g.records[g.active.ri].skipped))return false;
      return !quizPhases.includes(g.phase)||Boolean(current(g));
    }catch{return false;}
  }
  return {titles,levels,register,units,items,get,parseNum,answerFormat,identify,shuffle,hash,variant,judge,start,plan,current,queued,isExam,primary,submit,skip,extras,finishFeedback,firstDaily,reward,requiresRetry,choose,ending,advance,nextDay,intervention,scoreBy,valid,quizPhases};
})();
window.Course=Course;
function registerUnit(n,t){Course.register(n,t);}

