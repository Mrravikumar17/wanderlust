const coordinates = listingCoordinates;

// GeoJSON = [lng, lat]
// Leaflet = [lat, lng]

const map = L.map("map").setView([coordinates[1], coordinates[0]], 18);

L.tileLayer(
  `https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${mapToken}`,
  {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 20
  }
).addTo(map);

L.marker([coordinates[1], coordinates[0]])
  .addTo(map)
  .bindPopup("Exact location show after booking")
  .openPopup();