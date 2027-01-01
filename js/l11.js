/* L11 */(()=>{
'use strict';
const base=new URL('../assets/l11/',document.currentScript.src).href;
const art=k=>base+k+'.webp';
const title='القرآن كتاب الله|Der Koran ist Allahs Buch|The Quran is Allah’s Book';
const labels={room:'ركن القراءة|Leseecke|Reading corner',cover:'مصحف على حامل|Koran auf einem Leseständer|Quran on a stand',town:'بلدة بين الجبال|Stadt zwischen Bergen|Town in the mountains',ribbons:'ثلاث فواصل|Drei Lesezeichen|Three bookmarks',blocks:'مكعّبات مبعثرة|Verstreute Bauklötze|Scattered blocks',castle:'قلعة من المكعّبات|Burg aus Bauklötzen|Block castle',pencils:'أقلام مبعثرة|Verstreute Stifte|Scattered pencils',tin:'أقلام في علبة|Stifte in der Dose|Pencils in a tin'};
const verses=['وَقُولُوا لِلنَّاسِ حُسْنًا','وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ'];
let stories;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
stories=[
 ['blocks','كلمة تبني|Worte, die Mut machen|Words that help',
 ((isGirl?"سقط برج صديقك فحزن. ماذا تقولين له؟":"سقط برج صديقك فحزن. ماذا تقول له؟")+"|Der Turm deines Freundes ist umgefallen. Er ist traurig. Was sagst du?|Your friend’s tower fell over. He feels sad. What do you say?"),
 ['لن تنجح أبداً!|Das schaffst du nie!|You’ll never get it right!','أعجبتني فكرتك. هل نبنيه معاً؟|Deine Idee gefällt mir. Bauen wir ihn zusammen wieder auf?|I like your idea. Shall we rebuild it together?'],1,
 'شجّعتَه بكلمة طيّبة، فبنيتما قلعة معاً. هكذا يكون حُسن الكلام.|Deine freundlichen Worte haben ihm Mut gemacht. Gemeinsam habt ihr eine Burg gebaut.|Your kind words encouraged him. Together you built a castle.',
 ((isGirl?"تخيّلي أن برجك هو الذي سقط. ماذا تحبّين أن تسمعي؟":"تخيّل أن برجك هو الذي سقط. ماذا تحبّ أن تسمع؟")+"|Was würdest du gern hören, wenn dein Turm umfällt?|If your tower fell, what would you like to hear?")],
 ['pencils','معاً في الصفّ|Gemeinsam im Klassenzimmer|Together in class',
 'تناثرت أقلام زميلتك قبل الدرس. كيف تتعاون معها؟|Die Stifte deiner Mitschülerin liegen verstreut auf dem Tisch. Wie hilfst du ihr vor dem Unterricht?|Your classmate’s pencils spilled just before class. How can you work together?',
 ['أجمع الأقلام معها ونرتّبها في العلبة|Wir sammeln die Stifte gemeinsam ein und legen sie in die Dose.|We pick up the pencils together and put them in the tin.','أراقبها وأقول لها أن تسرع|Ich schaue zu und sage ihr, sie soll sich beeilen.|I watch and tell her to hurry.'],0,
 'عادت الأقلام إلى مكانها. تعاونتما على عمل نافع، وهذا من البِرّ.|Alle Stifte sind wieder in der Dose. Ihr habt einander geholfen und gemeinsam etwas Gutes getan.|The pencils are back in the tin. You helped each other do something good.',
 'ما الجزء الذي يمكنك أن تقوم به معها؟|Was kannst du selbst übernehmen?|Which part can you help with?']
];
});

let lessons;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
lessons=[
 ['room','في ركن القراءة|In der Leseecke|In the reading corner',
 ((isGirl?"بين كلّ هذه الكتب، هناك كتاب نقرأه في صلاتنا. المسي المصحف على الطاولة.":"بين كلّ هذه الكتب، هناك كتاب نقرأه في صلاتنا. المس المصحف على الطاولة.")+"|Aus welchem Buch tragen wir im Gebet Verse vor? Tippe auf das Buch auf dem Tisch.|Which book do we recite verses from in prayer? Tap the book on the table."),
 'touch','هذا المصحف. فيه نقرأ القرآن الكريم، كلام الله.|Das ist ein Koranexemplar. Darin lesen wir Allahs Worte.|This is a mushaf, a written copy of the Quran. In it we read Allah’s words.'],
 ['cover','القرآن الكريم|Der Koran|The Quran',
 'يسألك صديقك عن القرآن. ما الذي يميّزه عن سائر الكتب في رفّ القصص؟|Ein Freund fragt, was den Koran von den Geschichten im Regal unterscheidet. Was sagst du?|A friend asks what makes the Quran different from the storybooks on the shelf. What do you say?',
 ['لأنّ غلافه مزخرف|Sein Einband ist verziert.|Its cover is decorated.','هو كلام الله|Er ist Allahs Wort.|It is the word of Allah.'],1,
 'قد تتغيّر ألوان أغلفة المصاحف. والقرآن الذي نتلوه هو كلام الله.|Die Einbände können verschieden aussehen. Der Koran, den wir vortragen, ist Allahs Wort.|The covers can look different. The Quran we recite is the word of Allah.',
 ((isGirl?"قد يكون لكتاب القصص غلاف جميل أيضاً. فكّري في الكلام الذي نقرؤه.":"قد يكون لكتاب القصص غلاف جميل أيضاً. فكّر في الكلام الذي نقرؤه.")+"|Auch ein Geschichtenbuch kann schön aussehen. Denk an die Worte darin.|A storybook can have a beautiful cover too. Think about the words inside.")],
 ['town','كيف وصل إلينا القرآن؟|Wie kam der Koran zu uns?|How did the Quran reach us?',
 'نزل جبريل عليه السلام بالقرآن بإذن الله. على أيّ نبيّ نزل القرآن؟|Der Engel Dschibril überbrachte den Koran mit Allahs Erlaubnis. Welcher Prophet empfing ihn?|The angel Jibril brought the Quran by Allah’s permission. Which prophet received it?',
 ['محمد ﷺ|Muhammad ﷺ|Muhammad ﷺ','موسى عليه السلام|Musa, Friede sei mit ihm|Musa, peace be upon him'],0,
 'أنزل الله القرآن على نبيّنا محمد ﷺ، فبلّغه للناس.|Allah offenbarte Muhammad ﷺ den Koran. Der Prophet gab ihn an die Menschen weiter.|Allah revealed the Quran to Muhammad ﷺ, who conveyed it to the people.',
 ((isGirl?"تذكّري درس الكتب والرسل. أنزل الله التوراة على موسى عليه السلام.":"تذكّر درس الكتب والرسل. أنزل الله التوراة على موسى عليه السلام.")+"|Denk an die Bücher und Gesandten. Musa erhielt die Tora.|Remember the books and messengers. Musa received the Torah.")],
 ['cover','لغة القرآن|Die Sprache des Korans|The language of the Quran',
 'أستطيع أن أقرأ شرح المعنى بلغات كثيرة. بأيّ لغة أنزل الله القرآن؟|Ich kann die Bedeutung in vielen Sprachen nachlesen. In welcher Sprache offenbarte Allah den Koran?|I can read explanations in many languages. In which language did Allah reveal the Quran?',
 ['الألمانية|Deutsch|German','الإنجليزية|Englisch|English','العربية|Arabisch|Arabic'],2,
 'نزل القرآن بالعربية. وتساعدنا ترجمة المعاني على الفهم.|Der Koran wurde auf Arabisch offenbart. Eine Übersetzung hilft uns, die Bedeutung zu verstehen.|The Quran was revealed in Arabic. A translation helps us understand its meaning.',
 ((isGirl?"فكّري في اللغة التي نقرأ بها الفاتحة في الصلاة.":"فكّر في اللغة التي نقرأ بها الفاتحة في الصلاة.")+"|In welcher Sprache sprechen wir die Fatiha im Gebet?|Think of the language in which we recite Al-Fatihah in prayer.")],
 ['room','كيف يهديني القرآن؟|Wie leitet mich der Koran?|How does the Quran guide me?',
 'اختلفتُ مع صديقي. أين يظهر أثر ما أقرؤه من القرآن؟|Ich streite mich mit meinem Freund. Wie kann der Koran mir jetzt helfen?|My friend and I disagree. How can the Quran guide me now?',
 ['أختار كلماتي فلا أجرحه|Ich wähle meine Worte, damit ich ihn nicht verletze.|I choose my words so I do not hurt him.','أكتفي بعدّ الصفحات التي قرأتُها|Ich zähle nur die gelesenen Seiten.|I only count the pages I read.'],0,
 'القرآن هداية للناس. يدلّني على الخير في كلامي وأفعالي.|Der Koran zeigt uns den guten Weg. Er hilft mir beim Sprechen und Handeln.|The Quran guides people. It helps me choose what to say and do.',
 'ما الذي سيشعر به صديقك حين يسمع كلامك؟|Wie fühlt sich dein Freund, wenn er deine Worte hört?|How will your friend feel when he hears your words?'],
 ['ribbons','ثلاث فواصل|Drei Lesezeichen|Three bookmarks',
 ((isGirl?"المسي الفواصل الثلاث بأيّ ترتيب لتكتشفي كيف تنتفعين بالقرآن.":"المس الفواصل الثلاث بأيّ ترتيب لتكتشف كيف تنتفع بالقرآن.")+"|Tippe in beliebiger Reihenfolge auf alle drei Lesezeichen.|Tap all three bookmarks in any order to see how to learn from the Quran."),
 'ribbons','أقرأ الآية، وأفهم معناها، وأعمل بها. لنجرّب ذلك الآن.|Ich lese den Vers, verstehe seine Bedeutung und handle danach. Probieren wir es aus!|I read the verse, understand its meaning and put it into practice. Let’s try it.'],
 ['ribbons',((isGirl?"بأيّ موقف تبدئين؟":"بأيّ موقف تبدأ؟")+"|Womit beginnst du?|Where will you start?"),
 ((isGirl?"اختاري الصورة الأولى. سنزور المكانين ونقرأ في كلّ منهما جزءاً من آية.":"اختر الصورة الأولى. سنزور المكانين ونقرأ في كلّ منهما جزءاً من آية.")+"|Wähle ein Bild. Wir besuchen beide Orte und lesen jeweils einen Teil eines Verses.|Pick a picture. We will visit both places and read part of a verse in each one."),
 'route',''],
 null,null,
 ['room','موقف جديد|Eine neue Situation|A new situation',
 ((isGirl?"انضمّ طفل جديد إلى الصفّ. قلتِ له «أهلاً بك، اجلس بجانبي». أيّ عبارة تذكّرك مباشرةً بحُسن الكلام؟":"انضمّ طفل جديد إلى الصفّ. قلتَ له «أهلاً بك، اجلس بجانبي». أيّ عبارة تذكّرك مباشرةً بحُسن الكلام؟")+"|Ein neues Kind kommt in die Klasse. Du sagst „Willkommen! Setz dich zu mir.“ Welche Stelle spricht direkt von freundlichen Worten?|A new child joins your class. You say “Welcome! Sit beside me.” Which passage speaks directly about kind words?"),
 'review',((isGirl?"رحّبتِ به بكلام طيّب. يمكنك العمل بالقرآن كلّ يوم.":"رحّبتَ به بكلام طيّب. يمكنك العمل بالقرآن كلّ يوم.")+"|Du hast das Kind freundlich begrüßt. So kannst du jeden Tag nach dem Koran handeln.|You welcomed the child with kind words. You can put the Quran into practice every day.")],
 ['ribbons','خطوتي اليوم|Mein Schritt für heute|My step today',
 ((isGirl?"اختاري عملاً واحداً تبدئين به اليوم.":"اختر عملاً واحداً تبدأ به اليوم.")+"|Wähle eine Sache, die du heute tun möchtest.|Choose one thing to do today."),
 'plan',''],
 ['cover','رسالتي إلى صديقي|Meine Nachricht|My message',
 ((isGirl?"رتّبي الجملة بدءاً بكلمة «القرآن».":"رتّب الجملة بدءاً بكلمة «القرآن».")+"|Ordne die Satzteile. Beginne mit „Der Koran“.|Put the sentence in order. Start with “The Quran”."),
 'phrase','أنزل الله القرآن على محمد ﷺ لهداية الناس. أقرؤه وأفهم معناه وأعمل به.|Allah offenbarte Muhammad ﷺ den Koran als Wegweisung für uns. Ich lese ihn, verstehe seine Bedeutung und handle danach.|Allah revealed the Quran to Muhammad ﷺ to guide people. I read it, learn what it means and act on it.']
];
});

let active;
function open({lang='ar',onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[{ar:0,de:1,en:2}[lang]];
 const num=i=>i.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
 const el=(p,tag,cls='',str='')=>{const a=document.createElement(tag);a.className=cls;a.textContent=str;p.append(a);return a};
 const btn=(p,label,fn,cls='')=>{const a=el(p,'button',cls,label);a.type='button';a.onclick=fn;a.dataset.sfx='custom';return a};
 const fx=s=>window.HUDHUDSfx?.play(s,true);
 const d=active=el(document.body,'dialog','leaf11');
 d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;d.setAttribute('aria-label',t(title));
 const header=el(d,'header'),exit=btn(header,t('إلى الجناح|Zum Bereich|Back'),()=>d.close(),'exit');
 el(header,'strong','',t(title));const count=el(header,'bdi');
 const track=el(d,'div','track7'),bar=el(track,'div'),main=el(d,'div','layout7');
 const picture=el(main,'div','art7'),panel=el(main,'section'),h=el(panel,'h2'),text=el(panel,'p'),actions=el(panel,'div','actions7'),note=el(panel,'div','note7');
 h.tabIndex=-1;note.setAttribute('role','status');
 let order=[0,1],i=0,passed=false;
 const next=btn(panel,t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue")),()=>{
   if(!passed||!d.open)return;
   passed=false;next.disabled=true;
   if(i===lessons.length-1){window.HUDHUDProgress.mark('l11');onComplete?.();d.close();return}
   i++;fx('page');draw()
 },'next7');
 const feedback=(s,err=false)=>{note.textContent=s;note.classList.toggle('retry',err);fx(err?'retry':'place')};
 function pass(s){
   if(passed)return;
   passed=true;next.disabled=false;feedback(t(s));fx('correct');
   actions.querySelectorAll('button').forEach(b=>b.disabled=true);
   next.focus({preventScroll:true});
   if(next.getBoundingClientRect().bottom>d.getBoundingClientRect().bottom)next.scrollIntoView({block:'nearest'});
 }
 function quote(box,j){
   const q=el(box,'div','arabic11 hh-sacred','﴿'+verses[j]+'﴾');q.dir='rtl';q.lang='ar';
   el(box,'small','',t(j?'نتعاون على الخير وطاعة الله.|Wir helfen einander, Gutes zu tun und Allah zu gehorchen.|We help one another do good and obey Allah.':'نكلّم الناس بكلام طيّب.|Wir sprechen freundlich mit den Menschen.|We speak kindly to people.'))
 }
 function draw(){
  HHPlace.put('l11',i);
  const branch=order[i-7];
  const [k,name,ask,mode,right,ok,no]=lessons[i]||stories[branch];
  picture.classList.remove('skip11');panel.querySelector('.verse11')?.remove();
  if(branch!==undefined){const box=el(panel,'div','verse11');text.before(box);quote(box,branch)}
  next.disabled=true;actions.replaceChildren();note.textContent='';note.className='note7';
  picture.onclick=null;picture.replaceChildren();picture.style.backgroundImage='url("'+art(k)+'")';
  function show(key){
   picture.style.backgroundImage='url("'+art(key)+'")';
   picture.setAttribute('aria-label',t(labels[key]))
  }
  show(k);
  next.textContent=i===lessons.length-1?t('أُنهي الدرس|Abschließen|Finish'):t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue"));
  count.textContent=num(i+1)+' / '+num(lessons.length);bar.style.width=100*(i+1)/lessons.length+'%';
  h.textContent=t(name);text.textContent=t(ask);
  if(mode==='touch'){
   const hit=btn(picture,t('المصحف|Koran|Quran'),()=>{picture.replaceChildren();show('cover');pass(right)},'spot9');
   Object.assign(hit.style,{left:'51%',top:'69%',width:'38%',height:'25%'});
   picture.onclick=e=>{if(e.target===picture&&!passed){hit.classList.add('help9');feedback(t('على الطاولة|Auf dem Tisch|On the table'),true)}}
  }else if(mode==='ribbons'){
   const labels=['أقرأ|Lesen|Read','أفهم|Verstehen|Understand','أعمل|Handeln|Act'];
   const tips=['أتلو آية بهدوء.|Ich lese einen Vers in Ruhe.|I read a verse calmly.','أسأل عن معنى كلمة لا أعرفها.|Ich frage nach, wenn ich ein Wort nicht verstehe.|I ask about a word I do not understand.','أبحث عن موقف أطبّق فيه ما تعلّمتُه.|Ich überlege, wann ich danach handeln kann.|I look for a chance to act on what I learned.'];
   let seen=0;
   labels.forEach((v,j)=>{
    const a=btn(picture,t(v),()=>{
      a.disabled=true;a.textContent='✓';el(actions,'div','tip11',t(v)+' · '+t(tips[j]));
      if(++seen===3)pass(right);else fx('place')
    },'ribbon11');a.style.left=[26,50,73][j]+'%';a.setAttribute('aria-label',t(v))
   })
  }else if(mode==='route'){
   const grid=el(actions,'div','routes11');
   if(matchMedia('(max-width:680px),(max-height:540px)').matches)picture.classList.add('skip11');
   stories.forEach(([key,label],j)=>{
    const a=btn(grid,t(label),()=>{
      order=[j,1-j];a.classList.add('found');show(key);pass(j?'لنساعد في جمع الأقلام.|Wir helfen beim Einsammeln.|Let’s help gather the pencils.':'لنشجّع صديقنا.|Machen wir unserem Freund Mut.|Let’s encourage our friend.')
    });const img=el(a,'img');img.src=art(key);img.alt='';a.prepend(img)
   })
  }else if(mode==='review'){
   [1,0].forEach(j=>{
    const a=btn(actions,'',()=>{
     if(j)return feedback(t((window.HUDHUDPlayer.address("هذا عن التعاون. ابحث عن كلمة «قولوا».","هذا عن التعاون. ابحثي عن كلمة «قولوا».")+"|Hier geht es um Zusammenarbeit. Suche „قولوا“, also „sprecht“.|This is about helping each other. Look for “قولوا”, meaning “speak”.")),true);
     a.classList.add('found');pass(right)
    });
    quote(a,j)
   })
  }else if(mode==='plan'){
   ['أقرأ آية مع أهلي|Einen Vers mit meiner Familie lesen|Read a verse with my family','أسأل عن معنى كلمة|Nach der Bedeutung eines Wortes fragen|Ask what a word means','أشجّع صديقاً|Einem Freund Mut machen|Encourage a friend'].forEach((label,j)=>{
    const a=btn(actions,t(label),()=>{a.classList.add('found');show(['cover','room','castle'][j]);pass(['أختار وقتاً هادئاً نقرأ فيه معاً.|Ich suche eine ruhige Zeit zum Lesen aus.|I can pick a quiet time for us to read together.','أسأل معلّمي ثم أشرح المعنى بأسلوبي.|Ich frage meine Lehrerin und erkläre es dann mit eigenen Worten.|I can ask my teacher and explain it in my own words.','أقول له «أعجبني أنّك حاولت من جديد».|Ich sage „Schön, dass du es noch einmal versucht hast!“|I can say “I’m glad you tried again!”'][j])})
   })
  }else if(mode==='phrase'){
   const parts=t('القرآن،كلام الله،يهديني إلى الخير|Der Koran،ist Allahs Wort،und zeigt mir den guten Weg|The Quran،is the word of Allah،and guides me to what is good').split('،');
   const line=el(actions,'div','line7');let pos=0;
   for(const j of [2,0,1]){
    const b=btn(actions,parts[j],()=>{
     if(j!==pos)return feedback(t((window.HUDHUDPlayer.address("اختر الآن","اختاري الآن")+"|Weiter mit|Next part"))+' «'+parts[pos]+'»',true);
     b.disabled=true;b.hidden=true;line.textContent=parts.slice(0,++pos).join(' ');note.textContent='';
     if(pos===parts.length){pass(right)}else fx('place')
    })
   }
  }else{
   HUDHUDQuiz.mix(actions);mode.forEach((label,j)=>{
    const a=btn(actions,t(label),()=>{
     if(j!==right)return feedback(t(no),true);
     a.classList.add('found');if(branch!==undefined)show(branch?'tin':'castle');pass(ok)
    })
   })
  }
  h.focus({preventScroll:true});d.scrollTop=0
 }
 d.addEventListener('close',()=>{d.remove();if(active===d)active=null;onClose?.()},{once:true});
 d.showModal();
 i=HHPlace.get('l11',12-1)?.at||0;
 if(i)HHPlace.restart(d,lang,()=>{passed=false;i=0;draw()});
 draw()
}
window.HUDHUDL11={open};
if(location.hash==='#l11'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
