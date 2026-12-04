// Editable product cards over the supplied Dyson Bayawan artwork.
const BAYAWAN_V2_BACK_ID='dyson-bayawan-v2-back';
const BAYAWAN_V2_BACK_ART=__BAYAWAN_V2_BACK_ART__;
const bayawanV2BackSeeds=__BAYAWAN_V2_BACK_SEEDS__;
const bayawanV2BackGroups=[{"name": "Storage Units", "headerX": 110, "headerY": 615, "headerW": 610, "headerH": 60, "boxes": [[42, 704, 202, 308], [275, 704, 191, 308], [496, 704, 193, 308], [719, 704, 189, 308], [937, 704, 198, 308]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Houseware", "headerX": 110, "headerY": 1070, "headerW": 610, "headerH": 60, "boxes": [[42, 1163, 202, 284], [275, 1163, 191, 284], [496, 1163, 193, 284], [719, 1163, 189, 284], [937, 1163, 198, 284]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 110, "headerY": 1505, "headerW": 900, "headerH": 60, "boxes": [[42, 1594, 202, 254], [275, 1594, 191, 254], [496, 1594, 193, 254], [719, 1594, 189, 254], [937, 1594, 198, 254]], "photoHeights": [135, 135, 135, 135, 135]}, {"name": "Plasticware", "headerX": 110, "headerY": 1907, "headerW": 610, "headerH": 60, "boxes": [[42, 1995, 202, 248], [275, 1995, 191, 248], [496, 1995, 193, 248], [719, 1995, 189, 248], [937, 1995, 198, 248]], "photoHeights": [135, 135, 135, 135, 135]}, {"name": "Electric Fan", "headerX": 1430, "headerY": 270, "headerW": 700, "headerH": 80, "boxes": [[1214, 410, 328, 476], [1585, 410, 330, 476], [1958, 410, 327, 476], [1267, 932, 464, 434], [1778, 932, 469, 434]], "photoHeights": [300, 300, 300, 280, 280]}, {"name": "Cookware, Kitchenware & More", "headerX": 1290, "headerY": 1450, "headerW": 970, "headerH": 120, "boxes": [[1221, 1619, 337, 351], [1595, 1619, 319, 351], [1953, 1619, 331, 351], [1292, 2014, 437, 336], [1775, 2014, 438, 336]], "photoHeights": [205, 205, 205, 200, 200]}].map((group,index)=>({...group,items:bayawanV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const bayawanV2BackClearBoxes=[[32, 694, 222, 328], [265, 694, 211, 328], [486, 694, 213, 328], [709, 694, 209, 328], [927, 694, 218, 328], [32, 1153, 222, 304], [265, 1153, 211, 304], [486, 1153, 213, 304], [709, 1153, 209, 304], [927, 1153, 218, 304], [32, 1584, 222, 274], [265, 1584, 211, 274], [486, 1584, 213, 274], [709, 1584, 209, 274], [927, 1584, 218, 274], [32, 1985, 222, 268], [265, 1985, 211, 268], [486, 1985, 213, 268], [709, 1985, 209, 268], [927, 1985, 218, 268], [1204, 400, 348, 496], [1575, 400, 350, 496], [1948, 400, 347, 496], [1257, 922, 484, 454], [1768, 922, 489, 454], [1211, 1609, 357, 371], [1585, 1609, 339, 371], [1943, 1609, 351, 371], [1282, 2004, 457, 356], [1765, 2004, 458, 356]];
let bayawanV2BackArtwork=null;
function bayawanV2BackState(){
 if(!state.bayawanV2Back)state.bayawanV2Back={slots:bayawanV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.bayawanV2Back.groupNames))state.bayawanV2Back.groupNames=bayawanV2BackGroups.map(g=>g.name);
 return state.bayawanV2Back;
}

function seedBayawanV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of bayawanV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 bayawanV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[BAYAWAN_V2_BACK_ID] ||= 'Template #2 - DYSON BAYAWAN - BACK';
 if(!state.templateSettings[BAYAWAN_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[BAYAWAN_V2_BACK_ID]={poster:{...defaults.poster,store:'DYSON BAYAWAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function bayawanV2BackCard(index){
 const slots=bayawanV2BackState().slots,slot=slots[index],group=bayawanV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function bayawanV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!bayawanV2BackArtwork)bayawanV2BackArtwork=await loadCanvasImage(BAYAWAN_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(bayawanV2BackArtwork,0,0,3508,2480);
 const slots=bayawanV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 bayawanV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=bayawanV2BackCard(index),large=groupIndex>=4;
   const seed=bayawanV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,bayawanV2BackCard,bayawanV2BackGroups,bayawanV2BackClearBoxes[index],bayawanV2BackArtwork,BAYAWAN_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===bayawanV2BackSeeds[index]?.name){
     const seed=bayawanV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(bayawanV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,BAYAWAN_V2_BACK_ID);
 bayawanV2BackGroups.forEach((group,index)=>drawBayawanV2BackHeader(ctx,group,index));
 return canvas;
}

function bayawanV2BackLabel(index){return bayawanV2BackState().groupNames[index]?.trim()||bayawanV2BackGroups[index].name}
function drawBayawanV2BackHeader(ctx,group,index){
 const label=bayawanV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,BAYAWAN_V2_BACK_ID,index,bayawanV2BackArtwork,label);
}
function syncBayawanV2BackControls(){
 let panel=$('bayawanV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='bayawanV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  bayawanV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='bayawanV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{bayawanV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{bayawanV2BackState().groupNames=bayawanV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==BAYAWAN_V2_BACK_ID;
 if(!panel.hidden)bayawanV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('bayawanV2BackLabel-'+index);if(document.activeElement!==input)input.value=bayawanV2BackState().groupNames[index]??group.name});
}
