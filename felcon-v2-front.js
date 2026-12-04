// Editable product cards over the supplied Felcon Bato artwork.
const FELCON_V2_FRONT_ID='felcon-bato-v2-front';
const FELCON_V2_FRONT_ART=__FELCON_V2_FRONT_ART__;
const felconV2FrontSeeds=__FELCON_V2_FRONT_SEEDS__;
const felconV2FrontGroups=[{"name": "Storage Units", "headerX": 85, "headerY": 565, "headerW": 520, "headerH": 65, "boxes": [[42, 669, 214, 389], [285, 669, 192, 389], [504, 668, 190, 390], [722, 668, 188, 389], [938, 667, 197, 391]], "photoHeights": [225, 225, 225, 225, 225]}, {"name": "Houseware", "headerX": 85, "headerY": 1110, "headerW": 520, "headerH": 65, "boxes": [[42, 1214, 213, 342], [282, 1213, 195, 342], [504, 1212, 192, 343], [724, 1212, 191, 342], [941, 1212, 193, 342]], "photoHeights": [185, 185, 185, 185, 185]}, {"name": "Kitchenware & Tableware", "headerX": 85, "headerY": 1605, "headerW": 875, "headerH": 65, "boxes": [[42, 1710, 215, 284], [279, 1709, 202, 285], [507, 1709, 192, 284], [725, 1709, 192, 284], [943, 1708, 194, 285]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Plasticware", "headerX": 85, "headerY": 2040, "headerW": 520, "headerH": 65, "boxes": [[43, 2139, 217, 289], [284, 2139, 195, 286], [507, 2137, 193, 290], [725, 2137, 192, 290], [943, 2136, 195, 291]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Electric Fan", "headerX": 1425, "headerY": 88, "headerW": 710, "headerH": 95, "boxes": [[1220, 247, 324, 543], [1591, 247, 328, 541], [1965, 246, 325, 542], [1223, 842, 488, 492], [1758, 842, 532, 492]], "photoHeights": [365, 365, 365, 335, 335]}, {"name": "Cookware, Kitchenware & More", "headerX": 1280, "headerY": 1390, "headerW": 965, "headerH": 130, "boxes": [[1217, 1575, 358, 387], [1605, 1575, 313, 387], [1950, 1575, 342, 387], [1220, 2012, 508, 383], [1769, 2011, 520, 384]], "photoHeights": [230, 230, 230, 240, 240]}].map((group,index)=>({...group,items:felconV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const felconV2FrontClearBoxes=[[32, 659, 234, 409], [275, 659, 212, 409], [494, 658, 210, 410], [712, 658, 208, 409], [928, 657, 217, 411], [32, 1204, 233, 362], [272, 1203, 215, 362], [494, 1202, 212, 363], [714, 1202, 211, 362], [931, 1202, 213, 362], [32, 1700, 235, 304], [269, 1699, 222, 305], [497, 1699, 212, 304], [715, 1699, 212, 304], [933, 1698, 214, 305], [33, 2129, 237, 309], [274, 2129, 215, 306], [497, 2127, 213, 310], [715, 2127, 212, 310], [933, 2126, 215, 311], [1210, 237, 344, 563], [1581, 237, 348, 561], [1955, 236, 345, 562], [1213, 832, 508, 512], [1748, 832, 552, 512], [1207, 1565, 378, 407], [1595, 1565, 333, 407], [1940, 1565, 362, 407], [1210, 2002, 528, 403], [1759, 2001, 540, 404]];
let felconV2FrontArtwork=null;
function felconV2FrontState(){
 if(!state.felconV2Front)state.felconV2Front={slots:felconV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.felconV2Front.groupNames))state.felconV2Front.groupNames=felconV2FrontGroups.map(g=>g.name);
 return state.felconV2Front;
}

function seedFelconV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of felconV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 felconV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[FELCON_V2_FRONT_ID] ||= 'Template #2 - FELCON BATO - FRONT';
 if(!state.templateSettings[FELCON_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[FELCON_V2_FRONT_ID]={poster:{...defaults.poster,store:'FELCON BATO',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function felconV2FrontCard(index){
 const slots=felconV2FrontState().slots,slot=slots[index],group=felconV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function felconV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!felconV2FrontArtwork)felconV2FrontArtwork=await loadCanvasImage(FELCON_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(felconV2FrontArtwork,0,0,3508,2480);
 const slots=felconV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 felconV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=felconV2FrontCard(index),large=groupIndex>=4;
   const seed=felconV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,felconV2FrontCard,felconV2FrontGroups,felconV2FrontClearBoxes[index],felconV2FrontArtwork,FELCON_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===felconV2FrontSeeds[index]?.name){
     const seed=felconV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(felconV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
    }
    if(im){
     const scale=Math.min((b.w-16)/im.width,photoH/im.height);
     ctx.save();roundRect(ctx,b.x+8,b.y+7,b.w-16,photoH,10);ctx.clip();
     ctx.drawImage(im,b.x+(b.w-im.width*scale)/2,b.y+7+(photoH-im.height*scale)/2,im.width*scale,im.height*scale);ctx.restore();
    }
    ctx.textAlign='center';ctx.fillStyle='#080808';ctx.font=`800 ${size}px Outfit, Arial, sans-serif`;
    lines.forEach((line,i)=>ctx.fillText(line,b.x+b.w/2,nameBaseline+i*lineHeight,b.w-20));
    if(product){ctx.fillStyle='#ffedc5';roundRect(ctx,b.x+12,priceBaseline-priceSize+2,b.w-24,priceSize+10,24);ctx.fill();ctx.font=`800 ${priceSize}px Outfit, Arial, sans-serif`;ctx.fillStyle='#003b23';ctx.fillText(Number(product.price)>0?money(salePrice(product,slot)):'\u20b1 ____',b.x+b.w/2,priceBaseline,b.w-20)}
   }
   ctx.restore();
  }
 });
 restoreVersion2CardBorders(ctx,FELCON_V2_FRONT_ID);
 felconV2FrontGroups.forEach((group,index)=>drawFelconV2FrontHeader(ctx,group,index));
 return canvas;
}

function felconV2FrontLabel(index){return felconV2FrontState().groupNames[index]?.trim()||felconV2FrontGroups[index].name}
function drawFelconV2FrontHeader(ctx,group,index){
 const label=felconV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,FELCON_V2_FRONT_ID,index,felconV2FrontArtwork,label);
}
function syncFelconV2FrontControls(){
 let panel=$('felconV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='felconV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  felconV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='felconV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{felconV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{felconV2FrontState().groupNames=felconV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==FELCON_V2_FRONT_ID;
 if(!panel.hidden)felconV2FrontGroups.forEach((group,index)=>{const input=$('felconV2FrontLabel-'+index);if(document.activeElement!==input)input.value=felconV2FrontState().groupNames[index]??group.name});
}
