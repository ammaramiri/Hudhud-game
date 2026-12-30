(() => {
  'use strict';
  const actions=['face','arms','head','feet'];
  const mixed=['head','feet','face','arms'];
  const gapTasks=[{missing:'head', options:['feet','head','face']},{missing:'arms', options:['arms','head','feet']}];
  let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
    ar:{
      title:'أراجع وضوئي',back:'إلى موضع الوضوء',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي المرحلة',source:'صفة الوضوء',
      headings:['أراجع وضوئي','أرتّب الصور','ما الخطوة الناقصة؟','ما الخطوة الناقصة؟','أتحقّق من العقب'],
      hints:['أراجع أربع خطوات أساسية من الوضوء كما تعلّمتها.',(isGirl?"المسي الصور بالترتيب. ستنتقل كل صورة إلى مكانها.":"المس الصور بالترتيب. ستنتقل كل صورة إلى مكانها."),(isGirl?"انظري إلى الفراغ. اختاري الصورة التي تكمل الترتيب.":"انظر إلى الفراغ. اختر الصورة التي تكمل الترتيب."),(isGirl?"لاحظي ما يأتي بعد غسل الوجه وقبل مسح الرأس.":"لاحظ ما يأتي بعد غسل الوجه وقبل مسح الرأس."),(isGirl?"في هذا التدريب بقي العقب جافاً. المسي مؤخرة القدم لتتأكدي أن الماء يصل إليها.":"في هذا التدريب بقي العقب جافاً. المس مؤخرة القدم لتتأكد أن الماء يصل إليها.")],
      labels:{face:'أغسل وجهي',arms:'أغسل ذراعيّ',head:'أمسح رأسي',feet:'أغسل قدميّ'},
      missing:'صورة ناقصة',retry:(isGirl?"حاولي مرة أخرى. ابحثي عن":"حاول مرة أخرى. ابحث عن"),good:'أحسنت، هذا هو الترتيب.',heel:'العقب',heelDone:'أحسنت. أحرص على أن يصل الماء إلى العقب عند غسل القدم.'
    },
    en:{
      title:'Review my wudu',back:'Back to the wudu area',next:'Continue',finish:'Finish',source:'How wudu is performed',
      headings:['Review my wudu','Put the pictures in order','Which step is missing?','Which step is missing?','Check the heel'],
      hints:['Review four main steps from the wudu lesson.','Tap the pictures in order. Each picture will move into place.','Find the gap. Choose the picture that completes the sequence.','Look at what comes after washing the face and before wiping the head.','In this exercise the heel is still dry. Tap the back of the foot to check that water reaches it.'],
      labels:{face:'Wash my face',arms:'Wash my arms',head:'Wipe my head',feet:'Wash my feet'},
      missing:'Missing picture',retry:'Try again. Look for',good:'Well done. That is the order.',heel:'Heel',heelDone:'Well done. I make sure water reaches my heel when washing my foot.'
    },
    de:{
      title:'Ich überprüfe mein Wudu',back:'Zum Waschbereich',next:'Weiter',finish:'Abschließen',source:'So wird Wudu durchgeführt',
      headings:['Ich überprüfe mein Wudu','Bilder ordnen','Welcher Schritt fehlt?','Welcher Schritt fehlt?','Die Ferse prüfen'],
      hints:['Wiederhole vier wichtige Schritte aus der Wudu-Lektion.','Tippe auf die Bilder in der richtigen Reihenfolge. Jedes Bild rückt an seinen Platz.','Schau auf die Lücke. Wähle das Bild, das die Reihenfolge ergänzt.','Was kommt nach dem Waschen des Gesichts und vor dem Streichen über den Kopf?', 'In dieser Übung ist die Ferse noch trocken. Tippe auf die Rückseite des Fußes, damit das Wasser auch dorthin gelangt.'],
      labels:{face:'Gesicht waschen',arms:'Arme waschen',head:'Über den Kopf streichen',feet:'Füße waschen'},
      missing:'Fehlendes Bild',retry:'Versuche es erneut. Suche nach',good:'Gut gemacht. Das ist die Reihenfolge.',heel:'Ferse',heelDone:'Gut gemacht. Beim Waschen des Fußes achte ich darauf, dass das Wasser die Ferse erreicht.'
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
  function picture(name) {
    const img=el('img');
    img.src='assets/m05/'+name+'.webp';
    img.alt='';
    return img;
  }
  function effect(node,name) {
    window.HUDHUDSfx?.play(name);
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      node.animate?.([{opacity:.55,transform:'scale(.96)'},{opacity:1,transform:'scale(1)'}],{duration:280,easing:'ease-out'});
  }
  window.HUDHUDM05={open({lang='ar',onClose}={}) {
    if(document.querySelector('.m05-dialog[open]'))return;
    if(!Object.hasOwn(copy,lang))lang='ar';
    const t=copy[lang];
    const dialog=el('dialog','','l05-dialog l04-dialog h11-dialog m05-dialog');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    let step=0;
    function advance() {
      if(step===4) {
        window.HUDHUDProgress?.mark('m05');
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
      progress.max=4;
      progress.value=step;
      progress.setAttribute('aria-label',t.title);
      header.append(button(t.back,()=>dialog.close()),el('strong',t.title),progress);
      const main=el('main','','m05-main');
      const panel=el('section','','l05-panel');
      const heading=el('h1',t.headings[step]);
      heading.tabIndex=-1;
      const feedback=el('p','','l05-text');
      feedback.setAttribute('role','status');
      const next=button(step===4?t.finish:t.next,advance,'l05-primary');
      next.disabled=step>0;
      const done=message=>{feedback.textContent=message;next.disabled=false;next.focus();};
      const card=(id,fn)=>{
        const node=button('',fn,'l05-back m05-card');
        node.append(picture(id),el('span',t.labels[id]));
        return node;
      };
      panel.append(heading,el('p',t.hints[step],'l05-text'));
      if(step===0||step===4) {
        const art=el('div','','l04-art h11-art');
        const scene=el('div','','m05-scene');
        scene.append(picture(step===0?'intro':'heel'));
        if(step===4) {
          const spot=button(t.heel,()=>{
            spot.disabled=true;
            scene.classList.add('m05-heel-wet');
            effect(scene,'water');
            done(t.heelDone);
          },'m05-heel');
          scene.append(spot);
        }
        art.append(scene);
        main.append(art);
      } else if(step===1) {
        const slots=el('ol','','m05-slots');
        for(let i=0;i<actions.length;i++)slots.append(el('li'));
        const options=el('div','','m05-options');
        let placed=0;
        for(const id of mixed) {
          const option=card(id,()=>{
            if(id!==actions[placed]) {
              feedback.textContent=HUDHUDQuiz.hint(feedback,'wash',{ar:'ما الخطوة المناسبة هنا؟',de:'Welcher Schritt passt hier?',en:'Which step fits here?'}[lang],lang,placed);
              return;
            }
            const slot=slots.children[placed++];
            slot.append(picture(id),el('span',t.labels[id]));
            effect(slot,'tap');
            option.disabled=true;
            feedback.textContent='';
            if(placed===actions.length)done(t.good);
            else Array.from(options.children).find(candidate=>!candidate.disabled)?.focus();
          });
          options.append(option);
        }
        panel.append(slots,options);
      } else {
        const {missing,options:choices}=gapTasks[step-2];
        const slots=el('ol','','m05-slots');
        const options=el('div','','m05-options m05-options-three');
        let destination;
        for(const id of actions) {
          const slot=el('li');
          if(id===missing) {
            destination=slot;
            slot.textContent=t.missing;
          } else slot.append(picture(id),el('span',t.labels[id]));
          slots.append(slot);
        }
        for(const id of choices)options.append(card(id,()=>{
          if(id!==missing) {
            feedback.textContent=HUDHUDQuiz.hint(feedback,'wash',{ar:'ما الخطوة المناسبة هنا؟',de:'Welcher Schritt passt hier?',en:'Which step fits here?'}[lang],lang,missing);
            return;
          }
          destination.replaceChildren(picture(id),el('span',t.labels[id]));
          effect(destination,'tap');
          for(const node of options.children)node.disabled=true;
          done(t.good);
        }));
        panel.append(slots,options);
      }
      if(step===4) {
      }
      panel.append(feedback,next);
      main.append(panel);
      shell.append(header,main);
      dialog.replaceChildren(shell);
      if(dialog.open)heading.focus({preventScroll:true});
    }
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});
    document.body.append(dialog);
    render();
    dialog.showModal();
  }};
})();
