// Editable product cards over the supplied Dyson Bayawan artwork.
const BAYAWAN_V2_FRONT_ID='dyson-bayawan-v2-front';
const BAYAWAN_V2_FRONT_ART=__BAYAWAN_V2_FRONT_ART__;
const bayawanV2FrontSeeds=__BAYAWAN_V2_FRONT_SEEDS__;
const bayawanV2FrontGroups=[{"name": "Storage Units", "headerX": 110, "headerY": 595, "headerW": 620, "headerH": 60, "boxes": [[47, 688, 214, 322], [289, 688, 185, 322], [504, 688, 190, 322], [724, 688, 179, 322], [934, 688, 197, 322]], "photoHeights": [181, 181, 181, 181, 181]}, {"name": "Houseware", "headerX": 110, "headerY": 1070, "headerW": 620, "headerH": 60, "boxes": [[47, 1162, 214, 298], [289, 1162, 185, 298], [504, 1162, 190, 298], [724, 1162, 190, 298], [934, 1162, 197, 298]], "photoHeights": [168, 168, 168, 168, 168]}, {"name": "Kitchenware & Tableware", "headerX": 110, "headerY": 1510, "headerW": 900, "headerH": 60, "boxes": [[47, 1600, 214, 272], [289, 1600, 185, 272], [504, 1600, 190, 272], [724, 1600, 179, 272], [934, 1600, 197, 272]], "photoHeights": [154, 154, 154, 154, 154]}, {"name": "Plasticware", "headerX": 110, "headerY": 1925, "headerW": 620, "headerH": 60, "boxes": [[47, 2012, 214, 271], [289, 2012, 185, 271], [504, 2012, 190, 271], [724, 2012, 179, 271], [934, 2012, 197, 271]], "photoHeights": [154, 154, 154, 154, 154]}, {"name": "Storage Units", "headerX": 1240, "headerY": 565, "headerW": 620, "headerH": 60, "boxes": [[1200, 664, 205, 344], [1434, 664, 196, 344], [1658, 664, 192, 344], [1878, 664, 192, 344], [2099, 664, 203, 344]], "photoHeights": [192, 192, 192, 192, 192]}, {"name": "Houseware", "headerX": 1240, "headerY": 1060, "headerW": 620, "headerH": 60, "boxes": [[1200, 1155, 205, 318], [1434, 1155, 196, 318], [1658, 1155, 192, 318], [1878, 1155, 192, 318], [2099, 1155, 203, 318]], "photoHeights": [179, 179, 179, 179, 179]}, {"name": "Electric Fan", "headerX": 1240, "headerY": 1525, "headerW": 620, "headerH": 60, "boxes": [[1200, 1606, 205, 318], [1434, 1606, 196, 318], [1658, 1606, 192, 318], [1878, 1606, 192, 318], [2099, 1606, 203, 318]], "photoHeights": [179, 179, 179, 179, 179]}, {"name": "Plasticware", "headerX": 1240, "headerY": 1970, "headerW": 620, "headerH": 60, "boxes": [[1200, 2060, 205, 263], [1434, 2060, 196, 263], [1658, 2060, 192, 263], [1878, 2060, 192, 263], [2099, 2060, 203, 263]], "photoHeights": [149, 149, 149, 149, 149]}].map((group,index)=>({...group,items:bayawanV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const bayawanV2FrontClearBoxes=[[37, 678, 234, 342], [279, 678, 205, 342], [494, 678, 210, 342], [714, 678, 199, 342], [924, 678, 217, 342], [37, 1152, 234, 318], [279, 1152, 205, 318], [494, 1152, 210, 318], [714, 1152, 210, 318], [924, 1152, 217, 318], [37, 1590, 234, 292], [279, 1590, 205, 292], [494, 1590, 210, 292], [714, 1590, 199, 292], [924, 1590, 217, 292], [37, 2002, 234, 291], [279, 2002, 205, 291], [494, 2002, 210, 291], [714, 2002, 199, 291], [924, 2002, 217, 291], [1190, 654, 225, 364], [1424, 654, 216, 364], [1648, 654, 212, 364], [1868, 654, 212, 364], [2089, 654, 223, 364], [1190, 1145, 225, 338], [1424, 1145, 216, 338], [1648, 1145, 212, 338], [1868, 1145, 212, 338], [2089, 1145, 223, 338], [1190, 1596, 225, 338], [1424, 1596, 216, 338], [1648, 1596, 212, 338], [1868, 1596, 212, 338], [2089, 1596, 223, 338], [1190, 2050, 225, 283], [1424, 2050, 216, 283], [1648, 2050, 212, 283], [1868, 2050, 212, 283], [2089, 2050, 223, 283]];
let bayawanV2FrontArtwork=null;
function bayawanV2FrontState(){
 if(!state.bayawanV2Front)state.bayawanV2Front={slots:bayawanV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.bayawanV2Front.groupNames))state.bayawanV2Front.groupNames=bayawanV2FrontGroups.map(g=>g.name);
 return state.bayawanV2Front;
}

function seedBayawanV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of bayawanV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 bayawanV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[BAYAWAN_V2_FRONT_ID] ||= 'Template #2 - DYSON BAYAWAN - FRONT';
 if(!state.templateSettings[BAYAWAN_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[BAYAWAN_V2_FRONT_ID]={poster:{...defaults.poster,store:'DYSON BAYAWAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function bayawanV2FrontCard(index){
 const slots=bayawanV2FrontState().slots,slot=slots[index],group=bayawanV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function bayawanV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!bayawanV2FrontArtwork)bayawanV2FrontArtwork=await loadCanvasImage(BAYAWAN_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(bayawanV2FrontArtwork,0,0,3508,2480);
 const slots=bayawanV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 bayawanV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=bayawanV2FrontCard(index),large=groupIndex>=10;
   const seed=bayawanV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,bayawanV2FrontCard,bayawanV2FrontGroups,bayawanV2FrontClearBoxes[index],bayawanV2FrontArtwork,BAYAWAN_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===bayawanV2FrontSeeds[index]?.name){
     const seed=bayawanV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(bayawanV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,BAYAWAN_V2_FRONT_ID);
 bayawanV2FrontGroups.forEach((group,index)=>drawBayawanV2FrontHeader(ctx,group,index));
 return canvas;
}

function bayawanV2FrontLabel(index){return bayawanV2FrontState().groupNames[index]?.trim()||bayawanV2FrontGroups[index].name}
function drawBayawanV2FrontHeader(ctx,group,index){
 const label=bayawanV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,BAYAWAN_V2_FRONT_ID,index,bayawanV2FrontArtwork,label);
}
function syncBayawanV2FrontControls(){
 let panel=$('bayawanV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='bayawanV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  bayawanV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='bayawanV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{bayawanV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{bayawanV2FrontState().groupNames=bayawanV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==BAYAWAN_V2_FRONT_ID;
 if(!panel.hidden)bayawanV2FrontGroups.forEach((group,index)=>{const input=$('bayawanV2FrontLabel-'+index);if(document.activeElement!==input)input.value=bayawanV2FrontState().groupNames[index]??group.name});
}
