(() => {
  'use strict';

  let active;
  const valid = value => value === 'boy' || value === 'girl';
  function resolve(requested) {
    if (valid(requested)) return requested;
    if (valid(active)) return active;
    try {
      const saved = JSON.parse(localStorage.getItem('hudhud-home-profile-v1') || 'null');
      if (valid(saved?.character)) return saved.character;
    } catch {}
    return 'boy';
  }
  function fromProfile(event) {
    active = valid(event.detail?.character) ? event.detail.character : undefined;
  }
  window.addEventListener('hudhud:profile-ready', fromProfile);
  window.addEventListener('hudhud:resume', fromProfile);
  window.HUDHUDPlayer = {resolve};
})();

// Adapt only UI instructions. Preserve quoted dialogue, scripture, answers and names.
(()=>{
 const verbs='المس اسحب جرّب رتّب تذكّر انظر افتح حاول فكّر شاهد ابحث حرّك لاحظ اضغط قرّب استمع راجع تحقّق تأنّ انتظر أكمل تابع اكتب اقرأ انقر اختر ضع ابدأ ساعد أغلق اجمع طابق حدّد اعرض أعد تنقّل استكشف أجب تأمّل قارن اغسل اختر استعمل استعن ارفع أعِد اسقِ أصلح صل اتبع تتبّع وصّل لوّن بدّل ابحث اختبر تأكّد أدخل أضف امسح أشر اضبط ركّز كرّر اسأل انتبه ارجع انقل ابحث أكّد اختر استمرّ احفظ اسمع اترك مرّر اربط عدّل تفقّد ارسم اسلك أمسك التقط راقب اصبر'.split(' ');
 const forms=new Map(verbs.map(v=>[v,v+'ي']));
 Object.entries({'اختر':'اختاري','ضع':'ضعي','أعد':'أعيدي','أعِد':'أعيدي','اقرأ':'اقرئي','ابدأ':'ابدئي','اسقِ':'اسقي','صل':'صلي','تأنّ':'تأنّي','أجب':'أجيبي','أشر':'أشيري','أضف':'أضيفي','أغلق':'أغلقي','أحسنتَ':'أحسنتِ','احترمتَ':'احترمتِ','جمعتَ':'جمعتِ','آمنتَ':'آمنتِ','رحّبتَ':'رحّبتِ','قلتَ':'قلتِ','أرسلتَ':'أرسلتِ','أنتَ':'أنتِ'}).forEach(([a,b])=>forms.set(a,b));
 const cmd=new RegExp('(^|[.!؟،]\\s+|ثمّ?\\s+|^و)('+Array.from(forms.keys()).join('|')+')(?=$|[ ،.!؟])','gu');
 function adapt(s){
   if(!s||!/[ء-ي]/.test(s)||/[﴿﴾۝]/.test(s))return s;
   return s.split(/(«[^»]*»)/g).map((part,k)=>k%2?part:part.replace(/^هل (تريد|تستطيع|تحتاج) /u,'هل $1ين ').replace(cmd,(m,p,v)=>p+forms.get(v)).replace(/(احترمت|جمعت|رحّبت|قلت|آمنت|أرسلت)َ(?=\s|$)/gu,'$1ِ')).join('');
 }
 function localize(n){
   if(n.nodeType===3){
    if(!n.parentElement||n.parentElement.closest('script,style,textarea,input,[contenteditable],q,blockquote,[lang=en],[lang=de],.verse,.ayah,[id*=mushaf],[class*=ayah],[class*=verse],[class*=scripture],[class*=hadith],[class*=player-name],[class*=profile-name],[data-ayah],#returning-screen,#selection-screen,#ready-dialog'))return;
    const s=adapt(n.data);if(s!==n.data)n.data=s;
   }else if(n.nodeType===1){
    for(const a of ['aria-label','title'])if(n.hasAttribute(a)){const s=n.getAttribute(a),next=adapt(s);if(next!==s)n.setAttribute(a,next)}
    for(const c of n.childNodes)localize(c)
   }
 }
 new MutationObserver(list=>{
   if(document.documentElement.lang!=='ar'||window.HUDHUDPlayer?.resolve()!=='girl')return;
   for(const r of list){
    if(r.type==='childList'){for(const n of r.addedNodes)if(n.isConnected)localize(n)}
    else if(r.target.isConnected)localize(r.target)
   }
 }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label']})
})();
