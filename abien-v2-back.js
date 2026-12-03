// Editable product cards over the supplied Amikka Bien Unido artwork.
const ABIEN_V2_BACK_ID='amikka-bien-unido-v2-back';
const ABIEN_V2_BACK_ART=__ABIEN_V2_BACK_ART__;
const abienV2BackSeeds=__ABIEN_V2_BACK_SEEDS__;
const abienV2BackGroups=[{"name": "Storage Units", "headerX": 65, "headerY": 560, "headerW": 1020, "headerH": 60, "boxes": [[44, 645, 212, 289], [292, 644, 181, 290], [509, 644, 183, 295], [727, 644, 184, 295], [945, 644, 179, 295]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Houseware", "headerX": 65, "headerY": 985, "headerW": 1020, "headerH": 60, "boxes": [[44, 1069, 200, 283], [278, 1069, 191, 282], [504, 1068, 188, 284], [726, 1068, 185, 284], [945, 1068, 181, 284]], "photoHeights": [160, 160, 160, 160, 160]}, {"name": "Kitchenware & Tableware", "headerX": 65, "headerY": 1400, "headerW": 1020, "headerH": 60, "boxes": [[43, 1479, 204, 237], [281, 1479, 191, 241], [507, 1479, 191, 237], [733, 1479, 183, 241], [950, 1479, 180, 241]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Electric Fan", "headerX": 65, "headerY": 1765, "headerW": 1020, "headerH": 60, "boxes": [[46, 1841, 201, 213], [277, 1837, 199, 221], [507, 1841, 186, 213], [727, 1841, 177, 213], [939, 1841, 192, 213]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Plasticware", "headerX": 65, "headerY": 2095, "headerW": 1020, "headerH": 60, "boxes": [[41, 2170, 208, 213], [282, 2170, 189, 207], [506, 2170, 180, 211], [721, 2169, 179, 208], [934, 2169, 194, 208]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Storage Units", "headerX": 1250, "headerY": 88, "headerW": 1020, "headerH": 70, "boxes": [[1212, 207, 194, 372], [1442, 206, 185, 378], [1664, 206, 183, 378], [1882, 206, 187, 373], [2105, 206, 191, 373]], "photoHeights": [220, 220, 220, 220, 220]}, {"name": "Houseware", "headerX": 1250, "headerY": 655, "headerW": 1020, "headerH": 70, "boxes": [[1209, 744, 190, 357], [1435, 745, 190, 360], [1659, 745, 188, 356], [1881, 745, 188, 360], [2104, 745, 193, 360]], "photoHeights": [215, 215, 215, 215, 215]}, {"name": "Kitchenware & Tableware", "headerX": 1250, "headerY": 1170, "headerW": 1020, "headerH": 70, "boxes": [[1212, 1265, 195, 273], [1439, 1262, 186, 275], [1661, 1261, 187, 277], [1884, 1262, 184, 279], [2103, 1262, 196, 275]], "photoHeights": [160, 160, 160, 160, 160]}, {"name": "Electric Fan", "headerX": 1250, "headerY": 1600, "headerW": 1020, "headerH": 70, "boxes": [[1214, 1691, 193, 292], [1443, 1690, 184, 293], [1663, 1690, 185, 293], [1882, 1690, 187, 293], [2108, 1691, 187, 292]], "photoHeights": [185, 185, 185, 185, 185]}, {"name": "Plasticware", "headerX": 1250, "headerY": 2040, "headerW": 1020, "headerH": 70, "boxes": [[1212, 2121, 196, 266], [1443, 2121, 184, 266], [1662, 2121, 185, 266], [1882, 2121, 188, 266], [2105, 2122, 187, 269]], "photoHeights": [155, 155, 155, 155, 155]}].map((group,index)=>({...group,items:abienV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const abienV2BackClearBoxes=[[33, 635, 230, 310], [276, 635, 206, 310], [495, 635, 206, 310], [711, 635, 206, 310], [929, 635, 203, 310], [33, 1060, 230, 298], [276, 1060, 206, 298], [495, 1060, 206, 298], [711, 1060, 206, 298], [929, 1060, 203, 298], [33, 1470, 230, 257], [276, 1470, 206, 257], [495, 1470, 206, 257], [711, 1470, 206, 257], [929, 1470, 203, 257], [33, 1835, 230, 225], [276, 1835, 206, 225], [495, 1835, 206, 225], [711, 1835, 206, 225], [929, 1835, 203, 225], [33, 2165, 230, 220], [276, 2165, 206, 220], [495, 2165, 206, 220], [711, 2165, 206, 220], [929, 2165, 203, 220], [1202, 197, 215, 393], [1427, 197, 211, 393], [1654, 197, 206, 393], [1872, 197, 208, 393], [2094, 197, 210, 393], [1202, 738, 215, 369], [1427, 738, 211, 369], [1654, 738, 206, 369], [1872, 738, 208, 369], [2094, 738, 210, 369], [1202, 1255, 215, 293], [1427, 1255, 211, 293], [1654, 1255, 206, 293], [1872, 1255, 208, 293], [2094, 1255, 210, 293], [1202, 1685, 215, 307], [1427, 1685, 211, 307], [1654, 1685, 206, 307], [1872, 1685, 208, 307], [2094, 1685, 210, 307], [1202, 2118, 215, 282], [1427, 2118, 211, 282], [1654, 2118, 206, 282], [1872, 2118, 208, 282], [2094, 2118, 210, 282]];
let abienV2BackArtwork=null;
function abienV2BackState(){
 if(!state.abienV2Back)state.abienV2Back={slots:abienV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.abienV2Back.groupNames))state.abienV2Back.groupNames=abienV2BackGroups.map(g=>g.name);
 return state.abienV2Back;
}

function seedAbienV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of abienV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 abienV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[ABIEN_V2_BACK_ID] ||= 'Template #2 - AMIKKA BIEN UNIDO - BACK';
 if(!state.templateSettings[ABIEN_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[ABIEN_V2_BACK_ID]={poster:{...defaults.poster,store:'AMIKKA BIEN UNIDO',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function abienV2BackCard(index){
 const slots=abienV2BackState().slots,slot=slots[index],group=abienV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function abienV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!abienV2BackArtwork)abienV2BackArtwork=await loadCanvasImage(ABIEN_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(abienV2BackArtwork,0,0,3508,2480);
 const slots=abienV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 abienV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=abienV2BackCard(index),large=false;
   const seed=abienV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,abienV2BackCard,abienV2BackGroups,abienV2BackClearBoxes[index],abienV2BackArtwork,ABIEN_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===abienV2BackSeeds[index]?.name){
     const seed=abienV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(abienV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,ABIEN_V2_BACK_ID);
 abienV2BackGroups.forEach((group,index)=>drawAbienV2BackHeader(ctx,group,index));
 return canvas;
}

function abienV2BackLabel(index){return abienV2BackState().groupNames[index]?.trim()||abienV2BackGroups[index].name}
function drawAbienV2BackHeader(ctx,group,index){
 const label=abienV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,ABIEN_V2_BACK_ID,index,abienV2BackArtwork,label);
}
function syncAbienV2BackControls(){
 let panel=$('abienV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='abienV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  abienV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='abienV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{abienV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{abienV2BackState().groupNames=abienV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==ABIEN_V2_BACK_ID;
 if(!panel.hidden)abienV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('abienV2BackLabel-'+index);if(document.activeElement!==input)input.value=abienV2BackState().groupNames[index]??group.name});
}
