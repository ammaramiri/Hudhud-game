'use strict';
(()=>{
const $=id=>document.getElementById(id),KEY='hudhud-mobile-world-v1';
const navigationSaveVersion=5;
const maps={
 world:{art:'assets/world/neighborhood-v3.webp',nodes:{home:[262,671],south:[595,813],play:[1080,738],garden:[1340,507],school:[1016,291],mosque:[602,278],library:[272,437],tree:[453,473],plaza:[762,489]},edges:[['home','south'],['south','play'],['play','garden'],['garden','school'],['school','mosque'],['mosque','library'],['library','tree'],['tree','plaza'],['plaza','garden'],['south','plaza']],spawn:'home',goal:'garden'},
 garden:{art:'assets/world/garden-hub-v2.webp',nodes:{gate:[770,850],lower:[770,680],bottom:[770,515],left:[660,445],upper:[770,370],right:[885,445],orchardTurn:[590,340],orchard:[480,265],waterTurn:[1040,375],water:[1285,365],lookoutTurn:[450,640],lookout:[280,535],sharedTurn:[1080,670],shared:[1240,650]},edges:[['gate','lower'],['lower','bottom'],['bottom','left'],['left','upper'],['upper','right'],['right','bottom'],['left','orchardTurn'],['orchardTurn','orchard'],['right','waterTurn'],['waterTurn','water'],['lower','lookoutTurn'],['lookoutTurn','lookout'],['lower','sharedTurn'],['sharedTurn','shared']],spawn:'gate',goal:'orchard'}
};
maps.orchard={art:'assets/world/orchard-g1-v1.webp',nodes:{gate:[770,935],entry:[770,780],center:[770,690],west:[500,650],g04:[365,660],northwest:[590,430],g01:[400,315],northeast:[910,425],g02:[1100,340],east:[1030,650],g03:[1200,730]},edges:[['gate','entry'],['entry','center'],['center','west'],['west','g04'],['west','northwest'],['northwest','g01'],['northwest','northeast'],['northeast','g02'],['northeast','east'],['east','center'],['east','g03']],spawn:'gate',goal:'g04'};

maps.mosque={art:'assets/world/mosque-hub-v3.webp'+window.HHAssetQuery,nodes:{gate:[770,945],entry:[770,810],door:[770,650],center:[770,510],m1:[620,795],m3:[780,360],left:[480,365],wuduDoor:[350,405],m2:[255,530],right:[1050,440],learnDoor:[1120,520],m4:[1290,560],upperRight:[1070,280],m5:[1260,245]},edges:[['gate','entry'],['entry','door'],['entry','m1'],['door','center'],['center','m3'],['m3','left'],['left','wuduDoor'],['wuduDoor','m2'],['center','right'],['right','learnDoor'],['learnDoor','m4'],['right','upperRight'],['upperRight','m5']],spawn:'gate',goal:'m2'};
maps.seasons={art:'assets/world/mosque-seasons.webp'+window.HHAssetQuery,spawn:'gate',goal:'ramadan'};
maps.wudu={art:'assets/world/wudu-m2-v1.webp'+window.HHAssetQuery,spawn:'gate',goal:'m04'};
maps.home={art:'assets/world/home-hub-v1.webp',spawn:'gate',goal:'h2'};
maps.bedroom={art:'assets/interiors/bedroom.webp',spawn:'gate',goal:'h11'};
maps.bathroom={art:'assets/world/bathroom-h4-perspective.webp'+window.HHAssetQuery,spawn:'gate',goal:'h14'};
maps.family={art:'assets/parents/room.webp'+window.HHAssetQuery,spawn:'gate',goal:'honorParents'};
maps.guests={art:'assets/interiors/guests.webp'+window.HHAssetQuery,spawn:'entry',goal:'h22'};
maps.hallway={art:'assets/h01/hall.webp'+window.HHAssetQuery,spawn:'gate',goal:'h01'};
maps.kitchen={art:'assets/world/kitchen-h2-v1.webp',spawn:'gate',goal:'h06'};
const wings=window.HUDHUDProgress.wings;
const wingIds=Object.keys(wings);
const portals=wingIds.map((_,i)=>'l'+(i+1));
const inLibrary=area=>area==='library'||wingIds.includes(area);
for(const area of ['library',...wingIds]){
 maps[area]={art:'assets/library/'+(area==='library'?'hub':area)+'.webp'+window.HHAssetQuery,spawn:'gate',goal:({library:'l2',knowledge:'l01',faith:'l05',quran:'l11'})[area]||wings[area][0]};
}
maps.market={art:'assets/world/market-q-v1.webp',spawn:'gate',goal:'q4'};
maps.giving={art:'assets/interiors/giving.webp',spawn:'gate',goal:'q13'};
maps.school={art:'assets/world/school-s-v1.webp',spawn:'gate',goal:'s1'};
maps.classroom={art:'assets/world/classroom-s1-v1.webp',spawn:'gate',goal:'s03'};
maps.play={art:'assets/world/playground-p-v1.webp',spawn:'gate',goal:'p2'};
maps.cooperation={art:'assets/world/cooperation-p2-v1.webp',spawn:'gate',goal:'p08'};
const homeKeys={guests:['h22','h23'],play:['p1','p2'],cooperation:['p05','p06','p07','p08'],school:['s1','s2','s3','s4','s5','truthfulWitness','stopBullying'],classroom:['s01','s02','s03','s04'],market:['q1','q2','q3','q4','wealthZakat','honestTrade'],giving:['q11','q12','q13'],home:['h1','h2','h3','h4','h5','h6'],family:['gamesCorner','honorParents','guardSpeech','h19','h21'],bathroom:['h14','h15','h16'],bedroom:['h10','h11','h12'],hallway:['h01','h03'],kitchen:['h06','h07'],library:portals,...wings};
const bedroomStages=window.HUDHUDH11?.playable || [];
const availableHomeTargets=['gamesCorner','h23','h6','h22','h21','guardSpeech','h19','h5','honorParents','h1','h01','h03','h2','h3','h4','h14','h15','h16','h06','h07',...portals,'islamPillars','shahada','l01','l02','l03','l04','l05','l06','l07','l08','l09','l11','mushafGuide','tajwid','recitationSigns','l12','l13','l15','l16','l17','l18','l19','l20','l21','q4','q13','s1','s03','p2','p08',...bedroomStages];
const homeNames={
 ar:{home:'البيت',kitchen:'المطبخ والمائدة',h1:'المدخل وممر الغرف',hallway:'المدخل وممر الغرف',h01:'أستأذن وأحترم الخصوصية',h03:'أدخل بيتي وأخرج منه',h2:'المطبخ والمائدة',h3:'غرفة النوم والملابس',h4:'الحمّام',bathroom:'الحمّام',h14:'آداب دخول الحمّام والخروج منه',h15:'أترك الحمّام نظيفاً',h16:'أعتني بنظافتي',h5:'غرفة الأسرة',h6:'غرفة الضيوف',h06:'آداب الطعام والشراب',h07:'أُعِدّ وجبةً لأسرتي',gate:'رجوع'},
 de:{home:'Zuhause',kitchen:'Küche und Esstisch',h1:'Eingang und Flur',hallway:'Eingang und Flur',h01:'Ich frage um Erlaubnis',h03:'Kommen und Gehen',h2:'Küche und Esstisch',h3:'Schlafzimmer und Kleidung',h4:'Badezimmer',bathroom:'Badezimmer',h14:'Benehmen im Bad',h15:'Ich hinterlasse das Bad sauber',h16:'Ich pflege mich',h5:'Familienzimmer',h6:'Gästezimmer',h06:'Essen und Trinken',h07:'Ich mache Essen für meine Familie',gate:'Zurück'},
 en:{home:'Home',kitchen:'Kitchen and dining',h1:'Entrance and hallway',hallway:'Entrance and hallway',h01:'I ask and respect privacy',h03:'Coming and going',h2:'Kitchen and dining',h3:'Bedroom and clothes',h4:'Bathroom',bathroom:'Bathroom',h14:'Bathroom manners',h15:'I leave the bathroom clean',h16:'I take care of my hygiene',h5:'Family room',h6:'Guest room',h06:'Eating and drinking manners',h07:'I prepare a family meal',gate:'Back'}
};
Object.assign(homeNames.ar,{bedroom:'غرفة النوم والملابس',h10:'سنن الاستيقاظ',h11:'سنن النوم',h12:'أرتّب سريري وأعتني بملابسي'});
Object.assign(homeNames.de,{bedroom:'Schlafzimmer und Kleidung',h10:'Sunna beim Aufwachen',h11:'Sunna vor dem Schlafen',h12:'Mein Bett und meine Kleidung'});
Object.assign(homeNames.en,{bedroom:'Bedroom and clothes',h10:'Sunnahs upon waking',h11:'Sunnahs before sleep',h12:'My bed and my clothes'});
Object.assign(homeNames.ar,{knowledge:'جناح معرفة الله',l01:'نعم الله',l02:'العبادة لله',l03:'الدعاء والأخذ بالأسباب',l04:'أسماء الله ومعانيها',"library": "المكتبة", "faith": "جناح الإيمان", "l1": "معرفة الله", "l2": "الإيمان", "l3": "القرآن", "l4": "التمييز والفهم", "l5": "القصص والقيم", "l05": "أركان الإيمان", "l06": "الإيمان بالملائكة", "l07": "الكتب والرسل", "l08": "اليوم الآخر", "l09": "القدر"});
Object.assign(homeNames.de,{knowledge:'Allah kennenlernen',l01:'Allahs Gaben',l02:'Allah anbeten',l03:'Bittgebet und eigenes Handeln',l04:'Allahs Namen und ihre Bedeutungen',"library": "Bibliothek", "faith": "Glaubensbereich", "l1": "Allah kennenlernen", "l2": "Glaube", "l3": "Koran", "l4": "Unterscheiden und verstehen", "l5": "Geschichten und Werte", "l05": "Säulen des Glaubens", "l06": "Glaube an die Engel", "l07": "Bücher und Gesandte", "l08": "Der Jüngste Tag", "l09": "Vorherbestimmung"});
Object.assign(homeNames.en,{knowledge:'Knowing Allah wing',l01:'Allah’s blessings',l02:'Worship Allah',l03:'Prayer and taking action',l04:'Allah’s names and their meanings',"library": "Library", "faith": "Faith wing", "l1": "Knowing Allah", "l2": "Faith", "l3": "Quran", "l4": "Discernment and understanding", "l5": "Stories and values", "l05": "Pillars of faith", "l06": "Belief in angels", "l07": "Books and messengers", "l08": "The Last Day", "l09": "Divine decree"});
Object.assign(homeNames.ar,{"market": "السوق", "giving": "ركن العطاء", "q1": "بسطة الطعام", "q2": "البيع والدفع", "q3": "محل الأدوات", "q4": "ركن العطاء", "q11": "أجهّز مساعدة نافعة", "q12": "أعطي مما أحب", "q13": "أساعد بلطف"});
Object.assign(homeNames.en,{"market": "Market", "giving": "Giving corner", "q1": "Food stall", "q2": "Checkout", "q3": "Tool shop", "q4": "Giving corner", "q11": "Prepare useful help", "q12": "Give what I love", "q13": "I help kindly"});
Object.assign(homeNames.de,{"market": "Markt", "giving": "Gebeecke", "q1": "Lebensmittelstand", "q2": "Kasse", "q3": "Werkzeugladen", "q4": "Gebeecke", "q11": "Nützliche Hilfe vorbereiten", "q12": "Geben, was ich liebe", "q13": "Ich helfe freundlich"});
Object.assign(homeNames.ar,{"school": "المدرسة", "classroom": "الصف", "s1": "الصف", "s2": "ساحة المدرسة", "s3": "الأمانات والمفقودات", "s4": "الطعام والراحة", "s5": "المساعدة والهدوء", "s01": "أحل بنفسي", "s02": "أنجز نصيبي من المشروع", "s03": "أستمع ولا أقاطع", "s04": "أصلح خطئي"});
Object.assign(homeNames.de,{"school": "Schule", "classroom": "Klassenzimmer", "s1": "Klassenzimmer", "s2": "Schulhof", "s3": "Fundsachen", "s4": "Essen und Pause", "s5": "Hilfe und Ruhe", "s01": "Selbst lösen", "s02": "Mein Beitrag zum Projekt", "s03": "Zuhören und ausreden lassen", "s04": "Meinen Fehler beheben"});
Object.assign(homeNames.en,{"school": "School", "classroom": "Classroom", "s1": "Classroom", "s2": "School courtyard", "s3": "Lost and found", "s4": "Food and rest", "s5": "Help and quiet", "s01": "Solve it myself", "s02": "My part of the project", "s03": "Listen without interrupting", "s04": "Put my mistake right"});
Object.assign(homeNames.ar,{"play": "ساحة الألعاب", "cooperation": "ركن التحديات التعاونية", "p1": "ساحة اللعب الجماعي", "p2": "ركن التحديات التعاونية", "p05": "ننجح معاً", "p06": "أُصلح ما أفسدته", "p07": "أُعيد الأدوات", "p08": "أُحافظ على سلامة غيري"});
Object.assign(homeNames.en,{"play": "Playground", "cooperation": "Cooperative challenges", "p1": "Group play", "p2": "Cooperative challenges", "p05": "We succeed together", "p06": "I repair what I damaged", "p07": "I put tools back", "p08": "I keep others safe"});
Object.assign(homeNames.de,{"play": "Spielplatz", "cooperation": "Kooperative Aufgaben", "p1": "Gemeinsam spielen", "p2": "Kooperative Aufgaben", "p05": "Gemeinsam schaffen wir es", "p06": "Ich repariere meinen Schaden", "p07": "Ich räume auf", "p08": "Ich achte auf andere"});
for(const [language, name] of Object.entries({ar:'جناح القرآن',de:'Koranflügel',en:'Quran wing'})){
  homeNames[language].quran=name;
  homeNames[language].recitationSigns={ar:'ألاحظ علامات التلاوة',en:'I notice recitation signs',de:'Ich entdecke Rezitationszeichen'}[language];
  const planned = {
    ar:['القرآن كتاب الله','أتدبّر معنى آية'],
    en:['The Quran is the Book of Allah','Reflect on a verse'],
    de:['Der Koran ist Allahs Buch','Über einen Vers nachdenken']
  }[language];
  [homeNames[language].l11,homeNames[language].l12]=planned;
}
const pillarTitles={
 ar:{shahada:'أفهم الشهادتين',wealthZakat:'أفهم زكاة المال'},
 de:{shahada:'Ich verstehe das Glaubensbekenntnis',wealthZakat:'Ich verstehe die Zakat auf Vermögen'},
 en:{shahada:'I understand the two testimonies',wealthZakat:'I understand zakat on wealth'}
};
for(const language of Object.keys(pillarTitles)) Object.assign(homeNames[language],pillarTitles[language]);
const conductTitles={
 ar:{gamesCorner:'ركن الألعاب',guests:homeNames.ar.h6,h22:'أزور المريض وأعتني به',h23:'أستقبل ضيوفي وأصل رحمي',family:homeNames.ar.h5,h19:'أختلف وأُصلح خطئي',h21:'أتحمّل مسؤوليتي',guardSpeech:'أحفظ لساني',honorParents:'أبرّ والديّ',truthfulWitness:'أقول ما رأيت',honestTrade:'أبيع بأمانة',stopBullying:'أتعامل مع السخرية',l02:'أعبد الله وحده'},
 de:{gamesCorner:'Spielecke',guests:homeNames.de.h6,h22:'Ich besuche und helfe Kranken',h23:'Gäste und Verwandte',family:homeNames.de.h5,h19:'Streiten und Fehler wiedergutmachen',h21:'Ich übernehme Verantwortung',guardSpeech:'Ich achte auf meine Worte',honorParents:'Ich bin gut zu meinen Eltern',truthfulWitness:'Ich sage, was ich gesehen habe',honestTrade:'Ich verkaufe ehrlich',stopBullying:'Ich reagiere auf Spott',l02:'Ich bete Allah allein an'},
 en:{gamesCorner:'Gaming corner',guests:homeNames.en.h6,h22:'I visit and care for the sick',h23:'Welcoming guests and family',family:homeNames.en.h5,h19:'I disagree and make amends',h21:'I take responsibility',guardSpeech:'I watch what I say',honorParents:'I treat my parents well',truthfulWitness:'I say what I saw',honestTrade:'I sell honestly',stopBullying:'I respond to mocking',l02:'I worship Allah alone'}
};
for(const language of Object.keys(conductTitles)) Object.assign(homeNames[language],conductTitles[language]);
window.HUDHUDLibrary.translate(homeNames);
const navigation=window.HUDHUDNavigation;
navigation.configure(maps);
let mosqueNames;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
mosqueNames={ar:{mosque:'المسجد',wudu:'موضع الوضوء',m1:'آداب المسجد',m2:'موضع الوضوء',m3:'قاعة الصلاة',m5:'ساحة المواسم',seasons:'ساحة المواسم',ramadan:'رمضان',eidFitr:'عيد الفطر',hajj:'الحج',eidAdha:'عيد الأضحى',m04:'كيف أتوضأ؟',wuduStart:(isGirl?"ابدئي هنا":"ابدأ هنا"),m05:'أراجع وضوئي',m06:'متى أحتاج إلى وضوء؟',m08:'التيمم',m32:'مبطلات الوضوء',gate:'رجوع'},de:{mosque:'Moschee',wudu:'Waschbereich',m1:'Verhalten in der Moschee',m2:'Waschbereich',m3:'Gebetssaal',m5:'Festzeiten-Hof',seasons:'Festzeiten-Hof',ramadan:'Ramadan',eidFitr:'Eid al-Fitr',hajj:'Hadsch',eidAdha:'Eid al-Adha',m04:'Wie mache ich Wudu?',wuduStart:'Hier starten',m05:'Wudu überprüfen',m06:'Wann brauche ich Wudu?',m08:'Tayammum',m32:'Was das Wudu ungültig macht',gate:'Zurück'},en:{mosque:'Mosque',wudu:'Wudu area',m1:'Mosque manners',m2:'Wudu area',m3:'Prayer hall',m5:'Seasonal courtyard',seasons:'Seasonal courtyard',ramadan:'Ramadan',eidFitr:'Eid al-Fitr',hajj:'Hajj',eidAdha:'Eid al-Adha',m04:'How do I make wudu?',wuduStart:'Start here',m05:'Review my wudu',m06:'When do I need wudu?',m08:'Tayammum',m32:'What breaks wudu',gate:'Back'}};
});

const mosqueWingEntrances={wudu:'m2',seasons:'m5'};
const mosqueKeys={seasons:['ramadan','eidFitr','hajj','eidAdha'],mosque:['m1','m2','m3','m5'],wudu:['m04','m05','m06','m32','m08']};

const orchardNames={ar:{g01:'رحلة النبتة',g02:'حماية النبات',g03:'الحصاد والمشاركة',g04:'الله خالق كل شيء',planned:'قيد الإعداد',gate:'الحديقة'},de:{g01:'Die Reise der Pflanze',g02:'Pflanzen schützen',g03:'Ernten und teilen',g04:'Allah hat alles erschaffen',planned:'In Vorbereitung',gate:'Garten'},en:{g01:'Plant journey',g02:'Protect plants',g03:'Harvest and share',g04:'Allah created everything',planned:'In preparation',gate:'Garden'}};
let texts;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
texts={
ar:{mainMap:'العودة إلى الخريطة الرئيسية',world:'الحيّ',garden:'الحديقة',home:'البيت',south:'السوق',play:'ساحة الألعاب',school:'المدرسة',mosque:'المسجد',library:'المكتبة',plaza:'الساحة',gate:'بوابة الحيّ',center:'وسط الحديقة',west:'الممر',sky:'منصة المراقبة',plant:'النبتة',animals:'سقي العصفور',craft:'ركن النجارة',walk:(isGirl?"اضغطي على الطريق لتمشي. اسحبي لتستكشفي.":"اضغط على الطريق لتمشي. اسحب لتستكشف."),goGarden:'إلى الحديقة',goPlant:'إلى النبتة',goExit:'العودة إلى الحيّ',moving:'نتجه إلى {place}…',enter:'دخول الحديقة',explore:(isGirl?"استكشفي الحديقة.":"استكشف الحديقة."),map:'خريطة المكان',settings:'الإعدادات',back:'الصفحة الأولى',mute:'كتم الصوت',unmute:'تشغيل الصوت',recenter:'إلى شخصيتي',close:'إغلاق',order:(isGirl?"رتّبي مراحل نمو النبتة":"رتّب مراحل نمو النبتة"),instruction:(isGirl?"اضغطي على الصور من البداية إلى النهاية.":"اضغط على الصور من البداية إلى النهاية."),try:(isGirl?"جرّبي مرحلة أخرى. ما الذي يأتي أولاً؟":"جرّب مرحلة أخرى. ما الذي يأتي أولاً؟"),success:'الله خلق النبات وجعل له نمواً.',earned:'أكملت نشاط النبتة',returnGarden:'العودة إلى الحديقة',replay:'ألعب مرة أخرى',names:['بذرة','نبتة صغيرة','نبتة نامية','نبات مكتمل'],save:'تعذّر الحفظ. يبقى تقدمك خلال هذه الزيارة.'},
de:{mainMap:'Zurück zur Hauptkarte',world:'Das Viertel',garden:'Der Garten',home:'Zuhause',south:'Markt',play:'Spielplatz',school:'Schule',mosque:'Moschee',library:'Bücherei',plaza:'Platz',gate:'Zum Viertel',center:'Gartenmitte',west:'Weg',sky:'Aussichtsbank',plant:'Pflanze',animals:'Wasser für den Spatz',craft:'Werkbank',walk:'Tippe auf den Weg. Ziehe, um dich umzusehen.',goGarden:'Zum Garten',goPlant:'Zur Pflanze',goExit:'Zurück ins Viertel',moving:'Auf dem Weg: {place}…',enter:'Garten betreten',explore:'Erkunde den Garten.',map:'Ortskarte',settings:'Einstellungen',back:'Zum Startbildschirm',mute:'Ton ausschalten',unmute:'Ton einschalten',recenter:'Meine Figur',close:'Schließen',order:'Ordne das Pflanzenwachstum',instruction:'Tippe die Bilder in der richtigen Reihenfolge an.',try:'Versuche eine andere Phase. Was kommt zuerst?',success:'Allah hat die Pflanzen erschaffen und lässt sie wachsen.',earned:'Pflanzenaufgabe geschafft',returnGarden:'Zurück zum Garten',replay:'Noch einmal spielen',names:['Samen','Keimling','Junge Pflanze','Blühende Pflanze'],save:'Speichern nicht möglich. Dein Fortschritt bleibt für diesen Besuch.'},
en:{mainMap:'Back to the main map',world:'Neighbourhood',garden:'Garden',home:'Home',south:'Market',play:'Playground',school:'School',mosque:'Mosque',library:'Library',plaza:'Square',gate:'To the neighbourhood',center:'Garden centre',west:'Path',sky:'Lookout bench',plant:'Plant',animals:'Water for the sparrow',craft:'Workbench',walk:'Tap the path to walk. Drag to look around.',goGarden:'To the garden',goPlant:'To the plant',goExit:'Back to the neighbourhood',moving:'Walking to {place}…',enter:'Enter the garden',explore:'Explore the garden.',map:'Area map',settings:'Settings',back:'Opening screen',mute:'Mute sound',unmute:'Turn sound on',recenter:'My character',close:'Close',order:'Order the plant’s growth',instruction:'Tap the pictures from first to last.',try:'Try another stage. What comes first?',success:'Allah created plants and made them grow.',earned:'Plant activity complete',returnGarden:'Back to the garden',replay:'Play again',names:['Seed','Seedling','Growing plant','Flowering plant'],save:'Saving is unavailable. Progress stays for this visit.'}
};
});

const regionKeys=['orchard','water','lookout','shared'];
const regionNames={ar:{orchard:'البستان',water:'الماء والعناية',lookout:'مرصد الطبيعة',shared:'المساحة المشتركة'},de:{orchard:'Obstgarten',water:'Wasser und Pflege',lookout:'Naturbeobachtung',shared:'Gemeinschaftsplatz'},en:{orchard:'Orchard',water:'Water and care',lookout:'Nature lookout',shared:'Shared garden'}};
window.HUDHUDPlayer.bindInstructions(()=>{for(const language of Object.keys(regionNames))Object.assign(texts[language],regionNames[language]);});
const walkFrames={"boy": {"front": ["assets/walk-directional/boy-front-0.webp"+window.HHAssetQuery, "assets/walk-directional/boy-front-1.webp"+window.HHAssetQuery, "assets/walk-directional/boy-front-2.webp"+window.HHAssetQuery, "assets/walk-directional/boy-front-3.webp"+window.HHAssetQuery], "right": ["assets/walk-directional/boy-right-0.webp", "assets/walk-directional/boy-right-1.webp", "assets/walk-directional/boy-right-2.webp", "assets/walk-directional/boy-right-3.webp"], "back": ["assets/walk-directional/boy-back-0.webp", "assets/walk-directional/boy-back-1.webp", "assets/walk-directional/boy-back-2.webp", "assets/walk-directional/boy-back-3.webp"], "left": ["assets/walk-directional/boy-left-0.webp", "assets/walk-directional/boy-left-1.webp", "assets/walk-directional/boy-left-2.webp", "assets/walk-directional/boy-left-3.webp"]}, "girl": {"front": ["assets/walk-directional/girl-front-0.webp"+window.HHAssetQuery, "assets/walk-directional/girl-front-1.webp"+window.HHAssetQuery, "assets/walk-directional/girl-front-2.webp"+window.HHAssetQuery, "assets/walk-directional/girl-front-3.webp"+window.HHAssetQuery], "right": ["assets/walk-directional/girl-right-0.webp", "assets/walk-directional/girl-right-1.webp", "assets/walk-directional/girl-right-2.webp", "assets/walk-directional/girl-right-3.webp"], "back": ["assets/walk-directional/girl-back-0.webp", "assets/walk-directional/girl-back-1.webp", "assets/walk-directional/girl-back-2.webp", "assets/walk-directional/girl-back-3.webp"], "left": ["assets/walk-directional/girl-left-0.webp", "assets/walk-directional/girl-left-1.webp", "assets/walk-directional/girl-left-2.webp", "assets/walk-directional/girl-left-3.webp"]}};
let smoothReady=false,smoothCharacter='',displayDirection=0,turnClock=0,strideDistance=0;
const directions=['front','right','back','left'];
const smoothSprite=document.createElement('span');smoothSprite.id='world-walk-sprite';smoothSprite.setAttribute('aria-hidden','true');$('world-avatar').append(smoothSprite);
const dressedCanvas=document.createElement('canvas');
dressedCanvas.id='world-dressed-sprite';
dressedCanvas.setAttribute('aria-hidden','true');
$('world-avatar').append(dressedCanvas);
let dressedWalk=null,dressedRequest=0,lastDressedFrame='';
function drawDressed(walking){
 const turning=displayDirection!==directions.indexOf(facing)*2;
 const visibleFacing=turning?directions[Math.round(displayDirection/2)%directions.length]:facing;
 const phase=Math.floor(strideDistance/20)%8;
 const moving=walking&&!turning;
 const frameKey=visibleFacing+':'+(moving?phase:'idle-'+displayDirection);
 if(!dressedWalk||lastDressedFrame===frameKey)return;
 dressedWalk.draw(dressedCanvas,visibleFacing,phase,moving,displayDirection);
 lastDressedFrame=frameKey;
}
function loadSmooth(character){smoothReady=false;smoothCharacter=character;$('world-avatar').classList.remove('smooth-ready');const img=new Image();img.src='assets/walk-directional/'+character+'-smooth-v1.webp'+window.HHAssetQuery;img.decode().then(()=>{if(smoothCharacter!==character)return;smoothSprite.style.backgroundImage='url("'+img.src+'")';smoothReady=true;$('world-avatar').classList.add('smooth-ready');}).catch(()=>{});}
function drawSmooth(walking){const turning=displayDirection!==directions.indexOf(facing)*2;const col=turning||!walking?displayDirection:Math.floor(strideDistance/20)%8;const row=turning||!walking?4:directions.indexOf(facing);smoothSprite.style.backgroundPosition=(col*100/7)+'% '+(row*25)+'%';smoothSprite.dataset.frame=String(col);smoothSprite.dataset.row=String(row);}
let watered=false;
let facing="front",lastFrame="",walkFrame=1;
let active=false,lang='de',profile=null,scene='world',pos=[262,671],route=[],onArrival=null,following=true,camera={x:0,y:0},scale=1,last=0,done=false,muted=true,storageOK=true,plantOrder=[],mistakes=0,drag=null,audio=null;
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));const t=()=>texts[lang];
function read(){try{const d=JSON.parse(HUDHUDStore.get(KEY)||'null');return d&&d.version===1?d:null;}catch{return null;}}
function save(){if(!active||HUDHUDStore.restoring)return;try{if(!HUDHUDStore.set(KEY,JSON.stringify({version:1,gardenLayout:2,navigationVersion:navigationSaveVersion,visited:true,scene,position:pos,facing,completedSteps:[...(done?['plant']:[]),...(watered?['watering']:[])]})))throw Error('Storage unavailable');}catch{storageOK=false;}}
function ping(){if(muted||document.querySelector('.mg54[open]'))return;try{audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=720;g.gain.setValueAtTime(.025,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.14);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.15);}catch{}}

const svgNS='http://www.w3.org/2000/svg';
const occlusionLayer=document.createElement('div');
occlusionLayer.id='world-occlusion';occlusionLayer.setAttribute('aria-hidden','true');$('world-stage').append(occlusionLayer);
let occlusionItems=[];
function buildOcclusion(){
 occlusionLayer.replaceChildren();occlusionItems=[];
 for(const mask of (navigation.masks[scene]||[])){
  const svg=document.createElementNS(svgNS,'svg');svg.setAttribute('viewBox','0 0 1536 1024');svg.setAttribute('width','1536');svg.setAttribute('height','1024');
  const defs=document.createElementNS(svgNS,'defs'),clip=document.createElementNS(svgNS,'clipPath'),shape=document.createElementNS(svgNS,'path'),picture=document.createElementNS(svgNS,'image');
  const id='hudhud-depth-'+scene+'-'+mask.id;clip.id=id;clip.setAttribute('clipPathUnits','userSpaceOnUse');shape.setAttribute('d',mask.d);clip.append(shape);defs.append(clip);
  picture.setAttribute('href',maps[scene].art);picture.setAttribute('width','1536');picture.setAttribute('height','1024');picture.setAttribute('preserveAspectRatio','none');picture.setAttribute('clip-path','url(#'+id+')');svg.append(defs,picture);occlusionLayer.append(svg);occlusionItems.push({...mask,node:svg});
 }
 renderOcclusion();
}
function renderOcclusion(){
 for(const item of occlusionItems){
  const hidden=!navigation.behind(item,pos);
  if(item.hidden===hidden)continue;
  item.hidden=hidden;
  item.node.hidden=hidden;
  item.node.style.display=hidden?'none':'block';
 }
}

function nearest(point){return navigation.nearest(maps[scene],point);}
function pathTo(point){return navigation.path(maps[scene],pos,point);}
const mapImages=new Map();
let sceneRequest=0;
const walkSpeed=235;
let ramp=0,displayScale=0,entryScale=null,lastZoom=0;
function zoomAtFeet(){
 const now=performance.now(),dt=Math.max(0,Math.min(50,now-lastZoom));lastZoom=now;
 const target=entryScale??playerScale(scene,pos[1]);
 if(!displayScale)return displayScale=target;
 const step=Math.exp(.00170*dt);
 return displayScale=clamp(target,displayScale/step,displayScale*step)
}
function prepareMap(key, priority='high'){
 const existing=mapImages.get(key);
 if(existing){
  existing.image.fetchPriority=priority;
  mapImages.delete(key);
  mapImages.set(key,existing);
  return existing;
 }
 const image=new Image();
 image.fetchPriority=priority;
 image.src=maps[key].art;
 const item={image,decoded:false};
 item.ready=image.decode().then(()=>{item.decoded=true;return true;},()=>{
  if(mapImages.get(key)===item)mapImages.delete(key);
  return false;
 });
 mapImages.set(key,item);
 if(mapImages.size>4)mapImages.delete(mapImages.keys().next().value);
 return item;
}
function portal(next,point,arrivalNode){
 const arrive=()=>{
  const request=sceneRequest;
  const item=prepareMap(next);
  if(item.decoded){setScene(next,point,arrivalNode);return;}
  return item.ready.then(()=>{
   if(active&&request===sceneRequest)setScene(next,point,arrivalNode);
  });
 };
 arrive.destination=next;
 return arrive;
}
function move(point,action=null,label=null){
 sceneRequest++;
 if(!route.length)ramp=0;entryScale=null;route=pathTo(point);
 onArrival=action;
 if(action?.destination)prepareMap(action.destination);
 if(action===openM04)window.HUDHUDM04?.preload?.();
 if(action===openH06)window.HUDHUDH06?.preload?.();
 following=true;
 $('world-target').hidden=false;
 const end=route.at(-1)||pos;
 $('world-target').style.left=end[0]+'px';
 $('world-target').style.top=end[1]+'px';
 $('world-hint').textContent=label?t().moving.replace('{place}',label):t().walk;
 if(!route.length&&action){
  onArrival=null;
  $('world-target').hidden=true;
  action();
 }
}
function travelBase(key){if(!maps[scene].nodes[key])return;let action=null;if(scene==='world'&&key==='garden')action=portal('garden',maps.garden.nodes.gate,'entry');if(scene==='garden'&&key==='gate')action=portal('world',maps.world.nodes.garden,'gardenFront');if(scene==='garden'&&key==='orchard')action=portal('orchard',maps.orchard.nodes.gate,'gateInside');
if(scene==='orchard'&&key==='gate')action=portal('garden',maps.garden.nodes.orchard,'orchardFront');
if(scene==='orchard'&&key==='g04')action=openG04;
if(scene==='orchard'&&key==='g01')action=openG01;
move(maps[scene].nodes[key],action,scene==='orchard'?orchardNames[lang][key]:t()[key]);}
function openGamesCorner(){
 const dialog=$('games-corner');
 const [message,back]={
  ar:['لعبة جديدة قريباً هنا!','أعود إلى غرفة الأسرة'],
  de:['Hier gibt es bald ein neues Spiel!','Zurück ins Familienzimmer'],
  en:['A new game is coming soon!','Back to the family room']
 }[lang];
 dialog.lang=lang;
 dialog.dir=lang==='ar'?'rtl':'ltr';
 $('games-title').textContent=homeNames[lang].gamesCorner;
 $('games-message').textContent=message;
 $('games-back').textContent=back;
 dialog.showModal();
}
function travel(key){
if(scene==='world'&&key==='play'){move(maps.world.nodes.play,portal('play',maps.play.nodes.gate,'entry'),homeNames[lang].play);return;}
if(scene==='play'&&key==='p2'){move(maps.play.nodes.p2,portal('cooperation',maps.cooperation.nodes.gate,'entry'),homeNames[lang].cooperation);return;}
if((scene==='play'||scene==='cooperation')&&key==='gate'){const from=scene;move(maps[from].nodes.gate,from==='cooperation'?portal('play',maps.play.nodes.p2,'fork'):portal('world',maps.world.nodes.play,'playFront'),homeNames[lang].gate);return;}
if(scene==='cooperation'&&key==='p08'){move(maps.cooperation.nodes.p08,()=>window.HUDHUDP08.open({lang,character:profile.character,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}}),homeNames[lang].p08);return;}

if(scene==='world'&&key==='school'){move(maps.world.nodes.school,portal('school',maps.school.nodes.gate,'entry'),homeNames[lang].school);return;}
if(scene==='school'&&key==='s1'){move(maps.school.nodes.s1,portal('classroom',maps.classroom.nodes.gate,'entry'),homeNames[lang].classroom);return;}
if((scene==='school'||scene==='classroom')&&key==='gate'){const from=scene;move(maps[from].nodes.gate,from==='classroom'?portal('school',maps.school.nodes.s1,'classFront'):portal('world',maps.world.nodes.school,'schoolFront'),homeNames[lang].gate);return;}
if(scene==='classroom'&&key==='s03'){move(maps.classroom.nodes.s03,()=>window.HUDHUDS03.open({lang,character:profile.character,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}}),homeNames[lang].s03);return;}

if(scene==='world'&&key==='south'){move(maps.world.nodes.south,portal('market',maps.market.nodes.gate,'entry'),homeNames[lang].market);return;}
if(scene==='market'&&key==='q4'){move(maps.market.nodes.q4,portal('giving',maps.giving.nodes.gate,'entry'),homeNames[lang].giving);return;}
if((scene==='market'||scene==='giving')&&key==='gate'){const from=scene;move(maps[from].nodes.gate,from==='giving'?portal('market',maps.market.nodes.q4,'east'):portal('world',maps.world.nodes.south),homeNames[lang].gate);return;}
if(scene==='giving'&&key==='q13'){move(maps.giving.nodes.q13,()=>window.HUDHUDQ13.open({lang,character:profile.character,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}}),homeNames[lang].q13);return;}

if(scene==='world'&&key==='library'){move(maps.world.nodes.library,portal('library',maps.library.nodes.gate,'entry'),homeNames[lang].library);return;}
if(scene==='library'&&portals.includes(key)){
 const area=wingIds[portals.indexOf(key)];
 move(maps.library.nodes[key],portal(area,maps[area].nodes.gate,'entry'),homeNames[lang][key]);return;
}
if(wingIds.includes(scene)&&key==='gate'){
 const i=wingIds.indexOf(scene);
 move(maps[scene].nodes.gate,portal('library',maps.library.nodes[portals[i]],['west','upper','east','leftFront','rightFront'][i]),homeNames[lang].library);return;
}
if(scene==='library'&&key==='gate'){move(maps.library.nodes.gate,portal('world',maps.world.nodes.library,'libraryFront'),homeNames[lang].gate);return;}

if(scene==='world'&&key==='home'){move(maps.world.nodes.home,portal('home',maps.home.nodes.gate,'entry'),homeNames[lang].home);return;}
if(homeKeys[scene]){if(!maps[scene].nodes[key])return;let action=null;
if(key==='gate')action=scene==='guests'?portal('home',maps.home.nodes.h6,'visitFront'):scene==='family'?portal('home',maps.home.nodes.h5,'familyFront'):scene==='hallway'?portal('home',maps.home.nodes.h1,'hall'):scene==='kitchen'?portal('home',maps.home.nodes.h2,'kitchenFront'):scene==='bedroom'?portal('home',maps.home.nodes.h3,'bedFront'):scene==='bathroom'?portal('home',maps.home.nodes.h4,'washFront'):portal('world',maps.world.nodes.home,'homeFront');
if(scene==='home'&&key==='h3')action=portal('bedroom',maps.bedroom.nodes.gate,'entry');
if(scene==='home'&&key==='h4')action=portal('bathroom',maps.bathroom.nodes.gate,'entry');
if(scene==='bathroom'&&key==='h16')action=()=>window.HUDHUDBathroomClean.open({lang,lesson:window.HUDHUDPersonalHygiene,onClose:()=>$('world-view').focus({preventScroll:true}),onComplete:updateLabels});
if(scene==='bathroom'&&key==='h15')action=()=>window.HUDHUDBathroomClean.open({lang,onClose:()=>$('world-view').focus({preventScroll:true}),onComplete:updateLabels});
if(scene==='bathroom'&&key==='h14')action=()=>window.HUDHUDBathroom.open({lang,onClose:()=>$('world-view').focus({preventScroll:true}),onComplete:updateLabels});
if(scene==='bedroom'&&bedroomStages.includes(key))action=()=>window.HUDHUDH11.open({stage:key,lang,character:profile.character,onClose:()=>$('world-view').focus({preventScroll:true}),onComplete:updateLabels});
if(scene==='home'&&key==='h1')action=portal('hallway',maps.hallway.nodes.gate,'middle');
if(scene==='hallway'&&key==='h01')action=()=>window.HUDHUDH01.open({lang,character:profile.character,muted,onClose(){ $('world-view').focus({preventScroll:true});updateLabels()},onComplete(){save();updateLabels()}});
if(scene==='hallway'&&key==='h03')action=()=>window.HUDHUDH03.open({lang,character:profile.character,muted,onClose(){ $('world-view').focus({preventScroll:true});updateLabels()},onComplete(){save();updateLabels()}});
if(scene==='home'&&key==='h5')action=portal('family',maps.family.nodes.gate,'center');
if(scene==='home'&&key==='h6')action=portal('guests',maps.guests.nodes.gate,'center');
if(scene==='guests'&&key==='h22')action=()=>window.HUDHUDVisit.open({lang,character:profile.character,muted,onClose(){ $('world-view').focus({preventScroll:true});updateLabels()},onComplete(){save();updateLabels()}});
if(scene==='guests'&&key==='h23')action=()=>window.HUDHUDGuests.open({lang,character:profile.character,muted,onClose(){ $('world-view').focus({preventScroll:true});updateLabels()},onComplete(){save();updateLabels()}});
if(scene==='family'&&key==='gamesCorner')action=openGamesCorner;
if(scene==='family'&&key==='honorParents')action=()=>window.HUDHUDParents.open({lang,character:profile.character,muted,onClose(){ $('world-view').focus({preventScroll:true});updateLabels()},onComplete(){save();updateLabels()}});
if(scene==='family'&&key==='h19')action=()=>window.HUDHUDH19.open({lang,character:profile.character,muted,onClose(){ $('world-view').focus({preventScroll:true});updateLabels()},onComplete(){save();updateLabels()}});
if(scene==='family'&&key==='guardSpeech')action=()=>window.HUDHUDSpeech.open({lang,character:profile.character,muted,onClose(){ $('world-view').focus({preventScroll:true});updateLabels()},onComplete(){save();updateLabels()}});
if(scene==='family'&&key==='h21')action=()=>window.HUDHUDTasks.open({lang,character:profile.character,muted,onClose(){ $('world-view').focus({preventScroll:true});updateLabels()},onComplete(){save();updateLabels()}});
if(scene==='home'&&key==='h2')action=portal('kitchen',maps.kitchen.nodes.gate,'entry');
if(scene==='kitchen'&&key==='h06')action=openH06;
if(scene==='kitchen'&&key==='h07')action=trainH07;
if(scene==='knowledge'&&key==='l01')action=()=>window.HUDHUDL01.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true})}});
if(scene==='knowledge'&&key==='l02')action=()=>window.HUDHUDL02.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true})}});
if(scene==='knowledge'&&key==='l03')action=()=>window.HUDHUDL03.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true})}});
if(scene==='knowledge'&&key==='l04')action=()=>window.HUDHUDL04.open({lang,onClose:()=>{$('world-view').focus({preventScroll:true});},onComplete:updateLabels});
if(scene==='faith'&&key==='islamPillars')action=()=>window.HUDHUDPillars.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='faith'&&key==='shahada')action=()=>window.HUDHUDShahada.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='faith'&&key==='l05')action=()=>window.HUDHUDL05.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='faith'&&key==='l06')action=()=>window.HUDHUDL06.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='faith'&&key==='l07')action=()=>window.HUDHUDL07.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='faith'&&key==='l08')action=()=>window.HUDHUDL08.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='faith'&&key==='l09')action=()=>window.HUDHUDL09.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='quran'&&key==='l11')action=()=>window.HUDHUDL11.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='quran'&&key==='mushafGuide')action=()=>window.HUDHUDMUSHAFGUIDE.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='quran'&&key==='tajwid')action=()=>window.HHTajwid.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='quran'&&key==='recitationSigns')action=()=>window.HUDHUDRECITATIONSIGNS.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='quran'&&key==='l12')action=()=>window.HUDHUDL12.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='inquiry'&&key==='l13')action=()=>window.HUDHUDL13.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='inquiry'&&key==='l15')action=()=>window.HUDHUDL15.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='inquiry'&&key==='l16')action=()=>window.HUDHUDL16.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='stories'&&key==='l17')action=()=>window.HUDHUDL17.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='stories'&&key==='l18')action=()=>window.HUDHUDL18.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='stories'&&key==='l19')action=()=>window.HUDHUDL19.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='stories'&&key==='l20')action=()=>window.HUDHUDL20.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
if(scene==='stories'&&key==='l21')action=()=>window.HUDHUDL21.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
move(maps[scene].nodes[key],action,homeNames[lang][key]);return;}

if(scene==='world'&&key==='mosque'){move(maps.world.nodes.mosque,portal('mosque',maps.mosque.nodes.gate,'entry'),mosqueNames[lang].mosque);return;}
if(mosqueKeys[scene]){if(!maps[scene].nodes[key])return;let action=null;
if(key==='gate'&&scene==='mosque')action=portal('world',maps.world.nodes.mosque,'mosqueApproach');
if(key==='gate'&&mosqueWingEntrances[scene])action=portal('mosque',maps.mosque.nodes[mosqueWingEntrances[scene]],scene==='wudu'?'wuduInside':null);
if(scene==='mosque'&&key==='m2')action=portal('wudu',maps.wudu.nodes.gate,'gateInside');
if(scene==='wudu'&&key==='m04')action=openM04;
if(scene==='mosque'&&key==='m1')action=()=>window.HUDHUDM01.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});}});
if(scene==='wudu'&&key==='m05')action=()=>window.HUDHUDM05.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});}});
if(scene==='wudu'&&key==='m32')action=()=>window.HUDHUDM32.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});}});
if(scene==='wudu'&&key==='m06')action=()=>window.HUDHUDM06.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});}});
if(scene==='wudu'&&key==='m08')action=()=>window.HUDHUDM08.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});}});
if(scene==='mosque'&&key==='m5')action=portal('seasons',maps.seasons.nodes.gate,'entry');
if(scene==='seasons'&&key!=='gate')action=()=>window.HUDHUDSeasons.open(lang,key,mosqueNames[lang][key]);
if(scene==='mosque'&&key==='m3')action=()=>HUDHUDResources.use('mosque',()=>window.HUDHUDPrayerHall.open({lang}),null,lang);
move(maps[scene].nodes[key],action,mosqueNames[lang][key]);return;}travelBase(key);}

function setScene(next,point,arrivalNode=null){
 const group=next==='world'?'world':mosqueKeys[next]?'mosque':null;
 if(group) HUDHUDResources.load(group).catch(()=>{
   if(active&&scene===next)HUDHUDResources.use(group,()=>{});
 });

 sceneRequest++;
 entryScale=null;
 if(scene!==next && active && !matchMedia('(prefers-reduced-motion: reduce)').matches)
   $('world-stage').animate([{opacity:.25},{opacity:1}],{duration:250,easing:'ease-out'});
 scene=next;route=[];onArrival=null;pos=nearestForScene(point);
 const current=$('world-art');
 const prepared=mapImages.get(next);
 if(prepared?.decoded){
  const image=prepared.image;
  if(image!==current){
   image.id=current.id;image.alt='';image.draggable=false;
   current.replaceWith(image);
  }
 }else current.src=maps[scene].art;
 buildOcclusion();$('world-target').hidden=true;following=true;updateLabels();resize();
 if(arrivalNode){
  move(maps[scene].nodes[arrivalNode]);
  if(route.length)entryScale=playerScale(scene,route.at(-1)[1]);
 }

 save();
 const likely={world:'mosque',mosque:'wudu'}[next];
 if(likely){
  const request=sceneRequest;
  Promise.resolve(prepareMap(next).ready).then(()=>{
   if(active&&scene===next&&request===sceneRequest)prepareMap(likely,'low');
  });
 }
}
function nearestForScene(point){return nearest(point).p;}
// Nominal scale at floor y=700. A 141 px frame contains roughly 128 px of visible child.
// Calibrate against furniture in the artwork, independently of camera zoom and viewport.
const roomScale=Object.freeze({
 library:1.41, guests:2.70, family:2.26, bedroom:2.03, kitchen:2.12, bathroom:2.46, hallway:1.48,
 classroom:1.79, giving:2.04, cooperation:1.75, wudu:1.54, seasons:1.54,
 faith:1.72, knowledge:1.83, quran:1.84, inquiry:2.05, stories:1.85
});
function playerScale(area,y){
 const base=roomScale[area];
 if(!base)return navigation.depthScale(area,y);
 const depth=navigation.depthScale(area,y)/navigation.depthScale(area,700);
 return base*(1+.65*(depth-1));
}
// Stable label positions in map space. Do not move touch targets while the child walks.
const roomLabels={
 library:{l1:[294,112],l2:[768,108],l3:[1240,126],l4:[354,668],l5:[1182,668]},
 wudu:{m04:[378,122],m05:[943,186],m32:[762,406],m06:[1150,508],m08:[315,513]},
 faith:{shahada:[187,296],islamPillars:[212,495],l05:[769,394],l06:[473,309],l07:[1122,296],l08:[1028,514],l09:[1340,457]},
 cooperation:{p05:[615,302],p06:[1070,190],p07:[347,184],p08:[914,435]},
 inquiry:{l13:[551,466],l15:[899,332],l16:[1140,521]},
 stories:{l17:[423,645],l18:[216,309],l19:[1330,486],l20:[1022,321],l21:[742,621]},
 knowledge:{l01:[241,326],l02:[570,481],l03:[991,616],l04:[1220,293]},
 quran:{recitationSigns:[196,310],l11:[517,363],l12:[1076,295],mushafGuide:[401,573],tajwid:[833,465]},
 guests:{h22:[401,268],h23:[1181,323]},
 family:{gamesCorner:[760,190],guardSpeech:[1165,212],honorParents:[433,240],h19:[1340,404],h21:[502,496]},
 kitchen:{h07:[1323,299],h06:[951,611]},
 bedroom:{h10:[344,350],h11:[611,381],h12:[1102,249]},
 bathroom:{h14:[505,733],h15:[1280,563],h16:[751,310]},
 hallway:{h01:[768,177],h03:[1104,536]},
 classroom:{s01:[570,532],s02:[1190,442],s03:[802,165],s04:[1115,737]},
 giving:{q11:[303,350],q12:[615,445],q13:[1030,506]}
};
function markerPoint(area,key,p,offset){
 const fixed=roomLabels[area]?.[key];
 if(fixed)return fixed;
 let x=p[0]+offset[0],y=p[1]+offset[1]-28;
 if(roomScale[area]&&Math.abs(offset[0])<175)y=Math.min(y,p[1]-Math.round(132*playerScale(area,p[1]))-14);
 if(!roomScale[area])return [x,y];
 return [x,Math.max(92,y)]
}

// One camera for every 1536 × 1024 map. Scale the stage, including the player.
function resize(){
 if(!active)return;
 const view=$('world-view'),w=view.clientWidth,h=view.clientHeight;
 if(!w||!h)return;
 scale=Math.max(w/1536,h/1024);
 $('world-stage').style.setProperty('--tap',Math.ceil(49/scale)+'px');
 $('world-stage').style.setProperty('--tap-pad',Math.max(6,Math.ceil(24/scale-14))+'px');
 drag=null;
 renderCamera(true);
}
function renderCamera(snap=false){const w=$('world-view').clientWidth,h=$('world-view').clientHeight,maxX=Math.max(0,1536-w/scale),maxY=Math.max(0,1024-h/scale);if(following){let x=clamp(pos[0]-w/scale*.5,0,maxX),y=clamp(pos[1]-h/scale*.57,0,maxY);camera.x=snap?x:camera.x+(x-camera.x)*.13;camera.y=snap?y:camera.y+(y-camera.y)*.13;}camera.x=clamp(camera.x,0,maxX);camera.y=clamp(camera.y,0,maxY);$('world-stage').style.transform=`translate(${-camera.x*scale}px,${-camera.y*scale}px) scale(${scale})`;$('world-avatar').style.left=pos[0]+'px';$('world-avatar').style.top=pos[1]+'px';$('world-avatar').style.transform=`translate(-50%,-93%) scale(${zoomAtFeet()})`;renderOcclusion();}
function faceMovement(dx,dy){
 if(Math.abs(dx)+Math.abs(dy)<.001)return;
 const horizontal=dx<0?'left':'right',vertical=dy<0?'back':'front';
 if(Math.abs(dx)>Math.abs(dy)*1.12)facing=horizontal;
 else if(Math.abs(dy)>Math.abs(dx)*1.12)facing=vertical;
 else if(facing!==horizontal&&facing!==vertical)facing=Math.abs(dx)>Math.abs(dy)?horizontal:vertical;
}
function tick(now){
 const dt=Math.min((now-last)/1000,.05);last=now;
 if(active){
  const blocked=!!document.querySelector('dialog[open]');
  if(route.length&&!blocked){
   ramp=Math.min(1,ramp+dt/.105);
   let remaining=0,prev=pos;
   for(const node of route){remaining+=Math.hypot(node[0]-prev[0],node[1]-prev[1]);prev=node;if(remaining>16)break}
   const ease=ramp*ramp*(3-2*ramp);
   const braking=Math.min(1,Math.sqrt(remaining/(walkSpeed*.06)));
   let budget=dt*walkSpeed*Math.min(ease,Math.max(.055,braking));
   while(route.length&&budget>0){
    const dx=route[0][0]-pos[0],dy=route[0][1]-pos[1],d=Math.hypot(dx,dy);
    faceMovement(dx,dy);
    if(smoothReady||dressedWalk){const target=directions.indexOf(facing)*2;if(onArrival?.destination)displayDirection=target;if(displayDirection!==target){if(now-turnClock>=65){const delta=(target-displayDirection+8)%8;displayDirection=(displayDirection+(delta<=4?1:7))%8;turnClock=now;}budget=0;break;}}
    strideDistance+=Math.min(d,budget);
    if(d<=budget){pos=route.shift();budget-=d;}
    else{pos=[pos[0]+dx*budget/d,pos[1]+dy*budget/d];budget=0;}
   }
   if(!route.length){entryScale=null;const action=onArrival;onArrival=null;$('world-target').hidden=true;$('world-hint').textContent=scene==='garden'&&done?t().explore:t().walk;save();action?.();}
  }
  const walking=route.length>0&&!document.querySelector('dialog[open]');
  const child=$('world-avatar');
  child.classList.toggle('walking',walking);
  const lift=walking&&!matchMedia('(prefers-reduced-motion: reduce)').matches?Math.abs(Math.sin(strideDistance/20*Math.PI)):0;
  if(child._lift!==lift){
    child._lift=lift;
    child.style.setProperty('--step-lift',(-2.5*lift)+'px');
    child.style.setProperty('--contact',1-.18*lift);
    child.style.setProperty('--shadowOpacity',1-.25*lift);
  }
  if(walking)walkFrame=Math.floor(now/145)%4;
  const key=profile.character+':'+facing+':'+walkFrame;
  const dressed=$('world-avatar').classList.contains('world-avatar-dressed');
  const frameKey=key+':'+walking;
  if(!dressedWalk&&(dressed||!smoothReady)&&frameKey!==lastFrame){
    const wardrobe=window.HUDHUDWardrobe;
    const art=wardrobe?.walkArt(profile.character,facing,walking?walkFrame:undefined);
    $('world-avatar-image').src=art||walkFrames[profile.character][facing][walkFrame];
    lastFrame=frameKey;
  }
  $('world-avatar').dataset.facing=facing;
  if(smoothReady)drawSmooth(walking);drawDressed(walking);updateContext();renderCamera();updateEdges();
 }
 requestAnimationFrame(tick);
}
const regionMarkers=regionKeys.map(key=>{const button=document.createElement('button');button.className='garden-region-marker';button.type='button';button.dataset.region=key;button.innerHTML='<span class="map-pin-core" aria-hidden="true"></span>';$('world-stage').append(button);button.onclick=()=>travel(key);return button;});
const gateHotspot=document.createElement('button');gateHotspot.id='world-gate-hotspot';gateHotspot.type='button';$('world-stage').append(gateHotspot);gateHotspot.onclick=()=>travel('gate');
function openG04(){trainG04();}
function trainG04(){window.HUDHUDG04.open({lang,muted,onMute:value=>{if(muted!==value){muted=value;document.querySelector('#mute').click();}updateLabels();},onClose:()=>{$('world-view').focus({preventScroll:true});updateLabels();},onComplete:()=>{save();updateLabels();}});}
function openG01(){trainG01();}
function trainG01(){window.HUDHUDG01.open({lang,muted,onMute:value=>{if(muted!==value){muted=value;document.querySelector('#mute').click();}updateLabels();},onClose:()=>{$('world-view').focus({preventScroll:true});updateLabels();},onComplete:()=>{save();updateLabels();}});}
const orchardMarkers=['g01','g02','g03','g04'].map(key=>{const b=document.createElement('button');b.type='button';b.className='orchard-stage-marker'+(['g01','g04'].includes(key)?'':' is-planned');b.dataset.stage=key;$('world-stage').append(b);b.onclick=()=>travel(key);return b;});
function updateLabelsBase(){for(const b of orchardMarkers){const key=b.dataset.stage,P=maps.orchard.nodes[key];b.hidden=scene!=='orchard';b.style.left=P[0]+'px';b.style.top=(P[1]-25)+'px';b.textContent=orchardNames[lang][key]+(['g01','g04'].includes(key)?'':' · '+orchardNames[lang].planned);}
const c=t();gateHotspot.hidden=scene==='world';gateHotspot.textContent=({ar:'الخروج إلى الحيّ',de:'Zum Viertel',en:'Exit to neighbourhood'}[lang]);gateHotspot.style.left=(maps[scene].nodes.gate?.[0]||770)+'px';gateHotspot.style.top=((maps[scene].nodes.gate?.[1]||865)-15)+'px';if(scene==='orchard')gateHotspot.textContent=orchardNames[lang].gate;
for(const button of regionMarkers){button.hidden=scene!=='garden';const key=button.dataset.region,P=maps.garden.nodes[key];button.style.left=P[0]+'px';button.style.top=(P[1]-30)+'px';button.title=c[key];button.setAttribute('aria-label',c[key]);}
$('world-quran55').textContent=({ar:'المصحف والتلاوة',en:'Quran & recitation',de:'Koran und Rezitation'})[lang];$('world-return').hidden=scene==='world';$('world-return').textContent=({ar:'الحيّ',de:'Viertel',en:'Home map'}[lang]);if(scene==='orchard')$('world-return').textContent=c.garden;$('world-return').setAttribute('aria-label',scene==='orchard'?c.garden:c.mainMap);document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';$('world-title').textContent=scene==='orchard'?c.orchard:c[scene];$('world-map').setAttribute('aria-label',c.map);$('world-menu').setAttribute('aria-label',c.settings);$('world-view').setAttribute('aria-label',c.walk);$('overview-title').textContent=c.map;$('settings-title').textContent=c.settings;const wardrobe=$('world-wardrobe');if(wardrobe)wardrobe.textContent={ar:'ركن اللاعب',de:'Spielerecke',en:'Player corner'}[lang];$('world-screen').setAttribute('aria-label',{ar:'عالم هدهد',de:'Hudhuds Welt',en:'Hudhud’s world'}[lang]);$('world-home').textContent=c.back;$('world-sound').textContent=muted?c.unmute:c.mute;$('world-save-warning').textContent=c.save;$('world-save-warning').hidden=storageOK;document.querySelectorAll('.close-world-dialog').forEach(b=>b.setAttribute('aria-label',c.close));const settings=$('world-settings');
settings.lang=lang;
settings.dir=lang==='ar'?'rtl':'ltr';
const languageNames={ar:'العربية',de:'Deutsch',en:'English'};
document.querySelectorAll('[data-world-lang]').forEach(b=>{
 b.setAttribute('aria-pressed',String(b.dataset.worldLang===lang));
 b.lang=b.dataset.worldLang;
 b.setAttribute('aria-label',languageNames[b.dataset.worldLang]);
});
$('world-hotspot').hidden=true;const P=maps.world.nodes.garden;$('world-hotspot').style.left=P[0]+'px';$('world-hotspot').style.top=(P[1]-40)+'px';$('world-hotspot').setAttribute('aria-label',c.enter);$('world-hotspot').innerHTML='<span class="map-pin-core" aria-hidden="true"></span>';updateContext();}
let entryLabels;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
entryLabels={ar:{gate:'الخروج إلى الحيّ',garden:(isGirl?"ادخلي الحديقة":"ادخل الحديقة")},de:{gate:'Zum Viertel',garden:'Garten betreten'},en:{gate:'Exit to neighbourhood',garden:'Enter the garden'}};
});

let tutorialUntil=0,tutorialShown=false;
function nearbyPlaceBase(){if(route.length)return null;const keys=scene==='world'?['garden']:scene==='orchard'?['gate','g01','g02','g03','g04']:mosqueKeys[scene]?['gate',...mosqueKeys[scene]]:['gate',...regionKeys];return keys.sort((a,b)=>distance(pos,maps[scene].nodes[a])-distance(pos,maps[scene].nodes[b])).find(k=>distance(pos,maps[scene].nodes[k])<100)||null;}
function updateContextBase(){const key=nearbyPlace(),button=$('world-go'),hint=$('world-hint');const region=regionKeys.includes(key);button.hidden=!key||(region&&key!=='orchard')||(scene==='orchard'&&!['gate','g01','g04'].includes(key));if(key)button.textContent=scene==='orchard'?orchardNames[lang][key]:key==='orchard'?t().orchard:entryLabels[lang][key];hint.hidden=!region&&(!!key||Date.now()>tutorialUntil);if(scene==='orchard'&&key&&!['gate','g01','g04'].includes(key)){hint.hidden=false;hint.textContent=orchardNames[lang][key]+' · '+orchardNames[lang].planned;}else if(region)hint.textContent=t()[key];else if(!hint.hidden)hint.textContent=({ar:window.HUDHUDPlayer.address("المس الطريق للمشي، واسحب للاستكشاف","المسي الطريق للمشي، واسحبي للاستكشاف"),de:'Zum Gehen tippen · Zum Erkunden ziehen',en:'Tap a path to walk · Drag to explore'}[lang]);}


function openM04(){trainM04();}
function trainM04(){window.HUDHUDM04.open({lang,muted,onMute:value=>{if(muted!==value){muted=value;document.querySelector('#mute').click();}updateLabels();},onClose:()=>{$('world-view').focus({preventScroll:true});updateLabels();},onComplete:()=>{save();updateLabels();}});}
function openH06(){window.HUDHUDChallenges.choose('h06',lang,trainH06);}
function trainH06(){window.HUDHUDH06.open({lang,onClose:()=>{$('world-view').focus({preventScroll:true});updateLabels();},onComplete:()=>{save();updateLabels();}});}
function trainH07(){window.HUDHUDH07.open({lang,onClose:()=>{$('world-view').focus({preventScroll:true});updateLabels();},onComplete:()=>{save();updateLabels();}});}
const mosqueEntry=document.createElement('button');mosqueEntry.type='button';mosqueEntry.className='mosque-stage-marker';mosqueEntry.onclick=()=>travel('mosque');$('world-stage').append(mosqueEntry);
const mosqueMarkers=[];for(const area of Object.keys(mosqueKeys)){for(const key of mosqueKeys[area]){const b=document.createElement('button');b.type='button';b.className='mosque-stage-marker';b.dataset.area=area;b.dataset.stage=key;b.onclick=()=>travel(key);$('world-stage').append(b);mosqueMarkers.push(b);}}
const homeEntry=document.createElement('button');homeEntry.type='button';homeEntry.className='mosque-stage-marker';homeEntry.id='home-entry';homeEntry.onclick=()=>travel('home');$('world-stage').append(homeEntry);
const libraryEntry=document.createElement('button');libraryEntry.type='button';libraryEntry.id='library-entry';libraryEntry.className='mosque-stage-marker';libraryEntry.onclick=()=>travel('library');$('world-stage').append(libraryEntry);
const marketEntry=document.createElement('button');marketEntry.type='button';marketEntry.id='market-entry';marketEntry.className='mosque-stage-marker';marketEntry.onclick=()=>travel('south');$('world-stage').append(marketEntry);
const playEntry=document.createElement('button');playEntry.type='button';playEntry.id='play-entry';playEntry.className='mosque-stage-marker';playEntry.onclick=()=>travel('play');$('world-stage').append(playEntry);
const gardenEntry=document.createElement('button');gardenEntry.type='button';gardenEntry.id='garden-entry';gardenEntry.className='mosque-stage-marker';gardenEntry.onclick=()=>travel('garden');$('world-stage').append(gardenEntry);
const schoolEntry=document.createElement('button');schoolEntry.type='button';schoolEntry.id='school-entry';schoolEntry.className='mosque-stage-marker';schoolEntry.onclick=()=>travel('school');$('world-stage').append(schoolEntry);
const homeMarkers=[];for(const area of Object.keys(homeKeys))for(const key of homeKeys[area]){const b=document.createElement('button');b.type='button';b.className='mosque-stage-marker home-stage-marker'+(availableHomeTargets.includes(key)?'':' is-planned');b.dataset.area=area;b.dataset.stage=key;b.onclick=()=>travel(key);$('world-stage').append(b);homeMarkers.push(b);}
function updateHomeLabels(){
playEntry.hidden=scene!=='world';playEntry.textContent=homeNames[lang].play;playEntry.style.left=maps.world.nodes.play[0]+'px';playEntry.style.top=(maps.world.nodes.play[1]-80)+'px';
gardenEntry.hidden=scene!=='world';gardenEntry.textContent=t().garden;gardenEntry.style.left=maps.world.nodes.garden[0]+'px';gardenEntry.style.top=(maps.world.nodes.garden[1]-80)+'px';
schoolEntry.hidden=scene!=='world';schoolEntry.textContent=homeNames[lang].school;schoolEntry.style.left=maps.world.nodes.school[0]+'px';schoolEntry.style.top=(maps.world.nodes.school[1]-80)+'px';
marketEntry.hidden=scene!=='world';marketEntry.textContent=homeNames[lang].market;marketEntry.style.left=maps.world.nodes.south[0]+'px';marketEntry.style.top=(maps.world.nodes.south[1]-85)+'px';
libraryEntry.hidden=scene!=='world';libraryEntry.textContent=homeNames[lang].library;libraryEntry.style.left=maps.world.nodes.library[0]+'px';libraryEntry.style.top=(maps.world.nodes.library[1]-85)+'px';
homeEntry.hidden=scene!=='world';homeEntry.textContent=homeNames[lang].home;homeEntry.style.left=maps.world.nodes.home[0]+'px';homeEntry.style.top=(maps.world.nodes.home[1]-85)+'px';
const markerOffsets={
 l1:[-65,15],l2:[0,5],l3:[100,16],l4:[-140,-50],l5:[138,-92],
 l01:[-14,-90],l02:[-155,-185],l03:[-38,-113],l04:[-62,-98],
 shahada:[-42,-145],islamPillars:[-20,-53],l05:[0,-294],l06:[81,-90],l07:[71,-176],l08:[-60,-108],l09:[35,-88],
 mushafGuide:[-85,-25],tajwid:[-10,-50],l21:[36,-225],recitationSigns:[-34,-99],l11:[220,-238],l12:[46,-147],
 l13:[-224,-86],l15:[5,-274],l16:[-54,-137],l17:[60,-88],l18:[-12,-74],l19:[56,-84],l20:[195,-385],
 h10:[-90,-80],h11:[42,-213],h12:[15,-109],q11:[-51,-153],q12:[60,-65],q13:[174,-164],
 gamesCorner:[0,-112],h22:[-32,-135],h23:[134,-195],h01:[0,-112],h03:[-116,-44],guardSpeech:[40,-120],honorParents:[-153,-72],h19:[135,-42],h21:[-156,-18],truthfulWitness:[0,-95],stopBullying:[0,36],honestTrade:[0,42]};
for(const b of homeMarkers){const key=b.dataset.stage,p=maps[b.dataset.area].nodes[key],offset=markerOffsets[key]||[0,0];b.hidden=scene!==b.dataset.area;const [mx,my]=markerPoint(b.dataset.area,key,p,offset);b.style.left=mx+'px';b.style.top=my+'px';b.textContent=homeNames[lang][key]+(availableHomeTargets.includes(key)?'':' · '+orchardNames[lang].planned);}
if(homeKeys[scene]){$('world-title').textContent=homeNames[lang][scene];$('world-return').hidden=false;$('world-return').textContent=scene==='cooperation'?homeNames[lang].play:scene==='classroom'?homeNames[lang].school:scene==='giving'?homeNames[lang].market:(wingIds.includes(scene))?homeNames[lang].library:(['guests','family','hallway','kitchen','bedroom','bathroom'].includes(scene))?homeNames[lang].home:t().world;$('world-return').setAttribute('aria-label',$('world-return').textContent);gateHotspot.hidden=false;gateHotspot.style.left=Math.max(130,maps[scene].nodes.gate[0])+'px';gateHotspot.style.top=(maps[scene].nodes.gate[1]-15)+'px';gateHotspot.textContent=$('world-return').textContent;if(scene==='cooperation'){gateHotspot.style.left='160px';gateHotspot.style.top='575px';gateHotspot.textContent='← '+({ar:'الخروج إلى ساحة الألعاب',en:'Exit to playground',de:'Zum Spielplatz'}[lang]);}}
}
function updateLabels(){
 window.HUDHUDLibrary.update(scene,lang,homeNames[lang],travel);
 updateLabelsBase();updateHomeLabels();mosqueEntry.hidden=scene!=='world';mosqueEntry.textContent=mosqueNames[lang].mosque;mosqueEntry.style.left=maps.world.nodes.mosque[0]+'px';mosqueEntry.style.top=(maps.world.nodes.mosque[1]-85)+'px';for(const b of mosqueMarkers){const area=b.dataset.area,key=b.dataset.stage,p=maps[area].nodes[key];b.hidden=scene!==area;const [mx,my]=roomScale[area]?markerPoint(area,key,p,[0,0]):[p[0],p[1]-(area==="mosque"&&key==="m3"?Math.ceil(135*playerScale(area,p[1]))+18:25)];b.style.left=mx+'px';b.style.top=my+'px';b.textContent=mosqueNames[lang][key];if(area==='wudu'&&key==='m04'){
 const badge=document.createElement('span');
 badge.className='wudu-start-label';
 badge.textContent=mosqueNames[lang].wuduStart;
 b.prepend(badge);
}}
if(mosqueKeys[scene]){$('world-title').textContent=mosqueNames[lang][scene];$('world-return').hidden=false;$('world-return').textContent=scene==='mosque'?t().world:mosqueNames[lang].mosque;$('world-return').setAttribute('aria-label',$('world-return').textContent);gateHotspot.hidden=false;gateHotspot.style.left=Math.max(130,maps[scene].nodes.gate[0])+'px';gateHotspot.style.top=(maps[scene].nodes.gate[1]-15)+'px';gateHotspot.textContent=$('world-return').textContent;if(scene==='cooperation'){gateHotspot.style.left='160px';gateHotspot.style.top='575px';gateHotspot.textContent='← '+({ar:'الخروج إلى ساحة الألعاب',en:'Exit to playground',de:'Zum Spielplatz'}[lang]);}}updateContext();updateChallengeBadges();window.HUDHUDProgress?.refreshChecks();window.HUDHUDProgress?.render(scene,lang)}
function nearbyPlace(){
if(scene==='world'&&!route.length&&distance(pos,maps.world.nodes.play)<80)return 'play';
if(scene==='world'&&!route.length&&distance(pos,maps.world.nodes.school)<75)return 'school';
if(scene==='world'&&!route.length&&distance(pos,maps.world.nodes.library)<75)return 'library';
if(homeKeys[scene]){if(route.length)return null;return ['gate',...homeKeys[scene]].sort((a,b)=>distance(pos,maps[scene].nodes[a])-distance(pos,maps[scene].nodes[b])).find(k=>distance(pos,maps[scene].nodes[k])<80)||null;}
if(scene==='world'&&!route.length&&distance(pos,maps.world.nodes.home)<100)return 'home';
if(mosqueKeys[scene]){if(route.length)return null;return ['gate',...mosqueKeys[scene]].sort((a,b)=>distance(pos,maps[scene].nodes[a])-distance(pos,maps[scene].nodes[b])).find(k=>distance(pos,maps[scene].nodes[k])<100)||null;}if(scene==='world'&&!route.length&&distance(pos,maps.world.nodes.mosque)<100)return 'mosque';return nearbyPlaceBase();}
function updateContext(){
 updateNearbyAction();
 if(scene!=='world'&&!$('world-go').hidden){
  const b=$('world-go'),key=nearbyPlace();
  b.setAttribute('aria-label',b.textContent);
  b.textContent=(key==='gate'?{ar:'رجوع',de:'Zurück',en:'Back'}:{ar:window.HUDHUDPlayer.address("افتح","افتحي"),de:'Öffnen',en:'Open'})[lang];
 }else $('world-go').removeAttribute('aria-label');
}
function updateNearbyAction(){
if(scene==='world'&&nearbyPlace()==='play'){$('world-go').hidden=false;$('world-go').textContent=homeNames[lang].play;$('world-hint').hidden=true;return;}
if(scene==='world'&&nearbyPlace()==='school'){$('world-go').hidden=false;$('world-go').textContent=homeNames[lang].school;$('world-hint').hidden=true;return;}
if(scene==='world'&&nearbyPlace()==='south'){$('world-go').hidden=false;$('world-go').textContent=homeNames[lang].market;$('world-hint').hidden=true;return;}
if(scene==='world'&&nearbyPlace()==='library'){$('world-go').hidden=false;$('world-go').textContent=homeNames[lang].library;$('world-hint').hidden=true;return;}
if(homeKeys[scene]){const key=nearbyPlace(),b=$('world-go'),h=$('world-hint'),ready=(scene==='guests'&&['h22','h23'].includes(key))||key==='gate'||(scene==='play'&&key==='p2')||(scene==='cooperation'&&key==='p08')||(scene==='hallway'&&['h01','h03'].includes(key))||(scene==='family'&&['gamesCorner','honorParents','h19','guardSpeech','h21'].includes(key))||(scene==='home'&&['h1','h2','h3','h4','h5','h6'].includes(key))||(scene==='kitchen'&&['h06','h07'].includes(key))||(scene==='bathroom'&&['h14','h15','h16'].includes(key))||(scene==='bedroom'&&bedroomStages.includes(key))||(scene==='library'&&portals.includes(key))||(scene==='knowledge'&&['l01','l02','l03','l04'].includes(key))||(scene==='stories'&&['l17','l18','l19','l20','l21'].includes(key))||(scene==='inquiry'&&['l13','l15','l16'].includes(key))||(scene==='quran'&&['l11','mushafGuide','tajwid','recitationSigns','l12'].includes(key))||(scene==='faith'&&['islamPillars','shahada','l05','l06','l07','l08','l09'].includes(key))||(scene==='market'&&key==='q4')||(scene==='giving'&&key==='q13')||(scene==='school'&&key==='s1')||(scene==='classroom'&&key==='s03');b.hidden=!ready;if(ready)b.textContent=key==='gate'?(scene==='cooperation'?homeNames[lang].play:scene==='classroom'?homeNames[lang].school:scene==='giving'?homeNames[lang].market:(wingIds.includes(scene))?homeNames[lang].library:(['guests','family','hallway','kitchen','bedroom','bathroom'].includes(scene))?homeNames[lang].home:t().world):homeNames[lang][key];h.hidden=!key||ready;if(!h.hidden)h.textContent=homeNames[lang][key]+' · '+orchardNames[lang].planned;return;}
if(scene==='world'&&nearbyPlace()==='home'){$('world-go').hidden=false;$('world-go').textContent=homeNames[lang].home;$('world-hint').hidden=true;return;}
if(mosqueKeys[scene]){
 const key=nearbyPlace(),b=$('world-go');
 b.hidden=!key;
 if(key)b.textContent=mosqueNames[lang][key];
 $('world-hint').hidden=true;
 return;
}updateContextBase();if(scene==='world'&&nearbyPlace()==='mosque'){$('world-go').hidden=false;$('world-go').textContent=mosqueNames[lang].mosque;}}
function enter(event){profile={...event.detail,character:window.HUDHUDPlayer.resolve(event.detail.character)};lang=texts[profile.language]?profile.language:'de';muted=profile.muted;let d=read();if(['#l01','#l02','#l03'].includes(location.hash)){d={...d,scene:'knowledge',position:maps.knowledge.nodes[location.hash.slice(1)],facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l06'){d={...d,scene:'faith',position:maps.faith.nodes.l06,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l07'){d={...d,scene:'faith',position:maps.faith.nodes.l07,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l08'){d={...d,scene:'faith',position:maps.faith.nodes.l08,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l09'){d={...d,scene:'faith',position:maps.faith.nodes.l09,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l11'){d={...d,scene:'quran',position:maps.quran.nodes.l11,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l21'){d={...d,scene:'stories',position:maps.stories.nodes.l21,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l20'){d={...d,scene:'stories',position:maps.stories.nodes.l20,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l19'){d={...d,scene:'stories',position:maps.stories.nodes.l19,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l18'){d={...d,scene:'stories',position:maps.stories.nodes.l18,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l17'){d={...d,scene:'stories',position:maps.stories.nodes.l17,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l16'){d={...d,scene:'inquiry',position:maps.inquiry.nodes.l16,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l15'){d={...d,scene:'inquiry',position:maps.inquiry.nodes.l15,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l13'){d={...d,scene:'inquiry',position:maps.inquiry.nodes.l13,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#l12'){d={...d,scene:'quran',position:maps.quran.nodes.l12,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#recitationSigns'){d={...d,scene:'quran',position:maps.quran.nodes.recitationSigns,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#tajwid'){d={...d,scene:'quran',position:maps.quran.nodes.tajwid,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#mushafGuide'){d={...d,scene:'quran',position:maps.quran.nodes.mushafGuide,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#pillars'){d={...d,scene:'faith',position:maps.faith.nodes.islamPillars,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#shahada'){d={...d,scene:'faith',position:maps.faith.nodes.shahada,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#quran'){d={...d,scene:'quran',position:maps.quran.nodes.front,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#library'){d={...d,scene:'library',position:maps.library.nodes.entry,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}if(location.hash==='#games-corner'){d={...d,scene:'family',position:maps.family.nodes.gamesCorner,facing:'back'};history.replaceState(null,'',location.pathname+location.search)}done=Array.isArray(d?.completedSteps)&&d.completedSteps.includes('plant');watered=Array.isArray(d?.completedSteps)&&d.completedSteps.includes('watering');$('opening-screen').hidden=true;$('game-shell').hidden=true;$('world-screen').hidden=false;document.body.classList.remove('opening-active');document.body.classList.add('world-active');facing=['front','right','back','left'].includes(d?.facing)?d.facing:'front';walkFrame=1;lastFrame='';displayDirection=directions.indexOf(facing)*2;strideDistance=0;loadSmooth(profile.character==='girl'?'girl':'boy');
const characterFrames=walkFrames[profile.character==='girl'?'girl':'boy'];
$('world-avatar-image').src=characterFrames[facing][walkFrame];

applyWardrobe();active=true;if(!tutorialShown){try{tutorialShown=localStorage.getItem('hudhud-map-help-v1')==='seen';}catch{}}if(!tutorialShown){tutorialUntil=Date.now()+6500;tutorialShown=true;try{localStorage.setItem('hudhud-map-help-v1','seen');}catch{}}const s=d?.scene==='worship'?'seasons':d&&maps[d.scene]?d.scene:'world';scene=s;const outdatedGarden=s==='garden'&&d?.gardenLayout!==2;
const outdatedMosqueWing=s==='seasons'&&(d?.scene==='worship'||d?.navigationVersion!==navigationSaveVersion);
const savedPosition=Array.isArray(d?.position)&&d.position.length===2&&d.position.every(Number.isFinite);
const v=savedPosition&&!outdatedGarden&&!outdatedMosqueWing?d.position:maps[s].nodes[maps[s].spawn];setScene(s,v);$('world-view').focus({preventScroll:true});}
function applyWardrobe(){
 if(!profile)return;
 const avatar=$('world-avatar'),wardrobe=window.HUDHUDWardrobe;
 const character=profile.character,art=wardrobe?.walkArt(character,facing);
 const request=++dressedRequest;
 dressedWalk=null;
 lastDressedFrame='';
 avatar.classList.remove('world-avatar-dressed-ready');
 avatar.classList.toggle('world-avatar-dressed',Boolean(art));
 $('world-avatar-image').src=art||walkFrames[character][facing][walkFrame];
 lastFrame='';
 if(!art)return;
 window.HUDHUDWardrobeWalk?.prepare(wardrobe,character).then(walk=>{
  if(request!==dressedRequest||!walk)return;
  dressedWalk=walk;
  drawDressed(route.length>0&&!document.querySelector("dialog[open]"));
  avatar.classList.add('world-avatar-dressed-ready');
 }).catch(()=>{});
}
window.addEventListener('hudhud:wardrobe-change',applyWardrobe);
window.addEventListener('hudhud:completion',()=>{
 if(active){window.HUDHUDProgress.render(scene,lang);if(inLibrary(scene))window.HUDHUDLibrary.update(scene,lang,homeNames[lang],travel)}
});
window.addEventListener('hudhud:rename',e=>{if(profile)profile.name=e.detail.name;});
for(const id of ['bird','sky'])window.addEventListener('hudhud:'+id+'-progress',()=>window.HUDHUDProgress?.mark(id));
window.addEventListener('hudhud:profile-ready',enter);window.addEventListener('hudhud:resume',enter);
$('world-return').onclick=()=>{if(scene==='world')return;drag=null;travel('gate');$('world-view').focus({preventScroll:true});};
$('world-go').onclick=()=>{const key=nearbyPlace();if(key)travel(key);};$('world-hotspot').onclick=()=>travel(maps[scene].goal);
$('world-map').onclick=()=>{
 $('overview-title').textContent=$('world-title').textContent;
 if(scene==='library')$('overview-title').textContent=homeNames[lang].library;
 $('overview-art').src=maps[scene].art;const keys=scene==='library'?[...portals,'gate']:homeKeys[scene]?['gate',...homeKeys[scene]]:scene==='world'?['home','library','mosque','school','south','play','plaza','garden']:scene==='orchard'?['gate','g01','g02','g03','g04']:mosqueKeys[scene]?['gate',...mosqueKeys[scene]]:['gate',...regionKeys];$('destinations').replaceChildren(...keys.map(key=>{const b=document.createElement('button');b.type='button';b.textContent=homeKeys[scene]?homeNames[lang][key]+(key!=='gate'&&!availableHomeTargets.includes(key)?' · '+orchardNames[lang].planned:''):scene==='orchard'?orchardNames[lang][key]:mosqueKeys[scene]?mosqueNames[lang][key]:t()[key];b.dataset.destination=key;b.onclick=()=>{$('world-overview').close();travel(key);};return b;}));window.HUDHUDProgress?.refreshChecks();$('world-overview').showModal();placeOverview();};
function placeOverview(){
 const box=$('destinations'),w=box.clientWidth,h=box.clientHeight;
 if(!w||!h)return;
 const used=[];
 for(const b of box.children){
  const key=b.dataset.destination;
  const [x,y]=roomLabels[scene]?.[key]||maps[scene].nodes[key]||[+b.dataset.x||768,+b.dataset.y||512];
  const a=b.offsetWidth/2,c=b.offsetHeight/2;
  const px=clamp(x*w/1536,a+2,w-a-2),py=clamp(y*h/1024,c+2,h-c-2);
  let best=Infinity,point=[px,py];
  for(let i=0;i<1000;i++){
   const r=5*Math.sqrt(i)*2,u=clamp(px+r*Math.cos(i*2.4),a+2,w-a-2),v=clamp(py+r*Math.sin(i*2.4),c+2,h-c-2);
   if(used.some(([X,Y,A,C])=>Math.abs(X-u)<A+a+4&&Math.abs(Y-v)<C+c+4))continue;
   const d=Math.hypot(u-px,v-py);
   if(d<best){point=[u,v];best=d}
   if(r>best+14)break;
  }
  used.push([...point,a,c]);b.style.left=point[0]+'px';b.style.top=point[1]+'px';
 }
}
new MutationObserver(placeOverview).observe($('destinations'),{childList:true});
window.addEventListener('resize',()=>{if($('world-overview').open)placeOverview()});
$('world-quran55').onclick=()=>{$('world-settings').close();window.HUDHUDMUSHAFGUIDE.open({lang,onClose:()=>updateLabels(),onComplete:()=>{save();updateLabels()}})};
$('world-menu').onclick=()=>{updateLabels();$('world-settings').showModal();};document.querySelectorAll('.close-world-dialog').forEach(b=>b.onclick=()=>b.closest('dialog').close());
window.addEventListener('hudhud:language-change',event=>{
 const next=event.detail?.language;
 if(!Object.hasOwn(texts,next)||next===lang)return;
 lang=next;
 if(profile)profile.language=next;
 if(active)updateLabels();
});
document.querySelectorAll('[data-world-lang]').forEach(b=>b.onclick=()=>{
 document.querySelector('[data-lang="'+b.dataset.worldLang+'"]')?.click();
});
$('world-sound').onclick=()=>{muted=!muted;document.querySelector('#mute').click();updateLabels();if(!muted)ping();};
$('world-home').onclick=()=>{save();active=false;sceneRequest++;route=[];onArrival=null;$('world-settings').close();$('world-screen').hidden=true;document.body.classList.remove('world-active');document.body.classList.add('opening-active');$('opening-screen').hidden=false;$('game-shell').hidden=true;document.querySelector('[data-opening-lang="'+lang+'"]').click();window.scrollTo(0,0);};
function showPathHint(p){
 const dot=document.createElement('i');dot.className='hh-path-hint';
 const left=p[0]-(camera.x),top=p[1]-camera.y;
 dot.style.left=clamp(left*scale,24,view.clientWidth-24)+'px';
 dot.style.top=clamp(top*scale,19,view.clientHeight-19)+'px';
 view.querySelector('.hh-path-hint')?.remove();view.append(dot);
 dot.animate([{opacity:1,scale:1},{opacity:0,scale:matchMedia('(prefers-reduced-motion: reduce)').matches?1:1.55}],{duration:400}).onfinish=()=>dot.remove();
}
const view=$('world-view');
const edgeButton=document.createElement('button'),edgeList=document.createElement('dialog');
edgeButton.id='hh-edge';edgeButton.type='button';edgeButton.hidden=true;
edgeList.id='hh-places';document.body.append(edgeList);view.append(edgeButton);
let clipped=[],edgeHeld=false,edgeStamp='';
edgeButton.addEventListener('pointerdown',()=>edgeHeld=true);
for(const ev of ['pointerup','pointercancel','lostpointercapture'])edgeButton.addEventListener(ev,()=>edgeHeld=false);
edgeButton.onclick=()=>{
 const owner=scene;edgeList.replaceChildren();edgeList.dir=lang==='ar'?'rtl':'ltr';
 function add(text,cb){const b=document.createElement('button');b.textContent=text;b.onclick=cb;edgeList.append(b)}
 add(({ar:'إغلاق',en:'Close',de:'Schließen'})[lang],()=>edgeList.close());
 for(const b of clipped){
   const label=b.textContent.trim()||b.getAttribute('aria-label')||b.title;
   if(label)add(label,()=>{edgeList.close();if(owner===scene&&!b.hidden)b.click()});
 }
 edgeList.showModal()
};
function updateEdges(){
 if(edgeHeld||edgeList.open||!active)return;
 const stamp=[scene,lang,Math.round(camera.x),Math.round(camera.y),scale,view.clientWidth,view.clientHeight,Math.round(pos[0]),Math.round(pos[1]),Math.round(displayScale*100)].join('/');
 if(edgeStamp===stamp)return;edgeStamp=stamp;
 const v=view.getBoundingClientRect(),a=$('world-avatar').getBoundingClientRect();
 const boxes=[];clipped=[];
 for(const b of $('world-stage').querySelectorAll('button:not([hidden])')){
   const r=b.getBoundingClientRect();if(!r.width||!r.height)continue;
   if(r.left<v.left-1||r.top<v.top-1||r.right>v.right+1||r.bottom>v.bottom+1){
     if(b.textContent.trim()||b.title||b.getAttribute('aria-label'))clipped.push(b)
   }
   boxes.push(r)
 }
 edgeButton.hidden=!clipped.length;
 if(!clipped.length)return;
 const label=({ar:'وجهات خارج الشاشة',en:'Off-screen places',de:'Weitere Ziele'})[lang];
 edgeButton.setAttribute('aria-label',label);edgeList.setAttribute('aria-label',label);
 edgeButton.textContent='↗ '+clipped.length.toLocaleString(lang==='ar'?'ar-EG':lang);
 const clear=(x,y,b)=>x+64<b.left||x>b.right||y+50<b.top||y>b.bottom;
 const fits=(x,y)=>clear(x,y,a)&&boxes.every(b=>clear(x,y,b));
 let target;
 for(let y=v.top+5;y+51<v.bottom&&!target;y+=12)for(const x of [v.right-69,v.left+5])if(fits(x,y)){target=[x,y];break}
 if(!target)target=[a.left+a.width/2>v.left+v.width/2?v.left+5:v.right-69,v.top+5];
 edgeButton.style.left=target[0]-v.left+'px';edgeButton.style.top=target[1]-v.top+'px'
}

view.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:camera.x,cy:camera.y,moved:false};view.setPointerCapture(e.pointerId);});view.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>9)drag.moved=true;if(drag.moved){following=false;camera.x=drag.cx-(e.clientX-drag.x)/scale;camera.y=drag.cy-(e.clientY-drag.y)/scale;renderCamera();}});view.addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;if(!drag.moved){const bounds=view.getBoundingClientRect(),p=[camera.x+(e.clientX-bounds.left)/scale,camera.y+(e.clientY-bounds.top)/scale],n=nearest(p);if(n&&n.d<=Math.max(28,16/scale)){move(n.p);if(!route.length)showPathHint(n.p)}else if(n)showPathHint(n.p);}drag=null;});view.addEventListener('pointercancel',()=>drag=null);
view.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const dx=e.key==='ArrowLeft'?-80:e.key==='ArrowRight'?80:0,dy=e.key==='ArrowUp'?-80:e.key==='ArrowDown'?80:0;move([pos[0]+dx,pos[1]+dy]);}});
let discoveryText;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
discoveryText={
 ar:{title:'من بذرة إلى زهرة',actions:[(isGirl?"المسي البذرة":"المس البذرة"),(isGirl?"المسي النبتة":"المس النبتة"),'لنكتشف المزيد'],states:['بذرة','نبتة صغيرة','زهرة'],loading:'لحظة…',failed:(isGirl?"أعيدي المحاولة":"أعد المحاولة")},
 de:{title:'Vom Samen zur Blüte',actions:['Berühre den Samen','Berühre die Pflanze','Weiter entdecken'],states:['Samen','Junge Pflanze','Blüte'],loading:'Einen Moment…',failed:'Erneut versuchen'},
 en:{title:'From seed to flower',actions:['Touch the seed','Touch the plant','Keep exploring'],states:['Seed','Young plant','Flower'],loading:'One moment…',failed:'Try again'}
};
});

const plantArt=['assets/plant/seed.webp','assets/plant/sprout.webp','assets/plant/flower.webp'];
let plantStage=0,plantBusy=false,plantTimer=0,plantSession=0;
function chapterOptions(){return {watered,seedDone:done,onWater:()=>{watered=true;save();window.HUDHUDProgress?.mark('watering');updateLabels();},onSeed:openPlant};}
function openWatering(){window.HUDHUDPlantChapter.start(lang,'water',chapterOptions());}
window.addEventListener('hudhud:plant-progress',()=>{if(active)updateLabels();});
function openPlant(){
 clearTimeout(plantTimer);plantSession++;plantStage=0;plantBusy=true;
 const c=discoveryText[lang],body=$('plant-body');
 $('plant-dialog').classList.add('plant-discovery');$('plant-title').textContent=c.title;
 body.innerHTML='<button class="plant-scene" type="button" disabled><span class="plant-painting"></span></button><footer class="plant-controls"><div class="plant-progress" aria-hidden="true"><span></span><span></span><span></span></div><p class="plant-status" role="status" aria-live="polite"></p><button type="button" class="plant-action" disabled></button></footer>';
 const painting=body.querySelector('.plant-painting');
 plantArt.forEach((src,i)=>{const img=new Image();img.src=src;img.alt='';img.className='plant-frame';img.dataset.frame=i;painting.append(img);});
 body.querySelector('.plant-scene').onclick=advancePlant;body.querySelector('.plant-action').onclick=advancePlant;
 $('plant-dialog').showModal();renderPlant();loadPlantArt();
}
async function loadPlantArt(){
 const session=plantSession,c=discoveryText[lang];plantBusy=true;renderPlant();
 try{
  await Promise.all([...$('plant-body').querySelectorAll('img')].map(img=>img.decode()));
  if(session!==plantSession||!$('plant-dialog').open)return;
  plantBusy=false;renderPlant();
 }catch{
  if(session!==plantSession||!$('plant-dialog').open)return;
  const button=$('plant-body').querySelector('.plant-action');button.disabled=false;button.textContent=c.failed;button.onclick=loadPlantArt;
 }
}
function renderPlant(){
 const body=$('plant-body'),c=discoveryText[lang];
 body.querySelectorAll('.plant-frame').forEach((img,i)=>img.classList.toggle('is-current',i===plantStage));
 body.querySelectorAll('.plant-progress span').forEach((dot,i)=>dot.classList.toggle('is-current',i<=plantStage));
 const sceneButton=body.querySelector('.plant-scene'),action=body.querySelector('.plant-action');
 sceneButton.disabled=plantBusy||plantStage===2;sceneButton.setAttribute('aria-label',c.actions[plantStage]);
 action.disabled=plantBusy;action.textContent=plantBusy?c.loading:c.actions[plantStage];action.onclick=advancePlant;
 body.querySelector('.plant-status').textContent=c.states[plantStage];
 $('plant-dialog').dataset.stage=plantStage;
}
function advancePlant(){
 if(plantBusy)return;
 if(plantStage===2){$('plant-dialog').close();openWatering();return;}
 plantStage++;plantBusy=true;renderPlant();
 const session=plantSession;
 plantTimer=setTimeout(()=>{
  if(session!==plantSession||!$('plant-dialog').open)return;
  plantBusy=false;
  if(plantStage===2){done=true;save();window.HUDHUDProgress?.mark('plant');updateLabels();}
  renderPlant();
 },matchMedia('(prefers-reduced-motion: reduce)').matches?0:950);
}
$('plant-dialog').addEventListener('close',()=>{plantSession++;clearTimeout(plantTimer);plantBusy=false;});
window.addEventListener('resize',resize);document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});window.addEventListener('pagehide',save);requestAnimationFrame(tick);

function updateChallengeBadges(){
 if(!window.HUDHUDChallenges)return;
 for(const b of [...orchardMarkers,...mosqueMarkers,...homeMarkers]){
  b.querySelector('.hc-complete-label')?.remove();
  const id=b.dataset.stage;if(!['g04','g01','h06'].includes(id))continue;
  const label=HUDHUDChallenges.status(id,lang);if(label){const n=document.createElement('span');n.className='hc-complete-label';n.textContent=label;b.append(n);}
 }
}
window.addEventListener('hudhud:challenge-progress',()=>{if(active)updateChallengeBadges();});

// Read-only snapshot aids QA without mutating game state.
function replayPage(id,area,challenge=false){
 const group=id==='n02'?'world':mosqueKeys[area]?'mosque':null;
 if(group&&!HUDHUDResources.ready(group))return HUDHUDResources.use(group,()=>replayPage(id,area,challenge),null,lang);
 const map=maps[area],point=map.nodes[id]||map.nodes[map.spawn]||map.nodes.gate||Object.values(map.nodes)[0];
 if(scene!==area||route.length)setScene(area,point);
 const o={lang,character:profile.character,muted,stage:id,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true})},onComplete:updateLabels};
 if(challenge&&['g01','g04','h06','m04'].includes(id))return HUDHUDChallenges.open(id,o);
 o.challenge=challenge;
 if(area==='seasons')return window.HUDHUDSeasons.replay(id,lang);
 if(['m23','m24','m30','m27','m28'].includes(id))return window.HUDHUDPrayerLesson.open(id,{...o,title:HUDHUDBook.data(id,lang).title});
 if(id==='bird'||id==='sky')return window[id==='bird'?'HUDHUDBird':'HUDHUDSky'].open(lang);
 if(id==='plant')return openPlant();
 if(['watering','sun','soil','needs'].includes(id))return window.HUDHUDPlantChapter.start(lang,id==='watering'?'water':id,chapterOptions());
 if(id==='h16')o.lesson=window.HUDHUDPersonalHygiene;
 const api=({h10:'H11',h14:'Bathroom',h15:'BathroomClean',h16:'BathroomClean',h21:'Tasks',h22:'Visit',h23:'Guests',guardSpeech:'Speech',honorParents:'Parents',shahada:'Shahada',islamPillars:'Pillars'})[id]||id.toUpperCase();
 window['HUDHUD'+api].open(o);
}
window.HUDHUDWorld={replayPage,art:area=>maps[area].art,refresh:updateLabels,getState:()=>({active,scene,position:[...pos],moving:route.length>0,facing,completed:done,camera:{...camera},scale,playerScale:playerScale(scene,pos[1]),navigationVersion:navigation.version,occluders:occlusionItems.filter(x=>!x.node.hidden).map(x=>x.id)})};
})();




