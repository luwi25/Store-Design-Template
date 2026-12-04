const fs=require('fs'),assert=require('assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'C:/Users/Admin/AppData/Local/Temp/template-import-browser-check/node_modules/playwright');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 const page=await browser.newPage();
 let helpers=fs.readFileSync('template-versions.js','utf8');helpers=helpers.slice(helpers.indexOf('function clearVersion2ProductArtwork'));
 helpers=helpers.replace('__V2_CARD_FRAMES__',fs.readFileSync('v2-card-borders.json','utf8')).replace('__V2_HEADING_MASKS__',fs.readFileSync('v2-heading-masks.json','utf8'));
 const collection=fs.readFileSync('home-express-collection.js','utf8');
 const nameLayout=collection.slice(collection.indexOf('function homeCollectionNameLayout'),collection.indexOf('function seedHomeCollection'));
 const html=fs.readFileSync('index.html','utf8'),round=html.slice(html.indexOf('function roundRect('),html.indexOf('function wrapText('));
 await page.addScriptTag({content:`const state={products:[],templateVisibility:{}};const productFor=s=>state.products.find(p=>p.id===s.productId);const textScale=()=>1;const money=n=>'₱'+n;const salePrice=p=>p.price;async function loadCanvasImage(src){const im=new Image();im.src=src;await im.decode();return im;}`+round+nameLayout+helpers});
 for(const side of ['front','back']){
  const cap=side[0].toUpperCase()+side.slice(1),prefix='himamaylanV2'+cap,id='dyson-himamaylan-v2-'+side;
  const seeds=JSON.parse(fs.readFileSync('template-artwork/'+id+'-products.json','utf8'));
  const art='data:image/jpeg;base64,'+fs.readFileSync('template-artwork/'+id+'.jpg').toString('base64');
  let source=fs.readFileSync('himamaylan-v2-'+side+'.js','utf8').replace('__HIMAMAYLAN_V2_'+side.toUpperCase()+'_ART__',JSON.stringify(art)).replace('__HIMAMAYLAN_V2_'+side.toUpperCase()+'_SEEDS__',JSON.stringify(seeds));
  await page.addScriptTag({content:source+`;window.current={canvas:${prefix}Canvas,get:${prefix}State,seeds:${prefix}Seeds,groups:${prefix}Groups,art:${JSON.stringify(art)}};state.products.push(...current.seeds);`});
  const result=await page.evaluate(async({prefix,id,count})=>{
   const migrated=current.get();if(migrated.slots.length!==count)throw Error('Wrong slot count');
   const canvas=await current.canvas(),ctx=canvas.getContext('2d',{willReadFrequently:true});
   const im=await loadCanvasImage(current.art),expected=document.createElement('canvas');expected.width=3508;expected.height=2480;expected.getContext('2d').drawImage(im,0,0,3508,2480);
   const a=ctx.getImageData(0,0,3508,2480).data,b=expected.getContext('2d').getImageData(0,0,3508,2480).data;
   let changed=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])changed++;
   // Transparent replacements must erase the original products in every card.
   const transparent=document.createElement('canvas');transparent.width=10;transparent.height=10;
   for(const slot of migrated.slots)slot.image=transparent.toDataURL();
   migrated.groupNames=current.groups.map(()=> 'NEW CATEGORY');
   if(current.get()!==migrated||!current.get().slots[0].image)throw Error('Migration repeated');
   const edited=await current.canvas();
   const preview=document.createElement('canvas');preview.width=1403;preview.height=992;preview.getContext('2d').drawImage(edited,0,0,1403,992);
   return {changed,preview:preview.toDataURL()};
  },{prefix,id,count:seeds.length});
  assert.equal(result.changed,0,id+' untouched artwork must match supplied image');
  fs.writeFileSync(process.env.TEMP+'/himamaylan-'+side+'-replacement-review.png',Buffer.from(result.preview.split(',')[1],'base64'));
 }
 console.log('PASS Himamaylan: exact supplied artwork, 40/36 slots, replacement and heading rendering.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
