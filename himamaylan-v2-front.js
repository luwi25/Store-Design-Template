// Editable product cards over the supplied Dyson Himamaylan artwork.
const HIMAMAYLAN_V2_FRONT_ID='dyson-himamaylan-v2-front';
const HIMAMAYLAN_V2_FRONT_ART=__HIMAMAYLAN_V2_FRONT_ART__;
const himamaylanV2FrontSeeds=__HIMAMAYLAN_V2_FRONT_SEEDS__;
const himamaylanV2FrontGroups=[{"name": "Storage Units", "headerX": 330, "headerY": 910, "headerW": 550, "headerH": 65, "boxes": [[30, 1005, 217, 340], [276, 1005, 199, 340], [506, 1005, 190, 340], [727, 1005, 186, 340], [944, 1005, 191, 340]], "photoHeights": [165, 165, 165, 165, 165]}, {"name": "Houseware", "headerX": 330, "headerY": 1390, "headerW": 550, "headerH": 65, "boxes": [[30, 1487, 217, 320], [276, 1487, 199, 320], [506, 1487, 190, 320], [727, 1487, 186, 320], [944, 1487, 191, 320]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Kitchenware & Tableware", "headerX": 210, "headerY": 1850, "headerW": 810, "headerH": 65, "boxes": [[30, 1948, 217, 372], [276, 1948, 199, 372], [506, 1948, 190, 372], [727, 1948, 186, 372], [944, 1948, 191, 372]], "photoHeights": [160, 160, 160, 160, 160]}, {"name": "Electric Fan", "headerX": 1500, "headerY": 104, "headerW": 550, "headerH": 65, "boxes": [[1206, 200, 203, 395], [1437, 209, 194, 386], [1660, 209, 191, 386], [1882, 209, 196, 386], [2111, 209, 195, 386]], "photoHeights": [205, 205, 205, 205, 205]}, {"name": "Kitchenware", "headerX": 1500, "headerY": 648, "headerW": 550, "headerH": 65, "boxes": [[1206, 734, 203, 354], [1437, 746, 194, 342], [1660, 746, 191, 342], [1882, 746, 196, 342], [2111, 746, 195, 342]], "photoHeights": [165, 165, 165, 165, 165]}, {"name": "Tableware", "headerX": 1500, "headerY": 1135, "headerW": 550, "headerH": 65, "boxes": [[1206, 1230, 203, 295], [1437, 1230, 194, 295], [1660, 1230, 191, 295], [1882, 1230, 196, 295], [2111, 1190, 195, 335]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Plasticware", "headerX": 1500, "headerY": 1565, "headerW": 550, "headerH": 65, "boxes": [[1206, 1650, 203, 300], [1437, 1665, 194, 285], [1660, 1665, 191, 285], [1882, 1665, 196, 285], [2111, 1628, 195, 322]], "photoHeights": [145, 145, 145, 145, 145]}, {"name": "Household Essentials", "headerX": 1410, "headerY": 1993, "headerW": 720, "headerH": 65, "boxes": [[1206, 2085, 203, 299], [1437, 2085, 194, 299], [1660, 2085, 191, 299], [1882, 2085, 196, 299], [2111, 2085, 195, 299]], "photoHeights": [145, 145, 145, 145, 145]}].map((group,index)=>({...group,items:himamaylanV2FrontSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const himamaylanV2FrontClearBoxes=[[20, 995, 237, 360], [266, 995, 219, 360], [496, 995, 210, 360], [717, 995, 206, 360], [934, 995, 211, 360], [20, 1477, 237, 340], [266, 1477, 219, 340], [496, 1477, 210, 340], [717, 1477, 206, 340], [934, 1477, 211, 340], [20, 1938, 237, 392], [266, 1938, 219, 392], [496, 1938, 210, 392], [717, 1938, 206, 392], [934, 1938, 211, 392], [1196, 190, 223, 415], [1427, 199, 214, 406], [1650, 199, 211, 406], [1872, 199, 216, 406], [2101, 199, 215, 406], [1196, 724, 223, 374], [1427, 736, 214, 362], [1650, 736, 211, 362], [1872, 736, 216, 362], [2101, 736, 215, 362], [1196, 1220, 223, 315], [1427, 1220, 214, 315], [1650, 1220, 211, 315], [1872, 1220, 216, 315], [2101, 1180, 215, 355], [1196, 1640, 223, 320], [1427, 1655, 214, 305], [1650, 1655, 211, 305], [1872, 1655, 216, 305], [2101, 1618, 215, 342], [1196, 2075, 223, 319], [1427, 2075, 214, 319], [1650, 2075, 211, 319], [1872, 2075, 216, 319], [2101, 2075, 215, 319], [1300, 2038, 35, 42]];
let himamaylanV2FrontArtwork=null;
function himamaylanV2FrontState(){
 if(!state.himamaylanV2Front)state.himamaylanV2Front={slots:himamaylanV2FrontSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.himamaylanV2Front.groupNames))state.himamaylanV2Front.groupNames=himamaylanV2FrontGroups.map(g=>g.name);
 return state.himamaylanV2Front;
}

function seedHimamaylanV2Front(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of himamaylanV2FrontSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 himamaylanV2FrontState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[HIMAMAYLAN_V2_FRONT_ID] ||= 'Template #2 - DYSON HIMAMAYLAN - FRONT';
 if(!state.templateSettings[HIMAMAYLAN_V2_FRONT_ID]){
  const defaults=starter();
  state.templateSettings[HIMAMAYLAN_V2_FRONT_ID]={poster:{...defaults.poster,store:'DYSON HIMAMAYLAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function himamaylanV2FrontCard(index){
 const slots=himamaylanV2FrontState().slots,slot=slots[index],group=himamaylanV2FrontGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function himamaylanV2FrontCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!himamaylanV2FrontArtwork)himamaylanV2FrontArtwork=await loadCanvasImage(HIMAMAYLAN_V2_FRONT_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(himamaylanV2FrontArtwork,0,0,3508,2480);
 const slots=himamaylanV2FrontState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 himamaylanV2FrontGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=himamaylanV2FrontCard(index),large=groupIndex>=10;
   const seed=himamaylanV2FrontSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,himamaylanV2FrontCard,himamaylanV2FrontGroups,himamaylanV2FrontClearBoxes[index],himamaylanV2FrontArtwork,HIMAMAYLAN_V2_FRONT_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:43)*textScale('sale',slot),priceBaseline=b.y+b.h-30;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===himamaylanV2FrontSeeds[index]?.name){
     const seed=himamaylanV2FrontSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(himamaylanV2FrontArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,HIMAMAYLAN_V2_FRONT_ID);
 himamaylanV2FrontGroups.forEach((group,index)=>drawHimamaylanV2FrontHeader(ctx,group,index));
 return canvas;
}

function himamaylanV2FrontLabel(index){return himamaylanV2FrontState().groupNames[index]?.trim()||himamaylanV2FrontGroups[index].name}
function drawHimamaylanV2FrontHeader(ctx,group,index){
 const label=himamaylanV2FrontLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,HIMAMAYLAN_V2_FRONT_ID,index,himamaylanV2FrontArtwork,label);
}
function syncHimamaylanV2FrontControls(){
 let panel=$('himamaylanV2FrontCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='himamaylanV2FrontCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  himamaylanV2FrontGroups.forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='himamaylanV2FrontLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{himamaylanV2FrontState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{himamaylanV2FrontState().groupNames=himamaylanV2FrontGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==HIMAMAYLAN_V2_FRONT_ID;
 if(!panel.hidden)himamaylanV2FrontGroups.forEach((group,index)=>{const input=$('himamaylanV2FrontLabel-'+index);if(document.activeElement!==input)input.value=himamaylanV2FrontState().groupNames[index]??group.name});
}
