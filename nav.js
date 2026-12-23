/* Navigation markup is rendered from _data/navigation.json by Eleventy. */
(function(){
  function closeMenu(restore){
    const menu=document.getElementById('mobileMenu'), button=document.querySelector('.hamburger');
    if(menu) menu.classList.remove('open');
    if(button){button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Open navigation');if(restore)button.focus();}
  }
  window.toggleMobileNav=function(){
    const menu=document.getElementById('mobileMenu'),button=document.querySelector('.hamburger');
    if(!menu)return;
    const open=menu.classList.toggle('open');
    menu.removeAttribute('aria-hidden');
    button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  };
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape')return;
    const detail=e.target.closest('#site-nav details[open]');
    if(detail){detail.open=false;detail.querySelector('summary').focus();return;}
    if(document.getElementById('mobileMenu')?.classList.contains('open'))closeMenu(true);
  });
  document.addEventListener('click',function(e){
    document.querySelectorAll('#site-nav details[open]').forEach(d=>{if(!d.contains(e.target))d.open=false;});
    if(!e.target.closest('#site-nav'))closeMenu(false);
    if(e.target.closest('#mobileMenu a'))closeMenu(false);
  });
  document.querySelectorAll('#site-nav details').forEach(d=>d.addEventListener('toggle',()=>{
    if(d.open)document.querySelectorAll('#site-nav details[open]').forEach(other=>{if(other!==d)other.open=false;});
  }));
  const mq=matchMedia('(min-width: 901px)');mq.addEventListener('change',()=>closeMenu(false));
})();

/* Keyboard parity and focus containment for optional reading tools. */
(function(){
 document.querySelectorAll('.prov-name,.prov-num[onclick]').forEach(el=>{
  el.tabIndex=0;el.setAttribute('role','button');
  if(el.classList.contains('prov-name'))el.setAttribute('aria-label',el.textContent.trim()+': optional AI rationale');
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}});
 });
 for(const [id,closeName] of [['navResults','closeNav'],['searchOverlay','closeSearch'],['annPanel','closeAnnotation']]){
  const panel=document.getElementById(id);if(!panel)continue;
  let wasOpen=false,trigger=null;
  const visible=()=>id==='annPanel'?getComputedStyle(panel).display!=='none':panel.classList.contains('open');
  function sync(){
   const open=visible();panel.inert=!open;panel.setAttribute('aria-hidden',String(!open));
   if(open&&!wasOpen){trigger=document.activeElement;panel.setAttribute('aria-modal','true');panel.querySelector('input,button,a[href]')?.focus();}
   if(!open&&wasOpen&&trigger?.isConnected)trigger.focus();
   wasOpen=open;
  }
  new MutationObserver(sync).observe(panel,{attributes:true,attributeFilter:['class','style']});sync();
  panel.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();window[closeName]?.();return;}
   if(e.key!=='Tab')return;
   const items=[...panel.querySelectorAll('input,button,a[href],[tabindex="0"]')].filter(el=>!el.disabled&&el.getClientRects().length);
   if(!items.length)return;const first=items[0],last=items.at(-1);
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  });
 }
})();

/* Site search: the script loads the first time it is needed (menu button, "/" key, or the home page box). */
(function(){
 let loading=null;
 function load(){
  if(window.FRSearch&&window.FRSearch.open)return Promise.resolve(window.FRSearch);
  if(!loading)loading=new Promise(function(resolve,reject){
   const s=document.createElement('script');s.src='/site-search.js';
   s.onload=function(){resolve(window.FRSearch)};s.onerror=function(){loading=null;reject(new Error('search unavailable'))};
   document.head.appendChild(s);
  });
  return loading;
 }
 function open(from){load().then(function(api){api.open(from)}).catch(function(){location.href='/index.html'});}
 document.addEventListener('click',function(e){
  const trigger=e.target.closest('[data-site-search]');
  if(!trigger)return;
  e.preventDefault();open(trigger);
 });
 document.addEventListener('keydown',function(e){
  if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey||!document.querySelector('[data-site-search]'))return;
  const t=e.target;
  if(t&&(/^(input|textarea|select)$/i.test(t.tagName)||t.isContentEditable))return;
  e.preventDefault();open(null);
 });
 if(document.querySelector('[data-fs-home]'))load();
})();
/* Links that wait for a date (the election ballot and guide): shown from data-show-from,
   hidden again after data-show-until, both YYYY-MM-DD in the reader's local time. */
(function(){
  var d=new Date(),today=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  document.querySelectorAll('[data-show-from]').forEach(function(el){if(today>=el.getAttribute('data-show-from'))el.hidden=false;});
  document.querySelectorAll('[data-show-until]').forEach(function(el){if(today>el.getAttribute('data-show-until'))el.hidden=true;});
})();
