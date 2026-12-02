const fs=require('fs'),assert=require('assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 const page=await browser.newPage();
 const artwork='data:image/jpeg;base64,'+fs.readFileSync('template-artwork/peso-v2-back.jpg').toString('base64');
 const source=fs.readFileSync('peso-v2-back.js','utf8').replace('__PESO_V2_BACK_ART__',JSON.stringify(artwork)).replace('__PESO_V2_BACK_SEEDS__','[]');
 await page.addScriptTag({content:`const state={pesoV2Back:{slots:[],groupNames:Array(10).fill('X')}};`+source+`;window.headingTest={groups:pesoV2BackGroups,bounds:pesoV2BackHeaderTextBounds,draw:drawPesoV2BackHeader,setArtwork:im=>pesoV2BackArtwork=im,setNames:n=>state.pesoV2Back.groupNames=n};`});
 const results=await page.evaluate(async art=>{
  const im=new Image();im.src=art;await im.decode();headingTest.setArtwork(im);
  const canvas=document.createElement('canvas');canvas.width=3508;canvas.height=2480;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);
  const output=[];
  for(let i=0;i<10;i++){
   const g=headingTest.groups[i],x=g.headerX-15,y=g.headerY-12,w=g.headerW+30,h=80;
   const before=ctx.getImageData(x,y,w,h).data;
   headingTest.draw(ctx,g,i);
   const after=ctx.getImageData(x,y,w,h).data;const [tx,ty,tw,th]=headingTest.bounds[i];let remnants=0,outsideChanges=0;
   for(let py=0;py<h;py++)for(let px=0;px<w;px++){
    const ax=x+px,ay=y+py,k=(py*w+px)*4,center=g.headerX+g.headerW/2;
    const cleared=ax>=tx&&ax<tx+tw&&ay>=ty&&ay<ty+th;
    const newText=Math.abs(ax-center)<45&&ay>=g.headerY&&ay<g.headerY+70;
    // Original glyph area is inside the blue bar, away from its white border.
    if(!newText&&ax>=tx-1&&ax<tx+tw+1&&ay>=ty-1&&ay<ty+th+1&&after[k]>160&&after[k+1]>160&&after[k+2]>160)remnants++;
    if(!cleared&&!newText&&[0,1,2,3].some(c=>before[k+c]!==after[k+c]))outsideChanges++;
   }
   output.push({i,remnants,outsideChanges});
  }
  headingTest.setNames(headingTest.groups.map(g=>g.name));ctx.drawImage(im,0,0);const pristine=ctx.getImageData(0,0,3508,2480).data;
  headingTest.groups.forEach((g,i)=>headingTest.draw(ctx,g,i));const restored=ctx.getImageData(0,0,3508,2480).data;
  return {output,restoredOriginal:pristine.every((n,i)=>n===restored[i])};
 },artwork);
 for(const result of results.output){assert.equal(result.remnants,0,'Original heading pixels remain: '+JSON.stringify(result));assert.equal(result.outsideChanges,0,'Heading border or surrounding artwork changed: '+JSON.stringify(result));}
 assert(results.restoredOriginal,'Restoring original labels must retain original artwork');
 console.log('PASS: all 10 Pesoplus back headings remove original lettering, preserve surrounding artwork, and restore original labels.');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exit(1)});
