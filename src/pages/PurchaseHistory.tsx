import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { fetchWithAuth } from "../utils/fetchWithAuth";
import FlightCard from "../components/FlightCard";
import type { Purchase } from "../models/Purchase";
import HeaderBar from "../components/HeaderBar";
import { countryMap } from "../utils/countryMap";
import i18n from "../../i18n";
import { API_BASE } from "../utils/api";

export default function PurchaseHistory() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // Estado que almacena las compras tal como llegan desde la API, sin traducción
  const [purchasesRaw, setPurchasesRaw] = useState<Purchase[]>([]);
  // Estado con las compras traducidas, donde los nombres de países están localizados
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  // Indicador de carga para mostrar spinner mientras se obtienen datos
  const [loading, setLoading] = useState(true);
  // Estado para la zona horaria seleccionada, usada para mostrar fechas en el horario seleccionado
  const [timezone, setTimezone] = useState("America/Costa_Rica");

  // Effect para cargar historial de compras
  // Utiliza fetchWithAuth que maneja autenticación y redirecciona si hay un problema con el token
  useEffect(() => {
    fetchWithAuth(`${API_BASE}/api/purchase/history`, {}, navigate)
      .then(res => {
        if (!res.ok) throw new Error("Error");
        return res.json();
      })
      .then(data => {
        setPurchasesRaw(data); // Guardar compras originales sin traducción
        setLoading(false); // Finalizar estado de carga
      })
      .catch(() => {
        // En caso de error, también finalizar carga para no dejar spinner activo
        setLoading(false);
      });
  }, [navigate]);

  // Effect que se ejecuta cada vez que cambia el idioma o las compras originales
  // Traduce el nombre de los países usando el diccionario countryMap para el idioma activo
  useEffect(() => {
    const lang = i18n.language;

    const translated = purchasesRaw.map((purchase) => ({
      ...purchase,
      flight: {
        ...purchase.flight,
        originCountry: countryMap[lang][purchase.flight.originCountry] || purchase.flight.originCountry,
        destinationCountry: countryMap[lang][purchase.flight.destinationCountry] || purchase.flight.destinationCountry,
      }
    }));

    setPurchases(translated);
  }, [i18n.language, purchasesRaw]);

  // spinner mientras se cargan datos
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Barra superior con selección de zona horaria y botón para volver al inicio */}
      <HeaderBar
        showTimezone={true}
        timezone={timezone}
        onTimezoneChange={setTimezone}
        rightButtonPath="/"
        rightButtonLabel={t("history.homeBtn")}
      />

      {/* Título de la página */}
      <h1 className="text-3xl font-bold mb-6">{t("history.title")}</h1>

      {/* Mensaje en caso de no haber compras registradas */}
      {purchases.length === 0 ? (
        <p className="text-center text-gray-400">{t("history.noPurchases")}</p>
      ) : (
        // Listado de compras con su respectiva fecha y detalle del vuelo
        <div className="flex flex-col gap-6">
          {purchases.map((p) => (
            <div key={p._id} className="space-y-2">
              <p className="text-sm text-indigo-400 font-semibold">
                {t("history.purchaseDate")}: {new Date(p.date).toLocaleDateString()}
              </p>
              <FlightCard
                flight={p.flight}
                showButton={false}  // No se muestra botón de compra en historial
                t={t}
                timezone={timezone} // Mostrar fechas en la zona horaria seleccionada
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
