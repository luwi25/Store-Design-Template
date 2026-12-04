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
 w.HTMLCanvasElement.prototype.getContext=function(){return new Proxy({canvas:this,font:'',measureText:t=>({width:String(t).length*5}),fillText(t){draws.push({text:t,font:this.font})},createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})}, {get:(o,k)=>k in o?o[k]:(()=>{})})};
 const source=JSON.parse(fs.readFileSync('defaults/project.json','utf8')).state;
 // This scenario exercises Home Express Back. A published backup can open any
 // template, so select the scenario explicitly instead of inheriting that choice.
 source.templateId='home-back';
 // Exercise hiding from an explicitly visible baseline, independent of Admin's published choices.
 source.templateVisibility={};delete source.sharedCatalogDraft;
 w.StoreDatabase={load:async()=>structuredClone(source),save:async s=>{saved=JSON.parse(JSON.stringify(s))},preserveLegacy:async()=>{}};
 w.eval([...w.document.querySelectorAll('script')].find(s=>s.textContent.includes('function renderPoster')).textContent.replace('window.flashSaleActions={','window.__visibilityTest={setStoreFilter,getState:()=>state,renderAll};window.flashSaleActions={'));
 await new Promise(r=>setTimeout(r,700));assert.equal(errors.length,0,errors.join('\n'));
 const api=w.__visibilityTest;
 w.SharedCatalog=require('./shared-catalog.js');
 w.eval(fs.readFileSync('shared-catalog-ui.js','utf8'));
 let mode='all',canApply=true;api.setStoreFilter(mode);
 w.catalogPublisher=w.setupSharedCatalogPublishing({getState:api.getState,getMode:()=>mode,save:()=>{},render:api.renderAll,canApplyVisibility:()=>canApply});
 assert.equal(w.document.querySelectorAll('.template-card').length,120);
 w.document.getElementById('templateVisibilityButton').click();
 const form=w.document.querySelector('#templateVisibilityDialog form');
 // One checkbox per Template # series (60 series across 120 designs), not one per design.
 const choices=form.querySelectorAll('input[data-templates]');assert.equal(choices.length,60);
 const homeTemplate1=[...choices].find(input=>JSON.parse(input.dataset.templates).some(t=>t.id==='home-back'));
 assert.deepEqual(JSON.parse(homeTemplate1.dataset.templates).map(t=>t.id).sort(),['home-back','home-everyday'],'Template #1 groups Home Express Front and Back together');
 homeTemplate1.checked=false;
 form.dispatchEvent(new w.Event('submit',{cancelable:true}));
 const visibilityChanges=api.getState().sharedCatalogDraft.changes.filter(c=>c.kind==='visibility');
 assert.equal(visibilityChanges.length,2,'Unchecking the series checkbox changes both designs inside it');
 assert.ok(visibilityChanges.every(c=>c.after===false));
 assert.equal([...visibilityChanges].map(c=>c.templateId).sort().join(','),'home-back,home-everyday');
 assert.notEqual(api.getState().templateVisibility?.['home-back'],false,'Unpublished draft does not hide a store template');
 assert.notEqual(api.getState().templateVisibility?.['home-everyday'],false,'Unpublished draft does not hide a store template');
 w.document.getElementById('publishCatalog').click();assert.match(w.document.querySelector('[data-changes]').textContent,/Hidden from store/);
 w.document.getElementById('publishCatalogDialog').close();
 // A separate published visibility refresh applies even when this browser has edits.
 canApply=false;w.publishedTemplateVisibility={'home-back':false};
 w.dispatchEvent(new w.Event('published-template-visibility'));assert.notEqual(api.getState().templateVisibility?.['home-back'],false,'Defer updates while a product has unsaved edits');canApply=true;
 w.dispatchEvent(new w.Event('published-template-visibility'));
 assert.equal(w.document.querySelector('[data-template-id="home-back"].template-card').hidden,false,'Admin keeps all designs');
 mode='home-express';api.setStoreFilter(mode);
 assert.equal(w.document.getElementById('templateVisibilityButton').hidden,true);
 assert.equal(w.document.querySelector('[data-template-id="home-back"].template-card').hidden,true);
 assert.notEqual(api.getState().templateId,'home-back');
 assert.equal(w.document.querySelectorAll('#studioTemplate option').length,5);
 w.publishedTemplateVisibility={'home-back':false,'home-everyday':false,'home-collection':false,'home-collection-front':false,'home-v2-front':false,'home-v2-back':false};
 w.dispatchEvent(new w.Event('published-template-visibility'));
 assert.equal(w.document.querySelectorAll('#studioTemplate option').length,0);
 assert.equal(w.document.getElementById('templateVisibilityEmpty').hidden,false);
 assert.equal(w.document.getElementById('printBtn').getAttribute('aria-disabled'),'true');
 assert.equal(w.document.querySelector('.right-rail').inert,true);
 let printed=false;w.print=()=>printed=true;w.flashSaleActions.print();assert.equal(printed,false);
 w.publishedTemplateVisibility={};w.dispatchEvent(new w.Event('published-template-visibility'));
 assert.equal(w.document.querySelectorAll('#studioTemplate option').length,6);
 assert.equal(w.document.getElementById('templateVisibilityEmpty').hidden,true);
 mode='all';api.setStoreFilter(mode);assert.equal(w.document.querySelectorAll('#studioTemplate option').length,120);
 assert.equal(errors.length,0,errors.join('\n'));dom.window.close();console.log('PASS: Admin controls, pending visibility, publishing summary, store filtering, empty state, print guard and restoration.');
})().catch(e=>{console.error(e);process.exitCode=1});
