/* The five daily obligatory prayers and their usual number of rakʿahs. */
(() => {
  'use strict';
  const prayers = [
    {art:'fajr',units:2}, {art:'dhuhr',units:4}, {art:'asr',units:4},
    {art:'maghrib',units:3}, {art:'isha',units:4}
  ];
  let words;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
words={
    ar:{
      title:'الصلوات وعدد ركعاتها', back:'إلى قاعة الصلاة', next:(isGirl?"أكملي":"أكمل"), finish:'أنهي المرحلة',
      names:['الفجر','الظهر','العصر','المغرب','العشاء'],
      count:'أعدّ الركعات', prompt:(isGirl?"كل بطاقة تمثّل ركعة كاملة. المسي المجموعة لتتعرّفي إلى عدد ركعات الصلاة.":"كل بطاقة تمثّل ركعة كاملة. المس المجموعة لتتعرّف إلى عدد ركعات الصلاة."),
      choose:'كم ركعة في فرض هذه الصلاة؟', review:'أتذكّر عدد الركعات',
      retry:(isGirl?"جرّبي عدداً آخر.":"جرّب عدداً آخر."), correct:'أحسنت، هذا هو العدد.',
      done:'عرفت عدد ركعات الصلوات الخمس', unit:'عدد ركعات الفرض',
      intro:'أعدّ ركعات الفرائض الخمس في الحال المعتادة. الركعة الواحدة فيها قيام وركوع واحد وسجدتان.',
      start:(isGirl?"أكملي":"أكمل")
    },
    en:{
      title:'The five prayers and their rakʿahs', back:'Back to the prayer hall', next:'Continue', finish:'Finish',
      names:['Fajr','Dhuhr','Asr','Maghrib','Isha'],
      count:'Count the rakʿahs', prompt:'Each tile represents one whole rakʿah. Tap the group to learn the prayer’s total.',
      choose:'How many obligatory rakʿahs are in this prayer?', review:'Remember the rakʿah counts',
      retry:'Try another number.', correct:'That is the right number.',
      done:'You learned the rakʿah counts of the five prayers', unit:'Obligatory rakʿahs',
      intro:'Count the obligatory rakʿahs of the five daily prayers under usual circumstances. One rakʿah includes standing, one bow and two prostrations.',
      start:'Continue'
    },
    de:{
      title:'Die fünf Gebete und ihre Rakʿāt', back:'Zurück in den Gebetssaal', next:'Weiter', finish:'Abschließen',
      names:['Fadschr','Dhuhr','Asr','Maghrib','Ischa'],
      count:'Rakʿāt zählen', prompt:'Jedes Feld steht für eine ganze Rakʿa. Tippe auf die Gruppe und sieh dir die Gesamtzahl an.',
      choose:'Wie viele verpflichtende Rakʿāt hat dieses Gebet?', review:'Mich an die Anzahl erinnern',
      retry:'Versuch es mit einer anderen Zahl.', correct:'Das ist die richtige Anzahl.',
      done:'Du kennst die Anzahl der Rakʿāt der fünf Gebete', unit:'Verpflichtende Rakʿāt',
      intro:'Zähle die verpflichtenden Rakʿāt der fünf täglichen Gebete im Normalfall. Zu einer Rakʿa gehören Stehen, eine Verbeugung und zwei Niederwerfungen.',
      start:'Weiter'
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

  function open({lang = 'ar', onClose, practiceOnly=false} = {}) {
    if (document.querySelector('.m12-dialog[open]')) return;
    if (!Object.hasOwn(words, lang)) lang = 'ar';
    const t = words[lang], number = new Intl.NumberFormat(lang === 'ar' ? 'ar-u-nu-arab' : lang);
    const dialog = element('dialog', 'l05-dialog l04-dialog h11-dialog m12-dialog');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label', t.title);
    const recallEnd=prayers.length*2;
    // [prayer, completed rak'ahs, action] 0 stand, 1 first tashahhud, 2 final.
    const turns=[[0,2,2],[3,2,1],[3,3,2],[1,2,1],[1,3,0],[1,4,2],[2,3,0],[4,4,2]];
    const branch={
     ar:['أتممت السجدة الثانية من الركعة','أقوم للركعة التالية','أقرأ التشهّد الأول ثم أقوم','أقرأ التشهّد الأخير وأصلّي على النبي ﷺ ثم أسلّم','بقيت ركعة. أقوم وأقرأ الفاتحة.','بعد الثانية أجلس للتشهّد الأول لأن الصلاة لم تنتهِ.','هذه الركعة الأخيرة. أختم الصلاة وأنا جالس.','عدد ركعات الفرض',window.HUDHUDPlayer.address("تذكّر عدد الركعات.","تذكّري عدد الركعات.")],
     en:['I finished the second prostration of unit','Stand for the next unit','Say the first tashahhud, then stand','Say the final tashahhud, send blessings on the Prophet, then say salam','One unit remains. Stand and recite Al-Fatiha.','Sit after the second unit for the first tashahhud. More prayer remains.','This is the last unit. Finish seated.','Obligatory units','Think about the number of units.'],
     de:['Zweite Niederwerfung beendet in Gebetseinheit','Zur nächsten Einheit aufstehen','Ersten Taschahhud sprechen und aufstehen','Letzten Taschahhud und Segenswünsche sprechen, dann Salām','Eine Einheit fehlt. Steh auf und lies die Fatiha.','Nach der zweiten Einheit folgt der erste Taschahhud. Das Gebet geht weiter.','Letzte Einheit. Beende das Gebet im Sitzen.','Pflichteinheiten','Denke an die Anzahl der Einheiten.']
    }[lang];
    const rounds=recallEnd+turns.length;
    let step=practiceOnly?recallEnd+1:0;

    function advance() {
      step++;
      if (!practiceOnly && step === rounds + 1) window.HUDHUDProgress?.mark('m12');
      render();
    }

    const checkpoint=!practiceOnly&&HHPlace.get('m12',rounds);
    if(checkpoint?.at){
      step=checkpoint.at;
      HHPlace.restart(dialog,dialog.lang,()=>{step=0;render()});
    }
    function render() {
      if(!practiceOnly)HHPlace.put('m12',step);
      const turn=turns[step-recallEnd-1];
      const slot=step<=5?step-1:[3,0,4,2,1][step-6];
      const current=step>0&&step<=recallEnd?prayers[slot]:null;
      const name=turn?t.names[turn[0]]:current?t.names[slot]:'';
      const recall = step > prayers.length;
      const shell = element('div', 'l05-shell'), header = element('header'), main = element('main');
      const progress = element('progress', 'l04-progress');
      progress.max = practiceOnly?turns.length:rounds;
      progress.value = Math.max(0,Math.min(step-1,rounds)-(practiceOnly?recallEnd:0));
      progress.setAttribute('aria-label', t.title);
      const back=practiceOnly?({ar:'إلى التدريب',en:'Back to practice',de:'Zur Übung'})[lang]:t.back;
      header.append(button(back, () => dialog.close(), 'l05-back'), element('strong', '', t.title), progress);

      const art = element('div', 'l04-art h11-art');
      const img = element('img');
      img.alt = '';
      img.width = img.height = 512;
      img.src = 'assets/m12/' + (current?.art || 'hall') + '.webp';
      art.append(img);
      const panel = element('section', 'l05-panel');
      const heading = element('h1', '', turn||current ? name : step === 0 ? t.count : t.done);
      heading.tabIndex = -1;
      panel.append(heading);
      if(turn){
        const [prayer,unit,answer]=turn;
        const who=window.HUDHUDPlayer.resolve();
        const show=pose=>{
          const url='assets/'+pose.replace(':c',who)+'.webp';
          if(window.HUDHUDLessonLook)window.HUDHUDLessonLook.set(img,url,who);else img.src=url;
        };
        show('m24/:c-prostrate');
        const status=element('p','l05-text');
        status.setAttribute('role','status');
        const choices=element('div','l05-actions');HUDHUDQuiz.mix(choices,'button');
        const next=button(step===rounds?t.finish:t.next,advance);
        next.disabled=true;
        const prompt=element('p','l05-text',branch[0]+' '+number.format(unit)+'.');
        for(const k of [0,1,2].map(n=>(n+step)%3)){
          choices.append(button(branch[k+1],()=>{
            if(k!==answer){status.textContent=branch[8]+' '+branch[7]+' · '+number.format(prayers[prayer].units);return}
            choices.replaceChildren();prompt.textContent=branch[k+1];
            show(['m23/:c-standing','m29/:c-iftirash','m27/:c-salam-right'][k]);
            status.textContent=branch[4+k];next.disabled=false;next.focus({preventScroll:true});
          },'l05-back'));
        }
        panel.append(prompt,choices,status,next);
      }else if (current) {
        const feedback = element('p', 'l05-text');
        feedback.setAttribute('role','status');
        const next = button(step === rounds ? t.finish : t.next, advance);
        next.disabled = true;
        const choices = element('div', 'l05-actions');HUDHUDQuiz.mix(choices,'button');
        panel.append(element('p','l05-text', recall ? t.choose : t.prompt));
        const values = recall ? [2,3,4] : [current.units];
        for (const units of values) {
          const option = button(recall ? number.format(units) : t.unit + ' · ' + number.format(units), () => {
            const correct = units === current.units;
            feedback.textContent = correct ? t.unit + ' · ' + number.format(units) : HUDHUDQuiz.hint(feedback,'units',t.retry,lang,0);
            if (!correct) return;
            for (const choice of choices.children) choice.disabled = true;
            option.classList.add('is-matched');
            next.disabled = false;
            next.focus({preventScroll:true});
          }, 'l05-back m12-group');
          const tiles = element('span','m12-tiles');
          tiles.setAttribute('aria-hidden','true');
          for (let i=0; i<units; i++) tiles.append(element('span'));
          option.append(tiles);
          choices.append(option);
        }
        panel.append(choices, feedback, next);
      } else if (step === 0) {
        panel.append(element('p', 'l05-text', t.intro), button(t.start, advance));
      } else {
        const summary = element('ul', 'l05-text');
        prayers.forEach((prayer, index) => summary.append(element('li', '', t.names[index] + ' · ' + number.format(prayer.units))));
        panel.append(summary, button(back, () => dialog.close()));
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
