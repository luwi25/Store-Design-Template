// Editable product cards over the supplied Uking Cadiz artwork.
const UKING_V2_BACK_ID='uking-cadiz-v2-back';
const UKING_V2_BACK_ART=__UKING_V2_BACK_ART__;
const ukingV2BackSeeds=__UKING_V2_BACK_SEEDS__;
const ukingV2BackGroups=[{"name": "Storage Units", "headerX": 100, "headerY": 488, "headerW": 460, "headerH": 60, "boxes": [[39, 566, 213, 293], [280, 566, 194, 293], [501, 566, 195, 293], [723, 566, 195, 293], [945, 566, 192, 293]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Houseware", "headerX": 100, "headerY": 901, "headerW": 460, "headerH": 60, "boxes": [[39, 976, 213, 277], [280, 976, 194, 277], [501, 976, 195, 277], [723, 976, 195, 277], [945, 976, 192, 277]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Kitchenware & Tableware", "headerX": 100, "headerY": 1290, "headerW": 800, "headerH": 60, "boxes": [[39, 1372, 213, 257], [280, 1372, 194, 257], [501, 1372, 195, 257], [723, 1372, 195, 257], [945, 1372, 192, 257]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fans", "headerX": 100, "headerY": 1662, "headerW": 460, "headerH": 60, "boxes": [[39, 1740, 213, 271], [280, 1740, 194, 271], [501, 1740, 195, 271], [723, 1740, 195, 271], [945, 1740, 192, 271]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Plasticware", "headerX": 100, "headerY": 2043, "headerW": 460, "headerH": 60, "boxes": [[39, 2120, 213, 237], [280, 2120, 194, 237], [501, 2120, 195, 237], [723, 2120, 195, 237], [945, 2120, 192, 237]], "photoHeights": [105, 105, 105, 105, 105]}, {"name": "Storage Units", "headerX": 1300, "headerY": 488, "headerW": 460, "headerH": 60, "boxes": [[1208, 566, 208, 293], [1442, 566, 196, 293], [1664, 566, 193, 293], [1884, 550, 200, 309], [2111, 566, 195, 293]], "photoHeights": [145, 145, 145, 161, 145]}, {"name": "Houseware", "headerX": 1300, "headerY": 901, "headerW": 460, "headerH": 60, "boxes": [[1208, 976, 208, 277], [1442, 976, 196, 277], [1664, 976, 193, 277], [1884, 976, 200, 277], [2111, 976, 195, 277]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Kitchenware & Tableware", "headerX": 1300, "headerY": 1290, "headerW": 800, "headerH": 60, "boxes": [[1208, 1372, 208, 257], [1442, 1372, 196, 257], [1664, 1372, 193, 257], [1884, 1372, 200, 257], [2111, 1372, 195, 257]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fans", "headerX": 1300, "headerY": 1662, "headerW": 460, "headerH": 60, "boxes": [[1208, 1740, 208, 271], [1442, 1740, 196, 271], [1664, 1740, 193, 271], [1884, 1740, 200, 271], [2111, 1740, 195, 271]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Plasticware", "headerX": 1300, "headerY": 2043, "headerW": 460, "headerH": 60, "boxes": [[1208, 2120, 208, 237], [1442, 2120, 196, 237], [1664, 2120, 193, 237], [1884, 2120, 200, 237], [2111, 2120, 195, 237]], "photoHeights": [105, 105, 105, 105, 105]}].map((group,index)=>({...group,items:ukingV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const ukingV2BackClearBoxes=[[29, 556, 233, 313], [270, 556, 214, 313], [491, 556, 215, 313], [713, 556, 215, 313], [935, 556, 212, 313], [29, 966, 233, 297], [270, 966, 214, 297], [491, 966, 215, 297], [713, 966, 215, 297], [935, 966, 212, 297], [29, 1362, 233, 277], [270, 1362, 214, 277], [491, 1362, 215, 277], [713, 1362, 215, 277], [935, 1362, 212, 277], [29, 1730, 233, 291], [270, 1730, 214, 291], [491, 1730, 215, 291], [713, 1730, 215, 291], [935, 1730, 212, 291], [29, 2110, 233, 257], [270, 2110, 214, 257], [491, 2110, 215, 257], [713, 2110, 215, 257], [935, 2110, 212, 257], [1198, 556, 228, 313], [1432, 556, 216, 313], [1654, 556, 213, 313], [1874, 540, 220, 329], [2101, 556, 215, 313], [1198, 966, 228, 297], [1432, 966, 216, 297], [1654, 966, 213, 297], [1874, 966, 220, 297], [2101, 966, 215, 297], [1198, 1362, 228, 277], [1432, 1362, 216, 277], [1654, 1362, 213, 277], [1874, 1362, 220, 277], [2101, 1362, 215, 277], [1198, 1730, 228, 291], [1432, 1730, 216, 291], [1654, 1730, 213, 291], [1874, 1730, 220, 291], [2101, 1730, 215, 291], [1198, 2110, 228, 257], [1432, 2110, 216, 257], [1654, 2110, 213, 257], [1874, 2110, 220, 257], [2101, 2110, 215, 257]];
let ukingV2BackArtwork=null;
function ukingV2BackState(){
 if(!state.ukingV2Back)state.ukingV2Back={slots:ukingV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.ukingV2Back.groupNames))state.ukingV2Back.groupNames=ukingV2BackGroups.map(g=>g.name);
 return state.ukingV2Back;
}

function seedUkingV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of ukingV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 ukingV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[UKING_V2_BACK_ID] ||= 'Template #2 - UKING CADIZ - BACK';
 if(!state.templateSettings[UKING_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[UKING_V2_BACK_ID]={poster:{...defaults.poster,store:'UKING CADIZ',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function ukingV2BackCard(index){
 const slots=ukingV2BackState().slots,slot=slots[index],group=ukingV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function ukingV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!ukingV2BackArtwork)ukingV2BackArtwork=await loadCanvasImage(UKING_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(ukingV2BackArtwork,0,0,3508,2480);
 const slots=ukingV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 ukingV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=ukingV2BackCard(index),large=false;
   const seed=ukingV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,ukingV2BackCard,ukingV2BackGroups,ukingV2BackClearBoxes[index],ukingV2BackArtwork,UKING_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===ukingV2BackSeeds[index]?.name){
     const seed=ukingV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(ukingV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,UKING_V2_BACK_ID);
 ukingV2BackGroups.forEach((group,index)=>drawUkingV2BackHeader(ctx,group,index));
 return canvas;
}

function ukingV2BackLabel(index){return ukingV2BackState().groupNames[index]?.trim()||ukingV2BackGroups[index].name}
function drawUkingV2BackHeader(ctx,group,index){
 const label=ukingV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,UKING_V2_BACK_ID,index,ukingV2BackArtwork,label);
}
function syncUkingV2BackControls(){
 let panel=$('ukingV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='ukingV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  ukingV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='ukingV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{ukingV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{ukingV2BackState().groupNames=ukingV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==UKING_V2_BACK_ID;
 if(!panel.hidden)ukingV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('ukingV2BackLabel-'+index);if(document.activeElement!==input)input.value=ukingV2BackState().groupNames[index]??group.name});
}
