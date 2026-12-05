// Editable product cards over the supplied Kingco Santa Catalina artwork.
const CATALINA_V2_FRONT_ID='kingco-santa-catalina-v2-front';
const CATALINA_V2_FRONT_ART=__CATALINA_V2_FRONT_ART__;
const catalinaV2FrontSeeds=__CATALINA_V2_FRONT_SEEDS__;
const catalinaV2FrontGroups=[{"name": "Storage Units", "headerX": 100, "headerY": 625, "headerW": 550, "headerH": 65, "boxes": [[49, 719, 214, 326], [290, 719, 191, 326], [506, 719, 187, 326], [718, 719, 186, 326], [930, 719, 194, 326]], "photoHeights": [180, 180, 180, 180, 180]}, {"name": "Houseware", "headerX": 100, "headerY": 1102, "headerW": 550, "headerH": 65, "boxes": [[49, 1189, 214, 286], [290, 1189, 191, 286], [506, 1189, 187, 286], [718, 1189, 186, 286], [930, 1189, 194, 286]], "photoHeights": [165, 165, 165, 165, 165]}, {"name": "Kitchenware & Tableware", "headerX": 100, "headerY": 1530, "headerW": 910, "headerH": 65, "boxes": [[49, 1628, 214, 244], [290, 1628, 191, 244], [506, 1628, 187, 244], [718, 1628, 186, 244], [930, 1628, 194, 244]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Plasticware", "headerX": 100, "headerY": 1930, "headerW": 550, "headerH": 65, "boxes": [[49, 2014, 214, 256], [290, 2014, 191, 256], [506, 2014, 187, 256], [718, 2014, 186, 256], [930, 2014, 194, 256]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Electric Fan", "headerX": 1500, "headerY": 160, "headerW": 700, "headerH": 95, "boxes": [[1204, 338, 339, 483], [1583, 338, 335, 483], [1956, 338, 335, 483], [1275, 865, 457, 411], [1779, 865, 445, 411]], "photoHeights": [305, 305, 305, 260, 260]}, {"name": "Cookware, Kitchenware & More", "headerX": 1435, "headerY": 1360, "headerW": 800, "headerH": 120, "boxes": [[1204, 1550, 341, 335], [1585, 1550, 334, 335], [1957, 1550, 334, 335], [1290, 1935, 432, 375], [1768, 1935, 440, 375]], "photoHeights": [200, 200, 200, 220, 220]}].map((group,index)=>({...group,items:catalinaV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const catalinaV2FrontClearBoxes=[[39, 709, 234, 346], [280, 709, 211, 346], [496, 709, 207, 346], [708, 709, 206, 346], [920, 709, 214, 346], [39, 1179, 234, 306], [280, 1179, 211, 306], [496, 1179, 207, 306], [708, 1179, 206, 306], [920, 1179, 214, 306], [39, 1618, 234, 264], [280, 1618, 211, 264], [496, 1618, 207, 264], [708, 1618, 206, 264], [920, 1618, 214, 264], [39, 2004, 234, 276], [280, 2004, 211, 276], [496, 2004, 207, 276], [708, 2004, 206, 276], [920, 2004, 214, 276], [1194, 328, 359, 503], [1573, 328, 355, 503], [1946, 328, 355, 503], [1265, 855, 477, 431], [1769, 855, 465, 431], [1194, 1540, 361, 355], [1575, 1540, 354, 355], [1947, 1540, 354, 355], [1280, 1925, 452, 395], [1758, 1925, 460, 395]];
let catalinaV2FrontArtwork=null;
function catalinaV2FrontState(){
 if(!state.catalinaV2Front)state.catalinaV2Front={slots:catalinaV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.catalinaV2Front.groupNames))state.catalinaV2Front.groupNames=catalinaV2FrontGroups.map(g=>g.name);
 return state.catalinaV2Front;
}

function seedCatalinaV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of catalinaV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 catalinaV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[CATALINA_V2_FRONT_ID] ||= 'Template #2 - KINGCO SANTA CATALINA - FRONT';
 if(!state.templateSettings[CATALINA_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[CATALINA_V2_FRONT_ID]={poster:{...defaults.poster,store:'KINGCO SANTA CATALINA',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function catalinaV2FrontCard(index){
 const slots=catalinaV2FrontState().slots,slot=slots[index],group=catalinaV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function catalinaV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!catalinaV2FrontArtwork)catalinaV2FrontArtwork=await loadCanvasImage(CATALINA_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(catalinaV2FrontArtwork,0,0,3508,2480);
 const slots=catalinaV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 catalinaV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=catalinaV2FrontCard(index),large=groupIndex>=4;
   const seed=catalinaV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,catalinaV2FrontCard,catalinaV2FrontGroups,catalinaV2FrontClearBoxes[index],catalinaV2FrontArtwork,CATALINA_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===catalinaV2FrontSeeds[index]?.name){
     const seed=catalinaV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(catalinaV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,CATALINA_V2_FRONT_ID);
 catalinaV2FrontGroups.forEach((group,index)=>drawCatalinaV2FrontHeader(ctx,group,index));
 return canvas;
}

function catalinaV2FrontLabel(index){return catalinaV2FrontState().groupNames[index]?.trim()||catalinaV2FrontGroups[index].name}
function drawCatalinaV2FrontHeader(ctx,group,index){
 const label=catalinaV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,CATALINA_V2_FRONT_ID,index,catalinaV2FrontArtwork,label);
}
function syncCatalinaV2FrontControls(){
 let panel=$('catalinaV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='catalinaV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  catalinaV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='catalinaV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{catalinaV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{catalinaV2FrontState().groupNames=catalinaV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==CATALINA_V2_FRONT_ID;
 if(!panel.hidden)catalinaV2FrontGroups.forEach((group,index)=>{const input=$('catalinaV2FrontLabel-'+index);if(document.activeElement!==input)input.value=catalinaV2FrontState().groupNames[index]??group.name});
}
