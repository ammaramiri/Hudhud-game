(() => {
  'use strict';
  const scenes = [
    ['', ['أركان الصلاة','Pillars of prayer','Säulen des Gebets'],
      ['الركن جزء أساسي من الصلاة. أتعرّف إلى الأركان في مثال صلاة الفجر، ركعتين أصليهما وحدي.','A pillar is an essential part of prayer. Explore the pillars in an example: praying the two units of Fajr on your own.','Eine Säule ist ein wesentlicher Teil des Gebets. Lerne sie am Beispiel der zwei Rakʿāt des allein gebeteten Frühgebets kennen.']],
    ['m11/m11-:c-up-detail-v5', ['أبدأ الصلاة','I begin the prayer','Ich beginne das Gebet'],
      ['أقف في صلاة الفرض إذا كنت أستطيع، ثم أقول «الله أكبر» تكبيرة الإحرام. وأقرأ الفاتحة في كل ركعة.','If able, I stand for the obligatory prayer, then begin with Allāhu akbar. I recite Al-Fātiḥah in each unit.','Wenn ich kann, stehe ich beim Pflichtgebet. Ich beginne mit Allāhu akbar und rezitiere in jeder Rakʿah Al-Fātiḥah.']],
    ['m23/:c-bow', ['أركع ثم أعتدل','I bow, then stand upright','Ich verbeuge mich und richte mich auf'],
      ['أركع وأستقرّ لحظة. ثم أرفع من الركوع وأستقرّ قائماً. هذا السكون هو الطمأنينة.','I bow and settle briefly. Then I rise from bowing and settle upright. This calm pause is called ṭumaʾnīnah.','Ich verbeuge mich und halte kurz inne. Dann richte ich mich auf und stehe ruhig. Dieses Innehalten heißt Ṭumaʾnīnah.']],
    ['m23/:c-upright', ['أثبت بعد الركوع','I pause after bowing','Ich halte nach der Verbeugung inne'],
      ['بعد أن أعتدل وأطمئنّ، أنزل للسجود. أراعي الترتيب في كل ركعة.','After standing upright and pausing, I go down to prostrate. I keep this order in each unit.','Wenn ich aufrecht und ruhig stehe, gehe ich zur Niederwerfung über. Ich halte die Reihenfolge in jeder Rakʿah ein.']],
    ['m24/:c-prostrate', ['أسجد ثم أرفع','I prostrate and rise','Ich werfe mich nieder und hebe mich wieder'],
      ['أسجد وأطمئنّ، ثم أرفع من السجود. لكل ركعة سجدتان وبينهما جلسة.','I prostrate, pause, then rise from prostration. Each unit has two prostrations with a sitting between them.','Ich werfe mich nieder, halte inne und hebe mich wieder. Jede Rakʿah hat zwei Niederwerfungen mit einem Sitzen dazwischen.']],
    ['m24/:c-sit', ['أجلس بين السجدتين','I sit between prostrations','Ich sitze zwischen den Niederwerfungen'],
      ['أجلس وأستقرّ، ثم أسجد مرة ثانية. بعد تمام الركعة الأولى أقوم للثانية.','I sit calmly, then prostrate again. After the first unit, I stand for the second.','Ich sitze ruhig und werfe mich erneut nieder. Nach der ersten Rakʿah stehe ich zur zweiten auf.']],
    ['m29/:c-iftirash', ['أجلس للتشهّد الأخير','I sit for the final tashahhud','Ich sitze zum letzten Taschahhud'],
      ['بعد السجدة الثانية من الركعة الأخيرة، أجلس للتشهّد الأخير ثم أصلّي على النبي ﷺ.','After the second prostration of the final unit, I sit for the final tashahhud and send blessings on the Prophet.','Nach der zweiten Niederwerfung der letzten Rakʿah setze ich mich und spreche den letzten Taschahhud und die Segenswünsche für den Propheten.']],
    ['m27/:c-salam-right', ['أختم بالتسليم','I finish with salām','Ich beende das Gebet mit dem Salām'],
      ['أسلّم وأنا جالس، إلى اليمين ثم اليسار. هكذا أختم الصلاة.','While sitting, I give salām to the right, then to the left. This ends the prayer.','Im Sitzen spreche ich den Salām nach rechts und dann nach links. So beende ich das Gebet.']]
  ];
  const reviews = [
    [['ماذا أفعل بعد الركوع؟','What comes after bowing?','Was folgt nach der Verbeugung?'],[2,3],3],
    [['ماذا أفعل بين السجدتين؟','What do I do between prostrations?','Was mache ich zwischen den Niederwerfungen?'],[5,4],5],
    [['كيف أختم الصلاة بعد الصلاة على النبي ﷺ؟','How do I finish after sending blessings on the Prophet?','Wie beende ich das Gebet nach den Segenswünschen?'],[1,7],7]
  ];
  let ui;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
ui=[
    ['إلى قاعة الصلاة',(isGirl?"أكملي":"أكمل"),'أنهي الدرس',(isGirl?"جرّبي مرة أخرى.":"جرّب مرة أخرى."),'أحسنت.','مرجع تصنيف الأركان','ترتيب الأركان والطمأنينة يرافقان الصلاة كلها.'],
    ['Back to the prayer hall','Continue','Finish','Try again.','Well done.','Reference for this list','Order and calm pauses apply throughout the prayer.'],
    ['Zum Gebetssaal','Weiter','Abschließen','Versuche es erneut.','Gut gemacht.','Quelle zur Einteilung','Reihenfolge und Ruhe gehören zum ganzen Gebet.']
  ];
});

  function make(tag, label, cls) {
    const node = document.createElement(tag);
    if (label) node.textContent = label;
    if (cls) node.className = cls;
    return node;
  }
  window.HUDHUDM33 = {open({lang='ar',onClose}={}) {
    if (document.querySelector('.m33-dialog[open]')) return;
    const loc = ({ar:0,en:1,de:2})[lang] ?? 0;
    const [back,next,finish,retry,good,reference,summary] = ui[loc];
    const character = window.HUDHUDPlayer?.resolve() === 'girl' ? 'girl' : 'boy';
    const title = scenes[0][1][loc];
    const dialog = make('dialog','','l05-dialog l04-dialog h11-dialog m33-dialog');
    dialog.lang = ['ar','en','de'][loc];
    dialog.dir = loc === 0 ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label',title);
    let step = 0;
    function button(label,action,style='l05-back') {
      const node = make('button',label,style);
      node.type = 'button';
      node.onclick = action;
      return node;
    }
    function picture(index, alt='') {
      const path = scenes[index][0].replace(':c',character);
      const img = make('img');
      img.alt = alt;
      const src = 'assets/' + (path || 'm33/intro') + '.webp';
      if (path && window.HUDHUDLessonLook) window.HUDHUDLessonLook.set(img,src,character);
      else img.src=src;
      return img;
    }
    const checkpoint=HHPlace.get('m33',scenes.length+reviews.length-1);
    if(checkpoint?.at){
      step=checkpoint.at;
      HHPlace.restart(dialog,dialog.lang,()=>{step=0;render()});
    }
    function render() {
      HHPlace.put('m33',step);
      const scene = scenes[step];
      const review = reviews[step-scenes.length];
      const shell = make('div','','l05-shell');
      const header = make('header');
      const progress = make('progress','','l04-progress');
      const total = scenes.length + reviews.length;
      progress.max = total;
      progress.value = step + 1;
      progress.setAttribute('aria-label',title);
      header.append(button(back,()=>dialog.close()),make('strong',title),progress);
      const main = make('main','','m33-main');
      const panel = make('section','','l05-panel');
      const heading = make('h1',scene ? scene[1][loc] : review[0][loc]);
      heading.tabIndex = -1;
      panel.append(heading);
      const advance = button(step === total-1 ? finish : next,()=>{
        if (!dialog.open || step >= total) return;
        step++;
        if (step === total) {
          window.HUDHUDProgress?.mark('m33');
          dialog.close();
        } else render();
      },'l05-primary');
      if (scene) {
        const art = make('div','','l04-art h11-art');
        art.append(picture(step));
        main.append(art);
        panel.append(make('p',scene[2][loc],'l05-text'));
        if (step === scenes.length-1) {
          panel.append(make('p',summary,'l05-text'));
        }
      } else {
        const choices = make('div','','m33-choices');HUDHUDQuiz.mix(choices,'button');
        const feedback = make('p','','l05-text');
        feedback.setAttribute('role','status');
        advance.disabled = true;
        for (const id of review[1]) {
          const label = scenes[id][1][loc];
          const option = button('',()=>{
            if (!advance.disabled) return;
            feedback.textContent = id === review[2] ? good : HUDHUDQuiz.hint(feedback,'still',retry,lang,0);
            if (id !== review[2]) return;
            option.setAttribute('aria-pressed','true');
            advance.disabled = false;
            advance.focus();
          });
          option.setAttribute('aria-pressed','false');
          option.append(picture(id),make('span',label));
          choices.append(option);
        }
        panel.append(choices,feedback);
      }
      const actions = make('div','','l05-actions');
      actions.append(advance);
      panel.append(actions);
      main.append(panel);
      shell.append(header,main);
      dialog.replaceChildren(shell);
      if (dialog.open) heading.focus({preventScroll:true});
    }
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});
    document.body.append(dialog);
    render();
    dialog.showModal();
    dialog.querySelector('h1').focus({preventScroll:true});
  }};
})();
