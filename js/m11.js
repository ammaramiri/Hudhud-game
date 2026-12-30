/* HUDHUD M11 v0.36.1 — front-camera moving takbir and hand positions.
   Keeps progress key hudhud-m11-v1 and stage code m11. No changes to M04/M09/M10.
   Valid fiqh variants are accepted, not marked wrong. */
(()=>{'use strict';
// Translations of UI copy and meanings of spoken prayer phrases, in English and German.
const translations = {
  "أخفض يديّ لأضع اليمنى على اليسرى.":["I lower my hands to place the right on the left.","Ich senke die Hände und lege die rechte auf die linke."],
  "شاهد كيف أضع يديّ":["Watch how I place my hands","So lege ich die Hände aufeinander"],
  "أضع اليمنى على اليسرى بهدوء.":["I gently place my right hand on my left.","Ich lege die rechte Hand ruhig auf die linke."],
  "أيّ يد أضع فوق الأخرى؟":["Which hand goes on top?","Welche Hand liegt oben?"],
  "لاحظ يدي الطفل المقابل لك.":["Look at the hands of the child facing you.","Achte auf die Hände des Kindes gegenüber."],
  "الباب خلفي والقبلة أمامي": ["The door is behind me and the qibla is ahead","Die Tür ist hinter mir, die Qibla vor mir"],
  "أقف متّجهاً نحو القبلة.": ["I stand facing the qibla.","Ich stelle mich in Richtung der Qibla."],
  "أنوي الصلاة بقلبي": ["I make the intention in my heart","Ich fasse die Absicht im Herzen"],
  "أنوي في قلبي الصلاة التي سأصلّيها.": ["In my heart I decide which prayer I will pray.","Im Herzen nehme ich mir vor, welches Gebet ich bete."],
  "أقف معتدلاً": ["I stand upright","Ich stehe aufrecht"],
  "أقف في موضعي بسكينة قبل التكبير.": ["I stand still before the takbir.","Vor dem Takbir stehe ich ruhig."],
  "إلى أي ارتفاع أرفع يديّ؟": ["How high do I raise my hands?","Wie hoch hebe ich meine Hände?"],
  "أرفع يديّ إلى الكتفين أو الأذنين.": ["I raise my hands to my shoulders or ears.","Ich hebe die Hände bis zu den Schultern oder Ohren."],
  "أختار هيئة الرفع في التدريب": ["How do I raise my hands?","Wie hebe ich meine Hände?"],
  "أرفع يديّ معاً. اختر الصورة المناسبة.": ["I raise both hands together. Choose the picture.","Ich hebe beide Hände gleichzeitig. Wähle das Bild."],
  "أقول: الله أكبر": ["I say the takbir","Ich spreche den Takbir"],
  "كبّر عند رفع اليدين. شاهد ارتفاعهما في اللقطة المتتابعة.": ["Say the takbir while raising your hands. Watch how they move.","Sprich den Takbir beim Heben der Hände. Schau dir die Bewegung an."],
  "أنزل يدي بعد التكبير": ["I lower my hands after the takbir","Ich senke die Hände nach dem Takbir"],
  "أنزل يديّ إلى جانبيّ وأقف بهدوء.": ["Lower your hands to your sides and stand calmly.","Senke die Hände seitlich und stehe ruhig."],
  "أي يد تكون فوق الأخرى؟": ["Which hand goes on top?","Welche Hand liegt oben?"],
  "في هيئة القبض تكون اليد اليمنى فوق اليسرى.": ["I place my right hand over my left.","Ich lege die rechte Hand auf die linke."],
  "أين أضع اليدين؟": ["Where do I place my hands?","Wohin lege ich meine Hände?"],
  "في هذا التدريب أضع يديّ على صدري أو فوق سرّتي.": ["In this exercise I place them on my chest or above my navel.","In dieser Übung lege ich sie auf die Brust oder über den Bauchnabel."],
  "أقف بخشوع": ["I stand with focus","Ich stehe konzentriert"],
  "لا أعبث بثيابي أو يديّ أثناء القيام، وأنظر بهدوء.": ["I look calmly ahead and keep my hands and clothes still.","Ich schaue ruhig und spiele weder mit den Händen noch mit der Kleidung."],
  "أبدأ بقراءة الفاتحة": ["I begin reciting Al-Fatiha","Ich beginne mit Al-Fatiha"],
  "أقرأ الفاتحة مع معلّمي.": ["I recite Al-Fatiha with my teacher.","Ich rezitiere Al-Fatiha mit meiner Lehrkraft."],
  "أتابع الفاتحة": ["I continue reciting Al-Fatiha","Ich rezitiere Al-Fatiha weiter"],
  "أقرأ آيات الفاتحة بتأنٍّ دون استعجال.": ["I recite the verses slowly and carefully.","Ich rezitiere die Verse langsam und sorgfältig."],
  "أختم الفاتحة": ["I finish reciting Al-Fatiha","Ich beende Al-Fatiha"],
  "بعد آخر آية أقول آمين، ثم أقرأ ما تيسّر من القرآن.": ["After the last verse I say Amin, then recite what I can from the Quran.","Nach dem letzten Vers sage ich Amin und rezitiere dann, was ich aus dem Koran kann."],
  "أتدرّب من البداية": ["I practise from the start","Ich übe von Anfang an"],
  "أرتّب خطوات بداية الصلاة.": ["Put the opening steps in order.","Bringe die ersten Schritte des Gebets in die richtige Reihenfolge."],
  "أنوي الصلاة في قلبي": ["I make the intention in my heart","Ich fasse die Absicht im Herzen"],
  "صحيح، النية محلها القلب.": ["Correct. The intention is in the heart.","Richtig. Die Absicht ist im Herzen."],
  "أتلفّظ بجملة محددة أعتقد أن الصلاة لا تصح بدونها": ["I must say a special sentence out loud for the prayer to count","Ich muss einen besonderen Satz laut sagen, damit das Gebet gilt"],
  "ليس مطلوباً التلفظ بنية مخصوصة.": ["You can make the intention silently in your heart.","Du kannst die Absicht still im Herzen fassen."],
  "أقف معتدلاً ساكناً": ["I stand straight and still","Ich stehe aufrecht und still"],
  "أحسنت، أبدأ في هدوء.": ["Correct. I begin calmly.","Richtig. Ich beginne in Ruhe."],
  "أظل أتحرك وأعبث بأشيائي": ["I keep moving and fidgeting","Ich bewege mich weiter und spiele herum"],
  "أهيئ نفسي للصلاة بهدوء.": ["I get ready to pray calmly.","Ich bereite mich ruhig auf das Gebet vor."],
  "أثبت بهدوء دون عبث": ["I stand still without fidgeting","Ich stehe still und spiele nicht herum"],
  "السكينة جزء مهم من التعلم.": ["Staying calm helps you focus.","Ruhe hilft dir, dich zu konzentrieren."],
  "أحرّك أصابعي باستمرار وأنشغل بها": ["I keep playing with my fingers","Ich spiele ständig mit den Fingern"],
  "أترك الأشياء التي تشغلني عن الصلاة.": ["I leave distractions aside.","Ich lasse Ablenkungen beiseite."],
  "أستحضر النيّة في قلبي": ["I make my intention in my heart","Ich fasse meine Absicht im Herzen"],
  "أرفع يديّ وأقول الله أكبر": ["I raise my hands and say the takbir","Ich hebe die Hände und spreche den Takbir"],
  "أخفض يدي بعد التكبير": ["I lower my hands after the takbir","Ich senke die Hände nach dem Takbir"],
  "أضع اليمنى فوق اليسرى": ["I put my right hand over my left","Ich lege die rechte Hand auf die linke"],
  "أقرأ الفاتحة وأنا قائم": ["I stand and recite Al-Fatiha","Ich rezitiere Al-Fatiha im Stehen"],
  "وضعية بداية الصلاة": ["Posture at the start of prayer","Haltung zu Beginn des Gebets"],
  "أحسنت.": ["Well done.","Gut gemacht."],
  "أعد المحاولة. لاحظ حركة اليدين جيداً.": ["Try again. Watch the hands closely.","Versuch es noch einmal. Achte auf die Hände."],
  "صحيح. هذه هيئة مقبولة.": ["Correct. This posture is accepted.","Richtig. Diese Haltung ist anerkannt."],
  "هذه ليست الهيئة التي نتدرّب عليها.": ["Try the posture shown in the lesson.","Versuche die Haltung aus der Übung."],
  "شاهد رفع اليدين عند التكبير": ["Watch the hands rise","Sieh zu, wie sich die Hände heben"],
  "شاهد خفض اليدين إلى الجانبين": ["Watch the hands lower to the sides","Sieh zu, wie sich die Hände seitlich senken"],
  "ارتفعت اليدان مع قول: الله أكبر.": ["Both hands rise with the takbir.","Beide Hände heben sich beim Takbir."],
  "بعد التكبير خفضت اليدين إلى جانبيّ.": ["After the takbir I lower my hands to my sides.","Nach dem Takbir senke ich die Hände seitlich."],
  "أقف وظهري إلى الباب": ["I stand with the door behind me","Ich stehe mit dem Rücken zur Tür"],
  "القبلة أمام الطفل، والباب خلفه. الكاميرا أمامه لتوضيح الحركة.": ["The qibla is ahead and the door behind. You see the movement from the front.","Die Qibla liegt vor der Figur, die Tür dahinter. Du siehst die Bewegung von vorne."],
  "إلى مستوى الكتفين": ["To shoulder height","Bis zu den Schultern"],
  "ورد الرفع حذو المنكبين.": ["Raising the hands to shoulder height is accepted.","Das Heben bis zu den Schultern ist anerkannt."],
  "إلى مستوى الأذنين": ["To ear height","Bis zu den Ohren"],
  "ورد الرفع حذو الأذنين أيضاً.": ["Raising the hands to ear height is also accepted.","Auch das Heben bis zu den Ohren ist anerkannt."],
  "حركة صغيرة عند الخصر فقط": ["Just a little at waist height","Nur leicht auf Hüfthöhe"],
  "ارفع كفيك إلى مستوى الكتفين أو الأذنين.": ["Raise your hands to shoulder or ear height.","Hebe die Hände bis zu den Schultern oder Ohren."],
  "أرفع اليدين معاً": ["I raise both hands together","Ich hebe beide Hände gleichzeitig"],
  "رفع اليدين معاً، أحسنت.": ["Correct. Both hands rise together.","Richtig. Beide Hände heben sich gleichzeitig."],
  "لا أرفعهما إلا قليلاً": ["I raise them only a little","Ich hebe sie nur ein wenig"],
  "نريد رفع اليدين في بدء التكبير.": ["Raise your hands as you begin the takbir.","Hebe die Hände zu Beginn des Takbirs."],
  "أحرّك يدًا واحدة فقط": ["I move only one hand","Ich bewege nur eine Hand"],
  "نتدرب على رفع اليدين معاً.": ["We are practising raising both hands together.","Wir üben, beide Hände gleichzeitig zu heben."],
  "اليمنى فوق اليسرى": ["Right over left","Rechts auf links"],
  "هذا ترتيب اليدين في هيئة القبض.": ["That is the position of the hands.","So liegen die Hände richtig."],
  "اليسرى فوق اليمنى": ["Left over right","Links auf rechts"],
  "في هيئة القبض تكون اليمنى فوق اليسرى.": ["Place the right hand over the left.","Lege die rechte Hand auf die linke."],
  "أعبث بيديّ دون استقرار": ["I fidget with my hands","Ich spiele mit den Händen"],
  "أقف بهدوء وأبتعد عن العبث.": ["I stand calmly and keep my hands still.","Ich stehe ruhig und halte die Hände still."],
  "على الصدر": ["On my chest","Auf der Brust"],
  "هيئة معتبرة في الفقه.": ["This is an accepted position.","Diese Haltung ist anerkannt."],
  "فوق السرّة": ["Above my navel","Über dem Bauchnabel"],
  "توجد هيئات فقهية معتبرة في موضع اليدين.": ["There are several accepted hand positions.","Es gibt mehrere anerkannte Handhaltungen."],
  "أشبك أصابعي وأعبث بها": ["I interlace my fingers and fidget","Ich verschränke die Finger und spiele damit"],
  "لا نعبث باليدين أثناء القيام.": ["I keep my hands still while standing.","Im Stehen halte ich meine Hände ruhig."],
  "قرأت المقطع وراجعته": ["I have read and reviewed this part","Ich habe diesen Abschnitt gelesen und wiederholt"],
  "أحسنت. تعلّم التلاوة الصحيحة على معلّم متقن.": ["Well done. Practise reciting with a teacher.","Gut gemacht. Übe die Rezitation mit einer Lehrkraft."],
  "حاول ترتيب البداية بالخطوات الصحيحة.": ["Try putting the opening steps in order.","Versuche, die ersten Schritte richtig zu ordnen."],
  "الخطوة ": ["Step ","Schritt "],
  " من 5": [" of 5"," von 5"],
  "إلى تعليم الصلاة": ["Back to prayer lessons","Zurück zu den Gebetslektionen"],
  "أبدأ صلاتي": ["I begin my prayer","Ich beginne mein Gebet"],
  "أتممت درس بداية الصلاة": ["You finished the opening lesson","Du hast die erste Gebetslektion abgeschlossen"],
  "تدرّبت على النية، ورفع اليدين عند التكبير، ووضع اليمنى فوق اليسرى، وقراءة الفاتحة. بقي الركوع والسجود في الدروس التالية.": ["You practised the intention, takbir, hand position and Al-Fatiha. The next lessons cover bowing and prostration.","Du hast die Absicht, den Takbir, die Handhaltung und Al-Fatiha geübt. In den nächsten Lektionen lernst du die Verbeugung und Niederwerfung."],
  "العودة إلى قاعة الصلاة": ["Back to the prayer hall","Zurück in den Gebetssaal"],
  "أعيد الدرس من البداية": ["Start the lesson again","Lektion neu starten"],
  "إنهاء الدرس": ["Finish the lesson","Lektion abschließen"],
  "أكمل": ["Continue","Weiter"]
};
const girlInstructions = {
  "شاهد كيف أضع يديّ": "شاهدي كيف أضع يديّ",
  "لاحظ يدي الطفل المقابل لك.": "لاحظي يدي الطفل المقابل لك.",
  "أرفع يديّ معاً. اختر الصورة المناسبة.": "أرفع يديّ معاً. اختاري الصورة المناسبة.",
  "كبّر عند رفع اليدين. شاهد ارتفاعهما في اللقطة المتتابعة.": "كبّري عند رفع اليدين. شاهدي ارتفاعهما في اللقطة المتتابعة.",
  "أعد المحاولة. لاحظ حركة اليدين جيداً.": "أعيدي المحاولة. لاحظي حركة اليدين جيداً.",
  "شاهد رفع اليدين عند التكبير": "شاهدي رفع اليدين عند التكبير",
  "شاهد خفض اليدين إلى الجانبين": "شاهدي خفض اليدين إلى الجانبين",
  "ارفع كفيك إلى مستوى الكتفين أو الأذنين.": "ارفعي كفيك إلى مستوى الكتفين أو الأذنين.",
  "أحسنت. تعلّم التلاوة الصحيحة على معلّم متقن.": "أحسنت. تعلّمي التلاوة الصحيحة على معلّم متقن.",
  "حاول ترتيب البداية بالخطوات الصحيحة.": "حاولي ترتيب البداية بالخطوات الصحيحة.",
  "أكمل": "أكملي"
};
function translate(text, language) {
  if(language==="ar" && window.HUDHUDPlayer.resolve()==="girl" && Object.hasOwn(girlInstructions,text))return girlInstructions[text];
  const pair = Object.hasOwn(translations,text) ? translations[text] : undefined;
  return language === 'en' ? pair?.[0] ?? text : language === 'de' ? pair?.[1] ?? text : text;
}

const BASE='assets/m11/';
const SAVE='hudhud-m11-v1',TOTAL=14;
const POSES=['rest','lower','mid','shoulder','up','fold','fold2','reversed','one'];
const VER='0.36.1',FAT=[
'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ\nالرَّحْمَٰنِ الرَّحِيمِ\nمَالِكِ يَوْمِ الدِّينِ',
'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ\nاهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ\nغَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ'];
const lessons=[
['الباب خلفي والقبلة أمامي','أقف متّجهاً نحو القبلة.','review','rest'],
['أنوي الصلاة بقلبي','أنوي في قلبي الصلاة التي سأصلّيها.','choice','rest'],
['أقف معتدلاً','أقف في موضعي بسكينة قبل التكبير.','choice','rest'],
['إلى أي ارتفاع أرفع يديّ؟','أرفع يديّ إلى الكتفين أو الأذنين.','height','up'],
['أختار هيئة الرفع في التدريب','أرفع يديّ معاً. اختر الصورة المناسبة.','posechoice','mid'],
['أقول: الله أكبر','كبّر عند رفع اليدين. شاهد ارتفاعهما في اللقطة المتتابعة.','motion','rest'],
['أنزل يدي بعد التكبير','أخفض يديّ لأضع اليمنى على اليسرى.', 'motion','up'],
['أيّ يد أضع فوق الأخرى؟','لاحظ يدي الطفل المقابل لك.','hand','fold'],
['أين أضع اليدين؟','في هذا التدريب أضع يديّ على صدري أو فوق سرّتي.','placement','fold2'],
['أقف بخشوع','لا أعبث بثيابي أو يديّ أثناء القيام، وأنظر بهدوء.','choice','fold'],
['أبدأ بقراءة الفاتحة','أقرأ الفاتحة مع معلّمي.','fat1','fold'],
['أتابع الفاتحة','أقرأ آيات الفاتحة بتأنٍّ دون استعجال.','fat2','fold'],
['أختم الفاتحة','بعد آخر آية أقول آمين، ثم أقرأ ما تيسّر من القرآن.','fat3','fold'],
['أتدرّب من البداية','أرتّب خطوات بداية الصلاة.','sequence','rest']
];
const choices={
1:[['أنوي الصلاة في قلبي',true,'صحيح، النية محلها القلب.'],['أتلفّظ بجملة محددة أعتقد أن الصلاة لا تصح بدونها',false,'ليس مطلوباً التلفظ بنية مخصوصة.']],
2:[['أقف معتدلاً ساكناً',true,'أحسنت، أبدأ في هدوء.'],['أظل أتحرك وأعبث بأشيائي',false,'أهيئ نفسي للصلاة بهدوء.']],
9:[['أثبت بهدوء دون عبث',true,'السكينة جزء مهم من التعلم.'],['أحرّك أصابعي باستمرار وأنشغل بها',false,'أترك الأشياء التي تشغلني عن الصلاة.']]
};
const seq=['أستحضر النيّة في قلبي','أرفع يديّ وأقول الله أكبر','أخفض يدي بعد التكبير','أضع اليمنى فوق اليسرى','أقرأ الفاتحة وأنا قائم'];
let dlg=null,stage=0,solved=false,complete=false,sub=0,status='',lang='ar',character='boy',opts={},animationId=0;
const $=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=translate(text,lang);return e};
const btn=(name,fn,cls='')=>{const b=$('button',cls,name);b.type='button';b.addEventListener('click',fn);return b};
function save(){try{localStorage.setItem(SAVE,JSON.stringify({part:stage,solved,complete,sub}))}catch{}}
function sceneSrc(key){
 if(key==='fidget')return BASE+character+'-fidget.webp'+window.HHAssetQuery;
 const pose=POSES.includes(key)?key:'rest';
 return BASE+'m11-'+character+'-'+pose+'-v4.webp';
}
function setPose(image,src){if(window.HUDHUDLessonLook)window.HUDHUDLessonLook.set(image,src,character);else image.src=src;}
function figure(key='rest',cls='',detail=false){
 const main=cls.includes('m11v-main-avatar');
 const img=$('img',main?'m11v-scene-pose '+cls:'m11v-avatar '+cls);
 const version=key==='shoulder'?'v6':'v5';
 setPose(img,detail?sceneSrc(key).replace('-v4.webp',`-detail-${version}.webp`):sceneSrc(key));
 img.alt=main?translate('وضعية بداية الصلاة',lang):'';
 img.draggable=false;
 return img;
}
function feedback(message,good){status=message;const p=dlg?.querySelector('.m11v-feedback');if(p){p.textContent=translate(status,lang);p.classList.toggle('bad',!good)}}
function good(message){solved=true;save();feedback(message||'أحسنت.',true);const n=dlg?.querySelector('.m11v-next');if(n)n.disabled=false}
function wrong(message){solved=false;save();const nextButton=dlg?.querySelector('.m11v-next');if(nextButton)nextButton.disabled=true;feedback(message||'أعد المحاولة. لاحظ حركة اليدين جيداً.',false)}
function next(){if(!solved)return;if(stage===TOTAL-1){complete=true;save();window.HUDHUDProgress?.mark?.('m11');opts.onComplete?.();draw();return}stage++;solved=false;sub=0;status='';save();draw()}
function back(){const o=opts;close();o.onClose?.()}
function close(){if(animationId){clearInterval(animationId);animationId=0}if(!dlg)return;const d=dlg;dlg=null;d.close();d.remove()}
function makeChoiceList(panel,items){const box=$('div','m11v-answers');HUDHUDQuiz.mix(box,'button');items.forEach(([label,ok,msg])=>{box.append(btn(label,()=>ok?good(msg):wrong(msg),'m11v-answer'))});panel.append(box)}
function gallery(panel,items){const row=$('div','m11v-gallery');items.forEach(x=>{
 const b=btn('',()=>x.ok?good(x.message||'صحيح. هذه هيئة مقبولة.'):wrong(x.message||'هذه ليست الهيئة التي نتدرّب عليها.'),'m11v-gallery-card');
 const img=figure(x.pose==='reversed'?'fold':x.pose,'',true);
 if(x.pose==='reversed')img.style.transform='scaleX(-1)';b.append(img,$('span','',x.name));row.append(b)
});panel.append(row)}
function showMotion(scene,panel,key){const hero=scene.querySelector('.m11v-main-avatar');let running=false;const frames=key==='raise'?['rest','lower','mid','shoulder','up']:['up','shoulder','mid','lower','fold'];
 const control=btn(key==='raise'?'شاهد رفع اليدين عند التكبير':'شاهد كيف أضع يديّ',()=>{if(running)return;running=true;control.disabled=true;let i=0;setPose(hero,sceneSrc(frames[0]));
  animationId=setInterval(()=>{i++;if(i<frames.length){setPose(hero,sceneSrc(frames[i]));}
   else{clearInterval(animationId);animationId=0;control.disabled=false;running=false;good(key==='raise'?'ارتفعت اليدان مع قول: الله أكبر.':'أضع اليمنى على اليسرى بهدوء.')}} ,510)
 },'m11v-motion-button');
 panel.append(control)
}
function renderCurrent(scene,panel){
 const p=stage;
 const hero=scene ? figure(lessons[p][3],'m11v-main-avatar') : null;
 if(hero)scene.append(hero);
 if(p===0){panel.append(btn('أقف وظهري إلى الباب',()=>good('القبلة أمام الطفل، والباب خلفه. الكاميرا أمامه لتوضيح الحركة.'),'m11v-motion-button'))}
 else if(p===1)makeChoiceList(panel,choices[p]);
 else if(p===2||p===9)gallery(panel,choices[p].map(([name,ok,message])=>({name,ok,message,pose:ok?(p===2?'rest':'fold'):'fidget'})));
 else if(p===3)gallery(panel,[
 {name:'إلى مستوى الكتفين',pose:'shoulder',ok:true,message:'ورد الرفع حذو المنكبين.'},
 {name:'إلى مستوى الأذنين',pose:'up',ok:true,message:'ورد الرفع حذو الأذنين أيضاً.'},
 {name:'حركة صغيرة عند الخصر فقط',pose:'lower',ok:false,message:'ارفع كفيك إلى مستوى الكتفين أو الأذنين.'}]);
 else if(p===4)gallery(panel,[
 {name:'أرفع اليدين معاً',pose:'up',ok:true,message:'رفع اليدين معاً، أحسنت.'},
 {name:'لا أرفعهما إلا قليلاً',pose:'lower',ok:false,message:'نريد رفع اليدين في بدء التكبير.'},
 {name:'أحرّك يدًا واحدة فقط',pose:'one',ok:false,message:'نتدرب على رفع اليدين معاً.'}]);
 else if(p===5||p===6){
  scene.classList.add('m11v-motion-scene');
  if(p===5){
   const phrase=$('p','m11v-verses','اللَّهُ أَكْبَرُ');
   phrase.lang='ar';
   phrase.dir='rtl';
   if(lang!=='ar'){
    const meaning=$('span','prayer-meaning',lang==='en'?'Allah is the Greatest.':'Allah ist der Größte.');
    meaning.lang=lang;
    meaning.dir='ltr';
    phrase.append(meaning);
   }
   panel.append(phrase);
  }
  showMotion(scene,panel,p===5?'raise':'lower');
 }
 else if(p===7)gallery(panel,[
 {name:'اليمنى فوق اليسرى',pose:'fold',ok:true,message:'هذا ترتيب اليدين في هيئة القبض.'},
 {name:'اليسرى فوق اليمنى',pose:'reversed',ok:false,message:'في هيئة القبض تكون اليمنى فوق اليسرى.'},
 {name:'أعبث بيديّ دون استقرار',pose:'rest',ok:false,message:'أقف بهدوء وأبتعد عن العبث.'}]);
 else if(p===8)gallery(panel,[
 {name:'على الصدر',pose:'fold2',ok:true,message:'هيئة معتبرة في الفقه.'},
 {name:'فوق السرّة',pose:'fold',ok:true,message:'توجد هيئات فقهية معتبرة في موضع اليدين.'},
 {name:'أشبك أصابعي وأعبث بها',pose:'rest',ok:false,message:'لا نعبث باليدين أثناء القيام.'}]);
 else if(p>=10&&p<=12){const verses=$('div','m11v-verses',FAT[p-10]);verses.lang='ar';verses.dir='rtl';panel.append(verses);panel.append(btn('قرأت المقطع وراجعته',()=>good('أحسنت. تعلّم التلاوة الصحيحة على معلّم متقن.'),'m11v-motion-button'))}
 else if(p===13){setPose(hero,sceneSrc(['rest','rest','up','lower','fold','fold'][sub]));const box=$('div','m11v-answers');[2,0,4,1,3].forEach(i=>{const b=btn(seq[i],()=>{if(i!==sub){wrong('حاول ترتيب البداية بالخطوات الصحيحة.');return}sub++;status='';solved=sub===seq.length;save();draw()},'m11v-answer'+(i<sub?' done':''));b.disabled=i<sub;box.append(b)});panel.append($('div','m11v-sequence-count',`${translate('الخطوة ',lang)}${Math.min(sub+1,5)}${translate(' من 5',lang)}`),box)}
}
function stepCount(current,total,language){
 const number=new Intl.NumberFormat(language==='ar'?'ar-u-nu-arab':language);
 return number.format(current)+'/'+number.format(total);
}
function draw(){if(!dlg)return;if(animationId){clearInterval(animationId);animationId=0}dlg.replaceChildren();const head=$('header','m11v-head');head.append(btn('إلى تعليم الصلاة',back,'m11v-back'),$('strong','m11v-title','أبدأ صلاتي'),$('span','m11v-count',stepCount(complete?TOTAL:stage+1,TOTAL,lang)));dlg.append(head);
 if(complete){const end=$('section','m11v-finished');end.append($('h2','','أتممت درس بداية الصلاة'),$('p','','تدرّبت على النية، ورفع اليدين عند التكبير، ووضع اليمنى فوق اليسرى، وقراءة الفاتحة. بقي الركوع والسجود في الدروس التالية.'),btn('إلى تعليم الصلاة',back,'m11v-next'),btn('أعيد الدرس من البداية',()=>{complete=false;stage=0;solved=false;sub=0;status='';save();draw()},'m11v-next'));dlg.append(end);return}
 const [title,prompt]=lessons[stage], layout=$('div','m11v-layout'),scene=[2,3,4,7,8,9].includes(stage)?null:$('div','m11v-scene'),panel=$('section','m11v-panel');
 panel.append($('h2','',title),$('p','m11v-prompt',prompt));renderCurrent(scene,panel);const feed=$('p','m11v-feedback',status);feed.setAttribute('role','status');panel.append(feed);
 const nextBtn=btn(stage===TOTAL-1?'إنهاء الدرس':'أكمل',next,'m11v-next');nextBtn.disabled=!solved;panel.append(nextBtn);if(scene)layout.append(scene);else layout.classList.add('m11v-layout-choices');layout.append(panel);dlg.append(layout);
}
function open(o={}){close();opts=o;lang=['ar','de','en'].includes(o.lang)?o.lang:document.documentElement.lang||'ar';
 character=window.HUDHUDPlayer.resolve(o.character);POSES.forEach(pose=>{const frame=new Image();frame.src=sceneSrc(pose)});complete=false;stage=0;solved=false;sub=0;status='';
 dlg=$('dialog','m11v-dialog');dlg.lang=lang;dlg.dir=lang==='ar'?'rtl':'ltr';dlg.setAttribute('aria-label',translate('أبدأ صلاتي',lang));dlg.addEventListener('cancel',e=>{e.preventDefault();back()});document.body.append(dlg);let old={};try{old=JSON.parse(localStorage.getItem(SAVE))||{}}catch{}
 if(!old.complete&&!HHPlace.done('m11')&&Number.isInteger(old.part)&&old.part>=0&&old.part<TOTAL){
   stage=Math.min(TOTAL-1,old.part+Number(old.solved===true));
   if(stage)HHPlace.restart(dlg,lang,()=>{stage=sub=0;status='';solved=false;save();draw()});
 }
 dlg.showModal();draw();return getState()}
function getState(){return {stage,sub,solved,complete,open:!!dlg,version:VER}}
function autoRevealPrayerLessons(){
 const observer=new MutationObserver(()=>{
  const modal=document.querySelector('dialog.m09-hall-dialog[open]');
  const list=modal?.querySelector('.m09-prayer-path');
  if(!list||list.dataset.m11Revealed)return;
  list.dataset.m11Revealed='true';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(!modal.open)return;
   const offset=list.getBoundingClientRect().top-modal.getBoundingClientRect().top;
   modal.scrollTop+=Math.max(0,offset-60);
   const first=list.querySelector('button:not(:disabled)');
   first?.focus({preventScroll:true});
  }));
 });
 observer.observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',autoRevealPrayerLessons,{once:true});else autoRevealPrayerLessons();
window.HUDHUDM11={open,close,getState,version:VER};
})();
