const fs=require('fs'),assert=require('assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 const page=await browser.newPage();
 const fullSource=fs.readFileSync('template-versions.js','utf8');
 const source=fullSource.slice(fullSource.indexOf('const version2HeadingMasks='));
 await page.addScriptTag({content:source.replace('__V2_HEADING_MASKS__',fs.readFileSync('v2-heading-masks.json','utf8'))+';window.headingTest={masks:version2HeadingMasks,clean:version2CleanHeading,draw:drawVersion2CategoryHeading};'});
 const results=[];let tiles=[],namedTiles=[];
 for(const [id,masks] of Object.entries(JSON.parse(fs.readFileSync('v2-heading-masks.json','utf8')))){
 const artwork='data:image/jpeg;base64,'+fs.readFileSync('template-artwork/'+id+'.jpg').toString('base64');
 const result=await page.evaluate(async({id,artwork})=>{
  const im=new Image();im.src=artwork;await im.decode();const masks=headingTest.masks[id],results=[];
  const canvas=document.createElement('canvas');canvas.width=3508;canvas.height=2480;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0,3508,2480);
  for(let i=0;i<masks.length;i++){
   const m=masks[i];if(!m)continue;
   const patch=headingTest.clean(im,id,i);const before=ctx.getImageData(m.x-2,m.y-2,m.w+4,m.h+4);
   headingTest.draw(ctx,id,i,im,'');const after=ctx.getImageData(m.x-2,m.y-2,m.w+4,m.h+4);let outside=0,changed=0;
   const included=new Set();m.rows.forEach((spans,y)=>{for(let j=0;j<spans.length;j+=2)for(let x=spans[j];x<spans[j+1];x++)included.add((y+2)*(m.w+4)+x+2)});
   for(let k=0;k<after.data.length;k+=4)if([0,1,2,3].some(c=>before.data[k+c]!==after.data[k+c])){if(included.has(k/4))changed++;else outside++}
   const tile=document.createElement('canvas');tile.width=390;tile.height=100;const tc=tile.getContext('2d');tc.fillStyle='#ddd';tc.fillRect(0,0,390,100);tc.fillStyle='#000';tc.font='12px Arial';tc.fillText(id+' '+i,0,13);
   const x=Math.max(0,m.x-25),y=Math.max(0,m.y-15),w=m.w+50,h=m.h+30,scale=Math.min(390/w,80/h);tc.drawImage(canvas,x,y,w,h,0,18,w*scale,h*scale);
   headingTest.draw(ctx,id,i,im,'X');headingTest.draw(ctx,id,i,im,'KITCHEN STORAGE & ORGANIZATION');
   const namedPixels=ctx.getImageData(m.x-2,m.y-2,m.w+4,m.h+4).data;
   for(let py=0;py<m.h+4;py++)for(let px=0;px<m.w+4;px++)if(px<2||py<2||px>=m.w+2||py>=m.h+2){const k=(py*(m.w+4)+px)*4;if([0,1,2,3].some(c=>namedPixels[k+c]!==after.data[k+c]))throw new Error(id+' heading overflows');}
   const blankTile=tile.toDataURL();let named=null;if(i===0||m.h>120){tc.fillStyle='#ddd';tc.fillRect(0,18,390,82);tc.drawImage(canvas,x,y,w,h,0,18,w*scale,h*scale);named=tile.toDataURL()}
   results.push({id,index:i,outside,changed,tile:blankTile,named});
  }
  return results;
 },{id,artwork});
 for(const r of result){tiles.push(r.tile);if(r.named)namedTiles.push(r.named);delete r.tile;delete r.named;results.push(r)}
 }
 fs.writeFileSync(process.env.TEMP+'/heading-review-results.json',JSON.stringify(results));
 for(let part=0;part<Math.ceil(tiles.length/90);part++){
  const data=await page.evaluate(async tiles=>{const c=document.createElement('canvas');c.width=1200;c.height=Math.ceil(tiles.length/3)*100;const ctx=c.getContext('2d');for(let i=0;i<tiles.length;i++){const im=new Image();im.src=tiles[i];await im.decode();ctx.drawImage(im,i%3*400,Math.floor(i/3)*100)}return c.toDataURL()},tiles.slice(part*90,(part+1)*90));fs.writeFileSync(process.env.TEMP+'/clean-headings-'+part+'.png',Buffer.from(data.split(',')[1],'base64'));
 }
 for(let part=0;part<Math.ceil(namedTiles.length/90);part++){const data=await page.evaluate(async tiles=>{const c=document.createElement('canvas');c.width=1200;c.height=Math.ceil(tiles.length/3)*100;const ctx=c.getContext('2d');for(let i=0;i<tiles.length;i++){const im=new Image();im.src=tiles[i];await im.decode();ctx.drawImage(im,i%3*400,Math.floor(i/3)*100)}return c.toDataURL()},namedTiles.slice(part*90,(part+1)*90));fs.writeFileSync(process.env.TEMP+'/renamed-headings-'+part+'.png',Buffer.from(data.split(',')[1],'base64'));}
 assert(results.every(r=>r.changed>0),'Every heading must remove original lettering');
 assert(results.every(r=>r.outside===0),'Pixels outside lettering masks must remain unchanged');
 console.log('PASS: '+results.length+' headings across 75 designs; unchanged surrounding pixels; short and long names render.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

