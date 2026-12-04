// Editable product cards over the supplied Yume Silay artwork.
const YUME_V2_BACK_ID='yume-silay-v2-back';
const YUME_V2_BACK_ART=__YUME_V2_BACK_ART__;
const yumeV2BackSeeds=__YUME_V2_BACK_SEEDS__;
const yumeV2BackGroups=[{"name": "Storage Units", "headerX": 110, "headerY": 470, "headerW": 550, "headerH": 60, "boxes": [[46, 564, 205, 285], [280, 563, 194, 286], [503, 562, 190, 287], [723, 562, 192, 287], [944, 564, 194, 285]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Houseware", "headerX": 110, "headerY": 896, "headerW": 550, "headerH": 60, "boxes": [[46, 978, 205, 262], [281, 978, 194, 262], [504, 978, 193, 262], [726, 976, 189, 264], [944, 976, 196, 264]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 110, "headerY": 1293, "headerW": 850, "headerH": 60, "boxes": [[46, 1381, 206, 226], [281, 1381, 195, 226], [505, 1381, 194, 226], [728, 1381, 190, 226], [947, 1381, 193, 226]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fan", "headerX": 110, "headerY": 1652, "headerW": 550, "headerH": 60, "boxes": [[46, 1731, 207, 229], [282, 1730, 194, 230], [505, 1730, 193, 230], [727, 1728, 191, 232], [946, 1727, 194, 233]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Plasticware", "headerX": 110, "headerY": 2004, "headerW": 550, "headerH": 60, "boxes": [[46, 2073, 207, 199], [282, 2073, 195, 199], [506, 2073, 193, 199], [728, 2069, 192, 203], [949, 2069, 193, 203]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Storage Units", "headerX": 1290, "headerY": 470, "headerW": 550, "headerH": 60, "boxes": [[1215, 566, 198, 284], [1441, 566, 191, 283], [1660, 566, 194, 283], [1882, 566, 192, 284], [2103, 567, 197, 282]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Houseware", "headerX": 1290, "headerY": 896, "headerW": 550, "headerH": 60, "boxes": [[1215, 978, 198, 262], [1442, 978, 192, 262], [1663, 978, 193, 262], [1885, 977, 191, 263], [2104, 976, 198, 264]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 1290, "headerY": 1293, "headerW": 850, "headerH": 60, "boxes": [[1215, 1381, 198, 226], [1442, 1381, 192, 226], [1663, 1381, 193, 227], [1885, 1381, 191, 226], [2105, 1381, 198, 226]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fan", "headerX": 1290, "headerY": 1652, "headerW": 550, "headerH": 60, "boxes": [[1215, 1730, 202, 230], [1446, 1731, 195, 229], [1668, 1730, 195, 230], [1892, 1728, 186, 232], [2107, 1728, 197, 232]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Plasticware", "headerX": 1290, "headerY": 2004, "headerW": 550, "headerH": 60, "boxes": [[1215, 2072, 200, 201], [1443, 2073, 196, 200], [1668, 2073, 190, 200], [1887, 2070, 191, 203], [2107, 2069, 197, 204]], "photoHeights": [125, 125, 125, 125, 125]}].map((group,index)=>({...group,items:yumeV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const yumeV2BackClearBoxes=[[36, 554, 225, 305], [270, 553, 214, 306], [493, 552, 210, 307], [713, 552, 212, 307], [934, 554, 214, 305], [36, 968, 225, 282], [271, 968, 214, 282], [494, 968, 213, 282], [716, 966, 209, 284], [934, 966, 216, 284], [36, 1371, 226, 246], [271, 1371, 215, 246], [495, 1371, 214, 246], [718, 1371, 210, 246], [937, 1371, 213, 246], [36, 1721, 227, 249], [272, 1720, 214, 250], [495, 1720, 213, 250], [717, 1718, 211, 252], [936, 1717, 214, 253], [36, 2063, 227, 219], [272, 2063, 215, 219], [496, 2063, 213, 219], [718, 2059, 212, 223], [939, 2059, 213, 223], [1205, 556, 218, 304], [1431, 556, 211, 303], [1650, 556, 214, 303], [1872, 556, 212, 304], [2093, 557, 217, 302], [1205, 968, 218, 282], [1432, 968, 212, 282], [1653, 968, 213, 282], [1875, 967, 211, 283], [2094, 966, 218, 284], [1205, 1371, 218, 246], [1432, 1371, 212, 246], [1653, 1371, 213, 247], [1875, 1371, 211, 246], [2095, 1371, 218, 246], [1205, 1720, 222, 250], [1436, 1721, 215, 249], [1658, 1720, 215, 250], [1882, 1718, 206, 252], [2097, 1718, 217, 252], [1205, 2062, 220, 221], [1433, 2063, 216, 220], [1658, 2063, 210, 220], [1877, 2060, 211, 223], [2097, 2059, 217, 224]];
let yumeV2BackArtwork=null;
function yumeV2BackState(){
 if(!state.yumeV2Back)state.yumeV2Back={slots:yumeV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.yumeV2Back.groupNames))state.yumeV2Back.groupNames=yumeV2BackGroups.map(g=>g.name);
 return state.yumeV2Back;
}

function seedYumeV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of yumeV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 yumeV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[YUME_V2_BACK_ID] ||= 'Template #2 - YUME SILAY - BACK';
 if(!state.templateSettings[YUME_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[YUME_V2_BACK_ID]={poster:{...defaults.poster,store:'YUME SILAY',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function yumeV2BackCard(index){
 const slots=yumeV2BackState().slots,slot=slots[index],group=yumeV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function yumeV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!yumeV2BackArtwork)yumeV2BackArtwork=await loadCanvasImage(YUME_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(yumeV2BackArtwork,0,0,3508,2480);
 const slots=yumeV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 yumeV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=yumeV2BackCard(index),large=false;
   const seed=yumeV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,yumeV2BackCard,yumeV2BackGroups,yumeV2BackClearBoxes[index],yumeV2BackArtwork,YUME_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===yumeV2BackSeeds[index]?.name){
     const seed=yumeV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(yumeV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,YUME_V2_BACK_ID);
 yumeV2BackGroups.forEach((group,index)=>drawYumeV2BackHeader(ctx,group,index));
 return canvas;
}

function yumeV2BackLabel(index){return yumeV2BackState().groupNames[index]?.trim()||yumeV2BackGroups[index].name}
function drawYumeV2BackHeader(ctx,group,index){
 const label=yumeV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,YUME_V2_BACK_ID,index,yumeV2BackArtwork,label);
}
function syncYumeV2BackControls(){
 let panel=$('yumeV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='yumeV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  yumeV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='yumeV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{yumeV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{yumeV2BackState().groupNames=yumeV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==YUME_V2_BACK_ID;
 if(!panel.hidden)yumeV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('yumeV2BackLabel-'+index);if(document.activeElement!==input)input.value=yumeV2BackState().groupNames[index]??group.name});
}
