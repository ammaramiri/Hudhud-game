/* The five daily obligatory prayers and their usual number of rakʿahs. */
(() => {
  'use strict';
  const prayers = [
    {art:'fajr',units:2}, {art:'dhuhr',units:4}, {art:'asr',units:4},
    {art:'maghrib',units:3}, {art:'isha',units:4}
  ];
  const words = {
    ar:{
      title:'الصلوات وعدد ركعاتها', back:'إلى قاعة الصلاة', next:'أكمل', finish:'أنهي المرحلة',
      names:['الفجر','الظهر','العصر','المغرب','العشاء'],
      count:'أعدّ الركعات', prompt:'هذه ركعات الفرض. المس كل رقم وعدّ الركعات بالترتيب.',
      choose:'كم ركعة في فرض هذه الصلاة؟', review:'أتذكّر عدد الركعات',
      retry:'جرّب عدداً آخر.', correct:'أحسنت، هذا هو العدد.',
      done:'عرفت عدد ركعات الصلوات الخمس', unit:'عدد ركعات الفرض',
      intro:'أعدّ ركعات الفرائض الخمس في الحال المعتادة. الركعة جزء من الصلاة فيه قيام وركوع وسجدتان.',
      start:'أكمل'
    },
    en:{
      title:'The five prayers and their rakʿahs', back:'Back to the prayer hall', next:'Continue', finish:'Finish',
      names:['Fajr','Dhuhr','Asr','Maghrib','Isha'],
      count:'Count the rakʿahs', prompt:'These are the obligatory rakʿahs. Tap each number and count in order.',
      choose:'How many obligatory rakʿahs are in this prayer?', review:'Remember the rakʿah counts',
      retry:'Try another number.', correct:'That is the right number.',
      done:'You learned the rakʿah counts of the five prayers', unit:'Obligatory rakʿahs',
      intro:'Count the obligatory rakʿahs of the five daily prayers under usual circumstances. One rakʿah includes standing, bowing and two prostrations.',
      start:'Continue'
    },
    de:{
      title:'Die fünf Gebete und ihre Rakʿāt', back:'Zurück in den Gebetssaal', next:'Weiter', finish:'Abschließen',
      names:['Fadschr','Dhuhr','Asr','Maghrib','Ischa'],
      count:'Rakʿāt zählen', prompt:'Das sind die verpflichtenden Rakʿāt. Tippe auf die Zahlen in der richtigen Reihenfolge.',
      choose:'Wie viele verpflichtende Rakʿāt hat dieses Gebet?', review:'Mich an die Anzahl erinnern',
      retry:'Versuch es mit einer anderen Zahl.', correct:'Das ist die richtige Anzahl.',
      done:'Du kennst die Anzahl der Rakʿāt der fünf Gebete', unit:'Verpflichtende Rakʿāt',
      intro:'Zähle die verpflichtenden Rakʿāt der fünf täglichen Gebete im Normalfall. Zu einer Rakʿa gehören Stehen, Verbeugen und zwei Niederwerfungen.',
      start:'Weiter'
    }
  };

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
    if (document.querySelector('.m12-dialog[open]')) return;
    if (!Object.hasOwn(words, lang)) lang = 'ar';
    const t = words[lang], number = new Intl.NumberFormat(lang === 'ar' ? 'ar-u-nu-arab' : lang);
    const dialog = element('dialog', 'l05-dialog l04-dialog h11-dialog m12-dialog');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label', t.title);
    const rounds = prayers.length * 2;
    let step = 0;

    function advance() {
      step++;
      if (step === rounds + 1) window.HUDHUDProgress?.mark('m12');
      render();
    }

    function render() {
      const current = step > 0 && step <= rounds ? prayers[(step - 1) % prayers.length] : null;
      const name = current ? t.names[(step - 1) % prayers.length] : '';
      const recall = step > prayers.length;
      const shell = element('div', 'l05-shell'), header = element('header'), main = element('main');
      const progress = element('progress', 'l04-progress');
      progress.max = rounds;
      progress.value = Math.max(0, Math.min(step - 1, rounds));
      progress.setAttribute('aria-label', t.title);
      header.append(button(t.back, () => dialog.close(), 'l05-back'), element('strong', '', t.title), progress);

      const art = element('div', 'l04-art h11-art');
      const img = element('img');
      img.alt = '';
      img.width = img.height = 512;
      img.src = 'assets/m12/' + (current?.art || 'hall') + '.webp';
      art.append(img);
      const panel = element('section', 'l05-panel');
      const heading = element('h1', '', current ? name : step === 0 ? t.count : t.done);
      heading.tabIndex = -1;
      panel.append(heading);
      if (current) {
        const feedback = element('p', 'l05-text');
        feedback.setAttribute('role','status');
        const next = button(step === rounds ? t.finish : t.next, advance);
        next.disabled = true;
        const choices = element('div', 'l05-actions');
        if (recall) {
          panel.append(element('p', 'l05-text', t.choose));
          for (const units of [2,3,4]) {
            const option = button(number.format(units), () => {
              const correct = units === current.units;
              feedback.textContent = correct ? t.correct : t.retry;
              if (!correct) return;
              for (const choice of choices.children) choice.disabled = true;
              next.disabled = false;
              next.focus({preventScroll:true});
            }, 'l05-back');
            choices.append(option);
          }
        } else {
          panel.append(element('p', 'l05-text', t.prompt));
          const tapped = [];
          for (let units = 1; units <= current.units; units++) {
            const option = button(number.format(units), () => {
              option.textContent = number.format(units) + ' ✓';
              option.disabled = true;
              if (units < current.units) tapped[units].disabled = false;
              else {
                next.disabled = false;
                feedback.textContent = t.unit + ' · ' + number.format(current.units);
                next.focus({preventScroll:true});
              }
            }, 'l05-back');
            option.disabled = units !== 1;
            choices.append(option);
            tapped.push(option);
          }
        }
        panel.append(choices, feedback, next);
      } else if (step === 0) {
        panel.append(element('p', 'l05-text', t.intro), button(t.start, advance));
      } else {
        const summary = element('ul', 'l05-text');
        prayers.forEach((prayer, index) => summary.append(element('li', '', t.names[index] + ' · ' + number.format(prayer.units))));
        panel.append(summary, button(t.back, () => dialog.close()));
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
  window.HUDHUDM12 = {open};
})();
