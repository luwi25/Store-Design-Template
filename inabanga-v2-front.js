// Editable product cards over the supplied Wester Inabanga artwork.
const INABANGA_V2_FRONT_ID='wester-inabanga-v2-front';
const INABANGA_V2_FRONT_ART=__INABANGA_V2_FRONT_ART__;
const inabangaV2FrontSeeds=__INABANGA_V2_FRONT_SEEDS__;
const inabangaV2FrontGroups=[{"name": "Storage Units", "headerX": 45, "headerY": 690, "headerW": 680, "headerH": 85, "boxes": [[40, 835, 215, 445], [280, 835, 195, 445], [495, 835, 195, 445], [715, 835, 195, 445], [935, 835, 195, 445]], "photoHeights": [240, 240, 240, 240, 240]}, {"name": "Houseware", "headerX": 45, "headerY": 1345, "headerW": 680, "headerH": 85, "boxes": [[40, 1465, 215, 395], [280, 1465, 195, 395], [495, 1465, 195, 395], [715, 1465, 195, 395], [935, 1465, 195, 395]], "photoHeights": [220, 220, 220, 220, 220]}, {"name": "Kitchenware & Tableware", "headerX": 45, "headerY": 1910, "headerW": 1040, "headerH": 85, "boxes": [[40, 2030, 215, 350], [280, 2030, 195, 350], [495, 2030, 195, 350], [715, 2030, 195, 350], [935, 2030, 195, 350]], "photoHeights": [180, 180, 180, 180, 180]}, {"name": "Electric Fan", "headerX": 1230, "headerY": 130, "headerW": 1050, "headerH": 120, "boxes": [[1215, 330, 330, 620], [1595, 330, 320, 620], [1970, 330, 320, 620], [1220, 1000, 470, 610], [1745, 1000, 540, 610]], "photoHeights": [410, 410, 410, 420, 420]}, {"name": "Plasticware", "headerX": 1215, "headerY": 1700, "headerW": 680, "headerH": 85, "boxes": [[1210, 1835, 215, 455], [1450, 1835, 195, 455], [1665, 1835, 195, 455], [1885, 1835, 195, 455], [2105, 1835, 195, 455]], "photoHeights": [250, 250, 250, 250, 250]}].map((group,index)=>({...group,items:inabangaV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const inabangaV2FrontClearBoxes=[[22, 815, 246, 475], [273, 815, 207, 475], [482, 815, 220, 475], [704, 815, 212, 475], [918, 815, 228, 475], [22, 1445, 246, 425], [273, 1445, 207, 425], [482, 1445, 220, 425], [704, 1445, 212, 425], [918, 1445, 228, 425], [22, 2015, 246, 370], [273, 2015, 207, 370], [482, 2015, 220, 370], [704, 2015, 212, 370], [918, 2015, 228, 370], [1200, 315, 360, 645], [1580, 315, 350, 645], [1945, 315, 355, 645], [1200, 985, 500, 635], [1725, 985, 575, 635], [1190, 1820, 230, 480], [1422, 1820, 220, 480], [1644, 1820, 210, 480], [1856, 1820, 230, 480], [2088, 1820, 220, 480]];
let inabangaV2FrontArtwork=null;
function inabangaV2FrontState(){
 if(!state.inabangaV2Front)state.inabangaV2Front={slots:inabangaV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.inabangaV2Front.groupNames))state.inabangaV2Front.groupNames=inabangaV2FrontGroups.map(g=>g.name);
 return state.inabangaV2Front;
}

function seedInabangaV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of inabangaV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 inabangaV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[INABANGA_V2_FRONT_ID] ||= 'Template #2 - WESTER INABANGA - FRONT';
 if(!state.templateSettings[INABANGA_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[INABANGA_V2_FRONT_ID]={poster:{...defaults.poster,store:'WESTER INABANGA',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function inabangaV2FrontCard(index){
 const slots=inabangaV2FrontState().slots,slot=slots[index],group=inabangaV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function inabangaV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!inabangaV2FrontArtwork)inabangaV2FrontArtwork=await loadCanvasImage(INABANGA_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(inabangaV2FrontArtwork,0,0,3508,2480);
 const slots=inabangaV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 inabangaV2FrontGroups.forEach((group,groupIndex)=>{
  drawInabangaV2FrontHeader(ctx,group,groupIndex);
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=inabangaV2FrontCard(index),large=groupIndex===3;
   const seed=inabangaV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,inabangaV2FrontCard,inabangaV2FrontGroups,inabangaV2FrontClearBoxes[index],inabangaV2FrontArtwork,INABANGA_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===inabangaV2FrontSeeds[index]?.name){
     const seed=inabangaV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(inabangaV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,INABANGA_V2_FRONT_ID);
 return canvas;
}

function inabangaV2FrontLabel(index){return inabangaV2FrontState().groupNames[index]?.trim()||inabangaV2FrontGroups[index].name}
function drawInabangaV2FrontHeader(ctx,group,index){
 if(inabangaV2FrontLabel(index)===group.name)return;
 ctx.save();ctx.fillStyle='#800020';roundRect(ctx,group.headerX,group.headerY,group.headerW,group.headerH||70,40);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 ${52}px Outfit, Arial, sans-serif`;ctx.fillText(inabangaV2FrontLabel(index).toUpperCase(),group.headerX+group.headerW/2,group.headerY+(group.headerH||70)/2,group.headerW-30);ctx.restore();
}
function syncInabangaV2FrontControls(){
 let panel=$('inabangaV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='inabangaV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  inabangaV2FrontGroups.slice(0,5).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='inabangaV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{inabangaV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{inabangaV2FrontState().groupNames=inabangaV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==INABANGA_V2_FRONT_ID;
 if(!panel.hidden)inabangaV2FrontGroups.slice(0,5).forEach((group,index)=>{const input=$('inabangaV2FrontLabel-'+index);if(document.activeElement!==input)input.value=inabangaV2FrontState().groupNames[index]??group.name});
}
