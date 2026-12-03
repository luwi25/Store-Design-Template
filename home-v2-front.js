// Editable product cards over the supplied Home Express Basak artwork.
const HOME_V2_FRONT_ID='home-v2-front';
const HOME_V2_FRONT_ART=__HOME_V2_FRONT_ART__;
const homeV2FrontSeeds=__HOME_V2_FRONT_SEEDS__;
const homeV2FrontGroups=[{"name": "Storage Units", "headerX": 100, "headerY": 710, "headerW": 500, "headerH": 70, "boxes": [[55, 813, 213, 323], [292, 813, 203, 323], [519, 813, 188, 323], [731, 813, 196, 323], [951, 813, 177, 323]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Houseware", "headerX": 100, "headerY": 1198, "headerW": 500, "headerH": 70, "boxes": [[55, 1292, 213, 308], [292, 1292, 203, 308], [519, 1292, 188, 308], [731, 1292, 196, 308], [951, 1292, 177, 308]], "photoHeights": [176, 176, 176, 176, 176]}, {"name": "Kitchenware & Tableware", "headerX": 100, "headerY": 1655, "headerW": 800, "headerH": 70, "boxes": [[55, 1754, 213, 251], [292, 1754, 203, 251], [519, 1754, 188, 251], [731, 1754, 196, 251], [951, 1754, 177, 251]], "photoHeights": [135, 135, 135, 135, 135]}, {"name": "Plasticware", "headerX": 100, "headerY": 2049, "headerW": 500, "headerH": 70, "boxes": [[55, 2145, 213, 245], [292, 2145, 203, 245], [519, 2145, 188, 245], [731, 2145, 196, 245], [951, 2145, 177, 245]], "photoHeights": [137, 137, 137, 137, 137]}, {"name": "Electric Fan", "headerX": 1440, "headerY": 178, "headerW": 720, "headerH": 108, "boxes": [[1232, 357, 321, 499], [1594, 357, 319, 499], [1953, 357, 326, 499], [1294, 900, 443, 427], [1792, 900, 457, 427]], "photoHeights": [330, 330, 330, 275, 275]}, {"name": "Cookware, Kitchenware & More", "headerX": 1330, "headerY": 1400, "headerW": 875, "headerH": 150, "boxes": [[1231, 1595, 324, 351], [1592, 1595, 319, 351], [1952, 1595, 326, 351], [1328, 1992, 404, 369], [1794, 1992, 404, 369]], "photoHeights": [205, 205, 205, 230, 230]}].map((group,index)=>({...group,items:homeV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const homeV2FrontClearBoxes=[[45, 803, 233, 343], [282, 803, 223, 343], [509, 803, 208, 343], [721, 803, 216, 343], [941, 803, 197, 343], [45, 1282, 233, 328], [282, 1282, 223, 328], [509, 1282, 208, 328], [721, 1282, 216, 328], [941, 1282, 197, 328], [45, 1744, 233, 271], [282, 1744, 223, 271], [509, 1744, 208, 271], [721, 1744, 216, 271], [941, 1744, 197, 271], [45, 2135, 233, 265], [282, 2135, 223, 265], [509, 2135, 208, 265], [721, 2135, 216, 265], [941, 2135, 197, 265], [1222, 347, 341, 519], [1584, 347, 339, 519], [1943, 347, 346, 519], [1284, 890, 463, 447], [1782, 890, 477, 447], [1221, 1585, 344, 371], [1582, 1585, 339, 371], [1942, 1585, 346, 371], [1318, 1982, 424, 389], [1784, 1982, 424, 389]];
let homeV2FrontArtwork=null;
function homeV2FrontState(){
 if(state.homeV2Front&&state.homeV2Front.artworkRevision!==20261203){
  state.homeV2PreviousLayouts ||= {};
  state.homeV2PreviousLayouts['home-v2-front'] ||= structuredClone(state.homeV2Front);
  delete state.homeV2Front;
  state.templateVisibility ||= {};state.templateVisibility['home-v2-front']=true;
 }
 if(!state.homeV2Front)state.homeV2Front={slots:homeV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.homeV2Front.groupNames))state.homeV2Front.groupNames=homeV2FrontGroups.map(g=>g.name);
 state.homeV2Front.artworkRevision=20261203;
 return state.homeV2Front;
}

function seedHomeV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of homeV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 homeV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[HOME_V2_FRONT_ID] ||= 'Template #3 - HOME EXPRESS BASAK - FRONT';
 if(!state.templateSettings[HOME_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[HOME_V2_FRONT_ID]={poster:{...defaults.poster,store:'HOME EXPRESS BASAK',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function homeV2FrontCard(index){
 const slots=homeV2FrontState().slots,slot=slots[index],group=homeV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function homeV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!homeV2FrontArtwork)homeV2FrontArtwork=await loadCanvasImage(HOME_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(homeV2FrontArtwork,0,0,3508,2480);
 const slots=homeV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 homeV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=homeV2FrontCard(index),large=groupIndex>=4;
   const seed=homeV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,homeV2FrontCard,homeV2FrontGroups,homeV2FrontClearBoxes[index],homeV2FrontArtwork,HOME_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===homeV2FrontSeeds[index]?.name){
     const seed=homeV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(homeV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,HOME_V2_FRONT_ID);
 homeV2FrontGroups.forEach((group,index)=>drawHomeV2FrontHeader(ctx,group,index));
 return canvas;
}

function homeV2FrontLabel(index){return homeV2FrontState().groupNames[index]?.trim()||homeV2FrontGroups[index].name}
function drawHomeV2FrontHeader(ctx,group,index){
 const label=homeV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,HOME_V2_FRONT_ID,index,homeV2FrontArtwork,label);
}
function syncHomeV2FrontControls(){
 let panel=$('homeV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='homeV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  homeV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='homeV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=80;input.placeholder=group.name;
   input.addEventListener('input',()=>{homeV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{homeV2FrontState().groupNames=homeV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==HOME_V2_FRONT_ID;
 if(!panel.hidden)homeV2FrontGroups.forEach((group,index)=>{const input=$('homeV2FrontLabel-'+index);if(document.activeElement!==input)input.value=homeV2FrontState().groupNames[index]??group.name});
}
