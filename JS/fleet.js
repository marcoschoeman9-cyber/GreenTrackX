// js/fleet.js

function renderFleetTable() {
  const tbody = document.querySelector('#fleet-table tbody');
  tbody.innerHTML = '';

  vehicles.forEach(v => {
    const row = tbody.insertRow();
    row.insertCell().textContent = v.plate;
    row.insertCell().textContent = v.driver;
    row.insertCell().textContent = v.unit;
    row.insertCell().textContent = v.town;
    row.insertCell().textContent = v.dist > 0
      ? `${v.dist} km`
      : 'Arrived';
    row.insertCell().textContent = v.eventType;
    row.insertCell().textContent = v.eventDetail;
  });
}

function updateFleetData() {
  vehicles.forEach((v, idx) => {
    // 1. decrement distance
    if (v.dist > 0) v.dist--;

    // 2. randomize event & speed
    v.eventType   = getRandomEventType();
    v.eventDetail = getRandomEventDetail();
    v.speed       = getRandomSpeed();

    // 3. update table row
    const row = document.querySelector(
      `#fleet-table tbody tr:nth-child(${idx + 1})`
    );
    if (!row) return;

    row.cells[4].textContent = v.dist > 0
      ? `${v.dist} km`
      : 'Arrived';
    row.cells[5].textContent = v.eventType;
    row.cells[6].textContent = v.eventDetail;
  });

  // 4. refresh markers in map.js
  if (typeof refreshMarkers === 'function') {
    refreshMarkers();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  renderFleetTable();

  // sync updates every minute
  setInterval(updateFleetData, 60_000);
});