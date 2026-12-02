// Editable product cards over the supplied Amikka Calape artwork.
const AMIKKA_V2_FRONT_ID='amikka-calape-v2-front';
const AMIKKA_V2_FRONT_ART=__AMIKKA_V2_FRONT_ART__;
const amikkaV2FrontSeeds=__AMIKKA_V2_FRONT_SEEDS__;
const amikkaV2FrontGroups=[{"name": "Storage Units", "headerX": 45, "headerY": 665, "headerW": 690, "headerH": 60, "boxes": [[50, 760, 195, 320], [280, 760, 195, 320], [505, 760, 195, 320], [735, 760, 195, 320], [950, 760, 195, 320]], "photoHeights": [165, 165, 165, 165, 165]}, {"name": "Houseware", "headerX": 45, "headerY": 1140, "headerW": 690, "headerH": 60, "boxes": [[50, 1230, 195, 285], [280, 1230, 195, 285], [505, 1230, 195, 285], [735, 1230, 195, 285], [950, 1230, 195, 285]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 45, "headerY": 1570, "headerW": 950, "headerH": 60, "boxes": [[50, 1660, 195, 245], [280, 1660, 195, 245], [505, 1660, 195, 245], [735, 1660, 195, 245], [950, 1660, 195, 245]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Plasticware", "headerX": 45, "headerY": 1965, "headerW": 690, "headerH": 60, "boxes": [[50, 2050, 195, 250], [280, 2050, 195, 250], [505, 2050, 195, 250], [735, 2050, 195, 250], [950, 2050, 195, 250]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Electric Fan", "headerX": 1270, "headerY": 225, "headerW": 970, "headerH": 100, "boxes": [[1220, 380, 320, 490], [1595, 380, 320, 490], [1960, 380, 320, 490], [1300, 920, 425, 405], [1790, 920, 425, 405]], "photoHeights": [315, 315, 315, 260, 260]}, {"name": "Cookware, Kitchenware & More", "headerX": 1240, "headerY": 1400, "headerW": 1020, "headerH": 110, "boxes": [[1220, 1580, 330, 335], [1595, 1580, 315, 335], [1960, 1580, 325, 335], [1310, 1970, 420, 360], [1790, 1970, 405, 360]], "photoHeights": [205, 205, 205, 215, 215]}].map((group,index)=>({...group,items:amikkaV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let amikkaV2FrontArtwork=null;
function amikkaV2FrontState(){
 if(!state.amikkaV2Front)state.amikkaV2Front={slots:amikkaV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.amikkaV2Front.groupNames))state.amikkaV2Front.groupNames=amikkaV2FrontGroups.map(g=>g.name);
 return state.amikkaV2Front;
}

function seedAmikkaV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of amikkaV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 amikkaV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[AMIKKA_V2_FRONT_ID] ||= 'Template #2 - AMIKKA CALAPE - FRONT';
 if(!state.templateSettings[AMIKKA_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[AMIKKA_V2_FRONT_ID]={poster:{...defaults.poster,store:'AMIKKA CALAPE',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function amikkaV2FrontCard(index){
 const slots=amikkaV2FrontState().slots,slot=slots[index],group=amikkaV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function amikkaV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!amikkaV2FrontArtwork)amikkaV2FrontArtwork=await loadCanvasImage(AMIKKA_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(amikkaV2FrontArtwork,0,0,3508,2480);
 const slots=amikkaV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 amikkaV2FrontGroups.forEach((group,groupIndex)=>{
  drawAmikkaV2FrontHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=amikkaV2FrontCard(index),large=groupIndex>=4;
   const seed=amikkaV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,amikkaV2FrontCard,amikkaV2FrontGroups,null,amikkaV2FrontArtwork,AMIKKA_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===amikkaV2FrontSeeds[index]?.name){
     const seed=amikkaV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(amikkaV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,AMIKKA_V2_FRONT_ID);
 return canvas;
}

function amikkaV2FrontLabel(index){return amikkaV2FrontState().groupNames[index]?.trim()||amikkaV2FrontGroups[index].name}
function drawAmikkaV2FrontHeader(ctx,group,index){
 if(amikkaV2FrontLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle=index>=4?'#303234':'#bd161e';roundRect(ctx,group.headerX,group.headerY,group.headerW,group.headerH||70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(amikkaV2FrontLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(group.headerH||70)/2,group.headerW-30);ctx.restore();
}
function syncAmikkaV2FrontControls(){
 let panel=$('amikkaV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='amikkaV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  amikkaV2FrontGroups.slice(0,6).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='amikkaV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{amikkaV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{amikkaV2FrontState().groupNames=amikkaV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==AMIKKA_V2_FRONT_ID;
 if(!panel.hidden)amikkaV2FrontGroups.slice(0,6).forEach((group,index)=>{const input=$('amikkaV2FrontLabel-'+index);if(document.activeElement!==input)input.value=amikkaV2FrontState().groupNames[index]??group.name});
}
