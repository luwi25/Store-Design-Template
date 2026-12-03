// Editable product cards over the supplied Weldon Ubay artwork.
const WUBAY_V2_FRONT_ID='weldon-ubay-v2-front';
const WUBAY_V2_FRONT_ART=__WUBAY_V2_FRONT_ART__;
const wubayV2FrontSeeds=__WUBAY_V2_FRONT_SEEDS__;
const wubayV2FrontGroups=[{"name": "Storage Units", "headerX": 50, "headerY": 575, "headerW": 580, "headerH": 65, "boxes": [[44, 661, 225, 302], [295, 661, 185, 302], [507, 659, 192, 305], [726, 661, 182, 303], [935, 660, 194, 303]], "photoHeights": [170, 170, 170, 170, 170]}, {"name": "Houseware", "headerX": 50, "headerY": 1005, "headerW": 580, "headerH": 65, "boxes": [[44, 1088, 218, 274], [287, 1088, 199, 274], [514, 1079, 201, 285], [742, 1080, 183, 284], [953, 1079, 182, 281]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 50, "headerY": 1410, "headerW": 940, "headerH": 65, "boxes": [[44, 1497, 214, 248], [287, 1498, 197, 247], [507, 1498, 195, 246], [730, 1498, 188, 246], [950, 1493, 186, 252]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Electric Fan", "headerX": 50, "headerY": 1785, "headerW": 580, "headerH": 65, "boxes": [[43, 1867, 214, 246], [294, 1870, 186, 244], [506, 1859, 196, 254], [731, 1860, 184, 253], [943, 1859, 195, 254]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Plasticware", "headerX": 50, "headerY": 2145, "headerW": 580, "headerH": 65, "boxes": [[44, 2230, 218, 198], [290, 2228, 194, 201], [514, 2220, 191, 210], [734, 2219, 191, 210], [954, 2217, 186, 212]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Electric Fan", "headerX": 1370, "headerY": 125, "headerW": 800, "headerH": 110, "boxes": [[1224, 302, 324, 528], [1595, 278, 320, 550], [1953, 302, 321, 528], [1244, 884, 451, 463], [1742, 884, 521, 458]], "photoHeights": [355, 355, 355, 300, 300]}, {"name": "Plasticware, Kitchenware, Cookware & More!", "headerX": 1230, "headerY": 1410, "headerW": 1050, "headerH": 190, "boxes": [[1219, 1662, 306, 347], [1562, 1658, 368, 367], [1973, 1646, 304, 366], [1222, 2065, 465, 371], [1731, 2065, 538, 363]], "photoHeights": [225, 225, 225, 240, 240]}].map((group,index)=>({...group,items:wubayV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const wubayV2FrontClearBoxes=[[30, 650, 247, 322], [284, 650, 206, 322], [497, 650, 215, 322], [720, 650, 208, 322], [936, 650, 212, 322], [30, 1075, 247, 298], [284, 1075, 206, 298], [497, 1075, 215, 298], [720, 1075, 208, 298], [936, 1075, 212, 298], [30, 1488, 247, 266], [284, 1488, 206, 266], [497, 1488, 215, 266], [720, 1488, 208, 266], [936, 1488, 212, 266], [30, 1860, 247, 264], [284, 1860, 206, 264], [497, 1860, 215, 264], [720, 1860, 208, 264], [936, 1860, 212, 264], [30, 2218, 247, 217], [284, 2218, 206, 217], [497, 2218, 215, 217], [720, 2218, 208, 217], [936, 2218, 212, 217], [1210, 290, 355, 548], [1585, 290, 340, 548], [1940, 290, 350, 548], [1233, 875, 474, 475], [1732, 875, 548, 475], [1210, 1650, 335, 370], [1560, 1650, 380, 370], [1958, 1640, 327, 380], [1210, 2065, 490, 370], [1720, 2065, 560, 370]];
let wubayV2FrontArtwork=null;
function wubayV2FrontState(){
 if(!state.wubayV2Front)state.wubayV2Front={slots:wubayV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.wubayV2Front.groupNames))state.wubayV2Front.groupNames=wubayV2FrontGroups.map(g=>g.name);
 return state.wubayV2Front;
}

function seedWubayV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of wubayV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 wubayV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[WUBAY_V2_FRONT_ID] ||= 'Template #2 - WELDON UBAY - FRONT';
 if(!state.templateSettings[WUBAY_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[WUBAY_V2_FRONT_ID]={poster:{...defaults.poster,store:'WELDON UBAY',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function wubayV2FrontCard(index){
 const slots=wubayV2FrontState().slots,slot=slots[index],group=wubayV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function wubayV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!wubayV2FrontArtwork)wubayV2FrontArtwork=await loadCanvasImage(WUBAY_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(wubayV2FrontArtwork,0,0,3508,2480);
 const slots=wubayV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 wubayV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=wubayV2FrontCard(index),large=groupIndex>=5;
   const seed=wubayV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,wubayV2FrontCard,wubayV2FrontGroups,wubayV2FrontClearBoxes[index],wubayV2FrontArtwork,WUBAY_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===wubayV2FrontSeeds[index]?.name){
     const seed=wubayV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(wubayV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,WUBAY_V2_FRONT_ID);
 wubayV2FrontGroups.forEach((group,index)=>drawWubayV2FrontHeader(ctx,group,index));
 return canvas;
}

function wubayV2FrontLabel(index){return wubayV2FrontState().groupNames[index]?.trim()||wubayV2FrontGroups[index].name}
function drawWubayV2FrontHeader(ctx,group,index){
 const label=wubayV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,WUBAY_V2_FRONT_ID,index,wubayV2FrontArtwork,label);
}
function syncWubayV2FrontControls(){
 let panel=$('wubayV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='wubayV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  wubayV2FrontGroups.slice(0,5).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='wubayV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{wubayV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{wubayV2FrontState().groupNames=wubayV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==WUBAY_V2_FRONT_ID;
 if(!panel.hidden)wubayV2FrontGroups.slice(0,5).forEach((group,index)=>{const input=$('wubayV2FrontLabel-'+index);if(document.activeElement!==input)input.value=wubayV2FrontState().groupNames[index]??group.name});
}
