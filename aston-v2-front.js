// Editable product cards over the supplied Aston Cadiz artwork.
const ASTON_V2_FRONT_ID='aston-cadiz-v2-front';
const ASTON_V2_FRONT_ART=__ASTON_V2_FRONT_ART__;
const astonV2FrontSeeds=__ASTON_V2_FRONT_SEEDS__;
const astonV2FrontGroups=[{"name": "Storage Units", "headerX": 110, "headerY": 703, "headerW": 540, "headerH": 65, "boxes": [[41, 796, 208, 292], [279, 796, 196, 292], [506, 796, 192, 292], [728, 796, 191, 292], [949, 796, 194, 292]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Houseware", "headerX": 110, "headerY": 1134, "headerW": 540, "headerH": 65, "boxes": [[41, 1225, 208, 279], [279, 1225, 196, 279], [506, 1225, 192, 279], [728, 1225, 191, 279], [949, 1225, 194, 279]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 110, "headerY": 1548, "headerW": 900, "headerH": 65, "boxes": [[41, 1638, 208, 252], [279, 1638, 208, 252], [506, 1638, 192, 252], [728, 1638, 191, 252], [949, 1638, 194, 252]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Plasticware", "headerX": 110, "headerY": 1935, "headerW": 540, "headerH": 65, "boxes": [[41, 2025, 208, 250], [279, 2025, 196, 250], [506, 2025, 192, 250], [728, 2025, 191, 250], [949, 2025, 194, 250]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Electric Fan", "headerX": 1410, "headerY": 230, "headerW": 750, "headerH": 90, "boxes": [[1215, 383, 338, 494], [1594, 383, 329, 494], [1965, 383, 332, 494], [1300, 924, 436, 425], [1783, 924, 435, 425]], "photoHeights": [310, 310, 310, 270, 270]}, {"name": "Cookware, Kitchenware & More", "headerX": 1310, "headerY": 1412, "headerW": 930, "headerH": 130, "boxes": [[1219, 1595, 336, 343], [1594, 1595, 329, 343], [1965, 1595, 332, 343], [1300, 1980, 436, 354], [1783, 1980, 435, 354]], "photoHeights": [205, 205, 205, 210, 210]}].map((group,index)=>({...group,items:astonV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const astonV2FrontClearBoxes=[[31, 786, 228, 312], [269, 786, 216, 312], [496, 786, 212, 312], [718, 786, 211, 312], [939, 786, 214, 312], [31, 1215, 228, 299], [269, 1215, 216, 299], [496, 1215, 212, 299], [718, 1215, 211, 299], [939, 1215, 214, 299], [31, 1628, 228, 272], [269, 1628, 228, 272], [496, 1628, 212, 272], [718, 1628, 211, 272], [939, 1628, 214, 272], [31, 2015, 228, 270], [269, 2015, 216, 270], [496, 2015, 212, 270], [718, 2015, 211, 270], [939, 2015, 214, 270], [1205, 373, 358, 514], [1584, 373, 349, 514], [1955, 373, 352, 514], [1290, 914, 456, 445], [1773, 914, 455, 445], [1209, 1585, 356, 363], [1584, 1585, 349, 363], [1955, 1585, 352, 363], [1290, 1970, 456, 374], [1773, 1970, 455, 374]];
let astonV2FrontArtwork=null;
function astonV2FrontState(){
 if(!state.astonV2Front)state.astonV2Front={slots:astonV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.astonV2Front.groupNames))state.astonV2Front.groupNames=astonV2FrontGroups.map(g=>g.name);
 return state.astonV2Front;
}

function seedAstonV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of astonV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 astonV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[ASTON_V2_FRONT_ID] ||= 'Template #2 - ASTON CADIZ - FRONT';
 if(!state.templateSettings[ASTON_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[ASTON_V2_FRONT_ID]={poster:{...defaults.poster,store:'ASTON CADIZ',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function astonV2FrontCard(index){
 const slots=astonV2FrontState().slots,slot=slots[index],group=astonV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function astonV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!astonV2FrontArtwork)astonV2FrontArtwork=await loadCanvasImage(ASTON_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(astonV2FrontArtwork,0,0,3508,2480);
 const slots=astonV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 astonV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=astonV2FrontCard(index),large=groupIndex>=4;
   const seed=astonV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,astonV2FrontCard,astonV2FrontGroups,astonV2FrontClearBoxes[index],astonV2FrontArtwork,ASTON_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===astonV2FrontSeeds[index]?.name){
     const seed=astonV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(astonV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,ASTON_V2_FRONT_ID);
 astonV2FrontGroups.forEach((group,index)=>drawAstonV2FrontHeader(ctx,group,index));
 return canvas;
}

function astonV2FrontLabel(index){return astonV2FrontState().groupNames[index]?.trim()||astonV2FrontGroups[index].name}
function drawAstonV2FrontHeader(ctx,group,index){
 const label=astonV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,ASTON_V2_FRONT_ID,index,astonV2FrontArtwork,label);
}
function syncAstonV2FrontControls(){
 let panel=$('astonV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='astonV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  astonV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='astonV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{astonV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{astonV2FrontState().groupNames=astonV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==ASTON_V2_FRONT_ID;
 if(!panel.hidden)astonV2FrontGroups.forEach((group,index)=>{const input=$('astonV2FrontLabel-'+index);if(document.activeElement!==input)input.value=astonV2FrontState().groupNames[index]??group.name});
}
