(() => {
  'use strict';

  let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
    ar: {
      title:'ما الذي يفسد صيامي؟', back:'إلى مسار رمضان', next:(isGirl?"أكملي":"أكمل"), finish:'أنهي المرحلة',
      breaks:'يُفسد الصيام', stays:'الصيام صحيح', verse:'البقرة ١٨٧', hadith:'صحيح البخاري ١٩٣٣', vomiting:'أبو داود ٢٣٨٠',
      lowered:'أضع الكأس جانبًا', after:'أُظهر الغروب', retry:(isGirl?"انظري إلى الموقف وجرّبي مرة أخرى.":"انظر إلى الموقف وجرّب مرة أخرى."),
      recap:'أتذكّر القاعدة', summary:'الأكل والشرب عمدًا في نهار الصيام يُفسدانه. وإذا نسيتُ، أتوقّف عندما أتذكّر وأُكمل صومي.',
      scenes:[
        ['لقمة في النهار','يعرف أنه صائم، وأكل الخبز عمدًا.','الأكل عمدًا في نهار الصيام يُفسده.'],
        ['رشفة في النهار','تتذكّر أنها صائمة، وشربت الماء عمدًا.','الشرب عمدًا في نهار الصيام يُفسده.'],
        ['نسيتُ أنني صائم',(isGirl?"شرب ناسيًا، ثم تذكّر. اسحبي الكأس إلى مكانه أو المسيه.":"شرب ناسيًا، ثم تذكّر. اسحب الكأس إلى مكانه أو المسه."),'عندما يتذكّر يتوقّف عن الشرب ويُكمل صيامه.'],
        ['تقيّأ دون قصد','تقيّأ فجأة، دون أن يحاول ذلك.','القيء الذي يغلب الصائم لا يُفسد صومه. تعمُّد القيء يُفسده.'],
        ['حين تغرب الشمس',(isGirl?"راقبي السماء. المسي الصورة لتُظهري الغروب.":"راقب السماء. المس الصورة لتُظهر الغروب."),'بعد غروب الشمس يحين الإفطار.'],
      ],
      remembered:'وضع الكأس عندما تذكّر. هل صيامه صحيح؟',
      sunset:['حان وقت الإفطار','غربت الشمس. هل الشرب الآن يُفسد صيام اليوم؟'],
    },
    en: {
      title:'What breaks my fast?', back:'Back to Ramadan', next:'Continue', finish:'Finish lesson',
      breaks:'It breaks the fast', stays:'The fast is valid', verse:'Al-Baqarah 187', hadith:'Sahih al-Bukhari 1933', vomiting:'Abu Dawud 2380',
      lowered:'Put the glass down', after:'Show sunset', retry:'Look at what happened and try again.',
      recap:'Remember the rule', summary:'Eating or drinking on purpose during the fasting day breaks the fast. If I forget, I stop when I remember and continue.',
      scenes:[
        ['A bite during the day','He knows he is fasting and eats the bread on purpose.','Eating on purpose during the fasting day breaks the fast.'],
        ['A sip during the day','She remembers she is fasting and drinks on purpose.','Drinking on purpose during the fasting day breaks the fast.'],
        ['I forgot I was fasting','He forgets he is fasting and takes a sip. Drag the glass to its place or tap it.','As soon as he remembers, he stops drinking and continues his fast.'],
        ['Being sick by accident','He suddenly throws up without trying to.','Throwing up involuntarily does not break the fast. Deliberately making yourself throw up does.'],
        ['When the sun sets','Watch the sky. Tap the picture to show sunset.','After sunset, it is time for iftar.'],
      ],
      remembered:'He put the glass down as soon as he remembered. Is his fast valid?',
      sunset:['Time for iftar','The sun has set. Does drinking now break today’s fast?'],
    },
    de: {
      title:'Was bricht mein Fasten?', back:'Zurück zu Ramadan', next:'Weiter', finish:'Lektion abschließen',
      breaks:'Das Fasten ist gebrochen', stays:'Das Fasten bleibt gültig', verse:'Al-Baqara 187', hadith:'Sahih al-Buchari 1933', vomiting:'Abu Dawud 2380',
      lowered:'Glas abstellen', after:'Sonnenuntergang zeigen', retry:'Schau dir die Szene an und versuche es erneut.',
      recap:'Das merke ich mir', summary:'Absichtliches Essen oder Trinken am Fastentag bricht das Fasten. Wenn ich es vergesse, höre ich auf, sobald ich mich erinnere, und faste weiter.',
      scenes:[
        ['Ein Bissen am Tag','Er weiß, dass er fastet, und isst absichtlich Brot.','Wer am Fastentag absichtlich isst, bricht das Fasten.'],
        ['Ein Schluck am Tag','Sie denkt ans Fasten und trinkt absichtlich Wasser.','Wer am Fastentag absichtlich trinkt, bricht das Fasten.'],
        ['Ich habe das Fasten vergessen','Er trinkt aus Vergesslichkeit. Ziehe das Glas an seinen Platz oder tippe es an.','Sobald er sich erinnert, hört er auf zu trinken und fastet weiter.'],
        ['Unfreiwilliges Erbrechen','Er muss sich plötzlich übergeben. Er hat es nicht herbeigeführt.','Unfreiwilliges Erbrechen bricht das Fasten nicht. Absichtlich herbeigeführtes Erbrechen bricht es.'],
        ['Wenn die Sonne untergeht','Schau zum Himmel. Tippe auf das Bild, um den Sonnenuntergang zu sehen.','Nach Sonnenuntergang ist Zeit für Iftar.'],
      ],
      remembered:'Er stellt das Glas ab, als er sich erinnert. Ist sein Fasten gültig?',
      sunset:['Zeit für Iftar','Die Sonne ist untergegangen. Bricht Trinken jetzt das heutige Fasten?'],
    }
  };
});


  const pictures = ['fasting-bite','fasting-water','fasting-forget','fasting-sick','before-iftar'];
  const sources = ['https://quran.com/2/187','https://sunnah.com/bukhari:1933','https://sunnah.com/abudawud:2380'];
  const sound = name => window.HUDHUDSfx?.play(name);
  function node(tag, label='', className='') {
    return Object.assign(document.createElement(tag), {textContent:label,className});
  }
  function button(label, action, className='m36-slot') {
    const control = node('button',label,className);
    control.type='button';
    control.onclick=action;
    return control;
  }
  function picture(name) {
    const image = node('img','','ramadan-fast-art');
    image.src='assets/ramadan/'+name+'.webp'+window.HHAssetQuery;
    image.alt='';
    image.width=768;
    image.height=512;
    return image;
  }

  window.HUDHUDRamadanBreaks = {open(lang,onClose) {
    if (document.querySelector('.ramadan-breaks[open]')) return;
    if (!Object.hasOwn(copy,lang)) lang='ar';
    const t = copy[lang];
    const dialog = node('dialog','','m09-hall-dialog ramadan-fast ramadan-breaks');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    const header = node('header','','m09-hall-head');
    header.append(button(t.back,()=>dialog.close(),''),node('h2',t.title));
    const main = node('main','','ramadan-main');
    dialog.append(header,main);
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});

    function render(index,...content) {
      const meter = node('progress');
      meter.max=t.scenes.length+1;
      meter.value=index+1;
      meter.setAttribute('aria-label',t.title);
      main.replaceChildren(meter,...content);
    }

    function play(index) {HHPlace.put('m39',index);
      const [name,question,explanation] = t.scenes[index];
      const heading = node('h3',name);
      const prompt = node('p',question);
      const feedback = node('p');
      feedback.setAttribute('role','status');
      const actions = node('div','','ramadan-fast-actions');HUDHUDQuiz.mix(actions,'button');
      const image = picture(pictures[index]);
      const next = button(t.next,()=>index+1<t.scenes.length?play(index+1):recap(),'m36-primary');
      next.disabled=true;

      function answer(valid) {
        if (!valid) {
          feedback.textContent=HUDHUDQuiz.hint(feedback,'intent',t.retry,lang,0);
          prompt.hidden=true;
          sound('retry');
          return;
        }
        feedback.textContent=explanation;
        prompt.hidden=true;
        for (const control of actions.children) control.disabled=true;
        next.disabled=false;
        sound('correct');
        next.focus({preventScroll:true});
      }
      function showChoices() {
        const breaks = button(t.breaks,()=>answer(index<2));
        const stays = button(t.stays,()=>answer(index>=2));
        actions.replaceChildren(...(index%2?[stays,breaks]:[breaks,stays]));
      }

      let scene = image;
      if (index===2) {
        scene=window.HUDHUDRamadanMotion({
          background:pictures[index],prop:'motion-glass',label:t.lowered,
          from:[39,56],to:[71,73],width:18,
          onDone:()=>{
            prompt.textContent=t.remembered;
            sound('place');
            showChoices();
            actions.firstElementChild.focus({preventScroll:true});
          }
        });
      } else if (index===4) {
        const reveal = button(t.after,()=>{
          image.src='assets/ramadan/fasting-sunset.webp';
          heading.textContent=t.sunset[0];
          prompt.textContent=t.sunset[1];
          if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
            image.animate?.([{opacity:.55},{opacity:1}],{duration:280});
          }
          reveal.replaceWith(image);
          sound('turn');
          showChoices();
          actions.firstElementChild.focus({preventScroll:true});
        },'ramadan-breaks-reveal');
        reveal.append(image);
        scene=reveal;
      } else {
        showChoices();
      }
      render(index,heading,scene,prompt,actions,feedback,next);
      if (dialog.open) {
        heading.tabIndex=-1;
        heading.focus({preventScroll:true});
      }
    }

    function recap() {
      const finish = button(t.finish,()=>{
        sound('reward');
        window.HUDHUDProgress?.mark('m39');
        dialog.close();
      },'m36-primary');
      render(t.scenes.length,node('h3',t.recap),node('p',t.summary),finish);
      finish.focus({preventScroll:true});
    }

    const cp=HHPlace.get('m39',t.scenes.length-1);
    if(cp?.at)HHPlace.restart(dialog,lang,()=>play(0));
    play(cp?.at||0);
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
