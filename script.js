
// STEP 1: Select HTML Elements

const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const statusMsg = document.getElementById("status");
const weatherResult = document.getElementById("weatherResult");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");


// STEP 2: Weather Description Function

function getWeatherInfo(code) {

    if (code === 0) {
        return { text: "Clear Sky", icon: "☀️" };
    }

    if (code === 1 || code === 2) {
        return { text: "Partly Cloudy", icon: "🌤️" };
    }

    if (code === 3) {
        return { text: "Overcast", icon: "☁️" };
    }

    if (code === 45 || code === 48) {
        return { text: "Foggy", icon: "🌫️" };
    }

    if (code >= 51 && code <= 57) {
        return { text: "Drizzle", icon: "🌦️" };
    }

    if (code >= 61 && code <= 67) {
        return { text: "Rain", icon: "🌧️" };
    }

    if (code >= 71 && code <= 77) {
        return { text: "Snow", icon: "❄️" };
    }

    if (code >= 80 && code <= 82) {
        return { text: "Rain Showers", icon: "🌧️" };
    }

    if (code === 85 || code === 86) {
        return { text: "Snow Showers", icon: "🌨️" };
    }

    if (code >= 95 && code <= 99) {
        return { text: "Thunderstorm", icon: "⛈️" };
    }

    return { text: "Unknown Weather", icon: "🌍" };
}


// STEP 3: Main Weather Function

async function getWeather(city) {

    try {

        // Show loading message

        statusMsg.textContent = "Loading weather data...";
        weatherResult.hidden = true;
        searchBtn.disabled = true;


        // STEP 4: Get City Location

        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to find city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Try another city.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;


        // STEP 5: Get Weather Data

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to get weather data.");
        }

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;


        // STEP 6: Get Weather Information

        const weatherInfo = getWeatherInfo(current.weather_code);


        // STEP 7: Display Data in HTML

        cityName.textContent =
            `${location.name}, ${location.country}`;

        temperature.textContent =
            `${Math.round(current.temperature_2m)}°C`;

        description.textContent = weatherInfo.text;

        weatherIcon.textContent = weatherInfo.icon;

        humidity.textContent =
            `${current.relative_humidity_2m}%`;

        wind.textContent =
            `${current.wind_speed_10m} km/h`;


        // Show Weather Result

        statusMsg.textContent = "";
        weatherResult.hidden = false;


    } catch (error) {

        // Handle Errors

        statusMsg.textContent = error.message;

        weatherResult.hidden = true;

    } finally {

        // Enable Search Button

        searchBtn.disabled = false;

    }

}


// STEP 8: Search Button Event

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {

        statusMsg.textContent = "Please enter a city name.";
        weatherResult.hidden = true;
        return;

    }

    getWeather(city);
    console.log("Weather App JavaScript Connected");

});

