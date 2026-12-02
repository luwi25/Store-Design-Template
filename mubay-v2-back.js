// Editable product cards over the supplied Molly Ubay artwork.
const MUBAY_V2_BACK_ID='molly-ubay-v2-back';
const MUBAY_V2_BACK_ART=__MUBAY_V2_BACK_ART__;
const mubayV2BackSeeds=__MUBAY_V2_BACK_SEEDS__;
const mubayV2BackGroups=[{"name": "Storage Units", "headerX": 45, "headerY": 620, "headerW": 650, "headerH": 65, "boxes": [[50, 710, 195, 325], [280, 710, 195, 325], [505, 710, 195, 325], [725, 710, 195, 325], [940, 710, 195, 325]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Houseware", "headerX": 45, "headerY": 1090, "headerW": 650, "headerH": 65, "boxes": [[50, 1180, 195, 295], [280, 1180, 195, 295], [505, 1180, 195, 295], [725, 1180, 195, 295], [940, 1180, 195, 295]], "photoHeights": [160, 160, 160, 160, 160]}, {"name": "Kitchenware & Tableware", "headerX": 45, "headerY": 1535, "headerW": 955, "headerH": 65, "boxes": [[50, 1630, 195, 250], [280, 1630, 195, 250], [505, 1630, 195, 250], [725, 1630, 195, 250], [940, 1630, 195, 250]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Plasticware", "headerX": 45, "headerY": 1935, "headerW": 650, "headerH": 65, "boxes": [[50, 2020, 195, 260], [280, 2020, 195, 260], [505, 2020, 195, 260], [725, 2020, 195, 260], [940, 2020, 195, 260]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Storage Units", "headerX": 1215, "headerY": 620, "headerW": 650, "headerH": 65, "boxes": [[1220, 710, 195, 325], [1450, 710, 195, 325], [1675, 710, 195, 325], [1895, 710, 195, 325], [2110, 710, 195, 325]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Houseware", "headerX": 1215, "headerY": 1090, "headerW": 650, "headerH": 65, "boxes": [[1220, 1180, 195, 295], [1450, 1180, 195, 295], [1675, 1180, 195, 295], [1895, 1180, 195, 295], [2110, 1180, 195, 295]], "photoHeights": [160, 160, 160, 160, 160]}, {"name": "Kitchenware & Tableware", "headerX": 1215, "headerY": 1535, "headerW": 955, "headerH": 65, "boxes": [[1220, 1630, 195, 250], [1450, 1630, 195, 250], [1675, 1630, 195, 250], [1895, 1630, 195, 250], [2110, 1630, 195, 250]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Electric Fan", "headerX": 1215, "headerY": 1935, "headerW": 650, "headerH": 65, "boxes": [[1220, 2020, 195, 260], [1450, 2020, 195, 260], [1675, 2020, 195, 260], [1895, 2020, 195, 260], [2110, 2020, 195, 260]], "photoHeights": [140, 140, 140, 140, 140]}].map((group,index)=>({...group,items:mubayV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let mubayV2BackArtwork=null;
function mubayV2BackState(){
 if(!state.mubayV2Back)state.mubayV2Back={slots:mubayV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.mubayV2Back.groupNames))state.mubayV2Back.groupNames=mubayV2BackGroups.map(g=>g.name);
 return state.mubayV2Back;
}

function seedMubayV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of mubayV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 mubayV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[MUBAY_V2_BACK_ID] ||= 'Template #2 - MOLLY UBAY - BACK';
 if(!state.templateSettings[MUBAY_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[MUBAY_V2_BACK_ID]={poster:{...defaults.poster,store:'MOLLY UBAY',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function mubayV2BackCard(index){
 const slots=mubayV2BackState().slots,slot=slots[index],group=mubayV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function mubayV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!mubayV2BackArtwork)mubayV2BackArtwork=await loadCanvasImage(MUBAY_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(mubayV2BackArtwork,0,0,3508,2480);
 const slots=mubayV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 mubayV2BackGroups.forEach((group,groupIndex)=>{
  drawMubayV2BackHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=mubayV2BackCard(index),large=false;
   const seed=mubayV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,mubayV2BackCard,mubayV2BackGroups,null,mubayV2BackArtwork,MUBAY_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===mubayV2BackSeeds[index]?.name){
     const seed=mubayV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(mubayV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,MUBAY_V2_BACK_ID);
 return canvas;
}

function mubayV2BackLabel(index){return mubayV2BackState().groupNames[index]?.trim()||mubayV2BackGroups[index].name}
function drawMubayV2BackHeader(ctx,group,index){
 if(mubayV2BackLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#bd161e';roundRect(ctx,group.headerX,group.headerY,group.headerW,70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(mubayV2BackLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(35),group.headerW-30);ctx.restore();
}
function syncMubayV2BackControls(){
 let panel=$('mubayV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='mubayV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  mubayV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='mubayV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{mubayV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{mubayV2BackState().groupNames=mubayV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==MUBAY_V2_BACK_ID;
 if(!panel.hidden)mubayV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('mubayV2BackLabel-'+index);if(document.activeElement!==input)input.value=mubayV2BackState().groupNames[index]??group.name});
}
