// Editable product cards over the supplied Felcon Bato artwork.
const FELCON_V2_BACK_ID='felcon-bato-v2-back';
const FELCON_V2_BACK_ART=__FELCON_V2_BACK_ART__;
const felconV2BackSeeds=__FELCON_V2_BACK_SEEDS__;
const felconV2BackGroups=[{"name": "Storage Units", "headerX": 85, "headerY": 480, "headerW": 500, "headerH": 64, "boxes": [[43, 583, 205, 328], [278, 583, 197, 328], [497, 579, 198, 334], [726, 583, 191, 328], [946, 583, 193, 328]], "photoHeights": [190, 190, 190, 190, 190]}, {"name": "Houseware", "headerX": 85, "headerY": 956, "headerW": 500, "headerH": 64, "boxes": [[43, 1046, 205, 297], [278, 1046, 197, 297], [506, 1046, 193, 297], [726, 1046, 191, 297], [946, 1046, 193, 297]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Kitchenware & Tableware", "headerX": 85, "headerY": 1382, "headerW": 880, "headerH": 64, "boxes": [[41, 1472, 207, 248], [276, 1471, 206, 249], [504, 1471, 197, 248], [726, 1470, 193, 249], [942, 1470, 199, 249]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Electric Fan", "headerX": 85, "headerY": 1755, "headerW": 500, "headerH": 64, "boxes": [[42, 1842, 206, 248], [278, 1843, 197, 244], [504, 1840, 197, 249], [724, 1839, 192, 250], [940, 1839, 200, 250]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Plasticware", "headerX": 85, "headerY": 2120, "headerW": 500, "headerH": 64, "boxes": [[44, 2190, 207, 232], [278, 2190, 197, 225], [506, 2190, 193, 225], [725, 2190, 200, 231], [945, 2190, 198, 231]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Storage Units", "headerX": 1250, "headerY": 480, "headerW": 500, "headerH": 64, "boxes": [[1199, 579, 207, 334], [1437, 583, 196, 328], [1661, 579, 202, 334], [1893, 583, 192, 328], [2115, 583, 201, 328]], "photoHeights": [190, 190, 190, 190, 190]}, {"name": "Houseware", "headerX": 1250, "headerY": 956, "headerW": 500, "headerH": 64, "boxes": [[1203, 1046, 202, 297], [1437, 1046, 196, 297], [1667, 1046, 198, 297], [1893, 1046, 192, 297], [2115, 1046, 201, 297]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Kitchenware & Tableware", "headerX": 1250, "headerY": 1382, "headerW": 880, "headerH": 64, "boxes": [[1203, 1473, 202, 244], [1435, 1468, 199, 251], [1662, 1468, 208, 251], [1892, 1470, 198, 249], [2113, 1470, 202, 249]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Electric Fan", "headerX": 1250, "headerY": 1755, "headerW": 500, "headerH": 64, "boxes": [[1203, 1840, 202, 249], [1437, 1843, 196, 244], [1664, 1838, 202, 251], [1892, 1839, 195, 250], [2109, 1839, 207, 250]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Plasticware", "headerX": 1250, "headerY": 2120, "headerW": 500, "headerH": 64, "boxes": [[1200, 2190, 209, 231], [1437, 2190, 196, 225], [1667, 2190, 198, 225], [1894, 2190, 199, 224], [2116, 2190, 202, 226]], "photoHeights": [125, 125, 125, 125, 125]}].map((group,index)=>({...group,items:felconV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const felconV2BackClearBoxes=[[33, 573, 225, 348], [268, 573, 217, 348], [487, 569, 218, 354], [716, 573, 211, 348], [936, 573, 213, 348], [33, 1036, 225, 317], [268, 1036, 217, 317], [496, 1036, 213, 317], [716, 1036, 211, 317], [936, 1036, 213, 317], [31, 1462, 227, 268], [266, 1461, 226, 269], [494, 1461, 217, 268], [716, 1460, 213, 269], [932, 1460, 219, 269], [32, 1832, 226, 268], [268, 1833, 217, 264], [494, 1830, 217, 269], [714, 1829, 212, 270], [930, 1829, 220, 270], [34, 2180, 227, 252], [268, 2180, 217, 245], [496, 2180, 213, 245], [715, 2180, 220, 251], [935, 2180, 218, 251], [1189, 569, 227, 354], [1427, 573, 216, 348], [1651, 569, 222, 354], [1883, 573, 212, 348], [2105, 573, 221, 348], [1193, 1036, 222, 317], [1427, 1036, 216, 317], [1657, 1036, 218, 317], [1883, 1036, 212, 317], [2105, 1036, 221, 317], [1193, 1463, 222, 264], [1425, 1458, 219, 271], [1652, 1458, 228, 271], [1882, 1460, 218, 269], [2103, 1460, 222, 269], [1193, 1830, 222, 269], [1427, 1833, 216, 264], [1654, 1828, 222, 271], [1882, 1829, 215, 270], [2099, 1829, 227, 270], [1190, 2180, 229, 251], [1427, 2180, 216, 245], [1657, 2180, 218, 245], [1884, 2180, 219, 244], [2106, 2180, 222, 246]];
let felconV2BackArtwork=null;
function felconV2BackState(){
 if(!state.felconV2Back)state.felconV2Back={slots:felconV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.felconV2Back.groupNames))state.felconV2Back.groupNames=felconV2BackGroups.map(g=>g.name);
 return state.felconV2Back;
}

function seedFelconV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of felconV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 felconV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[FELCON_V2_BACK_ID] ||= 'Template #2 - FELCON BATO - BACK';
 if(!state.templateSettings[FELCON_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[FELCON_V2_BACK_ID]={poster:{...defaults.poster,store:'FELCON BATO',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function felconV2BackCard(index){
 const slots=felconV2BackState().slots,slot=slots[index],group=felconV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function felconV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!felconV2BackArtwork)felconV2BackArtwork=await loadCanvasImage(FELCON_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(felconV2BackArtwork,0,0,3508,2480);
 const slots=felconV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 felconV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=felconV2BackCard(index),large=false;
   const seed=felconV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,felconV2BackCard,felconV2BackGroups,felconV2BackClearBoxes[index],felconV2BackArtwork,FELCON_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===felconV2BackSeeds[index]?.name){
     const seed=felconV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(felconV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
    }
    if(im){
     const scale=Math.min((b.w-16)/im.width,photoH/im.height);
     ctx.save();roundRect(ctx,b.x+8,b.y+7,b.w-16,photoH,10);ctx.clip();
     ctx.drawImage(im,b.x+(b.w-im.width*scale)/2,b.y+7+(photoH-im.height*scale)/2,im.width*scale,im.height*scale);ctx.restore();
    }
    ctx.textAlign='center';ctx.fillStyle='#080808';ctx.font=`800 ${size}px Outfit, Arial, sans-serif`;
    lines.forEach((line,i)=>ctx.fillText(line,b.x+b.w/2,nameBaseline+i*lineHeight,b.w-20));
    if(product){ctx.fillStyle='#ffedc5';roundRect(ctx,b.x+12,priceBaseline-priceSize+2,b.w-24,priceSize+10,24);ctx.fill();ctx.font=`800 ${priceSize}px Outfit, Arial, sans-serif`;ctx.fillStyle='#003b23';ctx.fillText(Number(product.price)>0?money(salePrice(product,slot)):'\u20b1 ____',b.x+b.w/2,priceBaseline,b.w-20)}
   }
   ctx.restore();
  }
 });
 restoreVersion2CardBorders(ctx,FELCON_V2_BACK_ID);
 felconV2BackGroups.forEach((group,index)=>drawFelconV2BackHeader(ctx,group,index));
 return canvas;
}

function felconV2BackLabel(index){return felconV2BackState().groupNames[index]?.trim()||felconV2BackGroups[index].name}
function drawFelconV2BackHeader(ctx,group,index){
 const label=felconV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,FELCON_V2_BACK_ID,index,felconV2BackArtwork,label);
}
function syncFelconV2BackControls(){
 let panel=$('felconV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='felconV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  felconV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='felconV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{felconV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{felconV2BackState().groupNames=felconV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==FELCON_V2_BACK_ID;
 if(!panel.hidden)felconV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('felconV2BackLabel-'+index);if(document.activeElement!==input)input.value=felconV2BackState().groupNames[index]??group.name});
}
