const fs=require('fs'),assert=require('assert/strict'),{JSDOM}=require('jsdom');
const mobile=process.argv.includes('--mobile');
const html=fs.readFileSync('public/index.html','utf8');
(async()=>{
 const dom=new JSDOM(html,{url:'https://example.test/',runScripts:'outside-only',pretendToBeVisual:true});const w=dom.window;const errors=[],draws=[];let saved=null;
 w.console.error=(...args)=>errors.push(args.map(String).join(' '));w.console.warn=()=>{};
 w.structuredClone=structuredClone;w.matchMedia=()=>({matches:!mobile,addEventListener(){}});w.scrollTo=()=>{};w.confirm=()=>true;w.document.fonts={load:async()=>[]};
 w.Image=class{constructor(){this.width=this.naturalWidth=1280;this.height=this.naturalHeight=1924}set src(v){queueMicrotask(()=>this.onload?.())}};
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};
 w.HTMLCanvasElement.prototype.toDataURL=()=> 'data:image/png;base64,YWJj';
 w.HTMLCanvasElement.prototype.getContext=function(){return new Proxy({canvas:this,getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(){},font:'',measureText:t=>({width:String(t).length*5}),fillText(t){draws.push({text:t,font:this.font})},createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})}, {get:(o,k)=>k in o?o[k]:(()=>{})})};
 const source=JSON.parse(fs.readFileSync('defaults/project.json','utf8')).state;
 // This scenario exercises Home Express Back. A published backup can open any
 // template, so select the scenario explicitly instead of inheriting that choice.
 source.templateId='home-back';
 w.StoreDatabase={load:async()=>structuredClone(source),save:async s=>{saved=JSON.parse(JSON.stringify(s))},preserveLegacy:async()=>{}};
 const main=[...w.document.querySelectorAll('script')].find(s=>s.textContent.includes('function renderPoster')).textContent;
 w.eval(main.replace('window.flashSaleActions={',`window.bulkTest={get:()=>state,flush:flushDatabaseSave,ids:version2TemplateIds,run:exportAllStoresVersion2PDF,pdf:createAllStoresPDF,configure(render){exportPosterCanvas=render;ensureTemplateArtwork=async()=>{}},scope(v){storeFilter=v},dirty(v){hasUnsavedProductEdit=()=>v}};window.flashSaleActions={`));

 await new Promise(r=>setTimeout(r,800));
 const api=w.bulkTest;await api.flush();saved=null;const original=api.get(),before=JSON.stringify(original),ids=api.ids();
 assert.equal(ids.length,108);assert.equal(new Set(ids).size,ids.length);
 assert(w.document.querySelector('#downloadOptions #allStoresV2PdfBtn'));
 // Use native Blob for binary PDF inspection and small synthetic page encodings.
 w.Blob=Blob;w.TextEncoder=TextEncoder;let downloads=[],blobs=[],revoked=[];
 w.URL.createObjectURL=b=>{blobs.push(b);return 'blob:test'};w.URL.revokeObjectURL=u=>revoked.push(u);
 w.HTMLAnchorElement.prototype.click=function(){downloads.push(this.download)};
 const seen=[];let mode='success';
 api.configure(async dimensions=>{
  assert.equal(dimensions.width,3508);assert.equal(dimensions.height,2480);
  seen.push(api.get().templateId);
  if(mode==='error')throw Error('Test render failure');
  if(mode==='cancel')w.document.querySelector('#allStoresPDFProgress button').click();
  return {width:3508,height:2480,toBlob(cb,type,quality){assert.equal(type,'image/jpeg');assert.equal(quality,.95);cb(new Blob([new Uint8Array([255,216,255,217])]))}};
 });
 api.scope('all');await api.run();
 assert.equal(downloads.length,1);assert.equal(downloads[0],'All stores - Template Version 2.pdf');
 assert.equal(seen.length,108);assert.deepEqual(new Set(seen),new Set(ids));
 for(const id of seen.filter(id=>id.endsWith('-front'))){const back=id.replace(/-front$/,'-back');if(seen.includes(back))assert(seen.indexOf(id)<seen.indexOf(back))}
 const bytes=Buffer.from(await blobs[0].arrayBuffer()),pdf=bytes.toString('latin1');
 assert(pdf.includes('/Count 108'));assert.equal((pdf.match(/\/Type \/Page\b/g)||[]).length,108);
 assert(pdf.includes('/MediaBox [0 0 841.88976 595.27559]'));
 const xref=Number(pdf.match(/startxref\n(\d+)/)[1]);assert.equal(pdf.slice(xref,xref+4),'xref');
 const entries=pdf.slice(xref).split('\n').slice(3,3+326);
 entries.forEach((entry,i)=>{const offset=Number(entry.slice(0,10));assert(pdf.slice(offset).startsWith(`${i+1} 0 obj`))});
 assert.strictEqual(api.get(),original);assert(JSON.stringify(original)===before,'Editor state changed');assert(saved===null,'Export saved temporary state');
 mode='cancel';await api.run();assert.equal(downloads.length,1);assert.strictEqual(api.get(),original);
 mode='error';await api.run();assert.equal(downloads.length,1);assert.strictEqual(api.get(),original);assert.equal(errors.length,1);assert(errors[0].includes('Test render failure'));
 assert.equal(w.document.querySelector('#allStoresV2PdfBtn').disabled,false);assert(!w.document.querySelector('#allStoresPDFProgress'));
 api.scope('uking-cadiz');await api.run();assert.equal(downloads.length,1);
 api.scope('all');api.dirty(true);await api.run();assert.equal(downloads.length,1);
 dom.window.close();console.log('PASS: 108 ordered A4 pages, valid PDF offsets, menu integration, scope guard, cancellation, failure cleanup and unchanged editor state.');
})().catch(e=>{console.error(e);process.exitCode=1});
