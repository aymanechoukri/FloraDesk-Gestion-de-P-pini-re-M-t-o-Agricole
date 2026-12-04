export function getLocalStorage() {
  const data = localStorage.getItem("plants");

  return data ? JSON.parse(data) : [];
}

export function saveLocalStorage(plants) {
  localStorage.setItem("plants", JSON.stringify(plants));
}

export function getLocalStorageWeather() {
  const time = 1 * 60 * 1000;
  const getData = localStorage.getItem("weather");
  if (!getData) return null;
  const data = JSON.parse(getData);
  if (Date.now() - data.date > time) return null;
  return data.weather;
}

export function saveLocalStorageWeather(weather) {
  localStorage.setItem(
    "weather",
    JSON.stringify({ date: Date.now(), weather }),
  );
}

export function getLocalStorageWeather2() {
  const time = 1 * 60 * 1000;
  const getData = localStorage.getItem("cordonnes");
  if (!getData) return null;

  const data = JSON.parse(getData);
  if (Date.now() - data.date > time) return null;
  return data.weather;
}

export function saveLocalStorageWeather2(weather) {
  localStorage.setItem(
    "cordonnes",
    JSON.stringify({ date: Date.now(), weather }),
  );
}
