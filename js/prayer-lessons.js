(() => {
  'use strict';
// Translations of UI copy and meanings of spoken prayer phrases, in English and German.
const translations = {
  "في المغرب، بعد الثانية أجلس على اليسرى. أنصب اليمنى وأوجّه أصابعها نحو القبلة.":["In Maghrib, after unit two, I sit on my left foot with the right upright and toes towards the qibla.","Nach der zweiten Einheit im Maghrib sitze ich auf dem linken Fuß. Der rechte steht, die Zehen zeigen zur Qibla."],
  "بعد القراءة في صلاتي وحدي، أكبّر وأركع.":["When praying alone, I say the takbir and bow after reciting.","Wenn ich allein bete, spreche ich nach der Rezitation den Takbir und verbeuge mich."],
  "ثلاث مرات في تدريبنا":["Three times in this example","In dieser Übung dreimal"],
  "تدرّبت على ركعتَي الفجر":["I practised the two units of Fajr","Ich habe die zwei Einheiten des Fadschr geübt"],
  "أطبّق ما تعلّمته في الصلاة الحقيقية.":["I use what I learnt in real prayer.","Das Gelernte übe ich beim wirklichen Gebet."],
  "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ": ["Peace and Allah’s mercy be upon you.","Friede und Allahs Barmherzigkeit seien mit euch."],
  "اختر الحركة التالية.": ["Choose the next movement.","Wähle die nächste Bewegung."],
  "أقرأ الفاتحة": ["I recite Al-Fatiha","Ich rezitiere Al-Fatiha"],
  "أقرأ سورة الفاتحة وأنا قائم.": ["I stand and recite Al-Fatiha.","Ich rezitiere Al-Fatiha im Stehen."],
  "آمين": ["I say Amin","Ich sage Amin"],
  "أقول آمين بعد الفاتحة.": ["I say Amin after Al-Fatiha.","Nach Al-Fatiha sage ich Amin."],
  "آمِين": ["O Allah, answer our prayer.","O Allah, erhöre unser Gebet."],
  "أقرأ ما تيسّر": ["I recite more from the Quran","Ich rezitiere weitere Koranverse"],
  "أقرأ بعد الفاتحة ما تيسّر من القرآن. هذا مثال من سورة الإخلاص.": ["After Al-Fatiha I recite what I can from the Quran. Here is Surah Al-Ikhlas.","Nach Al-Fatiha rezitiere ich, was ich aus dem Koran kann. Hier ist die Sure Al-Ichlas."],
  "بعد القراءة": ["After reciting","Nach der Rezitation"],
  "أركع": ["I bow","Ich verbeuge mich"],
  "أسجد": ["I prostrate","Ich werfe mich nieder"],
  "أكبّر وأنزل إلى الركوع.": ["I say the takbir as I bow.","Ich spreche beim Verbeugen den Takbir."],
  "الركوع يأتي بعد القيام.": ["Bowing follows standing.","Nach dem Stehen folgt die Verbeugung."],
  "أستقرّ في الركوع": ["I settle into the bow","Ich bleibe ruhig in der Verbeugung"],
  "أطمئنّ قبل أن أرفع.": ["I pause calmly before rising.","Ich halte kurz inne, bevor ich mich aufrichte."],
  "سُبْحَانَ رَبِّيَ الْعَظِيمِ": ["Glory be to my Lord, the Magnificent.","Gepriesen sei mein Herr, der Gewaltige."],
  "ثلاث مرات": ["Three times","Dreimal"],
  "في الركوع": ["While bowing","In der Verbeugung"],
  "أرفع وأعتدل": ["I rise and stand upright","Ich richte mich auf und stehe gerade"],
  "أجلس للتشهّد": ["I sit for the tashahhud","Ich setze mich zum Taschahhud"],
  "أرفع من الركوع.": ["I rise from the bow.","Ich richte mich aus der Verbeugung auf."],
  "بعد الركوع أعود إلى القيام.": ["After bowing I return to standing.","Nach der Verbeugung stehe ich wieder aufrecht."],
  "أرفع من الركوع": ["I rise from the bow","Ich richte mich aus der Verbeugung auf"],
  "أقول هذا الذكر عند الرفع.": ["I say these words as I rise.","Ich spreche diese Worte beim Aufrichten."],
  "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ": ["Allah hears those who praise Him.","Allah hört diejenigen, die Ihn loben."],
  "أعتدل قائماً": ["I stand upright","Ich stehe aufrecht"],
  "أطمئنّ وأنا قائم.": ["I pause calmly while standing.","Ich halte kurz im Stehen inne."],
  "رَبَّنَا وَلَكَ الْحَمْدُ": ["Our Lord, praise is Yours.","Unser Herr, Dir gebührt Lob."],
  "بعد الاعتدال": ["After standing upright","Nach dem Aufrichten"],
  "أسجد السجدة الأولى": ["I perform the first prostration","Ich mache die erste Niederwerfung"],
  "أركع مرة أخرى": ["I bow again","Ich verbeuge mich erneut"],
  "أكبّر وأنزل للسجود.": ["I say the takbir as I go down to prostrate.","Ich spreche den Takbir, während ich zur Niederwerfung hinuntergehe."],
  "بعد الاعتدال تأتي السجدة الأولى.": ["After standing upright comes the first prostration.","Nach dem Aufrichten folgt die erste Niederwerfung."],
  "السجدة الأولى": ["The first prostration","Die erste Niederwerfung"],
  "أطمئنّ في السجود.": ["I pause calmly in prostration.","Ich halte in der Niederwerfung kurz inne."],
  "سُبْحَانَ رَبِّيَ الْأَعْلَى": ["Glory be to my Lord, the Most High.","Gepriesen sei mein Herr, der Allerhöchste."],
  "بعد السجدة الأولى": ["After the first prostration","Nach der ersten Niederwerfung"],
  "أجلس بين السجدتين": ["I sit between the two prostrations","Ich sitze zwischen den beiden Niederwerfungen"],
  "أسجد مباشرة": ["I prostrate right away","Ich werfe mich sofort wieder nieder"],
  "أكبّر وأجلس مطمئنّاً.": ["I say the takbir and sit calmly.","Ich spreche den Takbir und setze mich ruhig hin."],
  "أجلس وأطمئنّ بين السجدتين.": ["I sit calmly between the two prostrations.","Zwischen den beiden Niederwerfungen sitze ich ruhig."],
  "أستقرّ جالساً وأدعو.": ["I sit calmly and say the supplication.","Ich sitze ruhig und spreche das Bittgebet."],
  "رَبِّ اغْفِرْ لِي": ["My Lord, forgive me.","Mein Herr, vergib mir."],
  "بعد الجلوس": ["After sitting","Nach dem Sitzen"],
  "أسجد السجدة الثانية": ["I perform the second prostration","Ich mache die zweite Niederwerfung"],
  "أنهض إلى القيام": ["I stand up","Ich stehe auf"],
  "أكبّر وأسجد السجدة الثانية.": ["I say the takbir and prostrate a second time.","Ich spreche den Takbir und werfe mich ein zweites Mal nieder."],
  "بقيت السجدة الثانية قبل أن أُكمل الركعة.": ["I still have a second prostration before the unit is complete.","Zur Gebetseinheit fehlt noch die zweite Niederwerfung."],
  "السجدة الثانية": ["The second prostration","Die zweite Niederwerfung"],
  "أطمئنّ في السجدة الثانية.": ["I pause calmly in the second prostration.","In der zweiten Niederwerfung halte ich kurz inne."],
  "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ": ["All greetings, prayers and good things belong to Allah.","Alle Ehrbezeugungen, Gebete und guten Dinge gebühren Allah."],
  "السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ": ["Peace, Allah’s mercy and His blessings be upon you, O Prophet. Peace be upon us and Allah’s righteous servants.","Friede, Allahs Barmherzigkeit und Sein Segen seien mit dir, o Prophet. Friede sei mit uns und Allahs rechtschaffenen Dienern."],
  "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ": ["I bear witness that none is worthy of worship except Allah, and that Muhammad is His servant and Messenger.","Ich bezeuge, dass niemand außer Allah anbetungswürdig ist und dass Muhammad Sein Diener und Gesandter ist."],
  "أقول الشهادتين": ["I say the two testimonies","Ich spreche die beiden Glaubenszeugnisse"],
  "أقبض أصابع يدي اليمنى، ثم أرفع السبّابة.": ["I curl the fingers of my right hand, then raise my index finger.","Ich schließe die Finger der rechten Hand und hebe dann den Zeigefinger."],
  "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ": ["O Allah, send prayers upon Muhammad and his family as You sent prayers upon Ibrahim and his family. You are Praiseworthy and Glorious.","O Allah, sprich den Segen über Muhammad und seine Familie, wie Du den Segen über Ibrahim und seine Familie gesprochen hast. Du bist lobenswürdig und ruhmreich."],
  "اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ": ["O Allah, bless Muhammad and his family as You blessed Ibrahim and his family. You are Praiseworthy and Glorious.","O Allah, segne Muhammad und seine Familie, wie Du Ibrahim und seine Familie gesegnet hast. Du bist lobenswürdig und ruhmreich."],
  "أنزل إلى الركوع": ["I go down into the bow","Ich gehe in die Verbeugung"],
  "أنحني للركوع بعد القراءة.": ["I bend forward after reciting.","Nach der Rezitation beuge ich mich nach vorne."],
  "الله أكبر": ["Allah is the Greatest.","Allah ist der Größte."],
  "أضع كفّيّ على ركبتيّ": ["I put my hands on my knees","Ich lege die Hände auf die Knie"],
  "أضع كفّيّ على ركبتيّ وأبسط ظهري.": ["I put my hands on my knees and straighten my back.","Ich lege die Hände auf die Knie und halte den Rücken gerade."],
  "أيّ صورة تُظهر الركوع؟": ["Which picture shows the bow?","Welches Bild zeigt die Verbeugung?"],
  "انظر إلى الظهر وموضع الكفّين.": ["Look at the back and where the hands are.","Schau auf den Rücken und auf die Hände."],
  "الصورة الأولى": ["First picture","Erstes Bild"],
  "هذا انحناء قليل، والكفّان ما زالتا على الفخذين.": ["The bend is shallow and the hands are still on the thighs.","Die Figur ist nur leicht gebeugt. Ihre Hände liegen noch auf den Oberschenkeln."],
  "الصورة الثانية": ["Second picture","Zweites Bild"],
  "الظهر مبسوط والكفّان على الركبتين.": ["The back is flat and the hands are on the knees.","Der Rücken ist gerade. Die Hände liegen auf den Knien."],
  "الصورة الثالثة": ["Third picture","Drittes Bild"],
  "لاحظ تقوّس الظهر. أبسط ظهري بقدر استطاعتي.": ["The back is rounded. I keep my back as straight as I can.","Der Rücken ist rund. Ich halte meinen Rücken so gerade wie möglich."],
  "أطمئنّ في الركوع": ["I pause in the bow","Ich halte in der Verbeugung inne"],
  "أستقرّ لحظة في هيئة الركوع وأقول بهدوء.": ["I hold the bow for a moment and say these words calmly.","Ich bleibe kurz in der Verbeugung und spreche diese Worte ruhig."],
  "سبحان ربّي العظيم": ["Glory be to my Lord, the Magnificent.","Gepriesen sei mein Herr, der Gewaltige."],
  "ماذا أقول في الركوع؟": ["What do I say while bowing?","Was sage ich in der Verbeugung?"],
  "اختر الذكر المناسب لهذه الهيئة.": ["Choose the words for this posture.","Wähle die Worte für diese Haltung."],
  "سبحان ربّي الأعلى": ["Glory be to my Lord, the Most High.","Gepriesen sei mein Herr, der Allerhöchste."],
  "هذا ذكر السجود.": ["Those are the words for prostration.","Das sind die Worte für die Niederwerfung."],
  "هذا ذكر الركوع. نردّده ثلاث مرات في هذا التدريب.": ["Those are the words for bowing. We say them three times in this exercise.","Das sind die Worte für die Verbeugung. In dieser Übung sprechen wir sie dreimal."],
  "أرفع من الركوع حتى أستقيم.": ["I rise from the bow until I am standing straight.","Ich richte mich aus der Verbeugung ganz auf."],
  "سمع الله لمن حمده": ["Allah hears those who praise Him.","Allah hört diejenigen, die Ihn loben."],
  "أقف باستقامة وأطمئنّ قبل النزول إلى السجود.": ["I stand upright and pause before prostrating.","Ich stehe gerade und halte vor der Niederwerfung kurz inne."],
  "ربّنا ولك الحمد": ["Our Lord, praise is Yours.","Unser Herr, Dir gebührt Lob."],
  "متى أنزل للسجود؟": ["When do I go down to prostrate?","Wann werfe ich mich nieder?"],
  "تذكّر ما يأتي بعد رفع الرأس من الركوع.": ["Think about what comes after rising from the bow.","Denk daran, was nach dem Aufrichten aus der Verbeugung folgt."],
  "بعد أن أعتدل وأطمئنّ قائماً": ["After standing upright and pausing","Wenn ich gerade stehe und kurz innegehalten habe"],
  "أستقرّ في القيام أولاً.": ["I settle into standing first.","Zuerst richte ich mich vollständig auf."],
  "قبل أن أستقيم": ["Before standing upright","Bevor ich ganz aufrecht stehe"],
  "أرفع حتى أعتدل قائماً أولاً.": ["First I rise until I am standing upright.","Zuerst richte ich mich ganz auf."],
  "أراجع ذكر الرفع": ["I review what to say as I rise","Ich wiederhole die Worte beim Aufrichten"],
  "ما ذكر الرفع من الركوع؟": ["What do I say when rising from the bow?","Was sage ich beim Aufrichten aus der Verbeugung?"],
  "نقول الله أكبر عند النزول إلى الركوع. لهذا الرفع ذكره.": ["The takbir is said when going into the bow. Rising has its own words.","Beim Verbeugen spreche ich den Takbir. Beim Aufrichten spreche ich andere Worte."],
  "وعند الاعتدال أقول ربّنا ولك الحمد.": ["Once upright I praise Allah: “Our Lord, praise is Yours.”","Aufrecht lobe ich Allah: „Unser Herr, Dir gebührt Lob.“"],
  "أنزل إلى السجود": ["I go down to prostrate","Ich gehe in die Niederwerfung"],
  "أعتدل ثم أنزل للسجود بهدوء.": ["I stand upright, then go down calmly.","Ich stehe aufrecht und gehe dann ruhig hinunter."],
  "أسجد على سبعة أعضاء": ["I prostrate on seven points","Ich berühre den Boden an sieben Stellen"],
  "الجبهة مع الأنف، والكفّان، والركبتان، وأطراف أصابع القدمين. نعدّ الجبهة مع الأنف موضعاً واحداً.": ["Forehead with nose, both hands, both knees and the tips of the toes. Forehead and nose count as one.","Stirn mit Nase, beide Hände, beide Knie und die Zehenspitzen. Stirn und Nase zählen zusammen als eine Stelle."],
  "الجبهة مع الأنف": ["Forehead and nose","Stirn und Nase"],
  "أضع الجبهة والأنف على الأرض برفق. هذا موضع واحد من السبعة.": ["I gently touch the floor with my forehead and nose. They count as one point.","Ich berühre den Boden sanft mit Stirn und Nase. Zusammen zählen sie als eine Stelle."],
  "الكفّان": ["Both hands","Beide Hände"],
  "أضع كفّيّ قرب رأسي، وأرفع ساعديّ عن الأرض.": ["I place my palms near my head and keep my forearms off the floor.","Ich lege meine Handflächen neben den Kopf und halte die Unterarme vom Boden abgehoben."],
  "الركبتان": ["Both knees","Beide Knie"],
  "أضع الركبة اليمنى واليسرى على الأرض وأستقرّ.": ["I rest both knees on the floor and settle into position.","Ich setze beide Knie auf den Boden und halte ruhig inne."],
  "أطراف القدمين": ["The tips of the toes","Die Zehenspitzen"],
  "أضع أطراف أصابع قدميّ على الأرض نحو القبلة.": ["My toes touch the floor and point towards the qibla.","Meine Zehen berühren den Boden und zeigen zur Qibla."],
  "أيّ صورة تُظهر هيئة السجود؟": ["Which picture shows the prostration posture?","Welches Bild zeigt die Haltung bei der Niederwerfung?"],
  "انتبه إلى الساعدين وأطراف القدمين.": ["Look at the forearms and the tips of the toes.","Schau auf die Unterarme und die Zehenspitzen."],
  "الساعدان ممدودان على الأرض. أرفعُهما وأُبقي الكفّين عليها.": ["The forearms are on the floor. Lift them and keep the palms down.","Die Unterarme liegen auf dem Boden. Hebe sie an und lass die Handflächen unten."],
  "القدمان مرفوعتان. أضع أطراف أصابع القدمين على الأرض.": ["The feet are lifted. Put the tips of the toes on the floor.","Die Füße sind angehoben. Setze die Zehenspitzen auf den Boden."],
  "أطراف القدمين تلامس الأرض والساعدان مرفوعان.": ["The toes touch the floor and the forearms are raised.","Die Zehen berühren den Boden. Die Unterarme sind angehoben."],
  "كم عضواً أضع على الأرض؟": ["How many points touch the floor?","Wie viele Stellen berühren den Boden?"],
  "الجبهة والأنف يُحسبان معاً. تذكّر الكفّين والركبتين والقدمين.": ["Forehead and nose count together. Remember the hands, knees and feet.","Stirn und Nase zählen zusammen. Denk an die Hände, Knie und Füße."],
  "سبعة": ["Seven","Sieben"],
  "واحد للجبهة والأنف، واثنان لكلّ من الكفّين والركبتين والقدمين.": ["One for the forehead and nose, plus two hands, two knees and two feet.","Eine Stelle für Stirn und Nase, dazu zwei Hände, zwei Knie und zwei Füße."],
  "أربعة": ["Four","Vier"],
  "احسب اليمنى واليسرى كلاًّ على حدة.": ["Count the right and left sides separately.","Zähle rechts und links einzeln."],
  "أطمئنّ في السجود": ["I pause in prostration","Ich halte in der Niederwerfung inne"],
  "أستقرّ في السجود وأقول بهدوء.": ["I settle into prostration and say these words calmly.","Ich halte in der Niederwerfung inne und spreche diese Worte ruhig."],
  "أرفع وأجلس بين السجدتين": ["I rise and sit between the prostrations","Ich richte mich auf und sitze zwischen den Niederwerfungen"],
  "أرفع من السجود قائلاً «الله أكبر»، وأستقرّ جالساً وأضع كفّيّ على فخذيّ.": ["I say the takbir as I rise, then sit calmly with my palms on my thighs.","Beim Aufrichten spreche ich den Takbir. Dann sitze ich ruhig mit den Händen auf den Oberschenkeln."],
  "ربّ اغفر لي": ["My Lord, forgive me.","Mein Herr, vergib mir."],
  "هل أسجد مجدداً فوراً؟": ["Do I prostrate again immediately?","Werfe ich mich sofort wieder nieder?"],
  "ما الخطوة بين السجدة الأولى والثانية؟": ["What comes between the first and second prostrations?","Was kommt zwischen der ersten und der zweiten Niederwerfung?"],
  "أرفع رأسي قليلاً ثم أسجد": ["I lift my head slightly and prostrate again","Ich hebe den Kopf etwas und werfe mich wieder nieder"],
  "أجلس حتى أطمئنّ أولاً.": ["First I sit and pause calmly.","Zuerst setze ich mich und halte kurz inne."],
  "أجلس وأطمئنّ ثم أسجد": ["I sit, pause, then prostrate","Ich setze mich, halte inne und werfe mich dann nieder"],
  "الجلوس بهدوء يفصل بين السجدتين.": ["A calm sitting pause separates the two prostrations.","Zwischen den beiden Niederwerfungen sitze ich einen Moment ruhig."],
  "أنزل مكبّراً وأطمئنّ في سجودي.": ["I say the takbir going down and pause in prostration.","Beim Hinuntergehen spreche ich den Takbir und halte in der Niederwerfung inne."],
  "بعد السجدة الثانية من الركعة الأولى": ["After the second prostration in the first unit","Nach der zweiten Niederwerfung in der ersten Gebetseinheit"],
  "أصلّي الفجر. ماذا أفعل الآن؟": ["I am praying Fajr. What do I do now?","Ich bete Fadschr. Was mache ich jetzt?"],
  "أقوم للركعة الثانية": ["I stand for the second unit","Ich stehe zur zweiten Gebetseinheit auf"],
  "أقوم مكبّراً للركعة الثانية.": ["I say the takbir and stand for the second unit.","Ich spreche den Takbir und stehe zur zweiten Gebetseinheit auf."],
  "في هذا المثال بقيت الركعة الثانية.": ["There is still a second unit in this example.","In diesem Beispiel fehlt noch die zweite Gebetseinheit."],
  "بعد السجدة الثانية من الركعة الثانية": ["After the second prostration in the second unit","Nach der zweiten Niederwerfung in der zweiten Gebetseinheit"],
  "أتممت ركعتَي الفجر. ماذا أفعل الآن؟": ["I have finished both units of Fajr. What comes next?","Ich habe beide Gebetseinheiten von Fadschr gebetet. Was folgt?"],
  "أقف لركعة أخرى": ["I stand for another unit","Ich stehe zu einer weiteren Gebetseinheit auf"],
  "اكتملت ركعتا الفجر.": ["Both units of Fajr are complete.","Beide Gebetseinheiten von Fadschr sind abgeschlossen."],
  "أجلس للتشهّد الأخير.": ["I sit for the final tashahhud.","Ich setze mich zum letzten Taschahhud."],
  "أنظر إلى الجلسة من الخلف": ["I look at the sitting posture from behind","Ich sehe die Sitzhaltung von hinten"],
  "أجلس على القدم اليسرى. أنصب اليمنى وأوجّه أصابعها نحو القبلة.": ["I sit on my left foot. I bend my right foot upright with its toes pointing towards the qibla.","Ich sitze auf dem linken Fuß. Den rechten stelle ich so auf, dass die Zehen zur Qibla zeigen."],
  "أثبت في جلسة الافتراش": ["I sit calmly in iftirash","Ich sitze ruhig im Iftirāsch"],
  "أضع يديّ على فخذيّ وأجلس بهدوء.": ["I place my hands on my thighs and sit calmly.","Ich lege die Hände auf die Oberschenkel und sitze ruhig."],
  "أيّ صورة فيها جلوس مستقر؟": ["Which picture shows a steady sitting posture?","Welches Bild zeigt einen ruhigen Sitz?"],
  "انظر إلى موضع الوركين. اختر هيئة الجلوس في الصورتين.": ["Look at the hips in both pictures. Choose the steady sitting posture.","Schau in beiden Bildern auf die Hüfte. Wähle den ruhigen Sitz."],
  "أنزل وركيّ وأستقرّ جالساً.": ["I lower my hips and settle into sitting.","Ich senke die Hüfte und setze mich ruhig hin."],
  "هنا استقرّت الشخصية في الجلوس.": ["The character is sitting steadily here.","Hier sitzt die Figur ruhig."],
  "أشير بالسبّابة": ["I point with my index finger","Ich zeige mit dem Zeigefinger"],
  "أيّ إصبع أستخدم؟": ["Which finger do I use?","Welchen Finger benutze ich?"],
  "انظر إلى اليد اليمنى في الصورة.": ["Look at the right hand in the picture.","Schau auf die rechte Hand im Bild."],
  "السبّابة": ["Index finger","Zeigefinger"],
  "بعد التشهّد الأول في المغرب، أقوم للركعة الثالثة.": ["After the first tashahhud in Maghrib, I stand for the third unit.","Nach dem ersten Taschahhud bei Maghrib stehe ich zur dritten Gebetseinheit auf."],
  "بعد التشهّد الأخير أقرأ الصلاة الإبراهيمية، ثم أسلّم يميناً ويساراً.": ["After the final tashahhud, I recite the Ibrahimiyyah and give the salam to the right, then the left.","Nach dem letzten Taschahhud spreche ich die Ibrahimiyya und dann den Salam nach rechts und nach links."],
  "من التشهّد الأول إلى الركعة الثالثة": ["From the first tashahhud to the third unit","Vom ersten Taschahhud zur dritten Gebetseinheit"],
  "من التشهّد الأخير إلى التسليم": ["From the final tashahhud to the salam","Vom letzten Taschahhud zum Salam"],
  "أركع وأعتدل": ["Bow and straighten","Verbeugen und aufrichten"],
  "أسجد وأجلس": ["Prostrate and sit","Niederwerfen und sitzen"],
  "السبّابة هي الإصبع المجاورة للإبهام.": ["The index finger is next to the thumb.","Der Zeigefinger ist neben dem Daumen."],
  "الخنصر": ["Little finger","Kleiner Finger"],
  "الخنصر هو الإصبع الصغيرة. الإشارة بالسبّابة.": ["The little finger is the smallest. Use the index finger to point.","Der kleine Finger ist der kürzeste. Zum Zeigen nehme ich den Zeigefinger."],
  "أجلس للتشهّد الأول": ["I sit for the first tashahhud","Ich setze mich zum ersten Taschahhud"],
  "في مثالنا، أصلي المغرب. أجلس بعد الركعة الثانية.": ["In this example I pray Maghrib and sit after the second unit.","In diesem Beispiel bete ich Maghrib. Nach der zweiten Gebetseinheit setze ich mich."],
  "أبدأ التحيات": ["I begin the tahiyyat","Ich beginne mit den Tahiyyat"],
  "أكمل السلام": ["I continue with the greetings of peace","Ich spreche die Friedensgrüße weiter"],
  "أقرأ وأنا جالس.": ["I recite while sitting.","Ich rezitiere im Sitzen."],
  "إلى أين بعد التشهّد الأول؟": ["What follows the first tashahhud?","Was folgt auf den ersten Taschahhud?"],
  "أنا في صلاة المغرب. فرغت من التشهّد الأول.": ["I have finished the first tashahhud in Maghrib.","Ich habe bei Maghrib den ersten Taschahhud gesprochen."],
  "أسلّم الآن": ["I give the salam now","Ich spreche jetzt den Salam"],
  "بقيت ركعة في المغرب.": ["There is still one more unit in Maghrib.","Bei Maghrib fehlt noch eine Gebetseinheit."],
  "أقوم للركعة الثالثة": ["I stand for the third unit","Ich stehe zur dritten Gebetseinheit auf"],
  "أقول الله أكبر وأنا أقوم.": ["I say the takbir as I stand.","Beim Aufstehen spreche ich den Takbir."],
  "بعد السجدة الثانية من الركعة الأخيرة، أجلس للتشهّد.": ["After the second prostration of the last unit, I sit for tashahhud.","Nach der zweiten Niederwerfung der letzten Gebetseinheit setze ich mich zum Taschahhud."],
  "اقرأ هذا الجزء بهدوء وأنت جالس.": ["Recite this part calmly while seated.","Sprich diesen Teil ruhig im Sitzen."],
  "أتابع التشهّد": ["I continue the tashahhud","Ich spreche den Taschahhud weiter"],
  "أكمل التحيات بهذا الجزء.": ["Continue the tahiyyat with this part.","Sprich die Tahiyyat mit diesem Teil weiter."],
  "أصلّي على النبي ﷺ": ["I invoke blessings on the Prophet","Ich bitte um Segen für den Propheten"],
  "أبدأ الصلاة الإبراهيمية.": ["I begin the Ibrahimiyyah supplication.","Ich beginne mit der Ibrahimiyya."],
  "أكمل الصلاة الإبراهيمية": ["I finish the Ibrahimiyyah","Ich beende die Ibrahimiyya"],
  "أكمل الصلاة الإبراهيمية.": ["I recite the second part of the Ibrahimiyyah.","Ich spreche den zweiten Teil der Ibrahimiyya."],
  "أسلّم إلى يميني": ["I give the salam to my right","Ich spreche den Salam nach rechts"],
  "ألتفت برأسي إلى يميني وأنا جالس.": ["While seated, I turn my head to my right.","Im Sitzen drehe ich den Kopf nach rechts."],
  "أسلّم إلى يساري": ["I give the salam to my left","Ich spreche den Salam nach links"],
  "ثم ألتفت برأسي إلى يساري.": ["Then I turn my head to my left.","Danach drehe ich den Kopf nach links."],
  "متى أسلّم في صلاة المغرب؟": ["When do I give the salam in Maghrib?","Wann spreche ich bei Maghrib den Salam?"],
  "أجلس بعد الركعة الثانية، ثم أجلس بعد الثالثة.": ["I sit after the second unit and again after the third.","Ich sitze nach der zweiten Gebetseinheit und erneut nach der dritten."],
  "بعد الجلوس في الركعة الثانية": ["After sitting in the second unit","Nach dem Sitzen in der zweiten Gebetseinheit"],
  "أقوم بعدها لأصلّي الركعة الثالثة.": ["After that I stand to pray the third unit.","Danach stehe ich zur dritten Gebetseinheit auf."],
  "بعد التشهّد الأخير والصلاة الإبراهيمية": ["After the final tashahhud and Ibrahimiyyah","Nach dem letzten Taschahhud und der Ibrahimiyya"],
  "أختم الركعة الثالثة بالتشهّد والصلاة الإبراهيمية، ثم أسلّم.": ["After the third unit I say the final tashahhud and Ibrahimiyyah, then give the salam.","Nach der dritten Gebetseinheit spreche ich den letzten Taschahhud, die Ibrahimiyya und dann den Salam."],
  "أتذكّر ترتيب التسليم": ["I remember the order of the salam","Ich merke mir die Reihenfolge des Salams"],
  "أيّ جهة أبدأ بها؟": ["Which side do I start with?","Auf welcher Seite beginne ich?"],
  "يميني ثم يساري": ["Right, then left","Rechts, dann links"],
  "اليمين ثم اليسار.": ["Start on the right, then turn left.","Beginne rechts und drehe dich dann nach links."],
  "يساري ثم يميني": ["Left, then right","Links, dann rechts"],
  "ابدأ بالتسليم إلى يمينك.": ["Give the salam to your right first.","Sprich den Salam zuerst nach rechts."],
  "أبدأ صلاة الفجر": ["I begin Fajr","Ich beginne Fadschr"],
  "أستحضر النيّة وأكبّر تكبيرة الإحرام": ["I make my intention and say the opening takbir","Ich fasse die Absicht und spreche den Eröffnungstakbir"],
  "أبدأ بالسجود": ["I start with prostration","Ich beginne mit der Niederwerfung"],
  "أبدأ قائماً وأقول الله أكبر، ثم أقرأ.": ["I start standing, say the takbir, then recite.","Ich beginne im Stehen, spreche den Takbir und rezitiere dann."],
  "بداية الصلاة تكون بالقيام والتكبير للقادر.": ["If I can stand, I begin standing and say the opening takbir.","Wenn ich stehen kann, beginne ich im Stehen mit dem Eröffnungstakbir."],
  "أتممت الركعة الأولى": ["I have completed the first unit","Ich habe die erste Gebetseinheit beendet"],
  "أسلّم": ["I give the salam","Ich spreche den Salam"],
  "أقوم مكبّراً وأقرأ الفاتحة في الركعة الثانية.": ["I stand with the takbir and recite Al-Fatiha in the second unit.","Ich stehe mit dem Takbir auf und rezitiere in der zweiten Gebetseinheit Al-Fatiha."],
  "بقيت الركعة الثانية.": ["There is still a second unit.","Die zweite Gebetseinheit fehlt noch."],
  "أتممت الركعة الثانية من الفجر": ["I have completed the second unit of Fajr","Ich habe die zweite Gebetseinheit von Fadschr beendet"],
  "أجلس للتشهّد الأخير": ["I sit for the final tashahhud","Ich setze mich zum letzten Taschahhud"],
  "أقف للركعة الثالثة": ["I stand for a third unit","Ich stehe zur dritten Gebetseinheit auf"],
  "أجلس وأقرأ التشهّد والصلاة الإبراهيمية.": ["I sit and recite the tashahhud and Ibrahimiyyah.","Ich setze mich und spreche den Taschahhud und die Ibrahimiyya."],
  "صلاة الفجر ركعتان.": ["Fajr has two units.","Fadschr hat zwei Gebetseinheiten."],
  "أقرأ التشهّد": ["I recite the tashahhud","Ich spreche den Taschahhud"],
  "أقرأ الصلاة الإبراهيمية": ["I recite the Ibrahimiyyah","Ich spreche die Ibrahimiyya"],
  "أقرأ هذا الجزء قبل التسليم.": ["I recite this part before giving the salam.","Ich spreche diesen Teil vor dem Salam."],
  "ألتفت إلى يميني وأنا جالس.": ["I turn to the right while seated.","Ich drehe mich im Sitzen nach rechts."],
  "بعد التسليم إلى اليمين": ["After the salam to the right","Nach dem Salam nach rechts"],
  "أعود إلى الركوع": ["I go back to bowing","Ich gehe zurück in die Verbeugung"],
  "أقول السلام إلى يساري. انتهت الصلاة.": ["I give the salam to my left. The prayer is complete.","Ich spreche den Salam nach links. Das Gebet ist beendet."],
  "بقي التسليم إلى اليسار.": ["The salam to the left is still to come.","Jetzt folgt noch der Salam nach links."],
  "ألتفت إلى يساري وأنا جالس.": ["I turn to the left while seated.","Ich drehe mich im Sitzen nach links."],
  "أتممت صلاة الفجر": ["I have completed Fajr","Ich habe Fadschr beendet"],
  "صلّيت ركعتين بالترتيب، وختمت الصلاة بالتشهّد الأخير والتسليم.": ["I prayed two units in order and finished with the final tashahhud and salam.","Ich habe zwei Gebetseinheiten in der richtigen Reihenfolge gebetet und mit dem letzten Taschahhud und Salam abgeschlossen."],
  "أنهيت الدرس": ["Lesson complete","Lektion abgeschlossen"],
  "أعيد التدريب": ["Practise again","Noch einmal üben"],
  "أنهي الدرس": ["Finish lesson","Lektion abschließen"],
  "أكمل": ["Continue","Weiter"],
  "يمكنك إعادة التدريب أو العودة إلى دروس الصلاة.": ["Practise again or return to the prayer lessons.","Übe noch einmal oder kehre zu den Gebetslektionen zurück."],
  "جلسة التشهّد والإشارة بالسبّابة": ["Sitting and pointing with the index finger","Sitzhaltung und Zeigefinger"],
  "التشهّد الأول": ["The first tashahhud","Der erste Taschahhud"],
  "التشهّد الأخير والتسليم": ["The final tashahhud and salam","Der letzte Taschahhud und Salam"],
  "أصلّي ركعتين بنفسي": ["I pray two units on my own","Ich bete zwei Gebetseinheiten selbst"],
  "اليد اليمنى على الفخذ ثم ترتفع السبّابة": ["The right hand rests on the thigh, then the index finger rises.","Die rechte Hand liegt auf dem Oberschenkel. Dann hebt sich der Zeigefinger."],
  "أعيد الحركة": ["Replay the movement","Bewegung wiederholen"],
  "أشاهد الحركة": ["Watch the movement","Bewegung ansehen"],
  "إلى دروس الصلاة": ["Back to prayer lessons","Zurück zu den Gebetslektionen"],
  "تعليم الصلاة": ["Learning to pray","Beten lernen"]
};
const girlInstructions = {
  "اختر الحركة التالية.": "اختاري الحركة التالية.",
  "انظر إلى الظهر وموضع الكفّين.": "انظري إلى الظهر وموضع الكفّين.",
  "لاحظ تقوّس الظهر. أبسط ظهري بقدر استطاعتي.": "لاحظي تقوّس الظهر. أبسط ظهري بقدر استطاعتي.",
  "اختر الذكر المناسب لهذه الهيئة.": "اختاري الذكر المناسب لهذه الهيئة.",
  "تذكّر ما يأتي بعد رفع الرأس من الركوع.": "تذكّري ما يأتي بعد رفع الرأس من الركوع.",
  "انتبه إلى الساعدين وأطراف القدمين.": "انتبهي إلى الساعدين وأطراف القدمين.",
  "الجبهة والأنف يُحسبان معاً. تذكّر الكفّين والركبتين والقدمين.": "الجبهة والأنف يُحسبان معاً. تذكّري الكفّين والركبتين والقدمين.",
  "احسب اليمنى واليسرى كلاًّ على حدة.": "احسبي اليمنى واليسرى كلاًّ على حدة.",
  "انظر إلى موضع الوركين. اختر هيئة الجلوس في الصورتين.": "انظري إلى موضع الوركين. اختاري هيئة الجلوس في الصورتين.",
  "انظر إلى اليد اليمنى في الصورة.": "انظري إلى اليد اليمنى في الصورة.",
  "أكمل السلام": "أكملي السلام",
  "اقرأ هذا الجزء بهدوء وأنت جالس.": "اقرئي هذا الجزء بهدوء وأنت جالس.",
  "أكمل التحيات بهذا الجزء.": "أكملي التحيات بهذا الجزء.",
  "أكمل الصلاة الإبراهيمية": "أكملي الصلاة الإبراهيمية",
  "أكمل الصلاة الإبراهيمية.": "أكملي الصلاة الإبراهيمية.",
  "ابدأ بالتسليم إلى يمينك.": "ابدئي بالتسليم إلى يمينك.",
  "أكمل": "أكملي"
};
function translate(text, language) {
  if(language==="ar" && window.HUDHUDPlayer.resolve()==="girl" && Object.hasOwn(girlInstructions,text))return girlInstructions[text];
  const pair = Object.hasOwn(translations,text) ? translations[text] : undefined;
  return language === 'en' ? pair?.[0] ?? text : language === 'de' ? pair?.[1] ?? text : text;
}

  const pose = (name, source) => ({name, source});
  const shared = {
    standing: pose('standing', 'm23'),
    bow: pose('bow', 'm23'),
    rising: pose('descent', 'm23'),
    upright: pose('upright', 'm23'),
    lower: pose('lower', 'm24'),
    prostrate: pose('prostrate', 'm24'),
    sit: pose('iftirash', 'm29')
  };
  const scene = (title, text, image, words, repeat) => ({title, text, image, words, repeat});
  const motionScene = (motion, ...args) => ({...scene(...args), motion});
  const bowMotion = ['bow-1','bow-2','bow-3','bow-4'].map(name=>pose(name,'prayer-motion'));
  const lowerMotion = ['low-1','low-2','low-3','low-4'].map(name=>pose(name,'prayer-motion'));
  const sitMotion = [...lowerMotion.slice(1).reverse(),shared.sit];
  const motions = {
    bow:bowMotion, rise:[...bowMotion].reverse(),
    descend:[bowMotion[0],...lowerMotion],
    sit:sitMotion, prostrate:lowerMotion.slice(1)
  };
  const option = (label, correct, feedback, image) => ({label, correct, feedback, image});
  const quiz = (title, text, options, image) => ({title, text, options, image});
  const detailPose = (name, source) => pose(name+'-detail',source);
  const bowChoice = detailPose('bow','m23');
  const prostrateChoice = detailPose('prostrate','m24');

  const contact = (title, text, region) => ({...scene(title, text, shared.prostrate), region});
  const salamRight = pose('salam-right','m27');
  const salamLeft = pose('salam-left','m27');
  const turn = ['salam-1','salam-2','salam-3'].map(name=>pose(name,'prayer-motion'));
  motions.right = [turn[1],turn[0]];
  motions.left = turn;
  const salam = 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ';
  const checkMove = (title, image, correct, wrong, feedback, retry, correctFirst = true, images = []) => {
    const yes = option(correct,true,feedback,images[0]);
    const no = option(wrong,false,retry,images[1]);
    return quiz(title,'اختر الحركة التالية.',correctFirst ? [yes,no] : [no,yes],image);
  };
  const iftirash = shared.sit;
  const kneeling = pose('wrong','m29');
  const finger = pose('finger','m29');
  const fatiha = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ';
  const reading = [
    scene('أقرأ الفاتحة', 'أقرأ سورة الفاتحة وأنا قائم.', shared.standing, fatiha),
    scene('آمين', 'أقول آمين بعد الفاتحة.', shared.standing, 'آمِين'),
    scene('أقرأ ما تيسّر', 'أقرأ بعد الفاتحة ما تيسّر من القرآن. هذا مثال من سورة الإخلاص.', shared.standing, 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ')
  ];
  const bowDhikr = 'سُبْحَانَ رَبِّيَ الْعَظِيمِ';
  const prostrationDhikr = 'سُبْحَانَ رَبِّيَ الْأَعْلَى';
  const practiceUnit = [
    ...reading,
    checkMove('بعد القراءة',shared.standing,'أركع','أسجد','أكبّر وأنزل إلى الركوع.','الركوع يأتي بعد القيام.',false),
    motionScene('bow','أستقرّ في الركوع','أطمئنّ قبل أن أرفع.',shared.bow,bowDhikr,'ثلاث مرات في تدريبنا'),
    checkMove('في الركوع',shared.bow,'أرفع وأعتدل','أجلس للتشهّد','أرفع من الركوع.','بعد الركوع أعود إلى القيام.'),
    motionScene('rise','أرفع من الركوع','أقول هذا الذكر عند الرفع.',shared.rising,'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ'),
    scene('أعتدل قائماً','أطمئنّ وأنا قائم.',shared.upright,'رَبَّنَا وَلَكَ الْحَمْدُ'),
    checkMove('بعد الاعتدال',shared.upright,'أسجد السجدة الأولى','أركع مرة أخرى','أكبّر وأنزل للسجود.','بعد الاعتدال تأتي السجدة الأولى.',false),
    motionScene('descend','السجدة الأولى','أطمئنّ في السجود.',shared.prostrate,prostrationDhikr,'ثلاث مرات في تدريبنا'),
    checkMove('بعد السجدة الأولى',shared.prostrate,'أجلس بين السجدتين','أسجد مباشرة','أكبّر وأجلس مطمئنّاً.','أجلس وأطمئنّ بين السجدتين.'),
    motionScene('sit','أجلس بين السجدتين','أستقرّ جالساً وأدعو.',shared.sit,'رَبِّ اغْفِرْ لِي'),
    checkMove('بعد الجلوس',shared.sit,'أسجد السجدة الثانية','أنهض إلى القيام','أكبّر وأسجد السجدة الثانية.','بقيت السجدة الثانية قبل أن أُكمل الركعة.',false),
    motionScene('prostrate','السجدة الثانية','أطمئنّ في السجدة الثانية.',shared.prostrate,prostrationDhikr,'ثلاث مرات في تدريبنا')
  ];
  const tahiyyat = [
    'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ',
    'السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ',
    'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ'
  ];
  const shahada = words => ({...scene('أقول الشهادتين','أقبض أصابع يدي اليمنى، ثم أرفع السبّابة.',finger,words),pointing:true});
  const salawat = [
    'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
    'اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ'
  ];
  const lessons = {
    m23: [
      motionScene('bow','أنزل إلى الركوع', 'بعد القراءة في صلاتي وحدي، أكبّر وأركع.', shared.rising, 'الله أكبر'),
      scene('أضع كفّيّ على ركبتيّ', 'أضع كفّيّ على ركبتيّ وأبسط ظهري.', shared.bow),
      quiz('أيّ صورة تُظهر الركوع؟', 'انظر إلى الظهر وموضع الكفّين.', [
        option('الصورة الأولى', false, 'هذا انحناء قليل، والكفّان ما زالتا على الفخذين.', detailPose('shallow','m23')),
        option('الصورة الثانية', true, 'الظهر مبسوط والكفّان على الركبتين.', bowChoice),
        option('الصورة الثالثة', false, 'لاحظ تقوّس الظهر. أبسط ظهري بقدر استطاعتي.', detailPose('rounded','m23'))
      ]),
      scene('أطمئنّ في الركوع', 'أستقرّ لحظة في هيئة الركوع وأقول بهدوء.', shared.bow, bowDhikr, 'ثلاث مرات في تدريبنا'),
      quiz('ماذا أقول في الركوع؟', 'اختر الذكر المناسب لهذه الهيئة.', [
        option('سبحان ربّي الأعلى', false, 'هذا ذكر السجود.'), option('سبحان ربّي العظيم', true, 'هذا ذكر الركوع. نردّده ثلاث مرات في هذا التدريب.')
      ], shared.bow),
      motionScene('rise','أرفع من الركوع', 'أرفع من الركوع حتى أستقيم.', shared.rising, 'سمع الله لمن حمده'),
      scene('أعتدل قائماً', 'أقف باستقامة وأطمئنّ قبل النزول إلى السجود.', shared.upright, 'ربّنا ولك الحمد'),
      quiz('متى أنزل للسجود؟', 'تذكّر ما يأتي بعد رفع الرأس من الركوع.', [
        option('بعد أن أعتدل وأطمئنّ قائماً', true, 'أستقرّ في القيام أولاً.'), option('قبل أن أستقيم', false, 'أرفع حتى أعتدل قائماً أولاً.')
      ], shared.upright),
      quiz('أراجع ذكر الرفع', 'ما ذكر الرفع من الركوع؟', [
        option('الله أكبر', false, 'نقول الله أكبر عند النزول إلى الركوع. لهذا الرفع ذكره.'), option('سمع الله لمن حمده', true, 'وعند الاعتدال أقول ربّنا ولك الحمد.')
      ], shared.upright)
    ],
    m24: [
      motionScene('descend','أنزل إلى السجود', 'أعتدل ثم أنزل للسجود بهدوء.', shared.lower, 'الله أكبر'),
      scene('أسجد على سبعة أعضاء', 'الجبهة مع الأنف، والكفّان، والركبتان، وأطراف أصابع القدمين. نعدّ الجبهة مع الأنف موضعاً واحداً.', shared.prostrate),
      contact('الجبهة مع الأنف', 'أضع الجبهة والأنف على الأرض برفق. هذا موضع واحد من السبعة.', 'head'),
      contact('الكفّان', 'أضع كفّيّ قرب رأسي، وأرفع ساعديّ عن الأرض.', 'hands'),
      contact('الركبتان', 'أضع الركبة اليمنى واليسرى على الأرض وأستقرّ.', 'knees'),
      contact('أطراف القدمين', 'أضع أطراف أصابع قدميّ على الأرض نحو القبلة.', 'feet'),
      quiz('أيّ صورة تُظهر هيئة السجود؟', 'انتبه إلى الساعدين وأطراف القدمين.', [
        option('الصورة الأولى', false, 'الساعدان ممدودان على الأرض. أرفعُهما وأُبقي الكفّين عليها.', detailPose('arms','m24')),
        option('الصورة الثانية', false, 'القدمان مرفوعتان. أضع أطراف أصابع القدمين على الأرض.', detailPose('feet','m24')),
        option('الصورة الثالثة', true, 'أطراف القدمين تلامس الأرض والساعدان مرفوعان.', prostrateChoice)
      ]),
      quiz('كم عضواً أضع على الأرض؟', 'الجبهة والأنف يُحسبان معاً. تذكّر الكفّين والركبتين والقدمين.', [
        option('سبعة', true, 'واحد للجبهة والأنف، واثنان لكلّ من الكفّين والركبتين والقدمين.'), option('أربعة', false, 'احسب اليمنى واليسرى كلاًّ على حدة.')
      ], shared.prostrate),
      scene('أطمئنّ في السجود', 'أستقرّ في السجود وأقول بهدوء.', shared.prostrate, prostrationDhikr, 'ثلاث مرات في تدريبنا'),
      motionScene('sit','أرفع وأجلس بين السجدتين', 'أرفع من السجود قائلاً «الله أكبر»، وأستقرّ جالساً وأضع كفّيّ على فخذيّ.', shared.sit, 'ربّ اغفر لي'),
      quiz('هل أسجد مجدداً فوراً؟', 'ما الخطوة بين السجدة الأولى والثانية؟', [
        option('أرفع رأسي قليلاً ثم أسجد', false, 'أجلس حتى أطمئنّ أولاً.'), option('أجلس وأطمئنّ ثم أسجد', true, 'الجلوس بهدوء يفصل بين السجدتين.')
      ], shared.sit),
      motionScene('prostrate','أسجد السجدة الثانية', 'أنزل مكبّراً وأطمئنّ في سجودي.', shared.prostrate, prostrationDhikr, 'ثلاث مرات في تدريبنا'),
      quiz('بعد السجدة الثانية من الركعة الأولى','أصلّي الفجر. ماذا أفعل الآن؟',[
        option('أقوم للركعة الثانية',true,'أقوم مكبّراً للركعة الثانية.',shared.standing),
        option('أجلس للتشهّد',false,'في هذا المثال بقيت الركعة الثانية.',iftirash)
      ]),
      quiz('بعد السجدة الثانية من الركعة الثانية','أتممت ركعتَي الفجر. ماذا أفعل الآن؟',[
        option('أقف لركعة أخرى',false,'اكتملت ركعتا الفجر.',shared.standing),
        option('أجلس للتشهّد',true,'أجلس للتشهّد الأخير.',iftirash)
      ])
    ],
    m30: [
      scene('أجلس للتشهّد الأول','في المغرب، بعد الثانية أجلس على اليسرى. أنصب اليمنى وأوجّه أصابعها نحو القبلة.',iftirash),
      ...tahiyyat.map((words,i)=>i===2 ? shahada(words) : scene(['أبدأ التحيات','أكمل السلام'][i],'أقرأ وأنا جالس.',shared.sit,words)),
      quiz('من التشهّد الأول إلى الركعة الثالثة','أنا في صلاة المغرب. فرغت من التشهّد الأول.',[
        option('أسلّم الآن',false,'بقيت ركعة في المغرب.',salamRight),
        option('أقوم للركعة الثالثة',true,'بعد التشهّد الأول في المغرب، أقوم للركعة الثالثة.',shared.standing)
      ],iftirash)
    ],
    m27: [
      scene('أجلس للتشهّد', 'بعد السجدة الثانية من الركعة الأخيرة، أجلس للتشهّد.', iftirash),
      scene('أبدأ التحيات', 'اقرأ هذا الجزء بهدوء وأنت جالس.', shared.sit, tahiyyat[0]),
      scene('أتابع التشهّد', 'أكمل التحيات بهذا الجزء.', shared.sit, tahiyyat[1]),
      shahada(tahiyyat[2]),
      scene('أصلّي على النبي ﷺ', 'أبدأ الصلاة الإبراهيمية.', shared.sit, salawat[0]),
      scene('أكمل الصلاة الإبراهيمية', 'أكمل الصلاة الإبراهيمية.', shared.sit, salawat[1]),
      motionScene('right','أسلّم إلى يميني', 'ألتفت برأسي إلى يميني وأنا جالس.', salamRight, salam),
      motionScene('left','أسلّم إلى يساري', 'ثم ألتفت برأسي إلى يساري.', salamLeft, salam),
      quiz('متى أسلّم في صلاة المغرب؟', 'أجلس بعد الركعة الثانية، ثم أجلس بعد الثالثة.', [
        option('بعد الجلوس في الركعة الثانية', false, 'أقوم بعدها لأصلّي الركعة الثالثة.'),
        option('بعد التشهّد الأخير والصلاة الإبراهيمية', true, 'بعد التشهّد الأخير أقرأ الصلاة الإبراهيمية، ثم أسلّم يميناً ويساراً.')
      ], shared.sit),
      quiz('أتذكّر ترتيب التسليم', 'أيّ جهة أبدأ بها؟', [
        option('يميني ثم يساري', true, 'اليمين ثم اليسار.'),
        option('يساري ثم يميني', false, 'ابدأ بالتسليم إلى يمينك.')
      ], shared.sit)
    ],
    m28: [
      checkMove('أبدأ صلاة الفجر',shared.upright,'أستحضر النيّة وأكبّر تكبيرة الإحرام','أبدأ بالسجود','أبدأ قائماً وأقول الله أكبر، ثم أقرأ.','بداية الصلاة تكون بالقيام والتكبير للقادر.'),
      ...practiceUnit,
      checkMove('أتممت الركعة الأولى',shared.prostrate,'أقوم للركعة الثانية','أسلّم','أقوم مكبّراً وأقرأ الفاتحة في الركعة الثانية.','بقيت الركعة الثانية.',false,[shared.standing,salamRight]),
      ...practiceUnit,
      checkMove('أتممت الركعة الثانية من الفجر',shared.prostrate,'أجلس للتشهّد الأخير','أقف للركعة الثالثة','أجلس وأقرأ التشهّد والصلاة الإبراهيمية.','صلاة الفجر ركعتان.',true,[iftirash,shared.standing]),
      ...tahiyyat.map((words,i)=>i===2 ? shahada(words) : scene('أقرأ التشهّد','أقرأ وأنا جالس.',shared.sit,words)),
      ...salawat.map(words=>scene('أقرأ الصلاة الإبراهيمية','أقرأ هذا الجزء قبل التسليم.',shared.sit,words)),
      motionScene('right','أسلّم إلى يميني','ألتفت إلى يميني وأنا جالس.',salamRight,salam),
      checkMove('بعد التسليم إلى اليمين',salamRight,'أسلّم إلى يساري','أعود إلى الركوع','أقول السلام إلى يساري. انتهت الصلاة.','بقي التسليم إلى اليسار.'),
      motionScene('left','أسلّم إلى يساري', 'ألتفت إلى يساري وأنا جالس.', salamLeft, salam),
      scene('تدرّبت على ركعتَي الفجر', 'أطبّق ما تعلّمته في الصلاة الحقيقية.', salamLeft)
    ]
  };
  function activeLanguage(requested) {
    return [requested,document.documentElement.lang].find(lang=>['ar','de','en'].includes(lang)) || 'ar';
  }
  const canonicalLesson = id => id === 'm29' ? 'm30' : id;
  function mount(root, options={}) {
  const language = activeLanguage(options.lang);
  const t = text => translate(text,language);
  const id = canonicalLesson(root.dataset.prayerLesson);
  const steps = lessons[id];
  const key = 'hudhud-' + id + '-v1';
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; }
    catch { return {}; }
  }
  const character = window.HUDHUDPlayer.resolve(options.character || (root.closest('dialog') ? undefined : new URLSearchParams(location.search).get('character')));
  const saved = read(key);
  let index = !saved.complete&&!HHPlace.done(id)&&Number.isInteger(saved.step)&&steps[saved.step]?saved.step:0;
  let complete = false;
  if(index)HHPlace.restart(root.closest('dialog'),language,()=>{index=0;save();render(true)});
  const imageUrl = image => 'assets/' + image.source + '/' + character + '-' + image.name + '.webp';
  function save() {
    try { localStorage.setItem(key, JSON.stringify({revision:3,step:index, complete:complete || saved.complete === true, replaying:!complete && saved.complete === true})); }
    catch {}
  }
  const create = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = t(text);
    return element;
  };
  function setPose(img,src){img.src=src;}
  function makeImage(image, alt) {
    const img = create('img');
    const revisedSalam = image.source === 'prayer-motion' && image.name.startsWith('salam-');
    setPose(img,imageUrl(image)+(revisedSalam?window.HHAssetQuery:''));
    img.alt = t(alt);
    img.width = 1448;
    img.height = 1086;
    return img;
  }
  function orderUnit(body,heading,feedback,next) {
    const phrase=(ar,en,de)=>({ar,en,de})[language];
    const girl=character==='girl';
    heading.textContent=phrase('حركات ركعة واحدة','One rak‘ah in order','Eine Gebetseinheit ordnen');
    const help=phrase(girl?'المسي الصور بالترتيب أو اسحبيها إلى الشريط.':'المس الصور بالترتيب أو اسحبها إلى الشريط.','Tap the pictures in order or drag them to the strip.','Tippe die Bilder der Reihe nach an oder zieh sie auf die Leiste.');
    const labels=phrase(['القيام والقراءة','الركوع','الاعتدال','السجود','الجلوس'],['Standing to recite','Bowing','Standing upright','Prostrating','Sitting'],['Stehen und lesen','Verbeugung','Aufrichten','Niederwerfung','Sitzen']);
    const poses=[shared.standing,shared.bow,shared.upright,shared.prostrate,shared.sit];
    const order=[0,1,2,3,4,3];
    const hints=phrase(['كيف نقرأ في بداية الركعة؟','بعد القراءة ننحني.','نستقيم بعد الركوع.','نضع الجبهة على الأرض.','ماذا نفعل بين السجدتين؟','بقيت سجدة أخرى.'],
      ['How do we stand to recite?','We bow after reciting.','We stand upright after bowing.','Our forehead touches the ground.','What comes between the two prostrations?','One more prostration.'],
      ['Wie stehen wir beim Lesen?','Nach dem Lesen verbeugen wir uns.','Nach der Verbeugung richten wir uns auf.','Die Stirn berührt den Boden.','Was kommt zwischen den Niederwerfungen?','Noch eine Niederwerfung.']);
    const deck=order.slice();
    for(let i=deck.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [deck[i],deck[j]]=[deck[j],deck[i]];
    }
    if(deck.every((v,i)=>v===order[i]))deck.push(deck.shift());
    const strip=create('ol','unit-strip'),grid=create('div','unit-deck');
    const slots=order.map((_,i)=>{
      const slot=create('li','',String(i+1));
      strip.append(slot);return slot;
    });
    let cursor=0,active=null;
    next.disabled=true;
    slots[0].className='unit-target';
    body.classList.add('unit-review');
    body.append(create('p','',help),strip,grid);
    for(const key of deck){
      const card=create('button','unit-card');
      card.type='button';
      const img=makeImage(poses[key],'');
      img.draggable=false;
      card.append(img,create('span','',labels[key]));
      grid.append(card);
      function choose(){
        if(card.disabled||cursor===order.length)return;
        if(key!==order[cursor]){feedback.textContent=hints[cursor];return}
        card.disabled=true;
        const slot=slots[cursor++];
        slot.className='unit-filled';
        slot.replaceChildren(makeImage(poses[key],labels[key]));
        if(cursor===order.length){
          next.disabled=false;
          feedback.textContent=phrase('اكتمل ترتيب الركعة.','The sequence is complete.','Die Reihenfolge stimmt.');
          next.focus({preventScroll:true});
        }else{
          slots[cursor].className='unit-target';
          feedback.textContent=labels[key]+' · '+cursor+' / '+order.length;
        }
      }
      let suppress=false;
      card.onclick=e=>{if(!suppress||!e?.detail)choose()};
      card.onpointerdown=e=>{
        if(active||e.button!==0||card.disabled)return;
        suppress=false;
        active={card,id:e.pointerId,x:e.clientX,y:e.clientY};
        card.setPointerCapture(e.pointerId);
      };
      card.onpointermove=e=>{
        if(active?.card!==card||active.id!==e.pointerId)return;
        const x=e.clientX-active.x,y=e.clientY-active.y;
        if(!suppress&&Math.hypot(x,y)<9)return;
        suppress=true;
        card.style.transform='translate('+x+'px,'+y+'px)';
        card.style.zIndex='2';
      };
      function release(e){
        if(active?.card!==card||active.id!==e.pointerId)return;
        active=null;
        card.style.transform=card.style.zIndex='';
        if(!suppress||e.type!=='pointerup')return;
        const r=strip.getBoundingClientRect();
        if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)choose();
      }
      card.onpointerup=card.onpointercancel=card.onlostpointercapture=release;
    }
  }
  function render(focus = false) {
    const step = steps[index];
    const heading = create('h2', '', complete ? 'أنهيت الدرس' : step.title);
    heading.tabIndex = -1;
    const content = create('section',complete ? 'prayer-content prayer-complete' : 'prayer-content');
    const body = create('div','prayer-body');
    const foot = create('footer','prayer-footer');
    const feedback = create('p','prayer-feedback');
    feedback.setAttribute('role','status');
    const next = create('button','prayer-next',complete ? 'أعيد التدريب' : index === steps.length - 1 ? 'أنهي الدرس' : 'أكمل');
    next.type = 'button';
    next.disabled = !complete && Boolean(step.options);
    next.onclick = () => {
      if(id==='m28'&&(next.disabled||!root.contains(next)))return;
      if (complete) {
        saved.complete = true;
        complete = false;
        index = 0;
      } else if (index === steps.length - 1) {complete = true;window.HUDHUDProgress?.mark(id);}
      else index++;
      save();
      render(true);
    };
    content.append(heading);
    if (complete) {
      body.append(create('p','','يمكنك إعادة التدريب أو العودة إلى دروس الصلاة.'));
      const following = {
        m23: ['m24','أسجد وأجلس'],
        m24: ['m30','التشهّد الأول'],
        m30: ['m27','التشهّد الأخير والتسليم'],
        m27: ['m28','أصلّي ركعتين بنفسي']
      }[id];
      if(id==='m28'&&window.HUDHUDM12){
        const more=create('button','prayer-choice',({ar:'متى أقوم ومتى أسلّم؟',de:'Aufstehen oder Salām?',en:'Stand or finish?'})[language]);
        more.onclick=()=>window.HUDHUDM12.open({lang:language,practiceOnly:true});
        body.append(more);
      }
      if (following) {
        const nextLesson = create('a','',following[1]);
        nextLesson.href = following[0] + '-stage-preview.html?character=' + character + '&lang=' + language;
        if (options.follow) nextLesson.onclick = event => {
          event.preventDefault();
          options.follow(following[0],following[1]);
        };
        body.append(nextLesson);
      }
    } else if(id==='m28' && index===steps.length-1){
      orderUnit(body,heading,feedback,next);
    } else {
      body.append(create('p','prayer-instruction',step.text));
      if (step.words) {
        const words = create('p','prayer-words');
        const arabic = create('span','prayer-arabic hh-sacred');
        arabic.textContent = step.words;
        arabic.lang = 'ar';
        arabic.dir = 'rtl';
        words.append(arabic);
        if(t(step.words)!==step.words) words.append(create('span','prayer-meaning',step.words));
        if (step.words.length > 75) words.classList.add('prayer-words-long');
        if (step.repeat) words.append(create('span','prayer-repeat',step.repeat));
        body.append(words);
      }
      if (step.pointing) {
        const figure = create('figure','prayer-scene prayer-pointing');
        const img = create('img');
        img.alt = t('اليد اليمنى على الفخذ ثم ترتفع السبّابة');
        const prefix='assets/m29/'+character+'-shahada-';
        const raised = new Image();
        raised.src = prefix + 'raised.webp';
        const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
        setPose(img,motion?.matches ? raised.src : prefix + 'closed.webp');
        const replay = create('button','prayer-pointing-replay','أعيد الحركة');
        replay.type = 'button';
        let run = 0;
        async function play() {
          const currentRun = ++run;
          figure.classList.remove('is-raised');
          if (motion?.matches) {
            setPose(img,raised.src);
            figure.classList.add('is-raised');
            return;
          }
          setPose(img,prefix + 'closed.webp');
          await Promise.all([
            img.decode().catch(() => {}),
            raised.decode().catch(() => {})
          ]);
          setTimeout(() => {
            if (!img.isConnected || currentRun !== run) return;
            setPose(img,raised.src);
            figure.classList.add('is-raised');
          }, 520);
        }
        replay.onclick = play;
        figure.append(img);
        body.append(figure);
        if (motion?.matches) figure.classList.add('is-raised');
        if (!motion?.matches) {
          body.append(replay);
          requestAnimationFrame(play);
        }
      } else if (step.motion) {
        const figure = create('figure','prayer-scene prayer-motion-scene');
        const frames = motions[step.motion];
        const automatic = step.motion === 'prostrate';
        const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
        const still = automatic && !reducedMotion ? frames[0] : frames.at(-1);
        const img = makeImage(still,step.title);
        figure.append(img);
        body.append(figure);
        if (!reducedMotion) {
          const replay = create('button','prayer-pointing-replay','أشاهد الحركة');
          replay.type = 'button';
          let prepared;
          async function play() {
            if (replay.disabled) return;
            replay.disabled = true;
            prepared ??= Promise.all(frames.map(async frame => {
              const source = makeImage(frame,'');
              await source.decode().catch(() => {});
              return source.src;
            }));
            const sources = await prepared;
            if (!img.isConnected) return;
            let index = 0;
            function advance() {
              if (!img.isConnected) return;
              img.src = sources[index++];
              if (index < sources.length) setTimeout(advance, automatic ? 350 : 260);
              else {
                replay.disabled = false;
                replay.textContent = t('أعيد الحركة');
              }
            }
            advance();
          }
          replay.onclick = play;
          body.append(replay);
          if (automatic) requestAnimationFrame(play);
        }
      } else if (step.image && !step.options?.every(item=>item.image)) {
        const figure = create('figure','prayer-scene');
        figure.append(makeImage(step.image,step.title));
        if (step.region) {
          const marker = create('span','prayer-marker prayer-marker-' + character + '-' + step.region);
          marker.setAttribute('aria-hidden','true');
          figure.append(marker);
        }
        body.append(figure);
      }
      if (step.options) {
        const choices = create('div',step.options[0].image ? 'prayer-choices prayer-visual-choices' : 'prayer-choices');HUDHUDQuiz.mix(choices,'button');
        for (const item of step.options) {
          const button = create('button','prayer-choice');
          button.type = 'button';
          if (item.image) {
            const detail = makeImage(item.image,'');
            detail.width = 560;
            detail.height = 450;
            button.append(detail);
          }
          button.append(create('span','',item.label));
          button.onclick = () => {
            for (const choice of choices.children) choice.removeAttribute('data-result');
            button.dataset.result = item.correct ? 'correct' : 'retry';
            feedback.textContent = t(item.feedback);
            next.disabled = !item.correct;
          };
          choices.append(button);
        }
        body.append(choices);
      }
    }
    if (complete) {
      const back = create(options.back?'button':'a','prayer-return','إلى دروس الصلاة');
      if (options.back) {back.type='button';back.onclick=options.back;}
      else back.href='m09-stage-preview.html?room=hall&path=1&character='+character+'&lang='+language;
      body.append(back);
    }
    foot.append(feedback,next);
    content.append(body,foot);
    root.replaceChildren(content);
    if (focus) heading.focus({preventScroll:true});
  }
  render();
  }

  function open(id, options={}) {
    id=canonicalLesson(id);
    if (!Object.hasOwn(lessons,id)) return;
    const dialog=document.createElement('dialog');
    dialog.className='prayer-lesson-dialog';
    const language=activeLanguage(options.lang);
    dialog.dir=language==='ar'?'rtl':'ltr';
    dialog.lang=language;
    const page=document.createElement('main');
    page.className='prayer-page';
    const header=document.createElement('header');
    const heading=document.createElement('h1');
    heading.textContent=translate(options.title||'تعليم الصلاة',language);
    dialog.setAttribute('aria-label',heading.textContent);
    const back=document.createElement('button');
    back.type='button';
    back.textContent=translate('إلى دروس الصلاة',language);
    back.onclick=()=>dialog.close();
    header.append(heading,back);
    const root=document.createElement('div');
    root.dataset.prayerLesson=id;
    root.style.display='contents';
    page.append(header,root);
    dialog.append(page);
    dialog.addEventListener('close',()=>{dialog.remove();options.onClose?.();},{once:true});
    document.body.append(dialog);
    const controls={
      character:options.character,lang:language,
      back:()=>dialog.close(),
      follow:(next,title)=>{root.dataset.prayerLesson=next;heading.textContent=translate(title,language);dialog.setAttribute('aria-label',heading.textContent);mount(root,controls);}
    };
    mount(root,controls);
    dialog.showModal();
  }
  const standalone=document.querySelector('[data-prayer-lesson]');
  if (standalone) standalone.dataset.prayerLesson=canonicalLesson(standalone.dataset.prayerLesson);
  if (standalone && Object.hasOwn(lessons, standalone.dataset.prayerLesson)) {
    const language=activeLanguage(new URLSearchParams(location.search).get('lang'));
    const title={
      m23:['Bow and straighten','Verbeugen und aufrichten'],
      m24:['Prostrate and sit','Niederwerfen und sitzen'],
      m30:['The first tashahhud','Der erste Taschahhud'],
      m27:['The final tashahhud and salam','Letzter Taschahhud und Salam'],
      m28:['Practise two prayer units','Zwei Gebetseinheiten üben']
    }[standalone.dataset.prayerLesson];
    document.documentElement.lang=language;
    document.documentElement.dir=language==='ar'?'rtl':'ltr';
    const heading=document.querySelector('.prayer-page header h1');
    if(heading&&title&&(language!=='ar'||standalone.dataset.prayerLesson==='m30')){
      heading.textContent=language==='ar'?'التشهّد الأول':title[language==='en'?0:1];
      document.title='HUDHUD | '+heading.textContent;
    }
    const back=document.querySelector('.prayer-page header a');
    if(back){
      back.textContent=translate('إلى دروس الصلاة',language);
      back.href='m09-stage-preview.html?room=hall&path=1&lang='+language;
    }
    mount(standalone,{lang:language});
  }
  window.HUDHUDPrayerLesson={open};
})();
