(()=>{
'use strict';
const progress=window.HUDHUDProgress, wings=progress.wings, areas=Object.keys(wings);
const names={
 l02:'أعبد الله وحده|Ich bete Allah allein an|I worship Allah alone',
 mushafGuide:'أتعرّف على مصحفي|Ich erkunde meinen Koran|Exploring my Quran',
 tajwid:'أكتشف التجويد|Ich entdecke Tadschwīd|Discovering tajwid',
 l21:'صبر أيوب عليه السلام|Die Geduld von Ayyub|The patience of Ayyub',
 l1:'معرفة الله|Allah kennenlernen|Knowing Allah',l2:'الإسلام والإيمان|Islam und Glaube|Islam and faith',l3:'القرآن الكريم|Der Koran|The Quran',l4:'أفكّر وأتحقّق|Nachdenken und prüfen|Think and check',l5:'عالم الحكايات|Geschichten|Story world',
 l01:'أكتشف نعم الله|Allahs Gaben entdecken|Discover Allah’s gifts',l04:'أسماء الله ومعانيها|Allahs Namen|Names of Allah',l03:'أتوكّل على الله وآخذ بالأسباب|Ich vertraue auf Allah und tue meinen Teil|I put my trust in Allah and do my part',
 islamPillars:'أركان الإسلام|Säulen des Islam|Pillars of Islam',l12:'أتدبّر معنى آية|Über einen Vers nachdenken|Reflect on a verse',
 l13:'هل هذا يجلب الحظ؟|Bringt das Glück?|Does this bring luck?',l15:'لماذا أفعل هذا؟|Warum tue ich das?|Why do I do this?',l16:'أتحقّق قبل أن أنقل|Erst prüfen, dann erzählen|Check before sharing',
 l17:'الهدهد والخبر العظيم|Der Wiedehopf und die Nachricht|The hoopoe’s news',l18:'أصحاب البستان|Die Gartenbesitzer|Owners of the garden',l19:'سقاية الكلب العطشان|Wasser für den Hund|Water for a thirsty dog',l20:'أصحاب الغار|Die Männer in der Höhle|The men in the cave'
};
const pages={
 l06:['l06/page','أؤمن بالملائكة. خلقهم الله من نور، وهم يطيعونه. نزل جبريل بالقرآن بإذن الله. ومن الملائكة من يكتب أقوالنا وأعمالنا. أصدق في كلامي وأساعد غيري.|Ich glaube an die Engel. Allah erschuf sie aus Licht und sie gehorchen ihm. Dschibril überbrachte mit Allahs Erlaubnis den Koran. Engel schreiben unsere Worte und Taten auf. Ich bin ehrlich und helfe anderen.|I believe in angels. Allah created them from light and they obey Him. Jibril brought the Quran by Allah’s permission. Some angels record our words and deeds. I tell the truth and help others.'],
 islamPillars:['pillars/page','أركان الإسلام خمسة. الشهادتان، وإقام الصلاة، وإيتاء الزكاة، وصوم رمضان، وحجّ البيت لمن استطاع إليه سبيلاً.|Die fünf Säulen sind das Glaubensbekenntnis, das Gebet, die Zakat, das Fasten im Ramadan und der Hadsch für alle, die dazu in der Lage sind.|The five pillars are the testimony of faith, prayer, zakat, fasting in Ramadan and Hajj for those able to make the journey.'],
 shahada:['shahada/page','أشهد أن لا إله إلا الله، وأشهد أنّ محمداً رسول الله. أعبد الله وحده كما علّمني رسوله ﷺ.|Nur Allah verdient Anbetung. Muhammad ﷺ ist sein Gesandter. Ich bete Allah so an, wie sein Gesandter es mich lehrte.|Only Allah deserves worship. Muhammad ﷺ is His Messenger. I worship Allah as His Messenger taught me.'],
 l03:['l03/page','أتوكّل على الله وآخذ بالأسباب. أستطيع أن أصلح الخيط، ولا أستطيع أن آمر الريح. إن تعثّرتُ، أتعلّم وأحاول من جديد.|Ich vertraue auf Allah und tue meinen Teil. Ich kann die Schnur reparieren, aber nicht den Wind bestimmen. Ich lerne und versuche es noch einmal.|I trust Allah and do my part. I can fix the string but I cannot control the wind. I learn from setbacks and try again.'],
 l02:['l02/page','أصلّي لله وحده، وأدعوه أن يشفي صديقي. ويمكنني أن أطلب من أمينة المكتبة أن تناولني كتاباً.|Ich bete nur Allah an und bitte Ihn, meinen Freund zu heilen. Die Bibliothekarin darf ich bitten, mir ein Buch zu reichen.|I worship Allah alone and ask Him to heal my friend. I can ask the librarian to pass me a book.'],
 l01:['l01/care','أشكر الله على نعمه. أصغي لصديقي، وأحفظ الماء، وأشارك طعامي.|Ich danke Allah. Ich höre zu, spare Wasser und teile mein Essen.|I thank Allah by listening, saving water and sharing food.'],
 l04:['l04/quiet-dua','السميع، البصير، الغفور، الرزّاق. أذكر اسماً تعلّمته عندما أدعو الله.|As-Samīʿ, Al-Baṣīr, Al-Ghafūr, Ar-Razzāq. Beim Bittgebet erinnere ich mich an einen dieser Namen.|As-Samīʿ, Al-Baṣīr, Al-Ghafūr, Ar-Razzāq. I remember one of these names when I pray.'],
 l05:['l05/faith-book','أؤمن بالله وملائكته وكتبه ورسله واليوم الآخر والقدر خيره وشرّه.|Ich glaube an Allah, Seine Engel, Seine Bücher, Seine Gesandten, den Jüngsten Tag und die Vorherbestimmung im Guten wie im Schlechten.|I believe in Allah, His angels, His books, His messengers, the Last Day and divine decree, both good and bad.'],
 l10:['l10/return-to-shelf','أقلّب الصفحات برفق، وأعيد المصحف إلى مكانه بعد القراءة.|Ich blättere vorsichtig und stelle den Koran nach dem Lesen zurück.|I turn the pages gently and put the Quran back after reading.']
};
const pick=(txt,lang)=>txt.split('|')[['ar','de','en'].indexOf(lang)];
function translate(all){
 for(const [lang,list] of Object.entries(all)){
  for(const [id,txt] of Object.entries(names))list[id]=pick(txt,lang);
  areas.forEach((a,i)=>list[a]=list['l'+(i+1)]);
 }
}
const opener=document.getElementById('lib-open'),dialog=document.getElementById('lib-book');
function make(tag,txt='',cls=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=txt;
 if(tag==='button')e.type='button';
 return e
}
function update(scene,lang,list,travel){
 opener.hidden=scene!=='library'&&!areas.includes(scene);
 if(opener.hidden)return;
 const t=x=>pick(x,lang),num=n=>new Intl.NumberFormat(lang==='ar'?'ar-u-nu-arab':lang).format(n);
 const name=t('كتابي الصغير|Mein Buch|My little book');
 const stats=progress.stats('library');
 opener.textContent=name;
 opener.onclick=()=>{
  dialog.dir=lang==='ar'?'rtl':'ltr';dialog.lang=lang;
  const head=make('header'),title=make('h2',name),close=make('button',t('إغلاق|Schließen|Close'));
  title.id='lib-title';close.onclick=()=>dialog.close();head.append(title,close);
  const count=make('p',t('صفحاتي|Meine Seiten|My pages')+' · '+num(stats.done)+' / '+num(stats.total),'lib-count');
  function index(){
   dialog.replaceChildren(head,count);
   if(!stats.done)dialog.append(make('p',t('أنهِ درساً لتفتح صفحته المصوّرة هنا.|Schließe eine Aufgabe ab und entdecke die neue Buchseite.|Finish a lesson to unlock its illustrated page.')));
   areas.forEach((area,i)=>{
    const section=make('section'),banner=make('button',list[area],'lib-banner');
    banner.style.backgroundImage='linear-gradient(#1e18081a,#251a0bcb),url("assets/library/'+area+'.webp?v=0.38.22")';
    banner.disabled=scene!=='library';
    banner.onclick=()=>{dialog.close();travel('l'+(i+1))};
    section.append(banner);
    for(const id of wings[area]){
     const earned=progress.isCompleted(id),ready=!!pages[id],here=scene===area;
     const row=make('button',list[id],earned?'unlocked':'');
     const state=earned?t('أقرأ|Lesen|Read'):ready?t('متاح|Spielbar|Ready'):t('قيد الإعداد|In Arbeit|Planned');
     row.append(make('span',state));
     row.disabled=!ready||(!earned&&!here&&scene!=='library');
     row.onclick=()=>{
      if(!earned){dialog.close();travel(here?id:'l'+(i+1));return}
      const img=make('img');img.src='assets/'+pages[id][0]+'.webp';img.alt=list[id];
      const back=make('button',t('الفهرس|Inhalt|Contents'),'lib-back');
      back.onclick=()=>{index();dialog.scrollTop=0;close.focus()};
      dialog.replaceChildren(head,make('h3',list[id]),img,make('p',t(pages[id][1])),back);
      dialog.scrollTop=0;back.focus({preventScroll:true})
     };
     section.append(row)
    }
    dialog.append(section)
   })
  }
  index();dialog.showModal();dialog.scrollTop=0
 }
}
window.HUDHUDLibrary={translate,update};
})();
