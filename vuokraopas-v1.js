/* Matkalla Suomessa – yhteinen vuokralaisen näkymä.
   Ei poista selaimen aiempia matkoja eikä käyntimerkintöjä. */
(()=>{'use strict';
if(window.msRentalGuideInitialized)return;window.msRentalGuideInitialized=true;
const personalPath=/^(?:paivakirja|omat-matkat|suosikit|profiili)(?:\.html)?$/i;
const isPersonal=a=>{try{return personalPath.test(new URL(a.getAttribute('href')||'',location.href).pathname.split('/').pop())}catch{return false}};
const normal=s=>String(s||'').replace(/\s+/g,' ').replace(/^[^\p{L}]+/u,'').trim().toLocaleLowerCase('fi');
const privateHeading=/^(?:omat matkat|omat matkamuistot|matkamuistot|oma arvio(?: paikasta)?|oma tähtiarvio|omat suosikit|suosikit|minun matkani|käyntimerkinnät)$/i;
const privateAction=/^(?:olen käynyt(?: täällä)?|käyty(?:\s*·.*)?|merkitse (?:käydyksi|käynti).*|lisää omiin matkoihin.*|tallenna omiin matkoihin.*|avaa omat matkat.*|lisää suosik(?:kiin|eihin|iksi).*|(?:suosikki|suosikit|tallennettu suosikkeihin)|näytä matkamuisto.*|oma arvio.*)$/i;
const navSelect='nav,.site-nav,.footnav,.bottom-nav,.ms375-bottom,.lap-kuhmo-bottom,.ms337-bottom,.ms353-bottom,#ms-unified-bottom,#ms-approved-nav';
function stayLink(a){
 const oldSvg=a.querySelector('svg'),oldLabel=a.querySelector('small,span,strong');
 const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
 icon.setAttribute('viewBox','0 0 32 32');icon.setAttribute('aria-hidden','true');icon.setAttribute('fill','none');icon.setAttribute('stroke','currentColor');icon.setAttribute('stroke-width','2.1');icon.setAttribute('stroke-linecap','round');icon.setAttribute('stroke-linejoin','round');
 if(oldSvg?.getAttribute('class'))icon.setAttribute('class',oldSvg.getAttribute('class'));
 icon.setAttribute('width',oldSvg?.getAttribute('width')||'28');icon.setAttribute('height',oldSvg?.getAttribute('height')||'28');
 icon.innerHTML='<path d="M3 23V8h18v7h5l4 5v4h-4M10 24h10M3 23v1h2M6 12h6v6H6ZM15 12h3v6h-3Z"/><circle cx="7.5" cy="24" r="3"/><circle cx="23" cy="24" r="3"/>';
 const label=document.createElement(oldLabel?.tagName?.toLowerCase()||'span');label.textContent='Yöpyminen';if(oldLabel?.className&&typeof oldLabel.className==='string')label.className=oldLabel.className;
 a.href='leirintaalueet.html';a.dataset.rentalStay='1';a.removeAttribute('aria-hidden');a.removeAttribute('tabindex');
 if(/^(?:leirintaalueet|matkaparkit|yopyminen)(?:[.-]|$)/i.test(location.pathname.split('/').pop()))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 a.replaceChildren(icon,label);
}
function removePersonal(){
 document.querySelectorAll('#ms-own-rating,.ms375-status,.lap-kuhmo-status,.ms-trip-feedback,[data-rental-private]').forEach(x=>x.remove());
 for(const e of document.querySelectorAll('main section, main article, main details')){
  const h=e.querySelector(':scope > h2,:scope > h3,:scope > summary,:scope > header > h2,:scope > header > h3');
  if(h&&privateHeading.test(normal(h.textContent)))e.remove();
 }
 for(const a of document.querySelectorAll('a[href]')){
   if(!isPersonal(a))continue;
   const nav=a.closest(navSelect);
   if(nav){
     const links=[...nav.querySelectorAll('a[href]')],hasStay=links.some(b=>b!==a&&/(?:^|\/)(?:leirintaalueet|yopyminen|matkaparkit)\.html(?:[?#]|$)/i.test(b.getAttribute('href')||''));
     const isBottom=nav.matches('.site-nav,.footnav,.bottom-nav,.ms375-bottom,.lap-kuhmo-bottom,.ms337-bottom,.ms353-bottom,#ms-unified-bottom,#ms-approved-nav')||(/(?:ala|bottom|foot)/i.test(nav.className||nav.id||''));
     if(isBottom&&!hasStay){stayLink(a);continue;}
   }
   a.remove();
 }
 for(const el of document.querySelectorAll('button,a,[role="button"]')){
   const text=normal(el.textContent),onclick=el.getAttribute('onclick')||'';
   if(el.matches('[data-visited],.ms375-visit,.lap-kuhmo-visited,.ms-town-visited,.k416-visit-button,#v253-save,#kohde-favorite,#kohde-visited,.ms302-favorite,.ms301-save-button,.ms302-save-detail')||/(?:\baddTrip|\bvisited)\s*\(/.test(onclick)||privateAction.test(text))el.remove();
 }
 const branding='header a[href="index.html"] strong,header .ms353-words strong,.ms375-brand strong,.ms382-brand strong,.ms-town-brand strong';
 for(const el of document.querySelectorAll(branding))if(/Matkaile Suomessa|Matkailu Suomessa/.test(el.textContent))el.textContent=el.textContent.replace(/Matkaile Suomessa|Matkailu Suomessa/g,'Matkalla Suomessa');
 if(/Matkaile Suomessa|Matkailu Suomessa/.test(document.title))document.title=document.title.replace(/Matkaile Suomessa|Matkailu Suomessa/g,'Matkalla Suomessa');
}
let pending=false;const schedule=()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;removePersonal()})};
function init(){removePersonal();const observer=new MutationObserver(schedule);observer.observe(document.documentElement,{childList:true,subtree:true});window.addEventListener('pageshow',schedule);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();