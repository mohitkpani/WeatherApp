// ==============================
// Weather Website (WeatherAPI.com)
// Background + Auto Change + Effects
// Rain ❄️ Snow 🌧️ Lightning ⚡
// ==============================

const API_KEY = "7105ab2b10c04656a0195016261502";

// Background
const bg = document.getElementById("bg");

// Effects
const effects = document.getElementById("effects");
const lightning = document.getElementById("lightning");

// Inputs
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

// UI Elements
const place = document.getElementById("place");
const condition = document.getElementById("condition");

const temp = document.getElementById("temp");
const feels = document.getElementById("feels");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const cloud = document.getElementById("cloud");
const precip = document.getElementById("precip");
const uv = document.getElementById("uv");
const aqi = document.getElementById("aqi");

const updated = document.getElementById("updated");

// Local backgrounds
const BACKGROUNDS = {
  sunny: "gifs/sunny.webp",
  rain: "gifs/rain.webp",
  snow: "gifs/snow.webp",
  fog: "gifs/fog.webp",
  storm: "gifs/storm.webp",
  cloudy: "gifs/cloudy.webp",
};

// Auto background list
const bgList = [
  BACKGROUNDS.sunny,
  BACKGROUNDS.rain,
  BACKGROUNDS.snow,
  BACKGROUNDS.fog,
  BACKGROUNDS.storm,
  BACKGROUNDS.cloudy,
];

let bgIndex = 0;
let autoBgInterval = null;
let lightningInterval = null;

// ==============================
// BACKGROUND
// ==============================
function setBgByIndex(index) {
  bgIndex = index;
  bg.style.backgroundImage = `url('${bgList[bgIndex]}')`;
}

function startAutoBackground() {
  if (autoBgInterval) clearInterval(autoBgInterval);

  autoBgInterval = setInterval(() => {
    bgIndex = (bgIndex + 1) % bgList.length;
    bg.style.backgroundImage = `url('${bgList[bgIndex]}')`;
  }, 5000);
}

// ==============================
// EFFECTS
// ==============================
function clearEffects() {
  effects.innerHTML = "";
}

function createRain() {
  clearEffects();
  for (let i = 0; i < 140; i++) {
    const drop = document.createElement("div");
    drop.classList.add("drop");

    drop.style.left = Math.random() * 100 + "vw";
    drop.style.animationDuration = 0.4 + Math.random() * 0.9 + "s";
    drop.style.opacity = Math.random();
    drop.style.height = 10 + Math.random() * 25 + "px";

    effects.appendChild(drop);
  }
}

function createSnow() {
  clearEffects();
  for (let i = 0; i < 90; i++) {
    const snow = document.createElement("div");
    snow.classList.add("snowflake");

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.animationDuration = 3 + Math.random() * 6 + "s";
    snow.style.opacity = 0.4 + Math.random() * 0.6;

    snow.style.width = 6 + Math.random() * 10 + "px";
    snow.style.height = snow.style.width;

    effects.appendChild(snow);
  }
}

function stopLightning() {
  if (lightningInterval) clearInterval(lightningInterval);
  lightningInterval = null;
  lightning.style.opacity = "0";
}

function startLightning() {
  stopLightning();

  lightningInterval = setInterval(() => {
    if (Math.random() > 0.6) {
      lightning.style.opacity = "1";
      setTimeout(() => (lightning.style.opacity = "0"), 120);
    }
  }, 900);
}

// ==============================
// WEATHER BASED BACKGROUND + FX
// ==============================
function setBackgroundByWeather(conditionText) {
  const text = conditionText.toLowerCase();

  stopLightning();
  clearEffects();

  if (text.includes("thunder") || text.includes("storm")) {
    setBgByIndex(4);
    createRain();
    startLightning();
  } else if (text.includes("snow") || text.includes("blizzard") || text.includes("sleet")) {
    setBgByIndex(2);
    createSnow();
  } else if (text.includes("rain") || text.includes("drizzle") || text.includes("shower")) {
    setBgByIndex(1);
    createRain();
  } else if (text.includes("fog") || text.includes("mist") || text.includes("haze")) {
    setBgByIndex(3);
  } else if (text.includes("cloud") || text.includes("overcast")) {
    setBgByIndex(5);
  } else {
    setBgByIndex(0);
  }
}

// AQI category (PM2.5)
function getAQIText(pm25) {
  if (pm25 <= 12) return "Good ✅";
  if (pm25 <= 35.4) return "Moderate 🙂";
  if (pm25 <= 55.4) return "Unhealthy (Sensitive) 😷";
  if (pm25 <= 150.4) return "Unhealthy ❌";
  if (pm25 <= 250.4) return "Very Unhealthy ⚠️";
  return "Hazardous ☠️";
}

// ==============================
// FETCH WEATHER
// ==============================
async function getWeather(city) {
  try {
    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(
      city
    )}&aqi=yes`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.error) {
      alert("❌ City not found! Please try again.");
      return;
    }

    place.innerText = `${data.location.name}, ${data.location.country}`;
    condition.innerText = `🌤️ ${data.current.condition.text}`;

    temp.innerText = `${Math.round(data.current.temp_c)}°C`;
    feels.innerText = `Feels like: ${Math.round(data.current.feelslike_c)}°C`;

    humidity.innerText = `${data.current.humidity}%`;
    wind.innerText = `${data.current.wind_kph} km/h`;
    pressure.innerText = `${data.current.pressure_mb} mb`;
    visibility.innerText = `${data.current.vis_km} km`;
    cloud.innerText = `${data.current.cloud}%`;
    precip.innerText = `${data.current.precip_mm} mm`;
    uv.innerText = `${data.current.uv}`;

    const pm25 = data.current.air_quality.pm2_5;
    aqi.innerText = `${pm25.toFixed(1)} (${getAQIText(pm25)})`;

    updated.innerText = `Last updated: ${data.current.last_updated}`;

    // ✅ Weather-based background + effects
    setBackgroundByWeather(data.current.condition.text);

    // ✅ Auto background change every 5 sec
    startAutoBackground();
  } catch (err) {
    alert("⚠️ Something went wrong. Check your internet.");
    console.log(err);
  }
}

// ==============================
// EVENTS
// ==============================
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) {
    alert("⚠️ Enter a city name.");
    return;
  }
  getWeather(city);
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchBtn.click();
});

// Default load
setBgByIndex(0);
startAutoBackground();
getWeather("Bangalore");
