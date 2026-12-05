/* Shared monitoring and simple print approval. Does not control PDF/PNG exports. */
(function(){
 'use strict';
 const base=String(window.STORE_ACTIVITY_CONFIG?.apiBase||'').replace(/\/$/,'');
 const enabled=window.STORE_ACTIVITY_CONFIG?.enabled===true&&Boolean(base),sessionKey='store-service-session';let session=null,expired=()=>{};
 const names={'home-express':'Home Express Basak',pesoplus:'Pesoplus Mambaling','alkeia-talamban':'Alkeia Talamban','alkeia-tayud':'Alkeia Tayud','home-express-tisa':'Home Express Tisa','ubest-opon':'UBEST Opon','weldon-babag':'Weldon Babag','alkeia-carmen':'Alkeia Carmen','unico-pinamungajan':'Unico Pinamungajan','ubest-danao':'UBest Danao','unico-balamban':'Unico Balamban','weldon-bogo':'Weldon Bogo','alkeia-balamban':'Alkeia Balamban','wester-talibon':'Wester Talibon','wilstar-compostela':'Wilstar Compostela','kazumi-dauis':'Kazumi Dauis','molly-guindulman':'Molly Guindulman','amikka-calape':'Amikka Calape','kazumi-talibon':'Kazumi Talibon','molly-carmen':'Molly Carmen','molly-loon':'Molly Loon','molly-ubay':'Molly Ubay','oneplus-clarin':'One Plus Clarin','oneplus-getafe':'One Plus Getafe','wester-panglao':'Wester Panglao','weldon-ubay':'Weldon Ubay','yume-silay':'Yume Silay','penny-hinigaran':'Penny Hinigaran','dyson-basay':'Dyson Basay','dyson-bayawan':'Dyson Bayawan','aston-cadiz':'Aston Cadiz','dyson-himamaylan':'Dyson Himamaylan','kingco-guihulngan':'Kingco Guihulngan','kingco-santa-catalina':'Kingco Santa Catalina','dyson-kabankalan':'Dyson Kabankalan','hanson-cadiz':'Hanson Cadiz','kingco-kabankalan':'Kingco Kabankalan','uking-cadiz':'Uking Cadiz','amikka-bien-unido':'Amikka Bien Unido','wester-inabanga':'Wester Inabanga','atomi-lutopan':'Atomi Lutopan','alpha-dumanjug':'Alpha Dumanjug','kazumi-opon':'Kazumi Opon','kazumi-linao':'Kazumi Linao','oneplus-pardo':'Oneplus Pardo','weldon-carcar':'Weldon Carcar','sheldon-pinamungajan':'Sheldon Pinamungajan','mandarin-catmon':'Mandarin Catmon','mandarin-dalaguete':'Mandarin Dalaguete','bestco-tuburan':'Bestco Tuburan','ginsey-sibonga':'Ginsey Sibonga','unico-talisay':'Unico Talisay','welmart-inayawan':'Welmart Inayawan','ginsey-oslob':'Ginsey Oslob','felcon-bato':'Felcon Bato',all:'Admin'};
 const templates={'home-everyday':'everyday','home-back':'homeBack','home-collection':'homeCollection','home-collection-front':'homeCollectionFront','peso-plus':'peso','peso-back':'pesoBack','peso-collection-front':'pesoCollectionFront','peso-collection-back':'pesoCollectionBack','alkeia-talamban-front':'alkeiaFront','alkeia-talamban-back':'alkeiaBack','felcon-bato-back':'felconBack','ginsey-oslob-back':'ginseyBack','alkeia-tayud-back':'tayudBack','kazumi-linao-back':'kazumiBack','oneplus-pardo-back':'oneplusBack','weldon-carcar-back':'weldonBack','sheldon-pinamungajan-back':'sheldonBack','mandarin-catmon-back':'mandarinBack','mandarin-dalaguete-back':'dalagueteBack','bestco-tuburan-back':'bestcoBack','ginsey-sibonga-back':'sibongaBack','unico-talisay-back':'unicoBack','home-v2-back':'homeV2Back','welmart-inayawan-v2-back':'welmartV2Back','unico-talisay-v2-front':'unicoV2Front','weldon-babag-v2-front':'babagV2Front','alkeia-carmen-v2-front':'carmenV2Front','unico-pinamungajan-v2-front':'pinamV2Front','ubest-danao-v2-front':'danaoV2Front','unico-balamban-v2-front':'balambanV2Front','mandarin-catmon-v2-front':'catmonV2Front','kazumi-opon-v2-front':'oponV2Front','alkeia-tayud-v2-front':'tayudV2Front','weldon-carcar-v2-front':'carcarV2Front','sheldon-pinamungajan-v2-front':'sheldonV2Front','alpha-dumanjug-v2-front':'alphaV2Front','weldon-bogo-v2-front':'bogoV2Front','alkeia-balamban-v2-front':'albalV2Front','ginsey-sibonga-v2-back':'sibongaV2Back','wester-talibon-v2-front':'westerV2Front','wilstar-compostela-v2-front':'wilstarV2Front','kazumi-dauis-v2-front':'dauisV2Front','molly-guindulman-v2-front':'mollyV2Front','amikka-calape-v2-front':'amikkaV2Front','kazumi-talibon-v2-front':'ktalibonV2Front','molly-carmen-v2-front':'mcarmenV2Front','molly-loon-v2-front':'mloonV2Front','molly-ubay-v2-front':'mubayV2Front','oneplus-clarin-v2-front':'clarinV2Front','oneplus-getafe-v2-front':'getafeV2Front','wester-panglao-v2-front':'panglaoV2Front','weldon-ubay-v2-front':'wubayV2Front','yume-silay-v2-front':'yumeV2Front','felcon-bato-v2-front':'felconV2Front','penny-hinigaran-v2-front':'pennyV2Front','dyson-basay-v2-front':'dysonV2Front','dyson-bayawan-v2-front':'bayawanV2Front','aston-cadiz-v2-front':'astonV2Front','dyson-himamaylan-v2-front':'himamaylanV2Front','kingco-guihulngan-v2-front':'kingcoV2Front','kingco-santa-catalina-v2-front':'catalinaV2Front','dyson-kabankalan-v2-front':'kabankalanV2Front','hanson-cadiz-v2-front':'hansonV2Front','kingco-kabankalan-v2-front':'kkabV2Front','uking-cadiz-v2-front':'ukingV2Front','amikka-bien-unido-v2-front':'abienV2Front','wester-inabanga-v2-front':'inabangaV2Front','atomi-lutopan-v2-front':'atomiV2Front','home-express-tisa-v2-front':'tisaV2Front','home-express-tisa-v2-back':'tisaV2Back','ubest-opon-v2-front':'ubestV2Front','ubest-opon-v2-back':'ubestV2Back','peso-v2-front':'pesoV2Front','peso-v2-back':'pesoV2Back','weldon-babag-v2-back':'babagV2Back','alkeia-carmen-v2-back':'carmenV2Back','unico-pinamungajan-v2-back':'pinamV2Back','ubest-danao-v2-back':'danaoV2Back','unico-balamban-v2-back':'balambanV2Back','mandarin-catmon-v2-back':'catmonV2Back','kazumi-opon-v2-back':'oponV2Back','unico-talisay-v2-back':'talisayV2Back','alkeia-tayud-v2-back':'tayudV2Back','weldon-carcar-v2-back':'carcarV2Back','sheldon-pinamungajan-v2-back':'sheldonV2Back','alpha-dumanjug-v2-back':'alphaV2Back','weldon-bogo-v2-back':'bogoV2Back','alkeia-balamban-v2-back':'albalV2Back','ginsey-sibonga-v2-front':'sibongaV2Front','wester-talibon-v2-back':'westerV2Back','wilstar-compostela-v2-back':'wilstarV2Back','kazumi-dauis-v2-back':'dauisV2Back','molly-guindulman-v2-back':'mollyV2Back','amikka-calape-v2-back':'amikkaV2Back','kazumi-talibon-v2-back':'ktalibonV2Back','molly-carmen-v2-back':'mcarmenV2Back','molly-loon-v2-back':'mloonV2Back','molly-ubay-v2-back':'mubayV2Back','oneplus-clarin-v2-back':'clarinV2Back','oneplus-getafe-v2-back':'getafeV2Back','wester-panglao-v2-back':'panglaoV2Back','weldon-ubay-v2-back':'wubayV2Back','yume-silay-v2-back':'yumeV2Back','felcon-bato-v2-back':'felconV2Back','penny-hinigaran-v2-back':'pennyV2Back','dyson-basay-v2-back':'dysonV2Back','dyson-bayawan-v2-back':'bayawanV2Back','aston-cadiz-v2-back':'astonV2Back','dyson-himamaylan-v2-back':'himamaylanV2Back','kingco-guihulngan-v2-back':'kingcoV2Back','kingco-santa-catalina-v2-back':'catalinaV2Back','dyson-kabankalan-v2-back':'kabankalanV2Back','hanson-cadiz-v2-back':'hansonV2Back','kingco-kabankalan-v2-back':'kkabV2Back','uking-cadiz-v2-back':'ukingV2Back','amikka-bien-unido-v2-back':'abienV2Back','wester-inabanga-v2-back':'inabangaV2Back','atomi-lutopan-v2-back':'atomiV2Back','oneplus-pardo-v2-back':'oneplusV2Back','kazumi-linao-v2-back':'kazumiV2Back','kazumi-linao-v2-front':'kazumiV2Front','oneplus-pardo-v2-front':'oneplusV2Front','welmart-inayawan-v2-front':'welmartV2Front','ginsey-oslob-v2-back':'ginseyV2Back','ginsey-oslob-v2-front':'ginseyV2Front','bestco-tuburan-v2-back':'bestcoV2Back','bestco-tuburan-v2-front':'bestcoV2Front','home-v2-front':'homeV2Front','alkeia-talamban-v2-front':'alkeiaV2Front','alkeia-talamban-v2-back':'alkeiaV2Back','welmart-inayawan-back':'welmartBack','alkeia-tayud-front':'tayudFront','kazumi-linao-front':'kazumiFront','oneplus-pardo-front':'oneplusFront','weldon-carcar-front':'weldonFront','sheldon-pinamungajan-front':'sheldonFront','mandarin-catmon-front':'mandarinFront','mandarin-dalaguete-front':'dalagueteFront','bestco-tuburan-front':'bestcoFront','ginsey-sibonga-front':'sibongaFront','unico-talisay-front':'unicoFront','welmart-inayawan-front':'welmartFront','ginsey-oslob-front':'ginseyFront','felcon-bato-front':'felconFront'};
 try{session=JSON.parse(sessionStorage.getItem(sessionKey)||'null')}catch{}
 function clear(){session=null;try{sessionStorage.removeItem(sessionKey)}catch{}}
 async function api(path,method='GET',data,authenticated=true){
  let response;
  try{response=await fetch(base+path,{method,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(20000),headers:{'Content-Type':'application/json',...(authenticated&&session?.token?{Authorization:'Bearer '+session.token}:{})},...(data?{body:JSON.stringify(data)}:{})})}
  catch{throw Error('Cannot connect to the store service. Check your connection and retry.')}
  let result;try{result=await response.json()}catch{throw Error('The store service returned an invalid response.')}
  if(!response.ok){if(response.status===401&&authenticated){clear();expired()}throw Error(result.error||'The request failed. Please retry.')}
  return result;
 }
 function resolveUsername(value){
  const normalize=text=>String(text||'').trim().toLowerCase().replace(/[\s_]+/g,'-');
  const username=normalize(value);
  return Object.keys(names).find(store=>username===normalize(names[store])||(store!=='all'&&username===store))||null;
 }
 async function login(store,password){
  const old=session;
  const result=await api('/login','POST',{store,password},false);
  if(result.store!==store||!/^[a-f0-9]{64}$/.test(result.token))throw Error('Invalid sign-in response.');
  // Stop the previous account's notifications when a shared device changes account.
  if(old?.store!==store&&navigator.serviceWorker){
   try{const registrations=new Set(await Promise.all([navigator.serviceWorker.getRegistration(),navigator.serviceWorker.getRegistration(new URL('notifications/',document.baseURI).href)]));
    for(const reg of registrations){const sub=await reg?.pushManager?.getSubscription();
     if(sub){await sub.unsubscribe();if(old?.token)fetch(base+'/push/unsubscribe',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+old.token},body:JSON.stringify({endpoint:sub.endpoint}),signal:AbortSignal.timeout(10000)}).catch(()=>{})}
    }
   }catch{}
  }
  session={store:result.store,token:result.token};
  try{sessionStorage.setItem(sessionKey,JSON.stringify(session))}catch{}
  if(old?.token)fetch(base+'/logout',{method:'POST',headers:{Authorization:'Bearer '+old.token},signal:AbortSignal.timeout(10000)}).catch(()=>{});
  return session.store;
 }
 async function restore(){if(!session?.token)return null;try{const result=await api('/session');session.store=result.store;return result.store}catch{clear();return null}}
 const node=(tag,text,cls)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el};
 const timestamp=value=>value?new Date(value).toLocaleString('en-PH',{timeZone:'Asia/Manila'}):'No activity yet';
 window.StoreActivity={enabled,login,restore,setup,resolveUsername};
 function setup({getState,getMode,getTemplate,renderPreview,directPrint,onExpired}){
  if(!enabled)return null;
  expired=()=>{for(const dialog of [printDialog,adminDialog,detail,notificationDialog,approvalDialog])if(dialog.open)dialog.close();items.replaceChildren();detail.querySelector('[data-preview]').removeAttribute('src');detailRow=null;viewKey='';baseline=null;onExpired()};
  const toolbar=document.querySelector('.top-actions'),printButton=document.getElementById('printBtn');
  const dashboard=node('button','Store activity','btn');dashboard.id='storeActivityDashboard';dashboard.type='button';dashboard.hidden=true;toolbar.append(dashboard);
  const sync=node('button','Activity sync pending — retry','btn btn-sm');sync.id='storeActivitySync';sync.type='button';sync.hidden=true; // Keep retry state internal; do not show a toolbar button.
  const printDialog=node('dialog',undefined,'store-service-dialog');printDialog.id='storePrintRequest';printDialog.setAttribute('aria-labelledby','storePrintTitle');
  printDialog.innerHTML='<div class="store-service-body"><h2 id="storePrintTitle">Print poster</h2><p data-template></p><img data-preview alt="Poster preview for admin review"><p data-status role="status" aria-live="polite"></p><label data-note-label>Note to admin (optional)<textarea data-note maxlength="1000" rows="3"></textarea></label><div class="store-service-actions"><button type="button" class="btn" data-close>Close</button><button type="button" class="btn btn-dark" data-send>Send request to admin</button><button type="button" class="btn" data-retry hidden>Retry</button></div></div>';
  document.body.append(printDialog);
  const ps=printDialog.querySelector('[data-status]'),note=printDialog.querySelector('[data-note]'),send=printDialog.querySelector('[data-send]'),retry=printDialog.querySelector('[data-retry]');
  const adminDialog=node('dialog',undefined,'store-service-dialog store-service-admin');adminDialog.id='storeAdminDashboard';adminDialog.setAttribute('aria-labelledby','storeAdminTitle');
  adminDialog.innerHTML='<div class="store-service-body"><div class="store-service-heading"><h2 id="storeAdminTitle">Store activity and print approvals</h2><button type="button" class="store-service-close" data-close aria-label="Close activity logs and print approvals" title="Close">&times;</button></div><div class="store-service-tabs"><button type="button" class="btn" data-tab="requests">Print approvals</button><button type="button" class="btn" data-tab="activity">Activity logs</button></div><form data-filters class="store-service-filters"><label>Store<select name="store"><option value="">All stores</option><option value="home-express">Home Express Basak</option><option value="pesoplus">Pesoplus Mambaling</option><option value="alkeia-talamban">Alkeia Talamban</option><option value="alkeia-tayud">Alkeia Tayud</option><option value="home-express-tisa">Home Express Tisa</option><option value="ubest-opon">UBEST Opon</option><option value="weldon-babag">Weldon Babag</option><option value="alkeia-carmen">Alkeia Carmen</option><option value="unico-pinamungajan">Unico Pinamungajan</option><option value="ubest-danao">UBest Danao</option><option value="unico-balamban">Unico Balamban</option><option value="weldon-bogo">Weldon Bogo</option><option value="alkeia-balamban">Alkeia Balamban</option><option value="wester-talibon">Wester Talibon</option><option value="wilstar-compostela">Wilstar Compostela</option><option value="kazumi-dauis">Kazumi Dauis</option><option value="molly-guindulman">Molly Guindulman</option><option value="amikka-calape">Amikka Calape</option><option value="kazumi-talibon">Kazumi Talibon</option><option value="molly-carmen">Molly Carmen</option><option value="molly-loon">Molly Loon</option><option value="molly-ubay">Molly Ubay</option><option value="oneplus-clarin">One Plus Clarin</option><option value="oneplus-getafe">One Plus Getafe</option><option value="wester-panglao">Wester Panglao</option><option value="weldon-ubay">Weldon Ubay</option><option value="yume-silay">Yume Silay</option><option value="penny-hinigaran">Penny Hinigaran</option><option value="dyson-basay">Dyson Basay</option><option value="dyson-bayawan">Dyson Bayawan</option><option value="aston-cadiz">Aston Cadiz</option><option value="dyson-himamaylan">Dyson Himamaylan</option><option value="kingco-guihulngan">Kingco Guihulngan</option><option value="kingco-santa-catalina">Kingco Santa Catalina</option><option value="dyson-kabankalan">Dyson Kabankalan</option><option value="hanson-cadiz">Hanson Cadiz</option><option value="kingco-kabankalan">Kingco Kabankalan</option><option value="uking-cadiz">Uking Cadiz</option><option value="amikka-bien-unido">Amikka Bien Unido</option><option value="wester-inabanga">Wester Inabanga</option><option value="atomi-lutopan">Atomi Lutopan</option><option value="alpha-dumanjug">Alpha Dumanjug</option><option value="kazumi-opon">Kazumi Opon</option><option value="kazumi-linao">Kazumi Linao</option><option value="oneplus-pardo">Oneplus Pardo</option><option value="weldon-carcar">Weldon Carcar</option><option value="sheldon-pinamungajan">Sheldon Pinamungajan</option><option value="mandarin-catmon">Mandarin Catmon</option><option value="mandarin-dalaguete">Mandarin Dalaguete</option><option value="bestco-tuburan">Bestco Tuburan</option><option value="ginsey-sibonga">Ginsey Sibonga</option><option value="unico-talisay">Unico Talisay</option><option value="welmart-inayawan">Welmart Inayawan</option><option value="ginsey-oslob">Ginsey Oslob</option><option value="felcon-bato">Felcon Bato</option><option value="all">Admin</option></select></label><label data-request-filter>Status<select name="status"><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option><option value="">All statuses</option></select></label><label data-log-filter hidden>Action<select name="action"><option value="">All actions</option><option value="sign_in">Sign-in</option><option value="template_opened">Template opened</option><option value="product_edited">Product edits saved</option><option value="print_requested">Print requested</option><option value="approved">Approved</option><option value="rejected">Rejected</option><option value="print_initiated">Print initiated</option></select></label><label data-log-filter hidden>From<input type="date" name="from"></label><label data-log-filter hidden>To<input type="date" name="to"></label><label data-log-filter hidden>Template<select name="template"><option value="">All templates</option></select></label></form><p data-admin-status role="status" aria-live="polite"></p><div data-last-active></div><div data-items></div><button type="button" class="btn" data-older hidden>Older activity</button><button type="button" class="btn" data-close>Close</button></div>';
  document.body.append(adminDialog);
  const storeNotifications=node('button',undefined,'btn notification-bell');storeNotifications.id='storeNotifications';storeNotifications.type='button';storeNotifications.hidden=true;storeNotifications.title='Notifications';storeNotifications.setAttribute('aria-label','Notifications');storeNotifications.setAttribute('aria-haspopup','dialog');
  storeNotifications.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/></svg><span class="notification-count" hidden aria-hidden="true"></span>';toolbar.append(storeNotifications);
  const notificationDialog=node('dialog',undefined,'store-service-dialog');notificationDialog.setAttribute('aria-label','Notifications');
  notificationDialog.innerHTML='<div class="store-service-body"><div class="store-service-heading"><h2>Notifications</h2><button type="button" class="store-service-close" data-close aria-label="Close notifications">&times;</button></div><button type="button" class="btn" data-read-all>Mark all as read</button><p data-inbox-status role="status" aria-live="polite"></p><div data-inbox-list></div><button type="button" class="btn" data-inbox-older hidden>Older notifications</button><details><summary>Push notification settings</summary><div data-settings></div></details></div>';document.body.append(notificationDialog);
  const approvalDialog=node('dialog',undefined,'store-service-dialog');approvalDialog.setAttribute('aria-label','Print request status');
  approvalDialog.innerHTML='<div class="store-service-body"><h2>Print request status</h2><p data-summary></p><img data-preview alt="Submitted poster"><p data-status role="status" aria-live="polite"></p><button type="button" class="btn" data-close>Close</button></div>';document.body.append(approvalDialog);
  const notifications=node('div',undefined,'store-push-settings');
  const notificationButton=node('button','Enable notifications','btn');notificationButton.type='button';notificationButton.id='adminPushNotifications';
  const notificationStatus=node('p','Get an alert on this device when a store requests approval or starts printing.');notificationStatus.setAttribute('role','status');notificationStatus.setAttribute('aria-live','polite');
  notifications.append(notificationButton,notificationStatus);adminDialog.querySelector('.store-service-tabs').before(notifications);
  let pushEnabled=false,pushBusy=false,pushRole=null;
  const pushHelp=()=>getMode()==='all'?'Get an alert on this device when a store requests approval or starts printing.':'Get an alert on this device when Admin approves your print request.';
  const pushOn=()=>getMode()==='all'?'Print-request and printing alerts are enabled on this device.':'Approval alerts are enabled on this device for '+(names[getMode()]||'your store')+'.';
  let inboxCursor=null,inboxLoad=0;
  const inboxList=notificationDialog.querySelector('[data-inbox-list]'),inboxStatus=notificationDialog.querySelector('[data-inbox-status]'),readAll=notificationDialog.querySelector('[data-read-all]');
  function showUnread(count){const badge=storeNotifications.querySelector('.notification-count');badge.hidden=!count;badge.textContent=count>99?'99+':String(count);storeNotifications.setAttribute('aria-label',count?'Notifications, '+count+' unread':'Notifications, no unread items');readAll.disabled=!count}
  async function loadInbox(older=false){
   if(!authenticated())return;const actor=session.token,version=++inboxLoad;
   inboxStatus.textContent='Loading notifications…';if(!older){inboxCursor=null;inboxList.replaceChildren()}
   try{const data=await api('/notifications'+(older&&inboxCursor?'?before='+encodeURIComponent(inboxCursor):''));
    if(session?.token!==actor||version!==inboxLoad)return;
    showUnread(data.unread);for(const item of data.notifications){
     const button=node('button',undefined,'notification-item'+(item.read_at?'':' is-unread'));button.type='button';
     button.append(node('strong',(item.read_at?'':'Unread · ')+(item.kind==='print_initiated'?(names[item.source_store]||'Store')+' started printing':item.kind==='approved'?'Print request approved':'Print approval requested')),node('span',item.template_name),node('small',timestamp(item.created_at)));
     if(item.ip_address)button.append(node('small','IP address: '+item.ip_address));
     button.onclick=async()=>{button.disabled=true;try{const result=await api('/notifications/read','POST',{id:item.id});if(session?.token!==actor)return;showUnread(result.unread);notificationDialog.close();openNotificationRequest(item.request_id)}catch(error){inboxStatus.textContent=error.message}finally{button.disabled=false}};
     inboxList.append(button);
    }
    inboxCursor=data.notifications.at(-1)?.id||null;notificationDialog.querySelector('[data-inbox-older]').hidden=data.notifications.length<50;
    inboxStatus.textContent=inboxList.children.length?'Opening a notification marks it as read.':'No notifications yet.';
   }catch(error){if(session?.token===actor&&version===inboxLoad)inboxStatus.textContent=error.message}
  }
  readAll.onclick=async()=>{readAll.disabled=true;const actor=session?.token;try{const result=await api('/notifications/read-all','POST',{});if(session?.token!==actor)return;showUnread(result.unread);await loadInbox()}catch(error){inboxStatus.textContent=error.message;readAll.disabled=false}};
  notificationDialog.querySelector('[data-inbox-older]').onclick=()=>loadInbox(true);
  storeNotifications.onclick=()=>{notificationDialog.openFor();loadInbox();checkNotifications()};
  const pushSupported=()=>window.isSecureContext&&'Notification' in window&&'serviceWorker' in navigator&&'PushManager' in window;
  async function pushRegistration(){
   // Preserve existing enrolled devices. New enrollment uses a worker with no offline cache install.
   const legacy=await navigator.serviceWorker.getRegistration();
   if(legacy?.active&&await legacy.pushManager?.getSubscription())return legacy;
   const scope=new URL('notifications/',document.baseURI).href;
   let reg=await navigator.serviceWorker.getRegistration(scope);
   if(reg?.scope!==scope){
    try{reg=await navigator.serviceWorker.register(new URL('notification-worker.js',document.baseURI).href,{scope,updateViaCache:'none'})}
    catch(error){
     let diagnosis='';
     try{const response=await fetch(new URL('notification-worker.js',document.baseURI),{cache:'no-store',signal:AbortSignal.timeout(5000)});
      if(!response.ok)diagnosis='The notification file is unavailable (HTTP '+response.status+'). Restart the local app or deploy the latest website files, then retry.';
     }catch{}
     throw Error(diagnosis||'The browser could not start notifications: '+(error.message||error.name||'Unknown error')+'. Check this site’s browser permissions and retry.');
    }
   }
   if(reg.active&&reg.active.state==='activated')return reg;
   notificationStatus.textContent='Starting notifications…';
   await new Promise((resolve,reject)=>{
    const worker=reg.installing||reg.waiting||reg.active;
    if(!worker){reject(Error('Notifications could not start. Please retry.'));return}
    const finish=error=>{clearTimeout(timer);worker.removeEventListener('statechange',check);error?reject(error):resolve()};
    const check=()=>{if(worker.state==='activated')finish();else if(worker.state==='redundant')finish(Error('Notification setup failed. Check your connection and retry.'))};
    const timer=setTimeout(()=>finish(Error('Notification setup is taking longer than expected. Check your connection and try again.')),15000);
    worker.addEventListener('statechange',check);check();
   });
   return reg;
  }
  async function checkNotifications(){
   if(pushBusy)return;
   if(!pushSupported()){notificationButton.disabled=true;notificationStatus.textContent='Notifications are unavailable here. On iPhone or iPad, add this site to the Home Screen and open the installed app.';return}
   notificationButton.disabled=true;
   try{const reg=await pushRegistration(),sub=await reg.pushManager.getSubscription();
    pushEnabled=Boolean(sub&&(await api('/push/status','POST',{endpoint:sub.endpoint})).enabled);
    notificationButton.textContent=pushEnabled?'Disable notifications':'Enable notifications';
    notificationStatus.textContent=pushEnabled?pushOn():Notification.permission==='denied'?'Notifications are blocked. Allow them in your browser settings, then try again.':pushHelp();
   }catch(error){notificationStatus.textContent=error.message}
   finally{notificationButton.disabled=false}
  }
  notificationButton.onclick=async()=>{
   if(pushBusy||!authenticated())return;
   pushBusy=true;notificationButton.disabled=true;
   const actor=session.token;
   // Ask directly within the click gesture (required by Safari).
   const permission=!pushEnabled?Notification.requestPermission():Promise.resolve(Notification.permission);
   notificationStatus.textContent=pushEnabled?'Turning notifications off…':'Enabling notifications…';
   let created=null;
   try{
    if(await permission!=='granted'&&!pushEnabled)throw Error('Notifications were not allowed. You can enable them in browser settings.');
    const reg=await pushRegistration();let sub=await reg.pushManager.getSubscription();
    if(pushEnabled){
     await api('/push/unsubscribe','POST',{endpoint:sub?.endpoint||''});await sub?.unsubscribe();pushEnabled=false;
    }else{
     const config=await api('/push/config');if(!config.configured)throw Error('Notifications are not ready yet. Complete the Admin notification setup, then try again.');
     const key=Uint8Array.from(atob(config.publicKey.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
     if(sub&&sub.options.applicationServerKey&&Array.from(new Uint8Array(sub.options.applicationServerKey)).join()!==Array.from(key).join()){await sub.unsubscribe();sub=null}
     if(!sub){sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});created=sub}
     if(session?.token!==actor||!authenticated())throw Error('Sign in again to enable notifications.');
     await api('/push/subscribe','POST',sub.toJSON());pushEnabled=true;
    }
    notificationButton.textContent=pushEnabled?'Disable notifications':'Enable notifications';
    notificationStatus.textContent=pushEnabled?pushOn():'Notifications are off on this device.';
   }catch(error){if(created)await created.unsubscribe().catch(()=>{});notificationStatus.textContent=error.message}
   finally{pushBusy=false;notificationButton.disabled=false}
  };
  const detail=node('dialog',undefined,'store-service-dialog');detail.setAttribute('aria-label','Review print request');
  detail.innerHTML='<div class="store-service-body"><h2>Review print request</h2><p data-summary></p><img data-preview alt="Submitted poster preview"><p data-note></p><label>Comment (optional)<textarea data-comment rows="3" maxlength="1000"></textarea></label><p data-status role="status" aria-live="polite"></p><div class="store-service-actions"><button type="button" class="btn" data-close>Close</button><button type="button" class="btn" data-decision="rejected">Reject</button><button type="button" class="btn btn-dark" data-decision="approved">Approve</button></div></div>';
  document.body.append(detail);
  for(const dialog of [printDialog,adminDialog,detail,notificationDialog,approvalDialog]){
   let trigger;for(const close of dialog.querySelectorAll('[data-close]'))close.onclick=()=>dialog.close();
   dialog.addEventListener('close',()=>trigger?.focus());dialog.addEventListener('cancel',event=>{if(dialog.getAttribute('aria-busy')==='true')event.preventDefault()});
   dialog.openFor=()=>{trigger=document.activeElement;dialog.showModal()};
  }
  let activeTemplate=null,request=null,requestKey=null,printBusy=false,preview='',viewKey='',baseline=null,flushing=false,polling=false,tab='requests',cursor=null,detailRow=null;
  function setBusy(dialog,value){dialog.setAttribute('aria-busy',String(value));for(const b of dialog.querySelectorAll('button,textarea,input,select'))b.disabled=value}
  const authenticated=()=>session&&session.store===getMode();
  function snapshot(state,templateId=state.templateId){
   const rows=state[templates[templateId]]?.slots||[];
   return rows.map(slot=>{const p=state.products.find(item=>item.id===slot.productId),effective={...p,...slot.details};return {id:slot.productId,name:effective.name||'',price:effective.price??'',image:slot.image||effective.image||null,discount:slot.discountPercent??'',textSizes:JSON.stringify(slot.textSizes||{})}});
  }
  const ownsTemplate=id=>getMode()==='all'||(id.startsWith('alkeia-tayud-')?'alkeia-tayud':id.startsWith('home-express-tisa-')?'home-express-tisa':id.startsWith('ubest-opon-')?'ubest-opon':id.startsWith('weldon-babag-')?'weldon-babag':id.startsWith('alkeia-carmen-')?'alkeia-carmen':id.startsWith('unico-pinamungajan-')?'unico-pinamungajan':id.startsWith('ubest-danao-')?'ubest-danao':id.startsWith('unico-balamban-')?'unico-balamban':id.startsWith('weldon-bogo-')?'weldon-bogo':id.startsWith('alkeia-balamban-')?'alkeia-balamban':id.startsWith('wester-talibon-')?'wester-talibon':id.startsWith('wilstar-compostela-')?'wilstar-compostela':id.startsWith('kazumi-dauis-')?'kazumi-dauis':id.startsWith('molly-guindulman-')?'molly-guindulman':id.startsWith('amikka-calape-')?'amikka-calape':id.startsWith('kazumi-talibon-')?'kazumi-talibon':id.startsWith('molly-carmen-')?'molly-carmen':id.startsWith('molly-loon-')?'molly-loon':id.startsWith('molly-ubay-')?'molly-ubay':id.startsWith('oneplus-clarin-')?'oneplus-clarin':id.startsWith('oneplus-getafe-')?'oneplus-getafe':id.startsWith('wester-panglao-')?'wester-panglao':id.startsWith('weldon-ubay-')?'weldon-ubay':id.startsWith('yume-silay-')?'yume-silay':id.startsWith('penny-hinigaran-')?'penny-hinigaran':id.startsWith('dyson-basay-')?'dyson-basay':id.startsWith('dyson-bayawan-')?'dyson-bayawan':id.startsWith('aston-cadiz-')?'aston-cadiz':id.startsWith('dyson-himamaylan-')?'dyson-himamaylan':id.startsWith('kingco-guihulngan-')?'kingco-guihulngan':id.startsWith('kingco-santa-catalina-')?'kingco-santa-catalina':id.startsWith('dyson-kabankalan-')?'dyson-kabankalan':id.startsWith('hanson-cadiz-')?'hanson-cadiz':id.startsWith('kingco-kabankalan-')?'kingco-kabankalan':id.startsWith('uking-cadiz-')?'uking-cadiz':id.startsWith('amikka-bien-unido-')?'amikka-bien-unido':id.startsWith('wester-inabanga-')?'wester-inabanga':id.startsWith('atomi-lutopan-')?'atomi-lutopan':id.startsWith('alpha-dumanjug-')?'alpha-dumanjug':id.startsWith('kazumi-opon-')?'kazumi-opon':id.startsWith('kazumi-linao-')?'kazumi-linao':id.startsWith('oneplus-pardo-')?'oneplus-pardo':id.startsWith('weldon-carcar-')?'weldon-carcar':id.startsWith('sheldon-pinamungajan-')?'sheldon-pinamungajan':id.startsWith('mandarin-catmon-')?'mandarin-catmon':id.startsWith('mandarin-dalaguete-')?'mandarin-dalaguete':id.startsWith('bestco-tuburan-')?'bestco-tuburan':id.startsWith('ginsey-sibonga-')?'ginsey-sibonga':id.startsWith('unico-talisay-')?'unico-talisay':id.startsWith('welmart-')?'welmart-inayawan':id.startsWith('ginsey-')?'ginsey-oslob':id.startsWith('felcon-')?'felcon-bato':id.startsWith('alkeia-')?'alkeia-talamban':id.startsWith('peso-')?'pesoplus':'home-express')===getMode();
  const capture=state=>Object.fromEntries(Object.keys(templates).filter(ownsTemplate).map(id=>[id,snapshot(state,id)]));
  function readQueue(){try{return JSON.parse(sessionStorage.getItem('store-activity-outbox:'+session.store)||'[]')}catch{return []}}
  function writeQueue(queue){try{sessionStorage.setItem('store-activity-outbox:'+session.store,JSON.stringify(queue));return true}catch{sync.hidden=false;sync.textContent='Activity could not be queued — retry';return false}}
  function queue(data){if(!authenticated())return;const list=readQueue();list.push({id:crypto.randomUUID(),...data});if(writeQueue(list))flush()}
  async function flush(){
   if(flushing||!authenticated()||navigator.onLine===false)return;
   flushing=true;const actor=session.store;
   try{
    while(session?.store===actor){const list=readQueue();if(!list.length)break;await api('/events','POST',list[0]);if(session?.store!==actor)break;const next=readQueue().filter(item=>item.id!==list[0].id);if(!writeQueue(next))throw Error('Browser storage is full. Activity could not be marked as sent.')}
    sync.hidden=true;
   }catch(error){sync.hidden=false;sync.textContent='Activity sync pending — retry';sync.title=error.message}
   finally{flushing=false}
  }
  sync.onclick=flush;
  function view(){
   if(pushRole!==getMode()){
    pushRole=getMode();pushEnabled=false;notificationButton.textContent='Enable notifications';notificationStatus.textContent=pushHelp();
    inboxLoad++;inboxList.replaceChildren();inboxCursor=null;showUnread(0);
    if(notificationDialog.open)notificationDialog.close();if(approvalDialog.open)approvalDialog.close();
   }
   dashboard.hidden=!authenticated()||getMode()!=='all';
   storeNotifications.hidden=!authenticated();
   const parent=notificationDialog.querySelector('[data-settings]');
   if(notifications.parentElement!==parent){parent.append(notifications);pushEnabled=false;notificationButton.textContent='Enable notifications';notificationStatus.textContent=pushHelp()}
   if(authenticated()&&pendingPushRequest){const id=pendingPushRequest;pendingPushRequest='';const url=new URL(location.href);url.searchParams.delete('printRequest');history.replaceState(null,'',url);openNotificationRequest(id)}
   if(!authenticated()){sync.hidden=true;printButton.textContent='Print poster';viewKey='';baseline=null;return}
   const info=getTemplate(),key=session.store+':'+info.id;
   if(!baseline||!viewKey.startsWith(session.store+':'))baseline=capture(getState());
   if(!templates[info.id]){return}
   if(viewKey!==key){viewKey=key;queue({action:'template_opened',templateId:info.id,templateName:info.name.slice(0,160)});poll()}
  }
  function saved(state){
   if(!authenticated())return;
   if(!baseline){baseline=capture(state);return}
   for(const templateId of Object.keys(templates).filter(ownsTemplate)){
    const rows=snapshot(state,templateId),previous=baseline[templateId]||[];
    for(let i=0;i<Math.max(rows.length,previous.length);i++){
    const row=rows[i]||{name:'Empty slot'},old=previous[i]||{name:'Empty slot'};
    const changes=[];
    if(row.id!==old.id)changes.push({field:'product',before:String(old.name).slice(0,500),after:String(row.name).slice(0,500)});
    else for(const field of ['name','price','image','discount','textSizes'])if(old[field]!==row[field])changes.push({field,before:field==='image'?(old.image?'Previous photo':'No photo'):String(old[field]).slice(0,500),after:field==='image'?(row.image?'Updated photo':'No photo'):String(row[field]).slice(0,500)});
    if(changes.length)queue({action:'product_edited',templateId,templateName:String(state.templateNames?.[templateId]||templateLabels[templateId]).slice(0,160),productName:String(row.name).slice(0,160),changes});
    }baseline[templateId]=rows;
   }
  }
  function showRequest(){
   const pending=request?.status==='pending',accepted=request?.status==='approved'&&request.can_print===true;
   const expiredApproval=request?.status==='approved'&&request.can_print===false;
   const needsUpdate=request?.status==='approved'&&typeof request.can_print!=='boolean';
   send.hidden=pending||accepted||needsUpdate;note.parentElement.hidden=pending||accepted||needsUpdate;
   ps.textContent=pending?'Waiting for admin approval. Submitted '+timestamp(request.created_at)
    :accepted?'Approved until '+timestamp(request.expires_at)+'. Close this window and use Print poster.'
    :expiredApproval?'Approval expired. Send a new request to admin.'
    :needsUpdate?'Approval settings need updating in Supabase. Contact admin.'
    :request?.status==='rejected'?'Request rejected. '+(request.comment||'You can send another request.')
    :'Send this poster preview to the admin for approval.';
   if(accepted&&request.comment)ps.textContent+=' '+request.comment;
  }
  async function loadRequest(){const data=await api('/requests?template='+encodeURIComponent(activeTemplate.id));request=data.requests[0]||null;showRequest()}
  async function requestPrint(){
   if(!authenticated()){onExpired();return}
   if(!templates[getTemplate().id]){alert('Print approval is available for supported store templates.');return}
   if(printDialog.open||printBusy)return;
   if(getMode()==='all'){
    const info=getTemplate();printBusy=true;try{await api('/events','POST',{id:crypto.randomUUID(),action:'print_initiated',templateId:info.id,templateName:info.name});await directPrint()}catch(error){alert(error.message)}finally{printBusy=false}return;
   }
   activeTemplate=getTemplate();const actor=session.store;
   requestKey=crypto.randomUUID();request=null;preview='';note.value='';
   printBusy=true;printButton.textContent='Checking approval?';
   try{
    await loadRequest();
    if(!authenticated()||session.store!==actor||getTemplate().id!==activeTemplate.id)return;
    if(request?.status==='approved'&&request.can_print===true){
     try{await api('/requests/'+request.id+'/print','POST',{id:crypto.randomUUID()})}
     catch(error){
      // Approval may expire between loading status and authorizing printing.
      await loadRequest();
      if(request?.can_print===true)throw error;
     }
     if(request?.can_print===true){
      if(authenticated()&&session.store===actor&&getTemplate().id===activeTemplate.id)await directPrint();
      return;
     }
    }
   }catch(error){if(authenticated())alert(error.message);return}
   finally{printBusy=false;printButton.textContent='Print poster'}
   if(!authenticated()||session.store!==actor||getTemplate().id!==activeTemplate.id)return;
   printDialog.querySelector('[data-template]').textContent=names[getMode()]+' ? '+activeTemplate.name;
   printDialog.querySelector('[data-preview]').removeAttribute('src');ps.textContent='Loading poster and approval status?';send.hidden=true;retry.hidden=true;
   printDialog.openFor();await prepare();
  }
  async function prepare(){
   printBusy=true;setBusy(printDialog,true);retry.hidden=true;
   try{await loadRequest();preview=await renderPreview();printDialog.querySelector('[data-preview]').src=preview}
   catch(error){ps.textContent=error.message;send.hidden=true;retry.hidden=false}
   finally{printBusy=false;setBusy(printDialog,false)}
  }
  retry.onclick=prepare;
  send.onclick=async()=>{
   if(printBusy)return;printBusy=true;setBusy(printDialog,true);ps.textContent='Sending request to admin…';
   try{if(getTemplate().id!==activeTemplate.id)throw Error('The selected template changed. Close this request and open Print poster again.');await api('/requests','POST',{id:requestKey,templateId:activeTemplate.id,templateName:activeTemplate.name,note:note.value,preview});await loadRequest();requestKey=crypto.randomUUID();printButton.textContent='Print poster'}
   catch(error){ps.textContent=error.message+' Your note is still here; try sending again.'}
   finally{printBusy=false;setBusy(printDialog,false)}
  };
  const filters=adminDialog.querySelector('[data-filters]'),items=adminDialog.querySelector('[data-items]'),adminStatus=adminDialog.querySelector('[data-admin-status]');
  const todayParts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  filters.elements.from.value=['year','month','day'].map(type=>todayParts.find(part=>part.type===type).value).join('-');
  const templateLabels={'alkeia-tayud-back':'Alkeia Tayud - Template #1 Back','kazumi-linao-back':'Kazumi Linao - Template #1 Back','oneplus-pardo-back':'Oneplus Pardo - Template #1 Back','weldon-carcar-back':'Weldon Carcar - Template #1 Back','sheldon-pinamungajan-back':'Sheldon Pinamungajan - Template #1 Back','mandarin-catmon-back':'Mandarin Catmon - Template #1 Back','mandarin-dalaguete-back':'Mandarin Dalaguete - Template #1 Back','bestco-tuburan-back':'Bestco Tuburan - Template #1 Back','ginsey-sibonga-back':'Ginsey Sibonga - Template #1 Back','unico-talisay-back':'Unico Talisay - Template #1 Back','home-v2-back':'Home Express Basak - Template #3 Back','welmart-inayawan-v2-back':'Welmart Inayawan - Template #2 Back','unico-talisay-v2-front':'Unico Talisay - Template #2 Front','weldon-babag-v2-front':'Weldon Babag - Template #2 Front','alkeia-carmen-v2-front':'Alkeia Carmen - Template #2 Front','unico-pinamungajan-v2-front':'Unico Pinamungajan - Template #2 Front','ubest-danao-v2-front':'UBest Danao - Template #2 Front','unico-balamban-v2-front':'Unico Balamban - Template #2 Front','mandarin-catmon-v2-front':'Mandarin Catmon - Template #2 Front','kazumi-opon-v2-front':'Kazumi Opon - Template #2 Front','alkeia-tayud-v2-front':'Alkeia Tayud - Template #2 Front','weldon-carcar-v2-front':'Weldon Carcar - Template #2 Front','sheldon-pinamungajan-v2-front':'Sheldon Pinamungajan - Template #2 Front','alpha-dumanjug-v2-front':'Alpha Dumanjug - Template #2 Front','weldon-bogo-v2-front':'Weldon Bogo - Template #2 Front','alkeia-balamban-v2-front':'Alkeia Balamban - Template #2 Front','ginsey-sibonga-v2-back':'Ginsey Sibonga - Template #2 Back','wester-talibon-v2-front':'Wester Talibon - Template #2 Front','wilstar-compostela-v2-front':'Wilstar Compostela - Template #2 Front','kazumi-dauis-v2-front':'Kazumi Dauis - Template #2 Front','molly-guindulman-v2-front':'Molly Guindulman - Template #2 Front','amikka-calape-v2-front':'Amikka Calape - Template #2 Front','kazumi-talibon-v2-front':'Kazumi Talibon - Template #2 Front','molly-carmen-v2-front':'Molly Carmen - Template #2 Front','molly-loon-v2-front':'Molly Loon - Template #2 Front','molly-ubay-v2-front':'Molly Ubay - Template #2 Front','oneplus-clarin-v2-front':'One Plus Clarin - Template #2 Front','oneplus-getafe-v2-front':'One Plus Getafe - Template #2 Front','wester-panglao-v2-front':'Wester Panglao - Template #2 Front','weldon-ubay-v2-front':'Weldon Ubay - Template #2 Front','yume-silay-v2-front':'Yume Silay - Template #2 Front','felcon-bato-v2-front':'Felcon Bato - Template #2 Front','penny-hinigaran-v2-front':'Penny Hinigaran - Template #2 Front','dyson-basay-v2-front':'Dyson Basay - Template #2 Front','dyson-bayawan-v2-front':'Dyson Bayawan - Template #2 Front','aston-cadiz-v2-front':'Aston Cadiz - Template #2 Front','dyson-himamaylan-v2-front':'Dyson Himamaylan - Template #2 Front','kingco-guihulngan-v2-front':'Kingco Guihulngan - Template #2 Front','kingco-santa-catalina-v2-front':'Kingco Santa Catalina - Template #2 Front','dyson-kabankalan-v2-front':'Dyson Kabankalan - Template #2 Front','hanson-cadiz-v2-front':'Hanson Cadiz - Template #2 Front','kingco-kabankalan-v2-front':'Kingco Kabankalan - Template #2 Front','uking-cadiz-v2-front':'Uking Cadiz - Template #2 Front','amikka-bien-unido-v2-front':'Amikka Bien Unido - Template #2 Front','wester-inabanga-v2-front':'Wester Inabanga - Template #2 Front','atomi-lutopan-v2-front':'Atomi Lutopan - Template #2 Front','home-express-tisa-v2-front':'Home Express Tisa - Template #2 Front','home-express-tisa-v2-back':'Home Express Tisa - Template #2 Back','ubest-opon-v2-front':'UBEST Opon - Template #2 Front','ubest-opon-v2-back':'UBEST Opon - Template #2 Back','peso-v2-front':'Pesoplus Mambaling - Template #3 Front','peso-v2-back':'Pesoplus Mambaling - Template #3 Back','weldon-babag-v2-back':'Weldon Babag - Template #2 Back','alkeia-carmen-v2-back':'Alkeia Carmen - Template #2 Back','unico-pinamungajan-v2-back':'Unico Pinamungajan - Template #2 Back','ubest-danao-v2-back':'UBest Danao - Template #2 Back','unico-balamban-v2-back':'Unico Balamban - Template #2 Back','mandarin-catmon-v2-back':'Mandarin Catmon - Template #2 Back','kazumi-opon-v2-back':'Kazumi Opon - Template #2 Back','unico-talisay-v2-back':'Unico Talisay - Template #2 Back','alkeia-tayud-v2-back':'Alkeia Tayud - Template #2 Back','weldon-carcar-v2-back':'Weldon Carcar - Template #2 Back','sheldon-pinamungajan-v2-back':'Sheldon Pinamungajan - Template #2 Back','alpha-dumanjug-v2-back':'Alpha Dumanjug - Template #2 Back','weldon-bogo-v2-back':'Weldon Bogo - Template #2 Back','alkeia-balamban-v2-back':'Alkeia Balamban - Template #2 Back','ginsey-sibonga-v2-front':'Ginsey Sibonga - Template #2 Front','wester-talibon-v2-back':'Wester Talibon - Template #2 Back','wilstar-compostela-v2-back':'Wilstar Compostela - Template #2 Back','kazumi-dauis-v2-back':'Kazumi Dauis - Template #2 Back','molly-guindulman-v2-back':'Molly Guindulman - Template #2 Back','amikka-calape-v2-back':'Amikka Calape - Template #2 Back','kazumi-talibon-v2-back':'Kazumi Talibon - Template #2 Back','molly-carmen-v2-back':'Molly Carmen - Template #2 Back','molly-loon-v2-back':'Molly Loon - Template #2 Back','molly-ubay-v2-back':'Molly Ubay - Template #2 Back','oneplus-clarin-v2-back':'One Plus Clarin - Template #2 Back','oneplus-getafe-v2-back':'One Plus Getafe - Template #2 Back','wester-panglao-v2-back':'Wester Panglao - Template #2 Back','weldon-ubay-v2-back':'Weldon Ubay - Template #2 Back','yume-silay-v2-back':'Yume Silay - Template #2 Back','felcon-bato-v2-back':'Felcon Bato - Template #2 Back','penny-hinigaran-v2-back':'Penny Hinigaran - Template #2 Back','dyson-basay-v2-back':'Dyson Basay - Template #2 Back','dyson-bayawan-v2-back':'Dyson Bayawan - Template #2 Back','aston-cadiz-v2-back':'Aston Cadiz - Template #2 Back','dyson-himamaylan-v2-back':'Dyson Himamaylan - Template #2 Back','kingco-guihulngan-v2-back':'Kingco Guihulngan - Template #2 Back','kingco-santa-catalina-v2-back':'Kingco Santa Catalina - Template #2 Back','dyson-kabankalan-v2-back':'Dyson Kabankalan - Template #2 Back','hanson-cadiz-v2-back':'Hanson Cadiz - Template #2 Back','kingco-kabankalan-v2-back':'Kingco Kabankalan - Template #2 Back','uking-cadiz-v2-back':'Uking Cadiz - Template #2 Back','amikka-bien-unido-v2-back':'Amikka Bien Unido - Template #2 Back','wester-inabanga-v2-back':'Wester Inabanga - Template #2 Back','atomi-lutopan-v2-back':'Atomi Lutopan - Template #2 Back','oneplus-pardo-v2-back':'Oneplus Pardo - Template #2 Back','kazumi-linao-v2-back':'Kazumi Linao - Template #2 Back','kazumi-linao-v2-front':'Kazumi Linao - Template #2 Front','oneplus-pardo-v2-front':'Oneplus Pardo - Template #2 Front','welmart-inayawan-v2-front':'Welmart Inayawan - Template #2 Front','ginsey-oslob-v2-back':'Ginsey Oslob - Template #2 Back','ginsey-oslob-v2-front':'Ginsey Oslob - Template #2 Front','bestco-tuburan-v2-back':'Bestco Tuburan - Template #2 Back','bestco-tuburan-v2-front':'Bestco Tuburan - Template #2 Front','home-v2-front':'Home Express Basak - Template #3 Front','alkeia-talamban-v2-front':'Alkeia Talamban - Template #2 Front','alkeia-talamban-v2-back':'Alkeia Talamban - Template #2 Back','welmart-inayawan-back':'Welmart Inayawan - Template #1 Back','alkeia-tayud-front':'Alkeia Tayud - Template #1 Front','kazumi-linao-front':'Kazumi Linao - Template #1 Front','oneplus-pardo-front':'Oneplus Pardo - Template #1 Front','weldon-carcar-front':'Weldon Carcar - Template #1 Front','sheldon-pinamungajan-front':'Sheldon Pinamungajan - Template #1 Front','mandarin-catmon-front':'Mandarin Catmon - Template #1 Front','mandarin-dalaguete-front':'Mandarin Dalaguete - Template #1 Front','bestco-tuburan-front':'Bestco Tuburan - Template #1 Front','ginsey-sibonga-front':'Ginsey Sibonga - Template #1 Front','unico-talisay-front':'Unico Talisay - Template #1 Front','welmart-inayawan-front':'Welmart Inayawan - Template #1 Front','ginsey-oslob-back':'Ginsey Oslob - Template #1 Back','ginsey-oslob-front':'Ginsey Oslob - Template #1 Front','felcon-bato-front':'Felcon Bato - Template #1 Front','felcon-bato-back':'Felcon Bato - Template #1 Back','alkeia-talamban-back':'Alkeia Talamban - Template #1 Back','alkeia-talamban-front':'Alkeia Talamban - Template #1 Front','peso-collection-back':'Pesoplus Mambaling - Template #2 Back','peso-collection-front':'Pesoplus Mambaling - Template #2 Front','home-everyday':'Home Express Basak — Front','home-back':'Home Express Basak — Back','home-collection':'Home Express Basak — Back (Blue & Orange)','home-collection-front':'Home Express Basak — Front (Blue & Orange)','peso-plus':'Pesoplus Mambaling — Front','peso-back':'Pesoplus Mambaling — Back'};
  for(const id of Object.keys(templates)){const option=node('option',templateLabels[id]);option.value=id;filters.elements.template.append(option)}
  adminDialog.querySelector('[data-tab="requests"]').setAttribute('aria-pressed','true');
  function params(){const query=new URLSearchParams();for(const key of tab==='activity'?['store','action','from','to','template']:['store','status'])if(filters.elements[key].value)query.set(key,filters.elements[key].value);if(cursor&&tab==='activity')query.set('before',cursor);return query.toString()}
  let dashboardLoad=0;
  adminDialog.addEventListener('close',()=>{dashboardLoad++;adminDialog.removeAttribute('aria-busy')});
  async function loadDashboard(){
   if(!authenticated()||getMode()!=='all'||!adminDialog.open)return;
   const load=++dashboardLoad,requestTab=tab,query=params(),token=session.token;
   const current=()=>load===dashboardLoad&&adminDialog.open&&authenticated()&&getMode()==='all'&&session.token===token;
   adminDialog.setAttribute('aria-busy','true');items.replaceChildren();adminDialog.querySelector('[data-last-active]').replaceChildren();adminDialog.querySelector('[data-older]').hidden=true;adminStatus.textContent='Loading…';
   try{
    const data=await api('/'+requestTab+'?'+query);if(!current())return;
    if(requestTab==='activity'){
     const last=adminDialog.querySelector('[data-last-active]');last.replaceChildren();for(const role of ['home-express','pesoplus','alkeia-talamban','alkeia-tayud','home-express-tisa','ubest-opon','weldon-babag','alkeia-carmen','unico-pinamungajan','ubest-danao','unico-balamban','weldon-bogo','alkeia-balamban','wester-talibon','wilstar-compostela','kazumi-dauis','molly-guindulman','amikka-calape','kazumi-talibon','molly-carmen','molly-loon','molly-ubay','oneplus-clarin','oneplus-getafe','wester-panglao','weldon-ubay','yume-silay','penny-hinigaran','dyson-basay','dyson-bayawan','aston-cadiz','dyson-himamaylan','kingco-guihulngan','kingco-santa-catalina','dyson-kabankalan','hanson-cadiz','kingco-kabankalan','uking-cadiz','amikka-bien-unido','wester-inabanga','atomi-lutopan','alpha-dumanjug','kazumi-opon','kazumi-linao','oneplus-pardo','weldon-carcar','sheldon-pinamungajan','welmart-inayawan','ginsey-oslob','felcon-bato'])last.append(node('p',names[role]+' · Last activity: '+timestamp(data.lastActive.find(item=>item.store===role)?.last_active)));
     for(const event of data.events.filter(event=>filters.elements.store.value||['home-express','pesoplus','alkeia-talamban','alkeia-tayud','home-express-tisa','ubest-opon','weldon-babag','alkeia-carmen','unico-pinamungajan','ubest-danao','unico-balamban','weldon-bogo','alkeia-balamban','wester-talibon','wilstar-compostela','kazumi-dauis','molly-guindulman','amikka-calape','kazumi-talibon','molly-carmen','molly-loon','molly-ubay','oneplus-clarin','oneplus-getafe','wester-panglao','weldon-ubay','yume-silay','penny-hinigaran','dyson-basay','dyson-bayawan','aston-cadiz','dyson-himamaylan','kingco-guihulngan','kingco-santa-catalina','dyson-kabankalan','hanson-cadiz','kingco-kabankalan','uking-cadiz','amikka-bien-unido','wester-inabanga','atomi-lutopan','alpha-dumanjug','kazumi-opon','kazumi-linao','oneplus-pardo','weldon-carcar','sheldon-pinamungajan','welmart-inayawan','ginsey-oslob','felcon-bato'].includes(event.store))){const card=node('article',undefined,'store-service-card');card.append(node('strong',(names[event.store]||event.store)+' · '+event.action.replaceAll('_',' ')),node('small',timestamp(event.created_at)),node('p',event.template_name||''));card.append(node('p','IP address: '+(event.details?.ipAddress||'Not recorded')));if(event.details.product)card.append(node('p',event.details.product));for(const change of event.details.changes||[])card.append(node('p',change.field+': '+change.before+' → '+change.after));if(event.details.comment)card.append(node('p',event.details.comment));items.append(card)}
     cursor=data.next;adminDialog.querySelector('[data-older]').hidden=!cursor;
    }else{
     adminDialog.querySelector('[data-last-active]').replaceChildren();adminDialog.querySelector('[data-older]').hidden=true;
     for(const request of data.requests){const card=node('article',undefined,'store-service-card');card.append(node('strong',names[request.store]+' · '+request.template_name),node('small',timestamp(request.created_at)+' · '+request.status));const open=node('button','Review request','btn');open.type='button';open.onclick=()=>openDetail(request.id);card.append(open);items.append(card)}
    }
    adminStatus.textContent=items.children.length?'Showing '+items.children.length+' records.':'No records match these filters.';
   }catch(error){if(current())adminStatus.textContent=error.message+' Reopen this window or change a filter to retry.'}
   finally{if(current())adminDialog.removeAttribute('aria-busy')}
  }
  dashboard.onclick=()=>{adminDialog.openFor();cursor=null;loadDashboard();checkNotifications()};
  filters.onsubmit=event=>{event.preventDefault();cursor=null;loadDashboard()};
  filters.addEventListener('change',event=>{if(event.target.matches('select,input[type="date"]')){cursor=null;loadDashboard()}});
  adminDialog.querySelector('[data-older]').onclick=loadDashboard;
  for(const button of adminDialog.querySelectorAll('[data-tab]'))button.onclick=()=>{
   tab=button.dataset.tab;cursor=null;
   for(const child of adminDialog.querySelectorAll('[data-tab]'))child.setAttribute('aria-pressed',String(child===button));
   for(const field of adminDialog.querySelectorAll('[data-log-filter]'))field.hidden=tab!=='activity';adminDialog.querySelector('[data-request-filter]').hidden=tab!=='requests';loadDashboard();
  };
  async function openDetail(id){
   detail.openFor();detail.querySelector('[data-status]').textContent='Loading request…';detail.querySelector('[data-preview]').removeAttribute('src');setBusy(detail,true);
   try{detailRow=await api('/requests/'+id);detail.querySelector('[data-summary]').textContent=names[detailRow.store]+' · '+detailRow.template_name+' · '+timestamp(detailRow.created_at);detail.querySelector('[data-preview]').src=detailRow.preview;detail.querySelector('[data-note]').textContent=detailRow.note||'No note from store.';detail.querySelector('[data-comment]').value=detailRow.comment;detail.querySelector('[data-status]').textContent=detailRow.status}
   catch(error){detailRow=null;detail.querySelector('[data-status]').textContent=error.message}
   finally{setBusy(detail,false);for(const b of detail.querySelectorAll('[data-decision]'))b.disabled=!detailRow||detailRow.status!=='pending'}
  }
  for(const button of detail.querySelectorAll('[data-decision]'))button.onclick=async()=>{
   setBusy(detail,true);const status=detail.querySelector('[data-status]');status.textContent='Saving decision…';
   try{await api('/requests/'+detailRow.id+'/decision','POST',{status:button.dataset.decision,comment:detail.querySelector('[data-comment]').value});detailRow.status=button.dataset.decision;status.textContent='Request '+detailRow.status+'. The store will see the decision.';loadDashboard()}
   catch(error){status.textContent=error.message}
   finally{setBusy(detail,false);for(const b of detail.querySelectorAll('[data-decision]'))b.disabled=!detailRow||detailRow.status!=='pending'}
  };
  async function poll(){
   if(polling||document.hidden||!authenticated()||navigator.onLine===false)return;polling=true;
   const identity=session.store,tid=getTemplate().id;
   try{
    const token=session.token;const counts=await api('/notifications/count').catch(()=>null);if(counts&&session?.token===token)showUnread(counts.unread);
    if(!authenticated())return;
    if(notificationDialog.open&&inboxList.children.length<=50)loadInbox();
    if(identity==='all'){const data=await api('/requests?status=pending');if(session?.store===identity)dashboard.textContent='Store activity'+(data.requests.length?' · '+data.requests.length+' pending':'')}
    else if(templates[tid]){
     const data=await api('/requests?template='+encodeURIComponent(tid));if(session?.store!==identity||getTemplate().id!==tid)return;
     const latest=data.requests[0];if(!printBusy)printButton.textContent='Print poster';
     if(printDialog.open&&!printBusy&&activeTemplate?.id===tid&&latest?.id===request?.id){request=latest;showRequest()}
    }
   }catch{}finally{polling=false}
  }
  setInterval(()=>{poll();flush()},30000);window.addEventListener('online',()=>{poll();flush()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)poll()});
  async function openNotificationRequest(id){
   const viewer=session?.token;
   try{const counts=await api('/notifications/read','POST',{requestId:id});if(session?.token===viewer)showUnread(counts.unread)}catch{}
   if(session?.token!==viewer||!authenticated())return;
   if(getMode()==='all'){openDetail(id);return}
   const actor=session?.token;approvalDialog.openFor();approvalDialog.querySelector('[data-summary]').textContent='';approvalDialog.querySelector('[data-preview]').removeAttribute('src');
   const status=approvalDialog.querySelector('[data-status]');status.textContent='Checking approval…';
   try{const row=await api('/requests/'+id);if(session?.token!==actor||!authenticated()){approvalDialog.close();return}
    approvalDialog.querySelector('[data-summary]').textContent=row.template_name;approvalDialog.querySelector('[data-preview]').src=row.preview;
    status.textContent=row.status==='approved'?(row.can_print?'Approved until '+timestamp(row.expires_at)+'. Close this notice, select this template and use Print poster.':'This approval has expired. Send a new print request.') :row.status==='rejected'?'This print request was rejected.':'This print request is waiting for Admin approval.';
   }catch(error){status.textContent=error.message}
  }
  let pendingPushRequest=new URL(location.href).searchParams.get('printRequest')||'';
  if(!/^[a-zA-Z0-9_-]{8,80}$/.test(pendingPushRequest))pendingPushRequest='';
  navigator.serviceWorker?.addEventListener('message',event=>{
   if(event.data?.type!=='open-print-request'||!/^[a-zA-Z0-9_-]{8,80}$/.test(event.data.requestId||''))return;
   pendingPushRequest=event.data.requestId;
   if(authenticated()){const id=pendingPushRequest;pendingPushRequest='';openNotificationRequest(id)}
  });
  return {view,saved,requestPrint};
 }
})();
