// Every look uses the same eight strides, foot anchors and turn clock as the map.
(()=>{
 'use strict';
 const dirs=['front','right','back','left'];
 const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 async function load(src){
   const img=new Image();img.src=src;await img.decode();return img;
 }
 async function portrait(item,d){
   const img=await load(window.HUDHUDAppearance[item.id].direction[d][0]);
   const c=canvas(154,210),ctx=c.getContext('2d',{willReadFrequently:true});
   ctx.drawImage(img,0,0,154,210);
   if(item.kind==='avatar'||item.id.includes('-avatar-')){
     // Keep the side profile blank. Interpolate the tiny dark mouth mark from adjacent skin.
     if(d==='left'||d==='right'){
       const px=ctx.getImageData(0,0,154,210),v=px.data;
       for(let y=42;y<64;y++)for(let x=39;x<115;x++){
         const i=(y*154+x)*4;
         if(v[i+3]<120||v[i]<74)continue;
         const a=i-154*4*4,b=i+154*4*4;
         if(v[a+3]>180&&v[b+3]>180&&v[i+1]+14<Math.min(v[a+1],v[b+1]))
           for(let k=0;k<3;k++)v[i+k]=(v[a+k]+v[b+k])/2;
       }
       ctx.putImageData(px,0,0);
     }
   }
   return c;
 }
 function sample(c,x,y){
   const data=c.getContext('2d').getImageData(x-3,y-3,7,7).data;
   return [0,1,2].map(k=>Array.from({length:49},(_,i)=>data[4*i+k]).sort((a,b)=>a-b)[24]);
 }
 async function build(base,{avatar,outfit}){
   const girl=base==='girl',long=outfit&&/robe|cloak/.test(outfit.group);
   const [sheet,heads,cloth]=await Promise.all([
     load('assets/walk-directional/'+base+'-smooth-v1.webp'+window.HHAssetQuery),
     avatar&&Promise.all(dirs.map(d=>portrait(avatar,d))),
     outfit&&Promise.all(dirs.map(d=>portrait(outfit,d)))
   ]);
   const w=sheet.width/8,h=sheet.height/5;
   const atlas=canvas(sheet.width,sheet.height),ctx=atlas.getContext('2d',{willReadFrequently:true});
   ctx.drawImage(sheet,0,0);
   const skin=heads&&sample(heads[0],77,45);
   const top=cloth&&sample(cloth[0],66,114);
   for(let row=0;row<5;row++)for(let col=0;col<8;col++){
     const x0=col*w,y0=row*h,dir=row===4?Math.round(col/2)%4:row;
     const cell=ctx.getImageData(x0,y0,w,h),p=cell.data;
     // Locate the animated head in this pose, retaining the original rise and sway.
     let left=w,right=0,topY=h;
     for(let y=0;y<72;y++)for(let x=0;x<w;x++){
       if(p[(y*w+x)*4+3]<165)continue;
       topY=Math.min(topY,y);left=Math.min(left,x);right=Math.max(right,x);
     }
     const cx=Math.round((left+right)/2),scale=(230-topY)/220,neck=topY+scale*(girl?69:74);
     const side=dir%2;
     for(let y=0;y<h;y++)for(let x=0;x<w;x++){
       const i=(y*w+x)*4;
       if(!p[i+3])continue;
       const r=p[i],g=p[i+1],b=p[i+2],dy=(y-topY)/scale;
       if(y>=230||x<7||x>152||(y<80&&Math.abs(cx-x)>49)){p[i+3]=0;continue}
       if(heads&&girl&&dy<108&&Math.abs(cx-x)>26*scale&&r>g&&g>b&&r-g<56&&g>110){p[i+3]=0;continue}
       if(heads&&dy<(girl?(Math.abs(cx-x)>29*scale?91:73):74)){p[i+3]=0;continue}
       const hand=dy>89&&dy<151&&r>115&&r-g>21&&g-b>8&&g-b<75&&g>65&&b>41&&r-g<92&&g-b<r-g+23;
       let color,light;
       if(skin&&hand){color=skin;light=(r+g+b)/498}
       else if(top&&dy>62&&dy<179&&(girl?r-g>50&&g-b<62&&g<159&&r-g>g-b+26:Math.min(g,b)-r>10)){
         color=top;light=girl?(r+g+b)/397:(g+b)/324;
       }
       if(color)for(let k=0;k<3;k++)p[i+k]=color[k]*Math.max(.43,Math.min(1.33,light));
     }
     // Remove stray fragments at atlas seams without clipping a connected shoe.
     const seen=new Uint8Array(w*h),queue=new Int32Array(w*h);
     let best=0,keep=[];
     for(let j=0;j<w*h;j++){
       if(seen[j]||p[4*j+3]<12)continue;
       let n=1;queue[0]=j;seen[j]=1;
       for(let z=0;z<n;z++){
         const q=queue[z];
         for(const v of [q-1,q+1,q-w,q+w])if(v>=0&&v<w*h&&!seen[v]&&p[4*v+3]>=12){seen[v]=1;queue[n++]=v}
       }
       if(n>best){best=n;keep=queue.slice(0,n)}
     }
     seen.fill(0);for(const q of keep)seen[q]=1;
     for(let j=0;j<w*h;j++)if(!seen[j])p[4*j+3]=0;
     ctx.putImageData(cell,x0,y0);
     ctx.save();ctx.translate(x0,y0);ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();
     if(long){
       // A continuous flared hem follows the stride without duplicating limbs.
       const spread=side?(girl?54:47):(girl?47:41);
       const mid=80+(cx-80)*.35,baseY=topY+scale*190;
       // Sample the lower fabric below the hands, with its folds and original trim.
       ctx.save();ctx.beginPath();
       ctx.moveTo(0,0);ctx.lineTo(w,0);ctx.lineTo(w,baseY-11);
       ctx.quadraticCurveTo(mid,baseY+10,0,baseY-11);ctx.clip();
       const fabric=cloth[dir===2?2:0];
       const from=girl?142:143,to=girl?177:179;
       const start=Math.floor(baseY-scale*60);
       for(let y=start;y<=Math.floor(baseY);y++){
         const u=(y-start)/(baseY-start);
         const hw=(29+(spread-29)*u)*scale;
         ctx.globalAlpha=Math.min(1,.14+u*5);
         const width=girl?62+u*13:53+u*8;
         ctx.drawImage(fabric,77-width/2,from+(to-from)*u,width,1,mid-hw,y,hw*2,1);
       }
       ctx.restore();
     }
     if(heads){
       ctx.translate(cx,topY);ctx.scale(scale,scale);
       if(!girl){
         ctx.fillStyle='rgb('+skin.join(',')+')';ctx.beginPath();ctx.ellipse(0,72,10,9,0,0,7);ctx.fill();
       }
       const bottom=girl?99:76;
       ctx.beginPath();ctx.moveTo(-44,-3);ctx.lineTo(44,-3);
       ctx.lineTo(44,52);ctx.lineTo(girl?32:40,68);ctx.quadraticCurveTo(32,bottom-4,0,bottom);
       ctx.quadraticCurveTo(-32,bottom-4,girl?-32:-40,68);ctx.lineTo(-44,52);ctx.clip();
       ctx.drawImage(heads[dir],0,6,154,girl?84:64,-94,-2,188,bottom+1);
     }
     ctx.restore();
   }
   function draw(c,facing,phase,moving,turn){
     const dir=dirs.indexOf(facing),r=moving?dir:4,k=moving?phase%8:(turn??dir*2);
     if(c.width!==w)c.width=w;if(c.height!==h)c.height=h;
     const target=c.getContext('2d');target.clearRect(0,0,w,h);
     target.drawImage(atlas,k*w,r*h,w,h,0,0,w,h);
   }
   const urls=new Map();
   function url(d,f){
     const key=d+':'+(f===undefined?'idle':f%8);
     if(!urls.has(key)){
       const c=canvas(w,h);draw(c,d,f,f!==undefined);
       urls.set(key,c.toDataURL('image/webp',.94));
     }
     return urls.get(key);
   }
   return {draw,url,atlas};
 }
 window.HUDHUDWardrobeWalk={build,prepare:(store,base)=>store.prepare(base)};
})();
