(() => {
  'use strict';
  const paths = {
    ramadan: [
      ['لماذا نصوم؟','Why do we fast?','Warum fasten wir?'],
      ['من السحور إلى الإفطار','From suhoor to iftar','Vom Suhur zum Iftar'],
      ['ما الذي يفسد صيامي؟','What breaks my fast?','Was bricht das Fasten?'],
      ['متى يُسمح بالفطر؟','When may I break a fast?','Wann darf ich das Fasten unterbrechen?'],
      ['يوم في رمضان','A day in Ramadan','Ein Tag im Ramadan']
    ],
    eidFitr: [
      ['أساعد في تجهيز زكاة الفطر','I help prepare Zakat al-Fitr','Ich helfe bei der Zakat al-Fitr'],
      ['صباح عيد الفطر','Eid al-Fitr morning','Der Morgen von Eid al-Fitr']
    ],
    hajj: [
      ['أستعد لرحلة الحج','Get ready for Hajj','Die Hadsch vorbereiten'],
      ['أتتبّع رحلة الحاج','Follow the pilgrim’s journey','Den Weg eines Pilgers verfolgen'],
      ['أرتّب محطات الحج','Put Hajj stops in order','Hadsch-Stationen ordnen']
    ],
    eidAdha: [
      ['صباح عيد الأضحى','Eid al-Adha morning','Der Morgen von Eid al-Adha'],
      ['الأضحية والمشاركة','Sacrifice and sharing','Opferfest und Teilen']
    ]
  };
  const labels = {
    ar:['إلى ساحة المواسم','قيد الإعداد'],
    en:['Back to the seasonal courtyard','In preparation'],
    de:['Zum Festzeiten-Hof','In Vorbereitung']
  };

  const lessons = {
    ramadan: [['m37','HUDHUDRamadanWelcome'],['m38','HUDHUDRamadanFast'],['m39','HUDHUDRamadanBreaks'],['m40','HUDHUDRamadanExemptions'],['m41','HUDHUDRamadanDay']],
    eidFitr: [['m42','HUDHUDEidFitrZakat'],['m43','HUDHUDEidFitrMorning']],
    hajj: [['m44','HUDHUDHajjPreparation'],['m45','HUDHUDHajjJourney'],['m46','HUDHUDHajjOrder']],
    eidAdha: [['m47','HUDHUDEidAdhaMorning'],['m48','HUDHUDEidAdhaSharing']]
  };

  window.HUDHUDSeasons = {replay(id,lang){
 const row=Object.values(lessons).flat().find(x=>x[0]===id);window[row[1]].open(lang,()=>{});
 },ids:Object.values(lessons).flat().map(([id])=>id),open(lang, path, title) {
    if (!paths[path] || document.querySelector('.season-path[open]')) return;
    const index = lang === 'ar' ? 0 : lang === 'en' ? 1 : 2;
    const [back, status] = labels[lang] || labels.de;
    const dialog = document.createElement('dialog');
    dialog.className = 'm09-hall-dialog season-path';
    dialog.lang = lang;
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.setAttribute('aria-label', title);
    const head = document.createElement('header');
    head.className = 'm09-hall-head';
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = back;
    close.onclick = () => dialog.close();
    const heading = document.createElement('h2');
    heading.textContent = title;
    head.append(close, heading);
    const list = document.createElement('ol');
    list.className = 'm09-hall-list';
    for (const [stepIndex,step] of paths[path].entries()) {
      const row = document.createElement('li');
      const [id, handler]=lessons[path]?.[stepIndex] || [];
      const lesson=window[handler];
      if(lesson){
        const start=document.createElement('button');
        start.type='button';
        start.className='is-playable';
        start.textContent=step[index]+(window.HUDHUDProgress?.isCompleted(id)?' ✓':'');
        start.onclick=()=>{
          dialog.close();
          lesson.open(lang,()=>{if(!window.HUDHUDFinish.busy)window.HUDHUDSeasons.open(lang,path,title)});
        };
        row.append(start);
      }else row.textContent=step[index]+' · '+status;
      list.append(row);
    }
    dialog.append(head, list);
    dialog.addEventListener('close', () => dialog.remove(), {once:true});
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
