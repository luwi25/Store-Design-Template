// Editable product cards over the supplied Weldon Ubay artwork.
const WUBAY_V2_BACK_ID='weldon-ubay-v2-back';
const WUBAY_V2_BACK_ART=__WUBAY_V2_BACK_ART__;
const wubayV2BackSeeds=__WUBAY_V2_BACK_SEEDS__;
const wubayV2BackGroups=[{"name": "Storage Units", "headerX": 50, "headerY": 520, "headerW": 560, "headerH": 65, "boxes": [[42, 603, 221, 305], [291, 603, 192, 305], [508, 601, 193, 307], [726, 600, 188, 308], [937, 601, 198, 306]], "photoHeights": [180, 180, 180, 180, 180]}, {"name": "Houseware", "headerX": 50, "headerY": 950, "headerW": 560, "headerH": 65, "boxes": [[42, 1035, 219, 273], [288, 1035, 199, 262], [515, 1028, 202, 275], [743, 1027, 181, 259], [950, 1028, 189, 276]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 50, "headerY": 1360, "headerW": 940, "headerH": 65, "boxes": [[45, 1437, 212, 244], [294, 1438, 186, 239], [508, 1437, 199, 248], [730, 1438, 188, 239], [950, 1435, 191, 250]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Electric Fan", "headerX": 50, "headerY": 1730, "headerW": 560, "headerH": 65, "boxes": [[45, 1800, 211, 250], [285, 1800, 200, 250], [512, 1795, 192, 251], [733, 1795, 184, 251], [943, 1796, 198, 255]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Plasticware", "headerX": 50, "headerY": 2095, "headerW": 560, "headerH": 65, "boxes": [[45, 2167, 216, 234], [288, 2166, 198, 234], [513, 2158, 191, 242], [730, 2158, 197, 243], [954, 2158, 191, 238]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Storage Units", "headerX": 1230, "headerY": 380, "headerW": 560, "headerH": 65, "boxes": [[1217, 466, 207, 325], [1451, 465, 198, 318], [1677, 464, 188, 325], [1892, 464, 183, 323], [2101, 466, 201, 321]], "photoHeights": [185, 185, 185, 185, 185]}, {"name": "Houseware", "headerX": 1230, "headerY": 850, "headerW": 560, "headerH": 65, "boxes": [[1216, 932, 196, 321], [1438, 932, 198, 320], [1664, 930, 191, 318], [1880, 930, 194, 322], [2099, 931, 203, 322]], "photoHeights": [190, 190, 190, 190, 190]}, {"name": "Kitchenware & Tableware", "headerX": 1230, "headerY": 1305, "headerW": 940, "headerH": 65, "boxes": [[1220, 1390, 200, 271], [1450, 1390, 197, 271], [1667, 1389, 191, 269], [1885, 1389, 190, 270], [2102, 1389, 199, 270]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Electric Fan", "headerX": 1230, "headerY": 1710, "headerW": 560, "headerH": 65, "boxes": [[1220, 1787, 191, 262], [1439, 1786, 186, 264], [1653, 1779, 199, 271], [1880, 1784, 188, 266], [2096, 1784, 205, 262]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Plasticware", "headerX": 1230, "headerY": 2090, "headerW": 560, "headerH": 65, "boxes": [[1220, 2165, 197, 240], [1444, 2166, 194, 243], [1666, 2162, 196, 247], [1890, 2163, 193, 246], [2111, 2163, 191, 246]], "photoHeights": [125, 125, 125, 125, 125]}].map((group,index)=>({...group,items:wubayV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const wubayV2BackClearBoxes=[[30, 595, 247, 320], [284, 595, 206, 320], [497, 595, 215, 320], [720, 595, 208, 320], [936, 595, 212, 320], [30, 1028, 247, 288], [284, 1028, 206, 288], [497, 1028, 215, 288], [720, 1028, 208, 288], [936, 1028, 212, 288], [30, 1428, 247, 259], [284, 1428, 206, 259], [497, 1428, 215, 259], [720, 1428, 208, 259], [936, 1428, 212, 259], [30, 1790, 247, 267], [284, 1790, 206, 267], [497, 1790, 215, 267], [720, 1790, 208, 267], [936, 1790, 212, 267], [30, 2155, 247, 262], [284, 2155, 206, 262], [497, 2155, 215, 262], [720, 2155, 208, 262], [936, 2155, 212, 262], [1210, 457, 220, 345], [1440, 457, 217, 345], [1670, 457, 200, 345], [1880, 457, 206, 345], [2095, 457, 219, 345], [1210, 923, 220, 337], [1440, 923, 217, 337], [1670, 923, 200, 337], [1880, 923, 206, 337], [2095, 923, 219, 337], [1210, 1380, 220, 291], [1440, 1380, 217, 291], [1670, 1380, 200, 291], [1880, 1380, 206, 291], [2095, 1380, 219, 291], [1210, 1778, 220, 279], [1440, 1778, 217, 279], [1670, 1778, 200, 279], [1880, 1778, 206, 279], [2095, 1778, 219, 279], [1210, 2155, 220, 262], [1440, 2155, 217, 262], [1670, 2155, 200, 262], [1880, 2155, 206, 262], [2095, 2155, 219, 262]];
let wubayV2BackArtwork=null;
function wubayV2BackState(){
 if(!state.wubayV2Back)state.wubayV2Back={slots:wubayV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.wubayV2Back.groupNames))state.wubayV2Back.groupNames=wubayV2BackGroups.map(g=>g.name);
 return state.wubayV2Back;
}

function seedWubayV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of wubayV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 wubayV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[WUBAY_V2_BACK_ID] ||= 'Template #2 - WELDON UBAY - BACK';
 if(!state.templateSettings[WUBAY_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[WUBAY_V2_BACK_ID]={poster:{...defaults.poster,store:'WELDON UBAY',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function wubayV2BackCard(index){
 const slots=wubayV2BackState().slots,slot=slots[index],group=wubayV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function wubayV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!wubayV2BackArtwork)wubayV2BackArtwork=await loadCanvasImage(WUBAY_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(wubayV2BackArtwork,0,0,3508,2480);
 const slots=wubayV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 wubayV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=wubayV2BackCard(index),large=false;
   const seed=wubayV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,wubayV2BackCard,wubayV2BackGroups,wubayV2BackClearBoxes[index],wubayV2BackArtwork,WUBAY_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===wubayV2BackSeeds[index]?.name){
     const seed=wubayV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(wubayV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,WUBAY_V2_BACK_ID);
 wubayV2BackGroups.forEach((group,index)=>drawWubayV2BackHeader(ctx,group,index));
 return canvas;
}

function wubayV2BackLabel(index){return wubayV2BackState().groupNames[index]?.trim()||wubayV2BackGroups[index].name}
function drawWubayV2BackHeader(ctx,group,index){
 const label=wubayV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,WUBAY_V2_BACK_ID,index,wubayV2BackArtwork,label);
}
function syncWubayV2BackControls(){
 let panel=$('wubayV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='wubayV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  wubayV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='wubayV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{wubayV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{wubayV2BackState().groupNames=wubayV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==WUBAY_V2_BACK_ID;
 if(!panel.hidden)wubayV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('wubayV2BackLabel-'+index);if(document.activeElement!==input)input.value=wubayV2BackState().groupNames[index]??group.name});
}
