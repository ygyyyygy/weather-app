const YANDEX_STATIC_BASE_URL = 'https://static-maps.yandex.ru/1.x/';
const YANDEX_API_KEY = '';
const mapPoints = [];

let currentZoom = 5;
const MIN_ZOOM = 2;
const MAX_ZOOM = 17;

function buildYandexStaticUrl(points, zoom) {
  const defaultLat = 56.85;
  const defaultLon = 60.61;
  const lastPoint = points[points.length - 1] || { lat: defaultLat, lon: defaultLon };
  const center = `${lastPoint.lon},${lastPoint.lat}`;

  const ptValue = points
    .map((p) => `${p.lon},${p.lat},pm2rdm`)
    .join('~');

  const params = new URLSearchParams({
    ll: center,
    z: String(zoom),
    size: '650,360',
    l: 'map',
    pt: ptValue || `${center},pm2rdm`
  });

  if (YANDEX_API_KEY) {
    params.set('key', YANDEX_API_KEY);
  }

  return `${YANDEX_STATIC_BASE_URL}?${params.toString()}`;
}

function redrawStaticMap() {
  const img = document.getElementById('map-image');
  if (!img) return;
  img.src = buildYandexStaticUrl(mapPoints, currentZoom);
  img.alt = `Карта, всего точек: ${mapPoints.length}, зум: ${currentZoom}`;
}

function updateStaticMap(lat, lon) {
  mapPoints.push({ lat, lon });
  redrawStaticMap();
}

function initStaticMap() {
  const zoomInBtn = document.getElementById('zoom-in');
  const zoomOutBtn = document.getElementById('zoom-out');

  if (zoomInBtn && zoomOutBtn) {
    zoomInBtn.addEventListener('click', () => {
      if (currentZoom < MAX_ZOOM) {
        currentZoom += 1;
        redrawStaticMap();
      }
    });

    zoomOutBtn.addEventListener('click', () => {
      if (currentZoom > MIN_ZOOM) {
        currentZoom -= 1;
        redrawStaticMap();
      }
    });
  }

  redrawStaticMap();
}