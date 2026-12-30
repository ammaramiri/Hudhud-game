(() => {
  'use strict';
  // Each lesson case has an action, a decision, then an explanation.
  const cases = [
    {art:'speech', stops:true, copy:[
      ['الكلام أثناء الصلاة','ناداني صديقي، فأجبته بكلام عادي عمداً وأنا أعلم أنني أصلّي.','الكلام العادي المتعمّد هنا يبطل الصلاة. أبدأ الصلاة من جديد.'],
      ['Talking during prayer','A friend calls me. I knowingly answer with ordinary speech while praying.','Deliberate ordinary speech in this situation invalidates prayer. I start the prayer again.'],
      ['Reden im Gebet','Ein Freund ruft mich. Ich antworte ihm absichtlich mit gewöhnlichen Worten, obwohl ich bete.','Absichtliches gewöhnliches Reden macht das Gebet hier ungültig. Ich beginne das Gebet erneut.']
    ]},
    {art:'water', stops:true, copy:[
      ['الشرب أثناء الصلاة','أخذت الكأس وشربت الماء عمداً أثناء صلاة الفرض.','الشرب أو الأكل عمداً أثناء صلاة الفرض يبطلها. أبدأ الصلاة من جديد.'],
      ['Drinking during prayer','I take the cup and deliberately drink water during an obligatory prayer.','Deliberately eating or drinking during an obligatory prayer invalidates it. I start it again.'],
      ['Trinken im Gebet','Ich nehme den Becher und trinke während des Pflichtgebets absichtlich Wasser.','Absichtliches Essen oder Trinken macht das Pflichtgebet ungültig. Ich beginne es erneut.']
    ]},
    {art:'wind', stops:true, copy:[
      ['انتقاض الوضوء','خرجت مني ريح أثناء الصلاة، وأنا متأكد من ذلك.','أتوقف، وأتوضأ من جديد، ثم أبدأ الصلاة من أولها.'],
      ['Losing wudu','I am sure I passed wind while praying.','I stop, make wudu again, then begin the prayer from the start.'],
      ['Wudu verloren','Ich bin sicher, dass mir während des Gebets Wind abgegangen ist.','Ich höre auf, mache erneut Wudu und beginne das Gebet von vorn.']
    ]},
    {art:'tap', stops:false, copy:[
      ['شكّ في الوضوء','بدأت الصلاة على وضوء، ثم شككت أثناءها. لم أتيقّن أن وضوئي انتقض.','أكمل صلاتي. مجرد الشك لا ينقض وضوءاً كنت متيقّناً منه.'],
      ['Doubt about wudu','I began with wudu. While praying I doubt whether I lost it, but I am not sure.','I continue praying. Doubt alone does not undo wudu I was sure I had.'],
      ['Zweifel am Wudu','Ich begann mit Wudu. Im Gebet zweifle ich daran, bin aber nicht sicher, dass es ungültig wurde.','Ich bete weiter. Bloßer Zweifel hebt mein sicheres Wudu nicht auf.']
    ]},
    {art:'motion', stops:false, copy:[
      ['حركة خفيفة','انزلق كمّي، فعدّلته بحركة خفيفة وأنا أصلّي.','أكمل صلاتي. الحركة اليسيرة للحاجة لا تبطل الصلاة.'],
      ['A small movement','My sleeve slips. I adjust it with one small movement while praying.','I continue praying. A small movement for a need does not invalidate prayer.'],
      ['Eine kleine Bewegung','Mein Ärmel rutscht. Ich richte ihn im Gebet mit einer kleinen Bewegung.','Ich bete weiter. Eine kleine notwendige Bewegung macht das Gebet nicht ungültig.']
    ]},
    {art:'motion', repeat:3, stops:true, copy:[
      ['حركات كثيرة','تركت هيئة الصلاة وظللت أمشي وأحرّك أغراضي حركات كثيرة متتابعة بلا حاجة.','هذه الحركة الكثيرة المتتابعة بلا حاجة تبطل الصلاة. أبدأ الصلاة من جديد.'],
      ['Many movements','I leave my prayer posture, keep walking and move my things repeatedly for no need.','Many consecutive movements for no need invalidate prayer. I start it again.'],
      ['Viele Bewegungen','Ich verlasse die Gebetshaltung, laufe weiter und bewege meine Sachen wiederholt ohne Grund.','Viele aufeinanderfolgende Bewegungen ohne Grund machen das Gebet ungültig. Ich beginne es erneut.']
    ]}
  ];
  let words;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
words=[
    ['مبطلات الصلاة','إلى قاعة الصلاة',(isGirl?"شاهدي الموقف":"شاهد الموقف"),(isGirl?"أعيدي المشهد":"أعد المشهد"),'تبطل الصلاة','أكمل صلاتي',(isGirl?"أكملي":"أكمل"),(isGirl?"حاولي مرة أخرى.":"حاول مرة أخرى."),'أنهي الدرس','أتدرّب على معرفة متى أُكمل الصلاة ومتى أبدأ من جديد.','مراجع المرحلة','صحيح البخاري ١٣٧'],
    ['What invalidates prayer','Back to the prayer hall','Show the situation','Replay','Prayer is invalid','I continue praying','Continue','Try again.','Finish','Learn when to continue praying and when to start again.','Lesson references','Sahih al-Bukhari 137'],
    ['Was das Gebet ungültig macht','Zum Gebetssaal','Situation ansehen','Wiederholen','Das Gebet wird ungültig','Ich bete weiter','Weiter','Versuche es erneut.','Abschließen','Lerne, wann du weiterbetest und wann du neu beginnst.','Quellen zur Lektion','Sahih al-Bukhari 137']
  ];
});

  function make(tag, label='', cls='') {
    const node = document.createElement(tag);
    node.textContent = label;
    node.className = cls;
    return node;
  }
  function button(label, action, cls='l05-back') {
    const node = make('button',label,cls);
    node.type = 'button';
    node.addEventListener('click',action);
    return node;
  }
  function animate(image, current) {
    for (const animation of image.getAnimations?.() || []) animation.cancel();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frames = current.art === 'water'
      ? [{transform:'translateY(0)'},{transform:'translateY(-8%) rotate(-7deg)'},{transform:'translateY(0)'}]
      : current.art === 'motion'
        ? [{transform:'translateX(0)'},{transform:'translateX(7%)'},{transform:'translateX(0)'}]
        : [{transform:'scale(1)'},{transform:'scale(1.09)'},{transform:'scale(1)'}];
    image.animate(frames,{duration:680,iterations:current.repeat || 1,easing:'ease-in-out'});
  }
  function createLesson(cases, words, id, recap) {return {open({lang='ar',onClose}={}) {
    if (document.querySelector('.m34-dialog[open]')) return;
    const loc = ({ar:0,en:1,de:2})[lang] ?? 0;
    const [title,back,show,replay,invalid,continuePrayer,next,retry,finish,intro,references,bukhari] = words[loc];
    const dialog = make('dialog','','l05-dialog l04-dialog h11-dialog m34-dialog');
    dialog.lang = ['ar','en','de'][loc];
    dialog.dir = loc === 0 ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label',title);
    let step = -1;
    function advance() {
      step++;
      if (step < cases.length + Number(!!recap)) render();
      else {
        window.HUDHUDProgress?.mark(id);
        dialog.close();
      }
    }
    const checkpoint=HHPlace.get(id,cases.length-1+Number(!!recap)+1);
    if(checkpoint?.at){
      step=checkpoint.at-1;
      HHPlace.restart(dialog,dialog.lang,()=>{step=-1;render()});
    }
    function render() {
      HHPlace.put(id,step+1);
      const current = cases[step];
      const shell = make('div','','l05-shell');
      const header = make('header');
      const progress = make('progress','','l04-progress');
      progress.max = cases.length + Number(!!recap);
      progress.value = step+1;
      progress.setAttribute('aria-label',title);
      header.append(button(back,()=>dialog.close()),make('strong',title),progress);
      const main = make('main');
      const art = make('div','','l04-art h11-art');
      const image = make('img');
      image.alt = '';
      image.src = current ? 'assets/'+(current.path || 'm34/'+current.art)+'.webp' : 'assets/m33/intro.webp';
      const imageButton = current ? button('',()=>reveal(),'m34-image-button') : null;
      if (imageButton) {
        imageButton.setAttribute('aria-label',show);
        imageButton.append(image);
        art.append(imageButton);
      } else art.append(image);
      const panel = make('section','','l05-panel');
      const heading = make('h1',current ? current.copy[loc][0] : title);
      heading.tabIndex = -1;
      panel.append(heading);
      let reveal;
      if (!current && step >= 0) {
        const [prompt, ...labels] = recap[loc];
        heading.textContent = prompt;
        const chosen = new Set();
        const feedback = make('p','','l05-text');
        feedback.setAttribute('role','status');
        const finishButton = button(finish,advance,'l05-primary');
        finishButton.disabled = true;
        labels.forEach((label,index)=>{
          const choice = button(label,()=>{
            if(index===3){feedback.textContent=HUDHUDQuiz.hint(feedback,'break',retry,lang,0);return;}
            chosen.add(index);
            choice.setAttribute('aria-pressed','true');
            choice.disabled = true;
            feedback.textContent = '';
            finishButton.disabled = chosen.size!==3;
          });
          choice.setAttribute('aria-pressed','false');
          panel.append(choice);
        });
        panel.append(feedback,finishButton);
      } else if (!current) panel.append(make('p',intro,'l05-text'),button(next,advance,'l05-primary'));
      else {
        const [,situation,reason] = current.copy[loc];
        const description = make('p',situation,'l05-text');
        const feedback = make('p','','l05-text');
        feedback.setAttribute('role','status');
        const actions = make('div','','m34-choices');HUDHUDQuiz.mix(actions,'button');
        const nextButton = button(step === cases.length-1 && !recap ? finish : next,advance,'l05-primary');
        nextButton.disabled = true;
        description.hidden = actions.hidden = true;
        const showButton = button(show,()=>reveal());
        reveal = () => {
          description.hidden = actions.hidden = false;
          showButton.textContent = replay;
          imageButton.setAttribute('aria-label',replay);
          animate(image,current);
        };
        for (const result of [true,false]) {
          const choice = button(result ? invalid : continuePrayer,()=>{
            if (!nextButton.disabled) return;
            if (result !== current.stops) {
              feedback.textContent = HUDHUDQuiz.hint(feedback,(id==='m32'?'break':'pray'),retry,lang,0);
              return;
            }
            feedback.textContent = reason;
            choice.setAttribute('aria-pressed','true');
            nextButton.disabled = false;
            nextButton.focus();
          });
          choice.setAttribute('aria-pressed','false');
          actions.append(choice);
        }
        panel.append(showButton,description,actions,feedback,nextButton);
      }
      main.append(art,panel);
      shell.append(header,main);
      dialog.replaceChildren(shell);
      if (dialog.open) heading.focus({preventScroll:true});
    }
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});
    document.body.append(dialog);
    render();
    dialog.showModal();
    dialog.querySelector('h1').focus({preventScroll:true});
  }};}
  window.HUDHUDM34 = {open(options){return createLesson(cases, words, 'm34').open(options)}};
  const wuduCases = [
    {art:'tap', path:'m06/bathroom', stops:true, copy:[
      ['قضيت حاجتي','تبولتُ أو تبرّزتُ بعد أن توضأت.','أعيد الوضوء بعد قضاء الحاجة.'],
      ['Using the toilet','I urinate or pass stool after making wudu.','I make wudu again after using the toilet.'],
      ['Toilettengang','Nach dem Wudu uriniere ich oder habe Stuhlgang.','Nach dem Toilettengang mache ich erneut Wudu.']
    ]},
    {art:'wind', stops:true, copy:[
      ['خروج الريح','أنا متأكد من خروج الريح بعد الوضوء.','خروج الريح ينقض وضوئي.'],
      ['Passing wind','I am sure I passed wind after making wudu.','Passing wind breaks my wudu.'],
      ['Windabgang','Ich bin sicher, dass mir nach dem Wudu Wind abgegangen ist.','Windabgang macht mein Wudu ungültig.']
    ]},
    {art:'sleep', path:'m06/sleep', stops:true, copy:[
      ['النوم العميق','نمتُ نوماً عميقاً ولم أشعر بما حولي.','أعيد الوضوء بعد هذا النوم العميق.'],
      ['Deep sleep','I slept so deeply that I was unaware of my surroundings.','I make wudu again after deep sleep like this.'],
      ['Tiefer Schlaf','Ich schlief so tief, dass ich meine Umgebung nicht wahrnahm.','Nach so tiefem Schlaf mache ich erneut Wudu.']
    ]},
    {art:'tap', stops:false, copy:[
      ['مجرد الشك','كنت على وضوء، ثم شككت في خروج الريح ولم أتيقّن.','وضوئي باقٍ. الشك وحده لا ينقضه.'],
      ['Just a doubt','I had wudu, then doubted whether I passed wind without being sure.','I still have wudu. Doubt alone does not break it.'],
      ['Bloßer Zweifel','Ich hatte Wudu und zweifle nur, ob mir Wind abgegangen ist.','Mein Wudu bleibt gültig. Bloßer Zweifel hebt es nicht auf.']
    ]}
  ];
  let wuduWords;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
wuduWords=[
    ['مبطلات الوضوء','إلى موضع الوضوء',(isGirl?"شاهدي الموقف":"شاهد الموقف"),(isGirl?"أعيدي المشهد":"أعد المشهد"),'أعيد الوضوء','وضوئي باقٍ',(isGirl?"أكملي":"أكمل"),(isGirl?"حاولي مرة أخرى.":"حاول مرة أخرى."),'أنهي الدرس','أتعلّم أمثلة على ما ينقض الوضوء، ثم أسترجعها في جولة قصيرة.','مراجع المرحلة','صحيح البخاري ١٣٧'],
    ['What breaks wudu','Back to the wudu area','Show the situation','Replay','Make wudu again','I still have wudu','Continue','Try again.','Finish','Learn examples of what breaks wudu, then practise recalling them.','Lesson references','Sahih al-Bukhari 137'],
    ['Was das Wudu ungültig macht','Zum Waschbereich','Situation ansehen','Wiederholen','Wudu erneut machen','Mein Wudu bleibt gültig','Weiter','Versuche es erneut.','Abschließen','Lerne Beispiele dafür, was Wudu ungültig macht, und wiederhole sie.','Quellen zur Lektion','Sahih al-Bukhari 137']
  ];
});

  let recall;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
recall=[
    [(isGirl?"اختاري ثلاثة أشياء تنقض الوضوء":"اختر ثلاثة أشياء تنقض الوضوء"),'قضاء الحاجة','خروج الريح','النوم العميق','مجرد الشك'],
    ['Choose three things that break wudu','Using the toilet','Passing wind','Deep sleep','Just a doubt'],
    ['Wähle drei Dinge, die Wudu ungültig machen','Toilettengang','Windabgang','Tiefer Schlaf','Bloßer Zweifel']
  ];
});

  window.HUDHUDM32 = {open(options){return createLesson(wuduCases,wuduWords,'m32',recall).open(options)}};
})();
