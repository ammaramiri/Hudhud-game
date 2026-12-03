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
      const isBed=path.includes('/h11/');
      const isCup=path.includes('/h06/');
      const fromX=isFinger?0:isBed?.10:isCup?.24:.19, toX=isFinger?1:isBed?.44:isCup?.76:.81;
      const fromY=isFinger?0:isBed?.42:isCup?.36:.29, toY=isFinger?1:isBed?.76:isCup?.88:.93;
      const x=Math.floor(width*fromX),y=Math.floor(height*fromY);
      const pixels=ctx.getImageData(x,y,Math.ceil(width*(toX-fromX)),Math.ceil(height*(toY-fromY)));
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
        const edge=isFinger?1:Math.min(1,px/20,py/20,(pixels.width-1-px)/20,(pixels.height-1-py)/20);
        const mix=edge*Math.max(0,Math.min(.92,strength/30));
        if(!mix||data[i+3]===0)continue;
        const light=.56+(r+g+b)/825;
        for(let c=0;c<3;c++)data[i+c]=data[i+c]*(1-mix)+color[c]*light*mix;
      }
      ctx.putImageData(pixels,x,y);
    }
    return ctx.canvas.toDataURL('image/webp',.87);
  }

  function set(image, original, character, direction) {
    const request={};
    requests.set(image,request);
    const wardrobe=window.HUDHUDWardrobe;
    const front=wardrobe?.walkArt(character,'front');
    const selected=direction ? wardrobe?.walkArt(character,direction) : front;
    // The girl's close-up has warm fabric, skin and background in the same hue range.
    if(!selected||!front||(character==='girl'&&/\/m29\/[^/]+-(?:finger|shahada-(?:closed|raised))\.webp/.test(original))){
      image.src=original;
      return;
    }
    const key=[original,selected,front,direction||'scene'].join('|');
    const cached=results.get(key);
    if(typeof cached==='string'){image.src=cached;return;}
    if(!image.getAttribute('src'))image.src=original;
    const ready=cached || personalize(original,selected,front,character,Boolean(direction));
    results.set(key,ready);
    if(results.size>24)results.delete(results.keys().next().value);
    return ready.then(result=>{
      if(results.get(key)===ready)results.set(key,result);
      if(requests.get(image)===request)image.src=result;
    }).catch(()=>{
      if(results.get(key)===ready)results.delete(key);
      if(requests.get(image)===request)image.src=original;
    });
  }

  window.HUDHUDLessonLook={set};
})();
