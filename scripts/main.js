(function initApp() {
  const widgetsContainer = document.getElementById('widgets-container');
  const addWidgetBtn = document.getElementById('add-widget-btn');
  let widgetCounter = 0;

  initStaticMap();

  async function handleWeatherRequest(latValue, lonValue, resultContainer, errorElement) {
    const trimmedLat = latValue.trim();
    const trimmedLon = lonValue.trim();

    if (!trimmedLat && !trimmedLon) {
      const lat = 56.85;
      const lon = 60.61;
      await loadAndRenderWeather(lat, lon, resultContainer, errorElement);
      return;
    }

    if (!trimmedLat || !trimmedLon) {
      showError(errorElement, 'Введите и широту, и долготу.');
      return;
    }

    const validation = validateCoords(trimmedLat, trimmedLon);
    if (!validation.ok) {
      showError(errorElement, validation.message);
      return;
    }

    await loadAndRenderWeather(validation.lat, validation.lon, resultContainer, errorElement);
  }

  async function loadAndRenderWeather(lat, lon, resultContainer, errorElement) {
    try {
      const weather = await loadWeatherByCoords(lat, lon);
      renderWeather(resultContainer, weather);
      updateStaticMap(lat, lon);
    } catch (error) {
      showError(errorElement, error.message);
      resultContainer.innerHTML = '';
    }
  }

  function attachWidgetLogic(widgetElement) {
    const form = widgetElement.querySelector('.widget__form');
    const latInput = form.elements.lat;
    const lonInput = form.elements.lon;
    const errorElement = widgetElement.querySelector('.widget__error');
    const resultContainer = widgetElement.querySelector('.widget__result');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      clearError(errorElement);
      await handleWeatherRequest(latInput.value, lonInput.value, resultContainer, errorElement);
    });
  }

  function addWidget() {
    widgetCounter += 1;
    const widget = createWidgetElement(widgetCounter);
    widgetsContainer.appendChild(widget);
    attachWidgetLogic(widget);
  }

  addWidget();

  addWidgetBtn.addEventListener('click', () => {
    addWidget();
  });
})();
