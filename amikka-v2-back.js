// Editable product cards over the supplied Amikka Calape artwork.
const AMIKKA_V2_BACK_ID='amikka-calape-v2-back';
const AMIKKA_V2_BACK_ART=__AMIKKA_V2_BACK_ART__;
const amikkaV2BackSeeds=__AMIKKA_V2_BACK_SEEDS__;
const amikkaV2BackGroups=[{"name": "Storage Units", "headerX": 45, "headerY": 515, "headerW": 690, "headerH": 60, "boxes": [[50, 610, 195, 285], [280, 610, 195, 285], [505, 610, 195, 285], [735, 610, 195, 285], [950, 610, 195, 285]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Houseware", "headerX": 45, "headerY": 950, "headerW": 690, "headerH": 60, "boxes": [[50, 1030, 195, 265], [280, 1030, 195, 265], [505, 1030, 195, 265], [735, 1030, 195, 265], [950, 1030, 195, 265]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Kitchenware & Tableware", "headerX": 45, "headerY": 1340, "headerW": 950, "headerH": 60, "boxes": [[50, 1430, 195, 220], [280, 1430, 195, 220], [505, 1430, 195, 220], [735, 1430, 195, 220], [950, 1430, 195, 220]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Electric Fan", "headerX": 45, "headerY": 1710, "headerW": 690, "headerH": 60, "boxes": [[50, 1790, 195, 225], [280, 1790, 195, 225], [505, 1790, 195, 225], [735, 1790, 195, 225], [950, 1790, 195, 225]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Plasticware", "headerX": 45, "headerY": 2060, "headerW": 690, "headerH": 60, "boxes": [[50, 2140, 195, 190], [280, 2140, 195, 190], [505, 2140, 195, 190], [735, 2140, 195, 190], [950, 2140, 195, 190]], "photoHeights": [95, 95, 95, 95, 95]}, {"name": "Storage Units", "headerX": 1215, "headerY": 515, "headerW": 690, "headerH": 60, "boxes": [[1220, 610, 195, 285], [1450, 610, 195, 285], [1675, 610, 195, 285], [1905, 610, 195, 285], [2120, 610, 195, 285]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Houseware", "headerX": 1215, "headerY": 950, "headerW": 690, "headerH": 60, "boxes": [[1220, 1030, 195, 265], [1450, 1030, 195, 265], [1675, 1030, 195, 265], [1905, 1030, 195, 265], [2120, 1030, 195, 265]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Kitchenware & Tableware", "headerX": 1215, "headerY": 1340, "headerW": 950, "headerH": 60, "boxes": [[1220, 1430, 195, 220], [1450, 1430, 195, 220], [1675, 1430, 195, 220], [1905, 1430, 195, 220], [2120, 1430, 195, 220]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Electric Fan", "headerX": 1215, "headerY": 1710, "headerW": 690, "headerH": 60, "boxes": [[1220, 1790, 195, 225], [1450, 1790, 195, 225], [1675, 1790, 195, 225], [1905, 1790, 195, 225], [2120, 1790, 195, 225]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Plasticware", "headerX": 1215, "headerY": 2060, "headerW": 690, "headerH": 60, "boxes": [[1220, 2140, 195, 190], [1450, 2140, 195, 190], [1675, 2140, 195, 190], [1905, 2140, 195, 190], [2120, 2140, 195, 190]], "photoHeights": [95, 95, 95, 95, 95]}].map((group,index)=>({...group,items:amikkaV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let amikkaV2BackArtwork=null;
function amikkaV2BackState(){
 if(!state.amikkaV2Back)state.amikkaV2Back={slots:amikkaV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.amikkaV2Back.groupNames))state.amikkaV2Back.groupNames=amikkaV2BackGroups.map(g=>g.name);
 return state.amikkaV2Back;
}

function seedAmikkaV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of amikkaV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 amikkaV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[AMIKKA_V2_BACK_ID] ||= 'Template #2 - AMIKKA CALAPE - BACK';
 if(!state.templateSettings[AMIKKA_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[AMIKKA_V2_BACK_ID]={poster:{...defaults.poster,store:'AMIKKA CALAPE',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function amikkaV2BackCard(index){
 const slots=amikkaV2BackState().slots,slot=slots[index],group=amikkaV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function amikkaV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!amikkaV2BackArtwork)amikkaV2BackArtwork=await loadCanvasImage(AMIKKA_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(amikkaV2BackArtwork,0,0,3508,2480);
 const slots=amikkaV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 amikkaV2BackGroups.forEach((group,groupIndex)=>{
  drawAmikkaV2BackHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=amikkaV2BackCard(index),large=false;
   const seed=amikkaV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,amikkaV2BackCard,amikkaV2BackGroups,null,amikkaV2BackArtwork,AMIKKA_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===amikkaV2BackSeeds[index]?.name){
     const seed=amikkaV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(amikkaV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,AMIKKA_V2_BACK_ID);
 return canvas;
}

function amikkaV2BackLabel(index){return amikkaV2BackState().groupNames[index]?.trim()||amikkaV2BackGroups[index].name}
function drawAmikkaV2BackHeader(ctx,group,index){
 if(amikkaV2BackLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#bd161e';roundRect(ctx,group.headerX,group.headerY,group.headerW,70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(amikkaV2BackLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(35),group.headerW-30);ctx.restore();
}
function syncAmikkaV2BackControls(){
 let panel=$('amikkaV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='amikkaV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  amikkaV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='amikkaV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{amikkaV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{amikkaV2BackState().groupNames=amikkaV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==AMIKKA_V2_BACK_ID;
 if(!panel.hidden)amikkaV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('amikkaV2BackLabel-'+index);if(document.activeElement!==input)input.value=amikkaV2BackState().groupNames[index]??group.name});
}
