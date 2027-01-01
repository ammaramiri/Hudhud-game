(() => {
  'use strict';

  let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
    ar: {
      title:'صباح عيد الأضحى',back:'إلى عيد الأضحى',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي المرحلة',
      motions:[
        ['أتهيّأ للعيد',(isGirl?"اسحبي ثوب العيد إلى الطاولة أو المسيه.":"اسحب ثوب العيد إلى الطاولة أو المسه."),'أجهّز ثوب العيد','جهّزت ثوباً نظيفاً لصباح العيد.'],
        ['أذهب إلى المصلّى',(isGirl?"حرّكي علامة الطريق إلى باب المصلّى أو المسيها.":"حرّك علامة الطريق إلى باب المصلّى أو المسها."),'أذهب إلى مصلّى العيد','وصلت مع أسرتي إلى مصلّى العيد.'],
        ['أستعدّ للصلاة',(isGirl?"اسحبي الحصير إلى الصف أو المسيه.":"اسحب الحصير إلى الصف أو المسه."),'أضع الحصير في الصف','هيّأنا مكاناً للصلاة.'],
        ['أهنّئ أهلي وجيراني',(isGirl?"اسحبي بطاقة التهنئة إلى مكانها أو المسيها.":"اسحب بطاقة التهنئة إلى مكانها أو المسها."),'أقدّم بطاقة التهنئة','عيد مبارك! أهنّئ أهلي وجيراني.'],
      ],
      food:['صباح العيدين','متى كان النبي ﷺ يأكل يوم الأضحى؟',['قبل صلاة العيد','بعد صلاة العيد'],1,'كان يؤخّر الأكل حتى يصلّي، وفي عيد الفطر كان يأكل قبل الخروج.'],
      order:['الصلاة والخطبة','بماذا نبدأ في المصلّى؟',['صلاة العيد','خطبة العيد'],0,'نصلّي العيد أولاً، ثم يستمع الناس إلى الخطبة.'],
      retry:(isGirl?"جرّبي الإجابة الأخرى.":"جرّب الإجابة الأخرى."),
      takbir:'أتعرف إلى تكبير العيد',show:(isGirl?"أظهري التكبير":"أظهر التكبير"),meaning:'هذه إحدى صيغ التكبير. نكبّر الله ونحمده.',
      greeting:'عيد مبارك',
      recap:'أتذكّر صباح الأضحى',summary:'أتهيّأ للعيد، وأكبّر الله، وأصلّي العيد مع أسرتي، وأهنّئ من ألقاه.',
      sources:['الأكل في العيدين · الترمذي ٥٤٢','الصلاة والخطبة · البخاري ٩٥٦','صيغ التكبير · دار الإفتاء']
    },
    en: {
      title:'Eid al-Adha morning',back:'Back to Eid al-Adha',next:'Continue',finish:'Finish lesson',
      motions:[
        ['Get ready for Eid','Drag the Eid outfit to the table, or tap it.','Get the Eid outfit ready','My clean outfit is ready for Eid morning.'],
        ['Go to Eid prayer','Move the marker to the gate, or tap it.','Go to the Eid prayer ground','My family and I have arrived for Eid prayer.'],
        ['Get ready to pray','Move the mat into the row, or tap it.','Place the mat in the row','The prayer area is ready.'],
        ['Share an Eid greeting','Move the greeting card into place, or tap it.','Give the Eid card','Eid Mubarak! I greet my family and neighbours.'],
      ],
      food:['The two Eid mornings','When did the Prophet ﷺ eat on Eid al-Adha?',['Before Eid prayer','After Eid prayer'],1,'On Eid al-Adha he ate after prayer. On Eid al-Fitr he ate before going out.'],
      order:['Prayer and sermon','What comes first at the prayer ground?',['Eid prayer','Eid sermon'],0,'We pray first, then people listen to the sermon.'],
      retry:'Try the other answer.',
      takbir:'Discover the Eid takbir',show:'Show the takbir',meaning:'This is one form of the takbir. We say that Allah is greatest and praise Him.',
      greeting:'Eid Mubarak',
      recap:'Remember Eid al-Adha morning',summary:'I get ready, say the takbir, pray Eid prayer with my family, and greet the people I meet.',
      sources:['Eating on Eid · At-Tirmidhi 542','Prayer and sermon · Al-Bukhari 956','Forms of takbir · Dar al-Ifta']
    },
    de: {
      title:'Der Morgen von Eid al-Adha',back:'Zurück zu Eid al-Adha',next:'Weiter',finish:'Lektion abschließen',
      motions:[
        ['Mach dich für das Fest fertig','Ziehe das Festgewand auf den Tisch oder tippe es an.','Festkleidung bereitlegen','Meine saubere Festkleidung liegt bereit.'],
        ['Geh zum Festgebet','Ziehe den Wegpunkt zum Eingang oder tippe ihn an.','Zum Festgebet gehen','Meine Familie und ich sind am Gebetsplatz angekommen.'],
        ['Bereite den Gebetsplatz vor','Ziehe die Matte in die Reihe oder tippe sie an.','Die Matte in die Reihe legen','Der Platz zum Beten ist bereit.'],
        ['Gratuliere zum Fest','Ziehe die Grußkarte an ihren Platz oder tippe sie an.','Die Festkarte überreichen','Eid Mubarak! Ich grüße meine Familie und meine Nachbarn.'],
      ],
      food:['Die beiden Festmorgen','Wann aß der Prophet ﷺ an Eid al-Adha?',['Vor dem Festgebet','Nach dem Festgebet'],1,'An Eid al-Adha aß er nach dem Gebet, an Eid al-Fitr vor dem Aufbruch.'],
      order:['Gebet und Predigt','Was kommt am Gebetsplatz zuerst?',['Das Festgebet','Die Festpredigt'],0,'Zuerst beten wir. Danach hören die Menschen der Predigt zu.'],
      retry:'Versuche die andere Antwort.',
      takbir:'Lerne den Festtakbir kennen',show:'Takbir anzeigen',meaning:'Das ist eine Form des Takbir. Wir sagen, dass Allah größer ist, und loben Ihn.',
      greeting:'Eid Mubarak',
      recap:'Das merke ich mir',summary:'Ich mache mich fertig, spreche den Takbir, bete mit meiner Familie und grüße die Menschen zum Fest.',
      sources:['Essen an Eid · At-Tirmidhi 542','Gebet und Predigt · Al-Buchari 956','Formen des Takbir · Dar al-Ifta']
    }
  };
});


  const assets=[
    {background:'adha-morning-clothes',prop:'adha-morning-tunic',from:[24,72],to:[48,63],width:25,cue:'cloth'},
    {background:'adha-morning-path',prop:'adha-morning-pin',from:[26,77],to:[79,66],width:13,cue:'turn'},
    {background:'adha-morning-prayer',prop:'adha-morning-mat',from:[23,73],to:[55,67],width:20,cue:'place'},
    {background:'adha-morning-greeting',prop:'adha-morning-card',from:[29,77],to:[71,64],width:23,cue:'place'}
  ];
  const links=['https://sunnah.com/tirmidhi:542','https://sunnah.com/bukhari:956','https://www.dar-alifta.org/ar/fatwa/details/17245'];
  const element=(tag,text='',className='')=>Object.assign(document.createElement(tag),{textContent:text,className});
  const sound=cue=>window.HUDHUDSfx?.play(cue);
  function button(text,action,className) {
    const control=element('button',text,className);
    control.type='button';
    control.onclick=action;
    return control;
  }
  function photo(asset) {
    const image=element('img','','ramadan-fast-art');
    image.src='assets/ramadan/'+asset+'.webp';
    image.alt='';
    return image;
  }

  window.HUDHUDEidAdhaMorning={open(lang,onClose) {
    if (document.querySelector('.adha-morning[open]')) return;
    if (!Object.hasOwn(copy,lang)) lang='ar';
    const t=copy[lang];
    const dialog=element('dialog','','m09-hall-dialog ramadan-fast ramadan-breaks adha-morning');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    const header=element('header','','m09-hall-head');
    header.append(button(t.back,()=>dialog.close(),''),element('h2',t.title));
    const main=element('main','','ramadan-main');
    dialog.append(header,main);
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});

    function render(step,title,...nodes) {
      const meter=element('progress');
      meter.max=8;
      meter.value=step;
      meter.setAttribute('aria-label',t.title);
      const heading=element('h3',title);
      heading.tabIndex=-1;
      main.replaceChildren(meter,heading,...nodes);
      if (dialog.open) heading.focus({preventScroll:true});
    }
    function status(text) {
      const paragraph=element('p',text);
      paragraph.setAttribute('role','status');
      return paragraph;
    }
    function enable(next,cue) {
      next.disabled=false;
      sound(cue);
      next.focus({preventScroll:true});
    }
    function move(step,index,advance) {
      const [title,instruction,label,feedback]=t.motions[index];
      const result=status(instruction);
      const next=button(t.next,advance,'m36-primary');
      next.disabled=true;
      const config=assets[index];
      const scene=window.HUDHUDRamadanMotion({...config,label,onDone:()=>{
        result.textContent=feedback;
        if(index===3) scene.append(element('span',t.greeting,'adha-greeting'));
        enable(next,config.cue);
      }});
      render(step,title,scene,result,next);
    }
    function quiz(step,art,data,advance) {
      const [title,question,options,right,feedback]=data;
      const result=status(question);
      const choices=element('div','','ramadan-fast-actions');HUDHUDQuiz.mix(choices,'button');
      const next=button(t.next,advance,'m36-primary');
      next.disabled=true;
      for (const [index,label] of options.entries()) {
        choices.append(button(label,()=>{
          if(index!==right) {
            result.textContent=question+' '+t.retry;
            sound('retry');
            return;
          }
          result.textContent=feedback;
          choices.remove();
          enable(next,'correct');
        },'m36-slot'));
      }
      render(step,title,photo(art),result,choices,next);
    }
    function takbir() {
      const next=button(t.next,()=>move(5,2,prayer),'m36-primary');
      next.disabled=true;
      const show=button(t.show,()=>{
        const words=status('اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ.');
        words.lang='ar';
        words.dir='rtl';
        words.className='adha-takbir hh-sacred';
        show.replaceWith(words,element('p',t.meaning));
        enable(next,'page');
      },'m36-slot');
      render(4,t.takbir,photo('adha-morning-path'),show,next);
    }
    function prayer() {
      quiz(6,'adha-morning-prayer',t.order,()=>move(7,3,recap));
    }
    function recap() {
      const finish=button(t.finish,()=>{
        sound('reward');
        window.HUDHUDProgress?.mark('m47');
        dialog.close();
      },'m36-primary');
      render(8,t.recap,photo('adha-morning-greeting'),element('p',t.summary),finish);
    }
    function breakfast() {
      quiz(2,'eid-morning-breakfast',t.food,()=>move(3,1,takbir));
    }

    move(1,0,breakfast);
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
