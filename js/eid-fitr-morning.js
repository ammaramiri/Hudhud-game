(() => {
  'use strict';

  let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
    ar: {
      title:'صباح عيد الفطر',back:'إلى عيد الفطر',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي المرحلة',
      recap:'أتذكّر صباح العيد',summary:'أتهيّأ للعيد، وآكل تمرات قبل الخروج، وأذهب مع أسرتي إلى صلاة العيد، وأهنّئ من ألقاه.',
      sources:['صحيح البخاري ٩٥٣','صحيح البخاري ٩٥٦'],
      scenes:[
        ['أتهيّأ للعيد',(isGirl?"اسحبي الثوب إلى المقعد أو المسيه.":"اسحب الثوب إلى المقعد أو المسه."),'أجهّز ثوب العيد','جهّزت ثوباً نظيفاً لصباح العيد.'],
        ['آكل قبل الخروج',(isGirl?"اسحبي التمرة إلى الطبق أو المسيها.":"اسحب التمرة إلى الطبق أو المسها."),'أضع التمرة في الطبق','من السنّة أن آكل تمراً بعدد فردي قبل الخروج إلى صلاة عيد الفطر.'],
        ['أذهب إلى المصلّى',(isGirl?"حرّكي علامة الطريق نحو باب المصلّى أو المسيها.":"حرّك علامة الطريق نحو باب المصلّى أو المسها."),'أذهب إلى مصلّى العيد','وصلت مع أسرتي إلى المصلّى. نصلّي العيد ثم نستمع إلى الخطبة.'],
        ['أهنّئ في العيد',(isGirl?"حرّكي الهدية إلى مكانها أو المسيها.":"حرّك الهدية إلى مكانها أو المسها."),'أقدّم هدية العيد','عيد مبارك! أهنّئ أهلي وجيراني بالعيد.'],
      ]
    },
    en: {
      title:'Eid al-Fitr morning',back:'Back to Eid al-Fitr',next:'Continue',finish:'Finish lesson',
      recap:'Remember Eid morning',summary:'I get ready, eat dates before leaving, go to Eid prayer with my family, and greet people on Eid.',
      sources:['Sahih al-Bukhari 953','Sahih al-Bukhari 956'],
      scenes:[
        ['Get ready for Eid','Drag the outfit to the bench, or tap it.','Get the Eid outfit ready','My clean outfit is ready for Eid morning.'],
        ['Eat before leaving','Drag the date to the plate, or tap it.','Put the date on the plate','It is Sunnah to eat an odd number of dates before leaving for Eid al-Fitr prayer.'],
        ['Go to Eid prayer','Move the marker to the prayer-ground gate, or tap it.','Go to the Eid prayer ground','My family and I arrive. We pray, then listen to the sermon.'],
        ['Share Eid greetings','Move the gift to its place, or tap it.','Give the Eid gift','Eid Mubarak! I greet my family and neighbours.'],
      ]
    },
    de: {
      title:'Der Morgen von Eid al-Fitr',back:'Zurück zu Eid al-Fitr',next:'Weiter',finish:'Lektion abschließen',
      recap:'Das merke ich mir',summary:'Ich mache mich fertig, esse vor dem Aufbruch Datteln, gehe mit meiner Familie zum Festgebet und wünsche anderen ein schönes Fest.',
      sources:['Sahih al-Buchari 953','Sahih al-Buchari 956'],
      scenes:[
        ['Mache dich für das Fest fertig','Ziehe das Gewand auf die Bank oder tippe es an.','Festkleidung bereitlegen','Meine saubere Festkleidung liegt bereit.'],
        ['Iss vor dem Aufbruch','Ziehe die Dattel auf den Teller oder tippe sie an.','Dattel auf den Teller legen','Es ist Sunnah, vor dem Aufbruch zum Festgebet eine ungerade Anzahl Datteln zu essen.'],
        ['Geh zum Festgebet','Ziehe den Wegpunkt zum Eingang oder tippe ihn an.','Zum Festgebet gehen','Mit meiner Familie komme ich an. Wir beten und hören danach die Predigt.'],
        ['Gratuliere zum Fest','Ziehe das Geschenk an seinen Platz oder tippe es an.','Das Festgeschenk überreichen','Eid Mubarak! Ich wünsche meiner Familie und meinen Nachbarn ein schönes Fest.'],
      ]
    }
  };
});

  const assets = [
    {background:'eid-morning-clothes',prop:'eid-morning-tunic',from:[25,68],to:[44,45],width:25,cue:'cloth'},
    {background:'eid-morning-breakfast',prop:'eid-morning-date',from:[23,62],to:[62,54],width:16,cue:'place'},
    {background:'eid-morning-path',prop:'eid-morning-pin',from:[27,76],to:[80,56],width:14,cue:'turn'},
    {background:'eid-morning-greeting',prop:'eid-morning-gift',from:[53,75],to:[80,66],width:22,cue:'place'},
  ];
  const links=['https://sunnah.com/bukhari:953','https://sunnah.com/bukhari:956'];
  const element=(tag,text='',className='')=>Object.assign(document.createElement(tag),{textContent:text,className});
  const sound=cue=>window.HUDHUDSfx?.play(cue);
  function button(text,action,className) {
    const control=element('button',text,className);
    control.type='button';
    control.onclick=action;
    return control;
  }
  window.HUDHUDEidFitrMorning={open(lang,onClose) {
    if (document.querySelector('.eid-morning[open]')) return;
    if (!Object.hasOwn(copy,lang)) lang='ar';
    const t=copy[lang];
    const dialog=element('dialog','','m09-hall-dialog ramadan-fast ramadan-breaks eid-morning');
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
      meter.max=t.scenes.length+1;
      meter.value=index+1;
      meter.setAttribute('aria-label',t.title);
      const heading=element('h3',title);
      heading.tabIndex=-1;
      main.replaceChildren(meter,heading,...contents);
      if (dialog.open) heading.focus({preventScroll:true});
    }

    function play(index) {HHPlace.put('m43',index);
      const [title,instruction,label,result]=t.scenes[index];
      const config=assets[index];
      const status=element('p',instruction);
      status.setAttribute('role','status');
      const next=button(t.next,()=>index+1<t.scenes.length?play(index+1):recap(),'m36-primary');
      next.disabled=true;
      const scene=window.HUDHUDRamadanMotion({...config,label,onDone:()=>{
        status.textContent=result;
        next.disabled=false;
        sound(config.cue);
        next.focus({preventScroll:true});
      }});
      render(index,title,scene,status,next);
    }

    function recap() {
      const finish=button(t.finish,()=>{
        sound('reward');
        window.HUDHUDProgress?.mark('m43');
        dialog.close();
      },'m36-primary');
      render(t.scenes.length,t.recap,element('p',t.summary),finish);
    }

    const cp=HHPlace.get('m43',t.scenes.length-1);
    if(cp?.at)HHPlace.restart(dialog,lang,()=>play(0));
    play(cp?.at||0);
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
