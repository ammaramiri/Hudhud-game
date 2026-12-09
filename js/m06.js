(() => {
  'use strict';
  const art = ['mat','bathroom','sleep','book','mat','mat'];
  const hotspots = [[78,75],[37,48],[27,67],[46,61],[78,75],[78,75]];
  const interaction = {
    ar:['المس العلامة في الصورة لتكشف الموقف.','اكشف الموقف','المس الصنبور لتتدرّب على بدء الوضوء.','أبدأ الوضوء عند الصنبور'],
    en:['Tap the marker in the picture to reveal the situation.','Reveal the situation','Tap the tap handle to practise starting wudu.','Start wudu at the tap'],
    de:['Tippe auf die Markierung im Bild, um die Situation zu sehen.','Situation anzeigen','Tippe auf den Wasserhahn, um den Beginn des Wudu zu üben.','Am Wasserhahn mit Wudu beginnen']
  };
  const needsWudu = [true,true,true,false,true,false];
  const copy = {
    ar:{
      title:'متى أحتاج إلى وضوء؟',back:'إلى موضع الوضوء',next:'أكمل',finish:'أنهي المرحلة',
      yes:'أتوضأ',no:'وضوئي ما زال صحيحاً',retry:'فكّر مرة أخرى.',
      cases:['حان وقت الصلاة، ولم أتوضأ بعد. ماذا أفعل؟','كنت على وضوء، ثم دخلت الحمّام وقضيت حاجتي. والآن أريد الصلاة.','كنت على وضوء، ثم نمت نوماً عميقاً. والآن أريد الصلاة.','توضأت، ثم قرأت كتاب قصص. والآن أريد الصلاة.','كنت على وضوء، ثم خرج مني ريح. والآن أريد الصلاة.','أعرف أنني توضأت، ثم شككت هل انتقض وضوئي. ماذا أفعل؟'],
      why:['أتوضأ قبل الصلاة.','أتوضأ من جديد بعد قضاء الحاجة.','أتوضأ من جديد بعد النوم العميق.','قراءة كتاب القصص لا تنقض الوضوء.','خروج الريح ينقض الوضوء.','أبقى على وضوئي ما دمت غير متأكد من انتقاضه.'],
      done:'أتممت التدريب',summary:'أصلّي على وضوء. إذا انتقض وضوئي أتوضأ من جديد، وإذا بقي صحيحاً أصلّي به.',refs:['صحيح البخاري ١٣٥','جامع الترمذي ٩٦','صحيح مسلم ٣٦٢']
    },
    en:{
      title:'When do I need wudu?',back:'Back to the wudu area',next:'Continue',finish:'Finish',
      yes:'Make wudu',no:'My wudu is still valid',retry:'Think again.',
      cases:['It is time to pray and I have not made wudu. What do I do?','I had wudu, then used the toilet. Now I want to pray.','I had wudu, then fell into a deep sleep. Now I want to pray.','I made wudu, then read a storybook. Now I want to pray.','I had wudu, then passed wind. Now I want to pray.','I know I made wudu, but now I am unsure whether I broke it. What do I do?'],
      why:['I make wudu before praying.','I make wudu again after using the toilet.','I make wudu again after deep sleep.','Reading a storybook does not break wudu.','Passing wind breaks wudu.','My wudu still counts unless I know I broke it.'],
      done:'Practice complete',summary:'I pray with wudu. If it breaks, I make wudu again. If it is still valid, I can pray with it.',refs:['Sahih al-Bukhari 135','Jamiʿ at-Tirmidhi 96','Sahih Muslim 362']
    },
    de:{
      title:'Wann brauche ich Wudu?',back:'Zum Waschbereich',next:'Weiter',finish:'Abschließen',
      yes:'Wudu machen',no:'Mein Wudu gilt noch',retry:'Denk noch einmal nach.',
      cases:['Es ist Zeit zu beten und ich habe noch kein Wudu gemacht. Was tue ich?','Ich hatte Wudu und war danach auf der Toilette. Jetzt möchte ich beten.','Ich hatte Wudu und bin dann tief eingeschlafen. Jetzt möchte ich beten.','Nach dem Wudu habe ich ein Geschichtenbuch gelesen. Jetzt möchte ich beten.','Ich hatte Wudu, dann sind Darmgase abgegangen. Jetzt möchte ich beten.','Ich weiß, dass ich Wudu gemacht habe, bin aber unsicher, ob es noch gilt. Was tue ich?'],
      why:['Vor dem Gebet mache ich Wudu.','Nach dem Toilettengang mache ich erneut Wudu.','Nach tiefem Schlaf mache ich erneut Wudu.','Das Lesen eines Geschichtenbuchs macht Wudu nicht ungültig.','Wenn Darmgase abgehen, wird Wudu ungültig.','Mein Wudu gilt weiter, solange ich nicht sicher weiß, dass es ungültig geworden ist.'],
      done:'Übung abgeschlossen',summary:'Ich bete mit Wudu. Wenn es ungültig geworden ist, wiederhole ich es. Wenn es noch gilt, kann ich damit beten.',refs:['Sahih al-Bukhari 135','Jamiʿ at-Tirmidhi 96','Sahih Muslim 362']
    }
  };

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
    function render() {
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
      image.src = 'assets/m06/' + (finished ? 'finish' : art[step]) + '.webp';
      const scene = node('div','m06-scene');
      scene.append(image);
      visual.append(scene);
      const panel = node('section','l05-panel');
      const heading = node('h1','',finished ? t.done : inspectHint);
      heading.tabIndex = -1;
      panel.append(heading);
      if (finished) {
        panel.append(node('p','l05-text',t.summary));
        const refs = ['bukhari:135','tirmidhi:96','muslim:362'];
        const sources = node('ul','l05-text');
        refs.forEach((ref,index)=>{
          const item = node('li');
          const link = node('a','l04-ref',t.refs[index]);
          link.href = 'https://sunnah.com/' + ref;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          item.append(link);
          sources.append(item);
        });
        panel.append(sources,button(t.finish,()=>{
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
        const choices = node('div','l05-actions');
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
        for (const answer of [true,false]) {
          choices.append(button(answer ? t.yes : t.no,()=>{
            if (answer !== needsWudu[step]) {
              feedback.textContent = t.retry;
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
              ar:'أغلق الصنبور', en:'Turn off the tap', de:'Wasserhahn schließen'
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
