// Editable product cards over the supplied One Plus Clarin artwork.
const CLARIN_V2_BACK_ID='oneplus-clarin-v2-back';
const CLARIN_V2_BACK_ART=__CLARIN_V2_BACK_ART__;
const clarinV2BackSeeds=__CLARIN_V2_BACK_SEEDS__;
const clarinV2BackGroups=[{"name": "Storage Units", "headerX": 45, "headerY": 595, "headerW": 585, "headerH": 65, "boxes": [[45, 680, 200, 315], [280, 680, 200, 315], [505, 680, 200, 315], [730, 680, 200, 315], [950, 680, 200, 315]], "photoHeights": [170, 170, 170, 170, 170]}, {"name": "Houseware", "headerX": 45, "headerY": 1040, "headerW": 585, "headerH": 65, "boxes": [[45, 1110, 200, 290], [280, 1110, 200, 290], [505, 1110, 200, 290], [730, 1110, 200, 290], [950, 1110, 200, 290]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 45, "headerY": 1450, "headerW": 1000, "headerH": 65, "boxes": [[45, 1530, 200, 245], [280, 1530, 200, 245], [505, 1530, 200, 245], [730, 1530, 200, 245], [950, 1530, 200, 245]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Electric Fan", "headerX": 45, "headerY": 1810, "headerW": 585, "headerH": 65, "boxes": [[45, 1885, 200, 245], [280, 1885, 200, 245], [505, 1885, 200, 245], [730, 1885, 200, 245], [950, 1885, 200, 245]], "photoHeights": [135, 135, 135, 135, 135]}, {"name": "Plasticware", "headerX": 45, "headerY": 2170, "headerW": 585, "headerH": 65, "boxes": [[45, 2240, 200, 195], [280, 2240, 200, 195], [505, 2240, 200, 195], [730, 2240, 200, 195], [950, 2240, 200, 195]], "photoHeights": [100, 100, 100, 100, 100]}, {"name": "Storage Units", "headerX": 1215, "headerY": 595, "headerW": 585, "headerH": 65, "boxes": [[1215, 680, 200, 315], [1450, 680, 200, 315], [1675, 680, 200, 315], [1900, 680, 200, 315], [2120, 680, 200, 315]], "photoHeights": [170, 170, 170, 170, 170]}, {"name": "Houseware", "headerX": 1215, "headerY": 1040, "headerW": 585, "headerH": 65, "boxes": [[1215, 1110, 200, 290], [1450, 1110, 200, 290], [1675, 1110, 200, 290], [1900, 1110, 200, 290], [2120, 1110, 200, 290]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 1215, "headerY": 1450, "headerW": 1000, "headerH": 65, "boxes": [[1215, 1530, 200, 245], [1450, 1530, 200, 245], [1675, 1530, 200, 245], [1900, 1530, 200, 245], [2120, 1530, 200, 245]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Electric Fan", "headerX": 1215, "headerY": 1810, "headerW": 585, "headerH": 65, "boxes": [[1215, 1885, 200, 245], [1450, 1885, 200, 245], [1675, 1885, 200, 245], [1900, 1885, 200, 245], [2120, 1885, 200, 245]], "photoHeights": [135, 135, 135, 135, 135]}, {"name": "Plasticware", "headerX": 1215, "headerY": 2170, "headerW": 585, "headerH": 65, "boxes": [[1215, 2240, 200, 195], [1450, 2240, 200, 195], [1675, 2240, 200, 195], [1900, 2240, 200, 195], [2120, 2240, 200, 195]], "photoHeights": [100, 100, 100, 100, 100]}].map((group,index)=>({...group,items:clarinV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let clarinV2BackArtwork=null;
function clarinV2BackState(){
 if(!state.clarinV2Back)state.clarinV2Back={slots:clarinV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.clarinV2Back.groupNames))state.clarinV2Back.groupNames=clarinV2BackGroups.map(g=>g.name);
 return state.clarinV2Back;
}

function seedClarinV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of clarinV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 clarinV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[CLARIN_V2_BACK_ID] ||= 'Template #2 - ONE PLUS CLARIN - BACK';
 if(!state.templateSettings[CLARIN_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[CLARIN_V2_BACK_ID]={poster:{...defaults.poster,store:'ONE PLUS CLARIN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function clarinV2BackCard(index){
 const slots=clarinV2BackState().slots,slot=slots[index],group=clarinV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function clarinV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!clarinV2BackArtwork)clarinV2BackArtwork=await loadCanvasImage(CLARIN_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(clarinV2BackArtwork,0,0,3508,2480);
 const slots=clarinV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 clarinV2BackGroups.forEach((group,groupIndex)=>{
  drawClarinV2BackHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=clarinV2BackCard(index),large=false;
   const seed=clarinV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,clarinV2BackCard,clarinV2BackGroups,null,clarinV2BackArtwork,CLARIN_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===clarinV2BackSeeds[index]?.name){
     const seed=clarinV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(clarinV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,CLARIN_V2_BACK_ID);
 return canvas;
}

function clarinV2BackLabel(index){return clarinV2BackState().groupNames[index]?.trim()||clarinV2BackGroups[index].name}
function drawClarinV2BackHeader(ctx,group,index){
 if(clarinV2BackLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#bd161e';roundRect(ctx,group.headerX,group.headerY,group.headerW,70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(clarinV2BackLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(35),group.headerW-30);ctx.restore();
}
function syncClarinV2BackControls(){
 let panel=$('clarinV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='clarinV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  clarinV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='clarinV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{clarinV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{clarinV2BackState().groupNames=clarinV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==CLARIN_V2_BACK_ID;
 if(!panel.hidden)clarinV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('clarinV2BackLabel-'+index);if(document.activeElement!==input)input.value=clarinV2BackState().groupNames[index]??group.name});
}
