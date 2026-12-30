(() => {
  'use strict';
  const stage = 'h15';
  const scenes = [
    {art:'flush', x:56, y:38},
    {art:'bin', x:62, y:33},
    {art:'tap', x:54, y:46},
    {art:'wipe', x:50, y:63},
    {art:'towel', x:63, y:26}
  ];
  let locales;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
locales={
    ar:{
      title:'أترك الحمّام نظيفاً', back:'إلى الحمّام', next:(isGirl?"أكملي":"أكمل"), finish:'أنهي المرحلة',
      done:'الحمّام جاهز لمن يأتي بعدي', summary:'المرحاض نظيف، والصنبور مغلق، والمغسلة جافة، والمنشفة في مكانها.',
      steps:[
        ['أسحب السيفون',(isGirl?"اضغطي على زر السيفون بعد استخدام المرحاض.":"اضغط على زر السيفون بعد استخدام المرحاض."),'زر السيفون','تمّ السحب.'],
        ['أرمي المنديل في السلّة',(isGirl?"ضعي منديل تجفيف اليدين المستعمل في السلّة.":"ضع منديل تجفيف اليدين المستعمل في السلّة."),'سلّة المهملات','المنديل في السلّة.'],
        [(isGirl?"أغلقي الصنبور":"أغلق الصنبور"),(isGirl?"أغلقي الصنبور جيداً عندما تنتهين من استعمال الماء.":"أغلق الصنبور جيداً عندما تنتهي من استعمال الماء."),'مقبض الصنبور','توقّف الماء.'],
        ['أجفّف حول المغسلة',(isGirl?"امسحي قطرات الماء عن سطح المغسلة بقطعة قماش مخصّصة. إذا كان على الأرض ماء كثير، أخبر شخصاً بالغاً.":"امسح قطرات الماء عن سطح المغسلة بقطعة قماش مخصّصة. إذا كان على الأرض ماء كثير، أخبر شخصاً بالغاً."),'قطعة القماش','سطح المغسلة جاف.'],
        ['أعلّق المنشفة',(isGirl?"أعيدي منشفة اليدين إلى حاملها بعد استعمالها.":"أعد منشفة اليدين إلى حاملها بعد استعمالها."),'حامل المنشفة','المنشفة في مكانها.']
      ]
    },
    en:{
      title:'I leave the bathroom clean', back:'Back to the bathroom', next:'Continue', finish:'Finish',
      done:'The bathroom is ready for the next person', summary:'The toilet is clean, the tap is off, the counter is dry, and the towel is back in place.',
      steps:[
        ['Flush the toilet','Press the flush button after using the toilet.','Flush button','You flushed the toilet.'],
        ['Put the paper towel in the bin','Put the used paper hand towel in the bin.','Bin','The paper towel is in the bin.'],
        ['Turn off the tap','Close the tap when you finish using the water.','Tap handle','The water has stopped.'],
        ['Wipe around the sink','Wipe water drops off the counter with the cleaning cloth. If there is a big puddle on the floor, tell an adult.','Cleaning cloth','The counter is dry.'],
        ['Hang up the towel','Put the hand towel back on its rail after using it.','Towel rail','The towel is back in place.']
      ]
    },
    de:{
      title:'Ich hinterlasse das Bad sauber', back:'Zurück ins Bad', next:'Weiter', finish:'Abschließen',
      done:'Das Bad ist bereit für die nächste Person', summary:'Die Toilette ist sauber, der Hahn ist zu, die Ablage ist trocken und das Handtuch hängt an seinem Platz.',
      steps:[
        ['Die Toilette spülen','Drücke nach dem Toilettengang auf die Spültaste.','Spültaste','Du hast gespült.'],
        ['Das Papiertuch in den Mülleimer werfen','Wirf das benutzte Papierhandtuch in den Mülleimer.','Mülleimer','Das Papiertuch ist im Mülleimer.'],
        ['Den Wasserhahn zudrehen','Dreh den Wasserhahn zu, wenn du fertig bist.','Griff des Wasserhahns','Das Wasser läuft nicht mehr.'],
        ['Die Ablage trocken wischen','Wische die Wassertropfen mit dem Putztuch von der Ablage. Sag einem Erwachsenen Bescheid, wenn viel Wasser auf dem Boden ist.','Putztuch','Die Ablage ist trocken.'],
        ['Das Handtuch aufhängen','Hänge das Handtuch nach dem Benutzen wieder auf.','Handtuchhalter','Das Handtuch hängt an seinem Platz.']
      ]
    }
  };
});


  function element(tag, className = '', text = '') {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  function button(label, action, className = 'l05-primary') {
    const node = element('button', className, label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  const gestures = {bin:['y',1], wipe:['x',0], towel:['y',-1], scrub:['x',0], dry:['x',0], 'brushing-close-up':['x',0]};
  let dragHints;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
dragHints={
    ar:{bin:(isGirl?"اسحبي المنديل إلى السلّة.":"اسحب المنديل إلى السلّة."),wipe:(isGirl?"اسحبي القماش يميناً ويساراً.":"اسحب القماش يميناً ويساراً."),towel:(isGirl?"اسحبي المنشفة إلى أعلى.":"اسحب المنشفة إلى أعلى."),scrub:(isGirl?"حرّكي يديك يميناً ويساراً.":"حرّك يديك يميناً ويساراً."),dry:(isGirl?"حرّكي المنشفة يميناً ويساراً.":"حرّك المنشفة يميناً ويساراً."),'brushing-close-up':(isGirl?"حرّكي الفرشاة برفق يميناً ويساراً.":"حرّك الفرشاة برفق يميناً ويساراً.")},
    en:{bin:'Drag the paper towel into the bin.',wipe:'Drag the cloth from side to side.',towel:'Drag the towel up.',scrub:'Move your hands from side to side.',dry:'Move the towel from side to side.','brushing-close-up':'Move the brush gently from side to side.'},
    de:{bin:'Ziehe das Papiertuch in den Mülleimer.',wipe:'Ziehe das Tuch hin und her.',towel:'Ziehe das Handtuch nach oben.',scrub:'Bewege deine Hände hin und her.',dry:'Bewege das Handtuch hin und her.','brushing-close-up':'Bewege die Bürste sanft hin und her.'}
  };
});


  function bindDrag(target, [axis, direction], onStroke) {
    let drag;
    target.classList.add('bathroom-drag-target');
    target.dataset.gesture = axis === 'x' ? '↔' : direction < 0 ? '↑' : '↓';
    target.addEventListener('pointerdown', event => {
      if (drag || event.button !== 0 || target.disabled) return;
      drag = {id:event.pointerId, x:event.clientX, y:event.clientY};
      target.setPointerCapture(event.pointerId);
    });
    target.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId || target.disabled) return;
      const delta = axis === 'x' ? event.clientX - drag.x : event.clientY - drag.y;
      target.style.translate = axis === 'x' ? `${Math.max(-24, Math.min(24, delta))}px 0` : `0 ${Math.max(-24, Math.min(24, delta))}px`;
      if (Math.abs(delta) < 20 || (direction && Math.sign(delta) !== direction)) return;
      drag.x = event.clientX;
      drag.y = event.clientY;
      onStroke(Math.sign(delta));
    });
    target.addEventListener('lostpointercapture', () => {
      drag = undefined;
      target.style.translate = '';
    });
  }

  function open({lang = 'ar', onClose, onComplete, lesson} = {}) {
    const content = lesson || {stage, folder:stage, locales, scenes};
    const cards = content.scenes;
    if (document.querySelector('.bathroom-clean[open]')) return;
    if (!Object.hasOwn(content.locales, lang)) lang = 'ar';
    const t = content.locales[lang];
    const dialog = element('dialog', 'l05-dialog l04-dialog h11-dialog bathroom-clean');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label', t.title);
    let step = 0;

    const checkpoint=HHPlace.get(content.stage,cards.length-1);
    if(checkpoint?.at){
      step=checkpoint.at;
      HHPlace.restart(dialog,dialog.lang,()=>{step=0;render()});
    }
    function render() {
      HHPlace.put(content.stage,step);
      const current = cards[step];
      const shell = element('div', 'l05-shell');
      const header = element('header');
      const progress = element('progress', 'l04-progress');
      const back = () => dialog.close();
      progress.max = cards.length;
      progress.value = step;
      progress.setAttribute('aria-label', t.title);
      header.append(button(t.back, back, 'l05-back'), element('strong', '', t.title), progress);

      const main = element('main');
      const art = element('div', 'bathroom-clean-art');
      const img = element('img');
      img.alt = '';
      img.width = img.height = 512;
      const sceneArt = 'assets/' + content.folder + '/' + (current?.art || 'done') + '.webp';
      img.src = !current && content.doneArt ? content.doneArt : sceneArt+''+window.HHAssetQuery;
      if(content.stage==='h16'&&(!current||current.art==='brushing-close-up')){
        img.src='assets/details/teeth-'+(current?'center':'done')+'.webp'+window.HHAssetQuery
      }
      art.append(img);

      const panel = element('section', 'l05-panel');
      const heading = element('h1', '', current ? t.steps[step][0] : t.done);
      heading.tabIndex = -1;
      panel.append(heading);
      if (current) {
        const [, instruction, target, confirmation] = t.steps[step];
        const feedback = element('p', 'l05-text');
        feedback.setAttribute('role', 'status');
        const next = button(step === cards.length - 1 ? t.finish : t.next, () => {
          step++;
          if (step === cards.length) {
            window.HUDHUDProgress?.mark(content.stage);
            onComplete?.();
          }
          render();
        });
        next.disabled = true;
        const gesture = gestures[current.art];
        const paired = current.art === 'wipe' || current.art === 'brushing-close-up';
        const framePath = variant => current.art==='brushing-close-up'?'assets/details/teeth-'+variant+'.webp'+window.HHAssetQuery:`assets/${content.folder}/${current.art}-motion-${variant}.webp${window.HHAssetQuery}`;
        const variants = paired ? ['left','right'] : ['done'];
        for (const variant of variants) {
          const preload = new Image();
          preload.src = framePath(variant);
        }
        let strokes = 0;
        let lastDirection = 0;
        const required = paired || current.art === 'scrub' || current.art === 'dry' ? 2 : 1;
        function apply(direction) {
          if (hotspot.disabled || (required > 1 && direction === lastDirection)) return;
          const sounds = {flush:'flush', tap:'shut', wet:'water', rinse:'water', wipe:'cloth', towel:'cloth', dry:'cloth', scrub:'cloth', 'brushing-close-up':'brush'};
          window.HUDHUDSfx?.play(sounds[current.art] || 'place');
          lastDirection = direction;
          strokes++;
          if (paired) img.src = framePath(direction < 0 ? 'left' : 'right');
          if (strokes < required) {
            feedback.textContent = `${strokes} / ${required}`;
            return;
          }
          if (!paired) img.src = framePath('done');

          hotspot.disabled = hotspot.hidden = true;
          feedback.textContent = confirmation;
          progress.value = step + 1;
          next.disabled = false;
          next.focus({preventScroll:true});
        }
        const hotspot = button('', event => {
          if (!gesture || event.detail === 0) apply(lastDirection === 1 ? -1 : 1);
        }, 'bathroom-clean-target');
        hotspot.dataset.sfx = 'custom';
        if (gesture) bindDrag(hotspot, gesture, apply);
        hotspot.setAttribute('aria-label', target);
        hotspot.title = target;
        hotspot.style.left = (current.art==='brushing-close-up'?79:current.x) + '%';
        hotspot.style.top = (current.art==='brushing-close-up'?43:current.y) + '%';
        art.append(hotspot);
        panel.append(element('p', 'l05-text', [instruction, dragHints[lang][current.art]].filter(Boolean).join(' ')), feedback, next);
      } else {
        panel.append(element('p', 'l05-text', t.summary), button(t.back, back));
      }
      main.append(art, panel);
      shell.append(header, main);
      dialog.replaceChildren(shell);
      if (dialog.open) heading.focus({preventScroll:true});
    }

    dialog.addEventListener('close', () => {
      dialog.remove();
      onClose?.();
    }, {once:true});
    document.body.append(dialog);
    render();
    dialog.showModal();
    dialog.querySelector('h1').focus({preventScroll:true});
  }
  window.HUDHUDBathroomClean = {open};
})();
