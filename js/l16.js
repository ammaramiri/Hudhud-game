(()=>{
'use strict';
const src=new URL('../assets/l16/scenes.webp',document.currentScript.src).href;
const title='أتحقّق قبل أن أنقل|Erst prüfen, dann erzählen|Check before sharing';
const chapters=['أثر في الصفّ|Spuren im Klassenzimmer|Classroom clues','خبر الرحلة|Der Ausflug|The trip','خارج الصورة|Außerhalb des Bildes|Beyond the frame','رسالة مستعجلة|Eine eilige Nachricht|An urgent message','لغز المكتبة|Das Bibliotheksrätsel|The library mystery'];
let tasks;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
tasks=[
[0,0,'أوّل مهمّة لك|Dein erster Auftrag|Your first mission',((isGirl?"وصلتك رسالة تقول «سامر كسر الأصيص!» ما أول ما تفعلينه؟":"وصلتك رسالة تقول «سامر كسر الأصيص!» ما أول ما تفعله؟")+"|Du liest „Samir hat den Topf zerbrochen!“ Was tust du zuerst?|A message says “Samir broke the pot!” What do you do first?"),
'أتوقّف وأبحث عن الدليل/أنشر الخبر مع علامة استفهام/ألوم سامر|Erst nach Belegen suchen/Mit Fragezeichen weiterleiten/Samir beschuldigen|Pause and look for evidence/Forward it with a question mark/Blame Samir',
'حتى السؤال قد ينشر اتهاماً. أتثبّت كي لا أظلم أحداً.|Auch eine Frage kann ein Gerücht verbreiten. Ich prüfe, damit ich niemandem unrecht tue.|Even a question can spread a rumour. I check so I do not hurt someone unfairly.'],
[0,1,'عين المحقّق|Mit detektivischem Blick|Detective eyes',((isGirl?"المسي الحقيبة والأصيص في الصورة. ماذا تستطيعين أن تثبتي؟":"المس الحقيبة والأصيص في الصورة. ماذا تستطيع أن تثبت؟")+"|Tippe auf Rucksack und Topf. Was kannst du belegen?|Tap the backpack and the pot. What can you prove?"),'spots','رأيت حقيبة وأصيصاً مكسوراً. لم أرَ كيف انكسر.|Ich sehe einen Rucksack und einen kaputten Topf. Ich habe den Unfall nicht gesehen.|I see a backpack and a broken pot. I did not see how it broke.'],
[0,1,'رأيت أم سمعت؟|Gesehen oder gehört?|Seen or heard?',((isGirl?"ضعي كل جملة في مكانها.":"ضع كل جملة في مكانها.")+"|Ordne jede Aussage ein.|Sort each statement."),'sort','قد أسمع خبراً صحيحاً، لكنني أحتاج إلى دليل قبل نقله.|Was ich höre, kann stimmen. Vor dem Weitererzählen prüfe ich es.|What I hear might be true. I check before repeating it.'],
[0,1,'ماذا أقول للمعلّمة؟|Was sage ich der Lehrerin?|What do I tell my teacher?',((isGirl?"هناك قطع مكسورة على الأرض. اختاري كلاماً يساعد ويحفظ حقّ زميلك.":"هناك قطع مكسورة على الأرض. اختَر كلاماً يساعد ويحفظ حقّ زميلك.")+"|Auf dem Boden liegen Scherben. Wie kannst du helfen und fair bleiben?|There are broken pieces on the floor. What is helpful and fair?"),
'هناك قطع مكسورة ولا أعرف كيف انكسر الأصيص/سامر فعلها لأن حقيبته هنا/سأترك القطع وأغادر|Da sind Scherben. Ich weiß nicht, wie es geschah/Samirs Tasche ist hier. Er war es/Ich lasse die Scherben liegen und gehe|There are broken pieces. I did not see it happen/Samir’s bag is here so he did it/I will walk away without telling anyone',
'أبتعد عن القطع وأخبر شخصاً كبيراً بما رأيت فقط.|Ich halte Abstand und sage einem Erwachsenen, was ich gesehen habe.|I keep away and tell an adult what I saw.'],
[1,2,'هل أُلغيت الرحلة؟|Fällt der Ausflug aus?|Is the trip cancelled?',((isGirl?"اليوم ١٢ أيار. افتحي الأدلّة الثلاثة وابحثي عن صاحب كل خبر وتاريخه.":"اليوم ١٢ أيار. افتح الأدلّة الثلاثة وابحث عن صاحب كل خبر وتاريخه.")+"|Heute ist der 12. Mai. Öffne alle drei Hinweise. Achte auf Absender und Datum.|Today is 12 May. Open all three clues. Check who wrote each one and when."),'clues','إعلان هذا الأسبوع يتعلّق برحلتنا. الورقة القديمة تخصّ رحلة أخرى.|Die neue Mitteilung betrifft unseren Ausflug. Der alte Zettel gehört zu einem anderen.|This week’s notice is for our trip. The older note refers to a different one.'],
[1,2,'موعد الانطلاق|Wann geht es los?|When do we leave?','يسألك صديقك عن رحلة ١٣ أيار. بماذا تجيبه؟|Dein Freund fragt nach dem Ausflug am 13. Mai. Was antwortest du?|Your friend asks about the trip on 13 May. What do you say?',
'حسب إعلان المدرسة ننطلق الساعة التاسعة/أُلغيت كما تقول الورقة القديمة/الأكثر تداولاً هو الصحيح|Laut Schule geht es um neun los/Der alte Zettel sagt, sie fällt aus/Was alle teilen, stimmt|The school says we leave at nine/The old note says it is cancelled/The most shared message is right',
'أذكر المصدر والموعد معاً حتى يستطيع صديقي التحقّق.|Ich nenne Quelle und Zeit. So kann mein Freund selbst nachsehen.|I give the source and time so my friend can check too.'],
[2,3,'هل أُغلق الملعب كلّه؟|Ist der ganze Spielplatz gesperrt?|Is the entire playground closed?',((isGirl?"وصلتك هذه اللقطة. اسحبي المقبض لتكشفي ما بقي خارجها.":"وصلتك هذه اللقطة. اسحب المقبض لتكشف ما بقي خارجها.")+"|Ziehe den Regler und entdecke, was auf dem Ausschnitt fehlt.|Slide the handle to see what the cropped photo left out."),'crop','تغيّر معنى الخبر عندما رأينا الصورة كاملة.|Das ganze Foto verändert unseren Eindruck.|The full photo changes our impression.'],
[2,3,'أي عنوان دقيق؟|Welche Überschrift passt?|Which caption fits?',((isGirl?"اختاري العبارة التي تصف ما يظهر فقط.":"اختر العبارة التي تصف ما يظهر فقط.")+"|Beschreibe nur, was zu sehen ist.|Describe only what you can see."),
'حاجز حول جزء من الملعب/الملعب مغلق طوال العام/كل الألعاب معطّلة|Ein Teil ist abgesperrt/Der Platz bleibt das ganze Jahr zu/Alle Geräte sind kaputt|Part of the playground is fenced off/The playground is closed all year/Every ride is broken',
'قد تكون الصورة حقيقية ويضلّلنا قصّها أو العنوان المرفق بها.|Ein echtes Foto kann durch einen Ausschnitt oder Titel täuschen.|A real photo can mislead us if it is cropped or given a false caption.'],
[3,4,'أرسلها فوراً!|Sofort weiterschicken!|Forward this now!',((isGirl?"«أرسل الرسالة إلى عشرة أصدقاء خلال دقيقة لتربح درّاجة!» حدّدي علامتين تدعوان للحذر.":"«أرسل الرسالة إلى عشرة أصدقاء خلال دقيقة لتربح درّاجة!» حدّد علامتين تدعوان للحذر.")+"|„Schicke das in einer Minute an zehn Freunde und gewinne ein Fahrrad!“ Finde zwei Warnzeichen.|“Send this to ten friends in one minute to win a bike!” Find two warning signs."),
'الضغط بمهلة قصيرة/اشتراط نشر الرسالة/ذكر درّاجة/وجود كلمات قصيرة|Der Zeitdruck/Der Zwang zum Weiterleiten/Das Wort Fahrrad/Kurze Wörter|The time pressure/Being told to forward it/The word bike/Short words',
'أتوقّف ولا أفتح رابطاً مجهولاً. أُري الرسالة لشخص كبير أثق به.|Ich öffne keinen unbekannten Link. Ich zeige die Nachricht einer vertrauten erwachsenen Person.|I avoid unknown links and show the message to a trusted adult.'],
[3,4,'قبل الضغط على إرسال|Vor dem Senden|Before you hit send',((isGirl?"وصلتك صورة درجات زميلك. هي صحيحة. هل ترسلينها للمجموعة؟":"وصلتك صورة درجات زميلك. هي صحيحة. هل ترسلها للمجموعة؟")+"|Du hast ein echtes Foto von den Noten eines Mitschülers. Schickst du es der Gruppe?|You received a real photo of a classmate’s grades. Do you send it to the group?"),
'أحفظ خصوصيّته ولا أرسلها/أنشرها لأنّها صحيحة/أرسلها لصديق واحد|Nein, ich schütze seine Privatsphäre/Ja, das Bild ist echt/Nur an einen Freund|No, I respect their privacy/Yes, it is real/Only to one friend',
'صحّة الخبر لا تمنحني إذناً بنشر أسرار الآخرين.|Auch wahre Informationen können privat sein.|True information can still be private.'],
[3,2,'انتشر خطأ بسببي|Ich habe mich geirrt|I shared a mistake',((isGirl?"أرسلتِ أمس خبر إلغاء الرحلة إلى الصفّ ثم قرأت إعلان المدرسة. ماذا تفعل؟":"أرسلتَ أمس خبر إلغاء الرحلة إلى الصفّ ثم قرأت إعلان المدرسة. ماذا تفعل؟")+"|Gestern hast du der Klasse die Absage gemeldet. Jetzt kennst du den Schulhinweis. Was tust du?|Yesterday you told your class the trip was cancelled. Now you have read the school notice. What do you do?"),
'أصحّح الخبر أمام الصفّ نفسه/أحذف رسالتي فقط/أخبر صديقاً واحداً|Ich berichtige es vor der Klasse/Ich lösche nur meine Nachricht/Ich sage es nur einem Freund|Correct it for the same class/Just delete my message/Tell only one friend',
((isGirl?"قد يكون زملائي قرؤوا الخبر قبل حذفه. أرسلي التصحيح لمن وصلهم الخطأ.":"قد يكون زملائي قرؤوا الخبر قبل حذفه. أرسل التصحيح لمن وصلهم الخطأ.")+"|Andere haben es vielleicht schon gelesen. Ich informiere dieselbe Gruppe.|Others may already have read it. I correct it for the same group.")],
[3,2,'أكتب تصحيحاً|Meine Richtigstellung|Write a correction',((isGirl?"رتّبي رسالتك بدءاً بالاعتذار، ثم الخبر الصحيح، ثم مصدره.":"رتّب رسالتك بدءاً بالاعتذار، ثم الخبر الصحيح، ثم مصدره.")+"|Beginne mit der Entschuldigung, dann folgen die richtige Nachricht und die Quelle.|Put your apology first, then the correct news, then the source."),'fix','بهذا يستطيع من قرأ رسالتي الأولى أن يصحّح معلوماته.|So erfahren alle, was wirklich stimmt.|Now everyone who read my first message can update their plans.'],
[4,5,'اختفى الكتاب الأحمر|Das rote Buch fehlt|The missing red book',((isGirl?"قيل إنّ ليلى أخذت كتاب المكتبة. افتحي سجلّ الإعارة وشهادة زميل وملاحظة أمينة المكتبة.":"قيل إنّ ليلى أخذت كتاب المكتبة. افتح سجلّ الإعارة وشهادة زميل وملاحظة أمينة المكتبة.")+"|Jemand sagt, Laila habe das Buch genommen. Prüfe alle drei Hinweise.|Someone says Layla took the book. Examine all three clues."),'clues','ظهرت معلومة جديدة. أيّ دليل يحدّد مكان الكتاب؟|Welcher Hinweis zeigt, wo das Buch ist?|Which clue tells you where the book is?'],
[4,5,'أين الدليل؟|Was ist der Beleg?|Where is the evidence?',((isGirl?"اختاري الدليل الذي يحسم مكان الكتاب الآن.":"اختَر الدليل الذي يحسم مكان الكتاب الآن.")+"|Welcher Hinweis belegt, wo das Buch jetzt ist?|Which clue confirms where the book is now?"),
'أمينة المكتبة طابقت رقم الكتاب/شوهدت ليلى قرب الرفّ/تكرّر الخبر ثلاث مرّات|Die Bibliothekarin hat die Buchnummer geprüft/Laila stand am Regal/Drei Leute sagen es|The librarian checked the book number/Layla was near the shelf/Three people repeated it',
'الكتاب رقم ٢٧ على مكتب الإعارة. وجود ليلى قرب الرفّ لا يثبت أنها أخذته.|Buch 27 liegt auf dem Ausleihtisch. Lailas Nähe zum Regal beweist nichts.|Book 27 is on the library desk. Being near the shelf proves nothing about Layla.'],
[4,5,'ما الذي أنقله؟|Was sage ich weiter?|What do I share?',((isGirl?"صديقك يبحث عن الكتاب ولم يسمع الإشاعة. ماذا تقولين له؟":"صديقك يبحث عن الكتاب ولم يسمع الإشاعة. ماذا تقول له؟")+"|Ein Freund sucht das Buch und kennt das Gerücht nicht. Was sagst du ihm?|A friend is looking for the book and has not heard the rumour. What do you say?"),
'الكتاب على مكتب الإعارة/أقصّ عليه الإشاعة أولاً/أطلب منه أن يراقب ليلى|Das Buch liegt auf dem Ausleihtisch/Ich erzähle erst das Gerücht/Ich bitte ihn, Laila zu beobachten|The book is on the library desk/Tell the rumour first/Ask him to watch Layla',
'أساعده في العثور على الكتاب وأحفظ كرامة زميلتي.|Ich helfe bei der Suche und behandle Laila fair.|I help my friend find the book and treat Layla fairly.'],
[4,0,'خطوات المحقّق الصغير|Mein Prüfplan|My detective plan',((isGirl?"رتّبي الخطوات من لحظة وصول الخبر إلى اتخاذ القرار.":"رتّب الخطوات من لحظة وصول الخبر إلى اتخاذ القرار.")+"|Ordne die Schritte vom Eingang der Nachricht bis zur Entscheidung.|Put the steps in order from receiving the news to making a decision."),'order','إذا بقي الخبر غير مؤكّد، أقول «لا أعرف» وأمتنع عن نشره.|Bleibt etwas unklar, sage ich „Ich weiß es nicht“ und teile es nicht.|If I am still unsure, I say “I don’t know” and do not pass it on.']
];
});

function open({lang='ar',onClose,onComplete}={}){
if(document.querySelector('.check68'))return;
const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)]||s.split('|')[0];
const num=i=>i.toLocaleString(lang==='ar'?'ar-EG':lang);
const d=document.createElement('dialog');d.className='check68';d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t(title));document.body.append(d);
d.onclose=()=>{d.remove();onClose?.()};
function el(parent,tag,txt='',cls=''){let e=document.createElement(tag);e.className=cls;e.textContent=txt;parent.append(e);return e}
function btn(parent,txt,fn,cls=''){let b=el(parent,'button',txt,cls);b.type='button';b.onclick=()=>fn(b);return b}
el(d,'style',`
dialog.check68{margin:auto;inset:0;box-sizing:border-box;padding:0;width:min(94vw,1080px);max-width:98vw;max-height:96dvh;overflow:auto;background:#fff9ed;color:#362a20;border:0;border-radius:22px;box-shadow:0 12px 60px #31231355;font:600 clamp(17px,2.1vw,21px)/1.52 "Baloo Bhaijaan 2",Tahoma,sans-serif;text-align:center}
.check68::backdrop{background:#281d13ac}
.check68 .top68{display:flex;align-items:center;justify-content:space-between;padding:8px 3%;gap:8px;color:#146457;background:#fff1d7}
.check68 button{font:inherit;line-height:1.38;color:#294941;background:white;border:2px solid #d6ccae;border-radius:15px;min-height:46px;padding:8px 15px;cursor:pointer;touch-action:manipulation;box-shadow:0 2px 0 #e7dcc6;max-width:100%;height:auto;white-space:normal}
.check68 button:focus-visible{outline:3px solid #df9330}
.check68 .main68,.check68 .yes68{background:#12685b;color:white;border-color:#12685b;opacity:1}
.check68 .main68{width:100%;margin-top:10px}
.check68 .scene68{position:relative;aspect-ratio:2.25;background-size:201% 302%;border-radius:16px;overflow:hidden;width:100%}
.check68 .box68{padding:2.6%;display:grid;align-items:center;gap:18px}
.check68 .body68{min-width:0}
.check68 h2{color:#116356;font-weight:700;line-height:1.35;font-size:1.35em;margin:0}
.check68 p{font:inherit;margin:8px 0}
.check68 .opts68{display:flex;flex-wrap:wrap;gap:9px;justify-content:center;margin:10px 0}
.check68 .opts68 button{flex:1 1 200px}
.check68 .hot68{position:absolute;background:transparent;box-shadow:none;border:0;padding:0;display:grid;place-items:center}
.check68 .hot68 span{background:#fffaf0;border:3px solid white;box-shadow:0 1px 5px #48270088;border-radius:50%;width:21px;height:21px;color:transparent;background-color:#16685699}
.check68 .hot68.yes68 span{width:auto;height:auto;border-radius:12px;padding:3px 8px;background:#12685b;color:white;font-size:16px}
.check68 .note68{color:#136253}
.check68 .verse68{font:inherit;background:#f8edd3;padding:6px;border-radius:12px;margin:6px 0;color:#43301b}
.check68 .verse68:empty{display:none}
.check68 .bar68{height:5px;background:#168276}
@media(min-width:780px) and (orientation:landscape){.check68 .box68{grid-template-columns:1.15fr 1fr}.check68 .scene68{aspect-ratio:2.25}.check68 .opts68 button{flex-basis:160px}}
@media(max-width:500px){.check68 .box68{padding:4%;gap:12px}.check68 .top68{font-size:16px}.check68 .opts68 button{flex-basis:135px}}
`);
const top=el(d,'div','','top68');
btn(top,t('خروج|Zurück|Exit'),()=>d.close());el(top,'b',t(title));let count=el(top,'b');count.dir=d.dir;count.style.whiteSpace='nowrap';
const bar=el(d,'div','','bar68'),box=el(d,'div','','box68'),pic=el(box,'div','','scene68'),body=el(box,'div','','body68');
pic.style.backgroundImage='url("'+src+'")';
el(d,'style',`
.check68 .chapter{color:#84531a;font-size:.86em;letter-spacing:normal}
.check68 .paper{background:#ffefd0;border-radius:12px;padding:9px 13px;margin:9px 0;color:#513714}
.check68 .opts68 button{flex-basis:100%;text-align:start}
.check68 .opts68 button:hover{border-color:#177665}
.check68 .opts68 button[disabled]{opacity:1}
.check68 .opts68 button.miss{background:#ffe5c7;border-color:#ba6528;color:#703816}
.check68 .note68{margin-top:8px}
.check68 .rail{width:100%;height:44px;accent-color:#14685b;direction:ltr}
.check68 .scene68{background-color:#f4d9a6}
.check68 .foot{font-size:.85em;background:none;box-shadow:none;border:0;text-decoration:underline}
.check68 .arabic{font:inherit}
.check68 .part{display:flex;gap:6px;margin:0 auto 10px;justify-content:center;direction:ltr}
.check68 .part i{flex:1;height:6px;border-radius:6px;background:#e6d9bb}
.check68 .part .on{background:#147564}
.check68 .part .now{background:#d59525}
@media(min-width:780px) and (orientation:landscape){.check68 .box68{align-items:start}.check68 .visual{position:sticky;top:15px}}
`);
const visual=el(box,'div','','visual');box.prepend(visual);
const part=el(visual,'div','','part');visual.append(pic);const under=el(visual,'div');
const evidence={
4:[
'رسالة متداولة|Weitergeleitet|Forwarded message','«لا رحلة غداً!» لا اسم ولا تاريخ.|„Morgen kein Ausflug!“ Ohne Namen und Datum.|“No trip tomorrow!” No name or date.',
'ورقة في الحقيبة|Zettel im Rucksack|Note in a bag','١٠ نيسان • أُلغيت رحلة ١١ نيسان بسبب المطر.|10. April · Der Ausflug am 11. April fällt wegen Regen aus.|10 April · The trip on 11 April was cancelled due to rain.',
'إعلان المدرسة|Schulmitteilung|School notice','١٢ أيار • تنطلق حافلة رحلة ١٣ أيار في التاسعة صباحاً.|12. Mai · Der Bus für den Ausflug am 13. Mai fährt um 9 Uhr ab.|12 May · The bus for the trip on 13 May leaves at 9 am.'],
12:[
'سجلّ الإعارة|Ausleihliste|Loan record','الكتاب الأحمر رقم ٢٧. لا استعارة مسجّلة اليوم.|Rotes Buch Nr. 27. Heute keine Ausleihe eingetragen.|Red book 27. No loan recorded today.',
'شهادة زميل|Aussage eines Mitschülers|A classmate’s account','«رأيت ليلى قرب الرفّ ولم أرَ ما أخذت.»|„Ich sah Laila am Regal. Was sie nahm, sah ich nicht.“|“I saw Layla near the shelf. I did not see what she took.”',
'أمينة المكتبة|Bibliothekarin|Librarian','«وجدت الكتاب على مكتب الإعارة وتحقّقت من رقمه. إنّه ٢٧.»|„Das Buch liegt auf dem Ausleihtisch. Ich habe die Nummer geprüft. Es ist die 27.“|“I found the book on the library desk and checked its number. It is 27.”']
};
function show(i){
      HHPlace.put('l16',i);
 d.scrollTop=0;pic.replaceChildren();body.replaceChildren();under.replaceChildren();part.replaceChildren();
 const [chapter,scene,name,story,task,why]=tasks[i];
 chapters.forEach((_,j)=>el(part,'i','',j<chapter?'on':j===chapter?'now':''));
 pic.style.backgroundPosition=(scene%2)*100+'% '+Math.floor(scene/2)*50+'%';
 count.textContent=num(i+1)+t(' من | von | of ')+num(tasks.length);bar.style.width=100*i/tasks.length+'%';
 el(body,'div',num(chapter+1)+' · '+t(chapters[chapter]),'chapter');
 el(body,'h2',t(name));el(body,'p',t(story));
 const detail=el(body,'div'),opts=el(body,'div','','opts68'),note=el(body,'div','','note68');note.setAttribute('role','status');
 const info=el(body,'div');
 if(i===5||i===13){
 const recap=el(under,'div');
 btn(under,t('أراجع الأدلّة|Hinweise ansehen|Review the clues'),()=>{
 if(recap.firstChild)recap.replaceChildren();else evidence[i-1].forEach((a,j)=>{if(j%2){const card=el(recap,'div','','paper');el(card,'strong',t(evidence[i-1][j-1]));el(card,'div',t(a))}})
 },'foot')
 }
 let n=0,finished=false;
 function done(){
 if(finished)return;finished=true;
 bar.style.width=100*(i+1)/tasks.length+'%';
 if(task!=='clues')opts.remove();
 note.textContent=t(why);
 if(i===0){const v=el(under,'div','﴿ فَتَبَيَّنُوا ﴾','arabic paper hh-sacred');v.dir='rtl';v.lang='ar'}
 const last=i===tasks.length-1;
 const b=btn(info,last?t('أنهي التحقيق|Fall abschließen|Finish the case'):t('التالي|Weiter|Next'),()=>{
 if(!last)return show(i+1);
 if(window.HUDHUDFinish){d.close();window.HUDHUDProgress.mark('l16');onComplete?.();return}
 body.replaceChildren();el(body,'h2',t('أنجزت القضايا الخمس|Fünf Fälle gelöst|Five cases solved'));el(body,'p',t('أتوقّف وأتحقّق، وأحفظ خصوصيّة غيري وأصحّح خطئي.|Ich prüfe, schütze die Privatsphäre anderer und berichtige Fehler.|I check facts, protect privacy and correct my mistakes.'));
 btn(body,t('ألعب مجدّداً|Noch einmal|Play again'),()=>show(0),'main68');
 btn(body,t('خروج|Zurück|Exit'),()=>d.close(),'foot');d.scrollTop=0
 },'main68');b.scrollIntoView({block:'nearest'})
 }
 if(task==='spots'){
 ['الحقيبة|Rucksack|Backpack','الأصيص|Topf|Pot'].forEach((s,k)=>{
 const b=btn(pic,'',b=>{b.disabled=true;b.classList.add('yes68');b.firstChild.textContent=t(s);if(++n===2)done()},'hot68');
 el(b,'span');b.setAttribute('aria-label',t(s));b.style.cssText=k?'left:53%;width:40%;top:48%;bottom:1%':'left:0;width:29%;top:25%;bottom:0'
 });return
 }
 if(task==='clues'){
 const a=evidence[i];
 for(let j=0;j<6;j+=2)btn(opts,t(a[j]),b=>{b.disabled=true;b.classList.add('yes68');el(b,'div',t(a[j+1]));if(++n===3)done()});
 return
 }
 if(task==='crop'){
 let shade=el(pic,'div');shade.style.cssText='position:absolute;inset:0 0 0 45%;background:#f5e1b9;border-left:4px solid white';
 const slider=el(under,'input','','rail');slider.type='range';slider.min=45;slider.max=100;slider.value=45;slider.dir='ltr';slider.setAttribute('aria-label',t(name));
 slider.oninput=()=>{shade.style.left=slider.value+'%';if(+slider.value>=98){slider.value=100;shade.remove();slider.disabled=true;reveal.remove();done()}};
 const reveal=btn(under,t('أكشف الصورة كاملة|Ganzes Foto zeigen|Reveal full photo'),()=>{slider.value=100;slider.oninput()},'foot');return
 }
 if(task==='sort'){
 const labels=t('رأيت/سمعت/استنتجت بلا دليل|Gesehen/Gehört/Ohne Beleg vermutet|I saw it/I heard it/I guessed').split('/');
 const items=t('وصلتني رسالة تتهم سامر/هناك أصيص مكسور/صاحب الحقيبة هو من كسره حتماً|In der Nachricht wird Samir beschuldigt/Ein Topf ist kaputt/Der Besitzer der Tasche war es bestimmt|The message blamed Samir/A pot is broken/The owner of the bag must have done it').split('/');
 items[0]=t('قال زميل «سامر كسر الأصيص»|Ein Mitschüler sagte „Samir war es“|A classmate said “Samir broke it”');
 const prompt=el(detail,'div',items[0],'paper');
 labels.forEach((label,k)=>btn(opts,label,()=>{
 if(k!==[1,0,2][n]){note.textContent=t('هل هذا في الصورة، أم كلام شخص، أم تخمين؟|Bild, Aussage oder Vermutung?|A visible clue, someone’s words or a guess?');return}
 el(under,'div',label+' · '+items[n],'paper');note.textContent='';
 if(++n===3){prompt.remove();done()}else prompt.textContent=items[n]
 }));return
 }
 const sequence=task==='order'||task==='fix';
 const raw=task==='order'?'أتوقّف عن الإرسال/أبحث عن المصدر والتاريخ/أقارن الخبر بالأدلّة/أقرّر هل يصحّ نقله|Ich halte inne/Ich suche Quelle und Datum/Ich vergleiche die Aussage mit den Belegen/Ich entscheide, ob ich sie teilen darf|Pause before sending/Find the source and date/Compare the claim to the evidence/Decide whether to share':task==='fix'?'أعتذر، أخطأت أمس/الرحلة غداً في التاسعة/هذا ما أكّدته المدرسة اليوم|Entschuldigt meinen Fehler von gestern/Der Ausflug beginnt morgen um neun/Das hat die Schule heute bestätigt|Sorry, I was wrong yesterday/The trip starts at nine tomorrow/The school confirmed this today':task;
 const words=t(raw).split('/'),keys=words.map((_,k)=>k);
 for(let j=keys.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[keys[j],keys[k]]=[keys[k],keys[j]]}
 if(sequence&&keys.every((v,k)=>v===k))keys.reverse();
 const need=sequence?words.length:i===8?2:1;
 const hints={
 0:'هل سيسمع آخرون الاتهام منك؟|Würdest du die Anschuldigung verbreiten?|Would you spread the accusation?',
 3:'نبّه المعلّمة إلى الخطر دون تخمين الفاعل.|Melde die Gefahr, ohne jemanden zu verdächtigen.|Report the danger without guessing who did it.',
 5:(window.HUDHUDPlayer.address("قارن نيسان بأيار وراجع إعلان المدرسة.","قارني نيسان بأيار وراجعي إعلان المدرسة.")+"|Vergleiche April und Mai im Schulhinweis.|Check April and May in the notices."),
 7:(window.HUDHUDPlayer.address("هل ترى تاريخاً أو دليلاً على تلف الألعاب؟","هل ترين تاريخاً أو دليلاً على تلف الألعاب؟")+"|Siehst du ein Datum oder kaputte Geräte?|Can you see a date or broken equipment?"),
 8:(window.HUDHUDPlayer.address("ابحث عمّا يدفعك إلى التسرّع والنشر.","ابحثي عمّا يدفعك إلى التسرّع والنشر.")+"|Was drängt dich zum schnellen Teilen?|What pushes you to share in a hurry?"),
 9:'هل أذن لك زميلك بمشاركة درجاته؟|Hast du die Erlaubnis dazu?|Did your classmate give permission?',
 10:'من قرأ الرسالة الأولى يحتاج إلى التصحيح.|Wer hat die erste Meldung gelesen?|Who read your first message?',
 13:'من تحقّق من رقم الكتاب؟|Wer hat die Nummer geprüft?|Who checked the book number?',
 14:'ما الذي يحتاج صديقك إلى معرفته؟|Was muss dein Freund wissen?|What does your friend need to know?'
 };
 keys.forEach(k=>btn(opts,words[k],b=>{
 if(sequence?k!==n:k>=need){b.classList.add('miss');note.textContent=t(hints[i]||(window.HUDHUDPlayer.address("فكّر في الخطوة التالية وحاول مجدّداً.","فكّري في الخطوة التالية وحاولي مجدّداً.")+"|Was kommt als Nächstes? Versuche es erneut.|What comes next? Try again."));return}
 n++;note.textContent='';b.disabled=true;b.classList.remove('miss');b.classList.add('yes68');
 if(sequence){el(detail,'div',num(n)+' · '+words[k],'paper');b.remove();opts.querySelectorAll('.miss').forEach(x=>x.classList.remove('miss'))}
 if(n===need){if(!sequence)el(detail,'div',words.slice(0,need).join(' · '),'paper');done()}
 }))
}
d.showModal();const cp=HHPlace.get('l16',tasks.length-1);
    if(cp?.at)HHPlace.restart(d,lang,()=>show(0));
    show(cp?.at||0)
}
window.HUDHUDL16={open};
if(location.hash==='#l16'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
