// Editable product cards over the supplied One Plus Getafe artwork.
const GETAFE_V2_FRONT_ID='oneplus-getafe-v2-front';
const GETAFE_V2_FRONT_ART=__GETAFE_V2_FRONT_ART__;
const getafeV2FrontSeeds=__GETAFE_V2_FRONT_SEEDS__;
const getafeV2FrontGroups=[{"name": "Storage Units", "headerX": 45, "headerY": 680, "headerW": 690, "headerH": 65, "boxes": [[50, 780, 195, 310], [285, 780, 195, 310], [510, 780, 195, 310], [735, 780, 195, 310], [950, 780, 195, 310]], "photoHeights": [170, 170, 170, 170, 170]}, {"name": "Houseware", "headerX": 45, "headerY": 1150, "headerW": 690, "headerH": 65, "boxes": [[50, 1245, 195, 280], [285, 1245, 195, 280], [510, 1245, 195, 280], [735, 1245, 195, 280], [950, 1245, 195, 280]], "photoHeights": [150, 150, 150, 150, 150]}, {"name": "Kitchenware & Tableware", "headerX": 45, "headerY": 1585, "headerW": 960, "headerH": 65, "boxes": [[50, 1685, 195, 245], [285, 1685, 195, 245], [510, 1685, 195, 245], [735, 1685, 195, 245], [950, 1685, 195, 245]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Plasticware", "headerX": 45, "headerY": 1980, "headerW": 690, "headerH": 65, "boxes": [[50, 2075, 195, 250], [285, 2075, 195, 250], [510, 2075, 195, 250], [735, 2075, 195, 250], [950, 2075, 195, 250]], "photoHeights": [130, 130, 130, 130, 130]}, {"name": "Electric Fan", "headerX": 1300, "headerY": 220, "headerW": 900, "headerH": 100, "boxes": [[1220, 380, 320, 470], [1595, 380, 320, 470], [1960, 380, 325, 470], [1300, 905, 420, 390], [1785, 905, 425, 390]], "photoHeights": [305, 305, 305, 250, 250]}, {"name": "Cookware, Kitchenware & More", "headerX": 1250, "headerY": 1400, "headerW": 1000, "headerH": 120, "boxes": [[1230, 1585, 325, 325], [1605, 1585, 310, 325], [1965, 1585, 320, 325], [1300, 1965, 420, 350], [1785, 1965, 425, 350]], "photoHeights": [190, 190, 190, 215, 215]}].map((group,index)=>({...group,items:getafeV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
let getafeV2FrontArtwork=null;
function getafeV2FrontState(){
 if(!state.getafeV2Front)state.getafeV2Front={slots:getafeV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.getafeV2Front.groupNames))state.getafeV2Front.groupNames=getafeV2FrontGroups.map(g=>g.name);
 return state.getafeV2Front;
}

function seedGetafeV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of getafeV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 getafeV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[GETAFE_V2_FRONT_ID] ||= 'Template #2 - ONE PLUS GETAFE - FRONT';
 if(!state.templateSettings[GETAFE_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[GETAFE_V2_FRONT_ID]={poster:{...defaults.poster,store:'ONE PLUS GETAFE',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function getafeV2FrontCard(index){
 const slots=getafeV2FrontState().slots,slot=slots[index],group=getafeV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function getafeV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!getafeV2FrontArtwork)getafeV2FrontArtwork=await loadCanvasImage(GETAFE_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(getafeV2FrontArtwork,0,0,3508,2480);
 const slots=getafeV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 getafeV2FrontGroups.forEach((group,groupIndex)=>{
  drawGetafeV2FrontHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=getafeV2FrontCard(index),large=groupIndex>=4;
   const seed=getafeV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,getafeV2FrontCard,getafeV2FrontGroups,null,getafeV2FrontArtwork,GETAFE_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===getafeV2FrontSeeds[index]?.name){
     const seed=getafeV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(getafeV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,GETAFE_V2_FRONT_ID);
 return canvas;
}

function getafeV2FrontLabel(index){return getafeV2FrontState().groupNames[index]?.trim()||getafeV2FrontGroups[index].name}
function drawGetafeV2FrontHeader(ctx,group,index){
 if(getafeV2FrontLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#003395';roundRect(ctx,group.headerX,group.headerY,group.headerW,group.headerH||70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(getafeV2FrontLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(group.headerH||70)/2,group.headerW-30);ctx.restore();
}
function syncGetafeV2FrontControls(){
 let panel=$('getafeV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='getafeV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  getafeV2FrontGroups.slice(0,6).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='getafeV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{getafeV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{getafeV2FrontState().groupNames=getafeV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==GETAFE_V2_FRONT_ID;
 if(!panel.hidden)getafeV2FrontGroups.slice(0,6).forEach((group,index)=>{const input=$('getafeV2FrontLabel-'+index);if(document.activeElement!==input)input.value=getafeV2FrontState().groupNames[index]??group.name});
}
