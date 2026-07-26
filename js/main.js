// Menú mobile
const nav = document.querySelector('.nav-institucional');
const btnMenu = document.getElementById('btnMenu');

if (btnMenu && nav) {
  btnMenu.addEventListener('click', () => {
    const abierto = nav.getAttribute('data-abierto') === 'true';
    nav.setAttribute('data-abierto', String(!abierto));
    btnMenu.setAttribute('aria-expanded', String(!abierto));
  });
}

// Buscador de cercanía (simulado, reemplazar por integración real de geolocalización)
const formBuscador = document.getElementById('formBuscador');
const btnGeo = document.getElementById('btnGeo');

if (formBuscador) {
  formBuscador.addEventListener('submit', (e) => {
    e.preventDefault();
    document.querySelector('.seccion-mapa-cercania__resultado')
      .scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

if (btnGeo) {
  btnGeo.addEventListener('click', () => {
    if (!navigator.geolocation) {
      alert('Tu navegador no soporta geolocalización.');
      return;
    }
    btnGeo.textContent = 'Buscando ubicación…';
    navigator.geolocation.getCurrentPosition(
      () => {
        btnGeo.textContent = 'Ubicación detectada';
        document.querySelector('.seccion-mapa-cercania__resultado')
          .scrollIntoView({ behavior: 'smooth', block: 'center' });
      },
      () => {
        btnGeo.textContent = 'No se pudo obtener la ubicación';
      }
    );
  });
}
