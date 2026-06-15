# AeroSyn - Live Weather & Hazard Tracker

An interactive, premium dark-themed weather dashboard that displays real-time weather details, live animated cloud/rain radar overlays, and active worldwide natural disaster tracking on a global map.

This project is a **serverless application** that runs entirely in the browser with zero installation or setup requirements.

---

## 🚀 Live Demo
👉 https://Manoj4681.github.io/Aerosyn/

---

## 📷 Screenshots

### Main Dashboard View
![Main Dashboard](dashboard_mockup.png)

### 5-Day Forecast & Hourly Temperature Trend
![Forecast & Chart](forecast_chart.png)

---

## 🌟 Premium Features

* **Auto-Location Detection (with IP Fallback):** On startup, the app attempts to locate you using browser GPS. If blocked (common when running files locally via `file://`), it automatically falls back to an **IP-based Geolocation API** to load your local weather instantly.
* **Interactive Temperature Trend Chart:** Integrates **Chart.js** to display a smooth, responsive line graph of the hourly temperature forecast for the next 24 hours, customized for the dark glassmorphic theme.
* **Switchable Map Styles (Basemaps):** Toggles basemap layers on the Leaflet map in real-time between:
  * 🌌 **Dark Theme:** CartoDB Dark Matter.
  * 🗺️ **Light Theme:** CartoDB Voyager.
  * 🛰️ **Satellite View:** Esri World Imagery.
* **Recent Search History:** Remembers the last 5 searched locations using `localStorage` and displays them as clickable pills for one-click re-searching.
* **Live Animated Radar:** Animates precipitation (rain) and infrared cloud layers on the map using the RainViewer API.
* **Natural Disaster Tracking:** Maps active global hazards (cyclones, earthquakes, floods) from the Global Disaster Alert and Coordination System (GDACS). Clicking a disaster card in the sidebar list automatically flies the map to the event and opens a detailed popup.
* **Shareable Weather Links:** Automatically updates the URL with the searched location (e.g., `?city=Mumbai`), allowing users to copy and share specific city views.

---

## 🛠️ Built With

* **HTML5 & Vanilla CSS3** (Custom responsive grids & glassmorphic panels)
* **Leaflet.js** (Mapping library with switchable tile layers)
* **Chart.js** (Line graph rendering)
* **Open-Meteo API** (Weather forecasting & hourly metrics)
* **OpenStreetMap Nominatim API** (Global city/village geocoding search)
* **RainViewer API** (Monsoon cloud & radar layers)
* **GDACS API** (Disaster feed parsed via AllOrigins proxy)
* **FreeIPAPI** (IP-based location detection fallback)

---

## 🚀 How to Run

Simply **double-click the `index.html` file** to open it in any web browser, or upload the files (`index.html`, `style.css`, `app.js`, `README.md`, `dashboard_mockup.png`, `forecast_chart.png`) directly to **GitHub Pages** to host it online for free!
