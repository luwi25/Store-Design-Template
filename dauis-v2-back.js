// Editable product cards over the supplied Kazumi Dauis artwork.
const DAUIS_V2_BACK_ID='kazumi-dauis-v2-back';
const DAUIS_V2_BACK_ART=__DAUIS_V2_BACK_ART__;
const dauisV2BackSeeds=__DAUIS_V2_BACK_SEEDS__;
const dauisV2BackGroups=[{"name": "Storage Units", "headerX": 35, "headerY": 550, "headerW": 1100, "headerH": 70, "boxes": [[40, 650, 200, 330], [270, 650, 200, 330], [495, 650, 200, 330], [720, 650, 200, 330], [945, 650, 200, 330]], "photoHeights": [180, 180, 180, 180, 180]}, {"name": "Houseware", "headerX": 35, "headerY": 1010, "headerW": 1100, "headerH": 70, "boxes": [[40, 1100, 200, 295], [270, 1100, 200, 295], [495, 1100, 200, 295], [720, 1100, 200, 295], [945, 1100, 200, 295]], "photoHeights": [165, 165, 165, 165, 165]}, {"name": "Kitchenware & Tableware", "headerX": 35, "headerY": 1430, "headerW": 1100, "headerH": 70, "boxes": [[40, 1510, 200, 265], [270, 1510, 200, 265], [495, 1510, 200, 265], [720, 1510, 200, 265], [945, 1510, 200, 265]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Electric Fan", "headerX": 35, "headerY": 1800, "headerW": 1100, "headerH": 70, "boxes": [[40, 1880, 200, 245], [270, 1880, 200, 245], [495, 1880, 200, 245], [720, 1880, 200, 245], [945, 1880, 200, 245]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Plasticware", "headerX": 35, "headerY": 2150, "headerW": 1100, "headerH": 70, "boxes": [[40, 2225, 200, 220], [270, 2225, 200, 220], [495, 2225, 200, 220], [720, 2225, 200, 220], [945, 2225, 200, 220]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Storage Units", "headerX": 1205, "headerY": 550, "headerW": 1100, "headerH": 70, "boxes": [[1210, 650, 200, 330], [1440, 650, 200, 330], [1665, 650, 200, 330], [1890, 650, 200, 330], [2115, 650, 200, 330]], "photoHeights": [180, 180, 180, 180, 180]}, {"name": "Houseware", "headerX": 1205, "headerY": 1010, "headerW": 1100, "headerH": 70, "boxes": [[1210, 1100, 200, 295], [1440, 1100, 200, 295], [1665, 1100, 200, 295], [1890, 1100, 200, 295], [2115, 1100, 200, 295]], "photoHeights": [165, 165, 165, 165, 165]}, {"name": "Kitchenware & Tableware", "headerX": 1205, "headerY": 1430, "headerW": 1100, "headerH": 70, "boxes": [[1210, 1510, 200, 265], [1440, 1510, 200, 265], [1665, 1510, 200, 265], [1890, 1510, 200, 265], [2115, 1510, 200, 265]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Electric Fan", "headerX": 1205, "headerY": 1800, "headerW": 1100, "headerH": 70, "boxes": [[1210, 1880, 200, 245], [1440, 1880, 200, 245], [1665, 1880, 200, 245], [1890, 1880, 200, 245], [2115, 1880, 200, 245]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Plasticware", "headerX": 1205, "headerY": 2150, "headerW": 1100, "headerH": 70, "boxes": [[1210, 2225, 200, 220], [1440, 2225, 200, 220], [1665, 2225, 200, 220], [1890, 2225, 200, 220], [2115, 2225, 200, 220]], "photoHeights": [120, 120, 120, 120, 120]}].map((group,index)=>({...group,items:dauisV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let dauisV2BackArtwork=null;
function dauisV2BackState(){
 if(!state.dauisV2Back)state.dauisV2Back={slots:dauisV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.dauisV2Back.groupNames))state.dauisV2Back.groupNames=dauisV2BackGroups.map(g=>g.name);
 return state.dauisV2Back;
}

function seedDauisV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of dauisV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 dauisV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[DAUIS_V2_BACK_ID] ||= 'Template #2 - KAZUMI DAUIS - BACK';
 if(!state.templateSettings[DAUIS_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[DAUIS_V2_BACK_ID]={poster:{...defaults.poster,store:'KAZUMI DAUIS',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function dauisV2BackCard(index){
 const slots=dauisV2BackState().slots,slot=slots[index],group=dauisV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function dauisV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!dauisV2BackArtwork)dauisV2BackArtwork=await loadCanvasImage(DAUIS_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(dauisV2BackArtwork,0,0,3508,2480);
 const slots=dauisV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 dauisV2BackGroups.forEach((group,groupIndex)=>{
  drawDauisV2BackHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=dauisV2BackCard(index),large=false;
   const seed=dauisV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,dauisV2BackCard,dauisV2BackGroups,null,dauisV2BackArtwork,DAUIS_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===dauisV2BackSeeds[index]?.name){
     const seed=dauisV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(dauisV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
    }
    if(im){
     const scale=Math.min((b.w-16)/im.width,photoH/im.height);
     ctx.save();roundRect(ctx,b.x+8,b.y+7,b.w-16,photoH,10);ctx.clip();
     ctx.drawImage(im,b.x+(b.w-im.width*scale)/2,b.y+7+(photoH-im.height*scale)/2,im.width*scale,im.height*scale);ctx.restore();
    }
    ctx.textAlign='center';ctx.fillStyle='#080808';ctx.font=`800 ${size}px Outfit, Arial, sans-serif`;
    lines.forEach((line,i)=>ctx.fillText(line,b.x+b.w/2,nameBaseline+i*lineHeight,b.w-20));
    if(product){ctx.font=`800 ${priceSize}px Outfit, Arial, sans-serif`;ctx.fillStyle='#080808';ctx.fillText(Number(product.price)>0?money(salePrice(product,slot)):'\u20b1 ______',b.x+b.w/2,priceBaseline,b.w-20)}
   }
   ctx.restore();
  }
 });
 restoreVersion2CardBorders(ctx,DAUIS_V2_BACK_ID);
 return canvas;
}

function dauisV2BackLabel(index){return dauisV2BackState().groupNames[index]?.trim()||dauisV2BackGroups[index].name}
function drawDauisV2BackHeader(ctx,group,index){
 if(dauisV2BackLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#ff8500';roundRect(ctx,group.headerX,group.headerY,group.headerW,70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(dauisV2BackLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(35),group.headerW-30);ctx.restore();
}
function syncDauisV2BackControls(){
 let panel=$('dauisV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='dauisV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  dauisV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='dauisV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{dauisV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{dauisV2BackState().groupNames=dauisV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==DAUIS_V2_BACK_ID;
 if(!panel.hidden)dauisV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('dauisV2BackLabel-'+index);if(document.activeElement!==input)input.value=dauisV2BackState().groupNames[index]??group.name});
}
