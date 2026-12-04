// Editable product cards over the supplied Yume Silay artwork.
const YUME_V2_FRONT_ID='yume-silay-v2-front';
const YUME_V2_FRONT_ART=__YUME_V2_FRONT_ART__;
const yumeV2FrontSeeds=__YUME_V2_FRONT_SEEDS__;
const yumeV2FrontGroups=[{"name": "Storage Units", "headerX": 110, "headerY": 630, "headerW": 580, "headerH": 62, "boxes": [[46, 728, 209, 321], [284, 727, 194, 321], [507, 728, 190, 321], [726, 728, 187, 321], [941, 728, 190, 321]], "photoHeights": [180, 180, 180, 180, 180]}, {"name": "Houseware", "headerX": 110, "headerY": 1105, "headerW": 580, "headerH": 62, "boxes": [[44, 1197, 209, 279], [283, 1197, 197, 278], [510, 1196, 190, 279], [729, 1196, 192, 279], [950, 1196, 189, 278]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Kitchenware & Tableware", "headerX": 110, "headerY": 1532, "headerW": 900, "headerH": 62, "boxes": [[47, 1619, 207, 267], [284, 1619, 200, 267], [512, 1619, 195, 267], [735, 1619, 188, 267], [951, 1619, 191, 267]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Plasticware", "headerX": 110, "headerY": 1940, "headerW": 580, "headerH": 62, "boxes": [[50, 2025, 206, 245], [286, 2025, 195, 245], [511, 2025, 191, 245], [732, 2025, 191, 245], [953, 2025, 188, 245]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Electric Fan", "headerX": 1410, "headerY": 176, "headerW": 735, "headerH": 85, "boxes": [[1218, 322, 326, 495], [1590, 322, 322, 495], [1958, 322, 328, 495], [1280, 875, 446, 411], [1777, 875, 449, 411]], "photoHeights": [330, 330, 330, 265, 265]}, {"name": "Cookware, Kitchenware & More", "headerX": 1310, "headerY": 1380, "headerW": 900, "headerH": 113, "boxes": [[1217, 1545, 336, 354], [1591, 1545, 323, 354], [1954, 1546, 332, 353], [1305, 1964, 422, 355], [1777, 1964, 424, 355]], "photoHeights": [220, 220, 220, 220, 220]}].map((group,index)=>({...group,items:yumeV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const yumeV2FrontClearBoxes=[[36, 718, 229, 341], [274, 717, 214, 341], [497, 718, 210, 341], [716, 718, 207, 341], [931, 718, 210, 341], [34, 1187, 229, 299], [273, 1187, 217, 298], [500, 1186, 210, 299], [719, 1186, 212, 299], [940, 1186, 209, 298], [37, 1609, 227, 287], [274, 1609, 220, 287], [502, 1609, 215, 287], [725, 1609, 208, 287], [941, 1609, 211, 287], [40, 2015, 226, 265], [276, 2015, 215, 265], [501, 2015, 211, 265], [722, 2015, 211, 265], [943, 2015, 208, 265], [1208, 312, 346, 515], [1580, 312, 342, 515], [1948, 312, 348, 515], [1270, 865, 466, 431], [1767, 865, 469, 431], [1207, 1535, 356, 374], [1581, 1535, 343, 374], [1944, 1536, 352, 373], [1295, 1954, 442, 375], [1767, 1954, 444, 375]];
let yumeV2FrontArtwork=null;
function yumeV2FrontState(){
 if(!state.yumeV2Front)state.yumeV2Front={slots:yumeV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.yumeV2Front.groupNames))state.yumeV2Front.groupNames=yumeV2FrontGroups.map(g=>g.name);
 return state.yumeV2Front;
}

function seedYumeV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of yumeV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 yumeV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[YUME_V2_FRONT_ID] ||= 'Template #2 - YUME SILAY - FRONT';
 if(!state.templateSettings[YUME_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[YUME_V2_FRONT_ID]={poster:{...defaults.poster,store:'YUME SILAY',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function yumeV2FrontCard(index){
 const slots=yumeV2FrontState().slots,slot=slots[index],group=yumeV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function yumeV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!yumeV2FrontArtwork)yumeV2FrontArtwork=await loadCanvasImage(YUME_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(yumeV2FrontArtwork,0,0,3508,2480);
 const slots=yumeV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 yumeV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=yumeV2FrontCard(index),large=groupIndex>=4;
   const seed=yumeV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,yumeV2FrontCard,yumeV2FrontGroups,yumeV2FrontClearBoxes[index],yumeV2FrontArtwork,YUME_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===yumeV2FrontSeeds[index]?.name){
     const seed=yumeV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(yumeV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,YUME_V2_FRONT_ID);
 yumeV2FrontGroups.forEach((group,index)=>drawYumeV2FrontHeader(ctx,group,index));
 return canvas;
}

function yumeV2FrontLabel(index){return yumeV2FrontState().groupNames[index]?.trim()||yumeV2FrontGroups[index].name}
function drawYumeV2FrontHeader(ctx,group,index){
 const label=yumeV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,YUME_V2_FRONT_ID,index,yumeV2FrontArtwork,label);
}
function syncYumeV2FrontControls(){
 let panel=$('yumeV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='yumeV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  yumeV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='yumeV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{yumeV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{yumeV2FrontState().groupNames=yumeV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==YUME_V2_FRONT_ID;
 if(!panel.hidden)yumeV2FrontGroups.forEach((group,index)=>{const input=$('yumeV2FrontLabel-'+index);if(document.activeElement!==input)input.value=yumeV2FrontState().groupNames[index]??group.name});
}
