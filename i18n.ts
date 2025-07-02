import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpBackend from "i18next-http-backend";

// Configuración y inicialización de i18next para internacionalización
i18n
  // Usa el backend HTTP para cargar archivos JSON de traducción desde public/locales/*en*es/translation
  .use(HttpBackend)
  // Integra i18next con React usando el plugin de react-i18next
  .use(initReactI18next)
  // Inicializa i18next con la configuración
  .init({
    // Idioma inicial que por defecto será en español
    lng: "es",
    // Idioma de reserva sigue siendo español
    fallbackLng: "es",
    // Configuración para el backend HTTP
    backend: {
      // Ruta donde buscar los archivos JSON de traducción, reemplaza {{lng}} por el código de idioma, es -> español, en -> inglés
      loadPath: "/locales/{{lng}}/translation.json"
    },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
