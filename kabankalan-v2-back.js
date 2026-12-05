// Editable product cards over the supplied Dyson Kabankalan artwork.
const KABANKALAN_V2_BACK_ID='dyson-kabankalan-v2-back';
const KABANKALAN_V2_BACK_ART=__KABANKALAN_V2_BACK_ART__;
const kabankalanV2BackSeeds=__KABANKALAN_V2_BACK_SEEDS__;
const kabankalanV2BackGroups=[{"name": "Storage Units", "headerX": 100, "headerY": 501, "headerW": 550, "headerH": 60, "boxes": [[62, 589, 207, 287], [296, 589, 191, 287], [514, 589, 182, 287], [723, 589, 183, 287], [933, 589, 188, 287]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Houseware", "headerX": 100, "headerY": 920, "headerW": 550, "headerH": 60, "boxes": [[62, 1003, 207, 253], [296, 1003, 191, 253], [514, 1003, 182, 253], [723, 1003, 183, 253], [933, 1003, 188, 253]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Kitchenware & Tableware", "headerX": 100, "headerY": 1298, "headerW": 870, "headerH": 60, "boxes": [[62, 1380, 207, 221], [296, 1380, 191, 221], [514, 1380, 182, 221], [723, 1380, 183, 221], [933, 1380, 188, 221]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Electric Fan", "headerX": 100, "headerY": 1640, "headerW": 550, "headerH": 60, "boxes": [[62, 1716, 207, 236], [296, 1716, 191, 236], [514, 1716, 182, 236], [723, 1716, 183, 236], [933, 1716, 188, 236]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Plasticware", "headerX": 100, "headerY": 1994, "headerW": 550, "headerH": 60, "boxes": [[62, 2072, 207, 215], [296, 2072, 191, 215], [514, 2072, 182, 215], [723, 2072, 183, 215], [933, 2072, 188, 215]], "photoHeights": [100, 100, 100, 100, 100]}, {"name": "Storage Units", "headerX": 1250, "headerY": 501, "headerW": 550, "headerH": 60, "boxes": [[1219, 589, 205, 287], [1452, 589, 204, 287], [1683, 589, 195, 287], [1905, 589, 183, 287], [2115, 589, 187, 287]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Houseware", "headerX": 1250, "headerY": 920, "headerW": 550, "headerH": 60, "boxes": [[1219, 1003, 205, 253], [1452, 1003, 204, 253], [1683, 1003, 195, 253], [1905, 1003, 183, 253], [2115, 1003, 187, 253]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Kitchenware & Tableware", "headerX": 1250, "headerY": 1298, "headerW": 870, "headerH": 60, "boxes": [[1219, 1380, 205, 221], [1452, 1380, 204, 221], [1683, 1380, 195, 221], [1905, 1380, 183, 221], [2115, 1380, 187, 221]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Electric Fan", "headerX": 1250, "headerY": 1640, "headerW": 550, "headerH": 60, "boxes": [[1219, 1716, 205, 236], [1452, 1716, 204, 236], [1683, 1716, 195, 236], [1905, 1716, 183, 236], [2115, 1716, 187, 236]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Plasticware", "headerX": 1250, "headerY": 1994, "headerW": 550, "headerH": 60, "boxes": [[1219, 2072, 205, 215], [1452, 2072, 204, 215], [1683, 2072, 195, 215], [1905, 2072, 183, 215], [2115, 2072, 187, 215]], "photoHeights": [100, 100, 100, 100, 100]}].map((group,index)=>({...group,items:kabankalanV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const kabankalanV2BackClearBoxes=[[52, 579, 227, 307], [286, 579, 211, 307], [504, 579, 202, 307], [713, 579, 203, 307], [923, 579, 208, 307], [52, 993, 227, 273], [286, 993, 211, 273], [504, 993, 202, 273], [713, 993, 203, 273], [923, 993, 208, 273], [52, 1370, 227, 241], [286, 1370, 211, 241], [504, 1370, 202, 241], [713, 1370, 203, 241], [923, 1370, 208, 241], [52, 1706, 227, 256], [286, 1706, 211, 256], [504, 1706, 202, 256], [713, 1706, 203, 256], [923, 1706, 208, 256], [52, 2062, 227, 235], [286, 2062, 211, 235], [504, 2062, 202, 235], [713, 2062, 203, 235], [923, 2062, 208, 235], [1209, 579, 225, 307], [1442, 579, 224, 307], [1673, 579, 215, 307], [1895, 579, 203, 307], [2105, 579, 207, 307], [1209, 993, 225, 273], [1442, 993, 224, 273], [1673, 993, 215, 273], [1895, 993, 203, 273], [2105, 993, 207, 273], [1209, 1370, 225, 241], [1442, 1370, 224, 241], [1673, 1370, 215, 241], [1895, 1370, 203, 241], [2105, 1370, 207, 241], [1209, 1706, 225, 256], [1442, 1706, 224, 256], [1673, 1706, 215, 256], [1895, 1706, 203, 256], [2105, 1706, 207, 256], [1209, 2062, 225, 235], [1442, 2062, 224, 235], [1673, 2062, 215, 235], [1895, 2062, 203, 235], [2105, 2062, 207, 235]];
let kabankalanV2BackArtwork=null;
function kabankalanV2BackState(){
 if(!state.kabankalanV2Back)state.kabankalanV2Back={slots:kabankalanV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.kabankalanV2Back.groupNames))state.kabankalanV2Back.groupNames=kabankalanV2BackGroups.map(g=>g.name);
 return state.kabankalanV2Back;
}

function seedKabankalanV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of kabankalanV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 kabankalanV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[KABANKALAN_V2_BACK_ID] ||= 'Template #2 - DYSON KABANKALAN - BACK';
 if(!state.templateSettings[KABANKALAN_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[KABANKALAN_V2_BACK_ID]={poster:{...defaults.poster,store:'DYSON KABANKALAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function kabankalanV2BackCard(index){
 const slots=kabankalanV2BackState().slots,slot=slots[index],group=kabankalanV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function kabankalanV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!kabankalanV2BackArtwork)kabankalanV2BackArtwork=await loadCanvasImage(KABANKALAN_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(kabankalanV2BackArtwork,0,0,3508,2480);
 const slots=kabankalanV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 kabankalanV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=kabankalanV2BackCard(index),large=false;
   const seed=kabankalanV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,kabankalanV2BackCard,kabankalanV2BackGroups,kabankalanV2BackClearBoxes[index],kabankalanV2BackArtwork,KABANKALAN_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===kabankalanV2BackSeeds[index]?.name){
     const seed=kabankalanV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(kabankalanV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,KABANKALAN_V2_BACK_ID);
 kabankalanV2BackGroups.forEach((group,index)=>drawKabankalanV2BackHeader(ctx,group,index));
 return canvas;
}

function kabankalanV2BackLabel(index){return kabankalanV2BackState().groupNames[index]?.trim()||kabankalanV2BackGroups[index].name}
function drawKabankalanV2BackHeader(ctx,group,index){
 const label=kabankalanV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,KABANKALAN_V2_BACK_ID,index,kabankalanV2BackArtwork,label);
}
function syncKabankalanV2BackControls(){
 let panel=$('kabankalanV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='kabankalanV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  kabankalanV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='kabankalanV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{kabankalanV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{kabankalanV2BackState().groupNames=kabankalanV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==KABANKALAN_V2_BACK_ID;
 if(!panel.hidden)kabankalanV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('kabankalanV2BackLabel-'+index);if(document.activeElement!==input)input.value=kabankalanV2BackState().groupNames[index]??group.name});
}
