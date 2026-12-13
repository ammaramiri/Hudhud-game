(() => {
  'use strict';

  const copy = {
    ar:{
      title:'أستعدّ لرحلة الحج',back:'إلى مسار الحج',next:'أكمل',finish:'أنهي المرحلة',
      journey:'رحلة إلى مكة',opening:'الحج عبادة لله. يجب مرة في العمر على المسلم البالغ العاقل المستطيع. نستعدّ للسفر إلى مكة المكرّمة.',
      destination:'أحدّد الوجهة',map:'اسحب العلامة إلى الكعبة، أو المسها.',pin:'أنقل العلامة إلى مكة',arrived:'الكعبة في المسجد الحرام بمكة المكرّمة.',
      bag:'أجهّز الحقيبة',choose:'اختر غرضاً لتضعه في الحقيبة.',pack:'اسحب الغرض إلى الحقيبة أو المسه.',packed:'جهّزتُ الماء وأدوات النظافة والملابس.',
      items:['الماء','حقيبة النظافة','الملابس'],
      miqat:'ماذا يعني الميقات؟',miqatQuestion:'نقترب من الميقات. لماذا هو مهم؟',
      miqatChoices:['لأنه مكان لشراء الأغراض','لأن الحاج القادم من خارجه يُحرم منه أو عند محاذاته'],
      miqatCorrect:'الميقات حدّ على الطريق. يبدأ الحاج القادم من خارجه الإحرام عنده أو عند محاذاته.',
      ihram:'ماذا يعني الإحرام؟',ihramQuestion:'هل يبدأ الإحرام بمجرد تبديل الملابس؟',
      ihramChoices:['لا، يبدأ بنية الدخول في النسك','نعم، يكفي تبديل الملابس'],
      ihramCorrect:'الإحرام يبدأ بالنية. للرجال إزار ورداء، وتلبس المرأة لباساً ساتراً.',
      retry:'فكّر في معنى الكلمة وحاول مرة أخرى.',
      talbiyah:'أتعلّم التلبية',show:'أظهر التلبية',meaning:'معناها أنني أجيب نداء الله، وأعبده وحده.',
      recap:'أنا مستعدّ للرحلة',summary:'أعرف وجهة الحج، وجهّزت حقيبتي، وتعرّفت إلى الميقات والإحرام والتلبية.',
      sources:['آل عمران ٩٧','المواقيت · البخاري ١٥٢٤','التلبية · البخاري ١٥٤٩']
    },
    en:{
      title:'Get ready for Hajj',back:'Back to Hajj',next:'Continue',finish:'Finish lesson',
      journey:'A journey to Makkah',opening:'Hajj is worship for Allah. It is required once in a lifetime for adult Muslims of sound mind who are able to go. Let’s get ready for Makkah.',
      destination:'Find the destination',map:'Drag the marker to the Kaaba, or tap it.',pin:'Move the marker to Makkah',arrived:'The Kaaba is in Al-Masjid al-Haram in Makkah.',
      bag:'Pack the suitcase',choose:'Choose an item to pack.',pack:'Drag the item to the suitcase or tap it.',packed:'The water, wash bag and clothes are packed.',
      items:['Water','Wash bag','Clothes'],
      miqat:'What is the miqat?',miqatQuestion:'We are nearing the miqat. Why is it important?',
      miqatChoices:['It is a place to buy things','Pilgrims coming from beyond it enter ihram there or when they reach its line'],
      miqatCorrect:'The miqat is a boundary on the route. Pilgrims coming from beyond it enter ihram there or when they reach its line.',
      ihram:'What is ihram?',ihramQuestion:'Does simply changing clothes start ihram?',
      ihramChoices:['No. It starts with the intention to begin the rites','Yes. Changing clothes is enough'],
      ihramCorrect:'Ihram starts with intention. Men wear two wraps and women wear covering clothing.',
      retry:'Think about the meaning and try again.',
      talbiyah:'Learn the Talbiyah',show:'Show the Talbiyah',meaning:'It means I answer Allah’s call and worship Him alone.',
      recap:'Ready for the journey',summary:'I know where Hajj takes place, packed my suitcase, and learned about the miqat, ihram and Talbiyah.',
      sources:['Ali ‘Imran 97','Miqat · Al-Bukhari 1524','Talbiyah · Al-Bukhari 1549']
    },
    de:{
      title:'Die Hadsch vorbereiten',back:'Zurück zur Hadsch',next:'Weiter',finish:'Lektion abschließen',
      journey:'Eine Reise nach Mekka',opening:'Die Hadsch ist ein Gottesdienst für Allah. Für erwachsene, zurechnungsfähige Muslime ist sie einmal im Leben Pflicht, wenn sie dazu in der Lage sind.',
      destination:'Finde das Reiseziel',map:'Ziehe die Markierung zur Kaaba oder tippe sie an.',pin:'Die Markierung nach Mekka bewegen',arrived:'Die Kaaba steht in der Heiligen Moschee in Mekka.',
      bag:'Packe den Koffer',choose:'Wähle etwas zum Einpacken.',pack:'Ziehe den Gegenstand zum Koffer oder tippe ihn an.',packed:'Wasser, Kulturbeutel und Kleidung sind eingepackt.',
      items:['Wasser','Kulturbeutel','Kleidung'],
      miqat:'Was ist der Miqat?',miqatQuestion:'Wir nähern uns dem Miqat. Wofür ist er wichtig?',
      miqatChoices:['Dort kauft man ein','Für Anreisende beginnt hier oder auf gleicher Höhe der Ihram'],
      miqatCorrect:'Der Miqat ist eine Grenze auf dem Weg. Für Anreisende beginnt hier oder auf gleicher Höhe der Ihram.',
      ihram:'Was bedeutet Ihram?',ihramQuestion:'Beginnt der Ihram schon durch das Umziehen?',
      ihramChoices:['Nein. Er beginnt mit der Absicht, die Riten zu beginnen','Ja. Umziehen reicht'],
      ihramCorrect:'Der Ihram beginnt mit der Absicht. Männer tragen zwei Tücher, Frauen bedeckende Kleidung.',
      retry:'Überlege, was das Wort bedeutet, und versuche es noch einmal.',
      talbiyah:'Lerne die Talbiya',show:'Talbiya anzeigen',meaning:'Ich folge Allahs Ruf und bete Ihn allein an.',
      recap:'Bereit für die Reise',summary:'Ich kenne das Ziel der Hadsch, habe den Koffer gepackt und etwas über Miqat, Ihram und Talbiya gelernt.',
      sources:['Ali ‘Imran 97','Miqat · Al-Buchari 1524','Talbiya · Al-Buchari 1549']
    }
  };

  const references=['https://quran.com/3/97','https://sunnah.com/bukhari:1524','https://sunnah.com/bukhari:1549'];
  const suitcaseRim='polygon(48% 65%, 55% 67%, 83% 68%, 86% 65%, 86% 83%, 48% 83%)';
  const luggage=[
    {prop:'hajj-water',to:[59,59],width:12},
    {prop:'hajj-washbag',to:[71,60],width:15},
    {prop:'hajj-clothes',to:[82,60],width:15}
  ];
  const element=(tag,text='',className='')=>Object.assign(document.createElement(tag),{textContent:text,className});
  const sound=cue=>window.HUDHUDSfx?.play(cue);
  function button(text,action,className) {
    const control=element('button',text,className);
    control.type='button';
    control.onclick=action;
    return control;
  }
  function picture(asset,className='ramadan-fast-art') {
    const art=element('img','',className);
    art.src='assets/ramadan/'+asset+'.webp';
    art.alt='';
    return art;
  }

  window.HUDHUDHajjPreparation={open(lang,onClose) {
    if (document.querySelector('.hajj-preparation[open]')) return;
    if (!Object.hasOwn(copy,lang)) lang='ar';
    const t=copy[lang];
    const dialog=element('dialog','','m09-hall-dialog ramadan-fast ramadan-breaks hajj-preparation');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    const header=element('header','','m09-hall-head');
    header.append(button(t.back,()=>dialog.close(),''),element('h2',t.title));
    const main=element('main','','ramadan-main');
    dialog.append(header,main);
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});

    function render(index,title,...contents) {
      const meter=element('progress');
      meter.max=7;
      meter.value=index+1;
      meter.setAttribute('aria-label',t.title);
      const heading=element('h3',title);
      heading.tabIndex=-1;
      main.replaceChildren(meter,heading,...contents);
      if (dialog.open) heading.focus({preventScroll:true});
    }
    function unlock(control,cue) {
      sound(cue);
      control.disabled=false;
      control.focus({preventScroll:true});
    }
    function intro() {
      render(0,t.journey,picture('hajj-airport'),element('p',t.opening),button(t.next,map,'m36-primary'));
    }
    function map() {
      const status=element('p',t.map);
      status.setAttribute('role','status');
      const next=button(t.next,pack,'m36-primary');
      next.disabled=true;
      const scene=window.HUDHUDRamadanMotion({
        background:'hajj-map',prop:'hajj-pin',label:t.pin,from:[26,77],to:[76,43],width:12,result:'hajj-destination',
        onDone:()=>{
          status.textContent=t.arrived;
          unlock(next,'turn');
        }
      });
      render(1,t.destination,scene,status,next);
    }
    function pack() {
      const packed=new Set();
      const status=element('p',t.choose);
      status.setAttribute('role','status');
      const choices=element('div','','ramadan-fast-actions hajj-pack-choices');
      const next=button(t.next,miqat,'m36-primary');
      next.disabled=true;

      function addPacked(scene) {
        for (const index of packed) {
          const {prop,to,width}=luggage[index];
          const item=picture(prop,'hajj-packed-item');
          item.style.left=to[0]+'%';
          item.style.top=to[1]+'%';
          item.style.width=width+'%';
          scene.append(item);
        }
      }
      function bagPicture() {
        const scene=element('div','','ramadan-motion-scene');
        scene.append(picture('hajj-suitcase','ramadan-motion-background'));
        addPacked(scene);
        const rim=picture('hajj-suitcase','ramadan-motion-background ramadan-motion-foreground');
        rim.style.clipPath=suitcaseRim;
        scene.append(rim);
        return scene;
      }
      let scene=bagPicture();
      function select(index) {
        status.textContent=t.pack;
        choices.hidden=true;
        const chosen=window.HUDHUDRamadanMotion({
          ...luggage[index],background:'hajj-suitcase',label:t.items[index],from:[27,67],foreground:suitcaseRim,
          onDone:()=>{
            packed.add(index);
            choices.children[index].disabled=true;
            choices.children[index].textContent=t.items[index]+' ✓';
            const view=bagPicture();
            chosen.replaceWith(view);
            scene=view;
            if (packed.size===luggage.length) {
              status.textContent=t.packed;
              unlock(next,'place');
            } else {
              status.textContent=t.choose;
              choices.hidden=false;
              choices.querySelector('button:not(:disabled)').focus({preventScroll:true});
              sound('place');
            }
          }
        });
        addPacked(chosen);
        scene.replaceWith(chosen);
        scene=chosen;
        chosen.querySelector('button').focus({preventScroll:true});
      }
      for (const [index,label] of t.items.entries()) {
        choices.append(button(label,()=>select(index),'m36-slot'));
      }
      render(2,t.bag,scene,status,choices,next);
    }
    function question(index,title,art,prompt,labels,correct,feedback,advance) {
      const status=element('p',prompt);
      status.setAttribute('role','status');
      const choices=element('div','','ramadan-fast-actions');
      const next=button(t.next,advance,'m36-primary');
      next.disabled=true;
      for (const [position,label] of labels.entries()) {
        choices.append(button(label,()=>{
          if(position!==correct) {
            status.textContent=t.retry;
            sound('retry');
            return;
          }
          status.textContent=feedback;
          choices.replaceChildren();
          unlock(next,'correct');
        },'m36-slot'));
      }
      render(index,title,picture(art),status,choices,next);
    }
    function miqat() {
      question(3,t.miqat,'hajj-miqat',t.miqatQuestion,t.miqatChoices,1,t.miqatCorrect,ihram);
    }
    function ihram() {
      question(4,t.ihram,'hajj-ihram',t.ihramQuestion,t.ihramChoices,0,t.ihramCorrect,talbiyah);
    }
    function talbiyah() {
      const next=button(t.next,recap,'m36-primary');
      next.disabled=true;
      const show=button(t.show,()=>{
        const words=element('p','لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ. إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ.','hajj-talbiyah');
        words.lang='ar';
        words.dir='rtl';
        words.setAttribute('role','status');
        show.replaceWith(words,element('p',t.meaning));
        unlock(next,'page');
      },'m36-slot');
      render(5,t.talbiyah,picture('hajj-talbiyah'),show,next);
    }
    function recap() {
      const sources=element('div','','ramadan-breaks-sources');
      for (const [index,label] of t.sources.entries()) {
        const link=element('a',label);
        Object.assign(link,{href:references[index],target:'_blank',rel:'noopener'});
        sources.append(link);
      }
      const finish=button(t.finish,()=>{
        sound('reward');
        window.HUDHUDProgress?.mark('m44');
        dialog.close();
      },'m36-primary');
      render(6,t.recap,picture('hajj-ready'),element('p',t.summary),sources,finish);
    }

    intro();
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
