(() => {
  'use strict';

  let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
    ar:{
      title:'أستعدّ لرحلة الحج',back:'إلى مسار الحج',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي المرحلة',
      journey:"ما الحج؟",opening:"الحجّ رحلة نعبد فيها الله في أيام خاصة. نذهب إلى مكة ونطوف حول الكعبة ونزور عرفات.",
      destination:'أحدّد الوجهة',map:(isGirl?"اسحبي العلامة إلى الكعبة، أو المسيها.":"اسحب العلامة إلى الكعبة، أو المسها."),pin:'أنقل العلامة إلى مكة',arrived:'الكعبة في المسجد الحرام بمكة المكرّمة.',
      bag:'أجهّز الحقيبة',choose:(isGirl?"اختاري غرضاً لتضعيه في الحقيبة.":"اختر غرضاً لتضعه في الحقيبة."),pack:(isGirl?"اسحبي الغرض إلى الحقيبة أو المسيه.":"اسحب الغرض إلى الحقيبة أو المسه."),packed:'جهّزتُ الماء وأدوات النظافة والملابس.',
      items:['الماء','حقيبة النظافة','الملابس'],
      miqat:"ما هو الميقات؟",miqatQuestion:"الميقات مكان محدّد على طريقنا إلى مكة. عندما نصل إليه، ننوي أن نبدأ الحجّ. ماذا نفعل عند الميقات؟",
      miqatChoices:["نشتري حقيبة", "ننوي أن نبدأ الحجّ"],
      miqatCorrect:"نسمّي هذه النيّة الإحرام. وإذا سافرنا بالطائرة، نُحرِم عندما نمرّ فوق الميقات.",
      ihram:"الإحرام · أبدأ الحجّ بنيّتي",ihramQuestion:"أنوي بقلبي أن أبدأ الحجّ. هل يكفي أن أغيّر ثيابي؟",
      ihramChoices:["لا، أحتاج إلى النيّة", "نعم، تكفي الثياب"],
      ihramCorrect:"يلبس الرجل قطعتين من القماش، وتلبس المرأة ثياباً ساترة.",
      retry:(isGirl?"فكّري في معنى الكلمة وحاولي مرة أخرى.":"فكّر في معنى الكلمة وحاول مرة أخرى."),
      talbiyah:"التلبية · أجيب نداء الله",show:(isGirl?"أظهري التلبية":"أظهر التلبية"),meaning:'معناها أنني أجيب نداء الله، وأعبده وحده.',
      recap:'أنا مستعدّ للرحلة',summary:"أعرف الآن كيف تبدأ الرحلة. الحجّ واجب مرّة في العمر على المسلم البالغ العاقل إذا استطاع.",
      sources:['آل عمران ٩٧','المواقيت · البخاري ١٥٢٤','التلبية · البخاري ١٥٤٩']
    },
    en:{
      title:'Get ready for Hajj',back:'Back to Hajj',next:'Continue',finish:'Finish lesson',
      journey:"What is Hajj?",opening:"Hajj is a journey to worship Allah on special days. We go to Makkah, walk around the Kaaba and visit Arafat.",
      destination:'Find the destination',map:'Drag the marker to the Kaaba, or tap it.',pin:'Move the marker to Makkah',arrived:'The Kaaba is in Al-Masjid al-Haram in Makkah.',
      bag:'Pack the suitcase',choose:'Choose an item to pack.',pack:'Drag the item to the suitcase or tap it.',packed:'The water, wash bag and clothes are packed.',
      items:['Water','Wash bag','Clothes'],
      miqat:"What is a miqat?",miqatQuestion:"A miqat is a special place on the way to Makkah. Here we decide in our hearts to begin Hajj. What do we do here?",
      miqatChoices:["Buy a bag", "Decide to begin Hajj"],
      miqatCorrect:"We enter ihram here, even when flying over the miqat.",
      ihram:"Ihram · starting Hajj",ihramQuestion:"I intend in my heart to start Hajj. Is changing clothes enough?",
      ihramChoices:["No, I need the intention", "Yes, clothes are enough"],
      ihramCorrect:"Men wear two cloths. Women wear modest clothes.",
      retry:'Think about the meaning and try again.',
      talbiyah:"Talbiyah · answering Allah’s call",show:'Show the Talbiyah',meaning:'It means I answer Allah’s call and worship Him alone.',
      recap:'Ready for the journey',summary:"I know how the journey starts. Hajj is required once for adult Muslims of sound mind who can make the journey.",
      sources:['Ali ‘Imran 97','Miqat · Al-Bukhari 1524','Talbiyah · Al-Bukhari 1549']
    },
    de:{
      title:'Die Hadsch vorbereiten',back:'Zurück zur Hadsch',next:'Weiter',finish:'Lektion abschließen',
      journey:"Was ist die Hadsch?",opening:"Die Hadsch ist eine Reise an besonderen Tagen. Wir beten Allah an, umrunden die Kaaba in Mekka und besuchen Arafat.",
      destination:'Finde das Reiseziel',map:'Ziehe die Markierung zur Kaaba oder tippe sie an.',pin:'Die Markierung nach Mekka bewegen',arrived:'Die Kaaba steht in der Heiligen Moschee in Mekka.',
      bag:'Packe den Koffer',choose:'Wähle etwas zum Einpacken.',pack:'Ziehe den Gegenstand zum Koffer oder tippe ihn an.',packed:'Wasser, Kulturbeutel und Kleidung sind eingepackt.',
      items:['Wasser','Kulturbeutel','Kleidung'],
      miqat:"Was ist ein Miqat?",miqatQuestion:"Ein Miqat ist ein bestimmter Ort auf dem Weg nach Mekka. Hier nehmen wir uns im Herzen vor, mit der Hadsch zu beginnen. Was tun wir hier?",
      miqatChoices:["Eine Tasche kaufen", "Wir nehmen uns vor, die Hadsch zu beginnen"],
      miqatCorrect:"Hier treten wir in den Ihram ein, auch wenn wir darüberfliegen.",
      ihram:"Ihram · die Hadsch beginnen",ihramQuestion:"Ich nehme mir die Hadsch im Herzen vor. Reicht es, die Kleidung zu wechseln?",
      ihramChoices:["Nein, ich brauche die Absicht", "Ja, die Kleidung reicht"],
      ihramCorrect:"Männer tragen zwei Tücher. Frauen tragen bedeckende Kleidung.",
      retry:'Überlege, was das Wort bedeutet, und versuche es noch einmal.',
      talbiyah:"Talbiya · Allahs Ruf folgen",show:'Talbiya anzeigen',meaning:'Ich folge Allahs Ruf und bete Ihn allein an.',
      recap:'Bereit für die Reise',summary:"Ich kenne den Beginn der Reise. Die Hadsch ist einmal Pflicht für erwachsene Muslime, die geistig dazu in der Lage sind und die Reise schaffen können.",
      sources:['Ali ‘Imran 97','Miqat · Al-Buchari 1524','Talbiya · Al-Buchari 1549']
    }
  };
});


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
      const choices=element('div','','ramadan-fast-actions');HUDHUDQuiz.mix(choices,'button');
      const next=button(t.next,advance,'m36-primary');
      next.disabled=true;
      for (const [position,label] of labels.entries()) {
        choices.append(button(label,()=>{
          if(position!==correct) {
            status.textContent=prompt+' '+t.retry;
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
        words.classList.add('hh-sacred');words.lang='ar';
        words.dir='rtl';
        words.setAttribute('role','status');
        show.replaceWith(words,element('p',t.meaning));
        unlock(next,'page');
      },'m36-slot');
      render(5,t.talbiyah,picture('hajj-talbiyah'),show,next);
    }
    function recap() {
      const finish=button(t.finish,()=>{
        sound('reward');
        window.HUDHUDProgress?.mark('m44');
        dialog.close();
      },'m36-primary');
      render(6,t.recap,picture('hajj-ready'),element('p',t.summary),finish);
    }

    intro();
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
