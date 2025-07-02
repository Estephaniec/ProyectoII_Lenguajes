import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";

interface HeaderBarProps {
  timezone?: string;                             // Zona horaria seleccionada
  onTimezoneChange?: (value: string) => void;    // Callback al cambiar zona horaria
  showTimezone?: boolean;                        // Controla si se muestra el selector de zona horaria
  rightButtonPath: string;                       // Ruta del botón de la derecha
  rightButtonLabel: string;                      // Etiqueta traducida del botón de la derecha
}

export default function HeaderBar({
  timezone,
  onTimezoneChange,
  showTimezone = true,
  rightButtonPath,
  rightButtonLabel,
}: HeaderBarProps) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  // Cambia el idioma de la app
  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  // Elimina los tokens del localStorage y redirige al login
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    navigate("/login");
  };

  return (
    <header className="flex flex-wrap gap-4 justify-between items-center mb-6 bg-gray-800 p-4 rounded-xl shadow-lg sticky top-0 z-50 text-white">
      {/* Selector de zona horaria */}
      {showTimezone && (
        <div className="flex items-center gap-2">
          <label className="text-sm">{t("header.timezone")}</label>
          <select
            value={timezone}
            onChange={(e) => onTimezoneChange?.(e.target.value)}
            className="bg-gray-800 border border-indigo-500 text-white rounded px-2 py-1 focus:ring-2 focus:ring-indigo-600"
          >
            <option value="America/Costa_Rica">{t("timezones.cr")}</option>
            <option value="America/New_York">{t("timezones.ny")}</option>
            <option value="Europe/Madrid">{t("timezones.madrid")}</option>
            <option value="Asia/Tokyo">{t("timezones.tokyo")}</option>
            <option value="America/Argentina/Buenos_Aires">{t("timezones.buenosAires")}</option>
            <option value="Europe/London">{t("timezones.london")}</option>
            <option value="UTC">{t("timezones.utc")}</option>
          </select>
        </div>
      )}

      {/* Selector de idioma */}
      <div className="flex items-center gap-2">
        <label className="text-sm">{t("header.changeLanguage")}</label>
        <select
          value={i18n.language}
          onChange={(e) => changeLanguage(e.target.value)}
          className="bg-gray-800 border border-indigo-500 text-white rounded px-2 py-1 focus:ring-2 focus:ring-indigo-600"
        >
          <option value="es">{t("languages.es")}</option>
          <option value="en">{t("languages.en")}</option>
        </select>
      </div>

      {/* Botón derecho (volver a home o ir al historial) + botón de cerrar sesión */}
      <div className="flex gap-2">
        <Link
          to={rightButtonPath}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded transition"
        >
          {t(rightButtonLabel)}
        </Link>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
        >
          {t("header.logout")}
        </button>
      </div>
    </header>
  );
}
