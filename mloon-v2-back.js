// Editable product cards over the supplied Molly Loon artwork.
const MLOON_V2_BACK_ID='molly-loon-v2-back';
const MLOON_V2_BACK_ART=__MLOON_V2_BACK_ART__;
const mloonV2BackSeeds=__MLOON_V2_BACK_SEEDS__;
const mloonV2BackGroups=[{"name": "Storage Units", "headerX": 65, "headerY": 550, "headerW": 680, "headerH": 65, "boxes": [[55, 645, 195, 285], [285, 645, 195, 285], [510, 645, 195, 285], [735, 645, 195, 285], [945, 645, 195, 285]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Houseware", "headerX": 65, "headerY": 980, "headerW": 680, "headerH": 65, "boxes": [[55, 1065, 195, 255], [285, 1065, 195, 255], [510, 1065, 195, 255], [735, 1065, 195, 255], [945, 1065, 195, 255]], "photoHeights": [135, 135, 135, 135, 135]}, {"name": "Kitchenware & Tableware", "headerX": 65, "headerY": 1365, "headerW": 970, "headerH": 65, "boxes": [[55, 1455, 195, 225], [285, 1455, 195, 225], [510, 1455, 195, 225], [735, 1455, 195, 225], [945, 1455, 195, 225]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fan", "headerX": 65, "headerY": 1720, "headerW": 680, "headerH": 65, "boxes": [[55, 1800, 195, 225], [285, 1800, 195, 225], [510, 1800, 195, 225], [735, 1800, 195, 225], [945, 1800, 195, 225]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Plasticware", "headerX": 65, "headerY": 2070, "headerW": 680, "headerH": 65, "boxes": [[55, 2145, 195, 205], [285, 2145, 195, 205], [510, 2145, 195, 205], [735, 2145, 195, 205], [945, 2145, 195, 205]], "photoHeights": [105, 105, 105, 105, 105]}, {"name": "Storage Units", "headerX": 1235, "headerY": 550, "headerW": 680, "headerH": 65, "boxes": [[1225, 645, 195, 285], [1455, 645, 195, 285], [1680, 645, 195, 285], [1905, 645, 195, 285], [2115, 645, 195, 285]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Houseware", "headerX": 1235, "headerY": 980, "headerW": 680, "headerH": 65, "boxes": [[1225, 1065, 195, 255], [1455, 1065, 195, 255], [1680, 1065, 195, 255], [1905, 1065, 195, 255], [2115, 1065, 195, 255]], "photoHeights": [135, 135, 135, 135, 135]}, {"name": "Kitchenware & Tableware", "headerX": 1235, "headerY": 1365, "headerW": 970, "headerH": 65, "boxes": [[1225, 1455, 195, 225], [1455, 1455, 195, 225], [1680, 1455, 195, 225], [1905, 1455, 195, 225], [2115, 1455, 195, 225]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fan", "headerX": 1235, "headerY": 1720, "headerW": 680, "headerH": 65, "boxes": [[1225, 1800, 195, 225], [1455, 1800, 195, 225], [1680, 1800, 195, 225], [1905, 1800, 195, 225], [2115, 1800, 195, 225]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Plasticware", "headerX": 1235, "headerY": 2070, "headerW": 680, "headerH": 65, "boxes": [[1225, 2145, 195, 205], [1455, 2145, 195, 205], [1680, 2145, 195, 205], [1905, 2145, 195, 205], [2115, 2145, 195, 205]], "photoHeights": [105, 105, 105, 105, 105]}].map((group,index)=>({...group,items:mloonV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let mloonV2BackArtwork=null;
function mloonV2BackState(){
 if(!state.mloonV2Back)state.mloonV2Back={slots:mloonV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.mloonV2Back.groupNames))state.mloonV2Back.groupNames=mloonV2BackGroups.map(g=>g.name);
 return state.mloonV2Back;
}

function seedMloonV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of mloonV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 mloonV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[MLOON_V2_BACK_ID] ||= 'Template #2 - MOLLY LOON - BACK';
 if(!state.templateSettings[MLOON_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[MLOON_V2_BACK_ID]={poster:{...defaults.poster,store:'MOLLY LOON',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function mloonV2BackCard(index){
 const slots=mloonV2BackState().slots,slot=slots[index],group=mloonV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function mloonV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!mloonV2BackArtwork)mloonV2BackArtwork=await loadCanvasImage(MLOON_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(mloonV2BackArtwork,0,0,3508,2480);
 const slots=mloonV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 mloonV2BackGroups.forEach((group,groupIndex)=>{
  drawMloonV2BackHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=mloonV2BackCard(index),large=false;
   const seed=mloonV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,mloonV2BackCard,mloonV2BackGroups,null,mloonV2BackArtwork,MLOON_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===mloonV2BackSeeds[index]?.name){
     const seed=mloonV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(mloonV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,MLOON_V2_BACK_ID);
 return canvas;
}

function mloonV2BackLabel(index){return mloonV2BackState().groupNames[index]?.trim()||mloonV2BackGroups[index].name}
function drawMloonV2BackHeader(ctx,group,index){
 if(mloonV2BackLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#c50048';roundRect(ctx,group.headerX,group.headerY,group.headerW,70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(mloonV2BackLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(35),group.headerW-30);ctx.restore();
}
function syncMloonV2BackControls(){
 let panel=$('mloonV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='mloonV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  mloonV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='mloonV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{mloonV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{mloonV2BackState().groupNames=mloonV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==MLOON_V2_BACK_ID;
 if(!panel.hidden)mloonV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('mloonV2BackLabel-'+index);if(document.activeElement!==input)input.value=mloonV2BackState().groupNames[index]??group.name});
}
