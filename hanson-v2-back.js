// Editable product cards over the supplied Hanson Cadiz artwork.
const HANSON_V2_BACK_ID='hanson-cadiz-v2-back';
const HANSON_V2_BACK_ART=__HANSON_V2_BACK_ART__;
const hansonV2BackSeeds=__HANSON_V2_BACK_SEEDS__;
const hansonV2BackGroups=[{"name": "Storage Units", "headerX": 130, "headerY": 857, "headerW": 500, "headerH": 65, "boxes": [[40, 941, 222, 302], [288, 941, 193, 302], [507, 941, 197, 302], [730, 941, 194, 302], [950, 941, 190, 302]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Houseware", "headerX": 130, "headerY": 1291, "headerW": 500, "headerH": 65, "boxes": [[40, 1368, 222, 275], [288, 1368, 193, 275], [507, 1368, 197, 275], [730, 1368, 194, 275], [950, 1368, 190, 275]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Kitchenware & Tableware", "headerX": 130, "headerY": 1693, "headerW": 800, "headerH": 65, "boxes": [[40, 1767, 222, 259], [288, 1767, 201, 259], [507, 1767, 197, 259], [730, 1767, 194, 259], [950, 1767, 190, 259]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Plasticware", "headerX": 130, "headerY": 2079, "headerW": 500, "headerH": 65, "boxes": [[40, 2152, 222, 259], [288, 2152, 193, 259], [507, 2152, 197, 259], [730, 2152, 194, 259], [950, 2152, 190, 259]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Electric Fans", "headerX": 1470, "headerY": 381, "headerW": 600, "headerH": 80, "boxes": [[1219, 483, 352, 448], [1598, 483, 329, 448], [1954, 483, 333, 448], [1219, 964, 516, 396], [1762, 964, 525, 396]], "photoHeights": [290, 290, 290, 240, 240]}, {"name": "Kitchenware, Cookware & Plasticware", "headerX": 1435, "headerY": 1390, "headerW": 670, "headerH": 220, "boxes": [[1215, 1763, 339, 246], [1588, 1763, 337, 246], [1956, 1763, 334, 246], [1215, 2044, 339, 311], [1588, 2044, 337, 311], [1956, 2044, 334, 311]], "photoHeights": [140, 140, 140, 170, 170, 170]}].map((group,index)=>({...group,items:hansonV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const hansonV2BackClearBoxes=[[30, 931, 242, 322], [278, 931, 213, 322], [497, 931, 217, 322], [720, 931, 214, 322], [940, 931, 210, 322], [30, 1358, 242, 295], [278, 1358, 213, 295], [497, 1358, 217, 295], [720, 1358, 214, 295], [940, 1358, 210, 295], [30, 1757, 242, 279], [278, 1757, 221, 279], [497, 1757, 217, 279], [720, 1757, 214, 279], [940, 1757, 210, 279], [30, 2142, 242, 279], [278, 2142, 213, 279], [497, 2142, 217, 279], [720, 2142, 214, 279], [940, 2142, 210, 279], [1209, 473, 372, 468], [1588, 473, 349, 468], [1944, 473, 353, 468], [1209, 954, 536, 416], [1752, 954, 545, 416], [1205, 1753, 359, 266], [1578, 1753, 357, 266], [1946, 1753, 354, 266], [1205, 2034, 359, 331], [1578, 2034, 357, 331], [1946, 2034, 354, 331]];
let hansonV2BackArtwork=null;
function hansonV2BackState(){
 if(!state.hansonV2Back)state.hansonV2Back={slots:hansonV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.hansonV2Back.groupNames))state.hansonV2Back.groupNames=hansonV2BackGroups.map(g=>g.name);
 return state.hansonV2Back;
}

function seedHansonV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of hansonV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 hansonV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[HANSON_V2_BACK_ID] ||= 'Template #2 - HANSON CADIZ - BACK';
 if(!state.templateSettings[HANSON_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[HANSON_V2_BACK_ID]={poster:{...defaults.poster,store:'HANSON CADIZ',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function hansonV2BackCard(index){
 const slots=hansonV2BackState().slots,slot=slots[index],group=hansonV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function hansonV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!hansonV2BackArtwork)hansonV2BackArtwork=await loadCanvasImage(HANSON_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(hansonV2BackArtwork,0,0,3508,2480);
 const slots=hansonV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 hansonV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=hansonV2BackCard(index),large=groupIndex>=4;
   const seed=hansonV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,hansonV2BackCard,hansonV2BackGroups,hansonV2BackClearBoxes[index],hansonV2BackArtwork,HANSON_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===hansonV2BackSeeds[index]?.name){
     const seed=hansonV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(hansonV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,HANSON_V2_BACK_ID);
 hansonV2BackGroups.forEach((group,index)=>drawHansonV2BackHeader(ctx,group,index));
 return canvas;
}

function hansonV2BackLabel(index){return hansonV2BackState().groupNames[index]?.trim()||hansonV2BackGroups[index].name}
function drawHansonV2BackHeader(ctx,group,index){
 const label=hansonV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,HANSON_V2_BACK_ID,index,hansonV2BackArtwork,label);
}
function syncHansonV2BackControls(){
 let panel=$('hansonV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='hansonV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  hansonV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='hansonV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{hansonV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{hansonV2BackState().groupNames=hansonV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==HANSON_V2_BACK_ID;
 if(!panel.hidden)hansonV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('hansonV2BackLabel-'+index);if(document.activeElement!==input)input.value=hansonV2BackState().groupNames[index]??group.name});
}
