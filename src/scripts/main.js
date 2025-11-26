// Mapterhorn DEM tile URL
const demTileUrl = 'https://tiles.mapterhorn.com/{z}/{x}/{y}.webp';

// Create map instance
const map = new maplibregl.Map({
    container: 'map',
    zoom: 14,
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
