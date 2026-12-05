/* Catalog fields and saved template replacements. Credentials never enter drafts. */
(function(root){
 'use strict';
 const REPO='luwi25/Store-Design-Template', API='https://api.github.com/repos/'+REPO;
 const fields=['name','price','image'];
 const templateSections={'home-collection':'homeCollection','home-collection-front':'homeCollectionFront','home-back':'homeBack','home-everyday':'everyday','peso-back':'pesoBack','peso-collection-front':'pesoCollectionFront','peso-collection-back':'pesoCollectionBack','alkeia-talamban-front':'alkeiaFront','alkeia-talamban-back':'alkeiaBack','felcon-bato-back':'felconBack','ginsey-oslob-back':'ginseyBack','alkeia-tayud-back':'tayudBack','kazumi-linao-back':'kazumiBack','oneplus-pardo-back':'oneplusBack','weldon-carcar-back':'weldonBack','sheldon-pinamungajan-back':'sheldonBack','mandarin-catmon-back':'mandarinBack','mandarin-dalaguete-back':'dalagueteBack','bestco-tuburan-back':'bestcoBack','ginsey-sibonga-back':'sibongaBack','unico-talisay-back':'unicoBack','home-v2-back':'homeV2Back','welmart-inayawan-v2-back':'welmartV2Back','unico-talisay-v2-front':'unicoV2Front','weldon-babag-v2-front':'babagV2Front','alkeia-carmen-v2-front':'carmenV2Front','unico-pinamungajan-v2-front':'pinamV2Front','ubest-danao-v2-front':'danaoV2Front','unico-balamban-v2-front':'balambanV2Front','mandarin-catmon-v2-front':'catmonV2Front','kazumi-opon-v2-front':'oponV2Front','alkeia-tayud-v2-front':'tayudV2Front','weldon-carcar-v2-front':'carcarV2Front','sheldon-pinamungajan-v2-front':'sheldonV2Front','alpha-dumanjug-v2-front':'alphaV2Front','weldon-bogo-v2-front':'bogoV2Front','alkeia-balamban-v2-front':'albalV2Front','ginsey-sibonga-v2-back':'sibongaV2Back','wester-talibon-v2-front':'westerV2Front','wilstar-compostela-v2-front':'wilstarV2Front','kazumi-dauis-v2-front':'dauisV2Front','molly-guindulman-v2-front':'mollyV2Front','amikka-calape-v2-front':'amikkaV2Front','kazumi-talibon-v2-front':'ktalibonV2Front','molly-carmen-v2-front':'mcarmenV2Front','molly-loon-v2-front':'mloonV2Front','molly-ubay-v2-front':'mubayV2Front','oneplus-clarin-v2-front':'clarinV2Front','oneplus-getafe-v2-front':'getafeV2Front','wester-panglao-v2-front':'panglaoV2Front','weldon-ubay-v2-front':'wubayV2Front','yume-silay-v2-front':'yumeV2Front','felcon-bato-v2-front':'felconV2Front','penny-hinigaran-v2-front':'pennyV2Front','dyson-basay-v2-front':'dysonV2Front','dyson-bayawan-v2-front':'bayawanV2Front','aston-cadiz-v2-front':'astonV2Front','dyson-himamaylan-v2-front':'himamaylanV2Front','kingco-guihulngan-v2-front':'kingcoV2Front','kingco-santa-catalina-v2-front':'catalinaV2Front','dyson-kabankalan-v2-front':'kabankalanV2Front','hanson-cadiz-v2-front':'hansonV2Front','kingco-kabankalan-v2-front':'kkabV2Front','uking-cadiz-v2-front':'ukingV2Front','amikka-bien-unido-v2-front':'abienV2Front','wester-inabanga-v2-front':'inabangaV2Front','atomi-lutopan-v2-front':'atomiV2Front','home-express-tisa-v2-front':'tisaV2Front','home-express-tisa-v2-back':'tisaV2Back','ubest-opon-v2-front':'ubestV2Front','ubest-opon-v2-back':'ubestV2Back','peso-v2-front':'pesoV2Front','peso-v2-back':'pesoV2Back','weldon-babag-v2-back':'babagV2Back','alkeia-carmen-v2-back':'carmenV2Back','unico-pinamungajan-v2-back':'pinamV2Back','ubest-danao-v2-back':'danaoV2Back','unico-balamban-v2-back':'balambanV2Back','mandarin-catmon-v2-back':'catmonV2Back','kazumi-opon-v2-back':'oponV2Back','unico-talisay-v2-back':'talisayV2Back','alkeia-tayud-v2-back':'tayudV2Back','weldon-carcar-v2-back':'carcarV2Back','sheldon-pinamungajan-v2-back':'sheldonV2Back','alpha-dumanjug-v2-back':'alphaV2Back','weldon-bogo-v2-back':'bogoV2Back','alkeia-balamban-v2-back':'albalV2Back','ginsey-sibonga-v2-front':'sibongaV2Front','wester-talibon-v2-back':'westerV2Back','wilstar-compostela-v2-back':'wilstarV2Back','kazumi-dauis-v2-back':'dauisV2Back','molly-guindulman-v2-back':'mollyV2Back','amikka-calape-v2-back':'amikkaV2Back','kazumi-talibon-v2-back':'ktalibonV2Back','molly-carmen-v2-back':'mcarmenV2Back','molly-loon-v2-back':'mloonV2Back','molly-ubay-v2-back':'mubayV2Back','oneplus-clarin-v2-back':'clarinV2Back','oneplus-getafe-v2-back':'getafeV2Back','wester-panglao-v2-back':'panglaoV2Back','weldon-ubay-v2-back':'wubayV2Back','yume-silay-v2-back':'yumeV2Back','felcon-bato-v2-back':'felconV2Back','penny-hinigaran-v2-back':'pennyV2Back','dyson-basay-v2-back':'dysonV2Back','dyson-bayawan-v2-back':'bayawanV2Back','aston-cadiz-v2-back':'astonV2Back','dyson-himamaylan-v2-back':'himamaylanV2Back','kingco-guihulngan-v2-back':'kingcoV2Back','kingco-santa-catalina-v2-back':'catalinaV2Back','dyson-kabankalan-v2-back':'kabankalanV2Back','hanson-cadiz-v2-back':'hansonV2Back','kingco-kabankalan-v2-back':'kkabV2Back','uking-cadiz-v2-back':'ukingV2Back','amikka-bien-unido-v2-back':'abienV2Back','wester-inabanga-v2-back':'inabangaV2Back','atomi-lutopan-v2-back':'atomiV2Back','oneplus-pardo-v2-back':'oneplusV2Back','kazumi-linao-v2-back':'kazumiV2Back','kazumi-linao-v2-front':'kazumiV2Front','oneplus-pardo-v2-front':'oneplusV2Front','welmart-inayawan-v2-front':'welmartV2Front','ginsey-oslob-v2-back':'ginseyV2Back','ginsey-oslob-v2-front':'ginseyV2Front','bestco-tuburan-v2-back':'bestcoV2Back','bestco-tuburan-v2-front':'bestcoV2Front','home-v2-front':'homeV2Front','alkeia-talamban-v2-front':'alkeiaV2Front','alkeia-talamban-v2-back':'alkeiaV2Back','welmart-inayawan-back':'welmartBack','alkeia-tayud-front':'tayudFront','kazumi-linao-front':'kazumiFront','oneplus-pardo-front':'oneplusFront','weldon-carcar-front':'weldonFront','sheldon-pinamungajan-front':'sheldonFront','mandarin-catmon-front':'mandarinFront','mandarin-dalaguete-front':'dalagueteFront','bestco-tuburan-front':'bestcoFront','ginsey-sibonga-front':'sibongaFront','unico-talisay-front':'unicoFront','welmart-inayawan-front':'welmartFront','ginsey-oslob-front':'ginseyFront','felcon-bato-front':'felconFront','peso-plus':'peso','home-express':'approved','home-bestsellers':'bestsellers'};
 function templateSlots(state,id){return Object.hasOwn(templateSections,id)?state[templateSections[id]]?.slots:null}
 const clone=value=>structuredClone(value);
 const code=p=>String(p.code||'').trim().toLowerCase();
 function store(p){
  if(p.sharedCatalog)return 'shared';
  if(String(p.templateId).startsWith('alkeia-tayud-'))return 'alkeia-tayud';
  if(String(p.templateId).startsWith('home-express-tisa-'))return 'home-express-tisa';
  if(String(p.templateId).startsWith('ubest-opon-'))return 'ubest-opon';
  if(String(p.templateId).startsWith('weldon-babag-'))return 'weldon-babag';
  if(String(p.templateId).startsWith('alkeia-carmen-'))return 'alkeia-carmen';
  if(String(p.templateId).startsWith('unico-pinamungajan-'))return 'unico-pinamungajan';
  if(String(p.templateId).startsWith('ubest-danao-'))return 'ubest-danao';
  if(String(p.templateId).startsWith('unico-balamban-'))return 'unico-balamban';
  if(String(p.templateId).startsWith('weldon-bogo-'))return 'weldon-bogo';if(String(p.templateId).startsWith('alkeia-balamban-'))return 'alkeia-balamban';if(String(p.templateId).startsWith('wester-talibon-'))return 'wester-talibon';if(String(p.templateId).startsWith('wilstar-compostela-'))return 'wilstar-compostela';if(String(p.templateId).startsWith('kazumi-dauis-'))return 'kazumi-dauis';if(String(p.templateId).startsWith('molly-guindulman-'))return 'molly-guindulman';if(String(p.templateId).startsWith('amikka-calape-'))return 'amikka-calape';if(String(p.templateId).startsWith('kazumi-talibon-'))return 'kazumi-talibon';if(String(p.templateId).startsWith('molly-carmen-'))return 'molly-carmen';if(String(p.templateId).startsWith('molly-loon-'))return 'molly-loon';if(String(p.templateId).startsWith('molly-ubay-'))return 'molly-ubay';if(String(p.templateId).startsWith('oneplus-clarin-'))return 'oneplus-clarin';if(String(p.templateId).startsWith('oneplus-getafe-'))return 'oneplus-getafe';if(String(p.templateId).startsWith('wester-panglao-'))return 'wester-panglao';if(String(p.templateId).startsWith('weldon-ubay-'))return 'weldon-ubay';if(String(p.templateId).startsWith('yume-silay-'))return 'yume-silay';if(String(p.templateId).startsWith('penny-hinigaran-'))return 'penny-hinigaran';if(String(p.templateId).startsWith('dyson-basay-'))return 'dyson-basay';if(String(p.templateId).startsWith('dyson-bayawan-'))return 'dyson-bayawan';if(String(p.templateId).startsWith('aston-cadiz-'))return 'aston-cadiz';if(String(p.templateId).startsWith('dyson-himamaylan-'))return 'dyson-himamaylan';if(String(p.templateId).startsWith('kingco-guihulngan-'))return 'kingco-guihulngan';if(String(p.templateId).startsWith('kingco-santa-catalina-'))return 'kingco-santa-catalina';if(String(p.templateId).startsWith('dyson-kabankalan-'))return 'dyson-kabankalan';if(String(p.templateId).startsWith('hanson-cadiz-'))return 'hanson-cadiz';if(String(p.templateId).startsWith('kingco-kabankalan-'))return 'kingco-kabankalan';if(String(p.templateId).startsWith('uking-cadiz-'))return 'uking-cadiz';if(String(p.templateId).startsWith('amikka-bien-unido-'))return 'amikka-bien-unido';if(String(p.templateId).startsWith('wester-inabanga-'))return 'wester-inabanga';if(String(p.templateId).startsWith('atomi-lutopan-'))return 'atomi-lutopan';if(String(p.templateId).startsWith('alpha-dumanjug-'))return 'alpha-dumanjug';if(String(p.templateId).startsWith('kazumi-opon-'))return 'kazumi-opon';
  if(String(p.templateId).startsWith('kazumi-linao-'))return 'kazumi-linao';
  if(String(p.templateId).startsWith('oneplus-pardo-'))return 'oneplus-pardo';
  if(String(p.templateId).startsWith('weldon-carcar-'))return 'weldon-carcar';
  if(String(p.templateId).startsWith('sheldon-pinamungajan-'))return 'sheldon-pinamungajan';
  if(String(p.templateId).startsWith('mandarin-catmon-'))return 'mandarin-catmon';
  if(String(p.templateId).startsWith('mandarin-dalaguete-'))return 'mandarin-dalaguete';
  if(String(p.templateId).startsWith('bestco-tuburan-'))return 'bestco-tuburan';
  if(String(p.templateId).startsWith('ginsey-sibonga-'))return 'ginsey-sibonga';
  if(String(p.templateId).startsWith('unico-talisay-'))return 'unico-talisay';
  if(String(p.templateId).startsWith('welmart-inayawan-'))return 'welmart-inayawan';
  if(String(p.templateId).startsWith('ginsey-oslob-'))return 'ginsey-oslob';
  if(String(p.templateId).startsWith('felcon-bato-'))return 'felcon-bato';
  if(String(p.id).startsWith('sales-heb-')||String(p.templateId).startsWith('home-'))return 'home';
  if(String(p.id).startsWith('sales-ppm-')||String(p.templateId).startsWith('peso-'))return 'peso';
  return 'shared';
 }
 function slots(value,visit){
  if(!value||typeof value!=='object')return;
  if(Object.hasOwn(value,'productId'))visit(value);
  for(const [key,item] of Object.entries(value))if(key!=='products'&&key!=='sharedCatalogDraft')slots(item,visit);
 }
 function apply(state,product,field,value,preserveOriginal=false){
  product[field]=clone(value);
  slots(state,slot=>{
   if(slot.productId!==product.id)return;
   if(field==='image'){slot.image=clone(value);if(!preserveOriginal)slot.imageOriginal=null}
   else if(slot.details&&Object.hasOwn(slot.details,field))slot.details[field]=value;
  });
  if(field==='image'){
   if(!preserveOriginal)product.imageOriginal=null;product.photoSource='admin-upload';delete product.photoApproval;
  }
 }
 async function digest(bytes){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')}
 function imageBytes(value){
  if(typeof value==='string'&&value.startsWith('data:image/svg+xml;charset=utf-8,')){const bytes=new TextEncoder().encode(decodeURIComponent(value.split(',').slice(1).join(',')));return {bytes,mime:'image/svg+xml',ext:'svg',base64:btoa(Array.from(bytes,b=>String.fromCharCode(b)).join(''))}}
  const m=typeof value==='string'&&value.match(/^data:image\/(png|jpeg|webp|svg\+xml);base64,([A-Za-z0-9+/=\s]+)$/);
  if(!m)throw Error('Use an uploaded PNG, JPEG or WebP product photo.');
  const raw=atob(m[2]),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));
  return {bytes,mime:'image/'+m[1],ext:{png:'png',jpeg:'jpg',webp:'webp','svg+xml':'svg'}[m[1]],base64:m[2].replace(/\s/g,'')};
 }
 async function imageKey(value){
  if(!value)return '';
  if(value.__defaultImage)return value.__defaultImage;
  if(typeof value==='string'&&value.startsWith('data:')){const im=imageBytes(value);return 'images/'+await digest(im.bytes)+'.'+im.ext}
  // Template seeds use asset URLs; published snapshots use image markers.
  // Compare immutable content-hashed asset paths, not their representation.
  const asset=typeof value==='string'&&value.match(/^(?:\.\/)?(?:defaults\/)?(images\/[a-f0-9]{64}\.(?:png|jpg|webp|svg))$/);
  if(asset)return asset[1];
  return String(value);
 }
 async function same(field,a,b){return field==='image'?(await imageKey(a))===(await imageKey(b)):a===b}
 async function publishPhoto(value){
  if(typeof value!=='string'||!value.startsWith('data:image/'))return value;
  const svg=value.startsWith('data:image/svg+xml');
  let large=false;
  if(!svg)large=imageBytes(value).bytes.length>5*1024*1024;
  if(!svg&&!large)return value;
  if(!root.document||!root.Image)throw Error('This photo needs conversion. Publish from the browser editor.');
  const image=await new Promise((resolve,reject)=>{const im=new root.Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error('This photo could not be decoded. Replace it with a PNG, JPEG or WebP image.'));im.src=value});
  const canvas=root.document.createElement('canvas');
  let width=image.naturalWidth||image.width,height=image.naturalHeight||image.height;
  const scale=Math.min(1,2400/Math.max(width,height));width=Math.max(1,Math.round(width*scale));height=Math.max(1,Math.round(height*scale));
  for(let attempt=0;attempt<12;attempt++){
   canvas.width=width;canvas.height=height;
   canvas.getContext('2d').drawImage(image,0,0,width,height);
   const png=canvas.toDataURL('image/png');
   if(imageBytes(png).bytes.length<=5*1024*1024)return png;
   width=Math.max(1,Math.floor(width*.8));height=Math.max(1,Math.floor(height*.8));
  }
  throw Error('This photo could not be reduced below 5 MB. Choose a smaller image.');
 }
 async function encodeImage(value){
  if(value===null)return {value:null};
  const existing=typeof value==='string'&&value.match(/^(?:\.\/)?defaults\/(images\/[a-f0-9]{64}\.(png|jpg|webp|svg))$/);
  if(existing)return {value:{__defaultImage:existing[1],mime:{png:'image/png',jpg:'image/jpeg',webp:'image/webp',svg:'image/svg+xml'}[existing[2]]}};
  const im=imageBytes(value),b=im.bytes;
  const valid=(im.ext==='png'&&[137,80,78,71,13,10,26,10].every((v,i)=>b[i]===v))||
   (im.ext==='jpg'&&b[0]===255&&b[1]===216&&b[2]===255)||
   (im.ext==='webp'&&String.fromCharCode(...b.slice(0,4))==='RIFF'&&String.fromCharCode(...b.slice(8,12))==='WEBP');
  if(!valid||b.length>5*1024*1024)throw Error('Product photos must be valid PNG, JPEG or WebP files up to 5 MB.');
  const path='images/'+await digest(b)+'.'+im.ext;
  return {value:{__defaultImage:path,mime:im.mime},path:'defaults/'+path,content:im.base64};
 }
 function match(products,identity){
  const exact=products.find(p=>p.id===identity.id);
  if(exact&&code(exact)===code(identity)&&store(exact)===store(identity))return exact;
  if(!code(identity))throw Error('This product is not in the published catalog: '+identity.name+'. Publish an existing catalog product.');
  const matches=products.filter(p=>code(p)===code(identity)&&store(p)===store(identity));
  if(matches.length!==1)throw Error('No unique published catalog match for '+identity.name+'. Check its stock code and store.');
  return matches[0];
 }
 async function prepare(project,changes){
  if(project.version!==1||!Array.isArray(project.state?.products)||!Number.isSafeInteger(project.sourceRevision))throw Error('The published catalog format is invalid.');
  const next=clone(project),images=new Map(),resolved=new Map();let count=0;
  for(const change of changes.filter(change=>!['replacement','visibility','textSizes','categoryName'].includes(change.kind))){
   if(!change.identity||!change.fields)throw Error('Invalid publishing draft.');
   const product=match(next.state.products,change.identity);
   for(let [field,edit] of Object.entries(change.fields)){
    if(!fields.includes(field))throw Error('Only names, original prices and photos can be published.');
    if(field==='image'){try{edit={...edit,after:await publishPhoto(edit.after)}}catch(error){throw Error(product.name+': '+error.message)}}
    const key=product.id+':'+field;
    if(resolved.has(key)&&!await same(field,resolved.get(key),edit.after))throw Error('Two edits target the same product. Resolve the duplicate before publishing.');
    resolved.set(key,edit.after);
    if(field==='name'&&(typeof edit.after!=='string'||!edit.after.trim()||edit.after.length>160))throw Error('Enter a product name between 1 and 160 characters.');
    if(field==='price'&&(typeof edit.after!=='number'||!Number.isFinite(edit.after)||edit.after<0))throw Error('Enter a valid original price.');
    if(await same(field,product[field]??null,edit.after))continue;
    if(!await same(field,product[field]??null,edit.before))throw Error(product.name+': the published '+field+' changed since this edit. Restore the latest published template and reapply your edit. Your pending changes are still saved here.');
    let value=edit.after;
    if(field==='image'){try{const encoded=await encodeImage(value);value=encoded.value;if(encoded.path)images.set(encoded.path,encoded.content)}catch(error){throw Error(product.name+': '+error.message)}}
    apply(next.state,product,field,value);count++;
   }
  }
  const replaced=new Set();
  for(const change of changes.filter(change=>change.kind==='replacement')){
   const list=templateSlots(next.state,change.templateId),index=change.slotIndex;
   if(!Array.isArray(list)||!Number.isSafeInteger(index)||index<0||index>=list.length||!change.before||!change.after)throw Error('Invalid template replacement. Reload the published template and select the product again.');
   const key=change.templateId+':'+index;
   if(replaced.has(key))throw Error('Two replacements target the same template position. Save the product again.');
   replaced.add(key);
   const slot=list[index],replacement=match(next.state.products,change.after);
   if(list.length!==change.slotCount||(slot.group??null)!==change.group)throw Error('The published template layout changed. Reload the latest template before replacing this product.');
   if(slot.productId===replacement.id)continue;
   let previousId=change.before.id??null;
   if((slot.productId??null)!==previousId){
    // Restored copies and catalog deduplication may change IDs without changing
    // the product. Resolve only explicit aliases or a unique stock/store identity.
    const alias=next.state.catalogAliases?.[previousId];
    if(alias&&next.state.products.some(p=>p.id===alias))previousId=alias;
    else if(code(change.before)){
     try{previousId=match(next.state.products,change.before).id}catch{/* Keep genuine or ambiguous conflicts blocked. */}
    }
   }
   if((slot.productId??null)!==previousId)throw Error('The product in this published template position changed since your edit. Reload the latest template and reapply the replacement.');
   slot.productId=replacement.id;slot.details=null;slot.image=null;slot.imageOriginal=null;count++;
  }
  const textPositions=new Set();
  for(const change of changes.filter(change=>change.kind==='textSizes')){
   const list=templateSlots(next.state,change.templateId),index=change.slotIndex,key=change.templateId+':'+index;
   if(!Array.isArray(list)||!Number.isSafeInteger(index)||index<0||index>=list.length||!change.fields||textPositions.has(key))throw Error('Invalid product text-size change.');
   textPositions.add(key);const slot=list[index];
   if(list.length!==change.slotCount||(slot.group??null)!==change.group||slot.productId!==change.productId)throw Error('The product in this template position changed. Reload the latest template before publishing text sizes.');
   for(let [field,edit] of Object.entries(change.fields)){
    if(!['name','sale','original','discount'].includes(field)||!edit||![edit.before,edit.after].every(v=>v===null||(typeof v==='number'&&Number.isFinite(v)&&v>=70&&v<=140)))throw Error('Invalid product text size.');
    const current=slot.textSizes?.[field]??null;
    if(current===edit.after)continue;
    if(current!==edit.before)throw Error('The published product text size changed since this edit. Reload the latest template and reapply your edit.');
    slot.textSizes ||= {};
    if(edit.after===null)delete slot.textSizes[field];else slot.textSizes[field]=edit.after;
    if(!Object.keys(slot.textSizes).length)delete slot.textSizes;
    count++;
   }
  }
  const categoryPositions=new Set();
  for(const change of changes.filter(change=>change.kind==='categoryName')){
   const names=categoryNames(next.state,change.templateId),index=change.groupIndex,key=change.templateId+':'+index;
   if(!Array.isArray(names)||!Number.isSafeInteger(index)||index<0||index>=names.length||names.length!==change.groupCount||categoryPositions.has(key)||![change.before,change.after].every(v=>typeof v==='string'&&v.length<=160))throw Error('Invalid category-name change. Reload the template and edit the heading again.');
   categoryPositions.add(key);
   if(names[index]===change.after)continue;
   if(names[index]!==change.before)throw Error('The published category name changed since your edit. Reload the latest template and reapply your edit.');
   names[index]=change.after;count++;
  }
  const visibilityIds=new Set();
  for(const change of changes.filter(change=>change.kind==='visibility')){
   const id=change.templateId;
   if(typeof id!=='string'||(!Object.hasOwn(templateSections,id)&&!next.state.templates?.some(t=>t.id===id)))throw Error('Unknown template for visibility change.');
   if(typeof change.before!=='boolean'||typeof change.after!=='boolean'||visibilityIds.has(id))throw Error('Invalid template visibility change.');
   visibilityIds.add(id);
   const current=next.state.templateVisibility?.[id]!==false;
   if(current===change.after)continue;
   if(current!==change.before)throw Error('Template visibility changed since your edit. Reload and retry.');
   next.state.templateVisibility ||= {};
   next.state.templateVisibility[id]=change.after;count++;
  }
  if(count)next.sourceRevision++;
  return {project:next,images,count};
 }
 async function publish(changes,token,onProgress=()=>{},fetcher=fetch){
  // The token is scoped to this call; never return, persist or log it.
  token=token.trim();if(!token)throw Error('Enter a restricted GitHub token.');
  async function request(path,method='GET',body){
   let response;
   try{response=await fetcher(API+path,{method,cache:'no-store',signal:AbortSignal.timeout(30000),headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+token,'Content-Type':'application/json','X-GitHub-Api-Version':'2022-11-28'},...(body?{body:JSON.stringify(body)}:{})})}
   catch{throw Error('Could not reach GitHub. Reconnect and retry; your edits are still saved here.')}
   if(!response.ok){
    if(response.status===401||response.status===403)throw Error('GitHub denied publishing. Use a valid token restricted to this repository with Contents: Read and write.');
    if(response.status===409||response.status===422)throw Error('The repository changed or rejected this update. Retry to check the latest catalog; nothing was overwritten.');
    throw Error('GitHub request failed ('+response.status+'). Check repository access and retry.');
   }
   return response.json();
  }
  try{
   onProgress('Checking the latest published catalog…');
   const ref=await request('/git/ref/heads/main'),head=ref.object.sha;
   const commit=await request('/git/commits/'+head);
   const file=await request('/contents/defaults/project.json?ref='+head);
   // The contents endpoint omits base64 for large files; read its Git blob.
   const blob=file.content?file:await request('/git/blobs/'+file.sha);
   const bytes=Uint8Array.from(atob(blob.content.replace(/\s/g,'')),c=>c.charCodeAt(0));
   const prepared=await prepare(JSON.parse(new TextDecoder().decode(bytes)),changes);
   if(!prepared.count)return {unchanged:true,sha:head};
   const tree=[];let uploaded=0;
   for(const [path,content] of prepared.images){
    onProgress('Uploading product photos '+(++uploaded)+' / '+prepared.images.size+'…');
    const object=await request('/git/blobs','POST',{content,encoding:'base64'});
    tree.push({path,mode:'100644',type:'blob',sha:object.sha});
   }
   onProgress('Saving catalog changes to GitHub…');
   const data=await request('/git/blobs','POST',{content:JSON.stringify(prepared.project),encoding:'utf-8'});
   tree.push({path:'defaults/project.json',mode:'100644',type:'blob',sha:data.sha});
   const newTree=await request('/git/trees','POST',{base_tree:commit.tree.sha,tree});
   const saved=await request('/git/commits','POST',{message:'Publish shared catalog edits from Admin',tree:newTree.sha,parents:[head]});
   // force:false makes concurrent weekly-sync commits win instead of overwriting them.
   await request('/git/refs/heads/main','PATCH',{sha:saved.sha,force:false});
   return {sha:saved.sha,url:'https://github.com/'+REPO+'/commit/'+saved.sha,revision:prepared.project.sourceRevision};
  }finally{token=''}
 }
 function categoryNames(state,id){return Object.hasOwn(templateSections,id)?state[templateSections[id]]?.groupNames:null}
 const api={categoryNames,prepare,publish,apply,match,imageKey,fields,templateSlots};
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.SharedCatalog=api;
})(globalThis);
