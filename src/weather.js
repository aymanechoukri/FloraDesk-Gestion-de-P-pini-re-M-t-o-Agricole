const URL1 = "https://geocoding-api.open-meteo.com/v1/search";
const URL2 = "https://api.open-meteo.com/v1/forecast";

export async function fetchGeocoding(city) {
    try {
        const res = await fetch(`${URL1}?name=${city}&count=1&language=fr&format=json`);
        if(!res.ok) {
            throw new Error(`Data Introvable: ${res.status}`);
        }

        const data = await res.json();
        return data.results?.[0] || null

    }catch (err) {
        console.error(err);
        return null
    }
}

export async function featchWeather(latitude, longitude) {
    try {
        const res = await fetch(`${URL2}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`);
         if(!res.ok) {
            throw new Error(`Data not found: ${res.status}`);
         }
         const data = await res.json();
         return data || null;
    } catch(err) {
        console.error(err);
        return null;
    }
}

