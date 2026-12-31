Object.assign(window.siteMunicipalities||(window.siteMunicipalities={}),{Asikkala:'asikkala.html'});Object.assign(window.municipalityRegions||(window.municipalityRegions={}),{Asikkala:'Päijät-Häme'});
Object.assign(window.siteMunicipalities||(window.siteMunicipalities={}),{Sotkamo:'sotkamo.html'});Object.assign(window.municipalityRegions||(window.municipalityRegions={}),{Sotkamo:'Kainuu'});
Object.assign(window.siteMunicipalities||(window.siteMunicipalities={}),{Kuusamo:'kuusamo.html'});Object.assign(window.municipalityRegions||(window.municipalityRegions={}),{Kuusamo:'Pohjois-Pohjanmaa'});
Object.assign(window.siteMunicipalities||(window.siteMunicipalities={}),{Suomussalmi:'suomussalmi.html'});Object.assign(window.municipalityRegions||(window.municipalityRegions={}),{Suomussalmi:'Kainuu'});
Object.assign(window.siteMunicipalities||(window.siteMunicipalities={}),{Kuhmo:'kuhmo.html'});Object.assign(window.municipalityRegions||(window.municipalityRegions={}),{Kuhmo:'Kainuu'});
Object.assign(window.siteMunicipalities||(window.siteMunicipalities={}),{Heinola:'heinola.html'});Object.assign(window.municipalityRegions||(window.municipalityRegions={}),{Heinola:'Päijät-Häme'});
Object.assign(window.siteMunicipalities||(window.siteMunicipalities={}),{Lahti:'lahti.html'});Object.assign(window.municipalityRegions||(window.municipalityRegions={}),{Lahti:'Päijät-Häme'});
Object.assign(window.siteMunicipalities||(window.siteMunicipalities={}),{Porvoo:'porvoo.html'});Object.assign(window.municipalityRegions||(window.municipalityRegions={}),{Porvoo:'Uusimaa'});
Object.assign(window.siteMunicipalities||(window.siteMunicipalities={}),{Loviisa:'loviisa.html'});Object.assign(window.municipalityRegions||(window.municipalityRegions={}),{Loviisa:'Uusimaa'});
(() => { const item = {"id": "vuokatinrinteet-caravan", "name": "Vuokatinrinteiden Caravanalue – Vuokatti", "city": "Sotkamo", "address": "Veikontie 3, 88610 Vuokatti", "type": "camping", "description": "Talvikauden caravanalue Pohjoisrinteiden juurella. Avoinna 1.10.–15.5., kesällä suljettu. Sähkö, WC:t, suihkut, saunat, vedenottopiste ja kemiallisen WC:n tyhjennys; ei harmaavesisäiliön ajokaivoa. Käyntipaikka varattava ennakkoon.", "url": "vuokatinrinteet-caravan.html", "website": "https://vuokatti.fi/paikka/vuokatinrinteet-5/", "season": "Talvikausi 1.10.–15.5.", "checked": "2026-10-08", "map": "https://www.google.com/maps/search/?api=1&query=Veikontie%203%2C%2088610%20Vuokatti", "navigate": "https://www.google.com/maps/dir/?api=1&destination=Veikontie%203%2C%2088610%20Vuokatti"}; const a = window.caravanPlaces || (window.caravanPlaces = []); const i=a.findIndex(p=>p.id===item.id); if(i<0)a.push(item);else a[i]={...a[i],...item}; })();
// Kainuun yöpymiskohteiden täydennys v208: päivitä saman tunnisteen kohteet, säilytä muut.
(() => { const updates = [{"id":"paltamo-golf-matkaparkki","name":"Paltamo Caravan Matkaparkki","city":"Paltamo","address":"Golftie 9, 88300 Paltamo","type":"park","description":"Golfkentän lähellä Oulujärven rannalla. Vuoden 2027 aukiolo ja hinta varmistettava suoraan Paltamo Golfilta.","url":"paltamo-golf-matkaparkki.html","map":"https://www.google.com/maps/search/?api=1&query=Paltamo%20Caravan%20Matkaparkki%20Golftie%209%2C%2088300%20Paltamo","navigate":"https://www.google.com/maps/dir/?api=1&destination=Paltamo%20Caravan%20Matkaparkki%20Golftie%209%2C%2088300%20Paltamo","website":"https://paltamogolf.fi/fi-fi/koemajoitu/caravan-matkaparkki/168/","season":"Vuoden 2027 aukiolo varmistettava","checked":"2026-12-31","openingSource":"https://paltamogolf.fi/fi-fi/koemajoitu/caravan-matkaparkki/168/","openingChecked":"2026-12-31"}, {"id": "paltamo-jattilaisenmaa", "name": "Jättiläisenmaa Camper Park", "city": "Paltamo", "address": "Kivesvaarantie 40, 88300 Paltamo", "type": "park", "description": "Matkaparkki Kivesvaaran huipulla. Maisemia ja retkeilyä sekä alueen kahvila- ja ravintolapalveluja. Tarkista saatavuus, ajoneuvon sopivuus ja paikan huoltopalvelut suoraan palveluntarjoajalta.", "url": "paltamo-jattilaisenmaa.html", "map": "https://www.google.com/maps/search/?api=1&query=J%C3%A4ttil%C3%A4isenmaa%20Camper%20Park%20Kivesvaarantie%2040%2C%2088300%20Paltamo", "navigate": "https://www.google.com/maps/dir/?api=1&destination=J%C3%A4ttil%C3%A4isenmaa%20Camper%20Park%20Kivesvaarantie%2040%2C%2088300%20Paltamo", "website": "https://arcticgiant.fi/", "season": "Varmista kausi", "checked": "2026-10-07"}, {"id":"ristijarvi-pirtti","name":"Ristijärven Pirtti","city":"Ristijärvi","address":"Viitostie 48, 88400 Ristijärvi","type":"camping","description":"Leirintäalue ja mökkimajoitusta Iijärven rannalla. Huoltorakennuksessa WC, suihku ja keittiö; palveluihin kuuluu kemiallisen WC:n ja harmaaveden tyhjennys sekä veden täyttö huoltorakennuksen ollessa avoinna. Vuoden 2027 caravan-kauden päivämäärät varmistettava. Muulloin sovi mahdollisesta majoittumisesta puhelimitse.","url":"ristijarvi-pirtti.html","map":"https://www.google.com/maps/search/?api=1&query=Ristij%C3%A4rven%20Pirtti%20Viitostie%2048%2C%2088400%20Ristij%C3%A4rvi","navigate":"https://www.google.com/maps/dir/?api=1&destination=Ristij%C3%A4rven%20Pirtti%20Viitostie%2048%2C%2088400%20Ristij%C3%A4rvi","website":"https://www.ristijarvenpirtti.fi/","season":"Kausiluonteinen – vuoden 2027 päivämäärät varmistettava","checked":"2026-12-31","openingSource":"https://www.ristijarvenpirtti.fi/yhteystiedot","openingChecked":"2026-12-31"}, {"id": "hossa-lumo", "name": "Hossan Lumo", "city": "Suomussalmi", "address": "Lumontie 3, 89920 Ruhtinansalmi", "type": "camping", "description": "32 sähköliitäntäpaikkaa järven rannalla. WC, suihku, keittiö ja pesutilat huoltorakennuksessa, joka on käytössä 1.6.–30.9. Teltta- ja caravan-paikkoja ei palveluntarjoajan mukaan varata ennakkoon. Mökkimajoitus ja osa muista palveluista toimivat eri kausirytmillä; tarkista tiedot suoraan alueelta.", "url": "hossa-lumo.html", "map": "https://www.google.com/maps/search/?api=1&query=Hossan%20Lumo%20Lumontie%203%2C%2089920%20Ruhtinansalmi", "navigate": "https://www.google.com/maps/dir/?api=1&destination=Hossan%20Lumo%20Lumontie%203%2C%2089920%20Ruhtinansalmi", "website": "https://www.hossanlumo.fi/leirintaalue/", "season": "Kausittainen", "checked": "2026-10-08"}, {"id": "ristijarvi-laahtanen", "name": "Laahtanen Camping", "city": "Ristijärvi", "address": "Sotkamontie 177, 88400 Ristijärvi", "type": "camping", "description": "Sähköpaikkoja matkailuajoneuvoille luonnon keskellä. Yhteiset WC:t, suihkut ja keittiö sekä sauna. Vastaanoton yhteydessä kahvila ja pieni kauppa. Veneitä vuokrattavana. Varmista hinta, aukiolo ja palvelujen saatavuus ennen saapumista.", "url": "ristijarvi-laahtanen.html", "map": "https://www.google.com/maps/search/?api=1&query=Laahtanen%20Camping%20Sotkamontie%20177%2C%2088400%20Ristij%C3%A4rvi", "navigate": "https://www.google.com/maps/dir/?api=1&destination=Laahtanen%20Camping%20Sotkamontie%20177%2C%2088400%20Ristij%C3%A4rvi", "website": "https://laahtanen.com/", "season": "Varmista kausi", "checked": "2026-10-07"}, {"id":"hossa-karhunkainalo","name":"Camping Karhunkainalo Hossa","city":"Suomussalmi","address":"Karhunkainalontie 2, 89920 Ruhtinansalmi","type":"camping","description":"50 sähköpaikkaa ja 18 sähkötöntä ajoneuvopaikkaa sekä telttapaikkoja Öllörijärven rannalla. WC:t, suihkut, ruoanlaitto- ja pyykinpesutilat, saunat sekä kemiallisen WC:n tyhjennys. Tavanomainen kausi maaliskuusta lokakuuhun. Vuoden 2027 tarkat päivämäärät ja hinnat varmistettava. Sisäänkirjautuminen Hossan luontokeskuksessa; myöhäisestä saapumisesta sovittava etukäteen.","url":"hossa-karhunkainalo.html","map":"https://www.google.com/maps/search/?api=1&query=Camping%20Karhunkainalo%20Hossa%20Karhunkainalontie%202%2C%2089920%20Ruhtinansalmi","navigate":"https://www.google.com/maps/dir/?api=1&destination=Camping%20Karhunkainalo%20Hossa%20Karhunkainalontie%202%2C%2089920%20Ruhtinansalmi","website":"https://hossanluontokeskus.fi/camping/","season":"Kausi yleensä maaliskuu–lokakuu; vuoden 2027 päivät varmistettava","checked":"2026-12-31","openingSource":"https://hossanluontokeskus.fi/camping/","openingChecked":"2026-12-31"}, {"id": "sotkamo-kipina", "name": "Kipinä Lomat – matkaparkki", "city": "Sotkamo", "address": "Kipinäntie 10, 88600 Sotkamo", "type": "park", "description": "Matkaparkki ja telttapaikka Iso-Sapsojärven rannalla. Julkaistu hinta 25 €/yö sisältää suihkun, veden ja sähkön kahdelle. Myös huone- ja mökkimajoitusta. Sovi saapumisesta ja varmista saatavuus puhelimitse.", "url": "sotkamo-kipina.html", "website": "https://kipinalomat.com/", "phone": "+358503119461", "season": "Varmista saatavuus", "checked": "2026-10-08", "map": "https://www.google.com/maps/search/?api=1&query=Kipin%C3%A4ntie%2010%2C%2088600%20Sotkamo", "navigate": "https://www.google.com/maps/dir/?api=1&destination=Kipin%C3%A4ntie%2010%2C%2088600%20Sotkamo"}]; const places = window.caravanPlaces || (window.caravanPlaces = []); for (const item of updates) { const i = places.findIndex(p => p.id === item.id); if (i < 0) places.push(item); else places[i] = {...places[i], ...item}; } })();
(() => {
 if(!document.body.dataset.home && !/\/(index.html)?$/.test(location.pathname))return;
 const r=document.getElementById('region'); if(!r)return;
 const section=r.closest('section'); if(!section)return;
 section.innerHTML='<div class="menu"><a href="maakunnat.html">🗺️ Paikkakunnat</a><a href="leirintaalueet.html">🏕️ Leirintäalueet</a><a href="matkaparkit.html">🅿️ Matkaparkit</a></div>';
})();
(() => {
 const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 window.msTownDirectory?.normalizePlaces();
 const towns=window.siteMunicipalities || {}, places=window.caravanPlaces || [];
 const select=document.getElementById('municipality'), box=document.getElementById('municipality-results'), status=document.getElementById('list-status');
 if(!select)return;
 const region=document.getElementById('region'), mapping=window.municipalityRegions || {};
 (window.siteRegions || []).forEach(r=>{if(!Array.from(region.options).some(o=>o.value===r)){const o=document.createElement('option');o.value=r;o.textContent=r;region.append(o);}});
 function fillTowns(){window.msTownDirectory?.normalizePlaces();select.innerHTML='<option value="">'+(region.value?'Koko maakunta':'Valitse ensin maakunta…')+'</option>';select.disabled=!region.value;const available=new Set(Object.keys(towns).filter(c=>(!window.msTownDirectory||window.msTownDirectory.regions[c])&&mapping[c]===region.value));if(document.body.dataset.stayCombined==='true'||document.body.dataset.kind==='park')places.filter(p=>p.type==='park'&&mapping[p.city]===region.value).forEach(p=>available.add(p.city));[...available].sort((a,b)=>a.localeCompare(b,'fi')).forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;select.append(o);});}
 const kind=document.body.dataset.stayCombined==='true' ? 'all' : (document.body.dataset.kind || 'town');
 function render(){
 window.msTownDirectory?.normalizePlaces();
 const city=select.value;box.innerHTML='';
 if(!region.value&&kind==='town'){status.textContent='Valitse maakunta ja kunta nähdäksesi '+(kind==='town'?'kunnan sivun.':'sen kohteet.');return;}
 if(kind==='town'&&!city){const cities=Object.keys(towns).filter(c=>(!window.msTownDirectory||window.msTownDirectory.regions[c])&&mapping[c]===region.value).sort((a,b)=>a.localeCompare(b,'fi'));status.textContent=region.value+' · '+cities.length+' kuntaa oppaassa';box.innerHTML=cities.length?cities.map(c=>`<a class="municipality" href="${esc(towns[c])}"><span>${esc(c)}</span><span aria-hidden="true">›</span></a>`).join(''):'<p class="empty">Tämän maakunnan kuntasivuja ei ole vielä lisätty oppaaseen.</p>';return;}
 if(kind==='town'){status.textContent=city;box.innerHTML=`<a class="municipality" href="${esc(towns[city])}"><span>Avaa ${esc(city)}</span><span aria-hidden="true">›</span></a>`;return;}
 const filtered=places.filter(d=>(!window.msTownDirectory||!!window.msTownDirectory.regions[d.city])&&(city?d.city===city:(!region.value||mapping[d.city]===region.value)) && (kind==='all'||d.type===kind));status.textContent=(city||region.value||'Koko Suomi')+' · '+filtered.length+' kohdetta';
 if(!filtered.length){box.innerHTML='<p class="empty">Tähän kuntaan ei ole vielä lisätty tämän ryhmän kohteita.</p>';return;}
 box.innerHTML=filtered.map(d=>`<article class="stay"><span class="badge">${esc(d.season || (d.type==='park'?'🅿️ Matkaparkki':'🏕️ Leirintäalue'))}</span><h2>${esc(d.name)}</h2><p class="address">${esc(d.city)} · ${esc(d.address)}</p><p class="description">${esc(d.description)}</p><div class="buttons"><a class="btn" href="${esc(d.url)}">Kohteen tiedot →</a>${d.website?`<a class="btn secondary" href="${esc(d.website)}" target="_blank" rel="noopener">Omat sivut ↗</a>`:''}<a class="btn secondary" href="${esc(d.navigate || d.map)}" target="_blank" rel="noopener">Ajo-ohje ↗</a></div></article>`).join('');
 }
 const params=new URLSearchParams(location.search), city=window.msTownDirectory?.canonical(params.get('kunta'))||params.get('kunta');region.value=(city&&mapping[city])||params.get('maakunta')||'';fillTowns();if(city&&towns[city])select.value=city;region.addEventListener('change',()=>{fillTowns();const u=new URL(location.href);u.searchParams.delete('kunta');if(region.value)u.searchParams.set('maakunta',region.value);else u.searchParams.delete('maakunta');history.replaceState(null,'',u);render();});
 select.addEventListener('change',()=>{if(document.body.dataset.home&&select.value){location.href=towns[select.value];return;}const url=new URL(location.href);if(select.value)url.searchParams.set('kunta',select.value);else url.searchParams.delete('kunta');history.replaceState(null,'',url);render();});window.msRefreshStayFilters=()=>{const chosen=select.value;fillTowns();if([...select.options].some(o=>o.value===chosen))select.value=chosen;render();};render();
})();
// Etusivun neljä suurta valintaa v212.
(() => {
 if (!document.body.dataset.home && !/\/(index.html)?$/.test(location.pathname)) return;
 const menu = document.querySelector('main .menu');
 if (!menu) return;
 const cards=[['🗺️','Paikkakunnat','Kunnat ja niiden palvelut','maakunnat.html'],['⛺','Leirintäalueet','Löydä leirintäalue yöksi','leirintaalueet.html'],['🅿️','Matkaparkit','Paikka autolle tai vaunulle','matkaparkit.html'],['📍','Lähellä minua','Löydä kohteita kartalta','lahella-minua.html']];
 menu.classList.add('home-choices-v212');
 menu.innerHTML=cards.map(([icon,name,description,url])=>`<a href="${url}"><span aria-hidden="true" class="choice-icon">${icon}</span><strong>${name}</strong><small>${description}</small><span aria-hidden="true" class="choice-arrow">→</span></a>`).join('');
 const section=menu.closest('section');
 if(section) section.querySelectorAll('label,select,#list-status,#municipality-results').forEach(e=>e.remove());
 const style=document.createElement('style');style.textContent=`
 .home-choices-v212{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}
 .home-choices-v212 a{display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:flex-start!important;min-height:166px!important;padding:18px 14px!important;border-radius:22px!important;background:#e6f1ec!important;color:#195d4d!important;text-decoration:none!important;box-sizing:border-box!important;white-space:normal!important;gap:8px!important;border:1px solid #d4e5dd!important}
 .home-choices-v212 a:nth-child(2){background:#eef2e2!important}.home-choices-v212 a:nth-child(3){background:#e7eff7!important}.home-choices-v212 a:nth-child(4){background:#faeddd!important}
 .home-choices-v212 strong{font:800 clamp(16px,4.4vw,21px)/1.2 system-ui!important;overflow-wrap:anywhere}
 .home-choices-v212 small{font:400 13px/1.4 system-ui!important;color:#526d63!important}
 .home-choices-v212 .choice-icon{font-size:34px!important;line-height:1!important}.home-choices-v212 .choice-arrow{margin-top:auto;align-self:flex-end;font-size:20px}
 .home-choices-v212 a:focus-visible{outline:3px solid #f87913;outline-offset:3px}
 `;document.head.append(style);
})();

// Tiiviit kuntavalinnat v214 – yksi sarake
(() => {if(!document.getElementById('municipality-results'))return;if(!document.body.dataset.kind)document.body.dataset.kind='town';const style=document.createElement('style');style.textContent="body[data-kind=\"town\"] #municipality-results{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:6px!important;margin:0!important;padding:0!important} body[data-kind=\"town\"] #municipality-results .municipality{display:flex!important;align-items:center!important;justify-content:space-between!important;box-sizing:border-box!important;min-width:0!important;min-height:48px!important;margin:0!important;padding:11px 12px!important;border:1px solid #c9dfd2!important;border-radius:12px!important;background:#f0f8f3!important;color:#19634f!important;font-size:15px!important;line-height:1.3!important;font-weight:750!important;text-decoration:none!important;overflow-wrap:anywhere!important} body[data-kind=\"town\"] #municipality-results .municipality:hover{background:#e1f1e7!important} body[data-kind=\"town\"] #municipality-results .municipality:focus-visible{outline:3px solid #19634f;outline-offset:2px} body[data-kind=\"town\"] #municipality-results .empty{grid-column:1/-1} body[data-kind=\"town\"] .search-card{padding:14px!important;border-radius:20px!important} body[data-kind=\"town\"] .search-card label{font-size:14px!important;line-height:1.3!important;margin:10px 0 5px!important} body[data-kind=\"town\"] .search-card label:first-child{margin-top:0!important} body[data-kind=\"town\"] .search-card select{min-height:44px!important;padding:10px 12px!important;font-size:16px!important;border-radius:10px!important;background:#f5f8f6!important} body[data-kind=\"town\"] #list-status{font-size:14px!important;line-height:1.4!important;margin:12px 0 10px!important;color:#60746b!important} body[data-kind=\"town\"] .map-toggle>summary,body[data-kind=\"town\"] .status-card>summary{padding:12px 14px!important;font-size:16px!important} body[data-kind=\"town\"] .status-card{padding:0!important;border-radius:18px!important;margin-top:12px!important}";document.head.append(style);})();
// Etusivun käyntikohteet-painike v222.
(()=>{if(!document.body.dataset.home&&!/\/(index.html)?$/.test(location.pathname))return;const menu=document.querySelector('main .menu');if(!menu||document.getElementById('visit-link-v222'))return;const a=document.createElement('a');a.id='visit-link-v222';a.href='kayntikohteet.html';a.innerHTML='<span aria-hidden="true">⭐</span><span><strong>Näe ja koe</strong><small>Nähtävyydet, kahvilat ja retkikohteet</small></span><span aria-hidden="true">→</span>';a.style.cssText='display:flex;align-items:center;gap:14px;margin-top:12px;padding:18px;border:1px solid #d4e5dd;border-radius:22px;background:#f5eddc;color:#195d4d;text-decoration:none;min-height:88px';a.querySelector('strong').style.cssText='display:block;font:800 21px/1.3 system-ui';a.querySelector('small').style.cssText='display:block;font:400 14px/1.4 system-ui;margin-top:5px';a.lastElementChild.style.marginLeft='auto';menu.after(a);})();

// v231 – etusivun yhtenäinen paikkakunta-, kylä- ja kohdehaku.
// Kunnat haetaan käytössä olevasta kuntarekisteristä; vanhaa hakulistaa ei poisteta.
(() => {
  if (!document.body.dataset.home && !/\/(index\.html)?$/.test(location.pathname)) return;
  const input = document.getElementById('place-search');
  const results = document.getElementById('search-results');
  if (!input || !results) return;

  const normalize = value => String(value ?? '')
    .toLocaleLowerCase('fi').replace(/\s+/g, ' ').trim();
  const withoutAccents = value => value.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  const swedishNames = {
    Loviisa: ['Lovisa'], Porvoo: ['Borgå'], Raasepori: ['Raseborg'],
    Hanko: ['Hangö'], Helsinki: ['Helsingfors'], Espoo: ['Esbo'],
    Kirkkonummi: ['Kyrkslätt'], Sipoo: ['Sibbo'], Inkoo: ['Ingå'],
    Lapinjärvi: ['Lappträsk'], Vihti: ['Vichtis'], Järvenpää: ['Träskända']
  };
  const nearbyTowns = [
    // v251: valmiit lomakeskus- ja kansallispuistosivut suoraan etusivun haussa.
    {name:'Levi',meta:'Kittilä · matkailukeskus',url:'levi.html',rank:0,aliases:['Sirkka','Levitunturi']},
    {name:'Ylläs',meta:'Kolari · matkailukeskus',url:'yllas.html',rank:0,aliases:['Äkäslompolo','Ylläsjärvi']},
    {name:'Repovesi',meta:'Kouvola · kansallispuisto',url:'repovesi.html',rank:0,aliases:['Repoveden kansallispuisto']},
    {name:'Vääksy',meta:'Asikkala · kuntakeskus',url:'asikkala.html#vaaksy',rank:0,aliases:['Vanha Vääksy','Vääksyn kanava']},
    {name:'Kalkkinen',meta:'Asikkala · kylä ja kanava',url:'asikkala.html#kalkkinen',rank:1,aliases:['Kalkkisten kanava','Kalkkisten satama']},
    {name:'Pulkkilanharju',meta:'Asikkala · maisematie ja luontopolku',url:'asikkala.html#retket',rank:1,aliases:['Karisalmen silta','Pulkkilanharjun luontopolku']},
    {name:'Urajärvi',meta:'Asikkala · kartanomuseo',url:'asikkala.html#kulttuuri',rank:1,aliases:['Urajärven kartano']},
    {name:'Vesivehmaa',meta:'Asikkala · ilmailumuseo',url:'asikkala.html#kulttuuri',rank:1,aliases:['Päijät-Hämeen Ilmailumuseo']},
    {name:'Aurinkovuori',meta:'Asikkala · retkeily',url:'asikkala.html#retket',rank:1},
    {name:'Vuokatti',meta:'Sotkamo · lomakeskus ja vaarat',url:'sotkamo.html#vuokatti',rank:1,aliases:['Vuokatinrinteet','Katinkulta','Vuokatinvaara']},
    {name:'Naapurinvaara',meta:'Sotkamo · kylä ja retket',url:'sotkamo.html#retket',rank:1,aliases:['Naapurinvaaran huvikeskus']},
    {name:'Hiukka',meta:'Sotkamo · hiekkaranta',url:'sotkamo.html#retket',rank:1,aliases:['Hiukan hiekat']},
    {name:'Tipasoja',meta:'Sotkamo · luontopolku',url:'sotkamo.html#retket',rank:1},
    {name:'Hiidenportti',meta:'Sotkamo · kansallispuisto',url:'sotkamo.html#retket',rank:1,aliases:['Hiidenportin kansallispuisto']},
    {name:'Ruka',meta:'Kuusamo · tunturi ja matkailukeskus',url:'kuusamo.html#ruka',rank:1,aliases:['Rukatunturi','Rukan kylä']},
    {name:'Juuma',meta:'Kuusamo · Pieni Karhunkierros',url:'kuusamo.html#karhunkierros',rank:1,aliases:['Pieni Karhunkierros','Myllykoski']},
    {name:'Oulanka',meta:'Kuusamo · kansallispuisto',url:'kuusamo.html#retket',rank:1,aliases:['Oulangan kansallispuisto','Kiutaköngäs']},
    {name:'Käylä',meta:'Kuusamo · kylä',url:'kuusamo.html#alueet',rank:1},
    {name:'Karhunkierros',meta:'Kuusamo · vaellusreitti',url:'kuusamo.html#karhunkierros',rank:1,aliases:['Iso Karhunkierros','Pieni Karhunkierros']},
    {name:'Ämmänsaari',meta:'Suomussalmi · keskustaajama',url:'suomussalmi.html#alueet',rank:1,aliases:['Ammansaari','Jalonniemi']},
    {name:'Hossa',meta:'Suomussalmi · kansallispuisto',url:'suomussalmi.html#retket',rank:1,aliases:['Hossan kansallispuisto','Hossan Lumo','Karhunkainalo']},
    {name:'Ruhtinansalmi',meta:'Suomussalmi · kylä',url:'suomussalmi.html#alueet',rank:1},
    {name:'Yli-Vuokki',meta:'Suomussalmi · kylä',url:'suomussalmi.html#alueet',rank:1,aliases:['Vuokki','Murhisalo']},
    {name:'Juntusranta',meta:'Suomussalmi · kylä',url:'suomussalmi.html#alueet',rank:1},
    {name:'Piispajärvi',meta:'Suomussalmi · kylä',url:'suomussalmi.html#alueet',rank:1,aliases:['PiispanPysäkki']},
    {name:'Lentiira',meta:'Kuhmo · kylä',url:'kuhmo.html#alueet',rank:1,aliases:['Lentiiran Lomakylä','Lentiiran kirkko']},
    {name:'Viiksimo',meta:'Kuhmo · kylä',url:'kuhmo.html#alueet',rank:1,aliases:['Boreal Wildlife Centre']},
    {name:'Tönölä',meta:'Kuhmo · alue',url:'kuhmo.html#alueet',rank:1,aliases:['Kalevala Camping']},
    {name:'Vierumäki',meta:'Heinola · taajama',url:'heinola.html#alueet',rank:1,aliases:['Suomen Urheiluopisto','Vierumäen urheiluopisto']},
    {name:'Jyränkö',meta:'Heinola · kaupunginosa',url:'heinola.html#alueet',rank:1},
    {name:'Paistjärvi',meta:'Heinola · kylä',url:'heinola.html#retket',rank:1,aliases:['Pirunkirkko Heinola','Sonnanen']},
    {name:'Nastola', meta:'Lahti · kaupunginosa', url:'lahti.html#alueet', rank:1, aliases:['Nastolan leirintäalue','Kangaslampi Nastola']},
    {name:'Saariston rengastie', meta:'Varsinais-Suomi · matkailureitti', url:'saariston-rengastie.html', rank:2, aliases:['Turun rengastie','Turun saariston rengastie','Saaristotie','Saariston suuri rengastie']},
    {name:'Pieni rengastie', meta:'Turun saaristo · matkailureitti', url:'saariston-rengastie.html#pieni', rank:2, aliases:['Saariston pieni rengastie','Östern','Seili-Hanka']},
    {name:'Vääksy', meta:'Asikkala · taajama', url:'asikkala.html', rank:1, aliases:['Vanha Vääksy']},
    {name:'Vuokatti', meta:'Sotkamo · taajama', url:'vuokatti.html', rank:1},
    {name:'Ruotsinpyhtää', meta:'Loviisa · alue', url:'loviisa.html', rank:1, aliases:['Strömfors', 'Stromfors']},
    {name:'Pernaja', meta:'Loviisa · alue', url:'loviisa.html', rank:1, aliases:['Pernå']},
    {name:'Liljendal', meta:'Loviisa · alue', url:'loviisa.html', rank:1},
    {name:'Tammisaari', meta:'Raasepori · taajama', url:'tammisaari.html', rank:1, aliases:['Ekenäs']}
  ];
  function allEntries() {
    const index = new Map();
    function add(value) {
      if (!value || !value.name || !value.url) return;
      const entry = {name:String(value.name), url:String(value.url),
        meta:String(value.meta || ''), rank:value.rank ?? 4,
        aliases:Array.isArray(value.aliases)?value.aliases:[],
        keywords:String(value.keywords || '')};
      if (!/^(?!\/\/|https?:|javascript:|data:)[^?#]+\.html(?:[?#].*)?$/i.test(entry.url)) return;
      const key=normalize(entry.name)+'|'+entry.url;
      const existing=index.get(key);
      if(!existing || entry.rank<existing.rank) index.set(key,entry);
    }

    const towns=window.siteMunicipalities || {};
    const regions=window.municipalityRegions || {};
    for (const [name,url] of Object.entries(towns)) {
      add({name,url,meta:(regions[name]?regions[name]+' · ':'')+'kunta / kaupunki',rank:0,
        aliases:swedishNames[name] || []});
    }
    nearbyTowns.forEach(add);

    // Säilytetään kaikki aiemman etusivun haun paikat ja alueet.
    // Vanha index.html määrittelee tämän listan globaalina `places`-vakiona.
    let oldEntries=[];
    try { if (typeof places !== 'undefined' && Array.isArray(places)) oldEntries=places; } catch (_) {}
    for (const place of oldEntries) {
      const meta=String(place.meta || '');
      const rank=/^(kunta|kaupunki|maakunta)$/i.test(meta)?0:
        /\b(alue|kylä|taajama)\b/i.test(meta)?2:
        /nähtävyys|luontokohde|retki/i.test(meta)?3:4;
      add({...place,rank});
    }
    for (const place of window.caravanPlaces || []) {
      add({name:place.name,url:place.url,meta:(place.city || '')+' · '+
        (place.type==='park'?'matkaparkki':'leirintäalue'),rank:4,
        keywords:[place.address,place.city].filter(Boolean).join(' ')});
    }
    for (const place of window.visitHighlights || []) {
      add({name:place.name,url:place.url,meta:(place.city||'')+' · käyntikohde',rank:3,
        keywords:[place.address,place.city].filter(Boolean).join(' ')});
    }
    return [...index.values()];
  }
  function weight(entry,query) {
    const names=[entry.name,...entry.aliases].map(normalize);
    let match=Infinity;
    for(const name of names) {
      const parts=name.split(/[\s\-/]+/);
      if(name===query) match=Math.min(match,0);
      else if(name.startsWith(query)) match=Math.min(match,10);
      else if(parts.some(word=>word.startsWith(query))) match=Math.min(match,20);
      else if(name.includes(query)) match=Math.min(match,30);
    }
    // Kuntanimi kohteen metatiedoissa on täydentävä, ei ensisijainen osuma.
    if(normalize(entry.meta).includes(query)) match=Math.min(match,50);
    if(normalize(entry.keywords).includes(query)) match=Math.min(match,60);
    // Tavallisilla näppäimillä kirjoitettu 'vaaksy' löytää myös 'Vääksy',
    // mutta 'vää' ei tuo mukaan kaikkia 'vaa'-alkuisia paikannimiä.
    if(match===Infinity && withoutAccents(query)===query) {
      for(const name of names) {
        const folded=withoutAccents(name);
        if(folded===query) match=Math.min(match,70);
        else if(folded.startsWith(query))match=Math.min(match,80);
        else if(folded.includes(query))match=Math.min(match,90);
      }
    }
    return match+entry.rank;
  }
  function search() {
    const query=normalize(input.value);
    results.replaceChildren();
    if(!query){results.classList.remove('is-open');return;}
    const matches=allEntries()
      .map(place=>({place,score:weight(place,query)}))
      .filter(item=>item.score!==Infinity)
      .sort((a,b)=>a.score-b.score || a.place.name.localeCompare(b.place.name,'fi'))
      .slice(0,8);
    if(!matches.length){
      const link=document.createElement('a');link.href='maakunnat.html';
      const label=document.createElement('span');label.textContent='Selaa kaikkia paikkakuntia';
      const meta=document.createElement('small');meta.textContent='Ei suoraa osumaa';
      link.append(label,meta);results.append(link);
    }else{
      for(const {place} of matches){
        const link=document.createElement('a');link.href=place.url;
        const label=document.createElement('span');label.textContent=place.name;
        const meta=document.createElement('small');meta.textContent=place.meta;
        link.append(label,meta);results.append(link);
      }
    }
    results.classList.add('is-open');
  }
  // Kaapataan tapahtumat ennen vanhan etusivun hakua. Se käyttää vanhentunutta
  // nimilistaa ja piilottaisi muuten uudet kuntatulokset.
  for(const type of ['input','focus','search']){
    input.addEventListener(type, event=>{event.stopImmediatePropagation();search();},true);
  }
  input.addEventListener('keydown',event=>{
    if(event.key!=='Enter' || !input.value.trim())return;
    const first=results.querySelector('a[href]');
    if(first){event.preventDefault();location.href=first.href;}
  },true);
  function loadExtra(src,property){
    if(Array.isArray(window[property]))return;
    const script=document.createElement('script');script.src=src;
    script.onload=()=>{window.applyRovaniemiV245?.();if(input.value.trim())search();};
    script.onerror=()=>{};document.head.append(script);
  }
  // Hakutulokset laajenevat myös karavaanikohteisiin ja paikkakuntien helmiin.
  loadExtra('caravan-data.js','caravanPlaces');
  loadExtra('kayntikohteet-data-v230.js','visitHighlights');
})();


// v233 – Saariston rengastien näkyvä valinta myös etusivulle.
(() => {
  if (!document.body.dataset.home && !/\/(index\.html)?$/.test(location.pathname)) return;
  const visitLink = document.getElementById('visit-link-v222');
  const menu = document.querySelector('main .menu');
  if (!menu || document.getElementById('archipelago-route-v233')) return;
  const card = document.createElement('a');
  card.id = 'archipelago-route-v233';
  card.href = 'saariston-rengastie.html';
  card.innerHTML = '<span aria-hidden="true" style="font-size:26px">⛴️</span><span><strong style="display:block;font:800 21px/1.2 system-ui">Saariston rengastie</strong><small style="display:block;font:400 14px/1.4 system-ui;margin-top:5px">Lautat, hinnat, aikataulut ja saariston kohteet</small></span><span aria-hidden="true" style="margin-left:auto">→</span>';
  card.style.cssText = 'display:flex;align-items:center;gap:14px;margin-top:12px;padding:18px;border:1px solid #d4e5dd;border-radius:22px;background:#e7eff4;color:#195d4d;text-decoration:none;min-height:88px';
  if (visitLink) visitLink.after(card); else menu.after(card);
})();
