/* Adapt the equipped look without changing the teaching pose or the scene. */
(() => {
  'use strict';
  const results = new Map();
  const requests = new WeakMap();

  async function load(url) {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  }

  function surface(width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas.getContext('2d', {willReadFrequently:true});
  }

  function sample(ctx, x, y) {
    const {width,height} = ctx.canvas;
    const pixels = ctx.getImageData(Math.round(width*x)-2, Math.round(height*y)-2, 5, 5).data;
    const channels = [[],[],[]];
    for (let i=0; i<pixels.length; i+=4) {
      if (pixels[i+3]<200) continue;
      for (let c=0; c<3; c++) channels[c].push(pixels[i+c]);
    }
    return channels.map(values => values.sort((a,b)=>a-b)[Math.floor(values.length/2)] ?? 128);
  }

  function reference(image) {
    const ctx = surface(image.naturalWidth,image.naturalHeight);
    ctx.drawImage(image,0,0);
    return ctx;
  }

  // Coordinates use a 200 x 200 reference plane, independent of output resolution.
  function regions(path,girl){
    let name=path.split('/').pop().split('.')[0].replace(/^(m11-|drink-)?(girl|boy)-/,'').replace(/-v\d+$/,'');
    if(path.includes('/h06/')){
      const stand=name==='standing',drink=name==='seated'||stand;
      const face=stand?[115,56,19,19]:[145,68,18,19];
      const hand=stand?[94,76,6,6]:drink?[121,86,5,6]:[114,105,4,8];
      return {zones:[face,hand,stand?[140,131,5,8]:[143,129,9,5]],cloth:stand?[89,73,149,156]:[109,84,172,164],cup:stand?[96,57,112,78]:drink?[123,66,142,88]:[116,90,130,114]};
    }
    if(path.includes('/m11/')){
      if(name==='fidget')return {zones:[[106,85,14,11],[113,108,13,8]],cloth:[76,95,126,164]};
      const close=name.includes('detail'),key=name.split('-')[0];
      const hands=girl?{lower:[28,106,7,8],rest:[34,120,5,8],one:[28,58,8,11],shoulder:[32,81,8,11],up:[31,54,8,11]}:
       {lower:[23,119,10,12],rest:[29,125,7,10],one:[38,56,10,12],shoulder:[41,86,9,13],up:[40,58,10,14]};
      const [dx,y,w,h]=hands[key]||[0,key.startsWith('fold')&&!girl?108:87,14,8];
      if(key==="mid")return {zones:[[100, girl?75:79,7,7],[girl?89:85,92,3,4],[girl?111:115,92,3,4],[93,132,4,2],[107,132,4,2]],cloth:[83,84,117,127]};
      const z=[[100,girl?40:48,20,19],[100-dx,y,w,h],[100+dx,key==='one'?(girl?120:129):y,key==='one'?6:w,key==='one'?9:h],[80,184,9,5],[120,184,9,5]];
      return {zones:close?z:z.map(([x,y,a,b])=>[100+(x-100)*.39,60+y*.39,a*.39,b*.39]),cloth:close?[57,60,143,166]:[85,84,115,122]};
    }
    if(!/\/(m23|prayer-motion)\//.test(path)||!/(bow|standing|upright|descent|rounded|shallow)/.test(name))return;
    const poses={
      'bow-detail':[152,98,18,13,89,145,8,10,89,182],
      'rounded-detail':[150,100,18,12,89,144,8,10,88,182],
      'shallow-detail':girl?[121,43,12,15,70,121,7,11,74,185]:[115,56,15,13,78,129,8,10,82,182],
      descent:girl?[101,94,8,7,71,130,4,5,71,151]:[96,98,8,6,68,132,4,6,70,151],
      standing:[girl?73:71,72,girl?4:7,7,76,105,4,5,71,151],
      upright:[girl?73:71,72,girl?4:7,7,70,120,4,6,71,151],
      'bow-1':[94,74,10,9,85,132,5,8,94,168],
      'bow-2':[108,85,10,9,84,137,5,8,89,168],
      'bow-3':[115,101,11,8,78,142,5,7,83,169],
      'bow-4':[117,115,11,7,74,143,5,7,78,169]
    };
    const [x,y,a,b,u,v,c,e,f,g]=poses[name]||[girl?106:104,103,8,6,73,130,4,5,73,151];
    return {zones:[[x,y,a,b],[u,v,c,e],[f,g,Math.max(a*.8,6),Math.max(b*.48,3)]],cloth:[u-a*2.6,y-16,x-a,g-8]};
  }
  async function personalize(original, selected, front, character, standing) {
    const frontImage=load(front);
    const [image,look,frontArt] = await Promise.all([load(original),selected===front?frontImage:load(selected),frontImage]);
    const width=image.naturalWidth,height=image.naturalHeight;
    const ctx=surface(width,height);
    ctx.drawImage(image,0,0);

    if (standing) {
      // Use the equipped silhouette, reserving the foot area for bare feet.
      const lx=look.naturalWidth,ly=look.naturalHeight;
      const cut=Math.round(ly*0.897), y=Math.round(height*0.897);
      ctx.clearRect(0,0,width,y);
      ctx.drawImage(look,0,0,lx,cut,0,0,width,y);
      const feet=ctx.getImageData(0,y,width,height-y);
      const skin=sample(reference(frontArt),.5,.23);
      const shade=Math.max(.55,Math.min(1.13,(skin[0]+skin[1])/(225+157)));
      for(let i=0;i<feet.data.length;i+=4){
        if(feet.data[i+3]===0)continue;
        for(let c=0;c<3;c++)feet.data[i+c]*=shade;
      }
      ctx.putImageData(feet,0,y);
    } else {
      const color=sample(reference(frontArt),.45,.58);
      const path=original.split('?')[0];
      const isFinger = /\/m29\/[^/]+-(?:finger|shahada-(?:closed|raised))\.webp$/.test(path);
      const isSalam = /\/(?:prayer-motion|m27)\/[^/]+-salam-[^/]+\.webp$/.test(path);
      const isSalamCloseup = isSalam && path.includes('/prayer-motion/');
      const isBed=path.includes('/h11/');
      const isCup=/\/h06\/drink-[^/]+\.webp$/.test(path);
      let bounds = [.19,.29,.81,.93];
      if(isSalamCloseup) bounds=[.20,.66,.80,1];
      else if(isSalam) bounds=[.36,.48,.65,.80];
      else if(isFinger) bounds=[0,0,1,1];
      else if(isBed) bounds=[.10,.42,.44,.76];
      else if(isCup) bounds=[.42,.30,.93,.88];
      const mask=regions(path,character==='girl');
      const skin=mask?sample(reference(frontArt),.5,.23):null;
      const ratios=skin?.map((v,c)=>v/[255,185,121][c]);
      const inside=(x,y,[a,b,c,e])=>x>=a&&x<=c&&y>=b&&y<=e;
      const [left,top,right,bottom]=mask?[0,0,1,1]:bounds;
      const x=Math.floor(width*left),y=Math.floor(height*top);
      const pixels=ctx.getImageData(x,y,Math.ceil(width*right)-x,Math.ceil(height*bottom)-y);
      const data=pixels.data;
      // Preserve the background, skin, landmarks and the silhouette of the pose.
      for(let i=0;i<data.length;i+=4){
        const [r,g,b]=[data[i],data[i+1],data[i+2]];
        const teal=Math.min(g,b)-r;
        const coral=Math.min(r-g,r-b);
        const strength=character==='boy' || isFinger
          ? Math.min(teal-17,b-g+20,g-55)
          : Math.min(coral-47, g-b+6, 55-(g-b), g-50, 150-g);
        const px=(i/4)%pixels.width, py=Math.floor(i/4/pixels.width);
        if(mask){
          const X=200*px/width,Y=200*py/height;
          if(!data[i+3] || (mask.cup&&inside(X,Y,mask.cup)))continue;
          if(r>155&&g>92&&r-g>13&&g-b>18&&r-g<106&&mask.zones.some(([a,b,c,e])=>((X-a)/c)**2+((Y-b)/e)**2<1)){
            for(let c=0;c<3;c++)data[i+c]*=ratios[c];
            continue;
          }
          if(!inside(X,Y,mask.cloth))continue;
        }
        const edge=isFinger?1:Math.min(1,px/20,py/20,(pixels.width-1-px)/20,(pixels.height-1-py)/20);
        // Salam frames reach the bottom of the image. Keep the fabric mask
        // active there, with softness based on garment color, not crop edges.
        const fabric = character === 'boy'
          ? Math.min(teal-8, b-g+24)
          : Math.min(r-g-22, r-b-31, 135-g, g-b+10);
        // The blue chair has much less green than the turquoise tunic.
        // On the dress, the warm wood differs from the coral in red/green contrast.
        const drinkFabric = character === 'boy'
          ? Math.min(teal-22, 14-(b-g), g-50)
          : Math.min(r-g-79, 52-(g-b), g-b-19, 151-g);
        const mix=isCup
          ? Math.max(0,Math.min(1,drinkFabric/12))
          : isSalam ? Math.max(0,Math.min(1,fabric/20))
          : edge*Math.max(0,Math.min(.92,strength/30));
        if(!mix||data[i+3]===0)continue;
        const light=isSalam || isCup ? .44+(r+g+b)/700 : .56+(r+g+b)/825;
        for(let c=0;c<3;c++)data[i+c]=data[i+c]*(1-mix)+color[c]*light*mix;
      }
      ctx.putImageData(pixels,x,y);
    }
    return ctx.canvas.toDataURL('image/png');
  }

  async function set(image, original, character, direction) {
    const request={};
    requests.set(image,request);
    const wardrobe=window.HUDHUDWardrobe;
    await wardrobe?.prepare?.(character).catch(()=>{});
    if(requests.get(image)!==request)return;
    const front=wardrobe?.walkArt(character,'front');
    const selected=direction ? wardrobe?.walkArt(character,direction) : front;
    // The girl's close-up has warm fabric, skin and background in the same hue range.
    if(!selected||!front||(character==='girl'&&/\/m29\/[^/]+-(?:finger|shahada-(?:closed|raised))\.webp/.test(original))){
      image.src=original;
      image.style.removeProperty('visibility');
      return;
    }
    const key=[original,selected,front,direction||'scene'].join('|');
    const cached=results.get(key);
    if(typeof cached==='string'){
      image.src=cached;
      image.style.removeProperty('visibility');
      return;
    }
    // Reserve the layout while the equipped frame is composed. A default
    // frame should never be painted as a placeholder for an equipped one.
    if(!image.getAttribute('src'))image.style.visibility='hidden';
    const ready=cached || personalize(original,selected,front,character,Boolean(direction))
      .then(async result => {
        await load(result);
        return result;
      });
    results.set(key,ready);
    if(results.size>24)results.delete(results.keys().next().value);
    return ready.then(result=>{
      if(results.get(key)===ready)results.set(key,result);
      if(requests.get(image)===request){
        image.src=result;
        image.style.removeProperty('visibility');
      }
    }).catch(()=>{
      if(results.get(key)===ready)results.delete(key);
      if(requests.get(image)===request){
        image.src=original;
        image.style.removeProperty('visibility');
      }
    });
  }

  window.HUDHUDLessonLook={set};
})();

