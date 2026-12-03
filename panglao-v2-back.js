// Editable product cards over the supplied Wester Panglao artwork.
const PANGLAO_V2_BACK_ID='wester-panglao-v2-back';
const PANGLAO_V2_BACK_ART=__PANGLAO_V2_BACK_ART__;
const panglaoV2BackSeeds=__PANGLAO_V2_BACK_SEEDS__;
const panglaoV2BackGroups=[{"name": "Storage Units", "headerX": 70, "headerY": 440, "headerW": 610, "headerH": 65, "boxes": [[69, 535, 316, 383], [439, 536, 311, 382], [795, 537, 309, 381]], "photoHeights": [215, 215, 215]}, {"name": "Houseware", "headerX": 70, "headerY": 965, "headerW": 610, "headerH": 65, "boxes": [[69, 1051, 326, 315], [441, 1050, 309, 315], [795, 1049, 312, 317]], "photoHeights": [175, 175, 175]}, {"name": "Kitchenware", "headerX": 70, "headerY": 1410, "headerW": 610, "headerH": 65, "boxes": [[69, 1493, 318, 273], [437, 1492, 313, 278], [794, 1491, 313, 280]], "photoHeights": [150, 150, 150]}, {"name": "Electric Fans", "headerX": 70, "headerY": 1810, "headerW": 610, "headerH": 65, "boxes": [[69, 1871, 326, 262], [438, 1875, 317, 258], [800, 1871, 308, 262]], "photoHeights": [135, 135, 135]}, {"name": "Plasticware", "headerX": 70, "headerY": 2170, "headerW": 610, "headerH": 65, "boxes": [[71, 2236, 324, 215], [438, 2232, 317, 221], [800, 2231, 307, 222]], "photoHeights": [115, 115, 115]}, {"name": "Storage Units", "headerX": 1238, "headerY": 440, "headerW": 610, "headerH": 65, "boxes": [[1233, 538, 322, 380], [1600, 538, 323, 380], [1967, 538, 315, 380]], "photoHeights": [215, 215, 215]}, {"name": "Houseware", "headerX": 1238, "headerY": 965, "headerW": 610, "headerH": 65, "boxes": [[1233, 1051, 322, 319], [1601, 1051, 320, 316], [1967, 1048, 316, 322]], "photoHeights": [175, 175, 175]}, {"name": "Tableware", "headerX": 1238, "headerY": 1410, "headerW": 610, "headerH": 65, "boxes": [[1233, 1493, 322, 275], [1600, 1492, 321, 279], [1966, 1490, 317, 281]], "photoHeights": [150, 150, 150]}, {"name": "Electric Fans", "headerX": 1238, "headerY": 1810, "headerW": 610, "headerH": 65, "boxes": [[1233, 1880, 322, 252], [1599, 1876, 323, 257], [1966, 1871, 318, 263]], "photoHeights": [135, 135, 135]}, {"name": "Plasticware", "headerX": 1238, "headerY": 2170, "headerW": 610, "headerH": 65, "boxes": [[1233, 2236, 322, 217], [1599, 2232, 323, 221], [1965, 2229, 320, 224]], "photoHeights": [115, 115, 115]}].map((group,index)=>({...group,items:panglaoV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const panglaoV2BackClearBoxes=[[57, 532, 341, 396], [432, 532, 328, 396], [790, 532, 324, 396], [57, 1050, 341, 328], [432, 1050, 328, 328], [790, 1050, 324, 328], [57, 1487, 341, 291], [432, 1487, 328, 291], [790, 1487, 324, 291], [57, 1877, 341, 261], [432, 1877, 328, 261], [790, 1877, 324, 261], [57, 2237, 341, 226], [432, 2237, 328, 226], [790, 2237, 324, 226], [1225, 532, 341, 396], [1600, 532, 328, 396], [1958, 532, 324, 396], [1225, 1050, 341, 328], [1600, 1050, 328, 328], [1958, 1050, 324, 328], [1225, 1487, 341, 291], [1600, 1487, 328, 291], [1958, 1487, 324, 291], [1225, 1877, 341, 261], [1600, 1877, 328, 261], [1958, 1877, 324, 261], [1225, 2237, 341, 226], [1600, 2237, 328, 226], [1958, 2237, 324, 226]];
let panglaoV2BackArtwork=null;
function panglaoV2BackState(){
 if(!state.panglaoV2Back)state.panglaoV2Back={slots:panglaoV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.panglaoV2Back.groupNames))state.panglaoV2Back.groupNames=panglaoV2BackGroups.map(g=>g.name);
 return state.panglaoV2Back;
}

function seedPanglaoV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of panglaoV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 panglaoV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[PANGLAO_V2_BACK_ID] ||= 'Template #2 - WESTER PANGLAO - BACK';
 if(!state.templateSettings[PANGLAO_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[PANGLAO_V2_BACK_ID]={poster:{...defaults.poster,store:'WESTER PANGLAO',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function panglaoV2BackCard(index){
 const slots=panglaoV2BackState().slots,slot=slots[index],group=panglaoV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function panglaoV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!panglaoV2BackArtwork)panglaoV2BackArtwork=await loadCanvasImage(PANGLAO_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(panglaoV2BackArtwork,0,0,3508,2480);
 const slots=panglaoV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 panglaoV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=panglaoV2BackCard(index),large=false;
   const seed=panglaoV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,panglaoV2BackCard,panglaoV2BackGroups,panglaoV2BackClearBoxes[index],panglaoV2BackArtwork,PANGLAO_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:30)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===panglaoV2BackSeeds[index]?.name){
     const seed=panglaoV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(panglaoV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,PANGLAO_V2_BACK_ID);
 panglaoV2BackGroups.forEach((group,index)=>drawPanglaoV2BackHeader(ctx,group,index));
 return canvas;
}

function panglaoV2BackLabel(index){return panglaoV2BackState().groupNames[index]?.trim()||panglaoV2BackGroups[index].name}
function drawPanglaoV2BackHeader(ctx,group,index){
 const label=panglaoV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,PANGLAO_V2_BACK_ID,index,panglaoV2BackArtwork,label);
}
function syncPanglaoV2BackControls(){
 let panel=$('panglaoV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='panglaoV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  panglaoV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='panglaoV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{panglaoV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{panglaoV2BackState().groupNames=panglaoV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==PANGLAO_V2_BACK_ID;
 if(!panel.hidden)panglaoV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('panglaoV2BackLabel-'+index);if(document.activeElement!==input)input.value=panglaoV2BackState().groupNames[index]??group.name});
}
