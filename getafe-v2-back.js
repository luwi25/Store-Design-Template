// Editable product cards over the supplied One Plus Getafe artwork.
const GETAFE_V2_BACK_ID='oneplus-getafe-v2-back';
const GETAFE_V2_BACK_ART=__GETAFE_V2_BACK_ART__;
const getafeV2BackSeeds=__GETAFE_V2_BACK_SEEDS__;
const getafeV2BackGroups=[{"name": "Storage Units", "headerX": 45, "headerY": 450, "headerW": 690, "headerH": 65, "boxes": [[50, 545, 195, 275], [285, 545, 195, 275], [510, 545, 195, 275], [735, 545, 195, 275], [950, 545, 195, 275]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Houseware", "headerX": 45, "headerY": 870, "headerW": 690, "headerH": 65, "boxes": [[50, 955, 195, 270], [285, 955, 195, 270], [510, 955, 195, 270], [735, 955, 195, 270], [950, 955, 195, 270]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Kitchenware & Tableware", "headerX": 45, "headerY": 1275, "headerW": 960, "headerH": 65, "boxes": [[50, 1370, 195, 225], [285, 1370, 195, 225], [510, 1370, 195, 225], [735, 1370, 195, 225], [950, 1370, 195, 225]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fan", "headerX": 45, "headerY": 1640, "headerW": 690, "headerH": 65, "boxes": [[50, 1725, 195, 230], [285, 1725, 195, 230], [510, 1725, 195, 230], [735, 1725, 195, 230], [950, 1725, 195, 230]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Plasticware", "headerX": 45, "headerY": 2000, "headerW": 690, "headerH": 65, "boxes": [[50, 2080, 195, 210], [285, 2080, 195, 210], [510, 2080, 195, 210], [735, 2080, 195, 210], [950, 2080, 195, 210]], "photoHeights": [110, 110, 110, 110, 110]}, {"name": "Storage Units", "headerX": 1215, "headerY": 450, "headerW": 690, "headerH": 65, "boxes": [[1220, 545, 195, 275], [1455, 545, 195, 275], [1680, 545, 195, 275], [1905, 545, 195, 275], [2120, 545, 195, 275]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Houseware", "headerX": 1215, "headerY": 870, "headerW": 690, "headerH": 65, "boxes": [[1220, 955, 195, 270], [1455, 955, 195, 270], [1680, 955, 195, 270], [1905, 955, 195, 270], [2120, 955, 195, 270]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Kitchenware & Tableware", "headerX": 1215, "headerY": 1275, "headerW": 960, "headerH": 65, "boxes": [[1220, 1370, 195, 225], [1455, 1370, 195, 225], [1680, 1370, 195, 225], [1905, 1370, 195, 225], [2120, 1370, 195, 225]], "photoHeights": [120, 120, 120, 120, 120]}, {"name": "Electric Fan", "headerX": 1215, "headerY": 1640, "headerW": 690, "headerH": 65, "boxes": [[1220, 1725, 195, 230], [1455, 1725, 195, 230], [1680, 1725, 195, 230], [1905, 1725, 195, 230], [2120, 1725, 195, 230]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Plasticware", "headerX": 1215, "headerY": 2000, "headerW": 690, "headerH": 65, "boxes": [[1220, 2080, 195, 210], [1455, 2080, 195, 210], [1680, 2080, 195, 210], [1905, 2080, 195, 210], [2120, 2080, 195, 210]], "photoHeights": [110, 110, 110, 110, 110]}].map((group,index)=>({...group,items:getafeV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let getafeV2BackArtwork=null;
function getafeV2BackState(){
 if(!state.getafeV2Back)state.getafeV2Back={slots:getafeV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.getafeV2Back.groupNames))state.getafeV2Back.groupNames=getafeV2BackGroups.map(g=>g.name);
 return state.getafeV2Back;
}

function seedGetafeV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of getafeV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 getafeV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[GETAFE_V2_BACK_ID] ||= 'Template #2 - ONE PLUS GETAFE - BACK';
 if(!state.templateSettings[GETAFE_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[GETAFE_V2_BACK_ID]={poster:{...defaults.poster,store:'ONE PLUS GETAFE',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function getafeV2BackCard(index){
 const slots=getafeV2BackState().slots,slot=slots[index],group=getafeV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function getafeV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!getafeV2BackArtwork)getafeV2BackArtwork=await loadCanvasImage(GETAFE_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(getafeV2BackArtwork,0,0,3508,2480);
 const slots=getafeV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 getafeV2BackGroups.forEach((group,groupIndex)=>{
  drawGetafeV2BackHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=getafeV2BackCard(index),large=false;
   const seed=getafeV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,getafeV2BackCard,getafeV2BackGroups,null,getafeV2BackArtwork,GETAFE_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===getafeV2BackSeeds[index]?.name){
     const seed=getafeV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(getafeV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,GETAFE_V2_BACK_ID);
 return canvas;
}

function getafeV2BackLabel(index){return getafeV2BackState().groupNames[index]?.trim()||getafeV2BackGroups[index].name}
function drawGetafeV2BackHeader(ctx,group,index){
 if(getafeV2BackLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#003395';roundRect(ctx,group.headerX,group.headerY,group.headerW,70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(getafeV2BackLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(35),group.headerW-30);ctx.restore();
}
function syncGetafeV2BackControls(){
 let panel=$('getafeV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='getafeV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  getafeV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='getafeV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{getafeV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{getafeV2BackState().groupNames=getafeV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==GETAFE_V2_BACK_ID;
 if(!panel.hidden)getafeV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('getafeV2BackLabel-'+index);if(document.activeElement!==input)input.value=getafeV2BackState().groupNames[index]??group.name});
}
