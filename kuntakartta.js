(() => {
  const maps = window.msMunicipalityMaps2026;
  const townOverrides={"Brändö":"brando.html","Eckerö":"eckero.html","Finström":"finstrom.html","Föglö":"foglo.html","Geta":"geta.html","Hammarland":"hammarland.html","Jomala":"jomala.html","Kumlinge":"kumlinge.html","Kökar":"kokar.html","Lemland":"lemland.html","Lumparland":"lumparland.html","Maarianhamina - Mariehamn":"maarianhamina.html","Saltvik":"saltvik.html","Sottunga":"sottunga.html","Sund":"sund.html","Vårdö":"vardo.html","Imatra":"imatra.html","Lappeenranta":"lappeenranta.html","Lemi":"lemi.html","Luumäki":"luumaki.html","Parikkala":"parikkala.html","Rautjärvi":"rautjarvi.html","Ruokolahti":"ruokolahti.html","Savitaipale":"savitaipale.html","Taipalsaari":"taipalsaari.html","Alajärvi":"alajarvi.html","Alavus":"alavus.html","Evijärvi":"evijarvi.html","Ilmajoki":"ilmajoki.html","Isojoki":"isojoki.html","Isokyrö":"isokyro.html","Karijoki":"karijoki.html","Kauhajoki":"kauhajoki.html","Kauhava":"kauhava.html","Kuortane":"kuortane.html","Kurikka":"kurikka.html","Lappajärvi":"lappajarvi.html","Lapua":"lapua.html","Soini":"soini.html","Seinäjoki":"seinajoki.html","Teuva":"teuva.html","Vimpeli":"vimpeli.html","Ähtäri":"ahtari.html","Enonkoski":"enonkoski.html","Hirvensalmi":"hirvensalmi.html","Juva":"juva.html","Kangasniemi":"kangasniemi.html","Mikkeli":"mikkeli.html","Mäntyharju":"mantyharju.html","Pieksämäki":"pieksamaki.html","Puumala":"puumala.html","Rantasalmi":"rantasalmi.html","Savonlinna":"savonlinna.html","Sulkava":"sulkava.html","Hyrynsalmi":"hyrynsalmi.html","Kajaani":"kajaani.html","Kuhmo":"kuhmo.html","Paltamo":"paltamo.html","Puolanka":"puolanka.html","Ristijärvi":"ristijarvi.html","Sotkamo":"sotkamo.html","Suomussalmi":"suomussalmi.html","Forssa":"forssa.html","Hattula":"hattula.html","Hausjärvi":"hausjarvi.html","Humppila":"humppila.html","Hämeenlinna":"hameenlinna.html","Janakkala":"janakkala.html","Jokioinen":"jokioinen.html","Loppi":"loppi.html","Riihimäki":"riihimaki.html","Tammela":"tammela.html","Ypäjä":"ypaja.html","Halsua":"halsua.html","Kannus":"kannus.html","Kaustinen":"kaustinen.html","Kokkola":"kokkola.html","Lestijärvi":"lestijarvi.html","Perho":"perho.html","Toholampi":"toholampi.html","Veteli":"veteli.html","Hankasalmi":"hankasalmi.html","Joutsa":"joutsa.html","Jyväskylä":"jyvaskyla.html","Jämsä":"jamsa.html","Kannonkoski":"kannonkoski.html","Karstula":"karstula.html","Keuruu":"keuruu.html","Kinnula":"kinnula.html","Kivijärvi":"kivijarvi.html","Konnevesi":"konnevesi.html","Kyyjärvi":"kyyjarvi.html","Laukaa":"laukaa.html","Luhanka":"luhanka.html","Multia":"multia.html","Muurame":"muurame.html","Petäjävesi":"petajavesi.html","Pihtipudas":"pihtipudas.html","Saarijärvi":"saarijarvi.html","Toivakka":"toivakka.html","Uurainen":"uurainen.html","Viitasaari":"viitasaari.html","Äänekoski":"aanekoski.html","Hamina":"hamina.html","Kotka":"kotka.html","Kouvola":"kouvola.html","Miehikkälä":"miehikkala.html","Pyhtää":"pyhtaa.html","Virolahti":"virolahti.html","Enontekiö":"enontekio.html","Inari":"inari.html","Kemi":"kemi.html","Kemijärvi":"kemijarvi.html","Keminmaa":"keminmaa.html","Kittilä":"kittila.html","Kolari":"kolari.html","Muonio":"muonio.html","Pelkosenniemi":"pelkosenniemi.html","Pello":"pello.html","Posio":"posio.html","Ranua":"ranua.html","Rovaniemi":"rovaniemi.html","Salla":"salla.html","Savukoski":"savukoski.html","Simo":"simo.html","Sodankylä":"sodankyla.html","Tervola":"tervola.html","Tornio":"tornio.html","Utsjoki":"utsjoki.html","Ylitornio":"ylitornio.html","Akaa":"akaa.html","Hämeenkyrö":"hameenkyro.html","Ikaalinen":"ikaalinen.html","Juupajoki":"juupajoki.html","Kangasala":"kangasala.html","Kihniö":"kihnio.html","Kuhmoinen":"kuhmoinen.html","Lempäälä":"lempaala.html","Mänttä-Vilppula":"mantta-vilppula.html","Nokia":"nokia.html","Orivesi":"orivesi.html","Parkano":"parkano.html","Pirkkala":"pirkkala.html","Punkalaidun":"punkalaidun.html","Pälkäne":"palkane.html","Ruovesi":"ruovesi.html","Sastamala":"sastamala.html","Tampere":"tampere.html","Urjala":"urjala.html","Valkeakoski":"valkeakoski.html","Vesilahti":"vesilahti.html","Virrat":"virrat.html","Ylöjärvi":"ylojarvi.html","Kaskinen":"kaskinen.html","Korsnäs":"korsnas.html","Kristiinankaupunki":"kristiinankaupunki.html","Kruunupyy":"kruunupyy.html","Laihia":"laihia.html","Luoto":"luoto.html","Maalahti":"maalahti.html","Mustasaari":"mustasaari.html","Närpiö":"narpio.html","Pedersören kunta":"pedersore.html","Pietarsaari":"pietarsaari.html","Uusikaarlepyy":"uusikaarlepyy.html","Vaasa":"vaasa.html","Vöyri":"voyri.html","Heinävesi":"heinavesi.html","Ilomantsi":"ilomantsi.html","Joensuu":"joensuu.html","Juuka":"juuka.html","Kitee":"kitee.html","Kontiolahti":"kontiolahti.html","Lieksa":"lieksa.html","Liperi":"liperi.html","Nurmes":"nurmes.html","Outokumpu":"outokumpu.html","Polvijärvi":"polvijarvi.html","Rääkkylä":"raakkyla.html","Tohmajärvi":"tohmajarvi.html","Alavieska":"alavieska.html","Haapajärvi":"haapajarvi.html","Haapavesi":"haapavesi.html","Hailuoto":"hailuoto.html","Ii":"ii.html","Kalajoki":"kalajoki.html","Kempele":"kempele.html","Kuusamo":"kuusamo.html","Kärsämäki":"karsamaki.html","Liminka":"liminka.html","Lumijoki":"lumijoki.html","Merijärvi":"merijarvi.html","Muhos":"muhos.html","Nivala":"nivala.html","Oulainen":"oulainen.html","Oulu":"oulu.html","Pudasjärvi":"pudasjarvi.html","Pyhäjoki":"pyhajoki.html","Pyhäjärvi":"pyhajarvi.html","Pyhäntä":"pyhanta.html","Raahe":"raahe.html","Reisjärvi":"reisjarvi.html","Sievi":"sievi.html","Siikajoki":"siikajoki.html","Siikalatva":"siikalatva.html","Taivalkoski":"taivalkoski.html","Tyrnävä":"tyrnava.html","Utajärvi":"utajarvi.html","Vaala":"vaala.html","Ylivieska":"ylivieska.html","Iisalmi":"iisalmi.html","Joroinen":"joroinen.html","Kaavi":"kaavi.html","Keitele":"keitele.html","Kiuruvesi":"kiuruvesi.html","Kuopio":"kuopio.html","Lapinlahti":"lapinlahti.html","Leppävirta":"leppavirta.html","Pielavesi":"pielavesi.html","Rautalampi":"rautalampi.html","Rautavaara":"rautavaara.html","Siilinjärvi":"siilinjarvi.html","Sonkajärvi":"sonkajarvi.html","Suonenjoki":"suonenjoki.html","Tervo":"tervo.html","Tuusniemi":"tuusniemi.html","Varkaus":"varkaus.html","Vesanto":"vesanto.html","Vieremä":"vierema.html","Asikkala":"asikkala.html","Hartola":"hartola.html","Heinola":"heinola.html","Hollola":"hollola.html","Iitti":"iitti.html","Kärkölä":"karkola.html","Lahti":"lahti.html","Orimattila":"orimattila.html","Padasjoki":"padasjoki.html","Sysmä":"sysma.html","Eura":"eura.html","Eurajoki":"eurajoki.html","Harjavalta":"harjavalta.html","Huittinen":"satakunta-kunta.html?kunta=Huittinen","Jämijärvi":"satakunta-kunta.html?kunta=J%C3%A4mij%C3%A4rvi","Kankaanpää":"satakunta-kunta.html?kunta=Kankaanp%C3%A4%C3%A4","Karvia":"karvia.html","Kokemäki":"kokemaki.html","Merikarvia":"satakunta-kunta.html?kunta=Merikarvia","Nakkila":"satakunta-kunta.html?kunta=Nakkila","Pomarkku":"satakunta-kunta.html?kunta=Pomarkku","Pori":"satakunta-kunta.html?kunta=Pori","Rauma":"satakunta-kunta.html?kunta=Rauma","Siikainen":"satakunta-kunta.html?kunta=Siikainen","Säkylä":"satakunta-kunta.html?kunta=S%C3%A4kyl%C3%A4","Ulvila":"satakunta-kunta.html?kunta=Ulvila","Askola":"askola.html","Espoo":"espoo.html","Hanko":"hanko.html","Helsinki":"helsinki.html","Hyvinkää":"hyvinkaa.html","Inkoo":"inkoo.html","Järvenpää":"jarvenpaa.html","Karkkila":"karkkila.html","Kauniainen":"kauniainen.html","Kerava":"kerava.html","Kirkkonummi":"kirkkonummi.html","Lapinjärvi":"lapinjarvi.html","Lohja":"lohja.html","Loviisa":"loviisa.html","Myrskylä":"myrskyla.html","Mäntsälä":"mantsala.html","Nurmijärvi":"nurmijarvi.html","Pornainen":"pornainen.html","Porvoo":"porvoo.html","Pukkila":"pukkila.html","Raasepori":"raasepori.html","Sipoo":"sipoo.html","Siuntio":"siuntio.html","Tuusula":"tuusula.html","Vantaa":"vantaa.html","Vihti":"vihti.html","Aura":"aura.html","Kaarina":"kaarina.html","Kemiönsaari":"kemionsaari.html","Koski Tl":"koski-tl.html","Kustavi":"kustavi.html","Laitila":"laitila.html","Lieto":"lieto.html","Loimaa":"loimaa.html","Marttila":"marttila.html","Masku":"masku.html","Mynämäki":"mynamaki.html","Naantali":"naantali.html","Nousiainen":"nousiainen.html","Oripää":"oripaa.html","Paimio":"paimio.html","Parainen":"parainen.html","Pyhäranta":"pyharanta.html","Pöytyä":"poytya.html","Raisio":"raisio.html","Rusko":"rusko.html","Salo":"salo.html","Sauvo":"sauvo.html","Somero":"somero.html","Taivassalo":"taivassalo.html","Turku":"turku.html","Uusikaupunki":"uusikaupunki.html","Vehmaa":"vehmaa.html"};
  const toggle = document.querySelector('#map-toggle');
  if (!maps || !toggle) return;
  const panel = toggle.querySelector('.map-content');
  const finland = panel.querySelector('#map-slot');
  const layout = panel.closest('.layout');
  const results = layout.querySelector('.results');
  const mapPanel = layout.querySelector('.map-panel');
  const mapButton = document.querySelector('#region-view-map');
  const listButton = document.querySelector('#region-view-list');
  const overview = document.createElement('div');
  overview.append(...panel.children);

  const region = document.createElement('section');
  region.className = 'ph-map';
  region.hidden = true;
  region.innerHTML = `
    <button type="button" class="ph-back">← Suomen kartta</button>
    <h2 tabindex="-1"></h2>
    <p>Valitse kunta kartalta tai listalta.</p>
    <div class="ph-actions"><details class="ph-list"><summary>Kunnat listana</summary><ul></ul></details><a class="ph-region-link">Maakuntaopas →</a></div>
    <svg role="group"></svg>
    <p class="map-note">Kuntarajat:
      <a href="https://stat.fi/fi/palvelut/tilastodatapalvelut/paikkatietoaineistot/tilastointialueet/kuntapohjaiset-tilastointialueet">Tilastokeskus 2026</a> ·
      <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Yleistetty esitys.
    </p>`;
  panel.append(overview, region);

  const heading = region.querySelector('h2');
  const svg = region.querySelector('svg');
  const list = region.querySelector('.ph-list');
  let returnLink;
  let townLinks;
  let activeRegion = '';
  let previewRegion = '';
  const national = finland.querySelector('.ms451-map');
  const hint = panel.querySelector('.map-zoom-hint');
  const note = document.createElement('div');
  note.className = 'ms-region-preview';
  note.hidden = true;
  note.innerHTML = '<span role="status" aria-live="polite"></span><button type="button">Avaa kuntakartta →</button>';
  hint.after(note);
  const previewButton = note.querySelector('button');
  const ns = 'http://www.w3.org/2000/svg';
  const createSvg = tag => document.createElementNS(ns, tag);
  const overlay = createSvg('g');
  overlay.setAttribute('class','ms-national-towns');
  overlay.setAttribute('aria-hidden','true');
  national.append(overlay);
  const previewStyle = document.createElement('style');
  previewStyle.textContent = `
    .ms-region-preview[hidden]{display:none}
    .ms-region-preview{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin:8px 0 0;padding:7px 9px;scroll-margin-top:12px;border:1px solid #aec9ba;border-radius:12px;background:#fff;color:#174c3e}
    .ms-region-preview span{flex:1;min-width:120px;font-size:14px;font-weight:650}
    .ms-region-preview button{min-height:44px;padding:6px 10px;border:0;border-radius:9px;background:#174c3e;color:white;font:inherit;font-weight:700;cursor:pointer}
    .ms-national-towns path{fill:none;stroke:#315b50;stroke-width:.8px;stroke-linejoin:round;vector-effect:non-scaling-stroke;pointer-events:none}
    .ms-national-towns text{font-family:Arial,sans-serif;font-weight:700;fill:#12382f;stroke:#fff;stroke-linejoin:round;paint-order:stroke fill;cursor:pointer;pointer-events:visiblePainted}
    .ms-national-towns line{stroke:#49685d;stroke-width:.8px;vector-effect:non-scaling-stroke;pointer-events:none}
    #map-slot .ms451-name-link.is-preview{visibility:hidden}
    #map-slot .ms451-map.has-preview .ms451-label{font-size:var(--preview-region-font,10px)!important;stroke-width:var(--preview-region-stroke,1px)!important;opacity:.7}
    #map-slot .ms451-map.has-preview .ms-map-link:not(.is-preview) .region{opacity:.60}
    #map-slot .ms-map-link.is-preview .region{stroke:#174c3e;stroke-width:2.2;vector-effect:non-scaling-stroke}
  `;
  document.head.append(previewStyle);
  const instruction = overview.querySelector('h2 + p');
  if(instruction)instruction.textContent='Valitse maakunta kartalta.';
  hint.textContent='Suurenna karttaa + ja − -painikkeilla tai sormilla.';
  const description=national.querySelector('desc');
  if(description)description.textContent='Ensimmäinen painallus näyttää maakunnan kunnat samalla kartalla. Toinen painallus avaa maakunnan kuntakartan. Tilastokeskuksen vuoden 2026 rajat, yleistetty kartta.';
  let previewLabels = [];
  let labelFrame = 0;
  let previewBounds = null;

  function clearPreview(){
    cancelAnimationFrame(labelFrame);
    const wasPreview=Boolean(previewRegion);
    previewRegion = '';
    national.classList.remove('has-preview');
    previewBounds = null;
    previewLabels = [];
    overlay.replaceChildren();
    note.hidden = true;
    national.querySelectorAll('.is-preview').forEach(el=>el.classList.remove('is-preview'));
    national.querySelectorAll('[data-region]').forEach(el=>el.removeAttribute('aria-current'));
    if(wasPreview)national.dispatchEvent(new Event('ms-map-preview-cleared'));
  }
  function drawPreviewLabels(){
    if(!previewRegion || !previewBounds || overview.hidden || !national.clientWidth)return;
    const labelLayer=overlay.querySelector('.ms-preview-labels');
    if(!labelLayer)return;
    labelLayer.replaceChildren();
    const vb=national.viewBox.baseVal;
    const unit=vb.width/national.getBoundingClientRect().width;
    const font=(national.getBoundingClientRect().width<500?10:11)*unit;
    national.style.setProperty('--preview-region-font',9*unit+'px');
    national.style.setProperty('--preview-region-stroke',1.5*unit+'px');
    const occupied=[];
    const fits=(b)=>b.x>=vb.x&&b.y>=vb.y&&b.x+b.width<=vb.x+vb.width&&b.y+b.height<=vb.y+vb.height&&!occupied.some(a=>b.x<a.x+a.width&&b.x+b.width>a.x&&b.y<a.y+a.height&&b.y+b.height>a.y);
    // Keep labels within the viewport and move crowded names using short leader lines.
    const offsets=[[0,0],[0,-14],[0,14],[-25,0],[25,0],[-25,-14],[25,-14],[-25,14],[25,14],[0,-29],[0,29],[-48,0],[48,0],[-48,-25],[48,-25],[-48,25],[48,25],[0,-44],[0,44],[-65,0],[65,0],[-65,-40],[65,-40],[-65,40],[65,40],[-80,-14],[80,-14],[-80,14],[80,14],[-48,-55],[48,-55],[-48,55],[48,55],[0,-62],[0,62],[-90,0],[90,0]];
    for(const {town,x,y} of previewLabels){
      // Don't drag offscreen labels onto the visible portion of the map.
      if(x<vb.x||x>vb.x+vb.width||y<vb.y||y>vb.y+vb.height)continue;
      const label=createSvg('text');
      label.setAttribute('text-anchor','middle');
      label.setAttribute('dominant-baseline','central');
      label.setAttribute('font-size',font);
      label.setAttribute('stroke-width',2.2*unit);
      label.setAttribute('data-region',previewRegion);
      label.textContent=town;
      labelLayer.append(label);
      let placed=false;
      for(const [dx,dy] of offsets){
        label.setAttribute('x',x+dx*unit);
        label.setAttribute('y',y+dy*unit);
        const b=label.getBBox();
        const padded={x:b.x-2*unit,y:b.y-2*unit,width:b.width+4*unit,height:b.height+4*unit};
        if(!fits(padded))continue;
        occupied.push(padded);
        if(dx||dy){
          const line=createSvg('line');
          line.setAttribute('x1',x);line.setAttribute('y1',y);
          line.setAttribute('x2',x+dx*unit);line.setAttribute('y2',y+dy*unit);
          labelLayer.prepend(line);
        }
        placed=true;break;
      }
      if(!placed)label.remove();
    }
  }
  function scheduleLabels(){
    cancelAnimationFrame(labelFrame);
    labelFrame=requestAnimationFrame(drawPreviewLabels);
  }
  function selectPreview(name){
    clearPreview();
    const links=[...national.querySelectorAll('[data-region]')].filter(el=>el.dataset.region===name);
    const shape=links.find(el=>el.classList.contains('ms-map-link'))?.querySelector('.region');
    if(!shape)return;
    previewRegion=name;
    national.classList.add('has-preview');
    links.forEach(el=>{el.classList.add('is-preview');if(el.classList.contains('ms-map-link'))el.setAttribute('aria-current','true');});
    const [width,height,towns]=maps[name];
    const b=shape.getBBox();
    // Regional geometry uses a 12-unit margin and the same EPSG:3067 projection.
    const sx=b.width/(width-24),sy=b.height/(height-24);
    const tx=b.x-12*sx,ty=b.y-12*sy;
    const boundaries=createSvg('g');
    boundaries.setAttribute('transform',`translate(${tx} ${ty}) scale(${sx} ${sy})`);
    for(const [town,,x,y,d] of towns){
      const path=createSvg('path');
      path.setAttribute('d',d);
      boundaries.append(path);
      previewLabels.push({town,x:tx+x*sx,y:ty+y*sy});
    }
    const labelLayer=createSvg('g');labelLayer.setAttribute('class','ms-preview-labels');
    overlay.append(boundaries,labelLayer);
    previewBounds=b;
    note.querySelector('span').textContent=name+' · '+towns.length+' kuntaa';
    note.hidden=false;
    // Zoom within the existing nationwide map, without navigating to a separate view.
    national.dispatchEvent(new CustomEvent('ms-map-fit-region',{detail:{x:b.x,y:b.y,w:b.width,h:b.height}}));
    scheduleLabels();
    // Keep the selected region, its name and the zoom controls visible together.
    requestAnimationFrame(()=>{if(previewRegion===name)note.scrollIntoView({block:'start',behavior:'instant'});});
  }
  national.addEventListener('ms-map-view-changed',scheduleLabels);
  document.getElementById('map-zoom-reset').addEventListener('click',clearPreview);
  if('ResizeObserver' in window)new ResizeObserver(scheduleLabels).observe(national);
  function openPreview(event){
    if(!previewRegion)return;
    const name=previewRegion;
    returnLink=[...national.querySelectorAll('.ms-map-link')].find(el=>el.dataset.region===name);
    showMode('kartta',name);
    setAddress('kartta',name,true);
    focusMap(heading,region,event?.type==='click'&&event.detail===0&&!matchMedia('(pointer: coarse)').matches);
  }
  previewButton.addEventListener('click',openPreview);

  function setRegionView(open) {
    overview.hidden = open;
    region.hidden = !open;
    layout.classList.toggle('ph-region-active', open);
  }
  function regionHref(name) {
    return name==='Pohjois-Karjala'?'pohjois-karjala-2027.html':name==='Etelä-Karjala'?'etela-karjala-2027.html':name==='Päijät-Häme'?'paijat-hame-uusi.html':name.toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/å/g,'a').replace(/ /g,'-')+'.html';
  }
  function showMode(mode, name = '') {
    clearPreview();
    const isMap=mode==='kartta';
    mapPanel.hidden=!isMap;
    results.hidden=isMap;
    mapButton.setAttribute('aria-pressed',String(isMap));
    listButton.setAttribute('aria-pressed',String(!isMap));
    document.body.classList.toggle('ms-map-mode',isMap);
    layout.classList.add('ms-map-choice');
    toggle.open=true;
    activeRegion=isMap&&maps[name]?name:'';
    setRegionView(Boolean(activeRegion));
    if(activeRegion)render(activeRegion,regionHref(activeRegion));
  }
  function setAddress(mode, name='', push=false){
    const u=new URL(location.href);
    u.searchParams.delete('maakunta');
    if(mode==='kartta')u.searchParams.set('nakyma','kartta');else u.searchParams.delete('nakyma');
    if(name)u.searchParams.set('karttamaakunta',name);else u.searchParams.delete('karttamaakunta');
    history[push?'pushState':'replaceState']({},'',u);
  }
  function restore(){
    const q=new URLSearchParams(location.search);
    const name=q.get('karttamaakunta')||'';
    showMode(q.get('nakyma')==='kartta'||maps[name]?'kartta':'lista',name);
    if(!name)document.getElementById('map-zoom-reset').click();
  }

  function focusMap(element, section, keyboard = false) {
    // Do not programmatically focus the heading after a touch; iOS can scroll/zoom to it.
    if(keyboard)element?.focus({ preventScroll: true });
    if (section === region) {
      const safeTop = parseFloat(getComputedStyle(region).scrollMarginTop) || 0;
      window.scrollTo({ top: window.scrollY + region.getBoundingClientRect().top - safeTop, behavior: 'instant' });
    } else {
      section.scrollIntoView({ block: 'start' });
    }
  }

  function render(name, href) {
    const [width, height, towns] = maps[name];
    heading.textContent = name;
    svg.setAttribute('aria-label', name + ' – kuntakartta');
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    townLinks = new Map(towns.map(([town, page]) => [
      town, townOverrides[town] || page || 'kuntakortti.html?kunta=' + encodeURIComponent(town)
    ]));
    // Draw all boundaries first so neighboring municipalities cannot cover a label.
    svg.innerHTML = towns.map(([town, , , , path]) =>
      `<a href="${townLinks.get(town)}" aria-label="${town}" data-town="${town}">
        <path d="${path}" fill-rule="evenodd"></path>
      </a>`).join('') + '<g class="ph-labels" aria-hidden="true"></g>';

    const labels = svg.querySelector('.ph-labels');
    const boxes = [];
    const displaced = [];
    const svgElement = name => document.createElementNS(svg.namespaceURI, name);
    function reserveLabel({ x, y, width: labelWidth, height: labelHeight }, dx = 0, dy = 0) {
      const box = [x + dx - 3, y + dy - 3, x + dx + labelWidth + 3, y + dy + labelHeight + 3];
      const fits = box[0] >= 0 && box[1] >= 0 && box[2] <= width && box[3] <= height;
      const overlaps = boxes.some(([left, top, right, bottom]) =>
        box[0] < right && box[2] > left && box[1] < bottom && box[3] > top);
      if (!fits || overlaps) return false;
      boxes.push(box);
      return true;
    }

    for (const [town, , x, y] of towns) {
      const label = svgElement('text');
      label.setAttribute('x', x);
      label.setAttribute('y', y);
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('dominant-baseline', 'central');
      label.setAttribute('data-town', town);
      label.textContent = town;
      labels.append(label);
      const bounds = label.getBBox();
      if (!reserveLabel(bounds)) displaced.push({ label, bounds, x, y });
    }

    // Move crowded names a short distance and connect them to the original map position.
    const offsets = [[0, -24], [0, 24], [-30, 0], [30, 0], [-40, -24], [40, -24],
      [-40, 24], [40, 24], [0, -48], [0, 48], [-65, 0], [65, 0]];
    for (const { label, bounds, x, y } of displaced) {
      const offset = offsets.find(([dx, dy]) => reserveLabel(bounds, dx, dy));
      if (!offset) {
        label.remove();
        continue;
      }

      const [dx, dy] = offset;
      label.setAttribute('x', x + dx);
      label.setAttribute('y', y + dy);
      const line = svgElement('line');
      line.setAttribute('x1', x);
      line.setAttribute('y1', y);
      line.setAttribute('x2', x + dx);
      line.setAttribute('y2', y + dy);
      labels.prepend(line);
    }

    list.querySelector('ul').innerHTML = towns.map(([town]) =>
      `<li><a href="${townLinks.get(town)}" data-town="${town}">${town}</a></li>`).join('');
    list.open = false;
    region.querySelector('.ph-region-link').href = href;
  }

  function modified(event) {
    return event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
  }

  function chooseRegion(name,event){
    if(!maps[name])return;
    if(previewRegion===name)openPreview(event);
    else selectPreview(name);
  }
  finland.addEventListener('ms-map-tap',event=>chooseRegion(event.detail.name,event));
  finland.addEventListener('click', event => {
    const link=event.target.closest('[data-region]');
    if(!link||!maps[link.dataset.region]||modified(event))return;
    event.preventDefault();
    chooseRegion(link.dataset.region,event);
  });
  region.querySelector('.ph-back').addEventListener('click',event=>{
    showMode('kartta');
    document.getElementById('map-zoom-reset').click();
    setAddress('kartta','',false);
    focusMap(returnLink||mapButton,panel,event.detail===0&&!matchMedia('(pointer: coarse)').matches);
  });
  region.addEventListener('click',event=>{
    const control=event.target.closest('[data-town]');
    if(!control||modified(event))return;
    // The paths and list entries are native links; labels also open the municipality directly.
    if(control.tagName.toLowerCase()==='a')return;
    const url=townLinks.get(control.dataset.town);
    if(url){event.preventDefault();location.href=url;}
  });
  mapButton.addEventListener('click',()=>{showMode('kartta');document.getElementById('map-zoom-reset').click();setAddress('kartta');});
  listButton.addEventListener('click',()=>{showMode('lista');setAddress('lista');});
  window.addEventListener('popstate',restore);
  restore();
})();
