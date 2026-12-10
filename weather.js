const url = "https://api.open-meteo.com/v1/forecast" +
    "?latitude=14.6&longitude=121.0" +
    "&current=temperature_2m,relative_humidity_2m";

async function getWeather() {
    try {
        const res = await fetch(url);

        // Check if the request was successful
        if (!res.ok) {
            throw new Error(`HTTP error! Status: ${res.status}`);
        }

        const data = await res.json();

        // Get current temperature and humidity
        const temperature = data.current.temperature_2m;
        const humidity = data.current.relative_humidity_2m;

        console.log("Current Manila Weather");
        console.log(`Temperature: ${temperature}°C`);
        console.log(`Humidity: ${humidity}%`);

    } catch (error) {
        console.log("Unable to fetch weather data.");
        console.log("Please check your internet connection and try again.");
    }
}

getWeather();
