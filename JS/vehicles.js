// js/vehicles.js

// 1. Data pools
const towns = [
  'Sandton', 'Roodepoort', 'Midrand',
  'Alberton', 'Soweto', 'Pretoria',
  'Centurion'
];
const coords = {
  Sandton:    [-26.1073, 28.0568],
  Roodepoort: [-26.1545, 27.8535],
  Midrand:    [-25.9833, 28.1667],
  Alberton:   [-26.2477, 28.0823],
  Soweto:     [-26.2657, 27.8583],
  Pretoria:   [-25.7479, 28.2293],
  Centurion:  [-25.8592, 28.1892]
};

const surnamePool = [
  'Ngcobo','Dlamini','Mokgosi','Smith','Mpofu',
  'Van der Merwe','Mabena','Ndlovu','Mokone','Botha',
  'Zulu','Mkhize','Pretorius','Naidoo','Khumalo'
];

const eventTypes   = [
  'Shock','Deceleration','Acceleration',
  'Cornering','Idle','Moving','Stopped','Alert'
];
const eventDetails = [
  'harsh braking','speed bump','gravel road',
  'tight corner','ignition on','door open','speeding'
];

// 2. Helper functions
function makePlate(i) {
  const num     = String(i).padStart(2, '0');
  const letters = [
    String.fromCharCode(65 + (i * 3) % 26),
    String.fromCharCode(65 + (i * 5) % 26),
    String.fromCharCode(65 + (i * 7) % 26)
  ].join('');
  const digits  = String((i * 11) % 900 + 100).padStart(3, '0');
  return `${num}-${letters}${digits}`;
}

function makeUnit(i) {
  return `2583${String((i * 4312) % 100000).padStart(5, '0')}`;
}

function getRandomTown() {
  return towns[Math.floor(Math.random() * towns.length)];
}

function getRandomInitialDistance() {
  return Math.floor(Math.random() * 90) + 10; // 10–99 km
}

function getRandomEventType() {
  return eventTypes[Math.floor(Math.random() * eventTypes.length)];
}

function getRandomEventDetail() {
  return eventDetails[Math.floor(Math.random() * eventDetails.length)];
}

function getRandomSpeed() {
  return Math.floor(Math.random() * 80) + 10; // 10–89 km/h
}

// 3. Build the fleet array (150 vehicles)
const vehicles = Array.from({ length: 150 }, (_, idx) => {
  const i      = idx + 1;
  const plate  = makePlate(i);
  const driver = `Mr. ${surnamePool[idx % surnamePool.length]}`;
  const unit   = makeUnit(i);
  const town   = getRandomTown();
  const [lat, lng] = coords[town];

  return {
    plate,
    driver,
    unit,
    town,
    lat,
    lng,
    dist:        getRandomInitialDistance(),
    eventType:   getRandomEventType(),
    eventDetail: getRandomEventDetail(),
    speed:       getRandomSpeed()
  };
});

// Expose helper functions for fleet.js
window.getRandomEventType   = getRandomEventType;
window.getRandomEventDetail = getRandomEventDetail;
window.getRandomSpeed       = getRandomSpeed;