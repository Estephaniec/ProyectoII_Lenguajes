import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      welcome: "Available Flights",
      origin: "Origin",
      destination: "Destination",
      departureLocal: "Departure (local airport)",
      arrivalLocal: "Arrival (local airport)",
      departureUserTZ: "Departure (your timezone)",
      arrivalUserTZ: "Arrival (your timezone)",
      purchase: "Purchase",
      loading: "Loading flights...",
      errorLoading: "Error loading flights",
      timezoneLabel: "Timezone:",
      purchaseSuccess: "Purchase successful",
      purchaseError: "Error in purchase",
      changeLanguage: "Change language",
      logout: "Logout",
      flightCode: "Flight Code",
    },
  },
  es: {
    translation: {
      welcome: "Vuelos disponibles",
      origin: "Origen",
      destination: "Destino",
      departureLocal: "Salida (aeropuerto local)",
      arrivalLocal: "Llegada (aeropuerto local)",
      departureUserTZ: "Salida (tu zona horaria)",
      arrivalUserTZ: "Llegada (tu zona horaria)",
      purchase: "Comprar",
      loading: "Cargando vuelos...",
      errorLoading: "Error cargando vuelos",
      timezoneLabel: "Zona horaria:",
      purchaseSuccess: "Compra realizada con éxito",
      purchaseError: "Error en la compra",
      changeLanguage: "Cambiar idioma",
      logout: "Cerrar sesión",
      flightCode: "Código de vuelo",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "es",
  fallbackLng: "es",
  interpolation: { escapeValue: false },
});

export default i18n;
