(() => {
  'use strict';
  let content;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
content={
    ar:{
      title:'لماذا نصوم؟',back:'إلى مسار رمضان',find:(isGirl?"أين الهلال؟ المسيه في السماء.":"أين الهلال؟ المسه في السماء."),moon:'الهلال',
      found:'وجدت الهلال!',next:(isGirl?"أكملي":"أكمل"),calendar:'تقويم الأشهر الهجرية',months:['شعبان','رمضان','شوّال'],
      place:(isGirl?"المسي بطاقة «رمضان» وضعيها على التقويم.":"المس بطاقة «رمضان» وضعها على التقويم."),set:'وضعت بطاقة رمضان!',
      lesson:'نصوم لله لنتعلّم التقوى. قبل البلوغ أتدرّب مع أهلي حسب استطاعتي.',
      story:(isGirl?"تتدرّبين على الصيام. التمر أمامك، ووقت الإفطار لم يحن. ماذا تفعلين؟":"تتدرّب على الصيام. التمر أمامك، ووقت الإفطار لم يحن. ماذا تفعل؟"),
      choices:['آخذ تمرة الآن لأنني وحدي','أنتظر حتى يحين وقت الإفطار'],
      retry:(isGirl?"أستطيع أن أتحلّى بالصبر. جرّبي مرة أخرى.":"أستطيع أن أتحلّى بالصبر. جرّب مرة أخرى."),good:(isGirl?"أحسنت. اخترت أن تنتظري حتى وقت الإفطار.":"أحسنت. اخترت أن تنتظر حتى وقت الإفطار."),
      source:'الآية',finish:'أنهي المرحلة'
    },
    en:{
      title:'Why do we fast?',back:'Back to Ramadan',find:'Where is the crescent? Tap it in the sky.',moon:'Crescent',
      found:'You found the crescent!',next:'Continue',calendar:'Hijri calendar',months:['Shaʿban','Ramadan','Shawwal'],
      place:'Tap the Ramadan card to put it on the calendar.',set:'You placed the Ramadan card!',
      lesson:'We fast for Allah to learn taqwa. Before puberty I practise with my family as much as I can.',
      story:'You are practising fasting. The dates are on the table. Iftar is later. What do you do?',
      choices:['Take a date now because I am alone','Wait until it is time for iftar'],
      retry:'I can practise patience. Try again.',good:'You chose to wait until iftar.',
      source:'Qur’an verse',finish:'Finish lesson'
    },
    de:{
      title:'Warum fasten wir?',back:'Zurück zum Ramadan',find:'Wo ist die Mondsichel? Tippe am Himmel darauf.',moon:'Mondsichel',
      found:'Du hast die Mondsichel gefunden!',next:'Weiter',calendar:'Islamischer Kalender',months:['Schaʿban','Ramadan','Schawwal'],
      place:'Tippe auf die Ramadan-Karte und setze sie in den Kalender.',set:'Du hast die Ramadan-Karte eingesetzt!',
      lesson:'Wir fasten für Allah und lernen Taqwa. Vor der Pubertät übe ich mit meiner Familie, so gut ich kann.',
      story:'Du übst das Fasten. Die Datteln stehen bereit. Bis zum Iftar dauert es noch. Was tust du?',
      choices:['Jetzt eine Dattel nehmen, weil ich allein bin','Warten, bis es Zeit für Iftar ist'],
      retry:'Ich kann mich in Geduld üben. Versuche es erneut.',good:'Du hast dich entschieden, bis zum Iftar zu warten.',
      source:'Koranvers',finish:'Lektion abschließen'
    }
  };
});

  function element(tag,text='',className=''){
    return Object.assign(document.createElement(tag),{textContent:text,className});
  }
  function button(label,action,className=''){
    const node=element('button',label,className);
    node.type='button';
    node.onclick=action;
    return node;
  }
  const asset='assets/ramadan/welcome.webp';
  window.HUDHUDRamadanWelcome={open(lang,onClose){
    if(document.querySelector('.ramadan-welcome[open]')) return;
    if(!Object.hasOwn(content,lang))lang='ar';
    const t=content[lang];
    const dialog=element('dialog','','m09-hall-dialog ramadan-welcome');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    const header=element('header','','m09-hall-head');
    header.append(button(t.back,()=>dialog.close()),element('h2',t.title));
    const main=element('main','','ramadan-main');
    dialog.append(header,main);
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});
    function render(step,...nodes){
      const progress=element('progress');
      progress.max=3;
      progress.value=step;
      progress.setAttribute('aria-label',t.title);
      main.replaceChildren(progress,...nodes);
      dialog.scrollTop=0;
    }
    function sky(){
      const scene=element('div','','ramadan-sky');
      const art=element('img');
      art.src=asset;
      art.alt='';
      const status=element('p');
      status.setAttribute('role','status');
      const next=button(t.next,calendar,'m36-primary');
      next.disabled=true;
      const moon=button(t.moon,()=>{
        moon.classList.add('is-found');
        moon.disabled=true;
        status.textContent=t.found;
        next.disabled=false;
        next.focus();
      },'ramadan-moon');
      scene.append(art,moon);
      render(1,element('p',t.find),scene,status,next);
    }
    function calendar(){
      const months=element('div','','ramadan-months');
      months.setAttribute('aria-label',t.calendar);
      const slot=element('span','?','ramadan-slot');
      months.append(element('span',t.months[0]),slot,element('span',t.months[2]));
      const status=element('p');
      status.setAttribute('role','status');
      const next=button(t.next,why,'m36-primary');
      next.disabled=true;
      const card=button(t.months[1],()=>{
        slot.textContent=t.months[1];
        slot.classList.add('is-filled');
        card.hidden=true;
        status.textContent=t.set;
        next.disabled=false;
        next.focus();
      },'m36-card');
      render(2,element('h3',t.calendar),element('p',t.place),months,card,status,next);
      card.focus({preventScroll:true});
    }
    function why(){
      const status=element('p');
      status.setAttribute('role','status');
      const finish=button(t.finish,()=>{window.HUDHUDProgress?.mark('m37');dialog.close();},'m36-primary');
      finish.disabled=true;
      const story=element('p',t.story);
      function showFeedback(message){
        story.hidden=true;
        status.textContent=message;
      }
      const wrong=button(t.choices[0],()=>{showFeedback(HUDHUDQuiz.hint(status,'fast',t.retry,lang,0));},'m36-slot');
      const correct=button(t.choices[1],()=>{
        showFeedback(t.good);
        wrong.disabled=correct.disabled=true;
        finish.disabled=false;
        finish.focus();
      },'m36-slot');
      const art=element('img','','ramadan-fast-art');
      art.src='assets/ramadan/before-iftar.webp';
      art.alt='';
      const note=element('p',t.lesson+' ');
      const choices=element('div','','ramadan-fast-actions');HUDHUDQuiz.mix(choices,'button');
      choices.append(wrong,correct);
      render(3,art,story,choices,status,note,finish);
      wrong.focus({preventScroll:true});
    }
    sky();
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
