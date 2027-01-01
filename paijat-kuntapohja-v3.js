/* Municipality shell: native details remain accessible without JavaScript. */
(()=>{'use strict';
const menu=document.querySelector('.ph-menu'),links=document.getElementById('ph-menu-links');
function menuOpen(open){if(!menu||!links)return;menu.setAttribute('aria-expanded',String(open));links.hidden=!open}
menu?.addEventListener('click',()=>menuOpen(menu.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links&&!links.hidden){menuOpen(false);menu.focus()}});
function hashTarget(){let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}if(!id)return;const target=document.getElementById(id);if(!target)return;for(let p=target;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:'start'}))}
window.addEventListener('hashchange',hashTarget);hashTarget();
const hero=document.querySelector('.ph-hero'),img=hero?.querySelector('img');if(img){const fail=()=>{hero.hidden=true};img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail()}
})();

/* Load the shared 2027 page frame for older pages as well. */
(()=>{if(document.querySelector('script[src*="matkaopas-yhteinen-v2.js"]'))return;const src=document.currentScript?.src||location.href;const s=document.createElement('script');s.src=new URL('matkaopas-yhteinen-v2.js?v=20270101a',src).href;s.defer=true;document.head.append(s)})();
