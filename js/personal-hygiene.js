(() => {
  'use strict';
  window.HUDHUDPersonalHygiene = {
    stage: 'h16',
    folder: 'h16',
    scenes: [
      {art:'wet',x:50,y:57}, {art:'soap',x:38,y:34}, {art:'scrub',x:50,y:55},
      {art:'rinse',x:50,y:58}, {art:'dry',x:50,y:60}, {art:'paste',x:50,y:55},
      {art:'brushing-close-up',x:52,y:60}
    ],
    doneArt: 'assets/h16/brushing-close-up-done.webp',
    locales: {
      ar:{
        title:'أعتني بنظافتي', back:'إلى الحمّام', get next(){return window.HUDHUDPlayer.address("أكمل","أكملي")}, finish:'أنهي المرحلة',
        done:'أيدٍ نظيفة وأسنان نظيفة', summary:'أغسل يديّ بعد الحمّام وقبل الأكل. أفرّش أسناني مرتين كل يوم، إحداهما قبل النوم.',
        steps:[
          ['أبلّل يديّ','أبلّل يديّ بماء جارٍ، ثم أغلق الصنبور.','الماء','ابتلّت يداي.'],
          ['أضع الصابون','أضغط على عبوة الصابون وأضع قليلاً منه على يديّ.','عبوة الصابون','الصابون على يديّ.'],
          ['أفرك يديّ','أفرك الكفّين وظهر اليدين وبين الأصابع وتحت الأظافر لمدة ٢٠ ثانية.','اليدان','فركت يديّ جيداً.'],
          ['أشطف يديّ','أشطف الصابون بماء جارٍ، ثم أغلق الصنبور.','الماء','زال الصابون.'],
          ['أجفّف يديّ','أجفّف يديّ بمنشفة نظيفة.','المنشفة','يداي جافّتان.'],
          ['أجهّز فرشاتي','أستخدم فرشاة ناعمة ومعجوناً بالفلورايد. للصغار من ٣ إلى ٦ سنوات تكفي كمية بحجم حبّة البازلاء.','الفرشاة والمعجون','الفرشاة جاهزة.'],
          ['أفرّش أسناني','أفرّش برفق لمدة دقيقتين. أنظّف السطوح الخارجية والداخلية وأماكن المضغ، ثم أبصق المعجون.','فرشاة الأسنان','نظّفت أسناني.']
        ]
      },
      en:{
        title:'I take care of my hygiene',back:'Back to the bathroom',next:'Continue',finish:'Finish',
        done:'Clean hands and clean teeth',summary:'I wash my hands after using the toilet and before eating. I brush twice a day, including before bed.',
        steps:[
          ['Wet my hands','Wet both hands under running water, then turn off the tap.','Water','My hands are wet.'],
          ['Use soap','Press the dispenser and put a little soap on your hands.','Soap dispenser','I have soap on my hands.'],
          ['Scrub my hands','Scrub the palms, backs of the hands, between fingers and under nails for 20 seconds.','Hands','I scrubbed my hands.'],
          ['Rinse my hands','Rinse off the soap under running water, then turn off the tap.','Water','The soap is gone.'],
          ['Dry my hands','Dry both hands with a clean towel.','Towel','My hands are dry.'],
          ['Get my toothbrush ready','Use a soft brush and fluoride toothpaste. A pea-sized amount is enough for children ages 3 to 6.','Toothbrush and toothpaste','My toothbrush is ready.'],
          ['Brush my teeth','Brush gently for two minutes. Clean the outside, inside and chewing surfaces, then spit out the toothpaste.','Toothbrush','I brushed my teeth.']
        ]
      },
      de:{
        title:'Ich pflege mich',back:'Zurück ins Bad',next:'Weiter',finish:'Abschließen',
        done:'Saubere Hände und saubere Zähne',summary:'Ich wasche meine Hände nach der Toilette und vor dem Essen. Ich putze zweimal täglich die Zähne, auch vor dem Schlafengehen.',
        steps:[
          ['Meine Hände nass machen','Mach beide Hände unter fließendem Wasser nass. Dreh dann den Hahn zu.','Wasser','Meine Hände sind nass.'],
          ['Seife benutzen','Drück auf den Spender und gib etwas Seife auf deine Hände.','Seifenspender','Ich habe Seife auf den Händen.'],
          ['Meine Hände einseifen','Reibe 20 Sekunden lang Handflächen, Handrücken, Fingerzwischenräume und unter den Nägeln.','Hände','Ich habe meine Hände gründlich eingerieben.'],
          ['Meine Hände abspülen','Spül die Seife unter fließendem Wasser ab. Dreh dann den Hahn zu.','Wasser','Die Seife ist weg.'],
          ['Meine Hände abtrocknen','Trockne beide Hände mit einem sauberen Handtuch ab.','Handtuch','Meine Hände sind trocken.'],
          ['Meine Zahnbürste vorbereiten','Nimm eine weiche Bürste und Fluoridzahnpasta. Für Kinder von 3 bis 6 Jahren reicht eine erbsengroße Menge.','Zahnbürste und Zahnpasta','Meine Zahnbürste ist bereit.'],
          ['Meine Zähne putzen','Putze zwei Minuten lang sanft die Außenflächen, Innenflächen und Kauflächen. Spuck danach die Zahnpasta aus.','Zahnbürste','Ich habe meine Zähne geputzt.']
        ]
      }
    },
    sources: [['CDC','https://www.cdc.gov/clean-hands/about/index.html'],['ADA','https://www.mouthhealthy.org/all-topics-a-z/brushing-your-teeth']]
  };
})();
