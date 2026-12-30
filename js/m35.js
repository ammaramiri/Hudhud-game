(() => {
  'use strict';
  const clips = {
    standing:'m23/:c-standing', sit:'m24/:c-sit', sujud:'m24/:c-prostrate',
    right:'m27/:c-salam-right', left:'m27/:c-salam-left'
  };
  const practice = [
    ['sujud','first'], ['sit','sit'], ['sujud','second'], ['sit','rise']
  ];
  const routes = {
    before: {
      reference:'bukhari:1224', start:'standing',
      steps:[['sit','complete'], ...practice, ['right','salam'], ['left','left']]
    },
    after: {
      reference:'muslim:573a', start:'left',
      steps:[['standing','remaining'], ['right','salam'], ['left','left'], ...practice, ['right','salamAgain'], ['left','left']]
    }
  };
  let words;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
words={
    ar:{
      title:'سجود السهو', back:'إلى قاعة الصلاة', map:'إلى خريطة الدرس',
      intro:(isGirl?"إذا حدث نسيان في الصلاة، نسجد سجدتين في بعض الحالات. جرّبي المثالين.":"إذا حدث نسيان في الصلاة، نسجد سجدتين في بعض الحالات. جرّب المثالين."),
      before:'قبل السلام', after:'بعد السلام', next:'أتدرّب', check:'أراجع ما تعلّمت', finish:'أنهي الدرس', source:'المصدر',
      first:'أسجد السجدة الأولى', second:'أسجد السجدة الثانية',
      sit:'أرفع رأسي وأجلس', rise:'أرفع رأسي', salam:'أسلّم إلى اليمين',
      left:'أسلّم إلى اليسار', salamAgain:'أسلّم مرة أخرى إلى اليمين',
      complete:'أكمل الصلاة حتى الجلوس الأخير', remaining:'أصلّي الركعتين الباقيتين',
      stories:{
        before:'استتمّ المصلّي قائماً للثالثة ثم تذكّر أنه نسي التشهّد الأول. في هذا المثال يكمل صلاته، ثم يسجد سجدتين قبل أن يسلّم.',
        after:'سلّم المصلّي بعد ركعتين في صلاة من أربع ركعات. نبّهوه فوراً، فصلّى الركعتين الباقيتين وسلّم، ثم سجد سجدتين وسلّم مرة أخرى.'
      },
      question:'هل سجود السهو صلاة وحدها؟', yes:'نعم، صلاة جديدة', no:'لا، سجدتان تتعلّقان بالصلاة',
      retry:(isGirl?"فكّري في المثالين. السجدتان تتعلّقان بالصلاة التي حصل فيها النسيان.":"فكّر في المثالين. السجدتان تتعلّقان بالصلاة التي حصل فيها النسيان."),
      good:'أحسنت. قد تكون السجدتان قبل السلام أو بعده بحسب ما حصل.'
    },
    en:{
      title:'Prostration of forgetfulness', back:'Back to prayer hall', map:'Back to lesson map',
      intro:'When we forget something in prayer, sometimes we prostrate twice. Try both examples.',
      before:'Before salām', after:'After salām', next:'Practise', check:'Quick review', finish:'Finish lesson', source:'Source',
      first:'Do the first prostration', second:'Do the second prostration',
      sit:'Lift my head and sit', rise:'Lift my head', salam:'Give salām to the right',
      left:'Give salām to the left', salamAgain:'Give salām to the right again',
      complete:'Continue to the final sitting', remaining:'Pray the two remaining units',
      stories:{
        before:'The worshipper was fully upright for the third unit and forgot to sit after the second. In this example, he completes his prayer and prostrates twice before giving salām.',
        after:'The worshipper gave salām after two units of a four-unit prayer. He was reminded right away, so he prayed the two remaining units and gave salām. Then he prostrated twice and gave salām again.'
      },
      question:'Is this a separate prayer?', yes:'Yes, it is a new prayer', no:'No, two prostrations connected to the prayer',
      retry:'Think of both examples. The prostrations go with the prayer in which something was forgotten.',
      good:'Well done. The two prostrations can come before or after salām, depending on what happened.'
    },
    de:{
      title:'Niederwerfung bei Vergesslichkeit', back:'Zum Gebetssaal', map:'Zur Übersicht',
      intro:'Wenn wir beim Gebet etwas vergessen, werfen wir uns in manchen Fällen zweimal nieder. Probiere beide Beispiele aus.',
      before:'Vor dem Salām', after:'Nach dem Salām', next:'Üben', check:'Kurz wiederholen', finish:'Lektion abschließen', source:'Quelle',
      first:'Erste Niederwerfung', second:'Zweite Niederwerfung',
      sit:'Kopf heben und hinsetzen', rise:'Kopf heben', salam:'Den Salām nach rechts sprechen',
      left:'Den Salām nach links sprechen', salamAgain:'Den Salām erneut nach rechts sprechen',
      complete:'Bis zum letzten Sitzen weiterbeten', remaining:'Die beiden übrigen Rakʿāt beten',
      stories:{
        before:'Er steht schon aufrecht zur dritten Rakʿah. Jetzt bemerkt er, dass er den ersten Taschahhud vergessen hat. In diesem Beispiel betet er weiter und wirft sich vor dem Salām zweimal nieder.',
        after:'Der Betende spricht den Salām schon nach zwei von vier Rakʿāt. Er wird sofort daran erinnert, betet die beiden übrigen Rakʿāt und spricht den Salām. Dann wirft er sich zweimal nieder und spricht den Salām erneut.'
      },
      question:'Ist das ein eigenes Gebet?', yes:'Ja, ein neues Gebet', no:'Nein, zwei Niederwerfungen zum Gebet',
      retry:'Denk an die Beispiele. Die Niederwerfungen gehören zum Gebet, bei dem etwas vergessen wurde.',
      good:'Gut gemacht. Je nach Situation folgen die Niederwerfungen vor oder nach dem Salām.'
    }
  };
});


  function element(tag, value='', cls='') {
    return Object.assign(document.createElement(tag), {textContent:value,className:cls});
  }

  window.HUDHUDM35 = {open({lang='ar',onClose}={}) {
    if (document.querySelector('.m35-dialog[open]')) return;
    const t=words[lang] || words.ar;
    const character=window.HUDHUDPlayer?.resolve() === 'girl' ? 'girl' : 'boy';
    const dialog=element('dialog','','m09-hall-dialog m35-dialog');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    const visited=new Set();
    const cp=HHPlace.get('m35',3);
    const keep=(at,data={})=>HHPlace.put('m35',at,{...data,visited:[...visited]});

    function button(label, action, active=false) {
      const b=element('button',label,active?'is-playable':'');
      b.type='button';
      b.onclick=action;
      return b;
    }
    const header=element('header','','m09-hall-head');
    header.append(button(t.back,()=>dialog.close()),element('h2',t.title));
    const main=element('main','','m35-main');
    dialog.append(header,main);
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});

    function picture(pose) {
      const img=element('img');
      img.alt='';
      const src='assets/'+clips[pose].replace(':c',character)+'.webp';
      if(window.HUDHUDLessonLook)window.HUDHUDLessonLook.set(img,src,character);
      else img.src=src;
      return img;
    }
    function map() {keep(0);
      const area=element('div','','m35-map');
      const art=element('img');
      art.src='assets/m35/hall.webp';
      art.alt='';
      const choices=element('div','','m09-hall-list m35-pins');
      for(const path of Object.keys(routes)) {
        choices.append(button(t[path]+(visited.has(path)?' ✓':''),()=>story(path),true));
      }
      area.append(art,choices);
      main.replaceChildren(element('p',t.intro,'m35-copy'),area);
      if(visited.size===2) main.append(button(t.check,review,true));
      main.querySelector('button')?.focus();
    }
    function story(path) {keep(1,{path});
      const route=routes[path];
      main.replaceChildren(element('h3',t[path]),picture(route.start),element('p',t.stories[path],'m35-copy'),
        button(t.next,()=>step(path,0,route.start),true),button(t.map,map));
      main.querySelector('button')?.focus();
    }
    function step(path,index,pose) {keep(2,{path,index});
      const route=routes[path];
      if(index===route.steps.length) {
        visited.add(path);
        main.replaceChildren(element('h3',t[path]),picture(pose),element('p',t.good,'m35-copy'),
          button(visited.size===2?t.check:t.map,visited.size===2?review:map,true));
        main.querySelector('button')?.focus();
        return;
      }
      const [next,label]=route.steps[index];
      const action=button(t[label],()=>step(path,index+1,next),true);
      action.prepend(picture(pose));
      action.classList.add('m35-action');
      main.replaceChildren(element('h3',t[path]),action,button(t.map,map));
      action.focus();
    }
    function review(i=0) {if(!Number.isInteger(i))i=0;keep(3,{i});
      if(typeof i!=='number')i=0;
      if(i<2){
        const key=i===0?'after':'before';
        const question={
          ar:['سلّمت مبكراً ثم أتممت ما بقي وسلّمت. متى سجدت في المثال؟','استتممت قائماً للثالثة ونسيت التشهّد الأول. متى سجدت في المثال؟'],
          en:['I gave salam early, completed the prayer and gave salam. When did I prostrate in this example?','I stood fully for the third unit and forgot the first tashahhud. When did I prostrate in this example?'],
          de:['Ich sprach den Salām zu früh, ergänzte das Gebet und sprach den Salām. Wann folgten im Beispiel die Niederwerfungen?','Ich stand schon zur dritten Einheit und hatte den ersten Taschahhud vergessen. Wann folgten im Beispiel die Niederwerfungen?']
        }[lang][i];
        const status=element('p','','m35-copy');status.setAttribute('role','status');
        const answer=k=>button(t[k],()=>{if(k===key)review(i+1);else status.textContent=t.retry});
        main.replaceChildren(element('h3',question),answer('before'),answer('after'),status,button(t.map,map));
        main.querySelector('button').focus();return;
      }
      const status=element('p','','m35-copy');
      status.setAttribute('role','status');
      const finish=button(t.finish,()=>{window.HUDHUDProgress?.mark('m35');dialog.close();},true);
      finish.disabled=true;
      const correct=button(t.no,()=>{status.textContent=t.good;finish.disabled=false;correct.disabled=wrong.disabled=true;finish.focus();});
      const wrong=button(t.yes,()=>{status.textContent=t.retry;});
      main.replaceChildren(element('h3',t.question),wrong,correct,status,finish,button(t.map,map));
      wrong.focus();
    }
    for(const k of cp?.data?.visited||[])if(Object.hasOwn(routes,k))visited.add(k);
    const path=cp?.data?.path,index=cp?.data?.index;
    if(cp?.at||visited.size)HHPlace.restart(dialog,lang,()=>{visited.clear();map()});
    if(cp?.at===3&&Number.isInteger(cp.data.i)&&cp.data.i>=0&&cp.data.i<=2)review(cp.data.i);
    else if(cp?.at===1&&Object.hasOwn(routes,path))story(path);
    else if(cp?.at===2&&Object.hasOwn(routes,path)&&Number.isInteger(index)&&index>=0&&index<=routes[path].steps.length)
      step(path,index,index?routes[path].steps[index-1][0]:routes[path].start);
    else map();
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
