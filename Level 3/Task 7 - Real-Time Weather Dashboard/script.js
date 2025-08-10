const API_KEY = "92794355666c2a72068cca29d6128a86"; // Replace with your API key
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// ====== DOM ELEMENTS ======
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const geoBtn = document.getElementById("geoBtn");
const statusEl = document.getElementById("status");
const citiesContainer = document.getElementById("citiesContainer");

// ====== FUNCTIONS ======
function showStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.classList.remove("hidden");
  statusEl.style.color = isError ? "red" : "black";
}

function hideStatus() {
  statusEl.classList.add("hidden");
}

async function loadCityByName(city) {
  if (!city) {
    showStatus("Please enter a city name.", true);
    return;
  }

  showStatus(`Loading weather for ${city}...`);

  try {
    const res = await fetch(`${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
    if (!res.ok) throw new Error("City not found");
    const data = await res.json();

    hideStatus();
    renderCityCard(data);
  } catch (err) {
    showStatus(err.message, true);
  }
}

async function loadCityByCoords(lat, lon) {
  showStatus("Loading weather for your location...");

  try {
    const res = await fetch(`${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
    if (!res.ok) throw new Error("Location not found");
    const data = await res.json();

    hideStatus();
    renderCityCard(data);
  } catch (err) {
    showStatus(err.message, true);
  }
}

function renderCityCard(data) {
  const card = document.createElement("div");
  card.className = "city-card";
  card.innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <p>Temperature: ${data.main.temp}°C</p>
    <p>Weather: ${data.weather[0].description}</p>
    <p>Humidity: ${data.main.humidity}%</p>
    <p>Wind Speed: ${data.wind.speed} m/s</p>
  `;
  citiesContainer.innerHTML = ""; // clear previous results
  citiesContainer.appendChild(card);
}

// ====== EVENT LISTENERS ======
searchBtn.addEventListener("click", () => {
  loadCityByName(searchInput.value.trim());
});

geoBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => {
        loadCityByCoords(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        showStatus("Geolocation not available or denied.", true);
      }
    );
  } else {
    showStatus("Geolocation is not supported by your browser.", true);
  }
});
