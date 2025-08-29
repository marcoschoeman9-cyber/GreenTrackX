// js/map.js
document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize dark-mode basemap
  const map = L.map('map').setView([-25.85, 28.15], 11);
  L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap contributors © CARTO',
      maxZoom: 19,
      subdomains: 'abcd'
    }
  ).addTo(map);

  // 2. Scale control & legend
  L.control.scale({ position: 'bottomleft', imperial: false }).addTo(map);
  const legend = L.control({ position: 'bottomright' });
  legend.onAdd = () => {
    const div = L.DomUtil.create('div', 'info legend');
    const types = ['Shock','Deceleration','Acceleration','Cornering','Idle','Moving','Stopped','Alert'];
    const colors = {
      Shock:        '#e53935',
      Deceleration: '#fb8c00',
      Acceleration: '#fdd835',
      Cornering:    '#8e24aa',
      Idle:         '#757575',
      Moving:       '#43a047',
      Stopped:      '#1e88e5',
      Alert:        '#d81b60'
    };
    div.innerHTML = '<b>Event Type</b><br>';
    types.forEach(t => {
      div.innerHTML += `<i style="background:${colors[t]};width:12px;height:12px;display:inline-block;margin-right:6px;"></i>${t}<br>`;
    });
    return div;
  };
  legend.addTo(map);

  // 3. Service Centre POIs
  const serviceIcon = L.divIcon({
    html: '★',
    className: 'service-centre-icon',
    iconSize: [30, 30]
  });
  const centres = {
    Sandton:    [-26.1073, 28.0568],
    Roodepoort: [-26.1545, 27.8535],
    Midrand:    [-25.9833, 28.1667],
    Alberton:   [-26.2477, 28.0823],
    Soweto:     [-26.2657, 27.8583],
    Pretoria:   [-25.7479, 28.2293],
    Centurion:  [-25.8592, 28.1892]
  };
  Object.entries(centres).forEach(([name, [lat,lng]]) => {
    L.marker([lat, lng], { icon: serviceIcon })
     .addTo(map)
     .bindPopup(`<strong>Service Centre:</strong><br>${name}`);
  });

  // 4. Scatter helper (~2km radius)
  function scatter([lat, lng]) {
    const r = 0.018;
    const u = Math.random();
    const v = Math.random();
    const w = r * Math.sqrt(u);
    const t = 2 * Math.PI * v;
    return [lat + w * Math.cos(t), lng + w * Math.sin(t)];
  }

  // 5. Event colours
  const eventColors = {
    Shock:        '#e53935',
    Deceleration: '#fb8c00',
    Acceleration: '#fdd835',
    Cornering:    '#8e24aa',
    Idle:         '#757575',
    Moving:       '#43a047',
    Stopped:      '#1e88e5',
    Alert:        '#d81b60'
  };

  // 6. Create markers with car icon
  const markers = {};
  vehicles.forEach(v => {
    const [lat0, lng0] = [v.lat, v.lng];
    const [lat, lng] = scatter([lat0, lng0]);

    const icon = L.divIcon({
      html: `<img src="img/car.png" style="width:50px;height:50px;filter: drop-shadow(0 0 4px ${eventColors[v.eventType] || '#81c784'});">`,
      className: '',
      iconSize: [50, 50],
      iconAnchor: [25, 25]
    });

    const marker = L.marker([lat, lng], { icon }).addTo(map);

    marker.bindPopup(makePopup(v));
    marker.bindTooltip(v.plate, {
      permanent: true,
      direction: 'right',
      className: 'marker-ribbon'
    });

    marker.on('click', () => {
      const pos = marker.getLatLng();
      updateInfoPanel(v, pos);
    });

    markers[v.plate] = marker;
  });

  // 7. Refresh markers
  window.refreshMarkers = () => {
    vehicles.forEach(v => {
      const m = markers[v.plate];
      if (!m) return;
      m.setPopupContent(makePopup(v));
      const newIcon = L.divIcon({
        html: `<img src="img/car.png" style="width:50px;height:50px;filter: drop-shadow(0 0 4px ${eventColors[v.eventType] || '#81c784'});">`,
        className: '',
        iconSize: [50, 50],
        iconAnchor: [25, 25]
      });
      m.setIcon(newIcon);
      m.setTooltipContent(`${v.plate} (${v.dist > 0 ? v.dist + ' km' : 'Arrived'})`);
    });
  };

  // 8. Popup HTML
  function makePopup(v) {
    return `
      <h4>${v.plate}</h4>
      <strong>Driver:</strong> ${v.driver}<br>
      <strong>Unit:</strong> ${v.unit}<br>
      <strong>Town:</strong> ${v.town}<br>
      <strong>Coords:</strong> ${v.lat.toFixed(4)}, ${v.lng.toFixed(4)}<br>
      <strong>Distance:</strong> ${v.dist > 0 ? v.dist + ' km' : 'Arrived'}<br>
      <strong>Event:</strong> ${v.eventType} – ${v.eventDetail}<br>
      <strong>Speed:</strong> ${v.speed} km/h<br>
      <small>Last update: ${new Date().toLocaleTimeString()}</small>
    `;
  }

  // 9. Info panel update
  function updateInfoPanel(v, latlng) {
    document.getElementById('driver-name').textContent = v.driver;
    document.getElementById('vehicle-speed').textContent = v.speed;
    document.getElementById('last-event').textContent = v.eventType;
    document.getElementById('vehicle-distance').textContent = v.dist;
	
	
  }
});