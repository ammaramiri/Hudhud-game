(() => {
  'use strict';
  const pictures=['enter','hall','court','exit'];
  const prayers={0:'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',3:'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ'};
  let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
    ar:{
      title:'آداب المسجد',back:'إلى المسجد',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي الزيارة',source:'المصدر',retry:(isGirl?"حاولي مرة أخرى.":"حاول مرة أخرى."),
      rows:[
        ['أدخل المسجد',(isGirl?"المسي الباب واقرئي دعاء الدخول.":"المس الباب واقرأ دعاء الدخول."),'أدخل بهدوء','أدخل بهدوء.',''],
        ['أحافظ على هدوء المسجد','المصلّون يستعدّون للصلاة. ماذا أفعل؟','أمشي بهدوء وأخفض صوتي','أحافظ على هدوء المكان حتى لا أشوّش عليهم.','أركض وأنادي بصوت عالٍ'],
        ['أحافظ على نظافة الساحة','وجدت ورقة على الأرض بالقرب من السلّة. ماذا أفعل؟','أضع الورقة في السلّة','هكذا تبقى الساحة نظيفة لمن يأتي بعدي.','أتركها في طريق الناس'],
        ['أخرج من المسجد',(isGirl?"المسي الباب واقرئي دعاء الخروج.":"المس الباب واقرأ دعاء الخروج."),'أخرج بهدوء',(isGirl?"انتهت الزيارة. تذكّري دعاء الخروج عند الباب.":"انتهت الزيارة. تذكّر دعاء الخروج عند الباب."),'']
      ],
      quiz:['أيّ دعاء أقول عند الخروج؟','اللهم إني أسألك من فضلك','اللهم افتح لي أبواب رحمتك',(isGirl?"هذا دعاء الدخول. جرّبي مرة أخرى.":"هذا دعاء الدخول. جرّب مرة أخرى."),'أحسنت. عند الخروج أسأل الله من فضله.']
    },
    en:{
      title:'Mosque manners',back:'Back to the mosque',next:'Continue',finish:'Finish the visit',source:'Source',retry:'Try again.',
      rows:[
        ['Enter the mosque','Tap the door and read the supplication for entering.','Enter calmly','I enter calmly.','O Allah, open the doors of Your mercy for me.'],
        ['Keep the mosque quiet','People are preparing to pray. What should I do?','Walk calmly and lower my voice','I keep the mosque quiet so I do not disturb them.','Run and call out loudly'],
        ['Keep the courtyard clean','There is paper on the ground near the bin. What should I do?','Put the paper in the bin','The courtyard stays clean for the next person.','Leave it in people’s way'],
        ['Leave the mosque','Tap the door and read the supplication for leaving.','Leave calmly','The visit is over. Remember the supplication at the door.','O Allah, I ask You of Your bounty.']
      ],
      quiz:['What do I say when leaving?','O Allah, I ask You of Your bounty','O Allah, open the doors of Your mercy for me','That is the supplication for entering. Try again.','Well done. When leaving, I ask Allah of His bounty.']
    },
    de:{
      title:'Verhalten in der Moschee',back:'Zur Moschee',next:'Weiter',finish:'Besuch abschließen',source:'Quelle',retry:'Versuche es erneut.',
      rows:[
        ['Die Moschee betreten','Tippe auf die Tür und lies das Bittgebet beim Betreten.','Ruhig eintreten','Ich trete ruhig ein.','O Allah, öffne mir die Tore Deiner Barmherzigkeit.'],
        ['In der Moschee leise sein','Andere bereiten sich auf das Gebet vor. Was tust du?','Ruhig gehen und leise sprechen','Ich halte es ruhig und störe die anderen beim Gebet nicht.','Rennen und laut rufen'],
        ['Den Hof sauber halten','Ein Stück Papier liegt neben dem Abfalleimer. Was tust du?','Das Papier in den Eimer werfen','So bleibt der Hof für die nächsten Besucher sauber.','Es auf dem Weg liegen lassen'],
        ['Die Moschee verlassen','Tippe auf die Tür und lies das Bittgebet beim Verlassen.','Ruhig hinausgehen','Der Besuch ist zu Ende. Denk an das Bittgebet beim Hinausgehen.','O Allah, ich bitte Dich um Deine Gunst.']
      ],
      quiz:['Was sage ich beim Verlassen?','O Allah, ich bitte Dich um Deine Gunst','O Allah, öffne mir die Tore Deiner Barmherzigkeit','Das ist das Bittgebet beim Betreten. Versuche es erneut.','Gut gemacht. Beim Verlassen bitte ich Allah um Seine Gunst.']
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
  window.HUDHUDM01={open({lang='ar',onClose}={}) {
    if(document.querySelector('.m01-dialog[open]'))return;
    if(!Object.hasOwn(copy,lang))lang='ar';
    const t=copy[lang];
    const dialog=el('dialog','','l05-dialog l04-dialog h11-dialog m01-dialog');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    let step=0;
    const cases={
     ar:[['دخلت على وضوء قبل الإقامة وعندي وقت. ماذا أفعل قبل الجلوس؟','أصلّي ركعتين تحية المسجد','أجلس مباشرة','من السنّة أن أصلّي ركعتين قبل الجلوس.'],['أُقيمت صلاة الفرض عندما دخلت. ماذا أفعل؟','أنضمّ إلى الفريضة','أبدأ صلاة نافلة','إذا أُقيمت الصلاة أبدأ مع الجماعة ولا أشرع في نافلة.']],
     en:[['I arrive with wudu well before the iqamah. What do I do before sitting?','Pray two units to greet the mosque','Sit straight away','It is Sunnah to pray two units before sitting.'],['The iqamah has begun as I enter. What do I do?','Join the obligatory prayer','Start an extra prayer','Once the iqamah begins, join the obligatory prayer.']],
     de:[['Ich komme mit Wudu früh vor der Iqama. Was mache ich vor dem Hinsetzen?','Zwei Einheiten zur Begrüßung der Moschee beten','Mich sofort setzen','Zwei Einheiten vor dem Hinsetzen sind Sunna.'],['Beim Eintreten beginnt die Iqama. Was tue ich?','Am Pflichtgebet teilnehmen','Ein freiwilliges Gebet beginnen','Ab der Iqama beginne ich kein freiwilliges Gebet.']]
    }[lang];
    function advance() {
      if(step===4) {
        window.HUDHUDProgress?.mark('m01');
        dialog.close();
        return;
      }
      step=step===0?5:step===6?1:step+1;
      render();
    }
    function render() {
      const row=t.rows[step]??t.quiz;
      const shell=el('div','','l05-shell');
      const header=el('header');
      const progress=el('progress','','l04-progress');
      progress.max=7;
      progress.value=[1,4,5,6,7,2,3][step];
      progress.setAttribute('aria-label',t.title);
      header.append(button(t.back,()=>dialog.close()),el('strong',t.title),progress);
      const main=el('main','','m01-main');
      const panel=el('section','','l05-panel');HUDHUDQuiz.mix(panel,'button.l05-back');
      const heading=el('h1',row[0]);
      heading.tabIndex=-1;
      const feedback=el('p','','l05-text');
      feedback.setAttribute('role','status');
      const next=button(step===4?t.finish:t.next,advance,'l05-primary');
      next.disabled=true;
      const done=message=>{feedback.textContent=message;next.disabled=false;next.focus();};
      panel.append(heading);
      if(step>4){
        const [q,yes,no,why]=cases[step-5];
        heading.textContent=q;
        const art=el('div','','l04-art h11-art');
        const image=el('img');image.alt='';
        image.src=step===5?'assets/m06/next.webp'+window.HHAssetQuery:'assets/m14/standing.webp';
        art.append(image);main.append(art);
        const right=button(yes,()=>{right.disabled=wrong.disabled=true;done(why)});
        const wrong=button(no,()=>{feedback.textContent=HUDHUDQuiz.hint(feedback,(step>4?"iqama":step===1?"quiet":"tidy"),t.retry,lang,0)});
        if(step===5)panel.append(right,wrong);else panel.append(wrong,right);
      }else if(step<4) {
        const art=el('div','','l04-art h11-art');
        const image=el('img');
        image.src='assets/m01/'+pictures[step]+'.webp';
        image.alt='';
        const [,,label,success,other]=row;
        panel.append(el('p',row[1],'l05-text'));
        if(prayers[step]) {
          const prayer=el('p',prayers[step],'h11-words hh-sacred');
          prayer.lang='ar';prayer.dir='rtl';prayer.hidden=true;
          const translation=el('p',lang==='ar'?'':other,'l05-text');
          translation.hidden=true;
          const door=button('',()=>{
            door.disabled=true;
            prayer.hidden=false;
            translation.hidden=lang==='ar';
            if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
              image.animate?.([{opacity:.65},{opacity:1}],{duration:420});
            done(success);
          },'m34-image-button m01-door');
          door.setAttribute('aria-label',label);
          door.append(image,el('span',label,'m01-door-label'));
          art.append(door);
          panel.append(prayer,translation);
        } else {
          art.append(image);
          const right=button(label,()=>{
            right.disabled=wrong.disabled=true;
            right.setAttribute('aria-pressed','true');
            window.HUDHUDSfx?.play('tap');
            done(success);
          });
          const wrong=button(other,()=>{feedback.textContent=HUDHUDQuiz.hint(feedback,(step>4?"iqama":step===1?"quiet":"tidy"),t.retry,lang,0);});
          panel.append(wrong,right);
        }
        main.append(art);
      } else {
        const right=button(row[1],()=>{
          right.disabled=wrong.disabled=true;
          done(row[4]);
        });
        const wrong=button(row[2],()=>{feedback.textContent=row[3];});
        panel.append(right,wrong);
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
