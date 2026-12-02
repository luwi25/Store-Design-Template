// Editable product cards over the supplied Wilstar Compostela artwork.
const WILSTAR_V2_FRONT_ID='wilstar-compostela-v2-front';
const WILSTAR_V2_FRONT_ART=__WILSTAR_V2_FRONT_ART__;
const wilstarV2FrontSeeds=__WILSTAR_V2_FRONT_SEEDS__;
const wilstarV2FrontGroups=[{"name": "Household Best Deals", "headerX": 1320, "headerY": 190, "headerW": 865, "headerH": 100, "boxes": [[1220, 360, 505, 510], [1775, 360, 525, 510], [1220, 920, 505, 465], [1775, 920, 525, 465], [1220, 1430, 505, 465], [1775, 1430, 525, 465], [1220, 1950, 330, 385], [1590, 1950, 330, 385], [1960, 1950, 340, 385]], "photoHeights": [335, 335, 300, 300, 300, 300, 220, 220, 220]}].map((group,index)=>({...group,items:wilstarV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let wilstarV2FrontArtwork=null;
function wilstarV2FrontState(){
 if(!state.wilstarV2Front)state.wilstarV2Front={slots:wilstarV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.wilstarV2Front.groupNames))state.wilstarV2Front.groupNames=wilstarV2FrontGroups.map(g=>g.name);
 return state.wilstarV2Front;
}

function seedWilstarV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of wilstarV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 wilstarV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[WILSTAR_V2_FRONT_ID] ||= 'Template #2 - WILSTAR COMPOSTELA - FRONT';
 if(!state.templateSettings[WILSTAR_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[WILSTAR_V2_FRONT_ID]={poster:{...defaults.poster,store:'WILSTAR COMPOSTELA',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function wilstarV2FrontCard(index){
 const slots=wilstarV2FrontState().slots,slot=slots[index],group=wilstarV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function wilstarV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!wilstarV2FrontArtwork)wilstarV2FrontArtwork=await loadCanvasImage(WILSTAR_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(wilstarV2FrontArtwork,0,0,3508,2480);
 const slots=wilstarV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 wilstarV2FrontGroups.forEach((group,groupIndex)=>{
  drawWilstarV2FrontHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=wilstarV2FrontCard(index),large=true;
   const seed=wilstarV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,wilstarV2FrontCard,wilstarV2FrontGroups,null,wilstarV2FrontArtwork,WILSTAR_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===wilstarV2FrontSeeds[index]?.name){
     const seed=wilstarV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(wilstarV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,WILSTAR_V2_FRONT_ID);
 return canvas;
}

function wilstarV2FrontLabel(index){return wilstarV2FrontState().groupNames[index]?.trim()||wilstarV2FrontGroups[index].name}
function drawWilstarV2FrontHeader(ctx,group,index){
 if(wilstarV2FrontLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#b00013';roundRect(ctx,group.headerX,group.headerY,group.headerW,group.headerH||70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(wilstarV2FrontLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(group.headerH||70)/2,group.headerW-30);ctx.restore();
}
function syncWilstarV2FrontControls(){
 let panel=$('wilstarV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='wilstarV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  wilstarV2FrontGroups.slice(0,1).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='wilstarV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{wilstarV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{wilstarV2FrontState().groupNames=wilstarV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==WILSTAR_V2_FRONT_ID;
 if(!panel.hidden)wilstarV2FrontGroups.slice(0,1).forEach((group,index)=>{const input=$('wilstarV2FrontLabel-'+index);if(document.activeElement!==input)input.value=wilstarV2FrontState().groupNames[index]??group.name});
}
