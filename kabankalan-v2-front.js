// Editable product cards over the supplied Dyson Kabankalan artwork.
const KABANKALAN_V2_FRONT_ID='dyson-kabankalan-v2-front';
const KABANKALAN_V2_FRONT_ART=__KABANKALAN_V2_FRONT_ART__;
const kabankalanV2FrontSeeds=__KABANKALAN_V2_FRONT_SEEDS__;
const kabankalanV2FrontGroups=[{"name": "Storage Units", "headerX": 80, "headerY": 643, "headerW": 550, "headerH": 65, "boxes": [[38, 734, 215, 330], [279, 734, 202, 330], [507, 734, 197, 330], [730, 734, 195, 330], [951, 734, 187, 330]], "photoHeights": [175, 175, 175, 175, 175]}, {"name": "Houseware", "headerX": 80, "headerY": 1108, "headerW": 550, "headerH": 65, "boxes": [[38, 1198, 215, 277], [279, 1198, 202, 277], [507, 1198, 197, 277], [730, 1198, 195, 277], [951, 1198, 187, 277]], "photoHeights": [155, 155, 155, 155, 155]}, {"name": "Kitchenware & Tableware", "headerX": 80, "headerY": 1530, "headerW": 900, "headerH": 65, "boxes": [[38, 1615, 215, 252], [279, 1615, 202, 252], [507, 1615, 197, 252], [730, 1615, 195, 252], [951, 1615, 187, 252]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Plasticware", "headerX": 80, "headerY": 1918, "headerW": 550, "headerH": 65, "boxes": [[38, 2007, 215, 250], [279, 2007, 202, 250], [507, 2007, 197, 250], [730, 2007, 195, 250], [951, 2007, 187, 250]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Electric Fan", "headerX": 1460, "headerY": 160, "headerW": 650, "headerH": 90, "boxes": [[1217, 298, 332, 504], [1587, 298, 326, 504], [1950, 298, 335, 504], [1244, 843, 488, 420], [1771, 843, 487, 420]], "photoHeights": [305, 305, 305, 260, 260]}, {"name": "Cookware, Kitchenware & More", "headerX": 1300, "headerY": 1315, "headerW": 940, "headerH": 135, "boxes": [[1219, 1504, 334, 358], [1588, 1504, 327, 358], [1950, 1504, 335, 358], [1241, 1904, 492, 395], [1772, 1904, 496, 395]], "photoHeights": [210, 210, 210, 230, 230]}].map((group,index)=>({...group,items:kabankalanV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const kabankalanV2FrontClearBoxes=[[28, 724, 235, 350], [269, 724, 222, 350], [497, 724, 217, 350], [720, 724, 215, 350], [941, 724, 207, 350], [28, 1188, 235, 297], [269, 1188, 222, 297], [497, 1188, 217, 297], [720, 1188, 215, 297], [941, 1188, 207, 297], [28, 1605, 235, 272], [269, 1605, 222, 272], [497, 1605, 217, 272], [720, 1605, 215, 272], [941, 1605, 207, 272], [28, 1997, 235, 270], [269, 1997, 222, 270], [497, 1997, 217, 270], [720, 1997, 215, 270], [941, 1997, 207, 270], [1207, 288, 352, 524], [1577, 288, 346, 524], [1940, 288, 355, 524], [1234, 833, 508, 440], [1761, 833, 507, 440], [1209, 1494, 354, 378], [1578, 1494, 347, 378], [1940, 1494, 355, 378], [1231, 1894, 512, 415], [1762, 1894, 516, 415]];
let kabankalanV2FrontArtwork=null;
function kabankalanV2FrontState(){
 if(!state.kabankalanV2Front)state.kabankalanV2Front={slots:kabankalanV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.kabankalanV2Front.groupNames))state.kabankalanV2Front.groupNames=kabankalanV2FrontGroups.map(g=>g.name);
 return state.kabankalanV2Front;
}

function seedKabankalanV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of kabankalanV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 kabankalanV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[KABANKALAN_V2_FRONT_ID] ||= 'Template #2 - DYSON KABANKALAN - FRONT';
 if(!state.templateSettings[KABANKALAN_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[KABANKALAN_V2_FRONT_ID]={poster:{...defaults.poster,store:'DYSON KABANKALAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function kabankalanV2FrontCard(index){
 const slots=kabankalanV2FrontState().slots,slot=slots[index],group=kabankalanV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function kabankalanV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!kabankalanV2FrontArtwork)kabankalanV2FrontArtwork=await loadCanvasImage(KABANKALAN_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(kabankalanV2FrontArtwork,0,0,3508,2480);
 const slots=kabankalanV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 kabankalanV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=kabankalanV2FrontCard(index),large=groupIndex>=4;
   const seed=kabankalanV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,kabankalanV2FrontCard,kabankalanV2FrontGroups,kabankalanV2FrontClearBoxes[index],kabankalanV2FrontArtwork,KABANKALAN_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===kabankalanV2FrontSeeds[index]?.name){
     const seed=kabankalanV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(kabankalanV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,KABANKALAN_V2_FRONT_ID);
 kabankalanV2FrontGroups.forEach((group,index)=>drawKabankalanV2FrontHeader(ctx,group,index));
 return canvas;
}

function kabankalanV2FrontLabel(index){return kabankalanV2FrontState().groupNames[index]?.trim()||kabankalanV2FrontGroups[index].name}
function drawKabankalanV2FrontHeader(ctx,group,index){
 const label=kabankalanV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,KABANKALAN_V2_FRONT_ID,index,kabankalanV2FrontArtwork,label);
}
function syncKabankalanV2FrontControls(){
 let panel=$('kabankalanV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='kabankalanV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  kabankalanV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='kabankalanV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{kabankalanV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{kabankalanV2FrontState().groupNames=kabankalanV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==KABANKALAN_V2_FRONT_ID;
 if(!panel.hidden)kabankalanV2FrontGroups.forEach((group,index)=>{const input=$('kabankalanV2FrontLabel-'+index);if(document.activeElement!==input)input.value=kabankalanV2FrontState().groupNames[index]??group.name});
}
