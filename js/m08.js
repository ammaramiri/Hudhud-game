(() => {
  'use strict';
  const art = ['courtyard','soil','touch','face','hands-a','hands-b'];
  const spots = [[48,76],[53,69],[30,43],[51,39],[59,34],[43,34]];
  let words;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
words={
    ar:{
      title:'أتيمّم', back:'إلى موضع الوضوء', next:(isGirl?"أكملي":"أكمل"), finish:'أنهي المرحلة',
      headings:['حان وقت الصلاة','أنوي التيمم','ألمس التراب الطاهر','أمسح وجهي','أمسح إحدى يديّ','أمسح يدي الأخرى'],
      steps:[(isGirl?"في موقف آخر بحثت عن الماء فلم أجده. المسي الأرض الطاهرة لتبدئي التدريب.":"في موقف آخر بحثت عن الماء فلم أجده. المس الأرض الطاهرة لتبدأ التدريب."),(isGirl?"أنوي التيمم في قلبي استعداداً للصلاة. المسي التراب الطاهر عندما تكونين جاهزةً.":"أنوي التيمم في قلبي استعداداً للصلاة. المس التراب الطاهر عندما تكون جاهزاً."),(isGirl?"أضع كفّيّ على التراب الطاهر مرة واحدة. المسي موضع الكفّين.":"أضع كفّيّ على التراب الطاهر مرة واحدة. المس موضع الكفّين."),(isGirl?"أمسح وجهي بكفّيّ. اسحبي العلامة إلى أسفل فوق الوجه.":"أمسح وجهي بكفّيّ. اسحب العلامة إلى أسفل فوق الوجه."),(isGirl?"أمسح ظاهر إحدى يديّ بالكفّ الأخرى. اسحبي العلامة باتجاه الرسغ.":"أمسح ظاهر إحدى يديّ بالكفّ الأخرى. اسحب العلامة باتجاه الرسغ."),(isGirl?"أمسح ظاهر اليد الأخرى. اسحبي العلامة باتجاه الرسغ.":"أمسح ظاهر اليد الأخرى. اسحب العلامة باتجاه الرسغ.")],
      labels:['الأرض الطاهرة','التراب الطاهر','موضع الكفّين','مسح الوجه','مسح اليد الأولى','مسح اليد الأخرى'],
      done:'أتممت التدريب', recap:'أتيمّم بالصعيد الطاهر إذا لم أجد ماءً أو تعذّر عليّ استعماله. أنوي، ثم ألمس التراب بكفّيّ مرة واحدة، وأمسح وجهي وكفّيّ.',
      verse:'المائدة ٦', hadith:'صحيح البخاري ٣٣٨', confirmed:'تمّت الخطوة.'
    },
    en:{
      title:'Learn tayammum', back:'Back to the wudu area', next:'Continue', finish:'Finish',
      headings:['It is time to pray','Intend tayammum','Touch clean earth','Wipe my face','Wipe one hand','Wipe the other hand'],
      steps:['I looked for water and could not find any. Tap the clean ground to begin.','I intend tayammum in my heart to prepare for prayer. Tap the clean earth when ready.','I touch the clean earth once with both palms. Tap where the palms touch.','I wipe my face with both palms. Swipe the marker down over the face.','I wipe the back of one hand with the other palm. Swipe the marker toward the wrist.','I wipe the back of the other hand. Swipe the marker toward the wrist.'],
      labels:['Clean ground','Clean earth','Where the palms touch','Wipe face','Wipe first hand','Wipe other hand'],
      done:'Practice complete',recap:'I can use clean earth for tayammum if I cannot find or use water. I make the intention, touch the earth once with both palms, and wipe my face and hands.',
      verse:'Al-Ma’idah 5:6',hadith:'Sahih al-Bukhari 338',confirmed:'Step complete.'
    },
    de:{
      title:'Tayammum lernen',back:'Zum Waschbereich',next:'Weiter',finish:'Abschließen',
      headings:['Es ist Zeit zu beten','Tayammum beabsichtigen','Saubere Erde berühren','Mein Gesicht bestreichen','Eine Hand bestreichen','Die andere Hand bestreichen'],
      steps:['Ich habe nach Wasser gesucht und keines gefunden. Tippe auf den sauberen Boden.','Im Herzen fasse ich die Absicht zum Tayammum für das Gebet. Tippe auf die saubere Erde, wenn du bereit bist.','Ich berühre saubere Erde einmal mit beiden Handflächen. Tippe auf die Stelle, an der die Hände den Boden berühren.','Ich streiche mit beiden Handflächen über mein Gesicht. Ziehe die Markierung über das Gesicht nach unten.','Ich streiche mit einer Handfläche über den Rücken der anderen Hand. Ziehe die Markierung zum Handgelenk.','Ich streiche über den Rücken der anderen Hand. Ziehe die Markierung zum Handgelenk.'],
      labels:['Sauberer Boden','Saubere Erde','Stelle unter den Handflächen','Gesicht bestreichen','Erste Hand bestreichen','Andere Hand bestreichen'],
      done:'Übung abgeschlossen',recap:'Wenn ich kein Wasser finde oder verwenden kann, mache ich Tayammum mit sauberer Erde. Ich fasse die Absicht, berühre die Erde einmal mit beiden Handflächen und streiche über Gesicht und Hände.',
      verse:'Al-Ma’ida 5:6',hadith:'Sahih al-Bukhari 338',confirmed:'Schritt abgeschlossen.'
    }
  };
});


  function element(tag, classes = '', text = '') {
    const node = document.createElement(tag);
    node.className = classes;
    node.textContent = text;
    return node;
  }
  function button(label, action, classes = 'l05-primary') {
    const node = element('button',classes,label);
    node.type = 'button';
    node.addEventListener('click',action);
    return node;
  }
  function open({lang = 'ar', onClose} = {}) {
    if (document.querySelector('.m08-dialog[open]')) return;
    if (!Object.hasOwn(words,lang)) lang = 'ar';
    const t = words[lang];
    const dialog = element('dialog','l05-dialog l04-dialog h11-dialog m08-dialog');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label',t.title);
    let step = -1;
    const checkpoint=HHPlace.get('m08',art.length-1+1);
    if(checkpoint?.at){
      step=checkpoint.at-1;
      HHPlace.restart(dialog,dialog.lang,()=>{step=-1;render()});
    }
    function render() {
      HHPlace.put('m08',step+1);
      const done = step === art.length;
      const shell = element('div','l05-shell');
      const header = element('header');
      const progress = element('progress','l04-progress');
      progress.max = art.length+1;
      progress.value = step+1;
      progress.setAttribute('aria-label',t.title);
      header.append(button(t.back,()=>dialog.close(),'l05-back'),element('strong','',t.title),progress);
      const main = element('main');
      const visual = element('div','l04-art h11-art');
      const scene = element('div','m06-scene');
      const image = element('img');
      image.alt = '';
      image.width = image.height = 512;
      const wipe = !done && step >= 3;
      const frame = name => 'assets/m08/' + name + '.webp';
      image.src = frame(done||step<0 ? art[0] : art[step] + (wipe ? '-start' : ''));
      scene.append(image);
      visual.append(scene);
      const panel = element('section','l05-panel');
      const heading = element('h1','',done ? t.done : t.headings[step]);
      heading.tabIndex = -1;
      panel.append(heading);
      if(step<0){
        const [q,water,dust,why]={
         ar:['الماء متاح وأستطيع استعماله، لكنني مستعجل. ماذا أفعل؟','أتوضأ بالماء','أتيمّم لأوفّر الوقت','العجلة وحدها ليست عذراً للتيمّم.'],
         en:['I have water and can use it, but I am in a hurry. What do I do?','Make wudu with water','Use tayammum to save time','Being in a hurry alone is not a reason for tayammum.'],
         de:['Ich habe Wasser und kann es benutzen, bin aber in Eile. Was tue ich?','Wudu mit Wasser machen','Tayammum, um Zeit zu sparen','Eile allein ist kein Grund für Tayammum.']
        }[lang];
        heading.textContent=q;
        const status=element('p','l05-text');status.setAttribute('role','status');
        const next=button(t.next,()=>{step++;render()});next.disabled=true;
        const correct=button(water,()=>{status.textContent=why;correct.disabled=wrong.disabled=true;next.disabled=false},'l05-back');
        const wrong=button(dust,()=>{status.textContent=why},'l05-back');
        panel.append(wrong,correct,status,next);HUDHUDQuiz.mix(panel,'button.l05-back');
      }else if (done) {
        const finish = button(t.finish,()=>{
          window.HUDHUDProgress?.mark('m08');
          dialog.close();
        });
        panel.append(element('p','l05-text',t.recap),finish);
      } else {
        const status = element('p','l05-text');
        status.setAttribute('role','status');
        const next = button(t.next,()=>{step++;render();});
        next.disabled = true;
        const complete = () => {
          if (spot.disabled) return;
          if (wipe) window.HUDHUDSfx?.play('sand');
          if (wipe) image.src = frame(art[step]);
          spot.disabled = true;
          spot.hidden = true;
          status.textContent = t.confirmed;
          next.disabled = false;
          next.focus({preventScroll:true});
        };
        const spot = button('', event => {
          complete();
        },'m06-hotspot');
        if (wipe) {
          spot.dataset.sfx = 'custom';
          const preload = new Image();
          preload.src = frame(art[step]);
          spot.classList.add('m08-wipe');
          let start;
          spot.addEventListener('pointerdown', event => {
            if (start || event.button !== 0 || spot.disabled) return;
            start = {id:event.pointerId,x:event.clientX,y:event.clientY};
            spot.setPointerCapture(event.pointerId);
          });
          spot.addEventListener('pointermove', event => {
            if (start?.id !== event.pointerId || spot.disabled) return;
            const dy = event.clientY - start.y;
            const dx = event.clientX - start.x;
            if (dy < 6) return;
            spot.style.translate = `${dx}px ${Math.min(dy,52)}px`;
            if (dy >= 24) complete();
          });
          spot.addEventListener('lostpointercapture', () => {
            start = undefined;
            spot.style.translate = '';
          });
        }
        const [x,y] = spots[step];
        spot.style.left = x + '%';
        spot.style.top = y + '%';
        spot.setAttribute('aria-label',t.labels[step]);
        scene.append(spot);
        panel.append(element('p','l05-text',t.steps[step]),status,next);
      }
      main.append(visual,panel);
      shell.append(header,main);
      dialog.replaceChildren(shell);
      if (dialog.open) heading.focus({preventScroll:true});
    }
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});
    document.body.append(dialog);
    render();
    dialog.showModal();
    dialog.querySelector('h1').focus({preventScroll:true});
  }
  window.HUDHUDM08 = {open};
})();
