(()=>{
const art=['flight','palace'].map(k=>new URL('../assets/l17/'+k+'.webp',document.currentScript.src).href);
let cases;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
cases=("1 20 21\nأين الهدهد؟|Wo ist der Wiedehopf?|Where is the hoopoe?\nتفقّد نبيّ الله سليمان عليه السلام الطير، فلم يرَ الهدهد. أين ذهب؟ توعّده بالعقوبة إن لم يأتِ بحجّة واضحة.|Als der Prophet Sulaiman, Friede sei mit ihm, nach den Vögeln sah, fehlte der Wiedehopf. Wo war er? Ohne einen klaren Grund für sein Fehlen drohte ihm eine Strafe.|Prophet Sulayman, peace be upon him, checked on the birds. The hoopoe was missing. Where had it gone? It faced punishment unless it gave a clear reason.\n"+(isGirl?"المسي الريشة لتتابعي الحكاية.":"المس الريشة لتتابع الحكاية.")+"|Tippe auf die Feder, um weiterzulesen.|Tap the feather to follow the story.\nلم يطُل غياب الهدهد. عاد وفي جعبته خبر!|Schon bald kam er mit einer Nachricht zurück!|Before long the hoopoe returned with news!\n\n2 22 22\nنبأٌ من سبأ|Nachricht aus Saba|News from Sheba\nعاد الهدهد إلى سليمان عليه السلام يخبره أنّه علم شيئاً لم يعلمه سليمان. لقد جاء من سبأ بنبأ يقين.|Der Wiedehopf berichtete Sulaiman von etwas, das dieser noch nicht wusste. Er brachte eine sichere Nachricht aus Saba.|The hoopoe told Sulayman something he did not yet know. It had brought certain news from Sheba.\nما معنى «نبأ يقين»؟/خبر تأكّد منه/ظنّ لم يتحقّق منه/أمنية|Was ist eine sichere Nachricht?/Eine überprüfte Nachricht/Eine Vermutung/Ein Wunsch|What is certain news?/Something verified/A guess/A wish\nحتى الطائر الصغير قد يعلم شيئاً يخفى على مَلِك.|Auch ein kleiner Vogel kann etwas wissen, das ein König noch nicht weiß.|Even a little bird can know something a king does not.\n\n3 23 24\nماذا وجد هناك؟|Was fand er dort?|What did it find?\nوجد امرأةً تملك قوم سبأ، وأُوتيت من أسباب المُلك الكثير. وكان لها عرش عظيم. ورأى أمراً آخر.|Eine Frau herrschte über Saba. Sie besaß große Reichtümer und einen prächtigen Thron. Doch er sah noch etwas.|A woman ruled Sheba. She had been given great resources and had a magnificent throne. The hoopoe also saw something else.\n"+(isGirl?"افتحي المشهدين لتعرفي بقيّة الخبر.":"افتح المشهدين لتعرف بقيّة الخبر.")+"/العرش/الشمس|Entdecke beide Bilder./Der Thron/Die Sonne|Explore both pictures./The throne/The sun\nالعرش هو سرير المُلْك.؛وجد الهدهد الملكة وقومها يسجدون للشمس من دون الله.|Ein Thron ist der Sitz einer Königin oder eines Königs.؛Die Königin und ihr Volk warfen sich vor der Sonne statt vor Allah nieder.|A throne is a royal seat.؛The queen and her people bowed down to the sun instead of Allah.\n\n6 25 26\nمن يستحقّ العبادة؟|Wem gebührt Anbetung?|Whom do we worship?\n"+(isGirl?"الله يُخرج ما خفي في السماوات والأرض، ويعلم ما نُخفي وما نُعلن. تأمّلي كيف ينبت الزرع من بذرة في التراب.":"الله يُخرج ما خفي في السماوات والأرض، ويعلم ما نُخفي وما نُعلن. تأمّل كيف ينبت الزرع من بذرة في التراب.")+"|Allah bringt Verborgenes in Himmel und Erde hervor. Er kennt das Geheime und das Offene. Schau, wie ein Samen aus der Erde keimt.|Allah brings out what is hidden in the heavens and earth. He knows what we hide and reveal. Notice how a buried seed sprouts.\n"+(isGirl?"المسي البذرة تحت التراب.":"المس البذرة تحت التراب.")+"|Tippe auf den Samen in der Erde.|Tap the seed beneath the soil.\nالشمس مخلوقة. نسجد لله وحده، ربّ العرش العظيم.|Die Sonne ist erschaffen. Wir beten nur Allah an, den Herrn des gewaltigen Thrones.|The sun is part of creation. We worship Allah alone, Lord of the mighty Throne.\n\n7 27 28\nكيف نتثبّت؟|Wie prüfen wir das?|How can we check?\nأخبر سليمانُ الهدهدَ أنّه سيتحقّق من صدقه. ثم أعطاه كتاباً، أي رسالة، وأمره أن يلقيه إليهم ويتنحّى ليرى جوابهم.|Sulaiman wollte prüfen, ob der Wiedehopf die Wahrheit sagte. Er gab ihm einen Brief. Er sollte ihn überbringen, sich zurückziehen und die Reaktion beobachten.|Sulayman would check whether the hoopoe spoke the truth. He gave it a letter to deliver, then told it to step aside and observe the response.\n"+(isGirl?"رتّبي المهمّة من بدايتها.":"رتّب المهمّة من بدايتها.")+"/أحمل الكتاب/أُلقيه إليهم/أتنحّى وأراقب ردّهم|Ordne den Auftrag./Brief mitnehmen/Brief überbringen/Zurücktreten und beobachten|Put the mission in order./Carry the letter/Deliver it/Step aside and observe\nبلغ الكتابُ ملكةَ سبأ. ماذا جاء فيه؟|Der Brief erreichte die Königin. Was stand darin?|The letter reached the queen. What did it say?\n\n8 29 31\nكتابٌ كريم|Ein edler Brief|A noble letter\n"+(isGirl?"أخبرت الملكةُ كبارَ قومها أنّ كتاباً كريماً أُلقي إليها. افتحي الرسالة واقرئي ما حكاه القرآن عنها.":"أخبرت الملكةُ كبارَ قومها أنّ كتاباً كريماً أُلقي إليها. افتح الرسالة واقرأ ما حكاه القرآن عنها.")+"|Die Königin erzählte ihrem Rat von einem edlen Brief. Öffne ihn und lies, was der Koran darüber berichtet.|The queen told her council that she had received a noble letter. Open it to see what the Quran tells us.\n"+(isGirl?"المسي الرسالة على حافّة النافذة.":"المس الرسالة على حافّة النافذة.")+"|Tippe auf den Brief am Fenster.|Tap the letter on the windowsill.\nالكتاب من سليمان، يبدأ بالبسملة ويدعوهم إلى ترك التكبّر والمجيء مسلمين.|Der Brief kam von Sulaiman. Er begann mit Allahs Namen und rief sie auf, ihren Hochmut abzulegen und in Ergebung zu kommen.|The letter was from Sulayman. It began in Allah’s name and called them to put aside pride and come in submission.\n\n9 32 35\nمجلس الشورى|Der Rat|The council\nطلبت الملكة رأي كبار قومها. أخبروها بقوّتهم وتركوا القرار لها. خشيت أن تفسد الحرب بلادها، فقرّرت إرسال هديّة وانتظار ردّ الرسل.|Die Königin fragte ihren Rat. Die Männer verwiesen auf ihre Stärke und überließen ihr die Entscheidung. Sie fürchtete Verwüstung und schickte ein Geschenk, um die Antwort abzuwarten.|The queen asked her council for advice. They spoke of their strength and left the choice to her. Concerned about destruction, she sent a gift and waited for the reply.\nماذا فعلت قبل اتّخاذ القرار؟/استشارت قومها/طلبت عرشاً جديداً/أغلقت أبواب المدينة|Was tat sie vor der Entscheidung?/Sie fragte ihren Rat/Sie bestellte einen Thron/Sie schloss die Stadttore|What did she do before deciding?/Asked her council/Ordered a new throne/Closed the city gates\nالشورى أن أسمع رأي غيري قبل أن أقرّر.|Beratung heißt, vor einer Entscheidung andere anzuhören.|Consultation means listening to others before deciding.\n\n10 36 37\nهل غيّرت الهديّة موقفه؟|Was änderte das Geschenk?|Did the gift change his mind?\nرفض سليمان عليه السلام الهديّة. فما أعطاه الله خير ممّا أُعطوا. أمر الرسول بالرجوع وأنذرهم بجيش لا طاقة لهم به.|Sulaiman lehnte das Geschenk ab. Allah hatte ihm Besseres gegeben. Er schickte den Boten zurück und warnte vor einem Heer, dem sie nicht standhalten könnten.|Sulayman declined the gift. What Allah had given him was better. He sent the messenger back and warned of an army they could not withstand.\nأيّ معلومة نعرفها من الآيات؟/أُرسلت هديّة/كانت مئة قطعة ذهب/كان الصندوق أخضر|Was wissen wir aus den Versen?/Es gab ein Geschenk/Es waren hundert Goldstücke/Die Truhe war grün|What do the verses tell us?/A gift was sent/It was a hundred coins/The chest was green\nلم تُحدّد الآيات نوع الهديّة. الصندوق في الرسم مثال تخيّلي.|Die Verse nennen den Inhalt nicht. Die Truhe ist nur eine Illustration.|The verses do not specify the gift. The chest is an artist’s illustration.\n\n11 38 40\nقبل أن يرتدّ الطرف|In einem Augenblick|In the blink of an eye\nسأل سليمان مَن يأتيه بعرش الملكة قبل وصولهم. عرض عفريت من الجنّ إحضاره قبل أن يقوم سليمان من مجلسه. وقال الذي عنده علمٌ من الكتاب إنّه يأتي به قبل أن يرتدّ إليه طرفه.|Wer bringt den Thron vor der Ankunft der Gäste? Ein starker Dschinn bot an, ihn vor dem Aufstehen Sulaimans zu bringen. Einer mit Wissen aus der Schrift sagte, er könne es in einem Augenblick.|Who could bring the throne before they arrived? A powerful jinn offered to bring it before Sulayman rose from his seat. One with knowledge of the Book offered to do it in the blink of an eye.\nاكشف ما رآه سليمان.|Entdecke, was Sulaiman sah.|Reveal what Sulayman saw.\nرأى العرش مستقراً عنده. فعرف أن هذا من فضل ربّه، واختبار له أيشكر أم يكفر.|Der Thron stand vor ihm. Er erkannte darin die Gunst seines Herrn und eine Prüfung seiner Dankbarkeit.|The throne stood before him. He recognised his Lord’s favour and a test of his gratitude.\n\n12 41 43\nأهكذا عرشك؟|Ist dein Thron so?|Is your throne like this?\nأمر سليمان بتغيير هيئة العرش ليرى هل تعرفه الملكة. عند وصولها سُئلت عنه، فقالت «كَأَنَّهُ هُوَ». وكانت عبادتها لغير الله قد صدّتها عن الحقّ.|Sulaiman ließ den Thron verändern, um zu sehen, ob sie ihn erkannte. Sie antwortete, es sei, als wäre er es. Ihre frühere Anbetung hatte sie von der Wahrheit abgehalten.|Sulayman had the throne altered to see whether she would recognise it. She replied that it seemed to be the very one. Her earlier worship had kept her from the truth.\n"+(isGirl?"قارني الرسمين. كيف أجابت الملكة؟":"قارن الرسمين. كيف أجابت الملكة؟")+"/كأنّه هو/ليس عرشي بالتأكيد/لم أرَ عرشاً قطّ|Vergleiche die Bilder. Wie antwortete sie?/Als ob er es wäre/Ganz sicher nicht meiner/Ich sah noch nie einen Thron|Compare the pictures. How did she answer?/It seems to be the same/Definitely not mine/I have never seen a throne\nلم تجزم حين تشابه عليها الأمر. تفاصيل التغيير في الرسم تخيّليّة.|Sie antwortete vorsichtig. Die gezeigten Änderungen sind frei gestaltet.|She answered cautiously. The illustrated changes are imaginative.\n\n14 44 44\nالصرح الزجاجي|Der gläserne Palast|The glass palace\nقيل للملكة أن تدخل الصرح. حسبت ما أمامها ماءً كثيراً، فبيّن لها سليمان أنّه صرح أملس من زجاج.|Die Königin sollte den Palast betreten. Sie hielt den Boden für tiefes Wasser. Sulaiman erklärte, dass die Fläche aus glattem Glas war.|The queen was invited into the palace. She thought she saw deep water. Sulayman explained that the smooth surface was glass.\n"+(isGirl?"حرّكي العدسة ثم اختاري ممّ صُنع سطح الصرح.":"حرّك العدسة ثم اختر ممّ صُنع سطح الصرح.")+"/زجاج أملس/خشب/رمل|Bewege die Lupe. Woraus war die Fläche?/Glattes Glas/Holz/Sand|Move the lens. What was the surface made of?/Smooth glass/Wood/Sand\nالقوارير هي الزجاج. قد يختلف ما نراه أوّل وهلة عن الحقيقة.|Das Wort Qawārīr bezeichnet Glas. Der erste Eindruck kann täuschen.|Qawārīr means glass. A first impression can be misleading.\n\n15 44 44\nلله ربّ العالمين|Für Allah, den Herrn der Welten|To Allah, Lord of all worlds\nأقرّت الملكة أنّها ظلمت نفسها، وأسلمت مع سليمان لله ربّ العالمين.|Die Königin erkannte, dass sie sich selbst Unrecht getan hatte. Gemeinsam mit Sulaiman ergab sie sich Allah, dem Herrn der Welten.|The queen acknowledged that she had wronged herself. Along with Sulayman, she submitted to Allah, Lord of all worlds.\nلمن أسلمت ملكة سبأ؟/لله ربّ العالمين/لسليمان نفسه/للشمس|Wem ergab sich die Königin?/Allah, dem Herrn der Welten/Sulaiman selbst/Der Sonne|To whom did the queen submit?/Allah, Lord of all worlds/To Sulayman himself/To the sun\nأسلمت مع سليمان لله. ومن طائر صغير بدأ هذا الخبر العظيم.|Sie ergab sich mit Sulaiman Allah. Die große Nachricht begann bei einem kleinen Vogel.|She submitted to Allah with Sulayman. This great news began with a little bird.\n").trim().split('\n\n').map(s=>s.split('\n'));
});

function open(o={}){return HUDHUDResources.use("quran",()=>present(o),o.onClose,o.lang)}
function present({lang='ar',onClose,onComplete}={}){
if(document.querySelector('.tale62'))return;
const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)]||s.split('|')[0],N=i=>i.toLocaleString(lang==='ar'?'ar-EG':'en');
function E(p,tag,c='',s=''){let e=document.createElement(tag);e.className=c;e.textContent=s;p.append(e);return e}
function B(p,s,f,c=''){let b=E(p,'button',c,s);b.type='button';b.onclick=f;return b}
function mix(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function picture(p,i){let e=E(p,'div','art');e.style.backgroundImage='url("'+art[Math.floor(i/9)]+'")';e.style.backgroundPosition=(i%3*50)+'% '+(Math.floor(i%9/3)*50)+'%';return e}
const d=E(document.body,'dialog','tale62');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.showModal();d.onclose=()=>{d.remove();onClose?.()};
const title=t('الهدهد والخبر العظيم|Der Wiedehopf und die große Nachricht|The hoopoe and the great news'),key='hh-story62',audio=new Audio();
let main,R,L,pic,note,i=0,reached=0,player;
try{reached=Math.min(12,Math.max(0,parseInt(localStorage.getItem(key))||0))}catch{}
function save(){try{localStorage.setItem(key,reached)}catch{}}
function stop(){if(player){player.textContent=player.dataset.txt;player=null}audio.onended=audio.onerror=null;audio.pause();audio.removeAttribute('src');audio.load()}
d.onclose=()=>{stop();d.remove();onClose?.()};
function frame(label,count,back){
stop();d.replaceChildren();let top=E(d,'header');B(top,back?t('الفهرس|Inhalt|Contents'):t('خروج|Zurück|Exit'),back||(()=>d.close()),'back');E(top,'strong','',label);E(top,'span','',count);
main=E(d,'section');d.scrollTop=0;d.oncancel=back?e=>{e.preventDefault();back()}:null
}
function layout(img){let g=E(main,'div','split');L=E(g,'div','left');pic=picture(L,img);R=E(g,'div','right');note=E(R,'div','note');note.setAttribute('role','status')}
function swap(j){pic.remove();pic=picture(L,j);L.prepend(pic)}
function menu(){
frame(title,N(reached)+' / '+N(12));
let hero=E(main,'div','hero');picture(hero,0);let block=E(hero,'div');
E(block,'small','',t('سورة النمل · ٢٠–٤٤|Sure an-Naml · 20–44|Surah An-Naml · 20–44'));
E(block,'h2','',t('سليمان عليه السلام وملكة سبأ|Prophet Sulaiman und die Königin von Saba|Prophet Sulayman and the Queen of Sheba'));
E(block,'p','',t('طائر صغير يحمل خبراً إلى نبيّ الله. ما الذي رآه في سبأ؟|Ein kleiner Vogel bringt dem Propheten eine Nachricht. Was hat er gesehen?|A little bird brings news to the Prophet. What did it see in Sheba?'));
B(block,t(reached===12?(window.HUDHUDPlayer.address("رتّب القصة","رتّبي القصة")+"|Geschichte ordnen|Order the story"):reached?'أتابع الحكاية|Weiterlesen|Continue':'أفتح الحكاية|Buch öffnen|Open story'),()=>page(reached),'primary start');
let cards=E(main,'div','chapters');
cases.forEach((c,j)=>{let b=B(cards,'',()=>page(j),'tile');picture(b,+c[0].split(' ')[0]);E(b,'span','',(j<reached?'✓ ':N(j+1)+' · ')+t(c[1]));b.disabled=j>reached});
E(main,'small','',t('الرسوم للتخيّل. النص القرآني في تبويب الآيات.|Die Bilder sind Illustrationen. Den Korantext findest du unter Verse.|The pictures are illustrations. Open Verses for the Quran text.'))
}
/* Tanzil Quran Text (Simple 1.0.2) · https://tanzil.net/
https://github.com/rizaumami/quran-epub/blob/master/src/quran/quran-simple.txt
Git blob 5fef7cd38d506248be7b1a3db379e7611a7a4b3f
# PLEASE DO NOT REMOVE OR CHANGE THIS COPYRIGHT BLOCK
#====================================================================
#
#  Tanzil Quran Text (Simple, version 1.0.2)
#  Copyright (C) 2008-2010 Tanzil.net
#  License: Creative Commons Attribution 3.0
#
#  This copy of quran text is carefully produced, highly 
#  verified and continuously monitored by a group of specialists 
#  at Tanzil project.
#
#  TERMS OF USE:
#
#  - Permission is granted to copy and distribute verbatim copies 
#    of this text, but CHANGING IT IS NOT ALLOWED.
#
#  - This quran text can be used in any website or application, 
#    provided its source (Tanzil.net) is clearly indicated, and 
#    a link is made to http://tanzil.net to enable users to keep
#    track of changes.
#
#  - This copyright notice shall be included in all verbatim copies 
#    of the text, and shall be reproduced appropriately in all files 
#    derived from or containing substantial portion of this text.
#
#  Please check updates at: http://tanzil.net/updates/
# 
#====================================================================
 */
const simpleVerses=Object.freeze({
  "20": "وَتَفَقَّدَ الطَّيْرَ فَقَالَ مَا لِيَ لَا أَرَى الْهُدْهُدَ أَمْ كَانَ مِنَ الْغَائِبِينَ",
  "21": "لَأُعَذِّبَنَّهُ عَذَابًا شَدِيدًا أَوْ لَأَذْبَحَنَّهُ أَوْ لَيَأْتِيَنِّي بِسُلْطَانٍ مُبِينٍ",
  "22": "فَمَكَثَ غَيْرَ بَعِيدٍ فَقَالَ أَحَطْتُ بِمَا لَمْ تُحِطْ بِهِ وَجِئْتُكَ مِنْ سَبَإٍ بِنَبَإٍ يَقِينٍ",
  "23": "إِنِّي وَجَدْتُ امْرَأَةً تَمْلِكُهُمْ وَأُوتِيَتْ مِنْ كُلِّ شَيْءٍ وَلَهَا عَرْشٌ عَظِيمٌ",
  "24": "وَجَدْتُهَا وَقَوْمَهَا يَسْجُدُونَ لِلشَّمْسِ مِنْ دُونِ اللَّهِ وَزَيَّنَ لَهُمُ الشَّيْطَانُ أَعْمَالَهُمْ فَصَدَّهُمْ عَنِ السَّبِيلِ فَهُمْ لَا يَهْتَدُونَ",
  "25": "أَلَّا يَسْجُدُوا لِلَّهِ الَّذِي يُخْرِجُ الْخَبْءَ فِي السَّمَاوَاتِ وَالْأَرْضِ وَيَعْلَمُ مَا تُخْفُونَ وَمَا تُعْلِنُونَ",
  "26": "اللَّهُ لَا إِلَهَ إِلَّا هُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
  "27": "قَالَ سَنَنْظُرُ أَصَدَقْتَ أَمْ كُنْتَ مِنَ الْكَاذِبِينَ",
  "28": "اذْهَبْ بِكِتَابِي هَذَا فَأَلْقِهْ إِلَيْهِمْ ثُمَّ تَوَلَّ عَنْهُمْ فَانْظُرْ مَاذَا يَرْجِعُونَ",
  "29": "قَالَتْ يَا أَيُّهَا الْمَلَأُ إِنِّي أُلْقِيَ إِلَيَّ كِتَابٌ كَرِيمٌ",
  "30": "إِنَّهُ مِنْ سُلَيْمَانَ وَإِنَّهُ بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
  "31": "أَلَّا تَعْلُوا عَلَيَّ وَأْتُونِي مُسْلِمِينَ",
  "32": "قَالَتْ يَا أَيُّهَا الْمَلَأُ أَفْتُونِي فِي أَمْرِي مَا كُنْتُ قَاطِعَةً أَمْرًا حَتَّى تَشْهَدُونِ",
  "33": "قَالُوا نَحْنُ أُولُو قُوَّةٍ وَأُولُو بَأْسٍ شَدِيدٍ وَالْأَمْرُ إِلَيْكِ فَانْظُرِي مَاذَا تَأْمُرِينَ",
  "34": "قَالَتْ إِنَّ الْمُلُوكَ إِذَا دَخَلُوا قَرْيَةً أَفْسَدُوهَا وَجَعَلُوا أَعِزَّةَ أَهْلِهَا أَذِلَّةً وَكَذَلِكَ يَفْعَلُونَ",
  "35": "وَإِنِّي مُرْسِلَةٌ إِلَيْهِمْ بِهَدِيَّةٍ فَنَاظِرَةٌ بِمَ يَرْجِعُ الْمُرْسَلُونَ",
  "36": "فَلَمَّا جَاءَ سُلَيْمَانَ قَالَ أَتُمِدُّونَنِ بِمَالٍ فَمَا آتَانِيَ اللَّهُ خَيْرٌ مِمَّا آتَاكُمْ بَلْ أَنْتُمْ بِهَدِيَّتِكُمْ تَفْرَحُونَ",
  "37": "ارْجِعْ إِلَيْهِمْ فَلَنَأْتِيَنَّهُمْ بِجُنُودٍ لَا قِبَلَ لَهُمْ بِهَا وَلَنُخْرِجَنَّهُمْ مِنْهَا أَذِلَّةً وَهُمْ صَاغِرُونَ",
  "38": "قَالَ يَا أَيُّهَا الْمَلَأُ أَيُّكُمْ يَأْتِينِي بِعَرْشِهَا قَبْلَ أَنْ يَأْتُونِي مُسْلِمِينَ",
  "39": "قَالَ عِفْرِيتٌ مِنَ الْجِنِّ أَنَا آتِيكَ بِهِ قَبْلَ أَنْ تَقُومَ مِنْ مَقَامِكَ وَإِنِّي عَلَيْهِ لَقَوِيٌّ أَمِينٌ",
  "40": "قَالَ الَّذِي عِنْدَهُ عِلْمٌ مِنَ الْكِتَابِ أَنَا آتِيكَ بِهِ قَبْلَ أَنْ يَرْتَدَّ إِلَيْكَ طَرْفُكَ فَلَمَّا رَآهُ مُسْتَقِرًّا عِنْدَهُ قَالَ هَذَا مِنْ فَضْلِ رَبِّي لِيَبْلُوَنِي أَأَشْكُرُ أَمْ أَكْفُرُ وَمَنْ شَكَرَ فَإِنَّمَا يَشْكُرُ لِنَفْسِهِ وَمَنْ كَفَرَ فَإِنَّ رَبِّي غَنِيٌّ كَرِيمٌ",
  "41": "قَالَ نَكِّرُوا لَهَا عَرْشَهَا نَنْظُرْ أَتَهْتَدِي أَمْ تَكُونُ مِنَ الَّذِينَ لَا يَهْتَدُونَ",
  "42": "فَلَمَّا جَاءَتْ قِيلَ أَهَكَذَا عَرْشُكِ قَالَتْ كَأَنَّهُ هُوَ وَأُوتِينَا الْعِلْمَ مِنْ قَبْلِهَا وَكُنَّا مُسْلِمِينَ",
  "43": "وَصَدَّهَا مَا كَانَتْ تَعْبُدُ مِنْ دُونِ اللَّهِ إِنَّهَا كَانَتْ مِنْ قَوْمٍ كَافِرِينَ",
  "44": "قِيلَ لَهَا ادْخُلِي الصَّرْحَ فَلَمَّا رَأَتْهُ حَسِبَتْهُ لُجَّةً وَكَشَفَتْ عَنْ سَاقَيْهَا قَالَ إِنَّهُ صَرْحٌ مُمَرَّدٌ مِنْ قَوَارِيرَ قَالَتْ رَبِّ إِنِّي ظَلَمْتُ نَفْسِي وَأَسْلَمْتُ مَعَ سُلَيْمَانَ لِلَّهِ رَبِّ الْعَالَمِينَ"
});
function verses(a,z){
let box=E(L,'details','verses');E(box,'summary','',t('آيات القصة وتلاوة الحصري|Verse und Rezitation von Al-Husary|Verses and Al-Husary recitation')+' · '+N(a)+(a===z?'':'–'+N(z)));
box.ontoggle=()=>{if(!box.open){stop();return}box.scrollIntoView({block:'nearest'})};
for(let k=a;k<=z;k++){
let p=E(box,'p','ayah hh-sacred',simpleVerses[k]+' ﴿'+k.toLocaleString('ar-EG')+'﴾');p.dir='rtl';p.lang='ar';
let b=B(box,t((window.HUDHUDPlayer.address("استمع للآية","استمعي للآية")+"|Vers hören|Play verse"))+' '+N(k),()=>{let same=player===b;stop();if(same)return;
player=b;b.textContent=t('إيقاف|Stopp|Stop');status.textContent='';
const fail=()=>{if(player!==b)return;stop();status.textContent=t((window.HUDHUDPlayer.address("تعذّر الصوت. تابع القراءة أو تحقّق من الاتصال.","تعذّر الصوت. تابعي القراءة أو تحقّقي من الاتصال.")+"|Ton fehlt. Lies weiter oder prüfe die Verbindung.|Audio unavailable. Read on or check the connection."))};
audio.onended=stop;audio.onerror=fail;audio.src='https://everyayah.com/data/Husary_64kbps/0270'+k+'.mp3';audio.play().catch(e=>{if(e.name!=='AbortError')fail()})
},'listen');b.dataset.txt=b.textContent;let status=E(box,'small')
}
const link=E(box,'a','verse-credit','Tanzil.net · Simple');link.href='https://tanzil.net/';link.target='_blank';link.rel='noopener noreferrer';
return box
}
function done(s){
if(R.querySelector('.next'))return;
note.textContent=s;note.className='note good';R.querySelectorAll('button').forEach(b=>b.disabled=true);
let b=B(R,t(i===11?(window.HUDHUDPlayer.address("رتّب القصة","رتّبي القصة")+"|Geschichte ordnen|Order the story"):'الصفحة التالية|Weiter|Turn page'),()=>{reached=Math.max(reached,i+1);save();page(i+1)},'primary next');
b.scrollIntoView({block:'nearest'})
}
function order(labels,finish){
let list=E(R,'div','order'),count=0;
mix(labels.map((_,j)=>j)).forEach(j=>{let b=B(list,labels[j],()=>{
if(j!==count){note.textContent=t((window.HUDHUDPlayer.address("حدث شيء قبل ذلك. جرّب مجدداً.","حدث شيء قبل ذلك. جرّبي مجدداً.")+"|Was geschah davor? Versuch es noch einmal.|Something happened first. Try again."));return}
note.textContent='';b.disabled=true;b.classList.add('picked');list.insertBefore(b,list.children[count]);b.textContent=N(++count)+' · '+labels[j];if(count===labels.length)finish()
},'event')})
}
function page(j){
HHPlace.put('l17',j);
i=j;if(i===12)return finale();
let [spec,label,story,question,answer]=cases[i],[img,a,z]=spec.split(' ').map(Number);
frame(title,N(i+1)+' / '+N(12),menu);layout(img);
let box=verses(a,z);
E(R,'small','',t('سورة النمل|Sure an-Naml|Surah An-Naml')+' · '+N(a)+(a===z?'':'–'+N(z)));
E(R,'h2','',t(label));E(R,'p','story',t(story));
let [q,...opts]=t(question).split('/'),why=t(answer);
E(R,'strong','prompt',q);
if([0,3,5].includes(i)){
let [x,y]=i===0?[51,72]:i===3?[39,65]:[64,85];
let b=B(pic,'',()=>{b.remove();if(!i)swap(2);if(i===5)box.open=true;done(why)},'spot');b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label',q);
return}
if(i===2){
let seen=new Set(),row=E(R,'div','pair');
opts.forEach((s,k)=>{let b=B(row,s,()=>{swap(4+k);b.classList.add('picked');if(!seen.has(k)){seen.add(k);E(R,'div','finding',why.split('؛')[k])}if(seen.size===2)done(t('اكتمل الخبر. كيف سيجيب سليمان؟|Wie wird Sulaiman antworten?|How will Sulayman respond?'))},'inspect')});return}
if(i===4)return order(opts,()=>{swap(8);done(why)});
if(i===8){B(R,t('أكشف المشهد|Aufdecken|Reveal'),()=>{swap(12);done(why)},'primary reveal');return}
if(i===9){
let b=B(L,t('أعرض العرش قبل التغيير|Thron vorher zeigen|Show original throne'),()=>{let before=b.getAttribute('aria-pressed')!=='true';swap(before?4:12);b.setAttribute('aria-pressed',String(before));b.textContent=t(before?'أعرضه بعد التغيير|Nachher zeigen|Show altered throne':'أعرض العرش قبل التغيير|Thron vorher zeigen|Show original throne');R.querySelectorAll('.opt').forEach(x=>{if(!R.querySelector('.next'))x.disabled=false})},'compare');L.insertBefore(b,box)}
if(i===10){
let lens=E(pic,'div','glass'),zoom=picture(lens,14);pic.style.touchAction='none';
function move(x,y){lens.style.left=x+'px';lens.style.top=y+'px';zoom.style.width=pic.clientWidth+'px';zoom.style.left=lens.clientWidth/2-x*1.85+'px';zoom.style.top=lens.clientHeight/2-y*1.85+'px'}
pic.onpointerdown=pic.onpointermove=e=>{let r=pic.getBoundingClientRect();move(e.clientX-r.left,e.clientY-r.top)};move(pic.clientWidth*.53,pic.clientHeight*.72)}
mix([0,1,2]).forEach(k=>{let b=B(R,opts[k],()=>{if(k){b.disabled=true;b.classList.add('miss');note.textContent=t((window.HUDHUDPlayer.address("اقرأ المشهد أو افتح الآيات ثم حاول مجدداً.","اقرئي المشهد أو افتحي الآيات ثم حاولي مجدداً.")+"|Lies noch einmal oder öffne die Verse.|Read again or check the verses, then retry."));return}
b.classList.add('picked');if(i===1)swap(13);done(why)},'opt');b.disabled=i===9})
}
function finale(){HHPlace.put('l17',cases.length);
frame(title,N(12)+' / '+N(12),menu);layout(16);E(R,'h2','',t('أروي الحكاية بالترتيب|Was geschah zuerst?|Retell the story in order'));
order(t('تفقّد الطير/عاد الهدهد بالخبر/وصل الكتاب/أرسلت الملكة الهدية/حضر العرش/أسلمت الملكة لله|Die Vögel werden überprüft/Der Wiedehopf bringt Nachricht/Der Brief kommt an/Die Königin schickt ein Geschenk/Der Thron ist da/Die Königin ergibt sich Allah|The birds are checked/The hoopoe returns with news/The letter arrives/The queen sends a gift/The throne arrives/The queen submits to Allah').split('/'),()=>{
function finish(){if(!d.open)return;try{localStorage.removeItem(key)}catch{}d.close();window.HUDHUDProgress.mark('l17',false,{notes:Array.from(R.querySelectorAll('h1,h2,h3,blockquote,p'),e=>e.textContent)});onComplete?.()}
frame(title,'✓',finish);layout(17);E(R,'h2','',t('وسام ريشة الهدهد|Die Feder des Wiedehopfs|Hoopoe feather medal'));
E(R,'p','',t('أتحقّق من الخبر، وأستشير قبل القرار، وأشكر الله على نعمه.|Ich prüfe Nachrichten, frage um Rat und danke Allah für seine Gaben.|I check news, seek advice and thank Allah for His gifts.'));
if(window.HUDHUDFinish){finish();return}B(R,t('إنهاء|Fertig|Finish'),finish,'primary finish')
})
}
const checkpoint=HHPlace.get('l17',cases.length)||(!HHPlace.done('l17')&&reached?{at:reached}:null);
if(checkpoint){HHPlace.restart(d,lang,()=>{HHPlace.clear('l17');reached=0;save();page(0)});if(checkpoint.at===cases.length)finale();else page(checkpoint.at)}else menu()
}
window.HUDHUDL17={open};

if(location.hash==='#l17'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
