// Editable product cards over the supplied Weldon Carcar artwork.
const CARCAR_V2_FRONT_ID='weldon-carcar-v2-front';
const CARCAR_V2_FRONT_ART=__CARCAR_V2_FRONT_ART__;
const carcarV2FrontSeeds=__CARCAR_V2_FRONT_SEEDS__;
const carcarV2FrontGroups=[{"name": "Storage Units", "headerX": 30, "headerY": 645, "headerW": 1080, "boxes": [[45, 735, 195, 220], [270, 735, 195, 220], [490, 735, 195, 220], [715, 735, 195, 220], [940, 735, 195, 220]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Houseware", "headerX": 30, "headerY": 995, "headerW": 1080, "boxes": [[45, 1080, 195, 200], [270, 1080, 195, 200], [490, 1080, 195, 200], [715, 1080, 195, 200], [940, 1080, 195, 200]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Kitchenware & Tableware", "headerX": 30, "headerY": 1320, "headerW": 1080, "boxes": [[45, 1400, 195, 195], [270, 1400, 195, 195], [490, 1400, 195, 195], [715, 1400, 195, 195], [940, 1400, 195, 195]], "photoHeights": [105, 105, 105, 105, 105]}, {"name": "Electric Fan", "headerX": 30, "headerY": 1640, "headerW": 1080, "boxes": [[45, 1720, 195, 200], [270, 1720, 195, 200], [490, 1720, 195, 200], [715, 1720, 195, 200], [940, 1720, 195, 200]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Plasticware", "headerX": 30, "headerY": 1960, "headerW": 1080, "boxes": [[45, 2045, 195, 190], [270, 2045, 195, 190], [490, 2045, 195, 190], [715, 2045, 195, 190], [940, 2045, 195, 190]], "photoHeights": [100, 100, 100, 100, 100]}, {"name": "Electric Fan", "headerX": 1250, "headerY": 170, "headerW": 1000, "headerH": 100, "boxes": [[1215, 350, 325, 400], [1590, 350, 325, 400], [1965, 350, 325, 400], [1305, 805, 410, 355], [1780, 805, 415, 355]], "photoHeights": [260, 260, 260, 225, 225]}, {"name": "Plasticware, Kitchenware, Cookware & More!", "headerX": 1510, "headerY": 1275, "headerW": 760, "headerH": 250, "boxes": [[1220, 1585, 325, 305], [1590, 1585, 325, 305], [1965, 1585, 325, 305], [1265, 1930, 460, 330], [1775, 1930, 460, 330]], "photoHeights": [180, 180, 180, 205, 205]}].map((group,index)=>({...group,items:carcarV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let carcarV2FrontArtwork=null;
function carcarV2FrontState(){
 if(!state.carcarV2Front)state.carcarV2Front={slots:carcarV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.carcarV2Front.groupNames))state.carcarV2Front.groupNames=carcarV2FrontGroups.map(g=>g.name);
 return state.carcarV2Front;
}

function seedCarcarV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of carcarV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 carcarV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[CARCAR_V2_FRONT_ID] ||= 'Template #2 - WELDON CARCAR - FRONT';
 if(!state.templateSettings[CARCAR_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[CARCAR_V2_FRONT_ID]={poster:{...defaults.poster,store:'WELDON CARCAR',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function carcarV2FrontCard(index){
 const slots=carcarV2FrontState().slots,slot=slots[index],group=carcarV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function carcarV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!carcarV2FrontArtwork)carcarV2FrontArtwork=await loadCanvasImage(CARCAR_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(carcarV2FrontArtwork,0,0,3508,2480);
 const slots=carcarV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 carcarV2FrontGroups.forEach((group,groupIndex)=>{
  drawCarcarV2FrontHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=carcarV2FrontCard(index),large=groupIndex>=5;
   const seed=carcarV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,carcarV2FrontCard,carcarV2FrontGroups,null,carcarV2FrontArtwork,CARCAR_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===carcarV2FrontSeeds[index]?.name){
     const seed=carcarV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(carcarV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
    }
    if(im){
     const scale=Math.min((b.w-16)/im.width,photoH/im.height);
     ctx.save();roundRect(ctx,b.x+8,b.y+7,b.w-16,photoH,10);ctx.clip();
     ctx.drawImage(im,b.x+(b.w-im.width*scale)/2,b.y+7+(photoH-im.height*scale)/2,im.width*scale,im.height*scale);ctx.restore();
    }
    ctx.textAlign='center';ctx.fillStyle='#080808';ctx.font=`800 ${size}px Outfit, Arial, sans-serif`;
    lines.forEach((line,i)=>ctx.fillText(line,b.x+b.w/2,nameBaseline+i*lineHeight,b.w-20));
    if(product){ctx.fillStyle='#d00000';ctx.font=`800 ${priceSize}px Outfit, Arial, sans-serif`;ctx.fillStyle='#d00000';ctx.fillText(Number(product.price)>0?money(salePrice(product,slot)):'\u20b10.00',b.x+b.w/2,priceBaseline,b.w-20)}
   }
   ctx.restore();
  }
 });
 restoreVersion2CardBorders(ctx,CARCAR_V2_FRONT_ID);
 return canvas;
}

function carcarV2FrontLabel(index){return carcarV2FrontState().groupNames[index]?.trim()||carcarV2FrontGroups[index].name}
function drawCarcarV2FrontHeader(ctx,group,index){
 if(carcarV2FrontLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#a60000';roundRect(ctx,group.headerX,group.headerY,group.headerW,group.headerH||70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(carcarV2FrontLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(group.headerH||70)/2,group.headerW-30);ctx.restore();
}
function syncCarcarV2FrontControls(){
 let panel=$('carcarV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='carcarV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  carcarV2FrontGroups.slice(0,7).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='carcarV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{carcarV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{carcarV2FrontState().groupNames=carcarV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==CARCAR_V2_FRONT_ID;
 if(!panel.hidden)carcarV2FrontGroups.slice(0,7).forEach((group,index)=>{const input=$('carcarV2FrontLabel-'+index);if(document.activeElement!==input)input.value=carcarV2FrontState().groupNames[index]??group.name});
}
