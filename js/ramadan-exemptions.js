(() => {
  'use strict';
  let content;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
content={
    ar: {
      title:'متى يُسمح بالفطر؟', back:'إلى مسار رمضان', next:(isGirl?"أكملي":"أكمل"), finish:'أنهي المرحلة',
      retry:(isGirl?"تأمّلي الموقف وحاولي مرة أخرى.":"تأمّل الموقف وحاول مرة أخرى."), reveal:'أكتشف الرحلة',
      trip:'الأسرة مسافرة منذ ما قبل الفجر في رمضان. هل يجوز للمسافر أن يفطر؟',
      day:'يوم قضاء', calendar:'تقويم القضاء', place:(isGirl?"ضعي بطاقة «يوم قضاء» في التقويم.":"ضع بطاقة «يوم قضاء» في التقويم."),
      placed:'أفطر مسافر بالغ يوماً من صومه الواجب، فيقضيه بعد رمضان عندما يستطيع.',
      recap:'أتذكّر الرخصة',
      summary:'للمريض الذي يشقّ عليه الصيام بسبب مرضه وللمسافر رخصة الفطر. من فاته صوم واجب لعذر مؤقت يقضيه بعد رمضان عند الاستطاعة.',
      sources:['البقرة ١٨٥','صحيح البخاري ١٩٤٣'],
      scenes:[
        ['يوم عادي في البيت','صائمٌ معافى في البيت. اشتهى تمرة قبل الغروب. ماذا يفعل؟',['ينتظر الغروب','يأكل التمرة الآن'],'ينتظر حتى تغرب الشمس. اشتهاء الطعام وحده ليس عذراً للفطر.'],
        ['حين أمرض','هي مريضة، والصيام يزيد تعبها. ماذا تفعل؟',['تخفي تعبها وتواصل الصيام','تخبر أهلها، ويجوز لها الفطر'],'تخبر أهلها بتعبها. الله رخّص للمريض بالفطر إذا شقّ عليه الصيام بسبب المرض.'],
        ['رحلة في رمضان',(isGirl?"اسحبي الحقيبة إلى القطار أو المسيها.":"اسحب الحقيبة إلى القطار أو المسها."),['يجوز له الفطر','يجب عليه الصوم في السفر'],'يجوز للمسافر أن يفطر، ويجوز له أن يصوم إن استطاع.']
      ]
    },
    en: {
      title:'When may I break my fast?', back:'Back to Ramadan', next:'Continue', finish:'Finish lesson',
      retry:'Look at the situation and try again.', reveal:'Discover the journey',
      trip:'The family has been travelling since before dawn in Ramadan. May a traveller break the fast?',
      day:'Make-up day', calendar:'Make-up calendar', place:'Put the “Make-up day” card on the calendar.',
      placed:'An adult traveller missed one obligatory fast, so he fasts one day after Ramadan when he can.',
      recap:'Remember the permission',
      summary:'A traveller or someone whose illness makes fasting hard may break the fast. Make up missed obligatory fasts for temporary reasons after Ramadan when able.',
      sources:['Al-Baqarah 185','Sahih al-Bukhari 1943'],
      scenes:[
        ['An ordinary day at home','He is well and fasting at home. He wants a date before sunset. What should he do?',['Wait until sunset','Eat the date now'],'He waits until sunset. Wanting a snack is not a reason to break the fast.'],
        ['When I am ill','She is ill and fasting makes her feel worse. What should she do?',['Hide how she feels and keep fasting','Tell her family. She may break her fast.'],'She tells her family. Allah permits someone to break their fast if illness makes fasting hard.'],
        ['A trip in Ramadan','Drag the suitcase to the train or tap it.',['A traveller may break the fast','A traveller must fast'],'A traveller may break the fast, or keep fasting if able.']
      ]
    },
    de: {
      title:'Wann darf ich das Fasten unterbrechen?', back:'Zurück zu Ramadan', next:'Weiter', finish:'Lektion abschließen',
      retry:'Schau dir die Szene an und versuche es erneut.', reveal:'Die Reise entdecken',
      trip:'Die Familie ist im Ramadan schon seit vor der Morgendämmerung auf Reisen. Darf jemand auf Reisen das Fasten unterbrechen?',
      day:'Nachholtag', calendar:'Kalender zum Nachholen', place:'Setze die Karte „Nachholtag“ in den Kalender.',
      placed:'Ein erwachsener Reisender hat einen Pflichtfastentag versäumt. Nach Ramadan holt er ihn nach, sobald er kann.',
      recap:'Das merke ich mir',
      summary:'Auf Reisen oder wenn eine Krankheit das Fasten erschwert, darf man das Fasten unterbrechen. Bei einem vorübergehenden Grund holt man die Pflichtfastentage nach Ramadan nach, sobald man kann.',
      sources:['Al-Baqara 185','Sahih al-Buchari 1943'],
      scenes:[
        ['Ein Tag zu Hause','Er ist gesund und fastet. Vor Sonnenuntergang möchte er eine Dattel. Was tut er?',['Bis Sonnenuntergang warten','Die Dattel jetzt essen'],'Er wartet bis Sonnenuntergang. Appetit allein ist kein Grund, das Fasten zu unterbrechen.'],
        ['Wenn ich krank bin','Sie ist krank, und das Fasten fällt ihr dadurch schwer. Was tut sie?',['Es verschweigen und weiterfasten','Der Familie Bescheid sagen. Sie darf unterbrechen.'],'Sie sagt ihrer Familie Bescheid. Wenn eine Krankheit das Fasten erschwert, darf sie es unterbrechen.'],
        ['Eine Reise im Ramadan','Ziehe den Koffer zum Zug oder tippe ihn an.',['Sie dürfen das Fasten unterbrechen','Sie müssen auf Reisen fasten'],'Auf Reisen darf man das Fasten unterbrechen oder weiterfasten, wenn man kann.']
      ]
    }
  };
});

  const assets = ['before-iftar','fasting-excuse-ill','fasting-excuse-travel','fasting-excuse-calendar'];
  const links = ['https://quran.com/2/185','https://sunnah.com/bukhari:1943'];
  const element = (tag,text='',className='') => Object.assign(document.createElement(tag),{textContent:text,className});
  const sound = cue => window.HUDHUDSfx?.play(cue);
  function button(text,action,className='m36-slot') {
    const control=element('button',text,className);
    control.type='button';
    control.onclick=action;
    return control;
  }
  function picture(index) {
    const image=element('img','','ramadan-fast-art');
    image.src='assets/ramadan/'+assets[index]+'.webp'+window.HHAssetQuery;
    image.alt='';
    return image;
  }
  window.HUDHUDRamadanExemptions={open(lang,onClose) {
    if (document.querySelector('.ramadan-exemptions[open]')) return;
    if (!Object.hasOwn(content,lang)) lang='ar';
    const t=content[lang];
    const dialog=element('dialog','','m09-hall-dialog ramadan-fast ramadan-breaks ramadan-exemptions');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    const header=element('header','','m09-hall-head');
    header.append(button(t.back,()=>dialog.close(),''),element('h2',t.title));
    const main=element('main','','ramadan-main');
    dialog.append(header,main);
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});

    function render(index,title,...nodes) {
      const meter=element('progress');
      meter.max=5;
      meter.value=index+1;
      meter.setAttribute('aria-label',t.title);
      const heading=element('h3',title);
      heading.tabIndex=-1;
      main.replaceChildren(meter,heading,...nodes);
      if (dialog.open) heading.focus({preventScroll:true});
    }

    function play(index) {
      const [title,question,options,explanation]=t.scenes[index];
      const prompt=element('p',question);
      prompt.setAttribute('aria-live','polite');
      const actions=element('div','','ramadan-fast-actions');HUDHUDQuiz.mix(actions,'button');
      const image=picture(index);
      const next=button(t.next,()=>index===2?calendar():play(index+1),'m36-primary');
      next.disabled=true;
      function revealChoices() {
        for (const [choice,label] of options.entries()) {
          actions.append(button(label,()=>{
            const right=choice===(index===1?1:0);
            prompt.textContent=right?explanation:HUDHUDQuiz.hint(prompt,'ease',t.retry,lang,0);
            sound(right?'correct':'retry');
            if (right) {
              for (const control of actions.children) control.disabled=true;
              next.disabled=false;
              next.focus({preventScroll:true});
            }
          }));
        }
      }
      let scene=image;
      if (index===2) {
        scene=window.HUDHUDRamadanMotion({
          background:assets[index],prop:'motion-case',label:t.reveal,
          from:[37,74],to:[84,72],width:20,result:'fasting-excuse-train',
          onDone:()=>{
            prompt.textContent=t.trip;
            sound('turn');
            revealChoices();
            actions.firstElementChild.focus({preventScroll:true});
          }
        });
      } else {
        revealChoices();
      }
      render(index,title,scene,prompt,actions,next);
    }

    function calendar() {
      const prompt=element('p',t.place);
      prompt.setAttribute('role','status');
      const next=button(t.next,recap,'m36-primary');
      next.disabled=true;
      const scene=element('div','','ramadan-exemption-calendar');
      const date=button(t.day,place,'m36-card ramadan-exemption-token');
      const slot=button('+',place,'ramadan-exemption-slot');
      slot.setAttribute('aria-label',t.place);
      scene.append(picture(3),slot);
      function place(){
        if (!next.disabled) return;
        date.hidden=true;
        slot.disabled=true;
        slot.textContent=t.day;
        slot.setAttribute('aria-label',t.day);
        slot.classList.add('is-placed');
        prompt.textContent=t.placed;
        next.disabled=false;
        sound('place');
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          slot.animate?.([{opacity:.5,scale:.85},{opacity:1,scale:1}],{duration:300});
        }
        next.focus({preventScroll:true});
      }
      render(3,t.calendar,scene,prompt,date,next);
    }

    function recap() {
      const finish=button(t.finish,()=>{
        sound('reward');
        window.HUDHUDProgress?.mark('m40');
        dialog.close();
      },'m36-primary');
      render(4,t.recap,element('p',t.summary),finish);
    }

    play(0);
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
