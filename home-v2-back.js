// Editable product cards over the supplied Home Express Basak artwork.
const HOME_V2_BACK_ID='home-v2-back';
const HOME_V2_BACK_ART=__HOME_V2_BACK_ART__;
const homeV2BackSeeds=__HOME_V2_BACK_SEEDS__;
const homeV2BackGroups=[{"name": "Storage Units", "headerX": 110, "headerY": 491, "headerW": 490, "headerH": 65, "boxes": [[52, 586, 216, 334], [292, 586, 206, 334], [522, 586, 190, 334], [736, 586, 193, 334], [953, 586, 172, 334]], "photoHeights": [185, 185, 185, 185, 185]}, {"name": "Houseware", "headerX": 110, "headerY": 960, "headerW": 490, "headerH": 65, "boxes": [[52, 1055, 216, 307], [292, 1055, 206, 307], [522, 1055, 190, 307], [736, 1055, 193, 307], [953, 1055, 172, 307]], "photoHeights": [185, 185, 185, 185, 185]}, {"name": "Kitchenware & Tableware", "headerX": 110, "headerY": 1407, "headerW": 800, "headerH": 65, "boxes": [[52, 1497, 216, 251], [292, 1497, 206, 251], [522, 1497, 190, 251], [736, 1497, 193, 251], [953, 1497, 172, 251]], "photoHeights": [137, 137, 137, 137, 137]}, {"name": "Electric Fan", "headerX": 110, "headerY": 1787, "headerW": 490, "headerH": 65, "boxes": [[52, 1873, 216, 235], [292, 1873, 206, 235], [522, 1873, 190, 235], [736, 1873, 193, 235], [953, 1873, 172, 235]], "photoHeights": [134, 134, 134, 134, 134]}, {"name": "Plasticware", "headerX": 110, "headerY": 2142, "headerW": 490, "headerH": 65, "boxes": [[52, 2215, 216, 220], [292, 2215, 206, 220], [522, 2215, 190, 220], [736, 2215, 193, 220], [953, 2215, 172, 220]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Storage Units", "headerX": 1282, "headerY": 491, "headerW": 490, "headerH": 65, "boxes": [[1219, 586, 204, 334], [1447, 586, 196, 334], [1667, 586, 187, 334], [1878, 586, 187, 334], [2089, 586, 206, 334]], "photoHeights": [185, 185, 185, 185, 185]}, {"name": "Houseware", "headerX": 1282, "headerY": 960, "headerW": 490, "headerH": 65, "boxes": [[1219, 1055, 204, 307], [1447, 1055, 196, 307], [1667, 1055, 187, 307], [1878, 1055, 187, 307], [2089, 1055, 206, 307]], "photoHeights": [185, 185, 185, 185, 185]}, {"name": "Kitchenware & Tableware", "headerX": 1282, "headerY": 1407, "headerW": 800, "headerH": 65, "boxes": [[1219, 1497, 204, 251], [1447, 1497, 196, 251], [1667, 1497, 187, 251], [1878, 1497, 187, 251], [2089, 1497, 206, 251]], "photoHeights": [137, 137, 137, 137, 137]}, {"name": "Electric Fan", "headerX": 1282, "headerY": 1787, "headerW": 490, "headerH": 65, "boxes": [[1219, 1873, 204, 235], [1447, 1873, 196, 235], [1667, 1873, 187, 235], [1878, 1873, 187, 235], [2089, 1873, 206, 235]], "photoHeights": [134, 134, 134, 134, 134]}, {"name": "Plasticware", "headerX": 1282, "headerY": 2142, "headerW": 490, "headerH": 65, "boxes": [[1219, 2215, 204, 220], [1447, 2215, 196, 220], [1667, 2215, 187, 220], [1878, 2215, 187, 220], [2089, 2215, 206, 220]], "photoHeights": [110, 110, 110, 110, 110]}].map((group,index)=>({...group,items:homeV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const homeV2BackClearBoxes=[[42, 576, 236, 354], [282, 576, 226, 354], [512, 576, 210, 354], [726, 576, 213, 354], [943, 576, 192, 354], [42, 1045, 236, 327], [282, 1045, 226, 327], [512, 1045, 210, 327], [726, 1045, 213, 327], [943, 1045, 192, 327], [42, 1487, 236, 271], [282, 1487, 226, 271], [512, 1487, 210, 271], [726, 1487, 213, 271], [943, 1487, 192, 271], [42, 1863, 236, 255], [282, 1863, 226, 255], [512, 1863, 210, 255], [726, 1863, 213, 255], [943, 1863, 192, 255], [42, 2205, 236, 240], [282, 2205, 226, 240], [512, 2205, 210, 240], [726, 2205, 213, 240], [943, 2205, 192, 240], [1209, 576, 224, 354], [1437, 576, 216, 354], [1657, 576, 207, 354], [1868, 576, 207, 354], [2079, 576, 226, 354], [1209, 1045, 224, 327], [1437, 1045, 216, 327], [1657, 1045, 207, 327], [1868, 1045, 207, 327], [2079, 1045, 226, 327], [1209, 1487, 224, 271], [1437, 1487, 216, 271], [1657, 1487, 207, 271], [1868, 1487, 207, 271], [2079, 1487, 226, 271], [1209, 1863, 224, 255], [1437, 1863, 216, 255], [1657, 1863, 207, 255], [1868, 1863, 207, 255], [2079, 1863, 226, 255], [1209, 2205, 224, 240], [1437, 2205, 216, 240], [1657, 2205, 207, 240], [1868, 2205, 207, 240], [2079, 2205, 226, 240]];
let homeV2BackArtwork=null;
function homeV2BackState(){
 if(state.homeV2Back&&state.homeV2Back.artworkRevision!==20261203){
  state.homeV2PreviousLayouts ||= {};
  state.homeV2PreviousLayouts['home-v2-back'] ||= structuredClone(state.homeV2Back);
  delete state.homeV2Back;
  state.templateVisibility ||= {};state.templateVisibility['home-v2-back']=true;
 }
 if(!state.homeV2Back)state.homeV2Back={slots:homeV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.homeV2Back.groupNames))state.homeV2Back.groupNames=homeV2BackGroups.map(g=>g.name);
 state.homeV2Back.artworkRevision=20261203;
 return state.homeV2Back;
}

function seedHomeV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of homeV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 homeV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[HOME_V2_BACK_ID] ||= 'Template #3 - HOME EXPRESS BASAK - BACK';
 if(!state.templateSettings[HOME_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[HOME_V2_BACK_ID]={poster:{...defaults.poster,store:'HOME EXPRESS BASAK',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function homeV2BackCard(index){
 const slots=homeV2BackState().slots,slot=slots[index],group=homeV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function homeV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!homeV2BackArtwork)homeV2BackArtwork=await loadCanvasImage(HOME_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(homeV2BackArtwork,0,0,3508,2480);
 const slots=homeV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 homeV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=homeV2BackCard(index),large=false;
   const seed=homeV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,homeV2BackCard,homeV2BackGroups,homeV2BackClearBoxes[index],homeV2BackArtwork,HOME_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===homeV2BackSeeds[index]?.name){
     const seed=homeV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(homeV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,HOME_V2_BACK_ID);
 homeV2BackGroups.forEach((group,index)=>drawHomeV2BackHeader(ctx,group,index));
 return canvas;
}

function homeV2BackLabel(index){return homeV2BackState().groupNames[index]?.trim()||homeV2BackGroups[index].name}
function drawHomeV2BackHeader(ctx,group,index){
 const label=homeV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,HOME_V2_BACK_ID,index,homeV2BackArtwork,label);
}
function syncHomeV2BackControls(){
 let panel=$('homeV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='homeV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  homeV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='homeV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=80;input.placeholder=group.name;
   input.addEventListener('input',()=>{homeV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{homeV2BackState().groupNames=homeV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==HOME_V2_BACK_ID;
 if(!panel.hidden)homeV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('homeV2BackLabel-'+index);if(document.activeElement!==input)input.value=homeV2BackState().groupNames[index]??group.name});
}
