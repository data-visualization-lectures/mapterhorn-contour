// Mapterhorn DEM tile URL
const demTileUrl = 'https://tiles.mapterhorn.com/{z}/{x}/{y}.webp';

// Create map instance
const map = new maplibregl.Map({
    container: 'map',
    zoom: 8,
    center: [139.7671, 35.6812], // Tokyo Station
    pitch: 60,
    bearing: 0,
    maxPitch: 85,
    style: {
        version: 8,
        glyphs: 'https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf',
        sources: {
            demSource: {
                type: 'raster-dem',
                tiles: [demTileUrl],
                encoding: 'terrarium',
                tileSize: 512,
                maxzoom: 12
            }
        },
        layers: [
            {
                id: 'background',
                type: 'background',
                paint: {
                    'background-color': '#1a1f2e'
                }
            },
            {
                id: 'hills',
                type: 'hillshade',
                source: 'demSource',
                paint: {
                    'hillshade-method': 'igor',
                    'hillshade-exaggeration': 0.2,
                    'hillshade-highlight-color': 'rgb(255, 255, 228)',
                    'hillshade-shadow-color': 'rgb(114, 124, 131)',
                }
            }
        ],
        terrain: {
            source: 'demSource',
            exaggeration: 1.5
        }
    },
});

// Add navigation controls
map.addControl(new maplibregl.NavigationControl({
    visualizePitch: true
}), 'top-left');

// Control panel interactions
const exaggerationSlider = document.getElementById('exaggeration');
const exaggerationValue = document.getElementById('exaggeration-value');

exaggerationSlider.addEventListener('input', (e) => {
    const value = parseFloat(e.target.value);
    exaggerationValue.textContent = value.toFixed(1) + 'x';
    map.setTerrain({
        source: 'demSource',
        exaggeration: value
    });

    // Update slider background
    const percentage = ((value - 0.5) / 2.5) * 100;
    e.target.style.background = `linear-gradient(to right, 
        hsl(220, 90%, 56%) 0%, 
        hsl(220, 90%, 56%) ${percentage}%, 
        rgba(255, 255, 255, 0.1) ${percentage}%, 
        rgba(255, 255, 255, 0.1) 100%)`;
});

// Toggle switches
function setupToggle(id, layerIds) {
    const toggle = document.getElementById(id);
    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        const visibility = toggle.classList.contains('active') ? 'visible' : 'none';
        layerIds.forEach(layerId => {
            map.setLayoutProperty(layerId, 'visibility', visibility);
        });
    });
}

map.on('load', () => {
    setupToggle('toggle-hillshade', ['hills']);
});

// Camera controls
document.getElementById('reset-pitch').addEventListener('click', () => {
    map.easeTo({ pitch: 60, duration: 1000 });
});

document.getElementById('reset-bearing').addEventListener('click', () => {
    map.easeTo({ bearing: 0, duration: 1000 });
});

// Fullscreen
document.getElementById('fullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
});

// Initialize slider background
const initValue = 1.5;
const initPercentage = ((initValue - 0.5) / 2.5) * 100;
exaggerationSlider.style.background = `linear-gradient(to right, 
    hsl(220, 90%, 56%) 0%, 
    hsl(220, 90%, 56%) ${initPercentage}%, 
    rgba(255, 255, 255, 0.1) ${initPercentage}%, 
    rgba(255, 255, 255, 0.1) 100%)`;

// Update map info display
function updateMapInfo() {
    const zoom = map.getZoom();
    const center = map.getCenter();

    document.getElementById('zoom-level').textContent = zoom.toFixed(1);
    document.getElementById('latitude').textContent = center.lat.toFixed(4);
    document.getElementById('longitude').textContent = center.lng.toFixed(4);
}

// Update info on map move
map.on('move', updateMapInfo);
map.on('load', updateMapInfo);

// G20 Capitals Data
const cities = [
    { name: "Tokyo, Japan", coords: [139.7671, 35.6812] },
    { name: "Seoul, South Korea", coords: [126.9780, 37.5665] },
    { name: "Beijing, China", coords: [116.4074, 39.9042] },
    { name: "Jakarta, Indonesia", coords: [106.8456, -6.2088] },
    { name: "New Delhi, India", coords: [77.2090, 28.6139] },
    { name: "Riyadh, Saudi Arabia", coords: [46.7139, 24.7136] },
    { name: "Ankara, Turkey", coords: [32.8597, 39.9334] },
    { name: "Moscow, Russia", coords: [37.6173, 55.7558] },
    { name: "Berlin, Germany", coords: [13.4050, 52.5200] },
    { name: "Rome, Italy", coords: [12.4964, 41.9028] },
    { name: "Paris, France", coords: [2.3522, 48.8566] },
    { name: "London, UK", coords: [-0.1278, 51.5074] },
    { name: "Brussels, EU", coords: [4.3517, 50.8503] },
    { name: "Pretoria, South Africa", coords: [28.2293, -25.7479] },
    { name: "Ottawa, Canada", coords: [-75.6972, 45.4215] },
    { name: "Washington D.C., USA", coords: [-77.0369, 38.9072] },
    { name: "Mexico City, Mexico", coords: [-99.1332, 19.4326] },
    { name: "Brasilia, Brazil", coords: [-47.9292, -15.7801] },
    { name: "Buenos Aires, Argentina", coords: [-58.3816, -34.6037] },
    { name: "Canberra, Australia", coords: [149.1300, -35.2809] }
];

let currentCityIndex = 0;

function flyToCity(index) {
    const city = cities[index];
    document.getElementById('current-city').textContent = city.name;

    map.flyTo({
        center: city.coords,
        zoom: 8,
        pitch: 60,
        bearing: 0,
        duration: 3000, // 3 seconds fixed duration
        curve: 1.5,
        minZoom: 6,
        essential: true
    });
}

document.getElementById('prev-city').addEventListener('click', () => {
    currentCityIndex = (currentCityIndex - 1 + cities.length) % cities.length;
    flyToCity(currentCityIndex);
});

document.getElementById('next-city').addEventListener('click', () => {
    currentCityIndex = (currentCityIndex + 1) % cities.length;
    flyToCity(currentCityIndex);
});
