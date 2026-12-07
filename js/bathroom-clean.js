(() => {
  'use strict';
  const stage = 'h15';
  const scenes = [
    {art:'flush', x:56, y:38},
    {art:'bin', x:58, y:48},
    {art:'tap', x:54, y:46},
    {art:'wipe', x:50, y:63},
    {art:'towel', x:37, y:29}
  ];
  const locales = {
    ar:{
      title:'أترك الحمّام نظيفاً', back:'إلى الحمّام', next:'أكمل', finish:'أنهي المرحلة',
      done:'الحمّام جاهز لمن يأتي بعدي', summary:'المرحاض نظيف، والصنبور مغلق، والمغسلة جافة، والمنشفة في مكانها.',
      steps:[
        ['أسحب السيفون','اضغط على زر السيفون بعد استخدام المرحاض.','زر السيفون','تمّ السحب.'],
        ['أرمي المنديل في السلّة','ضع منديل تجفيف اليدين المستعمل في السلّة.','سلّة المهملات','المنديل في السلّة.'],
        ['أغلق الصنبور','أغلق الصنبور جيداً عندما تنتهي من استعمال الماء.','مقبض الصنبور','توقّف الماء.'],
        ['أجفّف حول المغسلة','امسح قطرات الماء عن سطح المغسلة بقطعة قماش مخصّصة. إذا كان على الأرض ماء كثير، أخبر شخصاً بالغاً.','قطعة القماش','سطح المغسلة جاف.'],
        ['أعلّق المنشفة','أعد منشفة اليدين إلى حاملها بعد استعمالها.','حامل المنشفة','المنشفة في مكانها.']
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

  const motionDelay = ms => new Promise(resolve => setTimeout(resolve, ms));
  const motionErrors = {
    ar:'تعذّر تحميل الحركة. حاول مرة أخرى.',
    en:'The movement did not load. Try again.',
    de:'Die Bewegung konnte nicht geladen werden. Versuch es noch einmal.'
  };
  function prepareMotion(folder, art) {
    const variants = art === 'brushing-close-up' || art === 'wipe' ? ['left','right'] : ['done'];
    return Promise.all(variants.map(async variant => {
      const frame = new Image();
      frame.src = `assets/${folder}/${art}-motion-${variant}.webp`;
      await frame.decode();
      return frame.src;
    })).catch(() => null);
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

    function render() {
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
      img.src = current || !content.doneArt ? 'assets/' + content.folder + '/' + (current?.art || 'done') + '.webp' : content.doneArt;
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
        let motion = prepareMotion(content.folder,current.art);
        if (['wipe','brushing-close-up'].includes(current.art)) {
          img.src = `assets/${content.folder}/${current.art}-motion-left.webp`;
        }
        const initialFrame = img.src;
        const hotspot = button('', async () => {
          if (hotspot.disabled) return;
          hotspot.disabled = true;
          hotspot.hidden = true;
          feedback.textContent = '';
          const frames = await motion;
          if (!dialog.open || !img.isConnected) return;
          if (!frames) {
            feedback.textContent = motionErrors[lang];
            motion = prepareMotion(content.folder,current.art);
            hotspot.hidden = hotspot.disabled = false;
            return;
          }
          const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
          const sequence = current.art === 'brushing-close-up'
            ? [frames[0], frames[1], frames[0], frames[1]]
            : current.art === 'wipe' ? frames
            : ['scrub','wet','rinse','dry'].includes(current.art)
              ? [frames[0], initialFrame, frames[0]] : frames;
          for (const frame of sequence) {
            img.src = frame;
            await motionDelay(reduced ? 120 : 280);
            if (!dialog.open || !img.isConnected) return;
          }
          feedback.textContent = confirmation;
          progress.value = step + 1;
          next.disabled = false;
          next.focus({preventScroll:true});
        }, 'bathroom-clean-target');
        hotspot.setAttribute('aria-label', target);
        hotspot.title = target;
        hotspot.style.left = current.x + '%';
        hotspot.style.top = current.y + '%';
        art.append(hotspot);
        panel.append(element('p', 'l05-text', instruction), feedback, next);
      } else {
        panel.append(element('p', 'l05-text', t.summary), button(t.back, back));
        for (const [label, url] of content.sources || []) {
          const link = element('a', 'l04-verse', label);
          link.href = url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          panel.append(link);
        }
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
