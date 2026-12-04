// Editable product cards over the supplied Dyson Basay artwork.
const DYSON_V2_BACK_ID='dyson-basay-v2-back';
const DYSON_V2_BACK_ART=__DYSON_V2_BACK_ART__;
const dysonV2BackSeeds=__DYSON_V2_BACK_SEEDS__;
const dysonV2BackGroups=[{"name": "Storage Units", "headerX": 110, "headerY": 520, "headerW": 550, "headerH": 60, "boxes": [[46, 615, 211, 298], [287, 615, 193, 298], [512, 615, 187, 298], [730, 615, 191, 298], [952, 615, 188, 298]], "photoHeights": [165, 165, 165, 165, 165]}, {"name": "Houseware", "headerX": 110, "headerY": 968, "headerW": 550, "headerH": 60, "boxes": [[46, 1050, 211, 285], [287, 1050, 193, 285], [512, 1050, 187, 285], [730, 1050, 191, 285], [952, 1050, 188, 285]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 110, "headerY": 1383, "headerW": 850, "headerH": 60, "boxes": [[46, 1460, 211, 235], [287, 1460, 203, 235], [512, 1460, 187, 235], [730, 1460, 191, 235], [952, 1460, 188, 235]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Electric Fan", "headerX": 110, "headerY": 1737, "headerW": 550, "headerH": 60, "boxes": [[46, 1808, 211, 246], [287, 1808, 193, 246], [512, 1808, 187, 246], [730, 1808, 191, 246], [952, 1808, 188, 246]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Plasticware", "headerX": 110, "headerY": 2095, "headerW": 550, "headerH": 60, "boxes": [[46, 2170, 211, 200], [287, 2170, 193, 200], [512, 2170, 187, 200], [730, 2170, 191, 200], [952, 2170, 188, 200]], "photoHeights": [100, 100, 100, 100, 100]}, {"name": "Storage Units", "headerX": 1290, "headerY": 520, "headerW": 550, "headerH": 60, "boxes": [[1208, 615, 210, 310], [1450, 615, 195, 310], [1675, 615, 187, 310], [1895, 615, 189, 310], [2115, 615, 191, 310]], "photoHeights": [165, 165, 165, 165, 165]}, {"name": "Houseware", "headerX": 1290, "headerY": 968, "headerW": 550, "headerH": 60, "boxes": [[1208, 1050, 210, 297], [1450, 1050, 195, 297], [1675, 1050, 187, 297], [1895, 1050, 189, 297], [2115, 1050, 191, 297]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 1290, "headerY": 1383, "headerW": 850, "headerH": 60, "boxes": [[1208, 1460, 210, 247], [1450, 1460, 195, 247], [1675, 1460, 187, 247], [1895, 1460, 189, 247], [2115, 1460, 191, 247]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Electric Fan", "headerX": 1290, "headerY": 1737, "headerW": 550, "headerH": 60, "boxes": [[1208, 1808, 210, 258], [1450, 1808, 195, 258], [1675, 1808, 187, 258], [1895, 1808, 189, 258], [2115, 1808, 191, 258]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Plasticware", "headerX": 1290, "headerY": 2095, "headerW": 550, "headerH": 60, "boxes": [[1208, 2170, 210, 214], [1450, 2170, 195, 214], [1675, 2170, 187, 214], [1895, 2170, 189, 214], [2115, 2170, 191, 214]], "photoHeights": [100, 100, 100, 100, 100]}].map((group,index)=>({...group,items:dysonV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const dysonV2BackClearBoxes=[[36, 605, 231, 318], [277, 605, 213, 318], [502, 605, 207, 318], [720, 605, 211, 318], [942, 605, 208, 318], [36, 1040, 231, 305], [277, 1040, 213, 305], [502, 1040, 207, 305], [720, 1040, 211, 305], [942, 1040, 208, 305], [36, 1450, 231, 255], [277, 1450, 223, 255], [502, 1450, 207, 255], [720, 1450, 211, 255], [942, 1450, 208, 255], [36, 1798, 231, 266], [277, 1798, 213, 266], [502, 1798, 207, 266], [720, 1798, 211, 266], [942, 1798, 208, 266], [36, 2160, 231, 220], [277, 2160, 213, 220], [502, 2160, 207, 220], [720, 2160, 211, 220], [942, 2160, 208, 220], [1198, 605, 230, 330], [1440, 605, 215, 330], [1665, 605, 207, 330], [1885, 605, 209, 330], [2105, 605, 211, 330], [1198, 1040, 230, 317], [1440, 1040, 215, 317], [1665, 1040, 207, 317], [1885, 1040, 209, 317], [2105, 1040, 211, 317], [1198, 1450, 230, 267], [1440, 1450, 215, 267], [1665, 1450, 207, 267], [1885, 1450, 209, 267], [2105, 1450, 211, 267], [1198, 1798, 230, 278], [1440, 1798, 215, 278], [1665, 1798, 207, 278], [1885, 1798, 209, 278], [2105, 1798, 211, 278], [1198, 2160, 230, 234], [1440, 2160, 215, 234], [1665, 2160, 207, 234], [1885, 2160, 209, 234], [2105, 2160, 211, 234]];
let dysonV2BackArtwork=null;
function dysonV2BackState(){
 if(!state.dysonV2Back)state.dysonV2Back={slots:dysonV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.dysonV2Back.groupNames))state.dysonV2Back.groupNames=dysonV2BackGroups.map(g=>g.name);
 return state.dysonV2Back;
}

function seedDysonV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of dysonV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 dysonV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[DYSON_V2_BACK_ID] ||= 'Template #2 - DYSON BASAY - BACK';
 if(!state.templateSettings[DYSON_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[DYSON_V2_BACK_ID]={poster:{...defaults.poster,store:'DYSON BASAY',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function dysonV2BackCard(index){
 const slots=dysonV2BackState().slots,slot=slots[index],group=dysonV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function dysonV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!dysonV2BackArtwork)dysonV2BackArtwork=await loadCanvasImage(DYSON_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(dysonV2BackArtwork,0,0,3508,2480);
 const slots=dysonV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 dysonV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=dysonV2BackCard(index),large=false;
   const seed=dysonV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,dysonV2BackCard,dysonV2BackGroups,dysonV2BackClearBoxes[index],dysonV2BackArtwork,DYSON_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===dysonV2BackSeeds[index]?.name){
     const seed=dysonV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(dysonV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,DYSON_V2_BACK_ID);
 dysonV2BackGroups.forEach((group,index)=>drawDysonV2BackHeader(ctx,group,index));
 return canvas;
}

function dysonV2BackLabel(index){return dysonV2BackState().groupNames[index]?.trim()||dysonV2BackGroups[index].name}
function drawDysonV2BackHeader(ctx,group,index){
 const label=dysonV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,DYSON_V2_BACK_ID,index,dysonV2BackArtwork,label);
}
function syncDysonV2BackControls(){
 let panel=$('dysonV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='dysonV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  dysonV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='dysonV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{dysonV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{dysonV2BackState().groupNames=dysonV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==DYSON_V2_BACK_ID;
 if(!panel.hidden)dysonV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('dysonV2BackLabel-'+index);if(document.activeElement!==input)input.value=dysonV2BackState().groupNames[index]??group.name});
}
