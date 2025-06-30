const cron = require("node-cron");
const Flight = require("../models/Flight");

const airports = [
  { name: "San José", tz: "America/Costa_Rica" },
  { name: "Nueva York", tz: "America/New_York" },
  { name: "Madrid", tz: "Europe/Madrid" },
  { name: "Tokio", tz: "Asia/Tokyo" },
  { name: "Buenos Aires", tz: "America/Argentina/Buenos_Aires" },
  { name: "Londres", tz: "Europe/London" }
];

function generateCode() {
  return "FL" + Math.floor(1000 + Math.random() * 9000);
}

function randomFromArray(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const generateFlight = async () => {
  const origin = randomFromArray(airports);
  let destination;
  do {
    destination = randomFromArray(airports);
  } while (destination.name === origin.name);

  const now = new Date();
  const departureUTC = new Date(now.getTime() + 5 * 60000); // Sale en 5 mins
  const arrivalUTC = new Date(now.getTime() + (60 + Math.random() * 120) * 60000); // Llega en 1–3 horas

  const flight = new Flight({
    code: generateCode(),
    origin: origin.name,
    destination: destination.name,
    originTimezone: origin.tz,
    destinationTimezone: destination.tz,
    departureUTC,
    arrivalUTC,
  });

  await flight.save();
  console.log(`Vuelo creado: ${flight.code} - ${origin.name} → ${destination.name}`);
};

// Ejecutar cada minuto
const startFlightJob = () => {
  cron.schedule("* * * * *", async () => {
    try {
      await generateFlight();
    } catch (err) {
      console.error("Error generando vuelo:", err.message);
    }
  });
};

module.exports = startFlightJob;
