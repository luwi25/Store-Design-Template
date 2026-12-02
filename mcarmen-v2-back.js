// Editable product cards over the supplied Molly Carmen artwork.
const MCARMEN_V2_BACK_ID='molly-carmen-v2-back';
const MCARMEN_V2_BACK_ART=__MCARMEN_V2_BACK_ART__;
const mcarmenV2BackSeeds=__MCARMEN_V2_BACK_SEEDS__;
const mcarmenV2BackGroups=[{"name": "Storage Units", "headerX": 60, "headerY": 170, "headerW": 550, "headerH": 65, "boxes": [[60, 275, 195, 375], [285, 275, 195, 375], [510, 275, 195, 375], [735, 275, 195, 375], [950, 275, 195, 375]], "photoHeights": [205, 205, 205, 205, 205]}, {"name": "Houseware", "headerX": 60, "headerY": 700, "headerW": 550, "headerH": 65, "boxes": [[60, 800, 195, 370], [285, 800, 195, 370], [510, 800, 195, 370], [735, 800, 195, 370], [950, 800, 195, 370]], "photoHeights": [205, 205, 205, 205, 205]}, {"name": "Kitchenware & Tableware", "headerX": 60, "headerY": 1220, "headerW": 870, "headerH": 65, "boxes": [[60, 1320, 195, 300], [285, 1320, 195, 300], [510, 1320, 195, 300], [735, 1320, 195, 300], [950, 1320, 195, 300]], "photoHeights": [160, 160, 160, 160, 160]}, {"name": "Electric Fan", "headerX": 60, "headerY": 1670, "headerW": 550, "headerH": 65, "boxes": [[60, 1755, 195, 305], [285, 1755, 195, 305], [510, 1755, 195, 305], [735, 1755, 195, 305], [950, 1755, 195, 305]], "photoHeights": [170, 170, 170, 170, 170]}, {"name": "Plasticware", "headerX": 60, "headerY": 2110, "headerW": 550, "headerH": 65, "boxes": [[60, 2190, 195, 240], [285, 2190, 195, 240], [510, 2190, 195, 240], [735, 2190, 195, 240], [950, 2190, 195, 240]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Storage Units", "headerX": 1230, "headerY": 170, "headerW": 550, "headerH": 65, "boxes": [[1230, 275, 195, 375], [1455, 275, 195, 375], [1680, 275, 195, 375], [1905, 275, 195, 375], [2120, 275, 195, 375]], "photoHeights": [205, 205, 205, 205, 205]}, {"name": "Houseware", "headerX": 1230, "headerY": 700, "headerW": 550, "headerH": 65, "boxes": [[1230, 800, 195, 370], [1455, 800, 195, 370], [1680, 800, 195, 370], [1905, 800, 195, 370], [2120, 800, 195, 370]], "photoHeights": [205, 205, 205, 205, 205]}, {"name": "Kitchenware & Tableware", "headerX": 1230, "headerY": 1220, "headerW": 870, "headerH": 65, "boxes": [[1230, 1320, 195, 300], [1455, 1320, 195, 300], [1680, 1320, 195, 300], [1905, 1320, 195, 300], [2120, 1320, 195, 300]], "photoHeights": [160, 160, 160, 160, 160]}, {"name": "Electric Fan", "headerX": 1230, "headerY": 1670, "headerW": 550, "headerH": 65, "boxes": [[1230, 1755, 195, 305], [1455, 1755, 195, 305], [1680, 1755, 195, 305], [1905, 1755, 195, 305], [2120, 1755, 195, 305]], "photoHeights": [170, 170, 170, 170, 170]}, {"name": "Plasticware", "headerX": 1230, "headerY": 2110, "headerW": 550, "headerH": 65, "boxes": [[1230, 2190, 195, 240], [1455, 2190, 195, 240], [1680, 2190, 195, 240], [1905, 2190, 195, 240], [2120, 2190, 195, 240]], "photoHeights": [120, 120, 120, 120, 120]}].map((group,index)=>({...group,items:mcarmenV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let mcarmenV2BackArtwork=null;
function mcarmenV2BackState(){
 if(!state.mcarmenV2Back)state.mcarmenV2Back={slots:mcarmenV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.mcarmenV2Back.groupNames))state.mcarmenV2Back.groupNames=mcarmenV2BackGroups.map(g=>g.name);
 return state.mcarmenV2Back;
}

function seedMcarmenV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of mcarmenV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 mcarmenV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[MCARMEN_V2_BACK_ID] ||= 'Template #2 - MOLLY CARMEN - BACK';
 if(!state.templateSettings[MCARMEN_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[MCARMEN_V2_BACK_ID]={poster:{...defaults.poster,store:'MOLLY CARMEN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function mcarmenV2BackCard(index){
 const slots=mcarmenV2BackState().slots,slot=slots[index],group=mcarmenV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function mcarmenV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!mcarmenV2BackArtwork)mcarmenV2BackArtwork=await loadCanvasImage(MCARMEN_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(mcarmenV2BackArtwork,0,0,3508,2480);
 const slots=mcarmenV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 mcarmenV2BackGroups.forEach((group,groupIndex)=>{
  drawMcarmenV2BackHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=mcarmenV2BackCard(index),large=false;
   const seed=mcarmenV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,mcarmenV2BackCard,mcarmenV2BackGroups,null,mcarmenV2BackArtwork,MCARMEN_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===mcarmenV2BackSeeds[index]?.name){
     const seed=mcarmenV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(mcarmenV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,MCARMEN_V2_BACK_ID);
 return canvas;
}

function mcarmenV2BackLabel(index){return mcarmenV2BackState().groupNames[index]?.trim()||mcarmenV2BackGroups[index].name}
function drawMcarmenV2BackHeader(ctx,group,index){
 if(mcarmenV2BackLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#bd161e';roundRect(ctx,group.headerX,group.headerY,group.headerW,70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(mcarmenV2BackLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(35),group.headerW-30);ctx.restore();
}
function syncMcarmenV2BackControls(){
 let panel=$('mcarmenV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='mcarmenV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  mcarmenV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='mcarmenV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{mcarmenV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{mcarmenV2BackState().groupNames=mcarmenV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==MCARMEN_V2_BACK_ID;
 if(!panel.hidden)mcarmenV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('mcarmenV2BackLabel-'+index);if(document.activeElement!==input)input.value=mcarmenV2BackState().groupNames[index]??group.name});
}
