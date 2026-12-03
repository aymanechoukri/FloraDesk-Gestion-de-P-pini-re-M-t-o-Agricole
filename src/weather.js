const URL1 = "https://geocoding-api.open-meteo.com/v1/search";
const URL2 = "https://api.open-meteo.com/v1/forecast";

export async function fetchGeocoding(city) {
    let status = null;
    try {
        const res = await fetch(`${URL1}?name=${city}&count=1&language=fr&format=json`);
        status = res.status;
        if(!res.ok) {
            throw new Error(`Data Introvable: ${status}`);
        }

        const data = await res.json();
        return data.results?.[0] || null

    }catch (err) {
        console.error(err);
        return {
            error: true,
            status: status,
            message: err.message
        }
    }
}

export async function featchWeather(latitude, longitude) {
    let status = null;
    try {
        const res = await fetch(`${URL2}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`);
        status = res.status;
         if(!res.ok) {
            throw new Error(`Data not found: ${status}`);
         }
         const data = await res.json();
         return data || null;
    } catch(err) {
        console.error(err);
        return {
            error: true,
            status: status,
            message: err.message
        }
    }
}

