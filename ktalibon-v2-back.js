// Editable product cards over the supplied Kazumi Talibon artwork.
const KTALIBON_V2_BACK_ID='kazumi-talibon-v2-back';
const KTALIBON_V2_BACK_ART=__KTALIBON_V2_BACK_ART__;
const ktalibonV2BackSeeds=__KTALIBON_V2_BACK_SEEDS__;
const ktalibonV2BackGroups=[{"name": "Storage Units", "headerX": 30, "headerY": 590, "headerW": 1100, "headerH": 65, "boxes": [[35, 675, 205, 315], [265, 675, 205, 315], [490, 675, 205, 315], [715, 675, 205, 315], [940, 675, 205, 315]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Houseware", "headerX": 30, "headerY": 1025, "headerW": 1100, "headerH": 65, "boxes": [[35, 1110, 205, 275], [265, 1110, 205, 275], [490, 1110, 205, 275], [715, 1110, 205, 275], [940, 1110, 205, 275]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 30, "headerY": 1420, "headerW": 1100, "headerH": 65, "boxes": [[35, 1500, 205, 235], [265, 1500, 205, 235], [490, 1500, 205, 235], [715, 1500, 205, 235], [940, 1500, 205, 235]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fan", "headerX": 30, "headerY": 1765, "headerW": 1100, "headerH": 65, "boxes": [[35, 1845, 205, 240], [265, 1845, 205, 240], [490, 1845, 205, 240], [715, 1845, 205, 240], [940, 1845, 205, 240]], "photoHeights": [135, 135, 135, 135, 135]}, {"name": "Plasticware", "headerX": 30, "headerY": 2110, "headerW": 1100, "headerH": 65, "boxes": [[35, 2190, 205, 235], [265, 2190, 205, 235], [490, 2190, 205, 235], [715, 2190, 205, 235], [940, 2190, 205, 235]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Storage Units", "headerX": 1200, "headerY": 590, "headerW": 1100, "headerH": 65, "boxes": [[1205, 675, 205, 315], [1435, 675, 205, 315], [1660, 675, 205, 315], [1885, 675, 205, 315], [2110, 675, 205, 315]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Houseware", "headerX": 1200, "headerY": 1025, "headerW": 1100, "headerH": 65, "boxes": [[1205, 1110, 205, 275], [1435, 1110, 205, 275], [1660, 1110, 205, 275], [1885, 1110, 205, 275], [2110, 1110, 205, 275]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 1200, "headerY": 1420, "headerW": 1100, "headerH": 65, "boxes": [[1205, 1500, 205, 235], [1435, 1500, 205, 235], [1660, 1500, 205, 235], [1885, 1500, 205, 235], [2110, 1500, 205, 235]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fan", "headerX": 1200, "headerY": 1765, "headerW": 1100, "headerH": 65, "boxes": [[1205, 1845, 205, 240], [1435, 1845, 205, 240], [1660, 1845, 205, 240], [1885, 1845, 205, 240], [2110, 1845, 205, 240]], "photoHeights": [135, 135, 135, 135, 135]}, {"name": "Plasticware", "headerX": 1200, "headerY": 2110, "headerW": 1100, "headerH": 65, "boxes": [[1205, 2190, 205, 235], [1435, 2190, 205, 235], [1660, 2190, 205, 235], [1885, 2190, 205, 235], [2110, 2190, 205, 235]], "photoHeights": [125, 125, 125, 125, 125]}].map((group,index)=>({...group,items:ktalibonV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let ktalibonV2BackArtwork=null;
function ktalibonV2BackState(){
 if(!state.ktalibonV2Back)state.ktalibonV2Back={slots:ktalibonV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.ktalibonV2Back.groupNames))state.ktalibonV2Back.groupNames=ktalibonV2BackGroups.map(g=>g.name);
 return state.ktalibonV2Back;
}

function seedKtalibonV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of ktalibonV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 ktalibonV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[KTALIBON_V2_BACK_ID] ||= 'Template #2 - KAZUMI TALIBON - BACK';
 if(!state.templateSettings[KTALIBON_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[KTALIBON_V2_BACK_ID]={poster:{...defaults.poster,store:'KAZUMI TALIBON',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function ktalibonV2BackCard(index){
 const slots=ktalibonV2BackState().slots,slot=slots[index],group=ktalibonV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function ktalibonV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!ktalibonV2BackArtwork)ktalibonV2BackArtwork=await loadCanvasImage(KTALIBON_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(ktalibonV2BackArtwork,0,0,3508,2480);
 const slots=ktalibonV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 ktalibonV2BackGroups.forEach((group,groupIndex)=>{
  drawKtalibonV2BackHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=ktalibonV2BackCard(index),large=false;
   const seed=ktalibonV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,ktalibonV2BackCard,ktalibonV2BackGroups,null,ktalibonV2BackArtwork,KTALIBON_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);
   ctx.fillStyle='#fff8ec';ctx.fillRect(b.x,b.y,b.w,b.h);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===ktalibonV2BackSeeds[index]?.name){
     const seed=ktalibonV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(ktalibonV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
    }
    if(im){
     const scale=Math.min((b.w-16)/im.width,photoH/im.height);
     ctx.save();roundRect(ctx,b.x+8,b.y+7,b.w-16,photoH,10);ctx.clip();
     ctx.drawImage(im,b.x+(b.w-im.width*scale)/2,b.y+7+(photoH-im.height*scale)/2,im.width*scale,im.height*scale);ctx.restore();
    }
    ctx.textAlign='center';ctx.fillStyle='#080808';ctx.font=`800 ${size}px Outfit, Arial, sans-serif`;
    lines.forEach((line,i)=>ctx.fillText(line,b.x+b.w/2,nameBaseline+i*lineHeight,b.w-20));
    if(product){ctx.font=`800 ${priceSize}px Outfit, Arial, sans-serif`;ctx.fillStyle='#bb0016';ctx.fillText(Number(product.price)>0?money(salePrice(product,slot)):'\u20b1 ______',b.x+b.w/2,priceBaseline,b.w-20)}
   }
   ctx.restore();
  }
 });
 restoreVersion2CardBorders(ctx,KTALIBON_V2_BACK_ID);
 return canvas;
}

function ktalibonV2BackLabel(index){return ktalibonV2BackState().groupNames[index]?.trim()||ktalibonV2BackGroups[index].name}
function drawKtalibonV2BackHeader(ctx,group,index){
 const title=ktalibonV2BackLabel(index);if(title===group.name)return;
 ctx.save();const center=false;ctx.fillStyle=center?'#bb0016':'#fff8ec';ctx.fillRect(group.headerX,group.headerY,group.headerW,group.headerH);
 ctx.fillStyle=center?'#fff8ec':'#bb0016';ctx.font='800 52px Outfit, Arial, sans-serif';ctx.textBaseline='middle';ctx.textAlign=center?'center':'left';
 ctx.fillText(title.toUpperCase(),group.headerX+(center?group.headerW/2:0),group.headerY+group.headerH/2,group.headerW-20);
 if(!center){const width=Math.min(ctx.measureText(title.toUpperCase()).width,group.headerW-20);if(width<group.headerW-50){ctx.fillRect(group.headerX+width+20,group.headerY+group.headerH/2+10,group.headerW-width-20,7)}}
 ctx.restore();
}
function syncKtalibonV2BackControls(){
 let panel=$('ktalibonV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='ktalibonV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  ktalibonV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='ktalibonV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{ktalibonV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{ktalibonV2BackState().groupNames=ktalibonV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==KTALIBON_V2_BACK_ID;
 if(!panel.hidden)ktalibonV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('ktalibonV2BackLabel-'+index);if(document.activeElement!==input)input.value=ktalibonV2BackState().groupNames[index]??group.name});
}
