// Editable product cards over the supplied Molly Ubay artwork.
const MUBAY_V2_FRONT_ID='molly-ubay-v2-front';
const MUBAY_V2_FRONT_ART=__MUBAY_V2_FRONT_ART__;
const mubayV2FrontSeeds=__MUBAY_V2_FRONT_SEEDS__;
const mubayV2FrontGroups=[{"name": "Storage Units", "headerX": 45, "headerY": 635, "headerW": 650, "headerH": 65, "boxes": [[50, 730, 195, 315], [280, 730, 195, 315], [505, 730, 195, 315], [725, 730, 195, 315], [940, 730, 195, 315]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Houseware", "headerX": 45, "headerY": 1110, "headerW": 650, "headerH": 65, "boxes": [[50, 1200, 195, 285], [280, 1200, 195, 285], [505, 1200, 195, 285], [725, 1200, 195, 285], [940, 1200, 195, 285]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 45, "headerY": 1550, "headerW": 955, "headerH": 65, "boxes": [[50, 1645, 195, 255], [280, 1645, 195, 255], [505, 1645, 195, 255], [725, 1645, 195, 255], [940, 1645, 195, 255]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Plasticware", "headerX": 45, "headerY": 1960, "headerW": 650, "headerH": 65, "boxes": [[50, 2050, 195, 235], [280, 2050, 195, 235], [505, 2050, 195, 235], [725, 2050, 195, 235], [940, 2050, 195, 235]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fan", "headerX": 1220, "headerY": 575, "headerW": 590, "headerH": 55, "boxes": [[1225, 660, 325, 330], [1595, 660, 325, 330], [1960, 660, 325, 330], [1260, 1030, 470, 285], [1785, 1030, 470, 285]], "photoHeights": [205, 205, 205, 170, 170]}, {"name": "Cookware", "headerX": 1220, "headerY": 1365, "headerW": 580, "headerH": 55, "boxes": [[1220, 1445, 255, 220], [1510, 1445, 240, 220], [1780, 1445, 240, 220], [2055, 1445, 235, 220]], "photoHeights": [110, 110, 110, 110]}, {"name": "Kitchenware & More", "headerX": 1220, "headerY": 1715, "headerW": 790, "headerH": 55, "boxes": [[1220, 1795, 255, 230], [1510, 1795, 240, 230], [1780, 1795, 240, 230], [2055, 1795, 235, 230]], "photoHeights": [115, 115, 115, 115]}, {"name": "Everyday Essentials", "headerX": 1220, "headerY": 2080, "headerW": 790, "headerH": 55, "boxes": [[1220, 2160, 255, 225], [1510, 2160, 240, 225], [1780, 2160, 240, 225], [2055, 2160, 235, 225]], "photoHeights": [110, 110, 110, 110]}].map((group,index)=>({...group,items:mubayV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let mubayV2FrontArtwork=null;
function mubayV2FrontState(){
 if(!state.mubayV2Front)state.mubayV2Front={slots:mubayV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.mubayV2Front.groupNames))state.mubayV2Front.groupNames=mubayV2FrontGroups.map(g=>g.name);
 return state.mubayV2Front;
}

function seedMubayV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of mubayV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 mubayV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[MUBAY_V2_FRONT_ID] ||= 'Template #2 - MOLLY UBAY - FRONT';
 if(!state.templateSettings[MUBAY_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[MUBAY_V2_FRONT_ID]={poster:{...defaults.poster,store:'MOLLY UBAY',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function mubayV2FrontCard(index){
 const slots=mubayV2FrontState().slots,slot=slots[index],group=mubayV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function mubayV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!mubayV2FrontArtwork)mubayV2FrontArtwork=await loadCanvasImage(MUBAY_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(mubayV2FrontArtwork,0,0,3508,2480);
 const slots=mubayV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 mubayV2FrontGroups.forEach((group,groupIndex)=>{
  drawMubayV2FrontHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=mubayV2FrontCard(index),large=groupIndex===4;
   const seed=mubayV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,mubayV2FrontCard,mubayV2FrontGroups,null,mubayV2FrontArtwork,MUBAY_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===mubayV2FrontSeeds[index]?.name){
     const seed=mubayV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(mubayV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,MUBAY_V2_FRONT_ID);
 return canvas;
}

function mubayV2FrontLabel(index){return mubayV2FrontState().groupNames[index]?.trim()||mubayV2FrontGroups[index].name}
function drawMubayV2FrontHeader(ctx,group,index){
 if(mubayV2FrontLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#bd161e';roundRect(ctx,group.headerX,group.headerY,group.headerW,group.headerH||70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(mubayV2FrontLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(group.headerH||70)/2,group.headerW-30);ctx.restore();
}
function syncMubayV2FrontControls(){
 let panel=$('mubayV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='mubayV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  mubayV2FrontGroups.slice(0,8).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='mubayV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{mubayV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{mubayV2FrontState().groupNames=mubayV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==MUBAY_V2_FRONT_ID;
 if(!panel.hidden)mubayV2FrontGroups.slice(0,8).forEach((group,index)=>{const input=$('mubayV2FrontLabel-'+index);if(document.activeElement!==input)input.value=mubayV2FrontState().groupNames[index]??group.name});
}
