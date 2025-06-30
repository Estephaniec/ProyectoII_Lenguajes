// Diccionario con claves 'origen-destino' y duración en minutos
const durations = {
  "Costa Rica-Estados Unidos": 300,
  "Costa Rica-España": 600,
  "Costa Rica-Japón": 1080,
  "Costa Rica-Argentina": 420,
  "Costa Rica-Reino Unido": 630,
  "Estados Unidos-Costa Rica": 300,
  "Estados Unidos-España": 450,
  "Estados Unidos-Japón": 840,
  "Estados Unidos-Argentina": 600,
  "Estados Unidos-Reino Unido": 420,
  "España-Costa Rica": 660,
  "España-Estados Unidos": 480,
  "España-Japón": 960,
  "España-Argentina": 780,
  "España-Reino Unido": 150,
  "Japón-Costa Rica": 1050,
  "Japón-Estados Unidos": 750,
  "Japón-España": 930,
  "Japón-Argentina": 1200,
  "Japón-Reino Unido": 780,
  "Argentina-Costa Rica": 420,
  "Argentina-Estados Unidos": 630,
  "Argentina-España": 750,
  "Argentina-Japón": 1230,
  "Argentina-Reino Unido": 780,
  "Reino Unido-Costa Rica": 660,
  "Reino Unido-Estados Unidos": 480,
  "Reino Unido-España": 150,
  "Reino Unido-Japón": 750,
  "Reino Unido-Argentina": 810
};

// Función para obtener duración entre dos países
function getDuration(originCountry, destinationCountry) {
  const key1 = `${originCountry}-${destinationCountry}`;
  const key2 = `${destinationCountry}-${originCountry}`;

  if (durations[key1]) return durations[key1];
  if (durations[key2]) return durations[key2];

  // Valor por defecto si no existe duración específica
  return 180; // 3 horas por defecto
}

module.exports = {
  getDuration,
};
