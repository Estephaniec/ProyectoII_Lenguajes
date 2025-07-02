// Lista de aeropuertos y sus detalles
const airports = [
  { country: "Costa Rica", airport: "Aeropuerto Juan Santamaría", tz: "America/Costa_Rica" },
  { country: "Estados Unidos", airport: "John F. Kennedy Airport", tz: "America/New_York" },
  { country: "España", airport: "Aeropuerto Adolfo Suárez Madrid-Barajas", tz: "Europe/Madrid" },
  { country: "Japón", airport: "Narita International Airport", tz: "Asia/Tokyo" },
  { country: "Argentina", airport: "Aeropuerto Internacional de Ezeiza", tz: "America/Argentina/Buenos_Aires" },
  { country: "Reino Unido", airport: "Heathrow Airport", tz: "Europe/London" },
];

// Obtiene un aeropuerto aleatorio
function getRandomAirport() {
  return airports[Math.floor(Math.random() * airports.length)];
}

module.exports = {
  airports,
  getRandomAirport,
};
