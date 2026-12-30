(() => {
  const maps = window.msMunicipalityMaps2026;
  const townOverrides={"Jomala":"kuntakortti.html?kunta=Jomala","Kumlinge":"kuntakortti.html?kunta=Kumlinge","Lemland":"kuntakortti.html?kunta=Lemland","Lumparland":"kuntakortti.html?kunta=Lumparland","Maarianhamina - Mariehamn":"kuntakortti.html?kunta=Maarianhamina%20-%20Mariehamn","Saltvik":"kuntakortti.html?kunta=Saltvik","Sottunga":"kuntakortti.html?kunta=Sottunga","Sund":"sund.html","Vårdö":"vardo.html","Humppila":"kuntakortti.html?kunta=Humppila","Janakkala":"kuntakortti.html?kunta=Janakkala","Jokioinen":"kuntakortti.html?kunta=Jokioinen","Loppi":"kuntakortti.html?kunta=Loppi","Riihimäki":"riihimaki.html","Tammela":"kuntakortti.html?kunta=Tammela","Ypäjä":"kuntakortti.html?kunta=Yp%C3%A4j%C3%A4","Kannonkoski":"kuntakortti.html?kunta=Kannonkoski","Kyyjärvi":"kuntakortti.html?kunta=Kyyj%C3%A4rvi","Luhanka":"kuntakortti.html?kunta=Luhanka","Multia":"kuntakortti.html?kunta=Multia","Pihtipudas":"kuntakortti.html?kunta=Pihtipudas","Toivakka":"kuntakortti.html?kunta=Toivakka","Uurainen":"kuntakortti.html?kunta=Uurainen","Viitasaari":"kuntakortti.html?kunta=Viitasaari","Juupajoki":"kuntakortti.html?kunta=Juupajoki","Kuhmoinen":"kuntakortti.html?kunta=Kuhmoinen","Parkano":"parkano.html","Pirkkala":"kuntakortti.html?kunta=Pirkkala","Punkalaidun":"kuntakortti.html?kunta=Punkalaidun","Pälkäne":"kuntakortti.html?kunta=P%C3%A4lk%C3%A4ne","Urjala":"kuntakortti.html?kunta=Urjala","Vesilahti":"kuntakortti.html?kunta=Vesilahti","Pedersören kunta":"pedersore.html","Huittinen":"satakunta-kunta.html?kunta=Huittinen","Jämijärvi":"satakunta-kunta.html?kunta=J%C3%A4mij%C3%A4rvi","Kankaanpää":"satakunta-kunta.html?kunta=Kankaanp%C3%A4%C3%A4","Merikarvia":"satakunta-kunta.html?kunta=Merikarvia","Nakkila":"satakunta-kunta.html?kunta=Nakkila","Pomarkku":"satakunta-kunta.html?kunta=Pomarkku","Pori":"satakunta-kunta.html?kunta=Pori","Rauma":"satakunta-kunta.html?kunta=Rauma","Siikainen":"satakunta-kunta.html?kunta=Siikainen","Säkylä":"satakunta-kunta.html?kunta=S%C3%A4kyl%C3%A4","Ulvila":"satakunta-kunta.html?kunta=Ulvila","Kaarina":"kuntakortti.html?kunta=Kaarina","Koski Tl":"kuntakortti.html?kunta=Koski%20Tl","Kustavi":"kuntakortti.html?kunta=Kustavi","Laitila":"kuntakortti.html?kunta=Laitila","Lieto":"kuntakortti.html?kunta=Lieto","Loimaa":"kuntakortti.html?kunta=Loimaa","Marttila":"kuntakortti.html?kunta=Marttila","Masku":"kuntakortti.html?kunta=Masku","Mynämäki":"mynamaki.html","Nousiainen":"kuntakortti.html?kunta=Nousiainen","Oripää":"kuntakortti.html?kunta=Orip%C3%A4%C3%A4","Pyhäranta":"kuntakortti.html?kunta=Pyh%C3%A4ranta","Pöytyä":"kuntakortti.html?kunta=P%C3%B6yty%C3%A4","Raisio":"kuntakortti.html?kunta=Raisio","Rusko":"kuntakortti.html?kunta=Rusko","Taivassalo":"kuntakortti.html?kunta=Taivassalo","Turku":"kuntakortti.html?kunta=Turku","Uusikaupunki":"kuntakortti.html?kunta=Uusikaupunki","Vehmaa":"kuntakortti.html?kunta=Vehmaa"};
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

  function setRegionView(open) {
    overview.hidden = open;
    region.hidden = !open;
    layout.classList.toggle('ph-region-active', open);
  }
  function regionHref(name) {
    return name==='Päijät-Häme'?'paijat-hame-uusi.html':name.toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/å/g,'a').replace(/ /g,'-')+'.html';
  }
  function showMode(mode, name = '') {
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
  }

  function focusMap(element, section) {
    element?.focus({ preventScroll: true });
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

  finland.addEventListener('click', event => {
    const link=event.target.closest('[data-region]');
    if(!link||!maps[link.dataset.region]||modified(event))return;
    event.preventDefault();
    returnLink=link;
    showMode('kartta',link.dataset.region);
    setAddress('kartta',link.dataset.region,true);
    focusMap(heading,region);
  });
  region.querySelector('.ph-back').addEventListener('click',()=>{
    showMode('kartta');
    setAddress('kartta','',false);
    focusMap(returnLink||mapButton,panel);
  });
  region.addEventListener('click',event=>{
    const control=event.target.closest('[data-town]');
    if(!control||modified(event))return;
    // The paths and list entries are native links; labels also open the municipality directly.
    if(control.tagName.toLowerCase()==='a')return;
    const url=townLinks.get(control.dataset.town);
    if(url){event.preventDefault();location.href=url;}
  });
  mapButton.addEventListener('click',()=>{showMode('kartta');setAddress('kartta');});
  listButton.addEventListener('click',()=>{showMode('lista');setAddress('lista');});
  window.addEventListener('popstate',restore);
  restore();
})();
