(() => {
  'use strict';

  let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
    ar:{
      title:'أتتبّع رحلة الحاج',back:'إلى مسار الحج',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي المرحلة',
      intro:'محطات الرحلة',opening:(isGirl?"هذه رحلة واحدة من رحلات الحجّ. اتبعي الأرقام لنرى أين نذهب كل يوم.":"هذه رحلة واحدة من رحلات الحجّ. اتبع الأرقام لنرى أين نذهب كل يوم."),
      move:(isGirl?"المسي العلامة أو اسحبيها إلى الرقم المضيء.":"المس العلامة أو اسحبها إلى الرقم المضيء."),position:'المحطة',retry:(isGirl?"اقرئي وصف المحطّة وحاولي مرة أخرى.":"اقرأ وصف المحطّة وحاول مرة أخرى."),
      recap:'تتبّعت رحلة الحاج',summary:'مررت بمكة ومِنى وعرفات ومزدلفة، وتعرّفت إلى أعمال الحاج في كل محطة.',
      sources:['صفة حجة النبي ﷺ · مسلم','رحلة الحج · نسك','طواف الوداع · البخاري'],
      stops:[
  [
    "مكة · بيت الله",
    "هذه الكعبة في المسجد الحرام. نتّجه إليها عندما نصلّي."
  ],
  [
    "مِنى · يوم التروية",
    "مِنى وادٍ فيه خيام كثيرة. في اليوم الثامن من ذي الحجّة نذهب إليه ونقضي الليل هناك."
  ],
  [
    "عرفات · يوم عرفة",
    "عرفات أرض واسعة فيها جبل الرحمة. في اليوم التاسع نبقى فيها وندعو الله، حتى لو كنّا جالسين."
  ],
  [
    "مزدلفة · بعد الغروب",
    "مزدلفة مكان بين عرفات ومِنى. نصلّي المغرب والعشاء هنا. المبيت يعني أن نقضي الليل هنا."
  ],
  [
    "مِنى · صباح العيد",
    "اليوم العاشر هو يوم النحر، أوّل أيام عيد الأضحى. نعود إلى مِنى لرمي جمرة العقبة."
  ],
  [
    "مكة · طواف الإفاضة",
    "طواف الإفاضة هو طواف الحجّ. الشوط دورة كاملة حول الكعبة."
  ],
  [
    "مِنى · أيام التشريق",
    "هي الأيام الثلاثة بعد يوم العيد. نبيت في مِنى ونرمي الجمرات الثلاث في كل يوم نبقى فيه للرمي."
  ],
  [
    "مكة · طواف الوداع",
    "قبل السفر نودّع مكة بطواف أخير حول الكعبة. بعض الحجّاج معذورون فلا يلزمهم."
  ]
],
      arafat:['هل لا بدّ من صعود الجبل؟','نعم، يجب صعوده','يكفي أن أكون داخل حدود عرفات'],
      ifadah:['أين أطوف طواف الإفاضة؟','حول الكعبة','حول خيام مِنى'],
    },
    en:{
      title:'Follow the Hajj journey',back:'Back to Hajj',next:'Continue',finish:'Finish lesson',
      intro:'Stops on the journey',opening:"Follow the numbers to see one example of a Hajj journey.",
      move:"Tap the pin or drag it to the glowing number.",position:'Stop',retry:'Read the description and try again.',
      recap:'Journey complete',summary:'I visited Makkah, Mina, Arafat and Muzdalifah, and learnt what pilgrims do at each stop.',
      sources:['The Prophet’s Hajj · Muslim','Hajj journey · Nusuk','Farewell tawaf · Al-Bukhari'],
      stops:[
  [
    "Makkah · the Kaaba",
    "The Kaaba is in the Sacred Mosque. We face it when we pray."
  ],
  [
    "Mina · day 8",
    "Mina is a valley full of tents. On the eighth day of Dhul Hijjah we go there to spend the night."
  ],
  [
    "Arafat · day 9",
    "Arafat is a wide plain with the Hill of Mercy. We stay here and pray to Allah. We may sit down."
  ],
  [
    "Muzdalifah · after sunset",
    "Muzdalifah is between Arafat and Mina. We pray Maghrib and Isha here and stay for the night."
  ],
  [
    "Mina · Eid morning",
    "Day ten is the first day of Eid al-Adha. We return to Mina to throw pebbles at Jamrat al-Aqabah."
  ],
  [
    "Makkah · Tawaf al-Ifadah",
    "This is the tawaf of Hajj. One full circle around the Kaaba is one round."
  ],
  [
    "Mina · days of Tashriq",
    "These are the three days after Eid day. We stay in Mina and throw pebbles at all three places each day we stay for this rite."
  ],
  [
    "Makkah · farewell tawaf",
    "Before we go home, we walk around the Kaaba to say goodbye. Some pilgrims are excused."
  ]
],
      arafat:['Must I climb the hill?','Yes, I must climb it','I can stay anywhere within Arafat'],
      ifadah:['Where do I do Tawaf al-Ifadah?','Around the Kaaba','Around the tents in Mina'],
    },
    de:{
      title:'Den Hadsch-Weg verfolgen',back:'Zurück zur Hadsch',next:'Weiter',finish:'Lektion abschließen',
      intro:'Stationen der Reise',opening:"Folge den Zahlen. So kann eine Hadsch ablaufen.",
      move:"Tippe auf die Figur oder ziehe sie zur leuchtenden Zahl.",position:'Station',retry:'Lies die Beschreibung und versuche es noch einmal.',
      recap:'Die Reise ist geschafft',summary:'Ich kenne Mekka, Mina, Arafat und Muzdalifa und weiß, was Pilger an den Stationen tun.',
      sources:['Die Hadsch des Propheten · Muslim','Hadsch-Reise · Nusuk','Abschiedstawaf · Al-Buchari'],
      stops:[
  [
    "Mekka · die Kaaba",
    "Die Kaaba steht in der Heiligen Moschee. Beim Beten wenden wir uns zu ihr."
  ],
  [
    "Mina · Tag 8",
    "Mina ist ein Tal mit vielen Zelten. Am achten Tag des Monats Dhul-Hiddscha übernachten wir dort."
  ],
  [
    "Arafat · Tag 9",
    "Arafat ist eine weite Ebene mit dem Berg der Barmherzigkeit. Wir bleiben hier und bitten Allah. Wir dürfen auch sitzen."
  ],
  [
    "Muzdalifa · nach Sonnenuntergang",
    "Muzdalifa liegt zwischen Arafat und Mina. Hier beten wir das Abend- und Nachtgebet und übernachten."
  ],
  [
    "Mina · Festmorgen",
    "Tag zehn ist der erste Tag des Opferfests. In Mina werfen wir Kiesel an der Dschamrat al-Aqaba."
  ],
  [
    "Mekka · Tawaf al-Ifada",
    "Das ist die Umrundung zur Hadsch. Einmal ganz um die Kaaba ist eine Runde."
  ],
  [
    "Mina · Taschriq-Tage",
    "Das sind die drei Tage nach dem ersten Festtag. Wir übernachten in Mina und werfen an jedem weiteren Wurftag Kiesel an allen drei Stellen."
  ],
  [
    "Mekka · Abschiedstawaf",
    "Zum Abschied umrunden wir die Kaaba. Manche Pilger sind davon befreit."
  ]
],
      arafat:['Muss ich auf den Hügel steigen?','Ja, ich muss hinauf','Innerhalb von Arafat reicht es'],
      ifadah:['Wo mache ich den Tawaf al-Ifada?','Um die Kaaba','Um die Zelte in Mina'],
    }
  };
});


  const art=['arrival','mina','plain','muzdalifah','basin','mataf','tashriq','farewell'];
  const points=[[14,29],[38,29],[62,29],[86,29],[86,71],[62,71],[38,71],[14,71]];
  const references=['https://sunnah.com/muslim:1218a','https://hajj.nusuk.sa/Journey','https://sunnah.com/bukhari:1755'];
  const element=(tag,text='',className='')=>Object.assign(document.createElement(tag),{textContent:text,className});
  const sound=cue=>window.HUDHUDSfx?.play(cue);
  function button(text,action,className) {
    const control=element('button',text,className);
    control.type='button';
    control.onclick=action;
    return control;
  }
  function picture(asset) {
    const art=element('img','','ramadan-fast-art');
    art.src='assets/ramadan/hajj-journey-'+asset+'.webp';
    art.alt='';
    return art;
  }
  function routeOverlay(scene,destination,numbers) {
    const line=element('span','','hajj-journey-line');
    line.setAttribute('aria-hidden','true');
    scene.append(line);
    for (const [index,[x,y]] of points.entries()) {
      const dot=element('span',numbers.format(index+1),'hajj-journey-dot');
      dot.setAttribute('aria-hidden','true');
      dot.style.left=x+'%';
      dot.style.top=y+'%';
      dot.classList.toggle('is-visited',index<destination);
      dot.classList.toggle('is-current',index===destination);
      scene.append(dot);
    }
  }

  window.HUDHUDHajjJourney={open(lang,onClose,practice) {
    if (document.querySelector('.hajj-journey[open]')) return;
    if (!Object.hasOwn(copy,lang)) lang='ar';
    const t=copy[lang];
    const tr=(ar,en,de)=>({ar,en,de})[lang];
    const numbers=new Intl.NumberFormat(lang,{numberingSystem:lang==='ar'?'arab':'latn'});
    const dialog=element('dialog','','m09-hall-dialog ramadan-fast ramadan-breaks hajj-journey');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    const header=element('header','','m09-hall-head');
    header.append(button(t.back,()=>dialog.close(),''),element('h2',t.title));
    const main=element('main','','ramadan-main');
    dialog.append(header,main);
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});

    function render(progress,title,...contents) {
      const meter=element('progress');
      meter.max=art.length+2;
      meter.value=progress;
      meter.setAttribute('aria-label',t.title);
      const heading=element('h3',title);
      heading.tabIndex=-1;
      main.replaceChildren(meter,heading,...contents);main.scrollTop=0;dialog.scrollTop=0;
      if (dialog.open) heading.focus({preventScroll:true});
    }
    function intro() {if(!practice)HHPlace.put('m45',0);
      render(1,t.intro,picture('arrival'),element('p',t.opening),button(t.next,()=>map(0),'m36-primary'));
    }
    function map(index) {if(!practice)HHPlace.put('m45',1+2*index);
      const label=t.position+' '+numbers.format(index+1)+' · '+t.stops[index][0];
      const next=button(t.next,()=>station(index),'m36-primary');
      next.disabled=true;
      const scene=window.HUDHUDRamadanMotion({
        background:'hajj-journey-board',prop:'hajj-pin',label,
        from:index===0?[14,56]:points[index-1],to:points[index],width:12,
        onDone:()=>{
          const destination=scene.querySelector('.is-current');
          destination.classList.add('is-visited');
          sound('turn');
          next.disabled=false;
          next.focus({preventScroll:true});
        }
      });
      scene.classList.add('hajj-journey-board');
      routeOverlay(scene,index,numbers);
      render(index+2,label,scene,element('p',t.move),next);
    }
    function card(i,title,asset,words,advance){
      render(i+2,title,picture(asset),element('p',words),button(t.next,advance,'m36-primary'));
    }
    function station(i){if(!practice)HHPlace.put('m45',2+2*i);
      const [title,words]=t.stops[i];
      const next=()=>i===7?recap():map(i+1);
      const review=i===2?t.arafat:i===5?t.ifadah:null;
      const after=i===4?rami:i===5?()=>game('tawaf',sai):i===6?three:next;
      if(!review)return card(i,title,art[i],words,after);
      card(i,title,art[i],words,()=>{
        const status=element('p',review[0]),answers=element('div','','ramadan-fast-actions');HUDHUDQuiz.mix(answers,'button');
        const go=button(t.next,after,'m36-primary');go.disabled=true;
        status.setAttribute('role','status');
        review.slice(1).forEach((label,k)=>answers.append(button(label,()=>{
          if(k!==(i===2?1:0)){status.textContent=words;sound('retry');return}
          answers.remove();status.textContent=label;go.disabled=false;sound('correct');go.focus({preventScroll:true});
        },'m36-slot')));
        render(i+2,title,picture(art[i]),status,answers,go);
      });
    }
    function rami(){if(!practice)HHPlace.put('m45',17);
      card(4,tr('ما الجمرة؟','What is a jamrah?','Was ist eine Dschamra?'),'pebbles',
        tr('الجمرة مكان نرمي فيه حصى صغيرة. نرمي طاعةً لله واقتداءً بنبيّنا ﷺ. نحن لا نرمي الشيطان.',
           'A jamrah is a place for throwing small pebbles. We obey Allah and follow the Prophet ﷺ. We are not hitting the devil.',
           'Die Dschamra ist eine Wurfstelle. Wir werfen kleine Steine, weil wir Allah gehorchen und dem Propheten ﷺ folgen. Wir werfen nicht auf den Teufel.'),
        ()=>game('rami',()=>card(4,tr('ماذا بعد الرمي؟','After throwing','Nach dem Werfen'),'mina',
          tr('الهَدْي ذبيحة يقدّمها من عليه هَدْي. يحلق الرجل شعره أو يقصّره، وتقصّ المرأة قليلاً من شعرها.',
             'Hady is an animal offering some pilgrims must give. Men shave or trim their hair. Women trim a little.',
             'Hady ist ein Tieropfer für bestimmte Pilger. Männer rasieren oder kürzen ihr Haar. Frauen kürzen es ein wenig.'),()=>map(5))));
    }
    function three(){if(!practice)HHPlace.put('m45',19);
      card(6,tr('ثلاثة أماكن للرمي','Three places to throw','Drei Wurfstellen'),'tashriq',
        tr('نبدأ بالجمرة الصغرى، ثم الوسطى، ثم العقبة. نرمي سبع حصيات في كلّ مكان.',
           'First the small jamrah, then the middle one, then Aqabah. Seven pebbles at each place.',
           'Zuerst die kleine, dann die mittlere Dschamra, dann Aqaba. An jeder Stelle sieben Steinchen.'),()=>map(7));
    }
    function sai(){if(!practice)HHPlace.put('m45',18);
      card(5,tr('ما السعي؟','What is sa’i?','Was ist Sa’i?'),'sai',
        tr('الصفا والمروة تَلّان صغيران. نمشي بينهما سبعة أشواط. الذهاب شوط، والعودة شوط آخر.',
           'Safa and Marwa are two small hills. We walk between them seven times. Going there counts once, coming back counts again.',
           'Safa und Marwa sind zwei kleine Hügel. Wir gehen sieben Strecken. Hin zählt einmal, zurück noch einmal.'),()=>card(5,tr('لماذا نسعى؟','Why do we walk here?','Warum gehen wir hier?'),'masaa',
            tr('نسعى عبادةً لله. ونتذكّر هاجر، أمّ إسماعيل، حين بحثت عن الماء لطفلها بين الصفا والمروة.',
               'We worship Allah and remember Hajar. She went between Safa and Marwa to find water for her baby, Ismail.',
               'Wir dienen Allah und denken an Hadschar. Sie suchte zwischen Safa und Marwa Wasser für ihr Baby Ismail.'),
            ()=>game('sai',()=>map(6))));
    }
    function game(kind,advance){
      const tawaf=kind==='tawaf',throwing=kind==='rami',walk=kind==='sai';
      const girl=window.HUDHUDPlayer.resolve()==='girl';
      const title=throwing?tr('أرمي جمرة العقبة','Jamrat al-Aqabah','Dschamrat al-Aqaba'):tawaf?tr('أطوف حول الكعبة','Around the Kaaba','Rund um die Kaaba'):tr('أسعى بين الصفا والمروة','Safa and Marwa','Safa und Marwa');
      const ends=[tr('الصفا','Safa','Safa'),tr('المروة','Marwa','Marwa')];
      const hint=throwing?tr(window.HUDHUDPlayer.address("المس الحوض لترمي حصاة. مع كلّ حصاة نقول «الله أكبر».","المسي الحوض لترمي حصاة. مع كلّ حصاة نقول «الله أكبر»."),'Tap the basin to throw one pebble. Say “Allahu akbar” with each throw.','Tippe aufs Becken. Sage bei jedem Stein „Allahu akbar“.'):
        tawaf?tr(window.HUDHUDPlayer.address("ابدأ عند خطّ الحجر الأسود. اجعل الكعبة عن يسارك. المس الطريق لشوط، أو استمرّ بالضغط.","ابدئي عند خطّ الحجر الأسود. اجعل الكعبة عن يسارك. المسي الطريق لشوط، أو استمرّي بالضغط."),'Start in line with the Black Stone. Keep the Kaaba on your left. Tap for a round or hold to keep going.','Starte auf Höhe des Schwarzen Steins. Die Kaaba bleibt links. Tippe für eine Runde oder halte gedrückt.'):
        girl?tr('أمشي بهدوء بين العلامتين الخضراوين أيضاً. يسرع الرجال هنا إذا أمكن.','I keep walking between the green lights. Men go faster here if they can.','Ich gehe auch zwischen den grünen Lichtern. Männer laufen hier schneller, wenn sie können.'):
        tr('أمشي، وأسرع بين العلامتين الخضراوين إن استطعت. النساء يمشين هنا أيضاً.','I go faster between the green lights if I can. Women keep walking.','Zwischen den grünen Lichtern laufe ich schneller, wenn es geht. Frauen gehen weiter.');
      const field=button('',()=>start(false),'hj-field hj-'+kind);
      field.setAttribute('aria-label',title);field.dir='ltr';
      const art=picture(throwing?'basin':tawaf?'mataf':'masaa');art.className='hj-back';field.append(art);
      const add=(cls,txt='')=>{const el=element('span',txt,'hj-'+cls);field.append(el);return el};
      if(tawaf){add('ring');add('line');add('arrow','➜')}
      if(walk){add('lights');add('safa',ends[0]);add('marwa',ends[1]);add('road')}
      if(throwing)add('aim');
      const actor=add(throwing?'stone':'person '+(girl?'girl':'boy'));
      if(!throwing)for(const part of ['foot a','foot b','robe','head'])actor.append(element('span','','hj-'+part));
      const counter=element('div','','hj-score');counter.dir='ltr';counter.setAttribute('role','status');
      const count=element('bdi'),dots=Array.from({length:7},()=>element('span'));
      counter.append(...dots,count);
      const status=element('p',hint,'hj-instruction');
      const action=button('',()=>start(false),'m36-slot hj-start');
      const next=button(t.next,advance,'m36-primary');next.disabled=true;next.hidden=true;
      let n=0,running=false,held=false,ignore=false,origin=0,frame;
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const num=v=>numbers.format(v);
      function update(){
        count.dir=dialog.dir;count.textContent=num(n)+tr(' من ',' of ',' von ')+num(7);
        dots.forEach((dot,i)=>dot.classList.toggle('filled',i<n));
        action.textContent=throwing?tr('أرمي حصاة','Throw a pebble','Stein werfen'):tawaf?tr('أمشي شوطاً','Walk one round','Eine Runde gehen'):tr('إلى ','To ','Nach ')+ends[1-n%2];
        if(n===7){
          held=false;field.disabled=true;action.remove();next.hidden=false;next.disabled=false;
          status.textContent=throwing?tr('سبع حصيات، واحدةً بعد أخرى.','Seven pebbles, one at a time.','Sieben Steine, einer nach dem anderen.'):tawaf?tr('سبعة أشواط! عدنا إلى نقطة البداية.','Seven rounds! Back at the start.','Sieben Runden! Wieder am Start.'):tr('انتهى الشوط السابع عند المروة.','The seventh crossing ends at Marwa.','Der siebte Weg endet bei Marwa.');
          next.focus({preventScroll:true});
        }
      }
      function position(el,x,y){el.style.left=x+'%';el.style.top=y+'%'}
      function place(p){
        if(tawaf){
          const angle=Math.PI*2*p;
          position(actor,50+34*Math.sin(angle),51+35*Math.cos(angle));
        }else if(walk){
          // Map elapsed time to distance. The middle section takes half as long for the boy.
          const d=girl?p:p<.4?p*.85:p<.6?.34+(p-.4)*1.6:.66+(p-.6)*.85;
          const x=10+80*(n%2?1-d:d);
          position(actor,x,81);field.classList.toggle('in-green',x>=37.2&&x<=62.8);
        }else{
          const x=36+n*4.6;
          position(actor,50+(x-50)*p,88-33*p-4*39*p*(1-p));
          actor.style.transform='translate(-50%,-50%) scale('+(1-.6*p)+')';
        }
      }
      function finish(){
        if(throwing){const pebble=add('landed');position(pebble,36+n*4.6,55)}
        running=false;n++;actor.classList.remove('moving');sound(n===7?'correct':'place');update();
        if(n<7){place(0);if(held&&!throwing&&!reduced)start(true)}
        else if(throwing)actor.hidden=true;
      }
      function tick(now){
        if(!dialog.open)return;
        const p=Math.min(1,(now-origin)/(throwing?620:tawaf?3300:girl?2650:2230));
        place(p);if(p===1)finish();else frame=requestAnimationFrame(tick);
      }
      function start(continuous){
        if(running||n>=7)return;
        running=true;held=continuous;origin=performance.now();actor.classList.add('moving');
        if(reduced){place(1);finish()}else frame=requestAnimationFrame(tick);
      }
      if(!throwing){
        field.addEventListener('pointerdown',e=>{
          if(!e.isPrimary||e.button!==0)return;
          field.setPointerCapture(e.pointerId);ignore=true;held=true;start(true);
        });
        for(const name of ['pointerup','pointercancel','lostpointercapture'])field.addEventListener(name,()=>held=false);
        field.onclick=e=>{if(!ignore||!e?.detail)start(false);ignore=false};
      }
      dialog.addEventListener('close',()=>{held=false;cancelAnimationFrame(frame)},{once:true});
      render(throwing?6:7,title,field,counter,status,action,next);place(0);update();
    }
    function recap() {if(!practice)HHPlace.put('m45',20);
      const finish=button(t.finish,()=>{
        sound('reward');
        window.HUDHUDProgress?.mark('m45');
        dialog.close();
      },'m36-primary');
      render(art.length+2,t.recap,picture('recap'),element('p',t.summary),finish);
    }

    if(practice==='tawaf'||practice==='sai'||practice==='rami')game(practice,()=>dialog.close());
    else {
      const at=HHPlace.get('m45',20)?.at||0;
      if(at)HHPlace.restart(dialog,lang,intro);
      if(!at)intro();else if(at>=17)[rami,sai,three,recap][at-17]();
      else if(at%2)map((at-1)/2);else station(at/2-1);
    }
    document.body.append(dialog);
    dialog.showModal();
  }};
})();

// Shortcuts for practising a single rite never grant full lesson credit.
window.addEventListener('load',()=>{
 const scene=location.hash.slice(1);
 if(!['hajj','rami','tawaf','sai','zakat'].includes(scene))return;
 const query=new URLSearchParams(location.search);
 const lang=['ar','en','de'].includes(query.get('lang'))?query.get('lang'):'ar';
 const back=()=>window.HUDHUDSeasons.open(lang,'hajj',{ar:'مسار الحج',en:'Hajj',de:'Hadsch'}[lang]);
 if(scene==='zakat')window.HUDHUDEidFitrZakat.open(lang);
 else if(scene==='hajj')back();
 else window.HUDHUDHajjJourney.open(lang,back,scene);
},{once:true});
