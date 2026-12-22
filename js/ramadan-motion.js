(() => {
  'use strict';

  function image(asset) {
    const art=document.createElement('img');
    art.src='assets/ramadan/'+asset+'.webp';
    art.alt='';
    art.draggable=false;
    return art;
  }

  window.HUDHUDRamadanMotion = function createScene({
    background, prop, label, from, to, width, replacement, result, foreground, onDone
  }) {
    const stage=document.createElement('div');
    stage.className='ramadan-motion-scene';
    if(prop==='zakat-scoop')stage.classList.add('rice-pack');
    const backgroundImage=image(background);
    backgroundImage.className='ramadan-motion-background';
    const target=document.createElement('span');
    target.className='ramadan-motion-target';
    target.setAttribute('aria-hidden','true');
    target.style.left=to[0]+'%';
    target.style.top=to[1]+'%';
    target.hidden=from[0]===to[0] && from[1]===to[1];

    const control=document.createElement('button');
    control.type='button';
    control.className='ramadan-motion-prop';
    control.setAttribute('aria-label',label);
    control.style.setProperty('--prop-width',width+'%');
    const sprite=image(prop);
    control.append(sprite);
    stage.append(backgroundImage,target,control);

    if (foreground) {
      const rim=backgroundImage.cloneNode();
      rim.className='ramadan-motion-background ramadan-motion-foreground';
      rim.style.clipPath=foreground;
      stage.append(rim);
    }

    let activePointer=null;
    let down=null;
    let origin=from;
    let moved=false;
    let ignoreClick=false;
    let complete=false;
    function position(x,y) {
      control.style.left=x+'%';
      control.style.top=y+'%';
    }
    function finish() {
      if (complete) return;
      complete=true;
      position(...to);
      target.hidden=true;
      control.disabled=true;
      if (replacement) {
        sprite.src='assets/ramadan/'+replacement+'.webp';
        control.classList.add('is-open');
      }
      if (!result) {
        onDone();
        return;
      }
      const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:240;
      setTimeout(()=>{
        if (!stage.isConnected) return;
        backgroundImage.src='assets/ramadan/'+result+'.webp'+window.HHAssetQuery;
        control.hidden=true;
        onDone();
      },delay);
    }

    control.addEventListener('pointerdown',event=>{
      if (!event.isPrimary || event.button!==0) return;
      ignoreClick=false;
      activePointer=event.pointerId;
      down=[event.clientX,event.clientY];
      const bounds=stage.getBoundingClientRect();
      const visual=control.getBoundingClientRect();
      origin=[
        (visual.left+visual.width/2-bounds.left)/bounds.width*100,
        (visual.top+visual.height/2-bounds.top)/bounds.height*100
      ];
      moved=false;
      control.setPointerCapture(event.pointerId);
    });
    control.addEventListener('pointermove',event=>{
      if (event.pointerId!==activePointer) return;
      const dx=event.clientX-down[0];
      const dy=event.clientY-down[1];
      if (!moved && Math.hypot(dx,dy)<6) return;
      moved=true;
      const bounds=stage.getBoundingClientRect();
      control.classList.add('is-dragging');
      position(
        Math.max(8,Math.min(92,origin[0]+dx/bounds.width*100)),
        Math.max(10,Math.min(90,origin[1]+dy/bounds.height*100))
      );
    });
    function release(event) {
      if (event.pointerId!==activePointer) return;
      activePointer=null;
      control.classList.remove('is-dragging');
      if (event.type==='pointercancel') {
        position(...from);
        return;
      }
      if (!moved) {
        if (event.pointerType==='touch') finish();
        return;
      }
      ignoreClick=true;
      const bounds=stage.getBoundingClientRect();
      const dx=(event.clientX-down[0])/bounds.width*100;
      const dy=(event.clientY-down[1])/bounds.height*100;
      if (Math.hypot(origin[0]+dx-to[0],origin[1]+dy-to[1])<20) finish();
      else position(...from);
    }
    control.addEventListener('pointerup',release);
    control.addEventListener('pointercancel',release);
    control.addEventListener('click',event=>{
      if (ignoreClick && event.detail!==0) {
        ignoreClick=false;
        return;
      }
      finish();
    });
    position(...from);
    return stage;
  };
})();
