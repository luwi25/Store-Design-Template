// Editable product cards over the supplied Dyson Himamaylan artwork.
const HIMAMAYLAN_V2_BACK_ID='dyson-himamaylan-v2-back';
const HIMAMAYLAN_V2_BACK_ART=__HIMAMAYLAN_V2_BACK_ART__;
const himamaylanV2BackSeeds=__HIMAMAYLAN_V2_BACK_SEEDS__;
const himamaylanV2BackGroups=[{"name": "Storage Units", "headerX": 150, "headerY": 715, "headerW": 450, "headerH": 55, "boxes": [[41, 795, 212, 261], [281, 795, 198, 261], [509, 795, 198, 261], [737, 795, 186, 261], [954, 795, 194, 261]], "photoHeights": [125, 125, 125, 125, 125]}, {"name": "Houseware", "headerX": 150, "headerY": 1096, "headerW": 450, "headerH": 55, "boxes": [[41, 1170, 212, 239], [281, 1170, 198, 239], [509, 1163, 198, 246], [737, 1170, 186, 239], [954, 1158, 194, 251]], "photoHeights": [115, 115, 122, 115, 127]}, {"name": "Kitchenware & Tableware", "headerX": 120, "headerY": 1453, "headerW": 850, "headerH": 55, "boxes": [[41, 1529, 212, 227], [281, 1529, 206, 227], [509, 1529, 198, 227], [737, 1529, 186, 227], [954, 1529, 194, 227]], "photoHeights": [105, 105, 105, 105, 105]}, {"name": "Electric Fan", "headerX": 150, "headerY": 1792, "headerW": 450, "headerH": 55, "boxes": [[41, 1861, 212, 219], [281, 1861, 198, 219], [509, 1861, 198, 219], [737, 1847, 186, 233], [954, 1847, 194, 233]], "photoHeights": [110, 110, 110, 124, 124]}, {"name": "Plasticware", "headerX": 150, "headerY": 2115, "headerW": 450, "headerH": 55, "boxes": [[41, 2180, 212, 200], [281, 2180, 198, 200], [509, 2164, 198, 216], [737, 2164, 186, 216], [954, 2164, 194, 216]], "photoHeights": [95, 95, 111, 111, 111]}, {"name": "Electric Fan", "headerX": 1450, "headerY": 150, "headerW": 650, "headerH": 80, "boxes": [[1218, 282, 323, 444], [1581, 282, 334, 444], [1957, 282, 331, 444], [1219, 767, 503, 431], [1764, 767, 524, 431]], "photoHeights": [280, 280, 280, 275, 275]}, {"name": "Kitchenware, Cookware & Plasticware Essentials!", "headerX": 1260, "headerY": 1280, "headerW": 1010, "headerH": 180, "boxes": [[1216, 1540, 333, 346], [1589, 1540, 335, 346], [1965, 1540, 326, 346], [1216, 1931, 333, 366], [1589, 1931, 335, 366], [1965, 1931, 326, 366]], "photoHeights": [190, 190, 190, 200, 200, 200]}].map((group,index)=>({...group,items:himamaylanV2BackSeeds.filter(p=>p.group===index).map(p=>[p.name,p.price])}));
const himamaylanV2BackClearBoxes=[[31, 785, 232, 281], [271, 785, 218, 281], [499, 785, 218, 281], [727, 785, 206, 281], [944, 785, 214, 281], [31, 1160, 232, 259], [271, 1160, 218, 259], [499, 1153, 218, 266], [727, 1160, 206, 259], [944, 1148, 214, 271], [31, 1519, 232, 247], [271, 1519, 226, 247], [499, 1519, 218, 247], [727, 1519, 206, 247], [944, 1519, 214, 247], [31, 1851, 232, 239], [271, 1851, 218, 239], [499, 1851, 218, 239], [727, 1837, 206, 253], [944, 1837, 214, 253], [31, 2170, 232, 220], [271, 2170, 218, 220], [499, 2154, 218, 236], [727, 2154, 206, 236], [944, 2154, 214, 236], [1208, 272, 343, 464], [1571, 272, 354, 464], [1947, 272, 351, 464], [1209, 757, 523, 451], [1754, 757, 544, 451], [1206, 1530, 353, 366], [1579, 1530, 355, 366], [1955, 1530, 346, 366], [1206, 1921, 353, 386], [1579, 1921, 355, 386], [1955, 1921, 346, 386]];
let himamaylanV2BackArtwork=null;
function himamaylanV2BackState(){
 if(!state.himamaylanV2Back)state.himamaylanV2Back={slots:himamaylanV2BackSeeds.map((p,index)=>({productId:state.catalogAliases?.[p.id]||p.id,group:p.group,discountPercent:0}))};
 if(!Array.isArray(state.himamaylanV2Back.groupNames))state.himamaylanV2Back.groupNames=himamaylanV2BackGroups.map(g=>g.name);
 return state.himamaylanV2Back;
}

function seedHimamaylanV2Back(){
 const ids=new Set(state.products.map(p=>p.id));
 for(const seed of himamaylanV2BackSeeds)if(!ids.has(seed.id)&&!state.deletedProductIds?.includes(seed.id))state.products.push({...seed});
 himamaylanV2BackState();state.templateNames ||= {};state.templateSettings ||= {};
 state.templateNames[HIMAMAYLAN_V2_BACK_ID] ||= 'Template #2 - DYSON HIMAMAYLAN - BACK';
 if(!state.templateSettings[HIMAMAYLAN_V2_BACK_ID]){
  const defaults=starter();
  state.templateSettings[HIMAMAYLAN_V2_BACK_ID]={poster:{...defaults.poster,store:'DYSON HIMAMAYLAN',paper:'a4',fit:'full'},textSizes:{name:100,discount:100,sale:100,original:100},discount:{mode:'percent',value:0},slots:[]};
 }
}
function himamaylanV2BackCard(index){
 const slots=himamaylanV2BackState().slots,slot=slots[index],group=himamaylanV2BackGroups[slot.group];
 const column=slots.filter(item=>item.group===slot.group).indexOf(slot);
 const [x,y,w,h]=group.boxes[column];return {x,y,w,h};
}
async function himamaylanV2BackCanvas({width=3508,height=2480}={}){
 await document.fonts.load('800 20px Outfit');
 if(!himamaylanV2BackArtwork)himamaylanV2BackArtwork=await loadCanvasImage(HIMAMAYLAN_V2_BACK_ART);
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.scale(width/3508,height/2480);
 ctx.drawImage(himamaylanV2BackArtwork,0,0,3508,2480);
 const slots=himamaylanV2BackState().slots;
 const photos=await Promise.all(slots.map(async slot=>{try{const src=slot.image||productFor(slot)?.image;return src?await loadCanvasImage(src):null}catch{return null}}));
 himamaylanV2BackGroups.forEach((group,groupIndex)=>{
  const indices=slots.map((slot,index)=>slot.group===groupIndex?index:-1).filter(index=>index>=0);
  for(let column=0;column<indices.length;column++){
   const index=indices[column],slot=slots[index],product=slot&&productFor(slot);
   const b=himamaylanV2BackCard(index),large=groupIndex>=5;
   const seed=himamaylanV2BackSeeds[index];
   if(product&&seed&&slot.productId===(state.catalogAliases?.[seed.id]||seed.id)&&product.name===seed.name&&Number(product.price)===Number(seed.price)&&!slot.image&&!product.image&&!slot.discountPercent&&textScale('name',slot)===1&&textScale('sale',slot)===1)continue;
   const interior=clearVersion2ProductArtwork(ctx,b,index,slots,himamaylanV2BackCard,himamaylanV2BackGroups,himamaylanV2BackClearBoxes[index],himamaylanV2BackArtwork,HIMAMAYLAN_V2_BACK_ID);
   ctx.save();clipVersion2CardInterior(ctx,interior);

   if(slot){
    const {size,lines,lineHeight}=homeCollectionNameLayout(ctx,product?.name||'Choose a product',b.w-24,(large?44:26)*textScale('name',slot));
    const priceSize=(large?60:40)*textScale('sale',slot),priceBaseline=b.y+b.h-14;
    const nameBaseline=priceBaseline-priceSize-5-(lines.length-1)*lineHeight;
    const photoH=Math.max(1,nameBaseline-size-b.y-12),im=photos[index];
    if(!im&&product?.name===himamaylanV2BackSeeds[index]?.name){
     const seed=himamaylanV2BackSeeds[index],matches=slot.productId===(state.catalogAliases?.[seed.id]||seed.id);
     if(matches){const sourceH=group.photoHeights[column],scale=Math.min((b.w-16)/b.w,photoH/sourceH);ctx.drawImage(himamaylanV2BackArtwork,b.x,b.y,b.w,sourceH,b.x+(b.w-b.w*scale)/2,b.y+7+(photoH-sourceH*scale)/2,b.w*scale,sourceH*scale)}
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
 restoreVersion2CardBorders(ctx,HIMAMAYLAN_V2_BACK_ID);
 himamaylanV2BackGroups.forEach((group,index)=>drawHimamaylanV2BackHeader(ctx,group,index));
 return canvas;
}

function himamaylanV2BackLabel(index){return himamaylanV2BackState().groupNames[index]?.trim()||himamaylanV2BackGroups[index].name}
function drawHimamaylanV2BackHeader(ctx,group,index){
 const label=himamaylanV2BackLabel(index);
 if(label===group.name)return;
 drawVersion2CategoryHeading(ctx,HIMAMAYLAN_V2_BACK_ID,index,himamaylanV2BackArtwork,label);
}
function syncHimamaylanV2BackControls(){
 let panel=$('himamaylanV2BackCategoryControls');
 if(!panel){
  panel=document.createElement('section');panel.id='himamaylanV2BackCategoryControls';panel.className='panel';panel.hidden=true;
  const title=document.createElement('h2');title.textContent='Section headings';panel.append(title);
  himamaylanV2BackGroups.slice(0,10).forEach((group,index)=>{
   const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor='himamaylanV2BackLabel-'+index;label.textContent='Section '+(index+1)+' heading';
   const input=document.createElement('input');input.id=label.htmlFor;input.type='text';input.maxLength=48;input.placeholder=group.name;
   input.addEventListener('input',()=>{himamaylanV2BackState().groupNames[index]=input.value;renderPoster();save()});field.append(label,input);panel.append(field);
  });
  const reset=document.createElement('button');reset.type='button';reset.className='btn btn-sm';reset.textContent='Restore original headings';reset.onclick=()=>{himamaylanV2BackState().groupNames=himamaylanV2BackGroups.map(g=>g.name);renderPoster();save()};panel.append(reset);
  $('homeBackCategoryControls').after(panel);
 }
 panel.hidden=state.templateId!==HIMAMAYLAN_V2_BACK_ID;
 if(!panel.hidden)himamaylanV2BackGroups.slice(0,10).forEach((group,index)=>{const input=$('himamaylanV2BackLabel-'+index);if(document.activeElement!==input)input.value=himamaylanV2BackState().groupNames[index]??group.name});
}
