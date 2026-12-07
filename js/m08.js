(() => {
  'use strict';
  const art = ['courtyard','soil','touch','face','hands-a','hands-b'];
  const spots = [[48,76],[53,69],[30,43],[50,45],[57,54],[46,53]];
  const words = {
    ar:{
      title:'أتيمّم', back:'إلى موضع الوضوء', next:'أكمل', finish:'أنهي المرحلة',
      headings:['حان وقت الصلاة','أنوي التيمم','ألمس التراب الطاهر','أمسح وجهي','أمسح إحدى يديّ','أمسح يدي الأخرى'],
      steps:['بحثت عن الماء فلم أجده. المس الأرض الطاهرة لتبدأ التدريب.','أنوي التيمم في قلبي استعداداً للصلاة. المس التراب الطاهر عندما تكون جاهزاً.','أضع كفّيّ على التراب الطاهر مرة واحدة. المس موضع الكفّين.','أمسح وجهي بكفّيّ. المس موضع المسح في الصورة.','أمسح ظاهر إحدى يديّ بالكفّ الأخرى. المس اليد في الصورة.','أمسح ظاهر اليد الأخرى. المس اليد في الصورة.'],
      labels:['الأرض الطاهرة','التراب الطاهر','موضع الكفّين','مسح الوجه','مسح اليد الأولى','مسح اليد الأخرى'],
      done:'أتممت التدريب', recap:'أتيمّم بالصعيد الطاهر إذا لم أجد ماءً أو تعذّر عليّ استعماله. أنوي، ثم ألمس التراب بكفّيّ مرة واحدة، وأمسح وجهي وكفّيّ.',
      verse:'المائدة ٦', hadith:'صحيح البخاري ٣٣٨', confirmed:'تمّت الخطوة.'
    },
    en:{
      title:'Learn tayammum', back:'Back to the wudu area', next:'Continue', finish:'Finish',
      headings:['It is time to pray','Intend tayammum','Touch clean earth','Wipe my face','Wipe one hand','Wipe the other hand'],
      steps:['I looked for water and could not find any. Tap the clean ground to begin.','I intend tayammum in my heart to prepare for prayer. Tap the clean earth when ready.','I touch the clean earth once with both palms. Tap where the palms touch.','I wipe my face with both palms. Tap the wiping area in the picture.','I wipe the back of one hand with the other palm. Tap the hand in the picture.','I wipe the back of the other hand. Tap the hand in the picture.'],
      labels:['Clean ground','Clean earth','Where the palms touch','Wipe face','Wipe first hand','Wipe other hand'],
      done:'Practice complete',recap:'I can use clean earth for tayammum if I cannot find or use water. I make the intention, touch the earth once with both palms, and wipe my face and hands.',
      verse:'Al-Ma’idah 5:6',hadith:'Sahih al-Bukhari 338',confirmed:'Step complete.'
    },
    de:{
      title:'Tayammum lernen',back:'Zum Waschbereich',next:'Weiter',finish:'Abschließen',
      headings:['Es ist Zeit zu beten','Tayammum beabsichtigen','Saubere Erde berühren','Mein Gesicht bestreichen','Eine Hand bestreichen','Die andere Hand bestreichen'],
      steps:['Ich habe nach Wasser gesucht und keines gefunden. Tippe auf den sauberen Boden.','Im Herzen fasse ich die Absicht zum Tayammum für das Gebet. Tippe auf die saubere Erde, wenn du bereit bist.','Ich berühre saubere Erde einmal mit beiden Handflächen. Tippe auf die Stelle, an der die Hände den Boden berühren.','Ich streiche mit beiden Handflächen über mein Gesicht. Tippe auf die Stelle im Bild.','Ich streiche mit einer Handfläche über den Rücken der anderen Hand. Tippe auf die Hand im Bild.','Ich streiche über den Rücken der anderen Hand. Tippe auf die Hand im Bild.'],
      labels:['Sauberer Boden','Saubere Erde','Stelle unter den Handflächen','Gesicht bestreichen','Erste Hand bestreichen','Andere Hand bestreichen'],
      done:'Übung abgeschlossen',recap:'Wenn ich kein Wasser finde oder verwenden kann, mache ich Tayammum mit sauberer Erde. Ich fasse die Absicht, berühre die Erde einmal mit beiden Handflächen und streiche über Gesicht und Hände.',
      verse:'Al-Ma’ida 5:6',hadith:'Sahih al-Bukhari 338',confirmed:'Schritt abgeschlossen.'
    }
  };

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
  function reference(label, href) {
    const link = element('a','l04-ref',label);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }
  function open({lang = 'ar', onClose} = {}) {
    if (document.querySelector('.m08-dialog[open]')) return;
    if (!Object.hasOwn(words,lang)) lang = 'ar';
    const t = words[lang];
    const dialog = element('dialog','l05-dialog l04-dialog h11-dialog m08-dialog');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label',t.title);
    let step = 0;
    function render() {
      const done = step === art.length;
      const shell = element('div','l05-shell');
      const header = element('header');
      const progress = element('progress','l04-progress');
      progress.max = art.length;
      progress.value = step;
      progress.setAttribute('aria-label',t.title);
      header.append(button(t.back,()=>dialog.close(),'l05-back'),element('strong','',t.title),progress);
      const main = element('main');
      const visual = element('div','l04-art h11-art');
      const scene = element('div','m06-scene');
      const image = element('img');
      image.alt = '';
      image.width = image.height = 512;
      image.src = 'assets/m08/' + (done ? art[0] : art[step]) + '.webp';
      scene.append(image);
      visual.append(scene);
      const panel = element('section','l05-panel');
      const heading = element('h1','',done ? t.done : t.headings[step]);
      heading.tabIndex = -1;
      panel.append(heading);
      if (done) {
        const finish = button(t.finish,()=>{
          window.HUDHUDProgress?.mark('m08');
          dialog.close();
        });
        panel.append(element('p','l05-text',t.recap),reference(t.verse,'https://quran.com/5/6'),reference(t.hadith,'https://sunnah.com/bukhari:338'),finish);
      } else {
        const status = element('p','l05-text');
        status.setAttribute('role','status');
        const next = button(t.next,()=>{step++;render();});
        next.disabled = true;
        const spot = button('＋',()=>{
          spot.textContent = '✓';
          spot.disabled = true;
          status.textContent = t.confirmed;
          if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            spot.animate([{opacity:.55,scale:'.92'},{opacity:1,scale:'1'}],{duration:320,easing:'ease-out'});
          }
          next.disabled = false;
          next.focus({preventScroll:true});
        },'m06-hotspot');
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
