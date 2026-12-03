// Editable product cards over the supplied Wester Panglao artwork.
const PANGLAO_V2_FRONT_ID='wester-panglao-v2-front';
const PANGLAO_V2_FRONT_ART=__PANGLAO_V2_FRONT_ART__;
const panglaoV2FrontSeeds=__PANGLAO_V2_FRONT_SEEDS__;
const panglaoV2FrontGroups=[{"name": "Storage Units", "headerX": 45, "headerY": 675, "headerW": 650, "headerH": 75, "boxes": [[41, 797, 209, 398], [277, 797, 191, 398], [494, 797, 193, 398], [714, 797, 193, 398], [933, 797, 199, 398]], "photoHeights": [215, 215, 215, 215, 215]}, {"name": "Houseware", "headerX": 45, "headerY": 1255, "headerW": 650, "headerH": 75, "boxes": [[41, 1375, 207, 366], [276, 1375, 193, 375], [494, 1375, 200, 371], [721, 1375, 192, 371], [940, 1375, 192, 366]], "photoHeights": [190, 190, 190, 190, 190]}, {"name": "Kitchenware & Tableware", "headerX": 45, "headerY": 1810, "headerW": 990, "headerH": 85, "boxes": [[41, 1939, 207, 351], [275, 1939, 199, 353], [497, 1939, 199, 353], [723, 1940, 190, 352], [940, 1940, 192, 352]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Electric Fan", "headerX": 1370, "headerY": 110, "headerW": 770, "headerH": 85, "boxes": [[1213, 246, 333, 507], [1587, 246, 331, 507], [1965, 246, 333, 507], [1224, 803, 490, 472], [1751, 803, 536, 472]], "photoHeights": [340, 340, 340, 310, 310]}, {"name": "Cookware, Kitchenware & More", "headerX": 1230, "headerY": 1325, "headerW": 1020, "headerH": 125, "boxes": [[1198, 1497, 231, 401], [1435, 1497, 205, 401], [1660, 1497, 200, 401], [1884, 1497, 201, 401], [2110, 1497, 204, 401]], "photoHeights": [210, 210, 210, 210, 210]}, {"name": "Plasticware", "headerX": 1230, "headerY": 1965, "headerW": 690, "headerH": 75, "boxes": [[1204, 2072, 205, 298], [1437, 2072, 200, 298], [1660, 2072, 200, 298], [1886, 2072, 199, 298], [2110, 2072, 204, 298]], "photoHeights": [150, 150, 150, 150, 150]}].map((group,index)=>({...group,items:panglaoV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const panglaoV2FrontClearBoxes=[[32, 792, 226, 411], [276, 792, 200, 411], [491, 792, 203, 411], [710, 792, 201, 411], [927, 792, 214, 411], [32, 1370, 226, 378], [276, 1370, 200, 378], [491, 1370, 203, 378], [710, 1370, 201, 378], [927, 1370, 214, 378], [32, 1937, 226, 361], [276, 1937, 200, 361], [491, 1937, 203, 361], [710, 1937, 201, 361], [927, 1937, 214, 361], [1210, 242, 346, 517], [1587, 242, 345, 517], [1962, 242, 342, 517], [1222, 802, 491, 471], [1742, 802, 561, 471], [1202, 1497, 215, 406], [1434, 1497, 198, 406], [1649, 1497, 204, 406], [1870, 1497, 208, 406], [2096, 1497, 210, 406], [1202, 2067, 215, 306], [1434, 2067, 198, 306], [1649, 2067, 204, 306], [1870, 2067, 208, 306], [2096, 2067, 210, 306]];
let panglaoV2FrontArtwork=null;
function panglaoV2FrontState(){
 if(!state.panglaoV2Front)state.panglaoV2Front={slots:panglaoV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.panglaoV2Front.groupNames))state.panglaoV2Front.groupNames=panglaoV2FrontGroups.map(g=>g.name);
 return state.panglaoV2Front;
}

function seedPanglaoV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of panglaoV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 panglaoV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[PANGLAO_V2_FRONT_ID] ||= 'Template #2 - WESTER PANGLAO - FRONT';
 if(!state.templateSettings[PANGLAO_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[PANGLAO_V2_FRONT_ID]={poster:{...defaults.poster,store:'WESTER PANGLAO',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function panglaoV2FrontCard(index){
 const slots=panglaoV2FrontState().slots,slot=slots[index],group=panglaoV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function panglaoV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!panglaoV2FrontArtwork)panglaoV2FrontArtwork=await loadCanvasImage(PANGLAO_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(panglaoV2FrontArtwork,0,0,3508,2480);
 const slots=panglaoV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 panglaoV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=panglaoV2FrontCard(index),large=groupIndex===3;
   const seed=panglaoV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,panglaoV2FrontCard,panglaoV2FrontGroups,panglaoV2FrontClearBoxes[index],panglaoV2FrontArtwork,PANGLAO_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===panglaoV2FrontSeeds[index]?.name){
     const seed=panglaoV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(panglaoV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,PANGLAO_V2_FRONT_ID);
 panglaoV2FrontGroups.forEach((group,index)=>drawPanglaoV2FrontHeader(ctx,group,index));
 return canvas;
}

function panglaoV2FrontLabel(index){return panglaoV2FrontState().groupNames[index]?.trim()||panglaoV2FrontGroups[index].name}
function drawPanglaoV2FrontHeader(ctx,group,index){
 const label=panglaoV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,PANGLAO_V2_FRONT_ID,index,panglaoV2FrontArtwork,label);
}
function syncPanglaoV2FrontControls(){
 let panel=$('panglaoV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='panglaoV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  panglaoV2FrontGroups.slice(0,5).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='panglaoV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{panglaoV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{panglaoV2FrontState().groupNames=panglaoV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==PANGLAO_V2_FRONT_ID;
 if(!panel.hidden)panglaoV2FrontGroups.slice(0,5).forEach((group,index)=>{const input=$('panglaoV2FrontLabel-'+index);if(document.activeElement!==input)input.value=panglaoV2FrontState().groupNames[index]??group.name});
}
