// Editable product cards over the supplied Kingco Kabankalan artwork.
const KKAB_V2_FRONT_ID='kingco-kabankalan-v2-front';
const KKAB_V2_FRONT_ART=__KKAB_V2_FRONT_ART__;
const kkabV2FrontSeeds=__KKAB_V2_FRONT_SEEDS__;
const kkabV2FrontGroups=[{"name": "Storage Units", "headerX": 110, "headerY": 566, "headerW": 540, "headerH": 60, "boxes": [[61, 647, 205, 275], [294, 647, 194, 275], [515, 647, 196, 275], [738, 647, 181, 275], [946, 647, 191, 275]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Houseware", "headerX": 110, "headerY": 967, "headerW": 540, "headerH": 60, "boxes": [[61, 1048, 205, 255], [294, 1048, 194, 255], [515, 1048, 196, 255], [738, 1048, 181, 255], [946, 1048, 191, 255]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Kitchenware & Tableware", "headerX": 110, "headerY": 1352, "headerW": 860, "headerH": 60, "boxes": [[61, 1435, 205, 228], [294, 1435, 194, 228], [515, 1435, 196, 228], [738, 1435, 181, 228], [946, 1435, 191, 228]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Electric Fan", "headerX": 110, "headerY": 1710, "headerW": 540, "headerH": 60, "boxes": [[61, 1786, 205, 209], [294, 1786, 194, 209], [515, 1786, 196, 209], [738, 1786, 181, 209], [946, 1786, 191, 209]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Plasticware", "headerX": 110, "headerY": 2033, "headerW": 540, "headerH": 60, "boxes": [[61, 2107, 205, 185], [294, 2107, 194, 185], [515, 2107, 196, 185], [738, 2107, 181, 185], [946, 2107, 191, 185]], "photoHeights": [95, 95, 95, 95, 95]}, {"name": "Storage Units", "headerX": 1270, "headerY": 566, "headerW": 540, "headerH": 60, "boxes": [[1225, 647, 201, 275], [1453, 647, 200, 275], [1680, 647, 190, 275], [1897, 647, 184, 275], [2108, 647, 191, 275]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Houseware", "headerX": 1270, "headerY": 967, "headerW": 540, "headerH": 60, "boxes": [[1225, 1048, 201, 255], [1453, 1048, 200, 255], [1680, 1048, 190, 255], [1897, 1048, 184, 255], [2108, 1048, 191, 255]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Kitchenware & Tableware", "headerX": 1270, "headerY": 1352, "headerW": 860, "headerH": 60, "boxes": [[1225, 1435, 201, 228], [1453, 1435, 200, 228], [1680, 1435, 190, 228], [1897, 1435, 184, 228], [2108, 1435, 191, 228]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Electric Fan", "headerX": 1270, "headerY": 1710, "headerW": 540, "headerH": 60, "boxes": [[1225, 1786, 201, 209], [1453, 1786, 200, 209], [1680, 1786, 190, 209], [1897, 1786, 184, 209], [2108, 1786, 191, 209]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Plasticware", "headerX": 1270, "headerY": 2033, "headerW": 540, "headerH": 60, "boxes": [[1225, 2107, 201, 185], [1453, 2107, 200, 185], [1680, 2107, 190, 185], [1897, 2107, 184, 185], [2108, 2107, 191, 185]], "photoHeights": [95, 95, 95, 95, 95]}].map((group,index)=>({...group,items:kkabV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const kkabV2FrontClearBoxes=[[51, 637, 225, 295], [284, 637, 214, 295], [505, 637, 216, 295], [728, 637, 201, 295], [936, 637, 211, 295], [51, 1038, 225, 275], [284, 1038, 214, 275], [505, 1038, 216, 275], [728, 1038, 201, 275], [936, 1038, 211, 275], [51, 1425, 225, 248], [284, 1425, 214, 248], [505, 1425, 216, 248], [728, 1425, 201, 248], [936, 1425, 211, 248], [51, 1776, 225, 229], [284, 1776, 214, 229], [505, 1776, 216, 229], [728, 1776, 201, 229], [936, 1776, 211, 229], [51, 2097, 225, 205], [284, 2097, 214, 205], [505, 2097, 216, 205], [728, 2097, 201, 205], [936, 2097, 211, 205], [1215, 637, 221, 295], [1443, 637, 220, 295], [1670, 637, 210, 295], [1887, 637, 204, 295], [2098, 637, 211, 295], [1215, 1038, 221, 275], [1443, 1038, 220, 275], [1670, 1038, 210, 275], [1887, 1038, 204, 275], [2098, 1038, 211, 275], [1215, 1425, 221, 248], [1443, 1425, 220, 248], [1670, 1425, 210, 248], [1887, 1425, 204, 248], [2098, 1425, 211, 248], [1215, 1776, 221, 229], [1443, 1776, 220, 229], [1670, 1776, 210, 229], [1887, 1776, 204, 229], [2098, 1776, 211, 229], [1215, 2097, 221, 205], [1443, 2097, 220, 205], [1670, 2097, 210, 205], [1887, 2097, 204, 205], [2098, 2097, 211, 205]];
let kkabV2FrontArtwork=null;
function kkabV2FrontState(){
 if(!state.kkabV2Front)state.kkabV2Front={slots:kkabV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.kkabV2Front.groupNames))state.kkabV2Front.groupNames=kkabV2FrontGroups.map(g=>g.name);
 return state.kkabV2Front;
}

function seedKkabV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of kkabV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 kkabV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[KKAB_V2_FRONT_ID] ||= 'Template #2 - KINGCO KABANKALAN - FRONT';
 if(!state.templateSettings[KKAB_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[KKAB_V2_FRONT_ID]={poster:{...defaults.poster,store:'KINGCO KABANKALAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function kkabV2FrontCard(index){
 const slots=kkabV2FrontState().slots,slot=slots[index],group=kkabV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function kkabV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!kkabV2FrontArtwork)kkabV2FrontArtwork=await loadCanvasImage(KKAB_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(kkabV2FrontArtwork,0,0,3508,2480);
 const slots=kkabV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 kkabV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=kkabV2FrontCard(index),large=false;
   const seed=kkabV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,kkabV2FrontCard,kkabV2FrontGroups,kkabV2FrontClearBoxes[index],kkabV2FrontArtwork,KKAB_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===kkabV2FrontSeeds[index]?.name){
     const seed=kkabV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(kkabV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,KKAB_V2_FRONT_ID);
 kkabV2FrontGroups.forEach((group,index)=>drawKkabV2FrontHeader(ctx,group,index));
 return canvas;
}

function kkabV2FrontLabel(index){return kkabV2FrontState().groupNames[index]?.trim()||kkabV2FrontGroups[index].name}
function drawKkabV2FrontHeader(ctx,group,index){
 const label=kkabV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,KKAB_V2_FRONT_ID,index,kkabV2FrontArtwork,label);
}
function syncKkabV2FrontControls(){
 let panel=$('kkabV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='kkabV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  kkabV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='kkabV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{kkabV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{kkabV2FrontState().groupNames=kkabV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==KKAB_V2_FRONT_ID;
 if(!panel.hidden)kkabV2FrontGroups.forEach((group,index)=>{const input=$('kkabV2FrontLabel-'+index);if(document.activeElement!==input)input.value=kkabV2FrontState().groupNames[index]??group.name});
}
