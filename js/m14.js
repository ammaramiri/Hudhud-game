(() => {
  'use strict';
  const words = {
    ar:['أصلّي مع الجماعة','إلى قاعة الصلاة','أكمل','أنهي المرحلة','أختار مكاني','انضمّ إلى الصف القائم خلف الإمام. أين تقف؟','أمام الإمام','في الفراغ داخل الصف','بعيداً عن الصف','أستوي في الصف','أقف بمحاذاة من بجانبي.','أستوي مع الصف','أتابع الإمام','ركع الإمام. ما الحركة التالية؟','أركع الآن','أسجد الآن','أنتظر الإمام','الإمام ما زال قائماً. ماذا أفعل؟','أبقى قائماً','أركع قبله','حاول مرة أخرى.','أحسنت.','أتممت التدريب','أقف مع الصف وأتحرّك بعد الإمام.','صحيح البخاري ٧٢٢','صحيح البخاري ٦٨٩'],
    en:['Pray with the congregation','Back to the prayer hall','Continue','Finish','Find my place','Join the existing row behind the imam. Where should you stand?','In front of the imam','In the gap in the row','Away from the row','Line up','I stand in line with those next to me.','Line up with the row','Follow the imam','The imam has bowed. What do you do next?','Bow now','Prostrate now','Wait for the imam','The imam is still standing. What do you do?','Stay standing','Bow before him','Try again.','Well done.','Practice complete','I stand in the row and move after the imam.','Sahih al-Bukhari 722','Sahih al-Bukhari 689'],
    de:['Mit der Gemeinde beten','Zurück in den Gebetssaal','Weiter','Abschließen','Meinen Platz finden','Schließe dich der Reihe hinter dem Imam an. Wo stellst du dich hin?','Vor den Imam','In die Lücke in der Reihe','Abseits der Reihe','Die Reihe ausrichten','Ich stehe auf einer Linie mit den Personen neben mir.','Mich an der Reihe ausrichten','Dem Imam folgen','Der Imam hat sich verbeugt. Was tust du jetzt?','Mich jetzt verbeugen','Mich jetzt niederwerfen','Auf den Imam warten','Der Imam steht noch. Was tust du?','Stehen bleiben','Mich vor ihm verbeugen','Versuch es noch einmal.','Gut gemacht.','Übung abgeschlossen','Ich stehe in der Reihe und bewege mich nach dem Imam.','Sahih al-Bukhari 722','Sahih al-Bukhari 689']
  };
  const assets = ['gap','standing','imam-bows','together','finish'];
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
    if (document.querySelector('.m14-dialog[open]')) return;
    if (!Object.hasOwn(words, lang)) lang = 'ar';
    const [title,back,next,finish,place,placeText,front,gap,away,align,alignText,alignAction,follow,followText,bow,prostrate,wait,waitText,stay,early,retry,good,done,summary,rowsRef,imamRef] = words[lang];
    const steps = [
      {title:place, text:placeText, art:0, after:1, options:[front,gap,away], answer:1},
      {title:align, text:alignText, art:1, after:1, options:[alignAction], answer:0},
      {title:wait, text:waitText, art:1, after:2, options:[stay,early], answer:0},
      {title:follow, text:followText, art:2, after:3, options:[prostrate,bow], answer:1}
    ];
    const dialog = element('dialog', 'l05-dialog l04-dialog h11-dialog m14-dialog');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label', title);
    let step = 0;
    function render() {
      const current = steps[step];
      const shell = element('div','l05-shell');
      const header = element('header');
      const progress = element('progress','l04-progress');
      progress.max = steps.length;
      progress.value = step;
      progress.setAttribute('aria-label', title);
      header.append(button(back, () => dialog.close(), 'l05-back'),element('strong','',title),progress);
      const main = element('main');
      const art = element('div','l04-art h11-art');
      const image = element('img');
      image.alt = '';
      image.width = image.height = 512;
      function show(index) {
        image.src = 'assets/m14/' + assets[index] + '.webp';
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          image.getAnimations().forEach(animation => animation.cancel());
          image.animate([{opacity:.55},{opacity:1}], {duration:420,easing:'ease-out'});
        }
      }
      show(current ? current.art : 4);
      art.append(image);
      const panel = element('section','l05-panel');
      const heading = element('h1','',current?.title || done);
      heading.tabIndex = -1;
      panel.append(heading);
      if (current) {
        const choices = element('div','l05-actions');
        const feedback = element('p','l05-text');
        feedback.setAttribute('role','status');
        const advance = button(next, () => {step++; render();});
        advance.disabled = true;
        current.options.forEach((label, index) => {
          choices.append(button(label, () => {
            if (index !== current.answer) {
              feedback.textContent = retry;
              return;
            }
            show(current.after);
            feedback.textContent = good;
            for (const choice of choices.children) choice.disabled = true;
            advance.disabled = false;
            advance.focus({preventScroll:true});
          },'l05-back'));
        });
        panel.append(element('p','l05-text',current.text),choices,feedback,advance);
      } else {
        panel.append(element('p','l05-text',summary));
        for (const [label,id] of [[rowsRef,722],[imamRef,689]]) {
          const link = element('a','l04-ref',label);
          link.href = 'https://sunnah.com/bukhari:' + id;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          panel.append(link);
        }
        panel.append(button(finish, () => {
          window.HUDHUDProgress?.mark('m14');
          dialog.close();
        }));
      }
      main.append(art,panel);
      shell.append(header,main);
      dialog.replaceChildren(shell);
      if (dialog.open) heading.focus({preventScroll:true});
    }
    dialog.addEventListener('close', () => {dialog.remove();onClose?.();}, {once:true});
    document.body.append(dialog);
    render();
    dialog.showModal();
    dialog.querySelector('h1').focus({preventScroll:true});
  }
  window.HUDHUDM14 = {open};
})();
