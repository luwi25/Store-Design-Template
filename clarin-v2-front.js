// Editable product cards over the supplied One Plus Clarin artwork.
const CLARIN_V2_FRONT_ID='oneplus-clarin-v2-front';
const CLARIN_V2_FRONT_ART=__CLARIN_V2_FRONT_ART__;
const clarinV2FrontSeeds=__CLARIN_V2_FRONT_SEEDS__;
const clarinV2FrontGroups=[{"name": "Storage Units", "headerX": 45, "headerY": 690, "headerW": 585, "headerH": 65, "boxes": [[45, 785, 200, 355], [280, 785, 200, 355], [505, 785, 200, 355], [730, 785, 200, 355], [950, 785, 200, 355]], "photoHeights": [190, 190, 190, 190, 190]}, {"name": "Houseware", "headerX": 45, "headerY": 1205, "headerW": 585, "headerH": 65, "boxes": [[45, 1285, 200, 320], [280, 1285, 200, 320], [505, 1285, 200, 320], [730, 1285, 200, 320], [950, 1285, 200, 320]], "photoHeights": [180, 180, 180, 180, 180]}, {"name": "Kitchenware & Tableware", "headerX": 45, "headerY": 1665, "headerW": 1000, "headerH": 65, "boxes": [[45, 1750, 200, 275], [280, 1750, 200, 275], [505, 1750, 200, 275], [730, 1750, 200, 275], [950, 1750, 200, 275]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Plasticware", "headerX": 45, "headerY": 2075, "headerW": 585, "headerH": 65, "boxes": [[45, 2150, 200, 265], [280, 2150, 200, 265], [505, 2150, 200, 265], [730, 2150, 200, 265], [950, 2150, 200, 265]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Electric Fan", "headerX": 1300, "headerY": 120, "headerW": 900, "headerH": 100, "boxes": [[1230, 295, 315, 510], [1600, 295, 315, 510], [1965, 295, 310, 510], [1260, 855, 460, 475], [1770, 855, 490, 475]], "photoHeights": [325, 325, 325, 310, 310]}, {"name": "Cookware, Kitchenware & More", "headerX": 1260, "headerY": 1410, "headerW": 1010, "headerH": 120, "boxes": [[1235, 1590, 330, 395], [1610, 1590, 310, 395], [1960, 1590, 315, 395], [1265, 2030, 455, 350], [1770, 2030, 480, 350]], "photoHeights": [225, 225, 225, 210, 210]}].map((group,index)=>({...group,items:clarinV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let clarinV2FrontArtwork=null;
function clarinV2FrontState(){
 if(!state.clarinV2Front)state.clarinV2Front={slots:clarinV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.clarinV2Front.groupNames))state.clarinV2Front.groupNames=clarinV2FrontGroups.map(g=>g.name);
 return state.clarinV2Front;
}

function seedClarinV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of clarinV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 clarinV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[CLARIN_V2_FRONT_ID] ||= 'Template #2 - ONE PLUS CLARIN - FRONT';
 if(!state.templateSettings[CLARIN_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[CLARIN_V2_FRONT_ID]={poster:{...defaults.poster,store:'ONE PLUS CLARIN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function clarinV2FrontCard(index){
 const slots=clarinV2FrontState().slots,slot=slots[index],group=clarinV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function clarinV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!clarinV2FrontArtwork)clarinV2FrontArtwork=await loadCanvasImage(CLARIN_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(clarinV2FrontArtwork,0,0,3508,2480);
 const slots=clarinV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 clarinV2FrontGroups.forEach((group,groupIndex)=>{
  drawClarinV2FrontHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=clarinV2FrontCard(index),large=groupIndex>=4;
   const seed=clarinV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,clarinV2FrontCard,clarinV2FrontGroups,null,clarinV2FrontArtwork,CLARIN_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===clarinV2FrontSeeds[index]?.name){
     const seed=clarinV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(clarinV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,CLARIN_V2_FRONT_ID);
 return canvas;
}

function clarinV2FrontLabel(index){return clarinV2FrontState().groupNames[index]?.trim()||clarinV2FrontGroups[index].name}
function drawClarinV2FrontHeader(ctx,group,index){
 if(clarinV2FrontLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#bd161e';roundRect(ctx,group.headerX,group.headerY,group.headerW,group.headerH||70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(clarinV2FrontLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(group.headerH||70)/2,group.headerW-30);ctx.restore();
}
function syncClarinV2FrontControls(){
 let panel=$('clarinV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='clarinV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  clarinV2FrontGroups.slice(0,6).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='clarinV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{clarinV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{clarinV2FrontState().groupNames=clarinV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==CLARIN_V2_FRONT_ID;
 if(!panel.hidden)clarinV2FrontGroups.slice(0,6).forEach((group,index)=>{const input=$('clarinV2FrontLabel-'+index);if(document.activeElement!==input)input.value=clarinV2FrontState().groupNames[index]??group.name});
}
