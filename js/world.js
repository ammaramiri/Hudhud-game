'use strict';
(()=>{
const $=id=>document.getElementById(id),KEY='hudhud-mobile-world-v1';
const navigationSaveVersion=5;
const maps={
 world:{art:'assets/world/neighborhood-v3.webp',nodes:{home:[262,671],south:[595,813],play:[1080,738],garden:[1340,507],school:[1016,291],mosque:[602,278],library:[272,437],tree:[453,473],plaza:[762,489]},edges:[['home','south'],['south','play'],['play','garden'],['garden','school'],['school','mosque'],['mosque','library'],['library','tree'],['tree','plaza'],['plaza','garden'],['south','plaza']],spawn:'home',goal:'garden'},
 garden:{art:'assets/world/garden-hub-v2.webp',nodes:{gate:[770,850],lower:[770,680],bottom:[770,515],left:[660,445],upper:[770,370],right:[885,445],orchardTurn:[590,340],orchard:[480,265],waterTurn:[1040,375],water:[1285,365],lookoutTurn:[450,640],lookout:[280,535],sharedTurn:[1080,670],shared:[1240,650]},edges:[['gate','lower'],['lower','bottom'],['bottom','left'],['left','upper'],['upper','right'],['right','bottom'],['left','orchardTurn'],['orchardTurn','orchard'],['right','waterTurn'],['waterTurn','water'],['lower','lookoutTurn'],['lookoutTurn','lookout'],['lower','sharedTurn'],['sharedTurn','shared']],spawn:'gate',goal:'orchard'}
};
maps.orchard={art:'assets/world/orchard-g1-v1.webp',nodes:{gate:[770,935],entry:[770,780],center:[770,690],west:[500,650],g04:[365,660],northwest:[590,430],g01:[400,315],northeast:[910,425],g02:[1100,340],east:[1030,650],g03:[1200,730]},edges:[['gate','entry'],['entry','center'],['center','west'],['west','g04'],['west','northwest'],['northwest','g01'],['northwest','northeast'],['northeast','g02'],['northeast','east'],['east','center'],['east','g03']],spawn:'gate',goal:'g04'};

maps.mosque={art:'assets/world/mosque-hub-v3.webp?v=0.37.71',nodes:{gate:[770,945],entry:[770,810],door:[770,650],center:[770,510],m1:[620,795],m3:[780,360],left:[480,365],wuduDoor:[350,405],m2:[255,530],right:[1050,440],learnDoor:[1120,520],m4:[1290,560],upperRight:[1070,280],m5:[1260,245]},edges:[['gate','entry'],['entry','door'],['entry','m1'],['door','center'],['center','m3'],['m3','left'],['left','wuduDoor'],['wuduDoor','m2'],['center','right'],['right','learnDoor'],['learnDoor','m4'],['right','upperRight'],['upperRight','m5']],spawn:'gate',goal:'m2'};
maps.seasons={art:'assets/world/mosque-seasons.webp?v=0.37.71',spawn:'gate',goal:'ramadan'};
maps.wudu={art:'assets/world/wudu-m2-v1.webp',nodes:{gate:[770,945],entry:[770,780],center:[770,550],left:[460,420],m04:[360,350],upper:[770,360],m05:[770,280],right:[1050,440],m06:[1200,360],lowerRight:[1090,650],m07:[1220,660],lowerLeft:[450,650],m08:[310,650]},edges:[['gate','entry'],['entry','center'],['center','left'],['left','m04'],['center','upper'],['upper','m05'],['center','right'],['right','m06'],['center','lowerRight'],['lowerRight','m07'],['center','lowerLeft'],['lowerLeft','m08']],spawn:'gate',goal:'m04'};
maps.home={art:'assets/world/home-hub-v1.webp',spawn:'gate',goal:'h2'};
maps.bedroom={art:'assets/world/bedroom-h3-v2.webp',spawn:'gate',goal:'h11'};
maps.bathroom={art:'assets/world/bathroom-h4-perspective.webp',spawn:'gate',goal:'h14'};
maps.kitchen={art:'assets/world/kitchen-h2-v1.webp',spawn:'gate',goal:'h06'};
maps.library={art:'assets/world/library-hub-v1.webp',spawn:'gate',goal:'l2'};
maps.knowledge={art:'assets/world/knowledge-l1-v1.webp',spawn:'gate',goal:'l04'};
maps.quran={art:'assets/l10/quran-room-v1.webp',spawn:'gate',goal:'l10'};
maps.faith={art:'assets/world/faith-l2-v1.webp',spawn:'gate',goal:'l05'};
maps.market={art:'assets/world/market-q-v1.webp',spawn:'gate',goal:'q4'};
maps.giving={art:'assets/world/giving-q4-v1.webp',spawn:'gate',goal:'q13'};
maps.school={art:'assets/world/school-s-v1.webp',spawn:'gate',goal:'s1'};
maps.classroom={art:'assets/world/classroom-s1-v1.webp',spawn:'gate',goal:'s03'};
maps.play={art:'assets/world/playground-p-v1.webp',spawn:'gate',goal:'p2'};
maps.cooperation={art:'assets/world/cooperation-p2-v1.webp',spawn:'gate',goal:'p08'};
const quranStage='l10';
const homeKeys={play:['p1','p2'],cooperation:['p05','p06','p07','p08'],school:['s1','s2','s3','s4','s5','truthfulWitness','stopBullying'],classroom:['s01','s02','s03','s04'],market:['q1','q2','q3','q4','wealthZakat','honestTrade'],giving:['q11','q12','q13'],home:['h1','h2','h3','h4','h5','h6','guardSpeech','honorParents'],bathroom:['h14','h15','h16'],bedroom:['h10','h11','h12'],kitchen:['h06','h07','h09'],library:['l1','l2','l3','l4','l5'],knowledge:['l01','l02','l03','l04'],faith:['l05','l06','l07','l08','l09','shahada'],quran:[quranStage,'l11','l12','recitationSigns']};
const bedroomStages=window.HUDHUDH11?.playable || [];
const availableHomeTargets=['h2','h3','h4','h14','h15','h16','h06','l1','l2','l3','l04','l05','q4','q13','s1','s03','p2','p08',quranStage,...bedroomStages];
const homeNames={
 ar:{home:'البيت',kitchen:'المطبخ والمائدة',h1:'المدخل وممر الغرف',h2:'المطبخ والمائدة',h3:'غرفة النوم والملابس',h4:'الحمّام',bathroom:'الحمّام',h14:'آداب دخول الحمّام والخروج منه',h15:'أترك الحمّام نظيفاً',h16:'أعتني بنظافتي',h5:'غرفة الأسرة',h6:'ركن العناية والزيارة',h06:'آداب الطعام والشراب',h07:'أحافظ على نعمة الطعام',h09:'أساعد أسرتي في المطبخ',gate:'رجوع'},
 de:{home:'Zuhause',kitchen:'Küche und Esstisch',h1:'Eingang und Flur',h2:'Küche und Esstisch',h3:'Schlafzimmer und Kleidung',h4:'Badezimmer',bathroom:'Badezimmer',h14:'Benehmen im Bad',h15:'Ich hinterlasse das Bad sauber',h16:'Ich pflege mich',h5:'Familienzimmer',h6:'Pflege und Besuch',h06:'Essen und Trinken',h07:'Ich gehe sorgsam mit Essen um',h09:'Ich helfe in der Küche',gate:'Zurück'},
 en:{home:'Home',kitchen:'Kitchen and dining',h1:'Entrance and hallway',h2:'Kitchen and dining',h3:'Bedroom and clothes',h4:'Bathroom',bathroom:'Bathroom',h14:'Bathroom manners',h15:'I leave the bathroom clean',h16:'I take care of my hygiene',h5:'Family room',h6:'Care and visits',h06:'Eating and drinking manners',h07:'I make good use of food',h09:'I help my family in the kitchen',gate:'Back'}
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
  homeNames[language][quranStage]=window.HUDHUDL10.title(language);
  const planned = {
    ar:['القرآن كتاب الله','أتأمل معنى قصيراً'],
    en:['The Quran is the Book of Allah','I reflect on a short meaning'],
    de:['Der Koran ist Allahs Buch','Ich denke über eine kurze Bedeutung nach']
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
 ar:{guardSpeech:'أحفظ لساني',honorParents:'أبرّ والديّ',truthfulWitness:'أقول ما رأيت',honestTrade:'أبيع بأمانة',stopBullying:'أتعامل مع السخرية',l02:'أعبد الله وحده'},
 de:{guardSpeech:'Ich achte auf meine Worte',honorParents:'Ich bin gut zu meinen Eltern',truthfulWitness:'Ich sage, was ich gesehen habe',honestTrade:'Ich verkaufe ehrlich',stopBullying:'Ich reagiere auf Spott',l02:'Ich bete Allah allein an'},
 en:{guardSpeech:'I watch what I say',honorParents:'I treat my parents well',truthfulWitness:'I say what I saw',honestTrade:'I sell honestly',stopBullying:'I respond to mocking',l02:'I worship Allah alone'}
};
for(const language of Object.keys(conductTitles)) Object.assign(homeNames[language],conductTitles[language]);
const navigation=window.HUDHUDNavigation;
navigation.configure(maps);
const mosqueNames={ar:{mosque:'المسجد',wudu:'موضع الوضوء',m1:'آداب المسجد',m2:'موضع الوضوء',m3:'قاعة الصلاة',m5:'ساحة المواسم',seasons:'ساحة المواسم',ramadan:'رمضان',eidFitr:'عيد الفطر',hajj:'الحج',eidAdha:'عيد الأضحى',m04:'كيف أتوضأ؟',wuduStart:'ابدأ هنا',m05:'أراجع وضوئي',m06:'متى أحتاج إلى وضوء؟',m07:'لا أسرف في ماء الوضوء',m08:'التيمم',m32:'مبطلات الوضوء',gate:'رجوع'},de:{mosque:'Moschee',wudu:'Waschbereich',m1:'Verhalten in der Moschee',m2:'Waschbereich',m3:'Gebetssaal',m5:'Festzeiten-Hof',seasons:'Festzeiten-Hof',ramadan:'Ramadan',eidFitr:'Eid al-Fitr',hajj:'Hadsch',eidAdha:'Eid al-Adha',m04:'Wie mache ich Wudu?',wuduStart:'Hier starten',m05:'Wudu überprüfen',m06:'Wann brauche ich Wudu?',m07:'Wasser sparen',m08:'Tayammum',m32:'Was das Wudu ungültig macht',gate:'Zurück'},en:{mosque:'Mosque',wudu:'Wudu area',m1:'Mosque manners',m2:'Wudu area',m3:'Prayer hall',m5:'Seasonal courtyard',seasons:'Seasonal courtyard',ramadan:'Ramadan',eidFitr:'Eid al-Fitr',hajj:'Hajj',eidAdha:'Eid al-Adha',m04:'How do I make wudu?',wuduStart:'Start here',m05:'Review my wudu',m06:'When do I need wudu?',m07:'Save wudu water',m08:'Tayammum',m32:'What breaks wudu',gate:'Back'}};
const mosqueWingEntrances={wudu:'m2',seasons:'m5'};
const mosqueKeys={seasons:['ramadan','eidFitr','hajj','eidAdha'],mosque:['m1','m2','m3','m5'],wudu:['m04','m05','m06','m32','m07','m08']};

const orchardNames={ar:{g01:'رحلة النبتة',g02:'حماية النبات',g03:'الحصاد والمشاركة',g04:'الله خالق كل شيء',planned:'قيد الإعداد',gate:'الحديقة'},de:{g01:'Die Reise der Pflanze',g02:'Pflanzen schützen',g03:'Ernten und teilen',g04:'Allah hat alles erschaffen',planned:'In Vorbereitung',gate:'Garten'},en:{g01:'Plant journey',g02:'Protect plants',g03:'Harvest and share',g04:'Allah created everything',planned:'In preparation',gate:'Garden'}};
const texts={
ar:{mainMap:'العودة إلى الخريطة الرئيسية',world:'الحيّ',garden:'الحديقة',home:'البيت',south:'السوق',play:'ساحة الألعاب',school:'المدرسة',mosque:'المسجد',library:'المكتبة',plaza:'الساحة',gate:'بوابة الحيّ',center:'وسط الحديقة',west:'الممر',sky:'منصة المراقبة',plant:'النبتة',animals:'سقي العصفور',craft:'ركن النجارة',walk:'اضغط على الطريق لتمشي. اسحب لتستكشف.',goGarden:'إلى الحديقة',goPlant:'إلى النبتة',goExit:'العودة إلى الحيّ',moving:'نتجه إلى {place}…',enter:'دخول الحديقة',explore:'استكشف الحديقة.',map:'خريطة المكان',settings:'الإعدادات',back:'الصفحة الأولى',mute:'كتم الصوت',unmute:'تشغيل الصوت',recenter:'إلى شخصيتي',close:'إغلاق',order:'رتّب مراحل نمو النبتة',instruction:'اضغط على الصور من البداية إلى النهاية.',try:'جرّب مرحلة أخرى. ما الذي يأتي أولاً؟',success:'الله خلق النبات وجعل له نمواً.',earned:'أكملت نشاط النبتة',returnGarden:'العودة إلى الحديقة',replay:'ألعب مرة أخرى',names:['بذرة','نبتة صغيرة','نبتة نامية','نبات مكتمل'],save:'تعذّر الحفظ. يبقى تقدمك خلال هذه الزيارة.'},
de:{mainMap:'Zurück zur Hauptkarte',world:'Das Viertel',garden:'Der Garten',home:'Zuhause',south:'Markt',play:'Spielplatz',school:'Schule',mosque:'Moschee',library:'Bücherei',plaza:'Platz',gate:'Zum Viertel',center:'Gartenmitte',west:'Weg',sky:'Aussichtsbank',plant:'Pflanze',animals:'Wasser für den Spatz',craft:'Werkbank',walk:'Tippe auf den Weg. Ziehe, um dich umzusehen.',goGarden:'Zum Garten',goPlant:'Zur Pflanze',goExit:'Zurück ins Viertel',moving:'Auf dem Weg: {place}…',enter:'Garten betreten',explore:'Erkunde den Garten.',map:'Ortskarte',settings:'Einstellungen',back:'Zum Startbildschirm',mute:'Ton ausschalten',unmute:'Ton einschalten',recenter:'Meine Figur',close:'Schließen',order:'Ordne das Pflanzenwachstum',instruction:'Tippe die Bilder in der richtigen Reihenfolge an.',try:'Versuche eine andere Phase. Was kommt zuerst?',success:'Allah hat die Pflanzen erschaffen und lässt sie wachsen.',earned:'Pflanzenaufgabe geschafft',returnGarden:'Zurück zum Garten',replay:'Noch einmal spielen',names:['Samen','Keimling','Junge Pflanze','Blühende Pflanze'],save:'Speichern nicht möglich. Dein Fortschritt bleibt für diesen Besuch.'},
en:{mainMap:'Back to the main map',world:'Neighbourhood',garden:'Garden',home:'Home',south:'Market',play:'Playground',school:'School',mosque:'Mosque',library:'Library',plaza:'Square',gate:'To the neighbourhood',center:'Garden centre',west:'Path',sky:'Lookout bench',plant:'Plant',animals:'Water for the sparrow',craft:'Workbench',walk:'Tap the path to walk. Drag to look around.',goGarden:'To the garden',goPlant:'To the plant',goExit:'Back to the neighbourhood',moving:'Walking to {place}…',enter:'Enter the garden',explore:'Explore the garden.',map:'Area map',settings:'Settings',back:'Opening screen',mute:'Mute sound',unmute:'Turn sound on',recenter:'My character',close:'Close',order:'Order the plant’s growth',instruction:'Tap the pictures from first to last.',try:'Try another stage. What comes first?',success:'Allah created plants and made them grow.',earned:'Plant activity complete',returnGarden:'Back to the garden',replay:'Play again',names:['Seed','Seedling','Growing plant','Flowering plant'],save:'Saving is unavailable. Progress stays for this visit.'}
};
const regionKeys=['orchard','water','lookout','shared'];
const regionNames={ar:{orchard:'البستان',water:'الماء والعناية',lookout:'مرصد الطبيعة',shared:'المساحة المشتركة'},de:{orchard:'Obstgarten',water:'Wasser und Pflege',lookout:'Naturbeobachtung',shared:'Gemeinschaftsplatz'},en:{orchard:'Orchard',water:'Water and care',lookout:'Nature lookout',shared:'Shared garden'}};
for(const language of Object.keys(regionNames))Object.assign(texts[language],regionNames[language]);
const walkFrames={"boy": {"front": ["assets/walk-directional/boy-front-0.webp?v=0.38.0", "assets/walk-directional/boy-front-1.webp?v=0.38.0", "assets/walk-directional/boy-front-2.webp?v=0.38.0", "assets/walk-directional/boy-front-3.webp?v=0.38.0"], "right": ["assets/walk-directional/boy-right-0.webp", "assets/walk-directional/boy-right-1.webp", "assets/walk-directional/boy-right-2.webp", "assets/walk-directional/boy-right-3.webp"], "back": ["assets/walk-directional/boy-back-0.webp", "assets/walk-directional/boy-back-1.webp", "assets/walk-directional/boy-back-2.webp", "assets/walk-directional/boy-back-3.webp"], "left": ["assets/walk-directional/boy-left-0.webp", "assets/walk-directional/boy-left-1.webp", "assets/walk-directional/boy-left-2.webp", "assets/walk-directional/boy-left-3.webp"]}, "girl": {"front": ["assets/walk-directional/girl-front-0.webp?v=0.38.0", "assets/walk-directional/girl-front-1.webp?v=0.38.0", "assets/walk-directional/girl-front-2.webp?v=0.38.0", "assets/walk-directional/girl-front-3.webp?v=0.38.0"], "right": ["assets/walk-directional/girl-right-0.webp", "assets/walk-directional/girl-right-1.webp", "assets/walk-directional/girl-right-2.webp", "assets/walk-directional/girl-right-3.webp"], "back": ["assets/walk-directional/girl-back-0.webp", "assets/walk-directional/girl-back-1.webp", "assets/walk-directional/girl-back-2.webp", "assets/walk-directional/girl-back-3.webp"], "left": ["assets/walk-directional/girl-left-0.webp", "assets/walk-directional/girl-left-1.webp", "assets/walk-directional/girl-left-2.webp", "assets/walk-directional/girl-left-3.webp"]}};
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
function loadSmooth(character){smoothReady=false;smoothCharacter=character;$('world-avatar').classList.remove('smooth-ready');const img=new Image();img.src='assets/walk-directional/'+character+'-smooth-v1.webp?v=0.38.0';img.decode().then(()=>{if(smoothCharacter!==character)return;smoothSprite.style.backgroundImage='url("'+img.src+'")';smoothReady=true;$('world-avatar').classList.add('smooth-ready');}).catch(()=>{});}
function drawSmooth(walking){const turning=displayDirection!==directions.indexOf(facing)*2;const col=turning||!walking?displayDirection:Math.floor(strideDistance/20)%8;const row=turning||!walking?4:directions.indexOf(facing);smoothSprite.style.backgroundPosition=(col*100/7)+'% '+(row*25)+'%';smoothSprite.dataset.frame=String(col);smoothSprite.dataset.row=String(row);}
let watered=false;
let facing="front",lastFrame="",walkFrame=1;
let active=false,lang='de',profile=null,scene='world',pos=[262,671],route=[],onArrival=null,following=true,camera={x:0,y:0},scale=1,last=0,done=false,muted=true,storageOK=true,plantOrder=[],mistakes=0,drag=null,audio=null;
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));const t=()=>texts[lang];
function read(){try{const d=JSON.parse(localStorage.getItem(KEY)||'null');return d&&d.version===1?d:null;}catch{return null;}}
function save(){if(!active)return;try{localStorage.setItem(KEY,JSON.stringify({version:1,gardenLayout:2,navigationVersion:navigationSaveVersion,visited:true,scene,position:pos,facing,completedSteps:[...(done?['plant']:[]),...(watered?['watering']:[])]}));}catch{storageOK=false;}}
function ping(){if(muted)return;try{audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=720;g.gain.setValueAtTime(.025,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.14);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.15);}catch{}}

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
 route=pathTo(point);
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
if(scene==='library'&&key==='l2'){move(maps.library.nodes.l2,portal('faith',maps.faith.nodes.gate,'entry'),homeNames[lang].faith);return;}
if(scene==='library'&&key==='l1'){move(maps.library.nodes.l1,portal('knowledge',maps.knowledge.nodes.gate,'entry'),homeNames[lang].knowledge);return;}
if(scene==='library'&&key==='l3'){move(maps.library.nodes.l3,portal('quran',maps.quran.nodes.gate,'entry'),homeNames[lang].quran);return;}
if(scene==='quran'&&key==='gate'){move(maps.quran.nodes.gate,portal('library',maps.library.nodes.l3,'east'),homeNames[lang].library);return;}
if(scene==='knowledge'&&key==='gate'){move(maps.knowledge.nodes.gate,portal('library',maps.library.nodes.l1,'west'),homeNames[lang].library);return;}
if((scene==='library'||scene==='faith')&&key==='gate'){move(maps[scene].nodes.gate,scene==='faith'?portal('library',maps.library.nodes.l2,'upper'):portal('world',maps.world.nodes.library,'libraryFront'),homeNames[lang].gate);return;}

if(scene==='world'&&key==='home'){move(maps.world.nodes.home,portal('home',maps.home.nodes.gate,'entry'),homeNames[lang].home);return;}
if(homeKeys[scene]){if(!maps[scene].nodes[key])return;let action=null;
if(key==='gate')action=scene==='kitchen'?portal('home',maps.home.nodes.h2,'kitchenFront'):scene==='bedroom'?portal('home',maps.home.nodes.h3,'bedFront'):scene==='bathroom'?portal('home',maps.home.nodes.h4,'washFront'):portal('world',maps.world.nodes.home,'homeFront');
if(scene==='home'&&key==='h3')action=portal('bedroom',maps.bedroom.nodes.gate,'entry');
if(scene==='home'&&key==='h4')action=portal('bathroom',maps.bathroom.nodes.gate,'entry');
if(scene==='bathroom'&&key==='h16')action=()=>window.HUDHUDBathroomClean.open({lang,lesson:window.HUDHUDPersonalHygiene,onClose:()=>$('world-view').focus({preventScroll:true}),onComplete:updateLabels});
if(scene==='bathroom'&&key==='h15')action=()=>window.HUDHUDBathroomClean.open({lang,onClose:()=>$('world-view').focus({preventScroll:true}),onComplete:updateLabels});
if(scene==='bathroom'&&key==='h14')action=()=>window.HUDHUDBathroom.open({lang,onClose:()=>$('world-view').focus({preventScroll:true}),onComplete:updateLabels});
if(scene==='bedroom'&&bedroomStages.includes(key))action=()=>window.HUDHUDH11.open({stage:key,lang,character:profile.character,onClose:()=>$('world-view').focus({preventScroll:true}),onComplete:updateLabels,onWudu:trainM04});
if(scene==='home'&&key==='h2')action=portal('kitchen',maps.kitchen.nodes.gate,'entry');
if(scene==='kitchen'&&key==='h06')action=openH06;
if(scene==='quran'&&key===quranStage)action=()=>window.HUDHUDL10?.open({lang,onClose:()=>$('world-view').focus({preventScroll:true}),onComplete:updateLabels});
if(scene==='knowledge'&&key==='l04')action=()=>window.HUDHUDL04.open({lang,onClose:()=>{$('world-view').focus({preventScroll:true});},onComplete:updateLabels});
if(scene==='faith'&&key==='l05')action=()=>window.HUDHUDL05.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});},onComplete:()=>{save();updateLabels();}});
move(maps[scene].nodes[key],action,homeNames[lang][key]);return;}

if(scene==='world'&&key==='mosque'){move(maps.world.nodes.mosque,portal('mosque',maps.mosque.nodes.gate,'entry'),mosqueNames[lang].mosque);return;}
if(mosqueKeys[scene]){if(!maps[scene].nodes[key])return;let action=null;
if(key==='gate'&&scene==='mosque')action=portal('world',maps.world.nodes.mosque,'mosqueApproach');
if(key==='gate'&&mosqueWingEntrances[scene])action=portal('mosque',maps.mosque.nodes[mosqueWingEntrances[scene]],scene==='wudu'?'wuduInside':null);
if(scene==='mosque'&&key==='m2')action=portal('wudu',maps.wudu.nodes.gate,'gateInside');
if(scene==='wudu'&&key==='m04')action=openM04;
if(scene==='mosque'&&key==='m1')action=()=>window.HUDHUDM01.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});}});
if(scene==='wudu'&&key==='m05')action=()=>window.HUDHUDM05.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});}});
if(scene==='wudu'&&key==='m07')action=()=>window.HUDHUDM07.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});}});
if(scene==='wudu'&&key==='m32')action=()=>window.HUDHUDM32.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});}});
if(scene==='wudu'&&key==='m06')action=()=>window.HUDHUDM06.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});}});
if(scene==='wudu'&&key==='m08')action=()=>window.HUDHUDM08.open({lang,onClose:()=>{updateLabels();$('world-view').focus({preventScroll:true});}});
if(scene==='mosque'&&key==='m5')action=portal('seasons',maps.seasons.nodes.gate,'entry');
if(scene==='seasons'&&key!=='gate')action=()=>window.HUDHUDSeasons.open(lang,key,mosqueNames[lang][key]);
if(scene==='mosque'&&key==='m3')action=()=>window.HUDHUDPrayerHall.open({lang});
move(maps[scene].nodes[key],action,mosqueNames[lang][key]);return;}travelBase(key);}
function setScene(next,point,arrivalNode=null){
 sceneRequest++;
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
 if(arrivalNode)move(maps[scene].nodes[arrivalNode]);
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
function resize(){if(!active)return;scale=Math.max($('world-view').clientWidth/1536,$('world-view').clientHeight/1024,(scene==='knowledge'||scene==='quran')?.70:innerWidth<760?.78:.85);renderCamera(true);}
function renderCamera(snap=false){const w=$('world-view').clientWidth,h=$('world-view').clientHeight,maxX=Math.max(0,1536-w/scale),maxY=Math.max(0,1024-h/scale);if(following){let x=clamp(pos[0]-w/scale*.5,0,maxX),y=clamp(pos[1]-h/scale*.57,0,maxY);camera.x=snap?x:camera.x+(x-camera.x)*.13;camera.y=snap?y:camera.y+(y-camera.y)*.13;}camera.x=clamp(camera.x,0,maxX);camera.y=clamp(camera.y,0,maxY);$('world-stage').style.transform=`translate(${-camera.x*scale}px,${-camera.y*scale}px) scale(${scale})`;$('world-avatar').style.left=pos[0]+'px';$('world-avatar').style.top=pos[1]+'px';$('world-avatar').style.transform=`translate(-50%,-93%) scale(${navigation.depthScale(scene,pos[1])})`;renderOcclusion();}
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
   let budget=dt*walkSpeed;
   while(route.length&&budget>0){
    const dx=route[0][0]-pos[0],dy=route[0][1]-pos[1],d=Math.hypot(dx,dy);
    faceMovement(dx,dy);
    if(smoothReady||dressedWalk){const target=directions.indexOf(facing)*2;if(onArrival?.destination)displayDirection=target;if(displayDirection!==target){if(now-turnClock>=65){const delta=(target-displayDirection+8)%8;displayDirection=(displayDirection+(delta<=4?1:7))%8;turnClock=now;}budget=0;break;}}
    strideDistance+=Math.min(d,budget);
    if(d<=budget){pos=route.shift();budget-=d;}
    else{pos=[pos[0]+dx*budget/d,pos[1]+dy*budget/d];budget=0;}
   }
   if(!route.length){const action=onArrival;onArrival=null;$('world-target').hidden=true;$('world-hint').textContent=scene==='garden'&&done?t().explore:t().walk;save();action?.();}
  }
  const walking=route.length>0&&!document.querySelector('dialog[open]');
  $('world-avatar').classList.toggle('walking',walking);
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
  if(smoothReady)drawSmooth(walking);drawDressed(walking);updateContext();renderCamera();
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
$('world-return').hidden=scene==='world';$('world-return').textContent=({ar:'الحيّ',de:'Viertel',en:'Home map'}[lang]);if(scene==='orchard')$('world-return').textContent=c.garden;$('world-return').setAttribute('aria-label',scene==='orchard'?c.garden:c.mainMap);document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';$('world-title').textContent=scene==='orchard'?c.orchard:c[scene];$('world-map').setAttribute('aria-label',c.map);$('world-menu').setAttribute('aria-label',c.settings);$('world-view').setAttribute('aria-label',c.walk);$('overview-title').textContent=c.map;$('settings-title').textContent=c.settings;const wardrobe=$('world-wardrobe');if(wardrobe)wardrobe.textContent={ar:'ركن اللاعب',de:'Spielerecke',en:'Player corner'}[lang];$('world-screen').setAttribute('aria-label',{ar:'عالم هدهد',de:'Hudhuds Welt',en:'Hudhud’s world'}[lang]);$('world-home').textContent=c.back;$('world-sound').textContent=muted?c.unmute:c.mute;$('world-save-warning').textContent=c.save;$('world-save-warning').hidden=storageOK;document.querySelectorAll('.close-world-dialog').forEach(b=>b.setAttribute('aria-label',c.close));const settings=$('world-settings');
settings.lang=lang;
settings.dir=lang==='ar'?'rtl':'ltr';
const languageNames={ar:'العربية',de:'Deutsch',en:'English'};
document.querySelectorAll('[data-world-lang]').forEach(b=>{
 b.setAttribute('aria-pressed',String(b.dataset.worldLang===lang));
 b.lang=b.dataset.worldLang;
 b.setAttribute('aria-label',languageNames[b.dataset.worldLang]);
});
$('world-hotspot').hidden=true;const P=maps.world.nodes.garden;$('world-hotspot').style.left=P[0]+'px';$('world-hotspot').style.top=(P[1]-40)+'px';$('world-hotspot').setAttribute('aria-label',c.enter);$('world-hotspot').innerHTML='<span class="map-pin-core" aria-hidden="true"></span>';updateContext();}
const entryLabels={ar:{gate:'الخروج إلى الحيّ',garden:'ادخل الحديقة'},de:{gate:'Zum Viertel',garden:'Garten betreten'},en:{gate:'Exit to neighbourhood',garden:'Enter the garden'}};
let tutorialUntil=0,tutorialShown=false;
function nearbyPlaceBase(){if(route.length)return null;const keys=scene==='world'?['garden']:scene==='orchard'?['gate','g01','g02','g03','g04']:mosqueKeys[scene]?['gate',...mosqueKeys[scene]]:['gate',...regionKeys];return keys.sort((a,b)=>distance(pos,maps[scene].nodes[a])-distance(pos,maps[scene].nodes[b])).find(k=>distance(pos,maps[scene].nodes[k])<100)||null;}
function updateContextBase(){const key=nearbyPlace(),button=$('world-go'),hint=$('world-hint');const region=regionKeys.includes(key);button.hidden=!key||(region&&key!=='orchard')||(scene==='orchard'&&!['gate','g01','g04'].includes(key));if(key)button.textContent=scene==='orchard'?orchardNames[lang][key]:key==='orchard'?t().orchard:entryLabels[lang][key];hint.hidden=!region&&(!!key||Date.now()>tutorialUntil);if(scene==='orchard'&&key&&!['gate','g01','g04'].includes(key)){hint.hidden=false;hint.textContent=orchardNames[lang][key]+' · '+orchardNames[lang].planned;}else if(region)hint.textContent=t()[key];else if(!hint.hidden)hint.textContent=({ar:'المس الطريق للمشي، واسحب للاستكشاف',de:'Zum Gehen tippen · Zum Erkunden ziehen',en:'Tap a path to walk · Drag to explore'}[lang]);}


function openM04(){trainM04();}
function trainM04(){window.HUDHUDM04.open({lang,muted,onMute:value=>{if(muted!==value){muted=value;document.querySelector('#mute').click();}updateLabels();},onClose:()=>{$('world-view').focus({preventScroll:true});updateLabels();},onComplete:()=>{save();updateLabels();}});}
function openH06(){window.HUDHUDChallenges.choose('h06',lang,trainH06);}
function trainH06(){window.HUDHUDH06.open({lang,onClose:()=>{$('world-view').focus({preventScroll:true});updateLabels();},onComplete:()=>{save();updateLabels();}});}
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
const markerOffsets={guardSpeech:[-75,-86],honorParents:[0,54],truthfulWitness:[0,-95],stopBullying:[0,36],honestTrade:[0,42]};
for(const b of homeMarkers){const key=b.dataset.stage,p=maps[b.dataset.area].nodes[key],offset=markerOffsets[key]||[0,0];b.hidden=scene!==b.dataset.area;b.style.left=(p[0]+offset[0])+'px';b.style.top=(p[1]-28+offset[1])+'px';b.textContent=homeNames[lang][key]+(availableHomeTargets.includes(key)?'':' · '+orchardNames[lang].planned);}
if(homeKeys[scene]){$('world-title').textContent=homeNames[lang][scene];$('world-return').hidden=false;$('world-return').textContent=scene==='cooperation'?homeNames[lang].play:scene==='classroom'?homeNames[lang].school:scene==='giving'?homeNames[lang].market:(['faith','knowledge','quran'].includes(scene))?homeNames[lang].library:(['kitchen','bedroom','bathroom'].includes(scene))?homeNames[lang].home:t().world;$('world-return').setAttribute('aria-label',$('world-return').textContent);gateHotspot.hidden=false;gateHotspot.style.left=Math.max(130,maps[scene].nodes.gate[0])+'px';gateHotspot.style.top=(maps[scene].nodes.gate[1]-15)+'px';gateHotspot.textContent=$('world-return').textContent;if(scene==='cooperation'){gateHotspot.style.left='160px';gateHotspot.style.top='575px';gateHotspot.textContent='← '+({ar:'الخروج إلى ساحة الألعاب',en:'Exit to playground',de:'Zum Spielplatz'}[lang]);}}
}
function updateLabels(){updateLabelsBase();updateHomeLabels();mosqueEntry.hidden=scene!=='world';mosqueEntry.textContent=mosqueNames[lang].mosque;mosqueEntry.style.left=maps.world.nodes.mosque[0]+'px';mosqueEntry.style.top=(maps.world.nodes.mosque[1]-85)+'px';for(const b of mosqueMarkers){const area=b.dataset.area,key=b.dataset.stage,p=maps[area].nodes[key];b.hidden=scene!==area;b.style.left=p[0]+'px';b.style.top=(p[1]-25)+'px';b.textContent=mosqueNames[lang][key];if(area==='wudu'&&key==='m04'){
 const badge=document.createElement('span');
 badge.className='wudu-start-label';
 badge.textContent=mosqueNames[lang].wuduStart;
 b.prepend(badge);
}}
if(mosqueKeys[scene]){$('world-title').textContent=mosqueNames[lang][scene];$('world-return').hidden=false;$('world-return').textContent=scene==='mosque'?t().world:mosqueNames[lang].mosque;$('world-return').setAttribute('aria-label',$('world-return').textContent);gateHotspot.hidden=false;gateHotspot.style.left=Math.max(130,maps[scene].nodes.gate[0])+'px';gateHotspot.style.top=(maps[scene].nodes.gate[1]-15)+'px';gateHotspot.textContent=$('world-return').textContent;if(scene==='cooperation'){gateHotspot.style.left='160px';gateHotspot.style.top='575px';gateHotspot.textContent='← '+({ar:'الخروج إلى ساحة الألعاب',en:'Exit to playground',de:'Zum Spielplatz'}[lang]);}}updateContext();updateChallengeBadges();window.HUDHUDProgress?.render(scene,lang);}
function nearbyPlace(){
if(scene==='world'&&!route.length&&distance(pos,maps.world.nodes.play)<80)return 'play';
if(scene==='world'&&!route.length&&distance(pos,maps.world.nodes.school)<75)return 'school';
if(scene==='world'&&!route.length&&distance(pos,maps.world.nodes.library)<75)return 'library';
if(homeKeys[scene]){if(route.length)return null;return ['gate',...homeKeys[scene]].sort((a,b)=>distance(pos,maps[scene].nodes[a])-distance(pos,maps[scene].nodes[b])).find(k=>distance(pos,maps[scene].nodes[k])<80)||null;}
if(scene==='world'&&!route.length&&distance(pos,maps.world.nodes.home)<100)return 'home';
if(mosqueKeys[scene]){if(route.length)return null;return ['gate',...mosqueKeys[scene]].sort((a,b)=>distance(pos,maps[scene].nodes[a])-distance(pos,maps[scene].nodes[b])).find(k=>distance(pos,maps[scene].nodes[k])<100)||null;}if(scene==='world'&&!route.length&&distance(pos,maps.world.nodes.mosque)<100)return 'mosque';return nearbyPlaceBase();}
function updateContext(){
if(scene==='world'&&nearbyPlace()==='play'){$('world-go').hidden=false;$('world-go').textContent=homeNames[lang].play;$('world-hint').hidden=true;return;}
if(scene==='world'&&nearbyPlace()==='school'){$('world-go').hidden=false;$('world-go').textContent=homeNames[lang].school;$('world-hint').hidden=true;return;}
if(scene==='world'&&nearbyPlace()==='south'){$('world-go').hidden=false;$('world-go').textContent=homeNames[lang].market;$('world-hint').hidden=true;return;}
if(scene==='world'&&nearbyPlace()==='library'){$('world-go').hidden=false;$('world-go').textContent=homeNames[lang].library;$('world-hint').hidden=true;return;}
if(homeKeys[scene]){const key=nearbyPlace(),b=$('world-go'),h=$('world-hint'),ready=key==='gate'||(scene==='play'&&key==='p2')||(scene==='cooperation'&&key==='p08')||(scene==='home'&&['h2','h3','h4'].includes(key))||(scene==='kitchen'&&key==='h06')||(scene==='bathroom'&&['h14','h15','h16'].includes(key))||(scene==='bedroom'&&bedroomStages.includes(key))||(scene==='library'&&['l1','l2','l3'].includes(key))||(scene==='quran'&&key===quranStage)||(scene==='knowledge'&&key==='l04')||(scene==='faith'&&key==='l05')||(scene==='market'&&key==='q4')||(scene==='giving'&&key==='q13')||(scene==='school'&&key==='s1')||(scene==='classroom'&&key==='s03');b.hidden=!ready;if(ready)b.textContent=key==='gate'?(scene==='cooperation'?homeNames[lang].play:scene==='classroom'?homeNames[lang].school:scene==='giving'?homeNames[lang].market:(['faith','knowledge','quran'].includes(scene))?homeNames[lang].library:(['kitchen','bedroom','bathroom'].includes(scene))?homeNames[lang].home:t().world):homeNames[lang][key];h.hidden=!key||ready;if(!h.hidden)h.textContent=homeNames[lang][key]+' · '+orchardNames[lang].planned;return;}
if(scene==='world'&&nearbyPlace()==='home'){$('world-go').hidden=false;$('world-go').textContent=homeNames[lang].home;$('world-hint').hidden=true;return;}
if(mosqueKeys[scene]){
 const key=nearbyPlace(),b=$('world-go');
 b.hidden=!key;
 if(key)b.textContent=mosqueNames[lang][key];
 $('world-hint').hidden=true;
 return;
}updateContextBase();if(scene==='world'&&nearbyPlace()==='mosque'){$('world-go').hidden=false;$('world-go').textContent=mosqueNames[lang].mosque;}}
function enter(event){profile={...event.detail,character:window.HUDHUDPlayer.resolve(event.detail.character)};lang=texts[profile.language]?profile.language:'de';muted=profile.muted;const d=read();done=Array.isArray(d?.completedSteps)&&d.completedSteps.includes('plant');watered=Array.isArray(d?.completedSteps)&&d.completedSteps.includes('watering');$('opening-screen').hidden=true;$('game-shell').hidden=true;$('world-screen').hidden=false;document.body.classList.remove('opening-active');document.body.classList.add('world-active');facing=['front','right','back','left'].includes(d?.facing)?d.facing:'front';walkFrame=1;lastFrame='';displayDirection=directions.indexOf(facing)*2;strideDistance=0;loadSmooth(profile.character==='girl'?'girl':'boy');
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
  drawDressed(false);
  avatar.classList.add('world-avatar-dressed-ready');
 }).catch(()=>{});
}
window.addEventListener('hudhud:wardrobe-change',applyWardrobe);
window.addEventListener('hudhud:completion',()=>{
 if(active)window.HUDHUDProgress.render(scene,lang);
});
window.addEventListener('hudhud:rename',e=>{if(profile)profile.name=e.detail.name;});
for(const id of ['bird','sky'])window.addEventListener('hudhud:'+id+'-progress',()=>window.HUDHUDProgress?.mark(id));
window.addEventListener('hudhud:profile-ready',enter);window.addEventListener('hudhud:resume',enter);
$('world-return').onclick=()=>{if(scene==='world')return;drag=null;travel('gate');$('world-view').focus({preventScroll:true});};
$('world-go').onclick=()=>{const key=nearbyPlace();if(key)travel(key);};$('world-hotspot').onclick=()=>travel(maps[scene].goal);
$('world-map').onclick=()=>{$('overview-art').src=maps[scene].art;const keys=homeKeys[scene]?['gate',...homeKeys[scene]]:scene==='world'?['home','library','mosque','school','south','play','plaza','garden']:scene==='orchard'?['gate','g01','g02','g03','g04']:mosqueKeys[scene]?['gate',...mosqueKeys[scene]]:['gate',...regionKeys];$('destinations').replaceChildren(...keys.map(key=>{const b=document.createElement('button');b.type='button';b.textContent=homeKeys[scene]?homeNames[lang][key]+(key!=='gate'&&!availableHomeTargets.includes(key)?' · '+orchardNames[lang].planned:''):scene==='orchard'?orchardNames[lang][key]:mosqueKeys[scene]?mosqueNames[lang][key]:t()[key];b.dataset.destination=key;b.onclick=()=>{$('world-overview').close();travel(key);};return b;}));$('world-overview').showModal();};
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
const view=$('world-view');view.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:camera.x,cy:camera.y,moved:false};view.setPointerCapture(e.pointerId);});view.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>9)drag.moved=true;if(drag.moved){following=false;camera.x=drag.cx-(e.clientX-drag.x)/scale;camera.y=drag.cy-(e.clientY-drag.y)/scale;renderCamera();}});view.addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;if(!drag.moved){const bounds=view.getBoundingClientRect(),p=[camera.x+(e.clientX-bounds.left)/scale,camera.y+(e.clientY-bounds.top)/scale],n=nearest(p);if(n&&n.d<=28)move(n.p);}drag=null;});view.addEventListener('pointercancel',()=>drag=null);
view.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const dx=e.key==='ArrowLeft'?-80:e.key==='ArrowRight'?80:0,dy=e.key==='ArrowUp'?-80:e.key==='ArrowDown'?80:0;move([pos[0]+dx,pos[1]+dy]);}});
const discoveryText={
 ar:{title:'من بذرة إلى زهرة',actions:['المس البذرة','المس النبتة','لنكتشف المزيد'],states:['بذرة','نبتة صغيرة','زهرة'],loading:'لحظة…',failed:'أعد المحاولة'},
 de:{title:'Vom Samen zur Blüte',actions:['Berühre den Samen','Berühre die Pflanze','Weiter entdecken'],states:['Samen','Junge Pflanze','Blüte'],loading:'Einen Moment…',failed:'Erneut versuchen'},
 en:{title:'From seed to flower',actions:['Touch the seed','Touch the plant','Keep exploring'],states:['Seed','Young plant','Flower'],loading:'One moment…',failed:'Try again'}
};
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
window.HUDHUDWorld={getState:()=>({active,scene,position:[...pos],moving:route.length>0,facing,completed:done,camera:{...camera},scale,navigationVersion:navigation.version,occluders:occlusionItems.filter(x=>!x.node.hidden).map(x=>x.id)})};
})();




