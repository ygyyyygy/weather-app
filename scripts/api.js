
const OPEN_WEATHER_API_KEY = '08fc39fa7166a354dbcd0fc470a0ce1b';
const OPEN_WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

function buildWeatherUrl(lat, lon) {
  const params = new URLSearchParams({
    lat: String(lat),
    lon: String(lon),
    appid: OPEN_WEATHER_API_KEY,
    units: 'metric',
    lang: 'ru'
  });

  return `${OPEN_WEATHER_BASE_URL}?${params.toString()}`;
}

async function loadWeatherByCoords(lat, lon) {
  const url = buildWeatherUrl(lat, lon);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Не удалось получить погоду. Проверьте ключ API или координаты.');
  }

  const data = await response.json();

  return {
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    windSpeed: data.wind.speed,
    description: data.weather[0].description,
    iconCode: data.weather[0].icon,
    conditionId: data.weather[0].id,
    cityName: data.name
  };
}