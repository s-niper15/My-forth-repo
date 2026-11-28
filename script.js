// ====== SETTINGS ======
// Paste ONLY your OpenWeatherMap key between the quotes (no 
const API_KEY = "8eb796eeb59ad7b8ea161bc279a3095d";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const DEFAULT_CITY = "Nairobi";

// ====== PAGE ELEMENTS ======
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

// ====== 1. ASK THE API FOR THE WEATHER ======
async function getWeather(city) {
  message.textContent = "Loading weather...";
  weatherCard.classList.add("hidden");

  try {
    // URLSearchParams builds ?q=Nairobi&appid=KEY&units=metric for us
    const params = new URLSearchParams({
      q: city,
      appid: API_KEY,
      units: "metric", // Celsius
    });

    const response = await fetch(`${BASE_URL}?${params.toString()}`);

    // Friendly messages for the most common problems
    if (response.status === 401) {
      message.textContent =
        "Invalid API key. Check script.js. New keys can take up to a few hours to activate.";
      return;
    }

    if (response.status === 404) {
      message.textContent = "City not found. Check the spelling and try again.";
      return;
    }

    if (response.status === 429) {
      message.textContent = "Too many requests. Please wait a minute and try again.";
      return;
    }

    if (!response.ok) {
      message.textContent = "Something went wrong. Error " + response.status;
      return;
    }

    const data = await response.json();
    message.textContent = "";
    showWeather(data);
  } catch (error) {
    message.textContent = "Could not connect. Check your internet connection.";
    console.error(error);
  }
}

// ====== 2. SHOW THE WEATHER ON THE PAGE ======
function showWeather(data) {
  const info = data.weather[0]; // the weather list has one main item

  cityName.textContent = `${data.name}, ${data.sys.country}`;
  weatherIcon.src = `https://openweathermap.org/img/wn/${info.icon}@2x.png`;
  weatherIcon.alt = info.description;
  temperature.textContent = `${Math.round(data.main.temp)}°C`;
  description.textContent = info.description;
  feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
  humidity.textContent = `${data.main.humidity}%`;
  wind.textContent = `${data.wind.speed} m/s`;

  weatherCard.classList.remove("hidden");
}

// ====== 3. SEARCH BUTTON AND ENTER KEY ======
function handleSearch() {
  const city = cityInput.value.trim();

  if (city === "") {
    message.textContent = "Please type a city name.";
    return;
  }

  getWeather(city);
}

searchBtn.addEventListener("click", handleSearch);

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleSearch();
  }
});

// ====== 4. START THE APP ======
if (API_KEY === "PASTE_YOUR_OPENWEATHERMAP_KEY_HERE") {
  message.textContent = "Open script.js and paste your OpenWeatherMap key on line 3.";
} else {
  getWeather(DEFAULT_CITY);
}
