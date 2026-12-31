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
