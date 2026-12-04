// Editable product cards over the supplied Kingco Guihulngan artwork.
const KINGCO_V2_FRONT_ID='kingco-guihulngan-v2-front';
const KINGCO_V2_FRONT_ART=__KINGCO_V2_FRONT_ART__;
const kingcoV2FrontSeeds=__KINGCO_V2_FRONT_SEEDS__;
const kingcoV2FrontGroups=[{"name": "Storage Units", "headerX": 145, "headerY": 665, "headerW": 560, "headerH": 65, "boxes": [[59, 767, 203, 283], [293, 767, 187, 283], [513, 767, 189, 283], [733, 767, 182, 283], [947, 767, 182, 283]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Houseware", "headerX": 145, "headerY": 1110, "headerW": 560, "headerH": 65, "boxes": [[59, 1207, 203, 270], [293, 1207, 187, 270], [513, 1207, 189, 270], [733, 1207, 182, 270], [947, 1207, 182, 270]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Kitchenware & Tableware", "headerX": 145, "headerY": 1540, "headerW": 850, "headerH": 65, "boxes": [[59, 1642, 203, 233], [293, 1642, 187, 233], [513, 1642, 189, 233], [733, 1642, 182, 233], [947, 1642, 182, 233]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Plasticware", "headerX": 145, "headerY": 1934, "headerW": 560, "headerH": 65, "boxes": [[59, 2030, 203, 241], [293, 2030, 187, 241], [513, 2030, 189, 241], [733, 2030, 182, 241], [947, 2030, 182, 241]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fan", "headerX": 1410, "headerY": 210, "headerW": 760, "headerH": 95, "boxes": [[1226, 377, 326, 489], [1599, 377, 320, 489], [1966, 377, 327, 489], [1299, 920, 437, 403], [1785, 920, 440, 403]], "photoHeights": [305, 305, 305, 260, 260]}, {"name": "Cookware, Kitchenware & More", "headerX": 1320, "headerY": 1400, "headerW": 940, "headerH": 130, "boxes": [[1223, 1588, 338, 336], [1602, 1588, 319, 336], [1966, 1588, 329, 336], [1312, 1973, 420, 356], [1782, 1973, 431, 356]], "photoHeights": [200, 200, 200, 210, 210]}].map((group,index)=>({...group,items:kingcoV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const kingcoV2FrontClearBoxes=[[49, 757, 223, 303], [283, 757, 207, 303], [503, 757, 209, 303], [723, 757, 202, 303], [937, 757, 202, 303], [49, 1197, 223, 290], [283, 1197, 207, 290], [503, 1197, 209, 290], [723, 1197, 202, 290], [937, 1197, 202, 290], [49, 1632, 223, 253], [283, 1632, 207, 253], [503, 1632, 209, 253], [723, 1632, 202, 253], [937, 1632, 202, 253], [49, 2020, 223, 261], [283, 2020, 207, 261], [503, 2020, 209, 261], [723, 2020, 202, 261], [937, 2020, 202, 261], [1216, 367, 346, 509], [1589, 367, 340, 509], [1956, 367, 347, 509], [1289, 910, 457, 423], [1775, 910, 460, 423], [1213, 1578, 358, 356], [1592, 1578, 339, 356], [1956, 1578, 349, 356], [1302, 1963, 440, 376], [1772, 1963, 451, 376]];
let kingcoV2FrontArtwork=null;
function kingcoV2FrontState(){
 if(!state.kingcoV2Front)state.kingcoV2Front={slots:kingcoV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.kingcoV2Front.groupNames))state.kingcoV2Front.groupNames=kingcoV2FrontGroups.map(g=>g.name);
 return state.kingcoV2Front;
}

function seedKingcoV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of kingcoV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 kingcoV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[KINGCO_V2_FRONT_ID] ||= 'Template #2 - KINGCO GUIHULNGAN - FRONT';
 if(!state.templateSettings[KINGCO_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[KINGCO_V2_FRONT_ID]={poster:{...defaults.poster,store:'KINGCO GUIHULNGAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function kingcoV2FrontCard(index){
 const slots=kingcoV2FrontState().slots,slot=slots[index],group=kingcoV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function kingcoV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!kingcoV2FrontArtwork)kingcoV2FrontArtwork=await loadCanvasImage(KINGCO_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(kingcoV2FrontArtwork,0,0,3508,2480);
 const slots=kingcoV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 kingcoV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=kingcoV2FrontCard(index),large=groupIndex>=4;
   const seed=kingcoV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,kingcoV2FrontCard,kingcoV2FrontGroups,kingcoV2FrontClearBoxes[index],kingcoV2FrontArtwork,KINGCO_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===kingcoV2FrontSeeds[index]?.name){
     const seed=kingcoV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(kingcoV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
    }
    if(im){
     const scale=Math.min((b.w-16)/im.width,photoH/im.height);
     ctx.save();roundRect(ctx,b.x+8,b.y+7,b.w-16,photoH,10);ctx.clip();
     ctx.drawImage(im,b.x+(b.w-im.width*scale)/2,b.y+7+(photoH-im.height*scale)/2,im.width*scale,im.height*scale);ctx.restore();
    }
    ctx.textAlign='center';ctx.fillStyle='#080808';ctx.font=`800 ${size}px Outfit, Arial, sans-serif`;
    lines.forEach((line,i)=>ctx.fillText(line,b.x+b.w/2,nameBaseline+i*lineHeight,b.w-20));
    if(product){if(large){ctx.fillStyle='#d00000';roundRect(ctx,b.x+12,priceBaseline-priceSize+2,b.w-24,priceSize+10,24);ctx.fill();}ctx.font=`800 ${priceSize}px Outfit, Arial, sans-serif`;ctx.fillStyle=large?'#fff':'#d00000';ctx.fillText(Number(product.price)>0?money(salePrice(product,slot)):'\u20b10.00',b.x+b.w/2,priceBaseline,b.w-20)}
   }
   ctx.restore();
  }
 });
 restoreVersion2CardBorders(ctx,KINGCO_V2_FRONT_ID);
 kingcoV2FrontGroups.forEach((group,index)=>drawKingcoV2FrontHeader(ctx,group,index));
 return canvas;
}

function kingcoV2FrontLabel(index){return kingcoV2FrontState().groupNames[index]?.trim()||kingcoV2FrontGroups[index].name}
function drawKingcoV2FrontHeader(ctx,group,index){
 const label=kingcoV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,KINGCO_V2_FRONT_ID,index,kingcoV2FrontArtwork,label);
}
function syncKingcoV2FrontControls(){
 let panel=$('kingcoV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='kingcoV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  kingcoV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='kingcoV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{kingcoV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{kingcoV2FrontState().groupNames=kingcoV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==KINGCO_V2_FRONT_ID;
 if(!panel.hidden)kingcoV2FrontGroups.forEach((group,index)=>{const input=$('kingcoV2FrontLabel-'+index);if(document.activeElement!==input)input.value=kingcoV2FrontState().groupNames[index]??group.name});
}
