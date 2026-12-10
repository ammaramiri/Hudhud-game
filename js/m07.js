(() => {
  'use strict';
  const copy = {
    ar:['لا أسرف في ماء الوضوء','إلى موضع الوضوء','أفتح قليلاً','أفتح كثيراً','أغلق الصنبور','أغسل','ابدأ بتدفّق خفيف يكفي للغسل.','الماء أكثر مما تحتاج. خفّف التدفّق.','الماء يكفي. المس اليدين لتتدرّب على الغسل.','انتهيت من الغسل. أغلق الصنبور.','أغلقت الماء بعد أن انتهيت.','أجرّب موقفاً آخر','وجدت الصنبور مفتوحاً بقوة. خفّف الماء قبل الغسل.','أنهي الدرس','المصدر','افتح قليلاً، واغسل جيداً، وأغلق الصنبور حين تنتهي.'],
    en:['Save water during wudu','Back to the wudu area','Open a little','Open wide','Close the tap','Wash','Start with a gentle flow that is enough to wash.','More water than you need. Turn the flow down.','There is enough water. Tap the hands to practise washing.','You are done washing. Turn off the tap.','You turned off the water when you finished.','Try another situation','You found the tap running strongly. Turn it down before washing.','Finish','Source','Open a little, wash well, then close the tap.'],
    de:['Wasser beim Wudu sparen','Zum Waschbereich','Etwas öffnen','Weit öffnen','Hahn schließen','Waschen','Beginne mit einem sanften Wasserstrahl, der zum Waschen reicht.','Das ist mehr Wasser als nötig. Drehe den Hahn etwas zu.','Das Wasser reicht. Tippe auf die Hände, um das Waschen zu üben.','Du bist fertig. Schließe den Wasserhahn.','Du hast den Hahn nach dem Waschen geschlossen.','Eine weitere Situation üben','Der Hahn läuft schon stark. Drehe ihn vor dem Waschen etwas zu.','Abschließen','Quelle','Etwas öffnen, gründlich waschen und den Hahn danach schließen.']
  };
  function element(tag,label='',cls='') {
    const node=document.createElement(tag);
    node.textContent=label;
    node.className=cls;
    return node;
  }
  function button(label,action,cls='l05-back') {
    const node=element('button',label,cls);
    node.type='button';
    node.addEventListener('click',action);
    return node;
  }
  window.HUDHUDM07={open({lang='ar',onClose}={}) {
    if(document.querySelector('.m07-dialog[open]'))return;
    if(!Object.hasOwn(copy,lang))lang='ar';
    const [title,back,low,high,off,wash,start,tooMuch,ready,stop,done,again,second,finish,source,summary]=copy[lang];
    const dialog=element('dialog','','l05-dialog l04-dialog h11-dialog m07-dialog');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',title);
    let flow=0, washed=false, round=1;
    const shell=element('div','','l05-shell');
    const header=element('header');
    const progress=element('progress','','l04-progress');
    progress.max=2;
    progress.setAttribute('aria-label',title);
    header.append(button(back,()=>dialog.close()),element('strong',title),progress);
    const main=element('main');
    const art=element('div','','l04-art h11-art');
    const scene=element('div','','m07-scene');
    const img=element('img');
    img.src='assets/m06/fountain-off.webp';
    img.alt='';
    const stream=element('span','','m07-stream');
    stream.setAttribute('aria-hidden','true');
    const hand=button(wash,()=>{
      if(flow!==1||washed)return;
      washed=true;
      window.HUDHUDSfx?.play('water');
      if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        stream.animate([{opacity:.55},{opacity:1},{opacity:.65}],{duration:480});
      update();
      controls[0].focus();
    },'m07-wash');
    scene.append(img,stream,hand);
    art.append(scene);
    const panel=element('section','','l05-panel');
    const heading=element('h1',title);
    const status=element('p','','l05-text');
    status.setAttribute('role','status');
    const controls=[
      button(off,()=>change(0)),
      button(low,()=>change(1)),
      button(high,()=>change(2))
    ];
    const group=element('div','','m07-controls');
    group.append(...controls);
    const lesson=element('p',summary,'l05-text');
    const ref=element('a',source,'l04-verse');
    ref.href='https://sunnah.com/bukhari:201';
    ref.target='_blank';
    ref.rel='noopener';
    const next=button(again,()=>{
      if(!washed||flow!==0)return;
      if(round===1) {
        round=2;
        washed=false;
        flow=2;
        update();
        controls[1].focus();
      } else {
        window.HUDHUDProgress?.mark('m07');
        dialog.close();
      }
    },'l05-primary');
    panel.append(heading,status,group,lesson,ref,next);
    main.append(art,panel);
    shell.append(header,main);
    dialog.append(shell);
    function change(value) {
      flow=value;
      if(value>0)window.HUDHUDSfx?.play('water');
      update();
      if(value===0&&washed)next.focus();
    }
    function update() {
      const completed=washed&&flow===0;
      scene.dataset.flow=String(flow);
      hand.hidden=flow!==1||washed;
      controls.forEach((control,i)=>{
        control.setAttribute('aria-pressed',String(i===flow));
        control.disabled=i===flow||(washed&&i!==0);
      });
      progress.value=completed?round:round-1;
      lesson.hidden=round!==2||!completed;
      next.hidden=!completed;
      next.textContent=round===1?again:finish;
      status.textContent=completed?done:washed?stop:flow===1?ready:flow===2?(round===2?second:tooMuch):start;
    }
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});
    document.body.append(dialog);
    update();
    dialog.showModal();
  }};
})();
