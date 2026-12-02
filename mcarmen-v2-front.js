// Editable product cards over the supplied Molly Carmen artwork.
const MCARMEN_V2_FRONT_ID='molly-carmen-v2-front';
const MCARMEN_V2_FRONT_ART=__MCARMEN_V2_FRONT_ART__;
const mcarmenV2FrontSeeds=__MCARMEN_V2_FRONT_SEEDS__;
const mcarmenV2FrontGroups=[{"name": "Storage Units", "headerX": 60, "headerY": 555, "headerW": 550, "headerH": 65, "boxes": [[60, 650, 195, 315], [285, 650, 195, 315], [510, 650, 195, 315], [735, 650, 195, 315], [950, 650, 195, 315]], "photoHeights": [165, 165, 165, 165, 165]}, {"name": "Houseware", "headerX": 60, "headerY": 1015, "headerW": 550, "headerH": 65, "boxes": [[60, 1105, 195, 290], [285, 1105, 195, 290], [510, 1105, 195, 290], [735, 1105, 195, 290], [950, 1105, 195, 290]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Kitchenware & Tableware", "headerX": 60, "headerY": 1450, "headerW": 870, "headerH": 65, "boxes": [[60, 1530, 195, 250], [285, 1530, 195, 250], [510, 1530, 195, 250], [735, 1530, 195, 250], [950, 1530, 195, 250]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Electric Fan", "headerX": 60, "headerY": 1825, "headerW": 550, "headerH": 65, "boxes": [[60, 1900, 195, 235], [285, 1900, 195, 235], [510, 1900, 195, 235], [735, 1900, 195, 235], [950, 1900, 195, 235]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Plasticware", "headerX": 60, "headerY": 2165, "headerW": 550, "headerH": 65, "boxes": [[60, 2240, 195, 200], [285, 2240, 195, 200], [510, 2240, 195, 200], [735, 2240, 195, 200], [950, 2240, 195, 200]], "photoHeights": [100, 100, 100, 100, 100]}, {"name": "Electric Fan", "headerX": 1350, "headerY": 180, "headerW": 800, "headerH": 90, "boxes": [[1220, 335, 315, 545], [1595, 335, 315, 545], [1970, 335, 315, 545], [1220, 925, 510, 485], [1775, 925, 510, 485]], "photoHeights": [365, 365, 365, 325, 325]}, {"name": "Cookware, Kitchenware & More", "headerX": 1240, "headerY": 1470, "headerW": 1020, "headerH": 120, "boxes": [[1210, 1640, 345, 330], [1590, 1640, 330, 330], [1960, 1640, 330, 330], [1220, 2010, 505, 360], [1775, 2010, 505, 360]], "photoHeights": [200, 200, 200, 220, 220]}].map((group,index)=>({...group,items:mcarmenV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let mcarmenV2FrontArtwork=null;
function mcarmenV2FrontState(){
 if(!state.mcarmenV2Front)state.mcarmenV2Front={slots:mcarmenV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.mcarmenV2Front.groupNames))state.mcarmenV2Front.groupNames=mcarmenV2FrontGroups.map(g=>g.name);
 return state.mcarmenV2Front;
}

function seedMcarmenV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of mcarmenV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 mcarmenV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[MCARMEN_V2_FRONT_ID] ||= 'Template #2 - MOLLY CARMEN - FRONT';
 if(!state.templateSettings[MCARMEN_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[MCARMEN_V2_FRONT_ID]={poster:{...defaults.poster,store:'MOLLY CARMEN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function mcarmenV2FrontCard(index){
 const slots=mcarmenV2FrontState().slots,slot=slots[index],group=mcarmenV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function mcarmenV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!mcarmenV2FrontArtwork)mcarmenV2FrontArtwork=await loadCanvasImage(MCARMEN_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(mcarmenV2FrontArtwork,0,0,3508,2480);
 const slots=mcarmenV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 mcarmenV2FrontGroups.forEach((group,groupIndex)=>{
  drawMcarmenV2FrontHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=mcarmenV2FrontCard(index),large=groupIndex>=5;
   const seed=mcarmenV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,mcarmenV2FrontCard,mcarmenV2FrontGroups,null,mcarmenV2FrontArtwork,MCARMEN_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===mcarmenV2FrontSeeds[index]?.name){
     const seed=mcarmenV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(mcarmenV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,MCARMEN_V2_FRONT_ID);
 return canvas;
}

function mcarmenV2FrontLabel(index){return mcarmenV2FrontState().groupNames[index]?.trim()||mcarmenV2FrontGroups[index].name}
function drawMcarmenV2FrontHeader(ctx,group,index){
 if(mcarmenV2FrontLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#bd161e';roundRect(ctx,group.headerX,group.headerY,group.headerW,group.headerH||70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(mcarmenV2FrontLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(group.headerH||70)/2,group.headerW-30);ctx.restore();
}
function syncMcarmenV2FrontControls(){
 let panel=$('mcarmenV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='mcarmenV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  mcarmenV2FrontGroups.slice(0,7).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='mcarmenV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{mcarmenV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{mcarmenV2FrontState().groupNames=mcarmenV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==MCARMEN_V2_FRONT_ID;
 if(!panel.hidden)mcarmenV2FrontGroups.slice(0,7).forEach((group,index)=>{const input=$('mcarmenV2FrontLabel-'+index);if(document.activeElement!==input)input.value=mcarmenV2FrontState().groupNames[index]??group.name});
}
