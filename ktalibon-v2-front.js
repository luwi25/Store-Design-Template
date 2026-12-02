// Editable product cards over the supplied Kazumi Talibon artwork.
const KTALIBON_V2_FRONT_ID='kazumi-talibon-v2-front';
const KTALIBON_V2_FRONT_ART=__KTALIBON_V2_FRONT_ART__;
const ktalibonV2FrontSeeds=__KTALIBON_V2_FRONT_SEEDS__;
const ktalibonV2FrontGroups=[{"name": "Storage Units", "headerX": 30, "headerY": 670, "headerW": 1100, "headerH": 65, "boxes": [[35, 765, 205, 375], [265, 765, 205, 375], [490, 765, 205, 375], [715, 765, 205, 375], [940, 765, 205, 375]], "photoHeights": [210, 210, 210, 210, 210]}, {"name": "Houseware", "headerX": 30, "headerY": 1180, "headerW": 1100, "headerH": 65, "boxes": [[35, 1275, 205, 330], [265, 1275, 205, 330], [490, 1275, 205, 330], [715, 1275, 205, 330], [940, 1275, 205, 330]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Kitchenware & Tableware", "headerX": 30, "headerY": 1640, "headerW": 1100, "headerH": 65, "boxes": [[35, 1735, 205, 280], [265, 1735, 205, 280], [490, 1735, 205, 280], [715, 1735, 205, 280], [940, 1735, 205, 280]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Plasticware", "headerX": 30, "headerY": 2055, "headerW": 1100, "headerH": 65, "boxes": [[35, 2140, 205, 280], [265, 2140, 205, 280], [490, 2140, 205, 280], [715, 2140, 205, 280], [940, 2140, 205, 280]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Electric Fan", "headerX": 1210, "headerY": 50, "headerW": 1090, "headerH": 110, "boxes": [[1225, 225, 310, 505], [1595, 225, 320, 505], [1975, 225, 310, 505], [1225, 790, 500, 490], [1785, 790, 500, 490]], "photoHeights": [325, 325, 325, 320, 320]}, {"name": "Cookware, Kitchenware & More", "headerX": 1210, "headerY": 1350, "headerW": 1090, "headerH": 160, "boxes": [[1225, 1570, 325, 380], [1600, 1570, 310, 380], [1970, 1570, 315, 380], [1230, 2010, 495, 390], [1785, 2010, 500, 390]], "photoHeights": [225, 225, 225, 225, 225]}].map((group,index)=>({...group,items:ktalibonV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let ktalibonV2FrontArtwork=null;
function ktalibonV2FrontState(){
 if(!state.ktalibonV2Front)state.ktalibonV2Front={slots:ktalibonV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.ktalibonV2Front.groupNames))state.ktalibonV2Front.groupNames=ktalibonV2FrontGroups.map(g=>g.name);
 return state.ktalibonV2Front;
}

function seedKtalibonV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of ktalibonV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 ktalibonV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[KTALIBON_V2_FRONT_ID] ||= 'Template #2 - KAZUMI TALIBON - FRONT';
 if(!state.templateSettings[KTALIBON_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[KTALIBON_V2_FRONT_ID]={poster:{...defaults.poster,store:'KAZUMI TALIBON',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function ktalibonV2FrontCard(index){
 const slots=ktalibonV2FrontState().slots,slot=slots[index],group=ktalibonV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function ktalibonV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!ktalibonV2FrontArtwork)ktalibonV2FrontArtwork=await loadCanvasImage(KTALIBON_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(ktalibonV2FrontArtwork,0,0,3508,2480);
 const slots=ktalibonV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 ktalibonV2FrontGroups.forEach((group,groupIndex)=>{
  drawKtalibonV2FrontHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=ktalibonV2FrontCard(index),large=groupIndex>=4;
   const seed=ktalibonV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,ktalibonV2FrontCard,ktalibonV2FrontGroups,null,ktalibonV2FrontArtwork,KTALIBON_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);
   ctx.fillStyle='#fff8ec';ctx.fillRect(b.x,b.y,b.w,b.h);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===ktalibonV2FrontSeeds[index]?.name){
     const seed=ktalibonV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(ktalibonV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,KTALIBON_V2_FRONT_ID);
 return canvas;
}

function ktalibonV2FrontLabel(index){return ktalibonV2FrontState().groupNames[index]?.trim()||ktalibonV2FrontGroups[index].name}
function drawKtalibonV2FrontHeader(ctx,group,index){
 const title=ktalibonV2FrontLabel(index);if(title===group.name)return;
 ctx.save();const center=index>=4;ctx.fillStyle=center?'#bb0016':'#fff8ec';ctx.fillRect(group.headerX,group.headerY,group.headerW,group.headerH);
 ctx.fillStyle=center?'#fff8ec':'#bb0016';ctx.font='800 52px Outfit, Arial, sans-serif';ctx.textBaseline='middle';ctx.textAlign=center?'center':'left';
 ctx.fillText(title.toUpperCase(),group.headerX+(center?group.headerW/2:0),group.headerY+group.headerH/2,group.headerW-20);
 if(!center){const width=Math.min(ctx.measureText(title.toUpperCase()).width,group.headerW-20);if(width<group.headerW-50){ctx.fillRect(group.headerX+width+20,group.headerY+group.headerH/2+10,group.headerW-width-20,7)}}
 ctx.restore();
}
function syncKtalibonV2FrontControls(){
 let panel=$('ktalibonV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='ktalibonV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  ktalibonV2FrontGroups.slice(0,6).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='ktalibonV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{ktalibonV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{ktalibonV2FrontState().groupNames=ktalibonV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==KTALIBON_V2_FRONT_ID;
 if(!panel.hidden)ktalibonV2FrontGroups.slice(0,6).forEach((group,index)=>{const input=$('ktalibonV2FrontLabel-'+index);if(document.activeElement!==input)input.value=ktalibonV2FrontState().groupNames[index]??group.name});
}
