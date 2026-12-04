// Editable product cards over the supplied Penny Hinigaran artwork.
const PENNY_V2_BACK_ID='penny-hinigaran-v2-back';
const PENNY_V2_BACK_ART=__PENNY_V2_BACK_ART__;
const pennyV2BackSeeds=__PENNY_V2_BACK_SEEDS__;
const pennyV2BackGroups=[{"name": "Storage Units", "headerX": 120, "headerY": 512, "headerW": 455, "headerH": 55, "boxes": [[44, 589, 200, 248], [273, 589, 192, 248], [496, 589, 194, 248], [721, 589, 190, 248], [945, 589, 185, 248]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Houseware", "headerX": 120, "headerY": 892, "headerW": 455, "headerH": 55, "boxes": [[44, 965, 200, 247], [273, 965, 192, 247], [496, 965, 194, 247], [721, 965, 190, 247], [945, 965, 185, 247]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 120, "headerY": 1275, "headerW": 780, "headerH": 55, "boxes": [[44, 1350, 200, 228], [273, 1350, 205, 228], [496, 1350, 194, 228], [721, 1350, 190, 228], [945, 1350, 185, 228]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fans", "headerX": 120, "headerY": 1635, "headerW": 455, "headerH": 55, "boxes": [[44, 1705, 200, 250], [273, 1705, 192, 250], [496, 1705, 194, 250], [721, 1705, 190, 250], [945, 1705, 185, 250]], "photoHeights": [160, 160, 160, 160, 160]}, {"name": "Plasticware", "headerX": 120, "headerY": 2008, "headerW": 455, "headerH": 55, "boxes": [[44, 2083, 200, 220], [273, 2083, 192, 220], [496, 2083, 194, 220], [721, 2083, 190, 220], [945, 2083, 185, 220]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Storage Units", "headerX": 1300, "headerY": 512, "headerW": 455, "headerH": 55, "boxes": [[1215, 589, 195, 248], [1438, 589, 194, 248], [1665, 589, 190, 248], [1887, 589, 192, 248], [2111, 589, 191, 248]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Houseware", "headerX": 1300, "headerY": 892, "headerW": 455, "headerH": 55, "boxes": [[1215, 965, 195, 247], [1438, 965, 194, 247], [1665, 965, 190, 247], [1887, 965, 192, 247], [2111, 965, 191, 247]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 1300, "headerY": 1275, "headerW": 780, "headerH": 55, "boxes": [[1215, 1350, 195, 228], [1438, 1350, 194, 228], [1665, 1350, 190, 228], [1887, 1350, 192, 228], [2111, 1350, 191, 228]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fans", "headerX": 1300, "headerY": 1635, "headerW": 455, "headerH": 55, "boxes": [[1215, 1705, 195, 250], [1438, 1705, 194, 250], [1665, 1705, 190, 250], [1887, 1705, 192, 250], [2111, 1705, 191, 250]], "photoHeights": [160, 160, 160, 160, 160]}, {"name": "Plasticware", "headerX": 1300, "headerY": 2008, "headerW": 455, "headerH": 55, "boxes": [[1215, 2083, 195, 220], [1438, 2083, 194, 220], [1665, 2083, 190, 220], [1887, 2083, 192, 220], [2111, 2083, 191, 220]], "photoHeights": [130, 130, 130, 130, 130]}].map((group,index)=>({...group,items:pennyV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const pennyV2BackClearBoxes=[[34, 579, 220, 268], [263, 579, 212, 268], [486, 579, 214, 268], [711, 579, 210, 268], [935, 579, 205, 268], [34, 955, 220, 267], [263, 955, 212, 267], [486, 955, 214, 267], [711, 955, 210, 267], [935, 955, 205, 267], [34, 1340, 220, 248], [263, 1340, 225, 248], [486, 1340, 214, 248], [711, 1340, 210, 248], [935, 1340, 205, 248], [34, 1695, 220, 270], [263, 1695, 212, 270], [486, 1695, 214, 270], [711, 1695, 210, 270], [935, 1695, 205, 270], [34, 2073, 220, 240], [263, 2073, 212, 240], [486, 2073, 214, 240], [711, 2073, 210, 240], [935, 2073, 205, 240], [1205, 579, 215, 268], [1428, 579, 214, 268], [1655, 579, 210, 268], [1877, 579, 212, 268], [2101, 579, 211, 268], [1205, 955, 215, 267], [1428, 955, 214, 267], [1655, 955, 210, 267], [1877, 955, 212, 267], [2101, 955, 211, 267], [1205, 1340, 215, 248], [1428, 1340, 214, 248], [1655, 1340, 210, 248], [1877, 1340, 212, 248], [2101, 1340, 211, 248], [1205, 1695, 215, 270], [1428, 1695, 214, 270], [1655, 1695, 210, 270], [1877, 1695, 212, 270], [2101, 1695, 211, 270], [1205, 2073, 215, 240], [1428, 2073, 214, 240], [1655, 2073, 210, 240], [1877, 2073, 212, 240], [2101, 2073, 211, 240]];
let pennyV2BackArtwork=null;
function pennyV2BackState(){
 if(!state.pennyV2Back)state.pennyV2Back={slots:pennyV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.pennyV2Back.groupNames))state.pennyV2Back.groupNames=pennyV2BackGroups.map(g=>g.name);
 return state.pennyV2Back;
}

function seedPennyV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of pennyV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 pennyV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[PENNY_V2_BACK_ID] ||= 'Template #2 - PENNY HINIGARAN - BACK';
 if(!state.templateSettings[PENNY_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[PENNY_V2_BACK_ID]={poster:{...defaults.poster,store:'PENNY HINIGARAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function pennyV2BackCard(index){
 const slots=pennyV2BackState().slots,slot=slots[index],group=pennyV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function pennyV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!pennyV2BackArtwork)pennyV2BackArtwork=await loadCanvasImage(PENNY_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(pennyV2BackArtwork,0,0,3508,2480);
 const slots=pennyV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 pennyV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=pennyV2BackCard(index),large=false;
   const seed=pennyV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,pennyV2BackCard,pennyV2BackGroups,pennyV2BackClearBoxes[index],pennyV2BackArtwork,PENNY_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===pennyV2BackSeeds[index]?.name){
     const seed=pennyV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(pennyV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
    }
    if(im){
     const scale=Math.min((b.w-16)/im.width,photoH/im.height);
     ctx.save();roundRect(ctx,b.x+8,b.y+7,b.w-16,photoH,10);ctx.clip();
     ctx.drawImage(im,b.x+(b.w-im.width*scale)/2,b.y+7+(photoH-im.height*scale)/2,im.width*scale,im.height*scale);ctx.restore();
    }
    ctx.textAlign='center';ctx.fillStyle='#080808';ctx.font=`800 ${size}px Outfit, Arial, sans-serif`;
    lines.forEach((line,i)=>ctx.fillText(line,b.x+b.w/2,nameBaseline+i*lineHeight,b.w-20));
    if(product){ctx.font=`800 ${priceSize}px Outfit, Arial, sans-serif`;ctx.fillStyle='#e00000';ctx.fillText(Number(product.price)>0?money(salePrice(product,slot)):'\u20b10.00',b.x+b.w/2,priceBaseline,b.w-20)}
   }
   ctx.restore();
  }
 });
 restoreVersion2CardBorders(ctx,PENNY_V2_BACK_ID);
 pennyV2BackGroups.forEach((group,index)=>drawPennyV2BackHeader(ctx,group,index));
 return canvas;
}

function pennyV2BackLabel(index){return pennyV2BackState().groupNames[index]?.trim()||pennyV2BackGroups[index].name}
function drawPennyV2BackHeader(ctx,group,index){
 const label=pennyV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,PENNY_V2_BACK_ID,index,pennyV2BackArtwork,label);
}
function syncPennyV2BackControls(){
 let panel=$('pennyV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='pennyV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  pennyV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='pennyV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{pennyV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{pennyV2BackState().groupNames=pennyV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==PENNY_V2_BACK_ID;
 if(!panel.hidden)pennyV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('pennyV2BackLabel-'+index);if(document.activeElement!==input)input.value=pennyV2BackState().groupNames[index]??group.name});
}
