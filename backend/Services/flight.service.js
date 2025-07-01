const airports = [
  { country: "Costa Rica", airport: "Aeropuerto Juan Santamaría", tz: "America/Costa_Rica" },
  { country: "Estados Unidos", airport: "Aeropuerto John F. Kennedy", tz: "America/New_York" },
  { country: "España", airport: "Aeropuerto Adolfo Suárez Madrid-Barajas", tz: "Europe/Madrid" },
  { country: "Japón", airport: "Aeropuerto Internacional de Narita", tz: "Asia/Tokyo" },
  { country: "Argentina", airport: "Aeropuerto Internacional de Ezeiza", tz: "America/Argentina/Buenos_Aires" },
  { country: "Reino Unido", airport: "Aeropuerto de Heathrow", tz: "Europe/London" },
];

function getRandomAirport() {
  return airports[Math.floor(Math.random() * airports.length)];
}

module.exports = {
  airports,
  getRandomAirport,
};
