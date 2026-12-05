// Editable product cards over the supplied Uking Cadiz artwork.
const UKING_V2_FRONT_ID='uking-cadiz-v2-front';
const UKING_V2_FRONT_ART=__UKING_V2_FRONT_ART__;
const ukingV2FrontSeeds=__UKING_V2_FRONT_SEEDS__;
const ukingV2FrontGroups=[{"name": "Storage Units", "headerX": 100, "headerY": 665, "headerW": 450, "headerH": 60, "boxes": [[42, 748, 218, 261], [285, 748, 200, 261], [510, 748, 190, 261], [725, 748, 192, 261], [943, 748, 199, 261]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Houseware", "headerX": 100, "headerY": 1050, "headerW": 450, "headerH": 60, "boxes": [[42, 1128, 218, 248], [285, 1128, 200, 248], [510, 1112, 190, 264], [725, 1112, 192, 264], [943, 1112, 199, 264]], "photoHeights": [115, 115, 131, 131, 131]}, {"name": "Kitchenware & Tableware", "headerX": 100, "headerY": 1413, "headerW": 800, "headerH": 60, "boxes": [[42, 1493, 218, 230], [285, 1493, 200, 230], [510, 1493, 190, 230], [725, 1493, 192, 230], [943, 1493, 199, 230]], "photoHeights": [100, 100, 100, 100, 100]}, {"name": "Electric Fan", "headerX": 100, "headerY": 1756, "headerW": 450, "headerH": 60, "boxes": [[42, 1833, 218, 228], [285, 1833, 200, 228], [510, 1810, 190, 251], [725, 1800, 192, 261], [943, 1810, 199, 251]], "photoHeights": [105, 105, 128, 138, 128]}, {"name": "Plasticware", "headerX": 100, "headerY": 2090, "headerW": 450, "headerH": 60, "boxes": [[42, 2166, 218, 222], [285, 2166, 200, 222], [510, 2152, 190, 236], [725, 2152, 192, 236], [943, 2152, 199, 236]], "photoHeights": [80, 80, 94, 94, 94]}, {"name": "Wide Selection", "boxes": [[1199, 394, 344, 441], [1580, 394, 337, 441], [1957, 394, 337, 441], [1199, 874, 523, 425], [1763, 874, 531, 425]], "photoHeights": [255, 255, 255, 260, 260]}, {"name": "Everyday Essentials", "boxes": [[1199, 1617, 346, 318], [1580, 1617, 338, 318], [1957, 1617, 337, 318], [1199, 1975, 346, 368], [1580, 1975, 338, 368], [1957, 1975, 337, 368]], "photoHeights": [150, 150, 150, 180, 180, 180]}].map((group,index)=>({...group,items:ukingV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const ukingV2FrontClearBoxes=[[32, 738, 238, 281], [275, 738, 220, 281], [500, 738, 210, 281], [715, 738, 212, 281], [933, 738, 219, 281], [32, 1118, 238, 268], [275, 1118, 220, 268], [500, 1102, 210, 284], [715, 1102, 212, 284], [933, 1102, 219, 284], [32, 1483, 238, 250], [275, 1483, 220, 250], [500, 1483, 210, 250], [715, 1483, 212, 250], [933, 1483, 219, 250], [32, 1823, 238, 248], [275, 1823, 220, 248], [500, 1800, 210, 271], [715, 1790, 212, 281], [933, 1800, 219, 271], [32, 2156, 238, 242], [275, 2156, 220, 242], [500, 2142, 210, 256], [715, 2142, 212, 256], [933, 2142, 219, 256], [1189, 384, 364, 461], [1570, 384, 357, 461], [1947, 384, 357, 461], [1189, 864, 543, 445], [1753, 864, 551, 445], [1189, 1607, 366, 338], [1570, 1607, 358, 338], [1947, 1607, 357, 338], [1189, 1965, 366, 388], [1570, 1965, 358, 388], [1947, 1965, 357, 388]];
let ukingV2FrontArtwork=null;
function ukingV2FrontState(){
 if(!state.ukingV2Front)state.ukingV2Front={slots:ukingV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.ukingV2Front.groupNames))state.ukingV2Front.groupNames=ukingV2FrontGroups.map(g=>g.name);
 return state.ukingV2Front;
}

function seedUkingV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of ukingV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 ukingV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[UKING_V2_FRONT_ID] ||= 'Template #2 - UKING CADIZ - FRONT';
 if(!state.templateSettings[UKING_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[UKING_V2_FRONT_ID]={poster:{...defaults.poster,store:'UKING CADIZ',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function ukingV2FrontCard(index){
 const slots=ukingV2FrontState().slots,slot=slots[index],group=ukingV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function ukingV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!ukingV2FrontArtwork)ukingV2FrontArtwork=await loadCanvasImage(UKING_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(ukingV2FrontArtwork,0,0,3508,2480);
 const slots=ukingV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 ukingV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=ukingV2FrontCard(index),large=groupIndex>=5;
   const seed=ukingV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,ukingV2FrontCard,ukingV2FrontGroups,ukingV2FrontClearBoxes[index],ukingV2FrontArtwork,UKING_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===ukingV2FrontSeeds[index]?.name){
     const seed=ukingV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(ukingV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,UKING_V2_FRONT_ID);
 ukingV2FrontGroups.forEach((group,index)=>drawUkingV2FrontHeader(ctx,group,index));
 return canvas;
}

function ukingV2FrontLabel(index){return ukingV2FrontState().groupNames[index]?.trim()||ukingV2FrontGroups[index].name}
function drawUkingV2FrontHeader(ctx,group,index){
 if(group.headerY==null)return;
 const label=ukingV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,UKING_V2_FRONT_ID,index,ukingV2FrontArtwork,label);
}
function syncUkingV2FrontControls(){
 let panel=$('ukingV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='ukingV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  ukingV2FrontGroups.forEach((group,index)=>{
   if(group.headerY==null)return;
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='ukingV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{ukingV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{ukingV2FrontState().groupNames=ukingV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==UKING_V2_FRONT_ID;
 if(!panel.hidden)ukingV2FrontGroups.forEach((group,index)=>{const input=$('ukingV2FrontLabel-'+index);if(input&&document.activeElement!==input)input.value=ukingV2FrontState().groupNames[index]??group.name});
}
