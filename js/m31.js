(() => {
  'use strict';
  const steps = [
    {art:'miswak',source:0}, {art:'hands',source:1}, {art:'feet',source:2},
    {art:'drops',source:3}, {art:'finish',source:4}
  ];
  const links = ['https://dorar.net/h/tahxJCje/osoul','https://sunnah.com/bukhari:159','https://sunnah.com/bukhari:168','https://sunnah.com/bukhari:157','https://sunnah.com/muslim:234b'];
  let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
    ar:{
      title:'سنن الوضوء · مرحلة إضافية',back:'إلى تدريب الوضوء',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي المرحلة',source:'المصدر',done:'أحسنت، أكملت هذه الخطوة.',retry:'أبدأ باليمين.',intro:'أكتشف أعمالاً مستحبّة في الوضوء، وأتدرّب عليها خطوة خطوة.',
      steps:[
        ['أستعمل السواك',(isGirl?"المسي السواك لتتعرّفي إليه. السواك مستحب عند الوضوء.":"المس السواك لتتعرّف إليه. السواك مستحب عند الوضوء."),'أكتشف السواك'],
        ['أغسل كفّيّ أولاً',(isGirl?"اسحبي فوق الكفّين أو اضغطي على الصورة. من السنّة غسل الكفّين في بداية الوضوء ثلاثاً.":"اسحب فوق الكفّين أو اضغط على الصورة. من السنّة غسل الكفّين في بداية الوضوء ثلاثاً."),'أغسل كفّيّ'],
        ['أبدأ باليمين',(isGirl?"اختاري القدم اليمنى أولاً، ثم اليسرى. من السنّة أن أبدأ باليمين عند غسل القدمين.":"اختر القدم اليمنى أولاً، ثم اليسرى. من السنّة أن أبدأ باليمين عند غسل القدمين."),'اليمنى','اليسرى'],
        ['أغسل ثلاث مرات',(isGirl?"المسي القطرات بالترتيب. غسل الوجه والذراعين والقدمين ثلاثاً من السنّة، وتكفي غسلة واحدة إذا عمّ الماء العضو.":"المس القطرات بالترتيب. غسل الوجه والذراعين والقدمين ثلاثاً من السنّة، وتكفي غسلة واحدة إذا عمّ الماء العضو."),'غسلة'],
        ['أذكر الله بعد الوضوء','أقول: أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمداً عبده ورسوله.',(isGirl?"أظهري الذكر":"أظهر الذكر")]
      ],
      quiz:['غسلت وجهي كله مرة واحدة. هل تكفي هذه الغسلة؟','نعم، تكفي إذا عمّ الماء وجهي','لا، يجب أن أغسله ثلاثاً','غسل الوجه مرة واحدة يكفي إذا عمّه الماء. تكرار الغسل ثلاثاً من السنّة.']
    },
    en:{
      title:'Sunnahs of wudu · Optional activity',back:'Back to wudu practice',next:'Continue',finish:'Finish',source:'Source',done:'You completed this step.',retry:'Start with the right.',intro:'Explore recommended acts of wudu and practise them one step at a time.',
      steps:[
        ['Use a miswak','Tap the miswak to discover it. Using a miswak with wudu is recommended.','Discover the miswak'],
        ['Wash my hands first','Swipe over the hands or tap the picture. Washing the hands three times at the start is a sunnah.','Wash my hands'],
        ['Start with the right','Choose the right foot first, then the left. Starting with the right when washing the feet is a sunnah.','Right','Left'],
        ['Wash three times','Tap the drops in order. Washing the face, arms and feet three times is a sunnah. One complete wash is enough.','Wash'],
        ['Remember Allah after wudu','I bear witness that none has the right to be worshipped except Allah alone, without partner, and that Muhammad is His servant and messenger.','Reveal the remembrance']
      ],
      quiz:['I washed my whole face once. Is that enough?','Yes, if water reached my whole face','No, I have to wash it three times','Washing the whole face once is enough. Washing it three times is a sunnah.']
    },
    de:{
      title:'Sunna beim Wudu · Freiwillige Aufgabe',back:'Zur Wudu-Übung',next:'Weiter',finish:'Abschließen',source:'Quelle',done:'Du hast diesen Schritt geschafft.',retry:'Beginne rechts.',intro:'Entdecke empfohlene Handlungen beim Wudu und übe sie Schritt für Schritt.',
      steps:[
        ['Den Miswak verwenden','Tippe auf den Miswak. Seine Verwendung beim Wudu ist empfohlen.','Miswak entdecken'],
        ['Zuerst die Hände waschen','Streiche über die Hände oder tippe auf das Bild. Dreimaliges Händewaschen zu Beginn gehört zur Sunna.','Hände waschen'],
        ['Rechts beginnen','Wähle zuerst den rechten Fuß, dann den linken. Beim Waschen der Füße rechts zu beginnen gehört zur Sunna.','Rechts','Links'],
        ['Dreimal waschen','Tippe die Tropfen der Reihe nach an. Gesicht, Arme und Füße dreimal zu waschen gehört zur Sunna. Ein vollständiges Waschen genügt.','Waschgang'],
        ['Nach dem Wudu Allah gedenken','Ich bezeuge, dass niemand außer Allah allein ohne Teilhaber das Recht hat, angebetet zu werden, und dass Muhammad Sein Diener und Gesandter ist.','Gedenken anzeigen']
      ],
      quiz:['Ich habe mein ganzes Gesicht einmal gewaschen. Genügt das?','Ja, wenn das Wasser das ganze Gesicht erreicht hat','Nein, ich muss es dreimal waschen','Das ganze Gesicht einmal zu waschen genügt. Dreimaliges Waschen gehört zur Sunna.']
    }
  };
});

  function el(tag,text='',cls='') {
    const node=document.createElement(tag);
    node.textContent=text;
    node.className=cls;
    return node;
  }
  function button(text,action,cls='l05-back') {
    const node=el('button',text,cls);
    node.type='button';
    node.addEventListener('click',action);
    return node;
  }
  const dhikr='أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ';
  window.HUDHUDM31={open({lang='ar',onClose}={}) {
    if(document.querySelector('.m31-dialog[open]')) return;
    if(!Object.hasOwn(copy,lang))lang='ar';
    const t=copy[lang], number=new Intl.NumberFormat(lang==='ar'?'ar-u-nu-arab':lang);
    const dialog=el('dialog','','l05-dialog l04-dialog h11-dialog m31-dialog');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    let step=-1;
    function advance() {
      if(step===steps.length) {
        // Optional extension of M04, with no second reward.
        window.HUDHUDProgress.mark('m31');
        dialog.close();
        return;
      }
      step++;
      render();
    }
    function render() {
      const shell=el('div','','l05-shell');
      const header=el('header');
      const progress=el('progress','','l04-progress');
      progress.max=steps.length+1;
      progress.value=step+1;
      progress.setAttribute('aria-label',t.title);
      header.append(button(t.back,()=>dialog.close()),el('strong',t.title),progress);
      const main=el('main');
      const scene=el('div','','l04-art h11-art');
      const picture=el('img');
      picture.alt='';
      picture.src=step>=0&&step<4?'assets/m31/'+steps[step].art+'.webp':'assets/m06/fountain.webp';
      const panel=el('section','','l05-panel');
      const heading=el('h1',t.steps[step]?.[0]??(step<0?t.title:t.quiz[0]));
      heading.tabIndex=-1;
      const feedback=el('p','','l05-text');
      feedback.setAttribute('role','status');
      const next=button(step===steps.length?t.finish:t.next,advance,'l05-primary');
      next.disabled=step>=0;
      const done=(message=t.done)=>{feedback.textContent=message;next.disabled=false;};
      function effect(kind) {
        window.HUDHUDSfx?.play(kind);
        picture.getAnimations?.().forEach(a=>a.cancel());
        if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
          picture.animate([{transform:'scale(1)'},{transform:'scale(1.05)'},{transform:'scale(1)'}],{duration:480});
      }
      scene.append(picture);
      panel.append(heading);
      if(step<0)panel.append(el('p',t.intro,'l05-text'));
      else if(step===steps.length) {
        const right=button(t.quiz[1],()=>{
          right.disabled=wrong.disabled=true;
          done(t.quiz[3]);
        });
        const wrong=button(t.quiz[2],()=>{feedback.textContent=t.quiz[3];});
        panel.append(right,wrong);
      } else {
        const [,instruction,label,other]=t.steps[step];
        if(step!==4)panel.append(el('p',instruction,'l05-text'));
        if(step===0||step===1) {
          let count=0, start=null, dragged=false;
          const need=step===0?1:3;
          const wash=()=>{
            if(count>=need)return;
            count++;
            effect(step===0?'cloth':'water');
            feedback.textContent=number.format(count)+' / '+number.format(need);
            if(count===need)done();
          };
          const target=button(label,event=>{
            if(event.detail!==0&&dragged)return;
            wash();
          },'m34-image-button m31-touch');
          target.setAttribute('aria-label',label);
          target.append(picture);
          scene.replaceChildren(target);
          if(step===1) {
            target.addEventListener('pointerdown',event=>{
              if(!event.isPrimary||event.button!==0)return;
              start=event.clientX;
              dragged=false;
              target.setPointerCapture(event.pointerId);
            });
            target.addEventListener('pointercancel',()=>{start=null;});
            target.addEventListener('pointerup',event=>{
              if(start!==null&&Math.abs(event.clientX-start)>25) {
                dragged=true;
                wash();
              }
              start=null;
            });
          }
        } else if(step===2) {
          const options=el('div','','m31-targets');
          const right=button(label,()=>{effect('water');right.disabled=true;right.setAttribute('aria-pressed','true');feedback.textContent='';});
          const left=button(other,()=>{
            if(!right.disabled){feedback.textContent=t.retry;return;}
            effect('water');left.disabled=true;left.setAttribute('aria-pressed','true');done();
          });
          left.style.left='37%';
          right.style.left='64%';
          options.append(left,right);
          scene.classList.add('m31-target-scene');
          scene.append(options);
        } else if(step===3) {
          const options=el('div','','m31-targets');
          for(let index=0;index<3;index++) {
            const drop=button(number.format(index+1),()=>{
              effect('water');
              drop.disabled=true;
              drop.setAttribute('aria-pressed','true');
              if(options.children[index+1])options.children[index+1].disabled=false;
              else done();
            });
            drop.disabled=index>0;
            drop.style.left=(36+index*14)+'%';
            drop.setAttribute('aria-label',label+' '+number.format(index+1));
            options.append(drop);
          }
          scene.classList.add('m31-target-scene','m31-drop-scene');
          scene.append(options);
        } else {
          const verse=el('p',dhikr,'h11-words hh-sacred');
          verse.lang='ar';verse.dir='rtl';
          verse.hidden=true;
          const note=el('p',lang==='ar'?'':instruction,'l05-text');
          note.hidden=true;
          const reveal=button(label,()=>{verse.hidden=false;note.hidden=lang==='ar';reveal.disabled=true;done();});
          panel.append(reveal,verse,note);
        }
      }
      panel.append(feedback,next);
      main.append(scene,panel);
      shell.append(header,main);
      dialog.replaceChildren(shell);
      if(dialog.open)heading.focus({preventScroll:true});
    }
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});
    document.body.append(dialog);
    render();
    dialog.showModal();
    dialog.querySelector('h1').focus({preventScroll:true});
  }};
})();
