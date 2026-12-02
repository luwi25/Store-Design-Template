// Editable product cards over the supplied Wilstar Compostela artwork.
const WILSTAR_V2_BACK_ID='wilstar-compostela-v2-back';
const WILSTAR_V2_BACK_ART=__WILSTAR_V2_BACK_ART__;
const wilstarV2BackSeeds=__WILSTAR_V2_BACK_SEEDS__;
const wilstarV2BackGroups=[{"name": "Storage Units", "headerX": 60, "headerY": 175, "headerW": 570, "boxes": [[60, 280, 245, 375], [340, 280, 245, 375], [620, 280, 245, 375], [895, 280, 245, 375]], "photoHeights": [200, 200, 200, 200]}, {"name": "Houseware", "headerX": 60, "headerY": 700, "headerW": 570, "boxes": [[60, 795, 245, 365], [340, 795, 245, 365], [620, 795, 245, 365], [895, 795, 245, 365]], "photoHeights": [215, 215, 215, 215]}, {"name": "Kitchenware & Tableware", "headerX": 60, "headerY": 1210, "headerW": 950, "boxes": [[60, 1300, 245, 300], [340, 1300, 245, 300], [620, 1300, 245, 300], [895, 1300, 245, 300]], "photoHeights": [185, 185, 185, 185]}, {"name": "Electric Fan", "headerX": 60, "headerY": 1640, "headerW": 570, "boxes": [[60, 1730, 245, 300], [340, 1730, 245, 300], [620, 1730, 245, 300], [895, 1730, 245, 300]], "photoHeights": [180, 180, 180, 180]}, {"name": "Plasticware", "headerX": 60, "headerY": 2070, "headerW": 570, "boxes": [[60, 2160, 245, 255], [340, 2160, 245, 255], [620, 2160, 245, 255], [895, 2160, 245, 255]], "photoHeights": [140, 140, 140, 140]}].map((group,index)=>({...group,items:wilstarV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let wilstarV2BackArtwork=null;
function wilstarV2BackState(){
 if(!state.wilstarV2Back)state.wilstarV2Back={slots:wilstarV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.wilstarV2Back.groupNames))state.wilstarV2Back.groupNames=wilstarV2BackGroups.map(g=>g.name);
 return state.wilstarV2Back;
}

function seedWilstarV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of wilstarV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 wilstarV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[WILSTAR_V2_BACK_ID] ||= 'Template #2 - WILSTAR COMPOSTELA - BACK';
 if(!state.templateSettings[WILSTAR_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[WILSTAR_V2_BACK_ID]={poster:{...defaults.poster,store:'WILSTAR COMPOSTELA',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function wilstarV2BackCard(index){
 const slots=wilstarV2BackState().slots,slot=slots[index],group=wilstarV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function wilstarV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!wilstarV2BackArtwork)wilstarV2BackArtwork=await loadCanvasImage(WILSTAR_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(wilstarV2BackArtwork,0,0,3508,2480);
 const slots=wilstarV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 wilstarV2BackGroups.forEach((group,groupIndex)=>{
  drawWilstarV2BackHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=wilstarV2BackCard(index),large=false;
   const seed=wilstarV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,wilstarV2BackCard,wilstarV2BackGroups,null,wilstarV2BackArtwork,WILSTAR_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===wilstarV2BackSeeds[index]?.name){
     const seed=wilstarV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(wilstarV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
    }
    if(im){
     const scale=Math.min((b.w-16)/im.width,photoH/im.height);
     ctx.save();roundRect(ctx,b.x+8,b.y+7,b.w-16,photoH,10);ctx.clip();
     ctx.drawImage(im,b.x+(b.w-im.width*scale)/2,b.y+7+(photoH-im.height*scale)/2,im.width*scale,im.height*scale);ctx.restore();
    }
    ctx.textAlign='center';ctx.fillStyle='#080808';ctx.font=`800 ${size}px Outfit, Arial, sans-serif`;
    lines.forEach((line,i)=>ctx.fillText(line,b.x+b.w/2,nameBaseline+i*lineHeight,b.w-20));
    if(product){ctx.fillStyle='#d00000';roundRect(ctx,b.x+12,priceBaseline-priceSize+2,b.w-24,priceSize+10,24);ctx.fill();ctx.font=`800 ${priceSize}px Outfit, Arial, sans-serif`;ctx.fillStyle='#fff';ctx.fillText(Number(product.price)>0?money(salePrice(product,slot)):'\u20b10.00',b.x+b.w/2,priceBaseline,b.w-20)}
   }
   ctx.restore();
  }
 });
 restoreVersion2CardBorders(ctx,WILSTAR_V2_BACK_ID);
 return canvas;
}

function wilstarV2BackLabel(index){return wilstarV2BackState().groupNames[index]?.trim()||wilstarV2BackGroups[index].name}
function drawWilstarV2BackHeader(ctx,group,index){
 if(wilstarV2BackLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#b00013';roundRect(ctx,group.headerX,group.headerY,group.headerW,70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(wilstarV2BackLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(35),group.headerW-30);ctx.restore();
}
function syncWilstarV2BackControls(){
 let panel=$('wilstarV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='wilstarV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  wilstarV2BackGroups.slice(0,5).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='wilstarV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{wilstarV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{wilstarV2BackState().groupNames=wilstarV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==WILSTAR_V2_BACK_ID;
 if(!panel.hidden)wilstarV2BackGroups.slice(0,5).forEach((group,index)=>{const input=$('wilstarV2BackLabel-'+index);if(document.activeElement!==input)input.value=wilstarV2BackState().groupNames[index]??group.name});
}
