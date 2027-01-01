/* Common guide shell; page content and search handlers are not replaced. */
(()=>{'use strict';
if(window.msGuideLayoutV2)return;window.msGuideLayoutV2=true;
const src=document.currentScript?.src||location.href,base=new URL('.',src);
const href=p=>new URL(p,base).href;
const file=(location.pathname.split('/').pop()||'index.html').toLowerCase();
const links=[['index.html','Koti','<path d="m3 11 9-8 9 8v10H3zM9 21v-7h6v7"/>'],['maakunnat.html','Paikkakunnat','<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'],['pysahdy-matkalla.html','Pysähdy matkalla','<path d="M12 22V3M12 5H3l3 4-3 4h9M12 9h9l-3 4 3 4h-9"/>'],['leirintaalueet.html','Yöpyminen','<path d="M3 18V5h14v5h4l2 4v4h-3M8 18h8M3 18h1M5 8h4v4H5zm7 0h3v4h-3Z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>']];
function init(){
 if(document.getElementById('ms-guide-header'))return;
 document.documentElement.id='ms-guide-layout';
 if(!document.querySelector('link[href*="matkaopas-yhteinen-v2.css"]')){const css=document.createElement('link');css.rel='stylesheet';css.href=href('matkaopas-yhteinen-v2.css?v=20270101b');document.head.append(css)}
 let meta=document.querySelector('meta[name=theme-color]');if(!meta){meta=document.createElement('meta');meta.name='theme-color';document.head.append(meta)}meta.content='#365662';
 const head=document.createElement('header');head.id='ms-guide-header';
 head.innerHTML='<a class="ms-guide-brand" href="'+href('index.html')+'"><svg viewBox="0 0 72 68" aria-hidden="true"><path fill="#C3DED2" d="M9 44 24 14l15 30ZM27 44 47 4l21 40Z"/><path fill="#83B2A0" d="M0 47 13 27l12 20Z"/><path d="M2 57C22 33 35 57 69 42M2 64C25 40 41 65 69 50" fill="none" stroke="#F4D255" stroke-width="6"/></svg><span>Matkalla Suomessa</span></a><p class="ms-guide-tagline">Karavaanarin matkaopas</p>';
 document.body.prepend(head);
 const active=file==='index.html'?0:/^(leirintaalueet|matkaparkit|yopyminen|sfc-kohde)(?:[.-]|$)/.test(file)?3:/^(pysahdy-matkalla|saariston-rengastie|reittisuunnittelu|kayntikohteet|ruukkikylat)(?:[.-]|$)/.test(file)?2:file==='lahella-minua.html'?-1:1;
 const nav=document.createElement('nav');nav.id='ms-guide-nav';nav.setAttribute('aria-label','Sivuston alavalikko');
 nav.innerHTML=links.map(([p,label,shape],i)=>'<a href="'+href(p)+'"'+(active===i?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+shape+'</svg><span>'+label+'</span></a>').join('');
 document.body.append(nav);
 // Keep real municipality photographs and coat-of-arms; only generic top banners are hidden.
 const main=document.querySelector('main');
 if(main&&/^(pysahdy-matkalla|leirintaalueet|lahella-minua)\.html$/.test(file)&&!main.querySelector('.breadcrumb,.crumb,.ms302-crumb')){
   const crumb=document.createElement('nav');crumb.className='ms302-crumb';crumb.setAttribute('aria-label','Sivupolku');
   const a=document.createElement('a');a.href=href('index.html');a.textContent='Etusivu';crumb.append(a,document.createTextNode(' › '+(main.querySelector('h1')?.textContent.trim()||'')));main.prepend(crumb);
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();