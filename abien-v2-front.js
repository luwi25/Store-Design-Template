// Editable product cards over the supplied Amikka Bien Unido artwork.
const ABIEN_V2_FRONT_ID='amikka-bien-unido-v2-front';
const ABIEN_V2_FRONT_ART=__ABIEN_V2_FRONT_ART__;
const abienV2FrontSeeds=__ABIEN_V2_FRONT_SEEDS__;
const abienV2FrontGroups=[{"name": "Storage Units", "headerX": 65, "headerY": 625, "headerW": 1020, "headerH": 60, "boxes": [[45, 708, 207, 285], [287, 709, 185, 284], [508, 708, 178, 284], [722, 708, 179, 283], [936, 708, 182, 284]], "photoHeights": [165, 165, 165, 165, 165]}, {"name": "Houseware", "headerX": 65, "headerY": 1035, "headerW": 1020, "headerH": 60, "boxes": [[45, 1113, 206, 266], [287, 1113, 183, 271], [505, 1112, 181, 267], [722, 1112, 180, 272], [937, 1112, 181, 267]], "photoHeights": [160, 160, 160, 160, 160]}, {"name": "Kitchenware & Tableware", "headerX": 65, "headerY": 1430, "headerW": 1020, "headerH": 60, "boxes": [[45, 1514, 200, 251], [280, 1514, 183, 255], [498, 1514, 196, 255], [729, 1513, 181, 256], [945, 1513, 178, 256]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Electric Fan", "headerX": 65, "headerY": 1810, "headerW": 1020, "headerH": 60, "boxes": [[41, 1889, 214, 222], [286, 1885, 196, 230], [513, 1888, 175, 222], [723, 1888, 165, 222], [922, 1888, 201, 222]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Plasticware", "headerX": 65, "headerY": 2150, "headerW": 1020, "headerH": 60, "boxes": [[43, 2230, 210, 210], [292, 2226, 187, 217], [515, 2225, 173, 216], [724, 2223, 178, 220], [936, 2223, 194, 223]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fan", "headerX": 1400, "headerY": 100, "headerW": 780, "headerH": 95, "boxes": [[1221, 256, 312, 507], [1591, 256, 304, 507], [1954, 256, 309, 500], [1274, 820, 416, 466], [1749, 824, 475, 459]], "photoHeights": [345, 345, 345, 300, 300]}, {"name": "Plasticware, Kitchenware, Cookware & More!", "headerX": 1270, "headerY": 1385, "headerW": 980, "headerH": 145, "boxes": [[1221, 1587, 302, 369], [1572, 1587, 338, 368], [1957, 1588, 315, 368], [1274, 2003, 430, 365], [1757, 2008, 460, 360]], "photoHeights": [225, 225, 225, 240, 240]}].map((group,index)=>({...group,items:abienV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const abienV2FrontClearBoxes=[[33, 700, 230, 300], [276, 700, 206, 300], [495, 700, 206, 300], [711, 700, 206, 300], [929, 700, 203, 300], [33, 1102, 230, 288], [276, 1102, 206, 288], [495, 1102, 206, 288], [711, 1102, 206, 288], [929, 1102, 203, 288], [33, 1505, 230, 273], [276, 1505, 206, 273], [495, 1505, 206, 273], [711, 1505, 206, 273], [929, 1505, 203, 273], [33, 1880, 230, 237], [276, 1880, 206, 237], [495, 1880, 206, 237], [711, 1880, 206, 237], [929, 1880, 203, 237], [33, 2220, 230, 230], [276, 2220, 206, 230], [495, 2220, 206, 230], [711, 2220, 206, 230], [929, 2220, 203, 230], [1210, 245, 335, 525], [1585, 245, 321, 525], [1945, 245, 329, 525], [1265, 815, 435, 475], [1740, 815, 493, 475], [1210, 1578, 330, 384], [1563, 1578, 362, 384], [1950, 1578, 334, 384], [1268, 1998, 444, 377], [1750, 1998, 477, 377]];
let abienV2FrontArtwork=null;
function abienV2FrontState(){
 if(!state.abienV2Front)state.abienV2Front={slots:abienV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.abienV2Front.groupNames))state.abienV2Front.groupNames=abienV2FrontGroups.map(g=>g.name);
 return state.abienV2Front;
}

function seedAbienV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of abienV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 abienV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[ABIEN_V2_FRONT_ID] ||= 'Template #2 - AMIKKA BIEN UNIDO - FRONT';
 if(!state.templateSettings[ABIEN_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[ABIEN_V2_FRONT_ID]={poster:{...defaults.poster,store:'AMIKKA BIEN UNIDO',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function abienV2FrontCard(index){
 const slots=abienV2FrontState().slots,slot=slots[index],group=abienV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function abienV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!abienV2FrontArtwork)abienV2FrontArtwork=await loadCanvasImage(ABIEN_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(abienV2FrontArtwork,0,0,3508,2480);
 const slots=abienV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 abienV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=abienV2FrontCard(index),large=groupIndex>=5;
   const seed=abienV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,abienV2FrontCard,abienV2FrontGroups,abienV2FrontClearBoxes[index],abienV2FrontArtwork,ABIEN_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===abienV2FrontSeeds[index]?.name){
     const seed=abienV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(abienV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,ABIEN_V2_FRONT_ID);
 abienV2FrontGroups.forEach((group,index)=>drawAbienV2FrontHeader(ctx,group,index));
 return canvas;
}

function abienV2FrontLabel(index){return abienV2FrontState().groupNames[index]?.trim()||abienV2FrontGroups[index].name}
function drawAbienV2FrontHeader(ctx,group,index){
 const label=abienV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,ABIEN_V2_FRONT_ID,index,abienV2FrontArtwork,label);
}
function syncAbienV2FrontControls(){
 let panel=$('abienV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='abienV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  abienV2FrontGroups.slice(0,5).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='abienV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{abienV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{abienV2FrontState().groupNames=abienV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==ABIEN_V2_FRONT_ID;
 if(!panel.hidden)abienV2FrontGroups.slice(0,5).forEach((group,index)=>{const input=$('abienV2FrontLabel-'+index);if(document.activeElement!==input)input.value=abienV2FrontState().groupNames[index]??group.name});
}
