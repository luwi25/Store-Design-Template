// Editable product cards over the supplied Penny Hinigaran artwork.
const PENNY_V2_FRONT_ID='penny-hinigaran-v2-front';
const PENNY_V2_FRONT_ART=__PENNY_V2_FRONT_ART__;
const pennyV2FrontSeeds=__PENNY_V2_FRONT_SEEDS__;
const pennyV2FrontGroups=[{"name": "Storage Units", "headerX": 210, "headerY": 780, "headerW": 400, "headerH": 55, "boxes": [[44, 854, 207, 246], [282, 854, 188, 246], [501, 854, 201, 246], [734, 854, 174, 246], [944, 854, 188, 246]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Houseware", "headerX": 210, "headerY": 1140, "headerW": 400, "headerH": 55, "boxes": [[44, 1212, 207, 228], [282, 1212, 188, 228], [501, 1212, 201, 228], [734, 1212, 174, 228], [944, 1212, 188, 228]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Kitchenware & Tableware", "headerX": 150, "headerY": 1480, "headerW": 810, "headerH": 55, "boxes": [[44, 1550, 207, 208], [282, 1550, 188, 208], [501, 1550, 201, 208], [734, 1550, 174, 208], [944, 1550, 188, 208]], "photoHeights": [95, 95, 95, 95, 95]}, {"name": "Plasticware", "headerX": 210, "headerY": 1800, "headerW": 400, "headerH": 55, "boxes": [[44, 1868, 207, 200], [282, 1868, 188, 200], [501, 1868, 201, 200], [734, 1868, 174, 200], [944, 1868, 188, 200]], "photoHeights": [95, 95, 95, 95, 95]}, {"name": "Electric Fans", "headerX": 210, "headerY": 2112, "headerW": 400, "headerH": 55, "boxes": [[44, 2158, 207, 232], [282, 2158, 188, 232], [501, 2158, 201, 232], [734, 2158, 174, 232], [944, 2158, 188, 232]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Electric Fan", "headerX": 1390, "headerY": 95, "headerW": 780, "headerH": 160, "boxes": [[1213, 321, 329, 378], [1583, 321, 338, 378], [1960, 321, 330, 378], [1214, 743, 514, 402], [1767, 743, 524, 402]], "photoHeights": [245, 245, 245, 255, 255]}, {"name": "Kitchenware, Cookware & Plasticware Essentials!", "headerX": 1240, "headerY": 1220, "headerW": 1050, "headerH": 240, "boxes": [[1217, 1530, 333, 332], [1590, 1530, 335, 332], [1963, 1530, 329, 332], [1217, 1904, 333, 350], [1590, 1904, 335, 350], [1963, 1904, 329, 350]], "photoHeights": [180, 180, 180, 180, 180, 180]}].map((group,index)=>({...group,items:pennyV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const pennyV2FrontClearBoxes=[[34, 844, 227, 266], [272, 844, 208, 266], [491, 844, 221, 266], [724, 844, 194, 266], [934, 844, 208, 266], [34, 1202, 227, 248], [272, 1202, 208, 248], [491, 1202, 221, 248], [724, 1202, 194, 248], [934, 1202, 208, 248], [34, 1540, 227, 228], [272, 1540, 208, 228], [491, 1540, 221, 228], [724, 1540, 194, 228], [934, 1540, 208, 228], [34, 1858, 227, 220], [272, 1858, 208, 220], [491, 1858, 221, 220], [724, 1858, 194, 220], [934, 1858, 208, 220], [34, 2148, 227, 252], [272, 2148, 208, 252], [491, 2148, 221, 252], [724, 2148, 194, 252], [934, 2148, 208, 252], [1203, 311, 349, 398], [1573, 311, 358, 398], [1950, 311, 350, 398], [1204, 733, 534, 422], [1757, 733, 544, 422], [1207, 1520, 353, 352], [1580, 1520, 355, 352], [1953, 1520, 349, 352], [1207, 1894, 353, 370], [1580, 1894, 355, 370], [1953, 1894, 349, 370]];
let pennyV2FrontArtwork=null;
function pennyV2FrontState(){
 if(!state.pennyV2Front)state.pennyV2Front={slots:pennyV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.pennyV2Front.groupNames))state.pennyV2Front.groupNames=pennyV2FrontGroups.map(g=>g.name);
 return state.pennyV2Front;
}

function seedPennyV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of pennyV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 pennyV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[PENNY_V2_FRONT_ID] ||= 'Template #2 - PENNY HINIGARAN - FRONT';
 if(!state.templateSettings[PENNY_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[PENNY_V2_FRONT_ID]={poster:{...defaults.poster,store:'PENNY HINIGARAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function pennyV2FrontCard(index){
 const slots=pennyV2FrontState().slots,slot=slots[index],group=pennyV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function pennyV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!pennyV2FrontArtwork)pennyV2FrontArtwork=await loadCanvasImage(PENNY_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(pennyV2FrontArtwork,0,0,3508,2480);
 const slots=pennyV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 pennyV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=pennyV2FrontCard(index),large=groupIndex>=5;
   const seed=pennyV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,pennyV2FrontCard,pennyV2FrontGroups,pennyV2FrontClearBoxes[index],pennyV2FrontArtwork,PENNY_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===pennyV2FrontSeeds[index]?.name){
     const seed=pennyV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(pennyV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,PENNY_V2_FRONT_ID);
 pennyV2FrontGroups.forEach((group,index)=>drawPennyV2FrontHeader(ctx,group,index));
 return canvas;
}

function pennyV2FrontLabel(index){return pennyV2FrontState().groupNames[index]?.trim()||pennyV2FrontGroups[index].name}
function drawPennyV2FrontHeader(ctx,group,index){
 const label=pennyV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,PENNY_V2_FRONT_ID,index,pennyV2FrontArtwork,label);
}
function syncPennyV2FrontControls(){
 let panel=$('pennyV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='pennyV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  pennyV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='pennyV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{pennyV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{pennyV2FrontState().groupNames=pennyV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==PENNY_V2_FRONT_ID;
 if(!panel.hidden)pennyV2FrontGroups.forEach((group,index)=>{const input=$('pennyV2FrontLabel-'+index);if(document.activeElement!==input)input.value=pennyV2FrontState().groupNames[index]??group.name});
}
