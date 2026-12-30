'use strict';
(()=>{
let copy;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
copy={
ar:{tagline:(isGirl?"تعلّمي دينك وأنت تلعبين · ٦–١٠ سنوات":"تعلّم دينك وأنت تلعب · ٦–١٠ سنوات"),story:'كان مع سليمان عليه السلام طائر يُسمّى الهُدهُد.\nرأى قوماً يسجدون للشمس من دون الله،\nفرجع وأخبر سليمان بما رأى.',invite:("وفي مغامرتنا، ريشته معك.\n"+(isGirl?"هل أنت مستعدة لتعرفي ما لا تعرفينه بعد؟":"هل أنت مستعد لتعرف ما لا تعرفه بعد؟")),next:(isGirl?"تابعي":"تابع")},
en:{tagline:'Learn your faith while you play · Ages 6–10',story:'With Prophet Sulayman, peace be upon him, was a bird called the hoopoe — Hudhud. It saw people worshipping the sun instead of Allah, then returned to tell Sulayman what it had seen.',invite:'In our adventure, its feather is with you.\nReady to discover what you don’t know yet?',next:'Continue'},
de:{tagline:'Lerne deinen Glauben beim Spielen · 6–10 Jahre',story:'Beim Propheten Sulaiman, Friede sei mit ihm, war ein Vogel namens Hudhud — ein Wiedehopf. Er sah Menschen, die statt Allah die Sonne anbeteten. Er kehrte zurück und berichtete Sulaiman davon.',invite:'In unserem Abenteuer begleitet dich seine Feder.\nBereit, Neues zu entdecken?',next:'Weiter'}
};
});

const $=id=>document.getElementById(id);
function render(lang){const c=copy[lang]||copy.de;for(const [id,key] of Object.entries({'opening-tagline':'tagline','opening-story-text':'story','opening-invitation':'invite','opening-next-label':'next'}))$(id).textContent=c[key];document.querySelectorAll('[data-opening-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.openingLang===lang)));document.title='HUDHUD — '+c.tagline;}
document.querySelectorAll('[data-opening-lang]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('[data-lang="'+b.dataset.openingLang+'"]').click();}));
$('opening-next').addEventListener('click',()=>{$('opening-screen').hidden=true;$('game-shell').hidden=false;document.body.classList.remove('opening-active');window.scrollTo(0,0);const title=$($('returning-screen').hidden?'welcome-title':'returning-title');title.setAttribute('tabindex','-1');title.focus({preventScroll:true});});
window.addEventListener('hudhud:language-change',event=>{if(!$('opening-screen').hidden)render(event.detail.language);});
render(document.documentElement.lang);
})();
