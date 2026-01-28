// Coordenadas de la imagen (aprox Tijuana)
var map = L.map('map', { zoomControl: false }).setView([32.468, -116.812], 15);

// Capa base similar a Google Maps (Clean street map)
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
}).addTo(map);

// Mover controles de zoom a la derecha (estilo Google)
L.control.zoom({ position: 'bottomright' }).addTo(map);

// Icono personalizado para el destino (Pin Rojo)
var redIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});

// Marcador 
L.marker([32.4682277, -116.8120485], {icon: redIcon}).addTo(map)
    .bindPopup('<b>Universidad Tecnológica de Tijuana</b><br>Destino Seguro.')
    .openPopup();

// Dibujar una ruta simulada (Polyline) estilo "Traffic"
var latlngs = [
    [32.475, -116.810],
    [32.472, -116.808],
    [32.4682277, -116.8120485]
];
var polyline = L.polyline(latlngs, {color: '#4285F4', weight: 6, opacity: 0.8}).addTo(map);
map.fitBounds(polyline.getBounds());