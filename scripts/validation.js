function parseCoordinate(value) {
  const trimmed = value.trim().replace(',', '.');
  const number = Number(trimmed);
  if (!Number.isFinite(number)) {
    return null;
  }
  return number;
}

function isValidLatitude(lat) {
  return lat >= -90 && lat <= 90;
}

function isValidLongitude(lon) {
  return lon >= -180 && lon <= 180;
}

function validateCoords(latRaw, lonRaw) {
  const lat = parseCoordinate(latRaw);
  const lon = parseCoordinate(lonRaw);

  if (lat === null || lon === null) {
    return { ok: false, message: 'Введите числа для широты и долготы.' };
  }

  if (!isValidLatitude(lat)) {
    return { ok: false, message: 'Широта должна быть от -90 до 90.' };
  }

  if (!isValidLongitude(lon)) {
    return { ok: false, message: 'Долгота должна быть от -180 до 180.' };
  }

  return { ok: true, lat, lon };
}