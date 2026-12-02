// Editable product cards over the supplied Molly Guindulman artwork.
const MOLLY_V2_BACK_ID='molly-guindulman-v2-back';
const MOLLY_V2_BACK_ART=__MOLLY_V2_BACK_ART__;
const mollyV2BackSeeds=__MOLLY_V2_BACK_SEEDS__;
const mollyV2BackGroups=[{"name": "Storage Units", "headerX": 50, "headerY": 555, "headerW": 670, "headerH": 65, "boxes": [[60, 650, 195, 285], [290, 650, 195, 285], [515, 650, 195, 285], [735, 650, 195, 285], [950, 650, 195, 285]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Houseware", "headerX": 50, "headerY": 985, "headerW": 670, "headerH": 65, "boxes": [[60, 1075, 195, 245], [290, 1075, 195, 245], [515, 1075, 195, 245], [735, 1075, 195, 245], [950, 1075, 195, 245]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Kitchenware & Tableware", "headerX": 50, "headerY": 1370, "headerW": 950, "headerH": 65, "boxes": [[60, 1455, 195, 220], [290, 1455, 195, 220], [515, 1455, 195, 220], [735, 1455, 195, 220], [950, 1455, 195, 220]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Electric Fan", "headerX": 50, "headerY": 1720, "headerW": 670, "headerH": 65, "boxes": [[60, 1805, 195, 220], [290, 1805, 195, 220], [515, 1805, 195, 220], [735, 1805, 195, 220], [950, 1805, 195, 220]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Plasticware", "headerX": 50, "headerY": 2060, "headerW": 670, "headerH": 65, "boxes": [[60, 2135, 195, 195], [290, 2135, 195, 195], [515, 2135, 195, 195], [735, 2135, 195, 195], [950, 2135, 195, 195]], "photoHeights": [95, 95, 95, 95, 95]}, {"name": "Storage Units", "headerX": 1220, "headerY": 555, "headerW": 670, "headerH": 65, "boxes": [[1230, 650, 195, 285], [1460, 650, 195, 285], [1685, 650, 195, 285], [1905, 650, 195, 285], [2120, 650, 195, 285]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Houseware", "headerX": 1220, "headerY": 985, "headerW": 670, "headerH": 65, "boxes": [[1230, 1075, 195, 245], [1460, 1075, 195, 245], [1685, 1075, 195, 245], [1905, 1075, 195, 245], [2120, 1075, 195, 245]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Kitchenware & Tableware", "headerX": 1220, "headerY": 1370, "headerW": 950, "headerH": 65, "boxes": [[1230, 1455, 195, 220], [1460, 1455, 195, 220], [1685, 1455, 195, 220], [1905, 1455, 195, 220], [2120, 1455, 195, 220]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Electric Fan", "headerX": 1220, "headerY": 1720, "headerW": 670, "headerH": 65, "boxes": [[1230, 1805, 195, 220], [1460, 1805, 195, 220], [1685, 1805, 195, 220], [1905, 1805, 195, 220], [2120, 1805, 195, 220]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Plasticware", "headerX": 1220, "headerY": 2060, "headerW": 670, "headerH": 65, "boxes": [[1230, 2135, 195, 195], [1460, 2135, 195, 195], [1685, 2135, 195, 195], [1905, 2135, 195, 195], [2120, 2135, 195, 195]], "photoHeights": [95, 95, 95, 95, 95]}].map((group,index)=>({...group,items:mollyV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let mollyV2BackArtwork=null;
function mollyV2BackState(){
 if(!state.mollyV2Back)state.mollyV2Back={slots:mollyV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.mollyV2Back.groupNames))state.mollyV2Back.groupNames=mollyV2BackGroups.map(g=>g.name);
 return state.mollyV2Back;
}

function seedMollyV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of mollyV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 mollyV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[MOLLY_V2_BACK_ID] ||= 'Template #2 - MOLLY GUINDULMAN - BACK';
 if(!state.templateSettings[MOLLY_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[MOLLY_V2_BACK_ID]={poster:{...defaults.poster,store:'MOLLY GUINDULMAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function mollyV2BackCard(index){
 const slots=mollyV2BackState().slots,slot=slots[index],group=mollyV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function mollyV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!mollyV2BackArtwork)mollyV2BackArtwork=await loadCanvasImage(MOLLY_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(mollyV2BackArtwork,0,0,3508,2480);
 const slots=mollyV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 mollyV2BackGroups.forEach((group,groupIndex)=>{
  drawMollyV2BackHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=mollyV2BackCard(index),large=false;
   const seed=mollyV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,mollyV2BackCard,mollyV2BackGroups,null,mollyV2BackArtwork,MOLLY_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===mollyV2BackSeeds[index]?.name){
     const seed=mollyV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(mollyV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,MOLLY_V2_BACK_ID);
 return canvas;
}

function mollyV2BackLabel(index){return mollyV2BackState().groupNames[index]?.trim()||mollyV2BackGroups[index].name}
function drawMollyV2BackHeader(ctx,group,index){
 if(mollyV2BackLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#007d80';roundRect(ctx,group.headerX,group.headerY,group.headerW,70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(mollyV2BackLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(35),group.headerW-30);ctx.restore();
}
function syncMollyV2BackControls(){
 let panel=$('mollyV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='mollyV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  mollyV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='mollyV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{mollyV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{mollyV2BackState().groupNames=mollyV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==MOLLY_V2_BACK_ID;
 if(!panel.hidden)mollyV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('mollyV2BackLabel-'+index);if(document.activeElement!==input)input.value=mollyV2BackState().groupNames[index]??group.name});
}
