function createWeatherIconUrl(iconCode) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

function selectTempEmoji(temperature) {
  if (temperature <= -25) return '🥶🧊';
  if (temperature <= -15) return '🧤😬';
  if (temperature <= -5)  return '🧣☃️';
  if (temperature <= 0)   return '🧥🙂';
  if (temperature <= 5)   return '☁️😐'; 
  if (temperature <= 10)  return '🌦️🙂';
  if (temperature <= 18)  return '😎';
  return '🥵???';
}

function renderWeather(container, weather) {
  container.innerHTML = '';

  const root = document.createElement('div');
  root.className = 'weather';

  const icon = document.createElement('img');
  icon.className = 'weather__icon';
  icon.alt = weather.description;
  icon.src = createWeatherIconUrl(weather.iconCode);

  const textBlock = document.createElement('div');

  const mainRow = document.createElement('div');
  const emoji = selectTempEmoji(weather.temperature);
  mainRow.className = 'weather__main';
  mainRow.textContent = `${weather.temperature}° ${emoji}`;

  const descriptionRow = document.createElement('div');
  descriptionRow.textContent = weather.description;

  const detailsRow = document.createElement('div');
  detailsRow.className = 'weather__details';
  const feels = `Ощущается как ${weather.feelsLike}°`;
  const wind = `ветер ${weather.windSpeed} м/с`;
  const place = weather.cityName ? ` · ${weather.cityName}` : '';
  detailsRow.textContent = `${feels}, ${wind}${place}`;

  textBlock.appendChild(mainRow);
  textBlock.appendChild(descriptionRow);
  textBlock.appendChild(detailsRow);

  root.appendChild(icon);
  root.appendChild(textBlock);

  container.appendChild(root);
}

function showError(messageElement, text) {
  messageElement.textContent = text;
}

function clearError(messageElement) {
  messageElement.textContent = '';
}

function createWidgetElement(id) {
  const section = document.createElement('section');
  section.className = 'widget';
  section.dataset.widgetId = id;
  section.innerHTML = `
    <form class="widget__form">
      <label class="field">
        <span class="field__label">Широта</span>
        <input class="field__input" type="text" name="lat" placeholder="56.85">
      </label>
      <label class="field">
        <span class="field__label">Долгота</span>
        <input class="field__input" type="text" name="lon" placeholder="60.61">
      </label>
      <button type="submit" class="button button_primary widget__submit">Показать</button>
      <p class="widget__error"></p>
    </form>
    <div class="widget__result"></div>
  `;

  return section;
}