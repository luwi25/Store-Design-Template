// Editable product cards over the supplied Hanson Cadiz artwork.
const HANSON_V2_FRONT_ID='hanson-cadiz-v2-front';
const HANSON_V2_FRONT_ART=__HANSON_V2_FRONT_ART__;
const hansonV2FrontSeeds=__HANSON_V2_FRONT_SEEDS__;
const hansonV2FrontGroups=[{"name": "Storage Units", "headerX": 100, "headerY": 543, "headerW": 450, "headerH": 55, "boxes": [[42, 610, 214, 286], [281, 610, 201, 286], [508, 610, 194, 286], [728, 610, 188, 286], [943, 610, 191, 286]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Houseware", "headerX": 100, "headerY": 936, "headerW": 450, "headerH": 55, "boxes": [[42, 1001, 214, 270], [281, 1001, 201, 270], [508, 1001, 194, 270], [728, 1001, 188, 270], [943, 1001, 191, 270]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Kitchenware & Tableware", "headerX": 100, "headerY": 1316, "headerW": 770, "headerH": 55, "boxes": [[42, 1382, 214, 242], [281, 1382, 209, 242], [508, 1382, 194, 242], [728, 1382, 188, 242], [943, 1382, 191, 242]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Electric Fans", "headerX": 100, "headerY": 1664, "headerW": 450, "headerH": 55, "boxes": [[42, 1728, 214, 263], [281, 1728, 201, 263], [508, 1728, 194, 263], [728, 1712, 188, 279], [943, 1712, 191, 279]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Plasticware", "headerX": 100, "headerY": 2029, "headerW": 450, "headerH": 55, "boxes": [[42, 2093, 214, 260], [281, 2093, 201, 260], [508, 2093, 194, 260], [728, 2093, 188, 260], [943, 2093, 191, 260]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Storage Units", "headerX": 1280, "headerY": 543, "headerW": 450, "headerH": 55, "boxes": [[1211, 610, 205, 286], [1441, 610, 194, 286], [1661, 610, 197, 286], [1884, 610, 190, 286], [2100, 610, 202, 286]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Houseware", "headerX": 1280, "headerY": 936, "headerW": 450, "headerH": 55, "boxes": [[1211, 1001, 205, 270], [1441, 1001, 194, 270], [1661, 1001, 197, 270], [1884, 1001, 190, 270], [2100, 1001, 202, 270]], "photoHeights": [140, 140, 140, 140, 140]}, {"name": "Kitchenware & Tableware", "headerX": 1280, "headerY": 1316, "headerW": 770, "headerH": 55, "boxes": [[1211, 1382, 205, 242], [1441, 1382, 194, 242], [1661, 1382, 205, 242], [1884, 1382, 190, 242], [2100, 1382, 202, 242]], "photoHeights": [115, 115, 115, 115, 115]}, {"name": "Electric Fans", "headerX": 1280, "headerY": 1664, "headerW": 450, "headerH": 55, "boxes": [[1211, 1728, 205, 263], [1441, 1728, 194, 263], [1661, 1728, 197, 263], [1884, 1712, 190, 279], [2100, 1712, 202, 279]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Plasticware", "headerX": 1280, "headerY": 2029, "headerW": 450, "headerH": 55, "boxes": [[1211, 2093, 205, 260], [1441, 2093, 194, 260], [1661, 2093, 197, 260], [1884, 2093, 190, 260], [2100, 2093, 202, 260]], "photoHeights": [120, 120, 120, 120, 120]}].map((group,index)=>({...group,items:hansonV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const hansonV2FrontClearBoxes=[[32, 600, 234, 306], [271, 600, 221, 306], [498, 600, 214, 306], [718, 600, 208, 306], [933, 600, 211, 306], [32, 991, 234, 290], [271, 991, 221, 290], [498, 991, 214, 290], [718, 991, 208, 290], [933, 991, 211, 290], [32, 1372, 234, 262], [271, 1372, 229, 262], [498, 1372, 214, 262], [718, 1372, 208, 262], [933, 1372, 211, 262], [32, 1718, 234, 283], [271, 1718, 221, 283], [498, 1718, 214, 283], [718, 1702, 208, 299], [933, 1702, 211, 299], [32, 2083, 234, 280], [271, 2083, 221, 280], [498, 2083, 214, 280], [718, 2083, 208, 280], [933, 2083, 211, 280], [1201, 600, 225, 306], [1431, 600, 214, 306], [1651, 600, 217, 306], [1874, 600, 210, 306], [2090, 600, 222, 306], [1201, 991, 225, 290], [1431, 991, 214, 290], [1651, 991, 217, 290], [1874, 991, 210, 290], [2090, 991, 222, 290], [1201, 1372, 225, 262], [1431, 1372, 214, 262], [1651, 1372, 225, 262], [1874, 1372, 210, 262], [2090, 1372, 222, 262], [1201, 1718, 225, 283], [1431, 1718, 214, 283], [1651, 1718, 217, 283], [1874, 1702, 210, 299], [2090, 1702, 222, 299], [1201, 2083, 225, 280], [1431, 2083, 214, 280], [1651, 2083, 217, 280], [1874, 2083, 210, 280], [2090, 2083, 222, 280]];
let hansonV2FrontArtwork=null;
function hansonV2FrontState(){
 if(!state.hansonV2Front)state.hansonV2Front={slots:hansonV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.hansonV2Front.groupNames))state.hansonV2Front.groupNames=hansonV2FrontGroups.map(g=>g.name);
 return state.hansonV2Front;
}

function seedHansonV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of hansonV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 hansonV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[HANSON_V2_FRONT_ID] ||= 'Template #2 - HANSON CADIZ - FRONT';
 if(!state.templateSettings[HANSON_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[HANSON_V2_FRONT_ID]={poster:{...defaults.poster,store:'HANSON CADIZ',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function hansonV2FrontCard(index){
 const slots=hansonV2FrontState().slots,slot=slots[index],group=hansonV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function hansonV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!hansonV2FrontArtwork)hansonV2FrontArtwork=await loadCanvasImage(HANSON_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(hansonV2FrontArtwork,0,0,3508,2480);
 const slots=hansonV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 hansonV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=hansonV2FrontCard(index),large=false;
   const seed=hansonV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,hansonV2FrontCard,hansonV2FrontGroups,hansonV2FrontClearBoxes[index],hansonV2FrontArtwork,HANSON_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===hansonV2FrontSeeds[index]?.name){
     const seed=hansonV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(hansonV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,HANSON_V2_FRONT_ID);
 hansonV2FrontGroups.forEach((group,index)=>drawHansonV2FrontHeader(ctx,group,index));
 return canvas;
}

function hansonV2FrontLabel(index){return hansonV2FrontState().groupNames[index]?.trim()||hansonV2FrontGroups[index].name}
function drawHansonV2FrontHeader(ctx,group,index){
 const label=hansonV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,HANSON_V2_FRONT_ID,index,hansonV2FrontArtwork,label);
}
function syncHansonV2FrontControls(){
 let panel=$('hansonV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='hansonV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  hansonV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='hansonV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{hansonV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{hansonV2FrontState().groupNames=hansonV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==HANSON_V2_FRONT_ID;
 if(!panel.hidden)hansonV2FrontGroups.forEach((group,index)=>{const input=$('hansonV2FrontLabel-'+index);if(document.activeElement!==input)input.value=hansonV2FrontState().groupNames[index]??group.name});
}
