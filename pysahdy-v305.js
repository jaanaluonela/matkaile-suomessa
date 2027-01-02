/* v304: yhden sivun kohdehaku, ei päällekkäisiä tuloksia tai kategoriasivuja. */
(() => {
 'use strict';
 const town=document.getElementById('ms302-town'),input=document.getElementById('ms302-query');
 const results=document.getElementById('ms302-results'),count=document.getElementById('ms302-count');
 const more=document.getElementById('ms302-more'),reset=document.getElementById('ms302-reset');
 if(!town||!input||!results||!count) return;
 const buttons=[...document.querySelectorAll('[data-ms302-category]')];
 const categorySelect=document.getElementById('ms302-category-select');
 const municipality=document.getElementById('ms302-municipality');
 const favKey='ms_favorites_v301';
 const norm=s=>String(s||'').toLocaleLowerCase('fi').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const allowed=new Set(['all','sight','special','nature','stop','ruukki','food','child','outlet','camping','park','viewpoint','nationalpark','caravan']);
 const params=new URLSearchParams(location.search);
 let category=allowed.has(params.get('tyyppi'))?params.get('tyyppi'):'all';
 const groupButtons=[...document.querySelectorAll('[data-caravan-group]')];
 const groupPanel=document.getElementById('ms-caravan-groups');
 const resultNav=document.getElementById('ms-caravan-result-nav');
 const resultLabel=document.getElementById('ms-caravan-result-label');
 const showResults=document.getElementById('ms-caravan-show-results');
 const editSearch=document.getElementById('ms-caravan-edit-search');
 const groupLabels={auto:'Autohuolto ja tiepalvelut',living:'Karavaanihuolto ja tarvikkeet'};
 let serviceGroup=['auto','living','all'].includes(params.get('palvelu'))?params.get('palvelu'):'';
 const groupsOf=p=>Array.isArray(p.serviceGroups)&&p.serviceGroups.length?p.serviceGroups:['auto','living'];
 let visible=12;
 let origin=null;
 const nearButton=document.getElementById('ms-stop-near');
 const nearby=window.msSijaintihaku;
 if(nearButton&&nearby)nearby.bind(nearButton,coords=>{resetRoadRoutes();origin=coords;visible=12;if(coords&&category==='caravan'){town.value='';if(municipality)municipality.value='';populateMunicipalities();saveUrl();}render();if(coords&&category==='caravan')scrollToResults();});


 // Ajomatka: OSRM laskee nopeimman ajoreitin pituuden tieverkosta.
 // Linnuntie-etäisyyttä käytetään vain reittikyselyiden työjonossa, ei näytetä käyttäjälle.
 let roadSession=0,roadBusy=false,roadFailed=false,roadAbort=null,lastRoadRequest=0;
 const roadCache=new Map();
 const roadKey=p=>p.lat==null||p.lon==null||p.lat===''||p.lon===''||p.localityOnly||p.serviceArea||!Number.isFinite(Number(p.lat))||!Number.isFinite(Number(p.lon))?null:Number(p.lon).toFixed(6)+','+Number(p.lat).toFixed(6);
 const routeStatus=txt=>{if(nearButton?.nextElementSibling)nearButton.nextElementSibling.textContent=txt;};
 const roadValue=p=>roadKey(p)?roadCache.get(roadKey(p)):undefined;
 function resetRoadRoutes(){
   roadSession++;roadAbort?.abort();roadAbort=null;roadBusy=false;roadFailed=false;roadCache.clear();
 }
 function roadSort(a,b){
   const av=roadValue(a),bv=roadValue(b),ak=Number.isFinite(av),bk=Number.isFinite(bv);
   if(ak&&bk)return av-bv;
   if(ak!==bk)return ak?-1:1;
   // Liikkuville palveluille ei ole kiinteää määränpäätä eikä niille lasketa ajomatkaa.
   const ax=roadKey(a)&&av===undefined,bx=roadKey(b)&&bv===undefined;
   if(!!ax!==!!bx)return ax?-1:1;
   if(ax&&bx)return nearby.distance(origin,a)-nearby.distance(origin,b);
   return 0;
 }
 function queueRoadRoutes(matches,limit){
   if(!origin)return;
   if(roadFailed){routeStatus('Ajomatkoja ei saatu reittipalvelusta. Avaa Reittiohje tai kokeile sijaintihakua uudelleen.');return;}
   if(roadBusy){routeStatus('Lasketaan ajomatkoja tieverkkoa pitkin…');return;}
   const candidates=new Map();
   for(const p of matches){const key=roadKey(p);if(key&&!roadCache.has(key)&&!candidates.has(key))candidates.set(key,p);}
   const pending=[...candidates.values()].sort((a,b)=>nearby.distance(origin,a)-nearby.distance(origin,b));
   const known=matches.map(roadValue).filter(Number.isFinite).sort((a,b)=>a-b);
   // Kun näkyville kohteille riittää reittejä, tutki vain kohteet joiden suora
   // etäisyys voisi vielä olla lyhyempi (pieni marginaali GPS/tieverkon sovitukselle).
   const cutoff=known.length>=limit?known[limit-1]+2:Infinity;
   const batch=pending.filter(p=>nearby.distance(origin,p)<=cutoff).slice(0,40);
   if(!batch.length){
     routeStatus(known.length?'Ajomatkat tieverkkoa pitkin. Lähimmät lasketut kohteet ensin.': 'Tarkkaa ajomatkaa ei ole saatavilla. Avaa kohteen reittiohje.');
     return;
   }
   roadBusy=true;routeStatus('Lasketaan ajomatkoja tieverkkoa pitkin…');
   const session=roadSession,source=Number(origin.longitude).toFixed(6)+','+Number(origin.latitude).toFixed(6);
   const keys=batch.map(roadKey);
   const controller=new AbortController();roadAbort=controller;
   (async()=>{
     let timer;
     try {
       const pause=Math.max(0,1150-(Date.now()-lastRoadRequest));
       if(pause)await new Promise(r=>setTimeout(r,pause));
       if(session!==roadSession)return;
       const coords=[source,...keys],destinations=keys.map((_,i)=>i+1).join(';');
       const url='https://router.project-osrm.org/table/v1/driving/'+coords.join(';')+'?sources=0&destinations='+destinations+'&annotations=distance';
       timer=setTimeout(()=>controller.abort(),12000);lastRoadRequest=Date.now();
       const response=await fetch(url,{signal:controller.signal,cache:'no-store',referrerPolicy:'no-referrer'});
       if(!response.ok)throw Error('Reittipalvelu ei vastannut');
       const json=await response.json(),row=json.distances?.[0];
       if(json.code!=='Ok'||!Array.isArray(row)||row.length!==keys.length)throw Error('Reittiä ei saatu');
       if(session!==roadSession)return;
       keys.forEach((key,i)=>roadCache.set(key,Number.isFinite(row[i])&&row[i]>=0?row[i]/1000:null));
     }catch(e){if(session===roadSession)roadFailed=true;}
     finally{
       if(timer)clearTimeout(timer);
       if(session===roadSession){roadBusy=false;roadAbort=null;render();}
     }
   })();
 }
 function distanceText(p){
   if(p.kind==='caravan'&&p.serviceArea)return p.nationwide?'Palvelee koko Suomessa, 24 h':p.emergency24h?'Palvelee alueella, 24 h':'Liikkuva palvelu, kysy saatavuutta';
   if(!roadKey(p))return 'Tarkkaa ajomatkaa ei ole saatavilla';
   const km=roadValue(p);
   if(Number.isFinite(km))return 'Ajomatka '+(p.coordinateApprox?'noin ':'')+new Intl.NumberFormat('fi-FI',{maximumFractionDigits:1,minimumFractionDigits:1}).format(km)+' km';
   if(km===null||roadFailed)return 'Ajomatkaa ei saatu – avaa reittiohje';
   return 'Ajomatkaa lasketaan…';
 }

 const natureName=/kansallispuist|luontopol|retkeil|tuntur|vesiputou|koski|rotko|nakoal|nakotor|jarv|ranta|saari|harju|luola|pitkos|mets|luonto|vaellus|puisto/;
 const natureDesc=/kansallispuist|luontopol|luontokoh|luonnonsuojelualu|retkeilyreit|vaellusreit|nakoalapaik|nakoalatorn|vesiputou|pitkospuu/;
 const foodRx=/kahvil|kahvi|munkki|leipomo|teehetk|vohveli|cafe|paviljonki|ravintol|ruokail|ruokapaik|lounas|bistro|illallinen|ruokaa|keittio|konditoria/;
 const childNames=new Set([
   'Orimattila|Orimattilan kotieläinpuisto','Lahti|Launeen perhepuisto','Heinola|Perhepuisto Bongari',
   'Asikkala|Kalmarinranta – Vääksyn Riviera','Asikkala|Vääksyn lasten liikennepuisto',
   'Asikkala|Vääksyn lasten leikkipuisto jokivarressa','Kuusamo|Rosa & Rudolf Family Park',
   'Kuusamo|Kuusamon Tropiikki','Kuusamo|Angry Birds Activity Park',
   'Sotkamo|Holiday Club Katinkulta – kylpylä'
 ]);
 // Prioritize the dedicated ruukkikyla entries, then shared visit highlights and nearby items.
 const legacyRaw=[...(window.msCaravanServices||[]),...(window.msTownAuditSights||[]),...(window.ms364LastenKohteet||[]),...(window.ms305Erikoiset||[]),...(window.ms302Ruukit||[]),...(window.msFactoryOutlets||[]),{name:'Pyynikin munkkikahvila ja näkötorni',city:'Tampere',address:'Näkötornintie 20, Tampere',description:'Munkki- ja kahvitauko Pyynikin näkötornin juurella sekä järvimaisemia tornista.',type:'stop',url:'tampere-pyynikin-munkkikahvila.html'},...(window.visitHighlights||[]),...(window.nearbyData||[]),...(window.caravanPlaces||[])];
 // Kuntakorttien kategoriat ovat ensisijaisia; säilytetään vanhat tarkemmat
 // kohdesivut, koordinaatit ja lähdelinkit. Sama kohde voi kuulua useaan luokkaan.
 const cityName=p=>window.msTownDirectory?.canonical(p.city)||p.city;
 const normalizedName=s=>norm(s).replace(/[^a-z0-9]/g,'');
 const keyOf=p=>normalizedName(cityName(p))+'|'+normalizedName(p.name);
 const municipal=new Map((window.msMunicipalStopSights||[]).map(p=>[keyOf(p),p]));
 const originalRaw=legacyRaw.map(p=>{
   if(!p||!p.name||!p.city)return p;
   const m=municipal.get(keyOf(p));
   if(!m)return p;
   return {...p,...m,
     url:m.url.includes('#')&&p.url?p.url:m.url,
     website:m.website||p.website,
     address:m.address||p.address,
     mapUrl:m.mapUrl||p.mapUrl,
     categoryTags:[...new Set([...(p.categoryTags||[]),...m.categoryTags])],
     child:!!(p.child||m.child), shop:!!(p.shop||m.shop),
     special:!!(p.special||m.special)};
 });
 const indexed=new Set(legacyRaw.filter(p=>p&&p.city&&p.name).map(keyOf));
 originalRaw.push(...[...municipal.entries()].filter(([k])=>!indexed.has(k)).map(([,p])=>p));
 const parkKey=s=>norm(s).replace(/[^a-z0-9]/g,'');
 const parks=(window.msNationalParks||[]).map(p=>{const old=originalRaw.find(q=>q&&parkKey(q.name)===parkKey(p.name)&&q.lat!=null&&q.lon!=null);return old?{...p,lat:old.lat,lon:old.lon}:p;});
 const parkKeys=new Set(parks.map(p=>parkKey(p.name)));
 const raw=[...parks,...originalRaw.filter(p=>p&&!parkKeys.has(parkKey(p.name))&&!(p.city==='Sotkamo'&&parkKey(p.name)==='tiilikkajarvenkansallispuistosotkamonpuoli'))];
 const known=new Set();
 const items=raw.filter(p=>p && p.name && p.city && ['ruukki','sight','stop','nature','outlet','camping','park','caravan'].includes(p.type)).map(p=>{
   const tags=p.categoryTags||[];
   const nature=tags.length?tags.includes('nature'):p.type==='nature'||(p.type==='sight' && (natureName.test(norm(p.name))||natureDesc.test(norm(p.description))));
   const food=tags.includes('food')||p.food===true||(!tags.length&&p.type==='stop' && foodRx.test(norm(p.name+' '+(p.description||''))));
   return {...p,city:window.msTownDirectory?.canonical(p.city)||p.city,nature,food,child:!!p.child||childNames.has(p.city+'|'+p.name),kind:p.type==='ruukki'?'ruukki':p.type==='nature'?'sight':p.type};
 }).filter(p=>{
   const key=norm(p.city).replace(/\W/g,'')+'|'+(/kellokas/.test(norm(p.name))&&/luontokeskus/.test(norm(p.name))?'kellokas-entinen-luontokeskus':norm(p.name).replace(/\W/g,''));
   if(known.has(key))return false;
   known.add(key);return true;
 }).sort((a,b)=>String(a.city).localeCompare(String(b.city),'fi')||String(a.name).localeCompare(String(b.name),'fi'));
 // Maakunnat ja kunnat: käytetään sivuston virallista kuntaluetteloa.
 const regions=window.msFinlandRegions2026||{};
 const municipalityToRegion=new Map();
 Object.entries(regions).forEach(([region,cities])=>cities.forEach(city=>{
   municipalityToRegion.set(norm(city),region);
 }));
 // Kohteissa voi olla kaupunginosia, matkailualueita tai vaihtoehtoisia paikannimiä.
 const aliases={'vääksy':'Asikkala','vuokatti':'Sotkamo','ruka':'Kuusamo','levi':'Kittilä','ylläs':'Kolari','saariselkä':'Inari','fiskars':'Raasepori','billnäs':'Raasepori','mathildedal':'Salo','teijo':'Salo','tahko':'Kuopio','himos':'Jämsä'};
 const regionOf=p=>{
   const direct=String(p.region||p.maakunta||'').trim();
   if(regions[direct])return direct;
   const city=norm(p.city).trim();
   return municipalityToRegion.get(city)||municipalityToRegion.get(norm(aliases[city]||''))||'';
 };
 Object.keys(regions).sort((a,b)=>a.localeCompare(b,'fi')).forEach(r=>{
   const option=document.createElement('option');option.value=option.textContent=r;town.append(option);
 });
 const requestedRegion=params.get('maakunta');
 if(requestedRegion&&regions[requestedRegion])town.value=requestedRegion;
 else {
   // Vanhat kunta-linkit toimivat edelleen: rajaa oikeaan maakuntaan ja hae kunnan nimellä.
   const oldTown=params.get('kunta');
   const oldRegion=municipalityToRegion.get(norm(oldTown));
   if(oldRegion){town.value=oldRegion;}
 }
 input.value=params.get('haku')||params.get('q')||'';
 const matchesType=p=>{
   if(['camping','park'].includes(p.kind))return false;
   if(category==='all')return true;
   if(category==='caravan')return p.kind==='caravan';
   if(p.kind==='caravan')return false;
   if(category==='nationalpark')return p.nationalPark===true;
   if(category==='viewpoint')return p.viewpoint===true||/näköala|näkötorni|näköalapaikka|näköalatasanne|maisemapaikka|maisematorni|viewpoint/i.test(p.name+' '+(p.description||''));
   if(category==='camping'||category==='park')return p.kind===category;
   if(category==='special')return !!p.special;
   if(category==='child')return !!p.child;
   if(category==='ruukki')return p.kind==='ruukki';
   if(category==='outlet')return p.kind==='outlet'||p.shop===true;
   if(category==='nature')return p.nature;
   if(category==='sight')return p.special||(p.categoryTags?.length?p.categoryTags.includes('sight'):p.kind==='sight'&&!p.nature);
   if(category==='stop')return p.categoryTags?.includes('stop')||p.kind==='stop'&&!p.food;
   if(category==='food')return p.food;
   return true;
 };
 const label=p=>p.kind==='caravan'?'Karavaanarin palvelut':category==='food'?'☕ Kahvila tai ravintola':category==='viewpoint'?'🏔️ Näköalapaikka':category==='child'?'🎈 Lapsille':category==='outlet'?'🛍️ '+(p.shopLabel||'Puoti tai ostoskohde'):category==='nature'&&!p.nationalPark?'🌲 Luonto ja retket':category==='sight'?'🏛️ Nähtävyys':p.nationalPark?'Kansallispuisto':p.kind==='camping'?'🏕️ Leirintäalue':p.kind==='park'?'🅿️ Matkaparkki':p.child?'🎈 Lapsille':p.special?'✨ Erikoinen nähtävyys':p.kind==='ruukki'?'🏭 Ruukkikylä':p.kind==='outlet'?'🛍️ '+(p.shopLabel||'Tehtaanmyymälä'):p.nature?'🌲 Luonto ja retket':p.kind==='sight'?'🏛️ Nähtävyys':p.food?'☕ Kahvila tai ravintola':'🚐 Taukopaikka';
 function favorites(){try {const a=JSON.parse(localStorage.getItem(favKey)||'[]');return Array.isArray(a)?a:[];}catch{return [];}}
 function makeFavorite(p){
    const a=document.createElement('button');a.type='button';a.className='ms302-favorite';
    const link='pysahdy-matkalla.html?tyyppi='+encodeURIComponent(['camping','park'].includes(p.kind)?p.kind:p.child?'child':p.kind==='ruukki'?'ruukki':p.kind==='outlet'?'outlet':p.food?'food':p.nature?'nature':p.kind)+'&haku='+encodeURIComponent(p.name);
    const update=()=>{const isSaved=favorites().some(x=>x.url===link);a.setAttribute('aria-pressed',String(isSaved));a.textContent=isSaved?'⭐ Tallennettu':'☆ Suosikki';};
    a.addEventListener('click',()=>{const f=favorites();const ix=f.findIndex(x=>x.url===link);
      if(ix>=0)f.splice(ix,1);else f.unshift({url:link,title:p.name+' · '+p.city,savedAt:new Date().toISOString()});
      try{localStorage.setItem(favKey,JSON.stringify(f));update();}catch{alert('Suosikkia ei voitu tallentaa selaimeen.');}
    });update();return a;
 }
 function action(parent,txt,href){
   if(!href)return;
   const u=String(href).trim();
   if(!(/^https:\/\//i.test(u)||/^tel:\+?[0-9]+$/i.test(u)||/^[\w./%-]+\.html(?:[?#][^\s]*)?$/i.test(u)))return;
   const a=document.createElement('a');a.textContent=txt;a.href=u;
   if(/^https:\/\//i.test(u)){a.target='_blank';a.rel='noopener noreferrer';}
   parent.append(a);
 }
 function card(p){
   const card=document.createElement('article');card.className='ms302-result';
   const tag=document.createElement('span');tag.className='ms302-tag';tag.textContent=(p.kind==='caravan'?p.city:(p.cities?.join(' · ')||p.city))+' · '+label(p);
   const title=document.createElement(category==='caravan'?'h3':'strong');title.textContent=p.name;
   if(category==='caravan'){card.classList.add('ms-caravan-card');title.className='ms-caravan-card-title';tag.textContent=(p.areaLabel?'Toimialue · '+p.areaLabel:p.city)+(groupsOf(p).length===1?' · '+groupLabels[groupsOf(p)[0]]:'');}
   card.append(tag,title);
   if(origin){
     const distance=document.createElement('p');
     distance.className='ms-result-distance';distance.textContent=distanceText(p);
     card.append(distance);
   }
   if(p.kind==='caravan'&&p.address){const line=document.createElement('p');line.textContent=p.address;card.append(line);}
   if(p.description){const d=document.createElement('p');d.textContent=p.description;card.append(d);}
   if(category==='caravan'){
     const hours=document.createElement('p');hours.className='ms-caravan-hours';
     const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Helsinki'});
     const knownHours=p.closedThrough&&today<=p.closedThrough?'Suljettu '+p.closedThrough.split('-').reverse().join('.')+' asti':p.hoursByDate?.[today]||p.openingHours||p.hours||(p.emergency24h||/^(24 h hinaus|24 h tiepalvelu|24\/7 apua|Kaasupullon vaihto 24\/7)/i.test(p.description||'')?'24 h':null);
     hours.textContent='Aukiolo: '+(knownHours||(p.phone?'Varmista soittamalla':'Tarkista yrityksen sivuilta'));card.append(hours);
     if(!p.phone){const missing=document.createElement('p');missing.textContent='Puhelinnumero ei tiedossa';card.append(missing);}
     if(p.serviceScopeUnclear){const scope=document.createElement('p');scope.textContent='Varmista huollon laajuus yritykseltä.';card.append(scope);}
   }
   const actions=document.createElement('div');actions.className='ms302-actions';
   if(p.kind==='caravan'&&p.phone)action(actions,'Soita '+p.phone,'tel:'+p.phone.replace(/[^+\d]/g,''));
   action(actions,p.nationalPark?'Reitit ja saapuminen':p.kind==='caravan'?'Kohdetiedot':'Tutustu',p.url);
   if(p.website&&p.website!==p.url)action(actions,'Omat sivut',p.website);
   if(!p.nationalPark&&!p.serviceArea)action(actions,category==='caravan'?'Reittiohje':'Kartalle',category==='caravan'?'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(p.address||p.name+' '+p.city):p.mapUrl||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+' '+p.city));
   card.append(actions);return card;
 }
 function saveUrl(){const url=new URL(location.href);
   for(const [k,v] of [['tyyppi',category==='all'?'':category],['maakunta',town.value],['kunta',municipality?.value||''],['haku',input.value.trim()]]){
     if(v)url.searchParams.set(k,v);else url.searchParams.delete(k);
   }
   if(category==='caravan'&&serviceGroup)url.searchParams.set('palvelu',serviceGroup);else url.searchParams.delete('palvelu');
   url.searchParams.delete('q');history.replaceState(null,'',url);
 }
 function render(){
   const caravanOnly=category==='caravan';
   document.body.classList.toggle('ms-caravan-only',caravanOnly);
   const categories=document.querySelector('.stop-categories');
   if(categories)categories.hidden=false;
   if(groupPanel)groupPanel.hidden=!caravanOnly;
   groupButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.caravanGroup===serviceGroup)));
   const route=document.querySelector('.stop-route-link');
   if(route)route.hidden=false;
   const other=document.getElementById('ms302-other-stops');
   if(other)other.hidden=!caravanOnly;
   const note=document.querySelector('.ms302-note');
   if(note)note.textContent=caravanOnly?'Tarkista aukioloajat ja matkailuautosi soveltuvuus huollolta.':'Tarkista aukioloajat ja palvelut kohteesta. Kansallispuistojen retkeily- ja saapumisohjeet: Metsähallituksen Luontoon-palvelu.';
   if(note&&origin&&caravanOnly)note.textContent+=' Ajomatka on henkilöauton reittiarvio; tarkista matkailuauton korkeus- ja painorajoitukset.';
   const crumb=document.querySelector('.ms302-crumb');
   if(crumb&&crumb.lastChild?.nodeType===3)crumb.lastChild.textContent=caravanOnly?' › Karavaanarin palvelut':' › Pysähdy matkalla';
   document.title=(caravanOnly?'Karavaanarin palvelut':'Pysähdy matkalla')+' – Matkalla Suomessa';
   const h=document.querySelector('main h1');if(h){h.textContent=category==='caravan'?'Karavaanarin palvelut':'Pysähdy matkalla';if(h.nextElementSibling?.tagName==='P')h.nextElementSibling.textContent=category==='caravan'?'Löydä apua, huoltopalvelut ja matkailutarvikkeet matkasi varrelta.':'Löydä käyntikohteet ja taukopaikat.';}
   const q=norm(input.value.trim());
   const workshopTerms='caravanhuolto karavaanihuolto caravan huolto karavaani huolto asunto-osan huolto asuntoosan huolto asuntovaunuhuolto vaunuhuolto';
   const matchText=(p,cities)=>{
     const haystack=norm([p.name,...cities,p.region,p.area,p.description,p.address,p.searchTerms,p.caravanWorkshop?workshopTerms:''].join(' '));
     if(haystack.includes(q))return true;
     if(!p.caravanWorkshop)return false;
     const place=q.replace(/\b(caravanhuolto|karavaanihuolto|caravan huolto|karavaani huolto|asunto-osan huolto|asuntovaunuhuolto|vaunuhuolto)\b/,'').trim();
     return place!==q&&haystack.includes(place);
   };
   const matches=items.filter(p=>{const cities=p.cities||[p.city];return matchesType(p)&&(!caravanOnly||!serviceGroup||serviceGroup==='all'||groupsOf(p).includes(serviceGroup))&&(p.nationwide||((!municipality?.value||cities.some(c=>norm(c)===norm(municipality.value)))&&(!town.value||(p.cities?cities.some(c=>municipalityToRegion.get(norm(c))===town.value):regionOf(p)===town.value))))&&(!q||matchText(p,cities));});
   if(origin){
     for(let i=matches.length-1;i>=0;i--){
       if(!Number.isFinite(nearby.distance(origin,matches[i]))&&category!=='caravan')matches.splice(i,1);
     }
     matches.sort(roadSort);
   }
   if(category==='caravan'&&!origin)matches.sort((a,b)=>Number(b.city===municipality?.value)-Number(a.city===municipality?.value)||Number(!!a.nationwide)-Number(!!b.nationwide)||Number(a.areaLabel==='Koko Lappi')-Number(b.areaLabel==='Koko Lappi'));
   if(category==='nationalpark'&&!origin)matches.sort((a,b)=>a.name.localeCompare(b.name,'fi'));
   const waiting=caravanOnly&&!serviceGroup&&!origin&&!q&&!town.value&&!municipality?.value;
   if(resultNav)resultNav.hidden=!caravanOnly||waiting;
   if(showResults)showResults.hidden=!caravanOnly;
   if(resultLabel)resultLabel.textContent=groupLabels[serviceGroup]||'Kaikki karavaanarin palvelut';
   const uniqueCount=matches.length;
   count.textContent=(origin?'Lähellä minua':municipality?.value||town.value||'Koko Suomi')+' · '+uniqueCount+(category==='nationalpark'?' kansallispuistoa':uniqueCount===1?' kohde':' kohdetta');
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ms302Category===category)));
   if(categorySelect)categorySelect.value=category;
   if(nearButton){
     nearButton.textContent=origin?'Poista sijaintirajaus':'Lähellä minua';
   }
   if(waiting){count.textContent='Valitse palveluryhmä tai sijainti';results.replaceChildren();more.hidden=true;return;}
   const limit=category==='nationalpark'?Math.max(41,visible):visible;
   results.replaceChildren(...matches.slice(0,limit).map(card));
   if(!matches.length){const empty=document.createElement('p');empty.className='ms302-empty';
     empty.textContent=category==='caravan'?'Tämän alueen palvelulistaa täydennetään. Kokeile koko Suomen hakua tai Lähellä minua -painiketta.':items.length?(origin?'Ei kohteita näillä rajauksilla, joista olisi sijaintitieto. Poista sijaintirajaus tai kokeile toista hakua.':'Ei osumia. Vaihda paikkakuntaa, hakusanaa tai kohdeluokkaa.'):'Kohdetietoja ei voitu ladata. Kokeile päivittää sivu.';results.append(empty);}
   more.hidden=matches.length<=limit;
   if(!more.hidden)more.textContent='Näytä lisää ('+Math.min(12,matches.length-limit)+' seuraavaa)';
   if(origin)queueRoadRoutes(matches,limit);
 }
 function scrollToResults(){
   const target=category==='caravan'&&resultNav&&!resultNav.hidden?resultNav:count;
   target.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
 }
 function update(){visible=12;saveUrl();render();}
 groupButtons.forEach(b=>b.addEventListener('click',()=>{serviceGroup=b.dataset.caravanGroup;update();scrollToResults();}));
 showResults?.addEventListener('click',()=>{if(!serviceGroup&&!origin&&!town.value&&!input.value.trim())serviceGroup='all';update();scrollToResults();});
 editSearch?.addEventListener('click',()=>groupPanel?.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}));
 function selectCategory(next){
   if(next!==category)serviceGroup=next==='caravan'?'all':'';
   category=next;update();scrollToResults();
 }
 buttons.forEach(b=>b.addEventListener('click',()=>selectCategory(b.dataset.ms302Category)));
 categorySelect?.addEventListener('change',()=>selectCategory(categorySelect.value));
 function populateMunicipalities(){if(!municipality)return;const selected=municipality.value;municipality.replaceChildren(new Option(town.value?'Kaikki kunnat':'Valitse kunta',''));for(const name of (regions[town.value]||[]).slice().sort((a,b)=>a.localeCompare(b,'fi')))municipality.add(new Option(name,name));municipality.disabled=!town.value;if([...municipality.options].some(o=>o.value===selected))municipality.value=selected;}
 populateMunicipalities();const initialMunicipality=window.msTownDirectory?.canonical(params.get('kunta'))||params.get('kunta');if(initialMunicipality&&municipality&&[...municipality.options].some(o=>norm(o.value)===norm(initialMunicipality)))municipality.value=[...municipality.options].find(o=>norm(o.value)===norm(initialMunicipality)).value;
 municipality?.addEventListener('change',()=>{update();if(category==='caravan')scrollToResults();});
 input.addEventListener('input',update);town.addEventListener('change',()=>{if(municipality)municipality.value='';populateMunicipalities();update();});
 more.addEventListener('click',()=>{visible+=12;render();});
 reset.addEventListener('click',()=>{if(origin)nearButton.click();if(category!=='caravan')category='all';serviceGroup='';town.value='';if(municipality)municipality.value='';populateMunicipalities();input.value='';update();input.focus();});
 render();
})();

