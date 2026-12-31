(()=>{
'use strict';
const cover=new URL('../assets/tajwid/cover.webp',document.currentScript.src).href;
let factory;function init(){
const {n,v}=window.HHMushafData,units=[],cards=[];
for(const line of ("#الجوف والحلق|Mundraum und Kehle|Cavity and throat\n1:4 1 ا و ي|الجوف|Mund- und Rachenraum|Open cavity|"+window.HUDHUDPlayer.address("في «مَٰلِكِ» اسمع الألف. حروف المد تخرج من فراغ الفم والحلق دون إغلاق.","في «مَٰلِكِ» اسمعي الألف. حروف المد تخرج من فراغ الفم والحلق دون إغلاق.")+"|Höre das lange ā in Mālik. Lange Vokale klingen im offenen Mund- und Rachenraum.|Hear the long ā in Mālik. Long vowels flow through the open mouth and throat.\n112:1 2 ء ه|أقصى الحلق|Tiefe Kehle|Deep throat|"+window.HUDHUDPlayer.address("الهاء في «هُوَ» من أعمق الحلق قرب الحنجرة. دع النفس يمر برفق.","الهاء في «هُوَ» من أعمق الحلق قرب الحنجرة. دعي النفس يمر برفق.")+"|Das h in huwa entsteht tief am Kehlkopf. Lass die Luft sanft fließen.|The h in huwa comes from deep near the voice box. Let air flow gently.\n1:2 1 ع ح|وسط الحلق|Mittlere Kehle|Middle throat|"+window.HUDHUDPlayer.address("لاحظ الحاء في الحمد. يضيق وسط الحلق قليلاً دون ضغط.","لاحظي الحاء في الحمد. يضيق وسط الحلق قليلاً دون ضغط.")+"|Beim ḥ in al-ḥamdu wird die Mitte des Rachens etwas enger. Nicht pressen.|For ḥ in al-ḥamdu the middle of the throat narrows gently. Do not strain.\n113:2 4 غ خ|أدنى الحلق|Obere Kehle|Upper throat|الخاء في خَلَقَ من طرف الحلق الأقرب إلى الفم.|Das kh in khalaqa entsteht oben im Rachen, nahe am Mund.|The kh in khalaqa comes from the part of the throat closest to the mouth.\n#ظهر اللسان وحافته|Zungenrücken und Rand|Tongue back and sides\n112:1 1 ق|القاف|Qāf|Qāf|"+window.HUDHUDPlayer.address("ارفع أقصى اللسان إلى ما يقابله من الحنك الرخو خلف مخرج الكاف.","ارفعي أقصى اللسان إلى ما يقابله من الحنك الرخو خلف مخرج الكاف.")+"|Hebe den hintersten Zungenrücken zum weichen Gaumen, weiter hinten als beim Kāf.|Raise the very back of the tongue to the soft palate, behind the Kāf position.\n1:4 1 ك|الكاف|Kāf|Kāf|في آخر مَٰلِكِ يرتفع اللسان أقرب إلى مقدمة الفم بقليل من القاف.|Am Ende von Mālik liegt der Kontakt etwas weiter vorn als beim Qāf.|At the end of Mālik the contact is a little farther forward than for Qāf.\n113:2 2 ج ش ي|وسط اللسان|Zungenmitte|Middle of tongue|في شَرِّ يرتفع وسط اللسان نحو وسط الحنك. الياء هنا غير مدية.|Bei sharr hebt sich die Zungenmitte zum mittleren Gaumen. Hier ist Yāʾ kein langer Vokal.|In sharr the middle rises toward the middle palate. Here Yāʾ is not a long vowel.\n1:7 9 ض|حافة اللسان|Zungenrand|Side of tongue|"+window.HUDHUDPlayer.address("في الضالّين تلامس إحدى الحافتين أو كلتاهما الأضراس العليا. لاحظ الجانب في الرسم العلوي.","في الضالّين تلامس إحدى الحافتين أو كلتاهما الأضراس العليا. لاحظي الجانب في الرسم العلوي.")+"|Bei Ḍād berührt ein Zungenrand oder beide die oberen Backenzähne. Schau von oben.|For Ḍād one or both sides meet the upper molars. See the top view.\n1:2 2 ل|اللام|Lām|Lām|تلتقي الحافتان الأماميتان حتى الطرف بلثة الأسنان العليا. يمر الصوت من الجانبين.|Vordere Zungenränder und Spitze berühren das obere Zahnfleisch. Luft fließt seitlich.|The front edges through the tip meet the upper gums. Air passes at the sides.\n#طرف اللسان|Zungenspitze|Tongue tip\n1:5 4 ن|النون|Nūn|Nūn|طرف اللسان مع اللثة خلف الثنيتين العلويتين، أسفل مخرج اللام قليلاً. للغنة مخرج آخر.|Die Spitze liegt am Zahnfleisch hinter den oberen Schneidezähnen, etwas unter dem Lām. Der Nasenklang hat einen eigenen Ort.|The tip meets the gum behind the upper incisors, just below Lām. The nasal sound has its own outlet.\n1:2 3 ر|الراء|Rāʾ|Rāʾ|"+window.HUDHUDPlayer.address("ارفع طرف اللسان مع شيء من ظهره إلى اللثة خلف الثنايا العليا. تجنّب تكرير الراء الزائد.","ارفعي طرف اللسان مع شيء من ظهره إلى اللثة خلف الثنايا العليا. تجنّبي تكرير الراء الزائد.")+"|Spitze und ein Stück Zungenrücken heben sich hinter die oberen Schneidezähne. Nicht übermäßig rollen.|Raise the tip and a little of its upper surface to the upper gum ridge. Avoid extra rolling.\n1:4 3 ط د ت|أصول الثنايا|Ansatz der Schneidezähne|Upper tooth bases|في الدِّين يلتقي الطرف بأصول الثنايا العليا عند اتصالها باللثة.|Beim Dāl trifft die Spitze auf den Ansatz der oberen Schneidezähne.|For Dāl the tip meets the base of the upper incisors where they join the gum.\n1:6 2 ص ز س|حروف الصفير|Pfeiflaute|Whistling letters|"+window.HUDHUDPlayer.address("اقترب بطرف اللسان من الثنايا السفلى واترك ممراً ضيقاً للهواء بين الأسنان.","اقتربي بطرف اللسان من الثنايا السفلى واتركي ممراً ضيقاً للهواء بين الأسنان.")+"|Die Spitze liegt nahe den unteren Schneidezähnen. Ein schmaler Luftkanal bleibt offen.|Bring the tip near the lower incisors. Leave a narrow air channel between the teeth.\n1:7 2 ظ ذ ث|أطراف الثنايا|Schneidekanten|Upper tooth edges|في الذال يلامس طرف اللسان أطراف الثنايا العليا برفق، لا أصولها.|Bei Dhāl berührt die Spitze sanft die Kanten der oberen Schneidezähne.|For Dhāl gently touch the edges of the upper incisors with the tongue tip.\n#الشفتان والخيشوم|Lippen und Nasenraum|Lips and nasal passage\n113:1 4 ف|الفاء|Fāʾ|Fāʾ|"+window.HUDHUDPlayer.address("باطن الشفة السفلى مع أطراف الثنيتين العلويتين. اترك الهواء يمر.","باطن الشفة السفلى مع أطراف الثنيتين العلويتين. اتركي الهواء يمر.")+"|Die obere Schneidekante berührt die Innenseite der Unterlippe. Luft strömt aus.|The upper incisors meet the inner lower lip. Let air pass.\n112:1 2 ب م و|بين الشفتين|Beide Lippen|Both lips|ضمّ الشفتين مع فتحة صغيرة للواو غير المدية في هُوَ. تنطبقان للباء والميم.|Runde die Lippen für das kurze w in huwa. Bei Bāʾ und Mīm schließen sie sich.|Round the lips with a small opening for w in huwa. Close them for Bāʾ and Mīm.\n114:2 2 غُنّة|الخيشوم|Nasenraum|Nasal passage|"+window.HUDHUDPlayer.address("اسمع رنين النون المشددة في الناس. الغنة صوت يخرج من الخيشوم ويصاحب النون والميم.","اسمعي رنين النون المشددة في الناس. الغنة صوت يخرج من الخيشوم ويصاحب النون والميم.")+"|Höre das doppelte n in an-nās. Der Nasenklang begleitet Nūn und Mīm.|Hear the doubled n in an-nās. The nasal resonance accompanies Nūn and Mīm.\n#النون الساكنة والتنوين|Nūn ohne Vokal und Tanwīn|Still Nūn and tanwīn\n1:7 3 ء ه ع ح غ خ|الإظهار الحلقي|Iẓhār • klar|Iẓhār • clear|"+window.HUDHUDPlayer.address("في أَنْعَمْتَ بعد النون عين. أظهر النون بلا غنة زائدة. افعل ذلك أيضاً للتنوين قبل حروف الحلق.","في أَنْعَمْتَ بعد النون عين. أظهري النون بلا غنة زائدة. افعلي ذلك أيضاً للتنوين قبل حروف الحلق.")+"|Vor ʿAin sprich das n klar, ohne zusätzlichen Nasenklang. Das gilt auch für Tanwīn vor Kehllauten.|Before ʿAyn pronounce n clearly without extra nasal length. This also applies to tanwīn before throat letters.\n99:7 1-2 ي ن م و|إدغام بغنة|Idghām mit Nasenklang|Merging with ghunnah|"+window.HUDHUDPlayer.address("عند الوصل تندمج النون في الياء مع غنة حركتين. تذكّر «ينمو». وكذلك التنوين قبل هذه الحروف.","عند الوصل تندمج النون في الياء مع غنة حركتين. تذكّري «ينمو». وكذلك التنوين قبل هذه الحروف.")+"|Beim Verbinden geht n in y über. Halte den Nasenklang zwei Schläge. Auch bei Tanwīn.|When joining, n merges into y. Hold the nasal sound for two beats. Tanwīn works the same way.\n112:4 2-3 ل ر|إدغام بلا غنة|Idghām ohne Nasenklang|Merging without ghunnah|عند وصل «يَكُن» بكلمة «لَهُ» تندمج النون في اللام بلا غنة. كذلك قبل الراء في الوصل العادي.|Verbinde yakun und lahu zu einem kräftigen l ohne Nasenklang. Ebenso bei r im normalen Lesefluss.|Join yakun to lahu with a doubled l and no nasal sound. The same applies before r in ordinary connected reading.\n104:4 2 ب|الإقلاب|Iqlāb • umwandeln|Iqlāb • change|"+window.HUDHUDPlayer.address("قبيل الباء تتحول النون الساكنة أو التنوين في النطق إلى ميم مخفاة بغنة حركتين. ابحث عن الميم الصغيرة.","قبيل الباء تتحول النون الساكنة أو التنوين في النطق إلى ميم مخفاة بغنة حركتين. ابحثي عن الميم الصغيرة.")+"|Vor b wird n oder Tanwīn zu einem verborgenen m mit zwei Schlägen Nasenklang. Suche das kleine Mīm.|Before b, still n or tanwīn becomes a concealed m with two nasal beats. Find the small Mīm.\n113:2 1-2 ص ذ ث ك ج ش ق س د ط ز ف ت ض ظ|الإخفاء الحقيقي|Ikhfāʾ • verbergen|Ikhfāʾ • conceal|بين الإظهار والإدغام. قبل الشين لا تثبّت الطرف في مخرج النون. هيّئ اللسان للشين مع غنة حركتين.|Vor sh bleibt die Spitze vom Nūn-Ort weg. Bereite sh vor und halte den Nasenklang zwei Schläge.|Before sh keep the tip off the Nūn point. Prepare for sh with two beats of nasal sound.\n#الميم والغنة|Mīm und Nasenklang|Mīm and ghunnah\n105:4 1-2 مْ + ب|إخفاء شفوي|Lippen-Ikhfāʾ|Lip concealment|"+window.HUDHUDPlayer.address("وصل الميم الساكنة بالباء مع إخفاء الميم وغنة حركتين. تجنّب ضغط الشفتين.","وصل الميم الساكنة بالباء مع إخفاء الميم وغنة حركتين. تجنّبي ضغط الشفتين.")+"|Vor b klingt das ruhende m verdeckt für zwei Schläge. Die Lippen nicht pressen.|Before b conceal the still m with two nasal beats. Avoid squeezing the lips.\n106:4 2-3 مْ + م|إدغام شفوي|Lippen-Idghām|Lip merging|"+window.HUDHUDPlayer.address("استمع إلى آخر أَطْعَمَهُم وأول مِن. تصيران ميماً واحدة مشددة بغنة حركتين.","استمعي إلى آخر أَطْعَمَهُم وأول مِن. تصيران ميماً واحدة مشددة بغنة حركتين.")+"|Zwei m werden zu einem verdoppelten m mit zwei Schlägen Nasenklang.|Two m sounds become one doubled m with two beats of nasal sound.\n105:2 3-4 مْ + ف|إظهار شفوي|Lippen-Iẓhār|Clear Mīm|"+window.HUDHUDPlayer.address("أظهر الميم قبل كل حرف غير الباء والميم. انتبه خصوصاً للفاء والواو.","أظهري الميم قبل كل حرف غير الباء والميم. انتبهي خصوصاً للفاء والواو.")+"|Artikuliere m deutlich vor allen Buchstaben außer b und m. Achte auf f und w.|Make m clear before all letters except b and m. Take extra care before f and w.\n108:3 1 نّ مّ|غنة المشدّد|Verdoppeltes Nūn und Mīm|Doubled Nūn and Mīm|"+window.HUDHUDPlayer.address("استمع إلى نون إِنَّ. أمسك صوت الغنة حركتين. للميم المشددة الحكم نفسه كما في عَمَّ.","استمعي إلى نون إِنَّ. أمسكي صوت الغنة حركتين. للميم المشددة الحكم نفسه كما في عَمَّ.")+"|Halte das doppelte n in inna zwei Schläge nasal. Das gilt auch für das doppelte m in ʿamma.|Hold the nasal sound of the doubled n in inna for two beats. Doubled m in ʿamma works the same way.\n#القلقلة|Qalqala|Qalqalah\n96:1 1 قْ طْ بْ جْ دْ|قلقلة صغرى|Kleine Qalqala|Light qalqalah|"+window.HUDHUDPlayer.address("في اقْرأ تتحرر القاف الساكنة بنبرة قصيرة أثناء القراءة. تذكّر «قطب جد». لا تضف فتحة أو ضمة أو كسرة.","في اقْرأ تتحرر القاف الساكنة بنبرة قصيرة أثناء القراءة. تذكّري «قطب جد». لا تضيفي فتحة أو ضمة أو كسرة.")+"|Beim ruhenden q in iqraʾ löst sich der Verschluss kurz. Keinen Vokal hinzufügen.|Release the still q in iqraʾ with a brief bounce in running speech. Never add a vowel.\n113:1 4 قْ|قلقلة كبرى|Starke Qalqala|Strong qalqalah|"+window.HUDHUDPlayer.address("قف على الفلق. سكنت القاف بالوقف فكانت القلقلة أوضح. عند وصلها بكسرتها لا تقلقل.","قفي على الفلق. سكنت القاف بالوقف فكانت القلقلة أوضح. عند وصلها بكسرتها لا تقلقلي.")+"|Halte bei al-falaq. Das q wird vokallos und klingt deutlicher nach. Bei qi im Lesefluss entfällt die Qalqala.|Stop at al-falaq. The q loses its vowel and the release is clearer. There is no bounce if joined with its vowel.\n111:1 5 بّ|الوقف على المشدّد|Stopp bei Verdopplung|Stopping on a double|"+window.HUDHUDPlayer.address("عند الوقف على وَتَبَّ تحافظ على التشديد ثم تحرّر الباء مرة واحدة بقلقلة قوية. لا تكررها مرتين.","عند الوقف على وَتَبَّ تحافظين على التشديد ثم تحرّرين الباء مرة واحدة بقلقلة قوية. لا تكرريها مرتين.")+"|Halte den Verschluss des doppelten b und löse ihn beim Stopp nur einmal deutlich.|Hold the doubled b closure, then release it once clearly at the stop. Do not bounce twice.\n#المدود الأساسية|Lange Vokale|Basic lengthening\n113:2 3 ـَا ـُو ـِي|المد الطبيعي|Natürliches Madd|Natural madd|مدّ ألف «مَا» حركتين. الألف بعد فتح، والواو الساكنة بعد ضم، والياء الساكنة بعد كسر. الحركة زمن نطق حركة قصيرة.|Halte ā in mā zwei Schläge. ā, ū und ī folgen dem passenden kurzen Vokal. Ein Schlag dauert einen kurzen Vokal.|Hold ā in mā for two beats. Long ā, ū and ī follow matching short vowels. One beat lasts one short vowel.\n110:1 2 ا + ء|واجب متصل|Verbundenes Madd|Joined madd|الألف والهمزة في كلمة واحدة. عند الوصل يمدّ حفص من الشاطبية أربعاً أو خمساً. نتدرّب على أربع مع المعلّم.|Vokal und Hamza stehen im selben Wort. Bei Ḥafṣ über ash-Shāṭibiyya im Lesefluss vier oder fünf Schläge. Übe vier.|Vowel and hamzah are in one word. In connected Ḥafṣ via al-Shāṭibiyyah use four or five beats. Practise four.\n108:1 1-2 ا  أ|جائز منفصل|Getrenntes Madd|Separate madd|حرف المد آخر كلمة والهمزة أول التالية. عند الوصل أربع أو خمس من الشاطبية. عند الوقف على إِنَّا حركتان.|Die Hamza beginnt das nächste Wort. Verbunden vier oder fünf Schläge, beim Stopp auf innā zwei.|Hamzah starts the next word. Join for four or five beats, or stop on innā for two.\n1:7 9 ا + لّ|لازم كلمي مثقّل|Lāzim mit Schadda|Compulsory word madd|مدّ الألف قبل اللام المشدّدة ست حركات وصلاً ووقفاً. لا تخلطه بمدّ الياء في آخر الكلمة.|Halte ā vor dem doppelten l sechs Schläge, auch beim Stopp. Unterscheide das spätere ī.|Hold ā before doubled l for six beats whether joining or stopping. Distinguish it from the later ī.\n#مدود الوقف والصلة|Pausen und Verbindung|Stops and linking\n1:2 4 ينْ|عارض للسكون|Madd beim Stopp|Stop-induced madd|عند الوقف تسكن النون بعد الياء المدية. مدّ حركتين أو أربعاً أو ستاً. عند الوصل تعود الياء إلى حركتين.|Beim Stopp fällt der Endvokal nach ī weg. Halte ī zwei, vier oder sechs Schläge. Verbunden zwei.|At a stop the final n loses its vowel. Hold ī for two, four or six beats. When joining use two.\n106:1 2 ـَيْ|مدّ اللين|Madd al-Līn|Soft madd|في قُرَيْش ياء ساكنة قبلها فتحة. عند الوقف على الشين يجوز مدّ اللين حركتين أو أربعاً أو ستاً. كذلك الواو بعد فتح.|Beim Stopp auf Quraysh darf ay zwei, vier oder sechs Schläge dauern. Ebenso aw.|When stopping on Quraysh, ay may last two, four or six beats. The same applies to aw.\n110:2 7 ـًا|مدّ العوض|Ersatz-Madd|Replacement madd|عند الوقف على أفواجاً نعوّض تنوين الفتح بألف حركتين. التاء المربوطة المنوّنة نقف عليها هاء ساكنة.|Beim Stopp wird die Endung an zu ā für zwei Schläge. Bei ة hält man mit einem h.|At a stop replace final an with ā for two beats. On ة stop with an unvowelled h instead.\n106:1 1 إِي|مدّ البدل|Madd al-Badal|Substitution madd|في إِيلاف سبقت الهمزة حرف المد. نمدّ الياء حركتين عند حفص.|In īlāf steht Hamza vor dem langen ī. Halte es zwei Schläge.|In īlāf hamzah comes before long ī. Hold it for two beats.\n112:4 3-4 هُۥ|صلة صغرى|Kurze Ṣila|Short link|هاء الضمير بين متحركين وبعدها غير الهمزة. عند الوصل نسمع واواً مدية حركتين، وتسقط الصلة بالوقف.|Das Pronomen hu steht zwischen zwei vokalisierten Lauten. Verbinde mit langem ū für zwei Schläge. Beim Stopp entfällt die Verbindung.|The pronoun hu lies between two vowelled sounds. Link with ū for two beats. The link disappears at a stop.\n104:3 3-4 هُۥٓ أ|صلة كبرى|Lange Ṣila|Long link|بعد هاء الضمير همزة قطع. في الوصل حكمها كالمنفصل، أربع أو خمس حركات هنا.|Auf hu folgt eine Hamza. Verbinde wie beim getrennten Madd für vier oder fünf Schläge.|A pronounced hamzah follows hu. Link as in separate madd for four or five beats here.\n#اللام والراء|Lām und Rāʾ|Lām and Rāʾ\n1:2 1 اَلْ|لام قمرية|Mondbuchstabe|Moon letter|أسمع اللام واضحة قبل الحاء. حروفها «ابغ حجك وخف عقيمه».|Höre das l vor ḥ. Vor Mondbuchstaben bleibt l hörbar.|Hear l before ḥ. Before moon letters l remains audible.\n91:1 1 ت ث د ذ ر ز س ش ص ض ط ظ ل ن|لام شمسية|Sonnenbuchstabe|Sun letter|تندمج لام التعريف في الشين. أسمع شيناً مشددة.|Das l des Artikels geht in das folgende sh über. Du hörst ein doppeltes sh.|The l of the article merges into sh. Hear a doubled sh.\n110:1 3-4 ـُ اللّٰه|تفخيم لام الجلالة|Volles Lām in Allāh|Heavy Lām in Allah|بعد ضمة نَصْرُ نفخّم اللام. وكذلك بعد الفتحة وعند البدء بلفظ الجلالة.|Nach u oder a und am Anfang klingt das Lām in Allāh voll.|After u or a, and when starting with Allah, give the Lām a full sound.\n1:1 1-2 ـِ اللّٰه|ترقيق لام الجلالة|Helles Lām in Allāh|Light Lām in Allah|عند وصل بِسْمِ باسم الله تسبق اللام كسرة، فنرقّقها.|Nach dem i in bismi klingt das Lām in Allāh hell.|After the i in bismi, use a light Lām in Allah.\n1:2 3 رَ رُ|تفخيم الراء|Volles Rāʾ|Heavy Rāʾ|راء رَبِّ مفتوحة فتفخّم. وكذلك الراء المضمومة. لا تكررها.|Das r in rabbi klingt voll mit a oder u. Nicht mehrfach rollen.|Use a full r in rabbi. Rāʾ with a or u is heavy. Avoid extra rolling.\n106:2 2 رِ|ترقيق الراء|Helles Rāʾ|Light Rāʾ|في رِحْلَة راء مكسورة فنرقّقها. للراء الساكنة تفصيل آخر.|Das r in riḥla klingt mit i hell. Für vokalloses r gelten weitere Regeln.|The r in riḥlah is light because it has i. Still r has further rules.\n#صفات الحروف|Lauteigenschaften|Letter qualities\n113:2 2 ش|التفشّي|Ausbreitung|Spreading|"+window.HUDHUDPlayer.address("ينتشر هواء الشين في الفم. قارنه بصفير السين.","ينتشر هواء الشين في الفم. قارنيه بصفير السين.")+"|Bei sh breitet sich die Luft im Mund aus. Vergleiche mit s.|Air spreads through the mouth for sh. Compare it with the whistle of s.\n1:6 2 ص س ز|الصفير|Pfeifen|Whistling|"+window.HUDHUDPlayer.address("اسمع صوت الصاد الحاد من ممر ضيّق. لا تضف صفيراً مصطنعاً.","اسمعي صوت الصاد الحاد من ممر ضيّق. لا تضيفي صفيراً مصطنعاً.")+"|Höre den scharfen Laut durch einen engen Spalt. Nicht extra pfeifen.|Hear the sharp sound through a narrow channel. Do not add a separate whistle.\n1:7 6 ض|الاستطالة|Ausdehnung|Extension|يمتد صوت الضاد على حافة اللسان من خلفها إلى أمامها. ليست مدّاً بالحركات.|Der Ḍād-Klang läuft seitlich von hinten nach vorn. Das ist kein langer Vokal.|The Ḍād sound extends forward along the tongue edge. This is not vowel lengthening.\n1:6 1 ف ح ث ه ش خ ص س ك ت|الهمس|Hauch|Breath flow|"+window.HUDHUDPlayer.address("لاحظ مرور النفس في الهاء الساكنة. تذكّر «فحثّه شخص سكت». يقابله الجهر حيث ينحبس جريان النفس.","لاحظي مرور النفس في الهاء الساكنة. تذكّري «فحثّه شخص سكت». يقابله الجهر حيث ينحبس جريان النفس.")+"|Beim ruhenden h fließt Atem. Beim Gegenstück Dschahr wird der Atemstrom zurückgehalten.|Breath flows through still h. Its opposite, jahr, holds back the breath stream.\n113:2 4 خ ص ض غ ط ق ظ|الاستعلاء|Anhebung|Elevation|يرتفع أقصى اللسان في الخاء وأخواتها «خص ضغط قظ». في باقي الحروف الأصل الاستفال.|Der hintere Zungenbereich hebt sich beim kh und den anderen sechs Lauten. Das Gegenteil heißt Istifāl.|The back of the tongue rises for kh and its six companions. Its opposite is istifāl.\n1:6 2 ص ض ط ظ|الإطباق|Enge am Gaumen|Palatal constriction|في الطاء ينحصر الصوت بين اللسان والحنك. حروف الإطباق أربعة، وكلّها من حروف الاستعلاء.|Beim ṭ wird der Klang zwischen Zunge und Gaumen eingeengt. Alle vier Laute haben auch Anhebung.|For ṭ the sound is confined between tongue and palate. All four letters also have elevation.\n#تحدّيات الوصل|Verbindungsproben|Joining challenges\n75:27 2-3 نْ ۜ ر|السكت|Sakt • kurze Pause|Sakt • brief break|في «مَنْ رَاقٍ» على طريق الشاطبية نقطع الصوت لحظة بلا تنفّس. لا ندغم النون في الراء هنا.|Bei man rāq brichst du den Ton kurz ohne Atemholen ab. Hier kein Verschmelzen.|In man rāq briefly cut the sound without taking a breath. Do not merge n into r here.\n109:4 5 دْ ت|إدغام متجانسين|Gleicher Lautort|Same articulation point|الدال والتاء من مخرج واحد وصفاتهما مختلفة. في عَبَدتُّم أسمع تاء مشددة.|Dāl und Tāʾ haben denselben Ort, aber verschiedene Eigenschaften. Höre das doppelte t.|Dāl and Tāʾ share a point but differ in quality. Hear the doubled t.\n96:1 1 ٱ|همزة الوصل|Verbindungs-Hamza|Joining hamzah|عند البدء نقرأ اِقْرَأْ بكسر الهمزة. همزة الوصل لا تُنطق عند وصلها بما قبلها.|Beginne iqraʾ mit i. Beim Verbinden entfällt die Anfangs-Hamza.|Start iqraʾ with i. The opening hamzah drops when joined to a preceding word.\n108:1 2 أ|همزة القطع|Feste Hamza|Permanent hamzah|"+window.HUDHUDPlayer.address("همزة أَعْطَيْنَاكَ ثابتة في الابتداء والوصل. اسمعها بعد إِنّا.","همزة أَعْطَيْنَاكَ ثابتة في الابتداء والوصل. اسمعيها بعد إِنّا.")+"|Höre den Neueinsatz nach innā. Diese Hamza bleibt auch beim Verbinden.|Hear the fresh onset after innā. This hamzah remains audible when joining.\n#قوة الصوت وجريانه|Halten und Fließen|Holding and flowing\n96:1 1 ء ج د ق ط ب ك ت|الشدة|Verschluss|Closure|في القاف الساكنة ينحبس الصوت تماماً قبل إطلاقه. حروف الشدة «أجد قط بكت».|Beim q wird der Laut vor der Lösung ganz blockiert.|In still q the sound stops completely before release.\n112:1 1 ل ن ع م ر|التوسّط|Zwischenstufe|Moderation|"+window.HUDHUDPlayer.address("لاحظ اللام الساكنة. جزء من الصوت يجري وجزء ينحبس. تذكّر «لن عمر».","لاحظي اللام الساكنة. جزء من الصوت يجري وجزء ينحبس. تذكّري «لن عمر».")+"|Beim l fließt ein Teil des Klangs weiter. Es liegt zwischen Verschluss und freiem Fluss.|Some sound continues through l. It sits between full closure and free flow.\n1:6 3 سْ|الرخاوة|Freier Fluss|Continuity|يجري الصوت في السين الساكنة. حروف الرخاوة هي ما بقي بعد الشدة والتوسط.|Das s kann weiterklingen. Das gilt für die Laute außerhalb der beiden anderen Gruppen.|Still s can keep flowing. This group contains letters outside the other two groups.\n#مراجعة متقدّمة|Für Fortgeschrittene|Further practice\n2:1 1 لَامْ|لازم حرفي مثقّل|Lāzim im Buchstabennamen|Compulsory letter madd|في «الم» نقرأ أسماء الحروف. نمدّ ألف اسم لام ست حركات وتندمج ميمه في الميم التالية.|Lies die Buchstabennamen. Halte das ā im Namen Lām sechs Schläge. Das m verschmilzt mit dem nächsten m.|Read letter names. Hold ā in the name Lām for six beats. Its m merges with the next m.\n83:14 2-3 لْ ۜ ر|سكت على اللام|Sakt nach Lām|Sakt on Lām|في «بل ران» سكتة لطيفة بلا نفس عند حفص من الشاطبية. تبقى اللام واضحة.|Bei bal rāna unterbrich kurz ohne Einatmen. Das l bleibt hörbar.|In bal rāna break briefly without breathing. The l stays clear.\n26:63 5-6 بْ ب|إدغام متماثلين|Identische Laute|Identical letters|"+window.HUDHUDPlayer.address("في اضرب بعصاك تندمج الباء الأولى في الثانية وتسمع باء مشدّدة بلا قلقلة للأولى.","في اضرب بعصاك تندمج الباء الأولى في الثانية وتسمعين باء مشدّدة بلا قلقلة للأولى.")+"|Die beiden b werden zu einem doppelten b. Kein Nachklang am ersten b.|The two b sounds merge into one doubled b. Do not bounce the first b.\n23:97 1-2 لْ ر|إدغام متقاربين|Nahe Lautorte|Nearby points|في «وقل ربِّ» يقترب مخرج اللام من الراء، فتدخل اللام الساكنة في الراء وصلاً.|Bei wa-qul rabbi geht l beim Verbinden in r über. Ihre Lautorte liegen nahe beieinander.|In wa-qul rabbi the l merges into r when joining. Their articulation points are close.\n87:16 4 نْ ي|إظهار مطلق|Klar im Wort|Clear within a word|"+window.HUDHUDPlayer.address("في الدنيا تبقى النون واضحة لأن الياء معها في كلمة واحدة. واحفظ أيضاً بُنيان، صِنوان، قِنوان.","في الدنيا تبقى النون واضحة لأن الياء معها في كلمة واحدة. واحفظي أيضاً بُنيان، صِنوان، قِنوان.")+"|In ad-dunyā bleibt n vor y im selben Wort klar. Weitere Beispiele sind bunyān, ṣinwān und qinwān.|In ad-dunyā, n stays clear before y in the same word. Other examples are bunyān, ṣinwān and qinwān.\n#أبحث في الآيات|Im Vers finden|Find it in the verse\n113:5 3 ء|إظهار التنوين|Klares Tanwīn|Clear tanwīn|"+window.HUDHUDPlayer.address("بعد تنوين حَاسِدٍ همزة، فأظهر التنوين عند الوصل.","بعد تنوين حَاسِدٍ همزة، فأظهري التنوين عند الوصل.")+"|Auf das Tanwīn von ḥāsidin folgt Hamza. Sprich es deutlich.|Hamzah follows the tanwīn of ḥāsidin. Sound it clearly.\n78:13 2 و|إدغام التنوين بغنة|Tanwīn mit Nasenklang verschmelzen|Merge tanwīn with ghunnah|بعد تنوين سِرَاجاً واو، فنُدغم بغنة عند الوصل.|Auf sirājan folgt w. Verbinde mit Nasenklang.|A w follows sirājan. Merge with nasal sound.\n107:4 1 ل|إدغام التنوين بلا غنة|Tanwīn ohne Nasenklang verschmelzen|Merge tanwīn without ghunnah|بعد التنوين لام، فندغم بلا غنة.|Auf das Tanwīn folgt l. Verbinde ohne Nasenklang.|An l follows the tanwīn. Merge without nasal sound.\n78:12 3 ش|إخفاء التنوين|Verdecktes Tanwīn|Concealed tanwīn|بعد تنوين سَبْعاً شين، فنُخفيه مع الغنة.|Vor sh wird Tanwīn mit Nasenklang verborgen.|Conceal the tanwīn before sh with ghunnah.\n96:14 2 ب|الإخفاء الشفوي|Lippen-Ikhfāʾ|Lip concealment|في آخر يَعْلَم ميم ساكنة تليها الباء في الكلمة التالية.|Auf das ruhende m in yaʿlam folgt b.|A b follows the still m of yaʿlam.\n97:1 5 دْ|قلقلة صغرى|Kleine Qalqala|Light qalqalah|الدال ساكنة في وسط القَدْر. أطلقها دون إضافة حركة.|Löse das d in al-qadr ohne zusätzlichen Vokal.|Release the d in al-qadr without an extra vowel.\n78:19 2 ا ء|مدّ متصل|Verbundenes Madd|Joined madd|الألف والهمزة في السَّمَاءِ في كلمة واحدة.|In as-samāʾ stehen ā und Hamza im selben Wort.|In as-samāʾ the ā and hamzah are in the same word.\n109:2 1 ا|بداية المد المنفصل|Anfang des getrennten Madd|Start of separate madd|في لَا ألف مدّ وبعدها همزة في أول أَعْبُدُ.|Das ā in lā steht vor der Hamza des nächsten Wortes.|The ā in lā precedes the hamzah of the next word.\n").trim().split('\n')){
 if(line[0]==='#'){units.push({name:line.slice(1),rows:[]});continue}
 const [key,...text]=line.split('|'),[ref,span,...letters]=key.split(' '),[s,a]=ref.split(':').map(Number),[lo,hi=lo]=span.split('-').map(Number);
 const row={s,a,lo,hi,letters:letters.join(' '),words:v[n[s-1][2]+a-1][2].split(' '),title:text.slice(0,3).join('|'),desc:text.slice(3).join('|'),i:cards.length};
 units.at(-1).rows.push(row);cards.push(row)
}
const shuffle=items=>{const out=items.slice();for(let i=out.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out};
let live=false;
function present({lang='ar',onClose,onComplete}={}){
 if(live)return;live=true;
 const t=x=>x.split('|')[{ar:0,de:1,en:2}[lang]??0],num=x=>String(x).replace(/\d/g,c=>lang==='ar'?'٠١٢٣٤٥٦٧٨٩'[c]:c);
 const E=(p,k,c='',txt='')=>{const e=document.createElement(k);e.className=c;e.textContent=txt;p.append(e);return e};
 const B=(p,l,f,c='')=>{const b=E(p,'button',c,l);b.type='button';b.onclick=f;return b};
 const ar=(p,c,x)=>{const a=E(p,'div',c,x);a.lang='ar';a.dir='rtl';return a};
 const d=E(document.body,'dialog','tj56');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';
 const title=t('أكتشف التجويد|Ich entdecke Tadschwīd|Discover tajwid');d.setAttribute('aria-label',title);
 const head=E(d,'header'),back=B(head,t('خروج|Zurück|Exit'),()=>d.close()),banner=E(head,'strong','',title);
 const progress=E(head,'bdi'),body=E(d,'div','tjBody');
 const session='hh-tajwid-hafs56',audio=new Audio();
 let viewed=new Set(),won=new Set(),u=0,k=0,mode='menu',quiz=[],round=0,generation=0,url,repeat=0,source=null,db;
 try{const state=JSON.parse(localStorage.getItem(session));if(state?.version===1){viewed=new Set(state.v.filter(i=>cards[i]));won=new Set(state.w.filter(i=>units[i]))}}catch{}
 function persist(){try{localStorage.setItem(session,JSON.stringify({version:1,v:[...viewed],w:[...won]}))}catch{}}
 function stop(){generation++;audio.onended=audio.onerror=audio.onplaying=null;audio.pause();audio.removeAttribute('src');audio.load();if(url)URL.revokeObjectURL(url);url=source=null}
 d.onclose=()=>{stop();db?.close();live=false;d.remove();onClose?.()};
 d.oncancel=e=>{if(mode!=='menu'){e.preventDefault();menu()}};
 d.showModal();
 function reset(m){
  stop();mode=m;body.replaceChildren();body.scrollTop=0;body.className='tjBody '+m;
  back.textContent=m==='menu'?t('خروج|Zurück|Exit'):t('الدروس|Übersicht|Lessons');
  back.onclick=m==='menu'?()=>d.close():menu;banner.textContent=m==='menu'?title:t(units[u].name);
  progress.textContent=num(won.size)+' / '+num(units.length);
 }
 function basics(){
  reset('study');banner.textContent=t('مفاتيح التجويد|Grundlagen|First steps');
  const box=E(body,'div','keys56');
  const rows=[
   ['بَ  بِ  بُ','الحركة|Vokalzeichen|Vowel signs',(window.HUDHUDPlayer.address("الفتحة والكسرة والضمة أصوات قصيرة. جرّبها بالتساوي. زمن واحد منها حركة، وليس ثانية ثابتة.","الفتحة والكسرة والضمة أصوات قصيرة. جرّبيها بالتساوي. زمن واحد منها حركة، وليس ثانية ثابتة.")+"|Sprich ba, bi, bu gleich kurz. Ein Schlag dauert einen kurzen Vokal, keine feste Sekunde.|Say ba, bi, bu equally briefly. One beat is a short vowel, not a fixed second.")],
   ['مِنْ   •   رَبِّي','سكون وشدّة|Sukūn und Schadda|Sukūn and shaddah','الحرف الساكن لا حركة له. المشدّد حرفان من جنس واحد، الأول ساكن والثاني متحرّك.|Ein ruhender Buchstabe hat keinen Vokal. Die Schadda verdoppelt ihn. Erst ohne Vokal, dann mit Vokal.|A still letter has no vowel. A doubled letter is two alike, the first still and the second vowelled.'],
   ['ـٌ  ـٍ  ـً','التنوين|Tanwīn|Tanwīn',(window.HUDHUDPlayer.address("نون ساكنة نسمعها في آخر الاسم عند الوصل ولا نكتبها نوناً. ابحث عن بداية الكلمة التالية لتعرف حكمها.","نون ساكنة نسمعها في آخر الاسم عند الوصل ولا نكتبها نوناً. ابحثي عن بداية الكلمة التالية لتعرفي حكمها.")+"|Beim Verbinden hörst du am Wortende ein n. Der nächste Buchstabe bestimmt die Regel.|When joining, hear an extra n at the end of a noun. Look at the next letter to find the rule.")],
   ['مِنْ  •  عَمَّ','الغنّة|Nasenklang|Ghunnah',(window.HUDHUDPlayer.address("رنين من الخيشوم يصاحب النون والميم. اسمعه من القارئ وقلّده بهدوء دون ضغط.","رنين من الخيشوم يصاحب النون والميم. اسمعيه من القارئ وقلّديه بهدوء دون ضغط.")+"|Höre auf den Nasenklang von n und m. Sprich entspannt nach.|Hear the nasal sound that accompanies n and m. Repeat gently without forcing it.")],
   ['مَا  •  فِي','المدّ|Dehnung|Lengthening','أطيل الصوت بحرف المد. أعدّ حركتين متساويتين للمدّ الطبيعي بما يناسب سرعة القراءة.|Dehne den Vokal beim natürlichen Madd zwei gleiche Schläge im Lesetempo.|Stretch a natural long vowel for two equal beats at your reading pace.'],
   ['ٱلۡفَلَقِ','الوصل والوقف|Verbinden und Anhalten|Joining and stopping','الوصل متابعة القراءة، والوقف قطع الصوت للتنفّس. عند الوقف على الفلق تسكن القاف، وفي الوصل نقرأها مكسورة.|Lies weiter oder halte zum Atmen an. Beim Stopp endet al-falaq mit q, verbunden mit qi.|Keep reading or stop for breath. At a stop al-falaq ends in q. When joined it ends in qi.']
  ];
  rows.forEach(([example,key,detail])=>{
   const card=E(box,'div','key56');E(card,'h3','',t(key));ar(card,'letters56',example);E(card,'p','',t(detail))
  });
  B(body,t('إلى الدروس|Zu den Lektionen|Go to lessons'),menu,'main56')
 }
 function menu(){
  reset('menu');
  const intro=E(body,'div','tjIntro'),image=E(intro,'img');image.src=cover;image.alt='';
  const desc=E(intro,'div');E(desc,'small','',t('حفص عن عاصم • الشاطبية|Ḥafṣ nach ʿĀṣim • ash-Shāṭibiyya|Ḥafṣ from ʿĀṣim • al-Shāṭibiyyah'));
  E(desc,'h2','',t('من أين يخرج الصوت؟|Wo entsteht der Laut?|Where does sound begin?'));
  E(desc,'p','',t((window.HUDHUDPlayer.address("اسمع الآية، جرّب مع معلّمك، ثم اختبر نفسك. يُحفظ تقدّمك بعد كل تمرين.","اسمعي الآية، جرّبي مع معلّمك، ثم اختبري نفسك. يُحفظ تقدّمك بعد كل تمرين.")+"|Höre den Vers, übe mit deiner Lehrkraft und teste dich. Dein Fortschritt wird gespeichert.|Listen to the verse, practise with your teacher and test yourself. Progress is saved as you go.")));
  B(desc,t(viewed.size?(window.HUDHUDPlayer.address("تابع","تابعي")+"|Weiter|Continue"):(window.HUDHUDPlayer.address("ابدأ","ابدئي")+"|Start|Start")),()=>enter(Math.max(0,units.findIndex((a,i)=>!won.has(i)))),'main56');
  B(desc,t('قبل أن أبدأ • ستة مفاتيح|Vor dem Start • 6 Grundlagen|Before I start • 6 basics'),basics,'base56');
  const list=E(body,'div','units56');
  units.forEach((unit,i)=>{
   const b=B(list,'',()=>enter(i),'tile56');E(b,'b','',won.has(i)?'✓':num(i+1));
   const text=E(b,'div');E(text,'strong','',t(unit.name));const done=unit.rows.filter(r=>viewed.has(r.i)).length;
   E(text,'small','',num(done)+' / '+num(unit.rows.length)+' · '+t(i<4?'مخارج|Lautorte|Articulation':'تطبيق|Übung|Practice'));
   const meter=E(text,'progress');meter.max=unit.rows.length;meter.value=done;
  });
  E(body,'small','credits56',t('الرسوم تقريبية. الاختبار يقيّم الاختيار ولا يحكم على النطق.|Die Skizzen sind vereinfacht. Der Test prüft Auswahl, nicht Aussprache.|Diagrams are simplified. Questions test recognition, not pronunciation.')+' · Quran Foundation / Every Ayah · '+t('الحصري|Al-Husary|Al-Husary'))
 }
 function enter(i){u=i;if(i===14){startQuiz();return}k=Math.max(0,units[i].rows.findIndex(x=>!viewed.has(x.i)));learn()}
 function verse(p,r,show){
  const block=ar(p,'verse56','');r.words.forEach((w,i)=>{E(block,show&&i+1>=r.lo&&i+1<=r.hi?'mark':'span','',w);block.append(' ')});
  requestAnimationFrame(()=>{const mark=block.querySelector('mark');if(mark&&block.isConnected&&block.scrollHeight>block.clientHeight)block.scrollTop=mark.getBoundingClientRect().top-block.getBoundingClientRect().top+block.scrollTop-block.clientHeight/3});
  E(p,'small','ref56',(lang==='ar'?n[r.s-1][0]:n[r.s-1][1])+' · '+num(r.a));
 }
 function local(r){
  return new Promise(resolve=>{
   try{
    const req=indexedDB.open('hud-hud-mushaf55',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('surahs');
    req.onerror=req.onblocked=()=>resolve();
    req.onsuccess=()=>{const b=req.result;if(!d.open){b.close();resolve();return}
     db?.close();db=b;const q=b.transaction('surahs').objectStore('surahs').get('0-'+r.s);
     q.onsuccess=()=>resolve(q.result?.clips[r.a-1]);q.onerror=()=>resolve()
    }
   }catch{resolve()}
  })
 }
 function listen(p,r){
  const row=E(p,'div','row56'),play=B(row,'',()=>toggle(1),'play56'),again=B(row,t((window.HUDHUDPlayer.address("كرّر ٣ مرات","كرّري ٣ مرات")+"|3-mal|Repeat 3×")),()=>toggle(3),'again56');
  const status=E(p,'small','status56');status.setAttribute('role','status');
  function label(){play.textContent=t((window.HUDHUDPlayer.address("استمع للآية","استمعي للآية")+"|Vers hören|Hear verse"));status.textContent=t('الحصري|Al-Husary|Al-Husary')}
  label();
  async function toggle(times){
   if(source&&!audio.paused&&times===1){audio.pause();play.textContent=t((window.HUDHUDPlayer.address("تابع","تابعي")+"|Weiter|Resume"));return}
   if(source&&audio.paused&&times===1){audio.play().catch(()=>error(generation));return}
   stop();const g=generation;repeat=times;
   status.textContent=t('جارٍ التحميل…|Lädt…|Loading…');
   let blob=await local(r);if(g!==generation)return;
   const pad=x=>String(x).padStart(3,'0');
   source=blob?(url=URL.createObjectURL(blob)):'https://everyayah.com/data/Husary_64kbps/'+pad(r.s)+pad(r.a)+'.mp3';
   audio.onplaying=()=>{play.textContent=t((window.HUDHUDPlayer.address("توقّف","توقّفي")+"|Pause|Pause"));status.textContent=t('الحصري|Al-Husary|Al-Husary')+' · '+num(times-repeat+1)+' / '+num(times)};
   audio.onerror=()=>error(g);audio.onended=()=>{if(--repeat){audio.currentTime=0;audio.play().catch(()=>error(g))}else{stop();label()}};
   audio.src=source;audio.play().catch(()=>error(g))
  }
  function error(g){if(g===generation){stop();label();status.textContent=t((window.HUDHUDPlayer.address("راجع الاتصال أو نزّل السورة بصوت الحصري من المصحف.","راجعي الاتصال أو نزّلي السورة بصوت الحصري من المصحف.")+"|Verbindung prüfen oder Sure mit Al-Husary herunterladen.|Check connection or download this surah with Al-Husary in the reader."))}}
 }
 function fig(p,r,blind=false){
  let i=r.i;const frame=E(p,'div','atlas57'),a=E(frame,'div','figure56'),caption=E(frame,'small','caption56');
  let variant=0,zoom=false,raf,svg,x,y,top;
  const labels=['الجوف|Mundraum|Cavity','أقصى الحلق|Untere Kehle|Lower throat','وسط الحلق|Rachenmitte|Middle throat','أدنى الحلق|Obere Kehle|Upper throat','أقصى اللسان|Zungengrund|Tongue back','أمام موضع القاف|Vor dem Qāf|Just ahead of Qāf','وسط اللسان|Zungenmitte|Tongue middle','الحافة والأضراس|Rand und Backenzähne|Side and molars','الحافة الأمامية|Vorderer Rand|Front edge','اللثة خلف الثنايا|Hinter den Schneidezähnen|Behind upper teeth','ظهر الطرف|Spitzenrücken|Top of tip','أصول الثنايا|Zahnansatz|Tooth bases','قرب الثنايا السفلى|Untere Schneidezähne|Near lower teeth','أطراف الثنايا|Schneidekante|Tooth edges','باطن الشفة السفلى|Untere Lippeninnenseite|Inner lower lip','بين الشفتين|Beide Lippen|Both lips','الخيشوم|Nasenraum|Nasal passage'];
  function pose(f){
   const lerp=(a,b)=>a+(b-a)*f;
   const set=(sel,path)=>svg.querySelector(sel).setAttribute('d',path);
   if(top){
    const edge=lerp(179,i===7?106:144),h=lerp(156,i===8?76:119);
    set('[data-top57]',`M158 350 C${edge} 294 ${edge} ${h} 250 ${h} C${500-edge} ${h} ${500-edge} 294 342 350 Q250 403 158 350`)
   }else{
    const rest=[151,245,188,237,222,215,275,218,318,222,357,258,350,311];
    const end={
     3:[150,245,195,244,235,218,284,216,330,210,362,239,351,306],
     4:[150,245,198,254,286,141,321,161,352,179,357,254,350,311],
     5:[150,245,192,251,230,136,275,143,324,150,355,253,350,311],
     6:[149,244,171,207,167,151,219,145,287,135,351,255,350,311],
     9:[157,169,179,168,204,217,253,221,309,226,356,264,350,311],
     10:[162,168,184,139,220,218,255,223,312,231,350,275,350,311],
     11:[140,181,173,170,201,220,253,222,310,225,357,267,350,311],
     12:[141,239,167,199,204,194,249,204,320,219,358,258,350,311],
     13:[109,216,147,207,203,196,251,208,316,225,354,260,350,311],
     16:[157,169,179,168,204,217,253,221,309,226,356,264,350,311]
    }[i]||rest;
    const [tx,ty,...curve]=rest.map((q,j)=>lerp(q,end[j]));
    set('[data-muscle57]',`M${tx} ${ty}C${curve.join(' ')} Q352 365 318 356 Q239 344 184 285 Q${tx-13} ${ty+13} ${tx} ${ty}`);
    set('[data-shine57]',`M${tx+8} ${ty+7} C${curve[0]} ${curve[1]+11} ${curve[2]} ${curve[3]+10} ${curve[4]} ${curve[5]+10}`);
    const lip=i===14?[58,244,74,225,120,210,117,252]:i===15?(variant?[55,209,71,217,96,207,116,250]:[37,232,57,230,82,232,117,254]):[54,247,58,230,89,239,116,262];
    const [l,h,b,c,e,g,j,k]=[54,247,58,230,89,239,116,262].map((v,index)=>lerp(v,lip[index]));
    set('[data-lip57]',`M75 270Q47 264 ${l} ${h}Q${b} ${c} ${e} ${g}L${j} ${k}Q96 286 75 270`);
    if(i===15&&variant)svg.querySelector('.pin57').setAttribute('transform','translate(76 215)')
   }
   svg.querySelector('.pin57').style.opacity=.1+.9*f;
   if(top)for(const e of svg.querySelectorAll('path[stroke="#ffde72"],path[stroke="#563420"]'))e.style.opacity=f*(e.getAttribute('stroke')==='#563420'?.45:1)
  }
  function move(){
   cancelAnimationFrame(raf);
   if(i<3||i===16){svg.querySelectorAll('.flow57,.pin57').forEach(el=>el.animate([{opacity:.25},{opacity:1}],{duration:1250}));return}
   const start=performance.now();
   function step(time){if(!a.isConnected)return;const f=Math.min(1,Math.max(0,(time-start)/1550));pose(f*f*(3-2*f));if(f<1)raf=requestAnimationFrame(step)}
   raf=requestAnimationFrame(step)
  }
  function view(){
   const w=top?352:230,h=w*.812;
   svg.setAttribute('viewBox',zoom?[Math.max(0,Math.min(500-w,x-w/2)),Math.max(0,Math.min(406-h,y-h/2)),w,h].join(' '):'0 0 500 406');
   enlarge.textContent=zoom?t('الرسم كاملاً|Ganzes Bild|Full view'):t('تكبير الموضع|Vergrößern|Zoom in');
   enlarge.setAttribute('aria-pressed',String(zoom))
  }
  function draw(){
   cancelAnimationFrame(raf);
   const model=anatomy(i,variant);a.innerHTML=model.s;svg=a.firstChild;[x,y]=model.target;top=model.top;
   caption.textContent=t(top?'من الأعلى|Von oben|Top view':'مقطع جانبي|Seitenansicht|Side view')+(blind?'':'  ·  '+t(labels[i]));
   view();pose(1);
   if(!blind&&i===15)caption.textContent=t(['واو غير مدية • فتحة بين الشفتين|Wāw • kleine Öffnung|Wāw • small opening','الباء • انطباق الشفتين|Bāʾ • Lippenschluss|Bāʾ • closed lips','الميم • انطباق مع غنّة|Mīm • mit Nasenklang|Mīm • closed with nasal sound'][variant])
  }
  const controls=E(frame,'div','tools57');
  const enlarge=B(controls,'',()=>{zoom=!zoom;view()});
  B(controls,t(i<3||i===16?(window.HUDHUDPlayer.address("تتبّع الصوت","تتبّعي الصوت")+"|Klangweg|Trace sound"):(window.HUDHUDPlayer.address("شاهد الحركة","شاهدي الحركة")+"|Bewegung|Show movement")),move,'watch57');
  if(i===15&&!blind){
   const sub=E(frame,'div','tools57');sub.dir='rtl';
   ['و','ب','م'].forEach((letter,j)=>{const bt=B(sub,letter,()=>{variant=j;draw();for(const b of sub.children)b.classList.toggle('chosen56',b===bt);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)move()},j?'':'chosen56');bt.lang='ar'})
  }
  if(!blind&&i>=4&&i<=14){
   const other=({4:5,5:4,6:5,7:8,8:7,9:10,10:9,11:13,12:11,13:11,14:13})[i];
   B(controls,t((window.HUDHUDPlayer.address("قارن","قارني")+"|Vergleich|Compare")),()=>{
    const box=E(d,'dialog','compare57');box.dir=d.dir;
    const hd=E(box,'header');E(hd,'strong','',t((window.HUDHUDPlayer.address("قارن المخرجين","قارني المخرجين")+"|Lautorte vergleichen|Compare points")));
    B(hd,t('عودة|Zurück|Back'),()=>box.close());
    const both=E(box,'div','pair57');
    [i,other].forEach((idx,k)=>{
     const col=E(both,'div','col57'),row=cards[idx];ar(col,'letters56',row.letters);
     const model=anatomy(idx);
     const art=E(col,'div','figure56');
     art.innerHTML=model.s.replaceAll('hh57','cmp'+k+'x').replaceAll('shade57','shadeCmp'+k);
     const saved=[svg,top,i,variant];svg=art.firstChild;top=model.top;i=idx;variant=0;pose(1);
     [svg,top,i,variant]=saved;
     E(col,'strong','',t(labels[idx]));
     E(col,'p','',t(row.desc))
    });
    box.onclose=()=>box.remove();box.showModal();
   })
  }
  draw();
  if(!blind){
   const parts=E(frame,'div','key57');
   for(const [color,label] of (top?[['#eee1c5','الأسنان العليا|Obere Zähne|Upper teeth'],['#dc7553','اللسان|Zunge|Tongue'],['#ffdb68','التلامس|Kontakt|Contact']]:[['#f9efcb','الأسنان|Zähne|Teeth'],['#dc7553','اللسان|Zunge|Tongue'],['#12675b','المخرج|Lautort|Sound point']])){
    const chip=E(parts,'span','',t(label));chip.style.setProperty('--swatch',color)
   }
  }
 }
 function learn(){
  reset('study');const rows=units[u].rows,r=rows[k],isM=u<4;
  const tabs=E(body,'div','tabs56');
  rows.forEach((item,i)=>{const b=B(tabs,isM?item.letters:t(item.title),()=>{k=i;learn()},i===k?'chosen56':'');if(isM){b.dir='rtl';b.lang='ar'}b.setAttribute('aria-pressed',String(i===k))});
  const grid=E(body,'div','grid56'),left=E(grid,'div','example56'),right=E(grid,'div','teach56');
  if(isM)fig(left,r,mode==='quiz');else{verse(left,r,true);listen(left,r)}
  E(right,'small','',num(k+1)+' / '+num(rows.length));
  E(right,'h2','',t(r.title));ar(right,'letters56',r.letters);
  E(right,'p','',t(r.desc));
  if(isM){verse(right,r,true);listen(right,r)}
  const controls=E(right,'div','row56');
  if(k)B(controls,t('السابق|Zurück|Back'),()=>{k--;learn()});
  B(controls,t(k===rows.length-1?'اختبرني|Zum Test|Test me':'التالي|Weiter|Next'),()=>{
   viewed.add(r.i);persist();if(k<rows.length-1){k++;learn()}else startQuiz()
  },'main56');
  if(k<rows.length-1)B(right,t('إلى الاختبار|Direkt zum Test|Skip to quiz'),startQuiz,'plain56')
 }
 function startQuiz(){quiz=shuffle(units[u].rows);round=0;ask()}
 function hunt(r,left,right){
  E(right,'h2','',t(r.title));
  E(right,'p','',t((window.HUDHUDPlayer.address("المس الكلمة التي يبدأ فيها الحكم. انظر أيضاً إلى الحرف التالي.","المسي الكلمة التي يبدأ فيها الحكم. انظري أيضاً إلى الحرف التالي.")+"|Tippe auf das Wort, in dem die Regel beginnt. Beachte den folgenden Buchstaben.|Tap the word where the rule starts. Look at the following letter too.")));
  const block=ar(left,'hunt56',''),info=E(right,'p','feedback56');info.setAttribute('role','status');
  r.words.forEach((word,index)=>{
   const b=B(block,word,()=>{
    if(index!==r.lo-1){b.disabled=true;info.textContent=t((window.HUDHUDPlayer.address("ابحث عن هذا الحرف أو ما قبله","ابحثي عن هذا الحرف أو ما قبله")+"|Suche diesen Buchstaben oder den Laut davor|Look for this letter or the sound before it"))+' · '+r.letters;return}
    for(const x of block.children)x.disabled=true;b.classList.add('correct56');info.textContent=t(r.desc);
    viewed.add(r.i);persist();
    const next=B(right,t(round+1===quiz.length?'أتمّ التدريب|Abschließen|Finish practice':'السؤال التالي|Weiter|Next question'),()=>{if(++round<quiz.length)ask();else finish()},'main56');next.scrollIntoView({block:'nearest'})
   });b.lang='ar';b.dir='rtl'
  });
  E(left,'small','',(lang==='ar'?n[r.s-1][0]:n[r.s-1][1])+' · '+num(r.a));listen(left,r)
 }
 function ask(){
  reset('quiz');const r=quiz[round],isM=u<4;
  const grid=E(body,'div','grid56'),left=E(grid,'div','example56'),right=E(grid,'div','teach56');
  if(u===14)grid.classList.add('huntGrid');
  if(u===14){E(right,'small','',num(round+1)+' / '+num(quiz.length));hunt(r,left,right);return}
  if(isM)fig(left,r,mode==='quiz');else{verse(left,r,true);listen(left,r)}
  E(right,'small','',num(round+1)+' / '+num(quiz.length));
  E(right,'h2','',t(isM?'أيّ صوت يخرج هنا؟|Welcher Laut entsteht hier?|Which sound comes from here?':'ما الحكم في الموضع الذهبي؟|Welche Regel passt zur Markierung?|Which rule fits the gold highlight?'));
  if(!isM)ar(right,'letters56',({17:'نْ ع',18:'ن ي',19:'ن ل',20:'ن ب',21:'ن ش',28:'بّ',45:'ش',46:'ص',47:'ض',48:'هْ',49:'خ',50:'ط'})[r.i]||r.letters);
  if(u===11&&[46,49,50].includes(r.i))E(right,'small','',t(['صوت حادّ|Scharfer Klang|Sharp sound','ارتفاع أقصى اللسان|Zungenrücken hebt sich|Back of tongue rises','انحصار الصوت|Eingeengter Klang|Confined sound'][[46,49,50].indexOf(r.i)]));
  const choices=E(right,'div','choice56'),feedback=E(right,'p','feedback56');feedback.setAttribute('role','status');
  let tries=0;
  const options=shuffle([r,...shuffle(quiz.filter(q=>q!==r)).slice(0,2)]);
  for(const z of options){
   const b=B(choices,isM?z.letters:t(z.title),()=>{
    if(z!==r){b.disabled=true;feedback.textContent=tries++?t(r.desc):t((window.HUDHUDPlayer.address("جرّب ثانية. ","جرّبي ثانية. ")+"|Versuch es noch einmal. |Try again. "))+t(r.desc);return}
    viewed.add(r.i);persist();
    for(const c of choices.children)c.disabled=true;b.classList.add('correct56');
    feedback.textContent=t('صحيح. |Richtig. |Correct. ')+t(r.desc);
    const next=B(right,t(round+1===quiz.length?'أتمّ التدريب|Abschließen|Finish practice':'السؤال التالي|Weiter|Next question'),()=>{if(++round<quiz.length)ask();else finish()},'main56');
    next.scrollIntoView({block:'nearest'})
   });
   if(isM){b.dir='rtl';b.lang='ar'}
  }
  B(right,t((window.HUDHUDPlayer.address("راجع الشرح","راجعي الشرح")+"|Erklärung ansehen|Review lesson")),()=>{k=units[u].rows.indexOf(r);learn()},'plain56')
 }
 function finish(){
  won.add(u);persist();reset('end56');const all=won.size===units.length;
  const card=E(body,'div','final56');E(card,'div','seal56','✓');E(card,'h2','',t(all?'أتممت دروس التجويد|Alle Lektionen geschafft|All lessons complete':'أتممت التدريب|Übung geschafft|Practice complete'));
  E(card,'p','',t((window.HUDHUDPlayer.address("طبّق ما تعلّمته واقرأ على معلّمك ليتأكّد من نطقك.","طبّقي ما تعلّمته واقرئي على معلّمك ليتأكّد من نطقك.")+"|Lies deiner Lehrkraft vor und lass deine Aussprache prüfen.|Read to your teacher for feedback on pronunciation.")));
  if(all){const complete=()=>{if(!d.open)return;d.oncancel=null;localStorageSafe();d.close();window.HUDHUDProgress.mark('tajwid',false,{notes:Array.from(card.querySelectorAll('h1,h2,h3,blockquote,p'),e=>e.textContent)});onComplete?.()};if(window.HUDHUDFinish){complete();return}back.onclick=complete;d.oncancel=e=>{e.preventDefault();complete()};B(card,t('إنهاء|Fertig|Finish'),complete,'main56')}
  else B(card,t('الدرس التالي|Nächste Lektion|Next lesson'),()=>enter(units.findIndex((a,i)=>!won.has(i))),'main56');
  if(!all)B(card,t('أعيد التدريب|Wiederholen|Try again'),startQuiz);
  function localStorageSafe(){try{localStorage.removeItem(session)}catch{}}
 }
 menu()
}

return present}
function open(o={}){return HUDHUDResources.use("quran",()=>{factory=init();return factory(o)},o.onClose,o.lang)}
window.HUDHUDTAJWID=window.HHTajwid={open};
function anatomy(i,variant=0){
 const top=i===7||i===8, nasal=i===16||i===9||i===15&&variant===2;
 const target=[[218,190],[378,352],[379,298],[370,229],[321,160],[275,142],[219,142],[138,200],[250,77],[159,166],[174,157],[143,181],[144,237],[122,211],[120,212],[76,226],[246,94]][i];
 const gradients={skin:['#ffe6b9','#f6b982','#cb7242'],bone:['#ffefcb','#ffcd91','#ee9c62'],gum:['#ffbd91','#df825d','#98402b'],lip:['#ffae79','#dd6443','#9e392b'],tongue:['#ffb48e','#ec7657','#b3412d','#813429'],inner:['#321d1b','#672e24','#97452c'],enamel:['#fffef9','#fff6df','#dbc39c'],rim:['#fff6de','#fbe6c7','#edc99f']};
 let s='<svg viewBox="0 0 500 406" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>';
 for(const [id,colors] of Object.entries(gradients))s+='<linearGradient id="hh57'+id+'" x1="0" x2=".15" y1="0" y2="1">'+colors.map((c,k)=>'<stop offset="'+k/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
 s+='<filter id="shade57" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#552509" flood-opacity=".28"/></filter></defs>';
 const shape=(d,c,more='')=>'<path d="'+d+'" fill="'+(gradients[c]?'url(#hh57'+c+')':c)+'" '+more+'/>';
 const line=(d,c,w,more='')=>shape(d,'none','stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+more);
 const tissue='stroke="#98452f" stroke-width="1.7"',light='stroke="#ffdcaa" stroke-width="3"';
 const track=(d)=>line(d,'#563420',13,'opacity=".45"')+line(d,'#ffde72',9);
 const flow=(d)=>line(d,'#fff9c1',5,'stroke-dasharray="9 12" class="flow57"');
 if(top){
 s+=shape('M85 366Q55 258 92 134C142 -35 358 -35 408 134Q445 258 415 366Q250 420 85 366','gum',tissue);
 s+=shape('M110 358Q102 61 250 57Q398 61 390 358Q250 421 110 358','inner');
 for(let k=0;k<4;k++)s+=line('M'+(173-k*7)+' '+(99+13*k)+'q77 -32 '+(154+k*14)+' 0','#a85238',5);
 const teeth=[[231,51,0,35,48],[194,61,-22,32,46],[161,81,-39,33,45],[137,112,-60,34,44],[121,150,-74,36,45],[113,194,-84,44,48],[110,243,-87,46,49],[110,294,-90,43,47]];
 for(let side of [0,1]){
 s+='<g filter="url(#shade57)" transform="'+(side?'translate(500 0) scale(-1 1)':'translate(0 0)')+'">';
 teeth.forEach(([x,y,a,w,h],j)=>{
 s+='<g transform="translate('+x+' '+y+') rotate('+a+') scale('+w/40+' '+h/50+')">';
 s+=shape('M-19 -9 Q-22 -26 -7 -23Q0 -21 7 -23Q22 -26 19 -8L18 10Q18 24 6 22Q0 21 -6 22Q-20 24 -19 9Z','enamel','stroke="#bb8459" stroke-width="1.4"');
 s+=line('M-13 -6Q-15 -18 -6 -17L10 -17','#fff',4);
 if(j>2)s+=line('M-8 -8Q-4 0 -9 10 M8 -8Q4 0 9 10 M-7 0H7','#cfab7a',2,'opacity=".62"');
 s+='</g>'
 });s+='</g>'
 }
 const tip=i===8?79:119,side=i===7?122:152;
 s+='<g filter="url(#shade57)">'+shape('M158 350 C'+side+' 294 '+side+' '+tip+' 250 '+tip+' C'+(500-side)+' '+tip+' '+(500-side)+' 294 342 350 Q250 403 158 350','tongue',tissue+' data-top57="1"')+'</g>';
 s+=line('M250 145Q246 228 250 321','#9b3928',3,'opacity=".55"')+line('M255 146Q251 228 255 321','#ffab85',2);
 s+=i===7?track('M144 166 Q127 218 138 280 M356 166 Q373 218 362 280'):track('M168 125 Q191 77 250 76 Q309 77 332 125');
 s+=line('M185 310Q172 269 178 219','#ffb18e',5,'opacity=".45"');
 }else{
 s+=shape('M174 11H436Q459 11 459 34V373Q459 394 438 394H307C293 349 253 343 197 354C128 369 87 353 88 314Q89 291 74 271L80 221L82 177Q90 150 69 151C29 155 18 135 45 111L136 25Q149 11 174 11','skin','filter="url(#shade57)"');
 s+=shape('M73 135L147 62C193 18 317 22 367 63Q417 105 409 203L406 386H347Q359 274 314 242L98 250L98 171L252 126Q359 157 352 111Q216 109 73 135','inner',tissue);
 s+=shape('M75 132Q155 115 189 57Q204 34 266 40L323 53C363 67 367 94 344 102Q211 88 75 132','gum');
 for(let k=0;k<3;k++)s+=shape('M'+(135+28*k)+' '+(111-19*k)+' Q'+(191+20*k)+' '+(60-16*k)+' '+(310-11*k)+' '+(82-17*k)+' q24 6 7 12 Q225 '+(73-12*k)+' '+(135+28*k)+' '+(111-19*k),'skin');
 s+=shape('M80 155C198 109 326 89 366 142Q'+(nasal?368:407)+' '+(nasal?162:123)+' '+(nasal?368:408)+' '+(nasal?199:129)+' Q'+(nasal?355:383)+' '+(nasal?220:179)+' 322 162 C280 132 206 130 153 173L114 192Z','gum',tissue);
 s+=shape('M99 155Q218 109 319 125Q214 126 145 162L116 178Z','bone');
 s+=line('M162 164 Q233 112 320 158','#ffbf93',4);
 s+=shape('M90 260L131 251Q168 304 286 317Q120 390 98 321Z','bone');
 s+=shape('M95 269Q113 244 147 260L180 296Q111 294 95 269','gum');
 s+=shape('M114 172Q113 155 125 157Q145 160 139 185L134 211Q132 217 114 211Z M118 245Q128 239 138 245L145 274Q133 300 119 277Z','enamel','stroke="#b17b51" stroke-width="2"');
 s+=line('M121 171L120 202M125 251L128 271','#fff',4);
 s+=shape('M77 177C65 185 50 191 52 205Q54 222 94 213L115 199Q99 175 77 177','lip',tissue);
 s+=line('M59 202Q66 195 80 194','#ffc299',4);
 s+=shape('M75 270Q53 267 54 247Q58 230 89 239L116 262Q96 286 75 270','lip',tissue+' data-lip57="1"');
 s+=shape('M342 390Q365 339 349 309Q319 285 290 299L211 300Q262 348 310 390Z','tongue');
 s+=shape('','tongue',tissue+' data-muscle57="1"');
 s+=line('M321 338 Q301 296 244 281 M305 343 Q250 301 203 295 M335 322 Q325 273 284 256','#983625',4,'opacity=".26"');
 s+=line('M315 158L326 167','#ffe3b4',4,'data-shine57="1"');
 s+=shape('M342 376Q357 339 331 311Q368 324 366 374','gum',tissue);
 s+=shape('M407 364Q387 337 370 358L360 372L408 381Z','gum',tissue);
 if(i>=1&&i<=3)s+=flow('M383 378Q409 191 289 193Q174 191 48 226');
 if(i===0)s+=flow('M383 378Q409 191 289 193Q174 191 48 226');
 if(nasal)s+=flow('M385 375Q390 299 389 158Q400 91 318 99Q182 91 64 137');
 if(i===12)s+=flow('M234 211Q154 205 113 224L46 224');
 if(i===15&&!variant)s+=flow('M166 216L39 224');
 if(i===14)s+=flow('M174 216L126 216L60 223');
 }
 const [x,y]=target;
 if(i<4||i===16)s+=line('M'+(x-12)+' '+(y+19)+' Q'+(x+10)+' '+(y+5)+' '+(x+19)+' '+(y+14),'#ffdf79',3);
 
 s+='<g class="pin57" transform="translate('+x+' '+y+')"><circle r="21" fill="#ffdb6a" opacity=".34"/><circle r="13" fill="#11645a" stroke="#ffe494" stroke-width="5"/><circle r="4" fill="white"/></g></svg>';
 return {s,target,top}
}

if(location.hash==='#tajwid'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
