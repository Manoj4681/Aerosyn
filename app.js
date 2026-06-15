// WMO Weather Code Maps to English descriptions and Themes
const weatherMapping = {
    0: { desc: "Clear Sky", theme: "theme-sunny", icon: "sunny" },
    1: { desc: "Mainly Clear", theme: "theme-sunny", icon: "sunny" },
    2: { desc: "Partly Cloudy", theme: "theme-cloudy", icon: "cloudy" },
    3: { desc: "Overcast", theme: "theme-cloudy", icon: "cloudy" },
    45: { desc: "Foggy", theme: "theme-cloudy", icon: "fog" },
    48: { desc: "Depositing Rime Fog", theme: "theme-cloudy", icon: "fog" },
    51: { desc: "Light Drizzle", theme: "theme-rainy", icon: "rainy" },
    53: { desc: "Moderate Drizzle", theme: "theme-rainy", icon: "rainy" },
    55: { desc: "Dense Drizzle", theme: "theme-rainy", icon: "rainy" },
    61: { desc: "Slight Rain", theme: "theme-rainy", icon: "rainy" },
    63: { desc: "Moderate Rain", theme: "theme-rainy", icon: "rainy" },
    65: { desc: "Heavy Rain", theme: "theme-rainy", icon: "rainy" },
    71: { desc: "Slight Snow", theme: "theme-snowy", icon: "snowy" },
    73: { desc: "Moderate Snow", theme: "theme-snowy", icon: "snowy" },
    75: { desc: "Heavy Snow", theme: "theme-snowy", icon: "snowy" },
    80: { desc: "Slight Rain Showers", theme: "theme-rainy", icon: "rainy" },
    81: { desc: "Moderate Rain Showers", theme: "theme-rainy", icon: "rainy" },
    82: { desc: "Violent Rain Showers", theme: "theme-rainy", icon: "rainy" },
    95: { desc: "Thunderstorm", theme: "theme-rainy", icon: "thunderstorm" },
    96: { desc: "Thunderstorm with Hail", theme: "theme-rainy", icon: "thunderstorm" },
    99: { desc: "Heavy Thunderstorm with Hail", theme: "theme-rainy", icon: "thunderstorm" }
};

// SVG Weather Icons
const svgIcons = {
    sunny: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
    cloudy: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>`,
    fog: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="10" x2="3" y2="10"></line><line x1="21" y1="6" x2="3" y2="6"></line><line x1="21" y1="14" x2="3" y2="14"></line><line x1="21" y1="18" x2="3" y2="18"></line></svg>`,
    rainy: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="19" x2="8" y2="21"></line><line x1="8" y1="13" x2="8" y2="15"></line><line x1="16" y1="19" x2="16" y2="21"></line><line x1="16" y1="13" x2="16" y2="15"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="12" y1="15" x2="12" y2="17"></line><path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"></path></svg>`,
    snowy: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="12" x2="22" y2="12"></line><line x1="12" y1="2" x2="12" y2="22"></line><path d="m20 16-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4"></path></svg>`,
    thunderstorm: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 8.58"></path><polyline points="13 11 9 17 12 17 9 23"></polyline></svg>`
};

const defaultMapping = { desc: "Clear", theme: "theme-default", icon: "sunny" };

// DOM Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const errorMessage = document.getElementById('error-message');
const searchPlaceholder = document.getElementById('search-placeholder');
const weatherDetailsSection = document.getElementById('weather-details-section');
const useLocationBtn = document.getElementById('use-location-btn');

// Weather Card Elements
const displayCity = document.getElementById('display-city');
const currentTemp = document.getElementById('current-temp');
const weatherDesc = document.getElementById('weather-desc');
const currentIcon = document.getElementById('current-icon');
const feelsLike = document.getElementById('feels-like');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const uvIndex = document.getElementById('uv-index');
const forecastList = document.getElementById('forecast-list');

// Leaflet Map Initialization
const map = L.map('weather-map', {
    center: [20.0, 78.0], // Centered globally
    zoom: 4,
    minZoom: 2,
    maxZoom: 18
});

// Map style tile layers
const basemaps = {
    dark: L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }),
    light: L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }),
    satellite: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, USDA, USGS, and the GIS User Community',
        maxZoom: 18
    })
};

// Set default layer
let activeBasemap = basemaps.dark;
activeBasemap.addTo(map);

// Basemap change handler
document.getElementById('map-basemap-select').addEventListener('change', (e) => {
    const selected = e.target.value;
    if (basemaps[selected]) {
        map.removeLayer(activeBasemap);
        activeBasemap = basemaps[selected];
        activeBasemap.addTo(map);
    }
});

let searchMarker = null;
let disasterMarkers = [];

// Radar playback state
let radarLayers = [];
let satelliteLayers = [];
let radarTimes = [];
let currentFrameIndex = 0;
let animationTimer = null;
let isPlaying = false;
let cloudsEnabled = true;
let radarEnabled = true;

// Search history state
let recentSearches = JSON.parse(localStorage.getItem('weatherRecentSearches') || '[]');

// Chart.js chart reference
let tempChartInstance = null;

// Event Listeners
searchBtn.addEventListener('click', () => performSearch());
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});
if (useLocationBtn) {
    useLocationBtn.addEventListener('click', () => detectUserLocation());
}

// Location Search
async function performSearch(queryText = null) {
    const query = (queryText || cityInput.value).trim();
    if (!query) return;

    clearErrors();
    
    try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1`);
        if (!res.ok) throw new Error("Geocoding failed.");
        const results = await res.json();
        
        if (!results || results.length === 0) {
            showError("Location not found. Try searching for other cities or villages.");
            return;
        }
        
        const loc = results[0];
        const lat = parseFloat(loc.lat);
        const lon = parseFloat(loc.lon);
        
        // Build readable location name
        const addr = loc.address || {};
        const placeName = addr.city || addr.town || addr.village || addr.hamlet || addr.suburb || loc.display_name.split(',')[0];
        const countryName = addr.country || "";
        const stateName = addr.state ? `, ${addr.state}` : "";
        const displayLocation = `${placeName}${stateName} (${countryName})`;
        
        // Set search marker
        if (searchMarker) {
            searchMarker.setLatLng([lat, lon]);
        } else {
            searchMarker = L.marker([lat, lon]).addTo(map);
        }
        searchMarker.bindPopup(`<h4>${displayLocation}</h4><p>Latitude: ${lat.toFixed(4)}<br>Longitude: ${lon.toFixed(4)}</p>`).openPopup();
        
        // View transition
        map.flyTo([lat, lon], 9, { duration: 1.5 });
        
        // Update URL state for sharing
        updateURL(query);
        
        // Add to history list
        saveRecentSearch(placeName);
        
        // Fetch weather
        await fetchWeatherData(lat, lon, displayLocation);
        
    } catch (err) {
        console.error(err);
        showError("Geocoding search failed or timed out.");
    }
}

// Fetch forecast from Open-Meteo
async function fetchWeatherData(lat, lon, locationName) {
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&hourly=temperature_2m&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max&timezone=auto`;
    
    try {
        const res = await fetch(weatherUrl);
        if (!res.ok) throw new Error("Weather request failed.");
        const data = await res.json();
        
        renderWeather(data, locationName);
    } catch (err) {
        console.error(err);
        showError("Failed to load local weather details.");
    }
}

// Render local weather info to panels
function renderWeather(data, locationName) {
    const current = data.current;
    const daily = data.daily;
    const hourly = data.hourly;
    
    const weatherCode = current.weather_code;
    const weatherInfo = weatherMapping[weatherCode] || defaultMapping;
    
    // Apply dynamic body class for background transitions
    document.body.className = '';
    document.body.classList.add(weatherInfo.theme);
    
    // Fill main cards
    displayCity.textContent = locationName;
    currentTemp.textContent = Math.round(current.temperature_2m);
    weatherDesc.textContent = weatherInfo.desc;
    currentIcon.innerHTML = svgIcons[weatherInfo.icon] || svgIcons.cloudy;
    
    // Fill params
    feelsLike.textContent = `${Math.round(current.apparent_temperature)} °C`;
    humidity.textContent = `${current.relative_humidity_2m} %`;
    windSpeed.textContent = `${current.wind_speed_10m} km/h`;
    
    const currentUv = daily.uv_index_max ? daily.uv_index_max[0] : "--";
    uvIndex.textContent = currentUv;
    
    // Fill 5-day forecast
    forecastList.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const dateStr = daily.time[i];
        const dateObj = new Date(dateStr);
        const dayName = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(dateObj);
        
        const forecastCode = daily.weather_code[i];
        const forecastInfo = weatherMapping[forecastCode] || defaultMapping;
        const iconSvg = svgIcons[forecastInfo.icon] || svgIcons.cloudy;
        
        const maxTemp = Math.round(daily.temperature_2m_max[i]);
        const minTemp = Math.round(daily.temperature_2m_min[i]);
        
        const forecastItemHtml = `
            <div class="forecast-item">
                <div class="forecast-day">${dayName}</div>
                <div class="forecast-icon">${iconSvg}</div>
                <div class="forecast-temp">
                    <span class="forecast-temp-max">${maxTemp}°</span>
                    <span class="forecast-temp-min">${minTemp}°</span>
                </div>
            </div>
        `;
        forecastList.insertAdjacentHTML('beforeend', forecastItemHtml);
    }
    
    // Render the hourly chart
    if (hourly) {
        renderHourlyChart(hourly);
    }
    
    // Toggle sidebar visibility
    searchPlaceholder.style.display = 'none';
    weatherDetailsSection.style.display = 'block';
}

// Render hourly temperature graph using Chart.js
function renderHourlyChart(hourlyData) {
    const ctx = document.getElementById('temp-chart').getContext('2d');
    
    const next24Times = hourlyData.time.slice(0, 24).map(t => {
        const d = new Date(t);
        return d.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
    });
    const next24Temps = hourlyData.temperature_2m.slice(0, 24);
    
    if (tempChartInstance) {
        tempChartInstance.destroy();
    }
    
    tempChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: next24Times,
            datasets: [{
                label: 'Temp',
                data: next24Temps,
                borderColor: '#3b82f6',
                borderWidth: 2.5,
                pointBackgroundColor: '#3b82f6',
                pointBorderColor: '#ffffff',
                pointRadius: 2,
                pointHoverRadius: 5,
                fill: true,
                backgroundColor: 'rgba(59, 130, 246, 0.08)',
                tension: 0.35
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#e2e8f0',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return ` ${context.parsed.y} °C`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: {
                        color: '#94a3b8',
                        font: { family: "'Outfit', sans-serif", size: 9 },
                        maxTicksLimit: 6
                    }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.04)' },
                    ticks: {
                        color: '#94a3b8',
                        font: { family: "'Outfit', sans-serif", size: 9 },
                        callback: function(val) { return val + '°'; }
                    }
                }
            }
        }
    });
}

// Initialise animated rain radar overlays
async function initRadarAndClouds() {
    try {
        const res = await fetch('https://api.rainviewer.com/public/weather-maps.json');
        if (!res.ok) throw new Error("Failed to load RainViewer config.");
        const data = await res.json();
        
        const host = data.host;
        const radarFrames = [...(data.radar.past || []), ...(data.radar.nowcast || [])].slice(-13);
        const satFrames = (data.satellite.infrared || []).slice(-13);
        
        // Clear existing overlays
        radarLayers.forEach(l => map.removeLayer(l));
        satelliteLayers.forEach(l => map.removeLayer(l));
        radarLayers = [];
        satelliteLayers = [];
        radarTimes = [];
        
        radarFrames.forEach((frame) => {
            const radarUrl = `${host}${frame.path}/256/{z}/{x}/{y}/2/1_1.png`;
            const layer = L.tileLayer(radarUrl, {
                opacity: 0,
                zIndex: 15
            });
            layer.addTo(map);
            radarLayers.push(layer);
            radarTimes.push(frame.time);
        });
        
        satFrames.forEach((frame) => {
            const satUrl = `${host}${frame.path}/256/{z}/{x}/{y}/0/0_1.png`;
            const layer = L.tileLayer(satUrl, {
                opacity: 0,
                zIndex: 10
            });
            layer.addTo(map);
            satelliteLayers.push(layer);
        });
        
        if (radarLayers.length > 0) {
            document.getElementById('radar-control-panel').style.display = 'flex';
            showFrame(0);
        }
        
    } catch (err) {
        console.error("RainViewer loading failed:", err);
    }
}

// Show a single timestamp frame on map
function showFrame(index) {
    if (radarLayers.length === 0) return;
    
    // Hide current frame
    if (radarLayers[currentFrameIndex]) {
        radarLayers[currentFrameIndex].setOpacity(0);
    }
    if (satelliteLayers[currentFrameIndex]) {
        satelliteLayers[currentFrameIndex].setOpacity(0);
    }
    
    currentFrameIndex = index;
    
    // Show new frame if enabled
    if (radarEnabled && radarLayers[currentFrameIndex]) {
        radarLayers[currentFrameIndex].setOpacity(0.65);
    }
    if (cloudsEnabled && satelliteLayers[currentFrameIndex]) {
        satelliteLayers[currentFrameIndex].setOpacity(0.4);
    }
    
    // Set time label
    const timestamp = radarTimes[currentFrameIndex];
    if (timestamp) {
        const date = new Date(timestamp * 1000);
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const isNowcast = currentFrameIndex >= (radarLayers.length - 3);
        document.getElementById('radar-timestamp').innerText = `${hours}:${minutes} ${isNowcast ? '(Forecast)' : '(Live)'}`;
    }
}

// Playback loops
function startPlayback() {
    if (isPlaying) return;
    isPlaying = true;
    document.getElementById('radar-play-btn').innerText = 'Pause';
    animationTimer = setInterval(() => {
        const next = (currentFrameIndex + 1) % radarLayers.length;
        showFrame(next);
    }, 1000);
}

// Stop playback
function stopPlayback() {
    if (!isPlaying) return;
    isPlaying = false;
    document.getElementById('radar-play-btn').innerText = 'Play';
    clearInterval(animationTimer);
    animationTimer = null;
}

function togglePlayback() {
    if (isPlaying) stopPlayback();
    else startPlayback();
}

// Wire play bar controls
document.getElementById('radar-play-btn').addEventListener('click', togglePlayback);
document.getElementById('clouds-toggle').addEventListener('change', (e) => {
    cloudsEnabled = e.target.checked;
    showFrame(currentFrameIndex);
});
document.getElementById('radar-toggle').addEventListener('change', (e) => {
    radarEnabled = e.target.checked;
    showFrame(currentFrameIndex);
});

// Fetch disasters and map them directly from browser using AllOrigins CORS proxy
async function loadDisasters() {
    try {
        const targetUrl = 'https://www.gdacs.org/xml/gdacs.xml';
        const proxyUrl = 'https://api.allorigins.win/raw?url=' + encodeURIComponent(targetUrl);
        
        const res = await fetch(proxyUrl);
        if (!res.ok) throw new Error("CORS Proxy request failed.");
        const xmlText = await res.text();
        
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
        const items = xmlDoc.getElementsByTagName('item');
        const disasters = [];
        
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            
            const getTagValue = (tagName) => {
                const el = item.getElementsByTagName(tagName)[0];
                return el ? el.textContent : '';
            };
            
            const getTagValueLocal = (localName) => {
                let el = item.getElementsByTagName(localName)[0];
                if (!el) {
                    const nodes = item.childNodes;
                    for (let j = 0; j < nodes.length; j++) {
                        if (nodes[j].localName === localName) {
                            el = nodes[j];
                            break;
                        }
                    }
                }
                return el ? el.textContent : '';
            };
            
            const title = getTagValue('title');
            const description = getTagValue('description');
            const link = getTagValue('link');
            const pubDate = getTagValue('pubDate');
            const point = getTagValueLocal('point') || getTagValue('georss:point');
            const eventtype = getTagValueLocal('eventtype') || getTagValue('gdacs:eventtype') || 'Unknown';
            const severity = getTagValueLocal('severity') || getTagValue('gdacs:severity') || 'Unknown';
            const alertlevel = getTagValueLocal('alertlevel') || getTagValue('gdacs:alertlevel') || 'Green';
            
            let lat = null, lon = null;
            if (point) {
                const coords = point.trim().split(/\s+/);
                if (coords.length === 2) {
                    lat = parseFloat(coords[0]);
                    lon = parseFloat(coords[1]);
                }
            }
            
            disasters.push({
                title,
                description,
                link,
                pubDate,
                type: eventtype,
                severity,
                alertLevel: alertlevel,
                latitude: lat,
                longitude: lon
            });
        }
        
        plotDisasters(disasters);
        renderDisasters(disasters);
        
    } catch (err) {
        console.error("Disasters list load error:", err);
        const listEl = document.getElementById('disaster-alerts-list');
        listEl.innerHTML = '<div class="alert-placeholder">Failed to download live disaster feeds. Check your internet connection.</div>';
    }
}

// Map disasters from GDACS feed
function plotDisasters(disasters) {
    disasterMarkers.forEach(m => map.removeLayer(m));
    disasterMarkers = [];
    
    disasters.forEach((disaster) => {
        if (disaster.latitude !== null && disaster.longitude !== null) {
            const level = (disaster.alertLevel || 'green').toLowerCase();
            
            // Custom CSS pulsing circle icon
            const customIcon = L.divIcon({
                className: 'custom-disaster-marker',
                html: `<div class="marker-pin ${level}"></div>`,
                iconSize: [24, 24],
                iconAnchor: [12, 12]
            });
            
            const marker = L.marker([disaster.latitude, disaster.longitude], { icon: customIcon })
                .bindPopup(`
                    <div class="disaster-popup">
                        <h4>${disaster.title}</h4>
                        <p><strong>Type:</strong> ${disaster.type} | <strong>Level:</strong> ${disaster.alertLevel}</p>
                        <p>${disaster.description || ''}</p>
                        <a href="${disaster.link}" target="_blank" style="color:#3b82f6; font-weight:700; text-decoration:none; display:inline-block; margin-top:8px;">Open Official Feed &rarr;</a>
                    </div>
                `);
            
            marker.addTo(map);
            disaster.markerRef = marker;
            disasterMarkers.push(marker);
        }
    });
}

// Render disaster cards in the right sidebar panel
function renderDisasters(disasters) {
    const listEl = document.getElementById('disaster-alerts-list');
    listEl.innerHTML = '';
    
    if (disasters.length === 0) {
        listEl.innerHTML = '<div class="alert-placeholder">No recent disasters found.</div>';
        return;
    }
    
    disasters.forEach((disaster) => {
        const level = (disaster.alertLevel || 'green').toLowerCase();
        const dateStr = disaster.pubDate ? new Date(disaster.pubDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' }) : '';
        
        const card = document.createElement('div');
        card.className = `disaster-card level-${level}`;
        card.innerHTML = `
            <div class="disaster-meta">
                <span class="disaster-type">${disaster.type}</span>
                <span class="disaster-date">${dateStr}</span>
            </div>
            <h5>${disaster.title}</h5>
            <p>${disaster.description || 'No detailed data available.'}</p>
        `;
        
        card.addEventListener('click', () => {
            document.querySelectorAll('.disaster-card').forEach(c => c.classList.remove('active-selected'));
            card.classList.add('active-selected');
            
            if (disaster.latitude !== null && disaster.longitude !== null) {
                map.flyTo([disaster.latitude, disaster.longitude], 6, { duration: 1.5 });
                setTimeout(() => {
                    if (disaster.markerRef) {
                        disaster.markerRef.openPopup();
                    }
                }, 1500);
            }
        });
        
        listEl.appendChild(card);
    });
}

// Geolocation - Automatic user location detection (with IP-based fallback for local file:// access)
async function detectUserLocation() {
    if (!navigator.geolocation) {
        await detectLocationByIP();
        return;
    }
    
    if (useLocationBtn) {
        useLocationBtn.disabled = true;
        useLocationBtn.innerText = "Locating...";
    }

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            await loadLocationByCoords(lat, lon);
        },
        async (error) => {
            console.warn("Browser GPS permission denied or blocked on file:// protocol. Falling back to IP Geolocation.");
            await detectLocationByIP();
        },
        { enableHighAccuracy: true, timeout: 5000 }
    );
}

// Estimate coordinates using the user's IP Address (works perfectly on file:// local urls)
async function detectLocationByIP() {
    try {
        const res = await fetch('https://freeipapi.com/api/json');
        if (!res.ok) throw new Error("IP Geolocation request failed.");
        const data = await res.json();
        
        const lat = data.latitude;
        const lon = data.longitude;
        const cityName = data.cityName || "Local Area";
        const countryName = data.countryName || "";
        const displayName = countryName ? `${cityName}, ${countryName}` : cityName;
        
        if (lat && lon) {
            await loadLocationByCoords(lat, lon, displayName);
        }
    } catch (err) {
        console.error("IP Geolocation Error:", err);
    } finally {
        if (useLocationBtn) {
            useLocationBtn.disabled = false;
            useLocationBtn.innerText = "Use Current Location";
        }
    }
}

// Handle loading map views and weather details using coordinates
async function loadLocationByCoords(lat, lon, customName = null) {
    try {
        let placeName = customName || "Local weather";
        
        if (!customName) {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
            if (res.ok) {
                const data = await res.json();
                const addr = data.address || {};
                placeName = addr.city || addr.town || addr.village || addr.suburb || "Local weather";
            }
        }
        
        if (searchMarker) {
            searchMarker.setLatLng([lat, lon]);
        } else {
            searchMarker = L.marker([lat, lon]).addTo(map);
        }
        searchMarker.bindPopup(`<h4>Current Location</h4><p>${placeName}</p>`).openPopup();
        
        map.flyTo([lat, lon], 10, { duration: 1.5 });
        
        await fetchWeatherData(lat, lon, placeName);
    } catch (err) {
        console.error("Error loading coordinate weather data:", err);
    } finally {
        if (useLocationBtn) {
            useLocationBtn.disabled = false;
            useLocationBtn.innerText = "Use Current Location";
        }
    }
}

// Search History storage
function saveRecentSearch(cityName) {
    const cleaned = cityName.trim();
    if (!cleaned) return;
    
    // Remove duplicates
    recentSearches = recentSearches.filter(s => s.toLowerCase() !== cleaned.toLowerCase());
    recentSearches.unshift(cleaned);
    recentSearches = recentSearches.slice(0, 5); // Keep top 5
    
    localStorage.setItem('weatherRecentSearches', JSON.stringify(recentSearches));
    renderRecentSearches();
}

function renderRecentSearches() {
    const recentBox = document.getElementById('recent-box');
    const recentPills = document.getElementById('recent-pills');
    
    if (recentSearches.length === 0) {
        recentBox.style.display = 'none';
        return;
    }
    
    recentBox.style.display = 'block';
    recentPills.innerHTML = '';
    
    recentSearches.forEach(search => {
        const pill = document.createElement('div');
        pill.className = 'recent-pill';
        pill.innerText = search;
        pill.addEventListener('click', () => {
            cityInput.value = search;
            performSearch(search);
        });
        recentPills.appendChild(pill);
    });
}

// Sharing & URL states
function updateURL(cityName) {
    try {
        const newUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}?city=${encodeURIComponent(cityName)}`;
        window.history.pushState({ path: newUrl }, '', newUrl);
    } catch (e) {
        console.warn("Unable to update URL parameters on file:// protocol.");
    }
}

// Share button click handler
document.getElementById('share-link-btn').addEventListener('click', () => {
    const shareBtn = document.getElementById('share-link-btn');
    const url = window.location.href;
    
    navigator.clipboard.writeText(url).then(() => {
        const oldHtml = shareBtn.innerHTML;
        shareBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Copied!
        `;
        setTimeout(() => {
            shareBtn.innerHTML = oldHtml;
        }, 2000);
    }).catch(err => {
        console.error('Clipboard copy failed:', err);
    });
});

// App initialization
async function initApp() {
    // 1. Initialise animated radar overlays
    await initRadarAndClouds();
    
    // 2. Fetch and render global natural disasters
    await loadDisasters();
    
    // 3. Load search history
    renderRecentSearches();
    
    // 4. Read query parameters or fall back to auto-location
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('city')) {
        const cityVal = urlParams.get('city');
        cityInput.value = cityVal;
        performSearch(cityVal);
    } else {
        // Try to trigger geolocation automatically
        detectUserLocation();
    }
}

// Helpers
function showError(msg) {
    errorMessage.textContent = msg;
    errorMessage.style.display = 'block';
}

function clearErrors() {
    errorMessage.textContent = '';
    errorMessage.style.display = 'none';
}

// Run loader
window.addEventListener('DOMContentLoaded', initApp);
