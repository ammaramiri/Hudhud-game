(() => {
  'use strict';
  const room = 'assets/world/bedroom-h3-v2.webp';
  const playable = ['h10','h11','h12'];
  const cards = [
    {image: 'night', source: 6324, words: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا'},
    {image: 'surahs', source: 5017, words: 'الإخلاص، الفلق، الناس'},
    {image: 'tasbih-fingers', source: 5361, words: 'سُبْحَانَ اللَّهِ × ٣٣\nالْحَمْدُ لِلَّهِ × ٣٣\nاللَّهُ أَكْبَرُ × ٣٤'}
  ];
  let lessons;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
lessons={
    ar: {
      title: 'سنن النوم', back: 'إلى غرفة النوم', start: 'أبدأ', next: (isGirl?"أكملي":"أكمل"),
      done: 'أكملت سنن النوم', again: 'أقرأها من جديد', intro: 'نتعلّم ما نفعله ونقوله قبل النوم.',
      source: 'صحيح البخاري', cards: [
        ['دعاء النوم', 'أذكر اسم الله حين آوي إلى فراشي.'],
        ['أقرأ السور الثلاث', 'أجمع كفّيّ، وأنفث فيهما، وأقرأ السور الثلاث، ثم أمسح بهما ما استطعت من جسمي. أكرر ذلك ثلاث مرات.'],
        ['أسبّح وأحمد وأكبّر', 'أعدّ بأصابع يدي وأنا أقول كلّ ذكر بالعدد المكتوب بجانبه.']
      ]
    },
    en: {
      title: 'Sunnahs before sleep', back: 'Back to the bedroom', start: 'Begin', next: 'Continue',
      done: 'You finished the bedtime remembrances', again: 'Read again', intro: 'Let’s learn what to do and say before sleep.',
      source: 'Sahih al-Bukhari', meanings: ['In Your name, O Allah, I die and I live.', '', 'Glory be to Allah (33), praise be to Allah (33), and Allah is the Greatest (34).'], cards: [
        ['Bedtime supplication', 'I say Allah’s name as I settle into bed.'],
        ['Read the three surahs', 'I cup my hands, blow gently into them, read the three surahs, and wipe as much of my body as I can. I repeat this three times.'],
        ['Glorify, praise and magnify Allah', 'I count on my fingers as I say each remembrance the number of times shown.']
      ]
    },
    de: {
      title: 'Sunna vor dem Schlafen', back: 'Zurück ins Schlafzimmer', start: 'Beginnen', next: 'Weiter',
      done: 'Du hast die Gedenkformeln gelesen', again: 'Noch einmal lesen', intro: 'Wir lernen, was wir vor dem Schlafen tun und sagen.',
      source: 'Sahih al-Bukhari', meanings: ['In Deinem Namen, o Allah, sterbe und lebe ich.', '', 'Gepriesen sei Allah (33), alles Lob gebührt Allah (33), und Allah ist der Größte (34).'], cards: [
        ['Bittgebet vor dem Schlafen', 'Ich nenne Allahs Namen, wenn ich mich ins Bett lege.'],
        ['Die drei Suren lesen', 'Ich lege die Hände zusammen, hauche sanft hinein, lese die drei Suren und streiche mit den Händen so weit wie möglich über meinen Körper. Das wiederhole ich dreimal.'],
        ['Allah preisen, loben und verherrlichen', 'Ich zähle mit den Fingern und spreche jede Gedenkformel so oft, wie daneben steht.']
      ]
    }
  };
});

  const wakeDua = 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ';
  const wakeCards = [
    {image:'morning', source:6324, words:wakeDua},
    {art:'assets/h11/wake-window.webp', source:6324, words:wakeDua, recall:true},
    {art:'assets/h11/wake-surahs.webp', collection:'abudawud', source:5082, surahs:true},
    {art:'assets/h11/wake-door.webp', collection:'abudawud', source:5095, words:'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ'}
  ];
  const morningSurahs = [
    ['الإخلاص','قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ'],
    ['الفلق','قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ'],
    ['الناس','قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ']
  ];
  let waking;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
waking={
    ar:{
      title:'سنن الاستيقاظ', back:'إلى غرفة النوم', next:(isGirl?"أكملي":"أكمل"),
      done:'أكملت سنن الاستيقاظ', finish:'أنهي المرحلة', again:'أتدرّب من جديد', source:'صحيح البخاري', abuDawud:'سنن أبي داود', readSurahs:'قرأت السور الثلاث',
      meanings:['أحمد الله لأنه أيقظني من نومي، وإليه نرجع بعد الموت.', '', '', 'باسم الله أخرج، وعلى الله أعتمد وأطلب عونه.'],
      cards:[['أحمد الله عندما أستيقظ','أقرأ الذكر بصوتي، ثم أجرّب تذكّره.'],['أتذكّر الذكر','بأي عبارة يبدأ ذكر الاستيقاظ؟'],['أقرأ الإخلاص والمعوّذتين','من أذكار الصباح والمساء. أقرأ الإخلاص والفلق والناس، كل سورة ثلاث مرات.'],['أذكر الله عند الخروج من البيت','أقول هذا الذكر عندما أخرج من باب البيت.']],
      options:['باسمك اللهم','الحمد لله الذي أحيانا'], retry:(isGirl?"هذه بداية دعاء النوم. جرّبي مرة أخرى.":"هذه بداية دعاء النوم. جرّب مرة أخرى.")
    },
    en:{
      title:'Sunnahs upon waking', back:'Back to the bedroom', next:'Continue',
      done:'You finished the wake-up lesson', finish:'Finish', again:'Practise again', source:'Sahih al-Bukhari', abuDawud:'Sunan Abi Dawud', readSurahs:'I read all three surahs',
      meanings:['Praise be to Allah who gave us life after causing us to die, and to Him is the resurrection.', '', '', 'In the name of Allah. I put my trust in Allah. There is no power and no strength except through Allah.'],
      cards:[['Praise Allah when I wake up','Read the remembrance aloud, then try to recall it.'],['Recall the remembrance','Which words begin the wake-up remembrance?'],['Read Al-Ikhlas and the two surahs of refuge','As part of morning and evening remembrance, read Al-Ikhlas, Al-Falaq and An-Nas, three times each.'],['Remember Allah when leaving home','Say this remembrance when you leave your home.']],
      options:['In Your name, O Allah','Praise be to Allah who gave us life'], retry:'Those words begin the bedtime remembrance. Try again.'
    },
    de:{
      title:'Sunna beim Aufwachen', back:'Zurück ins Schlafzimmer', next:'Weiter',
      done:'Du hast die Aufgabe zum Aufwachen geschafft', finish:'Abschließen', again:'Noch einmal üben', source:'Sahih al-Bukhari', abuDawud:'Sunan Abi Dawud', readSurahs:'Ich habe alle drei Suren gelesen',
      meanings:['Alles Lob gebührt Allah, der uns nach dem Sterben wieder lebendig gemacht hat. Zu Ihm ist die Auferstehung.', '', '', 'Im Namen Allahs. Ich vertraue auf Allah. Es gibt keine Macht und keine Kraft außer durch Allah.'],
      cards:[['Allah nach dem Aufwachen loben','Lies die Worte laut und versuche dann, dich daran zu erinnern.'],['Mich an die Worte erinnern','Mit welchen Worten beginnt das Gedenken beim Aufwachen?'],['Al-Ichlas und die beiden Schutzsuren lesen','Zum Gedenken am Morgen und am Abend lese ich Al-Ichlas, Al-Falaq und An-Nas jeweils dreimal.'],['Allah beim Verlassen des Hauses gedenken','Diesen Dhikr spreche ich, wenn ich das Haus verlasse.']],
      options:['In Deinem Namen, o Allah','Alles Lob gebührt Allah, der uns lebendig gemacht hat'], retry:'So beginnt das Bittgebet vor dem Schlafen. Versuch es noch einmal.'
    }
  };
});

  const sleepActions = [
    {art:'sleep-wudu',source:247,copy:{
      ar:['أتوضّأ قبل النوم','أتوضّأ كما أتوضّأ للصلاة قبل أن آوي إلى فراشي.'],
      en:['Make wudu before bed','Before I go to bed, I make wudu as I do for prayer.'],
      de:['Vor dem Schlafen Wudu machen','Vor dem Schlafengehen mache ich Wudu wie für das Gebet.']
    }},
    {art:'sleep-bed',source:6320,copy:{
      ar:['أنفض فراشي','أمسح موضع نومي بطرف قطعة قماش قبل أن أستلقي.'],
      en:['Brush off my bed','Before lying down, I brush off the place where I will sleep with the edge of a cloth.'],
      de:['Mein Bett abstreifen','Bevor ich mich hinlege, streife ich meinen Schlafplatz mit dem Rand eines Tuchs ab.']
    }},
    {art:'sleep-side',source:247,chooseSide:true,copy:{
      ar:['هيئة النوم','أستلقي على شقّي الأيمن، بحيث يكون كتفي الأيمن جهة الفراش.'],
      en:['How I lie down','I lie down on my right side, with my right shoulder toward the mattress.'],
      de:['So lege ich mich hin','Ich lege mich auf die rechte Seite. Meine rechte Schulter zeigt zur Matratze.']
    }}
  ];
  const wakeFace = {art:'wake-face',source:183,copy:{
    ar:['أمسح أثر النوم عن وجهي','أمسح وجهي بيدي. ورد هذا الفعل حين قام النبي ﷺ من نومه ليلاً.'],
    en:['Wipe the sleep from my face','I wipe my face with my hand. This is described when the Prophet ﷺ woke up at night.'],
    de:['Mir den Schlaf aus dem Gesicht wischen','Ich wische mit der Hand über mein Gesicht. So wird es beschrieben, als der Prophet ﷺ nachts aufwachte.']
  }};
  const wakeWash = [
    {art:'wake-hands',motion:'hands',collection:'muslim',source:'278a',count:true,copy:{
      ar:['أغسل يديّ ثلاثاً','أغسل يديّ عند الحنفية. ورد الغسل ثلاثاً قبل غمس اليد في إناء الماء.','أغسل يديّ'],
      en:['Wash my hands three times','I wash my hands at the tap. The hadith teaches washing three times before dipping a hand into a vessel of water.','Wash my hands'],
      de:['Meine Hände dreimal waschen','Ich wasche meine Hände am Wasserhahn. Der Hadith lehrt, die Hände dreimal zu waschen, bevor man sie in ein Wassergefäß taucht.','Hände waschen']
    }},
    {art:'wake-nose',motion:'nose',source:3295,count:true,copy:{
      ar:['أستنثر ثلاثاً في الوضوء','إذا توضّأت بعد الاستيقاظ، أستنشق الماء برفق ثم أخرجه من أنفي، وأكرّر ذلك ثلاثاً.','أستنشق وأستنثر'],
      en:['Clear my nose three times during wudu','When I make wudu after waking, I gently draw water into my nose and blow it out. I do this three times.','Draw in and blow out the water'],
      de:['Bei Wudu die Nase dreimal reinigen','Wenn ich nach dem Aufwachen Wudu mache, ziehe ich vorsichtig etwas Wasser in die Nase und schnäuze es aus. Das mache ich dreimal.','Wasser einziehen und ausschnäuzen']
    }}
  ];
  const controls = {
    ar:{finish:'أنهي المرحلة',side:['الجانب الأيسر','الجانب الأيمن'],sideRetry:'أجرّب الجانب الآخر.',sidePrompt:'على أي جانب أبدأ؟'},
    en:{finish:'Finish',side:['Left side','Right side'],sideRetry:'Try the other side.',sidePrompt:'Which side do I start on?'},
    de:{finish:'Abschließen',side:['Linke Seite','Rechte Seite'],sideRetry:'Versuch es mit der anderen Seite.',sidePrompt:'Auf welcher Seite beginne ich?'}
  };
  const motionFrame = (name,index) => `assets/h11/wake-${name}-motion-${index}.webp${window.HHAssetQuery}`;
  const bedroomArt = name => `assets/h11/${name}.webp`;
  let gestures;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
gestures={
    ar:[(isGirl?"اسحبي العلامة فوق الفراش يميناً ويساراً.":"اسحب العلامة فوق الفراش يميناً ويساراً."),(isGirl?"اسحبي العلامة فوق الوجه.":"اسحب العلامة فوق الوجه."),(isGirl?"حرّكي اليدين يميناً ويساراً.":"حرّك اليدين يميناً ويساراً."),(isGirl?"حرّكي يدك لأعلى ثم لأسفل.":"حرّك يدك لأعلى ثم لأسفل."),(isGirl?"اجمعي الكفّين":"اجمع الكفّين"),'أمسح بعد القراءة','أفرّق الكفّين',(isGirl?"المسي الحنفية داخل الصورة.":"المس الحنفية داخل الصورة.")],
    en:['Drag the marker across the bed and back.','Drag the marker over the face.','Move the hands from side to side.','Move your hand up and then down.','Cup my hands together','Wipe after reciting','Open my hands','Tap the faucet in the picture.'],
    de:['Ziehe die Markierung über das Bett und zurück.','Ziehe die Markierung über das Gesicht.','Bewege die Hände hin und her.','Bewege deine Hand nach oben und wieder nach unten.','Hände zusammenlegen','Nach dem Lesen streichen','Hände öffnen','Tippe auf den Wasserhahn im Bild.']
  };
});


  function bindGesture(target, axis, apply) {
    let drag;
    target.addEventListener('pointerdown', event => {
      if (drag || event.button !== 0 || target.disabled) return;
      drag = {id:event.pointerId, origin:event[axis]};
      target.setPointerCapture(event.pointerId);
    });
    target.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId || target.disabled) return;
      const delta = event[axis] - drag.origin;
      if (Math.abs(delta) < 20) return;
      drag.origin = event[axis];
      apply(Math.sign(delta));
    });
    target.addEventListener('lostpointercapture', () => {drag = undefined;});
  }
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; }
    catch { return {}; }
  }
  function open({lang = 'ar', stage = 'h11', character: requested, onClose, onComplete} = {}) {
    if (document.querySelector('.h11-dialog[open]')) return;
    if (!Object.hasOwn(lessons,lang)) lang = 'ar';
    if (!playable.includes(stage)) return;
    if (stage === 'h12') return window.HUDHUDH12.open({lang,onClose,onComplete});
    const wake = stage === 'h10';
    const t = (wake ? waking : lessons)[lang];
    const pages = wake
      ? [wakeFace, ...wakeCards.slice(0, 2), ...wakeWash, ...wakeCards.slice(2)]
      : [...sleepActions, ...cards];
    const ui = controls[lang];
    const first = wake ? 1 : 0;
    const character = window.HUDHUDPlayer?.resolve(requested) || (requested === 'girl' ? 'girl' : 'boy');
    const key = wake ? 'hudhud-wake-v1' : 'hudhud-h11-v2';
    const state = read(key);
    const last = pages.length + 1;
    let step = first;

    const el = (tag, style, content) => {
      const node = document.createElement(tag);
      if (style) node.className = style;
      if (content) node.textContent = content;
      return node;
    };
    const button = (content, onClick, style) => {
      const b = el('button', style, content);
      b.type = 'button';
      b.onclick = onClick;
      return b;
    };
    const dialog = el('dialog', 'l05-dialog l04-dialog h11-dialog');
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label', t.title);
    if(!state.complete&&!HHPlace.done(stage)&&Number.isInteger(state.step)&&state.step>first&&state.step<last){
      step=state.step;HHPlace.restart(dialog,lang,()=>go(first));
    }
    function go(next) {
      step = next;
      const complete = step === last || state.complete === true;
      state.complete = complete;
      try { localStorage.setItem(key, JSON.stringify({step, complete})); } catch {}
      if (step === last) {
        window.HUDHUDProgress?.mark(stage);
        onComplete?.();
      }
      render();
    }
    function render() {
      const shell = el('div', 'l05-shell');
      const header = el('header');
      const main = el('main');
      const art = el('div', 'l04-art h11-art');
      const img = el('img');
      const card = pages[step - 1];
      const interactive = card && (card.chooseSide || card === cards[1] || card === wakeFace || card === sleepActions[0] || card === sleepActions[1] || card.motion);
      const replacement = card?.chooseSide ? 'sleep-neutral' : card === cards[1] ? 'sleep-palms-apart' : card === wakeFace ? 'wake-face-ready' : card === sleepActions[1] ? 'sleep-bed-left' : '';
      const src = replacement ? bedroomArt(replacement) : card?.motion ? motionFrame(card.motion,0) : card?.copy ? `assets/h11/${card.art}.webp` : card?.art || (card ? `assets/h11/${character}-${card.image}.webp` : room);
      if(card?.image && !interactive && window.HUDHUDLessonLook) window.HUDHUDLessonLook.set(img,src,character);
      else img.src = src;
      img.alt = '';
      img.width = card?.copy ? 512 : card?.collection ? 768 : 1200;
      img.height = card?.copy ? 512 : card?.collection ? 1024 : 800;
      const scene = interactive ? el('div','h11-gesture-scene') : art;
      scene.append(img);
      if (interactive) art.append(scene);
      const panel = el('section', 'l05-panel');
      const progress = el('progress', 'l04-progress');
      progress.max = pages.length;
      progress.value = Math.min(step, pages.length);
      progress.setAttribute('aria-label', t.title);
      header.append(button(t.back, () => dialog.close(), 'l05-back'), el('strong', '', t.title), progress);

      if (card) {
        const original = (wake ? wakeCards : cards).indexOf(card);
        const [title, description] = card.copy?.[lang] || t.cards[original];
        const words = el('p', 'h11-words', card.words);
        words.lang = 'ar';
        words.dir = 'rtl';
        const actions = el('div', 'l05-actions h11-reading-actions');
        const next = button(step === pages.length ? ui.finish : t.next, () => go(step + 1), 'l05-primary');
        actions.append(next);
        const hints = gestures[lang];
        const format = new Intl.NumberFormat(lang === 'ar' ? 'ar-u-nu-arab' : lang);
        const feedback = el('p','l05-text');
        feedback.setAttribute('role','status');
        const show = path => {img.src = path;};
        const preload = paths => paths.forEach(path => {const image = new Image(); image.src = path;});
        function target(label, x, y, action, arrow) {
          const spot = button(arrow || label, action, 'h11-scene-control');
          spot.setAttribute('aria-label',label);
          spot.style.left = x + '%';
          spot.style.top = y + '%';
          scene.append(spot);
          return spot;
        }
        const enable = () => {
          next.disabled = false;
          next.focus({preventScroll:true});
        };
        if (card.chooseSide) {
          const poses = ['sleep-left','sleep-right'].map(bedroomArt);
          preload(poses);
          next.disabled = true;
          const choices = el('div', 'l05-actions h11-side-choices');HUDHUDQuiz.mix(choices,'button');
          ui.side.forEach((label, index) => {
            const choice = button(label, () => {
              show(poses[index]);
              for (const option of choices.children) {
                option.setAttribute('aria-pressed', String(option === choice));
              }
              feedback.textContent = index === 1 ? description : ui.sideRetry;
              next.disabled = index !== 1;
            }, 'l05-back');
            choice.setAttribute('aria-pressed', 'false');
            choices.append(choice);
          });
          panel.append(el('h1','',title),el('p','l05-text',ui.sidePrompt),choices,feedback,actions);
        } else if (card === cards[1]) {
          const poses = ['sleep-palms-apart','sleep-palms-together','sleep-palms-wipe'].map(bedroomArt);
          preload(poses);
          let phase = 0, rounds = 0;
          next.disabled = true;
          const spot = target(hints[4],50,82,() => {
            phase = (phase + 1) % poses.length;
            show(poses[phase]);
            spot.textContent = hints[4 + phase];
            spot.setAttribute('aria-label',spot.textContent);
            if (phase === 2) rounds++;
            feedback.textContent = format.format(rounds) + ' / ' + format.format(3);
            if (rounds === 3 && phase === 0) {spot.disabled = true;enable();}
          });
          panel.append(el('h1','',title),words,el('p','l05-text',description),feedback,actions);
        } else if (interactive) {
          const isBed = card === sleepActions[1], isFace = card === wakeFace;
          const axis = isFace || card.motion === 'nose' ? 'clientY' : 'clientX';
          const required = card.motion ? 6 : isBed ? 2 : 1;
          const hint = hints[card === sleepActions[0] ? 7 : isBed ? 0 : isFace ? 1 : card.motion === 'hands' ? 2 : 3];
          const frames = card.motion ? [0,1,2,3].map(i=>motionFrame(card.motion,i)) :
            isBed ? ['sleep-bed-left','sleep-bed-right'].map(bedroomArt) :
            isFace ? ['wake-face-ready','wake-face-wipe'].map(bedroomArt) : [src,bedroomArt('sleep-tap-water')];
          preload(frames);
          let strokes = 0, previous = 0;
          next.disabled = true;
          const stroke = direction => {
            if (spot.disabled || direction === previous) return;
            window.HUDHUDSfx?.play(isBed || isFace ? 'cloth' : 'water');
            previous = direction;
            let frame = 1;
            if (isBed) frame = direction < 0 ? 0 : 1;
            if (card.motion === 'hands') frame = strokes % 2 ? 2 : 1;
            if (card.motion === 'nose') frame = strokes % 2 ? 3 : 2;
            show(frames[frame]);
            if (isBed) spot.style.left = (direction < 0 ? 30 : 74) + '%';
            strokes++;
            if (card.motion) feedback.textContent = format.format(Math.floor(strokes / 2)) + ' / ' + format.format(3);
            if (strokes === required) {spot.disabled = true;enable();}
          };
          const [x,y] = card === sleepActions[0] ? [53,40] : isBed ? [30,64] : isFace ? [64,46] : [50,63];
          const spot = target(hint,x,y,
            event => {if (card === sleepActions[0] || event.detail === 0) stroke(previous === 1 ? -1 : 1);},
            card === sleepActions[0] ? '＋' : axis === 'clientY' ? '↕' : '↔');
          spot.dataset.sfx = 'custom';
          if (card !== sleepActions[0]) bindGesture(spot,axis,stroke);
          panel.append(el('h1','',title),el('p','l05-text',description),el('p','l05-text',hint),feedback,actions);
        } else if (card.recall) {
          words.hidden = next.disabled = true;
          const choices = el('div','l05-actions h11-reading-actions');HUDHUDQuiz.mix(choices,'button');
          const wrong = button(t.options[0],()=>{feedback.textContent=HUDHUDQuiz.hint(feedback,'wake',t.retry,lang,0);},'l05-back');
          const correct = button(t.options[1],()=>{
            words.hidden = false;
            feedback.textContent = '';
            wrong.disabled = correct.disabled = true;
            enable();
          },'l05-back');
          choices.append(wrong,correct);
          panel.append(el('h1','',title),el('p','l05-text',description),choices,feedback,words,actions);
        } else if (card.surahs) {
          let rounds = 0;
          const count = button('',()=>{
            rounds++;
            labelCount();
            count.disabled = rounds === 3;
            if (rounds === 3) enable();
          },'l05-back');
          const labelCount = () => {count.textContent = t.readSurahs + ' · ' + format.format(rounds) + ' / ' + format.format(3);};
          labelCount();
          next.disabled = true;
          panel.append(el('h1', '', title), el('p', 'l05-text', description));
          for (const [name, verses] of (card.surahs ? morningSurahs : [])) {
            const section = el('details');
            section.lang = 'ar';
            section.dir = 'rtl';
            section.append(el('summary', 'l05-text', name), el('p', 'h11-words', 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n' + verses));
            panel.append(section);
          }
          panel.append(count);
          panel.append(actions);
        } else {
          panel.append(el('h1', '', title));
          if (card.words) panel.append(words);
          const meaning = t.meanings?.[original];
          if (meaning) panel.append(el('p', 'prayer-meaning', meaning));
          panel.append(el('p', 'l05-text', description), actions);
        }
      } else if (step === 0) {
        panel.append(el('h1', '', t.title), el('p', 'l05-text', t.intro), button(t.start, () => go(1), 'l05-primary'));
      } else {
        panel.append(el('h1', '', t.done), button(t.back, () => dialog.close(), 'l05-primary'), button(t.again, () => go(first), 'l05-back'));
      }
      main.append(art, panel);
      shell.append(header, main);
      dialog.replaceChildren(shell);
      const heading = panel.querySelector('h1');
      heading.tabIndex = -1;
      if (dialog.open) heading.focus({preventScroll:true});
    }
    dialog.addEventListener('close', () => {dialog.remove();onClose?.();},{once:true});
    document.body.append(dialog);
    render();
    dialog.showModal();
    dialog.querySelector('h1').focus({preventScroll:true});
  }
  window.HUDHUDH11 = {open, playable};
})();
