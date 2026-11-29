(() => {
  'use strict';
  const room = 'assets/world/bedroom-h3-v2.webp';
  const lessons = {
  "ar": {
    "title": "أذكار النوم والاستيقاظ",
    "back": "إلى غرفة النوم",
    "start": "أبدأ",
    "next": "أكمل",
    "done": "تعلّمت ذكرَي النوم والاستيقاظ",
    "again": "أعيد التمرين",
    "intro": "نتعلّم ما نقوله حين نأوي إلى الفراش وحين نستيقظ.",
    "night": "قبل أن أنام",
    "nightMeaning": "أذكر الله قبل النوم.",
    "morning": "حين أستيقظ",
    "morningMeaning": "أحمد الله لأنني استيقظت.",
    "nightQuestion": "أيّ ذكر أقول قبل النوم؟",
    "morningQuestion": "أيّ ذكر أقول عند الاستيقاظ؟",
    "retry": "تأمّل وقت الذكر ثم حاول مرة أخرى.",
    "source": "صحيح البخاري ٦٣٢٤"
  },
  "en": {
    "title": "Remembrance before sleep and on waking",
    "back": "Back to the bedroom",
    "start": "Begin",
    "next": "Continue",
    "done": "You learned both remembrances",
    "again": "Practise again",
    "intro": "Learn what to say as you settle into bed and as you wake up.",
    "night": "Before I sleep",
    "nightMeaning": "I remember Allah before sleeping and entrust myself to Him.",
    "morning": "When I wake up",
    "morningMeaning": "I praise Allah for waking me after sleep and remember that I will return to Him.",
    "nightQuestion": "I am in bed, about to fall asleep. What do I say?",
    "morningQuestion": "I have just opened my eyes after sleeping. What do I say?",
    "retry": "Think about when you say it and try again.",
    "source": "Sahih al-Bukhari 6324"
  },
  "de": {
    "title": "Gedenken vor dem Schlafen und beim Aufwachen",
    "back": "Zurück ins Schlafzimmer",
    "start": "Beginnen",
    "next": "Weiter",
    "done": "Du hast beide Gedenkformeln gelernt",
    "again": "Noch einmal üben",
    "intro": "Hier lernst du, was du vor dem Schlafen und beim Aufwachen sagst.",
    "night": "Vor dem Schlafen",
    "nightMeaning": "Ich gedenke Allahs vor dem Schlafen und vertraue mich Ihm an.",
    "morning": "Beim Aufwachen",
    "morningMeaning": "Ich lobe Allah, weil ich wieder aufgewacht bin, und denke daran, dass ich zu Ihm zurückkehre.",
    "nightQuestion": "Ich liege im Bett und schlafe gleich ein. Was sage ich?",
    "morningQuestion": "Ich bin gerade aufgewacht. Was sage ich?",
    "retry": "Überlege, wann du es sagst, und versuche es erneut.",
    "source": "Sahih al-Bukhari 6324"
  }
};
  const activities = {
    h10: {
      image: 'prepare', correct: 0,
      ar: ['أستعدّ للنوم', 'أرتّب فراشي وأضع ما أحتاجه جانباً.', 'ماذا أفعل قبل أن أنام؟', 'أرتّب فراشي', 'أترك الأشياء فوق سريري'],
      en: ['I get ready for bed', 'I make my bed and put what I need nearby.', 'What do I do before bed?', 'Make my bed', 'Leave things on the bed'],
      de: ['Ich mache mich bettfertig', 'Ich richte mein Bett und lege bereit, was ich brauche.', 'Was tue ich vor dem Schlafen?', 'Ich richte mein Bett', 'Ich lasse Sachen auf dem Bett liegen']
    },
    h12: {
      image: 'clothes', correct: 1,
      ar: ['أعتني بملابسي', 'أطوي ملابسي النظيفة وأضعها في الخزانة.', 'أين أضع ملابسي النظيفة؟', 'على الأرض', 'في الخزانة'],
      en: ['I care for my clothes', 'I fold my clean clothes and put them away.', 'Where do clean clothes go?', 'On the floor', 'In the wardrobe'],
      de: ['Ich pflege meine Kleidung', 'Ich falte meine saubere Kleidung und räume sie ein.', 'Wohin kommt saubere Kleidung?', 'Auf den Boden', 'In den Schrank']
    }
  };
  const playable = ['h10','h11','h12'];
  const words = ['بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ'];
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; }
    catch { return {}; }
  }
  function open({lang = 'ar', stage = 'h11', character: requested, onClose, onComplete} = {}) {
    if (document.querySelector('.h11-dialog[open]')) return;
    if (!Object.hasOwn(lessons,lang)) lang = 'ar';
    if (!playable.includes(stage)) return;
    const t = lessons[lang];
    const activity = activities[stage];
    const [title, explanation, question, ...answers] = activity?.[lang] || [t.title];
    const character = window.HUDHUDPlayer?.resolve(requested) || (requested === 'girl' ? 'girl' : 'boy');
    const key = 'hudhud-' + stage + '-v1';
    const state = read(key);
    const last = activity ? 2 : 5;
    let step = Number.isInteger(state.step) ? Math.min(last, Math.max(0, state.step)) : 0;
    const el = (tag, style, content) => {
      const node = document.createElement(tag);
      if (style) node.className = style;
      if (content) node.textContent = content;
      return node;
    };
    const button = (content, onClick, style) => {
      const b = el('button', style, content);
      b.type = 'button';
      b.onclick = onClick;
      return b;
    };
    const dialog = el('dialog', 'l05-dialog l04-dialog h11-dialog');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label', title);
    function go(next) {
      step = next;
      const complete = step === last || state.complete === true;
      state.complete = complete;
      try { localStorage.setItem(key, JSON.stringify({step, complete})); } catch {}
      if (step === last) {
        window.HUDHUDProgress?.mark(stage);
        onComplete?.();
      }
      render();
    }
    function renderChoices(panel, choices, correct, meaning, choiceLang = lang) {
      const actions = el('div','l05-actions');
      const feedback = el('p','l05-feedback');
      feedback.setAttribute('role','status');
      const next = button(t.next,()=>go(step + 1),'l05-primary');
      next.disabled = true;
      choices.forEach((choice,index) => {
        const answer = button(choice, () => {
          for (const option of actions.children) option.classList.remove('l05-wrong');
          if (index !== correct) {
            answer.classList.add('l05-wrong');
            feedback.textContent = t.retry;
            return;
          }
          for (const option of actions.children) option.disabled = true;
          answer.classList.add('l05-right');
          feedback.textContent = meaning;
          next.disabled = false;
          next.focus();
        },'h11-choice');
        answer.lang = choiceLang;
        answer.dir = choiceLang === 'ar' ? 'rtl' : 'ltr';
        actions.append(answer);
      });
      panel.append(actions,feedback,next);
    }
    function render() {
      const shell = el('div', 'l05-shell');
      const header = el('header');
      const main = el('main');
      const art = el('div', 'l04-art h11-art');
      const img = el('img');
      const scene = activity?.image || [null,'night','morning','night','morning',null][step];
      img.src = scene ? 'assets/h11/' + character + '-' + scene + '.webp' : room;
      img.alt = '';
      img.width = 1200;
      img.height = 800;
      art.append(img);
      const panel = el('section','l05-panel');
      const progress = el('progress','l04-progress');
      progress.max = last;
      progress.value = step;
      progress.setAttribute('aria-label',title);
      header.append(button(t.back, () => dialog.close(),'l05-back'), el('strong','',title), progress);
      const night = step === 1 || step === 3;
      const context = night ? t.night : t.morning;
      const meaning = night ? t.nightMeaning : t.morningMeaning;
      const phrase = words[night ? 0 : 1];
      if (activity && step === 0) {
        panel.append(el('h1','',title),el('p','l05-text',explanation),button(t.next,()=>go(1),'l05-primary'));
      } else if (activity && step === 1) {
        panel.append(el('h1','',question));
        renderChoices(panel, answers, activity.correct, explanation);
      } else if (activity) {
        const done = {ar:'أحسنت!', en:'Well done!', de:'Gut gemacht!'};
        panel.append(el('h1','',done[lang]),el('p','l05-text',explanation),button(t.back,()=>dialog.close(),'l05-primary'),button(t.again,()=>go(0),'l05-back'));
      } else if (step === 0) {
        panel.append(el('h1','',t.title),el('p','l05-text',t.intro),button(t.start,()=>go(1),'l05-primary'));
      } else if (step <= 2) {
        const recitation = el('p','h11-words',phrase);
        recitation.lang = 'ar';
        recitation.dir = 'rtl';
        panel.append(el('h1','',context),recitation,el('p','l05-text',meaning),button(t.next,()=>go(step + 1),'l05-primary'));
      } else if (step < last) {
        panel.append(el('h1','',night ? t.nightQuestion : t.morningQuestion));
        renderChoices(panel, [words[1],words[0]], night ? 1 : 0, meaning, 'ar');
      } else {
        const source = el('a','l04-verse',t.source);
        source.href = 'https://sunnah.com/bukhari:6324';
        source.target = '_blank';
        source.rel = 'noopener';
        panel.append(el('h1','',t.done),button(t.back,()=>dialog.close(),'l05-primary'),button(t.again,()=>go(0),'l05-back'),source);
      }
      main.append(art,panel);
      shell.append(header,main);
      dialog.replaceChildren(shell);
      const heading = panel.querySelector('h1');
      heading.tabIndex = -1;
      if (dialog.open) heading.focus({preventScroll:true});
    }
    dialog.addEventListener('close', () => {dialog.remove();onClose?.();},{once:true});
    document.body.append(dialog);
    render();
    dialog.showModal();
    dialog.querySelector('h1').focus({preventScroll:true});
  }
  window.HUDHUDH11 = {open, playable};
})();
