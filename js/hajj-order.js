(() => {
  'use strict';

  const copy={
    ar:{
      title:'أرتّب محطات الحج',back:'إلى مسار الحج',next:'أكمل',finish:'أنهي المرحلة',
      intro:'أتذكّر الرحلة',opening:'رتّب البطاقات بحسب الرحلة التي تعلّمناها. هذا مثال مبسّط، وفي ترتيب بعض أعمال يوم النحر سعة.',
      rounds:['من مكة إلى مزدلفة','من يوم النحر إلى الوداع'],
      instruction:'المس البطاقة التالية لتنتقل إلى مكانها.',retry:'هذه المحطة تأتي في موضع آخر. حاول مرة أخرى.',
      hint:'تلميح',hintLabel:'المحطة التالية',correct:'هذه الجولة مرتّبة.',
      review:'أختبر ذاكرتي',tryAgain:'جرّب الإجابة الأخرى.',
      questions:[
        ['إلى أين يتوجّه الحاج بعد غروب شمس يوم عرفة؟',['إلى مزدلفة','إلى منى للمبيت قبل عرفة'],0,'بعد غروب يوم عرفة، يتوجّه الحاج إلى مزدلفة.'],
        ['أيّ طواف يأتي في ختام الرحلة في هذا المثال؟',['طواف الإفاضة','طواف الوداع'],1,'طواف الوداع يكون عند مغادرة مكة لمن يلزمه.']
      ],
      recap:'رتّبت المحطات الثماني',summary:'تذكّرت محطات الذهاب والعودة، وميّزت بين طواف الإفاضة وطواف الوداع.',
      sources:['رحلة الحج · نسك','طواف الوداع · صحيح البخاري'],
      stops:['مكة · الوصول','مِنى · التروية','عرفات','مزدلفة','مِنى · يوم النحر','مكة · طواف الإفاضة','مِنى · أيام التشريق','مكة · طواف الوداع']
    },
    en:{
      title:'Put Hajj stops in order',back:'Back to Hajj',next:'Continue',finish:'Finish lesson',
      intro:'Remember the journey',opening:'Put the cards in the order of the journey we learnt. This is a simple example. Some Eid-day rites may be done in a different order.',
      rounds:['From Makkah to Muzdalifah','From Eid day to the farewell'],
      instruction:'Tap the next card to move it into place.',retry:'This stop belongs in another place. Try again.',
      hint:'Hint',hintLabel:'Next stop',correct:'This round is in order.',
      review:'Test your memory',tryAgain:'Try the other answer.',
      questions:[
        ['Where does the pilgrim go after sunset on the day of Arafat?',['To Muzdalifah','To Mina for the night before Arafat'],0,'After sunset on the day of Arafat, the pilgrim goes to Muzdalifah.'],
        ['Which tawaf closes this example journey?',['Tawaf al-Ifadah','Farewell tawaf'],1,'Pilgrims who are required to do the farewell tawaf do it before leaving Makkah.']
      ],
      recap:'You ordered all eight stops',summary:'You recalled the stops on the journey and recognised Tawaf al-Ifadah and the farewell tawaf.',
      sources:['Hajj journey · Nusuk','Farewell tawaf · Sahih al-Bukhari'],
      stops:['Makkah · Arrival','Mina · Tarwiyah','Arafat','Muzdalifah','Mina · Eid day','Makkah · Tawaf al-Ifadah','Mina · Days of Tashriq','Makkah · Farewell tawaf']
    },
    de:{
      title:'Hadsch-Stationen ordnen',back:'Zurück zur Hadsch',next:'Weiter',finish:'Lektion abschließen',
      intro:'Erinnere dich an die Reise',opening:'Ordne die Karten wie auf der Reise, die du kennengelernt hast. In diesem Beispiel gilt eine mögliche Reihenfolge der Riten am Festtag.',
      rounds:['Von Mekka nach Muzdalifa','Vom Festtag bis zum Abschied'],
      instruction:'Tippe die nächste Karte an, um sie einzuordnen.',retry:'Diese Station kommt an eine andere Stelle. Versuche es noch einmal.',
      hint:'Tipp',hintLabel:'Nächste Station',correct:'Diese Runde ist richtig geordnet.',
      review:'Teste dein Wissen',tryAgain:'Versuche die andere Antwort.',
      questions:[
        ['Wohin ziehen Pilger nach Sonnenuntergang am Tag von Arafat?',['Nach Muzdalifa','Zur Nacht vor Arafat nach Mina'],0,'Nach Sonnenuntergang am Tag von Arafat ziehen die Pilger nach Muzdalifa.'],
        ['Welcher Tawaf beschließt diese Beispielreise?',['Tawaf al-Ifada','Abschiedstawaf'],1,'Pilger, für die der Abschiedstawaf vorgeschrieben ist, machen ihn vor der Abreise aus Mekka.']
      ],
      recap:'Alle acht Stationen sind geordnet',summary:'Du kennst die Stationen der Reise und unterscheidest den Tawaf al-Ifada vom Abschiedstawaf.',
      sources:['Hadsch-Reise · Nusuk','Abschiedstawaf · Sahih al-Buchari'],
      stops:['Mekka · Ankunft','Mina · Tarwiya','Arafat','Muzdalifa','Mina · Festtag','Mekka · Tawaf al-Ifada','Mina · Taschriq-Tage','Mekka · Abschiedstawaf']
    }
  };

  const art=['arrival','mina','arafat','muzdalifah','jamarat','ifadah','tashriq','farewell'];
  const rounds=[[2,0,3,1],[7,5,4,6]];
  const references=['https://hajj.nusuk.sa/Journey','https://sunnah.com/bukhari:1755'];
  const element=(tag,text='',className='')=>Object.assign(document.createElement(tag),{textContent:text,className});
  const sound=cue=>window.HUDHUDSfx?.play(cue);
  function button(text,action,className) {
    const control=element('button',text,className);
    control.type='button';
    control.onclick=action;
    return control;
  }
  function picture(asset,className='ramadan-fast-art') {
    const image=element('img','',className);
    image.src='assets/ramadan/'+asset+'.webp';
    image.alt='';
    image.draggable=false;
    return image;
  }

  window.HUDHUDHajjOrder={open(lang,onClose) {
    if (document.querySelector('.hajj-order[open]')) return;
    if (!Object.hasOwn(copy,lang)) lang='ar';
    const t=copy[lang];
    const numbers=new Intl.NumberFormat(lang,{numberingSystem:lang==='ar'?'arab':'latn'});
    const dialog=element('dialog','','m09-hall-dialog ramadan-fast ramadan-breaks hajj-order');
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
      meter.max=7;
      meter.value=step;
      meter.setAttribute('aria-label',t.title);
      const heading=element('h3',title);
      heading.tabIndex=-1;
      main.replaceChildren(meter,heading,...nodes);
      if (dialog.open) heading.focus({preventScroll:true});
    }
    function unlock(control,cue) {
      sound(cue);
      control.disabled=false;
      control.focus({preventScroll:true});
    }
    function info(text) {
      const status=element('p',text,'hajj-order-status');
      status.setAttribute('role','status');
      return status;
    }
    function intro() {
      render(1,t.intro,picture('hajj-order-intro'),element('p',t.opening),button(t.next,()=>arrange(0),'m36-primary'));
    }
    function arrange(round) {
      const grid=element('div','','hajj-order-cards');
      const status=info(t.instruction);
      const tools=element('div','','hajj-order-controls');
      const offset=round*4;
      let count=0;
      const hint=button(t.hint,()=>{
        status.textContent=t.hintLabel+' · '+t.stops[offset+count];
        sound('page');
      },'m36-slot');
      const next=button(t.next,round===0?()=>arrange(1):()=>review(0),'m36-primary');
      next.disabled=true;
      tools.append(hint,next);

      for(const stop of rounds[round]){
        const card=button('',()=>{
          if(stop!==offset+count){
            status.textContent=t.retry;
            sound('retry');
            return;
          }
          const before=card.getBoundingClientRect();
          grid.insertBefore(card,grid.children[count]);
          count++;
          rank.textContent=numbers.format(offset+count);
          rank.hidden=false;
          card.classList.add('is-ordered');
          card.disabled=true;
          if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
            const after=card.getBoundingClientRect();
            card.animate?.([{transform:'translate('+(before.left-after.left)+'px,'+(before.top-after.top)+'px)'},{transform:'translate(0,0)'}],{duration:230,easing:'ease-out'});
          }
          if(count===rounds[round].length){
            status.textContent=t.correct;
            hint.disabled=true;
            unlock(next,'correct');
          } else {
            status.textContent=t.instruction;
            sound('place');
            grid.querySelector('button:not(:disabled)').focus({preventScroll:true});
          }
        },'m36-slot');
        const rank=element('span','','hajj-order-rank');
        rank.hidden=true;
        card.append(picture('hajj-journey-'+art[stop],'hajj-order-card-photo'),rank,element('span',t.stops[stop]));
        grid.append(card);
      }
      render(round+2,t.rounds[round],grid,status,tools);
    }
    function review(index) {
      const extra={
        ar:['من الصفا إلى المروة ثم العودة إلى الصفا. كم شوطاً قطعت؟',['شوطان','شوط واحد'],0,'كل اتجاه شوط. ينتهي السابع عند المروة.'],
        en:['From Safa to Marwa and back to Safa. How many crossings?',['Two','One'],0,'Each direction counts once. The seventh ends at Marwa.'],
        de:['Von Safa nach Marwa und zurück. Wie viele Wege sind das?',['Zwei','Einer'],0,'Jede Richtung zählt. Der siebte Weg endet bei Marwa.']
      }[lang];
      const [question,labels,right,feedback]=index===2?extra:t.questions[index];
      const status=info(question);
      const choices=element('div','','ramadan-fast-actions');
      const next=button(t.next,index<2?()=>review(index+1):recap,'m36-primary');
      next.disabled=true;
      for(const [choice,label] of labels.entries()){
        choices.append(button(label,()=>{
          if(choice!==right){
            status.textContent=question+' '+t.tryAgain;
            sound('retry');
            return;
          }
          status.textContent=feedback;
          choices.remove();
          unlock(next,'correct');
        },'m36-slot'));
      }
      render(4+index,t.review,picture('hajj-journey-'+['arafat','farewell','sai'][index]),status,choices,next);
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
        window.HUDHUDProgress?.mark('m46');
        dialog.close();
      },'m36-primary');
      render(7,t.recap,picture('hajj-order-intro'),element('p',t.summary),sources,finish);
    }

    intro();
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
