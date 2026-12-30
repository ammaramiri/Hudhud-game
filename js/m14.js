(() => {
  'use strict';
  let words;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
words={
    ar:['أصلّي مع الجماعة','إلى قاعة الصلاة',(isGirl?"أكملي":"أكمل"),'أنهي المرحلة','أختار مكاني','انضمّ إلى الصف القائم خلف الإمام. أين تقف؟','أمام الإمام','في الفراغ داخل الصف','بعيداً عن الصف','أستوي في الصف','أقف بمحاذاة من بجانبي.','أستوي مع الصف','أتابع الإمام','ركع الإمام. ما الحركة التالية؟','أركع الآن','أسجد الآن','أنتظر الإمام','الإمام ما زال قائماً. ماذا أفعل؟','أبقى قائماً','أركع قبله',(isGirl?"حاولي مرة أخرى.":"حاول مرة أخرى."),'أحسنت.','أتممت التدريب','أقف مع الصف وأتحرّك بعد الإمام.','صحيح البخاري ٧٢٢','صحيح البخاري ٦٨٩'],
    en:['Pray with the congregation','Back to the prayer hall','Continue','Finish','Find my place','Join the existing row behind the imam. Where should you stand?','In front of the imam','In the gap in the row','Away from the row','Line up','I stand in line with those next to me.','Line up with the row','Follow the imam','The imam has bowed. What do you do next?','Bow now','Prostrate now','Wait for the imam','The imam is still standing. What do you do?','Stay standing','Bow before him','Try again.','Well done.','Practice complete','I stand in the row and move after the imam.','Sahih al-Bukhari 722','Sahih al-Bukhari 689'],
    de:['Mit der Gemeinde beten','Zurück in den Gebetssaal','Weiter','Abschließen','Meinen Platz finden','Schließe dich der Reihe hinter dem Imam an. Wo stellst du dich hin?','Vor den Imam','In die Lücke in der Reihe','Abseits der Reihe','Die Reihe ausrichten','Ich stehe auf einer Linie mit den Personen neben mir.','Mich an der Reihe ausrichten','Dem Imam folgen','Der Imam hat sich verbeugt. Was tust du jetzt?','Mich jetzt verbeugen','Mich jetzt niederwerfen','Auf den Imam warten','Der Imam steht noch. Was tust du?','Stehen bleiben','Mich vor ihm verbeugen','Versuch es noch einmal.','Gut gemacht.','Übung abgeschlossen','Ich stehe in der Reihe und bewege mich nach dem Imam.','Sahih al-Bukhari 722','Sahih al-Bukhari 689']
  };
});

  let practice;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
practice={
    ar:[(isGirl?"اختاري الصورة التي يقف فيها الطفل داخل الفراغ في الصف.":"اختر الصورة التي يقف فيها الطفل داخل الفراغ في الصف."),(isGirl?"اسحبي الطفل نحو خطّ الصف حتى تصبح قدماه بمحاذاة أقدام من بجانبه.":"اسحب الطفل نحو خطّ الصف حتى تصبح قدماه بمحاذاة أقدام من بجانبه."),(isGirl?"اسحبي شخصيتك إلى الصف":"اسحب شخصيتك إلى الصف"),(isGirl?"انتظري حتى يركع الإمام، ثم حرّكي الطفل إلى أسفل.":"انتظر حتى يركع الإمام، ثم حرّك الطفل إلى أسفل."),(isGirl?"انتظري، الإمام ما زال قائماً.":"انتظر، الإمام ما زال قائماً.")],
    en:['Choose the picture where the child fills the gap in the row.','Drag the child to the line so their feet line up with the people next to them.','Move your character into the row','Wait until the imam bows, then move the child down.','Wait. The imam is still standing.'],
    de:['Wähle das Bild, in dem das Kind in der Lücke der Reihe steht.','Ziehe das Kind zur Linie, damit seine Füße mit denen der Nachbarn auf einer Höhe stehen.','Deine Figur in die Reihe bewegen','Warte, bis der Imam sich verbeugt. Ziehe das Kind dann nach unten.','Warte. Der Imam steht noch.']
  };
});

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
  function open({lang = 'ar', character, onClose} = {}) {
    if (document.querySelector('.m14-dialog[open]')) return;
    if (!Object.hasOwn(words, lang)) lang = 'ar';
    const [title,back,next,finish,place,placeText,front,gap,away,align,alignText,alignAction,follow,followText,bow,prostrate,wait,waitText,stay,early,retry,good,done,summary,rowsRef,imamRef] = words[lang];
    const hints = practice[lang];
    const who=window.HUDHUDPlayer.resolve(character);
    const artPath=i=>'assets/m14/'+(who==='girl'?'girls-'+assets[i===4?3:i]:assets[i])+'.webp';
    const steps = [
      {title:place,text:hints[0],art:0,after:1},
      {title:align,text:hints[1],art:0,after:1},
      {title:follow,text:hints[3],art:1,after:3}
    ];
    const dialog = element('dialog', 'l05-dialog l04-dialog h11-dialog m14-dialog');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label', title);
    let step = 0;
    const checkpoint=HHPlace.get('m14',steps.length-1);
    if(checkpoint?.at){
      step=checkpoint.at;
      HHPlace.restart(dialog,dialog.lang,()=>{step=0;render()});
    }
    function render() {
      HHPlace.put('m14',step);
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
        image.src = artPath(index);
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
        const feedback = element('p','l05-text');
        feedback.setAttribute('role','status');
        const advance = button(next, () => {step++; render();});
        advance.disabled = true;
        const avatar = 'assets/prayer-avatars/'+who+'-back.webp';
        function complete() {
          feedback.textContent = good;
          advance.disabled = false;
          advance.focus({preventScroll:true});
        }
        panel.append(element('p','l05-text',current.text));
        if (step === 0) {
          art.hidden = true;
          const choices = element('div','m14-picture-choices');HUDHUDQuiz.mix(choices,'button');
          [[front,50,53],[gap,50,88],[away,74,99]].forEach(([label,x,y],index) => {
            const option = button('',()=>{
              if (index !== 1) {feedback.textContent = HUDHUDQuiz.hint(feedback,'row',retry,lang,0);return;}
              for (const choice of choices.children) choice.disabled = true;
              option.classList.add('is-matched');
              complete();
            },'m14-picture-choice');
            option.setAttribute('aria-label',label);
            const scene = element('span','m14-scene');
            const background = element('img');
            background.src = artPath(0);
            background.alt = '';
            const child = element('img','m14-child');
            child.alt = '';
            if(window.HUDHUDLessonLook)window.HUDHUDLessonLook.set(child,avatar,who,'back');else child.src=avatar;
            child.style.left = x + '%';
            child.style.top = y + '%';
            scene.append(background,child);
            option.append(scene);
            choices.append(option);
          });
          panel.append(choices);
        } else {
          const scene = element('div','m14-scene h11-gesture-scene');
          scene.append(image);
          art.replaceChildren(scene);
          const alignStep = step === 1;
          let imamReady = false;
          const target = button('', event => {
            apply();
          },alignStep ? 'm14-child m14-draggable' : 'm14-bow-target m14-draggable');
          target.dataset.sfx = 'custom';
          target.setAttribute('aria-label',alignStep ? hints[2] : bow);
          if (alignStep) {
            const child = element('img');
            if(window.HUDHUDLessonLook)window.HUDHUDLessonLook.set(child,avatar,who,'back');else child.src=avatar;
            child.alt = '';
            target.append(child);
            const line = element('span','m14-guide');
            line.setAttribute('aria-hidden','true');
            scene.append(line);
          } else {
            target.textContent = '↓';
            const cue = new Image();
            cue.src = artPath(2);
            const waitForImam = new Promise(resolve => setTimeout(resolve,950));
            Promise.all([waitForImam,cue.decode()]).then(()=>{
              if (!dialog.open || !image.isConnected) return;
              show(2);
              imamReady = true;
              feedback.textContent = followText;
            },()=>{
              if(dialog.open&&image.isConnected){feedback.textContent=followText;imamReady=true;show(2);}
            });
          }
          function apply() {
            if (!alignStep && !imamReady) {feedback.textContent = hints[4];return;}
            if (target.disabled) return;
            window.HUDHUDSfx?.play(alignStep ? 'place' : 'cloth');
            target.disabled = true;
            if (alignStep) target.style.top = '88%';
            else {
              show(current.after);
              target.hidden = true;
            }
            complete();
          }
          let drag;
          target.addEventListener('pointerdown', event => {
            if (drag || event.button !== 0 || target.disabled) return;
            drag = {id:event.pointerId,y:event.clientY};
            target.setPointerCapture(event.pointerId);
          });
          target.addEventListener('pointermove', event => {
            if (drag?.id !== event.pointerId || target.disabled) return;
            const delta = event.clientY - drag.y;
            if (alignStep) {
              const y = 98 + 100 * delta / scene.getBoundingClientRect().height;
              target.style.top = Math.max(88,Math.min(98,y)) + '%';
              if (y <= 90) apply();
            } else if (delta >= 16) apply();
          });
          target.addEventListener('lostpointercapture',()=>{
            drag = undefined;
            if (alignStep && !target.disabled) target.style.top = '98%';
          });
          scene.append(target);
        }
        panel.append(feedback,advance);
      } else {
        panel.append(element('p','l05-text',summary));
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
