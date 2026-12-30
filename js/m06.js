(() => {
  'use strict';
  const art = ['mat','walk','door','snack','sleep','next'];
  const hotspots = [[78,75],[66,67],[54,45],[80,57],[27,67],[49,76]];
  let interaction;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
interaction={
    ar:[(isGirl?"المسي العلامة في الصورة لتكشفي الموقف.":"المس العلامة في الصورة لتكشف الموقف."),'اكشف الموقف',(isGirl?"المسي الصنبور لتتدرّبي على بدء الوضوء.":"المس الصنبور لتتدرّب على بدء الوضوء."),'أبدأ الوضوء عند الصنبور'],
    en:['Tap the marker in the picture to reveal the situation.','Reveal the situation','Tap the tap handle to practise starting wudu.','Start wudu at the tap'],
    de:['Tippe auf die Markierung im Bild, um die Situation zu sehen.','Situation anzeigen','Tippe auf den Wasserhahn, um den Beginn des Wudu zu üben.','Am Wasserhahn mit Wudu beginnen']
  };
});

  const needsWudu = [true,false,true,false,true,false];
  let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
    ar:{
      title:'متى أحتاج إلى وضوء؟',back:'إلى موضع الوضوء',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي المرحلة',
      yes:'أتوضأ',no:'وضوئي ما زال صحيحاً',retry:(isGirl?"فكّري مرة أخرى.":"فكّر مرة أخرى."),
      cases:["حان وقت الصلاة ولم أتوضأ بعد.", "توضأت في البيت ومشيت إلى المسجد. لم يحدث شيء آخر.", "بعد الوضوء قضيت حاجتي. الآن أريد الصلاة.", "بعد الوضوء أكلت خبزاً وشربت ماءً فقط.", "توضأت ثم نمت نوماً عميقاً. حان وقت الصلاة.", "صلّيت الظهر، وحان العصر ولم ينتقض وضوئي."],
      why:["أتوضأ قبل الصلاة.", "المشي إلى المسجد لا ينقض وضوئي.", "أعيد الوضوء بعد قضاء الحاجة.", "أكل الخبز وشرب الماء لا ينقضان الوضوء.", "أتوضأ بعد هذا النوم العميق.", "أستطيع أن أصلّي أكثر من صلاة بالوضوء نفسه إذا لم ينتقض."],
      done:'أتممت التدريب',summary:'أصلّي على وضوء. إذا انتقض وضوئي أتوضأ من جديد، وإذا بقي صحيحاً أصلّي به.',refs:['صحيح البخاري ١٣٥','جامع الترمذي ٩٦','صحيح مسلم ٢٧٧']
    },
    en:{
      title:'When do I need wudu?',back:'Back to the wudu area',next:'Continue',finish:'Finish',
      yes:'Make wudu',no:'My wudu is still valid',retry:'Think again.',
      cases:["It is prayer time. I have not made wudu yet.", "I made wudu and walked to the mosque. Nothing else happened.", "I used the toilet after wudu. Now I want to pray.", "After wudu I only ate bread and drank water.", "I fell deeply asleep after wudu. It is prayer time.", "I prayed Dhuhr. It is Asr now. Nothing broke my wudu."],
      why:["I make wudu before prayer.", "Walking does not break wudu.", "I renew wudu after using the toilet.", "Bread and water do not break wudu.", "I renew wudu after deep sleep.", "I can pray again with the same wudu if it is still valid."],
      done:'Practice complete',summary:'I pray with wudu. If it breaks, I make wudu again. If it is still valid, I can pray with it.',refs:['Sahih al-Bukhari 135','Jamiʿ at-Tirmidhi 96','Sahih Muslim 277']
    },
    de:{
      title:'Wann brauche ich Wudu?',back:'Zum Waschbereich',next:'Weiter',finish:'Abschließen',
      yes:'Wudu machen',no:'Mein Wudu gilt noch',retry:'Denk noch einmal nach.',
      cases:["Gebetszeit! Ich habe noch kein Wudu gemacht.", "Nach dem Wudu ging ich nur zur Moschee.", "Nach dem Wudu war ich auf der Toilette. Jetzt will ich beten.", "Nach dem Wudu habe ich nur Brot gegessen und Wasser getrunken.", "Nach dem Wudu schlief ich tief. Jetzt ist Gebetszeit.", "Nach Dhuhr blieb mein Wudu gültig. Jetzt ist Asr."],
      why:["Ich mache vor dem Gebet Wudu.", "Gehen macht mein Wudu nicht ungültig.", "Nach dem Toilettengang erneuere ich mein Wudu.", "Brot und Wasser ändern nichts an meinem Wudu.", "Nach tiefem Schlaf erneuere ich mein Wudu.", "Mit gültigem Wudu kann ich mehrere Gebete verrichten."],
      done:'Übung abgeschlossen',summary:'Ich bete mit Wudu. Wenn es ungültig geworden ist, wiederhole ich es. Wenn es noch gilt, kann ich damit beten.',refs:['Sahih al-Bukhari 135','Jamiʿ at-Tirmidhi 96','Sahih Muslim 277']
    }
  };
});


  function node(tag, className = '', text = '') {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  }

  function button(label, action, className = 'l05-primary') {
    const element = node('button',className,label);
    element.type = 'button';
    element.addEventListener('click',action);
    return element;
  }

  function open({lang = 'ar', onClose} = {}) {
    if (document.querySelector('.m06-dialog[open]')) return;
    if (!Object.hasOwn(copy,lang)) lang = 'ar';
    const t = copy[lang];
    const dialog = node('dialog','l05-dialog l04-dialog h11-dialog m06-dialog');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label',t.title);
    const [inspectHint, inspectLabel, tapHint, tapLabel] = interaction[lang];
    let step = 0;
    const checkpoint=HHPlace.get('m06',art.length-1);
    if(checkpoint?.at){
      step=checkpoint.at;
      HHPlace.restart(dialog,dialog.lang,()=>{step=0;render()});
    }
    function render() {
      HHPlace.put('m06',step);
      const finished = step === art.length;
      const shell = node('div','l05-shell');
      const header = node('header');
      const progress = node('progress','l04-progress');
      progress.max = art.length;
      progress.value = step;
      progress.setAttribute('aria-label',t.title);
      header.append(button(t.back,()=>dialog.close(),'l05-back'),node('strong','',t.title),progress);
      const main = node('main');
      const visual = node('div','l04-art h11-art');
      const image = node('img');
      image.alt = '';
      image.width = image.height = 512;
      image.src = 'assets/m06/' + (finished ? 'finish' : art[step]) + '.webp' + (!finished && art[step]==='next' ? ''+window.HHAssetQuery : '');
      const scene = node('div','m06-scene');
      scene.append(image);
      visual.append(scene);
      const panel = node('section','l05-panel');
      const heading = node('h1','',finished ? t.done : inspectHint);
      heading.tabIndex = -1;
      panel.append(heading);
      if (finished) {
        panel.append(node('p','l05-text',t.summary));
        const refs = ['bukhari:135','tirmidhi:96','muslim:277'];
        panel.append(button(t.finish,()=>{
          window.HUDHUDProgress?.mark('m06');
          dialog.close();
        }));
      } else {
        function hotspot(label, [x,y], action) {
          const spot = button('', action, 'm06-hotspot');
          spot.setAttribute('aria-label', label);
          spot.style.left = x + '%';
          spot.style.top = y + '%';
          scene.append(spot);
          return spot;
        }
        const choices = node('div','l05-actions');HUDHUDQuiz.mix(choices,'button');
        choices.hidden = true;
        const inspect = hotspot(inspectLabel, hotspots[step], () => {
          inspect.remove();
          heading.textContent = t.cases[step];
          choices.hidden = false;
          heading.focus({preventScroll:true});
        });
        const feedback = node('p','l05-text');
        feedback.setAttribute('role','status');
        const advance = button(t.next,()=>{step++;render();});
        advance.disabled = true;
        for (const answer of (step%3===0?[true,false]:[false,true])) {
          choices.append(button(answer ? t.yes : t.no,()=>{
            if (answer !== needsWudu[step]) {
              feedback.textContent = HUDHUDQuiz.hint(feedback,'clean',t.retry,lang,0);
              return;
            }
            for (const choice of choices.children) choice.disabled = true;
            const allowNext = () => {
              feedback.textContent = t.why[step];
              advance.disabled = false;
              advance.focus({preventScroll:true});
            };
            if (!answer) {
              allowNext();
              return;
            }
            image.src = 'assets/m06/fountain-off.webp';
            feedback.textContent = tapHint;
            const closeLabel = {
              ar:window.HUDHUDPlayer.address("أغلق الصنبور","أغلقي الصنبور"), en:'Turn off the tap', de:'Wasserhahn schließen'
            }[lang];
            let flowing = false;
            const tap = hotspot(tapLabel, [71,55], () => {
              window.HUDHUDSfx?.play(flowing ? 'shut' : 'water');
              if (flowing) {
                image.src = 'assets/m06/fountain-off.webp';
                tap.remove();
                allowNext();
                return;
              }
              flowing = true;
              image.src = 'assets/m06/fountain.webp';
              tap.setAttribute('aria-label',closeLabel);
              feedback.textContent = closeLabel;
            });
            tap.dataset.sfx = 'custom';
            tap.focus({preventScroll:true});
          },'l05-back'));
        }
        panel.append(choices,feedback,advance);
      }
      main.append(visual,panel);
      shell.append(header,main);
      dialog.replaceChildren(shell);
      if (dialog.open) heading.focus({preventScroll:true});
    }
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});
    document.body.append(dialog);
    render();
    dialog.showModal();
    dialog.querySelector('h1').focus({preventScroll:true});
  }
  window.HUDHUDM06 = {open};
})();
