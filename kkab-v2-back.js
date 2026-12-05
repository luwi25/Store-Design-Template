// Editable product cards over the supplied Kingco Kabankalan artwork.
const KKAB_V2_BACK_ID='kingco-kabankalan-v2-back';
const KKAB_V2_BACK_ART=__KKAB_V2_BACK_ART__;
const kkabV2BackSeeds=__KKAB_V2_BACK_SEEDS__;
const kkabV2BackGroups=[{"name": "Storage Units", "headerX": 110, "headerY": 633, "headerW": 560, "headerH": 65, "boxes": [[46, 733, 211, 309], [286, 733, 191, 309], [504, 733, 196, 309], [727, 733, 185, 309], [940, 733, 191, 309]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Houseware", "headerX": 110, "headerY": 1097, "headerW": 560, "headerH": 65, "boxes": [[46, 1196, 211, 277], [286, 1196, 191, 277], [504, 1196, 196, 277], [727, 1196, 185, 277], [940, 1196, 191, 277]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 110, "headerY": 1528, "headerW": 900, "headerH": 65, "boxes": [[46, 1624, 211, 246], [286, 1624, 191, 246], [504, 1624, 196, 246], [727, 1624, 185, 246], [940, 1624, 191, 246]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Plasticware", "headerX": 110, "headerY": 1921, "headerW": 560, "headerH": 65, "boxes": [[46, 2015, 211, 238], [286, 2015, 191, 238], [504, 2015, 196, 238], [727, 2015, 185, 238], [940, 2015, 191, 238]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Electric Fan", "headerX": 1420, "headerY": 192, "headerW": 760, "headerH": 95, "boxes": [[1217, 352, 337, 505], [1590, 352, 328, 505], [1953, 352, 335, 505], [1291, 903, 441, 433], [1772, 903, 449, 433]], "photoHeights": [325, 325, 325, 285, 285]}, {"name": "Cookware, Kitchenware & More", "headerX": 1290, "headerY": 1390, "headerW": 970, "headerH": 135, "boxes": [[1216, 1580, 338, 340], [1588, 1580, 331, 340], [1954, 1580, 335, 340], [1304, 1963, 427, 362], [1772, 1963, 433, 362]], "photoHeights": [200, 200, 200, 215, 215]}].map((group,index)=>({...group,items:kkabV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const kkabV2BackClearBoxes=[[36, 723, 231, 329], [276, 723, 211, 329], [494, 723, 216, 329], [717, 723, 205, 329], [930, 723, 211, 329], [36, 1186, 231, 297], [276, 1186, 211, 297], [494, 1186, 216, 297], [717, 1186, 205, 297], [930, 1186, 211, 297], [36, 1614, 231, 266], [276, 1614, 211, 266], [494, 1614, 216, 266], [717, 1614, 205, 266], [930, 1614, 211, 266], [36, 2005, 231, 258], [276, 2005, 211, 258], [494, 2005, 216, 258], [717, 2005, 205, 258], [930, 2005, 211, 258], [1207, 342, 357, 525], [1580, 342, 348, 525], [1943, 342, 355, 525], [1281, 893, 461, 453], [1762, 893, 469, 453], [1206, 1570, 358, 360], [1578, 1570, 351, 360], [1944, 1570, 355, 360], [1294, 1953, 447, 382], [1762, 1953, 453, 382]];
let kkabV2BackArtwork=null;
function kkabV2BackState(){
 if(!state.kkabV2Back)state.kkabV2Back={slots:kkabV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.kkabV2Back.groupNames))state.kkabV2Back.groupNames=kkabV2BackGroups.map(g=>g.name);
 return state.kkabV2Back;
}

function seedKkabV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of kkabV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 kkabV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[KKAB_V2_BACK_ID] ||= 'Template #2 - KINGCO KABANKALAN - BACK';
 if(!state.templateSettings[KKAB_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[KKAB_V2_BACK_ID]={poster:{...defaults.poster,store:'KINGCO KABANKALAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function kkabV2BackCard(index){
 const slots=kkabV2BackState().slots,slot=slots[index],group=kkabV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function kkabV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!kkabV2BackArtwork)kkabV2BackArtwork=await loadCanvasImage(KKAB_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(kkabV2BackArtwork,0,0,3508,2480);
 const slots=kkabV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 kkabV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=kkabV2BackCard(index),large=groupIndex>=4;
   const seed=kkabV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,kkabV2BackCard,kkabV2BackGroups,kkabV2BackClearBoxes[index],kkabV2BackArtwork,KKAB_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===kkabV2BackSeeds[index]?.name){
     const seed=kkabV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(kkabV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,KKAB_V2_BACK_ID);
 kkabV2BackGroups.forEach((group,index)=>drawKkabV2BackHeader(ctx,group,index));
 return canvas;
}

function kkabV2BackLabel(index){return kkabV2BackState().groupNames[index]?.trim()||kkabV2BackGroups[index].name}
function drawKkabV2BackHeader(ctx,group,index){
 const label=kkabV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,KKAB_V2_BACK_ID,index,kkabV2BackArtwork,label);
}
function syncKkabV2BackControls(){
 let panel=$('kkabV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='kkabV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  kkabV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='kkabV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{kkabV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{kkabV2BackState().groupNames=kkabV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==KKAB_V2_BACK_ID;
 if(!panel.hidden)kkabV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('kkabV2BackLabel-'+index);if(document.activeElement!==input)input.value=kkabV2BackState().groupNames[index]??group.name});
}
