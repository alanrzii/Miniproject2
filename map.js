// map.js
document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const isLight = () => html.getAttribute("data-theme") === "light";

  // Base layers (light & dark from CARTO)
  const lightTiles = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> ' +
        'contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 19,
    }
  );

  const darkTiles = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> ' +
        'contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 19,
    }
  );

  // Init map
  const map = L.map("map", {
    center: [48.8566, 2.3522], // Paris (default view)
    zoom: 5,
    zoomControl: true,
    layers: [isLight() ? lightTiles : darkTiles],
  });

  // Default marker with popup
  const mainMarker = L.marker([48.8566, 2.3522]).addTo(map);
  mainMarker.bindPopup("<b>Wanderly HQ (Paris)</b><br/>Say bonjour!");

  // Click to drop a marker
  map.on("click", (e) => {
    const { lat, lng } = e.latlng;
    const m = L.marker([lat, lng]).addTo(map);
    m.bindPopup(
      `<b>Custom Pin</b><br/>Lat: ${lat.toFixed(5)}, Lng: ${lng.toFixed(5)}`
    ).openPopup();
  });

  // Try user geolocation (centers map + adds a marker)
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        map.setView([latitude, longitude], 12);
        const you = L.marker([latitude, longitude]).addTo(map);
        you.bindPopup("<b>You are here</b>").openPopup();
      },
      // If denied, keep default
      () => {}
    );
  }

  // Switch tiles when theme changes
  const switchTiles = () => {
    const base = isLight() ? lightTiles : darkTiles;
    // remove existing base layer (light/dark), then add the new one
    [lightTiles, darkTiles].forEach((layer) => {
      if (map.hasLayer(layer)) map.removeLayer(layer);
    });
    base.addTo(map);
  };

  // Observe theme changes (from the theme toggle)
  const obs = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "attributes" && m.attributeName === "data-theme") {
        switchTiles();
      }
    }
  });
  obs.observe(html, { attributes: true });
});
