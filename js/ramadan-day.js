(() => {
  'use strict';

  let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
    ar: {
      title:'يوم في رمضان',back:'إلى مسار رمضان',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي المرحلة',
      order:'أرتّب يومي',sequence:(isGirl?"المسي الصور بترتيب أحداث اليوم.":"المس الصور بترتيب أحداث اليوم."),retry:(isGirl?"جرّبي صورةً أخرى.":"جرّب صورةً أخرى."),
      ordered:'السحور قبل الفجر، وأعمال الخير في النهار، والإفطار بعد الغروب.',
      phases:['السحور','نهار رمضان','الإفطار'],
      scenes:[
        ['وقت للقرآن','أجد وقتاً للقرآن في نهار رمضان.','أفتح المصحف','أقرأ ما تيسّر لي أو أستمع مع أسرتي.'],
        ['أجهّز المائدة',(isGirl?"اسحبي الطبق إلى مكانه أو المسيه.":"اسحب الطبق إلى مكانه أو المسه."),'أضع الطبق','أساعد أهلي في تجهيز الإفطار.'],
        ['أشارك جارتي',(isGirl?"اسحبي السلّة إلى الجارة أو المسيها.":"اسحب السلّة إلى الجارة أو المسها."),'أقدّم السلّة','شاركت جارتي بعض الطعام.'],
        ['حان الإفطار','الشمس ما زالت فوق الأفق. عندما يحين الغروب، غيّر المشهد.','أُظهر الغروب','غربت الشمس. حان وقت الإفطار.'],
      ],
      recap:'يومي في رمضان',summary:'أبدأ بالسحور، وأخصّص وقتاً للقرآن، وأساعد أهلي وأشارك جارتي، ثم أفطر عند الغروب.',
      source:'البقرة ١٨٥–١٨٧',
    },
    en: {
      title:'A day in Ramadan',back:'Back to Ramadan',next:'Continue',finish:'Finish lesson',
      order:'Put my day in order',sequence:'Tap the pictures in the order they happen.',retry:'Try another picture.',
      ordered:'Suhoor before dawn, good deeds in the day, and iftar after sunset.',
      phases:['Suhoor','Ramadan daytime','Iftar'],
      scenes:[
        ['Time for the Qur’an','I make time for the Qur’an during Ramadan.','Open the Qur’an','I read what I can or listen with my family.'],
        ['Set the table','Drag the plate to its place or tap it.','Set down the plate','I help my family get iftar ready.'],
        ['Share with a neighbour','Drag the basket to the neighbour or tap it.','Give the basket','I shared some food with my neighbour.'],
        ['Time for iftar','The sun is still above the horizon. Change the scene to sunset.','Show sunset','The sun has set. It is time for iftar.'],
      ],
      recap:'My day in Ramadan',summary:'I start with suhoor, make time for Qur’an, help my family, share with my neighbour, and have iftar at sunset.',
      source:'Al-Baqarah 185–187',
    },
    de: {
      title:'Ein Tag im Ramadan',back:'Zurück zu Ramadan',next:'Weiter',finish:'Lektion abschließen',
      order:'Meinen Tag ordnen',sequence:'Tippe die Bilder in der richtigen Reihenfolge an.',retry:'Versuche es mit einem anderen Bild.',
      ordered:'Suhur vor der Morgendämmerung, gute Taten am Tag und Iftar nach Sonnenuntergang.',
      phases:['Suhur','Tagsüber','Iftar'],
      scenes:[
        ['Zeit für den Koran','Im Ramadan nehme ich mir Zeit für den Koran.','Koran öffnen','Ich lese, so viel ich kann, oder höre mit meiner Familie zu.'],
        ['Den Tisch decken','Ziehe den Teller an seinen Platz oder tippe ihn an.','Teller abstellen','Ich helfe meiner Familie beim Vorbereiten des Iftars.'],
        ['Mit Nachbarn teilen','Ziehe den Korb zur Nachbarin oder tippe ihn an.','Korb überreichen','Ich habe etwas Essen mit meinem Nachbarn geteilt.'],
        ['Zeit für Iftar','Die Sonne ist noch über dem Horizont. Zeige den Sonnenuntergang.','Sonnenuntergang zeigen','Die Sonne ist untergegangen. Jetzt ist Zeit für Iftar.'],
      ],
      recap:'Mein Tag im Ramadan',summary:'Ich beginne mit Suhur, nehme mir Zeit für den Koran, helfe meiner Familie, teile mit meinem Nachbarn und esse Iftar nach Sonnenuntergang.',
      source:'Al-Baqara 185–187',
    }
  };
});


  const activities = [
    {background:'daily-quran',prop:'motion-book',from:[50,51],to:[50,51],width:27,result:'daily-quran-on-stand',cue:'page'},
    {background:'daily-help',prop:'motion-plate',from:[29,77],to:[60,50],width:25,cue:'place'},
    {background:'daily-sharing',prop:'motion-basket',from:[30,62],to:[70,48],width:27,cue:'place'},
  ];
  const orderArt = ['suhoor','daily-quran','fasting-sunset'];
  const element = (tag,text='',className='') => Object.assign(document.createElement(tag),{textContent:text,className});
  const sound = cue => window.HUDHUDSfx?.play(cue);
  function button(text,action,className) {
    const control=element('button',text,className);
    control.type='button';
    control.onclick=action;
    return control;
  }
  function picture(asset,className='ramadan-fast-art') {
    const image=element('img','',className);
    image.src='assets/ramadan/'+asset+'.webp'+window.HHAssetQuery;
    image.alt='';
    return image;
  }

  window.HUDHUDRamadanDay = {open(lang,onClose) {
    if (document.querySelector('.ramadan-day[open]')) return;
    if (!Object.hasOwn(copy,lang)) lang='ar';
    const t=copy[lang];
    const dialog=element('dialog','','m09-hall-dialog ramadan-fast ramadan-breaks ramadan-day');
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
      meter.max=t.scenes.length+2;
      meter.value=index+1;
      meter.setAttribute('aria-label',t.title);
      const heading=element('h3',title);
      heading.tabIndex=-1;
      main.replaceChildren(meter,heading,...contents);
      if (dialog.open) heading.focus({preventScroll:true});
    }

    function arrange() {
      const choices=element('div','','ramadan-day-cards');
      const status=element('p',t.sequence);
      status.setAttribute('role','status');
      const next=button(t.next,()=>activity(0),'m36-primary');
      next.disabled=true;
      let position=0;
      const number=new Intl.NumberFormat(lang,{numberingSystem:lang==='ar'?'arab':'latn'});
      for (const index of [2,0,1]) {
        const card=button(t.phases[index],()=>{
          if (index!==position) {
            status.textContent=HUDHUDQuiz.hint(status,'fast',t.retry,lang,position);
            sound('retry');
            return;
          }
          position++;
          label.textContent=number.format(position)+' · '+t.phases[index];
          choices.insertBefore(card,choices.children[position-1]);
          card.classList.add('is-ordered');
          card.disabled=true;
          sound('place');
          if (position===orderArt.length) {
            status.textContent=t.ordered;
            next.disabled=false;
            next.focus({preventScroll:true});
          } else {
            status.textContent=t.sequence;
          }
        },'m36-slot');
        const label=element('span',t.phases[index]);
        card.replaceChildren(picture(orderArt[index],''),label);
        choices.append(card);
      }
      render(0,t.order,choices,status,next);
    }

    function activity(index) {
      const [title,instruction,label,result]=t.scenes[index];
      const status=element('p',instruction);
      status.setAttribute('role','status');
      const next=button(t.next,()=>index+1<t.scenes.length?activity(index+1):recap(),'m36-primary');
      next.disabled=true;

      function finish(cue) {
        status.textContent=result;
        next.disabled=false;
        sound(cue);
        next.focus({preventScroll:true});
      }

      const config=activities[index];
      let scene;
      if (config) {
        scene=window.HUDHUDRamadanMotion({...config,label,onDone:()=>finish(config.cue)});
      } else {
        const image=picture('before-iftar');
        const action=button(label,()=>{
          image.src='assets/ramadan/fasting-sunset.webp';
          action.replaceWith(image);
          if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
            image.animate?.([{opacity:.55},{opacity:1}],{duration:280});
          }
          finish('turn');
        },'ramadan-breaks-reveal');
        action.append(image);
        scene=action;
      }
      render(index+1,title,scene,status,next);
    }

    function recap() {
      const finish=button(t.finish,()=>{
        sound('reward');
        window.HUDHUDProgress?.mark('m41');
        dialog.close();
      },'m36-primary');
      render(t.scenes.length+1,t.recap,element('p',t.summary),finish);
    }

    arrange();
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
