(() => {
  'use strict';
  const content={
    ar:{
      title:'أستقبل رمضان',back:'إلى مسار رمضان',find:'أين الهلال؟ المسه في السماء.',moon:'الهلال',
      found:'وجدت الهلال!',next:'أكمل',calendar:'تقويم الأشهر الهجرية',months:['شعبان','رمضان','شوّال'],
      place:'المس بطاقة «رمضان» وضعها على التقويم.',set:'وضعت بطاقة رمضان!',
      why:'لماذا نصوم؟',lesson:'نصوم لله. الصيام يعلّمنا التقوى. أختار ما يحبّه الله حتى عندما لا يراني أحد.',
      story:'أنت تتدرّب مع أسرتك. اتفقت معهم أن تنتظر حتى موعد الإفطار. رأيت التمر أمامك. ماذا تفعل؟',
      choices:['آخذ تمرة الآن لأنني وحدي','أنتظر حتى يحين وقت الإفطار'],
      retry:'أستطيع أن أتحلّى بالصبر. جرّب مرة أخرى.',good:'أحسنت. اخترت أن تنتظر حتى وقت الإفطار.',
      source:'الآية',finish:'أنهي المرحلة'
    },
    en:{
      title:'Welcome Ramadan',back:'Back to Ramadan',find:'Where is the crescent? Tap it in the sky.',moon:'Crescent',
      found:'You found the crescent!',next:'Continue',calendar:'Hijri calendar',months:['Shaʿban','Ramadan','Shawwal'],
      place:'Tap the Ramadan card to put it on the calendar.',set:'You placed the Ramadan card!',
      why:'Why do we fast?',lesson:'We fast for Allah. Fasting teaches us taqwa. I choose what Allah loves even when nobody sees me.',
      story:'You are practising with your family. You agreed to wait until iftar. You see the dates. What do you do?',
      choices:['Take a date now because I am alone','Wait until it is time for iftar'],
      retry:'I can practise patience. Try again.',good:'You chose to wait until iftar.',
      source:'Qur’an verse',finish:'Finish lesson'
    },
    de:{
      title:'Willkommen Ramadan',back:'Zurück zum Ramadan',find:'Wo ist die Mondsichel? Tippe am Himmel darauf.',moon:'Mondsichel',
      found:'Du hast die Mondsichel gefunden!',next:'Weiter',calendar:'Islamischer Kalender',months:['Schaʿban','Ramadan','Schawwal'],
      place:'Tippe auf die Ramadan-Karte und setze sie in den Kalender.',set:'Du hast die Ramadan-Karte eingesetzt!',
      why:'Warum fasten wir?',lesson:'Wir fasten für Allah. Fasten lehrt uns Taqwa. Ich entscheide mich für das, was Allah liebt, auch wenn mich niemand sieht.',
      story:'Du übst mit deiner Familie. Ihr habt vereinbart, bis zum Iftar zu warten. Du siehst die Datteln. Was tust du?',
      choices:['Jetzt eine Dattel nehmen, weil ich allein bin','Warten, bis es Zeit für Iftar ist'],
      retry:'Ich kann mich in Geduld üben. Versuche es erneut.',good:'Du hast dich entschieden, bis zum Iftar zu warten.',
      source:'Koranvers',finish:'Lektion abschließen'
    }
  };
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
      card.focus();
    }
    function why(){
      const reference=element('a',t.source);
      reference.href='https://quran.com/2/183';
      reference.target='_blank';
      reference.rel='noopener';
      const status=element('p');
      status.setAttribute('role','status');
      const finish=button(t.finish,()=>{window.HUDHUDProgress?.mark('m37');dialog.close();},'m36-primary');
      finish.disabled=true;
      const wrong=button(t.choices[0],()=>{status.textContent=t.retry;},'m36-slot');
      const correct=button(t.choices[1],()=>{
        status.textContent=t.good;
        wrong.disabled=correct.disabled=true;
        finish.disabled=false;
        finish.focus();
      },'m36-slot');
      render(3,element('h3',t.why),element('p',t.lesson),reference,element('p',t.story),wrong,correct,status,finish);
      wrong.focus();
    }
    sky();
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
