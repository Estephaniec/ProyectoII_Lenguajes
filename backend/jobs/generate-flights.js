const cron = require("node-cron");
const Flight = require("../models/Flight");
const { getRandomAirport } = require("../Services/flight.service");
const { getDuration } = require("../Services/duration.service");

// Generar código de vuelo aleatorio
// Formato: FLXXXX, donde XXXX es un número aleatorio de 4 dígitos
// Más amigable para mostrar en la página al usuario
function generateCode() {
  return "FL" + Math.floor(1000 + Math.random() * 9000);
}

// Verifica en la base de datos si el código ya existe para que no se repita
async function generateUniqueCode() {
  let code;
  let exists = true;

  // Reintentar hasta generar un código único
  while (exists) {
    code = generateCode();
    exists = await Flight.exists({ code });
  }

  return code;
}

const generateFlight = async () => {
  const origin = getRandomAirport(); // Llama al servicio de vuelos para obtener un aeropuerto aleatorio para el origen
  let destination;
  do {
    destination = getRandomAirport(); // Llama al servicio de vuelos para obtener un aeropuerto aleatorio para el destino
    // Asegura que el destino no sea el mismo que el origen y que no pertenezca al mismo país
  } while (destination.country === origin.country || destination.airport === origin.airport);

  // Genera la hora de salida y llegada en UTC
  // La salida es 5 minutos después de la hora actual
  const nowUTC = new Date();
  const departureUTC = new Date(nowUTC.getTime() + 5 * 60000);

  const durationMins = getDuration(origin.country, destination.country);
  const arrivalUTC = new Date(departureUTC.getTime() + durationMins * 60000);

  // Código único 
  const uniqueCode = await generateUniqueCode();

  // Crea un nuevo vuelo con los datos generados
  const flight = new Flight({
    code: uniqueCode,
    originCountry: origin.country,
    originAirport: origin.airport,
    originTimezone: origin.tz,
    destinationCountry: destination.country,
    destinationAirport: destination.airport,
    destinationTimezone: destination.tz,
    departureUTC,
    arrivalUTC,
  });

  // Guarda el vuelo en la base de datos y muestra en consola
  await flight.save();
  console.log(`Vuelo creado: ${flight.code} - ${origin.country} (${origin.airport}) → ${destination.country} (${destination.airport})`);
};

// Configura un trabajo cron para generar un vuelo cada minuto
const startFlightJob = () => {
  // Genera un vuelo cada minuto
  cron.schedule("* * * * *", async () => {
    try {
      await generateFlight();
    } catch (err) {
      console.error("Error generando vuelo:", err.message);
    }
  });
};

module.exports = startFlightJob;
