/* Matkaile Suomessa – leirintäalueiden täydennys 30.12.2026.
   Sama tietoaineisto on käytössä valtakunnallisessa haussa, kuntakorteilla ja nimihakuehdotuksissa.
   Palvelut on merkitty vain, kun ne on mainittu lähteessä. */
(()=>{
'use strict';
const rows=[
  {
    "id": "taydennys27-uukuniemen-lomakeskus",
    "name": "Uukuniemen Lomakeskus",
    "city": "Parikkala",
    "region": "Etelä-Karjala",
    "address": "Uukuniementie 1197, 59730 Uukuniemi",
    "website": "https://uukuniemenlomakeskus.com/",
    "source": "https://uukuniemenlomakeskus.com/",
    "operatorWebsite": "https://uukuniemenlomakeskus.com/",
    "type": "camping",
    "description": "Pyhäjärven rannalla caravan- ja leirintäpaikkoja sekä mökkejä. Hiekkaranta ja vuokrattava rantasauna. Vastaanotto kesäkaudella; varmista paikka ja palvelut etukäteen.",
    "verifiedServices": [
      "sauna",
      "beach"
    ],
    "services": {
      "caravan": true,
      "sauna": true,
      "beach": true
    },
    "openingStatus": "seasonal",
    "verifiedOpeningStatus": "seasonal",
    "season": "Vastaanotto kesäkaudella; varmista matkailuajoneuvopaikan saatavuus.",
    "checked": "2027-01-02",
    "url": "leirintakohde-v274.html?kohde=taydennys27-uukuniemen-lomakeskus",
    "map": "https://www.google.com/maps/search/?api=1&query=Uukuniemen%20Lomakeskus%2C%20Uukuniementie%201197%2C%2059730%20Uukuniemi%2C%20Parikkala%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Uukuniemen%20Lomakeskus%2C%20Uukuniementie%201197%2C%2059730%20Uukuniemi%2C%20Parikkala%2C%20Suomi"
  },
  {
    "id": "taydennys27-sandosunds-camping",
    "name": "Sandösunds Camping",
    "city": "Vårdö",
    "region": "Ahvenanmaa",
    "address": "22550 Värdö",
    "website": "https://sandosund.com/fi/majoitus/camping/",
    "source": "https://sandosund.com/fi/majoitus/camping/",
    "operatorWebsite": "https://sandosund.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "beach",
      "cottages"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "beach": true,
      "cabins": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-sandosunds-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Sand%C3%B6sunds%20Camping%2C%2022550%20V%C3%A4rd%C3%B6%2C%20V%C3%A5rd%C3%B6%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Sand%C3%B6sunds%20Camping%2C%2022550%20V%C3%A4rd%C3%B6%2C%20V%C3%A5rd%C3%B6%2C%20Suomi"
  },
  {
    "id": "taydennys27-saimaaholiday-oravi",
    "name": "SaimaaHoliday Oravi",
    "city": "Savonlinna",
    "region": "Etelä-Savo",
    "address": "Kiramontie 27, 58130 Oravi",
    "website": "https://www.oravivillage.com/oravi/caravan-alue/",
    "source": "https://www.oravivillage.com/oravi/caravan-alue/",
    "operatorWebsite": "https://oravivillage.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "beach",
      "sauna",
      "laundry",
      "shower"
    ],
    "services": {
      "caravan": true,
      "beach": true,
      "sauna": true,
      "laundry": true,
      "shower": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-saimaaholiday-oravi",
    "map": "https://www.google.com/maps/search/?api=1&query=SaimaaHoliday%20Oravi%2C%20Kiramontie%2027%2C%2058130%20Oravi%2C%20Savonlinna%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=SaimaaHoliday%20Oravi%2C%20Kiramontie%2027%2C%2058130%20Oravi%2C%20Savonlinna%2C%20Suomi"
  },
  {
    "id": "taydennys27-sandvik-gasthamn-camping",
    "name": "Sandvik Gästhamn & Camping",
    "city": "Kökar",
    "region": "Ahvenanmaa",
    "address": "Munkvervan, 22730 Kökar",
    "website": "https://sandvik.ax/camping/",
    "source": "https://sandvik.ax/camping/",
    "operatorWebsite": "https://sandvik.ax/fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "cottages"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "cabins": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-sandvik-gasthamn-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Sandvik%20G%C3%A4sthamn%20%26%20Camping%2C%20Munkvervan%2C%2022730%20K%C3%B6kar%2C%20K%C3%B6kar%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Sandvik%20G%C3%A4sthamn%20%26%20Camping%2C%20Munkvervan%2C%2022730%20K%C3%B6kar%2C%20K%C3%B6kar%2C%20Suomi"
  },
  {
    "id": "taydennys27-kuus-hukkala",
    "name": "Kuus-Hukkala",
    "city": "Rantasalmi",
    "region": "Etelä-Savo",
    "address": "Kuushukkalantie 254, 51940 Härkälä",
    "website": "https://www.kuus-hukkala.com/fi/majoitus/caravan-alue/",
    "source": "https://www.kuus-hukkala.com/fi/majoitus/caravan-alue/",
    "operatorWebsite": "https://kuus-hukkala.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "kitchen",
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "kitchen": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-kuus-hukkala",
    "map": "https://www.google.com/maps/search/?api=1&query=Kuus-Hukkala%2C%20Kuushukkalantie%20254%2C%2051940%20H%C3%A4rk%C3%A4l%C3%A4%2C%20Rantasalmi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Kuus-Hukkala%2C%20Kuushukkalantie%20254%2C%2051940%20H%C3%A4rk%C3%A4l%C3%A4%2C%20Rantasalmi%2C%20Suomi"
  },
  {
    "id": "taydennys27-parkano-camping",
    "name": "Parkano Camping",
    "city": "Parkano",
    "region": "Pirkanmaa",
    "address": "Urheilukatu, 39700 Parkano",
    "website": "https://leirintaopas.fi/alueet/pahkalanniemi-camping",
    "source": "https://leirintaopas.fi/alueet/pahkalanniemi-camping",
    "operatorWebsite": "https://parkanocamping.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "cottages",
      "beach",
      "cafe",
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "cabins": true,
      "beach": true,
      "food": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-parkano-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Parkano%20Camping%2C%20Urheilukatu%2C%2039700%20Parkano%2C%20Parkano%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Parkano%20Camping%2C%20Urheilukatu%2C%2039700%20Parkano%2C%20Parkano%2C%20Suomi"
  },
  {
    "id": "taydennys27-lapin-rinki",
    "name": "Lapin Rinki",
    "city": "Simo",
    "region": "Lappi",
    "address": "Lohitie 14, 95200 Simo",
    "website": "https://leirintaopas.fi/alueet/lapin-rinki",
    "source": "https://leirintaopas.fi/alueet/lapin-rinki",
    "operatorWebsite": "https://lapin-rinki-camping.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "shower"
    ],
    "services": {
      "caravan": true,
      "shower": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lapin-rinki",
    "map": "https://www.google.com/maps/search/?api=1&query=Lapin%20Rinki%2C%20Lohitie%2014%2C%2095200%20Simo%2C%20Simo%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lapin%20Rinki%2C%20Lohitie%2014%2C%2095200%20Simo%2C%20Simo%2C%20Suomi"
  },
  {
    "id": "taydennys27-ranua-resort-camping-ranuanjarvi",
    "name": "Ranua Resort – Camping Ranuanjärvi",
    "city": "Ranua",
    "region": "Lappi",
    "address": "Leirintäalueentie 5, 97700 Ranua, Suomi",
    "website": "https://ranuaresort.com/kauppa/leirintamokit/",
    "source": "https://ranuaresort.com/kauppa/leirintamokit/",
    "operatorWebsite": "https://ranuaresort.com/majoitus/ranuanjarvi-camping",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "seasonal",
    "verifiedOpeningStatus": "seasonal",
    "season": "Kesäkausi; varmista tarkat päivät.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-ranua-resort-camping-ranuanjarvi",
    "map": "https://www.google.com/maps/search/?api=1&query=Ranua%20Resort%20%E2%80%93%20Camping%20Ranuanj%C3%A4rvi%2C%20Leirint%C3%A4alueentie%205%2C%2097700%20Ranua%2C%20Suomi%2C%20Ranua%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Ranua%20Resort%20%E2%80%93%20Camping%20Ranuanj%C3%A4rvi%2C%20Leirint%C3%A4alueentie%205%2C%2097700%20Ranua%2C%20Suomi%2C%20Ranua%2C%20Suomi"
  },
  {
    "id": "taydennys27-ruokoniemi-camping",
    "name": "Ruokoniemi Camping",
    "city": "Hankasalmi",
    "region": "Keski-Suomi",
    "address": "Ruokoniementie 1, 41520 Hankasalmi, Suomi",
    "website": "https://leirintaopas.fi/alueet/ruokoniemi-camping",
    "source": "https://leirintaopas.fi/alueet/ruokoniemi-camping",
    "operatorWebsite": "https://leirintaopas.fi/alueet/ruokoniemi-camping",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-ruokoniemi-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Ruokoniemi%20Camping%2C%20Ruokoniementie%201%2C%2041520%20Hankasalmi%2C%20Suomi%2C%20Hankasalmi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Ruokoniemi%20Camping%2C%20Ruokoniementie%201%2C%2041520%20Hankasalmi%2C%20Suomi%2C%20Hankasalmi%2C%20Suomi"
  },
  {
    "id": "taydennys27-kultahiekka-caravan",
    "name": "Kultahiekka Caravan",
    "city": "Lohja",
    "region": "Uusimaa",
    "address": "Somerontie 31, 09630 Koisjärvi",
    "website": "https://kultahiekka.fi/leirintaalue/",
    "source": "https://kultahiekka.fi/leirintaalue/",
    "operatorWebsite": "https://kultahiekka.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "sauna",
      "shower",
      "wc",
      "cafe",
      "cottages"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "sauna": true,
      "shower": true,
      "wc": true,
      "food": true,
      "cabins": true
    },
    "openingStatus": "yearround",
    "verifiedOpeningStatus": "yearround",
    "season": "Ympäri vuoden; palvelut voivat vaihdella.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-kultahiekka-caravan",
    "map": "https://www.google.com/maps/search/?api=1&query=Kultahiekka%20Caravan%2C%20Somerontie%2031%2C%2009630%20Koisj%C3%A4rvi%2C%20Lohja%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Kultahiekka%20Caravan%2C%20Somerontie%2031%2C%2009630%20Koisj%C3%A4rvi%2C%20Lohja%2C%20Suomi"
  },
  {
    "id": "taydennys27-oulujarven-lomakyla-niemen-hiekkaranta",
    "name": "Oulujärven Lomakylä Niemen Hiekkaranta",
    "city": "Vaala",
    "region": "Pohjois-Pohjanmaa",
    "address": "Vuolijoentie 891, 91700 Vaala",
    "website": "https://leirintaopas.fi/alueet/oulujarven-lomakyla-camping",
    "source": "https://leirintaopas.fi/alueet/oulujarven-lomakyla-camping",
    "operatorWebsite": "https://oulujarvenlomakyla.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "shower",
      "playground"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "shower": true,
      "playground": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-oulujarven-lomakyla-niemen-hiekkaranta",
    "map": "https://www.google.com/maps/search/?api=1&query=Ouluj%C3%A4rven%20Lomakyl%C3%A4%20Niemen%20Hiekkaranta%2C%20Vuolijoentie%20891%2C%2091700%20Vaala%2C%20Vaala%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Ouluj%C3%A4rven%20Lomakyl%C3%A4%20Niemen%20Hiekkaranta%2C%20Vuolijoentie%20891%2C%2091700%20Vaala%2C%20Vaala%2C%20Suomi"
  },
  {
    "id": "taydennys27-polar-lights-tours-wilderness-caravan-levi",
    "name": "Polar Lights Tours – Wilderness Caravan Levi",
    "city": "Kittilä",
    "region": "Lappi",
    "address": "Muoniontie 955, 99130 Sirkka",
    "website": "https://www.levi.fi/en/info/services/caravan-and-camping/",
    "source": "https://www.levi.fi/en/info/services/caravan-and-camping/",
    "operatorWebsite": "https://polarlightstours.fi/fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "kitchen",
      "wc",
      "water",
      "greywater"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "kitchen": true,
      "wc": true,
      "water": true,
      "greywater": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-polar-lights-tours-wilderness-caravan-levi",
    "map": "https://www.google.com/maps/search/?api=1&query=Polar%20Lights%20Tours%20%E2%80%93%20Wilderness%20Caravan%20Levi%2C%20Muoniontie%20955%2C%2099130%20Sirkka%2C%20Kittil%C3%A4%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Polar%20Lights%20Tours%20%E2%80%93%20Wilderness%20Caravan%20Levi%2C%20Muoniontie%20955%2C%2099130%20Sirkka%2C%20Kittil%C3%A4%2C%20Suomi"
  },
  {
    "id": "taydennys27-hovimaki-camping",
    "name": "Hovimäki Camping",
    "city": "Somero",
    "region": "Varsinais-Suomi",
    "address": "Hovimäentie 28, 31460 Hirsjärvi",
    "website": "https://camping.fi/leirintaalueet-ja-lomakylat/hovimaki-camping/",
    "source": "https://camping.fi/leirintaalueet-ja-lomakylat/hovimaki-camping/",
    "operatorWebsite": "https://hovimakicamping.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "cafe",
      "chemical",
      "playground",
      "sauna",
      "beach"
    ],
    "services": {
      "caravan": true,
      "food": true,
      "chemical": true,
      "playground": true,
      "sauna": true,
      "beach": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-hovimaki-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Hovim%C3%A4ki%20Camping%2C%20Hovim%C3%A4entie%2028%2C%2031460%20Hirsj%C3%A4rvi%2C%20Somero%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Hovim%C3%A4ki%20Camping%2C%20Hovim%C3%A4entie%2028%2C%2031460%20Hirsj%C3%A4rvi%2C%20Somero%2C%20Suomi"
  },
  {
    "id": "taydennys27-puttes-camping",
    "name": "Puttes Camping",
    "city": "Sund",
    "region": "Ahvenanmaa",
    "address": "Bomarsund, 22530 Sund",
    "website": "https://leirintaopas.fi/alueet/puttes-camping",
    "source": "https://leirintaopas.fi/alueet/puttes-camping",
    "operatorWebsite": "https://leirintaopas.fi/alueet/puttes-camping",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-puttes-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Puttes%20Camping%2C%20Bomarsund%2C%2022530%20Sund%2C%20Sund%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Puttes%20Camping%2C%20Bomarsund%2C%2022530%20Sund%2C%20Sund%2C%20Suomi"
  },
  {
    "id": "taydennys27-kyron-loma",
    "name": "Kyrön Loma",
    "city": "Enontekiö",
    "region": "Lappi",
    "address": "Porosaivontie 25, 99340 Raattama",
    "website": "https://mapcarta.com/fi/W1296328722",
    "source": "https://mapcarta.com/fi/W1296328722",
    "operatorWebsite": "https://facebook.com/KyronLoma/?locale=fi_FI",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [],
    "services": {
      "caravan": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-kyron-loma",
    "map": "https://www.google.com/maps/search/?api=1&query=Kyr%C3%B6n%20Loma%2C%20Porosaivontie%2025%2C%2099340%20Raattama%2C%20Enonteki%C3%B6%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Kyr%C3%B6n%20Loma%2C%20Porosaivontie%2025%2C%2099340%20Raattama%2C%20Enonteki%C3%B6%2C%20Suomi"
  },
  {
    "id": "taydennys27-pistocamp-pistohiekka",
    "name": "Pistocamp Pistohiekka",
    "city": "Puumala",
    "region": "Etelä-Savo",
    "address": "Pistohiekanraitti 79, Puumala",
    "website": "https://www.pistocamp.fi/",
    "source": "https://www.pistocamp.fi/",
    "operatorWebsite": "https://pistocamp.fi/yhteystiedot",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "cafe",
      "sauna",
      "shower",
      "kitchen",
      "laundry",
      "wc",
      "water",
      "beach",
      "playground"
    ],
    "services": {
      "caravan": true,
      "food": true,
      "sauna": true,
      "shower": true,
      "kitchen": true,
      "laundry": true,
      "wc": true,
      "water": true,
      "beach": true,
      "playground": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-pistocamp-pistohiekka",
    "map": "https://www.google.com/maps/search/?api=1&query=Pistocamp%20Pistohiekka%2C%20Pistohiekanraitti%2079%2C%20Puumala%2C%20Puumala%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Pistocamp%20Pistohiekka%2C%20Pistohiekanraitti%2079%2C%20Puumala%2C%20Puumala%2C%20Suomi"
  },
  {
    "id": "taydennys27-ruskorannan-leirinta",
    "name": "Ruskorannan Leirintä",
    "city": "Kauhava",
    "region": "Etelä-Pohjanmaa",
    "address": "Haaruskankaantie 198 A, 62300 Härmä",
    "website": "https://ruskoranta.johku.com/fi_FI/ruskorannan-leirinta",
    "source": "https://ruskoranta.johku.com/fi_FI/ruskorannan-leirinta",
    "operatorWebsite": "https://ruskoranta.johku.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "cottages",
      "sauna",
      "kitchen",
      "playground"
    ],
    "services": {
      "caravan": true,
      "cabins": true,
      "sauna": true,
      "kitchen": true,
      "playground": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-ruskorannan-leirinta",
    "map": "https://www.google.com/maps/search/?api=1&query=Ruskorannan%20Leirint%C3%A4%2C%20Haaruskankaantie%20198%20A%2C%2062300%20H%C3%A4rm%C3%A4%2C%20Kauhava%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Ruskorannan%20Leirint%C3%A4%2C%20Haaruskankaantie%20198%20A%2C%2062300%20H%C3%A4rm%C3%A4%2C%20Kauhava%2C%20Suomi"
  },
  {
    "id": "taydennys27-olkkola-resort-camping",
    "name": "Olkkola Resort & Camping",
    "city": "Savitaipale",
    "region": "Etelä-Karjala",
    "address": "Olkkolan Hovi, Olkkolantie 2, 54800 Savitaipale, Suomi",
    "website": "https://leirintaopas.fi/alueet/olkkola-caravan-olkkolan-hovi",
    "source": "https://leirintaopas.fi/alueet/olkkola-caravan-olkkolan-hovi",
    "operatorWebsite": "https://olkkolanhovi.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "shower",
      "sauna",
      "cottages",
      "beach"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "shower": true,
      "sauna": true,
      "cabins": true,
      "beach": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-olkkola-resort-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Olkkola%20Resort%20%26%20Camping%2C%20Olkkolan%20Hovi%2C%20Olkkolantie%202%2C%2054800%20Savitaipale%2C%20Suomi%2C%20Savitaipale%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Olkkola%20Resort%20%26%20Camping%2C%20Olkkolan%20Hovi%2C%20Olkkolantie%202%2C%2054800%20Savitaipale%2C%20Suomi%2C%20Savitaipale%2C%20Suomi"
  },
  {
    "id": "taydennys27-ilolan-maatilamatkailu-pihaleirinta",
    "name": "Ilolan Maatilamatkailu, pihaleirintä",
    "city": "Valkeakoski",
    "region": "Pirkanmaa",
    "address": "Vedentaantie 30, 37850 Metsäkansa",
    "website": "https://www.ilolanmaatila.fi/majoitus",
    "source": "https://www.ilolanmaatila.fi/majoitus",
    "operatorWebsite": "https://ilolanmaatila.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [],
    "services": {
      "caravan": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-ilolan-maatilamatkailu-pihaleirinta",
    "map": "https://www.google.com/maps/search/?api=1&query=Ilolan%20Maatilamatkailu%2C%20pihaleirint%C3%A4%2C%20Vedentaantie%2030%2C%2037850%20Mets%C3%A4kansa%2C%20Valkeakoski%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Ilolan%20Maatilamatkailu%2C%20pihaleirint%C3%A4%2C%20Vedentaantie%2030%2C%2037850%20Mets%C3%A4kansa%2C%20Valkeakoski%2C%20Suomi"
  },
  {
    "id": "taydennys27-lossisaari-caravan",
    "name": "Lossisaari Caravan",
    "city": "Keitele",
    "region": "Pohjois-Savo",
    "address": "Sininentie 205, 72600 Keitele",
    "website": "https://www.lossisaari.com/caravan",
    "source": "https://www.lossisaari.com/caravan",
    "operatorWebsite": "https://lossisaari.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "chemical",
      "sauna",
      "kitchen",
      "wc",
      "shower",
      "laundry"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "chemical": true,
      "sauna": true,
      "kitchen": true,
      "wc": true,
      "shower": true,
      "laundry": true
    },
    "openingStatus": "yearround",
    "verifiedOpeningStatus": "yearround",
    "season": "Ympäri vuoden; palvelut voivat vaihdella.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lossisaari-caravan",
    "map": "https://www.google.com/maps/search/?api=1&query=Lossisaari%20Caravan%2C%20Sininentie%20205%2C%2072600%20Keitele%2C%20Keitele%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lossisaari%20Caravan%2C%20Sininentie%20205%2C%2072600%20Keitele%2C%20Keitele%2C%20Suomi"
  },
  {
    "id": "taydennys27-iin-sillat",
    "name": "Iin Sillat",
    "city": "Ii",
    "region": "Pohjois-Pohjanmaa",
    "address": "Haminantie 32, 91100 Ii",
    "website": "https://www.iinsillat.fi/leirintaalue/",
    "source": "https://www.iinsillat.fi/leirintaalue/",
    "operatorWebsite": "https://iinsillat.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "shower",
      "sauna",
      "laundry",
      "electric"
    ],
    "services": {
      "caravan": true,
      "shower": true,
      "sauna": true,
      "laundry": true,
      "electric": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-iin-sillat",
    "map": "https://www.google.com/maps/search/?api=1&query=Iin%20Sillat%2C%20Haminantie%2032%2C%2091100%20Ii%2C%20Ii%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Iin%20Sillat%2C%20Haminantie%2032%2C%2091100%20Ii%2C%20Ii%2C%20Suomi"
  },
  {
    "id": "taydennys27-lakeistenranta-camping",
    "name": "Lakeistenranta Camping",
    "city": "Mikkeli",
    "region": "Etelä-Savo",
    "address": "Pitkälahdentie 215, 52100 Anttola",
    "website": "https://www.lakeistenranta.fi/fi/",
    "source": "https://www.lakeistenranta.fi/fi/",
    "operatorWebsite": "https://lakeistenranta.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "kitchen",
      "laundry",
      "wc",
      "shower"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "kitchen": true,
      "laundry": true,
      "wc": true,
      "shower": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lakeistenranta-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Lakeistenranta%20Camping%2C%20Pitk%C3%A4lahdentie%20215%2C%2052100%20Anttola%2C%20Mikkeli%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lakeistenranta%20Camping%2C%20Pitk%C3%A4lahdentie%20215%2C%2052100%20Anttola%2C%20Mikkeli%2C%20Suomi"
  },
  {
    "id": "taydennys27-camping-lapinkyla",
    "name": "Camping Lapinkylä",
    "city": "Utsjoki",
    "region": "Lappi",
    "address": "Utsjoentie 14, 99980 Utsjoki",
    "website": "https://www.arctictravel.info/lapinkyla_index.php",
    "source": "https://www.arctictravel.info/lapinkyla_index.php",
    "operatorWebsite": "https://arctictravel.info",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "cottages",
      "laundry",
      "kitchen",
      "sauna",
      "cafe"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "cabins": true,
      "laundry": true,
      "kitchen": true,
      "sauna": true,
      "food": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-camping-lapinkyla",
    "map": "https://www.google.com/maps/search/?api=1&query=Camping%20Lapinkyl%C3%A4%2C%20Utsjoentie%2014%2C%2099980%20Utsjoki%2C%20Utsjoki%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Camping%20Lapinkyl%C3%A4%2C%20Utsjoentie%2014%2C%2099980%20Utsjoki%2C%20Utsjoki%2C%20Suomi"
  },
  {
    "id": "taydennys27-marjoniemi-camping",
    "name": "Marjoniemi Camping",
    "city": "Pyhäjärvi",
    "region": "Pohjois-Pohjanmaa",
    "address": "Lomakyläntie 178, 86850 Hiidenniemi",
    "website": "https://marjoniemi.com/leirintaalue",
    "source": "https://marjoniemi.com/leirintaalue",
    "operatorWebsite": "https://marjoniemi.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "kitchen",
      "wc",
      "shower",
      "water",
      "chemical",
      "beach",
      "playground",
      "sauna",
      "laundry",
      "cafe"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "kitchen": true,
      "wc": true,
      "shower": true,
      "water": true,
      "chemical": true,
      "beach": true,
      "playground": true,
      "sauna": true,
      "laundry": true,
      "food": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-marjoniemi-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Marjoniemi%20Camping%2C%20Lomakyl%C3%A4ntie%20178%2C%2086850%20Hiidenniemi%2C%20Pyh%C3%A4j%C3%A4rvi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Marjoniemi%20Camping%2C%20Lomakyl%C3%A4ntie%20178%2C%2086850%20Hiidenniemi%2C%20Pyh%C3%A4j%C3%A4rvi%2C%20Suomi"
  },
  {
    "id": "taydennys27-old-harbor-park-camping",
    "name": "Old Harbor Park & Camping",
    "city": "Pietarsaari",
    "region": "Pohjanmaa",
    "address": "Old Harbor Park & Camping, Paviksentie 1, Pietarsaari, Suomi",
    "website": "https://leirintaopas.fi/alueet/old-harbor-park-camping",
    "source": "https://leirintaopas.fi/alueet/old-harbor-park-camping",
    "operatorWebsite": "https://oldharbor.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower",
      "water",
      "chemical",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true,
      "water": true,
      "chemical": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-old-harbor-park-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Old%20Harbor%20Park%20%26%20Camping%2C%20Old%20Harbor%20Park%20%26%20Camping%2C%20Paviksentie%201%2C%20Pietarsaari%2C%20Suomi%2C%20Pietarsaari%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Old%20Harbor%20Park%20%26%20Camping%2C%20Old%20Harbor%20Park%20%26%20Camping%2C%20Paviksentie%201%2C%20Pietarsaari%2C%20Suomi%2C%20Pietarsaari%2C%20Suomi"
  },
  {
    "id": "taydennys27-nummijarvi-camping",
    "name": "Nummijärvi Camping",
    "city": "Kauhajoki",
    "region": "Etelä-Pohjanmaa",
    "address": "Nummijärventie 591, 61910 Nummijärvi",
    "website": "https://www.nummijarvicamping.fi/yhteystiedot/",
    "source": "https://www.nummijarvicamping.fi/yhteystiedot/",
    "operatorWebsite": "https://nummijarvicamping.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "cottages",
      "sauna",
      "kitchen",
      "laundry",
      "playground",
      "beach"
    ],
    "services": {
      "caravan": true,
      "cabins": true,
      "sauna": true,
      "kitchen": true,
      "laundry": true,
      "playground": true,
      "beach": true
    },
    "openingStatus": "seasonal",
    "verifiedOpeningStatus": "seasonal",
    "season": "Kausiluonteinen; tarkista tarkat päivät.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-nummijarvi-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Nummij%C3%A4rvi%20Camping%2C%20Nummij%C3%A4rventie%20591%2C%2061910%20Nummij%C3%A4rvi%2C%20Kauhajoki%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Nummij%C3%A4rvi%20Camping%2C%20Nummij%C3%A4rventie%20591%2C%2061910%20Nummij%C3%A4rvi%2C%20Kauhajoki%2C%20Suomi"
  },
  {
    "id": "taydennys27-pohjanranta",
    "name": "Pohjanranta",
    "city": "Keminmaa",
    "region": "Lappi",
    "address": "Pohjantie 23, 94400 Keminmaa",
    "website": "https://pohjanranta.fi/majoitus/camping/",
    "source": "https://pohjanranta.fi/majoitus/camping/",
    "operatorWebsite": "https://pohjanranta.fi/fi/etusivu",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "shower",
      "sauna",
      "kitchen",
      "wc",
      "laundry"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "shower": true,
      "sauna": true,
      "kitchen": true,
      "wc": true,
      "laundry": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-pohjanranta",
    "map": "https://www.google.com/maps/search/?api=1&query=Pohjanranta%2C%20Pohjantie%2023%2C%2094400%20Keminmaa%2C%20Keminmaa%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Pohjanranta%2C%20Pohjantie%2023%2C%2094400%20Keminmaa%2C%20Keminmaa%2C%20Suomi"
  },
  {
    "id": "taydennys27-pukinsaari-camping",
    "name": "Pukinsaari Camping",
    "city": "Kristiinankaupunki",
    "region": "Pohjanmaa",
    "address": "Salantie 32, 64100 Kristiinankaupunki",
    "website": "https://leirintaopas.fi/alueet/pukinsaari-camping",
    "source": "https://leirintaopas.fi/alueet/pukinsaari-camping",
    "operatorWebsite": "https://pukinsaaricamping.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "shower",
      "greywater",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "shower": true,
      "greywater": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-pukinsaari-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Pukinsaari%20Camping%2C%20Salantie%2032%2C%2064100%20Kristiinankaupunki%2C%20Kristiinankaupunki%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Pukinsaari%20Camping%2C%20Salantie%2032%2C%2064100%20Kristiinankaupunki%2C%20Kristiinankaupunki%2C%20Suomi"
  },
  {
    "id": "taydennys27-manamansalon-kultahiekat",
    "name": "Manamansalon Kultahiekat",
    "city": "Vaala",
    "region": "Pohjois-Pohjanmaa",
    "address": "Manamansalontie 3881, 88340 Manamansalo",
    "website": "https://lomakylakultahiekat.fi/",
    "source": "https://lomakylakultahiekat.fi/",
    "operatorWebsite": "https://lomakylakultahiekat.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "shower"
    ],
    "services": {
      "caravan": true,
      "shower": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-manamansalon-kultahiekat",
    "map": "https://www.google.com/maps/search/?api=1&query=Manamansalon%20Kultahiekat%2C%20Manamansalontie%203881%2C%2088340%20Manamansalo%2C%20Vaala%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Manamansalon%20Kultahiekat%2C%20Manamansalontie%203881%2C%2088340%20Manamansalo%2C%20Vaala%2C%20Suomi"
  },
  {
    "id": "taydennys27-muotkan-ruoktu-tunturikyla",
    "name": "Muotkan Ruoktu Tunturikylä",
    "city": "Inari",
    "region": "Lappi",
    "address": "Karigasniementie 2281, 99910 Inari, Suomi",
    "website": "https://leirintaopas.fi/alueet/muotkan-ruoktu",
    "source": "https://leirintaopas.fi/alueet/muotkan-ruoktu",
    "operatorWebsite": "https://muotkanruoktu.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-muotkan-ruoktu-tunturikyla",
    "map": "https://www.google.com/maps/search/?api=1&query=Muotkan%20Ruoktu%20Tunturikyl%C3%A4%2C%20Karigasniementie%202281%2C%2099910%20Inari%2C%20Suomi%2C%20Inari%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Muotkan%20Ruoktu%20Tunturikyl%C3%A4%2C%20Karigasniementie%202281%2C%2099910%20Inari%2C%20Suomi%2C%20Inari%2C%20Suomi"
  },
  {
    "id": "taydennys27-lomatrio-camping",
    "name": "Lomatrio Camping",
    "city": "Pieksämäki",
    "region": "Etelä-Savo",
    "address": "Kangasniementie 18, 76850 Naarajärvi",
    "website": "https://campinglomatrio.fi/camping-lomatrio/",
    "source": "https://campinglomatrio.fi/camping-lomatrio/",
    "operatorWebsite": "https://campinglomatrio.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lomatrio-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Lomatrio%20Camping%2C%20Kangasniementie%2018%2C%2076850%20Naaraj%C3%A4rvi%2C%20Pieks%C3%A4m%C3%A4ki%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lomatrio%20Camping%2C%20Kangasniementie%2018%2C%2076850%20Naaraj%C3%A4rvi%2C%20Pieks%C3%A4m%C3%A4ki%2C%20Suomi"
  },
  {
    "id": "taydennys27-nuorgamin-lomakeskus",
    "name": "Nuorgamin Lomakeskus",
    "city": "Utsjoki",
    "region": "Lappi",
    "address": "Nuorgamintie 4401 A, 99990 Nuorgam",
    "website": "https://www.visitnuorgam.fi/caravan-alue/",
    "source": "https://www.visitnuorgam.fi/caravan-alue/",
    "operatorWebsite": "https://nuorgaminlomakeskus.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "chemical",
      "sauna",
      "electric"
    ],
    "services": {
      "caravan": true,
      "chemical": true,
      "sauna": true,
      "electric": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-nuorgamin-lomakeskus",
    "map": "https://www.google.com/maps/search/?api=1&query=Nuorgamin%20Lomakeskus%2C%20Nuorgamintie%204401%20A%2C%2099990%20Nuorgam%2C%20Utsjoki%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Nuorgamin%20Lomakeskus%2C%20Nuorgamintie%204401%20A%2C%2099990%20Nuorgam%2C%20Utsjoki%2C%20Suomi"
  },
  {
    "id": "taydennys27-iisveden-rantapaviljonki",
    "name": "Iisveden Rantapaviljonki",
    "city": "Suonenjoki",
    "region": "Pohjois-Savo",
    "address": "Kymintie 8 77800 Iisvesi",
    "website": "https://iisvedenrantapaviljonki.fi/",
    "source": "https://iisvedenrantapaviljonki.fi/",
    "operatorWebsite": "https://iisvedenrantapaviljonki.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "sauna",
      "beach",
      "laundry"
    ],
    "services": {
      "caravan": true,
      "sauna": true,
      "beach": true,
      "laundry": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-iisveden-rantapaviljonki",
    "map": "https://www.google.com/maps/search/?api=1&query=Iisveden%20Rantapaviljonki%2C%20Kymintie%208%2077800%20Iisvesi%2C%20Suonenjoki%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Iisveden%20Rantapaviljonki%2C%20Kymintie%208%2077800%20Iisvesi%2C%20Suonenjoki%2C%20Suomi"
  },
  {
    "id": "taydennys27-krouvin-camping",
    "name": "Krouvin Camping",
    "city": "Hartola",
    "region": "Päijät-Häme",
    "address": "Kalhontie 459, 19630 Hartola",
    "website": "https://www.krouvin.com/camping",
    "source": "https://www.krouvin.com/camping",
    "operatorWebsite": "https://krouvin.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [],
    "services": {
      "caravan": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-krouvin-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Krouvin%20Camping%2C%20Kalhontie%20459%2C%2019630%20Hartola%2C%20Hartola%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Krouvin%20Camping%2C%20Kalhontie%20459%2C%2019630%20Hartola%2C%20Hartola%2C%20Suomi"
  },
  {
    "id": "taydennys27-camping-atrain",
    "name": "Camping Atrain",
    "city": "Kuopio",
    "region": "Pohjois-Savo",
    "address": "Pelonniemi 53, 71150 Vartiala",
    "website": "https://www.campingatrain.fi/",
    "source": "https://www.campingatrain.fi/",
    "operatorWebsite": "https://campingatrain.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "kitchen",
      "wc",
      "shower",
      "laundry",
      "beach",
      "sauna",
      "cafe",
      "playground"
    ],
    "services": {
      "caravan": true,
      "kitchen": true,
      "wc": true,
      "shower": true,
      "laundry": true,
      "beach": true,
      "sauna": true,
      "food": true,
      "playground": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-camping-atrain",
    "map": "https://www.google.com/maps/search/?api=1&query=Camping%20Atrain%2C%20Pelonniemi%2053%2C%2071150%20Vartiala%2C%20Kuopio%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Camping%20Atrain%2C%20Pelonniemi%2053%2C%2071150%20Vartiala%2C%20Kuopio%2C%20Suomi"
  },
  {
    "id": "taydennys27-hayrylanranta-camping",
    "name": "Häyrylänranta Camping",
    "city": "Konnevesi",
    "region": "Keski-Suomi",
    "address": "Satamatie 60, 44300 Konnevesi",
    "website": "https://leirintaopas.fi/alueet/hayrylanranta-camping",
    "source": "https://leirintaopas.fi/alueet/hayrylanranta-camping",
    "operatorWebsite": "https://hayrylanranta.fi/palvelut",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "shower"
    ],
    "services": {
      "caravan": true,
      "shower": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-hayrylanranta-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=H%C3%A4yryl%C3%A4nranta%20Camping%2C%20Satamatie%2060%2C%2044300%20Konnevesi%2C%20Konnevesi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=H%C3%A4yryl%C3%A4nranta%20Camping%2C%20Satamatie%2060%2C%2044300%20Konnevesi%2C%20Konnevesi%2C%20Suomi"
  },
  {
    "id": "taydennys27-camping-livon-koulu",
    "name": "Camping Livon Koulu",
    "city": "Pudasjärvi",
    "region": "Pohjois-Pohjanmaa",
    "address": "Kirsiojantie 31, 93220 Livo",
    "website": "https://leirintaopas.fi/alueet/camping-livon-koulu",
    "source": "https://leirintaopas.fi/alueet/camping-livon-koulu",
    "operatorWebsite": "https://livo.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "shower",
      "sauna",
      "electric",
      "wc"
    ],
    "services": {
      "caravan": true,
      "shower": true,
      "sauna": true,
      "electric": true,
      "wc": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-camping-livon-koulu",
    "map": "https://www.google.com/maps/search/?api=1&query=Camping%20Livon%20Koulu%2C%20Kirsiojantie%2031%2C%2093220%20Livo%2C%20Pudasj%C3%A4rvi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Camping%20Livon%20Koulu%2C%20Kirsiojantie%2031%2C%2093220%20Livo%2C%20Pudasj%C3%A4rvi%2C%20Suomi"
  },
  {
    "id": "taydennys27-villa-naantali",
    "name": "Villa Naantali",
    "city": "Naantali",
    "region": "Varsinais-Suomi",
    "address": "Villantie 44, Naantali, Suomi",
    "website": "https://www.villanaantali.fi/",
    "source": "https://www.villanaantali.fi/",
    "operatorWebsite": "https://villanaantali.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "shower"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "shower": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-villa-naantali",
    "map": "https://www.google.com/maps/search/?api=1&query=Villa%20Naantali%2C%20Villantie%2044%2C%20Naantali%2C%20Suomi%2C%20Naantali%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Villa%20Naantali%2C%20Villantie%2044%2C%20Naantali%2C%20Suomi%2C%20Naantali%2C%20Suomi"
  },
  {
    "id": "taydennys27-nurkkalan-leirinta",
    "name": "Nurkkalan Leirintä",
    "city": "Lappajärvi",
    "region": "Etelä-Pohjanmaa",
    "address": "Leväniementie 57, 62600 Lappajärvi",
    "website": "https://leirintaopas.fi/alueet/nurkkalan-leirinta",
    "source": "https://leirintaopas.fi/alueet/nurkkalan-leirinta",
    "operatorWebsite": "https://facebook.com/nurkkalanleirinta",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-nurkkalan-leirinta",
    "map": "https://www.google.com/maps/search/?api=1&query=Nurkkalan%20Leirint%C3%A4%2C%20Lev%C3%A4niementie%2057%2C%2062600%20Lappaj%C3%A4rvi%2C%20Lappaj%C3%A4rvi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Nurkkalan%20Leirint%C3%A4%2C%20Lev%C3%A4niementie%2057%2C%2062600%20Lappaj%C3%A4rvi%2C%20Lappaj%C3%A4rvi%2C%20Suomi"
  },
  {
    "id": "taydennys27-inari-camping-resort",
    "name": "Inari Camping & Resort",
    "city": "Inari",
    "region": "Lappi",
    "address": "Inarintie 42, 99870 Inari, Suomi",
    "website": "https://www.inaricamping.fi/",
    "source": "https://www.inaricamping.fi/",
    "operatorWebsite": "https://inaricamping.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "laundry"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "laundry": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-inari-camping-resort",
    "map": "https://www.google.com/maps/search/?api=1&query=Inari%20Camping%20%26%20Resort%2C%20Inarintie%2042%2C%2099870%20Inari%2C%20Suomi%2C%20Inari%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Inari%20Camping%20%26%20Resort%2C%20Inarintie%2042%2C%2099870%20Inari%2C%20Suomi%2C%20Inari%2C%20Suomi"
  },
  {
    "id": "taydennys27-livojoen-leirinta",
    "name": "Livojoen leirintä",
    "city": "Pudasjärvi",
    "region": "Pohjois-Pohjanmaa",
    "address": "Ranuantie 1405, 93100 Pudasjärvi, Suomi",
    "website": "https://www.livojokicamping.fi/",
    "source": "https://www.livojokicamping.fi/",
    "operatorWebsite": "https://livojokicamping.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "sauna",
      "shower",
      "wc",
      "kitchen"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "sauna": true,
      "shower": true,
      "wc": true,
      "kitchen": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-livojoen-leirinta",
    "map": "https://www.google.com/maps/search/?api=1&query=Livojoen%20leirint%C3%A4%2C%20Ranuantie%201405%2C%2093100%20Pudasj%C3%A4rvi%2C%20Suomi%2C%20Pudasj%C3%A4rvi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Livojoen%20leirint%C3%A4%2C%20Ranuantie%201405%2C%2093100%20Pudasj%C3%A4rvi%2C%20Suomi%2C%20Pudasj%C3%A4rvi%2C%20Suomi"
  },
  {
    "id": "taydennys27-kylpylasaaren-lomakyla",
    "name": "Kylpyläsaaren Lomakylä",
    "city": "Haapavesi",
    "region": "Pohjois-Pohjanmaa",
    "address": "Nivalantie 61, 86600 Haapavesi",
    "website": "https://kylpylasaarenlomakyla.fi/caravanalue/",
    "source": "https://kylpylasaarenlomakyla.fi/caravanalue/",
    "operatorWebsite": "https://kylpylasaarenlomakyla.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower",
      "sauna",
      "kitchen"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true,
      "sauna": true,
      "kitchen": true
    },
    "openingStatus": "yearround",
    "verifiedOpeningStatus": "yearround",
    "season": "Ympäri vuoden; palvelut voivat vaihdella.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-kylpylasaaren-lomakyla",
    "map": "https://www.google.com/maps/search/?api=1&query=Kylpyl%C3%A4saaren%20Lomakyl%C3%A4%2C%20Nivalantie%2061%2C%2086600%20Haapavesi%2C%20Haapavesi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Kylpyl%C3%A4saaren%20Lomakyl%C3%A4%2C%20Nivalantie%2061%2C%2086600%20Haapavesi%2C%20Haapavesi%2C%20Suomi"
  },
  {
    "id": "taydennys27-river-camp-pello",
    "name": "River Camp Pello",
    "city": "Pello",
    "region": "Lappi",
    "address": "Nivanpääntie 56, 95700 Pello, Suomi",
    "website": "https://leirintaopas.fi/alueet/river-camp-pello",
    "source": "https://leirintaopas.fi/alueet/river-camp-pello",
    "operatorWebsite": "https://leirintaopas.fi/alueet/river-camp-pello",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-river-camp-pello",
    "map": "https://www.google.com/maps/search/?api=1&query=River%20Camp%20Pello%2C%20Nivanp%C3%A4%C3%A4ntie%2056%2C%2095700%20Pello%2C%20Suomi%2C%20Pello%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=River%20Camp%20Pello%2C%20Nivanp%C3%A4%C3%A4ntie%2056%2C%2095700%20Pello%2C%20Suomi%2C%20Pello%2C%20Suomi"
  },
  {
    "id": "taydennys27-laiskan-kartano",
    "name": "Laiskan Kartano",
    "city": "Kauhava",
    "region": "Etelä-Pohjanmaa",
    "address": "Myllärintie 10, 62300 Härmä",
    "website": "https://www.laiskankartano.fi/",
    "source": "https://www.laiskankartano.fi/",
    "operatorWebsite": "https://laiskankartano.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "shower",
      "wc"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "shower": true,
      "wc": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-laiskan-kartano",
    "map": "https://www.google.com/maps/search/?api=1&query=Laiskan%20Kartano%2C%20Myll%C3%A4rintie%2010%2C%2062300%20H%C3%A4rm%C3%A4%2C%20Kauhava%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Laiskan%20Kartano%2C%20Myll%C3%A4rintie%2010%2C%2062300%20H%C3%A4rm%C3%A4%2C%20Kauhava%2C%20Suomi"
  },
  {
    "id": "taydennys27-papinniemi-camping",
    "name": "Papinniemi Camping",
    "city": "Parikkala",
    "region": "Etelä-Karjala",
    "address": "Papinniementie 178, 59730 Uukuniemi",
    "website": "https://papinniemibooking.com/majoitus/caravanpaikat",
    "source": "https://papinniemibooking.com/majoitus/caravanpaikat",
    "operatorWebsite": "https://papinniemibooking.com",
    "type": "camping",
    "description": "Pyhäjärven rannalla sijaitseva leirintäalue, sähköistettyjä caravan-paikkoja ja telttapaikkoja. Tarkista kausi ja saatavuus ennen saapumista.",
    "verifiedServices": [
      "electric",
      "cafe",
      "chemical",
      "playground",
      "sauna",
      "beach"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "food": true,
      "chemical": true,
      "playground": true,
      "sauna": true,
      "beach": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2027-01-02",
    "url": "leirintakohde-v274.html?kohde=taydennys27-papinniemi-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Papinniemi%20Camping%2C%20Papinniementie%20178%2C%2059730%20Uukuniemi%2C%20Parikkala%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Papinniemi%20Camping%2C%20Papinniementie%20178%2C%2059730%20Uukuniemi%2C%20Parikkala%2C%20Suomi"
  },
  {
    "id": "taydennys27-punkaharju-resort-camping",
    "name": "Punkaharju Resort Camping",
    "city": "Savonlinna",
    "region": "Etelä-Savo",
    "address": "Tuunaansaarentie 4, 58450 Punkaharju",
    "website": "https://www.punkaharjuresort.fi/leirintalue",
    "source": "https://www.punkaharjuresort.fi/leirintalue",
    "operatorWebsite": "https://punkaharjuresort.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [],
    "services": {
      "caravan": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-punkaharju-resort-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Punkaharju%20Resort%20Camping%2C%20Tuunaansaarentie%204%2C%2058450%20Punkaharju%2C%20Savonlinna%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Punkaharju%20Resort%20Camping%2C%20Tuunaansaarentie%204%2C%2058450%20Punkaharju%2C%20Savonlinna%2C%20Suomi"
  },
  {
    "id": "taydennys27-ahvenlampi-camping",
    "name": "Ahvenlampi Camping",
    "city": "Saarijärvi",
    "region": "Keski-Suomi",
    "address": "Ahvenlammentie 62, 43100 Saarijärvi",
    "website": "https://www.ahvenlampicamping.net/",
    "source": "https://www.ahvenlampicamping.net/",
    "operatorWebsite": "https://ahvenlampicamping.net",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [],
    "services": {
      "caravan": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-ahvenlampi-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Ahvenlampi%20Camping%2C%20Ahvenlammentie%2062%2C%2043100%20Saarij%C3%A4rvi%2C%20Saarij%C3%A4rvi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Ahvenlampi%20Camping%2C%20Ahvenlammentie%2062%2C%2043100%20Saarij%C3%A4rvi%2C%20Saarij%C3%A4rvi%2C%20Suomi"
  },
  {
    "id": "taydennys27-kolin-caravan",
    "name": "Kolin Caravan",
    "city": "Lieksa",
    "region": "Pohjois-Karjala",
    "address": "Hiekkaniementie 2, Lieksa, Suomi",
    "website": "https://leirintaopas.fi/alueet/kolin-caravan",
    "source": "https://leirintaopas.fi/alueet/kolin-caravan",
    "operatorWebsite": "https://kolikeskus.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [],
    "services": {
      "caravan": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-kolin-caravan",
    "map": "https://www.google.com/maps/search/?api=1&query=Kolin%20Caravan%2C%20Hiekkaniementie%202%2C%20Lieksa%2C%20Suomi%2C%20Lieksa%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Kolin%20Caravan%2C%20Hiekkaniementie%202%2C%20Lieksa%2C%20Suomi%2C%20Lieksa%2C%20Suomi"
  },
  {
    "id": "taydennys27-loydon-kartano",
    "name": "Löydön Kartano",
    "city": "Mikkeli",
    "region": "Etelä-Savo",
    "address": "Löydönkartanontie 151, 52300 Ristiina",
    "website": "https://www.loydonkartano.fi/alueen-palvelut/",
    "source": "https://www.loydonkartano.fi/alueen-palvelut/",
    "operatorWebsite": "https://loydonkartano.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [],
    "services": {
      "caravan": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-loydon-kartano",
    "map": "https://www.google.com/maps/search/?api=1&query=L%C3%B6yd%C3%B6n%20Kartano%2C%20L%C3%B6yd%C3%B6nkartanontie%20151%2C%2052300%20Ristiina%2C%20Mikkeli%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=L%C3%B6yd%C3%B6n%20Kartano%2C%20L%C3%B6yd%C3%B6nkartanontie%20151%2C%2052300%20Ristiina%2C%20Mikkeli%2C%20Suomi"
  },
  {
    "id": "taydennys27-lumilinna-camping",
    "name": "LumiLinna Camping",
    "city": "Kemi",
    "region": "Lappi",
    "address": "Lumilinnankatu 15, 94100 Kemi",
    "website": "https://www.icebreaking.com/fi/lumilinna-camping/",
    "source": "https://www.icebreaking.com/fi/lumilinna-camping/",
    "operatorWebsite": "https://icebreaking.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [],
    "services": {
      "caravan": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lumilinna-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=LumiLinna%20Camping%2C%20Lumilinnankatu%2015%2C%2094100%20Kemi%2C%20Kemi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=LumiLinna%20Camping%2C%20Lumilinnankatu%2015%2C%2094100%20Kemi%2C%20Kemi%2C%20Suomi"
  },
  {
    "id": "taydennys27-camping-rasua",
    "name": "Camping Rasua",
    "city": "Jämsä",
    "region": "Keski-Suomi",
    "address": "Rasua Camping, Koskenpääntie 383, 42300 Jämsä, Suomi",
    "website": "https://www.campingrasua.fi/majoitus/",
    "source": "https://www.campingrasua.fi/majoitus/",
    "operatorWebsite": "https://campingrasua.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "chemical",
      "greywater",
      "sauna",
      "beach"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "chemical": true,
      "greywater": true,
      "sauna": true,
      "beach": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-camping-rasua",
    "map": "https://www.google.com/maps/search/?api=1&query=Camping%20Rasua%2C%20Rasua%20Camping%2C%20Koskenp%C3%A4%C3%A4ntie%20383%2C%2042300%20J%C3%A4ms%C3%A4%2C%20Suomi%2C%20J%C3%A4ms%C3%A4%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Camping%20Rasua%2C%20Rasua%20Camping%2C%20Koskenp%C3%A4%C3%A4ntie%20383%2C%2042300%20J%C3%A4ms%C3%A4%2C%20Suomi%2C%20J%C3%A4ms%C3%A4%2C%20Suomi"
  },
  {
    "id": "taydennys27-merihelmi-camping",
    "name": "Merihelmi Camping",
    "city": "Ii",
    "region": "Pohjois-Pohjanmaa",
    "address": "Rynkyntie 35, 95100 Kuivaniemi",
    "website": "https://www.camping-merihelmi.fi/",
    "source": "https://www.camping-merihelmi.fi/",
    "operatorWebsite": "https://camping-merihelmi.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [],
    "services": {
      "caravan": true
    },
    "openingStatus": "yearround",
    "verifiedOpeningStatus": "yearround",
    "season": "Ympäri vuoden; palvelut voivat vaihdella.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-merihelmi-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Merihelmi%20Camping%2C%20Rynkyntie%2035%2C%2095100%20Kuivaniemi%2C%20Ii%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Merihelmi%20Camping%2C%20Rynkyntie%2035%2C%2095100%20Kuivaniemi%2C%20Ii%2C%20Suomi"
  },
  {
    "id": "taydennys27-pyhan-matkailuvaunualue",
    "name": "Pyhän matkailuvaunualue",
    "city": "Pelkosenniemi",
    "region": "Lappi",
    "address": "Pyhä Ski Resort, Kultakeronkatu 21, 98530 Pyhätunturi, Suomi",
    "website": "https://www.pyha.fi/fi/matkailuvaunualueet",
    "source": "https://www.pyha.fi/fi/matkailuvaunualueet",
    "operatorWebsite": "https://pyha.fi/fi/matkailuvaunualueet",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "shower",
      "wc",
      "kitchen",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "shower": true,
      "wc": true,
      "kitchen": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-pyhan-matkailuvaunualue",
    "map": "https://www.google.com/maps/search/?api=1&query=Pyh%C3%A4n%20matkailuvaunualue%2C%20Pyh%C3%A4%20Ski%20Resort%2C%20Kultakeronkatu%2021%2C%2098530%20Pyh%C3%A4tunturi%2C%20Suomi%2C%20Pelkosenniemi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Pyh%C3%A4n%20matkailuvaunualue%2C%20Pyh%C3%A4%20Ski%20Resort%2C%20Kultakeronkatu%2021%2C%2098530%20Pyh%C3%A4tunturi%2C%20Suomi%2C%20Pelkosenniemi%2C%20Suomi"
  },
  {
    "id": "taydennys27-etelapaan-matkailukeskus-caravan",
    "name": "Eteläpään matkailukeskus – Caravan",
    "city": "Siikainen",
    "region": "Satakunta",
    "address": "Eteläpääntie 2, 29810 Siikainen",
    "website": "https://leirintaopas.fi/alueet/etelapaan-matkailukeskus",
    "source": "https://leirintaopas.fi/alueet/etelapaan-matkailukeskus",
    "operatorWebsite": "https://etelapaa.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "shower",
      "sauna",
      "beach",
      "cottages"
    ],
    "services": {
      "caravan": true,
      "shower": true,
      "sauna": true,
      "beach": true,
      "cabins": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-etelapaan-matkailukeskus-caravan",
    "map": "https://www.google.com/maps/search/?api=1&query=Etel%C3%A4p%C3%A4%C3%A4n%20matkailukeskus%20%E2%80%93%20Caravan%2C%20Etel%C3%A4p%C3%A4%C3%A4ntie%202%2C%2029810%20Siikainen%2C%20Siikainen%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Etel%C3%A4p%C3%A4%C3%A4n%20matkailukeskus%20%E2%80%93%20Caravan%2C%20Etel%C3%A4p%C3%A4%C3%A4ntie%202%2C%2029810%20Siikainen%2C%20Siikainen%2C%20Suomi"
  },
  {
    "id": "taydennys27-saariston-lomakeskus-mossala-island-resort",
    "name": "Saariston Lomakeskus – Mossala Island Resort",
    "city": "Parainen",
    "region": "Varsinais-Suomi",
    "address": "21770 Mossala",
    "website": "https://mossala-island-resort.com/camping-site/",
    "source": "https://mossala-island-resort.com/camping-site/",
    "operatorWebsite": "https://mossala-island-resort.com/fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "shower",
      "wc"
    ],
    "services": {
      "caravan": true,
      "shower": true,
      "wc": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-saariston-lomakeskus-mossala-island-resort",
    "map": "https://www.google.com/maps/search/?api=1&query=Saariston%20Lomakeskus%20%E2%80%93%20Mossala%20Island%20Resort%2C%2021770%20Mossala%2C%20Parainen%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Saariston%20Lomakeskus%20%E2%80%93%20Mossala%20Island%20Resort%2C%2021770%20Mossala%2C%20Parainen%2C%20Suomi"
  },
  {
    "id": "taydennys27-mosala-camping",
    "name": "Mosala Camping",
    "city": "Kaustinen",
    "region": "Keski-Pohjanmaa",
    "address": "Pajalantie 26, 69600 Kaustinen",
    "website": "https://leirintaopas.fi/alueet/mosala-caravan",
    "source": "https://leirintaopas.fi/alueet/mosala-caravan",
    "operatorWebsite": "https://hotellikaustinen.fi/mosalacamping",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-mosala-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Mosala%20Camping%2C%20Pajalantie%2026%2C%2069600%20Kaustinen%2C%20Kaustinen%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Mosala%20Camping%2C%20Pajalantie%2026%2C%2069600%20Kaustinen%2C%20Kaustinen%2C%20Suomi"
  },
  {
    "id": "taydennys27-aavasaksan-aurinkomaja-aava-sky-village",
    "name": "Aavasaksan Aurinkomaja / Aava Sky Village",
    "city": "Ylitornio",
    "region": "Lappi",
    "address": "Aavasaksanvaarantie 180, 95620 Aavasaksa",
    "website": "https://aavasky.fi/fi/majoitus-ja-camping",
    "source": "https://aavasky.fi/fi/majoitus-ja-camping",
    "operatorWebsite": "https://aavasky.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "kitchen",
      "wc",
      "shower",
      "cottages"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "kitchen": true,
      "wc": true,
      "shower": true,
      "cabins": true
    },
    "openingStatus": "seasonal",
    "verifiedOpeningStatus": "seasonal",
    "season": "Kausiluonteinen; tarkista tarkat päivät.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-aavasaksan-aurinkomaja-aava-sky-village",
    "map": "https://www.google.com/maps/search/?api=1&query=Aavasaksan%20Aurinkomaja%20%2F%20Aava%20Sky%20Village%2C%20Aavasaksanvaarantie%20180%2C%2095620%20Aavasaksa%2C%20Ylitornio%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Aavasaksan%20Aurinkomaja%20%2F%20Aava%20Sky%20Village%2C%20Aavasaksanvaarantie%20180%2C%2095620%20Aavasaksa%2C%20Ylitornio%2C%20Suomi"
  },
  {
    "id": "taydennys27-karingsunds-camping",
    "name": "Käringsunds Camping",
    "city": "Eckerö",
    "region": "Ahvenanmaa",
    "address": "147 Käringsundsvägen, Eckerö, Ahvenanmaa",
    "website": "https://karingsundscamping.ax/fi/boenden/asuntovaunu-ja-matkailuauto/",
    "source": "https://karingsundscamping.ax/fi/boenden/asuntovaunu-ja-matkailuauto/",
    "operatorWebsite": "https://karingsundscamping.ax/fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "wc",
      "greywater",
      "sauna",
      "kitchen",
      "shower"
    ],
    "services": {
      "caravan": true,
      "wc": true,
      "greywater": true,
      "sauna": true,
      "kitchen": true,
      "shower": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-karingsunds-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=K%C3%A4ringsunds%20Camping%2C%20147%20K%C3%A4ringsundsv%C3%A4gen%2C%20Ecker%C3%B6%2C%20Ahvenanmaa%2C%20Ecker%C3%B6%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=K%C3%A4ringsunds%20Camping%2C%20147%20K%C3%A4ringsundsv%C3%A4gen%2C%20Ecker%C3%B6%2C%20Ahvenanmaa%2C%20Ecker%C3%B6%2C%20Suomi"
  },
  {
    "id": "taydennys27-lamminrannan-leiri-ja-lomakyla",
    "name": "Lamminrannan Leiri- ja Lomakylä",
    "city": "Rovaniemi",
    "region": "Lappi",
    "address": "Ranuantie 3135, 97675 Narkaus",
    "website": "https://leirintaopas.fi/alueet/lamminrannan-leiri-ja-lomakyla",
    "source": "https://leirintaopas.fi/alueet/lamminrannan-leiri-ja-lomakyla",
    "operatorWebsite": "https://leirintaopas.fi/alueet/lamminrannan-leiri-ja-lomakyla",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower",
      "beach"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true,
      "beach": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lamminrannan-leiri-ja-lomakyla",
    "map": "https://www.google.com/maps/search/?api=1&query=Lamminrannan%20Leiri-%20ja%20Lomakyl%C3%A4%2C%20Ranuantie%203135%2C%2097675%20Narkaus%2C%20Rovaniemi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lamminrannan%20Leiri-%20ja%20Lomakyl%C3%A4%2C%20Ranuantie%203135%2C%2097675%20Narkaus%2C%20Rovaniemi%2C%20Suomi"
  },
  {
    "id": "taydennys27-mustaniemen-leirinta",
    "name": "Mustaniemen Leirintä",
    "city": "Hamina",
    "region": "Kymenlaakso",
    "address": "Mustaniemi 45, 49660 Pyhältö",
    "website": "https://www.visithamina.fi/nae-koe/mokit-ja-leirintaalueet/",
    "source": "https://www.visithamina.fi/nae-koe/mokit-ja-leirintaalueet/",
    "operatorWebsite": "https://mustaniemenleirinta.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-mustaniemen-leirinta",
    "map": "https://www.google.com/maps/search/?api=1&query=Mustaniemen%20Leirint%C3%A4%2C%20Mustaniemi%2045%2C%2049660%20Pyh%C3%A4lt%C3%B6%2C%20Hamina%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Mustaniemen%20Leirint%C3%A4%2C%20Mustaniemi%2045%2C%2049660%20Pyh%C3%A4lt%C3%B6%2C%20Hamina%2C%20Suomi"
  },
  {
    "id": "taydennys27-orilammen-maja-ja-lomakeskus",
    "name": "Orilammen Maja- ja Lomakeskus",
    "city": "Kouvola",
    "region": "Kymenlaakso",
    "address": "Voikoskentie 138, 47910 Hillosensalmi",
    "website": "https://orilampi.fi/majoitus/leirintaalue/",
    "source": "https://orilampi.fi/majoitus/leirintaalue/",
    "operatorWebsite": "https://orilampi.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "sauna"
    ],
    "services": {
      "caravan": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-orilammen-maja-ja-lomakeskus",
    "map": "https://www.google.com/maps/search/?api=1&query=Orilammen%20Maja-%20ja%20Lomakeskus%2C%20Voikoskentie%20138%2C%2047910%20Hillosensalmi%2C%20Kouvola%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Orilammen%20Maja-%20ja%20Lomakeskus%2C%20Voikoskentie%20138%2C%2047910%20Hillosensalmi%2C%20Kouvola%2C%20Suomi"
  },
  {
    "id": "taydennys27-camping-kokko",
    "name": "Camping Kökkö",
    "city": "Somero",
    "region": "Varsinais-Suomi",
    "address": "Turuntie 1247, 31520 Pitkäjärvi",
    "website": "https://leirintaopas.fi/alueet/camping-kokko",
    "source": "https://leirintaopas.fi/alueet/camping-kokko",
    "operatorWebsite": "https://kökkö.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "playground",
      "sauna",
      "beach",
      "shower"
    ],
    "services": {
      "caravan": true,
      "playground": true,
      "sauna": true,
      "beach": true,
      "shower": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-camping-kokko",
    "map": "https://www.google.com/maps/search/?api=1&query=Camping%20K%C3%B6kk%C3%B6%2C%20Turuntie%201247%2C%2031520%20Pitk%C3%A4j%C3%A4rvi%2C%20Somero%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Camping%20K%C3%B6kk%C3%B6%2C%20Turuntie%201247%2C%2031520%20Pitk%C3%A4j%C3%A4rvi%2C%20Somero%2C%20Suomi"
  },
  {
    "id": "taydennys27-lapin-lomamokit-camping",
    "name": "Lapin Lomamökit & Camping",
    "city": "Muonio",
    "region": "Lappi",
    "address": "Muoniontie 1733, 99320 Kätkäsuvanto",
    "website": "https://lapinlomamokit.fi/",
    "source": "https://lapinlomamokit.fi/",
    "operatorWebsite": "https://lapinlomamokit.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "sauna",
      "shower",
      "laundry",
      "wc",
      "chemical",
      "playground",
      "beach"
    ],
    "services": {
      "caravan": true,
      "sauna": true,
      "shower": true,
      "laundry": true,
      "wc": true,
      "chemical": true,
      "playground": true,
      "beach": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lapin-lomamokit-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Lapin%20Lomam%C3%B6kit%20%26%20Camping%2C%20Muoniontie%201733%2C%2099320%20K%C3%A4tk%C3%A4suvanto%2C%20Muonio%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lapin%20Lomam%C3%B6kit%20%26%20Camping%2C%20Muoniontie%201733%2C%2099320%20K%C3%A4tk%C3%A4suvanto%2C%20Muonio%2C%20Suomi"
  },
  {
    "id": "taydennys27-ekniemen-lomakyla",
    "name": "Ekniemen Lomakylä",
    "city": "Kemiönsaari",
    "region": "Varsinais-Suomi",
    "address": "Leirintäalueentie 55, 25700 Kemiönsaari, Suomi",
    "website": "https://ekniemenlomakyla.fi/m-kki/info",
    "source": "https://ekniemenlomakyla.fi/m-kki/info",
    "operatorWebsite": "https://ekniemenlomakyla.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "kitchen",
      "water",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "kitchen": true,
      "water": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-ekniemen-lomakyla",
    "map": "https://www.google.com/maps/search/?api=1&query=Ekniemen%20Lomakyl%C3%A4%2C%20Leirint%C3%A4alueentie%2055%2C%2025700%20Kemi%C3%B6nsaari%2C%20Suomi%2C%20Kemi%C3%B6nsaari%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Ekniemen%20Lomakyl%C3%A4%2C%20Leirint%C3%A4alueentie%2055%2C%2025700%20Kemi%C3%B6nsaari%2C%20Suomi%2C%20Kemi%C3%B6nsaari%2C%20Suomi"
  },
  {
    "id": "taydennys27-luosto-caravan-puisto",
    "name": "Luosto Caravan-Puisto",
    "city": "Sodankylä",
    "region": "Lappi",
    "address": "Luostontie 1, 99555 Luosto",
    "website": "https://www.luosto.fi/fi/caravan-luosto",
    "source": "https://www.luosto.fi/fi/caravan-luosto",
    "operatorWebsite": "https://luosto.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "shower",
      "wc",
      "chemical",
      "water",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "shower": true,
      "wc": true,
      "chemical": true,
      "water": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-luosto-caravan-puisto",
    "map": "https://www.google.com/maps/search/?api=1&query=Luosto%20Caravan-Puisto%2C%20Luostontie%201%2C%2099555%20Luosto%2C%20Sodankyl%C3%A4%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Luosto%20Caravan-Puisto%2C%20Luostontie%201%2C%2099555%20Luosto%2C%20Sodankyl%C3%A4%2C%20Suomi"
  },
  {
    "id": "taydennys27-aneen-camping",
    "name": "Aneen Camping",
    "city": "Posio",
    "region": "Lappi",
    "address": "Anetjärventie 72 A, 97980 Anetjärvi",
    "website": "https://aneenloma.fi/campsite/",
    "source": "https://aneenloma.fi/campsite/",
    "operatorWebsite": "https://aneenloma.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "sauna"
    ],
    "services": {
      "caravan": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-aneen-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Aneen%20Camping%2C%20Anetj%C3%A4rventie%2072%20A%2C%2097980%20Anetj%C3%A4rvi%2C%20Posio%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Aneen%20Camping%2C%20Anetj%C3%A4rventie%2072%20A%2C%2097980%20Anetj%C3%A4rvi%2C%20Posio%2C%20Suomi"
  },
  {
    "id": "taydennys27-maasydamen-matkailu-urjanlinna",
    "name": "Maasydämen Matkailu Urjanlinna",
    "city": "Sievi",
    "region": "Pohjois-Pohjanmaa",
    "address": "Maasydänjärventie, 85470 Sievi",
    "website": "https://leirintaopas.fi/alueet/maasydamen-matkailu-urjanlinna",
    "source": "https://leirintaopas.fi/alueet/maasydamen-matkailu-urjanlinna",
    "operatorWebsite": "https://urjanlinna.net",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-maasydamen-matkailu-urjanlinna",
    "map": "https://www.google.com/maps/search/?api=1&query=Maasyd%C3%A4men%20Matkailu%20Urjanlinna%2C%20Maasyd%C3%A4nj%C3%A4rventie%2C%2085470%20Sievi%2C%20Sievi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Maasyd%C3%A4men%20Matkailu%20Urjanlinna%2C%20Maasyd%C3%A4nj%C3%A4rventie%2C%2085470%20Sievi%2C%20Sievi%2C%20Suomi"
  },
  {
    "id": "taydennys27-kolmikannan-leirintaalue",
    "name": "Kolmikannan leirintäalue",
    "city": "Outokumpu",
    "region": "Pohjois-Karjala",
    "address": "Rikkarannantie 51, 83500 Outokumpu",
    "website": "https://wildkarelia.fi/kolmikannan-leirintaalue/",
    "source": "https://wildkarelia.fi/kolmikannan-leirintaalue/",
    "operatorWebsite": "https://wildkarelia.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "kitchen",
      "shower",
      "wc",
      "sauna",
      "beach",
      "cottages"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "kitchen": true,
      "shower": true,
      "wc": true,
      "sauna": true,
      "beach": true,
      "cabins": true
    },
    "openingStatus": "seasonal",
    "verifiedOpeningStatus": "seasonal",
    "season": "Talvikaudella suljettu 1.11.2026–30.4.2027 kaupungin tietojen mukaan.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-kolmikannan-leirintaalue",
    "map": "https://www.google.com/maps/search/?api=1&query=Kolmikannan%20leirint%C3%A4alue%2C%20Rikkarannantie%2051%2C%2083500%20Outokumpu%2C%20Outokumpu%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Kolmikannan%20leirint%C3%A4alue%2C%20Rikkarannantie%2051%2C%2083500%20Outokumpu%2C%20Outokumpu%2C%20Suomi"
  },
  {
    "id": "taydennys27-salakallio-caravan",
    "name": "Salakallio Caravan",
    "city": "Salo",
    "region": "Varsinais-Suomi",
    "address": "Salaistentie 782, 24800 Halikko",
    "website": "https://salakallio.fi/",
    "source": "https://salakallio.fi/",
    "operatorWebsite": "https://salakallio.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "sauna",
      "wc"
    ],
    "services": {
      "caravan": true,
      "sauna": true,
      "wc": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-salakallio-caravan",
    "map": "https://www.google.com/maps/search/?api=1&query=Salakallio%20Caravan%2C%20Salaistentie%20782%2C%2024800%20Halikko%2C%20Salo%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Salakallio%20Caravan%2C%20Salaistentie%20782%2C%2024800%20Halikko%2C%20Salo%2C%20Suomi"
  },
  {
    "id": "taydennys27-lampinsaari-camping",
    "name": "Lampinsaari Camping",
    "city": "Raahe",
    "region": "Pohjois-Pohjanmaa",
    "address": "Välisaarentie 50, 86440 Lampinsaari",
    "website": "https://www.lampinsaari.fi/tuotteet/",
    "source": "https://www.lampinsaari.fi/tuotteet/",
    "operatorWebsite": "https://lampinsaari.fi/tuotteet",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lampinsaari-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Lampinsaari%20Camping%2C%20V%C3%A4lisaarentie%2050%2C%2086440%20Lampinsaari%2C%20Raahe%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lampinsaari%20Camping%2C%20V%C3%A4lisaarentie%2050%2C%2086440%20Lampinsaari%2C%20Raahe%2C%20Suomi"
  },
  {
    "id": "taydennys27-mantyrannan-lomakyla",
    "name": "Mäntyrannan Lomakylä",
    "city": "Kitee",
    "region": "Pohjois-Karjala",
    "address": "Väärämäentie 43, 59800 Kesälahti",
    "website": "https://www.mantyranta.com/caravan-ja-teltat/",
    "source": "https://www.mantyranta.com/caravan-ja-teltat/",
    "operatorWebsite": "https://mantyranta.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower",
      "kitchen",
      "cottages"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true,
      "kitchen": true,
      "cabins": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-mantyrannan-lomakyla",
    "map": "https://www.google.com/maps/search/?api=1&query=M%C3%A4ntyrannan%20Lomakyl%C3%A4%2C%20V%C3%A4%C3%A4r%C3%A4m%C3%A4entie%2043%2C%2059800%20Kes%C3%A4lahti%2C%20Kitee%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=M%C3%A4ntyrannan%20Lomakyl%C3%A4%2C%20V%C3%A4%C3%A4r%C3%A4m%C3%A4entie%2043%2C%2059800%20Kes%C3%A4lahti%2C%20Kitee%2C%20Suomi"
  },
  {
    "id": "taydennys27-manamansalon-portti",
    "name": "Manamansalon Portti",
    "city": "Vaala",
    "region": "Pohjois-Pohjanmaa",
    "address": "Manamansalontie 3187, 88340 Manamansalo",
    "website": "https://www.manamansalonportti.fi/karavaanarit/",
    "source": "https://www.manamansalonportti.fi/karavaanarit/",
    "operatorWebsite": "https://manamansalonportti.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric"
    ],
    "services": {
      "caravan": true,
      "electric": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-manamansalon-portti",
    "map": "https://www.google.com/maps/search/?api=1&query=Manamansalon%20Portti%2C%20Manamansalontie%203187%2C%2088340%20Manamansalo%2C%20Vaala%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Manamansalon%20Portti%2C%20Manamansalontie%203187%2C%2088340%20Manamansalo%2C%20Vaala%2C%20Suomi"
  },
  {
    "id": "taydennys27-airisto-camping",
    "name": "Airisto Camping",
    "city": "Parainen",
    "region": "Varsinais-Suomi",
    "address": "Rompontie 98, 21600 Parainen",
    "website": "https://leirintaopas.fi/alueet/airisto-camping",
    "source": "https://leirintaopas.fi/alueet/airisto-camping",
    "operatorWebsite": "https://tapanijohansson.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-airisto-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Airisto%20Camping%2C%20Rompontie%2098%2C%2021600%20Parainen%2C%20Parainen%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Airisto%20Camping%2C%20Rompontie%2098%2C%2021600%20Parainen%2C%20Parainen%2C%20Suomi"
  },
  {
    "id": "taydennys27-lempivaara-holiday",
    "name": "Lempivaara Holiday",
    "city": "Riihimäki",
    "region": "Kanta-Häme",
    "address": "Karhintie 196, 11130 Riihimäki",
    "website": "https://www.lempivaara.fi/alue-esittely.html",
    "source": "https://www.lempivaara.fi/alue-esittely.html",
    "operatorWebsite": "https://lempivaara.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "cottages",
      "beach",
      "sauna",
      "shower",
      "cafe"
    ],
    "services": {
      "caravan": true,
      "cabins": true,
      "beach": true,
      "sauna": true,
      "shower": true,
      "food": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lempivaara-holiday",
    "map": "https://www.google.com/maps/search/?api=1&query=Lempivaara%20Holiday%2C%20Karhintie%20196%2C%2011130%20Riihim%C3%A4ki%2C%20Riihim%C3%A4ki%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lempivaara%20Holiday%2C%20Karhintie%20196%2C%2011130%20Riihim%C3%A4ki%2C%20Riihim%C3%A4ki%2C%20Suomi"
  },
  {
    "id": "taydennys27-lakis-caravan",
    "name": "Lakis Caravan",
    "city": "Vimpeli",
    "region": "Etelä-Pohjanmaa",
    "address": "Lakeaharjuntie 98, 62840 Vimpeli, Suomi",
    "website": "https://www.lakis.fi/Caravanalue.html",
    "source": "https://www.lakis.fi/Caravanalue.html",
    "operatorWebsite": "https://lakis.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [],
    "services": {
      "caravan": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lakis-caravan",
    "map": "https://www.google.com/maps/search/?api=1&query=Lakis%20Caravan%2C%20Lakeaharjuntie%2098%2C%2062840%20Vimpeli%2C%20Suomi%2C%20Vimpeli%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lakis%20Caravan%2C%20Lakeaharjuntie%2098%2C%2062840%20Vimpeli%2C%20Suomi%2C%20Vimpeli%2C%20Suomi"
  },
  {
    "id": "taydennys27-lohirannan-lomakyla",
    "name": "Lohirannan Lomakylä",
    "city": "Sonkajärvi",
    "region": "Pohjois-Savo",
    "address": "Kajaanintie 1619, 74340 Sukeva",
    "website": "https://www.lohiranta.com/majoitus.php",
    "source": "https://www.lohiranta.com/majoitus.php",
    "operatorWebsite": "https://lohiranta.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "cottages",
      "wc",
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "cabins": true,
      "wc": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lohirannan-lomakyla",
    "map": "https://www.google.com/maps/search/?api=1&query=Lohirannan%20Lomakyl%C3%A4%2C%20Kajaanintie%201619%2C%2074340%20Sukeva%2C%20Sonkaj%C3%A4rvi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lohirannan%20Lomakyl%C3%A4%2C%20Kajaanintie%201619%2C%2074340%20Sukeva%2C%20Sonkaj%C3%A4rvi%2C%20Suomi"
  },
  {
    "id": "taydennys27-matkajoki-camping",
    "name": "Matkajoki Camping",
    "city": "Kuusamo",
    "region": "Pohjois-Pohjanmaa",
    "address": "Kemijärventie 59, 93600 Kuusamo",
    "website": "https://leirintaopas.fi/alueet/matkajoki-camping",
    "source": "https://leirintaopas.fi/alueet/matkajoki-camping",
    "operatorWebsite": "https://leirintaopas.fi/alueet/matkajoki-camping",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "wc",
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "wc": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-matkajoki-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Matkajoki%20Camping%2C%20Kemij%C3%A4rventie%2059%2C%2093600%20Kuusamo%2C%20Kuusamo%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Matkajoki%20Camping%2C%20Kemij%C3%A4rventie%2059%2C%2093600%20Kuusamo%2C%20Kuusamo%2C%20Suomi"
  },
  {
    "id": "taydennys27-kristalliranta",
    "name": "Kristalliranta",
    "city": "Säkylä",
    "region": "Satakunta",
    "address": "Säkyläntie 275, 27800 Säkylä",
    "website": "https://www.kristalliranta.fi/leirint%C3%A4alue",
    "source": "https://www.kristalliranta.fi/leirint%C3%A4alue",
    "operatorWebsite": "https://kristalliranta.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric"
    ],
    "services": {
      "caravan": true,
      "electric": true
    },
    "openingStatus": "yearround",
    "verifiedOpeningStatus": "yearround",
    "season": "Ympäri vuoden; palvelut voivat vaihdella.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-kristalliranta",
    "map": "https://www.google.com/maps/search/?api=1&query=Kristalliranta%2C%20S%C3%A4kyl%C3%A4ntie%20275%2C%2027800%20S%C3%A4kyl%C3%A4%2C%20S%C3%A4kyl%C3%A4%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Kristalliranta%2C%20S%C3%A4kyl%C3%A4ntie%20275%2C%2027800%20S%C3%A4kyl%C3%A4%2C%20S%C3%A4kyl%C3%A4%2C%20Suomi"
  },
  {
    "id": "taydennys27-ruokkeen-lomakyla",
    "name": "Ruokkeen Lomakylä",
    "city": "Kitee",
    "region": "Pohjois-Karjala",
    "address": "Ruokkeentie 58, 59800 Kesälahti",
    "website": "https://www.ruokkeenlomakyla.fi/karavaanareille/",
    "source": "https://www.ruokkeenlomakyla.fi/karavaanareille/",
    "operatorWebsite": "https://ruokkeenlomakyla.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "shower",
      "wc",
      "kitchen",
      "laundry"
    ],
    "services": {
      "caravan": true,
      "shower": true,
      "wc": true,
      "kitchen": true,
      "laundry": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-ruokkeen-lomakyla",
    "map": "https://www.google.com/maps/search/?api=1&query=Ruokkeen%20Lomakyl%C3%A4%2C%20Ruokkeentie%2058%2C%2059800%20Kes%C3%A4lahti%2C%20Kitee%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Ruokkeen%20Lomakyl%C3%A4%2C%20Ruokkeentie%2058%2C%2059800%20Kes%C3%A4lahti%2C%20Kitee%2C%20Suomi"
  },
  {
    "id": "taydennys27-lemmi-caravan",
    "name": "Lemmi-Caravan",
    "city": "Mynämäki",
    "region": "Varsinais-Suomi",
    "address": "Caravantie 76, 23100 Mynämäki, Suomi",
    "website": "https://leirintaopas.fi/alueet/lemmi-caravan",
    "source": "https://leirintaopas.fi/alueet/lemmi-caravan",
    "operatorWebsite": "https://facebook.com/p/Lemmi-Caravan-100063672997506/?locale=fi_FI",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "shower",
      "sauna"
    ],
    "services": {
      "caravan": true,
      "shower": true,
      "sauna": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lemmi-caravan",
    "map": "https://www.google.com/maps/search/?api=1&query=Lemmi-Caravan%2C%20Caravantie%2076%2C%2023100%20Myn%C3%A4m%C3%A4ki%2C%20Suomi%2C%20Myn%C3%A4m%C3%A4ki%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lemmi-Caravan%2C%20Caravantie%2076%2C%2023100%20Myn%C3%A4m%C3%A4ki%2C%20Suomi%2C%20Myn%C3%A4m%C3%A4ki%2C%20Suomi"
  },
  {
    "id": "taydennys27-arctic-camping",
    "name": "Arctic Camping",
    "city": "Pello",
    "region": "Lappi",
    "address": "Karpinniementie 9, 95640 Pello",
    "website": "https://leirintaopas.fi/alueet/arctic-camping",
    "source": "https://leirintaopas.fi/alueet/arctic-camping",
    "operatorWebsite": "https://arcticcamping.com",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "shower",
      "wc",
      "kitchen",
      "cottages",
      "chemical",
      "playground",
      "sauna",
      "beach"
    ],
    "services": {
      "caravan": true,
      "shower": true,
      "wc": true,
      "kitchen": true,
      "cabins": true,
      "chemical": true,
      "playground": true,
      "sauna": true,
      "beach": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-arctic-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Arctic%20Camping%2C%20Karpinniementie%209%2C%2095640%20Pello%2C%20Pello%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Arctic%20Camping%2C%20Karpinniementie%209%2C%2095640%20Pello%2C%20Pello%2C%20Suomi"
  },
  {
    "id": "taydennys27-koli-freetime",
    "name": "Koli Freetime",
    "city": "Juuka",
    "region": "Pohjois-Karjala",
    "address": "Kopravaarantie 27, 83950 Ahmovaara",
    "website": "https://kolifreetime.fi/majoitus/leirintaalue",
    "source": "https://kolifreetime.fi/majoitus/leirintaalue",
    "operatorWebsite": "https://kolifreetime.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric"
    ],
    "services": {
      "caravan": true,
      "electric": true
    },
    "openingStatus": "yearround",
    "verifiedOpeningStatus": "yearround",
    "season": "Ympärivuotinen, lyhyitä huoltotaukoja mahdollisesti.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-koli-freetime",
    "map": "https://www.google.com/maps/search/?api=1&query=Koli%20Freetime%2C%20Kopravaarantie%2027%2C%2083950%20Ahmovaara%2C%20Juuka%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Koli%20Freetime%2C%20Kopravaarantie%2027%2C%2083950%20Ahmovaara%2C%20Juuka%2C%20Suomi"
  },
  {
    "id": "taydennys27-karingsunds-resort-conference-camping",
    "name": "Käringsunds Resort & Conference – Camping",
    "city": "Eckerö",
    "region": "Ahvenanmaa",
    "address": "194 Käringsundsvägen, Eckerö 22270, Ahvenanmaa",
    "website": "https://leirintaopas.fi/ahvenanmaa/karingsundissa-on-uutta-ja-vanhaa",
    "source": "https://leirintaopas.fi/ahvenanmaa/karingsundissa-on-uutta-ja-vanhaa",
    "operatorWebsite": "https://karingsund.ax/fi/majoitus/camping",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "wc",
      "shower"
    ],
    "services": {
      "caravan": true,
      "wc": true,
      "shower": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-karingsunds-resort-conference-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=K%C3%A4ringsunds%20Resort%20%26%20Conference%20%E2%80%93%20Camping%2C%20194%20K%C3%A4ringsundsv%C3%A4gen%2C%20Ecker%C3%B6%2022270%2C%20Ahvenanmaa%2C%20Ecker%C3%B6%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=K%C3%A4ringsunds%20Resort%20%26%20Conference%20%E2%80%93%20Camping%2C%20194%20K%C3%A4ringsundsv%C3%A4gen%2C%20Ecker%C3%B6%2022270%2C%20Ahvenanmaa%2C%20Ecker%C3%B6%2C%20Suomi"
  },
  {
    "id": "taydennys27-merenkurkun-camping",
    "name": "Merenkurkun Camping",
    "city": "Mustasaari",
    "region": "Pohjanmaa",
    "address": "Raippaluodontie 1089, 65800, Mustasaari",
    "website": "https://www.merenkurkuncamping.fi/",
    "source": "https://www.merenkurkuncamping.fi/",
    "operatorWebsite": "https://merenkurkuncamping.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "sauna",
      "wc",
      "shower",
      "kitchen"
    ],
    "services": {
      "caravan": true,
      "sauna": true,
      "wc": true,
      "shower": true,
      "kitchen": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-merenkurkun-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Merenkurkun%20Camping%2C%20Raippaluodontie%201089%2C%2065800%2C%20Mustasaari%2C%20Mustasaari%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Merenkurkun%20Camping%2C%20Raippaluodontie%201089%2C%2065800%2C%20Mustasaari%2C%20Mustasaari%2C%20Suomi"
  },
  {
    "id": "taydennys27-hellnas-marina-voyri",
    "name": "Hellnäs Marina Vöyri",
    "city": "Vöyri",
    "region": "Pohjanmaa",
    "address": "Hamnvägen 15, 66710, Vöyri",
    "website": "https://hellnasmarina.com/fi/matkailuauto-asuntovaunu",
    "source": "https://hellnasmarina.com/fi/matkailuauto-asuntovaunu",
    "operatorWebsite": "https://www.hellnasmarina.com/",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "water",
      "chemical",
      "greywater",
      "shower",
      "wc",
      "kitchen",
      "sauna",
      "laundry"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "water": true,
      "chemical": true,
      "greywater": true,
      "shower": true,
      "wc": true,
      "kitchen": true,
      "sauna": true,
      "laundry": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-hellnas-marina-voyri",
    "map": "https://www.google.com/maps/search/?api=1&query=Helln%C3%A4s%20Marina%20V%C3%B6yri%2C%20Hamnv%C3%A4gen%2015%2C%2066710%2C%20V%C3%B6yri%2C%20V%C3%B6yri%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Helln%C3%A4s%20Marina%20V%C3%B6yri%2C%20Hamnv%C3%A4gen%2015%2C%2066710%2C%20V%C3%B6yri%2C%20V%C3%B6yri%2C%20Suomi"
  },
  {
    "id": "taydennys27-juthbacka-camping",
    "name": "Juthbacka Camping",
    "city": "Uusikaarlepyy",
    "region": "Pohjanmaa",
    "address": "Juthasvägen 34, 66900, Uusikaarlepyy",
    "website": "https://www.juthbacka.fi/fi/camping",
    "source": "https://www.juthbacka.fi/fi/camping",
    "operatorWebsite": "https://juthbacka.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [],
    "services": {
      "caravan": true
    },
    "openingStatus": "seasonal",
    "verifiedOpeningStatus": "seasonal",
    "season": "Kausiluonteinen; tarkista tarkat päivät.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-juthbacka-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Juthbacka%20Camping%2C%20Juthasv%C3%A4gen%2034%2C%2066900%2C%20Uusikaarlepyy%2C%20Uusikaarlepyy%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Juthbacka%20Camping%2C%20Juthasv%C3%A4gen%2034%2C%2066900%2C%20Uusikaarlepyy%2C%20Uusikaarlepyy%2C%20Suomi"
  },
  {
    "id": "taydennys27-camping-koli-merilanranta",
    "name": "Camping Koli Merilänranta",
    "city": "Lieksa",
    "region": "Pohjois-Karjala",
    "address": "Hiekkaniementie 12, 83960, Lieksa",
    "website": "https://timitra.joikubooking.com/fi/majoitus/1708",
    "source": "https://timitra.joikubooking.com/fi/majoitus/1708",
    "operatorWebsite": "https://timitra.joikubooking.com/fi/majoitus/1708",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "sauna",
      "shower",
      "wc",
      "kitchen",
      "playground",
      "beach"
    ],
    "services": {
      "caravan": true,
      "sauna": true,
      "shower": true,
      "wc": true,
      "kitchen": true,
      "playground": true,
      "beach": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-camping-koli-merilanranta",
    "map": "https://www.google.com/maps/search/?api=1&query=Camping%20Koli%20Meril%C3%A4nranta%2C%20Hiekkaniementie%2012%2C%2083960%2C%20Lieksa%2C%20Lieksa%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Camping%20Koli%20Meril%C3%A4nranta%2C%20Hiekkaniementie%2012%2C%2083960%2C%20Lieksa%2C%20Lieksa%2C%20Suomi"
  },
  {
    "id": "taydennys27-pyhatunturin-kotakyla-lomakeskus-lapin-orava",
    "name": "Pyhätunturin Kotakylä / Lomakeskus Lapin Orava",
    "city": "Pelkosenniemi",
    "region": "Lappi",
    "address": "Pyhäntie 1254, 98530, Pelkosenniemi",
    "website": "https://camping.fi/leirintaalueet-ja-lomakylat/pyhatunturin-kotakyla-lomakeskus-lapin-orava/",
    "source": "https://camping.fi/leirintaalueet-ja-lomakylat/pyhatunturin-kotakyla-lomakeskus-lapin-orava/",
    "operatorWebsite": "http://www.lapinorava.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "cafe",
      "playground",
      "sauna",
      "beach"
    ],
    "services": {
      "caravan": true,
      "food": true,
      "playground": true,
      "sauna": true,
      "beach": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-pyhatunturin-kotakyla-lomakeskus-lapin-orava",
    "map": "https://www.google.com/maps/search/?api=1&query=Pyh%C3%A4tunturin%20Kotakyl%C3%A4%20%2F%20Lomakeskus%20Lapin%20Orava%2C%20Pyh%C3%A4ntie%201254%2C%2098530%2C%20Pelkosenniemi%2C%20Pelkosenniemi%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Pyh%C3%A4tunturin%20Kotakyl%C3%A4%20%2F%20Lomakeskus%20Lapin%20Orava%2C%20Pyh%C3%A4ntie%201254%2C%2098530%2C%20Pelkosenniemi%2C%20Pelkosenniemi%2C%20Suomi"
  },
  {
    "id": "taydennys27-rantapirtti",
    "name": "Rantapirtti",
    "city": "Jämsä",
    "region": "Keski-Suomi",
    "address": "Petäjävedentie 448, 42440, Jämsä",
    "website": "https://camping.fi/leirintaalueet-ja-lomakylat/rantapirtti/",
    "source": "https://camping.fi/leirintaalueet-ja-lomakylat/rantapirtti/",
    "operatorWebsite": "http://www.kp-rantapirtti.fi",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "cafe",
      "playground",
      "sauna",
      "beach",
      "shower",
      "wc",
      "cottages"
    ],
    "services": {
      "caravan": true,
      "food": true,
      "playground": true,
      "sauna": true,
      "beach": true,
      "shower": true,
      "wc": true,
      "cabins": true
    },
    "openingStatus": "seasonal",
    "verifiedOpeningStatus": "seasonal",
    "season": "Kausiluonteinen; tarkista tarkat päivät.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-rantapirtti",
    "map": "https://www.google.com/maps/search/?api=1&query=Rantapirtti%2C%20Pet%C3%A4j%C3%A4vedentie%20448%2C%2042440%2C%20J%C3%A4ms%C3%A4%2C%20J%C3%A4ms%C3%A4%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Rantapirtti%2C%20Pet%C3%A4j%C3%A4vedentie%20448%2C%2042440%2C%20J%C3%A4ms%C3%A4%2C%20J%C3%A4ms%C3%A4%2C%20Suomi"
  },
  {
    "id": "taydennys27-peurasuvanto-mokit-camping",
    "name": "Peurasuvanto Mökit & Camping",
    "city": "Sodankylä",
    "region": "Lappi",
    "address": "Ivalontie 5086, 99600 Sodankylä",
    "website": "https://peurasuvanto.fi/huone/caravan/",
    "source": "https://peurasuvanto.fi/huone/caravan/",
    "operatorWebsite": "https://peurasuvanto.fi/huone/caravan/",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "shower",
      "sauna",
      "cottages"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "shower": true,
      "sauna": true,
      "cabins": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-peurasuvanto-mokit-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Peurasuvanto%20M%C3%B6kit%20%26%20Camping%2C%20Ivalontie%205086%2C%2099600%20Sodankyl%C3%A4%2C%20Sodankyl%C3%A4%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Peurasuvanto%20M%C3%B6kit%20%26%20Camping%2C%20Ivalontie%205086%2C%2099600%20Sodankyl%C3%A4%2C%20Sodankyl%C3%A4%2C%20Suomi"
  },
  {
    "id": "taydennys27-lomamaja-pekonen-camping",
    "name": "Lomamaja Pekonen Camping",
    "city": "Muonio",
    "region": "Lappi",
    "address": "Lahenrannantie 10, 99300 Muonio",
    "website": "https://lomamajapekonen.fi/fi_FI/caravan-paikka",
    "source": "https://lomamajapekonen.fi/fi_FI/caravan-paikka",
    "operatorWebsite": "https://lomamajapekonen.fi/fi_FI/caravan-paikka",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "sauna",
      "shower",
      "wc",
      "beach"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "sauna": true,
      "shower": true,
      "wc": true,
      "beach": true
    },
    "openingStatus": "seasonal",
    "verifiedOpeningStatus": "seasonal",
    "season": "Kesäkausi 1.6.–30.9. toimijan tietojen mukaan.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lomamaja-pekonen-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Lomamaja%20Pekonen%20Camping%2C%20Lahenrannantie%2010%2C%2099300%20Muonio%2C%20Muonio%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lomamaja%20Pekonen%20Camping%2C%20Lahenrannantie%2010%2C%2099300%20Muonio%2C%20Muonio%2C%20Suomi"
  },
  {
    "id": "taydennys27-arctic-river-resort-camping",
    "name": "Arctic River Resort Camping",
    "city": "Inari",
    "region": "Lappi",
    "address": "Näverniementie 17, 99800 Ivalo",
    "website": "https://www.huts.fi/suomi/lappi/inari/matkaparkit/arctic-river-resort-inari",
    "source": "https://www.huts.fi/suomi/lappi/inari/matkaparkit/arctic-river-resort-inari",
    "operatorWebsite": "https://www.arcticriverresort.fi/",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "electric",
      "cottages",
      "shower",
      "wc",
      "kitchen",
      "chemical",
      "greywater",
      "water",
      "laundry",
      "sauna",
      "cafe"
    ],
    "services": {
      "caravan": true,
      "electric": true,
      "cabins": true,
      "shower": true,
      "wc": true,
      "kitchen": true,
      "chemical": true,
      "greywater": true,
      "water": true,
      "laundry": true,
      "sauna": true,
      "food": true
    },
    "openingStatus": "yearround",
    "verifiedOpeningStatus": "yearround",
    "season": "Ympäri vuoden; palvelut voivat vaihdella.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-arctic-river-resort-camping",
    "map": "https://www.google.com/maps/search/?api=1&query=Arctic%20River%20Resort%20Camping%2C%20N%C3%A4verniementie%2017%2C%2099800%20Ivalo%2C%20Inari%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Arctic%20River%20Resort%20Camping%2C%20N%C3%A4verniementie%2017%2C%2099800%20Ivalo%2C%20Inari%2C%20Suomi"
  },
  {
    "id": "taydennys27-lemmenjoki-camping-lemmenjoen-lumo",
    "name": "Lemmenjoki Camping – Lemmenjoen Lumo",
    "city": "Inari",
    "region": "Lappi",
    "address": "Lemmenjoentie 1020, 99885 Lemmenjoki",
    "website": "https://lemmenjoenmatkailu.com/en/majoitus.html",
    "source": "https://lemmenjoenmatkailu.com/en/majoitus.html",
    "operatorWebsite": "https://lemmenjoenmatkailu.com/fi/",
    "type": "camping",
    "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
    "verifiedServices": [
      "sauna",
      "cottages",
      "cafe"
    ],
    "services": {
      "caravan": true,
      "sauna": true,
      "cabins": true,
      "food": true
    },
    "openingStatus": "unknown",
    "verifiedOpeningStatus": "unknown",
    "season": "Tarkista aukiolo kohteelta.",
    "checked": "2026-12-30",
    "url": "leirintakohde-v274.html?kohde=taydennys27-lemmenjoki-camping-lemmenjoen-lumo",
    "map": "https://www.google.com/maps/search/?api=1&query=Lemmenjoki%20Camping%20%E2%80%93%20Lemmenjoen%20Lumo%2C%20Lemmenjoentie%201020%2C%2099885%20Lemmenjoki%2C%20Inari%2C%20Suomi",
    "navigate": "https://www.google.com/maps/dir/?api=1&destination=Lemmenjoki%20Camping%20%E2%80%93%20Lemmenjoen%20Lumo%2C%20Lemmenjoentie%201020%2C%2099885%20Lemmenjoki%2C%20Inari%2C%20Suomi"
  },
  {
  "id": "taydennys27-camping-kiviniemi",
  "name": "Camping Kiviniemi",
  "city": "Kangasniemi",
  "region": "Etelä-Savo",
  "address": "Kiviniementie 5, 51200 Kangasniemi",
  "website": "https://campingkiviniemi.fi/Camping/",
  "source": "https://campingkiviniemi.fi/Camping/",
  "operatorWebsite": "https://campingkiviniemi.fi/Camping/",
  "type": "camping",
  "description": "Leirintäalue tai caravanalue. Tarkista aukiolo, saatavuus ja palvelut ennen saapumista.",
  "verifiedServices": [
    "electric",
    "shower",
    "wc",
    "kitchen",
    "water",
    "cafe",
    "beach",
    "cottages"
  ],
  "services": {
    "caravan": true,
    "electric": true,
    "shower": true,
    "wc": true,
    "kitchen": true,
    "water": true,
    "food": true,
    "beach": true,
    "cabins": true
  },
  "openingStatus": "seasonal",
  "verifiedOpeningStatus": "seasonal",
  "season": "Avataan viimeistään 1.5.2027",
  "checked": "2026-12-30",
  "url": "leirintakohde-v274.html?kohde=taydennys27-camping-kiviniemi",
  "map": "https://www.google.com/maps/search/?api=1&query=Camping%20Kiviniemi%2C%20Kiviniementie%205%2C%2051200%20Kangasniemi%2C%20Kangasniemi%2C%20Suomi",
  "navigate": "https://www.google.com/maps/dir/?api=1&destination=Camping%20Kiviniemi%2C%20Kiviniementie%205%2C%2051200%20Kangasniemi%2C%20Kangasniemi%2C%20Suomi",
  "openingSource": "https://campingkiviniemi.fi/",
  "openingChecked": "2026-12-31"
}
];
const townPaths={"Eckerö":"eckero.html","Enontekiö":"enontekio.html","Haapavesi":"haapavesi.html","Hamina":"hamina.html","Hankasalmi":"hankasalmi.html","Hartola":"hartola.html","Ii":"ii.html","Inari":"inari.html","Juuka":"juuka.html","Jämsä":"jamsa.html","Kangasniemi":"kangasniemi.html","Kauhajoki":"kauhajoki.html","Kauhava":"kauhava.html","Kaustinen":"kaustinen.html","Keitele":"keitele.html","Kemi":"kemi.html","Keminmaa":"keminmaa.html","Kemiönsaari":"kemionsaari.html","Kitee":"kitee.html","Kittilä":"kittila.html","Konnevesi":"konnevesi.html","Kouvola":"kouvola.html","Kristiinankaupunki":"kristiinankaupunki.html","Kuopio":"kuopio.html","Kuusamo":"kuusamo.html","Kökar":"kokar.html","Lappajärvi":"lappajarvi.html","Lieksa":"lieksa.html","Lohja":"lohja.html","Mikkeli":"mikkeli.html","Muonio":"muonio.html","Mustasaari":"mustasaari.html","Mynämäki":"mynamaki.html","Naantali":"naantali.html","Outokumpu":"outokumpu.html","Parainen":"parainen.html","Parikkala":"parikkala.html","Parkano":"parkano.html","Pelkosenniemi":"pelkosenniemi.html","Pello":"pello.html","Pieksämäki":"pieksamaki.html","Pietarsaari":"pietarsaari.html","Posio":"posio.html","Pudasjärvi":"pudasjarvi.html","Puumala":"puumala.html","Pyhäjärvi":"pyhajarvi.html","Raahe":"raahe.html","Rantasalmi":"rantasalmi.html","Ranua":"ranua.html","Riihimäki":"riihimaki.html","Rovaniemi":"rovaniemi.html","Saarijärvi":"saarijarvi.html","Salo":"salo.html","Savitaipale":"savitaipale.html","Savonlinna":"savonlinna.html","Sievi":"sievi.html","Siikainen":"siikainen.html","Simo":"simo.html","Sodankylä":"sodankyla.html","Somero":"somero.html","Sonkajärvi":"sonkajarvi.html","Sund":"sund.html","Suonenjoki":"suonenjoki.html","Säkylä":"sakyla.html","Utsjoki":"utsjoki.html","Uusikaarlepyy":"uusikaarlepyy.html","Vaala":"vaala.html","Valkeakoski":"valkeakoski.html","Vimpeli":"vimpeli.html","Vårdö":"vardo.html","Vöyri":"voyri.html","Ylitornio":"ylitornio.html"};
const duplicateIds=[["v265-sf-caravan-hiilimutka","guide-2026-hiilimutka"],["v265-sfc-hopeapera","guide-2026-hopeapera"],["sfc-v292-hameenhelmi","guide-2026-hameenhelmi"],["sfc-v292-valasranta","opas26-valasranta"],["sfc-v292-vankkuri-vehmas","opas26-vankkurivehmas"],["sfc-v292-vantaan-talli","opas26-vantaantalli"],["guide-2026c-vilppulankoskencaravanalue","opas26-vilppulankoskencaravanalue"],["guide-2026c-vuokatinranta","opas26-vuokatinranta"],["guide-2026c-campingvuotso","opas26-campingvuotso"],["guide-2026c-campingwanhamannila","opas26-campingwanhamannila"],["guide-2026c-yllaksenykkoscaravan","opas26-yllaksenykkoscaravan"]];
const normalize=s=>String(s||'').toLocaleLowerCase('fi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'');
const list=window.caravanPlaces;
if(Array.isArray(list)){
  // Kuntanimet eivät saa olla postitoimipaikkoja. Yhdistä vain varmasti samat kohteet.
  for(const [keep,drop] of duplicateIds){
    const first=list.find(p=>p.id===keep), ix=list.findIndex(p=>p.id===drop);
    if(!first||ix<0)continue;
    const second=list[ix];
    first.aliases=[...new Set([...(first.aliases||[]),second.name,...(second.aliases||[])])];
    for(const field of ['guideSource','guideDetails2026','website','address','map','navigate']){
      if(!first[field]&&second[field])first[field]=second[field];
    }
    first.verifiedServices=[...new Set([...(first.verifiedServices||[]),...(second.verifiedServices||[])])];
    list.splice(ix,1);
  }
  const north=list.find(p=>p.id==='guide-2026-northsideadventures');
  if(north){north.aliases=[...new Set([...(north.aliases||[]),north.name,'KaksCaravan'])];north.name='KaksCaravan / NorthSide Adventures';north.address='Ivalontie 11776, 99830 Sodankylä';}
  const kasnas=list.find(p=>p.id==='guide-2026-kaspascaravan');
  if(kasnas){kasnas.aliases=[...new Set([...(kasnas.aliases||[]),kasnas.name])];kasnas.name='Kasnäs Caravan';}
  for(const row of rows){
    if(!list.some(p=>p.id===row.id))list.push(row);
    (window.municipalityRegions||(window.municipalityRegions={}))[row.city]=row.region;
    (window.siteMunicipalities||(window.siteMunicipalities={}))[row.city]=townPaths[row.city];
  }
  // Valikot alustuvat ennen viimeistä tietotiedostoa. Varmista myös suora kuntalinkki,
  // jos kunta ei aiemmin ollut valikossa.
  if(typeof document!=='undefined'&&typeof location!=='undefined'){
    const townParam=new URLSearchParams(location.search).get('kunta');
    const regionSelect=document.getElementById('region'),townSelect=document.getElementById('municipality');
    if(townParam&&townPaths[townParam]&&regionSelect&&townSelect){
      regionSelect.value=window.municipalityRegions[townParam];
      window.msRefreshStayFilters?.();
      if([...townSelect.options].some(o=>o.value===townParam)){
        townSelect.value=townParam;window.msRefreshStayFilters?.();
      }
    }else window.msRefreshStayFilters?.();
  }else window.msRefreshStayFilters?.();
}
window.msCamping2027={rows,townPaths};
if(typeof document==='undefined')return;
const script=document.currentScript;
if(!script?.hasAttribute('data-town'))return;
const town=script.dataset.town||new URLSearchParams(location.search).get('kunta');
const matches=rows.filter(p=>p.city===town).sort((a,b)=>a.name.localeCompare(b.name,'fi'));
if(!town||!matches.length)return;
const townUrl='leirintaalueet.html?kunta='+encodeURIComponent(town);
function init(){
  const main=document.querySelector('main');
  if(!main||main.querySelector('[data-ms-camping27]'))return;
  // Myös vanhat maakuntaan tai koko Suomeen johtaneet yöpymislinkit rajataan tähän kuntaan.
  for(const a of main.querySelectorAll('a[href]')){
    const href=a.getAttribute('href')||'';
    if(/^leirintaalueet\.html(?:\?maakunta=[^#]*)?$/.test(href)||href==='yopyminen.html')a.href=townUrl;
    if(href==='matkaparkit.html')a.href=townUrl+'&tyyppi=park';
  }
  const target=main.querySelector('#caravan, #yopyminen, #karavaanarille, #lap281-caravan, #stay')||[...main.querySelectorAll('section')].find(e=>/^(?:🚐\s*|🏕️\s*)?(?:Karavaanarille|Leirintäalueet|Matkaparkit)/i.test(e.querySelector('h2')?.textContent||''));
  const box=document.createElement('section');box.dataset.msCamping27='1';
  box.style.cssText='display:block;margin:16px 0;padding:16px;border:1px solid #d5e5da;background:#f6faf7;border-radius:14px;color:#23483a;min-width:0';
  const hd=document.createElement(target?'h3':'h2');hd.textContent='🚐 Leirintäalueet';hd.style.cssText='margin:0 0 10px;font-size:1.15rem';box.append(hd);
  const existing=target||main;
  const headings=[...existing.querySelectorAll('h2,h3,h4,b,strong')].map(e=>normalize(e.textContent)).filter(n=>n.length>=8);
  const existingLinks=[...existing.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')||'');
  const same=(p)=>{const n=normalize(p.name),a=normalize((p.address||'').split(',')[0]);return headings.some(h=>h===n||(h.length>=9&&n.includes(h))||(n.length>=9&&h.includes(n)))||existingLinks.includes(p.url)||(a.length>=12&&normalize(existing.textContent).includes(a));};
  const items=matches.filter(p=>!same(p));
  for(const p of items){
    const a=document.createElement('a');a.href=p.url;a.style.cssText='display:block;background:white;padding:12px;margin:8px 0;border:1px solid #dce8df;border-radius:10px;color:#175744;text-decoration:none;overflow-wrap:anywhere';
    const name=document.createElement('strong');name.textContent=p.name;
    const address=document.createElement('span');address.style.cssText='display:block;margin-top:3px;font-size:.88rem;color:#526b60';address.textContent=p.address;
    a.append(name,address);box.append(a);
  }
  if(target&&items.length){
    const heading=target.querySelector('h2,summary');
    if(heading&&/ · \d+(?: kohdetta)?$/.test(heading.textContent))heading.textContent=heading.textContent.replace(/ · \d+(?: kohdetta)?$/,'');
    for(const e of target.querySelectorAll('.alert'))if(/ei tähän koosteeseen lisätty|ei (?:ole|löytynyt) vahvistettuja/i.test(e.textContent))e.remove();
  }
  const link=document.createElement('a');link.href=townUrl;link.textContent='Kaikki kunnan leirintäalueet ja matkaparkit →';link.style.cssText='display:block;padding:12px;margin-top:10px;border-radius:10px;background:#dfeee4;color:#175744;font-weight:750;text-decoration:none';box.append(link);
  if(target)target.append(box);
  else {const quick=main.querySelector('.ms375-quick,.quick,.qnav,.cards');if(quick)quick.insertAdjacentElement('afterend',box);else (main.querySelector('.v253-towncard')||main).append(box);}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,0),{once:true});else setTimeout(init,0);
})();