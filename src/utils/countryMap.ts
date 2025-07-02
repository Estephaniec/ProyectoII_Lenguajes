/**
 * Mapa de traducción para los nombres de países, depende del idioma seleccionado.
 * 
 * La clave superior es el código del idioma "es" para español, "en" inglés
 * Cada "clave" es español ya que así se envía del backend que el cron lo hace en español y así se guarda en bd,
 * y al lado, el nombre traducido correspondiente en ese idioma.
 * 
 * Esto permite mostrar nombres de paises sin modificar los datos originales,
 * facilitando la internacionalización (i18n) en la interfaz.
 */
export const countryMap: Record<string, Record<string, string>> = {
    es: {
        España: "España",
        Japón: "Japón",
        "Estados Unidos": "Estados Unidos",
        "Reino Unido": "Reino Unido",
    },
    en: {
        España: "Spain",
        Japón: "Japan",
        "Estados Unidos": "United States",
        "Reino Unido": "United Kingdom",
    },
};
