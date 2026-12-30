(()=>{
'use strict';
const progress=window.HUDHUDProgress, wings=progress.wings, areas=Object.keys(wings);
const names={
 l02:'أعبد الله وحده|Ich bete Allah allein an|I worship Allah alone',
 mushafGuide:'أكتشف مصحفي|Ich entdecke meinen Koran|Explore my Quran',
 tajwid:'أكتشف التجويد|Ich entdecke Tadschwīd|Discovering tajwid',
 l21:'صبر أيوب عليه السلام|Die Geduld von Ayyub|The patience of Ayyub',
 l1:'معرفة الله|Allah kennenlernen|Knowing Allah',l2:'الإسلام والإيمان|Islam und Glaube|Islam and faith',l3:'القرآن الكريم|Der Koran|The Quran',l4:'أفكّر وأتحقّق|Nachdenken und prüfen|Think and check',l5:'عالم الحكايات|Geschichten|Story world',
 l01:'أكتشف نعم الله|Allahs Gaben entdecken|Discover Allah’s gifts',l04:'أسماء الله ومعانيها|Allahs Namen|Names of Allah',l03:'أتوكّل على الله وآخذ بالأسباب|Ich vertraue auf Allah und tue meinen Teil|I put my trust in Allah and do my part',
 islamPillars:'أركان الإسلام|Säulen des Islam|Pillars of Islam',l12:'أتدبّر معنى آية|Über einen Vers nachdenken|Reflect on a verse',
 l13:'هل هذا يجلب الحظ؟|Bringt das Glück?|Does this bring luck?',l15:'لماذا أفعل هذا؟|Warum tue ich das?|Why do I do this?',l16:'أتحقّق قبل أن أنقل|Erst prüfen, dann erzählen|Check before sharing',
 l17:'الهدهد والخبر العظيم|Der Wiedehopf und die Nachricht|The hoopoe’s news',l18:'أصحاب البستان|Die Gartenbesitzer|Owners of the garden',l19:'سقاية الكلب العطشان|Wasser für den Hund|Water for a thirsty dog',l20:'أصحاب الغار|Die Männer in der Höhle|The men in the cave'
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
const rows={
 "h01": [
  "hallway",
  "أستأذن وأحترم الخصوصية",
  "Um Erlaubnis bitten",
  "Asking permission",
  "أطرق الباب وأنتظر الإذن قبل الدخول.",
  "Ich klopfe an und warte auf Erlaubnis.",
  "I knock and wait for permission to enter."
 ],
 "h03": [
  "hallway",
  "أدخل بيتي وأخرج منه",
  "Kommen und Gehen",
  "Coming and going",
  "أسلّم عند دخولي وأذكر الله عند خروجي.",
  "Ich grüße beim Eintreten und denke beim Hinausgehen an Allah.",
  "I greet my family when I enter and remember Allah when I leave."
 ],
 "h06": [
  "kitchen",
  "آداب الطعام والشراب",
  "Essen und Trinken",
  "Eating and drinking",
  "أسمّي الله، وآكل بيميني، وأحمد الله بعد الطعام.",
  "Ich sage Bismillah, esse mit rechts und danke Allah danach.",
  "I say Bismillah, eat with my right hand and thank Allah afterwards."
 ],
 "h07": [
  "kitchen",
  "أعدّ وجبة لأسرتي",
  "Essen für meine Familie",
  "A family meal",
  "أغسل يديّ وأرتّب المكوّنات قبل تحضير الطعام.",
  "Ich wasche meine Hände und lege die Zutaten bereit.",
  "I wash my hands and get the ingredients ready."
 ],
 "h10": [
  "bedroom",
  "سنن الاستيقاظ",
  "Beim Aufwachen",
  "Waking up",
  "أحمد الله عندما أستيقظ من نومي.",
  "Wenn ich aufwache, danke ich Allah.",
  "I thank Allah when I wake up."
 ],
 "h11": [
  "bedroom",
  "سنن النوم",
  "Vor dem Schlafen",
  "Bedtime",
  "أقرأ أذكار النوم وأنام على جنبي الأيمن.",
  "Ich spreche meine Abendgebete und lege mich auf die rechte Seite.",
  "I say my bedtime prayers and lie on my right side."
 ],
 "h12": [
  "bedroom",
  "أرتّب سريري وأعتني بملابسي",
  "Bett und Kleidung",
  "My bed and clothes",
  "أرتّب الفراش وأضع كل قطعة في مكانها.",
  "Ich mache mein Bett und räume meine Kleidung weg.",
  "I make my bed and put my clothes away."
 ],
 "h14": [
  "bathroom",
  "آداب الحمّام",
  "Im Bad",
  "Bathroom manners",
  "أحفظ خصوصيتي وأتذكّر دعاء الدخول والخروج.",
  "Ich achte auf Privatsphäre und denke an die Bittgebete.",
  "I protect my privacy and remember the prayers for entering and leaving."
 ],
 "h15": [
  "bathroom",
  "أترك الحمّام نظيفاً",
  "Ein sauberes Bad",
  "A clean bathroom",
  "أترك المكان نظيفاً لمن يأتي بعدي.",
  "Ich hinterlasse das Bad sauber für andere.",
  "I leave the bathroom clean for the next person."
 ],
 "h16": [
  "bathroom",
  "أعتني بنظافتي",
  "Meine Körperpflege",
  "Personal hygiene",
  "أعتني بنظافة يديّ وأسناني كل يوم.",
  "Ich halte meine Hände und Zähne jeden Tag sauber.",
  "I keep my hands and teeth clean every day."
 ],
 "honorParents": [
  "family",
  "أبرّ والديّ",
  "Gut zu meinen Eltern",
  "Kindness to my parents",
  "أتحدّث مع والديّ بلطف وأساعدهما.",
  "Ich spreche freundlich mit meinen Eltern und helfe ihnen.",
  "I speak kindly to my parents and help them."
 ],
 "h19": [
  "family",
  "أختلف وأصلح خطئي",
  "Streit klären",
  "Making things right",
  "أهدأ وأستمع وأصلح ما أفسدت.",
  "Ich beruhige mich, höre zu und mache meinen Fehler gut.",
  "I calm down, listen and make things right."
 ],
 "guardSpeech": [
  "family",
  "أحفظ لساني",
  "Meine Worte",
  "Watching my words",
  "أفكّر قبل أن أتكلّم وأبتعد عن السخرية.",
  "Ich denke nach, bevor ich spreche, und spotte nicht.",
  "I think before speaking and avoid making fun of others."
 ],
 "h21": [
  "family",
  "أتحمّل مسؤوليتي",
  "Verantwortung übernehmen",
  "Taking responsibility",
  "أفي بوعدي وأتمّ ما اتفقت عليه.",
  "Ich halte mein Wort und erledige meine Aufgabe.",
  "I keep my word and finish my task."
 ],
 "h22": [
  "guests",
  "أزور المريض وأعتني به",
  "Krankenbesuch",
  "Visiting someone who is ill",
  "أدعو للمريض وأراعي حاجته إلى الراحة.",
  "Ich bete für Kranke und lasse sie ausruhen.",
  "I pray for the sick and let them rest."
 ],
 "h23": [
  "guests",
  "أستقبل ضيوفي وأصل رحمي",
  "Gäste und Verwandte",
  "Guests and relatives",
  "أرحّب بضيفي وأسأل عن أقاربي.",
  "Ich begrüße Gäste und erkundige mich nach meinen Verwandten.",
  "I welcome guests and check on my relatives."
 ],
 "l01": [
  "knowledge",
  "أكتشف نعم الله",
  "Allahs Gaben",
  "Allah’s gifts",
  "أشكر الله على نعمه وأحافظ عليها.",
  "Ich danke Allah für seine Gaben und gehe sorgsam damit um.",
  "I thank Allah for His gifts and take care of them."
 ],
 "l02": [
  "knowledge",
  "أعبد الله وحده",
  "Ich bete Allah allein an",
  "Worshipping Allah alone",
  "أصلّي لله وحده وأدعوه.",
  "Ich bete nur Allah an und bitte ihn im Gebet.",
  "I worship Allah alone and call on Him in prayer."
 ],
 "l03": [
  "knowledge",
  "أتوكّل على الله وآخذ بالأسباب",
  "Vertrauen und Handeln",
  "Trust and effort",
  "أبذل جهدي وأستعين بالله.",
  "Ich gebe mir Mühe und bitte Allah um Hilfe.",
  "I do my best and ask Allah for help."
 ],
 "l04": [
  "knowledge",
  "أسماء الله ومعانيها",
  "Allahs Namen",
  "Allah’s names",
  "أدعو الله بأسمائه الحسنى، فهو السميع البصير.",
  "Ich rufe Allah mit seinen schönen Namen an. Er hört und sieht alles.",
  "I call on Allah by His beautiful names. He hears and sees all."
 ],
 "shahada": [
  "faith",
  "الشهادتان",
  "Das Glaubensbekenntnis",
  "The testimony of faith",
  "أشهد أن لا إله إلا الله وأن محمداً رسول الله.",
  "Ich bezeuge, dass nur Allah der Anbetung würdig ist und Muhammad sein Gesandter ist.",
  "I bear witness that only Allah deserves worship and Muhammad is His messenger."
 ],
 "islamPillars": [
  "faith",
  "أركان الإسلام",
  "Säulen des Islam",
  "Pillars of Islam",
  "أركان الإسلام خمسة، أولها الشهادتان.",
  "Der Islam hat fünf Säulen. Die erste ist das Glaubensbekenntnis.",
  "Islam has five pillars. The first is the testimony of faith."
 ],
 "l05": [
  "faith",
  "أركان الإيمان",
  "Säulen des Glaubens",
  "Pillars of faith",
  "أؤمن بالله وملائكته وكتبه ورسله واليوم الآخر والقدر خيره وشرّه.",
  "Ich glaube an Allah, seine Engel, Bücher und Gesandten, den Jüngsten Tag und die Vorherbestimmung im Guten wie im Schlechten.",
  "I believe in Allah, His angels, books and messengers, the Last Day and divine decree, both good and bad."
 ],
 "l06": [
  "faith",
  "الإيمان بالملائكة",
  "Glaube an die Engel",
  "Belief in angels",
  "خلق الله الملائكة من نور، وهم يطيعونه.",
  "Allah erschuf die Engel aus Licht. Sie gehorchen ihm.",
  "Allah created angels from light. They obey Him."
 ],
 "l07": [
  "faith",
  "الإيمان بالكتب والرسل",
  "Bücher und Gesandte",
  "Books and messengers",
  "أؤمن بجميع كتب الله ورسله. أقرأ القرآن وأعمل به، ومن ذلك ردّ الأمانة إلى صاحبها.",
  "Ich glaube an alle Bücher und Gesandten Allahs. Ich folge dem Koran und gebe zurück, was mir anvertraut wurde.",
  "I believe in all of Allah’s books and messengers. I follow the Quran by returning what people entrust to me."
 ],
 "l08": [
  "faith",
  "الإيمان باليوم الآخر",
  "Der Jüngste Tag",
  "The Last Day",
  "يحيينا الله بعد الموت ويجمعنا ويحاسبنا بالعدل. أعمل الخير ولو كان صغيراً، وإذا أخطأت أتوب وأصلح ما أستطيع.",
  "Allah erweckt uns nach dem Tod, versammelt uns und beurteilt uns gerecht. Auch kleine gute Taten zählen. Fehler mache ich wieder gut.",
  "Allah raises us after death, gathers us and judges us fairly. Even small acts of kindness count. When I do wrong, I turn to Allah and make things right."
 ],
 "l09": [
  "faith",
  "الإيمان بالقدر خيره وشرّه",
  "Allahs Bestimmung",
  "Belief in Allah’s decree",
  "أؤمن بالقدر خيره وشرّه. أستعين بالله وأبذل جهدي. أشكر عند الفرح وأصبر عند الشدّة وأصلح خطئي.",
  "Ich glaube an Allahs Bestimmung im Guten wie im Schlechten. Ich bitte Allah um Hilfe, tue mein Bestes und mache Fehler wieder gut.",
  "I believe in Allah’s decree, both good and bad. I ask Allah for help, do my best and make things right when I make a mistake."
 ],
 "l11": [
  "quran",
  "القرآن كتاب الله",
  "Der Koran ist Allahs Buch",
  "The Quran is Allah’s Book",
  "القرآن كلام الله. أنزله على محمد ﷺ بالعربية لهداية الناس. أقرأه وأفهم معناه وأعمل به، فأقول للناس كلاماً طيباً وأتعاون معهم على الخير.",
  "Der Koran ist Allahs Wort. Allah offenbarte ihn Muhammad ﷺ auf Arabisch. Ich lese ihn und handle danach. Ich spreche freundlich und helfe anderen, Gutes zu tun.",
  "The Quran is Allah’s word. Allah revealed it in Arabic to Muhammad ﷺ to guide people. I read it and act on it by speaking kindly and helping others do good."
 ],
 "l21":["stories","صبر أيوب عليه السلام","Die Geduld von Ayyub","The patience of Ayyub","دعا أيوب ربّه فرفع عنه الضرّ. أصبر وأدعو الله وأطلب المساعدة.","Allah nahm Ayyubs Leid, als er zu Ihm betete. Ich bleibe geduldig, bete und bitte um Hilfe.","Allah relieved Ayyub’s suffering when he prayed to Him. I practise patience, pray and ask for help."],
 "l20":["stories","أصحاب الغار","Die Männer in der Höhle","The men in the cave","دعا الرجال الثلاثة الله بصالح أعمالهم ففرّج عنهم. أبرّ والديّ وأترك الحرام وأؤدّي الأمانة.","Drei Männer baten Allah um Hilfe und erwähnten ihre guten Taten. Allah befreite sie. Ich sorge für meine Eltern, meide Verbotenes und bin ehrlich.","Three men asked Allah for help through their sincere deeds. He freed them. I care for my parents, avoid wrongdoing and return what is entrusted to me."],
 "l19":["stories","سقاية الكلب العطشان","Wasser für den durstigen Hund","Water for a thirsty dog","تذكّر الرجل عطشه، فسقى الكلب بخُفّه، فغفر الله له. أرحم الحيوان وأطلب مساعدة الكبار.","Der Mann erinnerte sich an seinen Durst und gab dem Hund Wasser aus seinem Schuh. Allah vergab ihm. Ich helfe Tieren mit Erwachsenen.","The man remembered his thirst and gave the dog water from his shoe. Allah forgave him. I ask a grown-up to help animals safely."],
 "l18":["stories","أصحاب البستان","Die Gartenbesitzer","The Owners of the Garden","أراد أصحاب البستان حرمان المسكين، فحُرموا الثمر. اعترفوا بظلمهم ورجوا من الله خيراً. أشكر الله وأشارك غيري.","Die Besitzer wollten nichts abgeben und verloren ihre Ernte. Sie gaben ihr Unrecht zu und hofften auf Allah. Ich danke Allah und teile.","The owners meant to exclude people in need and lost their harvest. They admitted their wrong and turned to Allah in hope. I thank Allah and share."],
 "l17":["stories","الهدهد والخبر العظيم","Der Wiedehopf und die große Nachricht","The hoopoe and the great news","جاء الهدهد بنبأ من سبأ. تحقّق سليمان عليه السلام من الخبر، وأسلمت الملكة مع سليمان لله رب العالمين.","Der Wiedehopf brachte Nachricht aus Saba. Sulaiman prüfte sie. Die Königin ergab sich mit Sulaiman Allah.","The hoopoe brought news from Sheba. Sulayman checked it. The queen submitted to Allah along with Sulayman."],
 "l16":["inquiry", "أتحقّق قبل أن أنقل", "Erst prüfen, dann erzählen", "Check before sharing", "أتثبّت من الخبر ومصدره وتاريخه، وأحفظ الخصوصية وأصحّح الخطأ.", "Ich prüfe Quelle, Datum und Inhalt, schütze die Privatsphäre und berichtige Fehler.", "I check the source, date and facts, respect privacy and correct mistakes."],
 "l15":["inquiry","لماذا أفعل هذا؟","Warum tue ich das?","Why am I doing this?","أراجع نيّتي وأعمل لله، ولا أحكم على ما في قلوب الآخرين.","Ich prüfe meine Absicht, tue Gutes für Allah und urteile nicht über fremde Herzen.","I check my intention, do good for Allah and avoid judging others’ hearts."],
 "l13":["inquiry","هل هذا يجلب الحظ؟","Bringt das Glück?","Does this bring luck?","أسأل عن الدليل. آخذ بالأسباب وأتوكّل على الله، ولا أتشاءم من شيء.","Ich prüfe die Gründe, tue meinen Teil und vertraue auf Allah. Ich fürchte keine Vorzeichen.","I check the evidence, do my part and trust Allah. I do not fear omens."],
 "l12":["quran","أتدبّر معنى آية","Über einen Vers nachdenken","Reflect on a verse","أقرأ الآية وأفهم معناها وأختار عملاً طيباً في يومي.","Ich lese den Vers, verstehe ihn und tue im Alltag Gutes.","I read the verse, learn its meaning and put it into practice."],
 "recitationSigns": ["quran","ألاحظ علامات التلاوة","Ich entdecke Rezitationszeichen","I notice recitation signs",
 "ألاحظ شكل العلامة ومكانها. في قلى الوقف أولى وفي صلى الوصل أولى. أتدرّب مع معلّمي.",
 "Ich achte auf Form und Ort. Bei Qilā halte ich besser an, bei Ṣilā lese ich besser weiter.",
 "I check the shape and position. At Qilā a stop is preferred. At Ṣilā continuing is preferred."],
 "tajwid": ["quran","أكتشف التجويد","Ich entdecke Tadschwīd","Discover tajwid",
 "أعرف موضع الحرف، وألاحظ ما يليه. أستمع وأقرأ على معلّمي.",
 "Ich achte auf den Lautort und den nächsten Buchstaben. Ich höre zu und lese meiner Lehrkraft vor.",
 "I check the articulation point and the next letter. I listen and read to my teacher."],
 "mushafGuide": ["quran","أكتشف مصحفي","Ich entdecke meinen Koran","Explore my Quran",
 "أبحث عن السورة في الفهرس. أجد رقم الآية في نهايتها وأضع فاصلاً لأعود إليها.",
 "Ich finde die Sure im Verzeichnis. Die Nummer steht am Versende. Mit einem Lesezeichen finde ich die Stelle wieder.",
 "I find the surah in the index. The verse number is at the end. I can bookmark a verse to return to it."],
 "s03": [
  "classroom",
  "أستمع ولا أقاطع",
  "Zuhören",
  "Listening",
  "أنتظر حتى ينتهي زميلي من الكلام.",
  "Ich lasse andere ausreden.",
  "I let others finish before I speak."
 ],
 "q13": [
  "giving",
  "أساعد بلطف",
  "Freundlich helfen",
  "Helping kindly",
  "أعرض المساعدة دون أن أحرج أحداً.",
  "Ich biete Hilfe an, ohne jemanden bloßzustellen.",
  "I offer help without embarrassing anyone."
 ],
 "p08": [
  "cooperation",
  "أحافظ على سلامة غيري",
  "Sicher spielen",
  "Playing safely",
  "أنظر حولي قبل أن أتحرّك لأحمي من يلعب معي.",
  "Ich schaue mich um und nehme Rücksicht auf andere.",
  "I look around before moving to keep others safe."
 ],
 "n02": [
  "world",
  "أراعي جاري",
  "Gute Nachbarschaft",
  "Being a good neighbour",
  "أخفض صوتي وأترك الممرّ خالياً.",
  "Ich bin leise und halte den Weg frei.",
  "I keep my voice down and the walkway clear."
 ],
 "g01": [
  "orchard",
  "رحلة النبتة",
  "Vom Samen zur Pflanze",
  "A plant’s journey",
  "تحتاج النبتة إلى الماء والضوء لتنمو.",
  "Eine Pflanze braucht Wasser und Licht zum Wachsen.",
  "A plant needs water and light to grow."
 ],
 "g04": [
  "orchard",
  "الله خالق كل شيء",
  "Allah erschafft alles",
  "Allah created everything",
  "أتأمّل ما حولي وأتذكّر أن الله خالق كل شيء.",
  "Ich schaue mich um und denke daran, dass Allah alles erschaffen hat.",
  "I look around and remember that Allah created everything."
 ],
 "plant": [
  "garden",
  "من بذرة إلى زهرة",
  "Vom Samen zur Blüte",
  "From seed to flower",
  "تنبت البذرة وتكبر النبتة ثم تزهر.",
  "Der Samen keimt, die Pflanze wächst und blüht.",
  "The seed sprouts, grows and flowers."
 ],
 "watering": [
  "garden",
  "أسقي النبتة",
  "Die Pflanze gießen",
  "Watering a plant",
  "أسقي النبتة بقدر حاجتها.",
  "Ich gebe der Pflanze so viel Wasser, wie sie braucht.",
  "I give the plant the water it needs."
 ],
 "sun": [
  "garden",
  "ضوء الشمس",
  "Sonnenlicht",
  "Sunlight",
  "أترك الضوء يصل إلى أوراق النبتة.",
  "Ich lasse Licht auf die Blätter fallen.",
  "I let light reach the leaves."
 ],
 "soil": [
  "garden",
  "أزرع البذرة",
  "Einen Samen säen",
  "Planting a seed",
  "أضع البذرة في التربة.",
  "Ich lege den Samen in die Erde.",
  "I put the seed in the soil."
 ],
 "needs": [
  "garden",
  "حاجات النبتة",
  "Was Pflanzen brauchen",
  "What plants need",
  "أختار للنبتة تربة وماءً وضوءاً.",
  "Ich wähle Erde, Wasser und Licht für die Pflanze.",
  "I choose soil, water and light for the plant."
 ],
 "bird": [
  "garden",
  "أسقي العصفور",
  "Wasser für den Vogel",
  "Water for the bird",
  "أرفق بالعصفور وأضع له ماءً.",
  "Ich bin gut zum Vogel und gebe ihm Wasser.",
  "I care for the bird by giving it water."
 ],
 "sky": [
  "garden",
  "الليل والنهار",
  "Tag und Nacht",
  "Day and night",
  "ألاحظ تغيّر السماء بين النهار والليل.",
  "Ich beobachte den Himmel bei Tag und bei Nacht.",
  "I notice how the sky changes from day to night."
 ],
 "m01": [
  "mosque",
  "آداب المسجد",
  "Verhalten in der Moschee",
  "Mosque manners",
  "أدخل بهدوء ولا أزعج المصلّين.",
  "Ich betrete die Moschee leise und störe niemanden.",
  "I enter quietly and let others pray in peace."
 ],
 "m04": [
  "wudu",
  "كيف أتوضأ؟",
  "Wie mache ich Wudu?",
  "How do I make wudu?",
  "أتوضّأ بالترتيب وأحافظ على الماء.",
  "Ich halte die Reihenfolge ein und spare Wasser.",
  "I follow the steps in order and save water."
 ],
 "m05": [
  "wudu",
  "أراجع وضوئي",
  "Wudu überprüfen",
  "Checking my wudu",
  "أراجع خطوات وضوئي لأعرف ما نسيت.",
  "Ich prüfe, ob ich einen Schritt vergessen habe.",
  "I check my steps to see if I missed one."
 ],
 "m06": [
  "wudu",
  "متى أحتاج إلى وضوء؟",
  "Wann brauche ich Wudu?",
  "When do I need wudu?",
  "أتأكّد قبل الصلاة أنني على وضوء.",
  "Vor dem Gebet prüfe ich, ob ich Wudu habe.",
  "Before prayer I check whether I have wudu."
 ],
 "m08": [
  "wudu",
  "أتيمّم",
  "Tayammum",
  "Tayammum",
  "إذا لم أجد الماء أتيمّم بصعيد طيّب.",
  "Wenn ich kein Wasser finde, mache ich Tayammum mit reiner Erde.",
  "If I cannot find water, I use clean earth for tayammum."
 ],
 "m31": [
  "wudu",
  "سنن الوضوء",
  "Sunna beim Wudu",
  "Sunnahs of wudu",
  "أبدأ باليمين عند غسل اليدين والقدمين.",
  "Bei Händen und Füßen beginne ich rechts.",
  "I start on the right when washing my hands and feet."
 ],
 "m32": [
  "wudu",
  "مبطلات الوضوء",
  "Was Wudu ungültig macht",
  "What breaks wudu",
  "أجدّد وضوئي بعد قضاء الحاجة.",
  "Nach dem Toilettengang mache ich erneut Wudu.",
  "I renew my wudu after using the toilet."
 ],
 "m09": [
  "mosque",
  "أستعد للصلاة",
  "Das Gebet vorbereiten",
  "Preparing for prayer",
  "أختار مكاناً طاهراً وأستقبل القبلة.",
  "Ich wähle einen sauberen Ort und richte mich zur Qibla aus.",
  "I choose a clean place and face the qibla."
 ],
 "m10": [
  "mosque",
  "أتعرّف إلى القبلة",
  "Die Gebetsrichtung",
  "Finding the qibla",
  "أتوجّه في صلاتي نحو الكعبة.",
  "Beim Beten wende ich mich zur Kaaba.",
  "I face the Kaaba when I pray."
 ],
 "m11": [
  "mosque",
  "أبدأ صلاتي",
  "Mein Gebetsbeginn",
  "Starting my prayer",
  "أبدأ صلاتي بتكبيرة الإحرام.",
  "Ich beginne das Gebet mit dem ersten Takbir.",
  "I begin my prayer with the opening takbir."
 ],
 "m23": [
  "mosque",
  "أركع وأعتدل",
  "Verbeugen und Aufrichten",
  "Bowing and rising",
  "أطمئنّ في الركوع وأعتدل بعده.",
  "Ich verbeuge mich in Ruhe und richte mich wieder auf.",
  "I bow calmly and stand up straight again."
 ],
 "m24": [
  "mosque",
  "أسجد وأجلس",
  "Niederwerfen und Sitzen",
  "Prostrating and sitting",
  "أجلس مطمئناً بين السجدتين.",
  "Ich sitze ruhig zwischen den beiden Niederwerfungen.",
  "I sit calmly between the two prostrations."
 ],
 "m30": [
  "mosque",
  "التشهّد الأول",
  "Der erste Taschahhud",
  "First tashahhud",
  "أجلس للتشهّد الأول بعد ركعتين في الصلاة الثلاثية والرباعية.",
  "Bei drei oder vier Gebetseinheiten sitze ich nach der zweiten zum ersten Taschahhud.",
  "In a three or four unit prayer I sit for the first tashahhud after two units."
 ],
 "m27": [
  "mosque",
  "التشهّد الأخير والتسليم",
  "Letzter Taschahhud und Taslim",
  "Final tashahhud and taslim",
  "أختم صلاتي بالتسليم بعد التشهّد الأخير.",
  "Nach dem letzten Taschahhud beende ich das Gebet mit dem Taslim.",
  "After the final tashahhud I end my prayer with taslim."
 ],
 "m28": [
  "mosque",
  "أصلّي ركعتين بنفسي",
  "Zwei Gebetseinheiten",
  "Praying two units",
  "أرتّب خطوات الركعتين من التكبير إلى التسليم.",
  "Ich übe zwei Gebetseinheiten vom Takbir bis zum Taslim.",
  "I practise two units from takbir to taslim."
 ],
 "m12": [
  "mosque",
  "الصلوات وعدد ركعاتها",
  "Gebete und Einheiten",
  "Prayers and units",
  "الفجر ركعتان والمغرب ثلاث، والظهر والعصر والعشاء أربع لكلّ منها.",
  "Fadschr hat zwei, Maghrib drei und die anderen Pflichtgebete je vier Einheiten.",
  "Fajr has two units, Maghrib three and the other daily obligatory prayers four each."
 ],
 "m13": [
  "mosque",
  "أوقات الصلاة",
  "Gebetszeiten",
  "Prayer times",
  "لكلّ صلاة وقت، وأحرص على أدائها فيه.",
  "Jedes Gebet hat seine Zeit. Ich bete rechtzeitig.",
  "Each prayer has its time. I try to pray on time."
 ],
 "m14": [
  "mosque",
  "أصلّي مع الجماعة",
  "Gemeinsam beten",
  "Praying together",
  "أتبع الإمام ولا أسبقه.",
  "Ich folge dem Imam und gehe ihm nicht voraus.",
  "I follow the imam without moving ahead of him."
 ],
 "m15": [
  "mosque",
  "أذكار بعد الصلاة",
  "Dhikr nach dem Gebet",
  "After prayer",
  "أستغفر الله وأذكره بعد الصلاة.",
  "Nach dem Gebet bitte ich Allah um Vergebung und gedenke seiner.",
  "After prayer I ask Allah for forgiveness and remember Him."
 ],
 "m33": [
  "mosque",
  "أركان الصلاة",
  "Säulen des Gebets",
  "Pillars of prayer",
  "الركوع والسجود من أركان الصلاة.",
  "Verbeugung und Niederwerfung gehören zu den Säulen des Gebets.",
  "Bowing and prostrating are pillars of prayer."
 ],
 "m34": [
  "mosque",
  "مبطلات الصلاة",
  "Was das Gebet ungültig macht",
  "What invalidates prayer",
  "أتجنّب الكلام مع الآخرين والأكل والشرب في الصلاة.",
  "Beim Gebet rede ich nicht mit anderen, esse und trinke nicht.",
  "I avoid chatting, eating and drinking during prayer."
 ],
 "m35": [
  "mosque",
  "سجود السهو",
  "Niederwerfung bei Vergesslichkeit",
  "Prostration of forgetfulness",
  "لسجود السهو سجدتان.",
  "Zum Sudschud as-Sahw gehören zwei Niederwerfungen.",
  "Sujud as-sahw consists of two prostrations."
 ],
 "m36": [
  "mosque",
  "السنن الرواتب",
  "Regelmäßige Sunna-Gebete",
  "Regular sunnah prayers",
  "من السنن الرواتب ركعتان قبل فرض الفجر.",
  "Zwei Einheiten vor dem Fadschr-Pflichtgebet gehören zur Sunna.",
  "Two units before the obligatory Fajr prayer are a regular sunnah."
 ],
 "m37": [
  "seasons",
  "لماذا نصوم؟",
  "Warum fasten wir?",
  "Why do we fast?",
  "نصوم لله ونتعلّم التقوى.",
  "Wir fasten für Allah und lernen, auf ihn zu achten.",
  "We fast for Allah and learn to be mindful of Him."
 ],
 "m38": [
  "seasons",
  "من السحور إلى الإفطار",
  "Vom Suhur zum Iftar",
  "From suhoor to iftar",
  "يبدأ الصيام عند الفجر وينتهي بغروب الشمس.",
  "Das Fasten dauert von der Morgendämmerung bis zum Sonnenuntergang.",
  "The fast lasts from dawn until sunset."
 ],
 "m39": [
  "seasons",
  "ما الذي يفسد صيامي؟",
  "Was bricht das Fasten?",
  "What breaks a fast?",
  "إذا أكلت ناسياً أتوقّف عندما أتذكّر وأكمل صومي.",
  "Esse ich aus Vergesslichkeit, höre ich auf, sobald ich es merke, und faste weiter.",
  "If I eat by mistake, I stop when I remember and continue fasting."
 ],
 "m40": [
  "seasons",
  "متى يُسمح بالفطر؟",
  "Wann darf man das Fasten aussetzen?",
  "When is it permissible not to fast?",
  "من رحمة الله أن رخّص للمريض والمسافر بالفطر.",
  "Allah erlaubt Kranken und Reisenden, das Fasten auszusetzen.",
  "Allah allows sick people and travellers to postpone fasting."
 ],
 "m41": [
  "seasons",
  "يوم في رمضان",
  "Ein Tag im Ramadan",
  "A day in Ramadan",
  "أجمع بين الصيام والصلاة وفعل الخير.",
  "Ich verbinde Fasten, Gebet und gute Taten.",
  "I combine fasting, prayer and good deeds."
 ],
 "m42": [
  "seasons",
  "أساعد في تجهيز زكاة الفطر",
  "Zakat al-Fitr vorbereiten",
  "Preparing zakat al-fitr",
  "أساعد أسرتي في إخراج زكاة الفطر قبل صلاة العيد.",
  "Ich helfe bei der Zakat al-Fitr vor dem Festgebet.",
  "I help my family give zakat al-fitr before the Eid prayer."
 ],
 "m43": [
  "seasons",
  "صباح عيد الفطر",
  "Am Morgen des Fastenbrechens",
  "Eid al-Fitr morning",
  "آكل التمر قبل الخروج لصلاة عيد الفطر.",
  "Vor dem Gebet zum Fastenbrechen esse ich Datteln.",
  "I eat dates before leaving for the Eid al-Fitr prayer."
 ],
 "m44": [
  "seasons",
  "أستعد لرحلة الحج",
  "Die Hadsch vorbereiten",
  "Preparing for Hajj",
  "أستعدّ للإحرام عند الميقات.",
  "Am Miqat bereite ich mich auf den Ihram vor.",
  "I prepare to enter ihram at the miqat."
 ],
 "m45": [
  "seasons",
  "أتتبّع رحلة الحاج",
  "Der Weg der Pilger",
  "The pilgrim’s journey",
  "أطوف حول الكعبة وأسعى بين الصفا والمروة.",
  "Ich umrunde die Kaaba und gehe zwischen Safa und Marwa.",
  "I circle the Kaaba and walk between Safa and Marwa."
 ],
 "m46": [
  "seasons",
  "أرتّب محطّات الحج",
  "Hadsch-Stationen ordnen",
  "Hajj in order",
  "يتوجّه الحجّاج من عرفات إلى مزدلفة بعد الغروب.",
  "Nach Sonnenuntergang ziehen die Pilger von Arafat nach Muzdalifa.",
  "After sunset pilgrims travel from Arafat to Muzdalifah."
 ],
 "m47": [
  "seasons",
  "صباح عيد الأضحى",
  "Am Morgen des Opferfestes",
  "Eid al-Adha morning",
  "تكون الأضحية بعد صلاة العيد.",
  "Die Opfergabe folgt auf das Festgebet.",
  "The sacrifice takes place after the Eid prayer."
 ],
 "m48": [
  "seasons",
  "الأضحية والمشاركة",
  "Teilen am Opferfest",
  "Sharing on Eid",
  "نشارك من لحم الأضحية مع المحتاجين.",
  "Wir teilen Fleisch mit Menschen in Not.",
  "We share meat with people in need."
 ]
};
const groups={home:['hallway','kitchen','bedroom','bathroom','family','guests'],mosque:['mosque','wudu','seasons'],library:areas,school:['classroom'],play:['cooperation'],market:['giving'],garden:['garden','orchard'],world:['world']};
const namesByGroup={home:'البيت|Zuhause|Home',mosque:'المسجد|Moschee|Mosque',library:'المكتبة|Bibliothek|Library',school:'المدرسة|Schule|School',market:'السوق|Markt|Market',garden:'الحديقة|Garten|Garden',play:'الملعب|Spielplatz|Playground',world:'الحيّ|Viertel|Neighbourhood'};
const images={"h03": "h03/house", "h19": "h19/road", "h21": "h21/home", "h22": "h22/visits", "h23": "h23/salon", "guardSpeech": "speech/friends", "h10": "h11/wake-window", "m01": "m01/hall", "m08": "m08/courtyard", "m15": "m15/count", "m31": "m31/miswak", "m34": "m34/speech", "m36": "m36/study", "sky": "sky/day", "bird": "bird/garden-filled", "q13": "q13/bag-teal", "g04": "g04/nature-wide-v3", "g01": "g01/growth-v2", "m37": "ramadan/welcome", "m38": "ramadan/suhoor", "m39": "ramadan/fasting-forget", "m40": "ramadan/fasting-excuse-travel", "m41": "ramadan/daily-sharing", "m42": "ramadan/zakat-kitchen", "m43": "ramadan/eid-morning-greeting", "m44": "ramadan/hajj-map", "m45": "ramadan/hajj-journey-plain", "m46": "ramadan/hajj-order-intro", "m47": "ramadan/adha-morning-prayer", "m48": "ramadan/share-table",l01:'l01/care',l02:'l02/page',l03:'l03/page',l04:'l04/quiet-dua',l05:'l05/faith-book',l06:'l06/page',l07:'l07/desk',l08:'l08/time',l09:'l09/sky',l11:'l11/cover',mushafGuide:'mushaf/cover',tajwid:'tajwid/cover',recitationSigns:'signs/cover',l12:'l12/cover',l13:'l13/cover',l15:'l15/cover',l16:'l16/cover',l17:'l17/cover',l18:'l18/cover',l19:'l19/cover',l20:'l20/cover',l21:'l21/cover',shahada:'shahada/page',islamPillars:'pillars/page',m04:'m04/station-wide-v1',m06:'m06/fountain-off',m10:'m10/hall-no-rug-v2',m14:'m14/standing',m33:'m33/intro',m35:'m35/hall',s03:'s03/presentation-v2',p08:'p08/course',plant:'plant/flower'};
function data(id,lang){
 if(id==='m29')id='m30';
 if(!Object.hasOwn(rows,id))return;
 const [area,...words]=rows[id],i=['ar','de','en'].indexOf(lang);
 const group=Object.keys(groups).find(g=>groups[g].includes(area));
 return {id,area,group,title:words[i],summary:words[i+3],art:images[id]?'assets/'+images[id]+'.webp':HUDHUDWorld.art(area),
 lesson:pick('تعلّمتُ|Das habe ich gelernt|What I learned',lang),again:pick('ألعب مرة أخرى|Noch einmal spielen|Play again',lang)};
}
function replay(page,challenge=false){HUDHUDWorld.replayPage(page.id,page.area,challenge)}
function update(scene,lang){
 const t=x=>pick(x,lang),name=t('كتابي الصغير|Mein kleines Buch|My little book');
 opener.textContent=name;
 opener.onclick=()=>{
  document.getElementById('world-settings').close();
  dialog.dir=lang==='ar'?'rtl':'ltr';dialog.lang=lang;
  progress.stats('library');
  const pages=Object.keys(rows).filter(id=>progress.isCompleted(id)).map(id=>data(id,lang));
  const head=make('header'),title=make('h2',name),close=make('button',t('إغلاق|Schließen|Close'));
  title.id='lib-title';close.onclick=()=>dialog.close();head.append(title,close);
  function index(){
   dialog.replaceChildren(head);
   if(!pages.length)dialog.append(make('p',t((window.HUDHUDPlayer.address("أكمل مرحلة لتظهر صفحتها هنا.","أكملي مرحلة لتظهر صفحتها هنا.")+"|Schließe eine Aufgabe ab, um hier deine erste Seite zu sehen.|Finish a stage to see your first page here."))));
   for(const g in groups){
    const chapter=pages.filter(p=>p.group===g);if(!chapter.length)continue;
    const section=make('section'),banner=make('h3',t(namesByGroup[g])+' · '+chapter.length.toLocaleString(lang==='ar'?'ar-EG':lang));
    banner.style.backgroundImage='linear-gradient(transparent,#241809db),url("'+HUDHUDWorld.art(g)+'")';
    section.append(banner);
    for(const page of chapter){
     const row=make('button',page.title,'unlocked');row.dataset.id=page.id;
     row.append(make('span',lang==='ar'?'‹':'›'));
     row.onclick=()=>{
      const img=make('img'),back=make('button',t('فهرس الكتاب|Inhalt|Contents'),'lib-back'),go=make('button',page.again,'lib-play');
      img.alt=page.title;img.src=page.art;
      back.onclick=()=>{index();dialog.querySelector('[data-id="'+page.id+'"]').focus()};
      go.onclick=()=>{dialog.close();replay(page)};
      dialog.replaceChildren(head,make('h3',page.title),img,make('strong',page.lesson),make('p',page.summary),go,back);
      if(['g04','g01','h06','m04','p08','q13','s03','l05'].includes(page.id)){
       const extra=make('button',t('أجرّب التحدّي|Herausforderung starten|Try the challenge'),'lib-back');
       extra.onclick=()=>{dialog.close();replay(page,true)};back.before(extra);
      }
      dialog.scrollTop=0;close.focus({preventScroll:true});
     };section.append(row);
    }
    dialog.append(section);
   }
  }
  index();dialog.showModal();dialog.scrollTop=0;
 };
}
window.HUDHUDBook={data,replay,ids:Object.keys(rows)};
window.HUDHUDLibrary={translate,update};
})();
