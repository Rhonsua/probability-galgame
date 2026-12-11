(() => {
  const chinese = window.VN_STORY, english = window.EnglishStory;
  const lines = new Map();
  function pair(a,b) {
    if (typeof a === 'string' && typeof b === 'string') {
      if (a !== b) lines.set(I18n.en ? a : b, I18n.en ? b : a);
    } else if (a && typeof a === 'object') {
      for (const k of Object.keys(a)) pair(a[k], b[k]);
    }
  }
  pair(chinese,english);
  for (let i=0;i<3;i++) {
    const original = chinese.days[6].choices[1].options[i];
    const translated = english.days[6].choices[1].options[i];
    if (!original || !translated) continue;
    const zh = original.label+'。', en = translated.label.replace(/[.!?]$/, '') + '.';
    lines.set(I18n.en ? zh : en, I18n.en ? en : zh);
  }
  I18n.history = text => lines.get(text) || text;
  if (!I18n.en) return;
  window.VN_STORY=english;
  const remarks = {
    right: "That step works. Circle the condition you used. It'll still matter when the numbers change.",
    wrong: "Let's look at your first line. Where did it start leading you to another answer?",
    quick: "You've handed it in already? My red pen hasn't even touched the page. Write down the relation you used. I'll wait.",
    skip: "If one step has you stuck, just tell me. I'll keep this page for you.",
    focus: "Did you switch windows? I saved your seat. Next time, leave the pause card on your paper before you go.",
    repair: "I've changed the numbers. Without looking at yesterday's page, where would you start?",
    recovered: "You solved the new one on your own. Go on, fold down the corner of that page.",
    early: "I saved you the seat by the heater. Try these six first. Even a wrong answer tells me which pages we should start with.",
    strict: "Let's go over these pages again. I've changed a few questions. Start with the one you feel least sure about."
  };
  for (const [key,line] of Object.entries(remarks)) VN_VOICE[key][1]=line;
  const causes={
    '看漏条件': "Borrow my pen. Circle 'given', 'independent', or the range of values. Which outcomes are still possible?",
    '公式混淆': "Write your formula next to the one in the answer. What must be true before you can use each one?",
    '运算失误': "Keep the fractions for now. Find the first line where the numbers part ways. Here, I'll hold the paper.",
    '还没找到': "Let's read the question together. What is it asking for? Cover the answer and try again. Next time I'll bring you a fresh one."
  };
  for (const [key,line] of Object.entries(causes)) VN_VOICE.cause[key][1]=line;
})();
