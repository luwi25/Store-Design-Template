// Internal print contracts; version names are never user-facing labels.
const TEMPLATE_VERSION_1 = Object.freeze({version:1,name:'Template Version 1'});
const TEMPLATE_VERSION_2 = Object.freeze({version:2,name:'Template Version 2',paper:[297,210],width:3508,height:2480});
function version2TemplateIds(){return [...new Set([UKING_V2_FRONT_ID,UKING_V2_BACK_ID,KKAB_V2_FRONT_ID,KKAB_V2_BACK_ID,HANSON_V2_FRONT_ID,HANSON_V2_BACK_ID,KABANKALAN_V2_FRONT_ID,KABANKALAN_V2_BACK_ID,CATALINA_V2_FRONT_ID,CATALINA_V2_BACK_ID,KINGCO_V2_FRONT_ID,KINGCO_V2_BACK_ID,HIMAMAYLAN_V2_FRONT_ID,HIMAMAYLAN_V2_BACK_ID,ASTON_V2_FRONT_ID,ASTON_V2_BACK_ID,BAYAWAN_V2_FRONT_ID,BAYAWAN_V2_BACK_ID,DYSON_V2_FRONT_ID,DYSON_V2_BACK_ID,PENNY_V2_FRONT_ID,PENNY_V2_BACK_ID,FELCON_V2_FRONT_ID,FELCON_V2_BACK_ID,YUME_V2_FRONT_ID,YUME_V2_BACK_ID,ABIEN_V2_FRONT_ID,ABIEN_V2_BACK_ID,WUBAY_V2_FRONT_ID,WUBAY_V2_BACK_ID,PANGLAO_V2_FRONT_ID,PANGLAO_V2_BACK_ID,INABANGA_V2_FRONT_ID,INABANGA_V2_BACK_ID,GETAFE_V2_FRONT_ID,GETAFE_V2_BACK_ID,CLARIN_V2_FRONT_ID,CLARIN_V2_BACK_ID,MUBAY_V2_FRONT_ID,MUBAY_V2_BACK_ID,MLOON_V2_FRONT_ID,MLOON_V2_BACK_ID,MCARMEN_V2_FRONT_ID,MCARMEN_V2_BACK_ID,KTALIBON_V2_FRONT_ID,KTALIBON_V2_BACK_ID,AMIKKA_V2_FRONT_ID,AMIKKA_V2_BACK_ID,MOLLY_V2_FRONT_ID,MOLLY_V2_BACK_ID,DAUIS_V2_FRONT_ID,DAUIS_V2_BACK_ID,WILSTAR_V2_FRONT_ID,WILSTAR_V2_BACK_ID,WESTER_V2_FRONT_ID,WESTER_V2_BACK_ID,SIBONGA_V2_FRONT_ID,SIBONGA_V2_BACK_ID,ALBAL_V2_FRONT_ID,ALBAL_V2_BACK_ID,BOGO_V2_FRONT_ID,BOGO_V2_BACK_ID,BOGO_V2_FRONT_ID,ATOMI_V2_FRONT_ID,ATOMI_V2_BACK_ID,ALPHA_V2_FRONT_ID,ALPHA_V2_BACK_ID,SHELDON_V2_FRONT_ID,SHELDON_V2_FRONT_ID,SHELDON_V2_BACK_ID,CARCAR_V2_FRONT_ID,CARCAR_V2_BACK_ID,TAYUD_V2_FRONT_ID,TAYUD_V2_BACK_ID,TALISAY_V2_BACK_ID,OPON_V2_FRONT_ID,OPON_V2_BACK_ID,CATMON_V2_FRONT_ID,CATMON_V2_BACK_ID,BALAMBAN_V2_FRONT_ID,BALAMBAN_V2_BACK_ID,DANAO_V2_FRONT_ID,DANAO_V2_BACK_ID,PINAM_V2_BACK_ID,PINAM_V2_FRONT_ID,CARMEN_V2_FRONT_ID,CARMEN_V2_BACK_ID,BABAG_V2_BACK_ID,BABAG_V2_FRONT_ID,PESO_V2_BACK_ID,PESO_V2_FRONT_ID,UBEST_V2_FRONT_ID,UBEST_V2_BACK_ID,TISA_V2_FRONT_ID,TISA_V2_BACK_ID,KAZUMI_V2_BACK_ID,KAZUMI_V2_FRONT_ID,ONEPLUS_V2_BACK_ID,ONEPLUS_V2_FRONT_ID,GINSEY_V2_BACK_ID,UNICO_V2_FRONT_ID,WELMART_V2_BACK_ID,WELMART_V2_FRONT_ID,GINSEY_V2_FRONT_ID,BESTCO_V2_BACK_ID,BESTCO_V2_FRONT_ID,HOME_V2_BACK_ID,HOME_V2_FRONT_ID,ALKEIA_V2_FRONT_ID,ALKEIA_V2_BACK_ID])]}
function templateVersion(id=state.templateId){return version2TemplateIds().includes(id)?TEMPLATE_VERSION_2:TEMPLATE_VERSION_1}
function isTemplateVersion2(){return templateVersion().version===2}
function syncTemplateVersionUI(){
 const landscape=isTemplateVersion2();poster.classList.toggle('landscape-template',landscape);window.dispatchEvent(new Event('template-preview-layout'));
 const paper=$('paperSelect'),fit=$('fitSelect');paper.disabled=landscape;fit.disabled=landscape;
 let option=fit.querySelector('[data-full-page]');
 if(landscape){state.poster.paper='a4';state.poster.fit='full';paper.value='a4';if(!option){option=document.createElement('option');option.value='full';option.dataset.fullPage='true';option.textContent='One full page';fit.append(option)}fit.value='full'}else option?.remove();
 document.querySelector('.stage-top strong').textContent=landscape?'A4 landscape | One full page':'Sale design | 2 copies per sheet';
 for(const node of document.querySelectorAll('.helper')){
  if(!node.dataset.version1Help&&(/Prints two identical copies|PNG: 1650|Download a print-ready PDF/.test(node.textContent)))node.dataset.version1Help=node.textContent;
  if(node.dataset.version1Help)node.textContent=landscape?'One full A4 landscape page (297 × 210 mm). PDF and PNG: 3508 × 2480 pixels at 300 DPI. Direct print: A4 landscape, margins None, scale 100%; a centered 3 mm safe border is included. For downloaded files, use Fit to printable area.':node.dataset.version1Help;
 }
}
function prepareTemplateVersion2Page(art){
 let style=$('dynamicPageRule');if(!style){style=document.createElement('style');style.id='dynamicPageRule';document.head.append(style)}
 style.textContent='@page{size:297mm 210mm;margin:0}';
 const page=document.createElement('div');page.className='landscape-print-page';art.className='landscape-print-art';page.append(art);
 $('printSheet').replaceChildren(page);document.body.classList.remove('printing-top','poster-intended-size');document.body.classList.add('printing-landscape');return page;
}
async function printTemplateVersion2(){
 const btn=$('printBtn');if(btn.disabled)return;btn.disabled=true;
 try{const canvas=await exportPosterCanvas(TEMPLATE_VERSION_2),im=document.createElement('img');im.src=canvas.toDataURL('image/png');im.alt=templateName(state.templateId,'Store design');await im.decode();prepareTemplateVersion2Page(im);window.print()}
 catch(error){console.error(error);document.body.classList.remove('printing-landscape');$('printSheet').replaceChildren();showNotice('Could not prepare the design for printing. Try again.')}
 finally{btn.disabled=false;syncProductActions()}
}
async function exportTemplateVersion2(format='pdf',ready=true){
 if(!activeTemplateAvailable()){showNotice('No visible template is available. Contact Admin.');return}
 const btn=$(format==='pdf'?'pdfBtn':ready?'printPngBtn':'pngBtn');if(btn.disabled)return;
 const label=btn.querySelector('span'),previous=label.textContent;btn.disabled=true;btn.setAttribute('aria-busy','true');label.textContent='Preparing '+format.toUpperCase()+'…';
 try{
  const id=state.templateId,name=templateName(id,'Store design');await ensureTemplateArtwork(id);
  if(state.templateId!==id)throw Error('Template changed during export');
  const canvas=await exportPosterCanvas(TEMPLATE_VERSION_2);
  const blob=await(format==='pdf'?printSheetPDF(canvas,TEMPLATE_VERSION_2.paper):printQualityPNG(canvas));
  const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=(name.replace(/[<>:"/\\|?*\x00-\x1f]/g,'').trim()||'Store design')+(ready?' - print-ready':'')+'.'+format;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  showNotice('A4 landscape '+format.toUpperCase()+' downloaded. Direct print: A4 landscape, margins None, scale 100%; a centered 3 mm safe border is included. For downloaded files, use Fit to printable area.');
 }catch(error){console.error(error);showNotice('Could not create the file. Wait for the artwork to load and try again.')}
 finally{btn.disabled=false;btn.removeAttribute('aria-busy');label.textContent=previous;syncProductActions()}
}

// Artwork contains baked-in product photos. Clear outside the editable inset too,
// before applying its rounded clip, so transparent uploads cannot reveal them.
function clearVersion2ProductArtwork(ctx,b,index,slots,card,groups,explicit=null,artwork=null,templateId=null){
 const frame=version2CardFrames[templateId]?.[index];
 if(frame){
  ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle=version2CardBackground(ctx,artwork,b);
  roundRect(ctx,frame.x,frame.y,frame.w,frame.h,frame.radius);ctx.fill();ctx.restore();
  const regions=version2ClearedRegions.get(ctx)||[];regions.push(frame);version2ClearedRegions.set(ctx,regions);
  return version2CardInterior(templateId,index,b);
 }
 let left=b.x-32,top=b.y-32,right=b.x+b.w+32,bottom=b.y+b.h+32;
 if(explicit){[left,top]=explicit;right=Math.max(b.x+b.w,left+explicit[2]);bottom=Math.max(b.y+b.h,top+explicit[3]);left=Math.min(left,b.x);top=Math.min(top,b.y)}
 else {
  slots.forEach((slot,i)=>{
   if(i===index)return;
   const other=card(i);
   const verticalOverlap=Math.min(b.y+b.h,other.y+other.h)-Math.max(b.y,other.y);
   const horizontalOverlap=Math.min(b.x+b.w,other.x+other.w)-Math.max(b.x,other.x);
   if(verticalOverlap>0){
    if(other.x+other.w<=b.x)left=Math.max(left,(other.x+other.w+b.x)/2);
    if(other.x>=b.x+b.w)right=Math.min(right,(b.x+b.w+other.x)/2);
   }
   if(horizontalOverlap>0){
    if(other.y+other.h<=b.y)top=Math.max(top,(other.y+other.h+b.y)/2);
    if(other.y>=b.y+b.h)bottom=Math.min(bottom,(b.y+b.h+other.y)/2);
   }
  });
  const group=groups[slots[index]?.group];
  if(group&&group.headerY<b.y)top=Math.max(top,Math.min(b.y,group.headerY+(group.headerH||70)));
  // Do not cross a brochure fold into store photography or contact details.
  const panel=Math.floor((b.x+b.w/2)/(3508/3));
  for(const heading of groups){
   const headingPanel=heading.panel??Math.floor((heading.headerX??0)/(3508/3));
   if(headingPanel===panel&&heading.headerY>=b.y+b.h)bottom=Math.min(bottom,heading.headerY);
  }
  left=Math.max(left,panel*3508/3);right=Math.min(right,(panel+1)*3508/3);
 }
 left=Math.max(0,left);top=Math.max(0,top);right=Math.min(3508,right);bottom=Math.min(2480,bottom);
 ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle=version2CardBackground(ctx,artwork,b);
 ctx.fillRect(left,top,right-left,bottom-top);ctx.restore();
 const regions=version2ClearedRegions.get(ctx)||[];regions.push({x:left,y:top,w:right-left,h:bottom-top});version2ClearedRegions.set(ctx,regions);
 return version2CardInterior(templateId,index,b);
}

// Sample the original card gutters, not the replacement image. Cache a small
// source bitmap and the sampled colors so edits and high-resolution exports agree.
const version2BackgroundCache=new WeakMap();
function version2CardBackground(ctx,artwork,b){
 if(!artwork)return '#fff';
 let source=version2BackgroundCache.get(artwork);
 if(!source){
  const sample=document.createElement('canvas');sample.width=877;sample.height=620;
  const sampling=sample.getContext('2d',{willReadFrequently:true});
  sampling.drawImage(artwork,0,0,877,620);
  let pixels;try{pixels=sampling.getImageData(0,0,877,620)?.data}catch{return '#fff'}
  if(!pixels)return '#fff';
  source={pixels,colors:new Map()};
  version2BackgroundCache.set(artwork,source);
 }
 const key=[b.x,b.y,b.w,b.h].join(',');let colors=source.colors.get(key);
 if(!colors){
  colors=[0.15,0.5,0.85].map(level=>{
   const bins=new Map();
   for(const side of [0.025,0.055,0.945,0.975])for(let offset=-8;offset<=8;offset++){
    const x=Math.max(0,Math.min(876,Math.round((b.x+b.w*side)/4)));
    const y=Math.max(0,Math.min(619,Math.round((b.y+b.h*level)/4)+offset));
    const i=(y*877+x)*4,r=source.pixels[i],g=source.pixels[i+1],blue=source.pixels[i+2];
    // Exclude text, red price badges, and strongly colored product edges.
    if(Math.min(r,g,blue)<155||Math.max(r,g,blue)-Math.min(r,g,blue)>85)continue;
    const bucket=[r>>4,g>>4,blue>>4].join(',');
    const bin=bins.get(bucket)||{count:0,r:0,g:0,b:0};bin.count++;bin.r+=r;bin.g+=g;bin.b+=blue;bins.set(bucket,bin);
   }
   const best=[...bins.values()].sort((a,b)=>b.count-a.count)[0];
   return best?[best.r,best.g,best.b].map(v=>Math.round(v/best.count)):null;
  });
  const fallback=colors.find(Boolean)||[255,255,255];colors=colors.map(c=>c||fallback);
  // A pale product can reach a gutter. Reject a single contaminated band when
  // the other two independently agree on the card's background.
  const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
  for(let i=0;i<3;i++){
   const others=colors.filter((_,j)=>j!==i);
   if(distance(others[0],others[1])<18&&others.every(c=>distance(c,colors[i])>35))colors[i]=others[0].map((v,j)=>Math.round((v+others[1][j])/2));
  }
  source.colors.set(key,colors);
 }
 const gradient=ctx.createLinearGradient(0,b.y,0,b.y+b.h);
 colors.forEach((color,i)=>gradient.addColorStop(i/2,'rgb('+color.join(',')+')'));
 return gradient;
}

// Frame metadata uses the original 3508 x 2480 artwork coordinates. Rounded
// outlines and white/gold strokes are reconstructed separately from product photos.
// Null entries belong to layouts with a shared panel and no individual frame.
// Rebuild frames touched by the
// opaque clearing region, including adjacent edges, after all products are drawn.
const version2CardFrames=__V2_CARD_FRAMES__;
const version2ClearedRegions=new WeakMap();
function version2CardInterior(templateId,index,b){
 const frame=version2CardFrames[templateId]?.[index];
 if(!frame)return {...b,radius:24};
 const inset=frame.lineWidth/2+1;
 return {x:frame.x+inset,y:frame.y+inset,w:frame.w-2*inset,h:frame.h-2*inset,radius:Math.max(0,frame.radius-inset)};
}
function clipVersion2CardInterior(ctx,interior){
 roundRect(ctx,interior.x,interior.y,interior.w,interior.h,interior.radius);ctx.clip();
}
function restoreVersion2CardBorders(ctx,templateId){
 const regions=version2ClearedRegions.get(ctx);if(!regions)return;
 ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 for(const frame of version2CardFrames[templateId]||[]){
  if(!frame||!regions.some(r=>r.x<frame.x+frame.w&&r.x+r.w>frame.x&&r.y<frame.y+frame.h&&r.y+r.h>frame.y))continue;
  ctx.strokeStyle=frame.color;ctx.lineWidth=frame.lineWidth;
  roundRect(ctx,frame.x,frame.y,frame.w,frame.h,frame.radius);ctx.stroke();
 }
 ctx.restore();version2ClearedRegions.delete(ctx);
}

// Reviewed masks cover the original category letters and their shadows, in
// artwork coordinates. Reconstruct only those pixels; keep bar edges, icons,
// rules and gradients outside the lettering intact. Pesoplus Back rebuilds its
// shared panels separately and intentionally has no entry here.
const version2HeadingMasks=__V2_HEADING_MASKS__;
const version2HeadingCache=new WeakMap();
function version2CleanHeading(artwork,templateId,index){
 const mask=version2HeadingMasks[templateId]?.[index];
 if(!mask||!artwork)return null;
 let cache=version2HeadingCache.get(artwork);
 if(!cache){cache=new Map();version2HeadingCache.set(artwork,cache)}
 const key=templateId+':'+index;
 if(cache.has(key))return cache.get(key);
 const patch=document.createElement('canvas');patch.width=mask.w+4;patch.height=mask.h+4;
 const sampling=patch.getContext('2d',{willReadFrequently:true});
 const sx=(artwork.naturalWidth||artwork.width)/3508,sy=(artwork.naturalHeight||artwork.height)/2480;
 sampling.drawImage(artwork,(mask.x-2)*sx,(mask.y-2)*sy,patch.width*sx,patch.height*sy,0,0,patch.width,patch.height);
 const pixels=sampling.getImageData(0,0,patch.width,patch.height),original=pixels.data.slice();
 mask.rows.forEach((spans,y)=>{
  for(let j=0;j<spans.length;j+=2){
   const left=spans[j]+2,right=spans[j+1]+2;
   const a=((y+2)*patch.width+left-1)*4,b=((y+2)*patch.width+right)*4;
   for(let x=left;x<right;x++){
    const k=((y+2)*patch.width+x)*4,t=(x-left+1)/(right-left+1);
    for(let c=0;c<3;c++)pixels.data[k+c]=Math.round(original[a+c]*(1-t)+original[b+c]*t);
   }
  }
 });
 sampling.putImageData(pixels,0,0);cache.set(key,patch);return patch;
}
function drawVersion2CategoryHeading(ctx,templateId,index,artwork,label){
 const mask=version2HeadingMasks[templateId]?.[index];
 const patch=version2CleanHeading(artwork,templateId,index);
 if(!mask||!patch)return;
 ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 ctx.drawImage(patch,mask.x-2,mask.y-2);
 // Fit inside the original lettering area, so long names cannot cover an icon,
 // decorative rule, border or product row. Canvas transforms also scale exports.
 ctx.beginPath();ctx.rect(mask.x,mask.y,mask.w,mask.h);ctx.clip();
 ctx.fillStyle=mask.color;ctx.textAlign='center';ctx.textBaseline='middle';
 let size=Math.min(mask.fontSize,mask.h-12);
 const title=String(label).toUpperCase();
 const font=()=>`${mask.italic?'italic ':''}800 ${size}px Outfit, Arial, sans-serif`;
 ctx.font=font();
 while(size>18&&ctx.measureText(title).width>mask.w-20){size--;ctx.font=font()}
 ctx.fillText(title,mask.x+mask.w/2,mask.y+mask.h/2,mask.w-20);
 ctx.restore();
}
