// Editable product cards over the supplied Dyson Basay artwork.
const DYSON_V2_FRONT_ID='dyson-basay-v2-front';
const DYSON_V2_FRONT_ART=__DYSON_V2_FRONT_ART__;
const dysonV2FrontSeeds=__DYSON_V2_FRONT_SEEDS__;
const dysonV2FrontGroups=[{"name": "Storage Units", "headerX": 110, "headerY": 627, "headerW": 580, "headerH": 65, "boxes": [[40, 738, 212, 322], [282, 738, 193, 322], [505, 738, 190, 322], [726, 738, 188, 322], [945, 738, 189, 322]], "photoHeights": [180, 180, 180, 180, 180]}, {"name": "Houseware", "headerX": 110, "headerY": 1115, "headerW": 580, "headerH": 65, "boxes": [[40, 1215, 212, 305], [282, 1215, 193, 305], [505, 1215, 190, 305], [726, 1215, 188, 305], [945, 1215, 189, 305]], "photoHeights": [170, 170, 170, 170, 170]}, {"name": "Kitchenware & Tableware", "headerX": 110, "headerY": 1565, "headerW": 900, "headerH": 65, "boxes": [[40, 1666, 212, 254], [282, 1666, 193, 254], [505, 1666, 190, 254], [726, 1666, 188, 254], [945, 1666, 189, 254]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Plasticware", "headerX": 110, "headerY": 1970, "headerW": 580, "headerH": 65, "boxes": [[40, 2065, 212, 245], [282, 2065, 193, 245], [505, 2065, 190, 245], [726, 2065, 188, 245], [945, 2065, 189, 245]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Electric Fan", "headerX": 1390, "headerY": 195, "headerW": 800, "headerH": 95, "boxes": [[1215, 357, 333, 553], [1590, 357, 330, 553], [1962, 357, 328, 553], [1270, 953, 452, 502], [1770, 953, 470, 502]], "photoHeights": [350, 350, 350, 340, 340]}, {"name": "Cookware, Kitchenware & More", "headerX": 1300, "headerY": 1518, "headerW": 950, "headerH": 125, "boxes": [[1215, 1677, 337, 339], [1592, 1677, 326, 339], [1955, 1677, 335, 339], [1315, 2055, 408, 357], [1766, 2055, 414, 357]], "photoHeights": [200, 200, 200, 210, 210]}].map((group,index)=>({...group,items:dysonV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const dysonV2FrontClearBoxes=[[30, 728, 232, 342], [272, 728, 213, 342], [495, 728, 210, 342], [716, 728, 208, 342], [935, 728, 209, 342], [30, 1205, 232, 325], [272, 1205, 213, 325], [495, 1205, 210, 325], [716, 1205, 208, 325], [935, 1205, 209, 325], [30, 1656, 232, 274], [272, 1656, 213, 274], [495, 1656, 210, 274], [716, 1656, 208, 274], [935, 1656, 209, 274], [30, 2055, 232, 265], [272, 2055, 213, 265], [495, 2055, 210, 265], [716, 2055, 208, 265], [935, 2055, 209, 265], [1205, 347, 353, 573], [1580, 347, 350, 573], [1952, 347, 348, 573], [1260, 943, 472, 522], [1760, 943, 490, 522], [1205, 1667, 357, 359], [1582, 1667, 346, 359], [1945, 1667, 355, 359], [1305, 2045, 428, 377], [1756, 2045, 434, 377]];
let dysonV2FrontArtwork=null;
function dysonV2FrontState(){
 if(!state.dysonV2Front)state.dysonV2Front={slots:dysonV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.dysonV2Front.groupNames))state.dysonV2Front.groupNames=dysonV2FrontGroups.map(g=>g.name);
 return state.dysonV2Front;
}

function seedDysonV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of dysonV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 dysonV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[DYSON_V2_FRONT_ID] ||= 'Template #2 - DYSON BASAY - FRONT';
 if(!state.templateSettings[DYSON_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[DYSON_V2_FRONT_ID]={poster:{...defaults.poster,store:'DYSON BASAY',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function dysonV2FrontCard(index){
 const slots=dysonV2FrontState().slots,slot=slots[index],group=dysonV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function dysonV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!dysonV2FrontArtwork)dysonV2FrontArtwork=await loadCanvasImage(DYSON_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(dysonV2FrontArtwork,0,0,3508,2480);
 const slots=dysonV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 dysonV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=dysonV2FrontCard(index),large=groupIndex>=4;
   const seed=dysonV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,dysonV2FrontCard,dysonV2FrontGroups,dysonV2FrontClearBoxes[index],dysonV2FrontArtwork,DYSON_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===dysonV2FrontSeeds[index]?.name){
     const seed=dysonV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(dysonV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,DYSON_V2_FRONT_ID);
 dysonV2FrontGroups.forEach((group,index)=>drawDysonV2FrontHeader(ctx,group,index));
 return canvas;
}

function dysonV2FrontLabel(index){return dysonV2FrontState().groupNames[index]?.trim()||dysonV2FrontGroups[index].name}
function drawDysonV2FrontHeader(ctx,group,index){
 const label=dysonV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,DYSON_V2_FRONT_ID,index,dysonV2FrontArtwork,label);
}
function syncDysonV2FrontControls(){
 let panel=$('dysonV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='dysonV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  dysonV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='dysonV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{dysonV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{dysonV2FrontState().groupNames=dysonV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==DYSON_V2_FRONT_ID;
 if(!panel.hidden)dysonV2FrontGroups.forEach((group,index)=>{const input=$('dysonV2FrontLabel-'+index);if(document.activeElement!==input)input.value=dysonV2FrontState().groupNames[index]??group.name});
}
