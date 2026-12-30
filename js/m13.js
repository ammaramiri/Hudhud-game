(() => {
  'use strict';
  const scenes = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  let words;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
words={
    ar: {
      title:'أوقات الصلاة', back:'إلى قاعة الصلاة', next:(isGirl?"أكملي":"أكمل"), finish:'أنهي المرحلة',
      names:['الفجر','الظهر','العصر','المغرب','العشاء'],
      clues:["ينتشر ضوء الصبح في الأفق قبل شروق الشمس.", "مالت الشمس عن أعلى موضع لها، وبدأ الظل يطول.", "في وقت لاحق من النهار طالت الظلال والشمس لم تغرب.", "غاب قرص الشمس كاملاً، ولا تزال الحمرة في الأفق.", "غابت حمرة الشفق وحلّ الليل."],
      look:(isGirl?"انظري إلى السماء، ثم اختاري الصلاة المناسبة.":"انظر إلى السماء، ثم اختر الصلاة المناسبة."), order:(isGirl?"رتّبي الصلوات من الفجر إلى العشاء":"رتّب الصلوات من الفجر إلى العشاء"), byOrder:(isGirl?"اختاري الصلاة التالية.":"اختر الصلاة التالية."), correct:'اختيار صحيح.', wrong:(isGirl?"حاولي مرة أخرى.":"حاول مرة أخرى."), end:'أين أعرف الساعة؟', timetable:'أنظر إلى جدول مواقيت الصلاة في مدينتي لأعرف وقت كل صلاة اليوم.', source:'صحيح مسلم ٦١٢'
    },
    en: {
      title:'Prayer times', back:'Back to the prayer hall', next:'Continue', finish:'Finish',
      names:['Fajr','Dhuhr','Asr','Maghrib','Isha'],
      clues:["Dawn light spreads across the horizon before sunrise.", "The sun has just passed its highest point. Shadows begin to lengthen.", "Later in the day shadows are longer. The sun has not set.", "The sun has just set. A red glow remains.", "The red twilight has faded and night has fallen."],
      look:'Look at the sky, then choose the matching prayer.', order:'Put the prayers in order from Fajr to Isha', byOrder:'Choose the next prayer.', correct:'That is right.', wrong:'Try again.', end:'Where do I find the time?', timetable:'I check my city’s prayer timetable for today’s prayer times.', source:'Sahih Muslim 612'
    },
    de: {
      title:'Gebetszeiten', back:'Zurück in den Gebetssaal', next:'Weiter', finish:'Abschließen',
      names:['Fadschr','Dhuhr','Asr','Maghrib','Ischa'],
      clues:["Am Horizont wird es hell, noch vor Sonnenaufgang.", "Die Sonne hat gerade ihren höchsten Stand überschritten. Die Schatten werden länger.", "Später am Tag sind die Schatten lang. Die Sonne ist noch nicht untergegangen.", "Die Sonne ist ganz untergegangen. Der Himmel leuchtet noch rot.", "Die Abendröte ist verschwunden. Es ist Nacht."],
      look:'Schau zum Himmel und wähle das passende Gebet.', order:'Ordne die Gebete von Fadschr bis Ischa', byOrder:'Wähle das nächste Gebet.', correct:'Das ist richtig.', wrong:'Versuch es noch einmal.', end:'Wo finde ich die Uhrzeit?', timetable:'Die heutigen Gebetszeiten finde ich im Gebetskalender meiner Stadt.', source:'Sahih Muslim 612'
    }
  };
});


  function element(tag, className = '', label = '') {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = label;
    return node;
  }

  function button(label, action, className = 'l05-primary') {
    const node = element('button', className, label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  function open({lang = 'ar', onClose} = {}) {
    if (document.querySelector('.m13-dialog[open]')) return;
    if (!Object.hasOwn(words, lang)) lang = 'ar';
    const t = words[lang];
    const dialog = element('dialog', 'l05-dialog l04-dialog h11-dialog m13-dialog');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label', t.title);
    let step = 0;

    const checkpoint=HHPlace.get('m13',scenes.length);
    if(checkpoint?.at){
      step=checkpoint.at;
      HHPlace.restart(dialog,dialog.lang,()=>{step=0;render()});
    }
    function render() {
      HHPlace.put('m13',step);
      const match = step < scenes.length;
      const ordering = step === scenes.length;
      const shell = element('div', 'l05-shell');
      const header = element('header');
      const progress = element('progress', 'l04-progress');
      progress.max = scenes.length + 1;
      progress.value = step;
      progress.setAttribute('aria-label', t.title);
      header.append(button(t.back, () => dialog.close(), 'l05-back'), element('strong', '', t.title), progress);

      const main = element('main');
      const art = element('div', 'l04-art h11-art');
      const image = element('img');
      image.alt = '';
      image.width = image.height = 512;
      const showScene = (name, animate = false) => {
        image.src = 'assets/m13/' + name + '.webp';
        if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          image.getAnimations().forEach(animation => animation.cancel());
          image.animate([{opacity:.55, transform:'translateY(4px)'},{opacity:1, transform:'translateY(0)'}], {duration:420, easing:'ease-out'});
        }
      };
      showScene(match ? scenes[step] : ordering ? scenes[0] : 'timetable', true);
      art.append(image);

      const panel = element('section', 'l05-panel');
      const heading = element('h1', '', match ? t.look : ordering ? t.order : t.end);
      heading.tabIndex = -1;
      panel.append(heading);
      if (match || ordering) {
        const choices = element('div', 'l05-actions');if(match)HUDHUDQuiz.mix(choices,'button');
        choices.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
        const feedback = element('p', 'l05-text');
        feedback.setAttribute('role','status');
        feedback.textContent = match ? '' : t.byOrder;
        const next = button(t.next, () => {step++; render();});
        next.disabled = true;
        let ordered = 0;
        const indexes = ordering ? [3,0,4,1,2] : [0,2,4,1,3].map(offset => (2*step + offset + 2) % scenes.length);
        for (const index of indexes) {
          const option = button(t.names[index], () => {
            if (index !== (match ? step : ordered)) {
              window.HUDHUDSfx?.play('retry');
              feedback.textContent = HUDHUDQuiz.hint(feedback,'time',t.wrong,lang,ordered);
              return;
            }
            window.HUDHUDSfx?.play('correct');
            showScene(scenes[index], true);
            option.textContent = t.names[index] + ' ✓';
            option.disabled = true;
            if (ordering) ordered++;
            feedback.textContent = match ? t.names[step]+' · '+t.correct : t.names.slice(0, ordered).join(' → ');
            if (match || ordered === scenes.length) {
              for (const item of choices.children) item.disabled = true;
              next.disabled = false;
              next.focus({preventScroll:true});
            } else {
              Array.from(choices.children).find(item => !item.disabled)?.focus({preventScroll:true});
            }
          }, 'l05-back');
          option.dataset.sfx = 'custom';
          choices.append(option);
        }
        if (match) panel.append(element('p', 'l05-text', t.clues[step]));
        panel.append(choices, feedback, next);
      } else {
        panel.append(element('p','l05-text',t.timetable), button(t.finish, () => {
          window.HUDHUDProgress?.mark('m13');
          dialog.close();
        }));
      }
      main.append(art, panel);
      shell.append(header, main);
      dialog.replaceChildren(shell);
      if (dialog.open) heading.focus({preventScroll:true});
    }

    dialog.addEventListener('close', () => {dialog.remove();onClose?.();}, {once:true});
    document.body.append(dialog);
    render();
    dialog.showModal();
    dialog.querySelector('h1').focus({preventScroll:true});
  }
  window.HUDHUDM13 = {open};
})();
