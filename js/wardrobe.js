(() => {
  'use strict';
  const prices = {'boy-daily':4,'girl-daily':4,'boy-coat':6,'girl-coat':6,'boy-robe':6,'girl-robe':6,'boy-cloak':6,'boy-avatar':12,'girl-avatar':12};
  const rewards = {h23:3,h22:3,h21:3,guardSpeech:3,h19:3,honorParents:3,h01:3,h03:3,h06:3,h07:3,h10:2,h11:2,h12:2,h15:2,h16:2,m04:3,m09:2,m10:2,m11:3,m23:2,m24:2,m25:2,m26:2,m29:2,m30:2,m27:3,m28:4,l01:3,l02:3,l03:3,shahada:3,islamPillars:5,l04:2,l05:2,l06:3,l07:3,l08:3,l09:3,l11:3,mushafGuide:3,tajwid:5,recitationSigns:4,l12:5,l13:4,l15:4,l16:5,l17:5,l18:5,l19:5,l20:5,l21:5,l10:2,g01:3,g04:2,s03:3,q13:3,p08:3,n02:2,plant:2,watering:2,bird:2,sky:2};
  // Include already completed lessons when upgrading an existing save.
  for(const id of ['h14','m01','m05','m06','m07','m08','m12','m13','m14','m15','m32','m33','m34','m35','m36']){
    rewards[id]=2;
  }
  const catalog = Object.entries(prices).flatMap(([group,price]) => Array.from({length:4},(_,index) => {
    const id = group + '-' + (index+1);
    return {id, group, kind:group.endsWith('avatar')?'avatar':'outfit', character:group.split('-')[0], index, price:['boy-robe-2','boy-cloak-4'].includes(id)?8:price, art:'assets/wardrobe/'+id+'.webp'+window.HHAssetQuery};
  }));
  let labels;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
labels={
    ar:{title:'ركن اللاعب',name:'الاسم',save:'حفظ الاسم',shop:'المتجر',collection:'مكتبتي',outfit:'الأزياء',avatar:'الشخصيات',buy:(isGirl?"افتحي":"افتح"),equip:(isGirl?"استخدمي":"استخدم"),worn:'مُستخدم',owned:'في مكتبتي',low:(isGirl?"تحتاجين إلى مزيد من الريش":"تحتاج إلى مزيد من الريش"),base:'الزي والشخصية الأساسيان',close:'إغلاق',balance:'الرصيد',saved:'تم حفظ الاسم',error:'تعذّر الحفظ',reward:'ريشات',groups:{daily:'زي يومي',coat:'سترة',robe:'جلابية أو عباءة',cloak:'جلابية أو عباءة',avatar:'شخصية'}},
    en:{title:'Player corner',name:'Name',save:'Save name',shop:'Shop',collection:'My collection',outfit:'Outfits',avatar:'Characters',buy:'Unlock',equip:'Use',worn:'In use',owned:'In my collection',low:'You need more feathers',base:'Original character and outfit',close:'Close',balance:'Balance',saved:'Name saved',error:'Could not save',reward:'feathers',groups:{daily:'Everyday outfit',coat:'Jacket',robe:'Robe or cloak',cloak:'Robe or cloak',avatar:'Character'}},
    de:{title:'Spielerecke',name:'Name',save:'Name speichern',shop:'Laden',collection:'Meine Sammlung',outfit:'Kleidung',avatar:'Figuren',buy:'Freischalten',equip:'Verwenden',worn:'Aktiv',owned:'In meiner Sammlung',low:'Dir fehlen noch Federn',base:'Standardfigur und Standardkleidung',close:'Schließen',balance:'Guthaben',saved:'Name gespeichert',error:'Speichern fehlgeschlagen',reward:'Federn',groups:{daily:'Alltagskleidung',coat:'Jacke',robe:'Gewand oder Mantel',cloak:'Gewand oder Mantel',avatar:'Figur'}}
  };
});

  const key = 'hudhud-wardrobe-v1';
  const profileKey = 'hudhud-home-profile-v1';
  const read = (key) => { try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch { return {}; } };
  let dialog, character, lang='ar', tab='shop', kind='outfit';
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
  const state = () => {
    const saved = read(key);
    const next={awards:saved.awards||{},owned:saved.owned||{},equipped:saved.equipped||{},avatars:saved.avatars||{}};
    for(const base of ['boy','girl']){
      const id=next.equipped[base];
      if(id?.startsWith(base+'-avatar-')){next.avatars[base]=id;delete next.equipped[base];}
    }
    return next;
  };
  function balance() {
    const earned = read('hudhud-completions-v1');
    const total = Object.entries(rewards).reduce((sum,[id,n]) => sum+(earned[id]?n:0),0);
    const seasons=(window.HUDHUDSeasons?.ids||[]).filter(id=>earned[id]).length;
    const s=state();return total+2*seasons+(window.HUDHUDAwards?.bonus(s)||0)-Object.values(s.owned).reduce((sum,n) => sum+(typeof n==="number"?n:0),0);
  }
  function selection(base) {
    const s=state();
    const get=(id,kind)=>s.owned[id]&&catalog.find(x=>x.id===id&&x.character===base&&x.kind===kind);
    const avatar=get(s.avatars[base],'avatar'),outfit=get(s.equipped[base],'outfit');
    return {avatar,outfit,key:[base,avatar?.id,outfit?.id].join('|')};
  }
  const prepared=new Map();
  function prepare(base){
    const sel=selection(base);
    if(!sel.avatar&&!sel.outfit)return Promise.resolve(null);
    if(!window.HUDHUDWardrobeWalk)return new Promise(resolve=>window.addEventListener('DOMContentLoaded',()=>resolve(prepare(base)),{once:true}));
    if(!prepared.has(sel.key)){
      if(prepared.size>=3)prepared.delete(prepared.keys().next().value);
      const entry={};
      entry.ready=window.HUDHUDWardrobeWalk.build(base,sel).then(walk=>{
        entry.walk=walk;return walk;
      }).catch(e=>{prepared.delete(sel.key);throw e});
      prepared.set(sel.key,entry);
    }
    return prepared.get(sel.key).ready;
  }
  function walkArt(base,direction,frame){
    const sel=selection(base),look=sel.outfit||sel.avatar;
    if(!look)return;
    const walk=prepared.get(sel.key)?.walk;
    if(walk)return walk.url(direction,frame);
    if(window.HUDHUDWardrobeWalk)prepare(base).catch(()=>{});
    return window.HUDHUDAppearance?.[look.id]?.direction?.[direction]?.[0]||look.art;
  }
  const activeArt=base=>walkArt(base,'front');
  const hasWalkFrames=base=>!!prepared.get(selection(base).key)?.walk;
  function sceneArt(base,source,pose) {
    const {avatar,outfit}=selection(base);
    if(avatar&&outfit)return;
    return window.HUDHUDAppearance?.[(outfit||avatar)?.id]?.scene?.[source+'-'+pose];
  }
  const original = base => 'assets/HUDHUD_HOME_'+base.toUpperCase()+'_CUTOUT_v001.webp'+window.HHAssetQuery;
  function save(next) {
    localStorage.setItem(key,JSON.stringify(next));
    window.dispatchEvent(new Event('hudhud:wardrobe-change'));
  }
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
    const activeLanguage=options.lang||document.documentElement.lang;
    if(Object.hasOwn(labels,activeLanguage)) lang=activeLanguage;
    character=window.HUDHUDPlayer.resolve(options.character);
    tab='shop';
    kind='outfit';
    dialog=el('dialog','wardrobe-dialog');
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
    const saved=state(), cash=balance(), slot=kind==='avatar'?'avatars':'equipped', selected=saved[slot][character];
    const head=el('header');
    head.append(el('h1','',t().title),el('strong','wardrobe-balance',feathers(cash)),button(t().close,()=>dialog.close()));
    const profile=el('section','wardrobe-profile');
    const figure=el('img');
    figure.src=activeArt(character)||original(character);
    figure.alt='';
    prepare(character).then(w=>{if(w&&figure.isConnected)figure.src=w.url('front')}).catch(()=>{});
    const form=el('form');
    const label=el('label','',t().name), input=el('input');
    input.maxLength=24;
    input.required=true;
    input.dir='auto';
    input.value=read(profileKey).name||'';
    const edit=el('div','wardrobe-name-edit');
    label.htmlFor=input.id='wardrobe-player-name';
    input.autocomplete='off';input.enterKeyHint='done';input.spellcheck=false;
    label.textContent=({ar:'اسم اللاعب',de:'Spielername',en:'Player name'})[lang];
    const submit=el('button','',t().save);
    submit.type='submit';
    const status=el('p','wardrobe-status');
    status.setAttribute('role','status');
    const change=action=>{try{action();render();}catch{status.textContent=t().error;}};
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
    form.append(edit,button(({ar:'استعادة الأصل',de:'Zurücksetzen',en:'Reset'})[lang]+' · '+t()[kind],()=>change(()=>{const latest=state();delete latest[slot][character];save(latest);})));
    const summary=el('div','wardrobe-current');
    summary.style.cssText='width:100%;font-size:0.94em';
    for(const [type,id] of [['avatar',saved.avatars[character]],['outfit',saved.equipped[character]]]){
      const x=catalog.find(i=>i.id===id);
      const label=type==='avatar'?({ar:'الشخصية ولون البشرة',de:'Figur und Hautton',en:'Character and skin tone'})[lang]:t().outfit;
      summary.append(el('div','',label+' · '+(x?t().groups[x.group.split('-')[1]]+' '+new Intl.NumberFormat(lang).format(x.index+1+(x.group.endsWith('-cloak')?4:0)):({ar:'الأصلي',en:'Default',de:'Standard'})[lang])));
    }
    const tones=el('div','wardrobe-tones');
    tones.style.cssText='display:flex;flex-wrap:wrap;gap:4px;width:100%';
    for(const a of [null,...catalog.filter(i=>i.kind==='avatar'&&i.character===character&&saved.owned[i.id])]){
      const chosen=saved.avatars[character]===a?.id;
      const title=a?t().avatar+' '+(a.index+1):({ar:'البشرة الأصلية',en:'Default skin',de:'Standardhautton'})[lang];
      const b=button('',()=>change(()=>{
        const next=state();
        if(a)next.avatars[character]=a.id;else delete next.avatars[character];
        save(next);
      }));
      b.title=title;b.setAttribute('aria-label',title);b.setAttribute('aria-pressed',String(chosen));
      b.style.cssText='border-radius:50%;width:44px;height:44px;padding:6px;border:3px solid '+(chosen?'#136c65':'#f1dfbf');
      const dot=el('span');dot.style.cssText='display:block;width:100%;height:100%;border-radius:50%;background:'+ (a?['#98502f','#ffca9b','#bf7644','#e4a365'][a.index]:'#f6b579');
      b.append(dot);tones.append(b);
    }
    form.append(summary,tones);profile.append(figure,form);
    const nav=el('nav','wardrobe-tabs');
    for(const [value,label,action,active] of [['shop',t().shop,()=>tab='shop',tab],['collection',t().collection,()=>tab='collection',tab],['outfit',t().outfit,()=>kind='outfit',kind],['avatar',({ar:'الشخصية والبشرة',de:'Figur & Hautton',en:'Character & skin'})[lang],()=>kind='avatar',kind]]){
      const b=button(label,()=>{action();render();});
      b.setAttribute('aria-pressed',String(value===active));
      nav.append(b);
    }
    const grid=el('section','wardrobe-grid');
    const items=catalog.filter(item=>item.character===character&&item.kind===kind&&(tab==='shop'||saved.owned[item.id]));
    for(const item of items){
      const card=el('article');
      const img=el('img');
      img.src=item.art;
      img.loading='lazy';
      img.alt='';
      const title=t().groups[item.group.split('-')[1]]+' '+new Intl.NumberFormat(lang).format(item.index+1+(item.group.endsWith('-cloak')?4:0));
      const owned=Boolean(saved.owned[item.id]);
      const action=button(owned?(selected===item.id?t().worn:t().equip):t().buy+' '+feathers(item.price),()=>change(()=>{
        const next=state();
        if(!next.owned[item.id]){
          if(balance()<item.price)return;
          next.owned[item.id]=item.price;
        }
        next[slot][character]=item.id;
        save(next);
      }));
      action.disabled=selected===item.id||(!owned&&cash<item.price);
      card.append(img,el('h2','',title),action);
      if(action.disabled&&!owned)card.append(el('small','',t().low));
      grid.append(card);
    }
    const medals=window.HUDHUDAwards?.entry(lang,character);dialog.replaceChildren(head,...(medals?[medals]:[]),profile,nav,grid);
  }
  window.HUDHUDWardrobe={selection,prepare,rewardFor:id=>rewards[id]||(window.HUDHUDSeasons?.ids.includes(id)?2:0),awardStore:{state,save,catalog,updateCount,refresh:()=>{if(dialog?.open)render()}},open,activeArt,walkArt,hasWalkFrames,sceneArt,balance};
  window.addEventListener('hudhud:completion',reward);
  window.addEventListener('hudhud:wardrobe-change',updateCount);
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
  function syncPortrait(node,base,fallback){
    const stamp=selection(base).key;
    node.src=activeArt(base)||fallback;
    prepare(base).then(w=>{
      if(w&&node.isConnected&&stamp===selection(base).key)node.src=w.url('front');
    }).catch(()=>{});
  }
  function refreshPortraits(){
    for(const choice of document.querySelectorAll('[data-character] .portrait')){
      const base=choice.closest('[data-character]').dataset.character;
      choice.dataset.original ||= choice.getAttribute('src');
      syncPortrait(choice,base,choice.dataset.original);
    }
    const portrait=document.getElementById('returning-portrait');
    const base=read(profileKey).character;
    if(portrait && ['boy','girl'].includes(base))syncPortrait(portrait,base,original(base));
  }
  refreshPortraits();
  window.addEventListener('hudhud:wardrobe-change',refreshPortraits);
  window.addEventListener('storage',event=>{
    if(event.key===key||event.key===null){
      window.dispatchEvent(new Event('hudhud:wardrobe-change'));
      if(dialog?.open)render();
    }
    if(event.key==='hudhud-completions-v1')updateCount();
  });
  document.getElementById('world-feathers')?.addEventListener('click',()=>open());
  document.getElementById('world-wardrobe')?.addEventListener('click',()=>open());
  updateCount();
})();
