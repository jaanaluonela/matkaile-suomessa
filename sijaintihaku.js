window.msSijaintihaku = {
  distance(origin, place) {
    const {lat, lon} = place || {};
    if (lat == null || lon == null || lat === '' || lon === ''
        || !Number.isFinite(Number(lat)) || !Number.isFinite(Number(lon))) return Infinity;
    const radians = degrees => degrees * Math.PI / 180;
    const a = Math.sin(radians(lat - origin.latitude) / 2) ** 2
      + Math.cos(radians(origin.latitude)) * Math.cos(radians(lat))
      * Math.sin(radians(lon - origin.longitude) / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(Math.min(1, a)));
  },
  bind(button, onChange) {
    const status = button.nextElementSibling;
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') {
        button.setAttribute('aria-pressed', 'false');
        status.textContent = '';
        onChange(null);
        return;
      }
      if (!navigator.geolocation) {
        status.textContent = 'Sijaintia ei voi hakea tällä laitteella.';
        return;
      }
      button.disabled = true;
      status.textContent = 'Haetaan sijaintiasi…';
      navigator.geolocation.getCurrentPosition(({coords}) => {
        button.disabled = false;
        button.setAttribute('aria-pressed', 'true');
        status.textContent = 'Kohteet on järjestetty linnuntie-etäisyyden mukaan.';
        onChange(coords);
      }, error => {
        button.disabled = false;
        status.textContent = error.code === 1
          ? 'Salli sijainnin käyttö selaimen asetuksissa.'
          : 'Sijaintia ei saatu. Yritä uudelleen.';
      }, {timeout: 15000, maximumAge: 60000});
    });
  }
};
