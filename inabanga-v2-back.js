// Editable product cards over the supplied Wester Inabanga artwork.
const INABANGA_V2_BACK_ID='wester-inabanga-v2-back';
const INABANGA_V2_BACK_ART=__INABANGA_V2_BACK_ART__;
const inabangaV2BackSeeds=__INABANGA_V2_BACK_SEEDS__;
const inabangaV2BackGroups=[{"name": "Storage Units", "headerX": 45, "headerY": 450, "headerW": 680, "headerH": 85, "boxes": [[65, 550, 335, 380], [455, 550, 305, 380], [810, 550, 305, 380]], "photoHeights": [210, 210, 210]}, {"name": "Houseware", "headerX": 45, "headerY": 965, "headerW": 680, "headerH": 85, "boxes": [[65, 1050, 335, 300], [455, 1050, 305, 300], [810, 1050, 305, 300]], "photoHeights": [155, 155, 155]}, {"name": "Kitchenware", "headerX": 45, "headerY": 1380, "headerW": 680, "headerH": 85, "boxes": [[65, 1465, 335, 260], [455, 1465, 305, 260], [810, 1465, 305, 260]], "photoHeights": [135, 135, 135]}, {"name": "Electric Fans", "headerX": 45, "headerY": 1750, "headerW": 680, "headerH": 85, "boxes": [[65, 1830, 335, 245], [455, 1830, 305, 245], [810, 1830, 305, 245]], "photoHeights": [130, 130, 130]}, {"name": "Plasticware", "headerX": 45, "headerY": 2100, "headerW": 680, "headerH": 85, "boxes": [[65, 2170, 335, 230], [455, 2170, 305, 230], [810, 2170, 305, 230]], "photoHeights": [115, 115, 115]}, {"name": "Storage Units", "headerX": 1215, "headerY": 450, "headerW": 680, "headerH": 85, "boxes": [[1235, 550, 335, 380], [1625, 550, 305, 380], [1980, 550, 305, 380]], "photoHeights": [210, 210, 210]}, {"name": "Houseware", "headerX": 1215, "headerY": 965, "headerW": 680, "headerH": 85, "boxes": [[1235, 1050, 335, 300], [1625, 1050, 305, 300], [1980, 1050, 305, 300]], "photoHeights": [155, 155, 155]}, {"name": "Tableware", "headerX": 1215, "headerY": 1380, "headerW": 680, "headerH": 85, "boxes": [[1235, 1465, 335, 260], [1625, 1465, 305, 260], [1980, 1465, 305, 260]], "photoHeights": [135, 135, 135]}, {"name": "Electric Fans", "headerX": 1215, "headerY": 1750, "headerW": 680, "headerH": 85, "boxes": [[1235, 1830, 335, 245], [1625, 1830, 305, 245], [1980, 1830, 305, 245]], "photoHeights": [130, 130, 130]}, {"name": "Plasticware", "headerX": 1215, "headerY": 2100, "headerW": 680, "headerH": 85, "boxes": [[1235, 2170, 335, 230], [1625, 2170, 305, 230], [1980, 2170, 305, 230]], "photoHeights": [115, 115, 115]}].map((group,index)=>({...group,items:inabangaV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const inabangaV2BackClearBoxes=[[50, 535, 375, 405], [430, 535, 355, 405], [790, 535, 345, 405], [50, 1035, 375, 320], [430, 1035, 355, 320], [790, 1035, 345, 320], [50, 1445, 375, 285], [430, 1445, 355, 285], [790, 1445, 345, 285], [50, 1815, 375, 265], [430, 1815, 355, 265], [790, 1815, 345, 265], [50, 2150, 375, 260], [430, 2150, 355, 260], [790, 2150, 345, 260], [1220, 535, 375, 405], [1600, 535, 355, 405], [1960, 535, 345, 405], [1220, 1035, 375, 320], [1600, 1035, 355, 320], [1960, 1035, 345, 320], [1220, 1445, 375, 285], [1600, 1445, 355, 285], [1960, 1445, 345, 285], [1220, 1815, 375, 265], [1600, 1815, 355, 265], [1960, 1815, 345, 265], [1220, 2150, 375, 260], [1600, 2150, 355, 260], [1960, 2150, 345, 260]];
let inabangaV2BackArtwork=null;
function inabangaV2BackState(){
 if(!state.inabangaV2Back)state.inabangaV2Back={slots:inabangaV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.inabangaV2Back.groupNames))state.inabangaV2Back.groupNames=inabangaV2BackGroups.map(g=>g.name);
 return state.inabangaV2Back;
}

function seedInabangaV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of inabangaV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 inabangaV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[INABANGA_V2_BACK_ID] ||= 'Template #2 - WESTER INABANGA - BACK';
 if(!state.templateSettings[INABANGA_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[INABANGA_V2_BACK_ID]={poster:{...defaults.poster,store:'WESTER INABANGA',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function inabangaV2BackCard(index){
 const slots=inabangaV2BackState().slots,slot=slots[index],group=inabangaV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function inabangaV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!inabangaV2BackArtwork)inabangaV2BackArtwork=await loadCanvasImage(INABANGA_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(inabangaV2BackArtwork,0,0,3508,2480);
 const slots=inabangaV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 inabangaV2BackGroups.forEach((group,groupIndex)=>{
  drawInabangaV2BackHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=inabangaV2BackCard(index),large=false;
   const seed=inabangaV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,inabangaV2BackCard,inabangaV2BackGroups,inabangaV2BackClearBoxes[index],inabangaV2BackArtwork,INABANGA_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:38)*textScale('name',slot));
    const priceSize=(large?60:55)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===inabangaV2BackSeeds[index]?.name){
     const seed=inabangaV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(inabangaV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,INABANGA_V2_BACK_ID);
 return canvas;
}

function inabangaV2BackLabel(index){return inabangaV2BackState().groupNames[index]?.trim()||inabangaV2BackGroups[index].name}
function drawInabangaV2BackHeader(ctx,group,index){
 if(inabangaV2BackLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#800020';roundRect(ctx,group.headerX,group.headerY,group.headerW,70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(inabangaV2BackLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(35),group.headerW-30);ctx.restore();
}
function syncInabangaV2BackControls(){
 let panel=$('inabangaV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='inabangaV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  inabangaV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='inabangaV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{inabangaV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{inabangaV2BackState().groupNames=inabangaV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==INABANGA_V2_BACK_ID;
 if(!panel.hidden)inabangaV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('inabangaV2BackLabel-'+index);if(document.activeElement!==input)input.value=inabangaV2BackState().groupNames[index]??group.name});
}
