// Editable product cards over the supplied Kingco Guihulngan artwork.
const KINGCO_V2_BACK_ID='kingco-guihulngan-v2-back';
const KINGCO_V2_BACK_ART=__KINGCO_V2_BACK_ART__;
const kingcoV2BackSeeds=__KINGCO_V2_BACK_SEEDS__;
const kingcoV2BackGroups=[{"name": "Storage Units", "headerX": 140, "headerY": 538, "headerW": 530, "headerH": 60, "boxes": [[47, 630, 215, 265], [293, 630, 191, 265], [516, 630, 187, 265], [735, 630, 181, 265], [941, 630, 189, 265]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Houseware", "headerX": 140, "headerY": 944, "headerW": 530, "headerH": 60, "boxes": [[47, 1029, 215, 255], [293, 1029, 191, 255], [516, 1029, 187, 255], [735, 1029, 181, 255], [949, 1029, 181, 255]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Kitchenware & Tableware", "headerX": 140, "headerY": 1335, "headerW": 820, "headerH": 60, "boxes": [[47, 1423, 215, 225], [293, 1423, 191, 225], [516, 1423, 187, 225], [735, 1423, 181, 225], [949, 1423, 181, 225]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Electric Fan", "headerX": 140, "headerY": 1693, "headerW": 530, "headerH": 60, "boxes": [[47, 1766, 215, 216], [293, 1766, 191, 216], [516, 1766, 187, 216], [735, 1766, 181, 216], [949, 1766, 181, 216]], "photoHeights": [105, 105, 105, 105, 105]}, {"name": "Plasticware", "headerX": 140, "headerY": 2024, "headerW": 530, "headerH": 60, "boxes": [[47, 2103, 215, 185], [293, 2103, 191, 185], [516, 2103, 187, 185], [735, 2103, 181, 185], [949, 2103, 181, 185]], "photoHeights": [95, 95, 95, 95, 95]}, {"name": "Storage Units", "headerX": 1300, "headerY": 538, "headerW": 530, "headerH": 60, "boxes": [[1216, 630, 205, 265], [1453, 630, 188, 265], [1674, 630, 182, 265], [1889, 630, 186, 265], [2107, 630, 190, 265]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Houseware", "headerX": 1300, "headerY": 944, "headerW": 530, "headerH": 60, "boxes": [[1216, 1029, 205, 255], [1453, 1029, 188, 255], [1674, 1029, 182, 255], [1889, 1029, 186, 255], [2107, 1029, 190, 255]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Kitchenware & Tableware", "headerX": 1300, "headerY": 1335, "headerW": 820, "headerH": 60, "boxes": [[1216, 1423, 205, 225], [1453, 1423, 188, 225], [1674, 1423, 182, 225], [1889, 1423, 186, 225], [2107, 1423, 190, 225]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Electric Fan", "headerX": 1300, "headerY": 1693, "headerW": 530, "headerH": 60, "boxes": [[1216, 1766, 205, 216], [1453, 1766, 188, 216], [1674, 1766, 182, 216], [1889, 1766, 186, 216], [2107, 1766, 190, 216]], "photoHeights": [105, 105, 105, 105, 105]}, {"name": "Plasticware", "headerX": 1300, "headerY": 2024, "headerW": 530, "headerH": 60, "boxes": [[1216, 2103, 205, 185], [1453, 2103, 188, 185], [1674, 2103, 182, 185], [1889, 2103, 186, 185], [2107, 2103, 190, 185]], "photoHeights": [95, 95, 95, 95, 95]}].map((group,index)=>({...group,items:kingcoV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const kingcoV2BackClearBoxes=[[37, 620, 235, 285], [283, 620, 211, 285], [506, 620, 207, 285], [725, 620, 201, 285], [931, 620, 209, 285], [37, 1019, 235, 275], [283, 1019, 211, 275], [506, 1019, 207, 275], [725, 1019, 201, 275], [939, 1019, 201, 275], [37, 1413, 235, 245], [283, 1413, 211, 245], [506, 1413, 207, 245], [725, 1413, 201, 245], [939, 1413, 201, 245], [37, 1756, 235, 236], [283, 1756, 211, 236], [506, 1756, 207, 236], [725, 1756, 201, 236], [939, 1756, 201, 236], [37, 2093, 235, 205], [283, 2093, 211, 205], [506, 2093, 207, 205], [725, 2093, 201, 205], [939, 2093, 201, 205], [1206, 620, 225, 285], [1443, 620, 208, 285], [1664, 620, 202, 285], [1879, 620, 206, 285], [2097, 620, 210, 285], [1206, 1019, 225, 275], [1443, 1019, 208, 275], [1664, 1019, 202, 275], [1879, 1019, 206, 275], [2097, 1019, 210, 275], [1206, 1413, 225, 245], [1443, 1413, 208, 245], [1664, 1413, 202, 245], [1879, 1413, 206, 245], [2097, 1413, 210, 245], [1206, 1756, 225, 236], [1443, 1756, 208, 236], [1664, 1756, 202, 236], [1879, 1756, 206, 236], [2097, 1756, 210, 236], [1206, 2093, 225, 205], [1443, 2093, 208, 205], [1664, 2093, 202, 205], [1879, 2093, 206, 205], [2097, 2093, 210, 205]];
let kingcoV2BackArtwork=null;
function kingcoV2BackState(){
 if(!state.kingcoV2Back)state.kingcoV2Back={slots:kingcoV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.kingcoV2Back.groupNames))state.kingcoV2Back.groupNames=kingcoV2BackGroups.map(g=>g.name);
 return state.kingcoV2Back;
}

function seedKingcoV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of kingcoV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 kingcoV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[KINGCO_V2_BACK_ID] ||= 'Template #2 - KINGCO GUIHULNGAN - BACK';
 if(!state.templateSettings[KINGCO_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[KINGCO_V2_BACK_ID]={poster:{...defaults.poster,store:'KINGCO GUIHULNGAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function kingcoV2BackCard(index){
 const slots=kingcoV2BackState().slots,slot=slots[index],group=kingcoV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function kingcoV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!kingcoV2BackArtwork)kingcoV2BackArtwork=await loadCanvasImage(KINGCO_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(kingcoV2BackArtwork,0,0,3508,2480);
 const slots=kingcoV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 kingcoV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=kingcoV2BackCard(index),large=false;
   const seed=kingcoV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,kingcoV2BackCard,kingcoV2BackGroups,kingcoV2BackClearBoxes[index],kingcoV2BackArtwork,KINGCO_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===kingcoV2BackSeeds[index]?.name){
     const seed=kingcoV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(kingcoV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,KINGCO_V2_BACK_ID);
 kingcoV2BackGroups.forEach((group,index)=>drawKingcoV2BackHeader(ctx,group,index));
 return canvas;
}

function kingcoV2BackLabel(index){return kingcoV2BackState().groupNames[index]?.trim()||kingcoV2BackGroups[index].name}
function drawKingcoV2BackHeader(ctx,group,index){
 const label=kingcoV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,KINGCO_V2_BACK_ID,index,kingcoV2BackArtwork,label);
}
function syncKingcoV2BackControls(){
 let panel=$('kingcoV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='kingcoV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  kingcoV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='kingcoV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{kingcoV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{kingcoV2BackState().groupNames=kingcoV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==KINGCO_V2_BACK_ID;
 if(!panel.hidden)kingcoV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('kingcoV2BackLabel-'+index);if(document.activeElement!==input)input.value=kingcoV2BackState().groupNames[index]??group.name});
}
