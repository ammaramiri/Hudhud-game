(()=>{
'use strict';
const selector='button,[role="button"],input:not([type="hidden"]),summary,[tabindex="0"],a[href]';
const physical=':is(#family7,#parentsGame) button.fitem,.heart61 button.book61,.heart61 .food70,.mg54 .paper .number,.mg54 .paper .words,.mg54 .paper';
const watched=new Map();
function setup(d){
 let frame=0,hint=null,box=null;
 function schedule(){if(!frame)frame=requestAnimationFrame(refresh)}
 function position(){
  if(!hint||!box)return;
  const r=box.getBoundingClientRect();
  hint.hidden=box.scrollHeight-box.clientHeight-box.scrollTop<=2||r.height<40;
  if(!hint.hidden){
   hint.style.left=Math.max(0,Math.min(innerWidth-32,(r.left+r.right)/2-16))+'px';
   hint.style.top=Math.max(0,Math.min(innerHeight,r.bottom)-34)+'px';
  }
 }
 function updateHint(){
  const menu=d.querySelector('.tjBody.menu .units56')?.closest('.tjBody');
  const panel=d.matches('.h11-dialog')&&d.querySelector('.l05-panel details[open]')?.closest('.l05-panel');
  const next=menu||(panel&&(panel.scrollHeight>panel.clientHeight+2&&/auto|scroll/.test(getComputedStyle(panel).overflowY)?panel:panel.closest('main')))||null;
  if(next!==box||hint&&!hint.isConnected){
   hint?.remove();hint=null;box=next;
   if(box){hint=document.createElement('span');hint.className='hh-more-below';hint.setAttribute('aria-hidden','true');hint.textContent='↓';d.append(hint)}
  }
  position()
 }
 const sizes=new ResizeObserver(schedule);
 const observed=new Set();
 function refresh(){
  frame=0;
  if(!d.isConnected||!d.open){stop();return}
  const targets=new Set(d.querySelectorAll(selector));
  for(const old of observed)if(!targets.has(old)){sizes.unobserve(old);observed.delete(old)}
  const pending=[];
  for(const el of targets){
   if(el.closest('dialog')!==d||el.matches(physical)||el.matches('input[type=checkbox],input[type=radio]')&&el.closest('label'))continue;
   if(!observed.has(el)){observed.add(el);sizes.observe(el)}
   const r=el.getBoundingClientRect();
   if(!r.width||!r.height)continue;
   if(r.width<47.99||r.height<47.99){
    const s=getComputedStyle(el);
    pending.push([el,r.width<47.99&&(!s.minWidth.endsWith('px')||parseFloat(s.minWidth)<48),r.height<47.99&&(!s.minHeight.endsWith('px')||parseFloat(s.minHeight)<48),s.display==='inline'])
   }
  }
  for(const [el,w,h,inline] of pending){
   if(w)el.dataset.hhW48='';
   if(h)el.dataset.hhH48='';
   if(inline&&(w||h))el.dataset.hhInline48='';
  }
  updateHint()
 }
 const changes=new MutationObserver(schedule);
 changes.observe(d,{childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden','class','disabled']});
 sizes.observe(d);
 d.addEventListener('scroll',position,true);window.addEventListener('resize',schedule);
 function stop(){
  changes.disconnect();sizes.disconnect();cancelAnimationFrame(frame);
  d.removeEventListener('scroll',position,true);window.removeEventListener('resize',schedule);d.removeEventListener('close',stop);
  hint?.remove();watched.delete(d)
 }
 d.addEventListener('close',stop);watched.set(d,stop);schedule()
}
function scan(){
 for(const [d,stop] of watched)if(!d.isConnected||!d.open)stop();
 for(const d of document.querySelectorAll('dialog[open]'))if(!watched.has(d))setup(d)
}
new MutationObserver(records=>{
 if(records.some(r=>r.type==='attributes'&&r.target.tagName==='DIALOG'||r.type==='childList'&&[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&(n.matches('dialog')||n.querySelector('dialog')))))scan()
}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});
scan()
})();
