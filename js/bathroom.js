(() => {
  'use strict';
  const stage = 'h14';
  const sources = [
    null, ['البخاري 142', 'bukhari:142'], null, ['مسلم 267', 'muslim:267a'],
    null, ['CDC', 'https://www.cdc.gov/clean-hands/about/index.html'], ['أبو داود 30', 'abudawud:30']
  ];
  const photos = ['door','entry','privacy','clean','flush','soap','exit'];
  const words = {1:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ', 6:'غُفْرَانَكَ'};
  const locales = {
    ar: {
      title:'آداب دخول الحمّام والخروج منه', back:'إلى الحمّام', finish:'أنهي المرحلة',
      done:'أتممت المرحلة', retry:'الباب مغلق. أطرق برفق وأنتظر الإذن.',
      cards:[
        ['الباب مغلق', 'قد يكون أحدٌ في الداخل. ماذا أفعل؟', 'أطرق وأنتظر', 'أفتح الباب فوراً'],
        ['أقول دعاء الدخول', 'أقول الدعاء خارج الحمّام، ثم أدخل بقدمي اليسرى.', 'أقول الدعاء وأدخل'],
        ['أحفظ خصوصيتي', 'أغلق الباب قبل استخدام المرحاض، وأترك الحديث حتى أنتهي. وإذا احتجت إلى مساعدة أنادي من يرعاني.', 'أغلق الباب'],
        ['أنظّف نفسي', 'أستخدم يدي اليسرى للتنظيف. أزيل الأذى بالماء أو بورق المرحاض حتى أنظف، وأحرص على نظافة ملابسي.', 'انتهيت من التنظيف'],
        ['أترك المكان نظيفاً', 'أسحب السيفون حتى يبقى المرحاض نظيفاً لمن يأتي بعدي.', 'أسحب السيفون'],
        ['أغسل يديّ', 'أغسل يديّ بالماء والصابون. أفركهما ٢٠ ثانية، ثم أشطفهما وأجفّفهما.', 'غسلت يديّ وجفّفتهما'],
        ['أخرج وأقول غفرانك', 'أخرج بقدمي اليمنى، ثم أقول الدعاء بعد الخروج.', 'خرجت وقلت الدعاء']
      ]
    },
    en: {
      title:'Bathroom manners', back:'Back to the bathroom', finish:'Finish',
      done:'You finished the lesson', retry:'The door is closed. Knock gently and wait.',
      meanings:{1:'O Allah, I seek Your protection from evil spirits.', 6:'I ask Your forgiveness.'},
      cards:[
        ['The door is closed', 'Someone might be inside. What should I do?', 'Knock and wait', 'Open the door straight away'],
        ['Say the dua before entering', 'I say the dua outside, then step in with my left foot first.', 'Say the dua and enter'],
        ['Keep my privacy', 'I close the door before using the toilet. I wait until I am done to talk. If I need help, I call my caregiver.', 'Close the door'],
        ['Clean myself', 'I use my left hand to clean myself with water or toilet paper until I am clean. I keep my clothes clean too.', 'I am done cleaning'],
        ['Leave the bathroom clean', 'I flush the toilet so it is clean for the next person.', 'Flush the toilet'],
        ['Wash my hands', 'I wash my hands with soap and water. I scrub for 20 seconds, then rinse and dry them.', 'I washed and dried my hands'],
        ['Step out and say Ghufranak', 'I step out with my right foot first and say the dua once I am outside.', 'I stepped out and said the dua']
      ]
    },
    de: {
      title:'Benehmen im Bad', back:'Zurück ins Bad', finish:'Abschließen',
      done:'Du hast die Aufgabe geschafft', retry:'Die Tür ist zu. Klopfe leise und warte.',
      meanings:{1:'O Allah, ich suche bei Dir Schutz vor bösen Geistern.', 6:'Ich bitte Dich um Vergebung.'},
      cards:[
        ['Die Tür ist zu', 'Vielleicht ist jemand im Bad. Was mache ich?', 'Klopfen und warten', 'Die Tür sofort öffnen'],
        ['Vor dem Eintreten ein Bittgebet sprechen', 'Ich spreche das Bittgebet vor der Tür. Dann trete ich mit dem linken Fuß zuerst ein.', 'Bittgebet sprechen und eintreten'],
        ['Meine Privatsphäre schützen', 'Vor dem Toilettengang schließe ich die Tür. Ich spreche erst wieder, wenn ich fertig bin. Wenn ich Hilfe brauche, rufe ich meine Bezugsperson.', 'Tür schließen'],
        ['Mich sauber machen', 'Ich benutze die linke Hand und reinige mich mit Wasser oder Toilettenpapier, bis ich sauber bin. Auch meine Kleidung halte ich sauber.', 'Ich bin mit dem Reinigen fertig'],
        ['Das Bad sauber hinterlassen', 'Ich spüle, damit die Toilette für die nächste Person sauber bleibt.', 'Toilette spülen'],
        ['Meine Hände waschen', 'Ich wasche meine Hände mit Wasser und Seife. Ich reibe sie 20 Sekunden lang, spüle sie ab und trockne sie.', 'Ich habe meine Hände gewaschen und getrocknet'],
        ['Hinausgehen und Ghufranak sagen', 'Ich trete mit dem rechten Fuß zuerst hinaus. Draußen spreche ich das Bittgebet.', 'Ich bin hinausgegangen und habe das Bittgebet gesprochen']
      ]
    }
  };

  function element(tag, className = '', content = '') {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = content;
    return node;
  }

  function button(label, action, className = 'l05-primary') {
    const node = element('button', className, label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  function open({lang = 'ar', onClose, onComplete} = {}) {
    if (document.querySelector('.bathroom-lesson[open]')) return;
    if (!Object.hasOwn(locales, lang)) lang = 'ar';
    const t = locales[lang];
    const dialog = element('dialog', 'l05-dialog l04-dialog h11-dialog bathroom-lesson');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label', t.title);
    let step = 0;

    function advance() {
      step += 1;
      if (step === t.cards.length) {
        window.HUDHUDProgress?.mark(stage);
        onComplete?.();
      }
      render();
    }

    function render() {
      const shell = element('div', 'l05-shell');
      const header = element('header');
      const progress = element('progress', 'l04-progress');
      progress.max = t.cards.length;
      progress.value = step;
      progress.setAttribute('aria-label', t.title);
      header.append(button(t.back, () => dialog.close(), 'l05-back'), element('strong', '', t.title), progress);

      const main = element('main');
      const art = element('div', 'bathroom-clean-art');
      const img = element('img');
      img.alt = '';
      img.src = step === t.cards.length ? 'assets/world/bathroom-h4-perspective.webp?v=0.38.23' : 'assets/h14/' + photos[step] + '.webp';
      art.append(img);
      let leaf;
      if(step===2){
        img.src='assets/details/inside.webp';
        leaf=element('div','hh-bath-leaf');art.append(leaf);
        if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
          leaf.animate?.([{transform:'perspective(750px) rotateY(0)'},{transform:'perspective(750px) rotateY(72deg)'}],{duration:570,easing:'ease-out'});
      }

      const panel = element('section', 'l05-panel');
      const card = t.cards[step];
      const heading = element('h1', '', card ? card[0] : t.done);
      heading.tabIndex = -1;
      panel.append(heading);
      if (card) {
        if (words[step]) {
          const dua = element('p', 'h11-words', words[step]);
          dua.lang = 'ar';
          dua.dir = 'rtl';
          panel.append(dua);
          if (t.meanings?.[step]) panel.append(element('p', 'prayer-meaning', t.meanings[step]));
        }
        panel.append(element('p', 'l05-text', card[1]));
        if (sources[step]) {
          const [name, path] = sources[step];
          const link = element('a', 'l04-verse', lang === 'ar' ? name : path.startsWith('http') ? name : path.replace(':', ' '));
          link.href = path.startsWith('http') ? path : 'https://sunnah.com/' + path;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          panel.append(link);
        }
        const actions = element('div', 'l05-actions h11-reading-actions');
        const motion = ({0:['door',55,40],2:['privacy',44,49],4:['flush',56,24],5:['soap',46,57]})[step];
        const continueLabel = {ar:'أكمل',en:'Continue',de:'Weiter'}[lang];
        const next = button(step === t.cards.length - 1 ? card[2] + ' · ' + t.finish : motion ? continueLabel : card[2], advance);
        if (motion) {
          const [name,x,y] = motion;
          const frame = new Image();
          if(step>2)frame.src = `assets/h14/${name}-motion-done.webp`;
          next.disabled = true;
          const hotspot = button('', () => {
            hotspot.hidden = hotspot.disabled = true;
            const enable=()=>{next.disabled=false;if(dialog.open)next.focus({preventScroll:true})};
            if(name==='door'){
              actions.querySelector?.('.l05-back')?.remove();
              const fist=element('img','hh-fist');fist.src='assets/details/knock.webp';fist.alt='';
              art.append(fist);
              setTimeout(()=>{if(dialog.open)window.HUDHUDSfx?.play('knock')},310);
              setTimeout(()=>{
                fist.remove();
                if(!dialog.open)return;
                panel.append(element('p','l05-text',{ar:'انتظرتُ حتى تأكّدتُ أن الحمّام فارغ.',en:'I waited until I knew the bathroom was empty.',de:'Ich habe gewartet, bis das Bad frei war.'}[lang]));
                enable();
              },850);
            }else if(name==='privacy'){
              leaf.getAnimations?.().forEach(a=>a.finish());leaf.classList.add('closing');
              setTimeout(()=>{if(dialog.open)window.HUDHUDSfx?.play('shut');enable()},720)
            }else{img.src=frame.src;enable()}
          },'bathroom-clean-target');
          hotspot.dataset.sfx = {door:'knock',privacy:'turn',flush:'flush',soap:'water'}[name];
          hotspot.setAttribute('aria-label',card[2]);
          hotspot.style.left = x + '%';
          hotspot.style.top = y + '%';
          art.append(hotspot);
          panel.append(element('p','l05-text',{ar:'المس العلامة داخل الصورة.',en:'Tap the marker in the picture.',de:'Tippe auf die Markierung im Bild.'}[lang]));
        }
        actions.append(next);
        if (card[3]) {
          const feedback = element('p', 'l05-text');
          feedback.setAttribute('role', 'status');
          panel.append(feedback);
          actions.append(button(card[3], () => { feedback.textContent = t.retry; }, 'l05-back'));
        }
        panel.append(actions);
      } else {
        panel.append(button(t.back, () => dialog.close()));
      }
      main.append(art, panel);
      shell.append(header, main);
      dialog.replaceChildren(shell);
      if (dialog.open) {
        main.scrollTop = 0;
        heading.focus({preventScroll:true});
      }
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
  window.HUDHUDBathroom = {stage, open};
})();
