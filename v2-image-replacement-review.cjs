const fs=require('fs'),assert=require('assert/strict'),{JSDOM}=require('jsdom');
const files=fs.readdirSync('.').filter(f=>/-v2-(front|back)\.js$/.test(f));
const cases=files.map(f=>{const s=fs.readFileSync(f,'utf8');const prefix=s.match(/function (\w+)Card\(index\)/)[1],id=s.match(/const (\w+_ID)=/)[1];assert(s.includes('clearVersion2ProductArtwork(ctx,b,index,slots,'),f);return `{id:${id},canvas:${prefix}Canvas,card:${prefix}Card,state:${prefix}State}`});
(async()=>{
const dom=new JSDOM(fs.readFileSync('public/index.html','utf8'),{url:'https://example.test/',runScripts:'outside-only',pretendToBeVisual:true}),w=dom.window;
w.localStorage.setItem('flashSaleStoreFilter','wester-inabanga');w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};w.console.warn=()=>{};w.structuredClone=structuredClone;w.matchMedia=()=>({matches:true,addEventListener(){}});w.scrollTo=()=>{};w.document.fonts={load:async()=>[]};
w.Image=class{constructor(){this.width=this.naturalWidth=100;this.height=this.naturalHeight=100}set src(v){this._src=v;queueMicrotask(()=>this.onload?.())}};
w.HTMLCanvasElement.prototype.toDataURL=()=> 'data:image/png;base64,YWJj';
w.HTMLCanvasElement.prototype.getContext=function(){const calls=[],stack=[];this.calls=calls;return new Proxy({canvas:this,globalAlpha:1,save(){stack.push({fillStyle:this.fillStyle,globalAlpha:this.globalAlpha,globalCompositeOperation:this.globalCompositeOperation})},restore(){Object.assign(this,stack.pop())},measureText:t=>({width:String(t).length*5}),fillRect(...a){calls.push({type:'clear',a,color:this.fillStyle,alpha:this.globalAlpha,op:this.globalCompositeOperation})},drawImage(im,...a){calls.push({type:'image',src:im?._src,a})},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})}, {get:(o,k)=>k in o?o[k]:(()=>{})})};
const state=JSON.parse(fs.readFileSync('defaults/project.json','utf8')).state;w.StoreDatabase={load:async()=>structuredClone(state),save:async()=>{},preserveLegacy:async()=>{}};
const source=[...w.document.querySelectorAll('script')].find(s=>s.textContent.includes('function renderPoster')).textContent;
w.eval(source.replace('window.flashSaleActions={','window.__v2Cases=['+cases.join(',')+'];window.flashSaleActions={'));await new Promise(r=>setTimeout(r,800));
let total=0;
for(const t of w.__v2Cases){
 const slots=t.state().slots;for(const slot of slots)slot.image='transparent-replacement';
 const canvas=await t.canvas();const calls=canvas.calls;
 const clears=calls.filter(c=>c.type==='clear'&&c.op==='source-over');
 assert.equal(clears.length,slots.length,t.id+' must clear every replacement');
 for(let i=0;i<slots.length;i++){const b=t.card(i),[x,y,width,height]=clears[i].a;assert(x<=b.x&&y<=b.y&&x+width>=b.x+b.w&&y+height>=b.y+b.h,t.id+' incomplete card '+i);assert.equal(clears[i].color,'#fff');assert.equal(clears[i].alpha,1);}
 const uploads=calls.filter(c=>c.type==='image'&&c.src==='transparent-replacement');assert.equal(uploads.length,slots.length,t.id);
 assert(calls.indexOf(clears[0])<calls.indexOf(uploads[0]),t.id+' must clear before drawing');
 total+=slots.length;
}
console.log(`PASS: opaque replacement clearing in ${cases.length} Version 2 templates, ${total} product slots.`);dom.window.close();
})().catch(e=>{console.error(e);process.exit(1)});
