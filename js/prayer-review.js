(() => {
  'use strict';
  const rounds=[
    {prayer:['الفجر','Fajr','Fadschr'], cards:[['before',2]]},
    {prayer:['الظهر','Dhuhr','Dhuhr'], cards:[['before',4],['after',2]]},
    {prayer:['العصر','Asr','Asr'], cards:[]},
    {prayer:['المغرب','Maghrib','Maghrib'], cards:[['after',2]]},
    {prayer:['العشاء','Isha','Ischa'], cards:[['after',2]]}
  ];
  let languages;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
languages={
    ar:{
      index:0,title:'السنن الرواتب',back:'إلى قاعة الصلاة',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي الدرس',source:'المصدر',
      intro:'الراتبة صلاة سنّة أستطيع أن أصلّيها قرب وقت الفرض. أضع بطاقة السنّة في مكانها.',
      before:'قبل الفرض',after:'بعد الفرض',obligatory:'الفرض',unit:'ركعات',
      place:'أين أضع هذه البطاقة؟',correct:'وضعت البطاقة في مكانها.',retry:(isGirl?"جرّبي المكان الآخر.":"جرّب المكان الآخر."),
      asr:'في الرواتب الاثنتي عشرة التي نتعلّمها اليوم، لا توجد بطاقة للعصر.',
      noCard:(isGirl?"أكملي بلا بطاقة":"أكمل بلا بطاقة"),summary:'رتّبت ١٢ ركعة من السنن الرواتب خلال اليوم.'
    },
    en:{
      index:1,title:'Regular Sunnah prayers',back:'Back to prayer hall',next:'Continue',finish:'Finish lesson',source:'Source',
      intro:'A regular Sunnah prayer is a voluntary prayer I can pray close to an obligatory prayer. Put its card in the right place.',
      before:'Before the obligatory prayer',after:'After the obligatory prayer',obligatory:'Obligatory prayer',unit:'rakʿahs',
      place:'Where does this card go?',correct:'The card is in the right place.',retry:'Try the other place.',
      asr:'There is no Asr card in the twelve Sunnah units we are learning today.',
      noCard:'Continue without a card',summary:'You placed the 12 regular Sunnah units for the day.'
    },
    de:{
      index:2,title:'Regelmäßige Sunna-Gebete',back:'Zum Gebetssaal',next:'Weiter',finish:'Lektion abschließen',source:'Quelle',
      intro:'Ein regelmäßiges Sunna-Gebet ist ein freiwilliges Gebet vor oder nach einem Pflichtgebet. Lege seine Karte an die richtige Stelle.',
      before:'Vor dem Pflichtgebet',after:'Nach dem Pflichtgebet',obligatory:'Pflichtgebet',unit:'Rakʿāt',
      place:'Wohin gehört diese Karte?',correct:'Die Karte liegt richtig.',retry:'Versuche es an der anderen Stelle.',
      asr:'Bei den zwölf Sunna-Rakʿāt, die wir heute lernen, gibt es keine Asr-Karte.',
      noCard:'Ohne Karte weiter',summary:'Du hast die 12 regelmäßigen Sunna-Rakʿāt des Tages zugeordnet.'
    }
  };
});


  function element(tag,text='',className='') {
    return Object.assign(document.createElement(tag),{textContent:text,className});
  }
  function button(label,action,className='') {
    const node=element('button',label,className);
    node.type='button';
    node.onclick=action;
    return node;
  }

  window.HUDHUDM36={open({lang='ar',onClose}={}) {
    if(document.querySelector('.m36-dialog[open]')) return;
    if(!Object.hasOwn(languages,lang)) lang='ar';
    const t=languages[lang];
    const numbers=new Intl.NumberFormat(lang==='ar'?'ar-EG':lang);
    const dialog=element('dialog','','m09-hall-dialog m36-dialog');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    const header=element('header','','m09-hall-head');
    header.append(button(t.back,()=>dialog.close()),element('h2',t.title));
    const main=element('main','','m36-main');
    const art=element('img','','m36-art');
    art.src='assets/m36/study.webp';
    art.alt='';
    dialog.append(header,art,main);
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});

    const unitLabel=count=>lang==='ar'&&count===2?'ركعتان':numbers.format(count)+' '+t.unit;
    function card(count){
      const node=element('span',unitLabel(count),'m36-card');
      const dots=element('span','','m36-dots');
      dots.setAttribute('aria-hidden','true');
      for(let i=0;i<count;i++) dots.append(element('span'));
      node.append(dots);
      return node;
    }
    function summary(){
      const finish=button(t.finish,()=>{window.HUDHUDProgress?.mark('m36');dialog.close();},'m36-primary');
      main.replaceChildren(element('h3',t.summary),finish);
      finish.focus();
    }
    function round(index){
      const {prayer,cards}=rounds[index];
      const heading=element('h3',prayer[t.index]);
      const progress=element('progress');
      progress.max=rounds.length;
      progress.value=index+1;
      progress.setAttribute('aria-label',t.title);
      const next=button(cards.length?t.next:t.noCard,()=>index+1===rounds.length?summary():round(index+1),'m36-primary');
      main.replaceChildren(progress,heading);
      if(!cards.length){
        main.append(element('p',t.asr),next);
        next.focus();
        return;
      }
      const feedback=element('p','','m36-feedback');
      feedback.setAttribute('role','status');
      const tray=element('div','','m36-tray');
      const board=element('div','','m36-board');
      const placed={};
      let current=0;
      const slots={
        before:button(t.before,()=>place('before'),'m36-slot'),
        after:button(t.after,()=>place('after'),'m36-slot')
      };
      const obligatory=element('div',t.obligatory,'m36-obligatory');
      board.append(slots.before,obligatory,slots.after);
      next.disabled=true;
      function place(side){
        const [expected,count]=cards[current];
        if(side!==expected){
          feedback.textContent=HUDHUDQuiz.hint(feedback,'sunna',t.retry,lang,current);
          return;
        }
        placed[side]=true;
        slots[side].append(card(count));
        slots[side].disabled=true;
        feedback.textContent=t.correct;
        current++;
        tray.replaceChildren();
        const remaining=cards[current];
        if(remaining){
          tray.append(card(remaining[1]));
          const other=side==='before'?'after':'before';
          slots[other].focus();
        }else{
          for(const [key,slot] of Object.entries(slots)) if(!placed[key]) slot.disabled=true;
          next.disabled=false;
          next.focus();
        }
      }
      tray.append(card(cards[0][1]));
      main.append(element('p',index===0?t.intro:t.place),tray,board,feedback,next);
      slots.before.focus();
    }
    document.body.append(dialog);
    round(0);
    dialog.showModal();
  }};
})();
