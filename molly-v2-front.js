// Editable product cards over the supplied Molly Guindulman artwork.
const MOLLY_V2_FRONT_ID='molly-guindulman-v2-front';
const MOLLY_V2_FRONT_ART=__MOLLY_V2_FRONT_ART__;
const mollyV2FrontSeeds=__MOLLY_V2_FRONT_SEEDS__;
const mollyV2FrontGroups=[{"name": "Storage Units", "headerX": 50, "headerY": 640, "headerW": 670, "headerH": 65, "boxes": [[60, 745, 195, 330], [290, 745, 195, 330], [515, 745, 195, 330], [735, 745, 195, 330], [950, 745, 195, 330]], "photoHeights": [170, 170, 170, 170, 170]}, {"name": "Houseware", "headerX": 50, "headerY": 1130, "headerW": 670, "headerH": 65, "boxes": [[60, 1235, 195, 300], [290, 1235, 195, 300], [515, 1235, 195, 300], [735, 1235, 195, 300], [950, 1235, 195, 300]], "photoHeights": [170, 170, 170, 170, 170]}, {"name": "Kitchenware & Tableware", "headerX": 50, "headerY": 1600, "headerW": 950, "headerH": 65, "boxes": [[60, 1695, 195, 245], [290, 1695, 195, 245], [515, 1695, 195, 245], [735, 1695, 195, 245], [950, 1695, 195, 245]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Plasticware", "headerX": 50, "headerY": 1980, "headerW": 670, "headerH": 65, "boxes": [[60, 2075, 195, 245], [290, 2075, 195, 245], [515, 2075, 195, 245], [735, 2075, 195, 245], [950, 2075, 195, 245]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Electric Fan", "headerX": 1300, "headerY": 225, "headerW": 890, "headerH": 105, "boxes": [[1220, 395, 330, 495], [1595, 395, 315, 495], [1955, 395, 330, 495], [1300, 940, 425, 410], [1775, 940, 425, 410]], "photoHeights": [320, 320, 320, 260, 260]}, {"name": "Cookware, Kitchenware & More", "headerX": 1250, "headerY": 1420, "headerW": 1000, "headerH": 115, "boxes": [[1220, 1610, 330, 340], [1595, 1610, 315, 340], [1955, 1610, 330, 340], [1320, 2000, 405, 360], [1775, 2000, 405, 360]], "photoHeights": [205, 205, 205, 215, 215]}].map((group,index)=>({...group,items:mollyV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let mollyV2FrontArtwork=null;
function mollyV2FrontState(){
 if(!state.mollyV2Front)state.mollyV2Front={slots:mollyV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.mollyV2Front.groupNames))state.mollyV2Front.groupNames=mollyV2FrontGroups.map(g=>g.name);
 return state.mollyV2Front;
}

function seedMollyV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of mollyV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 mollyV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[MOLLY_V2_FRONT_ID] ||= 'Template #2 - MOLLY GUINDULMAN - FRONT';
 if(!state.templateSettings[MOLLY_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[MOLLY_V2_FRONT_ID]={poster:{...defaults.poster,store:'MOLLY GUINDULMAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function mollyV2FrontCard(index){
 const slots=mollyV2FrontState().slots,slot=slots[index],group=mollyV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function mollyV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!mollyV2FrontArtwork)mollyV2FrontArtwork=await loadCanvasImage(MOLLY_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(mollyV2FrontArtwork,0,0,3508,2480);
 const slots=mollyV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 mollyV2FrontGroups.forEach((group,groupIndex)=>{
  drawMollyV2FrontHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=mollyV2FrontCard(index),large=groupIndex>=4;
   const seed=mollyV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,mollyV2FrontCard,mollyV2FrontGroups,null,mollyV2FrontArtwork,MOLLY_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===mollyV2FrontSeeds[index]?.name){
     const seed=mollyV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(mollyV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,MOLLY_V2_FRONT_ID);
 return canvas;
}

function mollyV2FrontLabel(index){return mollyV2FrontState().groupNames[index]?.trim()||mollyV2FrontGroups[index].name}
function drawMollyV2FrontHeader(ctx,group,index){
 if(mollyV2FrontLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#007d80';roundRect(ctx,group.headerX,group.headerY,group.headerW,group.headerH||70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(mollyV2FrontLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(group.headerH||70)/2,group.headerW-30);ctx.restore();
}
function syncMollyV2FrontControls(){
 let panel=$('mollyV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='mollyV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  mollyV2FrontGroups.slice(0,6).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='mollyV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{mollyV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{mollyV2FrontState().groupNames=mollyV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==MOLLY_V2_FRONT_ID;
 if(!panel.hidden)mollyV2FrontGroups.slice(0,6).forEach((group,index)=>{const input=$('mollyV2FrontLabel-'+index);if(document.activeElement!==input)input.value=mollyV2FrontState().groupNames[index]??group.name});
}
