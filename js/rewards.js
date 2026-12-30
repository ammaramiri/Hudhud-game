(() => {
  'use strict';
  const rewards = {h23:3,h22:3,h21:3,guardSpeech:3,h19:3,honorParents:3,h01:3,h03:3,h06:3,h07:3,h10:2,h11:2,h12:2,h15:2,h16:2,m04:3,m09:2,m10:2,m11:3,m23:2,m24:2,m25:2,m26:2,m29:2,m30:2,m27:3,m28:4,l01:3,l02:3,l03:3,shahada:3,islamPillars:5,l04:2,l05:2,l06:3,l07:3,l08:3,l09:3,l11:3,mushafGuide:3,tajwid:5,recitationSigns:4,l12:5,l13:4,l15:4,l16:5,l17:5,l18:5,l19:5,l20:5,l21:5,l10:2,g01:3,g04:2,s03:3,q13:3,p08:3,n02:2,plant:2,watering:2,bird:2,sky:2};
  // Include already completed lessons when upgrading an existing save.
  for(const id of ['h14','m01','m05','m06','m07','m08','m12','m13','m14','m15','m32','m33','m34','m35','m36']){
    rewards[id]=2;
  }
  const labels={
    ar:{title:'ركن اللاعب',name:'اسم اللاعب',save:'حفظ الاسم',close:'إغلاق',balance:'الرصيد',saved:'تم حفظ الاسم',error:'تعذّر الحفظ'},
    de:{title:'Spielerecke',name:'Spielername',save:'Name speichern',close:'Schließen',balance:'Guthaben',saved:'Name gespeichert',error:'Speichern fehlgeschlagen'},
    en:{title:'Player corner',name:'Player name',save:'Save name',close:'Close',balance:'Balance',saved:'Name saved',error:'Could not save'}
  };
  const key='hudhud-medals-v1';
  let dialog,character,lang=Object.hasOwn(labels,document.documentElement.lang)?document.documentElement.lang:'ar';
  const profileKey = 'hudhud-home-profile-v1';
  const read = (key) => { try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch { return {}; } };
  const el = (name, cls, value) => {
    const node = document.createElement(name);
    if (cls) node.className = cls;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const button = (label, fn) => {
    const node = el('button','',label);
    node.type = 'button';
    node.onclick = fn;
    return node;
  };
  const t = () => labels[lang];
  const formatNumber = amount => new Intl.NumberFormat(lang==='ar'?'ar-u-nu-arab':lang).format(amount);
  const feathers = amount => '🪶 '+formatNumber(amount);
  const state=()=>window.HUDHUDStore.medals();
  function save(next){
    localStorage.setItem(key,JSON.stringify(next));
    updateCount();
  }
  function balance() {
    const earned = read('hudhud-completions-v1');
    const total = Object.entries(rewards).reduce((sum,[id,n]) => sum+(earned[id]?n:0),0);
    const seasons=(window.HUDHUDSeasons?.ids||[]).filter(id=>earned[id]).length;
    // Only completed activities and earned medals contribute. No additive migration credit.
    return total+2*seasons+(window.HUDHUDAwards?.bonus(state())||0);
  }
  const original = base => 'assets/HUDHUD_HOME_'+base.toUpperCase()+'_CUTOUT_v001.webp'+window.HHAssetQuery;
  function updateCount() {
    const count = document.getElementById('world-feathers');
    if (!count) return;
    const value = formatNumber(balance());
    const icon = el('span','world-feathers-icon','🪶');
    icon.setAttribute('aria-hidden','true');
    const number = el('bdi','world-feathers-value',value);
    number.dir = 'ltr';
    count.lang = lang;
    count.replaceChildren(icon,number);
    count.setAttribute('aria-label',t().balance+' '+value);
  }
  function reward(event) {
    const id=event.detail?.id;
    const amount = rewards[id] || (window.HUDHUDSeasons?.ids.includes(id)?2:0);
    if (!amount) return;
    updateCount();
    if (event.detail?.quiet || window.HUDHUDFinish?.busy) return;
    queueMicrotask(() => {
      const host = [...document.querySelectorAll('dialog[open]')].at(-1) || document.body;
      host.querySelector('.feather-award')?.remove();
      const note = el('div','feather-award');
      note.setAttribute('role','status');
      note.append(el('strong','', '+'+formatNumber(amount)+' 🪶'),el('span','',t().balance+' '+feathers(balance())));
      host.append(note);
      setTimeout(()=>note.remove(),2600);
    });
  }
  function open(options={}) {
    if (dialog?.open) return;
    const activeLanguage=options.lang||lang||document.documentElement.lang;
    if(Object.hasOwn(labels,activeLanguage)) lang=activeLanguage;
    character=window.HUDHUDPlayer.resolve(options.character);
    dialog=el('dialog','player-corner-dialog');
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.lang=lang;
    dialog.setAttribute('aria-label',t().title);
    const opened=dialog;
    opened.addEventListener('close',()=>{
      opened.remove();
      if(dialog===opened)dialog=null;
    },{once:true});
    document.body.append(dialog);
    render();
    dialog.showModal();
  }
  function render() {
    const head=el('header');
    head.append(el('h1','',t().title),el('strong','player-corner-balance',feathers(balance())),button(t().close,()=>dialog.close()));
    const profile=el('section','player-corner-profile');
    const figure=el('img');
    figure.src=original(character);
    figure.alt='';
    const form=el('form');
    const label=el('label','',t().name), input=el('input');
    input.maxLength=24;
    input.required=true;
    input.dir='auto';
    input.value=read(profileKey).name||'';
    const edit=el('div','player-corner-name-edit');
    label.htmlFor=input.id='player-corner-player-name';
    input.autocomplete='off';input.enterKeyHint='done';input.spellcheck=false;
    const submit=el('button','',t().save);
    submit.type='submit';
    const status=el('p','player-corner-status');
    status.setAttribute('role','status');
    form.onsubmit=(event)=>{
      event.preventDefault();
      const name=input.value.normalize('NFC').trim().replace(/\s+/g,' ');
      if(!name||name.length>24||!/^[\p{L}\p{M}\p{N} .’'\-]+$/u.test(name)){input.reportValidity();status.textContent=t().error;return;}
      try{
        localStorage.setItem(profileKey,JSON.stringify({...read(profileKey),version:1,character,name,language:lang}));
        window.dispatchEvent(new CustomEvent('hudhud:rename',{detail:{name}}));
        input.value=name;status.textContent=t().saved;
      }catch{status.textContent=t().error;}
    };
    edit.append(label,input,submit,status);
    form.append(edit);
    profile.append(figure,form);
    const medals=window.HUDHUDAwards?.entry(lang);
    dialog.replaceChildren(head,profile,...(medals?[medals]:[]));
  }
  window.HUDHUDRewards={rewardFor:id=>rewards[id]||(window.HUDHUDSeasons?.ids.includes(id)?2:0),
    awardStore:{state,save,updateCount,refresh:()=>{if(dialog?.open)render()}},open,balance};
  window.addEventListener('hudhud:completion',reward);
  for(const name of ['hudhud:profile-ready','hudhud:resume'])window.addEventListener(name,event=>{
    if(Object.hasOwn(labels,event.detail?.language))lang=event.detail.language;
    updateCount();
  });
  window.addEventListener('hudhud:language-change',event=>{
    if(!Object.hasOwn(labels,event.detail?.language))return;
    lang=event.detail.language;
    updateCount();
    if(dialog?.open){
      dialog.lang=lang;
      dialog.dir=lang==='ar'?'rtl':'ltr';
      dialog.setAttribute('aria-label',t().title);
      render();
    }
  });
  window.addEventListener('storage',event=>{
    if(!event.key||event.key===key||event.key==='hudhud-completions-v1'){
      updateCount();
      if(dialog?.open)render();
    }
  });
  for(const id of ['world-feathers','world-player'])document.getElementById(id)?.addEventListener('click',()=>open());
  updateCount();
})();
