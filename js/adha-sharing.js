(() => {
  'use strict';
  // Each encounter uses a single action. The adult handles the meat.
  let translations;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
translations={
    ar: {
      title:'الأضحية والمشاركة',back:'إلى عيد الأضحى',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي المرحلة',
      again:(isGirl?"جرّبي من جديد.":"جرّب من جديد."),count:'الخطوة',refs:['الحج ٣٦–٣٧','البخاري ٥٥٤٥','البقرة ٢٦٤'],
      steps:[
        ['بعد صلاة العيد','الأضحية من الأنعام، مثل الغنم، نذبحها تقرّباً إلى الله. متى نبدأ يوم العيد؟',['قبل صلاة العيد','بعد صلاة العيد'],'نصلّي العيد أولاً، ثم يضحّي الكبار.'],
        ['ما الذي يهمّ؟','لماذا نضحّي؟',['نتقرّب إلى الله','ليمدحنا الناس'],'العبرة بتقوى الله. نُخلص له العمل ونشكره على نِعَمه.'],
        ['لِمَن نُجهّز الطعام؟','جهّزت أسرتي لحم الأضحية. كيف نشارك فرحتنا؟',['نحتفظ به كلّه','نأكل ونُهدي ونُطعم المحتاج'],'نأكل منه، ونُهدي منه، ونعطي من يحتاج.'],
        ['أُغلق العلبة',(isGirl?"وضع الكبار اللحم في العلبة. اسحبي الغطاء إليها أو المسيه.":"وضع الكبار اللحم في العلبة. اسحب الغطاء إليها أو المسه."),'أضع الغطاء على العلبة','أُغلقت العلبة. أضفنا شريطاً لتصبح هدية.'],
        ['سَلّة العيد',(isGirl?"اسحبي الهدية إلى الدائرة أو المسيها لتجمعيها مع هدية أخرى.":"اسحب الهدية إلى الدائرة أو المسها لتجمعها مع هدية أخرى."),'أجمع الهديتين في السلة','هديّة لجيراننا، وأخرى لأسرة تحتاج إليها.'],
        ['عند باب الجيران','بماذا أحيّي جاري حين أقدّم الهدية؟',['عيد مبارك! تفضّل هديّتنا.','لا تنسَ أنّنا أعطيناك!'],'الكلمة الطيّبة تُفرح جارنا، ولا نُذكّره بفضلنا.'],
        ['أحفظ خصوصيّتهم','نُوصل نصيب الأسرة معاً. كيف أحفظ كرامتها؟',['أنشر صورتها','أعطيها بهدوء'],'أُعطي دون تصوير أو إحراج، وأبتغي رضا الله.'],
        ['أُوصل السّلّة مع أسرتي',(isGirl?"اسحبي السّلّة نحو الباب أو المسيها لنُسلّم الهدايا معاً.":"اسحب السّلّة نحو الباب أو المسها لنُسلّم الهدايا معاً."),'أحمل السلّة إلى الباب','وصلت الهدايا. شاركنا غيرنا فرحة العيد.'],
        ['على مائدة العيد','اجتمعت أسرتي على طعام الأضحية. ماذا أقول بعد الطعام؟',['الحمد لله','سأشكر الله غداً'],'الحمد لله على نعمة الطعام وعلى أن أعاننا على المشاركة.'],
        ['فرحة نتقاسمها','نصلّي ثم نضحّي لله. نأكل ونُهدي ونُطعم المحتاج بكلمة طيّبة.']
      ]
    },
    de: {
      title:'Opferfest und Teilen',back:'Zum Opferfest',next:'Weiter',finish:'Abschließen',
      again:'Versuch es noch einmal.',count:'Schritt',refs:['Al-Hadsch 36–37','Al-Buchari 5545','Al-Baqara 264'],
      steps:[
        ['Am Festtag','Beim Opferfest schlachten Erwachsene ein Opfertier für Allah. Wann beginnt das am ersten Tag?',['Vor dem Festgebet','Nach dem Festgebet'],'Erst beten wir. Danach bringen die Erwachsenen das Opfer dar.'],
        ['Was zählt?','Warum bringen wir das Opfer dar?',['Um Allah nahe zu sein','Für das Lob der Leute'],'Für Allah zählt unsere Frömmigkeit. Wir danken ihm und handeln aufrichtig.'],
        ['Für wen ist das Fleisch?','Wie teilen wir die Freude am Fest?',['Wir behalten alles.','Wir essen davon und teilen.'],'Wir essen davon, machen Geschenke und geben Menschen etwas, die Hilfe brauchen.'],
        ['Die Dose schließen','Die Großen haben das Fleisch eingepackt. Zieh den Deckel zur Dose oder tippe ihn an.','Deckel auflegen','Die Dose ist zu. Mit einer Schleife wird sie zum Geschenk.'],
        ['Ein Festkorb','Zieh das Geschenk zum Kreis oder tippe es an. Dann kommen beide Gaben in den Korb.','Geschenke einpacken','Eine Gabe für die Nachbarn und eine für eine Familie, die Hilfe braucht.'],
        ['Bei den Nachbarn','Was sage ich beim Überreichen?',['Frohes Fest! Das ist für euch.','Vergesst unsere Hilfe nicht!'],'Freundliche Worte machen Freude. Wir erwarten nichts zurück.'],
        ['Rücksicht nehmen','Wie kann ich der Familie helfen, ohne sie bloßzustellen?',['Ihr Foto posten','Die Gabe in Ruhe überreichen'],'Wir helfen, ohne Fotos zu machen oder jemanden in Verlegenheit zu bringen.'],
        ['Gemeinsam unterwegs','Zieh den Korb zur Tür oder tippe ihn an. Meine Familie ist dabei.','Korb zur Tür bringen','Die Geschenke sind da. Wir haben die Freude am Fest geteilt.'],
        ['Beim Festessen','Was sage ich nach dem Essen?',['Alhamdulillah','Ich danke Allah morgen.'],'Ich danke Allah für das Essen und dafür, dass wir teilen konnten.'],
        ['Gemeinsam feiern','Erst das Gebet, dann das Opfer für Allah. Wir essen, schenken und helfen mit freundlichen Worten.']
      ]
    },
    en: {
      title:'Sacrifice and sharing',back:'Back to Eid',next:'Continue',finish:'Finish lesson',
      again:'Try again.',count:'Step',refs:['Al-Hajj 36–37','Bukhari 5545','Al-Baqarah 264'],
      steps:[
        ['On Eid morning','On Eid, adults offer an animal such as a sheep as a sacrifice to Allah. When do they start on Eid day?',['Before Eid prayer','After Eid prayer'],'We pray first. Then the adults offer the sacrifice.'],
        ['What matters?','Why do we offer a sacrifice?',['To draw close to Allah','To earn praise from people'],'Allah values our devotion. We thank Him and act sincerely.'],
        ['Who is it for?','How can we share the joy of Eid?',['Keep all the meat','Eat some and share some'],'We eat some, give gifts and feed people in need.'],
        ['Close the box','The adults packed the meat. Drag the lid onto the box or tap it.','Put the lid on the box','The box is closed. We added a ribbon to make it a gift.'],
        ['An Eid basket','Drag the gift to the circle or tap it to pack it with another gift.','Pack the gifts','One gift for our neighbours and one for a family in need.'],
        ['At the door','What can I say when I give our neighbours their gift?',['Eid Mubarak! This is for you.','Remember what we gave you!'],'Kind words bring joy. We do not remind people of our generosity.'],
        ['Respect their privacy','How can I give the family their share with care?',['Post their photo','Give it discreetly'],'I give quietly, without taking pictures or embarrassing anyone.'],
        ['Deliver the basket','Drag the basket to the door or tap it. My family comes with me.','Bring the basket to the door','Our gifts have arrived. We shared the joy of Eid.'],
        ['Our Eid meal','What do I say after eating?',['Alhamdulillah','I will thank Allah tomorrow.'],'Praise be to Allah for the food and the chance to share it.'],
        ['Joy we share','We pray, then offer the sacrifice for Allah. We eat, give gifts and feed people in need with kindness.']
      ]
    }
  };
});

  const art=['sunrise','sunrise','lunch','table','table','door','door','door','lunch','lunch'];
  const answers=[1,0,1,null,null,0,1,null,0];
  const motions={
    3:['lid',[24,65],[71,61],38,'parcel','meat'],
    4:['parcel',[24,64],[70,63],36,'basket'],
    7:['basket',[23,78],[73,69],36]
  };
  const links=['https://quran.com/22/36-37','https://sunnah.com/bukhari:5545','https://quran.com/2/264'];
  function node(tag,cls='',text='') {
    const n=document.createElement(tag); n.className=cls;n.textContent=text;return n;
  }
  function button(label,fn,cls=''){
    const b=node('button',cls,label);b.type='button';b.onclick=fn;return b;
  }
  function image(name,cls){
    const img=node('img',cls);img.alt='';img.draggable=false;
    img.src='assets/ramadan/share-'+name+'.webp';return img;
  }
  function open(lang,onClose){
    if(document.querySelector('.share-eid[open]')) return;
    if(!Object.hasOwn(translations,lang))lang='ar';
    const t=translations[lang],sound=cue=>window.HUDHUDSfx?.play(cue);
    const dialog=node('dialog','share-eid');
    dialog.lang=lang;dialog.dir=lang==='ar'?'rtl':'ltr';dialog.setAttribute('aria-label',t.title);
    const head=node('header'),counter=node('bdi'),track=node('progress'),main=node('main');
    head.append(button(t.back,()=>dialog.close()),node('h2','',t.title),counter);
    track.max=t.steps.length;track.setAttribute('aria-label',t.count);
    dialog.append(head,track,main);
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.()},{once:true});
    document.body.append(dialog);dialog.showModal();
    const fmt=n=>n.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
    function show(i){
      HHPlace.put('m48',i);
      const [title,prompt,action,response]=t.steps[i],last=i===t.steps.length-1;
      const titleEl=node('h3','',title),body=node('section'),message=node('p','',prompt);
      titleEl.tabIndex=-1;message.setAttribute('role','status');
      counter.textContent=fmt(i+1)+' / '+fmt(t.steps.length);counter.dir='ltr';track.value=i+1;
      const next=button(last?t.finish:t.next,()=>{
        if(!last){sound('page');show(i+1);return}
        if(!window.HUDHUDProgress.isCompleted('m48'))sound('reward');
        window.HUDHUDProgress.mark('m48');dialog.close();
      },'share-next');
      next.disabled=!last;
      let scene;
      body.append(titleEl,message);
      function success(cue){
        message.textContent=response;next.disabled=false;sound(cue);next.focus({preventScroll:true});
      }
      if(motions[i]){
        const [prop,from,to,width,after,under]=motions[i];
        scene=window.HUDHUDRamadanMotion({
          background:'share-'+art[i],prop:'share-'+prop,label:action,from,to,width,
          onDone:()=>{
            const control=scene.querySelector('button');
            const change=()=>{
              if(!scene.isConnected)return;
              if(after)control.replaceChildren(image(after,''));
              scene.querySelector('.share-under')?.remove();
              scene.classList.add('delivered');success(i===4?'cloth':'place');
            };
            if(matchMedia('(prefers-reduced-motion: reduce)').matches)change();
            else setTimeout(change,250);
          }
        });
        if(under)scene.append(image(under,'share-under'));
      }else{
        scene=image(art[i],'share-photo');
        if(!last){
          const answersEl=node('div','share-choices');HUDHUDQuiz.mix(answersEl,'button');
          action.forEach((label,k)=>answersEl.append(button(label,()=>{
            if(k!==answers[i]){
              message.textContent=HUDHUDQuiz.hint(message,(i===1?'share':'gift'),t.again+' '+prompt,lang,0);
              [...answersEl.children].find(node=>node.textContent===label).classList.add('retry');sound('retry');return;
            }
            answersEl.remove();success('correct');
          })));
          body.append(answersEl);
        }
      }
      const frame=node('div','share-frame');frame.append(scene);
      body.append(next);main.replaceChildren(frame,body);titleEl.focus({preventScroll:true});
    }
    const cp=HHPlace.get('m48',t.steps.length-1);
    if(cp?.at)HHPlace.restart(dialog,lang,()=>show(0));
    show(cp?.at||0);
  }
  window.HUDHUDEidAdhaSharing={open};
  window.addEventListener('load',()=>{
    if(location.hash==='#eid-sharing'){
      const lang=new URLSearchParams(location.search).get('lang')||'ar';
      open(lang);
    }
  },{once:true});
})();
