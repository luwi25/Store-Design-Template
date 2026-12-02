// Editable product cards over the supplied Kazumi Dauis artwork.
const DAUIS_V2_FRONT_ID='kazumi-dauis-v2-front';
const DAUIS_V2_FRONT_ART=__DAUIS_V2_FRONT_ART__;
const dauisV2FrontSeeds=__DAUIS_V2_FRONT_SEEDS__;
const dauisV2FrontGroups=[{"name": "Storage Units", "headerX": 35, "headerY": 590, "headerW": 1100, "headerH": 70, "boxes": [[40, 700, 200, 390], [270, 700, 200, 390], [495, 700, 200, 390], [720, 700, 200, 390], [945, 700, 200, 390]], "photoHeights": [220, 220, 220, 220, 220]}, {"name": "Houseware", "headerX": 35, "headerY": 1135, "headerW": 1100, "headerH": 70, "boxes": [[40, 1240, 200, 345], [270, 1240, 200, 345], [495, 1240, 200, 345], [720, 1240, 200, 345], [945, 1240, 200, 345]], "photoHeights": [195, 195, 195, 195, 195]}, {"name": "Kitchenware & Tableware", "headerX": 35, "headerY": 1625, "headerW": 1100, "headerH": 70, "boxes": [[40, 1725, 200, 290], [270, 1725, 200, 290], [495, 1725, 200, 290], [720, 1725, 200, 290], [945, 1725, 200, 290]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Plasticware", "headerX": 35, "headerY": 2055, "headerW": 1100, "headerH": 70, "boxes": [[40, 2150, 200, 270], [270, 2150, 200, 270], [495, 2150, 200, 270], [720, 2150, 200, 270], [945, 2150, 200, 270]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Electric Fan", "headerX": 1220, "headerY": 95, "headerW": 1070, "headerH": 75, "boxes": [[1220, 220, 325, 565], [1590, 220, 325, 565], [1960, 220, 325, 565], [1220, 835, 505, 545], [1780, 835, 505, 545]], "photoHeights": [380, 380, 380, 370, 370]}, {"name": "Cookware, Kitchenware & More", "headerX": 1220, "headerY": 1440, "headerW": 1070, "headerH": 80, "boxes": [[1220, 1570, 325, 395], [1590, 1570, 325, 395], [1960, 1570, 325, 395], [1220, 2005, 510, 385], [1780, 2005, 510, 385]], "photoHeights": [235, 235, 235, 225, 225]}].map((group,index)=>({...group,items:dauisV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let dauisV2FrontArtwork=null;
function dauisV2FrontState(){
 if(!state.dauisV2Front)state.dauisV2Front={slots:dauisV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.dauisV2Front.groupNames))state.dauisV2Front.groupNames=dauisV2FrontGroups.map(g=>g.name);
 return state.dauisV2Front;
}

function seedDauisV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of dauisV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 dauisV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[DAUIS_V2_FRONT_ID] ||= 'Template #2 - KAZUMI DAUIS - FRONT';
 if(!state.templateSettings[DAUIS_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[DAUIS_V2_FRONT_ID]={poster:{...defaults.poster,store:'KAZUMI DAUIS',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function dauisV2FrontCard(index){
 const slots=dauisV2FrontState().slots,slot=slots[index],group=dauisV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function dauisV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!dauisV2FrontArtwork)dauisV2FrontArtwork=await loadCanvasImage(DAUIS_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(dauisV2FrontArtwork,0,0,3508,2480);
 const slots=dauisV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 dauisV2FrontGroups.forEach((group,groupIndex)=>{
  drawDauisV2FrontHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=dauisV2FrontCard(index),large=groupIndex>=4;
   const seed=dauisV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,dauisV2FrontCard,dauisV2FrontGroups,null,dauisV2FrontArtwork,DAUIS_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===dauisV2FrontSeeds[index]?.name){
     const seed=dauisV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(dauisV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,DAUIS_V2_FRONT_ID);
 return canvas;
}

function dauisV2FrontLabel(index){return dauisV2FrontState().groupNames[index]?.trim()||dauisV2FrontGroups[index].name}
function drawDauisV2FrontHeader(ctx,group,index){
 if(dauisV2FrontLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#ff8500';roundRect(ctx,group.headerX,group.headerY,group.headerW,group.headerH||70,12);ctx.fill();ctx.fillStyle='#080808';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(dauisV2FrontLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(group.headerH||70)/2,group.headerW-30);ctx.restore();
}
function syncDauisV2FrontControls(){
 let panel=$('dauisV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='dauisV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  dauisV2FrontGroups.slice(0,6).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='dauisV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{dauisV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{dauisV2FrontState().groupNames=dauisV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==DAUIS_V2_FRONT_ID;
 if(!panel.hidden)dauisV2FrontGroups.slice(0,6).forEach((group,index)=>{const input=$('dauisV2FrontLabel-'+index);if(document.activeElement!==input)input.value=dauisV2FrontState().groupNames[index]??group.name});
}
