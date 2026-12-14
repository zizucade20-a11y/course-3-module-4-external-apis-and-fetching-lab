const weatherApi = "https://api.weather.gov/alerts/active?area=";

async function fetchWeatherData(stateAbbreviation) {
  const response = await fetch(`${weatherApi}${stateAbbreviation}`);

  if (!response.ok) {
    throw new Error(`Unable to fetch weather alerts (HTTP ${response.status}).`);
  }

  return response.json();
}

function displayWeather(data) {
  const alertsDisplay = document.getElementById("alerts-display");
  if (!alertsDisplay) return;

  alertsDisplay.replaceChildren();

  const features = Array.isArray(data.features) ? data.features : [];
  const summary = document.createElement("h2");
  summary.textContent = `${data.title || "Weather alerts"}: ${features.length}`;
  alertsDisplay.append(summary);

  const alertList = document.createElement("ul");
  features.forEach((feature) => {
    const headline = feature?.properties?.headline;
    if (!headline) return;

    const item = document.createElement("li");
    item.textContent = headline;
    alertList.append(item);
  });
  alertsDisplay.append(alertList);
}

function displayError(message) {
  const errorElement = document.getElementById("error-message");
  if (!errorElement) return;

  errorElement.textContent = message;
  errorElement.classList.remove("hidden");
}

function clearError() {
  const errorElement = document.getElementById("error-message");
  if (!errorElement) return;

  errorElement.textContent = "";
  errorElement.classList.add("hidden");
}

function initializeWeatherApp() {
  const input = document.getElementById("state-input");
  const button = document.getElementById("fetch-alerts");
  const alertsDisplay = document.getElementById("alerts-display");

  if (!input || !button || !alertsDisplay) return;

  button.addEventListener("click", async () => {
    const stateAbbreviation = input.value.trim().toUpperCase();
    input.value = "";
    alertsDisplay.replaceChildren();

    if (!/^[A-Z]{2}$/.test(stateAbbreviation)) {
      displayError("Enter a valid two-letter U.S. state abbreviation.");
      return;
    }

    try {
      const data = await fetchWeatherData(stateAbbreviation);
      displayWeather(data);
      clearError();
    } catch (error) {
      displayError(error instanceof Error ? error.message : "Unable to load weather alerts.");
    }
  });
}

document.addEventListener("DOMContentLoaded", initializeWeatherApp);
