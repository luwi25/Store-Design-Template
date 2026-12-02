const fs=require('fs'),assert=require('assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 const page=await browser.newPage();
 const artwork='data:image/jpeg;base64,'+fs.readFileSync('template-artwork/peso-v2-back.jpg').toString('base64');
 const source=fs.readFileSync('peso-v2-back.js','utf8').replace('__PESO_V2_BACK_ART__',JSON.stringify(artwork)).replace('__PESO_V2_BACK_SEEDS__','[]');
 const roundRect=`function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.closePath()}`;
 await page.addScriptTag({content:`const state={pesoV2Back:{slots:Array.from({length:50},(_,i)=>({group:Math.floor(i/5)})),groupNames:Array(10).fill('X')}};`+roundRect+source+`;window.headingTest={groups:pesoV2BackGroups,draw:drawPesoV2BackPanel,setArtwork:im=>pesoV2BackArtwork=im};`});
 const results=await page.evaluate(async art=>{
  const im=new Image();im.src=art;await im.decode();headingTest.setArtwork(im);
  const canvas=document.createElement('canvas');canvas.width=3508;canvas.height=2480;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);
  const before=ctx.getImageData(0,0,3508,2480).data;
  headingTest.groups.forEach((g,i)=>headingTest.draw(ctx,g,i));
  const after=ctx.getImageData(0,0,3508,2480).data;let outsideChanges=0,bodyRemnants=0,headingRemnants=0;
  const panels=headingTest.groups.map(g=>g.panel);
  for(let y=0;y<2480;y++)for(let x=0;x<3508;x++){
   const k=(y*3508+x)*4,p=panels.find(p=>x>=p.x&&x<p.x+p.w&&y>=p.y&&y<p.y+p.h);
   if(!p){if([0,1,2,3].some(c=>before[k+c]!==after[k+c]))outsideChanges++;continue;}
   if(x>p.x+p.radius&&x<p.x+p.w-p.radius&&y>p.y+p.headerH+1&&y<p.y+p.h-10&&[0,1,2].some(c=>after[k+c]!==255))bodyRemnants++;
   if(x>p.x+p.radius&&x<p.x+p.w-p.radius&&Math.abs(x-p.x-p.w/2)>45&&y>p.y+10&&y<p.y+p.headerH-2&&after[k]>150)headingRemnants++;
  }
  return {outsideChanges,bodyRemnants,headingRemnants,groups:headingTest.groups.map(g=>({panel:g.panel,boxes:g.boxes,sourceBoxes:g.sourceBoxes}))};
 },artwork);
 assert.equal(results.outsideChanges,0,'Store artwork outside panels must stay unchanged');
 assert.equal(results.bodyRemnants,0,'Old product pixels remain in shared panel');
 assert.equal(results.headingRemnants,0,'Old category lettering or patches remain');
 for(const {panel:p,boxes,sourceBoxes} of results.groups){
  assert.equal(boxes.length,5);assert.equal(sourceBoxes.length,5);
  boxes.forEach(([x,y,w,h],i)=>{assert(x>=p.x+20&&x+w<=p.x+p.w-19.9);assert(y>=p.y+p.headerH+12&&y+h<=p.y+p.h-16);if(i)assert(Math.abs(x-boxes[i-1][0]-boxes[i-1][2]-14)<.01);assert.equal(y,boxes[0][1]);assert.equal(h,boxes[0][3]);});
 }
 console.log('PASS: 10 clean panels, continuous headings, 50 evenly spaced product slots, and unchanged surrounding artwork.');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exit(1)});
