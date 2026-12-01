(() => {
  'use strict';
  const room = 'assets/world/bedroom-h3-v2.webp';
  const playable = ['h11'];
  const cards = [
    {image: 'night', source: 6324, words: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا'},
    {image: 'surahs', source: 5017, words: 'الإخلاص، الفلق، الناس'},
    {image: 'tasbih', source: 5361, words: 'سُبْحَانَ اللَّهِ × ٣٣\nالْحَمْدُ لِلَّهِ × ٣٣\nاللَّهُ أَكْبَرُ × ٣٤'}
  ];
  const lessons = {
    ar: {
      title: 'أذكار النوم', back: 'إلى غرفة النوم', start: 'أبدأ', next: 'التالي', previous: 'السابق',
      done: 'أكملت أذكار النوم', again: 'أقرأها من جديد', intro: 'نقرأ معاً ثلاثة أذكار قبل النوم.',
      source: 'صحيح البخاري', cards: [
        ['دعاء النوم', 'أذكر اسم الله حين آوي إلى فراشي.'],
        ['أقرأ السور الثلاث', 'أجمع كفّيّ، وأنفث فيهما، وأقرأ السور الثلاث، ثم أمسح بهما ما استطعت من جسمي. أكرر ذلك ثلاث مرات.'],
        ['أسبّح وأحمد وأكبّر', 'أقول كل ذكر بالعدد المكتوب بجانبه.']
      ]
    },
    en: {
      title: 'Bedtime remembrance', back: 'Back to the bedroom', start: 'Begin', next: 'Next', previous: 'Previous',
      done: 'You finished the bedtime remembrances', again: 'Read again', intro: 'Let’s read three remembrances before sleep.',
      source: 'Sahih al-Bukhari', meanings: ['In Your name, O Allah, I die and I live.', '', 'Glory be to Allah (33), praise be to Allah (33), and Allah is greater (34).'], cards: [
        ['Bedtime supplication', 'I say Allah’s name as I settle into bed.'],
        ['Read the three surahs', 'I cup my hands, blow gently into them, read the three surahs, and wipe as much of my body as I can. I repeat this three times.'],
        ['Glorify, praise and magnify Allah', 'I say each remembrance the number of times shown beside it.']
      ]
    },
    de: {
      title: 'Allahs Gedenken vor dem Schlafen', back: 'Zurück ins Schlafzimmer', start: 'Beginnen', next: 'Weiter', previous: 'Zurück',
      done: 'Du hast die Gedenkformeln gelesen', again: 'Noch einmal lesen', intro: 'Wir lesen drei Gedenkformeln vor dem Schlafen.',
      source: 'Sahih al-Bukhari', meanings: ['In Deinem Namen, o Allah, sterbe und lebe ich.', '', 'Gepriesen sei Allah (33), alles Lob gebührt Allah (33), und Allah ist größer (34).'], cards: [
        ['Bittgebet vor dem Schlafen', 'Ich nenne Allahs Namen, wenn ich mich ins Bett lege.'],
        ['Die drei Suren lesen', 'Ich lege die Hände zusammen, hauche sanft hinein, lese die drei Suren und streiche mit den Händen so weit wie möglich über meinen Körper. Das wiederhole ich dreimal.'],
        ['Allah preisen, loben und verherrlichen', 'Ich spreche jede Gedenkformel so oft, wie daneben steht.']
      ]
    }
  };
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; }
    catch { return {}; }
  }
  function open({lang = 'ar', stage = 'h11', character: requested, onClose, onComplete} = {}) {
    if (document.querySelector('.h11-dialog[open]')) return;
    if (!Object.hasOwn(lessons,lang)) lang = 'ar';
    if (!playable.includes(stage)) return;
    const t = lessons[lang];
    const character = window.HUDHUDPlayer?.resolve(requested) || (requested === 'girl' ? 'girl' : 'boy');
    const key = 'hudhud-h11-v2';
    const state = read(key);
    const last = cards.length + 1;
    let step = 0;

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
    dialog.setAttribute('aria-label', t.title);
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
    function render() {
      const shell = el('div', 'l05-shell');
      const header = el('header');
      const main = el('main');
      const art = el('div', 'l04-art h11-art');
      const img = el('img');
      const card = cards[step - 1];
      const src = card ? `assets/h11/${character}-${card.image}.webp` : room;
      if(card && window.HUDHUDLessonLook) window.HUDHUDLessonLook.set(img,src,character);
      else img.src = src;
      img.alt = '';
      img.width = 1200;
      img.height = 800;
      art.append(img);
      const panel = el('section', 'l05-panel');
      const progress = el('progress', 'l04-progress');
      progress.max = cards.length;
      progress.value = Math.min(step, cards.length);
      progress.setAttribute('aria-label', t.title);
      header.append(button(t.back, () => dialog.close(), 'l05-back'), el('strong', '', t.title), progress);

      if (card) {
        const [title, description] = t.cards[step - 1];
        const words = el('p', 'h11-words', card.words);
        words.lang = 'ar';
        words.dir = 'rtl';
        const source = el('a', 'l04-verse', `${t.source} ${card.source}`);
        source.href = `https://sunnah.com/bukhari:${card.source}`;
        source.target = '_blank';
        source.rel = 'noopener';
        const actions = el('div', 'l05-actions h11-reading-actions');
        actions.append(button(t.previous, () => go(step - 1), 'l05-back'), button(t.next, () => go(step + 1), 'l05-primary'));
        panel.append(el('h1', '', title), words);
        const meaning = t.meanings?.[step - 1];
        if (meaning) panel.append(el('p', 'prayer-meaning', meaning));
        panel.append(el('p', 'l05-text', description), source, actions);
      } else if (step === 0) {
        panel.append(el('h1', '', t.title), el('p', 'l05-text', t.intro), button(t.start, () => go(1), 'l05-primary'));
      } else {
        panel.append(el('h1', '', t.done), button(t.back, () => dialog.close(), 'l05-primary'), button(t.again, () => go(0), 'l05-back'));
      }
      main.append(art, panel);
      shell.append(header, main);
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
