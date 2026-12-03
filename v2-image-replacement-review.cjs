const fs=require('fs'),borders=JSON.parse(fs.readFileSync('v2-card-borders.json','utf8')),assert=require('assert/strict'),{JSDOM}=require('jsdom');
// Pesoplus Back uses shared panels; peso-heading-pixel-review.cjs covers its clearing and layout.
const files=fs.readdirSync('.').filter(f=>/-v2-(front|back)\.js$/.test(f)&&f!=='peso-v2-back.js');
const cases=files.map(f=>{const s=fs.readFileSync(f,'utf8');const prefix=s.match(/function (\w+)Card\(index\)/)[1],id=s.match(/const (\w+_ID)=/)[1];assert(s.includes('clearVersion2ProductArtwork(ctx,b,index,slots,'),f);return `{id:${id},canvas:${prefix}Canvas,card:${prefix}Card,state:${prefix}State}`});
(async()=>{
const dom=new JSDOM(fs.readFileSync('public/index.html','utf8'),{url:'https://example.test/',runScripts:'outside-only',pretendToBeVisual:true}),w=dom.window;
w.localStorage.setItem('flashSaleStoreFilter','wester-inabanga');w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};w.console.warn=()=>{};w.structuredClone=structuredClone;w.matchMedia=()=>({matches:true,addEventListener(){}});w.scrollTo=()=>{};w.document.fonts={load:async()=>[]};
w.Image=class{constructor(){this.width=this.naturalWidth=100;this.height=this.naturalHeight=100}set src(v){this._src=v;queueMicrotask(()=>this.onload?.())}};
w.HTMLCanvasElement.prototype.toDataURL=()=> 'data:image/png;base64,YWJj';
w.HTMLCanvasElement.prototype.getContext=function(){const calls=[],stack=[];this.calls=calls;return new Proxy({canvas:this,globalAlpha:1,clipCount:0,fill(){if(this.fillStyle?.stops)calls.push({type:'clear',a:this._rect,color:this.fillStyle,alpha:this.globalAlpha,op:this.globalCompositeOperation})},clip(){this.clipCount++},stroke(){calls.push({type:'border',color:this.strokeStyle,width:this.lineWidth,op:this.globalCompositeOperation})},save(){stack.push({fillStyle:this.fillStyle,globalAlpha:this.globalAlpha,globalCompositeOperation:this.globalCompositeOperation,clipCount:this.clipCount})},restore(){Object.assign(this,stack.pop())},measureText:t=>({width:String(t).length*5}),fillRect(...a){calls.push({type:'clear',a,color:this.fillStyle,alpha:this.globalAlpha,op:this.globalCompositeOperation})},drawImage(im,...a){calls.push({type:'image',src:im?._src,a,clipCount:this.clipCount})},getImageData:()=>({data:new Uint8ClampedArray(877*620*4).map((_,i)=>[248,220+Math.floor(i/(877*4*25)),190+Math.floor(i/(877*4*25)),255][i%4])}),createLinearGradient:()=>({stops:[],addColorStop(at,color){this.stops.push([at,color])}}),createRadialGradient:()=>({addColorStop(){}})}, {get:(o,k)=>k in o?o[k]:(()=>{})})};
const state=JSON.parse(fs.readFileSync('defaults/project.json','utf8')).state;w.StoreDatabase={load:async()=>structuredClone(state),save:async()=>{},preserveLegacy:async()=>{}};
const source=[...w.document.querySelectorAll('script')].find(s=>s.textContent.includes('function renderPoster')).textContent;
w.eval(source.replace('function roundRect(ctx,x,y,w,h,r){','function roundRect(ctx,x,y,w,h,r){ctx._rect=[x,y,w,h];').replace('window.flashSaleActions={','window.__v2Cases=['+cases.join(',')+'];window.flashSaleActions={'));await new Promise(r=>setTimeout(r,800));
let total=0;
for(const t of w.__v2Cases){
 t.state().groupNames=t.state().groupNames.map(()=> 'Replacement heading');
 const slots=t.state().slots;for(const slot of slots)slot.image='transparent-replacement';
 const canvas=await t.canvas();const calls=canvas.calls;
 const clears=calls.filter(c=>c.type==='clear'&&c.op==='source-over');
 assert.equal(clears.length,slots.length,t.id+' must clear every replacement');
 for(let i=0;i<slots.length;i++){const b=t.card(i),[x,y,width,height]=clears[i].a;const frame=borders[t.id][i];if(frame){assert.deepEqual([x,y,width,height],[frame.x,frame.y,frame.w,frame.h]);assert(x<b.x+b.w/2&&x+width>b.x+b.w/2&&y<b.y+b.h/2&&y+height>b.y+b.h/2,t.id+' invalid card geometry '+i);}else assert(x<=b.x&&y<=b.y&&x+width>=b.x+b.w&&y+height>=b.y+b.h,t.id+' incomplete unframed card '+i);const stops=clears[i].color.stops;assert.equal(stops.length,3);for(const [,color] of stops)assert.match(color,/^rgb\(248,2[2-4][0-9],(19[0-9]|20[0-9]|21[0-4])\)$/);assert.notEqual(stops[0][1],stops[2][1],t.id+' must preserve the background gradient');assert.equal(clears[i].alpha,1);}
 const uploads=calls.filter(c=>c.type==='image'&&c.src==='transparent-replacement');assert.equal(uploads.length,slots.length,t.id);for(const upload of uploads)assert(upload.clipCount>=1,t.id+' replacement must be clipped inside card');
 const frames=calls.filter(c=>c.type==='border'&&c.op==='source-over');const expected=borders[t.id].filter(Boolean);assert.equal(frames.length,expected.length,t.id+' must restore every affected frame');
 for(let i=0;i<frames.length;i++){assert.equal(frames[i].color,expected[i].color);assert.equal(frames[i].width,expected[i].lineWidth);assert(calls.indexOf(frames[i])>calls.indexOf(uploads.at(-1)),t.id+' borders must be restored after replacements');}
 assert(calls.indexOf(clears[0])<calls.indexOf(uploads[0]),t.id+' must clear before drawing');
 total+=slots.length;
}
console.log(`PASS: background-matched opaque replacement clearing and restored card borders in ${cases.length} Version 2 templates, ${total} product slots.`);dom.window.close();
})().catch(e=>{console.error(e);process.exit(1)});
