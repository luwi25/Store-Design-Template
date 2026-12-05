// Editable product cards over the supplied Kingco Santa Catalina artwork.
const CATALINA_V2_BACK_ID='kingco-santa-catalina-v2-back';
const CATALINA_V2_BACK_ART=__CATALINA_V2_BACK_ART__;
const catalinaV2BackSeeds=__CATALINA_V2_BACK_SEEDS__;
const catalinaV2BackGroups=[{"name": "Storage Units", "headerX": 100, "headerY": 510, "headerW": 550, "headerH": 60, "boxes": [[43, 598, 212, 284], [281, 598, 199, 284], [507, 598, 196, 284], [729, 598, 187, 284], [943, 598, 193, 284]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Houseware", "headerX": 100, "headerY": 925, "headerW": 550, "headerH": 60, "boxes": [[43, 1009, 212, 267], [281, 1009, 199, 267], [507, 1009, 196, 267], [729, 1009, 187, 267], [943, 1009, 193, 267]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 100, "headerY": 1325, "headerW": 900, "headerH": 60, "boxes": [[43, 1405, 212, 223], [281, 1405, 199, 223], [507, 1405, 196, 223], [729, 1405, 187, 223], [943, 1405, 193, 223]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Electric Fan", "headerX": 100, "headerY": 1672, "headerW": 550, "headerH": 60, "boxes": [[43, 1750, 212, 235], [281, 1750, 199, 235], [507, 1750, 196, 235], [729, 1750, 187, 235], [943, 1750, 193, 235]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Plasticware", "headerX": 100, "headerY": 2025, "headerW": 550, "headerH": 60, "boxes": [[43, 2104, 212, 199], [281, 2104, 199, 199], [507, 2104, 196, 199], [729, 2104, 187, 199], [943, 2104, 193, 199]], "photoHeights": [95, 95, 95, 95, 95]}, {"name": "Storage Units", "headerX": 1280, "headerY": 510, "headerW": 550, "headerH": 60, "boxes": [[1212, 598, 204, 284], [1444, 598, 201, 284], [1672, 598, 189, 284], [1888, 598, 188, 284], [2103, 598, 195, 284]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Houseware", "headerX": 1280, "headerY": 925, "headerW": 550, "headerH": 60, "boxes": [[1212, 1009, 204, 267], [1444, 1009, 201, 267], [1672, 1009, 189, 267], [1888, 1009, 188, 267], [2103, 1009, 195, 267]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 1280, "headerY": 1325, "headerW": 900, "headerH": 60, "boxes": [[1212, 1405, 204, 223], [1444, 1405, 201, 223], [1672, 1405, 189, 223], [1888, 1405, 188, 223], [2103, 1405, 195, 223]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Electric Fan", "headerX": 1280, "headerY": 1672, "headerW": 550, "headerH": 60, "boxes": [[1212, 1750, 204, 235], [1444, 1750, 201, 235], [1672, 1750, 189, 235], [1888, 1750, 188, 235], [2103, 1750, 195, 235]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Plasticware", "headerX": 1280, "headerY": 2025, "headerW": 550, "headerH": 60, "boxes": [[1212, 2104, 204, 199], [1444, 2104, 201, 199], [1672, 2104, 189, 199], [1888, 2104, 188, 199], [2103, 2104, 195, 199]], "photoHeights": [95, 95, 95, 95, 95]}].map((group,index)=>({...group,items:catalinaV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const catalinaV2BackClearBoxes=[[33, 588, 232, 304], [271, 588, 219, 304], [497, 588, 216, 304], [719, 588, 207, 304], [933, 588, 213, 304], [33, 999, 232, 287], [271, 999, 219, 287], [497, 999, 216, 287], [719, 999, 207, 287], [933, 999, 213, 287], [33, 1395, 232, 243], [271, 1395, 219, 243], [497, 1395, 216, 243], [719, 1395, 207, 243], [933, 1395, 213, 243], [33, 1740, 232, 255], [271, 1740, 219, 255], [497, 1740, 216, 255], [719, 1740, 207, 255], [933, 1740, 213, 255], [33, 2094, 232, 219], [271, 2094, 219, 219], [497, 2094, 216, 219], [719, 2094, 207, 219], [933, 2094, 213, 219], [1202, 588, 224, 304], [1434, 588, 221, 304], [1662, 588, 209, 304], [1878, 588, 208, 304], [2093, 588, 215, 304], [1202, 999, 224, 287], [1434, 999, 221, 287], [1662, 999, 209, 287], [1878, 999, 208, 287], [2093, 999, 215, 287], [1202, 1395, 224, 243], [1434, 1395, 221, 243], [1662, 1395, 209, 243], [1878, 1395, 208, 243], [2093, 1395, 215, 243], [1202, 1740, 224, 255], [1434, 1740, 221, 255], [1662, 1740, 209, 255], [1878, 1740, 208, 255], [2093, 1740, 215, 255], [1202, 2094, 224, 219], [1434, 2094, 221, 219], [1662, 2094, 209, 219], [1878, 2094, 208, 219], [2093, 2094, 215, 219]];
let catalinaV2BackArtwork=null;
function catalinaV2BackState(){
 if(!state.catalinaV2Back)state.catalinaV2Back={slots:catalinaV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.catalinaV2Back.groupNames))state.catalinaV2Back.groupNames=catalinaV2BackGroups.map(g=>g.name);
 return state.catalinaV2Back;
}

function seedCatalinaV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of catalinaV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 catalinaV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[CATALINA_V2_BACK_ID] ||= 'Template #2 - KINGCO SANTA CATALINA - BACK';
 if(!state.templateSettings[CATALINA_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[CATALINA_V2_BACK_ID]={poster:{...defaults.poster,store:'KINGCO SANTA CATALINA',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function catalinaV2BackCard(index){
 const slots=catalinaV2BackState().slots,slot=slots[index],group=catalinaV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function catalinaV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!catalinaV2BackArtwork)catalinaV2BackArtwork=await loadCanvasImage(CATALINA_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(catalinaV2BackArtwork,0,0,3508,2480);
 const slots=catalinaV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 catalinaV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=catalinaV2BackCard(index),large=false;
   const seed=catalinaV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,catalinaV2BackCard,catalinaV2BackGroups,catalinaV2BackClearBoxes[index],catalinaV2BackArtwork,CATALINA_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===catalinaV2BackSeeds[index]?.name){
     const seed=catalinaV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(catalinaV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,CATALINA_V2_BACK_ID);
 catalinaV2BackGroups.forEach((group,index)=>drawCatalinaV2BackHeader(ctx,group,index));
 return canvas;
}

function catalinaV2BackLabel(index){return catalinaV2BackState().groupNames[index]?.trim()||catalinaV2BackGroups[index].name}
function drawCatalinaV2BackHeader(ctx,group,index){
 const label=catalinaV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,CATALINA_V2_BACK_ID,index,catalinaV2BackArtwork,label);
}
function syncCatalinaV2BackControls(){
 let panel=$('catalinaV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='catalinaV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  catalinaV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='catalinaV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{catalinaV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{catalinaV2BackState().groupNames=catalinaV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==CATALINA_V2_BACK_ID;
 if(!panel.hidden)catalinaV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('catalinaV2BackLabel-'+index);if(document.activeElement!==input)input.value=catalinaV2BackState().groupNames[index]??group.name});
}
