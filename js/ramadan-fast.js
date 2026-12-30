(() => {
  'use strict';
  let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
    ar:{
      title:'من السحور إلى الإفطار',back:'إلى مسار رمضان',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي المرحلة',
      prep:'أجهّز السحور',before:(isGirl?"نأكل السحور قبل الفجر. اختاري الخبز والماء للمائدة.":"نأكل السحور قبل الفجر. اختر الخبز والماء للمائدة."),
      food:['خبز','ماء'],ready:'السحور جاهز.',
      timeline:(isGirl?"حرّكي مؤشر اليوم":"حرّك مؤشر اليوم"),times:['الفجر','نهار الصيام','غروب الشمس'],
      scenes:['ظهر ضوء الفجر، والشمس لم تشرق بعد. هنا يبدأ الصيام.','الشمس في السماء. أنت تتدرّب مع أسرتك وتنتظر الغروب.','غربت الشمس. حان وقت الإفطار.'],
      questions:['ماذا أفعل الآن؟','متى أفطر؟','ماذا أفعل الآن؟'],
      options:[['أضع الطعام جانباً','أنتظر شروق الشمس كي أبدأ'],['عند غروب الشمس','عند الظهر'],['أجهّز الماء والتمر للإفطار','أنتظر حتى يطلع الفجر']],
      correct:['بدأ الصيام عند الفجر.','أنتظر حتى تغرب الشمس.','غربت الشمس، وحان وقت الإفطار.'],
      retry:(isGirl?"انظري إلى وقت اليوم وحاولي مرة أخرى.":"انظر إلى وقت اليوم وحاول مرة أخرى."),summary:'تسحّرت قبل الفجر، وبدأت الصيام عند الفجر، وأفطرت عند الغروب.',source:'البقرة ١٨٧'
    },
    en:{
      title:'From suhoor to iftar',back:'Back to Ramadan',next:'Continue',finish:'Finish lesson',
      prep:'Get suhoor ready',before:'We eat suhoor before dawn. Choose bread and water for the table.',
      food:['Bread','Water'],ready:'Suhoor is ready.',
      timeline:'Move through the day',times:['Dawn','Daytime','Sunset'],
      scenes:['Dawn light appears before the sun rises. The fast begins now.','The sun is in the sky. You are practising with your family and waiting for sunset.','The sun has set. It is time for iftar.'],
      questions:['What do I do now?','When do I have iftar?','What do I do now?'],
      options:[['Put the food aside','Start fasting at sunrise'],['At sunset','At noon'],['Get water and dates ready for iftar','Wait until dawn']],
      correct:['The fast begins at dawn.','I wait until sunset.','The sun has set. It is time for iftar.'],
      retry:'Look at the time of day and try again.',summary:'Suhoor before dawn, start fasting at dawn, and have iftar at sunset.',source:'Al-Baqarah 187'
    },
    de:{
      title:'Vom Suhur zum Iftar',back:'Zurück zum Ramadan',next:'Weiter',finish:'Lektion abschließen',
      prep:'Den Suhur vorbereiten',before:'Wir essen Suhur vor der Morgendämmerung. Wähle Brot und Wasser für den Tisch.',
      food:['Brot','Wasser'],ready:'Der Suhur ist bereit.',
      timeline:'Schiebe den Regler durch den Tag',times:['Morgendämmerung','Tag','Sonnenuntergang'],
      scenes:['Es dämmert. Jetzt beginnt das Fasten.','Die Sonne steht noch am Himmel.','Die Sonne ist untergegangen. Jetzt ist Zeit für Iftar.'],
      questions:['Was tue ich jetzt?','Wann esse ich Iftar?','Was tue ich jetzt?'],
      options:[['Das Essen wegstellen','Ab Sonnenaufgang fasten'],['Bei Sonnenuntergang','Mittags'],['Wasser und Datteln bereitstellen','Bis zur Morgendämmerung warten']],
      correct:['Das Fasten beginnt in der Morgendämmerung.','Ich warte bis zum Sonnenuntergang.','Die Sonne ist untergegangen. Zeit für Iftar.'],
      retry:'Schau auf die Tageszeit und versuche es noch einmal.',summary:'Suhur vor der Morgendämmerung, Fasten ab der Morgendämmerung und Iftar bei Sonnenuntergang.',source:'Al-Baqara 187'
    }
  };
});

  const assets=['suhoor','dawn','day','iftar'];
  const element=(tag,text='',cls='')=>Object.assign(document.createElement(tag),{textContent:text,className:cls});
  function button(label,click,cls='m36-slot'){
    const b=element('button',label,cls);
    b.type='button';
    b.onclick=click;
    return b;
  }
  window.HUDHUDRamadanFast={open(lang,onClose){
    if(document.querySelector('.ramadan-fast[open]')) return;
    if(!Object.hasOwn(copy,lang))lang='ar';
    const t=copy[lang];
    const dialog=element('dialog','','m09-hall-dialog ramadan-fast');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    const head=element('header','','m09-hall-head');
    head.append(button(t.back,()=>dialog.close()),element('h2',t.title));
    const main=element('main','','ramadan-main');
    const art=element('img','','ramadan-fast-art');
    art.alt='';
    const status=element('p','','ramadan-fast-status');
    status.setAttribute('role','status');
    dialog.append(head,main);
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});
    document.body.append(dialog);

    function showArt(frame){
      art.src='assets/ramadan/'+assets[frame]+'.webp';
      if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        art.animate?.([{opacity:0.65},{opacity:1}],{duration:280});
    }
    function prepare(){
      showArt(0);
      const tray=element('div','','ramadan-fast-actions');
      const scene=element('div','','ramadan-fast-prep');
      scene.append(art);
      const next=button(t.next,timeline,'m36-primary');
      next.disabled=true;
      let count=0;
      for(const [index,item] of t.food.entries()){
        function select(){
          pick.disabled=spot.disabled=true;
          pick.textContent=item+' ✓';
          spot.classList.add('is-picked');
          if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            spot.animate?.([{scale:'0.92',opacity:0.35},{scale:'1',opacity:1}],{duration:320});
          if(++count===t.food.length){
            status.textContent=t.ready;
            next.disabled=false;
            next.focus();
          }
        }
        const pick=button(item,select);
        const spot=button(item,select,'ramadan-fast-food food-'+index);
        scene.append(spot);
        tray.append(pick);
      }
      main.replaceChildren(element('h3',t.prep),scene,element('p',t.before),tray,status,next);
    }
    function timeline(){
      const slider=element('input','','ramadan-fast-slider');
      slider.type='range';slider.min=0;slider.max=2;slider.step=1;slider.value=0;
      slider.setAttribute('aria-label',t.timeline);
      const name=element('h3');
      const scene=element('span');
      const question=element('strong');
      const prompt=element('p','','ramadan-fast-prompt');
      prompt.append(scene,document.createTextNode(' '),question);
      const actions=element('div','','ramadan-fast-actions');HUDHUDQuiz.mix(actions,'button');
      const next=button(t.next,summary,'m36-primary');
      const done=new Set();
      let available=0;
      function draw(){
        const i=Number(slider.value);
        slider.setAttribute('aria-valuetext',t.times[i]);
        name.textContent=t.times[i];
        scene.textContent=t.scenes[i];
        question.textContent=t.questions[i];
        status.textContent=done.has(i)?t.correct[i]:'';
        prompt.hidden=done.has(i);
        showArt(i+1);
        const right=button(t.options[i][0],()=>{
          done.add(i);
          status.textContent=t.correct[i];
          prompt.hidden=true;
          right.disabled=wrong.disabled=true;
          available=Math.min(i+1,2);
          next.disabled=done.size!==3;
          if(next.disabled)slider.focus({preventScroll:true});
          else next.focus();
        });
        const wrong=button(t.options[i][1],()=>{
          status.textContent=HUDHUDQuiz.hint(status,'fast',t.retry,lang,0);
          prompt.hidden=true;
        });
        right.disabled=wrong.disabled=done.has(i);
        actions.replaceChildren(...(i===1?[right,wrong]:[wrong,right]));
      }
      slider.oninput=()=>{
        if(Number(slider.value)>available)slider.value=available;
        draw();
      };
      next.disabled=true;
      const timelineLabel=element('label',t.timeline,'ramadan-fast-label');
      timelineLabel.append(slider);
      main.classList.add('ramadan-timeline');
      main.replaceChildren(timelineLabel,name,art,prompt,actions,status,next);
      draw();
      dialog.scrollTop=0;
      slider.focus({preventScroll:true});
    }
    function summary(){
      const finish=button(t.finish,()=>{window.HUDHUDProgress?.mark('m38');dialog.close();},'m36-primary');
      main.classList.remove('ramadan-timeline');
      main.replaceChildren(element('h3',t.summary),finish);
      dialog.scrollTop=0;
      finish.focus({preventScroll:true});
    }
    prepare();
    dialog.showModal();
  }};
})();
