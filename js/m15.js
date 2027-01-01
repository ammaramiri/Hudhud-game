/* Post-prayer remembrance practice. */
(() => {
  'use strict';
  const lesson = [
    {art:'forgiveness', target:3, source:0, text:'أستغفر الله', en:'I ask Allah to forgive me.', de:'Ich bitte Allah um Vergebung.'},
    {art:'peace', source:3, text:'اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام', en:'O Allah, You are Peace and from You comes peace. Blessed are You, Possessor of Majesty and Honour.', de:'O Allah, Du bist der Friede, und von Dir kommt der Friede. Gesegnet bist Du, Besitzer der Majestät und Ehre.'},
    {art:'count', target:33, group:0, source:1, text:'سبحان الله', en:'Glory be to Allah.', de:'Gepriesen sei Allah.'},
    {art:'count', target:33, group:33, source:1, text:'الحمد لله', en:'All praise is for Allah.', de:'Alles Lob gebührt Allah.'},
    {art:'count', target:33, group:66, source:1, text:'الله أكبر', en:'Allah is the Greatest.', de:'Allah ist der Größte.'},
    {art:'hundred', target:1, group:99, source:1, text:'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد، وهو على كل شيء قدير', en:'There is no deity worthy of worship except Allah alone, without partner. His is the dominion and His is the praise, and He has power over all things.', de:'Niemand ist anbetungswürdig außer Allah allein, ohne Teilhaber. Ihm gehören die Herrschaft und das Lob, und Er hat Macht über alle Dinge.'},
    {art:'dua', source:2, text:'اللهم أعني على ذكرك وشكرك وحسن عبادتك', en:'O Allah, help me to remember You, thank You and worship You well.', de:'O Allah, hilf mir, Deiner zu gedenken, Dir zu danken und Dich auf gute Weise anzubeten.'}
  ];
  const sources = ['https://sunnah.com/muslim:591','https://sunnah.com/muslim:597a','https://sunnah.com/abudawud:1522','https://sunnah.com/muslim:592b'];
  let words;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
words={
    ar:{title:'أذكار بعد الصلاة', back:'إلى قاعة الصلاة', next:(isGirl?"أكملي":"أكمل"), finish:'أنهي المرحلة', said:'قلت الذكر', total:'مجموع التسبيح والتحميد والتكبير والتهليل', complete:'أتممت التدريب', end:'بعد الصلاة أستغفر الله وأذكره وأدعوه.', refs:['صحيح مسلم ٥٩١','صحيح مسلم ٥٩٧','سنن أبي داود ١٥٢٢','صحيح مسلم ٥٩٢ ب'], heads:['أستغفر ثلاث مرات','أقول دعاء السلام','أسبّح','أحمد الله','أكبّر','أتمّ المئة بالتهليل','أدعو الله أن يعينني'], read:'أقرأ الذكر بهدوء.', count:'أقول الذكر ثم أضغط لأعدّ مرة واحدة.', fingers:'يمكنني العدّ على أصابعي.'},
    en:{title:'Remembrance after prayer', back:'Back to the prayer hall', next:'Continue', finish:'Finish', said:'I said it', total:'Total in the set of 100', complete:'Practice complete', end:'After prayer I ask Allah to forgive me, remember Him and make duʿāʾ.', refs:['Sahih Muslim 591','Sahih Muslim 597','Sunan Abi Dawud 1522','Sahih Muslim 592b'], heads:['Ask for forgiveness three times','Say the supplication of peace','Glorify Allah','Praise Allah','Magnify Allah','Complete the hundred','Ask Allah for help'], read:'Read the remembrance slowly.', count:'Say the words, then tap once to count.', fingers:'I can count on my fingers.'},
    de:{title:'Gedenken nach dem Gebet', back:'Zurück in den Gebetssaal', next:'Weiter', finish:'Abschließen', said:'Ich habe es gesagt', total:'Gesamtzahl der 100 Wiederholungen', complete:'Übung abgeschlossen', end:'Nach dem Gebet bitte ich Allah um Vergebung, gedenke Seiner und spreche Bittgebete.', refs:['Sahih Muslim 591','Sahih Muslim 597','Sunan Abi Dawud 1522','Sahih Muslim 592b'], heads:['Dreimal um Vergebung bitten','Das Friedensgebet sprechen','Allah preisen','Allah loben','Allahs Größe bekennen','Die Hundert vollenden','Allah um Hilfe bitten'], read:'Sprich die Worte in Ruhe.', count:'Sprich die Worte und tippe dann einmal, um mitzuzählen.', fingers:'Ich kann an meinen Fingern mitzählen.'}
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
    if (document.querySelector('.m15-dialog[open]')) return;
    if (!Object.hasOwn(words, lang)) lang = 'ar';
    const t = words[lang];
    const format = new Intl.NumberFormat(lang === 'ar' ? 'ar-u-nu-arab' : lang).format;
    const dialog = element('dialog', 'l05-dialog l04-dialog h11-dialog m15-dialog');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label', t.title);
    let step=0,full=false;
    const mode={
     ar:['أتعلّم الأذكار','أعدّ بنفسي','أتدرّب على الألفاظ والأعداد.','أقرأ ثم أعدّ كل مرة.','العدد في هذه الصيغة','أتمّ المئة بالتهليل بعد ٣٣ تسبيحة و٣٣ تحميدة و٣٣ تكبيرة.'],
     de:['Worte lernen','Selbst mitzählen','Ich lerne Worte und Zahlen.','Nach jedem Sprechen zähle ich mit.','Anzahl in diesem Beispiel','Nach dreimal 33 folgt als Hundertstes der Tahlil.'],
     en:['Learn the words','Count along','I learn the words and numbers.','I count each time I say the words.','Count in this version','After three groups of 33, the tahlil makes 100.']
    }[lang];

    const checkpoint=HHPlace.get('m15',lesson.length-1);
    if(checkpoint?.at){
      step=checkpoint.at;
      HHPlace.restart(dialog,dialog.lang,()=>{step=0;render()});
    }
    function render() {
      HHPlace.put('m15',step);
      const current = lesson[step];
      const shell = element('div', 'l05-shell');
      const header = element('header');
      const progress = element('progress', 'l04-progress');
      progress.max = lesson.length;
      progress.value = step;
      progress.setAttribute('aria-label', t.title);
      header.append(button(t.back, () => dialog.close(), 'l05-back'), element('strong', '', t.title), progress);

      const main = element('main');
      const art = element('div', 'l04-art h11-art');
      const image = element('img');
      image.alt = '';
      image.width = image.height = 512;
      image.src = 'assets/m15/' + (current?.art || 'finish') + '.webp';
      art.append(image);

      const panel = element('section', 'l05-panel');
      const heading = element('h1', '', current ? t.heads[step] : t.complete);
      heading.tabIndex = -1;
      panel.append(heading);
      if (current) {
        const phrase = element('p', 'l05-text hh-sacred', current.text);
        phrase.lang = 'ar';
        phrase.dir = 'rtl';
        panel.append(phrase);
        if (lang !== 'ar') panel.append(element('p', 'l05-text', current[lang]));
        const next = button(step === lesson.length - 1 ? t.finish : t.next, () => {
          step++;
          if (step === lesson.length) window.HUDHUDProgress?.mark('m15',false,{practice:full});
          render();
        });
        if(step===0){
          const toggle=button(mode[full?0:1],()=>{full=!full;render()},'l05-back');
          panel.append(element('p','l05-text',mode[full?3:2]),toggle);
        }
        if(!full&&current.target)panel.append(element('p','l05-text',step===5?mode[5]:mode[4]+' · '+format(current.target)));
        if(full&&current.target)panel.append(element('p','l05-text',t.count));
        if (full && current.target === 33) panel.append(element('p', 'l05-text', t.fingers));
        if (full && current.target) {
          let count = 0;
          next.disabled = true;
          const status = element('p', 'l05-text');
          status.setAttribute('role','status');
          const counter = button(t.said, () => {
            if (count === current.target) return;
            count++;
            updateCount();
            if (count === current.target) {
              counter.disabled = true;
              next.disabled = false;
              next.focus({preventScroll:true});
            }
          }, 'l05-back');
          function updateCount() {
            status.textContent = format(count) + ' / ' + format(current.target);
            if (current.group !== undefined) status.textContent += ' · ' + t.total + ' ' + format(current.group + count) + ' / ' + format(100);
          }
          updateCount();
          panel.append(counter, status);
        }
        panel.append(next);
      } else {
        panel.append(element('p', 'l05-text', t.end), button(t.back, () => dialog.close()));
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
  window.HUDHUDM15 = {open};
})();
