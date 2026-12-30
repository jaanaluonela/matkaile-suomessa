/* Matkalla Suomessa: kevyt pysähdyshaku ilman karttanäkymää.
   Photon-paikkahaku ja OSRM ajoreitti; ei Google Maps -rajapintaa. */
(()=>{'use strict';
function init(){
 const $=id=>document.getElementById(id),form=$('routeForm');if(!form)return;
 const from=$('msroute-from'),to=$('msroute-to'),button=$('msroute-find'),message=$('msroute-message'),results=$('ms302-results'),section=$('routeResults'),count=$('ms302-count'),kind=$('routeKind'),radius=$('routeRadius'),more=$('routeMore');
 const norm=s=>String(s||'').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('fi');
 const rad=x=>Number(x)*Math.PI/180;
 const valid=p=>p&&p.lat!==undefined&&p.lon!==undefined&&p.lat!==null&&p.lon!==null&&p.lat!==''&&p.lon!==''&&Number.isFinite(Number(p.lat))&&Number.isFinite(Number(p.lon))&&Math.abs(Number(p.lat))<=90&&Math.abs(Number(p.lon))<=180;
 function distance(a,b){const x=rad(b[0]-a[0]),y=rad(b[1]-a[1]),h=Math.sin(x/2)**2+Math.cos(rad(a[0]))*Math.cos(rad(b[0]))*Math.sin(y/2)**2;return 12742*Math.asin(Math.sqrt(Math.max(0,Math.min(1,h))));}
 function segments(coords){let along=0;return coords.slice(1).map((b,i)=>{const a=coords[i],length=distance(a,b),segment={a,b,length,along};along+=length;return segment;});}
 function projection(p,parts){
  let best={off:Infinity,along:0};const scale=Math.cos(rad(p[0]))*6371;
  for(const s of parts){const ax=rad(s.a[1]-p[1])*scale,ay=rad(s.a[0]-p[0])*6371,bx=rad(s.b[1]-p[1])*scale,by=rad(s.b[0]-p[0])*6371,dx=bx-ax,dy=by-ay,d=dx*dx+dy*dy,t=d?Math.min(1,Math.max(0,-(ax*dx+ay*dy)/d)):0,off=Math.hypot(ax+t*dx,ay+t*dy);if(off<best.off)best={off,along:s.along+t*s.length};}
  return best;
 }
 function pointKind(p){if(p.type==='camping'||p.type==='park')return 'stay';if(p.type==='stop'||p.type==='food'||p.type==='rest'||p.type==='service')return 'stop';return 'visit';}
 function category(p){return p.type==='camping'?'Leirintäalue':p.type==='park'?'Matkaparkki':p.child?'Lasten kohde':p.type==='nature'?'Luontokohde':pointKind(p)==='stop'?'Taukopaikka tai palvelu':'Käyntikohde';}
 function allPoints(){
  const source=[...(window.caravanPlaces||[]),...(window.nearbyData||[]),...(window.visitHighlights||[]),...(window.ms364LastenKohteet||[]),...(window.ms305Erikoiset||[]),...(window.ms302Ruukit||[]),...(window.msFactoryOutlets||[])];
  const known=new Map();
  for(const p of source){if(!p?.name)continue;const key=norm(p.city)+'|'+norm(p.name).replace(/[^a-z0-9]/g,'');const before=known.get(key);if(!before)known.set(key,{...p});else if(valid(p)&&!valid(before))known.set(key,{...before,...p,url:before.url||p.url,website:before.website||p.website});}
  return [...known.values()].filter(valid);
 }
 function safeLink(p){
  for(const path of [p.url,p.website,p.source]){if(typeof path!=='string'||!path.trim())continue;try{const u=new URL(path,location.href);if(!['http:','https:'].includes(u.protocol)||/(?:google\.[^/]+\/maps|maps\.google\.|maps\.app\.goo\.gl)/i.test(u.href))continue;return u.href;}catch{}}
  return p.city&&pointKind(p)==='stay'?'leirintaalueet.html?kunta='+encodeURIComponent(p.city):'';
 }
 async function getJSON(url,timeout){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);try{const response=await fetch(url,{signal:controller.signal});if(!response.ok)throw Error('Reittipalvelu ei vastannut.');return await response.json();}finally{clearTimeout(timer);}}
 const origins=window.nearbyOrigins||[];
 const choices=document.createElement('datalist');choices.id='route-origins';const used=new Set();
 for(const p of origins){for(const name of [p.name,...(p.aliases||[])])if(name&&!used.has(norm(name))){used.add(norm(name));const o=document.createElement('option');o.value=name;choices.append(o);}}
 form.append(choices);from.setAttribute('list',choices.id);to.setAttribute('list',choices.id);form.querySelector('[name="waypoint"]').setAttribute('list',choices.id);
 async function geocode(name){
  const local=origins.find(p=>valid(p)&&[p.name,...(p.aliases||[])].some(n=>norm(n)===norm(name)));if(local)return [Number(local.lon),Number(local.lat)];
  const data=await getJSON('https://photon.komoot.io/api/?q='+encodeURIComponent(name+', Suomi')+'&limit=5',12000);
  const hits=(data.features||[]).filter(f=>(f.properties?.country==='Finland'||f.properties?.countrycode==='FI')&&Array.isArray(f.geometry?.coordinates)&&f.geometry.coordinates.length>=2);
  const item=hits.find(f=>norm(f.properties?.name)===norm(name))||hits[0];if(!item)throw Error('Paikkaa ei löytynyt: '+name+'. Tarkista paikannimi.');return item.geometry.coordinates.slice(0,2);
 }
 let candidates=[],limit=20;
 const km=x=>new Intl.NumberFormat('fi-FI',{maximumFractionDigits:1}).format(x);
 function render(){
  const filtered=candidates.filter(p=>p.off<=Number(radius.value)&&(kind.value==='all'||pointKind(p)===kind.value));
  count.textContent=filtered.length+' kohdetta matkan etenemisjärjestyksessä';
  results.replaceChildren();
  if(!filtered.length){const p=document.createElement('p');p.textContent='Valitulla rajauksella ei löytynyt kohteita. Kokeile toista kohdetyyppiä tai suurempaa etäisyyttä.';results.append(p);}
  for(const p of filtered.slice(0,limit)){
   const card=document.createElement('article');card.className='result-card';
   const title=document.createElement('h3');title.textContent=p.name;
   const subtitle=document.createElement('p');subtitle.textContent=[p.city,category(p)].filter(Boolean).join(' · ');
   const locationInfo=document.createElement('p');locationInfo.textContent='Noin '+km(p.along)+' km lähtöpaikasta reittiä pitkin · '+km(p.off)+' km reittiviivasta';
   card.append(title,subtitle,locationInfo);
   const href=safeLink(p);if(href){const a=document.createElement('a');a.href=href;a.textContent='Tutustu kohteeseen';card.append(a);}
   results.append(card);
  }
  more.hidden=filtered.length<=limit;
 }
 for(const select of [kind,radius])select.addEventListener('change',()=>{limit=20;render();});
 more.addEventListener('click',()=>{limit+=20;render();});
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(button.disabled)return;const start=from.value.trim(),end=to.value.trim(),optional=form.querySelector('details'),via=optional.open?optional.querySelector('input').value.trim():'';
  if(!start||!end){message.textContent='Kirjoita lähtöpaikka ja määränpää.';return;}
  if(norm(start)===norm(end)&&!via){message.textContent='Anna eri lähtöpaikka ja määränpää tai lisää välietappi.';return;}
  button.disabled=true;button.textContent='Haetaan…';message.textContent='Etsitään ajoreittiä ja kohteita.';section.hidden=true;candidates=[];
  try{
   const stops=await Promise.all([start,...(via?[via]:[]),end].map(geocode));
   const data=await getJSON('https://router.project-osrm.org/route/v1/driving/'+stops.map(p=>p.join(',')).join(';')+'?overview=full&geometries=geojson',16000);
   const geometry=data.routes?.[0]?.geometry?.coordinates;if(!Array.isArray(geometry)||geometry.length<2)throw Error('Ajoreittiä ei löytynyt.');
   const route=geometry.map(([lon,lat])=>[lat,lon]),parts=segments(route);
   candidates=allPoints().map(p=>({...p,...projection([Number(p.lat),Number(p.lon)],parts)})).filter(p=>p.off<=20).sort((a,b)=>a.along-b.along||a.off-b.off);
   message.textContent='Reitti löytyi. Ajoreitin pituus noin '+Math.round((data.routes[0].distance||parts.reduce((sum,p)=>sum+p.length,0)*1000)/1000)+' km.';
   limit=20;section.hidden=false;render();
  }catch(err){message.textContent=err.name==='AbortError'?'Haku kesti liian kauan. Yritä uudelleen tai käytä Lähellä minua -hakua.':(err.message||'Reittihaku ei onnistunut.')+' Voit käyttää myös Lähellä minua -hakua.';}
  finally{button.disabled=false;button.textContent='Etsi pysähdykset';}
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();