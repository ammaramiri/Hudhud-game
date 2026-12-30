(() => {
  'use strict';

  let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
    ar: {
      title:'أساعد في تجهيز زكاة الفطر',back:'إلى عيد الفطر',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي المرحلة',
      time:'متى نُخرجها؟',question:'متى نوصل زكاة الفطر إلى من يحتاجها؟',
      choices:['بعد صلاة العيد','قبل صلاة العيد'],retry:(isGirl?"تذكّري موعد صلاة العيد. جرّبي مرة أخرى.":"تذكّر موعد صلاة العيد. جرّب مرة أخرى."),
      correct:'نوصل زكاة الفطر قبل صلاة العيد.',
      prepare:'أجهّز الطعام',scoop:(isGirl?"اسحبي مغرفة الأرز نحو الكيس أو المسيها.":"اسحب مغرفة الأرز نحو الكيس أو المسها."),scoopLabel:'أفرغ الأرز في الكيس',
      prepared:'الأرز في الكيس. يحدّد الكبار المقدار الواجب.',
      deliver:'أوصل الكيس',parcel:(isGirl?"اسحبي الكيس إلى صندوق الجمع أو المسيه.":"اسحب الكيس إلى صندوق الجمع أو المسه."),parcelLabel:'أضع الكيس في صندوق الجمع',
      delivered:'سلّمنا الكيس إلى جهة موثوقة لتوصله إلى من يحتاجه قبل الصلاة.',
      recap:'أتذكّر زكاة الفطر',summary:'زكاة الفطر واجبة عند نهاية رمضان. تساعد المحتاجين، ونحرص على إيصالها قبل صلاة العيد.',
      sources:['صحيح البخاري ١٥٠٣','سنن أبي داود ١٦٠٩'],
    },
    en: {
      title:'I help prepare Zakat al-Fitr',back:'Back to Eid al-Fitr',next:'Continue',finish:'Finish lesson',
      time:'When do we give it?',question:'When do we get Zakat al-Fitr to people who need it?',
      choices:['After the Eid prayer','Before the Eid prayer'],retry:'Think about the time of Eid prayer and try again.',
      correct:'We get Zakat al-Fitr to people before the Eid prayer.',
      prepare:'Pack the food',scoop:'Drag the scoop of rice to the bag, or tap it.',scoopLabel:'Pour the rice into the bag',
      prepared:'The rice is in the bag. Grown-ups work out how much to give.',
      deliver:'Deliver the bag',parcel:'Drag the bag to the collection box, or tap it.',parcelLabel:'Put the bag in the collection box',
      delivered:'We gave it to a trusted group so it reaches people in need before the prayer.',
      recap:'Remember Zakat al-Fitr',summary:'Zakat al-Fitr is due at the end of Ramadan. It helps people in need, and we get it to them before Eid prayer.',
      sources:['Sahih al-Bukhari 1503','Sunan Abi Dawud 1609'],
    },
    de: {
      title:'Ich helfe bei der Zakat al-Fitr',back:'Zurück zu Eid al-Fitr',next:'Weiter',finish:'Lektion abschließen',
      time:'Wann geben wir sie?',question:'Wann bringen wir die Zakat al-Fitr zu Menschen, die sie brauchen?',
      choices:['Nach dem Festgebet','Vor dem Festgebet'],retry:'Denk an das Festgebet und versuche es noch einmal.',
      correct:'Wir geben die Zakat al-Fitr vor dem Festgebet.',
      prepare:'Essen einpacken',scoop:'Ziehe die Reisschaufel zur Tüte oder tippe sie an.',scoopLabel:'Reis in die Tüte schütten',
      prepared:'Der Reis ist in der Tüte. Erwachsene bestimmen die nötige Menge.',
      deliver:'Die Tüte abgeben',parcel:'Ziehe die Tüte zur Sammelkiste oder tippe sie an.',parcelLabel:'Tüte in die Sammelkiste legen',
      delivered:'Eine vertrauenswürdige Sammelstelle bringt sie vor dem Gebet zu Menschen in Not.',
      recap:'Das merke ich mir',summary:'Die Zakat al-Fitr ist zum Ende des Ramadan Pflicht. Sie hilft Menschen in Not und soll sie vor dem Festgebet erreichen.',
      sources:['Sahih al-Buchari 1503','Sunan Abi Dawud 1609'],
    }
  };
});

  const links=['https://sunnah.com/bukhari:1503','https://sunnah.com/abudawud:1609'];
  const element=(tag,text='',className='')=>Object.assign(document.createElement(tag),{textContent:text,className});
  const sound=cue=>window.HUDHUDSfx?.play(cue);
  function button(text,action,className) {
    const control=element('button',text,className);
    control.type='button';
    control.onclick=action;
    return control;
  }
  function picture(asset) {
    const photo=element('img','','ramadan-fast-art');
    photo.src='assets/ramadan/'+asset+'.webp';
    photo.alt='';
    return photo;
  }
  window.HUDHUDEidFitrZakat={open(lang,onClose) {
    if (document.querySelector('.fitr-zakat[open]')) return;
    if (!Object.hasOwn(copy,lang)) lang='ar';
    const t=copy[lang];
    const dialog=element('dialog','','m09-hall-dialog ramadan-fast ramadan-breaks fitr-zakat');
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
      meter.max=4;
      meter.value=index+1;
      meter.setAttribute('aria-label',t.title);
      const heading=element('h3',title);
      heading.tabIndex=-1;
      main.replaceChildren(meter,heading,...contents);
      if (dialog.open) heading.focus({preventScroll:true});
    }
    function timing() {
      const status=element('p',t.question);
      status.setAttribute('role','status');
      const actions=element('div','','ramadan-fast-actions');HUDHUDQuiz.mix(actions,'button');
      const next=button(t.next,prepare,'m36-primary');
      next.disabled=true;
      for (const [index,label] of t.choices.entries()) {
        actions.append(button(label,()=>{
          if (index!==1) {
            status.textContent=HUDHUDQuiz.hint(status,'zakat',t.retry,lang,0);
            sound('retry');
            return;
          }
          status.textContent=t.correct;
          for (const choice of actions.children) choice.disabled=true;
          next.disabled=false;
          sound('correct');
          next.focus({preventScroll:true});
        },'m36-slot'));
      }
      render(0,t.time,picture('zakat-dawn'),status,actions,next);
    }
    function movement(index,title,instruction,message,label,config,advance) {
      const status=element('p',instruction);
      status.setAttribute('role','status');
      const next=button(t.next,advance,'m36-primary');
      next.disabled=true;
      const scene=window.HUDHUDRamadanMotion({...config,label,onDone:()=>{
        status.textContent=message;
        next.disabled=false;
        sound('place');
        next.focus({preventScroll:true});
      }});
      render(index,title,scene,status,next);
    }
    function prepare() {
      movement(1,t.prepare,t.scoop,t.prepared,t.scoopLabel,{
        background:'zakat-kitchen',prop:'zakat-scoop',replacement:'zakat-empty-scoop',
        from:[23,66],to:[68,55],width:31,
        foreground:'polygon(41.7% 52.3%,44% 54%,49% 56.9%,56% 56.6%,69% 60.7%,79% 57%,89% 55.4%,92.7% 54%,88.9% 92.5%,42.3% 92.4%,42.9% 67%)'
      },deliver);
    }
    function deliver() {
      movement(2,t.deliver,t.parcel,t.delivered,t.parcelLabel,{
        background:'zakat-collection',prop:'zakat-parcel',
        from:[27,67],to:[66,45],width:22,
        foreground:'polygon(43.6% 50%, 80.4% 50.8%, 86.8% 39.5%, 87% 72.6%, 82.4% 84%, 43.6% 82%)'
      },recap);
    }
    function recap() {
      const finish=button(t.finish,()=>{
        sound('reward');
        window.HUDHUDProgress?.mark('m42');
        dialog.close();
      },'m36-primary');
      render(3,t.recap,picture('zakat-recap'),element('p',t.summary),finish);
    }

    timing();
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
